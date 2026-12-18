/**
 * CBX300 case study. Direction C posters. Normal document scroll.
 * One mockup per band. No pin, no scrub, no wheel capture.
 */
window.Cbx300Poster = (function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  var band = 0;

  function device(kind, src, alt) {
    var mac = kind === 'desk' || kind === 'mac';
    var fig = el('figure', 'cbx-device is-' + (mac ? 'mac' : 'phone'));
    var screen = el('div', 'cbx-device__screen');
    var img = el('img');
    img.src = src;
    img.alt = alt || '';
    img.decoding = 'async';
    screen.appendChild(img);
    fig.appendChild(screen);
    if (kind === 'phone') {
      var island = el('i', 'cbx-device__island');
      island.setAttribute('aria-hidden', 'true');
      fig.appendChild(island);
    }
    return fig;
  }

  function ask(text, em) {
    var h = el('h2', 'cbx-poster__ask');
    var at = em ? text.indexOf(em) : -1;
    if (at < 0) {
      h.textContent = text;
      return h;
    }
    h.appendChild(document.createTextNode(text.slice(0, at)));
    h.appendChild(el('em', '', em));
    h.appendChild(document.createTextNode(text.slice(at + em.length)));
    return h;
  }

  function make(p) {
    band += 1;
    var node = el('section', 'cbx-poster' + (p.cover ? ' is-cover' : '') + (band % 2 ? '' : ' is-band'));
    if (p.section) node.setAttribute('data-cbx-section', p.section);
    if (p.live) node.setAttribute('data-cbx-live', '');
    node.setAttribute('data-cbx-poster', '');
    if (!p.cover) {
      var mark = el('p', 'cbx-poster__mark');
      mark.setAttribute('aria-hidden', 'true');
      mark.appendChild(el('span', 'is-now', p.mark));
      mark.appendChild(el('span', 'is-alt', 'Before this design'));
      node.appendChild(mark);
      var top = el('div', 'cbx-poster__top');
      var kick = el('p', 'cbx-poster__kicker');
      kick.appendChild(el('span', '', 'Timeline ' + p.timeline));
      kick.appendChild(document.createTextNode(' · ' + p.stage));
      top.appendChild(kick);
      var stamp = el('button', 'cbx-poster__stamp');
      stamp.type = 'button';
      function holdScroll(event) {
        event.preventDefault();
        var x = window.scrollX;
        var y = window.scrollY;
        requestAnimationFrame(function () {
          if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
        });
      }
      stamp.addEventListener('pointerdown', holdScroll);
      stamp.addEventListener('mousedown', holdScroll);
      stamp.appendChild(el('i'));
      stamp.appendChild(el('span', '', 'Timeline ' + p.timeline + ' · tap to shift'));
      top.appendChild(stamp);
      node.appendChild(top);
      node.appendChild(el('p', 'cbx-poster__coord', '25.2048° N · 55.2708° E'));
      node.appendChild(device(p.device, p.src, p.alt));
    } else {
      var coverKick = el('p', 'cbx-poster__kicker');
      coverKick.appendChild(el('span', '', 'CBX300'));
      coverKick.appendChild(document.createTextNode(' · Lisa Charlie'));
      node.appendChild(coverKick);
      if (p.src) node.appendChild(device(p.device || 'phone', p.src, p.alt));
    }
    var copy = el('div', 'cbx-poster__copy');
    copy.appendChild(ask(p.ask, p.em));
    if (p.does) copy.appendChild(el('p', 'cbx-poster__does', p.does));
    if (p.why) copy.appendChild(el('p', 'cbx-poster__why', p.why));
    if (p.trade) copy.appendChild(el('p', 'cbx-poster__trade', p.trade));
    node.appendChild(copy);
    return node;
  }

  return { make: make };
})();

window.Cbx300Case = (function () {
  'use strict';

  var motion = { onScroll: null, onClick: null, world: null };

  function armGlitch() {}

  function paintHandoff() {}

  function syncCloseInk() {
    document.documentElement.classList.remove('is-cbx-close-light');
  }

  function spy(world, onStep) {
    if (!onStep) return;
    var nodes = world.querySelectorAll('[data-cbx-live]');
    var line = window.innerHeight * 0.4;
    var i = 0;
    var n;
    for (n = 0; n < nodes.length; n += 1) {
      if (nodes[n].getBoundingClientRect().top <= line) i = n;
    }
    onStep(i);
  }

  function bind(world, opts) {
    kill();
    if (!world) return;
    opts = opts || {};
    motion.world = world;
    syncCloseInk();
    armGlitch(world);
    motion.onClick = function (event) {
      var stamp = event.target.closest && event.target.closest('.cbx-poster__stamp');
      if (stamp && world.contains(stamp)) {
        event.preventDefault();
        var x = window.scrollX;
        var y = window.scrollY;
        var poster = stamp.closest('.cbx-poster');
        var on = poster.classList.toggle('is-shift');
        poster.classList.remove('is-glitch');
        void poster.offsetWidth;
        poster.classList.add('is-glitch');
        var label = stamp.querySelector('span');
        var timeline = (poster.querySelector('.cbx-poster__kicker span') || {}).textContent || '';
        if (label) label.textContent = timeline + ' · ' + (on ? 'shift back' : 'tap to shift');
        if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
        requestAnimationFrame(function () {
          if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
        });
        return;
      }
      var next = event.target.closest && event.target.closest('[data-cbx-next]');
      if (next && world.contains(next)) {
        window.dispatchEvent(new CustomEvent('cbx-open-next'));
      }
    };
    world.addEventListener('click', motion.onClick);
    motion.onScroll = function () { spy(world, opts.onStep); };
    window.addEventListener('scroll', motion.onScroll, { passive: true });
    spy(world, opts.onStep);
    if (window.Cbx300Answers && window.Cbx300Answers.bind) window.Cbx300Answers.bind(world, opts);
    if (window.Cbx300Finish && window.Cbx300Finish.bind) window.Cbx300Finish.bind(world, opts);
  }

  function kill() {
    if (motion.onScroll) window.removeEventListener('scroll', motion.onScroll);
    if (motion.world && motion.onClick) motion.world.removeEventListener('click', motion.onClick);
    motion.onScroll = null;
    motion.onClick = null;
    motion.world = null;
    if (window.Cbx300Answers && window.Cbx300Answers.kill) window.Cbx300Answers.kill();
    if (window.Cbx300Finish && window.Cbx300Finish.kill) window.Cbx300Finish.kill();
  }

  function mount(world) {
    if (!world) return null;
    kill();
    world.innerHTML = '';
    world.classList.add('cbx-world');
    world.appendChild(window.Cbx300Poster.make({
      cover: true,
      live: true,
      section: '01',
      device: 'phone',
      src: 'assets/img/cbx300/s03-ch1-phone-home.png',
      alt: 'Phone home, earnings under the balance',
      ask: 'Banking that grows with the business.',
      em: 'grows',
      does: 'One product, from a freelancer’s first balance to a team that needs her yes.'
    }));
    if (window.Cbx300Answers && window.Cbx300Answers.build) {
      world.appendChild(window.Cbx300Answers.build());
    }
    if (window.Cbx300Finish && window.Cbx300Finish.build) {
      window.Cbx300Finish.build(world);
    }
    return {
      pageCount: function () {
        return world.querySelectorAll('[data-cbx-live]').length || 1;
      },
      bind: function (opts) { bind(world, opts || {}); },
      kill: kill
    };
  }

  return {
    mount: mount,
    bind: bind,
    kill: kill,
    armGlitch: armGlitch,
    paintHandoff: paintHandoff,
    syncCloseInk: syncCloseInk
  };
})();
