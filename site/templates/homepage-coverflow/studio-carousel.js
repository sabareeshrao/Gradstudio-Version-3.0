(() => {
  const panel = document.querySelector('.gs-studio-panel');
  if (!panel) return;

  const toggle = panel.querySelector('.gs-studio-toggle');

  for (const gallery of panel.querySelectorAll('.gs-studio-gallery')) {
    const copy = gallery.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    for (const tile of copy.querySelectorAll('a')) {
      tile.tabIndex = -1;
    }
    gallery.after(copy);
  }

  toggle.addEventListener('click', () => {
    const paused = panel.toggleAttribute('data-paused');
    toggle.textContent = paused ? 'Resume motion' : 'Pause motion';
  });

  panel.setAttribute('data-ready', '');
  toggle.hidden = false;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      panel.toggleAttribute('data-visible', entry.isIntersecting);
    });
    observer.observe(panel);
  } else {
    panel.setAttribute('data-visible', '');
  }
})();
