// Render-blocking inline code for BaseLayout's <head>. It lives in strings so the
// layout can register its SHA-256 hash with Astro's Content-Security-Policy:
// Astro hashes the scripts and styles it bundles, but not `is:inline` blocks.
// https://docs.astro.build/en/reference/api-reference/#csp

export const bootScript = `
document.documentElement.classList.add("js");
// iOS Safari tabs: the stage bleeds under the floating toolbar (see viewport-chrome.ts).
// Set before first paint so the canvas and the camera framing start at their final size.
(function () {
  const nav = navigator;
  const iOS =
    /iPhone|iPod|iPad/.test(nav.userAgent) ||
    (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
  const standalone =
    iOS && (nav.standalone === true || matchMedia("(display-mode: standalone)").matches);
  if ((iOS && !standalone) || /[?&]vpbleed\b/.test(location.search)) {
    document.documentElement.style.setProperty("--bleed-bottom", "120px");
  }
})();
// Input modality: html[data-input] is "touch" after a finger tap and "mouse" after a
// mouse or pen moves, so cursor-only effects (hover, spotlight) follow the input the
// visitor is using right now, including a mouse or trackpad attached to a touch device.
(function () {
  const root = document.documentElement;
  let currentMode = "";
  const set = function (mode) {
    if (currentMode !== mode) {
      currentMode = mode;
      root.setAttribute("data-input", mode);
    }
  };
  const cursor =
    window.matchMedia &&
    window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches;
  set(cursor ? "mouse" : "touch");
  const onPointer = function (e) {
    if (e.pointerType === "touch") set("touch");
    else if (e.pointerType === "mouse" || e.pointerType === "pen") set("mouse");
  };
  window.addEventListener("pointerdown", onPointer, { capture: true, passive: true });
  window.addEventListener(
    "pointermove",
    function (e) {
      if (e.pointerType !== "touch") onPointer(e);
    },
    { capture: true, passive: true }
  );
})();
try {
  if (sessionStorage.getItem("d_dev_has_seen_startup") === "true") {
    document.documentElement.classList.add("startup-ready");
    document.documentElement.classList.add("startup-seen");
  }
} catch {
  /* storage or Image unavailable: non-critical */
}
`;

export const criticalStyle = `
/* Critical first-paint suppression: guaranteed 0ms execution before body parses */
html.js:not(.startup-ready):not(.startup-seen) .nav,
html.js:not(.startup-ready):not(.startup-seen) .left-controls,
html.js:not(.startup-ready):not(.startup-seen) .speed-controls,
html.js:not(.startup-ready):not(.startup-seen) #texture-loading,
html.js:not(.startup-ready):not(.startup-seen) #fact-card {
  display: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
  pointer-events: none !important;
}
`;
