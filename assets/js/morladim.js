/* Shared doorway to the 6 December chronicle. Page content remains in its archive. */
(() => {
  'use strict';
  const page = document.body.dataset.page;
  if (!['gallery', 'stories', 'xuthar', 'forever', 'lore'].includes(page)) return;
  const main = document.getElementById('main');
  if (!main || document.getElementById('morladim-photos')) return;
  const section = document.createElement('section');
  section.className = 'ml-feature wrap';
  section.id = page === 'gallery' ? 'morladim-photos' : 'morladim-latest-story';
  section.setAttribute('aria-label', 'The Father Beneath the Name · 6 December');
  const copy = document.createElement('div');
  const kicker = document.createElement('p'); kicker.className = 'eyebrow';
  kicker.textContent = '6 DECEMBER · MOR’LADIM’S STORY COMPLETE';
  const title = document.createElement('h2'); title.textContent = 'The Father Beneath the Name';
  const text = document.createElement('p');
  text.textContent = 'Mor’Ladim falls at Raven Hill. Sarah’s ring carries love to Morgan’s grave. Follow his history, the complete quest chain and the final farewell in ten original photographs and twenty new chapters of The Last Witness.';
  const links = document.createElement('div'); links.className = 'ml-links';
  for (const [label, href] of [
    ['Morgan’s full story', 'morladim-2026-12-06.html'],
    ['Ten original photographs', 'morladim-2026-12-06.html#album'],
    ['The Last Witness · 335–354', 'book.html?character=xuthar#x-dec06-borrowed-light']
  ]) {
    const link = document.createElement('a'); link.href = href; link.textContent = label; links.append(link);
  }
  copy.append(kicker, title, text, links);
  const imageLink = document.createElement('a'); imageLink.href = 'morladim-2026-12-06.html#the-farewell';
  const img = document.createElement('img');
  img.src = 'assets/images/screenshots/WoWScrnShot_120626_141932.webp';
  img.alt = 'Morgan Ladimore’s spirit speaks to Xuthar at the weathered grave';
  img.width = 1920; img.height = 1080; img.loading = 'lazy';
  imageLink.append(img); section.append(copy, imageLink);
  const heading = main.querySelector('.page-header, .xu-hero');
  if (heading) heading.after(section); else main.prepend(section);
  if (page === 'gallery') {
    fetch('assets/data/morladim-2026-12-06.json?v=20261206', {cache: 'no-cache'})
      .then(response => { if (!response.ok) throw Error('Album unavailable'); return response.json(); })
      .then(data => {
        if (data.schemaVersion !== 1 || !Array.isArray(data.photos) || data.photos.length !== 10) throw Error('Invalid album');
        const album = document.createElement('section');
        album.className = 'ml-gallery-album wrap'; album.id = 'morladim-originals';
        const title = document.createElement('h2'); title.textContent = 'The fire, the grave and the road beyond';
        const note = document.createElement('p');
        note.textContent = 'Ten original Full HD photographs. The two camp photographs are from 5 December; the Raven Hill, farewell and crypt photographs are from 6 December.';
        const grid = document.createElement('div'); grid.className = 'ml-photo-grid';
        for (const photo of data.photos) {
          if (!/^assets\/images\/screenshots\/WoWScrnShot_120[56]26_\d{6}\.webp$/.test(photo.src)) continue;
          const figure = document.createElement('figure'); figure.className = 'ml-shot'; figure.id = photo.id;
          const view = document.createElement('a'); view.href = photo.src; view.target = '_blank'; view.rel = 'noopener noreferrer';
          const img = document.createElement('img'); img.src = photo.src; img.alt = photo.alt;
          img.width = 1920; img.height = 1080; img.loading = 'lazy'; img.decoding = 'async'; view.append(img);
          const caption = document.createElement('figcaption');
          const text = document.createElement('span'); text.textContent = photo.time + ' · ' + photo.title;
          const save = document.createElement('a'); save.href = photo.src; save.download = photo.sourceFilename; save.textContent = 'Save original Full HD';
          caption.append(text, save); figure.append(view, caption); grid.append(figure);
        }
        album.append(title, note, grid); section.after(album);
      }).catch(() => { /* The full static album remains linked above. */ });
  }
  if (location.hash === '#morladim-photos') requestAnimationFrame(() => section.scrollIntoView({block: 'start'}));
})();
