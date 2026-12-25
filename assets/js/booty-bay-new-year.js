/* A single, timezone-stable countdown to EU midnight; no visitor tracking. */
(() => {
  'use strict';
  const timer = document.querySelector('[data-booty-timer]');
  if (!timer) return;
  const target = Date.parse(timer.dataset.target);
  if (!Number.isFinite(target)) return;
  const units = ['days','hours','minutes','seconds'];
  const nodes = units.map(unit => timer.querySelector('[data-booty-unit="' + unit + '"]'));
  if (nodes.some(node => !node)) return;
  const status = document.querySelector('[data-booty-status]');
  const heading = document.getElementById('booty-timer-title');
  let tick;
  function update() {
    const total = Math.max(0, Math.ceil((target - Date.now()) / 1000));
    const portions = [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60];
    nodes.forEach((node, i) => {const value=String(portions[i]).padStart(2,'0'); if(node.textContent!==value) node.textContent=value;});
    if (total === 0) {
      if (heading) heading.textContent = 'Happy New Year, Azeroth!';
      if (status) status.textContent = 'Welcome to 2027. May your next adventure be legendary!';
      timer.closest('.booty-newyear')?.classList.add('is-new-year');
      if (tick !== undefined) clearInterval(tick);
      return false;
    }
    return true;
  }
  if (update()) tick = setInterval(update, 1000);
})();