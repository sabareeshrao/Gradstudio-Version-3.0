(() => {
  const panel = document.querySelector('.gs-studio-panel');
  if (!panel) return;

  for (const tiles of panel.querySelectorAll('.gs-studio-wall-set')) {
    const copy = tiles.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    tiles.after(copy, copy.cloneNode(true));
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = panel.querySelector('.gs-studio-toggle');
  let tracks = [];
  let panelHeight = 1;
  let arcWidth = 0;
  let frame = 0;

  const animateArc = () => {
    frame = 0;
    for (const track of tracks) {
      const progress = track.motion?.effect.getComputedTiming().progress ?? 0;
      const top = track.top - progress * track.distance;
      for (const { tile, center } of track.cards) {
        const position = 2 * (top + center) / panelHeight - 1;
        if (Math.abs(position) > 1.4) continue;
        const tangent = position;
        const bend = tangent * tangent - .43;
        tile.style.setProperty('--arc-x', (bend * arcWidth).toFixed(2) + 'px');
        tile.style.setProperty('--arc-yaw', (bend * 19).toFixed(2) + 'deg');
        tile.style.setProperty('--arc-pitch', (tangent * 10).toFixed(2) + 'deg');
        tile.style.setProperty('--arc-roll', (-tangent * 15).toFixed(2) + 'deg');
      }
    }

    if (panel.hasAttribute('data-visible') && !panel.hasAttribute('data-paused') && !reducedMotion.matches) {
      frame = requestAnimationFrame(animateArc);
    }
  };

  const sampleArc = () => {
    if (!frame) frame = requestAnimationFrame(animateArc);
  };

  const measureArc = () => {
    panelHeight = Math.max(1, panel.clientHeight);
    arcWidth = Math.min(154, panel.clientWidth * .112);
    tracks = [...panel.querySelectorAll('.gs-studio-wall-track')]
      .filter(track => track.offsetWidth > 0)
      .map(track => {
        const column = track.parentElement;
        const wall = column.parentElement;
        return {
          top: wall.offsetTop + column.offsetTop + track.offsetTop,
          distance: track.offsetHeight / 3,
          motion: track.getAnimations().find(animation => animation.animationName === 'gs-studio-rise'),
          cards: [...track.querySelectorAll('.gs-studio-tile')]
            .filter(tile => tile.offsetHeight > 0)
            .map(tile => ({ tile, center: tile.offsetTop + tile.offsetHeight / 2 })),
        };
      });
    sampleArc();
  };

  const updateVisibility = () => {
    const bounds = panel.getBoundingClientRect();
    const visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
    if (panel.hasAttribute('data-visible') === visible) return;
    panel.toggleAttribute('data-visible', visible);
    sampleArc();
  };

  toggle.addEventListener('click', () => {
    const paused = panel.toggleAttribute('data-paused');
    toggle.textContent = paused ? 'Resume motion' : 'Pause motion';
    sampleArc();
  });

  panel.setAttribute('data-ready', '');
  toggle.hidden = false;
  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('resize', updateVisibility);
  window.addEventListener('load', updateVisibility, { once: true });
  reducedMotion.addEventListener('change', measureArc);
  new ResizeObserver(measureArc).observe(panel);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(updateVisibility).observe(panel);
  }
  measureArc();
  updateVisibility();

  const connectScrollButtons = (rail, previous, next, travel) => {
    const update = () => {
      previous.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    };

    const move = direction => {
      rail.scrollBy({
        left: travel() * direction,
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
    };

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    rail.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(rail);
    update();
  };

  const domains = document.querySelector('.gs-studio-domains');
  const domainTrack = domains.querySelector('.gs-studio-domain-track');
  const previousDomain = domains.querySelector('[data-step="-1"]');
  const nextDomain = domains.querySelector('[data-step="1"]');
  previousDomain.hidden = false;
  nextDomain.hidden = false;
  connectScrollButtons(domainTrack, previousDomain, nextDomain, () => domainTrack.clientWidth * .8);

  const careers = document.querySelector('.gs-career-paths');
  const carousel = careers.querySelector('.gs-path-cards');
  const controls = careers.querySelector('.gs-path-controls');
  const previous = controls.querySelector('[data-step="-1"]');
  const next = controls.querySelector('[data-step="1"]');
  controls.hidden = false;
  connectScrollButtons(carousel, previous, next, () => {
    const [first, second] = carousel.children;
    return second.offsetLeft - first.offsetLeft;
  });

  const dialog = careers.querySelector('.gs-path-dialog');
  const title = dialog.querySelector('#gs-path-title');
  const subjects = dialog.querySelector('.gs-path-dialog-subjects');
  let activePath;

  carousel.addEventListener('click', event => {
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
