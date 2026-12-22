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
<div class="gs-subject-dropdown-letters" role="group" aria-label="Jump to a letter"></div>
<div class="gs-subject-dropdown-list" tabindex="0" aria-label="Subjects by letter" role="region"></div>`;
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
  const letters = panel.querySelector(".gs-subject-dropdown-letters");
  const list = panel.querySelector(".gs-subject-dropdown-list");
  const catalogURL = new URL("../subject-overview/catalog.json", script.src);
  const alphabet = new Intl.Collator("en", { sensitivity: "base", numeric: true, ignorePunctuation: true });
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
          lists = new Map(triggers.map(trigger => {
            const domain = trigger.dataset.subjectDomain;
            const subjects = entries.filter(([, subject]) => subject.domain === domain);
            return [domain, buildDirectory(subjects)];
          }));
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

    const label = document.createElement("span");
    label.textContent = subject.title;
    link.append(label);
    item.append(link);
    return item;
  }

  function headingFor(title) {
    const normalized = title.normalize("NFD").replace(/\p{M}/gu, "");
    const first = normalized.match(/[\p{L}\p{N}]/u)?.[0] || "#";
    return /\p{N}/u.test(first) ? "0–9" : first.toLocaleUpperCase("en");
  }

  function buildDirectory(subjects) {
    const byLetter = new Map();
    for (const [slug, subject] of subjects) {
      const letter = headingFor(subject.title);
      if (!byLetter.has(letter)) byLetter.set(letter, []);
      byLetter.get(letter).push(subjectItem(slug, subject));
    }

    const groups = [];
    const shortcuts = [];
    const initials = [...byLetter.keys()].sort(alphabet.compare);
    for (const letter of initials) {
      const group = document.createElement("section");
      const heading = document.createElement("h3");
      const items = document.createElement("ul");
      group.className = "gs-subject-letter-group";
      heading.textContent = letter;
      items.setAttribute("role", "list");
      items.append(...byLetter.get(letter));
      group.append(heading, items);
      groups.push(group);

      const shortcut = document.createElement("button");
      shortcut.type = "button";
      shortcut.textContent = letter;
      shortcut.setAttribute("aria-label", "Jump to " + letter);
      shortcut.addEventListener("click", () => {
        if (shortcut.matches(":focus-visible")) {
          group.querySelector("a").focus({ preventScroll: true });
        }
        const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
        list.scrollTo({ top: group.offsetTop - 8, behavior: reducedMotion ? "instant" : "smooth" });
      });
      shortcuts.push(shortcut);
    }
    return { groups, shortcuts };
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

  function showList({ groups, shortcuts }) {
    letters.replaceChildren(...shortcuts);
    list.replaceChildren(...groups);
    list.scrollTop = 0;
    status.hidden = groups.length > 0;
    if (!groups.length) status.textContent = "No subjects are listed yet.";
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
      letters.replaceChildren();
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
