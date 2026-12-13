// Builds the printable lesson textbook: lessons/<id>.notes.json (slides + narration) and textbook.html (viewer).
// Run after editing lessons/src/*.js:  node scripts/build_notes.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const srcDir = path.join(ROOT, "lessons", "src");
for (const f of fs.readdirSync(srcDir).filter((f) => f.endsWith(".js"))) {
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(srcDir, f), "utf8").replace(/^(META|L|SC)=/gm, "this.$1="), ctx);
  const { META, L, SC } = ctx;
  fs.writeFileSync(path.join(ROOT, "lessons", `${META.id}.notes.json`), JSON.stringify({ META, L, SC }));
}
const tpl = fs.readFileSync(path.join(ROOT, "lessons", "_template.html"), "utf8");
const slideCss = tpl.slice(tpl.indexOf("<style>") + 7, tpl.indexOf("</style>"));
const viewer = fs.readFileSync(path.join(ROOT, "scripts", "textbook.tpl.html"), "utf8").replace("/*SLIDE_CSS*/", slideCss);
fs.writeFileSync(path.join(ROOT, "textbook.html"), viewer);
console.log("textbook.html + notes built");
