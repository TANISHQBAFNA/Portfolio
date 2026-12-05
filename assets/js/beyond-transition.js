(function () {
  'use strict';

  var html = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var isMultiverse = html.classList.contains('is-multiverse');
  var busy = false;

  /* Leave / return on Multiverse only. Arrive gates the Multiverse curtain. */
  var PORTAL_MS = 2100;
  var SETTLE_MS = 1600;
  var VACUUM_MS = 900;
  var VOID_HOLD_MS = 700;
  var ARRIVE_MS = 1600;
  var FADE_MS = 320;

  var STORM = [
    'ट', 'Т', 'Τ', 'ت', '丁', 'अ', 'А', 'Α', 'ا',
    'न', 'Ν', 'ن', 'ब', 'В', 'Β', 'ب', 'क', 'Κ',
    '‡', '◇', '☰', '※', '✦'
  ];
  window.__beyondPortal = {
    needed: false,
    done: false,
    waiters: []
  };

  function hasParam(name) {
    try {
      return new URLSearchParams(location.search).get(name) === '1';
    } catch (err) {
      return new RegExp('[?&]' + name + '=1(?:&|$)').test(location.search);
    }
  }

  function stripParams(names) {
    try {
      var url = new URL(location.href);
      var changed = false;
      names.forEach(function (name) {
        if (url.searchParams.has(name)) {
          url.searchParams.delete(name);
          changed = true;
        }
      });
      if (!changed) return;
      history.replaceState({}, '', url.pathname + (url.search ? url.search : '') + url.hash);
    } catch (err) { /* ignore */ }
  }

  function withBeyondQuery(href, key) {
    var base = href || (key === 'beyond' ? 'index-multiverse.html' : 'index.html');
    if (new RegExp('[?&]' + key + '=').test(base)) return base;
    return base + (base.indexOf('?') === -1 ? '?' : '&') + key + '=1';
  }

  function markPortalDone() {
    var gate = window.__beyondPortal;
    gate.done = true;
    gate.waiters.splice(0).forEach(function (fn) {
      try { fn(); } catch (err) { /* ignore */ }
    });
    try {
      window.dispatchEvent(new CustomEvent('beyond:portal-done'));
    } catch (err) { /* ignore */ }
  }

  function hasOpen() {
    try {
      return new URLSearchParams(location.search).has('open');
    } catch (err) {
      return /[?&]open=/.test(location.search);
    }
  }

  /* Multiverse dark arrivals play the portal once. ?beyond=1 is the same
     arrival, not a second play. Review ?open= links skip it. */
  if (isMultiverse && html.classList.contains('is-dark') && !hasOpen()) {
    html.classList.add('is-beyond-enter');
    window.__beyondPortal.needed = true;
  }

  function ensureOverlay() {
    var el = document.getElementById('beyond-seam');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'beyond-seam';
    el.className = 'beyond-seam';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<div class="beyond-seam__void"></div>' +
      '<div class="beyond-seam__vignette"></div>' +
      '<div class="beyond-seam__warp"></div>' +
      '<div class="beyond-seam__portal beyond-seam__portal--core"></div>' +
      '<div class="beyond-seam__portal beyond-seam__portal--mid"></div>' +
      '<div class="beyond-seam__portal beyond-seam__portal--rim"></div>' +
      '<div class="beyond-seam__ring beyond-seam__ring--a"></div>' +
      '<div class="beyond-seam__ring beyond-seam__ring--b"></div>' +
      '<div class="beyond-seam__ring beyond-seam__ring--c"></div>' +
      '<div class="beyond-seam__ring beyond-seam__ring--d"></div>' +
      '<div class="beyond-seam__shards" data-beyond-shards></div>' +
      '<div class="beyond-seam__scan"></div>' +
      '<div class="beyond-seam__rgb beyond-seam__rgb--r"></div>' +
      '<div class="beyond-seam__rgb beyond-seam__rgb--g"></div>' +
      '<div class="beyond-seam__rgb beyond-seam__rgb--b"></div>' +
      '<div class="beyond-seam__noise"></div>' +
      '<div class="beyond-seam__storm" data-beyond-storm></div>';
    document.body.appendChild(el);
    return el;
  }

  function fillStorm() {
    var storm = document.querySelector('[data-beyond-storm]');
    if (!storm) return;
    storm.innerHTML = '';
    var count = 48;
    var i;
    for (i = 0; i < count; i += 1) {
      var span = document.createElement('span');
      span.className = 'beyond-seam__glyph';
      span.textContent = STORM[Math.floor(Math.random() * STORM.length)];
      var angle = (i / count) * Math.PI * 2;
      var radius = 18 + Math.random() * 38;
      span.style.left = (50 + Math.cos(angle) * radius).toFixed(2) + '%';
      span.style.top = (50 + Math.sin(angle) * radius * 0.72).toFixed(2) + '%';
      span.style.animationDelay = (Math.random() * 0.55).toFixed(2) + 's';
      span.style.fontSize = (0.65 + Math.random() * 2.1).toFixed(2) + 'rem';
      span.style.setProperty('--gx', ((Math.random() - 0.5) * 80).toFixed(1) + 'px');
      span.style.setProperty('--gy', ((Math.random() - 0.5) * 60).toFixed(1) + 'px');
      storm.appendChild(span);
    }
  }

  function fillShards() {
    var host = document.querySelector('[data-beyond-shards]');
    if (!host) return;
    host.innerHTML = '';
    var i;
    for (i = 0; i < 14; i += 1) {
      var shard = document.createElement('span');
      shard.className = 'beyond-seam__shard';
      shard.style.left = (8 + Math.random() * 84).toFixed(2) + '%';
      shard.style.top = (10 + Math.random() * 80).toFixed(2) + '%';
      shard.style.width = (18 + Math.random() * 70).toFixed(1) + 'px';
      shard.style.height = (2 + Math.random() * 4).toFixed(1) + 'px';
      shard.style.transform = 'rotate(' + (Math.random() * 180).toFixed(1) + 'deg)';
      shard.style.animationDelay = (Math.random() * 0.4).toFixed(2) + 's';
      host.appendChild(shard);
    }
  }

  function runPhase(phaseClass, duration, done) {
    var seam = ensureOverlay();
    fillStorm();
    fillShards();
    seam.className = 'beyond-seam is-active is-alive ' + phaseClass;
    html.classList.add('is-beyond-crossing');
    document.body.classList.add('is-beyond-crossing');
    /* Enter = chaos rises. Home = chaos settles. */
    if (phaseClass.indexOf('arrive') !== -1) {
      html.classList.add('is-beyond-to-glitch');
      html.classList.remove('is-beyond-to-stable');
    } else if (phaseClass.indexOf('return') !== -1) {
      html.classList.add('is-beyond-to-stable');
      html.classList.remove('is-beyond-to-glitch');
    }
    window.setTimeout(function () {
      if (!seam.classList.contains('is-active')) return;
      fillStorm();
      fillShards();
      seam.classList.add('is-pulse');
    }, Math.floor(duration * 0.42));
    window.setTimeout(function () {
      seam.className = 'beyond-seam';
      html.classList.remove('is-beyond-crossing', 'is-beyond-to-glitch', 'is-beyond-to-stable');
      document.body.classList.remove('is-beyond-crossing');
      if (done) done();
    }, duration);
  }

  function goHome(href) {
    if (busy) return;
    busy = true;
    /* Cream + Tanishq Bafna curtain after portal dies to coffee void.
       Keep ?home=1 so the cream head script can hold the coffee cover. */
    var target = withBeyondQuery(href || 'index.html', 'home');
    if (reduceMotion.matches) {
      runPhase('is-fade-out', FADE_MS, function () { location.href = target; });
      return;
    }

    /* Portal + rings collapse into nothing (page stays). No label copy. */
    runPhase('is-portal-return', SETTLE_MS, function () {
      var seam = ensureOverlay();
      seam.className = 'beyond-seam is-active is-coffee-void';
      html.classList.remove('is-beyond-crossing', 'is-beyond-to-glitch', 'is-beyond-to-stable', 'is-beyond-vacuum');
      document.body.classList.remove('is-beyond-crossing', 'is-beyond-vacuum');
      html.classList.add('is-beyond-coffee-void');
      document.body.classList.add('is-beyond-coffee-void');

      window.setTimeout(function () {
        location.href = target;
      }, VOID_HOLD_MS);
    });
  }

  function wireHomeTab() {
    var tab = document.querySelector('a.home-tab');
    if (!tab) return;
    tab.addEventListener('click', function (event) {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof event.button === 'number' && event.button !== 0) return;
      event.preventDefault();
      goHome(tab.getAttribute('href') || 'index.html');
    });
  }

  function dropMvCover() {
    html.classList.remove('is-mv-skin-pending');
    var cover = document.getElementById('mv-fouc-cover');
    if (cover && cover.parentNode) cover.parentNode.removeChild(cover);
  }

  function portalSheetReady() {
    var nodes = document.querySelectorAll('link[href*="beyond-transition.css"]');
    var i;
    for (i = 0; i < nodes.length; i += 1) {
      try {
        if (nodes[i].sheet && nodes[i].sheet.cssRules && nodes[i].sheet.cssRules.length > 5) return true;
      } catch (err) { /* sheet still loading */ }
    }
    return false;
  }

  function pageLoaded() {
    return document.readyState === 'complete';
  }

  function handoffToCurtain(seam) {
    html.classList.remove('is-beyond-crossing', 'is-beyond-to-glitch', 'is-beyond-to-stable', 'is-beyond-enter');
    document.body.classList.remove('is-beyond-crossing');
    window.__beyondPortal.release = function () {
      if (!seam) return;
      if (reduceMotion.matches) {
        seam.classList.add('is-void-fade');
        window.setTimeout(function () {
          seam.className = 'beyond-seam';
        }, FADE_MS);
        return;
      }
      seam.className = 'beyond-seam';
    };
    markPortalDone();
  }

  function afterMinAndLoad(seam, minMs, then) {
    var start = Date.now();
    function tick() {
      var wait = minMs - (Date.now() - start);
      if (wait > 0) {
        window.setTimeout(tick, wait);
        return;
      }
      if (!pageLoaded()) {
        seam.classList.add('is-portal-hold');
        html.classList.remove('is-beyond-crossing', 'is-beyond-to-glitch');
        document.body.classList.remove('is-beyond-crossing');
        window.addEventListener('load', then, { once: true });
        return;
      }
      then();
    }
    tick();
  }

  function armSeam(phaseClass) {
    var seam = ensureOverlay();
    fillStorm();
    fillShards();
    seam.className = 'beyond-seam is-active is-alive ' + phaseClass;
    html.classList.add('is-beyond-crossing');
    document.body.classList.add('is-beyond-crossing');
    if (phaseClass.indexOf('arrive') !== -1) {
      html.classList.add('is-beyond-to-glitch');
      html.classList.remove('is-beyond-to-stable');
    }
    dropMvCover();
    return seam;
  }

  function handleArrival() {
    if (!(isMultiverse && html.classList.contains('is-beyond-enter'))) {
      markPortalDone();
      return;
    }
    if (!portalSheetReady()) {
      window.setTimeout(handleArrival, 16);
      return;
    }

    window.setTimeout(function () { stripParams(['beyond']); }, 0);

    if (reduceMotion.matches) {
      var fade = ensureOverlay();
      fade.className = 'beyond-seam is-active is-void-hold';
      dropMvCover();
      afterMinAndLoad(fade, 0, function () { handoffToCurtain(fade); });
      return;
    }

    var seam = armSeam('is-portal-arrive');
    window.setTimeout(function () {
      if (!seam.classList.contains('is-active')) return;
      fillStorm();
      fillShards();
      seam.classList.add('is-pulse');
    }, Math.floor(ARRIVE_MS * 0.42));
    afterMinAndLoad(seam, ARRIVE_MS, function () { handoffToCurtain(seam); });
  }

  function boot() {
    handleArrival();
    if (isMultiverse) wireHomeTab();
  }

  boot();
})();
