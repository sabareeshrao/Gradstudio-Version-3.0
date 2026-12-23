(() => {
  "use strict";
  if (document.documentElement.dataset.projectPreview) return;

  const header = document.getElementById("project-site-header");
  const button = document.getElementById("project-fullscreen");
  const status = document.getElementById("project-fullscreen-status");
  const root = document.documentElement;
  const enter = root.requestFullscreen ?? root.webkitRequestFullscreen;
  const exit = document.exitFullscreen ?? document.webkitExitFullscreen;
  const active = () => Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);

  function sync() {
    const fullscreen = active();
    const label = fullscreen ? "Exit fullscreen" : "Enter fullscreen";
    button.setAttribute("aria-pressed", String(fullscreen));
    button.setAttribute("aria-label", label);
    button.title = label;
    button.querySelector("span").textContent = fullscreen ? "Exit fullscreen" : "Fullscreen";
  }

  header.hidden = false;
  button.disabled = !enter || !exit || (document.fullscreenEnabled ?? document.webkitFullscreenEnabled) === false;
  if (button.disabled) button.title = "Fullscreen unavailable";
  document.addEventListener("fullscreenchange", sync);
  document.addEventListener("webkitfullscreenchange", sync);
  button.addEventListener("click", async () => {
    status.hidden = true;
    try {
      if (active()) await exit.call(document);
      else await enter.call(root);
      sync();
    } catch {
      status.textContent = "Fullscreen could not be opened.";
      status.hidden = false;
    }
  });
})();
