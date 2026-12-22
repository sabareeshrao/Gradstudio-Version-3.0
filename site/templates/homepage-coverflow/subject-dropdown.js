(() => {
  "use strict";

  const script = document.currentScript;
  const header = document.getElementById("gs-sticky-nav");
  const panel = document.getElementById("gs-subject-dropdown");
  if (!header || !panel) return;

  const triggers = [...header.querySelectorAll("[data-subject-domain]")];
  const title = panel.querySelector("h2");
  const explore = panel.querySelector(".gs-subject-dropdown-explore");
  const closeButton = panel.querySelector("button");
  const status = panel.querySelector("[role=status]");
  const list = panel.querySelector("ul");
  const catalogURL = new URL("../subject-overview/catalog.json", script.src);
  const siteURL = new URL("../../", script.src);
  const alphabet = new Intl.Collator("en", { sensitivity: "base", numeric: true });
  let catalog;
  let activeTrigger = null;

  function getSubjects() {
    if (!catalog) {
      catalog = fetch(catalogURL, { cache: "no-cache" })
        .then(response => {
          if (!response.ok) throw new Error("Subject catalog unavailable");
          return response.json();
        })
        .then(data => Object.entries(data.subjects).sort(
          ([, a], [, b]) => alphabet.compare(a.title, b.title)
        ))
        .catch(error => {
          catalog = null;
          throw error;
        });
    }
    return catalog;
  }

  function subjectItem(slug, subject) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const url = new URL("../subject-overview/", script.src);
    url.searchParams.set("subject", slug);
    link.href = url.href;

    if (subject.cover) {
      const image = document.createElement("img");
      image.src = new URL(subject.cover, siteURL).href;
      image.alt = "";
      image.width = 46;
      image.height = 29;
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => image.remove(), { once: true });
      link.append(image);
    }

    const label = document.createElement("span");
    label.textContent = subject.title;
    link.append(label);
    item.append(link);
    return item;
  }

  function close(restoreFocus = false) {
    if (!activeTrigger) return;
    const trigger = activeTrigger;
    activeTrigger = null;
    trigger.setAttribute("aria-expanded", "false");
    panel.hidden = true;
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  async function open(trigger) {
    close();
    activeTrigger = trigger;
    const label = trigger.textContent.trim();
    trigger.setAttribute("aria-expanded", "true");
    title.textContent = label;
    explore.href = trigger.href;
    explore.textContent = "Explore " + label;
    list.replaceChildren();
    status.textContent = "Loading subjects…";
    status.hidden = false;
    panel.hidden = false;
    closeButton.focus({ preventScroll: true });

    try {
      const subjects = await getSubjects();
      if (activeTrigger !== trigger) return;
      const items = subjects
        .filter(([, subject]) => subject.domain === trigger.dataset.subjectDomain)
        .map(([slug, subject]) => subjectItem(slug, subject));
      list.replaceChildren(...items);
      list.scrollTop = 0;
      status.hidden = items.length > 0;
      if (!items.length) status.textContent = "No subjects are listed yet.";
    } catch {
      if (activeTrigger === trigger) {
        status.textContent = "Couldn’t load the subject list. Open the Explore page above.";
      }
    }
  }

  function toggle(trigger) {
    if (activeTrigger === trigger) close(true);
    else open(trigger);
  }

  for (const trigger of triggers) {
    trigger.setAttribute("role", "button");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", panel.id);
    trigger.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      toggle(trigger);
    });
    trigger.addEventListener("keydown", event => {
      if (event.key !== " " && event.key !== "ArrowDown") return;
      event.preventDefault();
      if (event.key === "ArrowDown" && activeTrigger === trigger) closeButton.focus();
      else toggle(trigger);
    });
  }

  closeButton.addEventListener("click", () => close(true));
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !activeTrigger) return;
    event.preventDefault();
    close(true);
  });
  document.addEventListener("pointerdown", event => {
    if (!panel.contains(event.target) && !triggers.some(trigger => trigger.contains(event.target))) close();
  });
  document.addEventListener("focusin", event => {
    if (!panel.contains(event.target) && !triggers.some(trigger => trigger.contains(event.target))) close();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) close();
  });
})();
