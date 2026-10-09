// Records the feature clips the home page plays, from the real woodCAM interface.
//
// The app's repository already runs its interface in a headless Chrome against the core's
// recorded replies, for its end-to-end sweep and the guide's screenshots (ui/e2e). This
// script borrows that rig — the Vite server with the mocked core, and the browser driver —
// and films a scripted session per clip with the DevTools screencast, then has ffmpeg
// make it an MP4. So a clip shows what the interface draws, not a mock-up, and a new
// version of the app is filmed again by running this once more.
//
//   node --experimental-websocket tools/record-videos.mjs [--only=sketch,cnc] [--lang=en]
//
// WOODCAM_APP points at the app's repository (default ../woodCAM); its ui/ needs
// `pnpm install` once. Clips land in static/video/<lang>/<name>.mp4, with a poster .jpg.
//
// The mock answers only what was recorded, so the scenes stay on paths it answers with
// the right geometry (see ui/e2e/mock.ts): a groove at its default values is previewed but
// never added, a sketch is drawn where the recorded rectangle and circle are, and the
// drilling guide is left out because no reply for it was recorded.

import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const app = resolve(process.env.WOODCAM_APP ?? join(import.meta.dirname, "..", "..", "woodCAM"));
const { launch, sleep } = await import(join(app, "ui", "e2e", "cdp.mjs"));
const { serve } = await import(join(app, "ui", "e2e", "serve.mjs"));

const site = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith("--only="))?.slice(7).split(",") ?? [];
const langs = args.find((a) => a.startsWith("--lang="))?.slice(7).split(",") ?? ["en", "fr"];
const W = 1280;
const H = 800;
const PORT = 5233;
const CDP = 9347;
const origin = `http://127.0.0.1:${PORT}/`;

// ------------------------------------------------------------------ the pointer

/// Headless Chrome draws no pointer, and a clip without one is hard to follow: this draws
/// an arrow where the mouse events land and a ring where a button goes down.
const POINTER = `(() => {
  if (window.__pointer) return; window.__pointer = true;
  const put = () => {
    const p = document.createElement('div');
    p.id = '__pointer';
    p.innerHTML = '<svg width="22" height="26" viewBox="0 0 22 26"><path d="M2 2 L2 20 L7 15.5 L10.5 23.5 L13.5 22.2 L10 14.5 L17 14.5 Z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    p.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform:translate(-100px,-100px);filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))';
    document.documentElement.append(p);
    const move = (e) => { p.style.transform = 'translate(' + (e.clientX - 2) + 'px,' + (e.clientY - 2) + 'px)'; };
    addEventListener('pointermove', move, true);
    addEventListener('mousemove', move, true);
    addEventListener('pointerdown', (e) => {
      const r = document.createElement('div');
      r.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;left:' + (e.clientX - 18) + 'px;top:' + (e.clientY - 18) + 'px;width:36px;height:36px;border-radius:50%;border:3px solid #dda25f;opacity:.95;transition:transform .45s ease-out,opacity .45s ease-out;transform:scale(.3)';
      document.documentElement.append(r);
      requestAnimationFrame(() => requestAnimationFrame(() => { r.style.transform = 'scale(1.3)'; r.style.opacity = '0'; }));
      setTimeout(() => r.remove(), 600);
    }, true);
  };
  if (document.documentElement) put(); else addEventListener('DOMContentLoaded', put);
})()`;

// ------------------------------------------------------------------ filming

/// A second DevTools connection to the same page, for what cdp.mjs does not expose: the
/// screencast, and a script run on every new document.
async function side() {
  const target = (await (await fetch(`http://127.0.0.1:${CDP}/json`)).json()).find((t) => t.type === "page");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", j); });
  let id = 0;
  const waiting = new Map();
  const listeners = [];
  ws.addEventListener("message", (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && waiting.has(msg.id)) { waiting.get(msg.id)(msg); waiting.delete(msg.id); }
    if (msg.method) listeners.forEach((l) => l(msg));
  });
  const send = (method, params = {}) => new Promise((r) => { const n = ++id; waiting.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await send("Page.enable");
  return { send, on: (l) => { listeners.push(l); return () => listeners.splice(listeners.indexOf(l), 1); }, close: () => ws.close() };
}

/// Films while `act` runs: frames go to a folder with their times, then ffmpeg makes a
/// constant 25 fps clip of them. `cut()` inside `act` drops what is filmed until `roll()`,
/// for a page load between two shots.
async function film(cdp, file, act) {
  const dir = mkdtempSync(join(tmpdir(), "woodcam-clip-"));
  const frames = [];
  let rolling = true;
  let offset = 0;
  let pausedAt = 0;
  const off = cdp.on((msg) => {
    if (msg.method !== "Page.screencastFrame") return;
    const { data, metadata, sessionId } = msg.params;
    cdp.send("Page.screencastFrameAck", { sessionId });
    if (!rolling) return;
    const t = metadata.timestamp - offset;
    const name = `${String(frames.length).padStart(5, "0")}.jpg`;
    writeFileSync(join(dir, name), Buffer.from(data, "base64"));
    frames.push({ name, t });
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
  const ctl = {
    cut() { rolling = false; pausedAt = Date.now() / 1000; },
    roll() { offset += Date.now() / 1000 - pausedAt; rolling = true; },
  };
  try {
    await act(ctl);
    await sleep(300);
  } finally {
    await cdp.send("Page.stopScreencast");
    off();
  }
  if (frames.length < 2) throw new Error(`${file}: no frames`);
  // A frame lasts until the next one: the screencast sends a frame only when the page
  // changed, so a still moment is one long frame.
  const list = frames.map((f, i) => `file '${f.name}'\nduration ${Math.max(0.001, (frames[i + 1]?.t ?? f.t + 0.5) - f.t).toFixed(4)}`).join("\n");
  writeFileSync(join(dir, "list.txt"), `${list}\nfile '${frames.at(-1).name}'\n`);
  const run = (a) => {
    const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...a], { cwd: dir, stdio: "inherit" });
    if (r.status !== 0) throw new Error(`ffmpeg failed for ${file}`);
  };
  run(["-f", "concat", "-safe", "0", "-i", "list.txt", "-vf", `fps=25,scale=${W}:-2:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-preset", "slow", "-crf", "26", "-tune", "animation", "-movflags", "+faststart", "-an", `${file}.mp4`]);
  const middle = frames[Math.floor(frames.length * 0.6)].name;
  run(["-i", middle, "-vf", `scale=${W}:-2`, "-q:v", "4", `${file}.jpg`]);
  rmSync(dir, { recursive: true, force: true });
  const seconds = frames.at(-1).t - frames[0].t;
  console.log(`  ${file.replace(site + "/", "")}.mp4 — ${frames.length} frames, ${seconds.toFixed(1)} s`);
}

// ------------------------------------------------------------------ driving the window

const visibleTool = (c) => `[...document.querySelectorAll('.tool[data-command="${c}"]')].find((b) => b.offsetParent !== null && getComputedStyle(b).visibility !== 'hidden')`;
let pointer = [W / 2, H / 2];

/// Moves the pointer to (x, y) the way a hand does, over `ms`.
async function glide(page, x, y, ms = 450) {
  const [x0, y0] = pointer;
  const steps = Math.max(6, Math.round(ms / 20));
  for (let k = 1; k <= steps; k++) {
    const e = 0.5 - Math.cos((Math.PI * k) / steps) / 2;
    await page.hover(x0 + (x - x0) * e, y0 + (y - y0) * e);
    await sleep(ms / steps);
  }
  pointer = [x, y];
}
async function click(page, x, y, ms) {
  await glide(page, x, y, ms);
  await page.mouse(x, y);
}
/// A drag with the left button, eased, from where the pointer is to (x, y).
async function drag(page, x, y, ms = 1400, shift = false) {
  await page.drag(pointer, [x, y], { steps: Math.round(ms / 22), shift });
  pointer = [x, y];
}
async function center(page, expr) {
  return page.eval(`(() => { const e = ${expr}; if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
}
/// Clicks a ribbon button, its tab first when it is on another — with the pointer.
async function tool(page, command) {
  if (!(await page.eval(`!!${visibleTool(command)}`))) {
    const tab = await page.eval(`(() => { const tabs = [...document.querySelectorAll('.tab')]; const was = document.querySelector('.tab[aria-selected=true]'); for (const t of tabs) { t.click(); if (${visibleTool(command)}) { const r = t.getBoundingClientRect(); was?.click(); return [r.x + r.width / 2, r.y + r.height / 2]; } } return null; })()`);
    if (!tab) throw new Error(`no button for ${command}`);
    await click(page, ...tab, 500);
    await sleep(350);
  }
  const at = await center(page, visibleTool(command));
  await click(page, ...at, 550);
  await sleep(250);
}
async function canvas(page) {
  return page.eval(`(() => { const r = document.querySelector('#app canvas').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; })()`);
}
/// Sets a range input to `to` through `steps` input events, so the change is seen.
async function slide(page, selector, from, to, ms = 1500) {
  const steps = Math.round(ms / 40);
  for (let k = 0; k <= steps; k++) {
    const v = from + ((to - from) * k) / steps;
    await page.eval(`(() => { const s = document.querySelector(${JSON.stringify(selector)}); if (!s) return; s.value = ${v}; s.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    await sleep(40);
  }
}
async function wheel(page, x, y, deltaY, times = 6, gap = 60) {
  for (let i = 0; i < times; i++) {
    await page.eval(`document.querySelector('#app canvas').dispatchEvent(new WheelEvent('wheel', { deltaY: ${deltaY}, clientX: ${x}, clientY: ${y}, bubbles: true, cancelable: true }))`);
    await sleep(gap);
  }
}
async function open(page, ctl, lang, hash = "", { welcome = false, forget = [] } = {}) {
  ctl?.cut();
  await page.goto(`${origin}?lang=${lang}${hash}`);
  await page.eval(`(() => { sessionStorage.clear(); ${forget.map((k) => `localStorage.removeItem(${JSON.stringify(k)});`).join("")} })()`);
  if (forget.length) await page.goto(`${origin}?lang=${lang}${hash}`);
  if (!welcome) await page.eval(`document.querySelector('.welcome-foot button:last-child')?.click()`);
  await page.eval(POINTER);
  await page.hover(...pointer);
  await sleep(700);
  ctl?.roll();
}

// ------------------------------------------------------------------ the clips

const CLIPS = {
  /// The hero: the board turned in the view, the carcass exploded, the room.
  async overview(page, lang, ctl) {
    await open(page, ctl, lang);
    const [x, y, w, h] = await canvas(page);
    await glide(page, x + w * 0.62, y + h * 0.5, 500);
    await drag(page, x + w * 0.38, y + h * 0.42, 2200);
    await sleep(300);
    await drag(page, x + w * 0.52, y + h * 0.55, 1500);
    await sleep(500);
    await open(page, ctl, lang, "#assembly");
    await tool(page, "explode");
    await slide(page, ".explode-control input[type=range]", 50, 100, 1400);
    await sleep(600);
    await slide(page, ".explode-control input[type=range]", 100, 0, 1200);
    await sleep(400);
    await open(page, ctl, lang);
    await tool(page, "room_preview");
    await sleep(1500);
    const [cx, cy, cw, ch] = await canvas(page);
    await glide(page, cx + cw * 0.85, cy + ch * 0.15, 500);
    await drag(page, cx + cw * 0.62, cy + ch * 0.2, 2200);
    await sleep(800);
  },

  /// A new sketch on the top plane: a rectangle and a circle where the recording has them.
  async sketch(page, lang, ctl) {
    await open(page, ctl, lang);
    await tool(page, "sketch");
    await sleep(400);
    const send = await center(page, `[...document.querySelectorAll('#properties button[type=submit], .command button[type=submit]')].find((b) => b.offsetParent !== null && !b.disabled)`);
    if (send) await click(page, ...send, 500);
    await sleep(800);
    const [x, y, w, h] = await canvas(page);
    await tool(page, "rectangle");
    await click(page, x + w * 0.31, y + h * 0.69, 600);
    await glide(page, x + w * 0.47, y + h * 0.56, 900);
    await page.mouse(...pointer);
    await sleep(600);
    await tool(page, "circle");
    await click(page, x + w * 0.704, y + h * 0.5, 600);
    await glide(page, x + w * 0.76, y + h * 0.5, 700);
    await page.mouse(...pointer);
    await sleep(900);
    await tool(page, "dimension");
    await glide(page, x + w * 0.39, y + h * 0.69, 700);
    await sleep(1200);
    await page.key("Escape");
    await sleep(600);
  },

  /// A groove picked on the board's top face and previewed, turned to see it.
  async operations(page, lang, ctl) {
    await open(page, ctl, lang);
    const [x, y, w, h] = await canvas(page);
    await click(page, x + w * 0.5, y + h * 0.45, 700);
    await sleep(500);
    await tool(page, "groove");
    await sleep(900);
    // Through the form's fields, as a reader would look at them.
    const fields = await page.eval(`[...document.querySelectorAll('#properties input:not([type=hidden]), #properties select')].filter((e) => e.offsetParent !== null).slice(0, 4).map((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })`);
    for (const f of fields ?? []) { await glide(page, ...f, 400); await sleep(350); }
    // The recorded preview runs along the board's front-left edge: closer to it, slowly.
    const edge = [x + w * 0.233, y + h * 0.71];
    await glide(page, ...edge, 700);
    await wheel(page, ...edge, -100, 9, 110);
    await sleep(500);
    await glide(page, x + w * 0.6, y + h * 0.3, 500);
    await drag(page, x + w * 0.5, y + h * 0.32, 1800);
    await sleep(1200);
  },

  /// The carcass: turned, exploded and closed, then cut by the section plane.
  async assembly(page, lang, ctl) {
    await open(page, ctl, lang, "#assembly");
    const [x, y, w, h] = await canvas(page);
    await glide(page, x + w * 0.65, y + h * 0.55, 500);
    await drag(page, x + w * 0.45, y + h * 0.5, 1800);
    await sleep(300);
    await tool(page, "explode");
    await slide(page, ".explode-control input[type=range]", 50, 100, 1500);
    await sleep(700);
    await slide(page, ".explode-control input[type=range]", 100, 0, 1300);
    await sleep(300);
    await page.key("Escape");
    await tool(page, "section_view");
    await sleep(700);
    const flip = await center(page, `document.querySelector('.section-bar button[data-i18n="section.bar.flip"]')`);
    if (flip) { await click(page, ...flip, 600); await sleep(900); }
    await glide(page, x + w * 0.6, y + h * 0.6, 500);
    await drag(page, x + w * 0.42, y + h * 0.52, 1600);
    await sleep(700);
  },

  /// New cabinet: the kind, a drawer bank, doors and a face frame, field by field.
  async cabinet(page, lang, ctl) {
    await open(page, ctl, lang, "#assembly/new-cabinet");
    await sleep(600);
    const set = async (name, value, event) => {
      const at = await center(page, `document.querySelector('.cabinet-box [name=${name}]')`);
      if (!at) return;
      await click(page, ...at, 550);
      await page.eval(`(() => { const s = document.querySelector('.cabinet-box [name=${name}]'); s.value = ${JSON.stringify(value)}; s.dispatchEvent(new Event('${event}', { bubbles: true })); s.blur(); })()`);
      await sleep(900);
    };
    await set("kind", "base", "change");
    await set("drawer_count", "3", "input");
    await set("door_count", "2", "input");
    await set("door_style", "cope_and_stick", "change");
    const ff = await center(page, `document.querySelector('.cabinet-box [name=face_frame]')`);
    if (ff) { await click(page, ...ff, 550); await sleep(900); }
    const box = await page.eval(`(() => { const r = document.querySelector('.cabinet-box')?.getBoundingClientRect(); return r ? [r.x, r.y, r.width, r.height] : null; })()`);
    if (box) {
      // The list of what it will build, scrolled through.
      await glide(page, box[0] + box[2] * 0.5, box[1] + box[3] * 0.6, 600);
      for (let i = 0; i < 8; i++) { await page.eval(`(() => { for (const e of document.querySelectorAll('.cabinet-box *')) if (e.scrollHeight > e.clientHeight + 20 && getComputedStyle(e).overflowY !== 'visible') e.scrollBy({ top: 60 }); })()`); await sleep(160); }
    }
    await sleep(1000);
  },

  /// The shop documents of the board: cut sheet, drawing, stock layout and saw sequence.
  async shop(page, lang, ctl) {
    await open(page, ctl, lang, "", { forget: ["woodcam.stockLayout"] });
    await tool(page, "cut_sheet");
    await sleep(1600);
    await glide(page, W * 0.5, H * 0.55, 600);
    for (let i = 0; i < 8; i++) { await page.eval(`document.querySelector('#cut-sheet .body, #cut-sheet section, #cut-sheet')?.scrollBy({ top: 70 })`); await sleep(150); }
    await sleep(700);
    await page.key("Escape");
    await tool(page, "drawing");
    await sleep(2200);
    await page.key("Escape");
    await tool(page, "saw_sequence");
    for (let i = 0; i < 30; i++) { if (await page.eval(`!!document.querySelector('#stock-layout .summary')?.textContent`)) break; await sleep(100); }
    await sleep(1600);
    const toggle = await center(page, `document.querySelector('#stock-layout header button.saw-toggle')`);
    if (toggle) { await click(page, ...toggle, 600); await sleep(1500); }
  },

  /// Toolpaths over the board, the program simulated in the blank, then a job nested.
  async cnc(page, lang, ctl) {
    await open(page, ctl, lang);
    await tool(page, "gcode");
    await sleep(1000);
    const box = await center(page, `document.querySelector('#gcode .toolpath-toggles input[type=checkbox]:not(:checked)')`);
    if (box) { await click(page, ...box, 500); await sleep(1000); }
    const [x, y, w, h] = await canvas(page);
    await glide(page, x + w * 0.6, y + h * 0.5, 500);
    await drag(page, x + w * 0.45, y + h * 0.44, 1600);
    await sleep(500);
    await open(page, ctl, lang);
    await tool(page, "simulate");
    for (let i = 0; i < 40; i++) { if (await page.eval(`/\\d:\\d\\d/.test(document.querySelector('#simulation .clock')?.textContent ?? '')`)) break; await sleep(100); }
    const play = await center(page, `document.querySelector('#simulation .controls .play')`);
    if (play) { await click(page, ...play, 500); }
    await sleep(3500);
    await open(page, ctl, lang, "#assembly");
    await tool(page, "nest_cnc");
    for (let i = 0; i < 40; i++) { if (await page.eval(`!!document.querySelector('#nest figure img')`)) break; await sleep(100); }
    await sleep(800);
    await glide(page, W * 0.55, H * 0.55, 700);
    await sleep(1800);
  },

  /// The backdrop, the room preview turned and changed, then the job's cost.
  async presentation(page, lang, ctl) {
    await open(page, ctl, lang);
    await tool(page, "background");
    await sleep(400);
    await page.eval(`(() => { const i = document.querySelector('input.backdrop-input'); if (!i) return; i.value = '#e9dcc4'; i.dispatchEvent(new Event('input')); i.dispatchEvent(new Event('change')); })()`);
    await sleep(1200);
    await page.eval("sessionStorage.clear()");
    await open(page, ctl, lang);
    await tool(page, "room_preview");
    await sleep(1500);
    const [x, y, w, h] = await canvas(page);
    await glide(page, x + w * 0.85, y + h * 0.15, 500);
    await drag(page, x + w * 0.65, y + h * 0.2, 1800);
    await sleep(400);
    const room = await center(page, `document.querySelector('.room-bar select')`);
    if (room) {
      await click(page, ...room, 500);
      await page.eval(`(() => { const s = document.querySelector('.room-bar select'); s.value = 'kitchen'; s.dispatchEvent(new Event('change')); s.blur(); })()`);
      await sleep(1800);
    }
    await open(page, ctl, lang, "#assembly", { forget: ["woodcam.cost.labour", "woodcam.cost.quote"] });
    await tool(page, "job_cost");
    for (let i = 0; i < 40; i++) { if (await page.eval(`!!document.querySelector('#cost ul.cost-lines li')`)) break; await sleep(100); }
    await sleep(600);
    const lines = await page.eval(`[...document.querySelectorAll('#cost ul.cost-lines li')].slice(0, 6).map((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width * 0.6, r.y + r.height / 2]; })`);
    for (const l of lines ?? []) { await glide(page, ...l, 350); await sleep(250); }
    await sleep(1200);
  },
};

// ------------------------------------------------------------------ run

const vite = await serve(PORT, origin);
let page;
let cdp;
try {
  page = await launch({ port: CDP, width: W, height: H });
  cdp = await side();
  await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: POINTER });
  for (const lang of langs) {
    const out = join(site, "static", "video", lang);
    mkdirSync(out, { recursive: true });
    for (const [name, scene] of Object.entries(CLIPS)) {
      if (only.length && !only.includes(name)) continue;
      pointer = [W * 0.5, H * 0.6];
      // Loaded once before filming, so the first frames are not the page arriving.
      await open(page, null, lang);
      await film(cdp, join(out, name), (ctl) => scene(page, lang, ctl));
      const problems = page.problems.splice(0).filter((p) => !/woodCAM: \S+ failed: |favicon/.test(p.text));
      if (problems.length) console.warn(`  ${lang}/${name}: ${problems.map((p) => p.text).join(" | ").slice(0, 400)}`);
    }
  }
} finally {
  cdp?.close();
  await page?.close();
  vite.kill("SIGKILL");
}
