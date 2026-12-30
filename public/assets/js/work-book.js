/**
 * WorkBook: the work section as a comic you page through.
 * Scroll position decides the page. The page corner, arrow keys and swipes only move the scroll,
 * so there is one source of truth. The turn folds the sheet along a moving line: the sheet
 * is clipped at the line and its back is the same cut-off piece mirrored across it.
 * Wide screens show a two-page spread: the fold stops at the spine and the back of the leaf
 * is the next project's left page. Upright screens turn a single sheet with a blank back.
 */
window.WorkBook = (function () {
  'use strict';

  var STEP = 0.75;   // screens of scroll per page
  var TURN = 0.4;    // seconds (matches sme-case.js)
  var TILT = 0.14;   // how far the fold leans in a turn: much more and the loose sheet sticks out past the top of the book

  /* Folds a sheet along a moving line. p: 0 is flat, 1 is turned away.
     o: W, H, left (room to the left edge), single (one page, no spine), lean (less slant for tall sheets).
     The reading pages (pages.js) turn their pages with this too. */
  function drawFold(sheet, back, shade, o, p) {
    var W = o.W, H = o.H, M = 40;
    var k = o.lean * (o.single ? 0.42 - 0.34 * p : 0.42 * (1 - p));   // the corner lifts first, then the fold straightens
    var from = W + k * H / 2, to = -o.left - 20 - k * H / 2;
    if (!o.single) { from = W + 0.21 * o.lean * H; to = W / 2; }      // a bound leaf never folds past the spine
    var X = from + (to - from) * p;
    var n = Math.sqrt(1 + k * k), dx = -k / n, dy = 1 / n;
    var top = X + k * (H / 2 + M), low = X - k * (H / 2 + M), far = 3 * W;
    var cut = 'polygon(' + [[top, -M], [far, -M], [far, H + M], [low, H + M]].map(px).join() + ')';
    sheet.style.clipPath = 'polygon(' + [[-far, -M], [top, -M], [low, H + M], [-far, H + M]].map(px).join() + ')';
    back.style.clipPath = shade.style.clipPath = cut;

    var a = 2 * dx * dx - 1, b = 2 * dx * dy, d = 2 * dy * dy - 1;
    back.style.transform = 'matrix(' + [a, b, b, d, X - a * X - b * H / 2, H / 2 - b * X - d * H / 2].join() + ')';

    var line = (W * dy - H * dx) / 2 + (X - W / 2) * dy;   // where the fold sits along the gradient
    var angle = 90 + Math.atan(k) * 180 / Math.PI;
    [back, shade].forEach(function (node) {
      node.style.setProperty('--fold', line + 'px');
      node.style.setProperty('--angle', angle + 'deg');
    });
  }
  function px(point) { return point[0].toFixed(1) + 'px ' + point[1].toFixed(1) + 'px'; }

  /* o.onTurn(i): the sheet has started towards page i.
     o.plain: a page that is nothing but the book (pages.js): no panel to wait for, no project list.
     o.home: the multiverse home book (home.js): { shut(): the cover is on; close(): put it back;
     advance(page, dir): true when it took the move itself (into a chapter) }. Gestures only there: it never scrolls.
     o.onPage(i, count): called whenever a page lies open. */
  function create(rail, o) {
    o = o || {};
    var html = document.documentElement;
    var track = rail.querySelector('[data-rail-track]');
    var pages = [];
    var backs = [];
    var tabs = [];
    var status = document.querySelector('[data-rail-status]');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var desktop = window.matchMedia('(min-width: 768px)');
    var upright = window.matchMedia('(max-width: 767px), (max-aspect-ratio: 1/1)');   // same query as card-art.css
    var last = 0;
    var at = 0;
    var wanted = 0;
    var turning = null;
    var peeled = null;
    var waiting = 0;
    var owed = null;    // where the scroll was left while a sheet turns ahead of it

    var back = document.createElement('div');
    var shade = document.createElement('div');
    back.className = 'book-back';
    shade.className = 'book-shade';
    [back, shade].forEach(function (node) { node.setAttribute('aria-hidden', 'true'); node.hidden = true; });

    /* On phones the section is tall and the book sticks inside it. */
    var book = document.createElement('div');
    book.className = 'book';
    rail.appendChild(book);
    book.append(track, shade, back);

    /* The left pages again, printed on the backs of the leaves. */
    function load() {
      pages = Array.prototype.slice.call(track.querySelectorAll('.folder-slot'));
      last = pages.length - 1;
      backs.forEach(function (print) { print.remove(); });
      backs = pages.map(function (page) {
        var link = page.querySelector('.comic-page');
        var leaf = document.createElement('div');   // wears the page's own classes, so its styles reach the back too
        leaf.className = page.className.replace(/(^| )(folder-slot|is-live)(?= |$)/g, '') + ' book-print';
        var print = document.createElement('div');
        print.className = link.className;
        if (link.dataset.project) print.dataset.project = link.dataset.project;
        print.style.cssText = link.style.cssText;
        print.appendChild(link.querySelector('.is-left').cloneNode(true));
        print.querySelectorAll('[id]').forEach(function (node) { node.removeAttribute('id'); });
        leaf.appendChild(print);
        back.appendChild(leaf);
        return leaf;
      });
    }
    load();

    var nav = document.createElement('nav');
    nav.className = 'book-nav';
    nav.setAttribute('aria-label', 'Projects');
    if (!o.plain && !o.home) tabs = pages.map(function (page, i) {
      var tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'book-tab';
      tab.textContent = page.querySelector('.comic-page__title').textContent;
      tab.addEventListener('click', function () { go(i); });
      nav.appendChild(tab);
      return tab;
    });
    /* No row of buttons: the page's own corner turns it. The project list only shows for the keyboard. */
    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'book-corner';
    next.setAttribute('aria-label', 'Next page');
    next.addEventListener('click', function () { advance(1); });
    if (!o.plain && !o.home) book.append(nav);
    book.append(next);

    /* ── scroll is the page number ── */

    function step() { return o.home ? 0 : window.innerHeight * STEP; }
    /* Home is the shut book (cover.css): the first screen of scroll opens it, also on phones, where the section is one screen taller for it. */
    function start() { return o.plain || o.home ? 0 : desktop.matches ? window.innerHeight : Math.round(rail.getBoundingClientRect().top + window.scrollY) + (html.classList.contains('is-multiverse') ? book.offsetHeight : 0); }
    function shut() { return parseFloat(html.style.getPropertyValue('--rise') || '1'); }
    function offset(i) { return start() + Math.round((i == null ? wanted : i) * step()); }

    function size() {
      var run = document.querySelector('.scroll-run');
      if (run) run.style.height = window.innerHeight * 2 + last * step() + 'px';
      rail.style.setProperty('--book-run', last * step() + 'px');
    }

    function busy() {
      if (o.plain) return false;
      if (html.classList.contains('is-study') || html.classList.contains('is-study-wipe')) return true;
      return o.home ? o.home.shut() : desktop.matches && !html.classList.contains('is-home-scroll');
    }

    function sync() {
      if (o.home || busy()) return;
      var here = window.scrollY >= start() - 40;
      if (here !== arrived) { arrived = here; if (here) land(); }
      // a finger's jitter is not a new page number while the scroll has still to catch up
      if (owed != null && Math.abs(window.scrollY - owed) < step() / 2) return;
      owed = null;
      wanted = Math.max(0, Math.min(last, Math.round((window.scrollY - start()) / step())));
      pump();
    }

    function go(i) {
      wanted = Math.max(0, Math.min(last, i));
      if (owed == null) owed = window.scrollY;
      pump();
      if (!turning) follow();
    }
    /* Scrolling a whole page repaints the ground behind the book, which stalls Safari for a few frames.
       So a turn goes first, and the scroll catches up once the sheet is flat. */
    function follow() {
      if (owed == null) return;
      owed = null;
      window.scrollTo(0, offset());
    }

    /* One page on or back, unless the home book has a chapter there. */
    function advance(dir) {
      if (o.home && o.home.advance && o.home.advance(wanted, dir)) return;
      go(wanted + dir);
    }

    /* The panel rises first, then pages turn. */
    function pump() {
      if (turning || wanted === at) return;
      var rise = desktop.matches && !o.plain && !o.home ? parseFloat(html.style.getPropertyValue('--rise') || '1') : 0;
      if (rise > 0.98) { settle(wanted); return; }
      if (rise > 0.5) {
        window.cancelAnimationFrame(waiting);
        waiting = window.requestAnimationFrame(pump);
        return;
      }
      turn(wanted);
    }

    /* ── drawing ── */

    function show(front, under) {
      pages.forEach(function (page, i) {
        var on = i === front || i === under;
        page.style.visibility = on || i === at + 1 ? 'visible' : 'hidden';   // the next page waits underneath, already drawn
        page.style.zIndex = i === front ? 2 : on ? 1 : 0;
        page.style.clipPath = '';
        page.inert = i !== at;
      });
      back.hidden = shade.hidden = under == null;
      /* Turning back, this copy lands on the page being read: it keeps the bubble, or the bubble blinks out. */
      backs.forEach(function (print, i) { print.hidden = i !== under; print.classList.toggle('is-live', i === under && pages[i].classList.contains('is-live')); });
    }

    function settle(i) {
      at = i;
      show(at);
      speak();
      tabs.forEach(function (tab, n) {
        if (n === at) tab.setAttribute('aria-current', 'true');
        else tab.removeAttribute('aria-current');
      });
      next.hidden = at === last;
      if (o.onPage) o.onPage(at, pages.length);
    }

    /* The open page's character speaks up; the speech bubble pops in again each time. */
    function speak() {
      var again = pages[at].classList.contains('is-live');
      pages.forEach(function (page) { page.classList.remove('is-live'); });
      if (again) void book.offsetWidth;   // only replaying the same page needs a reflow first
      pages[at].classList.add('is-live');
    }

    function fold(sheet, p, lean) {
      drawFold(sheet, back, shade, { W: track.clientWidth, H: track.clientHeight, left: track.offsetLeft, single: upright.matches, lean: lean || TILT }, p);
    }

    function turn(to) {
      unpeel();
      var forward = to > at;
      var sheet = Math.min(at, to);
      if (reduced.matches || !window.gsap) { settle(to); announce(); return; }
      show(sheet, Math.max(at, to));
      if (o.onTurn) o.onTurn(to);
      window.dispatchEvent(new CustomEvent('tb-turn', { detail: forward ? 1 : -1 }));   // eggs.js: SWISH
      var state = { p: forward ? 0 : 1 };
      fold(pages[sheet], state.p);
      turning = window.gsap.to(state, {
        p: forward ? 1 : 0,
        duration: TURN,
        ease: 'sine.inOut',
        onUpdate: function () { fold(pages[sheet], state.p); },
        onComplete: function () { turning = null; settle(to); announce(); pump(); if (!turning) follow(); }
      });
    }

    var arrived = false;

    /* The panel is still rising when the scroll stops, so wait for it to land. */
    function land() {
      if (!arrived || busy()) return;
      if (!o.plain && desktop.matches && parseFloat(html.style.getPropertyValue('--rise') || '1') > 0.02) { window.requestAnimationFrame(land); return; }
      if (!turning) { speak(); window.setTimeout(hint, 1100); }
    }

    function announce() {
      if (!status) return;
      var head = pages[at].querySelector('h1, h2, h3, .comic-page__title');
      var name = head ? ': ' + head.textContent.replace(/\s+/g, ' ').trim() : '';
      status.textContent = o.plain || o.home ? 'Page ' + (at + 1) + ' of ' + pages.length + name : 'Project ' + (at + 1) + ' of ' + pages.length + ': ' + tabs[at].textContent;
    }

    /* Pointing at the corner lifts it. */
    function peel() {
      if (peeled) { peeled.play(); return; }
      if (turning || at === last || reduced.matches || !window.gsap) return;
      var state = { p: 0 };
      show(at, at + 1);
      fold(pages[at], 0, 1);   // a lifted corner leans the whole way: it is small
      peeled = window.gsap.to(state, { p: 0.075, duration: 0.45, ease: 'power2.out', onUpdate: function () { fold(pages[at], state.p, 1); }, onReverseComplete: unpeel });
    }
    function relax() { if (peeled) peeled.reverse(); }
    /* On arrival the corner lifts once by itself: there is another page. */
    var hinted = false;
    function hint() {
      if (hinted || !arrived || busy() || at !== 0) return;
      hinted = true;
      peel();
      window.setTimeout(function () { if (!next.matches(':hover')) relax(); }, 1300);
    }
    function unpeel() {
      if (!peeled) return;
      peeled.kill();
      peeled = null;
      show(at);
    }
    next.addEventListener('pointerenter', function (event) { if (event.pointerType === 'mouse') peel(); });
    next.addEventListener('pointerleave', relax);

    /* ── input ── */

    function inView() {
      if (busy()) return false;
      if (o.plain) return true;
      if (o.home) return !busy();
      return window.scrollY >= start() - 40 && shut() < 0.05;
    }
    /* My Work goes one step per gesture, like the cases: home, the curtain, then each project, and the same way back.
       So the pages always turn before the curtain moves, and the curtain never stops halfway. */
    var roll = { at: 0, mag: 0, dir: 0, sum: 0, even: 0, after: 0, spent: false }, locked = 0;
    function move(dir) {
      var below = desktop.matches && window.scrollY < start() - 40;   // the curtain is down
      if (dir > 0 && !below && wanted === last && !o.home) return;
      if (o.home && dir < 0 && wanted === 0) { locked = performance.now() + 1300; o.home.close(); return; }
      var curtain = below || (dir < 0 && wanted === 0);
      locked = performance.now() + (reduced.matches ? 250 : curtain ? 1300 : 200);   // turns queue, so input need not wait for one to land
      if (!curtain) advance(dir);
      else if (dir > 0) go(0);
      else window.scrollTo(0, 0);
    }
    /* Not ours: a reading page, a case or the film on screen, and on a phone-sized window the way in and out. */
    function native(dir) { return o.plain || busy() || (!o.home && !desktop.matches && (!inView() || (dir < 0 && wanted === 0 && !turning))); }
    window.addEventListener('wheel', function (event) {
      var dy = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      if (o.plain || !dy || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(dy)) return;
      var now = performance.now(), mag = Math.abs(dy), dir = dy > 0 ? 1 : -1, r = roll;
      var gap = event.timeStamp - r.at;
      if (gap > 160) r.after = r.mag;   // a pause: a new gesture, or the page was busy and the same flick is still fading
      var fresh = gap > 600 || dir !== r.dir || (r.after && mag >= r.after);
      r.even = mag > 24 && mag >= r.mag ? r.even + 1 : 0;   // a flick fades; a wheel that keeps turning does not
      if (fresh || (now >= locked && mag > 24 && (mag > r.mag * 1.6 || r.even > 2))) { r.sum = r.even = r.after = 0; r.spent = false; }
      r.at = event.timeStamp;
      r.mag = mag;
      r.dir = dir;
      if (native(dir)) { r.spent = true; return; }   // what is left of this gesture moves nothing later
      if (event.cancelable) event.preventDefault();
      if (r.spent || now < locked) return;
      r.sum += dy;
      if (Math.abs(r.sum) < 24) return;
      r.spent = true;
      move(dir);
    }, { passive: false });
    document.addEventListener('keydown', function (event) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      var space = event.key === ' ' && !event.target.closest('button, a, input, textarea, select');
      var dir = event.key === 'ArrowDown' || event.key === 'PageDown' || (space && !event.shiftKey) ? 1 : event.key === 'ArrowUp' || event.key === 'PageUp' || space ? -1 : 0;
      if (!dir || native(dir)) return;
      event.preventDefault();
      if (!event.repeat && performance.now() >= locked) move(dir);
    });
    /* A flick on a touch screen: the browser scrolls, but one that starts on a later page never carries the section away.
       `hold` is the time until which the section stays put. */
    var hold = 0;
    function later() { return !o.plain && inView() && (at > 0 || wanted > 0 || !!turning); }
    /* First in line, so the home page never sees the overshoot. */
    window.addEventListener('scroll', function () {
      var now = performance.now();
      if (now >= hold) return;
      hold = Math.max(hold, now + 300);   // while the flick runs out
      if (window.scrollY < start()) window.scrollTo(0, start());
    }, { passive: true, capture: true });
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', function () {
      var stay = wanted, held = inView();
      size();
      if (held) go(stay);
    });
    document.addEventListener('keydown', function (event) {
      if (event.metaKey || event.ctrlKey || event.altKey || !inView()) return;
      if (event.key === 'ArrowRight') advance(1);
      else if (event.key === 'ArrowLeft') advance(-1);
    });
    var touch = null;
    rail.addEventListener('touchstart', function (event) { touch = event.touches.length === 1 ? event.touches[0] : null; hold = later() ? Infinity : 0; }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (type) {   // cancel: the browser took the scroll over
      rail.addEventListener(type, function () { if (hold) hold = performance.now() + 600; }, { passive: true });
    });
    rail.addEventListener('touchend', function (event) {
      if (!touch) return;
      var x = event.changedTouches[0].clientX - touch.clientX, y = event.changedTouches[0].clientY - touch.clientY;
      touch = null;
      if (Math.abs(x) > 45 && Math.abs(x) > 1.5 * Math.abs(y)) advance(x < 0 ? 1 : -1);
      else if (o.home && !busy() && Math.abs(y) > 52 && Math.abs(y) > 1.5 * Math.abs(x)) advance(y < 0 ? 1 : -1);
    }, { passive: true });

    size();
    settle(0);
    /* Decode the hidden pages early, or the first turn stutters. */
    track.querySelectorAll('img').forEach(function (img) { if (img.decode) img.decode().catch(function () {}); });

    return {
      offset: offset,
      start: start,
      /* The pages were laid out again: open at page i. */
      go: go,
      load: function (i) {
        if (turning) { turning.kill(); turning = null; }
        owed = null;
        unpeel();
        load();
        size();
        wanted = Math.min(i, last);
        settle(wanted);
        window.scrollTo(0, offset());
      },
      land: function () { arrived = true; land(); },
      /* Jump without a turn, while a case covers the page. */
      set: function (i) {
        if (i === at && !turning) { unpeel(); wanted = i; owed = null; return; }   // already there: no replay
        if (turning) { turning.kill(); turning = null; }
        owed = null;
        unpeel();
        wanted = i;
        settle(i);
      }
    };
  }

  return { create: create, fold: drawFold, tilt: TILT };
})();
