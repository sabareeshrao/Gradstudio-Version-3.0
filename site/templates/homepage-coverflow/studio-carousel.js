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

  const updateVisibility = () => {
    const bounds = panel.getBoundingClientRect();
    panel.toggleAttribute('data-visible', bounds.bottom > 0 && bounds.top < window.innerHeight);
  };

  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('resize', updateVisibility);
  window.addEventListener('load', updateVisibility, { once: true });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(updateVisibility);
    observer.observe(panel);
  }
  updateVisibility();
})();
