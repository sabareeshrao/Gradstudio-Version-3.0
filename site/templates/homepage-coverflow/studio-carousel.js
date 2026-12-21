(() => {
  const panel = document.querySelector('.gs-studio-panel');
  if (!panel) return;

  for (const tiles of panel.querySelectorAll('.gs-studio-wall-set')) {
    const copy = tiles.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    tiles.after(copy, copy.cloneNode(true));
  }

  const toggle = panel.querySelector('.gs-studio-toggle');
  toggle.addEventListener('click', () => {
    const paused = panel.toggleAttribute('data-paused');
    toggle.textContent = paused ? 'Resume motion' : 'Pause motion';
  });

  const updateVisibility = () => {
    const bounds = panel.getBoundingClientRect();
    panel.toggleAttribute('data-visible', bounds.bottom > 0 && bounds.top < window.innerHeight);
  };

  panel.setAttribute('data-ready', '');
  toggle.hidden = false;
  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('resize', updateVisibility);
  window.addEventListener('load', updateVisibility, { once: true });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(updateVisibility);
    observer.observe(panel);
  }
  updateVisibility();

  const careers = document.querySelector('.gs-career-paths');
  const dialog = careers.querySelector('.gs-path-dialog');
  const title = dialog.querySelector('#gs-path-title');
  const subjects = dialog.querySelector('.gs-path-dialog-subjects');
  let activePath;

  careers.querySelector('.gs-path-cards').addEventListener('click', event => {
    const card = event.target.closest('button[data-path]');
    if (!card) return;

    const template = document.getElementById('gs-path-' + card.dataset.path);
    title.textContent = card.querySelector('.gs-path-label').firstChild.textContent.trim();
    subjects.replaceChildren(template.content.cloneNode(true));
    activePath = card;
    dialog.showModal();
  });

  dialog.addEventListener('close', () => activePath?.focus({ preventScroll: true }));
})();
