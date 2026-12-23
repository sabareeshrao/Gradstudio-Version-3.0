(() => {
  'use strict';

  const collections = [...document.querySelectorAll('main .jump-track a[href^="#"]')]
    .map(link => ({ label: link.textContent.trim(), section: document.getElementById(link.hash.slice(1)) }))
    .filter(({ section }) => section?.matches('section.collection'));
  if (collections.length < 2) return;

  const desktop = matchMedia('(min-width: 1080px) and (min-height: 460px)');
  const nav = document.createElement('nav');
  nav.className = 'gs-explore-section-nav';
  nav.setAttribute('aria-label', 'Explore sections');

  const links = collections.map(({ label, section }) => {
    const link = document.createElement('a');
    link.href = '#' + section.id;
    link.setAttribute('aria-label', label);
    const tooltip = document.createElement('span');
    tooltip.setAttribute('aria-hidden', 'true');
    tooltip.textContent = label;
    link.append(tooltip);
    nav.append(link);
    return link;
  });
  document.querySelector('main').after(nav);

  let frame = 0;
  let active;
  function update() {
    frame = 0;
    if (!desktop.matches) return;
    const readingLine = Math.min(innerHeight * 0.34, 240);
    const current = Math.max(0, collections.findLastIndex(({ section }) =>
      section.getBoundingClientRect().top <= readingLine));
    const link = links[current];
    if (link === active) return;
    active?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'location');
    active = link;
  }

  function scheduleUpdate() {
    if (desktop.matches && !frame) frame = requestAnimationFrame(update);
  }

  addEventListener('scroll', scheduleUpdate, { passive: true });
  addEventListener('resize', scheduleUpdate, { passive: true });
  addEventListener('pageshow', scheduleUpdate);
  desktop.addEventListener('change', scheduleUpdate);
  scheduleUpdate();
})();
