(() => {
  "use strict";
  if (document.documentElement.dataset.projectPreview || !window.CODE_IDE) return;

  const ide = window.CODE_IDE;
  const explorer = document.getElementById("explorer");
  const toggle = document.getElementById("toggleFiles");
  const controls = document.getElementById("project-view-controls");
  const stages = document.getElementById("project-stages");
  const list = document.getElementById("project-stage-list");
  const showStages = document.getElementById("show-stages");
  const showFiles = document.getElementById("show-files");
  const play = document.getElementById("playReplay");

  const firstSteps = new Map();
  ide.replay.forEach(({ phase }, index) => {
    if (!firstSteps.has(phase)) firstSteps.set(phase, index + 1);
  });
  const buttons = new Map();
  for (const [phase, firstStep] of firstSteps) {
    const [number, title] = phase.split(" · ");
    const item = document.createElement("li");
    const button = document.createElement("button");
    const index = document.createElement("span");
    const label = document.createElement("span");
    button.type = "button";
    button.className = "project-stage";
    index.textContent = number;
    label.textContent = title;
    button.append(index, label);
    button.addEventListener("click", () => {
      if (play.getAttribute("aria-pressed") === "true") play.click();
      ide.setStep(firstStep);
    });
    buttons.set(phase, button);
    item.append(button);
    list.append(item);
  }

  function renderView(isStages) {
    showStages.setAttribute("aria-pressed", String(isStages));
    showFiles.setAttribute("aria-pressed", String(!isStages));
    stages.hidden = !isStages;
    explorer.dataset.projectView = isStages ? "stages" : "files";
  }

  let current;
  function selectActive() {
    const phase = ide.replay[ide.state.step - 1]?.phase;
    if (phase === current) return;
    buttons.get(current)?.removeAttribute("aria-current");
    buttons.get(phase)?.setAttribute("aria-current", "step");
    current = phase;
  }

  controls.hidden = false;
  toggle.textContent = "☰ Sidebar";
  if (explorer.hidden) toggle.click();
  showStages.addEventListener("click", () => renderView(true));
  showFiles.addEventListener("click", () => renderView(false));
  renderView(true);
  selectActive();
  new MutationObserver(selectActive).observe(document.getElementById("topStep"), { childList: true });
})();
