(() => {
  "use strict";

  const PANEL_MARKUP = `<div class="gs-subject-dropdown-header">
  <h2 id="gs-subject-dropdown-title"></h2>
  <a class="gs-subject-dropdown-explore"></a>
  <button class="gs-subject-dropdown-close" type="button" aria-label="Close subject list">
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
  </button>
</div>
<p class="gs-subject-dropdown-status" role="status" hidden></p>
<ul class="gs-subject-dropdown-list" role="list"></ul>`;
  // Small category icons share the same size and never make image requests.
  const ICONS = {
    brain: '<path d="M8 4.6a2.6 2.6 0 0 0-4.8-1.2c-.2.4-.3.9-.2 1.4a2.6 2.6 0 0 0-1.1 4.5 2.5 2.5 0 0 0 3 3.2A1.8 1.8 0 0 0 8 13m0-8.4a2.6 2.6 0 0 1 4.8-1.2c.2.4.3.9.2 1.4a2.6 2.6 0 0 1 1.1 4.5 2.5 2.5 0 0 1-3 3.2A1.8 1.8 0 0 1 8 13m0-8.4V13M4 7c0 .9.5 1.5 1.3 1.7M12 7c0 .9-.5 1.5-1.3 1.7"/>',
    code: '<path d="M5.3 4.5 2 8l3.3 3.5m5.4-7L14 8l-3.3 3.5M9.5 3l-3 10"/>',
    database: '<ellipse cx="8" cy="4" rx="4.8" ry="2"/><path d="M3.2 4v8c0 2.8 9.6 2.8 9.6 0V4M3.2 8c0 2.8 9.6 2.8 9.6 0"/>',
    cloud: '<path d="M5.2 12h6.5a2.8 2.8 0 0 0 .4-5.6A4 4 0 0 0 4.3 7 2.5 2.5 0 0 0 5.2 12Z"/>',
    chart: '<path d="M2.5 2.8v10.5h11M5.5 10l2.8-3.4 2.3 1.8 2.9-3.5"/>',
    chip: '<rect x="4" y="4" width="8" height="8" rx="1.1"/><path d="M6 2v2m4-2v2m-4 8v2m4-2v2m2-8h2m-2 4h2M2 6h2m-2 4h2"/><rect x="6.5" y="6.5" width="3" height="3" rx=".4"/>',
    shield: '<path d="M8 2 3 4.3v3.2c0 3.2 2 5.4 5 6.5 3-1.1 5-3.3 5-6.5V4.3L8 2Z"/><path d="m6.2 8 1.2 1.3 2.5-2.5"/>',
    window: '<rect x="2" y="3" width="12" height="10" rx="1.2"/><path d="M2 6h12m-8 2.5L4.6 10 6 11.4m4-2.9 1.4 1.5-1.4 1.4"/>',
    terminal: '<rect x="2" y="3" width="12" height="10" rx="1.2"/><path d="m5 6 2 2-2 2m4 0h2"/>',
    book: '<path d="M8 4.5c-2-1.8-4.1-1.8-6-1v8.4c1.9-.8 4-.8 6 1 2-1.8 4.1-1.8 6-1V3.5c-1.9-.8-4-.8-6 1Zm0 0v8.4"/>'
  };

  function iconKind(subject) {
    const category = subject.category || "";
    if (subject.domain === "artificial-intelligence") return /Infrastructure|Frameworks|Coding/.test(category) ? "chip" : "brain";
    if (/Security/.test(category)) return "shield";
    if (/Storage|Databases/.test(category)) return "database";
    if (/Cloud/.test(category)) return "cloud";
    if (/Data|Mathematics/.test(category)) return "chart";
    if (/Architecture|Hardware/.test(category)) return "chip";
    if (/Languages|API/.test(category)) return "code";
    if (/Web|Application|Mobile/.test(category)) return "window";
    if (/DevOps/.test(category)) return "terminal";
    return "book";
  }

  const script = document.currentScript;
  const header = document.querySelector("[data-subject-navigation]");
  if (!header || window.top !== window.self) return;

  const triggers = [...header.querySelectorAll("[data-subject-domain]")];
  const panel = document.createElement("section");
  panel.id = "gs-subject-dropdown";
  panel.setAttribute("aria-labelledby", "gs-subject-dropdown-title");
  panel.hidden = true;
  panel.inert = true;
  panel.innerHTML = PANEL_MARKUP;
  header.append(panel);
  const title = panel.querySelector("h2");
  const explore = panel.querySelector(".gs-subject-dropdown-explore");
  const closeButton = panel.querySelector("button");
  const status = panel.querySelector("[role=status]");
  const list = panel.querySelector("ul");
  const catalogURL = new URL("../subject-overview/catalog.json", script.src);
  const alphabet = new Intl.Collator("en", { sensitivity: "base", numeric: true });
  let catalog;
  let lists;
  let activeTrigger = null;

  function getSubjects() {
    if (!catalog) {
      catalog = fetch(catalogURL, { priority: "low" })
        .then(response => {
          if (!response.ok) throw new Error("Subject catalog unavailable");
          return response.json();
        })
        .then(data => {
          const entries = Object.entries(data.subjects).sort(
            ([, a], [, b]) => alphabet.compare(a.title, b.title)
          );
          lists = new Map(triggers.map(trigger => [trigger.dataset.subjectDomain, []]));
          for (const [slug, subject] of entries) {
            lists.get(subject.domain)?.push(subjectItem(slug, subject));
          }
          return lists;
        })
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

    const icon = document.createElement("span");
    const kind = iconKind(subject);
    icon.className = "gs-subject-dropdown-icon";
    icon.dataset.iconKind = kind;
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' + ICONS[kind] + "</svg>";
    link.append(icon);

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
    panel.inert = true;
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  function showList(items) {
    list.replaceChildren(...items);
    list.scrollTop = 0;
    status.hidden = items.length > 0;
    if (!items.length) status.textContent = "No subjects are listed yet.";
  }

  function open(trigger) {
    activeTrigger?.setAttribute("aria-expanded", "false");
    activeTrigger = trigger;
    const label = trigger.textContent.trim();
    const domain = trigger.dataset.subjectDomain;
    trigger.setAttribute("aria-expanded", "true");
    title.textContent = label;
    explore.href = trigger.href;
    explore.textContent = "Explore " + label;
    if (lists) {
      showList(lists.get(domain));
    } else {
      list.replaceChildren();
      status.textContent = "Loading subjects…";
      status.hidden = false;
      getSubjects()
        .then(subjectLists => {
          if (activeTrigger === trigger) showList(subjectLists.get(domain));
        })
        .catch(() => {
          if (activeTrigger === trigger) {
            status.textContent = "Couldn’t load the subject list. Open the Explore page above.";
          }
        });
    }
    panel.hidden = false;
    panel.inert = false;
    explore.focus({ preventScroll: true });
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
  getSubjects().catch(() => {});
})();
