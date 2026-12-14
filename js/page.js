/* QuantumTheology · js/page.js — tiny helper for the standalone topic pages:
   the print button, and offline mode. */
(function () {
  "use strict";
  var b = document.querySelector("[data-print]");
  if (b) b.addEventListener("click", function () { window.print(); });
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    var p = location.pathname, root = p.slice(0, p.indexOf("/quantum/") + 9) || "/";
    navigator.serviceWorker.register(root + "sw.js", { scope: root }).catch(function () { /* offline mode is optional */ });
  }
})();
