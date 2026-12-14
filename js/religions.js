/* QuantumTheology · js/religions.js
   Renders Part 8, "The Case Against Other Religions", from data/religions.js.
   One tab per tradition; each panel shows what they believe, common ground, and ranked points.
   Loaded before app.js so search, Scripture links and the glossary pick the cards up. */
(function () {
  "use strict";
  var Q = window.QT;
  var tabs = document.getElementById("relTabs"), mount = document.getElementById("relMount");
  if (!Q || !Q.religions || !tabs || !mount) return;

  var LABEL = { strong: "Lead with this", medium: "Good support", contested: "Handle with care" };
  var ORDER = { strong: 0, medium: 1, contested: 2 };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var total = 0;
  Q.religions.forEach(function (r, ri) {
    var pts = r.points.map(function (p, i) { return { st: p[0], title: p[1], text: p[2], reply: p[3], n: i + 1 }; })
      .sort(function (a, b) { return (ORDER[a.st] - ORDER[b.st]) || (a.n - b.n); });
    total += pts.length;

    var b = document.createElement("button");
    b.type = "button"; b.className = "chip reltab"; b.id = "reltab-" + r.id;
    b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "rel-" + r.id);
    b.setAttribute("data-rel", r.id);
    b.innerHTML = esc(r.short) + ' <span class="rel-n">' + pts.length + "</span>";
    tabs.appendChild(b);

    var panel = document.createElement("div");
    panel.className = "rel-panel"; panel.id = "rel-" + r.id;
    panel.setAttribute("role", "tabpanel"); panel.setAttribute("aria-labelledby", "reltab-" + r.id);
    var strong = pts.filter(function (p) { return p.st === "strong"; }).length;
    panel.innerHTML =
      '<div class="grid two rel-intro">' +
        '<article class="card rel-believe"><span class="label">What they believe</span><h3>' + esc(r.name) + '</h3><p class="body" data-link>' + r.believe + '</p>' +
          '<p class="rel-meta">' + pts.length + " points · " + strong + " lead points</p></article>" +
        '<article class="card rel-common"><span class="label">Common ground</span><h3>Start here</h3><p class="body" data-link>' + r.common + "</p></article>" +
      "</div>" +
      pts.map(function (p, i) {
        return '<article class="card point rpoint" id="rel-' + r.id + "-" + p.n + '" data-relname="' + esc(r.short) + '" data-relkeys="' + esc(r.name + " " + r.id) + '">' +
          '<div class="card-top"><span class="label">' + esc(r.short) + " · Point " + (i + 1) + '</span><span class="str str-' + p.st + '">' + LABEL[p.st] + "</span></div>" +
          "<h3>" + p.title + "</h3>" +
          '<p class="body" data-link>' + p.text + "</p>" +
          '<p class="reply" data-link><strong>Their reply and yours:</strong> ' + p.reply + "</p>" +
          "</article>";
      }).join("");
    panel.hidden = ri !== 0;
    mount.appendChild(panel);
  });

  var intro = document.querySelector("#religions .section-heading p");
  if (intro) intro.textContent = Q.religions.length + " traditions and " + total + " ranked points. Each has what they actually believe, what we share, and every point comes with their best reply and your answer. Argue against ideas, never against people.";

  function show(id, focusTab) {
    Array.prototype.forEach.call(mount.children, function (p) { p.hidden = p.id !== "rel-" + id; });
    Array.prototype.forEach.call(tabs.querySelectorAll(".reltab"), function (t) {
      var on = t.getAttribute("data-rel") === id;
      t.setAttribute("aria-pressed", String(on)); t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    try { localStorage.setItem("qt_rel_tab", id); } catch (e) { /* private mode */ }
  }
  tabs.addEventListener("click", function (e) {
    var t = e.target.closest(".reltab");
    if (t) show(t.getAttribute("data-rel"));
  });
  tabs.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var all = Array.prototype.slice.call(tabs.querySelectorAll(".reltab"));
    var i = all.indexOf(document.activeElement);
    if (i < 0) return;
    var n = all[(i + (e.key === "ArrowRight" ? 1 : all.length - 1)) % all.length];
    show(n.getAttribute("data-rel"), true);
    e.preventDefault();
  });

  /* Links, search results and #hash landings to a point in a hidden tab open that tab first. */
  function panelFor(el) { var p = el && el.closest && el.closest(".rel-panel"); return p ? p.id.replace(/^rel-/, "") : null; }
  var prev = Q.beforeJump;
  Q.beforeJump = function (target) { var id = panelFor(target); if (id) show(id); if (prev) prev(target); };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#rel-"]');
    if (!a) return;
    var t = document.getElementById(a.getAttribute("href").slice(1));
    var id = t && (t.classList.contains("rel-panel") ? t.id.replace(/^rel-/, "") : panelFor(t));
    if (id) show(id);
  }, true);

  var start = null, h = (location.hash || "").slice(1);
  if (/^rel-/.test(h)) { var el = document.getElementById(h); start = el && (el.classList.contains("rel-panel") ? h.replace(/^rel-/, "") : panelFor(el)); }
  if (!start) { try { start = localStorage.getItem("qt_rel_tab"); } catch (e) { /* ignore */ } }
  if (!start || !document.getElementById("rel-" + start)) start = Q.religions[0].id;
  show(start);
})();
