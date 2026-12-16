/* QuantumTheology · js/more.js
   Part 9 (Steelman), Part 10 (Famous debates), the Debate Prep Sheet, the 30-day TikTok plan
   and "Explain it simply" for the axioms.
   Steelman and debate cards render immediately (before app.js) so search, Scripture links and the
   glossary pick them up. The tools that read other sections wait for DOMContentLoaded. */
(function () {
  "use strict";
  var Q = window.QT;
  if (!Q) return;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function strip(html) { var d = document.createElement("div"); d.innerHTML = html; return (d.textContent || "").replace(/\s+/g, " ").trim(); }
  function firstSentences(t, n) {
    var parts = String(t).match(/[^.!?]+[.!?]+["”’)]*\s*/g) || [t];
    return parts.slice(0, n).join("").trim();
  }
  function safe(name, fn) { try { fn(); } catch (e) { if (window.console) console.warn("[QT more] " + name + ":", e); } }
  var store = Q.store || { get: function (k, d) { return d; }, set: function () {} };

  /* ---------- Part 9 · Steelman ---------- */
  safe("steelman", function () {
    var mount = $("#steelMount");
    if (!mount || !Q.steelman) return;
    var W = { Serious: "str-strong", Moderate: "str-medium" };
    mount.innerHTML = Q.steelman.map(function (s, i) {
      var ax = s.ax ? ' <a class="steel-ax" href="#axiom-' + s.ax + '">See Axiom ' + s.ax + " →</a>" : "";
      return '<article class="card point steel" id="steel-' + (i + 1) + '" data-keys="' + esc(s.who) + '">' +
        '<div class="card-top"><span class="label">Objection ' + (i + 1) + " of " + Q.steelman.length + '</span><span class="str ' + (W[s.weight] || "str-medium") + '">' + esc(s.weight) + " objection</span></div>" +
        "<h3>" + esc(s.title) + "</h3>" +
        '<p class="steel-who">Best defenders: ' + esc(s.who) + "</p>" +
        '<p class="body steel-case" data-link><strong>Their case at full strength:</strong> ' + s.cas + "</p>" +
        '<p class="reply" data-link><strong>Honest answer:</strong> ' + s.answer + ax + "</p>" +
        '<p class="steel-hard" data-link><strong>What stays hard:</strong> ' + s.hard + "</p>" +
        (s.followup ? '<details class="steel-r2"><summary>Round two: their comeback and your answer</summary>' +
          '<p class="steel-fu" data-link><strong>Their comeback:</strong> ' + s.followup + "</p>" +
          '<p class="steel-rp" data-link><strong>Your answer:</strong> ' + s.reply + "</p>" +
          '<p class="steel-vd" data-link><strong>Bottom line:</strong> ' + s.verdict + "</p>" +
          '<p class="steel-ts"><strong>Test it:</strong> ' + esc(s.test) + "</p>" +
          (s.reading ? '<p class="steel-rd"><strong>Read both sides:</strong> ' + s.reading.map(esc).join(" · ") + "</p>" : "") +
          "</details>" : "") +
        "</article>";
    }).join("");
  });

  /* ---------- Part 10 · Famous debates ---------- */
  safe("debates", function () {
    var mount = $("#debMount");
    if (!mount || !Q.debates) return;
    mount.innerHTML = Q.debates.map(function (d, i) {
      return '<article class="card deb" id="deb-' + (i + 1) + '">' +
        '<span class="label">Debate ' + (i + 1) + "</span>" +
        "<h3>" + esc(d.title) + "</h3>" +
        '<p class="deb-who"><span class="deb-a">' + esc(d.a) + '</span> <span class="deb-vs">vs.</span> <span class="deb-b">' + esc(d.b) + "</span></p>" +
        '<p class="deb-when">' + esc(d.when) + "</p>" +
        '<dl class="deb-dl">' +
          "<dt>" + esc(d.a) + " argued</dt><dd data-link>" + d.sideA + "</dd>" +
          "<dt>" + esc(d.b) + " argued</dt><dd data-link>" + d.sideB + "</dd>" +
          "<dt>What landed</dt><dd data-link>" + d.landed + "</dd>" +
          '<dt class="deb-learn">Take this into your own debates</dt><dd data-link>' + d.learn + "</dd>" +
        "</dl>" +
        "</article>";
    }).join("");
  });


  /* ---------- Deep guides ---------- */
  safe("guides", function () {
    var tabs = $("#guideTabs"), mount = $("#guideMount");
    if (!tabs || !mount || !Q.guides) return;
    tabs.innerHTML = Q.guides.map(function (g, i) {
      return '<button class="chip" type="button" role="tab" id="gtab-' + g.id + '" aria-controls="guide-' + g.id + '" aria-selected="' + (i === 0) + '" data-guide="' + g.id + '">' + esc(g.short) + "</button>";
    }).join("");
    mount.innerHTML = Q.guides.map(function (g, i) {
      return '<div class="guide-panel" id="guide-' + g.id + '" role="tabpanel" aria-labelledby="gtab-' + g.id + '"' + (i ? " hidden" : "") + ">" +
        '<article class="card guide-head"><span class="label">Complete guide</span><h3>' + esc(g.title) + '</h3><p class="body">' + esc(g.lede) + "</p>" +
        '<ol class="guide-toc">' + g.chapters.map(function (c, k) { return '<li><a href="#guide-' + g.id + "-" + (k + 1) + '">' + esc(c[0]) + "</a></li>"; }).join("") + "</ol>" +
        '<p class="sheet-note"><a href="topics/guide-' + g.id + '.html">Open as a page to read, share or print →</a></p></article>' +
        g.chapters.map(function (c, k) {
          return '<details class="card guide-ch" id="guide-' + g.id + "-" + (k + 1) + '"' + (k === 0 ? " open" : "") + '><summary><span class="label">Chapter ' + (k + 1) + "</span><h4>" + esc(c[0]) + "</h4></summary>" +
            '<div class="guide-body" data-link>' + c[1] + "</div></details>";
        }).join("") + "</div>";
    }).join("");
    function show(id) {
      $$(".guide-panel", mount).forEach(function (p) { p.hidden = p.id !== "guide-" + id; });
      $$("[data-guide]", tabs).forEach(function (t) { t.setAttribute("aria-selected", String(t.getAttribute("data-guide") === id)); });
    }
    tabs.addEventListener("click", function (e) { var t = e.target.closest("[data-guide]"); if (t) show(t.getAttribute("data-guide")); });
    /* Jumping to a chapter opens its guide and the chapter itself. */
    function openFor(target) {
      var ch = target && target.closest && target.closest(".guide-ch");
      var panel = target && target.closest && target.closest(".guide-panel");
      if (panel) show(panel.id.replace(/^guide-/, ""));
      if (ch) ch.open = true;
    }
    var prev = Q.beforeJump;
    Q.beforeJump = function (t) { openFor(t); if (prev) prev(t); };
    mount.addEventListener("click", function (e) {
      var a = e.target.closest(".guide-toc a");
      if (a) openFor(document.getElementById(a.getAttribute("href").slice(1)));
    });
    if (/^#guide-/.test(location.hash)) openFor(document.getElementById(location.hash.slice(1)));
  });

  function cardInfo(id) {
    var m, a, r;
    if ((m = /^axiom-(\d+)$/.exec(id)) && Q.axioms && (a = Q.axioms[+m[1] - 1])) return { kind: "Axiom " + m[1], title: a.title, line: a.claim };
    if ((m = /^q-(\d+)$/.exec(id)) && Q.qa && (a = Q.qa[+m[1] - 1])) return { kind: "Q&A " + m[1], title: strip(a.q), line: strip(a.a) };
    if ((m = /^islam-(\d+)$/.exec(id)) && Q.islam) {
      a = Q.islam.filter(function (x) { return x.n === +m[1]; })[0] || Q.islam[+m[1] - 1];
      if (a) return { kind: "Islam point " + m[1], title: strip(a.title), line: firstSentences(strip(a.text), 2) };
    }
    if ((m = /^rel-([a-z]+)-(\d+)$/.exec(id)) && Q.religions) {
      r = Q.religions.filter(function (x) { return x.id === m[1]; })[0];
      a = r && r.points[+m[2] - 1];
      if (a) return { kind: r.short, title: strip(a[1]), line: firstSentences(strip(a[2]), 2) };
    }
    if ((m = /^steel-(\d+)$/.exec(id)) && Q.steelman && (a = Q.steelman[+m[1] - 1])) return { kind: "Steelman", title: a.title, line: firstSentences(strip(a.answer), 1) };
    return null;
  }
  function leadFor(rel) {
    var ORDER = { strong: 0, medium: 1, contested: 2 };
    return rel.points.map(function (p, i) { return { st: p[0], n: i + 1 }; })
      .sort(function (a, b) { return (ORDER[a.st] - ORDER[b.st]) || (a.n - b.n); })
      .map(function (p) { return "rel-" + rel.id + "-" + p.n; });
  }

  document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Debate prep sheet ---------- */
    safe("prep sheet", function () {
      var who = $("#prepWho"), sheet = $("#prepSheet");
      if (!who || !sheet || !Q.prep) return;
      var rels = {};
      (Q.religions || []).forEach(function (r) { rels[r.id] = r; });
      var profiles = Q.prep.map(function (p) {
        var r = rels[p.id];
        if (!r) return p;
        return {
          id: p.id, name: r.short, rel: r, qa: p.qa, verses: p.verses, tip: p.tip,
          lead: leadFor(r).slice(0, 3)
        };
      });
      who.innerHTML = profiles.map(function (p) {
        return '<button class="chip" type="button" data-prep="' + p.id + '" aria-pressed="false">' + esc(p.name) + "</button>";
      }).join("");
      var current = null;
      function render(id) {
        var p = profiles.filter(function (x) { return x.id === id; })[0] || profiles[0];
        current = p;
        $$(".chip", who).forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-prep") === p.id)); });
        var claims = p.rel
          ? '<p class="body" data-link>' + p.rel.believe + "</p>" + '<p class="body prep-common" data-link><strong>Common ground:</strong> ' + p.rel.common + "</p>"
          : "<ul>" + p.core.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";
        var lead = p.lead.map(function (id) {
          var c = cardInfo(id);
          return c ? '<li><a href="#' + id + '"><strong>' + esc(c.title) + '</strong></a> <span class="prep-kind">' + esc(c.kind) + '</span><br><span data-link>' + esc(c.line) + "</span></li>" : "";
        }).join("");
        var objs = p.qa.map(function (n) {
          var c = cardInfo("q-" + n);
          return c ? '<li><a href="#q-' + n + '"><strong>' + esc(c.title) + '</strong></a><br><span data-link>' + esc(c.line) + "</span></li>" : "";
        }).join("");
        sheet.innerHTML =
          '<div class="prep-head"><span class="label">Prep sheet</span><h3>Talking with: ' + esc(p.name) + '</h3><p class="prep-tip">' + esc(p.tip) + "</p></div>" +
          '<div class="prep-grid">' +
            '<div class="prep-block"><h4>What they believe and will claim</h4>' + claims + "</div>" +
            '<div class="prep-block"><h4>Your strongest points</h4><ol>' + lead + "</ol></div>" +
            '<div class="prep-block prep-wide"><h4>Objections you\'ll most likely hear</h4><ol>' + objs + "</ol></div>" +
            '<div class="prep-block"><h4>Verses to have ready</h4><p data-link>' + p.verses.map(esc).join(" · ") + "</p></div>" +
            '<div class="prep-block"><h4>Remember</h4><p data-link>Listen first, ask questions, and answer “with gentleness and respect” (1 Peter 3:15). Aim to win the person, not the argument.</p></div>' +
          "</div>" +
          '<p class="prep-foot">quantumtheology.github.io/quantum · #prep</p>';
        if (Q.enhance) Q.enhance(sheet);
        store.set("prep_who", p.id);
      }
      who.addEventListener("click", function (e) {
        var b = e.target.closest("[data-prep]");
        if (b) render(b.getAttribute("data-prep"));
      });
      render(store.get("prep_who", "atheist"));

      var printBtn = $("#prepPrint"), copyBtn = $("#prepCopy");
      if (printBtn) printBtn.addEventListener("click", function () {
        document.documentElement.classList.add("print-prep");
        var done = function () { document.documentElement.classList.remove("print-prep"); window.removeEventListener("afterprint", done); };
        window.addEventListener("afterprint", done);
        window.print();
        setTimeout(done, 1500);
      });
      if (copyBtn) copyBtn.addEventListener("click", function () {
        var t = [];
        $$(".prep-head h3, .prep-tip, .prep-block", sheet).forEach(function (el) {
          if (el.matches(".prep-block")) {
            t.push("\n" + $("h4", el).textContent.toUpperCase());
            var items = $$("li", el);
            if (items.length) items.forEach(function (li, i) { t.push((i + 1) + ". " + li.innerText.replace(/\n+/g, " — ")); });
            else $$("p", el).forEach(function (pp) { t.push(pp.innerText); });
          } else t.push(el.innerText);
        });
        var text = t.join("\n").trim();
        (Q.copyText ? Q.copyText(text) : Promise.resolve(false)).then(function (ok) {
          copyBtn.textContent = ok ? "Copied ✓" : "Select and copy by hand";
          setTimeout(function () { copyBtn.textContent = "Copy as text"; }, 1800);
        });
      });
    });

    /* ---------- 30-day TikTok plan ---------- */
    safe("calendar", function () {
      var mount = $("#calMount"), count = $("#calCount");
      if (!mount || !Q.calendar) return;
      var done = store.get("cal_done", {});
      function resolve(ref) {
        var m = /^rel:([a-z]+)$/.exec(ref);
        if (m && Q.religions) {
          var r = Q.religions.filter(function (x) { return x.id === m[1]; })[0];
          return r ? leadFor(r)[0] : ref;
        }
        return ref;
      }
      var days = Q.calendar.map(function (d, i) { return { d: d, n: i + 1, id: resolve(d.ref) }; });
      function paint() {
        var c = 0;
        days.forEach(function (x) { if (done[x.n]) c++; });
        if (count) count.textContent = c + " of " + days.length + " videos posted";
        mount.innerHTML = Q.calendarWeeks.map(function (w, wi) {
          var list = days.filter(function (x) { return x.d.w === wi; });
          if (!list.length) return "";
          return '<h3 class="cal-week">' + esc(w) + '</h3><div class="cal-grid">' + list.map(function (x) {
            var info = cardInfo(x.id) || { kind: "", title: x.id };
            return '<article class="card cal-day' + (done[x.n] ? " done" : "") + '">' +
              '<div class="cal-top"><span class="cal-n">Day ' + x.n + '</span><button type="button" class="plan-check" data-cal="' + x.n + '" aria-pressed="' + !!done[x.n] + '" aria-label="Mark day ' + x.n + ' as posted">✓</button></div>' +
              '<p class="cal-hook">“' + esc(x.d.hook) + '”</p>' +
              '<p class="cal-screen"><span class="mini-label">On-screen text</span>' + esc(x.d.screen) + "</p>" +
              '<p class="cal-src"><a href="#' + x.id + '">' + esc(info.kind) + ": " + esc(info.title) + "</a></p>" +
              '<button type="button" class="foot-btn" data-calscript="' + x.id + '" data-hook="' + esc(x.d.hook) + '">🎬 Full script</button>' +
              "</article>";
          }).join("") + "</div>";
        }).join("");
      }
      paint();
      mount.addEventListener("click", function (e) {
        var c = e.target.closest("[data-cal]");
        if (c) {
          var n = +c.getAttribute("data-cal");
          if (done[n]) delete done[n]; else { done[n] = 1; if (Q.award) Q.award(5, "cal"); }
          store.set("cal_done", done);
          paint();
          return;
        }
        var s = e.target.closest("[data-calscript]");
        if (s) {
          var card = document.getElementById(s.getAttribute("data-calscript"));
          if (card && Q.ttScript) Q.ttScript(card, s.getAttribute("data-hook"));
        }
      });
    });


    /* ---------- Display settings + install as an app ---------- */
    safe("settings", function () {
      var btn = $("#setBtn"), panel = $("#setPanel");
      if (!btn || !panel) return;
      function paint() {
        var cur = { theme: store.get("theme", "dark"), textsize: store.get("textsize", "m") };
        $$("[data-set]", panel).forEach(function (g) {
          $$("button", g).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === cur[g.getAttribute("data-set")])); });
        });
      }
      function open(on) {
        panel.hidden = !on; btn.setAttribute("aria-expanded", String(on));
        if (on) { paint(); var f = $("button[aria-pressed='true']", panel); if (f) f.focus(); }
      }
      btn.addEventListener("click", function (e) { e.stopPropagation(); open(panel.hidden); });
      document.addEventListener("click", function (e) { if (!panel.hidden && !panel.contains(e.target) && e.target !== btn) open(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); } });
      panel.addEventListener("click", function (e) {
        var b = e.target.closest("[data-v]"), g = b && b.closest("[data-set]");
        if (!g) return;
        var k = g.getAttribute("data-set"), v = b.getAttribute("data-v");
        store.set(k, v);
        if (k === "theme" && window.__qtApplyTheme) window.__qtApplyTheme(v);
        if (k === "textsize") { if (v === "m") document.documentElement.removeAttribute("data-ts"); else document.documentElement.setAttribute("data-ts", v); }
        paint();
      });

      var row = $("#installRow"), ib = $("#installBtn"), note = $("#installNote");
      var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone;
      var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      function installState() {
        if (standalone) { ib.hidden = true; note.textContent = "You're using the app version. It works offline."; return; }
        if (window.__qtInstall) { ib.hidden = false; note.textContent = "Adds QuantumTheology to your home screen. It opens full-screen and works offline."; return; }
        ib.hidden = true;
        note.textContent = ios ? "On iPhone or iPad: tap the Share button in Safari, then “Add to Home Screen.”"
          : "Use your browser's menu and choose “Install app” or “Add to Home screen.” It works offline once added.";
      }
      installState();
      window.addEventListener("beforeinstallprompt", function () { setTimeout(installState, 0); });
      window.addEventListener("appinstalled", function () { standalone = true; installState(); if (Q.toast) Q.toast("Installed. Find QuantumTheology on your home screen."); });
      ib.addEventListener("click", function () {
        var ev = window.__qtInstall;
        if (!ev) return;
        ev.prompt();
        (ev.userChoice || Promise.resolve()).then(function () { window.__qtInstall = null; installState(); });
      });
      if (!row) return;
    });


    /* ---------- Islam: jump to every Muslim objection in the Q&A ---------- */
    safe("islam all", function () {
      var b = $("#islamAllQA");
      if (!b) return;
      var n = (Q.qa || []).filter(function (x) { return x.c === "isl"; }).length;
      if (n) b.textContent = "📚 See all " + n + " Muslim objections answered";
      b.addEventListener("click", function () {
        var chip = $('#debate .chip[data-q="isl"]'), sec = $("#debate");
        if (chip) chip.click();
        if (sec && Q.jumpTo) Q.jumpTo(sec, true);
      });
    });

    /* ---------- Explain it simply ---------- */
    safe("simple", function () {
      var btn = $("#simpleToggle");
      if (!btn || !Q.simple) return;
      var built = false, isOn = false;
      function build() {
        if (built) return;
        built = true;
        $$(".axiom[id^='axiom-']").forEach(function (card) {
          var n = +card.id.replace("axiom-", ""), t = Q.simple[n - 1];
          if (!t || $(".simple-box", card)) return;
          var p = document.createElement("p");
          p.className = "simple-box";
          p.innerHTML = '<span class="label">In simple words</span>' + esc(t);
          var h = $("h3", card);
          if (h && h.nextSibling) card.insertBefore(p, h.nextSibling); else card.appendChild(p);
        });
      }
      function set(on) {
        isOn = on;
        if (on) build();
        document.documentElement.classList.toggle("simple-on", on);
        btn.setAttribute("aria-pressed", String(on));
        store.set("simple", on);
      }
      btn.addEventListener("click", function (e) { e.stopPropagation(); set(!isOn); });
      if (store.get("simple", false)) set(true);
    });
  });
})();
