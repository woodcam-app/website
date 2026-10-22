// Records the feature clips the home page plays, from the real woodCAM interface.
//
// The app's repository already runs its interface in a headless Chrome against the core's
// recorded replies, for its end-to-end sweep and the guide's screenshots (ui/e2e). This
// script borrows that rig — the Vite server with the mocked core, and the browser driver —
// and films a scripted session per clip with the DevTools screencast, then has ffmpeg
// make it an MP4. So a clip shows what the interface draws, not a mock-up, and a new
// version of the app is filmed again by running this once more.
//
//   WOODCAM_E2E_PORT=5261 node --experimental-websocket tools/record-videos.mjs [--only=sketch,cnc]
//
// WOODCAM_APP points at the app's repository (default ../woodCAM); its ui/ needs
// `pnpm install` once. WOODCAM_E2E_PORT moves the Vite server off a sweep running on the
// default port. The interface is filmed in English, for every language of the site; clips
// land in static/video/en/<name>.mp4, with a poster .jpg.
//
// A clip plays at half its width on the home page, so each one is filmed at twice the
// window's pixels and a camera closes in on what the scene shows (`ctl.look`); scenes are
// paced for a reader, the result of each step held on screen.
//
// The mock answers only what was recorded, so the scenes stay on paths it answers with
// the right geometry (see ui/e2e/mock.ts): a groove at the recording's values is previewed
// but never added, a sketch is drawn where the recorded rectangle and circle are, and the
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
const langs = args.find((a) => a.startsWith("--lang="))?.slice(7).split(",") ?? ["en"];
const W = 1280;
const H = 800;
/// Filmed at twice the pixels, so a shot zoomed onto a feature stays sharp in the clip.
const DPR = 2;
// Other sessions run the e2e sweep and its browser on their own ports: WOODCAM_E2E_PORT
// moves this one off theirs, and the browser's debugging port follows it.
const PORT = Number(process.env.WOODCAM_E2E_PORT ?? 5233);
const CDP = PORT + 4100;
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
/// for a page load between two shots. `look(rect, ms)` moves the clip's camera onto a
/// region of the window, in CSS pixels ([x, y, width, height]; null is the whole window):
/// a feature is a few hundred pixels of a 1280 window, too small to see in a clip played
/// at half that width on the page, so each shot closes in on what it shows.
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
  // The camera's moves, on the frames' clock: from `t0` to `t1` it travels from the window
  // `from` to `to`, each [centre x, centre y, width] in CSS pixels, then stays there.
  const moves = [];
  let shot = [W / 2, H / 2, W];
  let posterAt = null;
  const now = () => Date.now() / 1000 - offset;
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 90, maxWidth: W * DPR, maxHeight: H * DPR, everyNthFrame: 1 });
  const ctl = {
    cut() { rolling = false; pausedAt = Date.now() / 1000; },
    roll() { offset += Date.now() / 1000 - pausedAt; rolling = true; },
    /// The clip's poster is the frame filmed now.
    poster() { posterAt = now(); },
    /// Frames `rect` with a margin, no closer than 2.2 times (beyond, the pixels show).
    async look(rect, ms = 1100, margin = 1.15) {
      let to = [W / 2, H / 2, W];
      if (rect) {
        const [x, y, w, h] = rect;
        const width = Math.min(W, Math.max(W / 2.2, Math.max(w, (h * W) / H) * margin));
        const half = [width / 2, (width * H) / W / 2];
        to = [Math.min(W - half[0], Math.max(half[0], x + w / 2)), Math.min(H - half[1], Math.max(half[1], y + h / 2)), width];
      }
      const t0 = now();
      moves.push({ t0, t1: t0 + ms / 1000, from: shot, to });
      shot = to;
      await sleep(ms);
    },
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
  const start = frames[0].t;
  const list = frames.map((f, i) => `file '${f.name}'\nduration ${Math.max(0.001, (frames[i + 1]?.t ?? f.t + 0.5) - f.t).toFixed(4)}`).join("\n");
  writeFileSync(join(dir, "list.txt"), `${list}\nfile '${frames.at(-1).name}'\n`);
  // The camera as zoompan expressions of the clip's time: a nest of ifs, one level per move,
  // eased in and out. Positions are in the frames' pixels (DPR times the CSS ones).
  const T = "(on/25)";
  const track = (k) => {
    let e = `${shot[k] * DPR}`;
    for (const m of [...moves].reverse()) {
      const t0 = (m.t0 - start).toFixed(3);
      const t1 = (m.t1 - start).toFixed(3);
      const s = `clip((${T}-${t0})/(${t1}-${t0}),0,1)`;
      const ease = `(${s}*${s}*(3-2*${s}))`;
      const a = m.from[k] * DPR;
      const b = m.to[k] * DPR;
      e = `if(lt(${T},${t0}),${a},if(lt(${T},${t1}),${a}+(${b - a})*${ease},${e}))`;
    }
    return e;
  };
  // Before the first move the camera is where the first move starts.
  const [cx, cy, cw] = [0, 1, 2].map(track);
  const ch = `(${cw})*${H / W}`;
  const zoom = `z='${W * DPR}/(${cw})':x='clip(${cx}-(${cw})/2,0,iw-(${cw}))':y='clip(${cy}-${ch}/2,0,ih-${ch})'`;
  writeFileSync(join(dir, "filter.txt"), `fps=25,scale=${W * DPR}:${H * DPR},zoompan=${zoom}:d=1:fps=25:s=${W}x${H},format=yuv420p`);
  const run = (a) => {
    const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...a], { cwd: dir, stdio: "inherit" });
    if (r.status !== 0) throw new Error(`ffmpeg failed for ${file}`);
  };
  run(["-f", "concat", "-safe", "0", "-i", "list.txt", "-filter_script:v", "filter.txt", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-tune", "animation", "-movflags", "+faststart", "-an", `${file}.mp4`]);
  const seconds = frames.at(-1).t - start;
  run(["-ss", (posterAt !== null ? posterAt - start : seconds * 0.6).toFixed(2), "-i", `${file}.mp4`, "-frames:v", "1", "-q:v", "4", `${file}.jpg`]);
  rmSync(dir, { recursive: true, force: true });
  console.log(`  ${file.replace(site + "/", "")}.mp4 — ${frames.length} frames, ${seconds.toFixed(1)} s`);
}

// ------------------------------------------------------------------ driving the window

// Paced for a reader, not a test: the pointer travels at a hand's speed and each result is
// held on screen long enough to be looked at before the next step.
const visibleTool = (c) => `[...document.querySelectorAll('.tool[data-command="${c}"]')].find((b) => b.offsetParent !== null && getComputedStyle(b).visibility !== 'hidden')`;
let pointer = [W / 2, H / 2];

/// Calls `at(e)` along an eased path from 0 to 1 that takes `ms` of the clock, however
/// long each call takes: a browser drawing at twice the pixels answers slower than a
/// count of steps would assume.
async function ease(ms, at) {
  const t0 = Date.now();
  for (;;) {
    const s = Math.min(1, (Date.now() - t0) / ms);
    await at(0.5 - Math.cos(Math.PI * s) / 2);
    if (s >= 1) return;
    await sleep(16);
  }
}
/// Moves the pointer to (x, y) the way a hand does, over `ms`.
async function glide(page, x, y, ms = 900) {
  const [x0, y0] = pointer;
  await ease(ms, (e) => page.hover(x0 + (x - x0) * e, y0 + (y - y0) * e));
  pointer = [x, y];
}
async function click(page, x, y, ms = 850) {
  await glide(page, x, y, ms);
  await sleep(150);
  await page.mouse(x, y);
}
/// A drag with the left button, from where the pointer is to (x, y), over `ms`.
async function drag(page, x, y, ms = 2400, shift = false) {
  const [x0, y0] = pointer;
  const modifiers = shift ? 8 : 0;
  const mouse = (type, px, py, more = {}) => cdp.send("Input.dispatchMouseEvent", { type, x: px, y: py, modifiers, ...more });
  await mouse("mouseMoved", x0, y0);
  await mouse("mousePressed", x0, y0, { button: "left", buttons: 1, clickCount: 1 });
  await ease(ms, (e) => mouse("mouseMoved", x0 + (x - x0) * e, y0 + (y - y0) * e, { button: "left", buttons: 1 }));
  await mouse("mouseReleased", x, y, { button: "left", buttons: 0, clickCount: 1 });
  await sleep(120);
  pointer = [x, y];
}
async function center(page, expr) {
  return page.eval(`(() => { const e = ${expr}; if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
}
/// The box of the first visible element `selector` matches, [x, y, width, height].
async function box(page, selector) {
  return page.eval(`(() => { const e = [...document.querySelectorAll(${JSON.stringify(selector)})].find((e) => e.offsetParent !== null || e.getClientRects().length); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; })()`);
}
/// Clicks a ribbon button, its tab first when it is on another — with the pointer.
async function tool(page, command) {
  if (!(await page.eval(`!!${visibleTool(command)}`))) {
    const tab = await page.eval(`(() => { const tabs = [...document.querySelectorAll('.tab')]; const was = document.querySelector('.tab[aria-selected=true]'); for (const t of tabs) { t.click(); if (${visibleTool(command)}) { const r = t.getBoundingClientRect(); was?.click(); return [r.x + r.width / 2, r.y + r.height / 2]; } } return null; })()`);
    if (!tab) throw new Error(`no button for ${command}`);
    await click(page, ...tab, 800);
    await sleep(600);
  }
  let at = await center(page, visibleTool(command));
  for (let i = 0; !at && i < 20; i++) {
    // The tab's click landed while the window was still settling: once more, directly.
    await page.eval(`(() => { for (const t of document.querySelectorAll('.tab')) { t.click(); if (${visibleTool(command)}) return; } })()`);
    await sleep(150);
    at = await center(page, visibleTool(command));
  }
  if (!at) throw new Error(`no button for ${command}`);
  await click(page, ...at, 850);
  await sleep(500);
}
async function canvas(page) {
  return page.eval(`(() => { const r = document.querySelector('#app canvas').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; })()`);
}
/// Sets a range input to `to` through input events over `ms`, so the change is seen.
async function slide(page, selector, from, to, ms = 2500) {
  await ease(ms, (e) => page.eval(`(() => { const s = document.querySelector(${JSON.stringify(selector)}); if (!s) return; s.value = ${from + (to - from) * e}; s.dispatchEvent(new Event('input', { bubbles: true })); })()`));
}
async function wheel(page, x, y, deltaY, times = 6, gap = 90) {
  for (let i = 0; i < times; i++) {
    await page.eval(`document.querySelector('#app canvas').dispatchEvent(new WheelEvent('wheel', { deltaY: ${deltaY}, clientX: ${x}, clientY: ${y}, bubbles: true, cancelable: true }))`);
    await sleep(gap);
  }
}
/// Types into a field the way a hand does: clicked, cleared, typed, then Tab.
async function typeInto(page, selector, text) {
  const at = await center(page, `document.querySelector(${JSON.stringify(selector)})`);
  if (!at) return false;
  await click(page, ...at, 800);
  await page.eval(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.focus(); e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await sleep(250);
  for (const ch of text) { await page.eval(`(() => { const e = document.activeElement; e.value += ${JSON.stringify(ch)}; e.dispatchEvent(new Event('input', { bubbles: true })); })()`); await sleep(110); }
  await page.eval(`(() => { const e = document.activeElement; e.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  await sleep(300);
  await page.key("Tab");
  return true;
}
async function open(page, ctl, lang, hash = "", { welcome = false, forget = [] } = {}) {
  ctl?.cut();
  await page.goto(`${origin}?lang=${lang}${hash}`);
  await page.eval(`(() => { sessionStorage.clear(); ${forget.map((k) => `localStorage.removeItem(${JSON.stringify(k)});`).join("")} })()`);
  if (forget.length) await page.goto(`${origin}?lang=${lang}${hash}`);
  if (!welcome) {
    // The welcome opens once the core has answered whether to show it, a moment after the
    // ribbon: waited for, then closed, or the first shot is of it.
    const shown = `(() => { const o = document.querySelector('.welcome-overlay'); return !!o && getComputedStyle(o).display !== 'none' && o.getBoundingClientRect().width > 0; })()`;
    for (let i = 0; i < 25 && !(await page.eval(shown)); i++) await sleep(100);
    for (let i = 0; i < 10 && (await page.eval(shown)); i++) {
      await page.eval(`document.querySelector('.welcome-foot button:last-child')?.click()`);
      await sleep(150);
    }
  }
  await page.eval(POINTER);
  await page.hover(...pointer);
  await sleep(900);
  ctl?.roll();
}

/// The recording holds the new sketch only as it ends, rectangle and circle drawn, so the
/// core's own lines for it are given back in the order they were drawn: none until the
/// rectangle is added, its four lines (the first records) until the circle is, then all.
const SKETCH_AS_DRAWN = `(() => {
  const core = window.__TAURI_INTERNALS__; const invoke = core.invoke; let drawn = 0;
  core.invoke = async (cmd, args) => {
    if (cmd === 'add_rectangle') drawn = Math.max(drawn, 1);
    if (cmd === 'add_circle') drawn = 2;
    const r = await invoke(cmd, args);
    if (drawn < 2 && args?.id === 5 && r instanceof ArrayBuffer) {
      if (drawn === 1 && cmd === 'sketch_lines' && !args.construction) return r.slice(0, 4 * 24);
      if (drawn === 1 && cmd === 'sketch_entities') return r.slice(0, 4 * 30);
      if (/^sketch_(lines|entities|snap_points)$/.test(cmd)) return new ArrayBuffer(0);
    }
    return r;
  };
})()`;

// ------------------------------------------------------------------ the clips

// The 3D view, between the feature tree and the properties panel.
const STAGE = [240, 116, 780, 658];

const CLIPS = {
  /// The hero: the board turned in the view, the carcass exploded, the room.
  async overview(page, lang, ctl) {
    await open(page, ctl, lang);
    const [x, y, w, h] = STAGE;
    await sleep(800);
    await ctl.look(STAGE, 1400);
    await glide(page, x + w * 0.66, y + h * 0.5, 900);
    await drag(page, x + w * 0.4, y + h * 0.42, 3200);
    await sleep(900);
    await drag(page, x + w * 0.55, y + h * 0.56, 2400);
    await sleep(1200);
    await open(page, ctl, lang, "#assembly");
    await ctl.look(null, 1);
    await tool(page, "explode");
    await ctl.look(STAGE, 1100);
    ctl.poster();
    await slide(page, ".explode-control input[type=range]", 0, 100, 2800);
    await sleep(1800);
    await slide(page, ".explode-control input[type=range]", 100, 0, 2200);
    await sleep(900);
    await open(page, ctl, lang);
    await ctl.look(null, 1);
    await tool(page, "room_preview");
    await sleep(800);
    await ctl.look(STAGE, 1200);
    await glide(page, x + w * 0.8, y + h * 0.2, 900);
    await drag(page, x + w * 0.55, y + h * 0.24, 3200);
    await sleep(2200);
  },

  /// A new sketch on the top plane: a rectangle and a circle drawn on it, then measured.
  async sketch(page, lang, ctl) {
    await open(page, ctl, lang);
    await page.eval(SKETCH_AS_DRAWN);
    await sleep(600);
    await tool(page, "sketch");
    const form = await box(page, "#properties");
    if (form) await ctl.look([form[0], form[1], form[2], 260], 1000);
    await sleep(1400);
    const send = await center(page, `[...document.querySelectorAll('#properties button[type=submit], .command button[type=submit]')].find((b) => b.offsetParent !== null && !b.disabled)`);
    if (send) await click(page, ...send, 900);
    await sleep(600);
    // The sample board seen from the top: 600 x 300 mm, its origin at the lower left
    // corner, 0.853 px a millimetre.
    const at = (mx, my) => [372 + mx * 0.853, 571 - my * 0.853];
    const wide = [240, 40, 660, 560];
    const close = [330, 290, 600, 300];
    await ctl.look(wide, 1200);
    await sleep(700);
    await tool(page, "rectangle");
    await ctl.look(close, 1000);
    await click(page, ...at(100, 50), 1100);
    await glide(page, ...at(300, 150), 2200);
    await sleep(250);
    await page.mouse(...pointer);
    await sleep(1600);
    await ctl.look(wide, 900);
    await tool(page, "circle");
    await ctl.look(close, 900);
    await click(page, ...at(450, 150), 1100);
    await glide(page, ...at(490, 150), 1500);
    await sleep(250);
    await page.mouse(...pointer);
    ctl.poster();
    await sleep(1800);
    await ctl.look(wide, 900);
    await tool(page, "dimension");
    await ctl.look(close, 900);
    await glide(page, ...at(200, 50), 1200);
    await sleep(500);
    await page.mouse(...pointer);
    await glide(page, ...at(200, 25), 1000);
    await sleep(2400);
    await page.key("Escape");
    await sleep(800);
    await ctl.look(null, 1200);
    await sleep(1500);
  },

  /// A groove: the board's top face picked, the router's settings typed, the cut previewed.
  async operations(page, lang, ctl) {
    await open(page, ctl, lang);
    const [x, y, w, h] = STAGE;
    await ctl.look(STAGE, 1100);
    await click(page, x + w * 0.5, y + h * 0.45, 1000);
    await sleep(1200);
    await ctl.look(null, 900);
    await tool(page, "groove");
    await sleep(500);
    const form = await box(page, "#properties");
    if (form) await ctl.look([form[0] - 20, form[1], form[2] + 20, 420], 1100);
    await sleep(900);
    // The settings the recorded preview was made with: 50 mm from the fence, 12 mm wide.
    await typeInto(page, "#properties input[name=offset]", "50 mm");
    await sleep(700);
    await typeInto(page, "#properties input[name=width]", "12 mm");
    await sleep(1000);
    // The preview runs across the board's left end: closer to it, slowly.
    const end = [x + w * 0.233, y + h * 0.71];
    await ctl.look(STAGE, 1000);
    await glide(page, ...end, 1000);
    await wheel(page, ...end, -100, 10, 140);
    await sleep(600);
    await ctl.look([end[0] - 160, end[1] - 170, 360, 260], 1400);
    ctl.poster();
    await sleep(2500);
    await glide(page, x + w * 0.62, y + h * 0.3, 900);
    await drag(page, x + w * 0.38, y + h * 0.42, 2800);
    await sleep(1500);
    // Back far enough to read the settings beside the cut they make.
    await ctl.look([x + 60, y + 60, W - x - 60, h - 120], 1400);
    await sleep(2500);
  },

  /// The carcass: turned, exploded and closed, then cut by the section plane.
  async assembly(page, lang, ctl) {
    await open(page, ctl, lang, "#assembly");
    const [x, y, w, h] = STAGE;
    await ctl.look(STAGE, 1200);
    await glide(page, x + w * 0.65, y + h * 0.55, 900);
    await drag(page, x + w * 0.45, y + h * 0.5, 2800);
    await sleep(1200);
    await ctl.look(null, 900);
    await tool(page, "explode");
    await ctl.look(STAGE, 1000);
    ctl.poster();
    await slide(page, ".explode-control input[type=range]", 0, 100, 2800);
    await sleep(1800);
    await slide(page, ".explode-control input[type=range]", 100, 0, 2200);
    await sleep(700);
    await page.key("Escape");
    await ctl.look(null, 900);
    await tool(page, "section_view");
    await sleep(500);
    const bar = await box(page, ".section-bar");
    await ctl.look(bar ? [x, bar[1] - 10, w, h - (bar[1] - y) + 10] : STAGE, 1100);
    await sleep(1200);
    const range = ".section-bar input[type=range]";
    if (await page.eval(`!!document.querySelector(${JSON.stringify(range)})`)) {
      const at = await center(page, `document.querySelector(${JSON.stringify(range)})`);
      await glide(page, ...at, 900);
      const v = await page.eval(`(() => { const s = document.querySelector(${JSON.stringify(range)}); return [Number(s.min), Number(s.max), Number(s.value)]; })()`);
      await slide(page, range, v[2], v[0] + (v[1] - v[0]) * 0.2, 2200);
      await sleep(900);
      await slide(page, range, v[0] + (v[1] - v[0]) * 0.2, v[2], 2200);
      await sleep(900);
    }
    const flip = await center(page, `document.querySelector('.section-bar button[data-i18n="section.bar.flip"]')`);
    if (flip) { await click(page, ...flip, 900); await sleep(1500); }
    await glide(page, x + w * 0.6, y + h * 0.6, 900);
    await drag(page, x + w * 0.42, y + h * 0.52, 2600);
    await sleep(2000);
  },

  /// New cabinet: the kind, a drawer bank, doors and a face frame, field by field, and
  /// the cut list it will build.
  async cabinet(page, lang, ctl) {
    await open(page, ctl, lang, "#assembly/new-cabinet");
    await sleep(500);
    const dialog = await box(page, ".cabinet-box");
    await ctl.look(dialog, 1200);
    await sleep(900);
    // A field below the dialog's fold is scrolled to first, as a hand would.
    const reach = async (name) => {
      await page.eval(`(() => { const e = document.querySelector('.cabinet-box [name=${name}]'); const r = e?.getBoundingClientRect(); if (r && r.bottom > ${H - 60}) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); })()`);
      await sleep(700);
    };
    const set = async (name, value, event) => {
      await reach(name);
      const field = await box(page, `.cabinet-box [name=${name}]`);
      if (!field) return;
      await ctl.look([dialog[0], field[1] - 110, dialog[2], 240], 900);
      await click(page, field[0] + field[2] / 2, field[1] + field[3] / 2, 900);
      await page.eval(`(() => { const s = document.querySelector('.cabinet-box [name=${name}]'); s.value = ${JSON.stringify(value)}; s.dispatchEvent(new Event('${event}', { bubbles: true })); s.blur(); })()`);
      await sleep(1500);
    };
    await set("kind", "base", "change");
    await set("drawer_count", "3", "input");
    await set("door_count", "2", "input");
    await set("door_style", "cope_and_stick", "change");
    await reach("face_frame");
    const ff = await box(page, ".cabinet-box [name=face_frame]");
    if (ff) {
      await ctl.look([dialog[0], ff[1] - 110, dialog[2], 240], 900);
      await click(page, ff[0] + ff[2] / 2, ff[1] + ff[3] / 2, 900);
      await sleep(1500);
    }
    // The list of what it will build, scrolled to and read: the dialog scrolls itself.
    await page.eval(`document.querySelector('.cabinet-box').scrollBy({ top: 10000, behavior: 'smooth' })`);
    await sleep(1200);
    const list = await page.eval(`(() => { const box = document.querySelector('.cabinet-box').getBoundingClientRect(); const h = [...document.querySelectorAll('.cabinet-box h3')].at(-1)?.getBoundingClientRect(); return h ? [box.x, h.y - 10, box.width, box.bottom - h.y + 10] : null; })()`);
    await ctl.look(list ?? [dialog[0], dialog[1] + dialog[3] - 300, dialog[2], 300], 1200);
    ctl.poster();
    await glide(page, dialog[0] + dialog[2] * 0.5, (list ? list[1] + 60 : dialog[1] + dialog[3] - 200), 900);
    await sleep(3200);
    await ctl.look(null, 1200);
    await sleep(1200);
  },

  /// The shop documents of the board: cut sheet, drawing, stock layout and saw sequence.
  async shop(page, lang, ctl) {
    await open(page, ctl, lang, "", { forget: ["woodcam.stockLayout"] });
    await tool(page, "cut_sheet");
    await sleep(800);
    const sheet = await box(page, "#cut-sheet");
    if (sheet) await ctl.look([sheet[0], sheet[1], sheet[2], Math.min(sheet[3], 480)], 1200);
    await sleep(1800);
    await glide(page, sheet ? sheet[0] + sheet[2] * 0.5 : W * 0.5, H * 0.55, 900);
    for (let i = 0; i < 10; i++) { await page.eval(`document.querySelector('#cut-sheet .body, #cut-sheet section, #cut-sheet')?.scrollBy({ top: 40 })`); await sleep(220); }
    await sleep(1600);
    await ctl.look(null, 900);
    await page.key("Escape");
    await tool(page, "drawing");
    await sleep(1200);
    const drawing = await box(page, "#drawing figure, #drawing svg, #drawing");
    if (drawing) await ctl.look(drawing, 1200);
    ctl.poster();
    await sleep(3000);
    await ctl.look(null, 900);
    await page.key("Escape");
    await tool(page, "saw_sequence");
    for (let i = 0; i < 30; i++) { if (await page.eval(`!!document.querySelector('#stock-layout .summary')?.textContent`)) break; await sleep(100); }
    const layout = await box(page, "#stock-layout");
    if (layout) await ctl.look([layout[0], layout[1] + layout[3] * 0.25, layout[2], layout[3] * 0.6], 1200);
    await sleep(2600);
    const toggle = await center(page, `document.querySelector('#stock-layout header button.saw-toggle')`);
    if (toggle) {
      if (layout) await ctl.look([layout[0], layout[1], layout[2], layout[3] * 0.5], 900);
      await click(page, ...toggle, 900);
      await sleep(900);
      if (layout) await ctl.look([layout[0], layout[1] + layout[3] * 0.3, layout[2], layout[3] * 0.6], 1100);
      await sleep(2600);
    }
  },

  /// The board's program planned, then simulated in the blank, then a job nested.
  async cnc(page, lang, ctl) {
    await open(page, ctl, lang);
    await tool(page, "gcode");
    await sleep(600);
    const panel = await box(page, "#gcode");
    if (panel) await ctl.look([panel[0], panel[1], panel[2], 260], 1100);
    // The plan read down: the setup, then the tools it takes.
    const tools = await page.eval(`[...document.querySelectorAll('#gcode li')].slice(0, 3).map((e) => { const r = e.getBoundingClientRect(); return [r.x + 120, r.y + r.height / 2]; })`);
    for (const t of tools ?? []) { await glide(page, ...t, 900); await sleep(900); }
    await sleep(1200);
    if (panel) await ctl.look([panel[0], panel[1] + 230, panel[2], 300], 1100);
    await sleep(2200);
    await open(page, ctl, lang);
    await ctl.look(null, 1);
    await tool(page, "simulate");
    for (let i = 0; i < 40; i++) { if (await page.eval(`/\\d:\\d\\d/.test(document.querySelector('#simulation .clock')?.textContent ?? '')`)) break; await sleep(100); }
    // The panel covers the right of the view: the blank drawn smaller and moved left of it.
    const [x, y, w, h] = STAGE;
    await glide(page, x + w * 0.3, y + h * 0.55, 900);
    await wheel(page, x + w * 0.5, y + h * 0.55, 100, 6, 90);
    // Shift+drag pans; it starts on the view, not on the panel, or it selects its text.
    await drag(page, x + w * 0.05, y + h * 0.5, 1400, true);
    await sleep(400);
    const sim = await box(page, "#simulation");
    const left = sim ? sim[0] - x : w * 0.5;
    await ctl.look([x, y + h * 0.2, left, h * 0.6], 1100);
    const play = await center(page, `document.querySelector('#simulation .controls .play')`);
    if (play) {
      await ctl.look([x, y, (play[0] - x) + 120, h * 0.7], 900);
      await click(page, ...play, 900);
      await ctl.look([x, y + h * 0.2, left, h * 0.6], 1000);
    }
    ctl.poster();
    await glide(page, x + 40, y + h * 0.85, 900);
    await sleep(8000);
    await open(page, ctl, lang, "#assembly");
    await ctl.look(null, 1);
    await tool(page, "nest_cnc");
    for (let i = 0; i < 40; i++) { if (await page.eval(`!!document.querySelector('#nest figure img')`)) break; await sleep(100); }
    await sleep(500);
    const nest = await box(page, "#nest figure");
    if (nest) await ctl.look(nest, 1200);
    await glide(page, nest ? nest[0] + nest[2] * 0.4 : W * 0.55, nest ? nest[1] + nest[3] * 0.5 : H * 0.55, 1000);
    await sleep(3000);
  },

  /// The room preview turned and changed, then the job's cost.
  async presentation(page, lang, ctl) {
    await open(page, ctl, lang);
    await tool(page, "room_preview");
    await sleep(800);
    const [x, y, w, h] = STAGE;
    await ctl.look(STAGE, 1200);
    await glide(page, x + w * 0.85, y + h * 0.2, 900);
    await drag(page, x + w * 0.62, y + h * 0.24, 3000);
    ctl.poster();
    await sleep(1600);
    const room = await center(page, `document.querySelector('.room-bar select')`);
    if (room) {
      await ctl.look([x, y, w * 0.7, h * 0.5], 900);
      await click(page, ...room, 900);
      await page.eval(`(() => { const s = document.querySelector('.room-bar select'); s.value = 'kitchen'; s.dispatchEvent(new Event('change')); s.blur(); })()`);
      await sleep(900);
      await ctl.look(STAGE, 1000);
      await sleep(2200);
    }
    await open(page, ctl, lang, "#assembly", { forget: ["woodcam.cost.labour", "woodcam.cost.quote"] });
    await ctl.look(null, 1);
    await tool(page, "job_cost");
    for (let i = 0; i < 40; i++) { if (await page.eval(`!!document.querySelector('#cost ul.cost-lines li')`)) break; await sleep(100); }
    await sleep(500);
    const cost = await box(page, "#cost");
    if (cost) await ctl.look([cost[0], cost[1], cost[2], 360], 1200);
    await sleep(1500);
    // Down to the machining and the total, where the job's price is.
    await page.eval(`(() => { for (const e of [document.querySelector('#cost'), ...document.querySelectorAll('#cost *')]) if (e.scrollHeight > e.clientHeight + 20 && getComputedStyle(e).overflowY !== 'visible') e.scrollBy({ top: 10000, behavior: 'smooth' }); })()`);
    await sleep(1000);
    if (cost) await ctl.look([cost[0], cost[1] + cost[3] - 380, cost[2], 380], 1200);
    const lines = await page.eval(`[...document.querySelectorAll('#cost ul.cost-lines li')].filter((e) => { const r = e.getBoundingClientRect(); return r.bottom > ${H} - 380 && r.bottom < ${H}; }).slice(-6).map((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width * 0.6, r.y + r.height / 2]; })`);
    for (const l of lines ?? []) { await glide(page, ...l, 700); await sleep(500); }
    await sleep(1500);
    await sleep(1500);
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
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: DPR, mobile: false });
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
