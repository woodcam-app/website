// Copies the user guide from the application's repository into the site.
//
// The guide is written once, in the app's repo (docs/user, see its README), and the app
// builds it in so it works offline. The site shows the same pages rather than a second
// copy that would drift: this script is the only way pages get into content/*/docs, and
// running it again replaces them.
//
//   node tools/sync-docs.mjs [path to the woodCAM repository]   (default ../woodCAM)
//
// What changes on the way:
// - the first line, `# Title`, becomes the page's front matter title;
// - each page's place in the contents is taken from the order the English index links it,
//   under the index's level-2 heading it is listed beneath (the app's contents do the
//   same), and the words after its link become its description;
// - `../img/en/x.png` becomes `docs/img/en/x.png`, the image render hook makes it a URL
//   under the site's base. A picture missing in a language is taken from img/en/, then
//   from img/, as the app's viewer does;
// - links between pages (`first-part.md#groove`) are left as they are: the link render
//   hook resolves them to the page in the reader's language.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const app = resolve(process.argv[2] ?? join(import.meta.dirname, "..", "..", "woodCAM"));
const src = join(app, "docs", "user");
const site = resolve(import.meta.dirname, "..");
const LANGS = ["en", "fr"];

if (!existsSync(join(src, "en", "index.md"))) {
  console.error(`no guide at ${src}: pass the woodCAM repository as the first argument`);
  process.exit(1);
}

/// The index's sections, in order, each with the pages it links: [{ anchor, title, pages: [{ name, blurb }] }].
function sections(index) {
  const out = [];
  let current = null;
  let item = null;
  for (const line of index.split("\n")) {
    const h = line.match(/^## (.*?)\s*\{#([a-z0-9-]+)\}\s*$/);
    if (h) {
      current = { title: h[1], anchor: h[2], pages: [] };
      out.push(current);
      item = null;
      continue;
    }
    const li = line.match(/^- \[([^\]]+)\]\(([a-z0-9-]+)\.md\)\s*[:：]?\s*(.*)$/);
    if (li && current) {
      item = { name: li[2], blurb: li[3].trim() };
      current.pages.push(item);
      continue;
    }
    // A list item's continuation line, indented under it.
    if (item && /^\s{2,}\S/.test(line)) item.blurb += ` ${line.trim()}`;
    else item = null;
  }
  return out.filter((s) => s.pages.length);
}

const yaml = (s) => JSON.stringify(s);
const order = new Map();
sections(readFileSync(join(src, "en", "index.md"), "utf8"))
  .flatMap((s) => s.pages)
  .forEach((p, i) => order.has(p.name) || order.set(p.name, i + 1));

for (const lang of LANGS) {
  const out = join(site, "content", lang, "docs");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const groups = sections(readFileSync(join(src, lang, "index.md"), "utf8"));
  const placed = new Map();
  groups.forEach((g, gi) => g.pages.forEach((p) => placed.has(p.name) || placed.set(p.name, { group: g, groupWeight: gi + 1, blurb: p.blurb })));

  const names = readdirSync(join(src, "en")).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));
  for (const name of names) {
    // An untranslated page is shown in English, as the app shows it.
    const file = existsSync(join(src, lang, `${name}.md`)) ? join(src, lang, `${name}.md`) : join(src, "en", `${name}.md`);
    const text = readFileSync(file, "utf8");
    const [first, ...rest] = text.split("\n");
    const title = first.replace(/^#\s+/, "").trim();
    const body = rest.join("\n").replace(/\]\(\.\.\/img\/([^)\s]+)\)/g, (_, path) => `](${image(path, lang)})`);
    const where = placed.get(name);
    const fm = [
      "---",
      `title: ${yaml(title)}`,
      `weight: ${name === "index" ? 0 : (order.get(name) ?? 900)}`,
      ...(where ? [`group: ${yaml(where.group.title)}`, `group_anchor: ${yaml(where.group.anchor)}`, `group_weight: ${where.groupWeight}`, `description: ${yaml(sentence(plain(where.blurb)))}`] : name === "index" ? [] : ["group_weight: 99"]),
      ...(file.includes(`/en/`) && lang !== "en" ? ["untranslated: true"] : []),
      `source: ${yaml(`docs/user/${lang}/${name}.md`)}`,
      "---",
      "",
    ].join("\n");
    writeFileSync(join(out, name === "index" ? "_index.md" : `${name}.md`), fm + body.replace(/^\n+/, ""));
  }
  console.log(`${lang}: ${names.length} pages`);
}

/// `img/en/x.png` as the site serves it, falling back as the app does.
function image(path, lang) {
  const file = path.split("/").pop();
  for (const candidate of [path, `${lang}/${file}`, `en/${file}`, file]) {
    if (existsSync(join(src, "img", candidate))) return `docs/img/${candidate}`;
  }
  console.warn(`  missing image ${path}`);
  return `docs/img/${path}`;
}

/// A blurb as plain text for the description: no Markdown links or emphasis.
function plain(s) {
  return s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*`]/g, "");
}

const img = join(site, "static", "docs", "img");
rmSync(img, { recursive: true, force: true });
cpSync(join(src, "img"), img, { recursive: true });
console.log(`images copied to ${img}`);

/// The index's blurbs start in lower case after a colon; a card's description starts a sentence.
function sentence(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
