(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  if (!header) return;
  const nav = header.querySelector('nav');
  const toggle = header.querySelector('.site-menu-toggle');
  // Add the separate master quest atlas to the shared journey navigation.
  for (const oldLink of header.querySelectorAll('a[href$="/missions.html"]')) {
    if (oldLink.parentElement.querySelector('a[href$="/quest-atlas.html"]')) continue;
    const link=document.createElement('a');
    link.href=new URL('quest-atlas.html',oldLink.href).href;
    link.textContent='Quest Atlas';
    oldLink.after(link);
  }
  for (const oldLink of header.querySelectorAll('a[href$="/quest-atlas.html"]')) {
    if (oldLink.parentElement.querySelector('a[href$="/profession-atlas.html"]')) continue;
    const link=document.createElement('a'); link.href=new URL('profession-atlas.html',oldLink.href).href;
    link.textContent='Professions'; oldLink.after(link);
  }
  const groups = [...header.querySelectorAll('details')];
  const canonical = path => path.replace(/index\.html$/, '').replace(/\/$/, '');
  const current = canonical(location.pathname);
  nav.querySelectorAll('a').forEach(a => {
    if (canonical(new URL(a.href).pathname) === current) {
      a.setAttribute('aria-current', 'page');
      a.closest('details')?.classList.add('site-current-group');
    }
  });
  const closeGroups = except => groups.forEach(g => { if (g !== except) g.open = false; });
  groups.forEach(g => g.addEventListener('toggle', () => { if (g.open) closeGroups(g); }));
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('site-open', open);
    if (!open) closeGroups();
  });
  document.addEventListener('click', e => { if (!header.contains(e.target)) closeGroups(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = groups.find(g => g.open);
    if (open) { open.open = false; open.querySelector('summary').focus(); }
    else if (toggle.getAttribute('aria-expanded') === 'true') { toggle.click(); toggle.focus(); }
  });
  document.documentElement.classList.add('site-shell-ready');

  // The cold season is shared by every page, including earlier static pages.
  document.body.dataset.siteSeason = 'frost';
  const crest = header.querySelector('.site-crest');
  if (crest) crest.src = new URL('../images/chronicles-crest-frost.webp', document.currentScript.src).href;
  const ribbon = document.createElement('div');
  ribbon.className = 'frost-ribbon';
  const name = document.createElement('span');
  name.textContent = 'WINTER IN AZEROTH';
  const greeting = document.createElement('span');
  greeting.className = 'frost-greeting';
  greeting.textContent = 'The quiet of the frozen roads';
  const snowButton = document.createElement('button');
  snowButton.type = 'button';
  snowButton.className = 'frost-snow-toggle';
  snowButton.setAttribute('aria-label', 'Snow animation');
  ribbon.append(name, greeting, snowButton);
  header.querySelector('.site-bar').after(ribbon);

  const snow = document.createElement('div');
  snow.className = 'frost-snow';
  snow.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 16; i++) {
    const flake = document.createElement('i');
    flake.style.setProperty('--flake-x', (2 + i * 6.1) + '%');
    flake.style.setProperty('--flake-time', (12 + i % 5 * 2) + 's');
    flake.style.setProperty('--flake-delay', (-i * 1.9) + 's');
    flake.style.setProperty('--flake-size', (i % 3 === 0 ? 3 : 2) + 'px');
    snow.append(flake);
  }
  header.prepend(snow);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let snowEnabled = !motion.matches;
  try { if (localStorage.getItem('chronicles-winter-snow') === 'off') snowEnabled = false; } catch {}
  const renderSnow = () => {
    const active = snowEnabled && !motion.matches;
    document.body.dataset.winterSnow = active ? 'on' : 'off';
    snowButton.setAttribute('aria-pressed', String(active));
    snowButton.textContent = active ? 'Snow on' : 'Snow off';
    snowButton.title = active ? 'Pause snowfall' : 'Enable snowfall';
  };
  snowButton.addEventListener('click', () => {
    snowEnabled = !snowEnabled;
    try { localStorage.setItem('chronicles-winter-snow', snowEnabled ? 'on' : 'off'); } catch {}
    renderSnow();
  });
  motion.addEventListener('change', renderSnow);
  renderSnow();

  // Existing shared links to past festivities continue to work after archiving.
  const revealArchive = () => {
    const key = location.hash.slice(1);
    const target = key && document.getElementById(key);
    const archive = target && target.closest('.frost-archive details');
    if (archive && !archive.open) {
      archive.open = true;
      requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
    }
  };
  window.addEventListener('hashchange', revealArchive);
  revealArchive();
})();
