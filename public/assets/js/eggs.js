/**
 * Easter eggs: comic print craft and multiverse winks. Nothing here carries content:
 * remove this file and eggs.css from a page and the portfolio reads exactly the same.
 */
(function () {
  'use strict';

  var root = document.documentElement;

  function still() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* ── console ── */
  console.log('%cYou crossed into DevTools.%c Variant #404 says hi. Want the resume? ' + new URL('../../resume.pdf', document.currentScript.src).href,
    'font-weight:700', 'font-weight:400');

  /* ── comic hit-frames: a small word-star for every press and a slightly bigger one for every page turn,
     both right beside the pointer. The turners (work-book.js, sme-case.js, home.js) send 'tb-turn' with 1 (on) or -1 (back). ── */
  var TAPS = ['ZAP!', 'BAM!', 'SNAP!', 'TAP!', 'POP!', 'CLACK!', 'TICK!'];
  var TURNS = ['SWISH!', 'FLIP!', 'WHOOSH!', 'ZIP!'];
  var INKS = [['#e0164f', '#2fe0f2'], ['#9a7cf0', '#14935a']];   // colour plate, dot screen
  var CONTROLS = 'a[href], button, summary, label, input, select, [role="button"], [role="tab"], .comic-page__cta, .book-cover';
  /* A jagged star, drawn once: every other point out, then in. */
  var STAR = '120,8 137,47 178,18 171,56 232,50 190,82 236,108 181,112 205,160 154,130 140,174 118,134 80,168 86,128 28,148 58,108 6,96 57,79 22,36 79,53 76,10 104,46';
  var PLATE = '18,38 92,10 218,28 232,122 172,166 44,154 6,102';
  var SPEED = 'M300 54L196 66 300 62ZM286 92L212 96 286 102ZM308 124L190 116 308 134Z';   // trails behind the word
  var drawn = 0, lastWord = '', tapped = 0, turned = 0, tap = null, turn = null;

  function pick(words) {
    var word;
    do { word = words[Math.floor(Math.random() * words.length)]; } while (word === lastWord);
    lastWord = word;
    return word;
  }

  function art(word, dir) {
    var id = 'sfx' + (++drawn), ink = INKS[drawn % INKS.length];
    var fit = word.length > 4 ? ' textLength="' + Math.min(128, word.length * 21) + '" lengthAdjust="spacingAndGlyphs"' : '';
    function words(x, y, fill) { return '<text x="' + x + '" y="' + y + '" fill="' + fill + '"' + fit + '>' + word + '</text>'; }
    function dots(name, size, r, fill, angle) {
      return '<pattern id="' + id + name + '" width="' + size + '" height="' + size + '" patternUnits="userSpaceOnUse" patternTransform="rotate(' + angle + ')">' +
        '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="' + fill + '"/></pattern>';
    }
    return '<svg viewBox="0 0 240 180" focusable="false"><defs>' + dots('a', 9, 2.9, ink[1], 15) + dots('b', 6, 1.3, '#10112a', 75) + '</defs>' +
      /* Only a page turn gets the colour plate and the speed lines; a press stays a small star. */
      (dir ? '<polygon points="' + PLATE + '" fill="' + ink[0] + '"/><polygon points="' + PLATE + '" fill="url(#' + id + 'a)"/><polygon points="' + PLATE + '" fill="url(#' + id + 'b)" opacity=".6"/>' +
        '<path d="' + SPEED + '" fill="#10112a"' + (dir < 0 ? ' transform="matrix(-1 0 0 1 240 0)"' : '') + '/>' : '') +
      '<polygon points="' + STAR + '" fill="#fff2a6"/>' +
      '<polygon points="' + STAR + '" fill="none" stroke="#10112a" stroke-width="4" transform="translate(3.5 2.5)"/>' +   // the plate slipped
      '<g class="sfx__word" transform="translate(120 93) rotate(-7) skewX(-9)">' + words(-2.6, 1, '#1fc47a') + words(2.6, -1, '#2fe0f2') + words(0, 0, '#10112a') + '</g></svg>';
  }

  function hit(kind, word, dir) {
    var node = el('div', 'sfx sfx--' + kind);
    node.setAttribute('aria-hidden', 'true');
    node.innerHTML = art(word, dir);
    node.addEventListener('animationend', function () { node.remove(); });
    window.setTimeout(function () { node.remove(); }, 900);   // a tab in the background never ends its animation
    document.body.appendChild(node);
    return node;
  }

  /* Where the arrow (or the last finger) is, so a turn by key, wheel or swipe lands beside it too. */
  var pointer = null;
  ['pointermove', 'pointerdown', 'wheel'].forEach(function (type) {
    window.addEventListener(type, function (event) {
      pointer = { x: event.clientX, y: event.clientY, finger: event.pointerType === 'touch' };
    }, { capture: true, passive: true });
  });

  /* Just up and right of the arrow, never under it; up and left at the window's edge. A finger gets more room. */
  function beside(node, at) {
    var w = node.offsetWidth, h = node.offsetHeight, gap = at.finger ? 26 : 10;
    var x = at.x + gap + w / 2;
    if (x + w / 2 > window.innerWidth - 4) x = at.x - gap - w / 2;
    node.style.left = x + 'px';
    node.style.top = Math.max(h / 2 + 4, at.y - (at.finger ? 26 : 2) - h / 2) + 'px';
  }

  if (!still()) {
    /* The title-card lettering: only the letters the words use. */
    var face = el('link');
    face.rel = 'stylesheet';
    face.href = 'https://fonts.googleapis.com/css2?family=Bangers&display=swap&text=' + encodeURIComponent('ABCFHIKLMNOPSTWZ!');
    document.head.appendChild(face);
  }

  document.addEventListener('click', function (event) {
    if (still() || !event.target.closest) return;
    var control = event.target.closest(CONTROLS);
    var now = performance.now();
    if (!control || now - tapped < 140 || now - turned < 140) return;
    tapped = now;
    var box = control.getBoundingClientRect();
    if (tap) tap.remove();
    tap = hit('tap', pick(TAPS), 0);
    /* A key press has no pointer: beside the control it pressed. */
    beside(tap, event.clientX || event.clientY ? { x: event.clientX, y: event.clientY, finger: pointer && pointer.finger } : { x: box.right, y: box.top });
  }, true);

  window.addEventListener('tb-turn', function (event) {
    var now = performance.now();
    if (still() || document.hidden || now - turned < 650) return;   // scrolling through pages must not machine-gun
    turned = now;
    if (tap && now - tapped < 320) tap.remove();   // the press that turned the page: one sound, not two
    if (turn) turn.remove();   // only one may carry the view-transition name
    turn = hit('turn', pick(TURNS), event.detail < 0 ? -1 : 1);
    if (pointer) beside(turn, pointer);   // before any pointer has been seen, its corner (eggs.css)
    if (event.detail < 0) turn.classList.add('is-back');
  });

  /* ── back page: reading pages only, the home page is a single screen ── */
  var leaf = document.querySelector('.leaf-foot');
  if (leaf) {
    var back = el('aside', 'egg-back');
    var ad = el('p', 'egg-back__ad', 'Still reading the footer? Hire Tanishq before Chapter 4.');
    var write = document.querySelector('nav a[href$="contact.html"]:not([aria-current])');
    if (write) {
      var link = el('a', '', 'Get in touch');
      link.href = write.href;
      ad.appendChild(document.createTextNode(' '));
      ad.appendChild(link);
    }
    back.appendChild(ad);
    back.appendChild(el('p', 'egg-back__name', 'In this universe, it\u2019s spelled Tanishq.'));
    leaf.appendChild(back);
  }

  /* ── dimensional breach: type 616. Esc, a click anywhere or the button puts it back ── */
  var breachParts = null;

  function restore() {
    if (!breachParts) return;
    breachParts.forEach(function (node) { node.remove(); });
    breachParts = null;
  }

  function breach() {
    if (breachParts) return;
    var wave = el('div', 'egg-wave');
    wave.setAttribute('aria-hidden', 'true');
    var toast = el('div', 'egg-breach');
    toast.setAttribute('role', 'status');
    toast.appendChild(el('span', '', 'Dimensional breach detected.'));
    var reset = el('button', '', 'Restore timeline');
    reset.type = 'button';
    toast.appendChild(reset);
    document.body.appendChild(wave);
    document.body.appendChild(toast);
    breachParts = [wave, toast];
  }

  document.addEventListener('click', restore);
  var typed = '';
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && breachParts) {
      /* This Esc is for the egg, so it must not also close the case study. */
      event.stopImmediatePropagation();
      restore();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    typed = (typed + event.key).slice(-3);
    if (typed === '616') breach();
  }, true);

  /* ── case studies as issues: cover box and a closing footnote ── */
  var ISSUES = [
    { match: /sme/i, no: '1', name: 'SME Banking',
      note: '(See Chapter 3 for how a design system learns to talk to AI.)' },
    { match: /workflow/i, no: '3', name: 'AI Workflow',
      note: '(Cameo: Aisha is still approving payroll over in Chapter 1.)' },
    { match: /plootus/i, no: '2', name: 'Plootus.ai',
      note: '\u2014Editor\u2019s note: no cold caller was harmed in this comic.' }
  ];

  function printIssue(world) {
    var cover = world.querySelector('.cbx-cover');
    if (!cover || cover.querySelector('.egg-issue')) return;
    var title = (document.querySelector('[data-study-project]') || {}).textContent || '';
    var issue = ISSUES.filter(function (entry) { return entry.match.test(title); })[0];
    if (!issue) return;

    var box = el('p', 'egg-issue');
    box.setAttribute('aria-hidden', 'true');
    box.appendChild(el('b', '', 'Chapter ' + issue.no));
    box.appendChild(el('span', '', issue.name));
    cover.appendChild(box);

    var scenes = world.querySelectorAll('.cbx-scene');
    var last = scenes[scenes.length - 1];
    if (last) {
      var note = el('p', 'egg-note', issue.note);
      note.setAttribute('aria-hidden', 'true');
      last.appendChild(note);
    }
  }

  var study = document.querySelector('[data-study]');
  if (study) {
    new MutationObserver(function () { printIssue(study); }).observe(study, { childList: true, subtree: true });
  }

  /* ── Smooth comic-matched skeleton fade-in for pending mockup images ── */
  var IMG_CONTAINERS = '.cbx-shot__screen, .study-mock__media, .work-card__media, .comic-shot__frame';

  function trackImage(img) {
    if (!img || img.dataset.imgTracked) return;
    if (!img.getAttribute('src')) return;
    img.dataset.imgTracked = '1';
    if (img.complete && img.naturalWidth > 0) return;

    var host = img.closest(IMG_CONTAINERS);
    var done = false;
    // Only show the skeleton if loading actually takes longer than 150ms.
    var delayTimer = window.setTimeout(function () {
      if (done) return;
      img.setAttribute('data-img-pending', '');
      if (host) host.setAttribute('data-img-state', 'loading');
    }, 150);

    function reveal() {
      done = true;
      window.clearTimeout(delayTimer);
      img.removeAttribute('data-img-pending');
      if (host && !host.querySelector('img[data-img-pending]')) {
        host.removeAttribute('data-img-state');
      }
    }

    img.addEventListener('load', function () {
      if (img.decode) img.decode().then(reveal, reveal);
      else reveal();
    }, { once: true });
    img.addEventListener('error', reveal, { once: true });
  }

  function scanImages(scope) {
    if (!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll('.cbx-shot__screen img, .study-mock__media img, .work-card__media img, .comic-shot__frame img').forEach(trackImage);
  }

  scanImages(document);
  if (document.body) {
    new MutationObserver(function (records) {
      records.forEach(function (rec) {
        rec.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          if (node.tagName === 'IMG' && node.closest(IMG_CONTAINERS)) trackImage(node);
          else scanImages(node);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
