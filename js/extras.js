/* QuantumTheology · extras.js
   Section upgrades: Gospel of John reading plan, Islam "at a glance" ranking, random objection,
   and a practice timer for the Opening Statement Builder. Runs after app.js. */
(function () {
  "use strict";
  var Q = window.QT;
  if (!Q) return;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function safe(name, fn) { try { fn(); } catch (e) { if (window.console) console.warn("[QT extras] " + name + ":", e); } }
  var store = Q.store || { get: function (k, d) { return d; }, set: function () {} };

  /* ---------- Read the Bible: 21 days in the Gospel of John ---------- */
  safe("reading plan", function () {
    var mount = $("#planMount");
    if (!mount) return;
    var THEMES = ["The Word became flesh", "Water into wine", "You must be born again", "The woman at the well", "The Son gives life",
      "The Bread of Life", "Rivers of living water", "Before Abraham was, I AM", "The man born blind", "The Good Shepherd",
      "Lazarus raised", "The King on a donkey", "Washing feet", "The way, the truth, the life", "The true Vine",
      "The Spirit of truth", "Jesus prays for us", "Arrest and trial", "The cross: It is finished", "The empty tomb", "Breakfast on the beach"];
    var done = store.get("plan_john", {});
    function count() { var n = 0; for (var i = 1; i <= 21; i++) if (done[i]) n++; return n; }
    function next() { for (var i = 1; i <= 21; i++) if (!done[i]) return i; return 0; }
    mount.innerHTML =
      '<article class="card plan-card">' +
      '<div class="plan-head"><div><span class="label">Start here</span><h3>21 days in the Gospel of John</h3>' +
      '<p class="body">One chapter a day. John wrote it “so that you may believe that Jesus is the Christ, the Son of God, and that by believing you may have life in his name” (John 20:31).</p></div>' +
      '<div class="plan-ring" aria-hidden="true"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" class="ring-bg"/><circle cx="22" cy="22" r="18" class="ring-fg" id="planRing"/></svg><span id="planPct">0/21</span></div></div>' +
      '<div class="plan-days" id="planDays"></div>' +
      '<div class="plan-actions"><button class="btn btn-primary" type="button" id="planNext"></button><span class="sheet-note">Tap a day to read it. Tap ✓ to mark it done. Progress saves in this browser.</span></div>' +
      '</article>';
    var days = $("#planDays"), ring = $("#planRing"), pct = $("#planPct"), nextBtn = $("#planNext");
    function paint() {
      days.innerHTML = THEMES.map(function (t, i) {
        var d = i + 1;
        return '<div class="plan-day' + (done[d] ? " done" : "") + '"><button type="button" class="plan-open" data-day="' + d + '" title="' + t + '">' +
          '<span class="pd-n">Day ' + d + '</span><span class="pd-t">' + t + '</span></button>' +
          '<button type="button" class="plan-check" data-check="' + d + '" aria-pressed="' + !!done[d] + '" aria-label="Mark day ' + d + ' as read">✓</button></div>';
      }).join("");
      var c = count(), L = 2 * Math.PI * 18;
      ring.style.strokeDasharray = L; ring.style.strokeDashoffset = L * (1 - c / 21);
      pct.textContent = c + "/21";
      var n = next();
      nextBtn.textContent = n ? (c ? "Continue: Day " + n + " · John " + n : "Start Day 1 · John 1") : "Finished! Read John 20 again";
    }
    function open(d) {
      if (Q.bibleGo) Q.bibleGo("John " + d);
      var reader = $("#bibleApp");
      if (reader && Q.jumpTo) { reader.scrollIntoView({ block: "start", behavior: "smooth" }); }
    }
    mount.addEventListener("click", function (e) {
      var o = e.target.closest("[data-day]"), ck = e.target.closest("[data-check]");
      if (o) { var d = +o.getAttribute("data-day"); done[d] = true; store.set("plan_john", done); paint(); open(d); }
      else if (ck) { var k = +ck.getAttribute("data-check"); if (done[k]) delete done[k]; else done[k] = true; store.set("plan_john", done); paint(); }
    });
    nextBtn.addEventListener("click", function () { var n = next() || 20; done[n] = true; store.set("plan_john", done); paint(); open(n); });
    paint();
  });

  /* ---------- Islam: the 8 points at a glance ---------- */
  safe("islam glance", function () {
    var mount = $("#islamGlance");
    if (!mount || !Q.islam) return;
    var label = { strong: "Lead with this", medium: "Good support", contested: "Handle with care" };
    var order = { strong: 0, medium: 1, contested: 2 };
    var pts = Q.islam.slice().sort(function (a, b) { return (order[a.st] - order[b.st]) || (a.n - b.n); });
    mount.innerHTML = '<article class="card glance-card"><span class="label">At a glance</span><h3>Ranked from strongest to weakest</h3><ol class="glance">' +
      pts.map(function (p) {
        return '<li><a href="#islam-' + p.n + '"><span class="g-n">' + p.n + '</span><span class="g-t">' + p.title + '</span><span class="str str-' + p.st + '">' + label[p.st] + '</span></a></li>';
      }).join("") + '</ol></article>';
  });

  /* ---------- Debate Q&A: random objection ---------- */
  safe("random objection", function () {
    var b = $("#qaRandom");
    if (!b) return;
    b.addEventListener("click", function () {
      var all = $$("#qaMount .qa");
      if (!all.length) return;
      var t = all[Math.floor(Math.random() * all.length)];
      if (Q.jumpTo) Q.jumpTo(t); else t.scrollIntoView();
    });
  });

  /* ---------- Opening Statement Builder: practice timer ---------- */
  safe("practice timer", function () {
    var btn = $("#osPractice"), box = $("#osTimer"), clock = $("#osClock"), target = $("#osTarget"), fill = $("#osBarFill"), stop = $("#osStop"), tip = $("#osTip");
    if (!btn || !box) return;
    var t0 = 0, raf = 0, goal = 180;
    function goalSecs() {
      var on = $('#osLen [aria-pressed="true"]');
      var txt = on ? on.textContent.toLowerCase() : "";
      var m = /(\d+)\s*(sec|min)/.exec(txt);
      if (!m) return 180;
      return m[2] === "min" ? +m[1] * 60 : +m[1];
    }
    function fmt(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
    function tick() {
      var el = (Date.now() - t0) / 1000;
      clock.textContent = fmt(el);
      var f = Math.min(1, el / goal);
      fill.style.width = (f * 100) + "%";
      box.classList.toggle("over", el > goal);
      tip.textContent = el > goal ? "Over time. In a real debate, cut a point or tighten your wording." :
        (el > goal * 0.85 ? "Almost out of time. Land your Premise Challenge now." : "Read it out loud. Aim to finish as the bar fills, not before.");
      raf = requestAnimationFrame(tick);
    }
    function end() { cancelAnimationFrame(raf); raf = 0; btn.textContent = "▶ Practice again"; box.classList.add("stopped"); }
    btn.addEventListener("click", function () {
      if (raf) { end(); return; }
      goal = goalSecs(); target.textContent = "Goal " + fmt(goal);
      box.hidden = false; box.classList.remove("stopped", "over");
      t0 = Date.now(); btn.textContent = "■ Stop"; tick();
    });
    stop.addEventListener("click", end);
  });

  /* ---------- TikTok script + "Report a mistake" on every argument card ---------- */
  safe("card footer", function () {
    var SITE = "quantumtheology.github.io/quantum";
    function txt(el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; }
    function strip(label, s) { return s.replace(label, "").trim(); }
    /* First n sentences, never splitting inside “quotes” or (parentheses). */
    function sentences(s, n) {
      var out = [], cur = "", depth = 0;
      for (var i = 0; i < s.length; i++) {
        var ch = s.charAt(i);
        cur += ch;
        if (ch === "“" || ch === "(") depth++;
        else if ((ch === "”" || ch === ")") && depth > 0) depth--;
        if (depth === 0 && /[.!?]/.test(ch) && (i + 1 >= s.length || /\s/.test(s.charAt(i + 1)))) { out.push(cur.trim()); cur = ""; if (out.length >= n) break; }
        else if (depth === 0 && ch === "”" && /[.!?]/.test(s.charAt(i - 1)) && (i + 1 >= s.length || /\s/.test(s.charAt(i + 1)))) { out.push(cur.trim()); cur = ""; if (out.length >= n) break; }
      }
      if (out.length < n && cur.trim()) out.push(cur.trim());
      return out.join(" ");
    }
    function endStop(s) { return /[.!?”"]$/.test(s) ? s : s + "."; }
    function scriptFor(card, hookOverride) {
      var h = txt($("h3", card)), lines = [];
      if (card.classList.contains("steel")) {
        lines.push("[HOOK] " + (hookOverride || "Here's one of the strongest arguments against Christianity, and I'm going to state it fairly."));
        lines.push("[THEIR CASE] " + sentences(strip(/^Their case at full strength:\s*/, txt($(".steel-case", card))), 3));
        lines.push("[HONEST ANSWER] " + sentences(strip(/^Honest answer:\s*/, txt($(".reply", card)).replace(/See Axiom \d+ →$/, "")), 3));
        lines.push("[WHAT STAYS HARD] " + sentences(strip(/^What stays hard:\s*/, txt($(".steel-hard", card))), 1));
      } else if (card.classList.contains("qa")) {
        var fal = strip(/^(Fallacy|Topic):\s*/, txt($(".fallacy", card)));
        var quick = strip(/^Quick answer:\s*/, txt($(".evidence.quick", card)));
        var full = strip(/^(Rebuttal|Going deeper):\s*/, txt($(".evidence.full", card)));
        if (card.getAttribute("data-cat") === "hard") {
          lines.push("[HOOK] " + (hookOverride || h.replace(/^“|”$/g, "") + " Let's talk about it honestly."));
          lines.push("[ANSWER] " + quick);
          lines.push("[DEEPER] " + sentences(full, 2));
        } else {
          lines.push("[HOOK] " + (hookOverride ? hookOverride : "They say: " + h + " Here's why that falls apart."));
          lines.push("[NAME IT] That's a fallacy called " + endStop(fal));
          lines.push("[ANSWER] " + quick);
          lines.push("[PROOF] " + sentences(full, 2));
        }
      } else if (card.classList.contains("axiom")) {
        lines.push("[HOOK] " + (hookOverride || txt($(".label", card)) + ": " + endStop(h)));
        lines.push("[CLAIM] " + txt($(".claim", card)));
        var prem = $$(".prem li", card).slice(0, 2).map(txt);
        if (prem.length) lines.push("[WHY] " + prem.join(" "));
        var obj = txt($(".objection", card)).replace(/^Best objection:\s*/, "");
        var ans = txt($(".stress-box .evidence", card)).replace(/^Your answer:\s*/, "");
        if (obj) lines.push("[THEY'LL SAY] " + sentences(obj, 1));
        if (ans) lines.push("[YOUR ANSWER] " + sentences(ans, 2));
        var roast = txt($(".roast", card));
        if (roast) lines.push("[PUNCHLINE] " + roast);
      } else {
        lines.push("[HOOK] " + (hookOverride || endStop(h)));
        lines.push("[POINT] " + sentences(txt($(".body", card)), 3));
        var rep = strip(/^Their reply and yours:\s*/, txt($(".reply", card)));
        if (rep) lines.push("[THEY'LL SAY] " + sentences(rep, 2));
      }
      lines.push("[CLOSE] Follow @quantumtheology for more, and get the full breakdown at " + SITE + ".");
      var body = lines.join("\n\n");
      var words = body.replace(/\[[^\]]+\]/g, "").split(/\s+/).filter(Boolean).length;
      var cat = card.getAttribute("data-cat") || (card.classList.contains("rpoint") ? "religion" : card.classList.contains("axiom") ? "apologetics" : "islam");
      var tags = "#christian #apologetics #jesus #bible #debate" + (cat === "isl" || cat === "islam" ? " #islam" : cat === "chu" ? " #catholic" : cat === "sci" ? " #science" : "");
      return { text: body + "\n\n" + tags, secs: Math.round(words / 2.6) };
    }
    function openScript(card, hookOverride) {
      var s = scriptFor(card, hookOverride), wrap = document.createElement("div");
      wrap.className = "tt-script";
      wrap.innerHTML = '<p class="sheet-note">About ' + s.secs + ' seconds spoken. Film the hook in the first 2 seconds, then one idea per cut.</p><textarea rows="14" aria-label="TikTok script"></textarea><div class="tt-actions"><button type="button" class="btn btn-primary" data-copy>Copy script</button></div>';
      $("textarea", wrap).value = s.text;
      $("[data-copy]", wrap).addEventListener("click", function () {
        var b = this;
        (Q.copyText ? Q.copyText($("textarea", wrap).value) : Promise.resolve(false)).then(function (ok) {
          b.textContent = ok ? "Copied ✓" : "Select and copy by hand";
          setTimeout(function () { b.textContent = "Copy script"; }, 1800);
        });
      });
      if (Q.openSheet) Q.openSheet({ kicker: "TikTok script", title: txt($("h3", card)), body: wrap });
    }
    function pageUrl(card) {
      var id = card.id || "", m;
      if ((m = /^q-(\d+)$/.exec(id)) && Q.qaSlugs && Q.qaSlugs[+m[1] - 1]) return "q/" + Q.qaSlugs[+m[1] - 1] + ".html";
      if ((m = /^axiom-(\d+)$/.exec(id))) return "topics/axioms.html#axiom-" + m[1];
      if ((m = /^islam-(\d+)$/.exec(id))) return "religions/islam.html#point-" + m[1];
      if ((m = /^steel-(\d+)$/.exec(id))) return "topics/steelman.html#steel-" + m[1];
      if ((m = /^rel-([a-z]+)-\d+$/.exec(id))) {
        var k = /Point (\d+)/.exec(txt($(".label", card)));
        return "religions/" + m[1] + ".html" + (k ? "#point-" + k[1] : "");
      }
      return "";
    }
    function reportUrl(card) {
      var title = "Correction: " + txt($("h3", card)).slice(0, 80);
      var body = "Card: " + location.href.split("#")[0].split("?")[0] + "#" + card.id + "\n\n" +
        "What's wrong (quote the exact sentence):\n\n\n" +
        "What it should say, with a source (book, page, verse or link):\n\n";
      return "https://github.com/QuantumTheology/quantum/issues/new?title=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
    }
    Q.ttScript = openScript;

    /* Listen: read the card aloud with the device's built-in voice (no outside service). */
    var canSpeak = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
    var speaking = null;
    function stopSpeaking() {
      if (!canSpeak) return;
      window.speechSynthesis.cancel();
      if (speaking) { speaking.textContent = "🔊 Listen"; speaking.setAttribute("aria-pressed", "false"); speaking = null; }
    }
    function speechFor(card) {
      var parts = [txt($("h3", card))];
      var simple = document.documentElement.classList.contains("simple-on") && $(".simple-box", card);
      if (simple) parts.push(txt(simple).replace(/^In simple words/, ""));
      else if (card.classList.contains("qa")) parts.push(txt($(".evidence.quick", card)), txt($(".evidence.full", card)));
      else if (card.classList.contains("axiom")) parts.push(txt($(".claim", card)), $$(".prem li", card).map(txt).join(" "), txt($(".objection", card)), txt($(".stress-box .evidence", card)));
      else parts.push(txt($(".body", card)), txt($(".reply", card)).replace(/See Axiom \d+ →$/, ""), txt($(".steel-hard", card)));
      return parts.filter(Boolean).join(". ").replace(/\.\s*\./g, ".").replace(/[“”]/g, "");
    }
    function speak(card, btn) {
      if (speaking === btn) { stopSpeaking(); return; }
      stopSpeaking();
      var text = speechFor(card);
      /* Long utterances get cut off on some phones, so queue it in sentence-sized chunks. */
      var chunks = (text.match(/[^.!?]+[.!?]*/g) || [text]).reduce(function (acc, sen) {
        var last = acc[acc.length - 1];
        if (last && (last + sen).length < 220) acc[acc.length - 1] = last + sen; else acc.push(sen);
        return acc;
      }, []);
      speaking = btn; btn.textContent = "⏹ Stop"; btn.setAttribute("aria-pressed", "true");
      chunks.forEach(function (c, i) {
        var u = new SpeechSynthesisUtterance(c.trim());
        u.rate = 1; u.lang = "en-US";
        if (i === chunks.length - 1) u.onend = function () { if (speaking === btn) stopSpeaking(); };
        window.speechSynthesis.speak(u);
      });
    }
    window.addEventListener("pagehide", stopSpeaking);

    $$(".qa[id], .axiom[id], .point[id]").forEach(function (card) {
      var f = document.createElement("div");
      f.className = "card-foot";
      f.innerHTML = (canSpeak ? '<button type="button" class="foot-btn" data-say aria-pressed="false">🔊 Listen</button>' : "") +
        '<button type="button" class="foot-btn" data-tt>🎬 TikTok script</button>' +
        '<a class="foot-btn" data-report target="_blank" rel="noopener noreferrer">⚑ Report a mistake</a>';
      $("[data-report]", f).href = reportUrl(card);
      var pg = pageUrl(card);
      if (pg) { var a = document.createElement("a"); a.className = "foot-btn"; a.href = pg; a.textContent = "📄 Page & handout"; f.insertBefore(a, $("[data-report]", f)); }
      $("[data-tt]", f).addEventListener("click", function () { openScript(card); });
      if (canSpeak) $("[data-say]", f).addEventListener("click", function () { speak(card, this); });
      card.appendChild(f);
    });
  });

  /* ---------- Offline mode ---------- */
  safe("offline", function () {
    if (!("serviceWorker" in navigator) || location.protocol !== "https:") return;
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(function (reg) {
        reg.addEventListener("updatefound", function () {
          var w = reg.installing;
          if (!w) return;
          w.addEventListener("statechange", function () {
            if (w.state === "installed" && !navigator.serviceWorker.controller && Q.toast) Q.toast("Saved for offline use. The archive now works without a signal.");
          });
        });
      }).catch(function () { /* offline mode is optional */ });
    });
  });
})();
