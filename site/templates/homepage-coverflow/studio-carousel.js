(() => {
  const panel = document.querySelector('.gs-studio-panel');
  if (!panel) return;

  for (const tiles of panel.querySelectorAll('.gs-studio-wall-set')) {
    const copy = tiles.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    for (const card of copy.querySelectorAll('a')) card.tabIndex = -1;
    tiles.after(copy, copy.cloneNode(true));
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = panel.querySelector('.gs-studio-toggle');
  const foreground = document.createElement('div');
  foreground.className = 'gs-studio-foreground';
  foreground.setAttribute('aria-hidden', 'true');
  panel.append(foreground);
  let liftedSource;
  let liftedCard;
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

    if (liftedCard) placeCard();
    if (panel.hasAttribute('data-visible') && !panel.hasAttribute('data-paused') && !panel.hasAttribute('data-lifted') && !reducedMotion.matches) {
      frame = requestAnimationFrame(animateArc);
    }
  };

  const sampleArc = () => {
    if (!frame) frame = requestAnimationFrame(animateArc);
  };

  function placeCard() {
    if (!liftedCard) return;
    const bounds = liftedSource.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
      lowerCard();
      return;
    }
    const style = getComputedStyle(liftedSource);
    liftedCard.style.width = style.width;
    liftedCard.style.height = style.height;
    liftedCard.style.transform = style.transform;
    liftedCard.style.transformOrigin = style.transformOrigin;
    liftedCard.style.left = '0px';
    liftedCard.style.top = '0px';
    for (const property of ['--card-brightness', '--card-gloss', '--card-shadow', '--wall-shadow']) {
      liftedCard.style.setProperty(property, style.getPropertyValue(property));
    }
    const face = liftedCard.getBoundingClientRect();
    liftedCard.style.left = bounds.left - face.left + 'px';
    liftedCard.style.top = bounds.top - face.top + 'px';
  }

  function lowerCard() {
    if (!liftedCard) return;
    liftedSource.removeAttribute('data-lifted');
    liftedCard.remove();
    liftedSource = liftedCard = null;
    panel.removeAttribute('data-lifted');
    sampleArc();
  }

  function liftCard(source, pointer) {
    if (source === liftedSource) {
      liftedCard.toggleAttribute('data-pointer', pointer);
      return;
    }
    lowerCard();
    panel.setAttribute('data-lifted', '');
    liftedSource = source;
    liftedCard = source.cloneNode(true);
    liftedCard.tabIndex = -1;
    liftedCard.classList.add('gs-studio-foreground-card');
    liftedCard.toggleAttribute('data-pointer', pointer);
    foreground.append(liftedCard);
    source.setAttribute('data-lifted', '');
    placeCard();
    sampleArc();
  }

  function liftFromPointer(event) {
    if (event.pointerType === 'touch') return;
    const card = event.target.closest('.gs-studio-card');
    if (card && card !== liftedCard) liftCard(card, true);
    else if (!card && liftedCard?.hasAttribute('data-pointer')) lowerCard();
  }

  panel.addEventListener('pointerover', liftFromPointer);
  panel.addEventListener('pointermove', liftFromPointer);

  panel.addEventListener('pointerleave', () => {
    if (liftedCard?.hasAttribute('data-pointer')) lowerCard();
  });

  const measureArc = () => {
    panelHeight = Math.max(1, panel.clientHeight);
    arcWidth = Math.min(154, panel.clientWidth * .112);
    tracks = [...panel.querySelectorAll('.gs-studio-wall-track')]
      .filter(track => track.offsetWidth > 0)
      .map(track => {
        const column = track.parentElement;
        const wall = column.parentElement;
        return {
          element: track,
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

  panel.addEventListener('focusin', event => {
    const card = event.target.closest('.gs-studio-card');
    if (!card?.matches(':focus-visible') || card === liftedCard) return;

    const wallTrack = card.closest('.gs-studio-wall-track');
    const track = tracks.find(entry => entry.element === wallTrack);
    const model = track?.cards.find(({ tile }) => tile === card.parentElement);
    if (!model) return;

    const bounds = card.getBoundingClientRect();
    const clip = panel.getBoundingClientRect();
    if (bounds.top >= clip.top + 6 && bounds.bottom <= clip.bottom - 6) {
      liftCard(card, false);
      return;
    }

    const shift = track.top + model.center - panelHeight / 2;
    if (track.motion) {
      const { delay, duration } = track.motion.effect.getTiming();
      const progress = Math.max(0, Math.min(.999, shift / track.distance));
      track.motion.currentTime = delay + duration * progress;
    } else {
      wallTrack.style.translate = '0 ' + (-shift) + 'px';
    }
    sampleArc();
    requestAnimationFrame(() => {
      if (document.activeElement === card) liftCard(card, false);
    });
  });

  panel.addEventListener('focusout', event => {
    const track = event.target.closest('.gs-studio-wall-track');
    if (event.target === liftedSource && !liftedCard.hasAttribute('data-pointer')) lowerCard();
    if (track && !track.contains(event.relatedTarget)) track.style.removeProperty('translate');
  });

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
    title.textContent = card.getAttribute('aria-label');
    subjects.replaceChildren(template.content.cloneNode(true));
    activePath = card;
    dialog.showModal();
  });

  dialog.addEventListener('close', () => activePath?.focus({ preventScroll: true }));
})();
