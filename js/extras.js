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
})();
