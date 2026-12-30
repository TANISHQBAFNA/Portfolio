/**
 * The portfolio is one comic book: front cover, contents, the pages of each of the three chapters (each
 * opening on its own cover), back cover. This file is the router: every move goes through show(), so the address,
 * the bookmarks and Back always agree. work-book.js turns this book's pages, sme-case.js a chapter's
 * (project-study.js holds it). Styles: cover.css. The cream home (?home=1) does not run this.
 */
(function () {
  'use strict';

  var html = document.documentElement;
  var rail = document.getElementById('work');
  var track = document.querySelector('[data-rail-track]');
  var front = document.getElementById('home-front');
  if (!html.classList.contains('is-multiverse') || !rail || !track || !front || !window.WorkBook) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var single = window.matchMedia('(max-width: 767px), (max-aspect-ratio: 1/1)');   // same query as card-art.css
  var WORK = [
    { re: /sme banking/i, slug: 'sme', address: 'sme-banking', pages: 26, cardTitle: 'SME Banking', cardCaption: 'Fintech · Web + mobile · Design system', cardImage: 'assets/img/sme/header-mvdark.webp', studyTemplate: 'sme' },
    { re: /plootus/i, slug: 'plootus', address: 'plootus-ai', pages: 16, cardTitle: 'Plootus.ai', cardCaption: 'AI sales · End-to-end design · 4 role views', cardImage: 'assets/img/work/cin-work-plootus-v2.webp' },
    { re: /workflow/i, slug: 'workflow', address: 'ai-workflow', pages: 15, cardTitle: 'AI Workflow', cardCaption: 'Design system + AI · Figma to code', cardImage: 'assets/img/work/cin-work-aiflow-v2.webp' }
  ];
  var projects = WORK.map(function (spec) {
    var found = (window.PORTFOLIO_PROJECTS || []).filter(function (project) { return spec.re.test(project.title); })[0];
    if (!found) return null;
    Object.keys(spec).forEach(function (key) { if (key !== 're') found[key] = spec[key]; });
    found.cover = spec.cardImage;
    found.bentoTone = 'cream';
    return found;
  }).filter(Boolean);

  function el(tag, name) { var node = document.createElement(tag); node.className = name; return node; }
  function all(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }
  function part(name) { return front.content.querySelector(name).cloneNode(true); }

  /* ── the pages ── */

  var INSIDE = ['sme-banking', 'plootus-ai', 'ai-workflow'];   // the chapters; the book's own pages are contents and the back cover
  var KEYS = ['sme', 'plootus', 'ai'];                         // their bookmarks and short links, in the same order
  var LEAVES = ['about', 'resume'];                            // chapters of the book itself, laid out by pages.js
  var AFTER = LEAVES.concat('contact');                        // what follows the projects; contact is the back cover
  /* A short name (bookmark, contents card, old #sme link) is the chapter itself; Projects is the first project's. */
  function full(name) { var k = name === 'projects' ? 0 : KEYS.indexOf(name); return k >= 0 ? INSIDE[k] : name; }
  function slots() { return all('.folder-slot', track); }
  function opening(name) { return track.querySelector('.folder-slot[data-chapter="' + name + '"]'); }
  /* The book page a section starts on. The projects open over the contents page. */
  function pageOf(name) { return name === 'contact' ? slots().length - 1 : LEAVES.indexOf(name) >= 0 ? slots().indexOf(opening(name)) : 0; }
  function sectionAt(i) {
    var slot = slots()[i];
    if (i === 0) return 'contents';
    if (slot.classList.contains('is-back')) return 'contact';
    return LEAVES.filter(function (name) { return slot.classList.contains('is-' + name); })[0];
  }
  function order(name) { var k = INSIDE.indexOf(name), a = AFTER.indexOf(name); return k >= 0 ? k + 1 : a >= 0 ? 4 + a : name ? 0 : -1; }
  function named(hash) {
    if (!hash) return '';
    hash = full(hash);
    return INSIDE.indexOf(hash) >= 0 || AFTER.indexOf(hash) >= 0 ? hash : 'contents';   // #work, #home
  }

  var index = part('.is-front');
  var backCover = part('.is-back');
  var type = document.querySelector('[data-hero] .hero__type');
  var lede = index.querySelector('.is-left');
  lede.insertBefore(type, lede.firstChild);
  /* The cover's name is the page's h1, so this headline steps down to h2 once it is in the book. */
  var title = type.querySelector('h1'), lower = document.createElement('h2');
  Array.prototype.forEach.call(title.attributes, function (a) { lower.setAttribute(a.name, a.value); });
  while (title.firstChild) lower.appendChild(title.firstChild);
  title.parentNode.replaceChild(lower, title);
  track.appendChild(index);
  track.appendChild(document.getElementById('home-chapters').content.cloneNode(true));
  track.appendChild(backCover);
  var sections = LEAVES.map(function (name) {
    return window.LeafLayout(track, opening(name), track.querySelector('[data-flow="' + name + '"]'));
  });
  html.classList.remove('is-curtain');
  html.classList.add('is-gsap');
  html.style.setProperty('--rise', '0');   // the older styles read it: 0 is "the book is up"
  document.body.classList.add('is-ready');
  all('.reveal', index).forEach(function (node) { node.classList.add('is-revealed'); });

  /* Listening comes before the book's own, which is made below. */
  var playing = false;   // the name intro is up
  var shutWanted = false;
  var switching = false;   // a chapter is tearing in or out
  var quiet = 0, since = 0, lastWheel = 0;
  /* The flick that changed chapter is still fading: it must not turn the next page too. */
  window.addEventListener('wheel', function (event) {
    var now = performance.now(), gap = now - lastWheel;
    lastWheel = now;
    if (now >= quiet) return;
    if (gap < 160 && now < since + 2200) quiet = Math.max(quiet, now + 160);
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true, passive: false });
  window.addEventListener('wheel', function (event) {
    if (!html.classList.contains('is-shut') || html.classList.contains('is-study')) return;
    event.preventDefault();
    if (!playing && event.deltaY > 8) turnCover(false);
  }, { passive: false });
  document.addEventListener('keydown', function (event) {
    if (playing || !html.classList.contains('is-shut') || event.metaKey || event.ctrlKey || event.altKey) return;
    if (['ArrowDown', 'ArrowRight', 'PageDown'].indexOf(event.key) >= 0 || (event.key === ' ' && !event.target.closest('button, a'))) {
      event.preventDefault();
      turnCover(false);
    }
  });

  var book = window.WorkBook.create(rail, {
    home: { shut: function () { return html.classList.contains('is-shut'); }, close: function () { turnCover(true); }, advance: advance },
    onPage: turned
  });
  var holder = rail.querySelector('.book');

  /* ── moving through the book ── */

  var here = '';   // where the reader is; '' is the shut front cover

  /* The place kept in each chapter: the page it was left on, the furthest one, how many there are. */
  var read = projects.map(function (project) { return { at: 0, max: 0, n: project.pages }; });
  try {
    JSON.parse(sessionStorage.getItem('tb-read') || '[]').forEach(function (saved, k) { if (read[k]) { read[k].at = saved.at; read[k].max = saved.max; } });
  } catch (e) { /* private mode */ }
  function paintRead() {
    read.forEach(function (r, k) {
      var done = r.max >= r.n - 1;
      all('.toc__read[data-read="' + k + '"]').forEach(function (node) {
        node.textContent = r.n + ' pages' + (done ? ' \u00b7 read' : '');
      });
    });
  }

  function url(name) {
    var params = new URLSearchParams(location.search);
    params.delete('open');
    params.delete('page');
    var query = params.toString();
    return location.pathname + (query ? '?' + query : '') + (name ? '#' + name : '');
  }
  /* One history entry per section, so Back returns to the last one and the address can be shared. */
  function address(name, replace) {
    var next = url(name);
    if (next === location.pathname + location.search + location.hash) return;
    history[replace ? 'replaceState' : 'pushState'](null, '', next);
  }

  /* The pictures inside wait for the cover, then load one at a time in reading order; the page being opened goes first. */
  function want(images) {
    return Promise.all(images.map(function (img) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      return img.decode ? img.decode().catch(function () {}) : null;
    }));
  }
  function wantRest() {
    var next = holder.querySelector('img[data-src]');
    if (!next) return;
    var src = next.dataset.src;
    want(all('img[data-src]', holder).filter(function (img) { return img.dataset.src === src; })).then(wantRest);   // the backs of the leaves too
  }
  if (document.readyState === 'complete') wantRest(); else window.addEventListener('load', wantRest, { once: true });

  function place(name) {
    here = name;
    if (name && INSIDE.indexOf(name) < 0) want(all('img[data-src]', slots()[pageOf(name)]));
    var k = INSIDE.indexOf(name), key = k >= 0 ? KEYS[k] : name;
    all('[data-go]', marks).forEach(function (button) {
      if (button.dataset.go === key) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    html.classList.toggle('is-inside', !!name && name !== 'contents');
    if (name === 'contact') backCover.setAttribute('data-part', name);
    else backCover.removeAttribute('data-part');
  }

  /* The change of chapter: the page turns (view transition, cover.css). */
  function leaf(dir, change) {
    switching = true;
    since = performance.now();
    quiet = since + 480;   // the turn, 0.4s in cover.css, and a moment more
    function done() { switching = false; delete html.dataset.turn; }
    if (rail.contains(document.activeElement)) document.activeElement.blur();
    if (reduced.matches || !document.startViewTransition || document.hidden) {
      window.setTimeout(function () { change(); done(); }, 0);   // not inside the event: the chapter would hear it too
      return;
    }
    html.dataset.turn = dir > 0 ? 'on' : 'back';
    window.dispatchEvent(new CustomEvent('tb-turn', { detail: dir > 0 ? 1 : -1 }));   // eggs.js: SWISH
    document.startViewTransition(change).finished.then(done, done);
  }

  /* how: { at: page of a chapter (-1 the last), pop: the address is already right, replace } */
  function show(name, how) {
    how = how || {};
    name = full(name);
    var k = INSIDE.indexOf(name), was = INSIDE.indexOf(here);
    var dir = order(name) > order(here) ? 1 : -1;
    var i = pageOf(name);   // the book's page: under a chapter it is the contents
    if (name) openNow();
    place(name);
    if (!how.pop) address(name, how.replace);
    if (k >= 0 && k === was) {   // its own bookmark, further in: turn back to the cover
      if (how.at === 0 && read[k].at) leaf(-1, function () { window.SmeCase.jump(0); });
      return;
    }
    if (k < 0 && was < 0) {
      if (name) book.go(i);
      else turnCover(true);
      return;
    }
    leaf(dir, function () {
      detail.leave();
      book.set(i);
      if (k >= 0) detail.enter(k, how.at || 0);
      if (!name) turnCover(true, true);
    });
  }

  /* One page on or back in the book itself: on from the contents is the first project, back from the first
     page after the projects is the last one's end. The book turns every other page on its own. */
  function advance(i, dir) {
    if (switching || html.classList.contains('is-shut')) return true;
    if (dir > 0 && i === 0) show(INSIDE[0]);
    else if (dir < 0 && i === 1) show(INSIDE[2], { at: -1 });
    else return false;
    return true;
  }

  /* A page lies open: the bookmarks and the address follow it from chapter to chapter. */
  function turned(i) {
    if (switching || !here || INSIDE.indexOf(here) >= 0 || html.classList.contains('is-shut')) return;
    var name = sectionAt(i);
    if (name === here) return;
    place(name);
    address(name);
  }
  window.addEventListener('tb-page', function (event) { if (!switching) book.go(event.detail); });   // the dot rail (page-rail.js)

  /* Past either end of a chapter (sme-case.js). */
  function edge(dir) {
    var k = INSIDE.indexOf(here);
    if (k < 0 || switching) return;
    if (dir > 0) show(INSIDE[k + 1] || 'about');
    else if (k > 0) show(INSIDE[k - 1], { at: -1 });
    else show('contents');
  }
  window.addEventListener('cbx-edge', function (event) { edge(event.detail); });

  window.addEventListener('popstate', function () {
    var name = named(location.hash.slice(1)), k = INSIDE.indexOf(name);
    if (name !== here) show(name, { pop: true, at: k >= 0 ? read[k].at : 0 });
  });

  /* ── bookmarks: on the window, so they stay over the chapters too ── */

  var marks = part('.book-marks');
  document.body.appendChild(marks);

  /* ── the cover ── */

  var cover = part('.book-cover');
  holder.appendChild(cover);
  cover.addEventListener('click', function () { if (!playing) turnCover(false); });

  var state = { p: 0 }, tween = null;
  function paint() { html.style.setProperty('--open', state.p.toFixed(4)); }
  /* Only if it is still shut: opening an open book again would pop the page's bubble in a second time. */
  function openNow() { if (html.classList.contains('is-shut')) turnCover(false, true); }
  function turnCover(shut, instant) {
    if (shut === shutWanted && !instant) return;
    if (!instant) {
      var to = shut ? '' : 'contents';
      if (shut ? here === 'contents' : !here) { place(to); address(to); }
    }
    shutWanted = shut;
    if (tween) tween.kill();
    tween = null;
    html.classList.add('is-shut');   // stays on until the book is fully open, so no page turns under the cover
    cover.inert = false;
    track.inert = true;              // a screen reader is not handed pages the cover is hiding
    function done() {
      tween = null;
      if (shut) return;
      var held = cover.contains(document.activeElement);
      html.classList.remove('is-shut');
      track.inert = false;
      cover.inert = true;            // nor a cover that is no longer there
      book.land();
      if (held) index.querySelector('.toc a').focus({ preventScroll: true });
    }
    if (instant || reduced.matches || !window.gsap) { state.p = shut ? 0 : 1; paint(); done(); return; }
    tween = window.gsap.to(state, { p: shut ? 0 : 1, duration: 1.2, ease: 'sine.inOut', onUpdate: paint, onComplete: done });
  }

  /* A finger: swipe up or left (or tap) opens, a swipe down on the contents shuts. */
  var touch = null;
  window.addEventListener('touchstart', function (event) {
    var one = event.touches.length === 1 && event.touches[0];
    touch = one ? { x: one.clientX, y: one.clientY, top: !html.classList.contains('is-inside'), shut: html.classList.contains('is-shut') } : null;
  }, { passive: true });
  window.addEventListener('touchend', function (event) {
    if (!touch || playing || html.classList.contains('is-study')) return;
    var y = event.changedTouches[0].clientY - touch.y;
    if (touch.shut && (y < -30 || event.changedTouches[0].clientX - touch.x < -45)) turnCover(false);
    else if (!touch.shut && touch.top && y > 60) turnCover(true);
    touch = null;
  }, { passive: true });

  /* ── the chapters ── */

  var root = document.querySelector('[data-study]');
  var detail = window.ProjectStudy.create({
    root: root,
    projects: projects,
    routed: {
      close: function () { show('contents'); },   // Close and Escape
      next: function () { edge(1); },
      step: function (k, at, n) {
        read[k].at = at;
        read[k].max = Math.max(read[k].max, at);
        if (n) read[k].n = n;
        try { sessionStorage.setItem('tb-read', JSON.stringify(read)); } catch (e) { /* private mode */ }
        paintRead();
      }
    }
  });

  /* A chapter's link to another part of the book turns to it. Cmd-click still opens the page itself. */
  function linked(link) {
    var href = link && track.contains(link) ? link.getAttribute('href') : '';
    var page = /^(about|resume|contact)\.html$/.exec(href);
    if (page) return page[1];
    var work = /^index\.html(?:\?open=(sme|plootus|workflow)|#work)$/.exec(href);
    return !work ? '' : !work[1] ? 'projects' : work[1] === 'workflow' ? 'ai' : work[1];
  }

  /* Links that stay in the book: bookmarks, contents, chapters and skip. */
  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || !event.target.closest) return;
    var go = event.target.closest('[data-go]');
    var name = go && (holder.contains(go) || marks.contains(go) || go.classList.contains('skip-link')) ? go.dataset.go : linked(event.target.closest('a[href]'));
    if (name) {
      event.preventDefault();
      openNow();
      show(name, { at: 0 });   // always a chapter's cover
    }
  }, true);

  /* ── theme ── */

  var button = document.querySelector('[data-theme-toggle]');
  function theme(dark) {
    html.classList.toggle('is-dark', dark);
    html.classList.toggle('is-print', !dark);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#10112a' : '#f3eee4');
    if (!button) return;
    button.setAttribute('aria-pressed', dark ? 'true' : 'false');
    button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  theme(html.classList.contains('is-dark'));
  if (button) marks.appendChild(button);   // the last bookmark: it cannot sit on a page
  if (button) button.addEventListener('click', function () {
    theme(!html.classList.contains('is-dark'));
    try { localStorage.setItem('tb-theme', html.classList.contains('is-dark') ? 'dark' : 'light'); } catch (e) { /* private mode */ }
  });

  /* ── layout ── */

  /* The headline fills its page: every line as wide as it, unless the page is too short for that. */
  function fit() {
    var leaf = index.querySelector('.is-left');
    var words = all('.hero__kicker, .hero__accent, .hero__word', type);
    var width = type.clientWidth;
    if (width < 40) return;
    /* One size for every line: the one the longest word can take. */
    var size = Math.min.apply(null, words.map(function (word) {
      word.style.setProperty('font-size', '100px', 'important');
      return word.offsetWidth ? 100 * width / word.offsetWidth * 0.995 : Infinity;
    }));
    var tall = single.matches ? holder.clientHeight * 0.3 : leaf.clientHeight * 0.66;
    size = Math.min(size, tall / (words.length * 1.04));
    words.forEach(function (word) { word.style.setProperty('font-size', size.toFixed(2) + 'px', 'important'); });
  }
  function print() {
    var page = index.querySelector('.comic-page');
    var copy = el('div', page.className);
    copy.appendChild(page.querySelector('.is-left').cloneNode(true));
    all('[id]', copy).forEach(function (node) { node.removeAttribute('id'); });
    var back = cover.querySelector('.book-cover__back');
    back.textContent = '';
    back.appendChild(copy);
  }

  var laid = '';
  function lay(force) {
    var now = track.clientWidth + 'x' + track.clientHeight;
    if (now === laid && !force) return;
    var open = slots().filter(function (slot) { return !slot.inert; })[0];
    var mine = open && open.classList.contains('is-made') ? open.querySelector('.frame') : null;   // keep the panel being read
    laid = now;
    fit();
    sections.forEach(function (section) { section(); });
    book.load(mine && mine.isConnected ? slots().indexOf(mine.closest('.folder-slot')) : pageOf(here));
    print();
    paintRead();
  }

  /* ── the name, five seconds ── */

  /* The old name, at its old size, corrected letter by letter. It sits on the page's own ground, and the book fades in under it. */
  function intro() {
    if (reduced.matches || !document.body.animate) return;
    playing = true;
    var plate = el('div', 'name-intro');
    var line = el('p', 'name-intro__name');
    line.setAttribute('role', 'img');
    line.setAttribute('aria-label', 'Tanishq Bafna');
    var letters = { stays: [], leaves: [], arrives: [] };
    [['Tanish', 'stays'], ['q', 'arrives'], ['k', 'leaves'], [' Bafna', 'stays'], ['a', 'leaves']].forEach(function (piece) {
      piece[0].split('').forEach(function (ch) {
        var span = el('span', 'is-' + piece[1]);
        span.textContent = ch;
        line.appendChild(span);
        letters[piece[1]].push(span);
      });
    });
    var role = el('p', 'name-intro__role');
    role.textContent = 'Product & UX Designer \u00b7 Mumbai';
    var pill = el('button', 'name-intro__skip');
    pill.type = 'button';
    pill.textContent = 'Skip';
    plate.append(line, role, pill);
    var rest = [rail, marks];
    html.classList.add('is-naming');
    document.body.appendChild(plate);

    var timers = [];
    function at(ms, what) { timers.push(window.setTimeout(what, ms)); }
    var inputs = ['keydown', 'wheel', 'touchstart'];
    var over = false;
    function end(quick) {
      if (over) return;
      over = true;
      timers.forEach(window.clearTimeout);
      inputs.forEach(function (type) { window.removeEventListener(type, skip, true); });
      var time = { duration: quick ? 260 : 600, easing: 'ease', fill: 'backwards' };
      html.classList.remove('is-naming');
      rest.forEach(function (node) { node.animate([{ opacity: 0 }, { opacity: 1 }], time); });
      time.fill = 'forwards';
      plate.animate([{ opacity: 1 }, { opacity: 0 }], time).finished.then(function () { plate.remove(); playing = false; });
    }
    function skip() { end(true); }
    inputs.forEach(function (type) { window.addEventListener(type, skip, { capture: true, passive: true }); });
    plate.addEventListener('click', skip);

    /* The q has no room until it arrives. */
    var q = letters.arrives[0];
    q.style.width = '0px';
    q.style.opacity = '0';
    [line, role].forEach(function (node) { node.style.visibility = 'hidden'; });
    var face = document.fonts && document.fonts.load ? document.fonts.load('800 38px "Lilita One"') : Promise.resolve();
    Promise.race([face, new Promise(function (done) { window.setTimeout(done, 700); })]).catch(function () {}).then(function () {
      [line, role].forEach(function (node, i) {
        node.style.visibility = '';
        node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 100 + i * 100, easing: 'ease-in-out', fill: 'backwards' });
      });
    });
    var gone = { width: '0px', opacity: 0, translate: '0 -12px', filter: 'blur(8px)' };
    at(1800, function () {
      letters.leaves.forEach(function (span, i) {
        span.animate([{ width: span.getBoundingClientRect().width + 'px', opacity: 1, translate: '0 0', filter: 'blur(0px)' }, gone],
          { duration: 380, delay: i * 40, easing: 'cubic-bezier(0.55, 0.085, 0.68, 0.53)', fill: 'forwards' });
      });
    });
    at(3100, function () {
      q.style.width = '';
      var wide = q.getBoundingClientRect().width;
      q.style.opacity = '1';
      q.animate([{ width: '0px', opacity: 0, translate: '0 10px', filter: 'blur(8px)' }, { width: wide + 'px', opacity: 1, translate: '0 0', filter: 'blur(0px)' }],
        { duration: 420, easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)' });
    });
    at(4400, function () { end(false); });   // gone at five seconds
  }

  /* ── arriving ── */

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var open = /[?&]open=([^&]+)/.exec(location.search);
  var arrive = named(location.hash.slice(1) || html.getAttribute('data-section') || '');
  if (open) {   // the old links
    var needle = decodeURIComponent(open[1]).replace(/\+/g, ' ').toLowerCase();
    if (/^ai/.test(needle)) needle = 'workflow';   // not the "ai" inside Plootus.ai
    projects.forEach(function (project) { if (needle.indexOf(project.slug) === 0) arrive = project.address; });
  }
  var deep = INSIDE.indexOf(arrive);
  if (deep >= 0) html.classList.add('is-arriving-chapter');   // no glimpse of the book on the way
  if (arrive) {
    state.p = 1;   // the book is open
    paint();
  } else {
    turnCover(true, true);
    window.scrollTo(0, 0);
    intro();
  }

  cover.inert = !html.classList.contains('is-shut');

  /* The pages are measured with the real styles and fonts. */
  var pending = all('link[rel="stylesheet"]').some(function (link) { return !link.sheet; });
  var styles = pending && document.readyState !== 'complete' ? new Promise(function (done) { window.addEventListener('load', done, { once: true }); }) : Promise.resolve();
  styles.then(function () {
    if (!document.fonts || !document.fonts.load) return;
    return Promise.race([
      Promise.all(['800 40px "Lilita One"', '700 20px "Lilita One"', '400 16px Outfit', '600 16px Outfit', '700 16px "Comic Neue"'].map(function (font) { return document.fonts.load(font); })),
      new Promise(function (done) { window.setTimeout(done, 1500); })
    ]);
  }).catch(function () {}).then(function () {
    lay(true);
    window.addEventListener('resize', function () { lay(); });
    if (arrive) {
      place(arrive);
      address(arrive, true);
      book.load(pageOf(arrive));
      if (deep >= 0) detail.enter(deep, 0);
      else book.land();
      html.classList.remove('is-arriving-chapter');
    }
  });
})();
