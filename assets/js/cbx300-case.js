/**
 * CBX300 case study — Section 01 cover + Section 02 D2 worry board.
 * Cover: kicker → accent → word. Image overlaps type from the right;
 * type always paints on top of the image.
 * Growth: coffee panel curtains over the parked cover + chrome
 * (--cbx-rise / --panel-flush, same family as landing --rise /
 * --panel-flush / is-projects-in), then one pinned morph:
 * glanceable three-stage rail (kept), worry question + subtext,
 * inline SVG illustration. No clay cast. No product chip.
 * Cream stays calm. Multiverse uses glitch plates on chrome + type.
 * Section 03 (How our bank answers her) mounts after the coffee pin.
 * Later chapters stay hidden stubs until the next design pass.
 * Lisa Charlie is a demo brand. Aisha is a representative example.
 */
window.Cbx300Case = (function () {
  'use strict';

  var META = {
    kicker: 'Banking that',
    accent: 'Grows with',
    word: 'the Business'
  };

  /* D2 worry board. Rail labels stay. Questions replace the old intro. */
  var BEATS = [
    {
      id: 'freelancer',
      label: 'Freelancer',
      num: '01',
      kicker: 'Her worry, every morning',
      ask: 'Did the client pay\u00a0yet?',
      sub: 'Just her, a laptop, and money coming in.',
      illo: 'assets/img/aisha-growth/illo-d2-1.svg',
      crop: true
    },
    {
      id: 'sole',
      label: 'Shop of two',
      num: '02',
      kicker: 'Her worry, once she hires',
      ask: 'Can I afford her salary this month?',
      sub: 'One hire, one shared account, and salary every month.',
      illo: 'assets/img/aisha-growth/illo-d2-2.svg',
      crop: true
    },
    {
      id: 'mid',
      label: 'Mid-size',
      num: '03',
      kicker: 'Her worry, with a team',
      ask: "Who's waiting on me today?",
      sub: 'Eight people, and most of them need her yes.',
      illo: 'assets/img/aisha-growth/illo-d2-3.svg',
      crop: false
    }
  ];

  var SCENE_ILLO = 'assets/img/aisha-growth/illo-d2-scene.svg?v=s10cards';
  /* Aisha and the plant stay at x 0. Lina shifts right so her laptop
     clears the mug; the stage-03 left figure shifts off the plant. */
  var LINA_X = 112;
  var SIDE_L_X = -28;
  /* Docked stages take one step per gesture. ~72px of travel commits
     the next rail, then the lock swallows the rest of that gesture.
     The curtain rise and fall stay scroll-scrubbed, like the landing
     projects curtain. They are not a threshold snap. */
  var STEP_PX = 72;
  var GESTURE_QUIET = 80;
  /* After a docked stage change, swallow the flick tail. A trackpad
     flick keeps delivering deltas for a few hundred milliseconds; those
     must not commit the next stage. A slow roll starts a fresh threshold
     once this cool-down ends. */
  var STEP_LOCK_MS = 40;
  var COOL_MS = 420;
  /* Idle in the curtain band, then ease to the nearer end (cover or 01). */
  var RISE_REST_MS = 220;
  var DOCK_PX = 4;
  /* Docked 01↔02↔03 plays in place. The scroll rail jumps immediately
     so deep links and close stay mapped; the panel itself does not move. */
  var SHIFT_DUR = 0.62;
  var SHIFT_COPY = 28;
  var SHIFT_ILLO = 20;
  var STAGE_TOPS = [
    ['s01', 's01-arrow'],
    ['s02', 's02-lina', 's02-arrows'],
    ['s03', 's03-sides', 's03-row', 's03-bench']
  ];
  var STAGE_BITS = [
    ['s01-inv-015', 's01-inv-014', 's01-inv-012', 's01-arrow', 's01-arrow-head'],
    ['s02-lina', 's02-card-shared', 's02-card-payday', 's02-card-free', 's02-arrows'],
    ['s03-side-l', 's03-side-r', 's03-row', 's03-bench', 's03-card-payroll', 's03-card-supplier', 's03-pill']
  ];

  var motion = {
    triggers: [],
    tween: null,
    riseTween: null,
    riseState: { p: 0 },
    refreshTimers: [],
    normalized: false,
    pin: null,
    stage: null,
    idle: null,
    pulsed: {},
    reduce: false,
    onStep: null,
    stepCtrl: null,
    coverPaused: false
  };

  /* Landing projects curtain is the feel source of truth:
     .scroll-run 200vh => riseMax() ≈ 1 viewport of native scroll,
     then tweenBento lerps visual p (duration 0.7, ease power3.out,
     overwrite true). Mirror that family here. Morph still owns the
     long pin after the sheet is flush-top. */
  var RISE_DUR = 1;
  var RISE_LERP = 0.7;
  /* Stage 01 enter used to overlap the curtain and start 01→02 0.42vh
     after dock (~0.18vh of fully-shown 01). Trackpad inertia from the
     rise then landed on 02. Hold 01 after the pin docks; space each
     stage so one flick cannot skip it. */
  /* One viewport of reading per stage. The crossfade is the short
     transition between them. The pin ends when stage 03's hold ends. */
  var STAGE_HOLD = 1;
  var TRANS_12 = 0.42;
  var TRANS_23 = 0.42;
  var MORPH_VH = STAGE_HOLD * 3 + TRANS_12 + TRANS_23;
  /* Stages 01–02 only. 60 local units inside the 1.16 cast scale is
     ~70px on screen. Legs shorten by the same amount so the feet stay
     planted; stage 03 tweens both back. */
  var FLOOR_DROP = 60;
  var CAST_SCALE = 1.16;
  /* Same root-unit shift the cast scale applies to FLOOR_DROP. The
     floor-shift group, Lina, and the connector ends all use this. */
  var FLOOR_ROOT = FLOOR_DROP * CAST_SCALE;
  var LEG_FULL = 104;
  var LEG_ORIGIN = '300 416';

  function isMultiverse() {
    return document.documentElement.classList.contains('is-multiverse');
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null && text !== '') node.textContent = text;
    return node;
  }

  function shout(tag, className, text, glitch) {
    var node = el(tag, glitch ? className + ' glitch' : className, text);
    node.setAttribute('data-latin', text);
    if (glitch) node.setAttribute('data-text', text);
    return node;
  }

  function cardSrc(project) {
    if (project && project.cardImage) return project.cardImage;
    if (project && project.cover) return project.cover;
    return 'assets/img/work/cin-work-sme.png';
  }

  function pad(n) {
    return String(n).length < 2 ? '0' + n : String(n);
  }

  function viewH() {
    var vv = window.visualViewport;
    if (vv && vv.height) return vv.height;
    return window.innerHeight || 800;
  }

  function paneH() {
    return Math.max(280, Math.round(viewH()));
  }

  function studyChrome() {
    return document.querySelector('.study[data-template="cbx300"] .study__chrome');
  }

  function panelFlushFromRise(rise) {
    if (rise <= 0) return 1;
    if (rise >= 0.05) return 0;
    return 1 - rise / 0.05;
  }

  function growthPane() {
    return motion.pin || document.querySelector('[data-cbx-growth]');
  }

  function applyCbxRise(p) {
    var html = document.documentElement;
    var rise = 1 - Math.max(0, Math.min(1, p));
    var flush = panelFlushFromRise(rise).toFixed(4);
    var pane = growthPane();
    html.style.setProperty('--cbx-rise', rise.toFixed(4));
    /* Write --panel-flush on the coffee pane, not html. Landing already
       owns html --panel-flush for the projects rail (flush 1 after open). */
    if (pane) pane.style.setProperty('--panel-flush', flush);
    html.classList.toggle('is-cbx-growth-in', p > 0.08);
    syncCloseInk();
    syncCoverParticles(rise);
  }

  /* Close ink is a function of the surface behind it: light on the dark
     coffee sheet, dark on cream S03 / hero / anything after the pin. */
  function syncCloseInk() {
    var html = document.documentElement;
    var pin = motion.pin || document.querySelector('[data-cbx-growth]');
    var after = !!(pin && pin.classList.contains('is-after'));
    var growth = html.classList.contains('is-cbx-growth-in');
    var ans = html.classList.contains('is-cbx-ans-pin');
    html.classList.toggle('is-cbx-close-light', growth && !ans && !after);
  }

  /* The constellation canvas sits under the docked curtain. Pause it
     once the sheet covers the viewport, and resume as the sheet falls. */
  function syncCoverParticles(rise) {
    var iris = window.IrisMotion;
    if (!iris || !iris.setCoverPaused) return;
    var onStudy = document.documentElement.classList.contains('is-study-page');
    if (!onStudy) {
      if (motion.coverPaused) {
        motion.coverPaused = false;
        iris.setCoverPaused(false);
      }
      return;
    }
    if (!motion.coverPaused && rise <= 0.03) {
      motion.coverPaused = true;
      iris.setCoverPaused(true);
    } else if (motion.coverPaused && rise >= 0.05) {
      motion.coverPaused = false;
      iris.setCoverPaused(false);
    }
  }

  function tweenCbxRise(next, immediate) {
    var gsap = window.gsap;
    var target = Math.max(0, Math.min(1, next));
    if (immediate || !gsap) {
      if (motion.riseTween && motion.riseTween.kill) motion.riseTween.kill();
      motion.riseTween = null;
      motion.riseState.p = target;
      applyCbxRise(target);
      return;
    }
    motion.riseTween = gsap.to(motion.riseState, {
      p: target,
      duration: RISE_LERP,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: function () { applyCbxRise(motion.riseState.p); },
      onComplete: function () { motion.riseTween = null; }
    });
  }

  function restRise() {
    var html = document.documentElement;
    var pane = growthPane();
    if (motion.riseTween && motion.riseTween.kill) motion.riseTween.kill();
    motion.riseTween = null;
    html.classList.remove('is-cbx-growth-in');
    html.classList.remove('is-cbx-close-light');
    html.style.removeProperty('--cbx-rise');
    if (pane) pane.style.removeProperty('--panel-flush');
    motion.riseState.p = 0;
    motion.coverPaused = false;
    if (window.IrisMotion && window.IrisMotion.setCoverPaused) {
      window.IrisMotion.setCoverPaused(false);
    }
  }

  function restChrome() {
    var chrome = studyChrome();
    var gsap = window.gsap;
    if (!chrome) return;
    chrome.classList.remove('is-away');
    chrome.removeAttribute('aria-hidden');
    if (gsap) {
      gsap.set(chrome, { clearProps: 'opacity,visibility,pointerEvents,transform,y' });
    } else {
      chrome.style.opacity = '';
      chrome.style.visibility = '';
      chrome.style.pointerEvents = '';
      chrome.style.transform = '';
    }
  }

  function coverVariant() {
    var html = document.documentElement;
    var mv = html.classList.contains('is-multiverse');
    var print = mv && html.classList.contains('is-print');
    if (print) return 'light';
    if (mv && html.classList.contains('is-dark')) return 'mvdark';
    if (html.classList.contains('is-dark')) return 'dark';
    return 'light';
  }

  /* Every theme paints the same bare MacBook + iPhone still. The cream
     plate and the dark glow lived in the old posters and in the loops.
     'cbx300-cover-' files stay on disk and are not the cover. */
  function coverPack(v) {
    return {
      src: 'assets/img/cbx300/header-mvdark.png',
      srcset: 'assets/img/cbx300/header-mvdark.png 1x, assets/img/cbx300/header-mvdark@2x.png 2x',
      poster: 'assets/img/cbx300/header-mvdark@2x.jpg',
      webm: 'assets/video/cbx300/header-mvdark.webm',
      mp4: 'assets/video/cbx300/header-mvdark.mp4',
      still: true,
      variant: v
    };
  }

  function coverReduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function fillCoverMedia(media) {
    var v = coverVariant();
    var pack = coverPack(v);
    media.innerHTML = '';
    var shot = el('span', 'work-card__media');
    var img = document.createElement('img');
    img.className = 'work-card__img cbx-cover__poster';
    img.alt = '';
    img.width = 1600;
    img.height = 900;
    img.src = pack.src;
    if (pack.srcset) img.srcset = pack.srcset;
    shot.appendChild(img);
    if (!coverReduced() && !pack.still) {
      var video = document.createElement('video');
      video.className = 'cbx-cover__video';
      video.muted = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.preload = 'metadata';
      video.disablePictureInPicture = true;
      video.setAttribute('disablepictureinpicture', '');
      video.poster = pack.poster;
      video.setAttribute('aria-hidden', 'true');
      var webm = document.createElement('source');
      webm.type = 'video/webm';
      webm.src = pack.webm;
      var mp4 = document.createElement('source');
      mp4.type = 'video/mp4';
      mp4.src = pack.mp4;
      video.appendChild(webm);
      video.appendChild(mp4);
      video.addEventListener('canplay', function () {
        video.classList.add('is-ready');
      });
      shot.appendChild(video);
      var play = video.play();
      if (play && play.catch) play.catch(function () {});
    }
    media.appendChild(shot);
    media._cbxVariant = v;
  }

  function armCover(section) {
    var media = section.querySelector('.cbx-cover__media');
    if (!media) return;
    fillCoverMedia(media);
    var html = document.documentElement;
    var mo = new MutationObserver(function () {
      var next = coverVariant();
      if (next === media._cbxVariant && !coverReduced() === !!media.querySelector('video')) return;
      var video = media.querySelector('video');
      var t = video ? video.currentTime : 0;
      fillCoverMedia(media);
      var again = media.querySelector('video');
      if (again && t) {
        var seek = function () {
          try { again.currentTime = t; } catch (err) {}
          again.removeEventListener('loadedmetadata', seek);
        };
        again.addEventListener('loadedmetadata', seek);
      }
    });
    mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    var io = new IntersectionObserver(function (entries) {
      var video = media.querySelector('video');
      if (!video) return;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var play = video.play();
          if (play && play.catch) play.catch(function () {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0 });
    io.observe(media);
    var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    var onReduce = function () { fillCoverMedia(media); };
    if (mq.addEventListener) mq.addEventListener('change', onReduce);
    else if (mq.addListener) mq.addListener(onReduce);
    motion.coverStop = function () {
      mo.disconnect();
      io.disconnect();
      if (mq.removeEventListener) mq.removeEventListener('change', onReduce);
      else if (mq.removeListener) mq.removeListener(onReduce);
      motion.coverStop = null;
    };
  }

  function buildCover(project) {
    var glitch = isMultiverse();
    var section = el('section', 'cbx-cover');
    section.setAttribute('data-cbx-section', '01');
    section.setAttribute('data-cbx-live', '');
    section.setAttribute('aria-labelledby', 'cbx-cover-heading');

    var inner = el('div', 'cbx-cover__inner');

    var type = el('div', 'hero__type cbx-cover__type');
    var heading = el('h1', 'hero__heading');
    heading.id = 'cbx-cover-heading';
    heading.appendChild(shout('span', 'hero__kicker', META.kicker, glitch));

    var display = el('span', 'hero__display');
    display.appendChild(shout('span', 'hero__accent', META.accent, glitch));
    display.appendChild(shout('span', 'hero__word', META.word, glitch));
    heading.appendChild(display);
    type.appendChild(heading);
    type.appendChild(el('p', 'hero__support cbx-cover__aisha', 'Meet Aisha. Her business grows from just her to a team of eight. Her bank keeps up.'));
    var meta = el('dl', 'cbx-cover__meta');
    [
      ['Role', 'Lead product designer, design system and end-to-end screens'],
      ['When', 'Jan 2026 – present'],
      ['Scope', 'Mobile and web, design system to delivery']
    ].forEach(function (pair) {
      var row = el('div', 'cbx-cover__meta-row');
      row.appendChild(el('dt', 'cbx-cover__meta-lab', pair[0]));
      row.appendChild(el('dd', 'cbx-cover__meta-val', pair[1]));
      meta.appendChild(row);
    });
    type.appendChild(meta);

    var media = el('figure', 'work-card cbx-cover__media');
    media.setAttribute('data-tone', 'cream');
    media.setAttribute('aria-label', 'CBX300 business banking on a laptop and a phone');
    var shot = el('span', 'work-card__media');
    var img = document.createElement('img');
    img.className = 'work-card__img';
    img.alt = '';
    img.width = 1600;
    img.height = 900;
    shot.appendChild(img);
    media.appendChild(shot);

    var stages = el('ol', 'cbx-cover__stages');
    stages.setAttribute('aria-label', 'Aisha grows through three stages');
    [['01', 'Freelancer'], ['02', 'Shop of two'], ['03', 'Mid-size']].forEach(function (pair) {
      var item = el('li', 'cbx-cover__stage');
      item.appendChild(el('span', 'cbx-cover__stage-num', pair[0]));
      item.appendChild(el('span', 'cbx-cover__stage-name', pair[1]));
      stages.appendChild(item);
    });

    type.appendChild(stages);
    var topic = el('p', 'hero__display cbx-cover__topic');
    topic.appendChild(shout('span', 'hero__accent', 'SME', glitch));
    topic.appendChild(shout('span', 'hero__word', 'banking', glitch));
    type.appendChild(topic);
    inner.appendChild(media);
    inner.appendChild(type);
    section.appendChild(inner);
    return section;
  }

  function beatCopy(beat, index, glitch) {
    var beatEl = el('div', 'cbx-growth__beat' + (index === 0 ? ' is-on' : ''));
    beatEl.setAttribute('data-cbx-beat', beat.id);
    beatEl.setAttribute('data-beat-index', String(index));

    var lab = el('p', 'cbx-growth__lab');
    lab.appendChild(el('span', 'cbx-growth__lab-num', beat.num));
    lab.appendChild(el('span', 'cbx-growth__lab-name', beat.kicker));
    beatEl.appendChild(lab);

    var ask = el('h2', 'cbx-growth__ask');
    var quote = el('q', 'cbx-growth__quote');
    var askText = el('span', glitch ? 'cbx-growth__ask-text glitch' : 'cbx-growth__ask-text');
    askText.setAttribute('data-latin', beat.ask);
    if (glitch) askText.setAttribute('data-text', beat.ask);
    var words = beat.ask.split(' ');
    words.forEach(function (part, w) {
      if (w) askText.appendChild(document.createTextNode(' '));
      askText.appendChild(el('span', 'cbx-growth__word', part));
    });
    quote.appendChild(askText);
    ask.appendChild(quote);
    beatEl.appendChild(ask);
    beatEl.appendChild(el('span', 'cbx-growth__rule'));
    beatEl.appendChild(el('p', 'cbx-growth__sub', beat.sub));
    return beatEl;
  }

  function buildRail() {
    var wrap = el('div', 'cbx-growth__rail-wrap');
    var rail = el('ol', 'cbx-growth__rail');
    rail.setAttribute('data-cbx-rail', '');
    rail.setAttribute('aria-label', 'Aisha grows through three stages');
    BEATS.forEach(function (beat, i) {
      var item = el('li', 'cbx-growth__step' + (i === 0 ? ' is-on' : ''));
      item.setAttribute('data-cbx-step', beat.id);
      item.setAttribute('data-step-index', String(i));
      item.appendChild(el('span', 'cbx-growth__step-num', pad(i + 1)));
      item.appendChild(el('span', 'cbx-growth__step-name', beat.label));
      rail.appendChild(item);
    });
    var ink = el('span', 'cbx-growth__rail-ink');
    ink.setAttribute('data-cbx-rail-ink', '');
    wrap.appendChild(rail);
    wrap.appendChild(ink);
    return wrap;
  }

  function illoSlot() {
    var slot = el('div', 'cbx-growth__illo is-on');
    slot.setAttribute('data-cbx-illo', 'scene');
    slot.setAttribute('data-illo-src', SCENE_ILLO);
    slot.setAttribute('data-illo-crop', '1');
    slot.setAttribute('aria-hidden', 'true');
    return slot;
  }

  function tightenIllo(svg, crop) {
    if (!svg) return;
    svg.removeAttribute('width');
    svg.removeAttribute('height');
    /* Fill the card well. Bottom-anchored slice; the viewBox keeps the
       lamp, cards, people, desk and bench inside the widest stage. */
    svg.setAttribute('preserveAspectRatio', crop ? 'xMidYMax slice' : 'xMidYMid slice');
    if (!crop) return;
    svg.setAttribute('viewBox', '-110 -72 860 700');
  }

  function paintIllo(slot, done) {
    var src = slot.getAttribute('data-illo-src');
    var crop = slot.getAttribute('data-illo-crop') === '1';
    var finish = function () {
      if (done) done();
    };
    if (slot.querySelector('svg, img')) {
      finish();
      return;
    };
    if (!src || !window.fetch) {
      finish();
      return;
    }
    window.fetch(src).then(function (res) {
      if (!res.ok) throw new Error('illo ' + src);
      return res.text();
    }).then(function (markup) {
      slot.innerHTML = markup;
      tightenIllo(slot.querySelector('svg'), crop);
      finish();
    }).catch(function () {
      var img = document.createElement('img');
      img.className = 'cbx-growth__illo-img';
      img.alt = '';
      img.src = src;
      slot.appendChild(img);
      finish();
    });
  }

  function fillIllos(root, done) {
    var slots = root ? root.querySelectorAll('[data-cbx-illo]') : [];
    var left = slots.length;
    if (!left) {
      done();
      return;
    }
    Array.prototype.forEach.call(slots, function (slot) {
      paintIllo(slot, function () {
        left -= 1;
        if (left <= 0) done();
      });
    });
  }

  function buildGrowth() {
    var glitch = isMultiverse();
    var section = el('section', 'cbx-growth cbx-ink');
    section.setAttribute('data-cbx-section', '02');
    section.setAttribute('data-cbx-live', '');
    section.setAttribute('data-cbx-growth', '');
    section.setAttribute('data-cbx-live-beat', '0');
    section.setAttribute('aria-label', 'Aisha grows through three worries.');

    var scene = el('div', 'cbx-growth__scene');
    scene.setAttribute('data-cbx-board', '');
    scene.appendChild(buildRail());

    var board = el('div', 'cbx-growth__board');
    var worry = el('div', 'cbx-growth__worry');
    var voice = el('div', 'cbx-growth__voice');
    voice.setAttribute('data-cbx-beats', '');
    BEATS.forEach(function (beat, i) {
      voice.appendChild(beatCopy(beat, i, glitch));
    });
    worry.appendChild(voice);

    var pic = el('div', 'cbx-growth__pic');
    pic.setAttribute('data-cbx-pic', '');
    var picMedia = el('div', 'cbx-growth__pic-media');
    picMedia.appendChild(illoSlot());
    pic.appendChild(picMedia);

    board.appendChild(worry);
    board.appendChild(pic);
    scene.appendChild(board);
    section.appendChild(scene);
    return section;
  }

  function liveText(node) {
    return (node.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function burstSafe(iris, node, reduce) {
    if (!node) return;
    /* Colour plates only. Letter-swap rewrites textContent and was
       leaving foreign glyphs once the page was still. Nested chrome
       (01 / 02) must keep its spans, and so must every other word. */
    if (node.children && node.children.length) {
      node.classList.remove('is-glitching', 'is-slam');
      void node.offsetWidth;
      node.classList.add('is-glitching', 'is-slam');
      window.setTimeout(function () {
        node.classList.remove('is-glitching', 'is-slam');
      }, 720);
      return;
    }
    if (reduce && reduce.matches) return;
    if (iris && iris.armGlitchTarget) {
      var latin = node.getAttribute('data-latin') || (node.textContent || '');
      node.textContent = latin;
    }
    node.classList.remove('is-glitching', 'is-slam');
    void node.offsetWidth;
    node.classList.add('is-glitching', 'is-slam');
    window.setTimeout(function () {
      node.classList.remove('is-glitching', 'is-slam');
      var back = node.getAttribute('data-latin');
      if (back) node.textContent = back;
    }, 720);
  }

  function armGlitch(world, opts) {
    if (!isMultiverse()) return;
    var iris = window.IrisMotion;
    opts = opts || {};
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var nodes = [];
    if (world) {
      Array.prototype.forEach.call(world.querySelectorAll('.glitch'), function (node) {
        nodes.push(node);
      });
    }
    if (opts.chrome !== false) {
      var studyRoot = document.querySelector('.study[data-template="cbx300"]');
      if (studyRoot) {
        Array.prototype.forEach.call(
          studyRoot.querySelectorAll('.study__word, .study__close, .study__count'),
          function (node) { nodes.push(node); }
        );
      }
    }
    nodes.forEach(function (node) {
      var text = liveText(node);
      if (!text) return;
      node.classList.add('glitch');
      node.setAttribute('data-text', text);
      node.setAttribute('data-latin', text);
      if (iris && iris.armGlitchTarget) iris.armGlitchTarget(node, text);
      burstSafe(iris, node, reduce);
      if (node.getAttribute('data-cbx-glitch-hover')) return;
      node.setAttribute('data-cbx-glitch-hover', '1');
      node.addEventListener('mouseenter', function () {
        var next = liveText(node);
        node.setAttribute('data-text', next);
        node.setAttribute('data-latin', next);
        if (iris && iris.armGlitchTarget) iris.armGlitchTarget(node, next);
        burstSafe(iris, node, reduce);
      });
    });
  }

  function clearTimers() {
    motion.refreshTimers.forEach(function (id) { window.clearTimeout(id); });
    motion.refreshTimers = [];
  }

  function morphNodes(root) {
    if (!root || !root.querySelectorAll) return [];
    return Array.prototype.slice.call(
      root.querySelectorAll('[data-cbx-beat], [data-cbx-illo]')
    );
  }

  function layer(root, name) {
    return root ? root.querySelector('[data-cbx-layer="' + name + '"]') : null;
  }

  function seatConnectors(root, dy) {
    var drop = +dy || 0;
    function yAt(y) {
      return Math.round((y - drop) * 10) / 10;
    }
    var arrowD = 'M470 ' + yAt(176) + ' C 450 ' + yAt(240) + ', 410 290, 362 328';
    var arrow = layer(root, 's01-arrow');
    var line = arrow && arrow.querySelector('path[mask]');
    var draw = layer(root, 's01-arrow-draw');
    if (line) line.setAttribute('d', arrowD);
    if (draw) draw.setAttribute('d', arrowD);
  }

  function posePersist(root, beatIndex) {
    var gsap = window.gsap;
    if (!gsap || !root) return;
    var shift = layer(root, 'floor-shift');
    var aisha = layer(root, 'aisha');
    var plant = layer(root, 'plant');
    var legs = layer(root, 'desk-legs');
    var lina = layer(root, 's02-lina');
    var sideL = layer(root, 's03-side-l');
    var dropped = (beatIndex || 0) < 2;
    var dy = dropped ? FLOOR_ROOT : 0;
    var legScale = dropped ? (LEG_FULL - FLOOR_DROP) / LEG_FULL : 1;
    if (shift) gsap.set(shift, { y: dy });
    seatConnectors(root, dy);
    if (legs) gsap.set(legs, { scaleY: legScale, svgOrigin: LEG_ORIGIN });
    if (aisha) gsap.set(aisha, { x: 0 });
    if (plant) gsap.set(plant, { x: 0 });
    if (lina) gsap.set(lina, { x: LINA_X });
    if (sideL) gsap.set(sideL, { x: SIDE_L_X });
  }

  function setRailInk(root, morphP) {
    var gsap = window.gsap;
    var ink = root && root.querySelector('[data-cbx-rail-ink]');
    if (!gsap || !ink) return;
    var t = Math.max(0, Math.min(1, morphP)) * MORPH_VH;
    var p0 = STAGE_HOLD * 0.5;
    var p1 = STAGE_HOLD + TRANS_12 + STAGE_HOLD * 0.5;
    var p2 = STAGE_HOLD + TRANS_12 + STAGE_HOLD + TRANS_23 + STAGE_HOLD * 0.5;
    var railT = 0;
    if (t <= p0) railT = 0;
    else if (t <= p1) railT = (t - p0) / Math.max(0.0001, p1 - p0);
    else if (t <= p2) railT = 1 + (t - p1) / Math.max(0.0001, p2 - p1);
    else railT = 2;
    gsap.set(ink, { xPercent: railT * 100 });
  }

  function copyBits(beatEl) {
    if (!beatEl) return [];
    return Array.prototype.slice.call(
      beatEl.querySelectorAll('.cbx-growth__lab, .cbx-growth__word, .cbx-growth__rule, .cbx-growth__sub')
    );
  }

  function addCopyEnter(tl, beatEl, at) {
    if (!beatEl) return;
    var lab = beatEl.querySelector('.cbx-growth__lab');
    var words = beatEl.querySelectorAll('.cbx-growth__word');
    var rule = beatEl.querySelector('.cbx-growth__rule');
    var sub = beatEl.querySelector('.cbx-growth__sub');
    if (lab) {
      tl.fromTo(lab, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.16, ease: 'power3.out' }, at);
    }
    if (words.length) {
      tl.fromTo(words, { opacity: 0, y: 14 }, {
        opacity: 1,
        y: 0,
        duration: 0.26,
        stagger: 0.04,
        ease: 'power3.out'
      }, at + 0.05);
    }
    var ruleAt = at + 0.22;
    if (rule) {
      tl.fromTo(rule, { scaleX: 0 }, {
        scaleX: 1,
        duration: 0.2,
        ease: 'power3.out',
        transformOrigin: '0% 50%'
      }, ruleAt);
    }
    if (sub) {
      tl.fromTo(sub, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power3.out' }, ruleAt + 0.1);
    }
  }

  function addCopyLeave(tl, beatEl, at) {
    var bits = copyBits(beatEl);
    if (!bits.length) return;
    tl.to(bits, { opacity: 0, y: -8, duration: 0.2, stagger: 0.015, ease: 'power3.in' }, at);
  }

  function dropIn(tl, node, at, rot) {
    if (!node) return;
    tl.fromTo(node,
      { y: -24, rotation: rot || 7, opacity: 0 },
      { y: 0, rotation: 0, opacity: 1, duration: 0.26, ease: 'power3.out' },
      at
    );
  }

  function floatOut(tl, node, at, dx) {
    if (!node) return;
    tl.to(node, { y: -16, x: dx || 0, opacity: 0, duration: 0.24, ease: 'power3.in' }, at);
  }

  function killIdle() {
    var gsap = window.gsap;
    (motion.idle || []).forEach(function (tw) {
      if (tw && tw.kill) tw.kill();
    });
    motion.idle = [];
    motion.pulsed = {};
    if (gsap && motion.pin) {
      Array.prototype.forEach.call(motion.pin.querySelectorAll('[data-cbx-idle]'), function (node) {
        gsap.set(node, { y: 0, rotation: 0 });
      });
    }
  }

  function armIdle(root) {
    var gsap = window.gsap;
    killIdle();
    if (!gsap || !root || motion.reduce) return;
    var tweens = [];
    var lamp = root.querySelector('[data-cbx-idle="lamp"]');
    if (lamp) {
      gsap.set(lamp, { transformOrigin: '50% 0%', svgOrigin: '300 -64' });
      tweens.push(gsap.to(lamp, {
        rotation: 2,
        duration: 1.9,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        paused: true
      }));
    }
    var steamA = layer(root, 'steam-a');
    var steamB = layer(root, 'steam-b');
    if (steamA) {
      tweens.push(gsap.fromTo(steamA, { y: 0, opacity: 0.95 }, {
        y: -4,
        opacity: 0.55,
        duration: 2.2,
        ease: 'sine.out',
        repeat: -1,
        paused: true
      }));
    }
    if (steamB) {
      tweens.push(gsap.fromTo(steamB, { y: 0, opacity: 0.85 }, {
        y: -5,
        opacity: 0.5,
        duration: 2.5,
        delay: 0.35,
        ease: 'sine.out',
        repeat: -1,
        paused: true
      }));
    }
    Array.prototype.forEach.call(root.querySelectorAll('[data-cbx-idle="card"]'), function (card, i) {
      tweens.push(gsap.to(card, {
        y: 3.5,
        duration: 2.4 + (i % 3) * 0.15,
        delay: i * 0.08,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        paused: true
      }));
    });
    motion.idle = tweens;
  }

  function setIdlePlaying(on) {
    (motion.idle || []).forEach(function (tw) {
      if (!tw) return;
      if (on) tw.play();
      else tw.pause();
    });
  }

  function pulseOnce(key, node) {
    var gsap = window.gsap;
    if (!gsap || !node || motion.reduce) return;
    if (motion.pulsed[key]) return;
    motion.pulsed[key] = true;
    gsap.fromTo(node, { scale: 1 }, {
      scale: 1.06,
      duration: 0.32,
      yoyo: true,
      repeat: 1,
      ease: 'sine.inOut',
      transformOrigin: '50% 50%'
    });
  }

  function resetPulse(key, node) {
    if (!motion.pulsed[key]) return;
    motion.pulsed[key] = false;
    if (node && window.gsap) window.gsap.set(node, { scale: 1 });
  }

  function wireScene(tl, pin) {
    var aisha = layer(pin, 'aisha');
    var desk = layer(pin, 'desk');
    var mug = layer(pin, 'mug');
    var plant = layer(pin, 'plant');
    var lampNode = layer(pin, 'lamp');
    var beats = pin.querySelectorAll('[data-cbx-beat]');
    var inv015 = layer(pin, 's01-inv-015');
    var inv014 = layer(pin, 's01-inv-014');
    var inv012 = layer(pin, 's01-inv-012');
    var arrow = layer(pin, 's01-arrow');
    var draw = layer(pin, 's01-arrow-draw');
    var head = layer(pin, 's01-arrow-head');
    var lina = layer(pin, 's02-lina');
    var s02arrows = layer(pin, 's02-arrows');
    var shared = layer(pin, 's02-card-shared');
    var payday = layer(pin, 's02-card-payday');
    var freeAfter = layer(pin, 's02-card-free');
    var sideL = layer(pin, 's03-side-l');
    var sideR = layer(pin, 's03-side-r');
    var row = layer(pin, 's03-row');
    var bench = layer(pin, 's03-bench');
    var payroll = layer(pin, 's03-card-payroll');
    var supplier = layer(pin, 's03-card-supplier');
    var pill = layer(pin, 's03-pill');
    var legs = layer(pin, 'desk-legs');
    var shift = layer(pin, 'floor-shift');
    var floor = [aisha, desk, mug, plant].filter(Boolean);
    var enter01 = Math.max(0, RISE_DUR - 0.86);
    var t12 = RISE_DUR + STAGE_HOLD;
    var t23 = t12 + TRANS_12 + STAGE_HOLD;
    var legShort = (LEG_FULL - FLOOR_DROP) / LEG_FULL;

    if (legs) tl.set(legs, { scaleY: legShort, svgOrigin: LEG_ORIGIN }, 0);
    if (shift) {
      tl.set(shift, { y: FLOOR_ROOT }, 0);
      tl.fromTo(shift, { y: FLOOR_ROOT + 16 * CAST_SCALE }, {
        y: FLOOR_ROOT,
        duration: 0.28,
        ease: 'power3.out'
      }, enter01);
    }
    if (floor.length) {
      tl.fromTo(floor, { opacity: 0 }, {
        opacity: 1,
        duration: 0.28,
        stagger: 0.04,
        ease: 'power3.out'
      }, enter01);
    }
    if (lampNode) {
      tl.fromTo(lampNode, { opacity: 0, y: 16 }, {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: 'power3.out'
      }, enter01);
    }
    addCopyEnter(tl, beats[0], enter01);
    dropIn(tl, inv015, enter01 + 0.22, -8);
    dropIn(tl, inv014, enter01 + 0.3, 7);
    dropIn(tl, inv012, enter01 + 0.38, -5);
    if (draw) {
      tl.fromTo(draw, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.36, ease: 'none' }, enter01 + 0.48);
    }
    if (head) {
      tl.fromTo(head, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'power3.out' }, enter01 + 0.72);
    }

    addCopyLeave(tl, beats[0], t12);
    addCopyEnter(tl, beats[1], t12 + 0.08);
    floatOut(tl, inv015, t12, -12);
    floatOut(tl, inv014, t12 + 0.04, 14);
    floatOut(tl, inv012, t12 + 0.08, 18);
    if (arrow) floatOut(tl, arrow, t12, 0);
    if (lina) {
      tl.fromTo(lina,
        { x: LINA_X + 48, opacity: 0 },
        { x: LINA_X, opacity: 1, duration: 0.4, ease: 'power3.out' },
        t12 + 0.12
      );
    }
    dropIn(tl, shared, t12 + 0.22, -4);
    dropIn(tl, payday, t12 + 0.3, -7);
    dropIn(tl, freeAfter, t12 + 0.38, 6);
    if (s02arrows) {
      tl.fromTo(s02arrows, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power3.out' }, t12 + 0.4);
    }

    addCopyLeave(tl, beats[1], t23);
    addCopyEnter(tl, beats[2], t23 + 0.1);
    if (shift) {
      tl.to(shift, { y: 0, duration: 0.42, ease: 'power3.out' }, t23);
    }
    if (legs) {
      tl.to(legs, { scaleY: 1, svgOrigin: LEG_ORIGIN, duration: 0.42, ease: 'power3.out' }, t23);
    }
    floatOut(tl, lina, t23, LINA_X);
    floatOut(tl, shared, t23, 0);
    floatOut(tl, payday, t23 + 0.04, -12);
    floatOut(tl, freeAfter, t23 + 0.08, 12);
    if (s02arrows) floatOut(tl, s02arrows, t23, 0);
    if (sideL) {
      tl.fromTo(sideL,
        { x: SIDE_L_X, y: 22, opacity: 0 },
        { x: SIDE_L_X, y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' },
        t23 + 0.16
      );
    }
    if (sideR) {
      tl.fromTo(sideR, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' }, t23 + 0.32);
    }
    if (row) {
      tl.fromTo(row, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: 'power3.out' }, t23 + 0.34);
    }
    if (bench) {
      tl.fromTo(bench, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power3.out' }, t23 + 0.38);
    }
    dropIn(tl, payroll, t23 + 0.52, -7);
    dropIn(tl, supplier, t23 + 0.6, 6);
    if (pill) {
      tl.fromTo(pill, { opacity: 0, scale: 0.88 }, {
        opacity: 1,
        scale: 1,
        duration: 0.22,
        ease: 'power3.out'
      }, t23 + 0.74);
    }
    var shiftNow = shift && window.gsap ? window.gsap.getProperty(shift, 'y') : FLOOR_ROOT;
    seatConnectors(pin, shiftNow == null ? FLOOR_ROOT : shiftNow);
  }

  function tickMorph(pin, morphP, riseTarget, self) {
    applyBeat(pin, beatIndexFromProgress(morphP));
    if (!pin.classList.contains('is-shifting')) {
      var settled = stageCenterIndex(morphP);
      if (settled >= 0) poseSettledBeat(pin, settled);
    }
    if (motion.reduce) {
      posePersist(pin, beatIndexFromProgress(morphP));
    } else {
      setRailInk(pin, morphP);
      var morphT = morphP * MORPH_VH;
      if (morphT < STAGE_HOLD && riseTarget >= 0.95) pulseOnce('late', layer(pin, 's01-late'));
      else resetPulse('late', layer(pin, 's01-late'));
      if (morphT >= STAGE_HOLD + TRANS_12 + STAGE_HOLD + TRANS_23) pulseOnce('pill', layer(pin, 's03-pill'));
      else resetPulse('pill', layer(pin, 's03-pill'));
      var shift = layer(pin, 'floor-shift');
      var shiftY = shift && window.gsap ? window.gsap.getProperty(shift, 'y') : 0;
      seatConnectors(pin, shiftY);
    }
    setIdlePlaying(!!(self && self.isActive) && riseTarget >= 0.92 && !motion.reduce);
  }

  function releaseGrowth(pin, on) {
    if (!pin) return;
    /* z-index only. Do not change layout or rebuild the pin —
       that reflowed the pin end and trapped wheel-up at the last stage. */
    if (on) pin.classList.add('is-after');
    else pin.classList.remove('is-after');
    syncCloseInk();
    syncHandoff();
  }

  /* S02 stays fixed and S03 scrolls over it for a full viewport.
     Once S03 has entered, shift its stage up to the window so a rest
     shows only S03. The coffee sheet stays in place underneath. */
  function syncHandoff() {
    var ans = document.querySelector('[data-cbx-answers]');
    var growth = growthPane();
    if (!ans || !growth) return;
    var html = document.documentElement;
    var pinned = html.classList.contains('is-cbx-ans-pin');
    if (!pinned) pinned = window.getComputedStyle(ans).position === 'fixed';
    if (pinned || !growth.classList.contains('is-after')) {
      ans.classList.remove('is-handoff');
      ans.style.removeProperty('--handoff-shift');
      return;
    }
    var top = ans.getBoundingClientRect().top;
    var vh = viewH();
    if (top < vh && top > 2) {
      ans.classList.add('is-handoff');
      ans.style.setProperty('--handoff-shift', (-top).toFixed(1) + 'px');
      return;
    }
    ans.classList.remove('is-handoff');
    ans.style.removeProperty('--handoff-shift');
  }

  function kill() {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    if (motion.coverStop) motion.coverStop();
    if (window.Cbx300Answers && window.Cbx300Answers.kill) window.Cbx300Answers.kill();
    if (window.Cbx300Finish && window.Cbx300Finish.kill) window.Cbx300Finish.kill();
    if (motion.themeOn) {
      document.removeEventListener('click', motion.themeOn);
      motion.themeOn = null;
    }
    unbindStageStep();
    clearTimers();
    killIdle();
    if (motion.tween && motion.tween.scrollTrigger && motion.tween.scrollTrigger.kill) {
      motion.tween.scrollTrigger.kill();
    }
    if (motion.tween && motion.tween.kill) motion.tween.kill();
    motion.tween = null;
    motion.triggers.forEach(function (t) {
      if (t && t.kill) t.kill();
    });
    motion.triggers = [];
    restChrome();
    restRise();
    if (motion.stage) {
      motion.stage.style.height = '';
    }
    motion.stage = null;
    if (motion.pin) {
      motion.pin.classList.remove('is-static', 'is-cinematic', 'is-reduce', 'is-after');
      motion.pin.style.height = '';
      if (gsap) {
        morphNodes(motion.pin).forEach(function (node) {
          gsap.set(node, { clearProps: 'opacity,visibility,transform,y,filter' });
        });
        Array.prototype.forEach.call(
          motion.pin.querySelectorAll('[data-cbx-layer], [data-cbx-idle], .cbx-growth__word, .cbx-growth__rule, .cbx-growth__sub, .cbx-growth__lab, [data-cbx-rail-ink]'),
          function (node) {
            gsap.set(node, { clearProps: 'opacity,visibility,transform,x,y,rotation,scale,strokeDashoffset' });
          }
        );
      }
      applyBeat(motion.pin, 0);
    }
    motion.pin = null;
    motion.reduce = false;
    if (motion.normalized && ScrollTrigger && ScrollTrigger.normalizeScroll) {
      ScrollTrigger.normalizeScroll(false);
      motion.normalized = false;
    }
  }

  function watchSteps(cover, pin, onStep) {
    var ScrollTrigger = window.ScrollTrigger;
    if (!ScrollTrigger) return;
    if (cover) {
      motion.triggers.push(ScrollTrigger.create({
        trigger: cover,
        start: 'top 70%',
        end: 'bottom 45%',
        onToggle: function (self) {
          if (self.isActive && onStep) onStep(0);
        }
      }));
    }
    if (pin) {
      motion.triggers.push(ScrollTrigger.create({
        trigger: pin,
        start: 'top 70%',
        end: 'bottom 25%',
        onToggle: function (self) {
          if (self.isActive && onStep) onStep(1);
        }
      }));
    }
  }

  function sizePane(stage) {
    if (!stage) return paneH();
    var h = paneH();
    var narrow = window.matchMedia && window.matchMedia('(max-width: 720px)').matches;
    if (!narrow) {
      stage.style.height = h + 'px';
      return h;
    }
    var cover = stage.querySelector('.cbx-cover');
    stage.style.height = 'auto';
    stage.style.minHeight = h + 'px';
    stage.style.overflow = 'visible';
    if (cover) {
      cover.style.position = 'relative';
      cover.style.height = 'auto';
      cover.style.minHeight = h + 'px';
    }
    var need = Math.max(h, stage.scrollHeight);
    stage.style.height = need + 'px';
    return h;
  }

  function beatIndexFromProgress(progress) {
    var n = BEATS.length;
    if (n <= 1) return 0;
    if (progress >= 1) return n - 1;
    var equal = Math.min(n - 1, Math.max(0, Math.floor(progress * n)));
    var t = Math.max(0, progress) * MORPH_VH;
    if (t < STAGE_HOLD + TRANS_12 * 0.5) return 0;
    if (t < STAGE_HOLD + TRANS_12 + STAGE_HOLD + TRANS_23 * 0.5) return 1;
    return equal;
  }

  function pinSnapProgress(index) {
    var total = RISE_DUR + MORPH_VH;
    var t = RISE_DUR + STAGE_HOLD * 0.5;
    if (index === 1) t = RISE_DUR + STAGE_HOLD + TRANS_12 + STAGE_HOLD * 0.5;
    else if (index >= 2) t = RISE_DUR + STAGE_HOLD + TRANS_12 + STAGE_HOLD + TRANS_23 + STAGE_HOLD * 0.5;
    return t / total;
  }

  function stageStops(st) {
    var start = st.start;
    var span = Math.max(1, st.end - st.start);
    return [
      start,
      start + pinSnapProgress(0) * span,
      start + pinSnapProgress(1) * span,
      start + pinSnapProgress(2) * span,
      st.end
    ];
  }

  function dockScrollY(st) {
    var span = Math.max(1, st.end - st.start);
    return st.start + span * (RISE_DUR / (RISE_DUR + MORPH_VH));
  }

  function railStops(st) {
    var all = stageStops(st);
    return [all[1], all[2], all[3]];
  }

  function nearestRailIndex(y, rails) {
    var best = 0;
    var bestD = Math.abs(y - rails[0]);
    var i;
    for (i = 1; i < rails.length; i += 1) {
      var d = Math.abs(y - rails[i]);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    if (y > rails[2] + 24) return 3;
    return best;
  }

  function sectionStepFromY(y, st) {
    if (!st) return 0;
    var span = Math.max(1, st.end - st.start);
    var risePx = span * (RISE_DUR / (RISE_DUR + MORPH_VH));
    return y > st.start + risePx * 0.92 ? 1 : 0;
  }

  function publishSectionStep() {
    if (!motion.onStep) return;
    var st = motion.tween && motion.tween.scrollTrigger;
    if (!st) return;
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    motion.onStep(sectionStepFromY(y, st));
  }

  function stageNodes(pin, index, table) {
    var names = table[index] || [];
    var out = [];
    var i;
    for (i = 0; i < names.length; i += 1) {
      var node = layer(pin, names[i]);
      if (node) out.push(node);
    }
    return out;
  }

  function bitX(name) {
    if (name === 's02-lina') return LINA_X;
    if (name === 's03-side-l') return SIDE_L_X;
    return 0;
  }

  function showStageBits(pin, index) {
    var gsap = window.gsap;
    var bits = stageNodes(pin, index, STAGE_BITS);
    if (!gsap || !bits.length) return;
    gsap.set(bits, { opacity: 1, y: 0, rotation: 0, scale: 1 });
    bits.forEach(function (node) {
      gsap.set(node, { x: bitX(node.getAttribute('data-cbx-layer')) });
    });
    if (index === 0) {
      var draw = layer(pin, 's01-arrow-draw');
      if (draw) gsap.set(draw, { strokeDashoffset: 0 });
    }
  }

  function copyNodes(beatEl) {
    var empty = { lab: null, words: [], rule: null, sub: null, all: [] };
    if (!beatEl) return empty;
    var lab = beatEl.querySelector('.cbx-growth__lab');
    var words = Array.prototype.slice.call(beatEl.querySelectorAll('.cbx-growth__word'));
    var rule = beatEl.querySelector('.cbx-growth__rule');
    var sub = beatEl.querySelector('.cbx-growth__sub');
    return {
      lab: lab,
      words: words,
      rule: rule,
      sub: sub,
      all: [lab].concat(words, [rule, sub]).filter(Boolean)
    };
  }

  function clearShiftGroups(pin) {
    var gsap = window.gsap;
    if (!gsap || !pin) return;
    var tops = [];
    var i;
    for (i = 0; i < STAGE_TOPS.length; i += 1) tops = tops.concat(stageNodes(pin, i, STAGE_TOPS));
    if (tops.length) gsap.set(tops, { clearProps: 'opacity,transform,x,y,scale,rotation' });
  }

  function clearShiftText(nodes) {
    var gsap = window.gsap;
    if (!gsap || !nodes || !nodes.length) return;
    /* Only the copy this shift moved. A rule on a stage that did not
       move keeps scaleX; clearing that one draws a full-width divider. */
    var flat = [];
    var i;
    for (i = 0; i < nodes.length; i += 1) {
      if (nodes[i]) flat.push(nodes[i]);
    }
    if (flat.length) gsap.set(flat, { clearProps: 'transform,will-change' });
  }

  function poseSettledBeat(pin, index) {
    var gsap = window.gsap;
    if (!gsap || !pin || index < 0) return;
    var beats = pin.querySelectorAll('[data-cbx-beat]');
    Array.prototype.forEach.call(beats, function (beat, i) {
      var bits = copyBits(beat);
      if (bits.length) gsap.set(bits, { opacity: i === index ? 1 : 0, y: 0 });
      var rule = beat.querySelector('.cbx-growth__rule');
      if (rule) gsap.set(rule, { scaleX: i === index ? 1 : 0, opacity: i === index ? 1 : 0 });
      gsap.set(beat, { opacity: i === index ? 1 : 0 });
    });
    var s;
    for (s = 0; s < STAGE_TOPS.length; s += 1) {
      var tops = stageNodes(pin, s, STAGE_TOPS);
      if (tops.length) gsap.set(tops, { opacity: s === index ? 1 : 0, y: 0 });
    }
    for (s = 0; s < STAGE_BITS.length; s += 1) {
      var cards = stageNodes(pin, s, STAGE_BITS);
      if (cards.length) gsap.set(cards, { opacity: s === index ? 1 : 0, y: 0 });
    }
    showStageBits(pin, index);
    posePersist(pin, index);
    var ink = pin.querySelector('[data-cbx-rail-ink]');
    if (ink) gsap.set(ink, { xPercent: index * 100 });
    applyBeat(pin, index);
  }

  function stageCenterIndex(morphP) {
    var t = Math.max(0, morphP) * MORPH_VH;
    var centers = [
      STAGE_HOLD * 0.5,
      STAGE_HOLD + TRANS_12 + STAGE_HOLD * 0.5,
      STAGE_HOLD + TRANS_12 + STAGE_HOLD + TRANS_23 + STAGE_HOLD * 0.5
    ];
    var i;
    for (i = 0; i < centers.length; i += 1) {
      if (Math.abs(t - centers[i]) <= 0.05) return i;
    }
    if (morphP >= 1) return centers.length - 1;
    return -1;
  }

  function syncScrubPose() {
    var tl = motion.tween;
    var pin = motion.pin;
    if (!tl || !tl.render || !pin) return;
    /* Force the resting chapter. Rewinding future tweens to time 0
       painted the next chapter's words on top of the settled tab. */
    tl.render(tl.time(), true, true);
    var dur = tl.duration() || 1;
    var morphStart = RISE_DUR / dur;
    var morphP = 0;
    if (tl.progress() > morphStart) {
      morphP = (tl.progress() - morphStart) / Math.max(0.0001, 1 - morphStart);
    }
    poseSettledBeat(pin, beatIndexFromProgress(morphP));
  }

  function resumeIdle() {
    var st = motion.tween && motion.tween.scrollTrigger;
    var rise = motion.riseState ? motion.riseState.p : 0;
    setIdlePlaying(!!(st && st.isActive) && rise >= 0.92 && !motion.reduce);
  }

  function unbindStageStep() {
    var ctrl = motion.stepCtrl;
    if (!ctrl) return;
    if (ctrl.timer) window.clearTimeout(ctrl.timer);
    if (ctrl.restTimer) window.clearTimeout(ctrl.restTimer);
    if (ctrl.unlockTimer) window.clearTimeout(ctrl.unlockTimer);
    if (ctrl.sealTimer) window.clearTimeout(ctrl.sealTimer);
    if (ctrl.tween && ctrl.tween.kill) ctrl.tween.kill();
    if (motion.pin) motion.pin.classList.remove('is-shifting');
    window.removeEventListener('wheel', ctrl.onWheel, true);
    window.removeEventListener('keydown', ctrl.onKey, true);
    window.removeEventListener('touchstart', ctrl.onTouchStart, true);
    window.removeEventListener('touchmove', ctrl.onTouchMove, true);
    window.removeEventListener('touchend', ctrl.onTouchEnd, true);
    window.removeEventListener('touchcancel', ctrl.onTouchEnd, true);
    window.removeEventListener('scroll', ctrl.onScroll);
    motion.stepCtrl = null;
  }

  function bindStageStep() {
    unbindStageStep();
    var ctrl = {
      active: false,
      kind: 'rise',
      origin: 0,
      originY: 0,
      settled: 0,
      park: null,
      travel: 0,
      timer: 0,
      restTimer: 0,
      unlockTimer: 0,
      tween: null,
      pendingDir: 0,
      committed: false,
      locked: false,
      lastInput: 0,
      touchY: 0,
      touchOn: false,
      riseHold: false,
      sealed: false,
      sealTimer: 0,
      seenY: 0
    };

    /* The gesture that lands on chapter 03, including a long trackpad
       tail, cannot leave the pin. A later gesture, after the wheel has
       gone quiet, may. */
    function armSeal() {
      if (ctrl.sealTimer) window.clearTimeout(ctrl.sealTimer);
      /* Longer than GESTURE_QUIET. A slowing trackpad tail gaps past
         80ms, and that gap was being read as a new gesture off 03. */
      ctrl.sealTimer = window.setTimeout(function () {
        ctrl.sealTimer = 0;
        if (!ctrl.sealed) return;
        if (ctrl.locked || ctrl.tween || (ctrl.coolUntil && Date.now() < ctrl.coolUntil)) {
          armSeal();
          return;
        }
        ctrl.sealed = false;
      }, 200);
    }

    function sealArrival() {
      ctrl.sealed = true;
      armSeal();
    }

    function clearSeal() {
      ctrl.sealed = false;
      if (ctrl.sealTimer) window.clearTimeout(ctrl.sealTimer);
      ctrl.sealTimer = 0;
    }

    function releasePastPin() {
      var st = pinTrigger();
      clearSeal();
      if (!st) return;
      animateTo(st.end + 8);
    }

    function pinTrigger() {
      return motion.tween && motion.tween.scrollTrigger;
    }

    function yNow() {
      return window.scrollY || document.documentElement.scrollTop || 0;
    }

    function killTween() {
      var tw = ctrl.tween;
      ctrl.tween = null;
      ctrl.pendingDir = 0;
      if (tw && tw.kill) tw.kill();
      var pin = motion.pin;
      var shifting = pin && pin.classList.contains('is-shifting');
      if (pin) pin.classList.remove('is-shifting');
      if (!shifting) return;
      clearShiftGroups(pin);
      syncScrubPose();
      resumeIdle();
    }

    function noteInput() {
      ctrl.lastInput = Date.now();
    }

    function clearIdleTimers() {
      if (ctrl.timer) window.clearTimeout(ctrl.timer);
      if (ctrl.restTimer) window.clearTimeout(ctrl.restTimer);
      ctrl.timer = 0;
      ctrl.restTimer = 0;
    }

    function armUnlock() {
      if (ctrl.unlockTimer) window.clearTimeout(ctrl.unlockTimer);
      var quiet = Date.now() - (ctrl.lastInput || 0);
      var wait = Math.max(0, STEP_LOCK_MS - quiet);
      ctrl.unlockTimer = window.setTimeout(tryUnlock, wait);
    }

    function tryUnlock() {
      ctrl.unlockTimer = 0;
      if (!ctrl.locked) return;
      if (ctrl.tween) return;
      var quiet = Date.now() - (ctrl.lastInput || 0);
      if (quiet < STEP_LOCK_MS) {
        ctrl.unlockTimer = window.setTimeout(tryUnlock, STEP_LOCK_MS - quiet);
        return;
      }
      ctrl.locked = false;
      ctrl.travel = 0;
      ctrl.active = false;
      ctrl.committed = false;
    }

    function lockStep() {
      ctrl.locked = true;
      ctrl.lockAt = Date.now();
      ctrl.travel = 0;
      ctrl.travelT0 = 0;
      ctrl.active = true;
      ctrl.committed = true;
      clearIdleTimers();
    }

    function animateTo(y) {
      killTween();
      lockStep();
      ctrl.park = y;
      var gsap = window.gsap;
      if (!gsap) {
        window.scrollTo(0, y);
        publishSectionStep();
        armUnlock();
        return;
      }
      var proxy = { y: yNow() };
      ctrl.tween = gsap.to(proxy, {
        y: y,
        duration: 0.26,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: function () { window.scrollTo(0, proxy.y); },
        onComplete: function () {
          ctrl.tween = null;
          window.scrollTo(0, y);
          publishSectionStep();
          ctrl.coolUntil = Date.now() + COOL_MS;
          ctrl.locked = false;
          ctrl.travel = 0;
          ctrl.travelT0 = 0;
          ctrl.active = false;
          ctrl.committed = false;
        }
      });
    }

    function easeTo(y, opts) {
      opts = opts || {};
      killTween();
      if (ctrl.restTimer) window.clearTimeout(ctrl.restTimer);
      ctrl.restTimer = 0;
      ctrl.park = y;
      ctrl.kind = 'rise';
      var gsap = window.gsap;
      function done() {
        if (opts.onComplete) opts.onComplete();
        else publishSectionStep();
      }
      if (!gsap) {
        window.scrollTo(0, y);
        done();
        return;
      }
      var proxy = { y: yNow() };
      ctrl.tween = gsap.to(proxy, {
        y: y,
        duration: opts.duration || 0.55,
        ease: opts.ease || 'sine.inOut',
        overwrite: true,
        onUpdate: function () {
          if (ctrl.locked) return;
          window.scrollTo(0, proxy.y);
        },
        onComplete: function () {
          ctrl.tween = null;
          if (ctrl.locked) return;
          window.scrollTo(0, y);
          done();
        }
      });
    }

    /* Curtain is fully up from the dock line through stage 01.
       Resting there is stage 01, with the same lock as a full rise. */
    function scrubCurtain(st, rails, y, dy) {
      if (!ctrl.locked) killTween();
      ctrl.kind = 'rise';
      ctrl.active = true;
      ctrl.committed = false;
      var lo = st.start;
      var hi = dockScrollY(st);
      var dock = rails[0];
      /* Stage 01 sits past the dock. The curtain is already fully up
         across that band, so an upward gesture skips it and scrubs. */
      if (dy < 0 && y > hi) y = hi;
      /* Cap one event so a flick cannot dump the whole rise in a frame. */
      var step = dy;
      if (step > 36) step = 36;
      else if (step < -36) step = -36;
      var next = y + step;
      if (dy > 0 && next >= hi - 0.5) {
        ctrl.park = dock;
        ctrl.settled = 0;
        ctrl.origin = 0;
        ctrl.originY = dock;
        animateTo(dock);
        return;
      }
      if (next <= lo) {
        clearIdleTimers();
        window.scrollTo(0, lo);
        ctrl.park = lo;
        ctrl.settled = -1;
        ctrl.originY = lo;
        return;
      }
      window.scrollTo(0, next);
    }

    function dockedAt(y, rails) {
      var i;
      for (i = 0; i < rails.length; i += 1) {
        if (Math.abs(y - rails[i]) <= DOCK_PX) return i;
      }
      return -1;
    }

    function commitStep(rails, origin, dir) {
      ctrl.origin = origin;
      ctrl.originY = rails[origin];
      var dest = Math.max(0, Math.min(rails.length - 1, ctrl.origin + dir));
      if (dest === origin) {
        if (dir > 0 && origin >= rails.length - 1) {
          releasePastPin();
          return;
        }
        lockStep();
        armUnlock();
        return;
      }
      ctrl.kind = 'step';
      ctrl.settled = dest;
      ctrl.park = rails[dest];
      playStageShift(origin, dest, rails[dest]);
    }

    /* Scroll jumps to the destination rail in this turn. The pin and the
       fixed curtain keep the panel visually still; this timeline then
       replaces the seek with a directional crossfade before paint. */
    function playStageShift(origin, dest, y) {
      killTween();
      lockStep();
      if (dest >= 2) sealArrival();
      else clearSeal();
      var pin = motion.pin;
      var gsap = window.gsap;
      var animate = !!(pin && gsap && !motion.reduce);
      if (animate) pin.classList.add('is-shifting');
      window.scrollTo(0, y);
      if (window.ScrollTrigger && window.ScrollTrigger.update) window.ScrollTrigger.update();
      publishSectionStep();
      if (!animate) {
        if (motion.reduce) {
          var token = { kill: function () { token.dead = true; } };
          ctrl.tween = token;
          window.setTimeout(function () {
            if (ctrl.tween !== token) return;
            ctrl.tween = null;
            ctrl.lastInput = Date.now();
            armUnlock();
          }, 200);
          return;
        }
        armUnlock();
        return;
      }
      var forward = dest > origin;
      var outCopyY = forward ? -SHIFT_COPY : SHIFT_COPY;
      var inCopyY = forward ? SHIFT_COPY : -SHIFT_COPY;
      var outIlloY = forward ? -SHIFT_ILLO : SHIFT_ILLO;
      var inIlloY = forward ? SHIFT_ILLO : -SHIFT_ILLO;
      var beats = pin.querySelectorAll('[data-cbx-beat]');
      var outCopy = copyNodes(beats[origin]);
      var inCopy = copyNodes(beats[dest]);
      var outTops = stageNodes(pin, origin, STAGE_TOPS);
      var inTops = stageNodes(pin, dest, STAGE_TOPS);
      if (pin.offsetWidth >= 0) pin.classList.add('is-shifting');
      setIdlePlaying(false);
      showStageBits(pin, origin);
      showStageBits(pin, dest);
      if (outTops.length) gsap.set(outTops, { opacity: 1, y: 0, scale: 1 });
      if (inTops.length) gsap.set(inTops, { opacity: 0, y: inIlloY, scale: 1.02 });
      if (outCopy.all.length) gsap.set(outCopy.all, { opacity: 1, y: 0, force3D: true });
      if (outCopy.rule) gsap.set(outCopy.rule, { scaleX: 1 });
      if (inCopy.all.length) gsap.set(inCopy.all, { opacity: 0, y: inCopyY, force3D: true });
      var ink = pin.querySelector('[data-cbx-rail-ink]');
      if (ink) gsap.set(ink, { xPercent: origin * 100 });
      var floorFrom = origin < 2 ? FLOOR_ROOT : 0;
      var floorTo = dest < 2 ? FLOOR_ROOT : 0;
      var legFrom = origin < 2 ? (LEG_FULL - FLOOR_DROP) / LEG_FULL : 1;
      var legTo = dest < 2 ? (LEG_FULL - FLOOR_DROP) / LEG_FULL : 1;
      var floor = layer(pin, 'floor-shift');
      var legs = layer(pin, 'desk-legs');
      var crossFloor = origin === 2 || dest === 2;
      if (crossFloor && floor) {
        gsap.set(floor, { y: floorFrom });
        seatConnectors(pin, floorFrom);
      }
      if (crossFloor && legs) gsap.set(legs, { scaleY: legFrom, svgOrigin: LEG_ORIGIN });

      var shiftTl = gsap.timeline({
        onComplete: function () {
          if (ctrl.tween !== shiftTl) return;
          ctrl.pendingDir = 0;
          ctrl.tween = null;
          pin.classList.remove('is-shifting');
          clearShiftText(outCopy.all.concat(inCopy.all));
          clearShiftGroups(pin);
          syncScrubPose();
          resumeIdle();
          publishSectionStep();
          /* One gesture, one stage. The flick tail is swallowed by the
             cool-down; it is not queued into the next rail. */
          ctrl.coolUntil = Date.now() + COOL_MS;
          ctrl.locked = false;
          ctrl.travel = 0;
          ctrl.travelT0 = 0;
          ctrl.active = false;
          ctrl.committed = false;
          if (dest >= 2) sealArrival();
          else clearSeal();
          if (ctrl.unlockTimer) {
            window.clearTimeout(ctrl.unlockTimer);
            ctrl.unlockTimer = 0;
          }
        }
      });
      ctrl.tween = shiftTl;
      if (outCopy.all.length) {
        shiftTl.fromTo(outCopy.all, { opacity: 1, y: 0 }, {
          opacity: 0,
          y: outCopyY,
          duration: 0.25,
          ease: 'expo.out',
          overwrite: false,
          immediateRender: false,
          force3D: true
        }, 0);
      }
      if (inCopy.lab) {
        shiftTl.fromTo(inCopy.lab, { opacity: 0, y: inCopyY }, {
          opacity: 1, y: 0, duration: 0.46, ease: 'expo.out', overwrite: false, immediateRender: false, force3D: true
        }, 0.12);
      }
      if (inCopy.words.length) {
        shiftTl.fromTo(inCopy.words, { opacity: 0, y: inCopyY }, {
          opacity: 1, y: 0, duration: 0.42, ease: 'expo.out', overwrite: false, immediateRender: false, force3D: true
        }, 0.17);
      }
      if (inCopy.rule) {
        shiftTl.fromTo(inCopy.rule, { opacity: 0, y: inCopyY }, {
          opacity: 1, y: 0, duration: 0.38, ease: 'expo.out', overwrite: false, immediateRender: false, force3D: true
        }, 0.22);
      }
      if (inCopy.sub) {
        shiftTl.fromTo(inCopy.sub, { opacity: 0, y: inCopyY }, {
          opacity: 1, y: 0, duration: 0.36, ease: 'expo.out', overwrite: false, immediateRender: false, force3D: true
        }, 0.26);
      }
      if (outTops.length) {
        shiftTl.to(outTops, {
          opacity: 0, duration: 0.1, ease: 'none', overwrite: false
        }, 0.06);
        shiftTl.to(outTops, {
          y: outIlloY, duration: 0.36, ease: 'expo.out', overwrite: false
        }, 0);
      }
      if (inTops.length) {
        shiftTl.to(inTops, {
          opacity: 1, duration: 0.1, ease: 'none', overwrite: false
        }, 0.06);
        shiftTl.to(inTops, {
          y: 0, scale: 1, duration: 0.52, ease: 'expo.out', overwrite: false
        }, 0);
      }
      if (ink) {
        shiftTl.to(ink, {
          xPercent: dest * 100, duration: SHIFT_DUR, ease: 'expo.out', overwrite: false
        }, 0);
      }
      if (crossFloor && floor) {
        shiftTl.to(floor, {
          y: floorTo,
          duration: SHIFT_DUR,
          ease: 'expo.out',
          overwrite: false,
          onUpdate: function () { seatConnectors(pin, gsap.getProperty(floor, 'y')); }
        }, 0);
      }
      if (crossFloor && legs) {
        shiftTl.to(legs, {
          scaleY: legTo,
          svgOrigin: LEG_ORIGIN,
          duration: SHIFT_DUR,
          ease: 'expo.out',
          overwrite: false
        }, 0);
      }
    }

    function armTravelReset() {
      if (ctrl.timer) window.clearTimeout(ctrl.timer);
        ctrl.timer = window.setTimeout(function () {
        ctrl.timer = 0;
        if (ctrl.locked || ctrl.tween) return;
        ctrl.travel = 0;
        ctrl.travelT0 = 0;
        ctrl.active = false;
      }, GESTURE_QUIET);
    }

    function wheelPixels(event) {
      var dy = event.deltaY || 0;
      if (event.deltaMode === 1) dy *= 16;
      else if (event.deltaMode === 2) dy *= viewH();
      return dy;
    }

    function inBand(st, y) {
      return y >= st.start - 2 && y <= st.end + 2;
    }

    function handleDelta(dy, event) {
      if (motion.reduce) return false;
      var st = pinTrigger();
      if (!st || !dy) return false;
      var y = yNow();
      var prevY = ctrl.seenY || 0;
      ctrl.seenY = y;
      if (y <= st.start + 1 && dy < 0) return false;
      var rails = railStops(st);
      var last = rails[rails.length - 1];
      var pastRail = y > last + DOCK_PX;
      /* One notch up from S03 can jump the trailing hold. That notch
         still docks on 03. It must not step back to 02. */
      if (dy < 0 && prevY > last + DOCK_PX && y <= last + DOCK_PX && inBand(st, y)) {
        if (event.cancelable) event.preventDefault();
        sealArrival();
        animateTo(last);
        ctrl.kind = 'step';
        ctrl.origin = rails.length - 1;
        ctrl.originY = last;
        ctrl.settled = rails.length - 1;
        return true;
      }
      var onLast = dockedAt(y, rails) >= rails.length - 1;
      /* Tail of the gesture that returned to 03 stays on 03. */
      if (ctrl.sealed && dy < 0 && y > rails[rails.length - 2] + DOCK_PX) {
        armSeal();
        if (event.cancelable) event.preventDefault();
        return true;
      }
      var held = ctrl.sealed || ctrl.locked || ctrl.tween || (ctrl.coolUntil && Date.now() < ctrl.coolUntil);
      /* The arrival gesture, however long its tail, stays on 03.
         A fresh gesture after the seal drops may enter S03. Yield
         native wheel only going down past the pin. Yielding on the
         way up trapped the last coffee stage. */
      if ((y >= st.end - 1 && dy > 0) || (pastRail && dy > 0) || (onLast && dy > 0)) {
        if (held) {
          if (ctrl.sealed) armSeal();
          if (event.cancelable) event.preventDefault();
          return true;
        }
      }
      if (y >= st.end - 1 && dy > 0) return false;
      if (pastRail && dy > 0) return false;
      if (!inBand(st, y)) return false;
      if (event.cancelable) event.preventDefault();
      /* Flick tail after a commit. Swallow it. Do not stamp lastInput,
         or the quiet timer would keep the lock open for the whole roll. */
      if (ctrl.coolUntil && Date.now() < ctrl.coolUntil) return true;
      if (ctrl.locked) {
        if (ctrl.tween) return true;
        ctrl.locked = false;
        ctrl.travel = 0;
        ctrl.travelT0 = 0;
        ctrl.active = false;
        ctrl.committed = false;
        ctrl.coolUntil = Date.now() + COOL_MS;
        if (ctrl.unlockTimer) {
          window.clearTimeout(ctrl.unlockTimer);
          ctrl.unlockTimer = 0;
        }
        return true;
      }
      noteInput();
      if (ctrl.tween) {
        killTween();
        y = yNow();
      }
      var dock = dockedAt(y, rails);
      if (y < rails[0] - 0.5) {
        scrubCurtain(st, rails, y, dy);
        return true;
      }
      if (dock === 0 && dy < 0) {
        scrubCurtain(st, rails, y, dy);
        return true;
      }
      if (y > last + DOCK_PX && dy < 0) {
        sealArrival();
        animateTo(last);
        ctrl.kind = 'step';
        ctrl.origin = rails.length - 1;
        ctrl.originY = last;
        ctrl.settled = rails.length - 1;
        return true;
      }
      if (dock < 0) {
        if (dy < 0) {
          var prev = -1;
          var i;
          for (i = rails.length - 1; i >= 0; i -= 1) {
            if (rails[i] < y - DOCK_PX) {
              prev = i;
              break;
            }
          }
          if (prev < 0) {
            scrubCurtain(st, rails, y, dy);
            return true;
          }
          commitStep(rails, Math.min(rails.length - 1, prev + 1), -1);
          return true;
        }
        /* Between rails, a downward tick settles onto the stage already
           reached. It must not jump forward to a later one. */
        var floor = 0;
        var fi;
        for (fi = 0; fi < rails.length; fi += 1) {
          if (rails[fi] <= y + DOCK_PX) floor = fi;
        }
        animateTo(rails[floor]);
        return true;
      }
      if (!ctrl.active || ctrl.kind !== 'step' || ctrl.origin !== dock) {
        ctrl.active = true;
        ctrl.kind = 'step';
        ctrl.origin = dock;
        ctrl.originY = rails[dock];
        ctrl.travel = 0;
        ctrl.travelT0 = 0;
        ctrl.committed = false;
      }
      ctrl.travel += dy;
      if (!ctrl.travelT0) ctrl.travelT0 = Date.now();
      if (Math.abs(ctrl.travel) >= STEP_PX) {
        var dir = ctrl.travel >= 0 ? 1 : -1;
        if (ctrl.origin === 0 && dir < 0) {
          ctrl.travel = 0;
          scrubCurtain(st, rails, rails[0], dy);
          return true;
        }
        commitStep(rails, ctrl.origin, dir);
        return true;
      }
      window.scrollTo(0, rails[ctrl.origin]);
      armTravelReset();
      return true;
    }

    function onWheel(event) {
      if (event.ctrlKey || event.metaKey) return;
      /* Native scroll stays native. The pin scrubs with the document. */
      return;
    }

    function keyDir(event) {
      if (event.key === 'ArrowDown' || event.key === 'PageDown') return 1;
      if (event.key === 'ArrowUp' || event.key === 'PageUp') return -1;
      if (event.key === ' ' || event.key === 'Spacebar') return event.shiftKey ? -1 : 1;
      return 0;
    }

    function onKey(event) {
      if (motion.reduce) return;
      /* Arrows and space stay native. They are not a stage stepper. */
      return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      var dir = keyDir(event);
      if (!dir) return;
      var target = event.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.tagName === 'BUTTON' || target.tagName === 'A' || target.isContentEditable)) return;
      if (!document.documentElement.classList.contains('is-study-page')) return;
      var st = pinTrigger();
      if (!st) return;
      var y = yNow();
      if (!inBand(st, y)) return;
      if (event.repeat) {
        if (event.cancelable) event.preventDefault();
        return;
      }
      if (ctrl.locked || (ctrl.coolUntil && Date.now() < ctrl.coolUntil)) {
        if (event.cancelable) event.preventDefault();
        return;
      }
      noteInput();
      var rails = railStops(st);
      var dock = dockedAt(y, rails);
      if (y < rails[0] - DOCK_PX) {
        if (event.cancelable) event.preventDefault();
        if (dir > 0) animateTo(rails[0]);
        return;
      }
      if (dock < 0) {
        var floorK = 0;
        var fk;
        for (fk = 0; fk < rails.length; fk += 1) {
          if (rails[fk] <= y + DOCK_PX) floorK = fk;
        }
        dock = floorK;
      }
      if (dock === 0 && dir < 0) {
        if (event.cancelable) event.preventDefault();
        ctrl.settled = -1;
        window.scrollTo(0, dockScrollY(st));
        easeTo(st.start, { duration: 0.9, ease: 'power3.inOut' });
        return;
      }
      if (dock >= rails.length - 1 && dir > 0) {
        if (event.cancelable) event.preventDefault();
        clearSeal();
        animateTo(st.end + 8);
        return;
      }
      if (event.cancelable) event.preventDefault();
      ctrl.origin = dock;
      commitStep(rails, dock, dir);
    }

    function onTouchStart(event) {
      if (motion.reduce || !event.touches || event.touches.length !== 1) {
        ctrl.touchOn = false;
        return;
      }
      ctrl.touchY = event.touches[0].clientY;
      ctrl.touchOn = true;
      ctrl.touchFrom = yNow();
      ctrl.seenY = ctrl.touchFrom;
    }

    function onTouchMove(event) {
      if (!ctrl.touchOn || motion.reduce || !event.touches || event.touches.length !== 1) return;
      /* Touch scroll stays native. */
      return;
    }

    function onTouchEnd() {
      var from = ctrl.touchFrom || 0;
      ctrl.touchOn = false;
      ctrl.touchFrom = 0;
      if (motion.reduce || !from) return;
      var st = pinTrigger();
      if (!st) return;
      var rails = railStops(st);
      var last = rails[rails.length - 1];
      var y = yNow();
      /* A finger that started below 03 and lands inside the pin
         docks on 03, even when the browser already applied the drag. */
      if (from > last + DOCK_PX && y > st.start && Math.abs(y - last) > DOCK_PX && y > rails[rails.length - 2]) {
        sealArrival();
        animateTo(last);
        ctrl.kind = 'step';
        ctrl.origin = rails.length - 1;
        ctrl.originY = last;
        ctrl.settled = rails.length - 1;
      }
    }

    ctrl.onWheel = onWheel;
    ctrl.onKey = onKey;
    ctrl.onTouchStart = onTouchStart;
    ctrl.onTouchMove = onTouchMove;
    ctrl.onTouchEnd = onTouchEnd;
    function onScroll() {
      publishSectionStep();
      syncHandoff();
    }

    ctrl.onScroll = onScroll;
    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('keydown', onKey, { passive: false, capture: true });
    window.addEventListener('touchstart', onTouchStart, { passive: false, capture: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
    window.addEventListener('touchend', onTouchEnd, { passive: false, capture: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: false, capture: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    motion.stepCtrl = ctrl;
  }

  var MV_FLICK = ['s01-inv-012', 's02-card-free', 's03-card-supplier'];
  var mvBurstTimer = 0;
  var mvFlickTimer = 0;

  function pulseMvArrive(pane, index) {
    if (!isMultiverse() || motion.reduce || !pane) return;
    var card = pane.querySelector('[data-cbx-layer="' + (MV_FLICK[index] || '') + '"]');
    var prev = pane.querySelector('.is-mv-flick');
    if (prev && prev !== card) prev.classList.remove('is-mv-flick');
    pane.classList.remove('is-mv-burst');
    if (pane.offsetWidth >= 0) pane.classList.add('is-mv-burst');
    if (mvBurstTimer) window.clearTimeout(mvBurstTimer);
    mvBurstTimer = window.setTimeout(function () {
      pane.classList.remove('is-mv-burst');
      mvBurstTimer = 0;
    }, 420);
    if (!card) return;
    card.classList.remove('is-mv-flick');
    if (card.offsetWidth >= 0) card.classList.add('is-mv-flick');
    if (mvFlickTimer) window.clearTimeout(mvFlickTimer);
    mvFlickTimer = window.setTimeout(function () {
      card.classList.remove('is-mv-flick');
      mvFlickTimer = 0;
    }, 420);
  }

  function applyBeat(root, index) {
    var pane = root;
    if (root && root.closest && !root.hasAttribute('data-cbx-growth')) {
      pane = root.closest('[data-cbx-growth]');
    }
    if (!pane) return;
    var arrived = pane.getAttribute('data-cbx-mv-seen') !== String(index);
    pane.setAttribute('data-cbx-live-beat', String(index));
    if (arrived) {
      pane.setAttribute('data-cbx-mv-seen', String(index));
      pulseMvArrive(pane, index);
    }
    Array.prototype.forEach.call(pane.querySelectorAll('[data-cbx-beat]'), function (beat, i) {
      beat.classList.toggle('is-on', i === index);
    });
    Array.prototype.forEach.call(pane.querySelectorAll('[data-cbx-illo]'), function (illo, i) {
      if (illo.getAttribute('data-cbx-illo') === 'scene') {
        illo.classList.add('is-on');
        return;
      }
      illo.classList.toggle('is-on', i === index);
    });
    Array.prototype.forEach.call(pane.querySelectorAll('[data-cbx-step]'), function (step, i) {
      step.classList.toggle('is-on', i === index);
      step.classList.toggle('is-past', i < index);
    });
  }

  function setupStatic(pin) {
    if (!pin) return;
    pin.classList.add('is-static');
    pin.style.height = '';
    var beats = pin.querySelectorAll('[data-cbx-beat]');
    applyBeat(pin, Math.max(0, beats.length - 1));
  }

  function bindCinematic(world, opts) {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    var stage = world.querySelector('[data-cbx-stage]');
    var pin = world.querySelector('[data-cbx-growth]');
    var cover = world.querySelector('[data-cbx-section="01"]');
    var onStep = opts.onStep;

    motion.pin = pin;
    motion.stage = stage;
    if (!pin || !stage) {
      watchSteps(cover, pin, onStep);
      applyCbxRise(0);
      return;
    }

    pin.classList.remove('is-static');
    pin.classList.toggle('is-cinematic', !motion.reduce);
    pin.classList.toggle('is-reduce', !!motion.reduce);
    sizePane(stage);
    applyCbxRise(0);

    morphNodes(pin).forEach(function (node) {
      gsap.set(node, { clearProps: 'opacity,visibility,transform,y,filter' });
    });
    applyBeat(pin, 0);
    if (motion.reduce) posePersist(pin, 0);
    else setRailInk(pin, 0);

    motion.riseState.p = 0;

    var tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: stage,
        start: function () {
          sizePane(stage);
          // start: 'top top' when the cover fits. A taller 390 cover
          // pins at the bottom so SME banking can be reached first.
          if (stage.offsetHeight > paneH() + 16) return 'bottom bottom';
          return 'top top';
        },
        end: function () {
          sizePane(stage);
          return '+=' + Math.round(paneH() * (RISE_DUR + MORPH_VH));
        },
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        refreshPriority: 1,
        onRefresh: function () { sizePane(stage); },
        onToggle: function (self) {
          if (!self.isActive) {
            tweenCbxRise(self.progress >= 1 ? 1 : 0, true);
            setIdlePlaying(false);
            releaseGrowth(pin, self.progress >= 1);
          } else {
            releaseGrowth(pin, false);
          }
          if (self.isActive) publishSectionStep();
        },
        onUpdate: function (self) {
          var dur = tl.duration() || 1;
          var morphStart = RISE_DUR / dur;
          var riseTarget = 1;
          if (morphStart > 0) {
            riseTarget = Math.max(0, Math.min(1, self.progress / morphStart));
          }
          tweenCbxRise(riseTarget);
          var morphP = 0;
          if (self.progress > morphStart) {
            morphP = (self.progress - morphStart) / Math.max(0.0001, 1 - morphStart);
          }
          /* A docked step has already seeked this timeline. Leave the
             in-place crossfade in charge of copy, layers, and the ink. */
          if (pin.classList.contains('is-shifting')) {
            applyBeat(pin, beatIndexFromProgress(morphP));
            publishSectionStep();
            return;
          }
          applyBeat(pin, beatIndexFromProgress(morphP));
          tickMorph(pin, morphP, riseTarget, self);
          publishSectionStep();
        }
      }
    });

    tl.to({}, { duration: RISE_DUR });
    tl.to({}, { duration: MORPH_VH });
    tl.addLabel('stage0', RISE_DUR + STAGE_HOLD * 0.5);
    tl.addLabel('stage1', RISE_DUR + STAGE_HOLD + TRANS_12 + STAGE_HOLD * 0.5);
    tl.addLabel('stage2', RISE_DUR + STAGE_HOLD + TRANS_12 + STAGE_HOLD + TRANS_23 + STAGE_HOLD * 0.5);
    if (!motion.reduce) wireScene(tl, pin);
    motion.tween = tl;
    if (tl.scrollTrigger) motion.triggers.push(tl.scrollTrigger);
    motion.onStep = onStep;
    bindStageStep();
    publishSectionStep();
  }

  function refreshSoon() {
    var ScrollTrigger = window.ScrollTrigger;
    if (!ScrollTrigger) return;
    ScrollTrigger.refresh();
    motion.refreshTimers.push(window.setTimeout(function () { ScrollTrigger.refresh(); }, 160));
    motion.refreshTimers.push(window.setTimeout(function () { ScrollTrigger.refresh(); }, 520));
  }

  function whenImages(pin, fn) {
    if (!pin) {
      fn();
      return;
    }
    var imgs = pin.querySelectorAll('img');
    var left = imgs.length;
    if (!left) {
      fn();
      return;
    }
    var done = function () {
      left -= 1;
      if (left <= 0) fn();
    };
    Array.prototype.forEach.call(imgs, function (img) {
      if (img.complete) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
    });
  }

  function bind(world, opts) {
    kill();
    if (!world) return;
    opts = opts || {};
    var pin = world.querySelector('[data-cbx-growth]');
    var cover = world.querySelector('[data-cbx-section="01"]');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    motion.reduce = !!(reduce && reduce.matches);
    motion.onStep = opts.onStep || null;

    function afterIllos() {
      if (!gsap || !ScrollTrigger) {
        setupStatic(pin);
        restRise();
        posePersist(pin, BEATS.length - 1);
        if (ScrollTrigger) {
          watchSteps(cover, pin, opts.onStep);
        }
        bindAnswers(world, opts);
        return;
      }

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });

      var touch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
      if (touch && ScrollTrigger.normalizeScroll) {
        ScrollTrigger.normalizeScroll(true);
        motion.normalized = true;
      }

      bindCinematic(world, opts);
      if (!motion.reduce) armIdle(pin);
      bindAnswers(world, opts);
      whenImages(pin, refreshSoon);
    }

    fillIllos(pin, afterIllos);
  }

  function bindAnswers(world, opts) {
    if (!window.Cbx300Answers || !window.Cbx300Answers.bind) return;
    window.Cbx300Answers.bind(world, {
      onStep: opts && opts.onStep,
      page: opts && opts.page,
      reduce: motion.reduce,
      onReady: function () {
        if (window.Cbx300Finish && window.Cbx300Finish.bind) {
          window.Cbx300Finish.bind(world, { reduce: motion.reduce });
        }
        if (window.ScrollTrigger && window.ScrollTrigger.sort) window.ScrollTrigger.sort();
        if (window.ScrollTrigger && window.ScrollTrigger.refresh) window.ScrollTrigger.refresh(true);
      }
    });
    if (!motion.themeOn) {
      motion.themeOn = function (event) {
        var hit = event.target && event.target.closest && event.target.closest('[data-theme-toggle]');
        if (!hit) return;
        var y = window.scrollY || 0;
        window.setTimeout(function () {
          bindAnswers(world, opts);
          window.scrollTo(0, y);
          if (window.ScrollTrigger && window.ScrollTrigger.refresh) window.ScrollTrigger.refresh();
          window.scrollTo(0, y);
        }, 40);
      };
      document.addEventListener('click', motion.themeOn);
    }
  }

  function liveCount(world) {
    if (!world) return 3;
    var n = world.querySelectorAll('[data-cbx-live]').length;
    return n || 3;
  }

  function mount(world, project) {
    if (!world) return null;
    kill();
    world.innerHTML = '';
    world.classList.remove('film-world');
    world.classList.add('cbx-world');
    var stage = el('div', 'cbx-stage');
    stage.setAttribute('data-cbx-stage', '');
    var cover = buildCover(project);
    stage.appendChild(cover);
    armCover(cover);
    world.appendChild(stage);
    world.appendChild(buildGrowth());
    if (window.Cbx300Answers && window.Cbx300Answers.build) {
      world.appendChild(window.Cbx300Answers.build());
    }
    if (window.Cbx300Finish && window.Cbx300Finish.build) {
      window.Cbx300Finish.build(world);
    }
    fillIllos(world, function () { armGlitch(world, { chrome: false }); });
    armGlitch(world, { chrome: false });
    return {
      project: project || null,
      pageCount: function () { return liveCount(world); },
      bind: function (opts) { bind(world, opts || {}); },
      kill: kill
    };
  }

  /* One story beat per gesture for S03–S06 and the end curtain.
     The caller supplies the settled scroll positions. A flick's extra
     deltas are swallowed while the beat eases in; they are not queued. */
  function installBeatWheel() {
    /* Beats follow native scroll. Nothing here calls preventDefault. */
    return;
    var travel = 0;
    var travelT0 = 0;
    var tween = null;
    var coolUntil = 0;

    function yNow() {
      return window.scrollY || document.documentElement.scrollTop || 0;
    }

    function pixels(event) {
      var dy = event.deltaY || 0;
      if (event.deltaMode === 1) dy *= 16;
      else if (event.deltaMode === 2) dy *= (window.innerHeight || 800);
      return dy;
    }

    function indexAt(y, beats) {
      var i = -1;
      var k;
      for (k = 0; k < beats.length; k += 1) {
        if (y + 6 >= beats[k]) i = k;
      }
      return i;
    }

    function go(y) {
      var gsap = window.gsap;
      if (tween && tween.kill) tween.kill();
      tween = null;
      travel = 0;
      travelT0 = 0;
      if (!gsap) {
        window.scrollTo(0, y);
        coolUntil = Date.now() + COOL_MS;
        return;
      }
      var proxy = { y: yNow() };
      var dist = Math.abs(y - proxy.y);
      tween = gsap.to(proxy, {
        y: y,
        duration: Math.max(0.55, Math.min(1.15, dist / 900)),
        ease: 'sine.inOut',
        overwrite: true,
        onUpdate: function () { window.scrollTo(0, proxy.y); },
        onComplete: function () {
          tween = null;
          window.scrollTo(0, y);
          coolUntil = Date.now() + COOL_MS;
          travel = 0;
          travelT0 = 0;
        }
      });
    }

    function onWheel(event) {
      if (event.ctrlKey || event.metaKey) return;
      if (motion.reduce) return;
      var apis = motion.beatApis || {};
      var beats = null;
      var name;
      for (name in apis) {
        if (!Object.prototype.hasOwnProperty.call(apis, name)) continue;
        var apiNow = apis[name];
        if (!apiNow || !apiNow.active || !apiNow.active()) continue;
        var found = apiNow.beats ? apiNow.beats() : null;
        if (found && found.length) {
          beats = found;
          break;
        }
      }
      if (!beats) return;
      var dy = pixels(event);
      if (!dy) return;
      if (tween || (coolUntil && Date.now() < coolUntil)) {
        if (event.cancelable) event.preventDefault();
        return;
      }
      var y = yNow();
      var i = indexAt(y, beats);
      var dir = dy > 0 ? 1 : -1;
      if (dir > 0 && i >= beats.length - 1 && y >= beats[beats.length - 1] - 8) return;
      if (dir < 0 && i <= 0) return;
      if (event.cancelable) event.preventDefault();
      travel += dy;
      if (!travelT0) travelT0 = Date.now();
      if (Math.abs(travel) < STEP_PX) return;
      var dest = i + (travel > 0 ? 1 : -1);
      travel = 0;
      travelT0 = 0;
      if (dest < 0 || dest >= beats.length) return;
      go(beats[dest]);
    }

    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
  }

  return {
    mount: mount,
    bind: bind,
    kill: kill,
    installBeatWheel: installBeatWheel,
    armGlitch: armGlitch,
    applyCbxRise: applyCbxRise,
    syncCloseInk: syncCloseInk,
    applyBeat: applyBeat,
    beatIndexFromProgress: beatIndexFromProgress,
    pinSnapProgress: pinSnapProgress,
    stageStops: stageStops,
    dockScrollY: dockScrollY,
    STEP_PX: STEP_PX,
    META: META,
    BEATS: BEATS,
    RISE_DUR: RISE_DUR,
    STAGE_HOLD: STAGE_HOLD,
    TRANS_12: TRANS_12,
    TRANS_23: TRANS_23,
    MORPH_VH: MORPH_VH
  };
})();
