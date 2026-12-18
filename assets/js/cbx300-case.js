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
    sheet.appendChild(head);

    var row = el('div', 'cbx-poster__row');
    if (p.illo) row.appendChild(illo(p.illo, p.alt));
    else row.appendChild(device(p.device, p.src, p.alt));

    var copy = el('div', 'cbx-poster__copy');
    if (p.lead) copy.appendChild(el('p', 'cbx-poster__lead', p.lead));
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
      kicker: 'Her worry, every morning',
      ask: 'Did the client pay\u00a0yet?',
      sub: 'Just her, a laptop, and money coming in.',
      illo: 'assets/img/aisha-growth/illo-d2-1.svg'
    },
    {
      id: 'sole',
      label: 'Shop of two',
      num: '02',
      kicker: 'Her worry, once she hires',
      ask: 'Can I afford her salary this month?',
      sub: 'One hire, one shared account, and salary every month.',
      illo: 'assets/img/aisha-growth/illo-d2-2.svg'
    },
    {
      id: 'mid',
      label: 'Mid-size',
      num: '03',
      kicker: 'Her worry, with a team',
      ask: "Who's waiting on me today?",
      sub: 'Eight people, and most of them need her yes.',
      illo: 'assets/img/aisha-growth/illo-d2-3.svg'
    }
  ];

  var FACTS = [
    { lab: 'Role', text: 'Lead product designer, design system and end-to-end screens' },
    { lab: 'When', text: 'Jan 2026 – present' },
    { lab: 'Scope', text: 'Mobile and web, design system to delivery' }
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
    type.appendChild(el('p', 'cbx-poster__kicker', 'CBX300 · Lisa Charlie'));
    var stages = el('ol', 'cbx-cover__stages');
    BEATS.forEach(function (beat) {
      var item = el('li', 'cbx-cover__stage');
      item.appendChild(el('span', 'cbx-cover__stage-num', beat.num));
      item.appendChild(el('span', 'cbx-cover__stage-name', beat.label));
      stages.appendChild(item);
    });
    type.appendChild(stages);

    var heading = el('h1', 'cbx-cover__heading');
    heading.id = 'cbx-cover-heading';
    heading.appendChild(el('span', 'cbx-cover__line cbx-cover__line--kicker', 'Banking that'));
    heading.appendChild(el('span', 'cbx-cover__line cbx-cover__line--accent', 'Grows with'));
    heading.appendChild(el('span', 'cbx-cover__line cbx-cover__line--word', 'the Business'));
    type.appendChild(heading);

    var facts = el('ul', 'cbx-cover__facts');
    FACTS.forEach(function (fact) {
      var item = el('li');
      item.appendChild(el('b', '', fact.lab));
      item.appendChild(el('span', '', fact.text));
      facts.appendChild(item);
    });
    type.appendChild(facts);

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
        kicker: '02 · ' + beat.kicker,
        ask: beat.ask,
        does: beat.sub,
        illo: beat.illo,
        alt: beat.label,
        mark: beat.label,
        steps: steps.map(function (step, n) {
          return { num: step.num, name: step.name, on: n === i };
        })
      }));
    });
    return frag;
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
        if (label) label.textContent = on ? 'shift back' : 'tap to shift';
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
    window.Cbx300Poster.reset();
    world.appendChild(buildCover());
    world.appendChild(buildStory());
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
