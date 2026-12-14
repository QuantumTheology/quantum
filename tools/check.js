/* QuantumTheology · tools/check.js
   Automatic checks, run by GitHub on every push (see .github/workflows/check.yml) and locally:
     node tools/check.js
   1. Every script parses.
   2. Every data file loads and the core counts are sane.
   3. Every local link and asset in every page points to a file that exists.
   4. Every in-page anchor on a standalone page points to an id that exists on the target page. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
let errors = 0;
const fail = (m) => { errors++; console.error("✗ " + m); };

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    if (f.startsWith(".") || f === "node_modules") continue;
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
const files = walk(ROOT).map(p => path.relative(ROOT, p).split(path.sep).join("/"));

/* 1. syntax */
for (const f of files.filter(f => f.endsWith(".js"))) {
  try { new vm.Script(fs.readFileSync(path.join(ROOT, f), "utf8"), { filename: f }); }
  catch (e) { fail("syntax error in " + f + ": " + e.message); }
}

/* 2. data loads */
const sandbox = { window: {}, console };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
const indexOrder = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/bundle.json"), "utf8")).js.filter(f => f.startsWith("data/"));
/* The bundle must be up to date with its sources. */
{
  const B = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/bundle.json"), "utf8"));
  const site = fs.readFileSync(path.join(ROOT, "js/site.js"), "utf8");
  for (const f of B.js) if (!site.includes(fs.readFileSync(path.join(ROOT, f), "utf8"))) fail("js/site.js is out of date with " + f + " (run node tools/build.js)");
  const css = fs.readFileSync(path.join(ROOT, "site.css"), "utf8");
  for (const f of B.css.concat(B.cssAfter || [])) if (!css.includes(fs.readFileSync(path.join(ROOT, f), "utf8"))) fail("site.css is out of date with " + f + " (run node tools/build.js)");
}
const dataFiles = [...indexOrder, ...files.filter(f => f.startsWith("data/") && f.endsWith(".js") && !indexOrder.includes(f)).sort()];
for (const f of dataFiles) {
  try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sandbox, { filename: f }); }
  catch (e) { fail("data file " + f + " failed to load: " + e.message); }
}
const Q = sandbox.window.QT || {};
const need = { axioms: 50, qa: 300, religions: 12, steelman: 10, debates: 5, calendar: 30, simple: 50 };
for (const k in need) if (!Q[k] || Q[k].length < need[k]) fail(`Q.${k} has ${(Q[k] || []).length} entries, expected at least ${need[k]}`);
if (Q.simple && Q.axioms && Q.simple.length !== Q.axioms.length) fail("Q.simple must have one entry per axiom");
(Q.qa || []).forEach((x, i) => { if (!x.q || !x.a || !x.b || !x.c) fail("Q&A " + (i + 1) + " is missing a field"); });

/* 3 + 4. links */
const htmlFiles = files.filter(f => f.endsWith(".html"));
const ids = {};
function idsOf(f) {
  if (!ids[f]) ids[f] = new Set([...fs.readFileSync(path.join(ROOT, f), "utf8").matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  return ids[f];
}
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, f), "utf8");
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|data:|javascript:)/.test(url)) continue;
    const [p0, hash] = url.split("#");
    let p = p0.split("?")[0];
    if (!p) continue;
    if (p.startsWith("/quantum/")) p = path.posix.relative(path.posix.dirname("/" + f), "/" + p.slice(9)) + (p.endsWith("/") ? "/" : "") || "./";                                   // pure #anchor: generated at runtime on index.html
    let target = path.posix.normalize(path.posix.join(path.posix.dirname(f), p));
    if (p.endsWith("/") || target === "." ) target = path.posix.join(target, "index.html");
    if (!files.includes(target)) { fail(`${f}: broken link → ${url}`); continue; }
    if (hash && target !== "index.html" && target.endsWith(".html") && !idsOf(target).has(hash)) fail(`${f}: missing anchor → ${url}`);
  }
}

console.log(errors ? `\n${errors} problem(s) found.` : `All checks passed: ${files.length} files, ${htmlFiles.length} pages, ${(Q.qa || []).length} Q&As.`);
process.exit(errors ? 1 : 0);
