/**
 * A dot rail and a page number on every page of the book. A case study already has its own dots (sme-case.js);
 * the home book and the reading pages get the same rail here. It only reads what the book shows.
 * The rail shows the pages of the section you are in. The number runs straight through the book: contents,
 * then each chapter's pages, then the back cover. A reading page is its own document and starts at 1.
 */
(function () {
  'use strict';

  var html = document.documentElement;
  var HOME = ['contents', 'sme-banking', 'plootus-ai', 'ai-workflow', 'about', 'resume', 'contact'];   // the home book's stops, as addresses

  var rail = document.createElement('nav');
  rail.className = 'cbx-dots page-rail';
  rail.setAttribute('aria-label', 'Pages');
  var number = document.createElement('p');
  number.className = 'page-no';
  document.body.appendChild(rail);
  document.body.appendChild(number);

  /* Back and on, at the foot of the right-hand page. They press the arrow keys, which every part of the book hears. */
  var turner = document.createElement('div');
  turner.className = 'page-turn';
  var arrows = [['Previous page', 'ArrowLeft', 'M14.5 5.5 8 12l6.5 6.5'], ['Next page', 'ArrowRight', 'M9.5 5.5 16 12l-6.5 6.5']].map(function (spec) {
    var button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', spec[0]);
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + spec[2] + '"/></svg>';
    button.addEventListener('click', function () { document.body.dispatchEvent(new KeyboardEvent('keydown', { key: spec[1], bubbles: true })); });
    return turner.appendChild(button);
  });
  document.body.appendChild(turner);

  var CHAPTERS = ['sme', 'plootus', 'aiworkflow'];   // sme-case.js names, in book order

  /* Each chapter's length, as its contents line prints it: "24 pages", "Page 2 of 24". */
  function lengths() {
    return CHAPTERS.map(function (name, k) {
      var line = document.querySelector('.toc__read[data-read="' + k + '"]');
      var found = line && line.textContent.match(/\d+/g);
      return found ? Number(found[found.length - 1]) : 0;
    });
  }

  /* Book page of chapter k's cover: the contents page, then every chapter before this one. */
  function first(k, len) {
    return len.slice(0, k).reduce(function (at, n) { return at + n; }, 2);
  }

  /* The whole book: the projects, then the home book's own pages (contents is already counted before the first). */
  function printed(len) {
    return first(len.length, len) + Math.max(0, document.querySelectorAll('#work .rail__track > .folder-slot').length - 2);
  }

  /* at and total: the dot in this section's rail. no and of: the number printed on the page.
     null while there is no open book on screen. */
  function where() {
    var dots = document.querySelectorAll('.cbx-deck .cbx-dot');
    if (dots.length && html.classList.contains('is-study')) {
      var deck = dots[0].closest('.cbx-deck');
      var chapter = CHAPTERS.indexOf(deck.getAttribute('data-book'));
      var len = lengths();
      for (var i = 0; i < dots.length; i++) {
        if (dots[i].classList.contains('is-on')) return { at: i, total: dots.length, own: true, no: first(chapter, len) + i, of: printed(len) };
      }
    }
    if (html.classList.contains('is-shut') || html.classList.contains('is-naming')) return null;
    var slots = Array.prototype.slice.call(document.querySelectorAll('#work .rail__track > .folder-slot, .leaf-rail .rail__track > .folder-slot'));
    if (slots.length < 2) return null;
    for (var k = 0; k < slots.length; k++) {
      if (slots[k].inert) continue;
      var home = !!slots[k].closest('#work');
      var w = { at: k, total: slots.length, home: home, no: k + 1, of: slots.length };
      if (home) {
        /* contents, then About's and Resume's pages, then the back cover; the projects sit between the first two */
        var all = lengths(), after = first(all.length, all);
        w.of = printed(all);
        w.no = k ? after + k - 1 : 1;
        var name = slots[k].getAttribute('class').match(/\bis-(about|resume)\b/);
        if (name && !slots[k].classList.contains('is-back')) {   // inside a chapter: its own pages
          var mine = slots.filter(function (slot) { return slot.classList.contains(name[0]) && !slot.classList.contains('is-back'); });
          w.at = mine.indexOf(slots[k]);
          w.total = mine.length;
          w.base = k - w.at;
        } else {
          w.total = HOME.length;
          w.at = k ? HOME.length - 1 : 0;
        }
      }
      return w;
    }
    return null;
  }

  function go(i, home, base) {
    if (base != null) { window.dispatchEvent(new CustomEvent('tb-page', { detail: base + i })); return; }
    if (home) { window.location.hash = HOME[i]; return; }
    /* A reading page turns by scrolling: each page is an equal share of the way down. */
    var run = html.scrollHeight - window.innerHeight;
    window.scrollTo(0, run * i / (rail.childElementCount - 1));
  }

  var shown = null;   // not '': the first paint must still hide both on a shut book
  function paint() {
    var w = where();
    var key = w ? [w.at, w.total, !!w.own, !!w.home, w.no, w.of].join() : '';
    if (key === shown) return;
    shown = key;
    number.hidden = !w;
    turner.hidden = !w;
    if (w) { arrows[0].disabled = w.no <= 1; arrows[1].disabled = w.no >= w.of; }
    rail.hidden = !w || w.own;
    if (!w) return;
    number.textContent = w.no + ' / ' + w.of;
    number.setAttribute('aria-label', 'Page ' + w.no + ' of ' + w.of);
    if (w.own) return;
    while (rail.childElementCount > w.total) rail.lastElementChild.remove();
    while (rail.childElementCount < w.total) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'cbx-dot';
      rail.appendChild(dot);
    }
    Array.prototype.forEach.call(rail.children, function (dot, n) {
      dot.classList.toggle('is-on', n === w.at);
      dot.setAttribute('aria-label', 'Page ' + (n + 1));
      dot.onclick = function () { go(n, w.home, w.base); };
    });
  }

  var queued = false;
  function later() {
    if (queued) return;
    queued = true;
    window.setTimeout(function () { queued = false; paint(); }, 60);
  }
  new MutationObserver(later).observe(html, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'inert'] });
  paint();
})();
