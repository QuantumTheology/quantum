/* Runs first, in <head>. Marks the page as JS-enabled so the scroll animations can run.
   If app.js never finishes starting, the class is removed after 3s so nothing stays hidden. */
document.documentElement.classList.add("js");
setTimeout(function () { if (!window.__qtReady) document.documentElement.classList.remove("js"); }, 3000);
