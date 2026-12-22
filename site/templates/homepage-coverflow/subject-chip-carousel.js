/* Mobile-only chip rail enhancement; selection is owned by the original page. */
(() => {
  'use strict';
  const mobile = matchMedia('(max-width: 800px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const selector = '.row1 .chips, .eng-picks, .coding-picks, .eng-id5-tabs';
  const mounted = new Map();
  let nextId = 0;

  function makeArrow(side, trackId) {
    const button = document.createElement('button');
    button.className = 'gs-chip-arrow gs-chip-arrow--' + side;
    button.type = 'button';
    button.hidden = true;
    button.setAttribute('aria-label', side === 'prev' ? 'Scroll subjects left' : 'Scroll subjects right');
    button.setAttribute('aria-controls', trackId);
    const path = side === 'prev' ? 'M10 3.5 5.5 8 10 12.5' : 'M6 3.5 10.5 8 6 12.5';
    button.innerHTML = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="' + path + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return button;
  }
  function mount(track) {
    if (mounted.has(track)) { mounted.get(track).update(); return; }
    if (!track.querySelector('button')) return;
    const originalId = track.id;
    if (!originalId) track.id = 'gs-chip-track-' + (++nextId);
    const wrapper = document.createElement('div');
    wrapper.className = 'gs-chip-slider';
    const prev = makeArrow('prev', track.id), next = makeArrow('next', track.id);
    track.before(wrapper);
    wrapper.append(prev, track, next);
    track.classList.add('gs-chip-track');
    const behavior = () => reduced.matches ? 'instant' : 'smooth';
    function update() {
      const overflow = track.scrollWidth > wrapper.clientWidth + 1;
      prev.hidden = next.hidden = !overflow;
      const max = Math.max(0, track.scrollWidth - track.clientWidth);
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
    }
    function reveal(instant = false) {
      const active = track.querySelector('button[aria-pressed="true"], button[aria-selected="true"]');
      if (!active) return;
      const box = track.getBoundingClientRect(), item = active.getBoundingClientRect();
      if (item.left < box.left + 1 || item.right > box.right - 1) {
        track.scrollTo({ left: track.scrollLeft + item.left - box.left - 3, behavior: instant ? 'instant' : behavior() });
      }
    }
    function scroll(dir) {
      const max = Math.max(0, track.scrollWidth - track.clientWidth);
      const left = Math.max(0, Math.min(max, track.scrollLeft + dir * Math.max(90, track.clientWidth * .78)));
      track.scrollTo({ left, behavior: behavior() });
    }
    prev.onclick = () => scroll(-1);
    next.onclick = () => scroll(1);
    function keyboard(event) {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      const chip = event.target.closest('button');
      if (!chip || chip.parentElement !== track) return;
      const chips = [...track.querySelectorAll(':scope > button')];
      const index = chips.indexOf(chip);
      const target = chips[Math.max(0, Math.min(chips.length - 1, index + (event.key === 'ArrowLeft' ? -1 : 1)))];
      event.preventDefault();
      event.stopPropagation();
      target.focus({ preventScroll: true });
      target.click();
      reveal();
    }
    function arrowKeyboard(event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      event.stopPropagation();
      scroll(event.key === 'ArrowLeft' ? -1 : 1);
    }
    prev.addEventListener('keydown', arrowKeyboard);
    next.addEventListener('keydown', arrowKeyboard);
    track.addEventListener('keydown', keyboard);
    track.addEventListener('scroll', update, { passive: true });
    const mutations = new MutationObserver(() => { update(); reveal(); });
    mutations.observe(track, { subtree: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-selected'] });
    const resize = new ResizeObserver(update);
    resize.observe(wrapper);
    update();
    reveal(true);
    mounted.set(track, { update, cleanup: () => {
      mutations.disconnect();
      resize.disconnect();
      track.removeEventListener('keydown', keyboard);
      track.removeEventListener('scroll', update);
      track.classList.remove('gs-chip-track');
      if (!originalId) track.removeAttribute('id');
      wrapper.before(track);
      wrapper.remove();
    } });
  }
  function sync() {
    if (mobile.matches) document.querySelector('main')?.querySelectorAll(selector).forEach(mount);
    else {
      mounted.forEach(instance => instance.cleanup());
      mounted.clear();
    }
  }
  mobile.addEventListener('change', sync);
  window.addEventListener('resize', sync, { passive: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync, { once: true });
  else sync();
})();
