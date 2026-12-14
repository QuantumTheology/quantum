/* QuantumTheology · tools/theme.js
   Generates the light theme from the dark stylesheets, so the two never drift apart.
   For every rule with a hard-coded color, it writes an html[data-theme="light"] override:
   dark surfaces become light, light text becomes dark, faint white lines become faint dark lines,
   and glowing text shadows are dropped. Theme variables (--bg, --text…) are set by hand in style5.css.
   Used by tools/build.js; output goes into site.css. */
"use strict";

function hexToRgb(h) {
  h = h.slice(1);
  if (h.length === 3) h = h.split("").map(c => c + c).join("");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1];
}
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  return [h * 360, s, l];
}
const fmt = (h, s, l, a) => a >= 1 ? `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}%)` : `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}% / ${+a.toFixed(3)})`;
const COLOR = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)/g;

function parse(tok) {
  if (tok[0] === "#") return hexToRgb(tok);
  const n = tok.match(/[\d.]+/g).map(Number);
  return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1];
}

/* kind: "bg" (surfaces, borders, gradients), "text", "shadow" */
function mapColor(tok, kind) {
  const [r, g, b, a] = parse(tok);
  const [h, s, l] = rgbToHsl(r, g, b);
  if (kind === "text") {
    if (l > 0.55) return fmt(h, Math.min(1, s * 1.1), s < 0.15 ? 0.13 : 0.34, a);   // light text → dark (accents keep their hue)
    return tok;
  }
  if (kind === "shadow") {
    if (l > 0.9 && s < 0.2) return `rgba(20,22,50,${+(a * 0.6).toFixed(3)})`;      // white glow → soft dark
    return tok.startsWith("#") ? tok : `rgba(${r},${g},${b},${+(a * 0.45).toFixed(3)})`;
  }
  /* surfaces and lines */
  if (l > 0.9 && s < 0.25 && a < 1) return `rgba(25,27,60,${+Math.min(1, a * 1.1 + 0.02).toFixed(3)})`; // faint white veil → faint dark veil
  if (l < 0.22) return fmt(h, Math.min(s, 0.35), Math.max(0.94, 1 - l * 0.35), a); // dark surface → light surface
  return tok;
}

const PROPS = /^(background(-color|-image)?|border(-top|-bottom|-left|-right)?(-color)?|outline(-color)?|color|box-shadow|text-shadow|fill|stroke|caret-color|text-decoration-color|column-rule|scrollbar-color)$/;

function mapDecl(prop, val) {
  if (/var\(/.test(val) && !COLOR.test(val)) { COLOR.lastIndex = 0; return null; }
  COLOR.lastIndex = 0;
  if (prop === "text-shadow") return /none/.test(val) ? null : "none";
  if (!COLOR.test(val)) { COLOR.lastIndex = 0; return null; }
  COLOR.lastIndex = 0;
  const kind = prop === "color" || prop === "caret-color" || prop === "fill" ? "text" : prop === "box-shadow" ? "shadow" : "bg";
  const out = val.replace(COLOR, t => mapColor(t, kind));
  return out === val ? null : out;
}

function prefix(sel) {
  return sel.split(",").map(x => {
    x = x.trim();
    if (!x || /^(:root|from|to|\d+%)$/.test(x)) return null;
    if (/^html\b/.test(x)) return x.replace(/^html/, 'html[data-theme="light"]');
    return 'html[data-theme="light"] ' + x;
  }).filter(Boolean).join(",");
}

/* Minimal CSS walker: handles nested @media/@supports, skips @keyframes/@font-face/@property. */
function walk(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, "");
  let i = 0, out = [];
  function block(wrap) {
    while (i < css.length) {
      const open = css.indexOf("{", i), close = css.indexOf("}", i);
      if (close !== -1 && (open === -1 || close < open)) { i = close + 1; return; }
      if (open === -1) { i = css.length; return; }
      const head = css.slice(i, open).trim();
      i = open + 1;
      if (/^@(media|supports)/.test(head)) { block(wrap.concat(head)); continue; }
      if (/^@/.test(head)) { skip(); continue; }
      const end = css.indexOf("}", i), body = css.slice(i, end);
      i = end + 1;
      if (/print/.test(wrap.join(" "))) continue;
      const decls = [];
      /* White text on a saturated accent fill (buttons, active tabs) stays white. */
      const accentFill = /background[^;]*?(#7c5cf0|#3b82f6|#6366f1|#8b5cf6|#a78bfa|#60a5fa|#22d3ee|#fb7185|#f97316|linear-gradient\(\s*\d+deg\s*,\s*(var\(--purple\)|#7c5cf0|#6366f1))/.test(body);
      body.split(";").forEach(d => {
        const k = d.indexOf(":");
        if (k < 0) return;
        const prop = d.slice(0, k).trim().toLowerCase(), val = d.slice(k + 1).trim();
        if (!PROPS.test(prop) || /background-clip|transparent$/.test(val)) return;
        if (accentFill && (prop === "color" || /^border/.test(prop))) return;
        const m = mapDecl(prop, val.replace(/!important/, "").trim());
        if (m) decls.push(prop + ":" + m + (/!important/.test(val) ? "!important" : ""));
      });
      const sel = prefix(head);
      if (decls.length && sel) out.push({ wrap, rule: sel + "{" + decls.join(";") + "}" });
    }
  }
  function skip() { let d = 1; while (i < css.length && d) { if (css[i] === "{") d++; else if (css[i] === "}") d--; i++; } }
  block([]);
  return out.map(o => o.wrap.reduceRight((acc, w) => w + "{" + acc + "}", o.rule)).join("\n");
}

module.exports = function lightTheme(css) {
  return "/* ---- light theme (generated by tools/theme.js) ---- */\n" + walk(css) + "\n";
};
