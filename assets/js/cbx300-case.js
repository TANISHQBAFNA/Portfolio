/**
 * CBX300 case study. Story from the pinned study, laid out as normal scroll.
 * One mockup per beat. No pin, no scrub, no wheel capture.
 * Lisa Charlie stays the bank in the screens. Aisha is the story.
 */
window.Cbx300Poster = (function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  var band = 0;

  function reset() { band = 0; }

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
    if (!mac) {
      var island = el('i', 'cbx-device__island');
      island.setAttribute('aria-hidden', 'true');
      fig.appendChild(island);
    }
    return fig;
  }

  function morph(frames) {
    var wrap = el('div', 'cbx-spot');
    var fig = el('figure', 'cbx-device is-phone');
    var screen = el('div', 'cbx-device__screen cbx-morph');
    frames.forEach(function (frame, i) {
      var img = el('img');
      img.src = frame.src;
      img.alt = frame.alt || '';
      img.decoding = 'async';
      if (i === 0) img.className = 'is-on';
      screen.appendChild(img);
    });
    fig.appendChild(screen);
    var island = el('i', 'cbx-device__island');
    island.setAttribute('aria-hidden', 'true');
    fig.appendChild(island);
    var pills = el('div', 'cbx-morph__pills');
    pills.setAttribute('role', 'group');
    pills.setAttribute('aria-label', 'Growth stages');
    frames.forEach(function (frame, i) {
      var btn = el('button', 'cbx-morph__pill' + (i === 0 ? ' is-on' : ''), i < 9 ? '0' + (i + 1) : String(i + 1));
      btn.type = 'button';
      btn.setAttribute('data-cbx-morph-pill', String(i));
      btn.setAttribute('aria-label', frame.alt || ('Stage ' + (i + 1)));
      pills.appendChild(btn);
    });
    wrap.appendChild(fig);
    wrap.appendChild(pills);
    return wrap;
  }

  function sceneSlot() {
    var fig = el('figure', 'cbx-illo cbx-scene-slot');
    fig.setAttribute('aria-hidden', 'true');
    return fig;
  }

  function illo(src, alt) {
    var fig = el('figure', 'cbx-illo');
    var img = el('img');
    img.src = src;
    img.alt = alt || '';
    img.decoding = 'async';
    fig.appendChild(img);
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
    var node = el('section', 'cbx-poster' + (band % 2 ? '' : ' is-band'));
    if (p.section) node.setAttribute('data-cbx-section', p.section);
    if (p.live) node.setAttribute('data-cbx-live', '');
    if (p.story) node.setAttribute('data-cbx-story', p.story);
    if (p.hook) node.setAttribute('data-cbx-hook', p.hook);
    if (p.chain) node.setAttribute('data-cbx-chain', p.chain);
    if (p.motion) node.setAttribute('data-cbx-motion', p.motion);
    if (p.fit) node.setAttribute('data-cbx-fit', p.fit);
    var act = p.scene ? 'story' : p.frames ? 'spot' : p.chain === 'trust' ? 'trust' : p.answers ? 'close' : p.src ? 'work' : '';
    if (act) node.setAttribute('data-cbx-act', act);
    node.setAttribute('data-cbx-poster', '');

    var mark = el('p', 'cbx-poster__mark');
    mark.setAttribute('aria-hidden', 'true');
    mark.appendChild(el('span', 'is-now', p.mark || ''));
    mark.appendChild(el('span', 'is-alt', 'Before this design'));
    node.appendChild(mark);

    var head = el('header', 'cbx-poster__head');
    if (p.kicker) head.appendChild(el('p', 'cbx-poster__kicker', p.kicker));
    head.appendChild(ask(p.ask, p.em));
    if (p.stamp) {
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
      stamp.appendChild(el('span', '', 'tap to shift'));
      head.appendChild(stamp);
    }
    var sheet = el('div', 'cbx-sheet');

    var row = el('div', 'cbx-poster__row');
    if (p.frames) row.appendChild(morph(p.frames));
    else if (p.scene) row.appendChild(sceneSlot());
    else if (p.illo) row.appendChild(illo(p.illo, p.alt));
    else if (p.src) row.appendChild(device(p.device, p.src, p.alt));

    var copy = el('div', 'cbx-poster__copy');
    copy.appendChild(head);
    if (p.worry) copy.appendChild(el('p', 'cbx-poster__worry', p.worry));
    if (p.points && p.points.length) {
      var points = el('ul', 'cbx-points');
      p.points.forEach(function (line) {
        points.appendChild(el('li', '', line));
      });
      copy.appendChild(points);
    } else if (p.lead) copy.appendChild(el('p', 'cbx-poster__lead', p.lead));
    if (p.does) copy.appendChild(el('p', 'cbx-poster__does', p.does));
    if (p.why) {
      var why = el('p', 'cbx-why');
      why.setAttribute('data-cbx-why', '');
      why.appendChild(el('span', 'cbx-why__k', 'Why this design'));
      why.appendChild(document.createTextNode(p.why));
      copy.appendChild(why);
    }
    if (p.steps) {
      var rail = el('ol', 'cbx-progress');
      rail.setAttribute('aria-label', 'Aisha grows through three stages');
      p.steps.forEach(function (step) {
        rail.appendChild(el('li', step.on ? 'is-on' : '', step.num + ' ' + step.name));
      });
      copy.appendChild(rail);
    }
    if (p.answers) {
      var list = el('ol', 'cbx-resolve');
      p.answers.forEach(function (item) {
        var li = el('li');
        li.appendChild(el('b', '', item.num));
        li.appendChild(el('span', '', item.text));
        list.appendChild(li);
      });
      copy.appendChild(list);
    }
    if (p.stamp) copy.appendChild(el('p', 'cbx-poster__trade', ''));
    row.appendChild(copy);
    sheet.appendChild(row);
    node.appendChild(sheet);
    node.appendChild(el('p', 'cbx-poster__coord', '25.2048° N · 55.2708° E'));
    return node;
  }

  return { make: make, reset: reset };
})();

window.Cbx300Case = (function () {
  'use strict';

  var motion = { onScroll: null, onClick: null, world: null };

  var BEATS = [
    {
      id: 'freelancer',
      label: 'Freelancer',
      num: '01',
      kicker: '01 Freelancer',
      ask: 'Year one. Just her.',
      worry: 'Did the client pay yet?',
      points: [
        'She checks her phone between client sites.',
        'No finance team. Just her and a laptop.',
        'Invoices decide next week\u2019s cash.'
      ],
      hook: 'Then the work doubles. She makes her first hire.',
      scene: true
    },
    {
      id: 'sole',
      label: 'Shop of two',
      num: '02',
      kicker: '02 Shop of two',
      ask: 'Two desks. One payroll.',
      worry: 'Can I afford her salary this month?',
      points: [
        'Hiring Lina changes the weight of the balance.',
        'Borrowed credit in that number is a trap.',
        'Salary has to come from money that is hers.'
      ],
      hook: 'A year later, two people become eight.',
      scene: true
    },
    {
      id: 'mid',
      label: 'Mid-size',
      num: '03',
      kicker: '03 Mid-size',
      ask: 'Eight people. One bottleneck.',
      worry: 'Who\u2019s waiting on me today?',
      points: [
        'Vendors, payroll, and requests hit every channel.',
        'Growth should not make her a full-time approver.',
        'The same bank stays with her at every jump.'
      ],
      hook: 'Most banks force a migration at every jump. Here is how Lisa Charlie answers each moment in place.',
      scene: true
    }
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function armGlitch() {}

  function paintHandoff() {}

  function syncCloseInk() {
    document.documentElement.classList.remove('is-cbx-close-light');
  }

  function buildCover() {
    var section = el('section', 'cbx-cover');
    section.setAttribute('data-cbx-section', '01');
    section.setAttribute('data-cbx-live', '');
    section.setAttribute('aria-labelledby', 'cbx-cover-heading');
    section.setAttribute('data-cbx-hook', 'Every business starts with one person and one question.');

    var inner = el('div', 'cbx-cover__inner cbx-sheet');
    var media = el('figure', 'cbx-cover__media');
    var img = el('img');
    img.src = 'assets/img/cbx300/header-mvdark.png';
    img.srcset = 'assets/img/cbx300/header-mvdark.png 1x, assets/img/cbx300/header-mvdark@2x.png 2x';
    img.alt = 'CBX300 on a laptop and a phone';
    img.width = 1600;
    img.height = 900;
    media.appendChild(img);

    var type = el('div', 'cbx-cover__type');
    var heading = el('h1', 'cbx-cover__heading');
    heading.id = 'cbx-cover-heading';
    heading.appendChild(el('span', 'cbx-cover__line cbx-cover__line--kicker', 'Banking that'));
    heading.appendChild(el('span', 'cbx-cover__line cbx-cover__line--accent', 'Grows with'));
    heading.appendChild(el('span', 'cbx-cover__line cbx-cover__line--word', 'the Business'));
    type.appendChild(heading);

    inner.appendChild(media);
    inner.appendChild(type);
    section.appendChild(inner);
    return section;
  }

  function buildStory() {
    var frag = document.createDocumentFragment();
    var steps = BEATS.map(function (beat) {
      return { num: beat.num, name: beat.label };
    });
    BEATS.forEach(function (beat, i) {
      frag.appendChild(window.Cbx300Poster.make({
        section: i === 0 ? '02' : '',
        live: i === 0,
        story: beat.id,
        kicker: beat.kicker,
        ask: beat.ask,
        worry: beat.worry,
        points: beat.points,
        hook: beat.hook,
        scene: beat.scene,
        alt: beat.label,
        mark: beat.label,
        steps: steps.map(function (step, n) {
          return { num: step.num, name: step.name, on: n === i };
        })
      }));
    });
    return frag;
  }

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  var SCENE_URL = 'assets/img/aisha-growth/illo-d2-scene.svg?v=s10cards';
  var STAGE_ON = {
    freelancer: ['s01', 's01-arrow', 's01-arrow-head'],
    sole: ['s02', 's02-lina', 's02-arrows'],
    mid: ['s03', 's03-sides', 's03-row', 's03-bench']
  };
  var STAGE_LAYERS = [
    's01', 's01-arrow', 's01-arrow-head',
    's02', 's02-lina', 's02-arrows',
    's03', 's03-sides', 's03-row', 's03-bench'
  ];

  function boxOf(node, root) {
    if (!node || !root) return null;
    var a = node.getBoundingClientRect();
    var b = root.getBoundingClientRect();
    return { left: a.left - b.left, top: a.top - b.top, width: a.width, height: a.height };
  }

  function restingBox(node, root, dir) {
    var box = boxOf(node, root);
    if (!box || !dir) return box;
    box.left -= dir * root.getBoundingClientRect().width;
    return box;
  }

  function pinBox(node, box) {
    if (!node || !box || box.width < 8) return;
    node.style.left = box.left + 'px';
    node.style.top = box.top + 'px';
    node.style.width = box.width + 'px';
    node.style.height = box.height + 'px';
  }

  function loadScene(deck) {
    var host = el('div', 'cbx-deck__scene');
    host.setAttribute('aria-hidden', 'true');
    deck.appendChild(host);
    motion.scene = host;
    fetch(SCENE_URL).then(function (res) { return res.text(); }).then(function (svg) {
      if (!motion.scene) return;
      host.innerHTML = svg;
      var root = host.querySelector('svg');
      if (root) {
        root.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        root.removeAttribute('width');
        root.removeAttribute('height');
      }
      ['panel', 'floor', 'rug', 'rug-ring', 'halo'].forEach(function (ink) {
        var node = host.querySelector('[data-cbx-ink="' + ink + '"]');
        if (node) node.setAttribute('display', 'none');
      });
      var glow = host.querySelector('[data-cbx-layer="glow"]');
      if (glow) glow.setAttribute('display', 'none');
      paintStage(host.getAttribute('data-stage') || 'freelancer', false);
    }).catch(function () {});
  }

  function paintStage(id, animate) {
    var host = motion.scene;
    if (!host) return;
    host.setAttribute('data-stage', id);
    host.classList.remove('is-freelancer', 'is-sole', 'is-mid', 'is-settled');
    host.classList.add('is-' + id);
    if (!animate) host.classList.add('is-settled');
    STAGE_LAYERS.forEach(function (name) {
      var nodes = host.querySelectorAll('[data-cbx-layer="' + name + '"]');
      var on = (STAGE_ON[id] || []).indexOf(name) !== -1;
      Array.prototype.forEach.call(nodes, function (node) {
        node.classList.toggle('is-live', on);
      });
    });
    if (motion.stageTimer) window.clearTimeout(motion.stageTimer);
    if (animate) {
      motion.stageTimer = window.setTimeout(function () {
        if (host.getAttribute('data-stage') === id) host.classList.add('is-settled');
      }, 480);
    }
  }

  function syncScene(next, prev, dir) {
    var slides = motion.slides || [];
    var slide = slides[next];
    var before = slides[prev];
    var story = slide && slide.getAttribute('data-cbx-story');
    var was = before && before.getAttribute('data-cbx-story');
    if (!motion.scene) return;
    if (!story) {
      motion.scene.classList.remove('is-on', 'is-rise');
      return;
    }
    var slot = slide.querySelector('.cbx-scene-slot');
    var hold = story && was && dir;
    if (!hold && slot) pinBox(motion.scene, dir && !was ? restingBox(slot, motion.deck, dir) : boxOf(slot, motion.deck));
    motion.scene.classList.add('is-on');
    motion.scene.classList.remove('is-rise');
    if (dir) {
      void motion.scene.offsetWidth;
      motion.scene.classList.add('is-rise');
    }
    paintStage(story, !!(dir && was && was !== story));
  }

  function rigFrame(kind) {
    var mac = kind === 'mac';
    var fig = el('figure', 'cbx-device is-' + (mac ? 'mac' : 'phone'));
    var screen = el('div', 'cbx-device__screen cbx-rig__screen');
    var a = el('img');
    var b = el('img');
    a.alt = '';
    b.alt = '';
    a.className = 'is-a';
    b.className = 'is-b';
    screen.appendChild(a);
    screen.appendChild(b);
    fig.appendChild(screen);
    if (!mac) {
      var island = el('i', 'cbx-device__island');
      island.setAttribute('aria-hidden', 'true');
      fig.appendChild(island);
    }
    fig.hidden = true;
    return fig;
  }

  function buildRig(deck) {
    var rig = el('div', 'cbx-deck__rig');
    rig.appendChild(rigFrame('phone'));
    rig.appendChild(rigFrame('mac'));
    deck.appendChild(rig);
    motion.rig = rig;
  }

  function rigKind(slide) {
    if (!slide) return '';
    var device = slide.querySelector('.cbx-device');
    if (!device) return '';
    return device.classList.contains('is-mac') ? 'mac' : 'phone';
  }

  function clearRigged() {
    (motion.slides || []).forEach(function (slide) { slide.classList.remove('is-rigged'); });
  }

  function showRig(slide) {
    var kind = rigKind(slide);
    var device = slide.querySelector('.cbx-device');
    if (!motion.rig || !device) return null;
    var phone = motion.rig.querySelector('.is-phone');
    var mac = motion.rig.querySelector('.is-mac');
    phone.hidden = kind !== 'phone';
    mac.hidden = kind !== 'mac';
    var frame = kind === 'mac' ? mac : phone;
    pinBox(motion.rig, boxOf(device, motion.deck));
    motion.rig.classList.add('is-on');
    slide.classList.add('is-rigged');
    return frame;
  }

  function paintRigScreen(frame, src, mode, dir, fit) {
    if (!frame) return;
    var imgs = frame.querySelectorAll('img');
    var live = imgs[0].classList.contains('is-front') || !imgs[1].classList.contains('is-front') ? imgs[0] : imgs[1];
    var next = live === imgs[0] ? imgs[1] : imgs[0];
    var pan = mode === 'pan-top' || mode === 'pan-down';
    frame.classList.toggle('is-pan', pan);
    frame.classList.toggle('is-sheet', fit === 'sheet');
    if (pan) {
      live.style.clipPath = '';
      live.style.transition = '';
      live.src = src;
      live.classList.add('is-front');
      next.classList.remove('is-front', 'is-enter');
      frame.classList.toggle('is-pan-down', mode === 'pan-down');
      return;
    }
    frame.classList.remove('is-pan-down');
    if (!dir || live.getAttribute('src') === src) {
      live.src = src;
      live.classList.add('is-front');
      next.classList.remove('is-front', 'is-enter');
      return;
    }
    next.src = src;
    next.classList.remove('is-front');
    next.classList.add('is-enter');
    next.style.transform = '';
    live.style.transform = '';
    next.style.clipPath = 'inset(100% 0 0 0)';
    void next.offsetWidth;
    window.requestAnimationFrame(function () {
      next.style.transition = 'clip-path 450ms cubic-bezier(0.22, 0.8, 0.24, 1)';
      live.style.transition = 'clip-path 450ms cubic-bezier(0.22, 0.8, 0.24, 1)';
      next.style.clipPath = 'inset(0% 0 0 0)';
      live.style.clipPath = 'inset(0 0 100% 0)';
      window.setTimeout(function () {
        live.classList.remove('is-front');
        live.style.clipPath = '';
        live.style.transition = '';
        next.classList.remove('is-enter');
        next.classList.add('is-front');
        next.style.clipPath = '';
        next.style.transition = '';
      }, 460);
    });
  }

  function syncRig(next, prev, dir) {
    var slides = motion.slides || [];
    var slide = slides[next];
    var before = slides[prev];
    if (!motion.rig || !slide) return;
    var chain = slide.getAttribute('data-cbx-chain');
    var was = before && before.getAttribute('data-cbx-chain');
    var linked = !!(chain && was && chain === was && dir && chain !== 'grow');
    if (motion.rigTimer) window.clearTimeout(motion.rigTimer);
    if (!chain || chain === 'grow') {
      motion.rig.classList.remove('is-on', 'is-shift');
      clearRigged();
      return;
    }
    if (linked) {
      var kind = rigKind(slide);
      var frame = motion.rig.classList.contains('is-on')
        ? motion.rig.querySelector(kind === 'mac' ? '.is-mac' : '.is-phone')
        : showRig(before);
      before.classList.add('is-rigged');
      slide.classList.add('is-rigged');
      paintRigScreen(frame, (slide.querySelector('.cbx-device img') || {}).src || '', slide.getAttribute('data-cbx-motion'), dir, slide.getAttribute('data-cbx-fit'));
      return;
    }
    motion.rig.classList.remove('is-on');
    clearRigged();
    motion.rigTimer = window.setTimeout(function () {
      if ((motion.slides[motion.index] || {}).getAttribute && motion.slides[motion.index].getAttribute('data-cbx-chain') === chain) {
        var frame = showRig(slide);
        paintRigScreen(frame, (slide.querySelector('.cbx-device img') || {}).src || '', slide.getAttribute('data-cbx-motion'), 0, slide.getAttribute('data-cbx-fit'));
      }
    }, dir ? 480 : 0);
  }

  function setMorph(index) {
    var slide = (motion.slides || [])[motion.index];
    var morph = slide && slide.querySelector('.cbx-morph');
    if (!morph) return;
    var imgs = morph.querySelectorAll('img');
    var pills = slide.querySelectorAll('[data-cbx-morph-pill]');
    var n = imgs.length;
    var i = ((index % n) + n) % n;
    motion.morphIndex = i;
    Array.prototype.forEach.call(imgs, function (img, n) { img.classList.toggle('is-on', n === i); });
    Array.prototype.forEach.call(pills, function (btn, n) {
      btn.classList.toggle('is-on', n === i);
      btn.setAttribute('aria-current', n === i ? 'true' : 'false');
    });
  }

  function armMorph(on) {
    if (motion.morphTimer) window.clearInterval(motion.morphTimer);
    motion.morphTimer = null;
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    motion.morphTimer = window.setInterval(function () {
      setMorph((motion.morphIndex || 0) + 1);
    }, 2800);
  }

  function installDeck(world) {
    var slides = Array.prototype.slice.call(world.querySelectorAll('.cbx-cover, .cbx-poster'));
    var deck = el('div', 'cbx-deck');
    deck.setAttribute('data-cbx-deck', '');
    var track = el('div', 'cbx-deck__track');
    slides.forEach(function (slide, i) {
      slide.classList.add('cbx-slide');
      slide.setAttribute('data-cbx-slide', String(i));
      if (slide.hasAttribute('data-cbx-story')) slide.setAttribute('data-cbx-curtain', '');
      track.appendChild(slide);
    });
    var curtain = el('div', 'cbx-deck__curtain');
    curtain.setAttribute('aria-hidden', 'true');
    var nav = el('nav', 'cbx-deck__nav');
    nav.setAttribute('aria-label', 'Slides');
    var prev = el('button', 'cbx-deck__prev', '\u2190');
    prev.type = 'button';
    prev.setAttribute('aria-label', 'Previous slide');
    var next = el('button', 'cbx-deck__next', '\u2192');
    next.type = 'button';
    next.setAttribute('aria-label', 'Next slide');
    var hook = el('p', 'cbx-deck__hook');
    var bar = el('span', 'cbx-deck__bar');
    var fill = el('i');
    bar.appendChild(fill);
    nav.appendChild(prev);
    nav.appendChild(hook);
    nav.appendChild(next);
    nav.appendChild(bar);
    deck.appendChild(track);
    deck.appendChild(curtain);
    deck.appendChild(nav);
    loadScene(deck);
    buildRig(deck);
    world.appendChild(deck);
    motion.slides = slides;
    motion.track = track;
    motion.deck = deck;
    motion.now = null;
    motion.fill = fill;
    motion.prevBtn = prev;
    motion.nextBtn = next;
    motion.hook = hook;
    motion.index = 0;
    show(0, 0);
  }

  function show(index, dir) {
    var slides = motion.slides || [];
    var n = slides.length;
    if (!n) return;
    var next = Math.max(0, Math.min(n - 1, index));
    var prev = motion.index || 0;
    if (dir && next === prev) return;
    var enteringCurtain = dir && slides[next].hasAttribute('data-cbx-story') && !slides[prev].hasAttribute('data-cbx-story');
    motion.index = next;
    slides.forEach(function (slide, i) {
      var on = i === next;
      slide.classList.toggle('is-on', on);
      slide.classList.toggle('is-leave', i === prev && i !== next);
      slide.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    syncScene(next, prev, dir);
    syncRig(next, prev, dir);
    motion.track.style.transform = 'translate3d(' + (-next * 100) + '%, 0, 0)';
    armMorph(!!slides[next].querySelector('.cbx-morph'));
    if (motion.now) motion.now.textContent = pad(next + 1);
    if (motion.fill) motion.fill.style.transform = 'scaleX(' + ((next + 1) / n) + ')';
    if (motion.prevBtn) motion.prevBtn.disabled = next === 0;
    if (motion.nextBtn) motion.nextBtn.disabled = next === n - 1;
    if (motion.hook) {
      var line = slides[next].getAttribute('data-cbx-hook') || '';
      motion.hook.textContent = line;
    }
    if (enteringCurtain) {
      motion.deck.classList.remove('is-curtain');
      void motion.deck.offsetWidth;
      motion.deck.classList.add('is-curtain');
    }
    if (motion.onStep) motion.onStep(next);
    if (motion.leaveTimer) window.clearTimeout(motion.leaveTimer);
    motion.leaveTimer = window.setTimeout(function () {
      slides.forEach(function (slide) { slide.classList.remove('is-leave'); });
    }, 500);
  }

  function step(delta) {
    if (motion.lock) return;
    var slides = motion.slides || [];
    var next = (motion.index || 0) + delta;
    if (next < 0 || next >= slides.length) return;
    motion.lock = true;
    show(next, delta);
    window.setTimeout(function () { motion.lock = false; }, 420);
  }

  function unlisten() {
    if (motion.world && motion.onClick) motion.world.removeEventListener('click', motion.onClick);
    if (motion.onKey) window.removeEventListener('keydown', motion.onKey);
    if (motion.onWheel) window.removeEventListener('wheel', motion.onWheel);
    if (motion.world && motion.onTouchStart) motion.world.removeEventListener('touchstart', motion.onTouchStart);
    if (motion.world && motion.onTouchEnd) motion.world.removeEventListener('touchend', motion.onTouchEnd);
  }

  function bind(world, opts) {
    unlisten();
    if (!world) return;
    opts = opts || {};
    motion.world = world;
    motion.onStep = opts.onStep || null;
    syncCloseInk();
    armGlitch(world);
    if (!world.querySelector('[data-cbx-deck]')) installDeck(world);
    else {
      motion.deck = world.querySelector('[data-cbx-deck]');
      motion.track = world.querySelector('.cbx-deck__track');
      motion.slides = Array.prototype.slice.call(world.querySelectorAll('.cbx-slide'));
      motion.now = world.querySelector('.cbx-deck__now');
      motion.fill = world.querySelector('.cbx-deck__bar i');
      motion.prevBtn = world.querySelector('.cbx-deck__prev');
      motion.nextBtn = world.querySelector('.cbx-deck__next');
      motion.hook = world.querySelector('.cbx-deck__hook');
    }
    show(motion.index || 0, 0);
    motion.onClick = function (event) {
      var stamp = event.target.closest && event.target.closest('.cbx-poster__stamp');
      if (stamp && world.contains(stamp)) {
        event.preventDefault();
        var x = window.scrollX;
        var y = window.scrollY;
        var poster = stamp.closest('.cbx-poster');
        var on = poster.classList.toggle('is-shift');
        if (motion.rig && poster.classList.contains('is-rigged')) motion.rig.classList.toggle('is-shift', on);
        poster.classList.remove('is-glitch');
        void poster.offsetWidth;
        poster.classList.add('is-glitch');
        var label = stamp.querySelector('span');
        if (label) label.textContent = on ? 'shift back' : 'tap to shift';
        if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
        requestAnimationFrame(function () {
          if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
        });
        return;
      }
      var pill = event.target.closest && event.target.closest('[data-cbx-morph-pill]');
      if (pill && world.contains(pill)) {
        event.preventDefault();
        setMorph(Number(pill.getAttribute('data-cbx-morph-pill')));
        armMorph(true);
        return;
      }
      if (event.target.closest && event.target.closest('.cbx-deck__prev')) { step(-1); return; }
      if (event.target.closest && event.target.closest('.cbx-deck__next')) { step(1); return; }
      var next = event.target.closest && event.target.closest('[data-cbx-next]');
      if (next && world.contains(next)) window.dispatchEvent(new CustomEvent('cbx-open-next'));
    };
    motion.onKey = function (event) {
      if (!motion.deck) return;
      var tag = event.target && event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      var key = event.key;
      if (key === 'ArrowRight' || key === 'PageDown' || key === ' ') { event.preventDefault(); step(1); }
      else if (key === 'ArrowLeft' || key === 'PageUp') { event.preventDefault(); step(-1); }
      else if (key === 'Home') { event.preventDefault(); if (!motion.lock) { motion.lock = true; show(0, -1); window.setTimeout(function () { motion.lock = false; }, 420); } }
      else if (key === 'End') { event.preventDefault(); if (!motion.lock) { motion.lock = true; show((motion.slides.length || 1) - 1, 1); window.setTimeout(function () { motion.lock = false; }, 420); } }
    };
    motion.wheelAt = 0;
    motion.wheelDelta = 0;
    motion.wheelDir = 0;
    motion.wheelLockUntil = 0;
    motion.onWheel = function (event) {
      if (!motion.deck) return;
      var dx = event.deltaX;
      var dy = event.deltaY;
      if (event.deltaMode === 1) { dx *= 16; dy *= 16; }
      else if (event.deltaMode === 2) { dx *= window.innerWidth; dy *= window.innerHeight; }
      var delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (Math.abs(delta) < 6) return;
      event.preventDefault();
      var now = Date.now();
      var dir = delta > 0 ? 1 : -1;
      var gap = now - (motion.wheelAt || 0);
      var mag = Math.abs(delta);
      var spike = mag > (motion.wheelDelta || 0) * 1.6 && mag > 24;
      var reverse = motion.wheelDir && dir !== motion.wheelDir;
      var fresh = gap >= 140 || spike || reverse;
      motion.wheelAt = now;
      motion.wheelDelta = mag;
      motion.wheelDir = dir;
      if (!fresh || now < (motion.wheelLockUntil || 0)) return;
      motion.wheelLockUntil = now + 650;
      step(dir);
    };
    motion.touchX = null;
    motion.onTouchStart = function (event) {
      motion.touchX = event.changedTouches && event.changedTouches[0] ? event.changedTouches[0].clientX : null;
    };
    motion.onTouchEnd = function (event) {
      if (motion.touchX == null) return;
      var x = event.changedTouches && event.changedTouches[0] ? event.changedTouches[0].clientX : motion.touchX;
      var travel = motion.touchX - x;
      motion.touchX = null;
      if (Math.abs(travel) < 40) return;
      step(travel > 0 ? 1 : -1);
    };
    world.addEventListener('click', motion.onClick);
    window.addEventListener('keydown', motion.onKey);
    window.addEventListener('wheel', motion.onWheel, { passive: false });
    world.addEventListener('touchstart', motion.onTouchStart, { passive: true });
    world.addEventListener('touchend', motion.onTouchEnd, { passive: true });
    if (!motion.onResize) {
      motion.onResize = function () {
        var slide = (motion.slides || [])[motion.index];
        if (!slide || !motion.deck) return;
        var slot = slide.querySelector('.cbx-scene-slot');
        if (slot && motion.scene && motion.scene.classList.contains('is-on')) pinBox(motion.scene, boxOf(slot, motion.deck));
        if (slide.classList.contains('is-rigged')) showRig(slide);
      };
      window.addEventListener('resize', motion.onResize);
    }
    if (window.Cbx300Answers && window.Cbx300Answers.bind) window.Cbx300Answers.bind(world, opts);
    if (window.Cbx300Finish && window.Cbx300Finish.bind) window.Cbx300Finish.bind(world, opts);
  }

  function kill() {
    unlisten();
    if (motion.leaveTimer) window.clearTimeout(motion.leaveTimer);
    if (motion.onResize) window.removeEventListener('resize', motion.onResize);
    motion.onResize = null;
    if (motion.morphTimer) window.clearInterval(motion.morphTimer);
    if (motion.stageTimer) window.clearTimeout(motion.stageTimer);
    if (motion.rigTimer) window.clearTimeout(motion.rigTimer);
    motion.onClick = null;
    motion.onKey = null;
    motion.onWheel = null;
    motion.onTouchStart = null;
    motion.onTouchEnd = null;
    motion.onStep = null;
    motion.world = null;
    motion.deck = null;
    motion.lock = false;
    if (window.Cbx300Answers && window.Cbx300Answers.kill) window.Cbx300Answers.kill();
    if (window.Cbx300Finish && window.Cbx300Finish.kill) window.Cbx300Finish.kill();
  }

  function mount(world) {
    if (!world) return null;
    kill();
    world.innerHTML = '';
    world.classList.add('cbx-world');
    window.Cbx300Poster.reset();
    world.appendChild(buildCover());
    world.appendChild(buildStory());
    if (window.Cbx300Answers && window.Cbx300Answers.build) {
      world.appendChild(window.Cbx300Answers.build());
    }
    if (window.Cbx300Finish && window.Cbx300Finish.build) {
      window.Cbx300Finish.build(world);
    }
    installDeck(world);
    return {
      pageCount: function () {
        return world.querySelectorAll('.cbx-slide').length || 1;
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
