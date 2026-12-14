/* Runs first, in <head>. Marks the page as JS-enabled so the scroll animations can run,
   and applies the saved display settings (theme, text size) before anything is drawn, so there's no flash.
   If the main script never finishes starting, the "js" class is removed after 3s so nothing stays hidden. */
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  function get(k, def) { try { var v = localStorage.getItem("qt_" + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } }
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  window.__qtApplyTheme = function (pref) {
    var t = pref === "auto" ? (mq && mq.matches ? "light" : "dark") : pref;
    d.setAttribute("data-theme", t === "light" ? "light" : "dark");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#f6f5fb" : "#06070f");
  };
  window.__qtApplyTheme(get("theme", "dark"));
  if (mq && mq.addEventListener) mq.addEventListener("change", function () { if (get("theme", "dark") === "auto") window.__qtApplyTheme("auto"); });
  var ts = get("textsize", "m");
  if (ts !== "m") d.setAttribute("data-ts", ts);
  /* Keep the browser's install offer so the settings panel can show an "Install as an app" button. */
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); window.__qtInstall = e; });
  setTimeout(function () { if (!window.__qtReady) d.classList.remove("js"); }, 3000);
})();
