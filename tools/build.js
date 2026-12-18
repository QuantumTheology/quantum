#!/usr/bin/env node
/* QuantumTheology · tools/build.js
   Builds standalone, search-engine-friendly, printable pages from the data files:
     topics/index.html            hub of everything
     topics/axioms.html           all 50 axioms in full
     topics/<category>.html       Q&A by category
     q/<slug>.html                one page per Q&A
     religions/<id>.html          one page per religion (+ religions/islam.html)
     topics/timeline.html, topics/glossary.html, topics/admitted.html, topics/atheism.html
     sources.html                 bibliography
   Also writes sitemap.xml and sw.js (offline mode).
   Run from the repo root:  node tools/build.js
   The interactive site (index.html) doesn't depend on any of this. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, "..");
const BASE = "https://quantumtheology.github.io/quantum/";
const TODAY = new Date().toISOString().slice(0, 10);

/* ---------- load data the same way the browser does ---------- */
const ctx = { window: {}, document: undefined, console };
ctx.window.QT = {};
vm.createContext(ctx);
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const BUNDLE = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/bundle.json"), "utf8"));
const dataFiles = BUNDLE.js.filter(f => (f.startsWith("data/") && f !== "data/pages.js") || f === "js/core.js");
if (fs.existsSync(path.join(ROOT, "data/sources.js"))) dataFiles.push("data/sources.js"); // bibliography: pages only
if (fs.existsSync(path.join(ROOT, "data/es.js"))) dataFiles.push("data/es.js");           // Spanish edition: pages only
for (const f of dataFiles) {
  try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f }); }
  catch (e) { /* core.js touches the DOM; data files don't */ if (f.startsWith("data/")) throw e; }
}
const Q = ctx.window.QT;
// glossary lives inside app.js
const appSrc = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const gStart = appSrc.indexOf("var GLOSSARY = ["), gEnd = appSrc.indexOf("];", gStart) + 2;
const gctx = {}; vm.runInNewContext(appSrc.slice(gStart, gEnd).replace("var GLOSSARY", "GLOSSARY"), gctx);
const GLOSS = gctx.GLOSSARY.concat(Q.glossExtra || []).map(g => ({ term: g[0], aliases: g[1], group: g[2], def: g[3] }));
const QA_CATS = [["sci", "Science"], ["god", "God & Logic"], ["mor", "Morality & Evil"], ["bib", "Bible & History"],
  ["con", "Bible Contradictions"], ["jes", "Jesus & Resurrection"], ["isl", "Islam"], ["jud", "Judaism"], ["rel", "Other Religions"], ["chu", "Catholic & Church"], ["den", "Christian Debates"], ["trend", "Trending Online"], ["hard", "Hard Questions"]];
const CAT = Object.fromEntries(QA_CATS);
const CAT_SLUG = { sci: "science", god: "god-and-logic", mor: "morality-and-evil", bib: "bible-and-history", con: "bible-contradictions",
  jes: "jesus-and-resurrection", isl: "islam-questions", jud: "judaism-questions", rel: "other-religions", chu: "catholic-and-church", den: "christian-debates", trend: "trending-online", hard: "hard-questions" };
const STR = { strong: "Lead with this", medium: "Good support", contested: "Handle with care" };

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plain = s => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
// keep only harmless inline tags from the data
const rich = s => String(s).replace(/<(?!\/?(i|em|strong|b|sup|sub|br)\b)[^>]*>/g, "");
const clip = (s, n) => { s = plain(s); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…"; };
function slugify(s, max = 70) {
  let t = plain(s).toLowerCase().replace(/[‘’'“”"]/g, "").replace(/&/g, " and ").normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (t.length > max) t = t.slice(0, max).replace(/-[^-]*$/, "");
  return t || "page";
}
const written = [];
function out(rel, html) {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
  written.push(rel);
}
// very small Bible-reference linker for static pages
const BOOKS = ["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther","Job","Psalms?","Proverbs","Ecclesiastes","Song of Solomon","Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel","Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi","Matthew","Mark","Luke","John","Acts","Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians","1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon","Hebrews","James","1 Peter","2 Peter","1 John","2 John","3 John","Jude","Revelation"];
const REF_RX = new RegExp("\\b(" + BOOKS.join("|") + ")\\s(\\d{1,3}(?::\\d{1,3}(?:[–-]\\d{1,3})?)?)", "g");
const linkRefs = html => html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => tag ? tag : text.replace(REF_RX, (r) =>
  '<a href="https://www.biblegateway.com/passage/?search=' + encodeURIComponent(r) + '&amp;version=ESV" rel="noopener noreferrer" target="_blank">' + r + "</a>"));
const body = s => linkRefs(rich(s));

function page({ rel, title, desc, h1, kicker, content, crumbs = [], jsonld }) {
  const depth = rel.split("/").length - 1, up = "../".repeat(depth);
  const url = BASE + rel.replace(/index\.html$/, "");
  const crumbHtml = crumbs.length ? '<nav class="crumbs" aria-label="Breadcrumb"><a href="' + up + 'topics/">All topics</a>' +
    crumbs.map(c => ' <span>›</span> ' + (c.href ? '<a href="' + up + c.href + '">' + esc(c.name) + "</a>" : esc(c.name))).join("") + "</nav>" : "";
  const ld = jsonld ? '<script type="application/ld+json">' + JSON.stringify(jsonld).replace(/</g, "\\u003c") + "</script>\n" : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} · QuantumTheology</title>
<meta name="description" content="${esc(clip(desc, 158))}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="QuantumTheology">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(clip(desc, 200))}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}img/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#06070f">
<link rel="icon" href="${up}img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}img/apple-touch-icon.png">
<link rel="stylesheet" href="${up}fonts/fonts.css">
<link rel="stylesheet" href="${up}pages.css">
${ld}</head>
<body>
<header class="pg-head">
  <a class="pg-logo" href="${up}">QUANTUM<span>THEOLOGY</span></a>
  <nav class="pg-nav"><a href="${up}topics/">Topics</a><a href="${up}#debate">Q&amp;A</a><a href="${up}sources.html">Sources</a><a class="pg-cta" href="${up}">Open the archive</a></nav>
</header>
<main class="pg">
  ${crumbHtml}
  ${kicker ? '<p class="pg-kicker">' + esc(kicker) + "</p>" : ""}
  <h1>${h1 || esc(title)}</h1>
  ${content}
  <div class="pg-tools"><button type="button" class="pg-btn" data-print>🖨 Print or save as PDF</button><a class="pg-btn" href="${up}">← Back to the interactive archive</a></div>
</main>
<footer class="pg-foot">
  <p>QuantumTheology · S-GUOT 2.0 · Every claim is sourced and stress-tested. <a href="${up}sources.html">See all sources</a>. Found a mistake? <a href="https://github.com/QuantumTheology/quantum/issues/new?title=${encodeURIComponent("Correction: " + clip(title, 70))}&amp;body=${encodeURIComponent("Page: " + url + "\n\nWhat's wrong (quote the sentence):\n\n\nWhat it should say, with a source:\n")}" target="_blank" rel="noopener noreferrer">Report it</a>.</p>
</footer>
<script src="${up}js/page.js"></script>
</body>
</html>
`;
}
const list = items => '<ul class="pg-list">' + items.join("") + "</ul>";

/* ---------- Q&A: one page each ---------- */
const used = new Set();
const qa = Q.qa.map((x, i) => {
  let s = slugify(x.q), k = s, n = 2;
  while (used.has(k)) k = s + "-" + n++;
  used.add(k);
  return Object.assign({}, x, { i, n: i + 1, slug: k });
});
const axByN = Object.fromEntries((Q.axioms || []).map(a => [a.n, a]));
for (const x of qa) {
  const same = qa.filter(y => y.c === x.c), pos = same.indexOf(x);
  const prev = same[pos - 1], next = same[pos + 1];
  const hard = x.c === "hard";
  const ax = x.x && axByN[x.x];
  const content = `
  <p class="pg-lede">${body(x.a)}</p>
  <section class="pg-card">
    <p class="pg-label">${hard ? "Topic" : "The fallacy"}</p><p>${body(x.f)}</p>
  </section>
  <section class="pg-card">
    <p class="pg-label">${hard ? "Going deeper" : "Full rebuttal"}</p><p>${body(x.b)}</p>
  </section>
  ${x.r2 ? `<section class="pg-card"><p class="pg-label">Round two: when they push back</p>${x.r2.map(r => `<p><strong>They say:</strong> ${body(r[0])}</p><p><strong>You answer:</strong> ${body(r[1])}</p>`).join("")}</section>` : ""}
  ${ax ? `<section class="pg-card pg-ax"><p class="pg-label">Related axiom</p><p><a href="../topics/axioms.html#axiom-${ax.n}">Axiom ${ax.n}: ${esc(plain(ax.title))}</a>. ${esc(plain(ax.claim))}</p></section>` : ""}
  <nav class="pg-pn">${prev ? `<a href="${prev.slug}.html">← ${esc(clip(prev.q, 70))}</a>` : "<span></span>"}${next ? `<a href="${next.slug}.html">${esc(clip(next.q, 70))} →</a>` : ""}</nav>
  <p class="pg-open"><a href="../#q-${x.n}">Open question ${x.n} in the interactive archive</a> to copy it, save it to your kit, or practice it in the Debate Arena.</p>`;
  out("q/" + x.slug + ".html", page({
    rel: "q/" + x.slug + ".html", title: plain(x.q).replace(/^“|”$/g, ""), desc: plain(x.a),
    kicker: (hard ? "Hard question" : "Objection") + " · " + CAT[x.c], h1: rich(x.q), content,
    crumbs: [{ name: CAT[x.c], href: "topics/" + CAT_SLUG[x.c] + ".html" }, { name: "Question " + x.n }],
    jsonld: { "@context": "https://schema.org", "@type": "Article", headline: clip(x.q, 110), description: clip(x.a, 200),
      author: { "@type": "Organization", name: "QuantumTheology" }, mainEntityOfPage: BASE + "q/" + x.slug + ".html", dateModified: TODAY }
  }));
}
// category pages
for (const [c, name] of QA_CATS) {
  const items = qa.filter(x => x.c === c);
  if (!items.length) continue;
  const rel = "topics/" + CAT_SLUG[c] + ".html";
  out(rel, page({
    rel, title: name + ": " + items.length + " questions answered", desc: `${items.length} ${c === "hard" ? "honest questions about faith" : "common objections"} on ${name.toLowerCase()}, each with a quick answer and a full breakdown.`,
    kicker: "Debate Q&A", h1: esc(name), crumbs: [{ name }],
    content: `<p class="pg-lede">${items.length} ${c === "hard" ? "honest questions from doubters and believers" : "objections you'll hear"}, each with ${c === "hard" ? "an answer" : "the fallacy behind it, a quick answer"} and a full breakdown.</p>` +
      list(items.map(x => `<li><a href="../q/${x.slug}.html"><strong>${rich(x.q)}</strong><span>${esc(clip(x.a, 170))}</span></a></li>`))
  }));
}

/* ---------- axioms ---------- */
{
  const ax = (Q.axioms || []).slice().sort((a, b) => a.n - b.n);
  out("topics/axioms.html", page({
    rel: "topics/axioms.html", title: "The 50 axioms of S-GUOT", desc: "Fifty arguments for the Christian worldview, each with its premises, receipts, the best objection, an answer and the cost of escape.",
    kicker: "The case", h1: "The 50 Axioms", crumbs: [{ name: "Axioms" }],
    content: `<p class="pg-lede">Each axiom states a claim at its real strength, with premises, sources, the strongest objection and an answer.</p>
      <nav class="pg-toc">${ax.map(a => `<a href="#axiom-${a.n}">${a.n}. ${esc(plain(a.title))}</a>`).join("")}</nav>` +
      ax.map(a => `<section class="pg-card" id="axiom-${a.n}">
        <p class="pg-label">Axiom ${a.n} · ${esc(plain(a.st))}</p><h2>${rich(a.title)}</h2>
        <p><strong>${body(a.claim)}</strong></p>
        <ol>${a.prem.map(p => "<li>" + body(p) + "</li>").join("")}</ol>
        <p class="pg-small"><strong>Receipts:</strong> ${body(a.receipts)}</p>
        <p><strong>Best objection:</strong> ${body(a.obj)}</p>
        <p><strong>Answer:</strong> ${body(a.ans)}</p>
        <p class="pg-small"><strong>Cost of escape:</strong> ${body(a.cost)}</p>
      </section>`).join("")
  }));
}

/* ---------- religions + Islam ---------- */
const relPages = [];
for (const r of Q.religions || []) {
  const pts = r.points.map((p, i) => ({ st: p[0], title: p[1], text: p[2], reply: p[3], n: i + 1 }))
    .sort((a, b) => ({ strong: 0, medium: 1, contested: 2 }[a.st] - { strong: 0, medium: 1, contested: 2 }[b.st]) || a.n - b.n);
  const rel = "religions/" + r.id + ".html";
  relPages.push({ rel, name: r.name, n: pts.length });
  out(rel, page({
    rel, title: "The case against " + r.name + ": " + pts.length + " points", desc: `${pts.length} ranked, sourced points on ${r.name}, with what they believe, common ground, and their best reply and your answer.`,
    kicker: "Every major religion, tested", h1: esc(r.name), crumbs: [{ name: "Religions", href: "topics/#religions" }, { name: r.name }],
    content: `<section class="pg-card"><p class="pg-label">What they believe</p><p>${body(r.believe)}</p></section>
      <section class="pg-card pg-green"><p class="pg-label">Common ground</p><p>${body(r.common)}</p></section>` +
      pts.map((p, i) => `<section class="pg-card" id="point-${i + 1}"><p class="pg-label">Point ${i + 1} · <span class="pg-str pg-${p.st}">${STR[p.st]}</span></p>
        <h2>${rich(p.title)}</h2><p>${body(p.text)}</p><p class="pg-reply"><strong>Their reply and yours:</strong> ${body(p.reply)}</p></section>`).join("") +
      `<p class="pg-open"><a href="../#rel-${r.id}">Open ${esc(r.short)} in the interactive archive</a>.</p>`
  }));
}
if (Q.islam) {
  const pts = Q.islam.slice().sort((a, b) => ({ strong: 0, medium: 1, contested: 2 }[a.st] - { strong: 0, medium: 1, contested: 2 }[b.st]) || a.n - b.n);
  relPages.unshift({ rel: "religions/islam.html", name: "Islam", n: pts.length });
  out("religions/islam.html", page({
    rel: "religions/islam.html", title: "The case against Islam: 8 points, ranked", desc: "Eight ranked, sourced points on Islam, from the Islamic Dilemma to the crucifixion, with their replies and your answers.",
    kicker: "Every major religion, tested", h1: "The Case Against Islam", crumbs: [{ name: "Religions", href: "topics/#religions" }, { name: "Islam" }],
    content: pts.map(p => `<section class="pg-card" id="point-${p.n}"><p class="pg-label">Point ${p.n} · <span class="pg-str pg-${p.st}">${STR[p.st]}</span></p>
      <h2>${rich(p.title)}</h2><p>${body(p.text)}</p><p class="pg-reply"><strong>Their reply and yours:</strong> ${body(p.reply)}</p>` +
      ((Q.islamBack && Q.islamBack[p.n]) ? '<ul class="pg-back">' + Q.islamBack[p.n].map(b => `<li><strong>They'll say:</strong> ${body(b[0])}<br><strong>You say:</strong> ${body(b[1])}</li>`).join("") + "</ul>" : "") +
      "</section>").join("") + `<p class="pg-open"><a href="../#islam">Open the Islam section in the interactive archive</a>.</p>`
  }));
}

/* ---------- admitted ---------- */
if (Q.concessions) out("topics/admitted.html", page({
  rel: "topics/admitted.html", title: "Admitted by the other side", desc: "What atheist and skeptical scholars have conceded about the universe, design, morality and Jesus, in their own words, with sources.",
  kicker: "Receipts", h1: "Admitted by the Other Side", crumbs: [{ name: "Admitted" }],
  content: '<p class="pg-lede">Statements from atheists, agnostics and skeptical scholars. Quotes are marked as quotes; paraphrases as paraphrases.</p>' +
    Q.concessions.map(c => `<section class="pg-card"><p class="pg-label">${esc(c.who)} · ${esc(c.role)}</p>
      <p class="pg-quote">${c.q ? "“" + rich(c.text) + "”" : rich(c.text) + " <em>(paraphrase)</em>"}</p>
      <p class="pg-small">Source: ${esc(plain(c.src))}${c.ax ? ` · <a href="axioms.html#axiom-${c.ax}">Axiom ${c.ax}</a>` : ""}</p><p>${body(c.use)}</p></section>`).join("")
}));

/* ---------- timeline ---------- */
if (Q.timeline) {
  const rows = Q.timeline.slice().sort((a, b) => a[0] - b[0]);
  out("topics/timeline.html", page({
    rel: "topics/timeline.html", title: "4,000 years, carefully dated: the receipts timeline", desc: "A sourced timeline from Abraham to modern science, with a certainty label on every date.",
    kicker: "Receipts", h1: "4,000 Years, Carefully Dated", crumbs: [{ name: "Timeline" }],
    content: '<p class="pg-lede">Every entry has a date, a certainty label and a source. Where scholars disagree, it says so.</p><ol class="pg-tl">' +
      rows.map(r => `<li><p class="pg-label">${esc(plain(r[1]))} · ${esc(plain(Q.tlCert[r[3]] || r[3]))} · ${esc(plain(Q.tlKinds[r[2]] || r[2]))}</p><h3>${rich(r[4])}</h3><p>${body(r[5])}</p><p class="pg-small">Source: ${body(r[6])}</p></li>`).join("") + "</ol>"
  }));
}

/* ---------- glossary ---------- */
out("topics/glossary.html", page({
  rel: "topics/glossary.html", title: "Glossary: " + GLOSS.length + " terms in apologetics", desc: "Plain-English definitions of " + GLOSS.length + " terms in philosophy, science, theology and logic, defined neutrally.",
  kicker: "Reference", h1: "Glossary", crumbs: [{ name: "Glossary" }],
  content: '<p class="pg-lede">Every term is defined neutrally. Arguments go in the axioms, not in the definitions.</p><dl class="pg-gloss">' +
    GLOSS.slice().sort((a, b) => a.term.localeCompare(b.term)).map(g => `<dt id="${slugify(g.term, 50)}">${esc(g.term)}</dt><dd>${body(g.def)}</dd>`).join("") + "</dl>"
}));

/* ---------- atheism (static section from index.html) ---------- */
{
  const m = indexHtml.match(/<section id="atheism">([\s\S]*?)<\/section>/);
  if (m) {
    let h = m[1].replace(/\sdata-link/g, "").replace(/<div class="section-heading">[\s\S]*?<\/div>/, "")
      .replace(/href="#q-(\d+)"/g, (s, n) => 'href="../q/' + (qa[n - 1] ? qa[n - 1].slug : "") + '.html"')
      .replace(/class="card[^"]*"/g, 'class="pg-card"').replace(/class="grid[^"]*"/g, 'class="pg-grid"')
      .replace(/<span class="str str-(\w+)">/g, '<span class="pg-str pg-$1">');
    h = h.replace(/\(Axioms? ([\d, –-]+)\)/g, (s, n) => '(<a href="axioms.html#axiom-' + parseInt(n, 10) + '">' + s.slice(1, -1) + "</a>)");
    out("topics/atheism.html", page({
      rel: "topics/atheism.html", title: "Why atheism fails: six debts naturalism can't pay", desc: "Six things every worldview must explain, each with its real strength, the best atheist reply, and why that reply falls short.",
      kicker: "Part 5 · Formal thesis", h1: "Why Atheism Fails", crumbs: [{ name: "Atheism" }], content: linkRefs(h)
    }));
  }
}

if (Q.guides) Q.guides.forEach(g => out("topics/guide-" + g.id + ".html", page({
  rel: "topics/guide-" + g.id + ".html", title: g.title, desc: g.lede,
  kicker: "Deep guide", h1: esc(g.title), crumbs: [{ name: "Guides" }, { name: g.short }],
  content: '<p class="pg-lede">' + esc(g.lede) + '</p><ol class="pg-src">' + g.chapters.map((c, i) => `<li><a href="#ch-${i + 1}">${esc(c[0])}</a></li>`).join("") + "</ol>" +
    g.chapters.map((c, i) => `<section class="pg-card" id="ch-${i + 1}"><p class="pg-label">Chapter ${i + 1}</p><h2>${esc(c[0])}</h2>${linkRefs(c[1])}</section>`).join("")
})));
/* ---------- steelman, famous debates, 30-day plan ---------- */
if (Q.steelman) out("topics/steelman.html", page({
  rel: "topics/steelman.html", title: "The best case against Christianity, and how to answer it", desc: "The 16 strongest arguments against Christianity at full strength, each with an answer, their comeback, a second answer and what stays hard.",
  kicker: "Part 9 · Steelman", h1: "The Best Case Against Us", crumbs: [{ name: "Steelman" }],
  content: '<p class="pg-lede">If you can\'t state the other side\'s case well, you aren\'t ready to answer it. Each objection is written the way its best defenders would put it.</p>' +
    Q.steelman.map((x, i) => `<section class="pg-card" id="steel-${i + 1}"><p class="pg-label">Objection ${i + 1} · ${esc(x.weight)} · ${esc(x.who)}</p><h2>${esc(x.title)}</h2>
      <p><strong>Their case at full strength:</strong> ${body(x.cas)}</p><p><strong>Honest answer:</strong> ${body(x.answer)}${x.ax ? ` <a href="axioms.html#axiom-${x.ax}">See Axiom ${x.ax}</a>` : ""}</p>
      <p><strong>What stays hard:</strong> ${body(x.hard)}</p>${x.followup ? `<h3>Round two</h3>
      <p><strong>Their comeback:</strong> ${body(x.followup)}</p><p><strong>Your answer:</strong> ${body(x.reply)}</p>
      <p><strong>Bottom line:</strong> ${body(x.verdict)}</p><p><strong>Test it:</strong> ${esc(x.test)}</p>
      ${x.reading ? `<p class="pg-small"><strong>Read both sides:</strong> ${x.reading.map(esc).join(" · ")}</p>` : ""}` : ""}</section>`).join("")
}));
if (Q.debates) out("topics/debates.html", page({
  rel: "topics/debates.html", title: "Famous debates, broken down", desc: "Study notes on famous God debates: Craig vs. Hitchens, Craig vs. Ehrman, Lennox vs. Dawkins, Craig vs. Carroll and more.",
  kicker: "Part 10 · Learn from the pros", h1: "Famous Debates, Broken Down", crumbs: [{ name: "Debates" }],
  content: '<p class="pg-lede">What each side argued, what landed, and what to take into your own conversations. Watch the full debates; these are study notes.</p>' +
    Q.debates.map((d, i) => `<section class="pg-card" id="deb-${i + 1}"><p class="pg-label">${esc(d.a)} vs. ${esc(d.b)} · ${esc(d.when)}</p><h2>${esc(d.title)}</h2>
      <p><strong>${esc(d.a)} argued:</strong> ${body(d.sideA)}</p><p><strong>${esc(d.b)} argued:</strong> ${body(d.sideB)}</p>
      <p><strong>What landed:</strong> ${body(d.landed)}</p><p><strong>Take this into your own debates:</strong> ${body(d.learn)}</p></section>`).join("")
}));
if (Q.calendar) {
  const refTitle = ref => {
    let m;
    if ((m = /^axiom-(\d+)$/.exec(ref))) return { t: "Axiom " + m[1] + ": " + plain(Q.axioms[m[1] - 1].title), h: "axioms.html#axiom-" + m[1] };
    if ((m = /^q-(\d+)$/.exec(ref)) && qa[m[1] - 1]) return { t: plain(qa[m[1] - 1].q), h: "../q/" + qa[m[1] - 1].slug + ".html" };
    if ((m = /^islam-(\d+)$/.exec(ref))) return { t: "The case against Islam, point " + m[1], h: "../religions/islam.html#point-" + m[1] };
    if ((m = /^rel:([a-z]+)$/.exec(ref))) { const r = (Q.religions || []).find(x => x.id === m[1]); return { t: r ? r.name : m[1], h: "../religions/" + m[1] + ".html" }; }
    if ((m = /^steel-(\d+)$/.exec(ref))) return { t: "Steelman: " + Q.steelman[m[1] - 1].title, h: "steelman.html#steel-" + m[1] };
    return { t: ref, h: "../" };
  };
  out("topics/tiktok-plan.html", page({
    rel: "topics/tiktok-plan.html", title: "30-day TikTok plan for Christian apologetics", desc: "Thirty video ideas in order, each with a hook, on-screen text and the source card to script from.",
    kicker: "Create", h1: "30-Day TikTok Plan", crumbs: [{ name: "TikTok plan" }],
    content: '<p class="pg-lede">One video a day, ordered so each builds on the last. For full scripts, open the day\'s card in the <a href="../#calendar">interactive archive</a>.</p>' +
      Q.calendarWeeks.map((w, wi) => `<h2>${esc(w)}</h2><ol class="pg-src">` + Q.calendar.map((d, i) => ({ d, n: i + 1 })).filter(x => x.d.w === wi).map(x => {
        const r = refTitle(x.d.ref);
        return `<li value="${x.n}"><strong>“${esc(x.d.hook)}”</strong> On screen: ${esc(x.d.screen)}<span>Script from: <a href="${r.h}">${esc(r.t)}</a></span></li>`;
      }).join("") + "</ol>").join("")
  }));
}

/* ---------- Spanish edition (es/index.html) ---------- */
if (Q.es) {
  const ES_STAGES = ["Etapa I · Cosmos, ley y vida", "Etapa II · Mente, razón y moral", "Etapa III · El Creador es personal, bueno y trino",
    "Etapa IV · Jesús, la historia y el evangelio", "Etapa V · Naturaleza, vida y leyes (a fondo)", "Etapa VI · Mente, sentido y moral (a fondo)",
    "Etapa VII · Escritura e historia (a fondo)", "Etapa VIII · Por qué toda alternativa se queda corta"];
  const ax = Q.axioms.map((a, i) => ({ n: a.n, stage: a.stage, t: Q.es.axioms[i][0], c: Q.es.axioms[i][1], s: Q.es.axioms[i][2] }));
  const stages = ES_STAGES.map((name, si) => {
    const list = ax.filter(a => a.stage === si);
    return list.length ? `<h3 class="es-stage">${esc(name)}</h3>` + list.map(a =>
      `<section class="pg-card" id="axioma-${a.n}"><p class="pg-label">Axioma ${a.n}</p><h2>${esc(a.t)}</h2><p><strong>Tesis:</strong> ${esc(a.c)}</p><p><strong>En palabras sencillas:</strong> ${esc(a.s)}</p><p class="pg-small"><a href="../topics/axioms.html#axiom-${a.n}">Argumento completo en inglés →</a></p></section>`).join("") : "";
  }).join("");
  const objs = Q.es.qa.map(([n, q, a]) => `<section class="pg-card" id="p-${n}"><h3>${esc(q)}</h3><p>${esc(a)}</p><p class="pg-small"><a href="../q/${qa[n - 1].slug}.html">Respuesta completa en inglés →</a></p></section>`).join("");
  const isl = Q.es.islam.map(([t, x], i) => `<section class="pg-card" id="islam-${i + 1}"><p class="pg-label">Punto ${i + 1}</p><h3>${esc(t)}</h3><p>${esc(x)}</p></section>`).join("");
  const content = `<p class="pg-lede">La Gran Teoría Ontológica Unificada de Seibert (S-GUOT), en español: 50 axiomas, las 40 objeciones más comunes con su respuesta, y el caso sobre el islam. Formulada por Jacob Benjamin Seibert.</p>
<p class="pg-small">Esta es la edición principal en español. El archivo completo (más de 330 respuestas, juegos de práctica, lector de la Biblia) está <a href="../">en inglés</a>. Las citas bíblicas aparecen como referencias para que uses tu propia traducción.</p>
<nav class="es-toc" aria-label="Contenido"><a href="#axiomas">Los 50 axiomas</a><a href="#objeciones">40 objeciones</a><a href="#islam">El islam</a><a href="#y-ahora">¿Y ahora qué?</a></nav>
<h2 id="axiomas">Los 50 axiomas</h2><p>Cada axioma tiene su tesis y una versión en palabras sencillas. El argumento completo, con fuentes, objeciones y respuestas, está enlazado en inglés.</p>${stages}
<h2 id="objeciones">Las 40 objeciones más comunes</h2><p>Lo que vas a escuchar, con una respuesta rápida que puedes usar.</p>${objs}
<h2 id="islam">El caso sobre el islam</h2><p>Ocho puntos, del más fuerte al más discutido. Discute ideas, nunca ataques a las personas.</p>${isl}
<h2 id="y-ahora">¿Y ahora qué?</h2>
<section class="pg-card"><p>Si Jesús realmente resucitó, no es solo un argumento para ganar. Es una Persona a quien conocer.</p>
<ol><li><strong>Todos hemos pecado contra un Dios santo</strong> (Romanos 3:23). Esa deuda no la podemos pagar.</li>
<li><strong>El pecado trae muerte, pero Dios ofrece un regalo:</strong> la vida eterna en Cristo Jesús (Romanos 6:23).</li>
<li><strong>Jesús pagó tu deuda por completo.</strong> Murió en tu lugar y resucitó (Romanos 5:8; 1 Corintios 15:3–4).</li>
<li><strong>Es por gracia, mediante la fe, no por obras</strong> (Efesios 2:8–9). Hay un solo Mediador: Cristo Jesús (1 Timoteo 2:5).</li>
<li><strong>Arrepiéntete y confía.</strong> Si confiesas con tu boca que Jesús es el Señor y crees en tu corazón que Dios lo levantó de los muertos, serás salvo (Romanos 10:9).</li></ol>
<p>Puedes orar algo así: “Jesús, sé que he pecado contra ti y no puedo salvarme solo. Creo que moriste por mis pecados y resucitaste. Me aparto de mi pecado y confío solo en ti. Sé mi Señor y mi Dios. Amén.” Las palabras no salvan; Jesús salva.</p>
<p><strong>Siguientes pasos:</strong> lee el Evangelio de Juan, ora cada día, bautízate y busca una iglesia que enseñe la Biblia (Hebreos 10:24–25).</p></section>`;
  let html = page({ rel: "es/index.html", title: "S-GUOT en español: 50 axiomas y 40 respuestas", desc: "Toda cosmovisión falla excepto Jesús. 50 axiomas, las 40 objeciones más comunes con respuesta, y el caso sobre el islam, en español.",
    kicker: "QuantumTheology en español", h1: "Toda cosmovisión falla, excepto Jesús.", content: linkRefs(content) });
  html = html.replace('<html lang="en">', '<html lang="es">')
    .replace('<link rel="canonical"', '<link rel="alternate" hreflang="en" href="' + BASE + '">\n<link rel="alternate" hreflang="es" href="' + BASE + 'es/">\n<link rel="canonical"')
    .replace(/<nav class="pg-nav">[\s\S]*?<\/nav>/, '<nav class="pg-nav"><a href="#axiomas">Axiomas</a><a href="#objeciones">Objeciones</a><a href="#islam">Islam</a><a class="pg-cta" href="../" hreflang="en" lang="en">English</a></nav>')
    .replace("🖨 Print or save as PDF", "🖨 Imprimir o guardar como PDF").replace("← Back to the interactive archive", "← Archivo interactivo (inglés)")
    .replace('content="article"', 'content="website"');
  out("es/index.html", html);
}

/* ---------- sources ---------- */
if (Q.sources) out("sources.html", page({
  rel: "sources.html", title: "Sources and bibliography", desc: "Every major book, paper, council and primary source the QuantumTheology archive relies on, grouped by topic.",
  kicker: "Receipts", h1: "Sources", crumbs: [{ name: "Sources" }],
  content: '<p class="pg-lede">The books, papers and primary sources behind the archive. Check them. That\'s the point.</p>' +
    Q.sources.map(g => `<section class="pg-card"><h2>${esc(g.group)}</h2><ul class="pg-src">` + g.items.map(s =>
      `<li><strong>${esc(s[0])}</strong>, ${s[4] ? `<a href="${esc(s[4])}" target="_blank" rel="noopener noreferrer"><cite>${esc(s[1])}</cite></a>` : `<cite>${esc(s[1])}</cite>`}${s[2] ? ". " + esc(s[2]) : ""}.<span>${esc(s[3])}</span></li>`).join("") + "</ul></section>").join("")
}));

/* ---------- hub ---------- */
{
  const qaLinks = QA_CATS.map(([c, n]) => { const k = qa.filter(x => x.c === c).length; return k ? `<li><a href="${CAT_SLUG[c]}.html"><strong>${esc(n)}</strong><span>${k} questions</span></a></li>` : ""; });
  out("topics/index.html", page({
    rel: "topics/index.html", title: "All topics", desc: "Every part of the QuantumTheology archive as a readable, printable page: axioms, atheism, religions, Q&A, timeline, glossary and sources.",
    kicker: "QuantumTheology", h1: "All Topics", crumbs: [],
    content: `<p class="pg-lede">Every part of the archive as a page you can read, share or print as a handout. For search, quizzes and the Debate Arena, <a href="../">open the interactive archive</a>.</p>
      <h2>The case</h2>` + list([
        `<li><a href="axioms.html"><strong>The 50 Axioms</strong><span>The full argument, step by step</span></a></li>`,
        `<li><a href="atheism.html"><strong>Why Atheism Fails</strong><span>Six debts naturalism can't pay</span></a></li>`,
        `<li><a href="admitted.html"><strong>Admitted by the Other Side</strong><span>${(Q.concessions || []).length} concessions from skeptics</span></a></li>`,
        `<li><a href="timeline.html"><strong>Timeline</strong><span>4,000 years, carefully dated</span></a></li>`,
        ...(Q.guides || []).map(g => `<li><a href="guide-${g.id}.html"><strong>Guide: ${esc(g.short)}</strong><span>${esc(clip(g.lede, 70))}</span></a></li>`),
        `<li><a href="steelman.html"><strong>The Best Case Against Us</strong><span>16 strongest objections, two rounds deep</span></a></li>`,
        `<li><a href="debates.html"><strong>Famous Debates</strong><span>Study notes on ${(Q.debates || []).length} debates</span></a></li>`,
        `<li><a href="tiktok-plan.html"><strong>30-Day TikTok Plan</strong><span>A month of video ideas</span></a></li>`]) +
      `<h2 id="religions">Every major religion, tested</h2>` + list(relPages.map(r => `<li><a href="../${r.rel}"><strong>${esc(r.name)}</strong><span>${r.n} ranked points</span></a></li>`)) +
      `<h2>Debate Q&amp;A</h2>` + list(qaLinks) +
      `<h2>Reference</h2>` + list([`<li><a href="glossary.html"><strong>Glossary</strong><span>${GLOSS.length} terms</span></a></li>`, `<li><a href="../sources.html"><strong>Sources</strong><span>The bibliography</span></a></li>`])
  }));
}

/* ---------- slug map for the interactive app (links from cards to their pages) ---------- */
out("data/pages.js", "/* Generated by tools/build.js: Q&A number -> standalone page slug. */\n(function () { var Q = window.QT = window.QT || {}; Q.qaSlugs = " +
  JSON.stringify(qa.map(x => x.slug)) + "; })();\n");

/* ---------- bundles: one script and one stylesheet instead of ~40 requests ---------- */
{
  const head = "/* Generated by tools/build.js from the files in tools/bundle.json. Edit those, not this. */\n";
  const js = BUNDLE.js.map(f => {
    const src = fs.readFileSync(path.join(ROOT, f), "utf8");
    /* Each file runs in its own try/catch, so one failing file can't stop the rest (as separate tags behaved). */
    return "/* ---- " + f + " ---- */\ntry {\n" + src + "\n} catch (e) { if (window.console) console.error(\"[QT] " + f + " failed:\", e); }\n";
  }).join("\n");
  out("js/site.js", head + js);
  const cssSrc = BUNDLE.css.map(f => "/* ---- " + f + " ---- */\n" + fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
  const after = (BUNDLE.cssAfter || []).map(f => "/* ---- " + f + " ---- */\n" + fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
  out("site.css", head + cssSrc + "\n" + require("./theme.js")(cssSrc) + after);
}

/* ---------- sitemap ---------- */
{
  const urls = ["", ...written.filter(f => f.endsWith(".html")).map(f => f.replace(/index\.html$/, ""))];
  out("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => `  <url><loc>${BASE}${u}</loc><lastmod>${TODAY}</lastmod>${u === "" ? "<priority>1.0</priority>" : ""}</url>`).join("\n") + "\n</urlset>\n");
}

/* ---------- service worker (offline mode) ---------- */
{
  const assets = new Set(["./", "index.html", "pages.css", "manifest.webmanifest", "404.html"]);
  for (const m of indexHtml.matchAll(/(?:src|href)="((?!https?:|#|data:)[^"]+\.(?:js|css|svg|png|jpg|woff2|webmanifest)(?:\?v=\d+)?)"/g)) assets.add(m[1]);
  for (const f of fs.readdirSync(path.join(ROOT, "fonts"))) if (f.endsWith(".woff2")) assets.add("fonts/" + f);
  assets.add("topics/"); assets.add("sources.html"); assets.add("js/page.js");
  const list = [...assets];
  const hash = crypto.createHash("sha1");
  for (const a of list) { const f = path.join(ROOT, a.split("?")[0]); if (fs.existsSync(f) && fs.statSync(f).isFile()) hash.update(fs.readFileSync(f)); }
  const version = hash.digest("hex").slice(0, 10);
  const sw = fs.readFileSync(path.join(ROOT, "tools/sw.template.js"), "utf8")
    .replace("__VERSION__", version).replace("__ASSETS__", JSON.stringify(list, null, 2));
  out("sw.js", sw);
}

console.log(`Built ${written.length} files (${qa.length} Q&A pages, ${relPages.length} religion pages).`);
