/* ===== EDIT THESE ===== */
/* Your business email. Quote and inquiry buttons open the visitor's email app
   addressed to this address. */
var EMAIL = 'darkagetattoo01@gmail.com';

/* Booking: tattoo appointments open the Google Form below. Services with an empty
   link (piercing, removal, cosmetic) send an inquiry by email instead. To use a Google
   Form for one of them later, paste its link here. */
var FORM_URLS = {
  tattoo: 'https://docs.google.com/forms/d/e/1FAIpQLSdLXQcnJap6WfmLVd0qzPD9gA1GmXxYeHx_Vdx7fUvl1QUrVA/viewform',
  piercing: '',   /* leave empty to use the email inquiry */
  removal: '',
  cosmetic: ''
};
/* Share link of the tattoo form, used by the "Open the form in a new tab" button */
var FORM_SHARE = { tattoo: 'https://forms.gle/2G2NqaQJjEbWnY2Q9' };
/* Gallery: put images in images/gallery/ and list them here.
   type is "tattoo", "piercing", "removal" or "cosmetic" and decides which
   service page shows the piece (each page shows its gallery at the bottom).
   Every piece gets a "My art" label. Add  mine: false  to hide it on one piece. */
var works = [
  { file: 'work-01.jpg', title: 'Compass and rose forearm sleeve',      type: 'tattoo' },
  { file: 'work-02.jpg', title: 'Beach compass and anchor forearm',     type: 'tattoo' },
  { file: 'work-03.jpg', title: 'Palm trees and compass forearm',       type: 'tattoo' },
  { file: 'work-04.jpg', title: 'Lion and cross chest piece',           type: 'tattoo' },
  { file: 'work-05.jpg', title: 'Pocket watch and dove upper arm',      type: 'tattoo' },
  { file: 'work-06.jpg', title: 'Clock, dove and rose forearm',         type: 'tattoo' },
  { file: 'work-07.jpg', title: 'Lighthouse and script chest piece',    type: 'tattoo' },
  { file: 'work-08.jpg', title: 'Statue of Liberty upper arm',          type: 'tattoo' },
  { file: 'work-09.jpg', title: 'Eagle and mountains chest piece',      type: 'tattoo' }, 
  { file: 'work-10.jpg', title: 'Rose and floral shoulder piece',       type: 'tattoo' },
  { file: 'work-11.jpg', title: 'Pocket watch and rose forearm',           type: 'tattoo' },
  { file: 'work-12.jpg', title: 'Praying hands and rose forearm',          type: 'tattoo' },
  { file: 'work-13.jpg', title: 'Script and clouds forearm',               type: 'tattoo' },
  { file: 'work-14.jpg', title: 'Compass and all-seeing eye forearm',      type: 'tattoo' },
  { file: 'work-15.jpg', title: 'Pocket watch, compass and anchor forearm', type: 'tattoo' },
  { file: 'work-16.jpg', title: 'Scripture, clouds and cross forearm',     type: 'tattoo' },
  { file: 'work-17.jpg', title: 'Star and gem ear stack',                  type: 'piercing' },
  { file: 'work-18.jpg', title: 'Gem ear piercing stack',                  type: 'piercing' },
  { file: 'work-19.jpg', title: 'Industrial and lobe piercings',           type: 'piercing' },
  { file: 'work-20.jpg', title: 'Cheek dermal piercings',                  type: 'piercing' },
  { file: 'work-21.jpg', title: 'Cheek dermal piercing',                   type: 'piercing' },
  { file: 'work-22.jpg', title: 'Dermal and nostril piercings',            type: 'piercing' },
  { file: 'work-23.jpg', title: 'Nostril and septum piercings',            type: 'piercing' },
  { file: 'work-24.jpg', title: 'Brow surface piercings',                  type: 'piercing' },
  { file: 'work-25.jpg', title: 'Spiked helix piercings',                  type: 'piercing' },
  { file: 'work-26.jpg', title: 'Lip frenulum piercings',                  type: 'piercing' },
  { file: 'work-27.jpg', title: 'Rose sleeve: before and after', type: 'removal' },
  { file: 'work-28.jpg', title: 'Feather: before and after', type: 'removal' },
  { file: 'work-29.jpg', title: 'Dagger and rose: fading stages', type: 'removal' },
  { file: 'work-30.jpg', title: 'Small symbol: before and after', type: 'removal' },
  { file: 'work-31.jpg', title: 'Script lettering: before and after', type: 'removal' },
  { file: 'work-32.jpg', title: 'Brows: before and after', type: 'cosmetic' },
  { file: 'work-33.jpg', title: 'Brow tattoo, fresh result', type: 'cosmetic' },
  { file: 'work-34.jpg', title: 'Hair-stroke brow in progress', type: 'cosmetic' },
  { file: 'work-35.jpg', title: 'Brow stroke styles', type: 'cosmetic' },
  { file: 'work-36.jpg', title: 'Brow hair strokes in progress', type: 'cosmetic' },
  { file: 'work-37.jpg', title: 'Brow outline in progress', type: 'cosmetic' },
  { file: 'work-38.jpg', title: 'Brow mapping and measuring', type: 'cosmetic' },
  { file: 'work-39.jpg', title: 'Brows and lashes', type: 'cosmetic' },
  { file: 'work-40.jpg', title: 'Defined brows', type: 'cosmetic' }
  /* To add more: copy a line above, set the file, title and type.
     Every piece gets a "My art" label. Add  mine: false  to hide it on one piece. */
];

/* Artists: add one line per artist. The Artists section stays hidden until
   you add one. photo is optional (a file in images/artists/). */
var artists = [
  /* { name: 'Artist name', styles: 'Blackwork, lettering', photo: 'artist-name.jpg' } */
];

/* Reviews: add real client reviews. The Reviews section stays hidden until you add one. */
var reviews = [
  /* { name: 'Client first name', text: 'What they said.' } */
];
/* ====================== */

function mailUrl(text, subject) {
  return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject || 'Inquiry from the website') + '&body=' + encodeURIComponent(text || '');
}
function $(s, root) { return (root || document).querySelector(s); }
function $$(s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); }

/* ---- Links that use your contact details ---- */
$$('.mail-link').forEach(function (a) { a.href = 'mailto:' + EMAIL; });
$$('.mail-text').forEach(function (a) { a.textContent = EMAIL; });
$$('[data-mail]').forEach(function (a) { a.href = mailUrl(a.dataset.mail, a.dataset.subject); });

/* ---- Mobile menu ---- */
var menu = $('.menu'), nav = $('#nav');
if (menu) {
  menu.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }); });
}

/* ---- Scroll progress bar and header shadow ---- */
var bar = $('#progress'), head = $('header.site'), ticking = false;
var heroBg = $('.hero-bg'), totop = $('#totop');
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function onScroll() {
  var h = document.documentElement;
  var max = h.scrollHeight - h.clientHeight;
  if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
  if (head) head.classList.toggle('scrolled', window.scrollY > 8);
  if (heroBg && !reduce) heroBg.style.transform = 'translateY(' + Math.min(window.scrollY, 500) * 0.2 + 'px)';
  if (totop) totop.classList.toggle('show', window.scrollY > 700);
  ticking = false;
}
window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---- Galleries and viewer ---- */
var lb = $('#lb'), lbimg = $('#lbimg'), lbcap = $('#lbcap'), view = { list: [], i: 0 };
function showView() {
  var w = view.list[view.i];
  lbimg.src = 'images/gallery/' + w.file;
  lbimg.alt = w.title;
  lbcap.textContent = w.title + ' (' + (view.i + 1) + ' of ' + view.list.length + ')';
}
function step(d) { view.i = (view.i + d + view.list.length) % view.list.length; showView(); }
if (lb) {
  $('#lbprev').addEventListener('click', function () { step(-1); });
  $('#lbnext').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (!lb.open) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}
$$('[data-gallery]').forEach(function (grid) {
  var type = grid.dataset.gallery;
  var sec = grid.closest('section');
  var items = works.filter(function (w) { return w.type === type; });
  if (!items.length) { sec.hidden = true; return; }
  var bad = 0;
  items.forEach(function (w, idx) {
    var fig = document.createElement('figure');
    fig.className = 'reveal';
    fig.style.setProperty('--d', (idx % 6) * 70 + 'ms');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'View ' + w.title);
    var img = new Image();
    img.loading = 'lazy';
    img.alt = w.title;
    img.src = 'images/gallery/' + w.file;
    img.onerror = function () {
      w.bad = true; fig.classList.add('empty'); bad++;
      if (bad === items.length) sec.hidden = true;
    };
    btn.appendChild(img);
    var cap = document.createElement('figcaption');
    cap.textContent = w.title;
    fig.appendChild(btn);
    fig.appendChild(cap);
    if (w.mine !== false) {
      var badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = 'My art';
      fig.appendChild(badge);
    }
    btn.addEventListener('click', function () {
      view.list = items.filter(function (x) { return !x.bad; });
      view.i = view.list.indexOf(w);
      showView();
      lb.showModal();
    });
    grid.appendChild(fig);
  });
});

/* Hide "See our work" when a page has no gallery yet */
$$('a[href="#gallery"]').forEach(function (a) {
  var g = document.getElementById('gallery');
  if (!g || g.hidden) a.hidden = true;
});

/* ---- Artists and reviews (hidden until filled) ---- */
function fill(sectionId, listId, list, build) {
  var sec = document.getElementById(sectionId);
  if (!sec) return;
  if (!list.length) { sec.hidden = true; return; }
  sec.hidden = false;
  list.forEach(function (it) { document.getElementById(listId).appendChild(build(it)); });
}
fill('artists', 'artist-list', artists, function (a) {
  var d = document.createElement('div');
  d.className = 'person';
  if (a.photo) { var i = new Image(); i.loading = 'lazy'; i.alt = a.name; i.src = 'images/artists/' + a.photo; d.appendChild(i); }
  var h = document.createElement('h3'); h.className = 'blk'; h.textContent = a.name; d.appendChild(h);
  var p = document.createElement('p'); p.textContent = a.styles || ''; d.appendChild(p);
  return d;
});
fill('reviews', 'review-list', reviews, function (r) {
  var q = document.createElement('blockquote');
  var p = document.createElement('p'); p.textContent = r.text; q.appendChild(p);
  var c = document.createElement('cite'); c.textContent = r.name; q.appendChild(c);
  return q;
});

/* ---- Alternate section shading, ignoring hidden sections ---- */
$$('main > section:not(.band):not(.hero)').filter(function (x) { return !x.hidden; })
  .forEach(function (x, i) { x.classList.toggle('alt', i % 2 === 1); });

/* ---- Reveal on scroll ---- */
var rev = $$('.reveal');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  rev.forEach(function (r) { io.observe(r); });
} else { rev.forEach(function (r) { r.classList.add('in'); }); }

/* ---- Booking page ---- */
var frame = document.getElementById('gform');
if (frame) {
  var kinds = ['tattoo', 'piercing', 'removal', 'cosmetic'];
  var link = document.getElementById('gformlink'), hint = document.getElementById('bookhint');
  var panel = document.getElementById('emailpanel'), msg = document.getElementById('formmsg');
  var common = 'Full name:\nAre you 18 or older? (Parent or guardian name if under 18):\n';
  var tail = '\nPreferred date and time:\nAllergies, skin conditions or medications:\nAnything else:\n';
  var mails = {
    piercing: { title: 'Piercing inquiry', subject: 'Piercing appointment inquiry',
      text: 'Email us your details and attach a photo of the area or an inspiration picture. We reply to confirm your price and a date.',
      hint: 'Attach a photo of the area or an inspiration picture to your email.',
      body: 'Hello Dark Age Tattoo Studio, I would like to book a piercing appointment.\n\n' + common + 'Which piercing (ear lobe, helix, tragus, conch, industrial, nostril, septum, lip, eyebrow, navel, dermal):\nWhich side:\nJewelry you have in mind:\nIs this your first piercing?:\n' + tail + '\nI will attach a photo of the area or my inspiration picture to this email.' },
    removal: { title: 'Tattoo removal inquiry', subject: 'Tattoo removal inquiry',
      text: 'Email us your details with a clear photo of the tattoo and its width and height, if you can. We quote your price before your visit, so appointment day is only treatment.',
      hint: 'Attach a clear photo of the tattoo and its dimensions to your email.',
      body: 'Hello Dark Age Tattoo Studio, I would like to book a tattoo removal appointment.\n\n' + common + 'Where on the body:\nDimensions (width x height):\nColors in the tattoo:\nHow old is the tattoo?:\nGoal (remove completely or fade for a cover-up):\nAny previous removal treatment?:\n' + tail + '\nI will attach a clear photo of the tattoo and its dimensions to this email.' },
    cosmetic: { title: 'Cosmetic tattoo inquiry', subject: 'Cosmetic tattoo inquiry',
      text: 'Email us your details with a clear photo of the area. We advise you honestly and quote your price before you book.',
      hint: 'Attach a clear photo of the area to your email.',
      body: 'Hello Dark Age Tattoo Studio, I would like to book a cosmetic tattoo appointment.\n\n' + common + 'Treatment (eyebrow tattoo, scar camouflage, areola restoration, skin micropigmentation):\nArea of the body:\n' + tail + '\nI will attach a clear photo of the area to this email.' }
  };
  var showForm = function (kind) {
    kinds.forEach(function (k) {
      var t = document.getElementById('tab-' + k);
      t.classList.toggle('on', k === kind);
      t.setAttribute('aria-pressed', k === kind ? 'true' : 'false');
    });
    var url = FORM_URLS[kind];
    if (url) {
      panel.hidden = true; msg.hidden = true; frame.hidden = false; link.hidden = false;
      link.href = FORM_SHARE[kind] || url;
      frame.src = url + (url.indexOf('?') > -1 ? '&' : '?') + 'embedded=true';
      hint.innerHTML = 'Fill in the form below. After you send it, email your photos to <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>: reference images for a tattoo.';
    } else {
      var m = mails[kind];
      frame.hidden = true; link.hidden = true; msg.hidden = true; panel.hidden = false;
      document.getElementById('mailtitle').textContent = m.title;
      document.getElementById('mailtext').textContent = m.text;
      document.getElementById('mailbtn').href = mailUrl(m.body, m.subject);
      hint.textContent = m.hint;
    }
  };
  kinds.forEach(function (k) { document.getElementById('tab-' + k).addEventListener('click', function () { showForm(k); }); });
  var want = new URLSearchParams(location.search).get('service');
  showForm(kinds.indexOf(want) > -1 ? want : 'tattoo');
}

/* ---- Back to top ---- */
if (totop) totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

/* ---- Tiles tilt toward the pointer ---- */
if (!reduce) {
  $$('.tile').forEach(function (t) {
    t.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = t.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      t.style.transition = 'transform .12s ease-out'; t.style.transitionDelay = '0ms';
      t.style.transform = 'perspective(700px) rotateY(' + (x * 9) + 'deg) rotateX(' + (-y * 9) + 'deg) scale(1.02)';
    });
    t.addEventListener('pointerleave', function () {
      t.style.transition = 'transform .4s ease'; t.style.transform = '';
    });
  });
}

/* ---- Dark / light switch ---- */
var themeBtn = $('.theme');
if (themeBtn) themeBtn.addEventListener('click', function () {
  var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});
