/**
 * scroll.html: the book's pages laid out for plain scrolling. Wide screens pin the picture on the left while
 * the story scrolls past it; a full-width page (map, journey) breaks the pin. Narrow screens read picture
 * then words. Nothing here touches the wheel, touch or keys: the browser does the scrolling.
 */
(function () {
  'use strict';

  var html = document.documentElement;
  var split = window.matchMedia('(min-width: 900px) and (min-aspect-ratio: 1001/1000) and (min-height: 521px)');

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  /* One screen of the book: the deck and book classes are what the case study's styles hang from. */
  function deck(name, kind, act, className) {
    var box = el('div', 'cbx-deck ' + className);
    box.setAttribute('data-book', name);
    box.setAttribute('data-kind', kind);
    if (act) box.setAttribute('data-act', act);
    box.appendChild(el('div', 'cbx-book'));
    return box;
  }

  function stageFor(figs) {
    var stage = el('div', 'cbx-stage');
    var box = stage.appendChild(el('div', 'cbx-stage__box'));
    figs.forEach(function (fig) { box.appendChild(fig); });
    return stage;
  }

  function kindOf(p) {
    return p.fold ? 'fold' : p.visual === 'illo' || !p.visual ? 'illo' : 'grid';
  }

  /* When something crosses the middle of the screen (or, narrow, simply comes into view). */
  function watch(nodes, fn, margin) {
    var io = new IntersectionObserver(function (hits) {
      hits.forEach(function (hit) { if (hit.isIntersecting) fn(hit.target); });
    }, { rootMargin: margin || '-50% 0px -50% 0px' });
    nodes.forEach(function (node) { io.observe(node); });
  }

  function build(section) {
    var name = section.getAttribute('data-book');
    var pages = window.SmeCase.pages(el('div'), name === 'sme' ? null : { book: name });
    var run = null;

    var cover = deck(name, 'illo', pages[0].p.act, 'sc-full sc-cover is-cover');
    cover.firstChild.appendChild(pages[0].node);
    section.appendChild(cover);

    pages.slice(1).forEach(function (page) {
      var p = page.p;
      if (p.fold) {
        run = null;
        var full = deck(name, 'fold', p.act, 'sc-full sc-fold');
        full.firstChild.appendChild(page.node);
        section.appendChild(full);
        return;
      }
      if (!split.matches) {
        var row = deck(name, kindOf(p), p.act, 'sc-full');
        if (page.fig) {
          page.fig.classList.add('is-on');
          row.firstChild.appendChild(stageFor([page.fig]));
        }
        row.firstChild.appendChild(page.node);
        section.appendChild(row);
        return;
      }
      if (!run) {
        run = el('div', 'sc-split');
        var pin = run.appendChild(el('div', 'sc-pin'));
        var held = pin.appendChild(deck(name, kindOf(p), p.act, 'sc-held is-live'));
        held.firstChild.appendChild(stageFor([]));
        run.appendChild(el('div', 'sc-story'));
        section.appendChild(run);
      }
      var step = deck(name, kindOf(p), p.act, 'sc-step');
      step.firstChild.appendChild(page.node);
      step.held = run.firstChild.firstChild;
      step.fig = page.fig;
      if (page.fig) {
        step.held.querySelector('.cbx-stage__box').appendChild(page.fig);
        if (!step.held.querySelector('.cbx-visual.is-on')) page.fig.classList.add('is-on');
      }
      run.lastChild.appendChild(step);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.sc-case'), build);
  /* One headline each would repeat the same id. */
  Array.prototype.forEach.call(document.querySelectorAll('.sc-case h1[id]'), function (h) { h.removeAttribute('id'); });

  /* The pinned picture follows the story block in the middle of the screen. */
  watch(Array.prototype.slice.call(document.querySelectorAll('.sc-step')), function (step) {
    step.held.setAttribute('data-kind', step.getAttribute('data-kind'));
    step.held.setAttribute('data-act', step.getAttribute('data-act'));
    Array.prototype.forEach.call(step.held.querySelectorAll('.cbx-visual'), function (fig) {
      fig.classList.toggle('is-on', fig === step.fig);
    });
  });

  /* Each screen makes its entrance when it is reached. */
  watch(Array.prototype.slice.call(document.querySelectorAll('.sc-case .cbx-deck:not(.sc-held)')), function (box) {
    box.classList.add('is-live');
  }, '0px 0px -25% 0px');

  /* The bar marks where you are; a new project tears in once. */
  var links = Array.prototype.slice.call(document.querySelectorAll('.sc-bar nav a'));
  watch(Array.prototype.slice.call(document.querySelectorAll('main > section')), function (section) {
    links.forEach(function (a) {
      if (a.hash === '#' + section.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  });
  watch(Array.prototype.slice.call(document.querySelectorAll('.sc-cover')), function (cover) {
    cover.classList.add('is-torn');
  }, '0px 0px -40% 0px');

  /* Screens enlarge; a case's "next project" button scrolls on. */
  var zoom = document.querySelector('.sc-zoom');
  document.addEventListener('click', function (event) {
    var pan = event.target.closest('.cbx-pan');
    if (pan && zoom.showModal) {
      var img = pan.querySelector('img');
      if (!img) return;
      var big = zoom.querySelector('img');
      big.src = pan.getAttribute('data-full') || img.src;
      big.alt = img.alt;
      zoom.showModal();
      return;
    }
    if (zoom.open && (event.target === zoom || event.target.closest('.sc-zoom button'))) { zoom.close(); return; }
    var next = event.target.closest('.sc-case [data-cbx-next]');
    if (next) {
      var after = next.closest('.sc-case').nextElementSibling;
      if (after) after.scrollIntoView();
    }
  });

  document.querySelector('.sc-bar__theme').addEventListener('click', function () {
    var dark = !html.classList.contains('is-dark');
    html.classList.toggle('is-dark', dark);
    html.classList.toggle('is-print', !dark);
    try { localStorage.setItem('tb-theme', dark ? 'dark' : 'light'); } catch (e) { /* private mode */ }
  });

  /* The layouts differ in structure, so crossing between them starts again. */
  if (split.addEventListener) split.addEventListener('change', function () { location.reload(); });
  if (location.hash) {
    var at = document.getElementById(location.hash.slice(1));
    if (at) at.scrollIntoView({ behavior: 'instant' });
  }
})();
