/**
 * About, Resume and Contact as one book each: laid into pages here and turned by work-book.js, with the home
 * book's theme button and bookmarks. The home page loads this too, for the same page layout in its chapters.
 * Without this file every page is still complete: links are plain links.
 */
(function () {
  'use strict';

  var html = document.documentElement;
  var body = document.body;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var upright = window.matchMedia('(max-width: 767px), (max-aspect-ratio: 1/1)');   // same query as card-art.css
  var small = window.matchMedia('(max-width: 767px), (max-aspect-ratio: 1/1), (max-height: 520px)');
  var leaf = body.classList.contains('leaf-page');

  /* ── theme: the same button, in the same corner, as on the home book ── */

  if (leaf) {
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'leaf-theme';
    toggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="19" height="19" aria-hidden="true">' +
      '<path class="leaf-theme__moon" d="M20.4 14.6A8.4 8.4 0 0 1 9.4 3.6 8.6 8.6 0 1 0 20.4 14.6z"/>' +
      '<g class="leaf-theme__sun"><circle cx="12" cy="12" r="4.1"/><path d="M12 3.2v1.7M12 19.1v1.7M4.9 4.9l1.2 1.2M17.9 17.9l1.2 1.2M3.2 12h1.7M19.1 12h1.7M4.9 19.1l1.2-1.2M17.9 6.1l1.2-1.2"/></g></svg>';
    var label = function () { toggle.setAttribute('aria-label', html.classList.contains('is-dark') ? 'Switch to light mode' : 'Switch to dark mode'); };
    toggle.addEventListener('click', function () {
      var dark = !html.classList.contains('is-dark');
      html.classList.toggle('is-dark', dark);
      html.classList.toggle('is-print', !dark);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', dark ? '#10112a' : '#f3eee4');
      try { localStorage.setItem('tb-theme', dark ? 'dark' : 'light'); } catch (e) { /* private mode */ }
      label();
    });
    label();
    body.appendChild(toggle);
  }

  /* ── laying panels into pages: for one of these pages, or a chapter of the home book (home.js) ── */

  /* track: the book. opening: its authored first page. flow: the panels to lay out after it. Returns the function that does. */
  window.LeafLayout = function (track, opening, flow) {
  var aside = opening.querySelector('.is-left > .frame');   // About: the intro under the title. Small screens give it a page of its own
  var shelf = aside && aside.parentNode;
  var blocks = flow ? Array.prototype.slice.call(flow.children) : [];
  var chapter = opening.dataset.chapter;   // on the home book: its colours, and only its own pages are redone
  var made = [];

  /* Lay the panels into pages of this screen's size. Whole panels move together; a heading stays with what
     follows it; only a panel longer than a page is split, between its list items.
     data-open says where a two-page spread should open: at a new "spread" or a new "leaf". */
  function layOut() {
    made.forEach(function (slot) { slot.remove(); });
    made = [];
    var single = upright.matches, page = null, leafNow = null, leaves = 0;

    function newLeaf() {
      if (single || leaves % 2 === 0) {
        var slot = document.createElement('article');
        slot.className = 'folder-slot is-made' + (chapter ? ' chapter is-' + chapter : '');
        made.push(slot);
        slot.innerHTML = '<div class="comic-page is-text"><div class="comic-page__leaf is-left"></div>' + (single ? '' : '<div class="comic-page__leaf is-right"></div>') + '</div>';
        track.insertBefore(slot, flow);
        page = slot.firstChild;
      }
      leafNow = page.children[single ? 0 : leaves % 2];
      leaves++;
    }
    function put(group) {
      group.forEach(function (node) { leafNow.appendChild(node); });
      return leafNow.scrollHeight <= leafNow.clientHeight + 1;
    }
    function take(group) { group.forEach(function (node) { node.remove(); }); }

    function place(group) {
      var open = small.matches ? '' : group[0].dataset.open;
      if (leafNow && open && leafNow.children.length) leafNow = null;
      if (open === 'spread' && leaves % 2) leaves++;
      if (!leafNow) newLeaf();
      if (put(group)) return;
      if (leafNow.children.length > group.length) {
        take(group); newLeaf();
        if (put(group)) return;
      }
      var panel = group[group.length - 1], list = panel.querySelector('ul');
      if (list && list.children.length > 1) {
        var rest = panel.cloneNode(false), more = list.cloneNode(false), name = panel.querySelector('h3');
        if (name) {
          var again = document.createElement('p');
          again.className = 'where';
          again.textContent = name.textContent + ', continued';
          rest.appendChild(again);
        }
        rest.appendChild(more);
        var first = panel.cloneNode(true), items = first.querySelector('ul');
        panel.replaceWith(first);
        var least = name ? 0 : 1;   // on a very low screen the title may stand alone, its points follow
        while (items.children.length > least && leafNow.scrollHeight > leafNow.clientHeight + 1) more.insertBefore(items.lastElementChild, more.firstChild);
        if (more.children.length && leafNow.scrollHeight <= leafNow.clientHeight + 1) {
          if (!items.children.length) items.remove();
          place([rest]);
          return;
        }
        first.replaceWith(panel);
      }
      if (group.length > 1) {   // the heading gets the page to itself
        take([panel]); newLeaf(); place([panel]);
        return;
      }
      leafNow.classList.add('is-tight');
    }

    if (aside) { if (small.matches) aside.remove(); else shelf.appendChild(aside); }
    if (!flow) return;
    var group = aside && small.matches ? [aside] : [];
    if (group.length) { place(group); group = []; }
    blocks.slice(0, -1).forEach(function (node) {
      group.push(node);
      if (node.matches('.is-head, .bubble')) return;
      place(group);
      group = [];
    });
    /* The last panel closes the last page, or takes a leaf; it never leaves a blank one beside it. */
    var end = [blocks[blocks.length - 1]];
    if (leafNow && (single || leaves % 2 === 0) && put(end)) { fill(); return; }   // no leaf yet when the end is all there is
    take(end);
    if (!single && leaves % 2 === 0) {
      newLeaf();
      leafNow.innerHTML = '<div class="comic-page__art is-solo"><span class="comic-page__ground"></span><span class="scene__who"></span><p class="scene__says"><span class="scene__line">What next?</span></p></div>';
      if (chapter) leafNow.querySelector('.scene__says').remove();   // mid-book, the drawing is enough
      var me = leafNow.querySelector('.scene__who').appendChild(opening.querySelector('.scene__who img').cloneNode());
      me.src = me.src.replace(/me-\w+/, 'me');
    }
    newLeaf();
    put(end);
    fill();
  }

  /* Larger print where a page has room to spare. */
  function fill() {
    made.forEach(function (slot) {
      var page = slot.firstChild;
      [1.2, 1.15, 1.1, 1.05, 1].some(function (grow) {
        page.style.setProperty('--grow', grow);
        return Array.prototype.every.call(page.children, function (one) { return one.scrollHeight <= one.clientHeight + 1; });
      });
    });
  }

  return layOut;
  };

  if (!leaf) return;

  /* ── one book per page ── */

  var rail = document.querySelector('[data-rail]');
  var track = rail.querySelector('[data-rail-track]');
  var count = document.querySelector('[data-count]');
  var layOut = window.LeafLayout(track, track.querySelector('.folder-slot'), track.querySelector('[data-flow]'));
  var book = null, laid = '';

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function shown(i, total) {
    count.hidden = total < 2;
    count.children[0].textContent = two(i + 1);
    count.children[1].textContent = two(total);
  }
  function pageOf(node) {
    var slot = node && node.closest('.folder-slot');
    return slot ? Array.prototype.indexOf.call(track.querySelectorAll('.folder-slot'), slot) : 0;
  }
  function size() { return track.clientWidth + 'x' + track.clientHeight; }

  function relay() {
    if (size() === laid) return;   // a phone's address bar comes and goes; the page itself stays the same size
    var open = Array.prototype.filter.call(track.querySelectorAll('.folder-slot'), function (slot) { return !slot.inert; })[0];
    var mark = open && open.classList.contains('is-made') ? open.querySelector('.frame') : null;
    layOut();
    laid = size();
    book.load(pageOf(mark && mark.isConnected ? mark : null));
  }

  /* About, Resume, Contact and 404 wear the home book's frame: the same bookmarks, the theme button last among them,
     and no bar across the top. */
  function bookmarks() {
    var here = ['about', 'resume', 'contact', 'missing'].filter(function (name) { return body.classList.contains('is-' + name); })[0];
    if (!here) return;
    var nav = document.createElement('nav');
    nav.className = 'book-marks';
    nav.setAttribute('aria-label', 'Chapters');
    function mark(key, text, to, into) {
      var button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('data-go', key);
      button.innerHTML = text;
      if (key === here) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', function () { location.href = (here === 'missing' ? '/' : '') + to; });   // the 404 answers at any address
      into.appendChild(button);
      return button;
    }
    mark('contents', '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5"/></svg><span class="sr-only">Home</span>', 'index.html#contents', nav).title = 'Home';
    mark('sme', 'SME', 'index.html#sme-banking', nav);
    mark('plootus', 'Plootus', 'index.html#plootus-ai', nav);
    mark('ai', 'AI', 'index.html#ai-workflow', nav);
    var stack = nav.appendChild(document.createElement('div'));
    stack.className = 'marks-stack';
    mark('about', 'About', 'about.html', stack);
    mark('resume', 'Resume', 'resume.html', stack);
    mark('contact', 'Contact', 'contact.html', stack);
    var theme = document.querySelector('.leaf-theme');
    theme.classList.add('theme-tab');
    nav.appendChild(theme);
    body.appendChild(nav);
    html.classList.add('has-marks');
  }

  function bind() {
    bookmarks();   // first: the pages are measured in the room it leaves
    html.classList.add('is-paged');
    history.scrollRestoration = 'manual';
    window.addEventListener('resize', function () { relay(); });   // before work-book.js listens, so it measures the new pages
    book = window.WorkBook.create(rail, { plain: true, onPage: shown });
    layOut();
    laid = size();
    book.load(pageOf(location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null));
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !event.defaultPrevented) document.querySelector('.leaf-close').click();
  });

  /* The pages are measured with the real styles and fonts. Safari runs this file before the
     Google Fonts stylesheet is in and applies no styles at all until then, so wait for every stylesheet first. */
  var pending = Array.prototype.some.call(document.querySelectorAll('link[rel="stylesheet"]'), function (link) { return !link.sheet; });
  var styles = pending && document.readyState !== 'complete' ? new Promise(function (done) { window.addEventListener('load', done, { once: true }); }) : Promise.resolve();
  var fonts = styles.then(function () {
    if (!document.fonts || !document.fonts.load) return;
    return Promise.race([
      Promise.all(['800 40px "Lilita One"', '700 20px "Lilita One"', '400 16px Outfit', '600 16px Outfit', '700 16px "Comic Neue"'].map(function (font) { return document.fonts.load(font); })),
      new Promise(function (done) { window.setTimeout(done, 1200); })
    ]);
  });
  fonts.catch(function () {}).then(function () {
    if (window.WorkBook && !/[?&]scroll=1/.test(location.search)) bind();   // ?scroll=1: read as one scrolling page
  });
})();
