const roots = document.querySelectorAll('[data-explorer]');
roots.forEach(root => {
 const buttons = [...root.querySelectorAll('[data-work]')];
 const display = root.querySelector('[data-display]');
 const category = root.querySelector('[data-category]');
 const title = root.querySelector('[data-title]');
 const description = root.querySelector('[data-description]');
 let index = 0;
 function select(next) {
  if (!display || !buttons.length) return;
  document.querySelectorAll('video').forEach(video => video.pause());
  const previous = display.querySelector('video');
  if (previous && previous.hasAttribute('src')) { previous.removeAttribute('src'); previous.load(); }
  const official = document.querySelector('#home-official');
  const local = document.querySelector('#home-local');
  if (official && local && !official.hidden) { official.replaceChildren(); official.hidden = true; local.hidden = false; document.querySelectorAll('.home-shot').forEach(button => button.setAttribute('aria-pressed','false')); }
  index = (next + buttons.length) % buttons.length;
  const button = buttons[index]; const { name, kind, alt, captions } = button.dataset;
  buttons.forEach(item => item.setAttribute('aria-pressed',String(item === button)));
  if (category) category.textContent = button.dataset.category || '';
  if (title) title.textContent = button.dataset.title || '';
  if (description) description.textContent = button.dataset.description || '';
  if (!name) return;
  if (kind === 'image') {
   const image = document.createElement('img');
   const large = name === 'world' ? 'world-1600.webp' : 'ecology-1400.webp';
   const small = name === 'world' ? 'world-800.webp' : 'ecology-800.webp';
   image.srcset = `/media/${small} 800w, /media/${large} ${name === 'world' ? 1600 : 1400}w`;
   image.sizes = '(max-width: 760px) 100vw, 65vw'; image.src = `/media/${large}`; image.alt = alt || ''; display.replaceChildren(image);
  } else {
   const video = document.createElement('video'); video.controls = true; video.preload = 'none'; video.playsInline = true; video.poster = `/media/${name}.jpg`; video.setAttribute('aria-label',button.dataset.title || 'Project video');
   if (captions) {
    const track = document.createElement('track');
    track.kind = 'captions';
    track.label = 'English';
    track.srclang = 'en';
    track.src = captions;
    video.append(track);
   }
   const load = document.createElement('button'); load.type = 'button'; load.className = 'explorer-load'; load.textContent = '▶ Play film';
   load.addEventListener('click', () => {
    video.src = `/media/${name}.mp4`; video.load(); load.remove(); video.focus();
    void video.play().catch(() => { const note = document.createElement('p'); note.className = 'video-message'; note.setAttribute('role','status'); note.textContent = 'Playback could not start. Use the video controls to try again.'; display.append(note); });
   }, { once:true });
   display.replaceChildren(video,load);
  }
 }
 buttons.forEach((button,i) => button.addEventListener('click', () => select(i)));
 document.querySelectorAll('[data-open-work]').forEach(opener => opener.addEventListener('click', () => {
  const selected = buttons.findIndex(button => button.dataset.name === opener.dataset.openWork);
  if (selected < 0) return;
  select(selected);
  root.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
  buttons[selected].focus({preventScroll:true});
 }));
 root.querySelector('[data-prev]')?.addEventListener('click', () => select(index - 1));
 root.querySelector('[data-next]')?.addEventListener('click', () => select(index + 1));
});

document.querySelectorAll('[data-load-video]').forEach(button => button.addEventListener('click', () => { const video = button.parentElement?.querySelector('video'); if (!video || !button.dataset.loadVideo) return; video.src = `/media/${button.dataset.loadVideo}.mp4`; button.remove(); video.load(); video.focus(); void video.play().catch(() => {}); }));

// User-triggered, muted previews on fine pointers only; no initial media fetch.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let previewTimer;
let activePreview;
function stopFilmPreview() {
 clearTimeout(previewTimer);
 if (!activePreview) return;
 activePreview.pause(); activePreview.removeAttribute('src'); activePreview.load(); activePreview.remove(); activePreview = null;
}
document.querySelectorAll('[data-film-preview]').forEach(tile => {
 tile.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'mouse' || !finePointer.matches || motionPreference.matches || navigator.connection?.saveData) return;
  stopFilmPreview();
  previewTimer = setTimeout(() => {
   const frame = tile.querySelector('.film-frame, .field-film-image'); const name = tile.dataset.filmPreview;
   if (!frame || !name || motionPreference.matches || document.hidden) return;
   const preview = document.createElement('video'); preview.className = 'film-preview'; preview.muted = true; preview.loop = true; preview.playsInline = true; preview.preload = 'metadata'; preview.setAttribute('aria-hidden','true'); preview.src = `/media/${name}.mp4`; frame.append(preview); activePreview = preview;
   preview.addEventListener('loadedmetadata', () => {
    if (activePreview !== preview) return;
    const starts = { hanuman: 40, swallow: 20, ababil: 48 };
    preview.currentTime = starts[name] || 0;
    void preview.play().catch(stopFilmPreview);
   }, { once:true });
   preview.load();
  }, 450);
 });
 tile.addEventListener('pointerleave', stopFilmPreview);
 tile.addEventListener('click', stopFilmPreview);
});
document.addEventListener('visibilitychange', () => { if (document.hidden) stopFilmPreview(); });
motionPreference.addEventListener('change', () => { if (motionPreference.matches) stopFilmPreview(); });
