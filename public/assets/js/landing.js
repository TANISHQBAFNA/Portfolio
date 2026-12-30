/**
 * PortfolioLanding — bootstraps the landing experience.
 * Renders the rail from projectData, wires the header counter, hero reveal,
 * cursor light and the portrait placeholder fallback.
 */
(function () {
  'use strict';

  if (document.documentElement.classList.contains('is-multiverse')) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var stage = document.querySelector('[data-stage]');
  var track = document.querySelector('[data-rail-track]');
  var html = document.documentElement;
  var WORK = [
    {
      re: /sme banking/i,
      slug: 'sme',
      cardTitle: 'SME Banking',
      cardCaption: 'Fintech · Web + mobile · Design system',
      cardImage: 'assets/img/sme/header-mvdark.webp',
      tone: 'cream',
      studyTemplate: 'sme'
    },
    {
      re: /plootus/i,
      slug: 'plootus',
      cardTitle: 'Plootus.ai',
      cardCaption: 'AI sales · End-to-end design · 4 role views',
      cardImage: 'assets/img/work/cin-work-plootus-v2.webp',
      tone: 'cream'
    },
    {
      re: /workflow/i,
      slug: 'workflow',
      cardTitle: 'AI Workflow',
      cardCaption: 'Design system + AI · Figma to code',
      cardImage: 'assets/img/work/cin-work-aiflow-v2.webp',
      tone: 'cream'
    }
  ];
  var source = window.PORTFOLIO_PROJECTS || [];
  var projects = WORK.map(function (spec) {
    var found = null;
    source.forEach(function (project) {
      if (!found && spec.re.test(project.title)) found = project;
    });
    if (!found) return null;
    found.slug = spec.slug;
    found.cardTitle = spec.cardTitle;
    found.cardCaption = spec.cardCaption;
    found.cardImage = spec.cardImage;
    found.cover = spec.cardImage;
    found.bentoTone = spec.tone;
    if (spec.studyTemplate) found.studyTemplate = spec.studyTemplate;
    return found;
  }).filter(Boolean);

  var indexCurrent = document.querySelector('[data-index-current]');
  var indexTotal = document.querySelector('[data-index-total]');
  var progressFill = document.querySelector('[data-rail-progress]');
  var status = document.querySelector('[data-rail-status]');

  var homeButton = document.querySelector('[data-rail-home]');
  var slideCounter = document.querySelector('[data-rail-counter]');
  var slideCurrent = document.querySelector('[data-rail-counter-current]');
  var slideTotal = document.querySelector('[data-rail-counter-total]');
  var prevButton = document.querySelector('[data-rail-prev]');
  var nextButton = document.querySelector('[data-rail-next]');
  var deckProgress = document.querySelector('[data-deck-progress]');
  var deckProgressFill = document.querySelector('[data-deck-progress-fill]');

  function pad(number) {
    return String(number).length < 2 ? '0' + number : String(number);
  }

  /* ── render the rail ────────────────────────────────────────────────── */

  function renderProjects() {
    if (!track || !projects.length) return;
    var fragment = document.createDocumentFragment();
    projects.forEach(function (project, position) {
      fragment.appendChild(window.FolderCard.create(project, position, projects.length));
    });
    var endPanel = track.querySelector('.rail__end');
    if (endPanel) track.insertBefore(fragment, endPanel);
    else track.appendChild(fragment);
    if (indexTotal) indexTotal.textContent = pad(projects.length);
  }

  /* ── hero reveal ────────────────────────────────────────────────────── */

  function revealHero() {
    if (window.IrisMotion && window.IrisMotion.revealLanding) {
      window.IrisMotion.revealLanding(html, reduceMotion);
      return;
    }
    var items = document.querySelectorAll(".reveal");
    items.forEach(function (item) { item.classList.add("is-revealed"); item.style.opacity = "1"; item.style.visibility = "visible"; });
    document.body.classList.add("is-ready");
  }

  /* ── portrait: keep a labelled placeholder until the real file loads ── */

  function wirePortrait() {
    var figure = document.querySelector('[data-portrait]');
    if (!figure) return;
    var image = figure.querySelector('.portrait__img');
    if (!image) return;

    function settle() {
      figure.classList.remove('is-pending');
      figure.classList.add('is-loaded');
    }
    if (image.complete && image.naturalWidth > 0) settle();
    else image.addEventListener('load', settle);
    image.addEventListener('error', function () {
      figure.classList.remove('is-pending');
      figure.classList.add('is-missing');
    });
  }

  /* ── cursor light (cheap: one rAF-throttled custom property write) ──── */

  function wireCursorLight() {
    var light = document.querySelector('[data-cursor-light]');
    if (!light || reduceMotion.matches || !window.matchMedia('(pointer: fine)').matches) return;

    var x = 0, y = 0, queued = false;
    window.addEventListener('pointermove', function (event) {
      x = event.clientX; y = event.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        light.style.setProperty('--x', x + 'px');
        light.style.setProperty('--y', y + 'px');
      });
    }, { passive: true });
  }

  /* ── first-load sequence ────────────────────────────────────────────── */


  function isDesktop() {
    return window.matchMedia('(min-width: 768px)').matches;
  }

  var bentoTarget = 0;
  var bentoState = { p: 0 };
  var bentoTween = null;
  var bentoInputWired = false;
  var pullLock = false;

  /* The first screen of scroll raises the panel. The rest turns pages: work-book.js. */
  var book = null;
  function riseMax() {
    return Math.max(1, window.innerHeight);
  }

  function panelFlushFromRise(rise) {
    if (rise <= 0) return 1;
    if (rise >= 0.05) return 0;
    return 1 - rise / 0.05;
  }

  function updatePanelFlush() {
    if (isDesktop()) {
      var rise = parseFloat(html.style.getPropertyValue('--rise') || '1');
      html.style.setProperty('--panel-flush', panelFlushFromRise(rise).toFixed(4));
      return;
    }
    var rail = document.querySelector('.rail');
    if (!rail) return;
    var top = rail.getBoundingClientRect().top;
    var flush = 0;
    if (top <= 0) flush = 1;
    else if (top < 32) flush = 1 - top / 32;
    html.style.setProperty('--panel-flush', flush.toFixed(4));
  }

  function applyRiseFromPanel(p) {
    var rise = 1 - Math.max(0, Math.min(1, p));
    html.style.setProperty('--rise', rise.toFixed(4));
    html.style.setProperty('--panel-flush', panelFlushFromRise(rise).toFixed(4));
    html.style.setProperty('--nav-out', '0');
    html.classList.remove('is-nav-away');
    html.classList.toggle('is-projects-in', p > 0.08);
  }

  function tweenBento(next, immediate, opts) {
    bentoTarget = Math.max(0, Math.min(1, next));
    opts = opts || {};

    if (immediate || reduceMotion.matches || typeof gsap === 'undefined') {
      if (bentoTween && bentoTween.kill) bentoTween.kill();
      bentoTween = null;
      bentoState.p = bentoTarget;
      applyRiseFromPanel(bentoTarget);
      if (opts.onComplete) opts.onComplete();
      return;
    }

    bentoTween = gsap.to(bentoState, {
      p: bentoTarget,
      duration: opts.duration || 0.7,
      ease: opts.ease || 'power3.out',
      overwrite: true,
      onUpdate: function () { applyRiseFromPanel(bentoState.p); },
      onComplete: function () {
        bentoTween = null;
        if (opts.onComplete) opts.onComplete();
      }
    });
  }

  function openWork() {
    var handle = document.querySelector('[data-work-cta]');
    if (!isDesktop()) {
      var work = document.getElementById('work');
      if (handle) handle.classList.add('is-pulling');
      html.classList.add('is-projects-pulling');
      if (work) {
        work.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
      window.setTimeout(function () {
        if (handle) handle.classList.remove('is-pulling');
        html.classList.remove('is-projects-pulling');
      }, 900);
      return;
    }
    pullLock = true;
    if (handle) handle.classList.add('is-pulling');
    html.classList.add('is-projects-pulling');
    window.scrollTo(0, riseMax());
    tweenBento(1, false, {
      duration: 1.15,
      ease: 'power3.inOut',
      onComplete: function () {
        pullLock = false;
        if (handle) handle.classList.remove('is-pulling');
        html.classList.remove('is-projects-pulling');
      }
    });
  }

  
  function wireBeyondTabGlitch() {
    var tab = document.querySelector('[data-beyond-tab]');
    if (!tab || reduceMotion.matches) return;
    var label = tab.querySelector('.multiverse-tab__label');
    var ring = tab.querySelector('.multiverse-tab__ring');
    if (!ring) {
      ring = document.createElement('span');
      ring.className = 'multiverse-tab__ring';
      ring.setAttribute('aria-hidden', 'true');
      tab.insertBefore(ring, tab.firstChild);
    }
    var oldTear = tab.querySelector('.multiverse-tab__tear');
    if (oldTear) oldTear.remove();

    var LATIN = (label && (label.getAttribute('data-latin') || label.textContent) || 'Go Beyond').trim();
    if (label) {
      label.setAttribute('data-latin', LATIN);
      label.setAttribute('aria-label', LATIN);
    }
    var SPARK = {
      G: ['Г', 'Γ', 'ग'], o: ['ο', 'о', 'օ'], B: ['Б', 'Β', 'ब'], e: ['е', 'ε', 'є'],
      y: ['у', 'γ', 'ү'], n: ['н', 'ν', 'न'], d: ['д', 'δ'],
      a: ['а', 'α', 'ا'], O: ['О', 'Ο', '〇']
    };
    var busy = false;

    function letterSpark() {
      if (!label) return;
      var chars = LATIN.split('');
      var idxs = [];
      var i;
      for (i = 0; i < chars.length; i += 1) {
        if (chars[i] === ' ') continue;
        if (SPARK[chars[i]] || SPARK[chars[i].toUpperCase()] || SPARK[chars[i].toLowerCase()]) {
          idxs.push(i);
        }
      }
      if (!idxs.length) return;
      var pickCount = 2 + (Math.random() > 0.45 ? 1 : 0);
      var picks = [];
      while (picks.length < pickCount && idxs.length) {
        var at = Math.floor(Math.random() * idxs.length);
        picks.push(idxs.splice(at, 1)[0]);
      }
      function flash(roundsLeft) {
        var next = LATIN.split('');
        picks.forEach(function (idx) {
          var ch = LATIN.charAt(idx);
          var opts = SPARK[ch] || SPARK[ch.toUpperCase()] || SPARK[ch.toLowerCase()];
          if (!opts) return;
          next[idx] = opts[Math.floor(Math.random() * opts.length)];
        });
        tab.classList.add('is-sparking');
        label.textContent = next.join('');
        if (roundsLeft <= 1) {
          window.setTimeout(function () {
            label.textContent = LATIN;
            tab.classList.remove('is-sparking');
          }, 320);
          return;
        }
        window.setTimeout(function () { flash(roundsLeft - 1); }, 140);
      }
      flash(2);
    }

    function pulseRing() {
      tab.classList.remove('is-pulsing');
      void tab.offsetWidth;
      tab.classList.add('is-pulsing');
      window.setTimeout(function () { tab.classList.remove('is-pulsing'); }, 980);
    }

    function playHitch() {
      if (busy) return;
      if (html.classList.contains('is-curtain') || html.classList.contains('is-projects-in') || html.classList.contains('is-study')) {
        return;
      }
      busy = true;
      pulseRing();
      window.setTimeout(letterSpark, 80);
      window.setTimeout(function () { busy = false; }, 1100);
    }

    function pulse() {
      if (html.classList.contains('is-curtain') || html.classList.contains('is-projects-in') || html.classList.contains('is-study')) {
        window.setTimeout(pulse, 10000);
        return;
      }
      playHitch();
      window.setTimeout(pulse, 10000);
    }

    tab.addEventListener('mouseenter', playHitch);
    tab.addEventListener('focus', playHitch);
    window.setTimeout(pulse, 10000);
  }

  function wireWorkCtaGlitch() {
    var handle = document.querySelector('[data-work-cta]');
    if (!handle || reduceMotion.matches) return;
    function pulse() {
      if (html.classList.contains('is-curtain') || html.classList.contains('is-projects-in') || html.classList.contains('is-study')) {
        window.setTimeout(pulse, 30000);
        return;
      }
      handle.classList.add('is-glitching');
      window.setTimeout(function () { handle.classList.remove('is-glitching'); }, 420);
      window.setTimeout(pulse, 28000 + Math.floor(Math.random() * 4000));
    }
    window.setTimeout(pulse, 30000);
  }

  function progressFromScroll() {
    return Math.max(0, Math.min(1, window.scrollY / riseMax()));
  }

  function wireBentoInput() {
    if (bentoInputWired) return;
    bentoInputWired = true;

    window.addEventListener('scroll', function () {
      if (pullLock) return;
      if (!html.classList.contains('is-home-scroll')) return;
      if (stage && stage.classList.contains('is-detail')) return;
      tweenBento(progressFromScroll());
    }, { passive: true });
  }

  function enableHomeScroll() {
    if (!isDesktop() || (stage && stage.classList.contains('is-detail')) || html.classList.contains('is-study')) {
      html.classList.remove('is-home-scroll');
      return;
    }
    html.classList.add('is-home-scroll');
    wireBentoInput();
    tweenBento(progressFromScroll(), true);
  }

  function lockHomeScroll() {
    html.classList.remove('is-home-scroll');
    tweenBento(1, true);
  }

  function unlockHomeScroll() {
    enableHomeScroll();
    if (html.classList.contains('is-home-scroll')) {
      window.scrollTo(0, book ? book.offset() : riseMax());
      tweenBento(1, true);
    }
  }

  function systemDark() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function readSavedTheme() {
    try {
      var saved = sessionStorage.getItem('tb-world-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch (err) { /* ignore */ }
    return systemDark();
  }

  function persistTheme(dark) {
    try { sessionStorage.setItem('tb-world-theme', dark ? 'dark' : 'light'); } catch (err) { /* ignore */ }
  }

  function applyTheme(dark, persist) {
    html.classList.toggle('is-dark', !!dark);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#1E1510' : '#f4efe6');
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (persist) persistTheme(dark);
  }

  function wireTheme() {
    applyTheme(readSavedTheme(), false);
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      btn.addEventListener('click', function () {
        applyTheme(!html.classList.contains('is-dark'), true);
      });
    }
    var media = window.matchMedia('(prefers-color-scheme: dark)');
    function onSystem(e) {
      try {
        if (sessionStorage.getItem('tb-world-theme')) return;
      } catch (err) { /* ignore */ }
      applyTheme(e.matches, false);
    }
    if (media.addEventListener) media.addEventListener('change', onSystem);
    else if (media.addListener) media.addListener(onSystem);
  }

  function playCurtain(done) {
    var curtain = document.getElementById('curtain');
    var logo = document.querySelector('.masthead__name');
    var identity = document.querySelector('.masthead__identity');
    var skip = /[?&]open=/.test(location.search);

    function revealMasthead() {
      if (logo) {
        logo.classList.add('is-arrived');
        logo.classList.remove('is-awaiting-curtain');
      }
      if (identity) identity.classList.remove('is-awaiting-curtain');
    }
    function finish() {
      if (curtain) {
        curtain.classList.add('is-done');
        curtain.style.display = 'none';
      }
      html.classList.remove('is-curtain', 'is-intro', 'is-intro-on');
      revealMasthead();
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-revealed'); });
      document.body.classList.add('is-ready');
      html.classList.add('is-gsap');
      if (window.IrisMotion && window.IrisMotion.startGlitchLoop) window.IrisMotion.startGlitchLoop(reduceMotion);
      if (done) done();
    }
    if (skip || !window.IntroV7) {
      var stray = document.getElementById('intro-v7');
      if (stray && stray.parentNode) stray.parentNode.removeChild(stray);
      if (curtain) curtain.classList.add('is-skipped');
      finish();
      return;
    }
    if (logo) logo.classList.add('is-awaiting-curtain');
    if (identity) identity.classList.add('is-awaiting-curtain');
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-revealed'); });
    window.IntroV7.start(finish);
  }

  function fitHeroType() {
    var box = document.querySelector('.hero__type');
    var words = document.querySelectorAll('.hero__accent, .hero__word');
    if (!box || !words.length) return;
    var target = box.clientWidth;
    if (target < 40) return;

    var current = parseFloat(window.getComputedStyle(words[0]).fontSize);
    if (!current) return;
    var longest = 0;
    var i;
    for (i = 0; i < words.length; i++) {
      longest = Math.max(longest, words[i].getBoundingClientRect().width);
    }
    if (longest < 1) return;
    var size = current * (target / longest) * 0.995;
    size = Math.max(18, Math.min(size, 420));
    html.style.setProperty('--shout', size.toFixed(2) + 'px');
  }

  function wireHeroFit() {
    var queued = false;
    function requestFit() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        fitHeroType();
      });
    }
    window.addEventListener('resize', requestFit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(requestFit);
    requestFit();
  }

  renderProjects();
  wireTheme();
  wirePortrait();
  wireCursorLight();
  wireHeroFit();
  if (window.IrisMotion && window.IrisMotion.wireParticles) window.IrisMotion.wireParticles(reduceMotion);
  html.style.setProperty('--rise', /[?&]open=/.test(location.search) ? '0' : '1');
  html.style.setProperty('--nav-out', '0');
  updatePanelFlush();
  window.addEventListener('scroll', updatePanelFlush, { passive: true });
  window.addEventListener('resize', updatePanelFlush);

  function whenPageLoaded(done) {
    if (document.readyState === 'complete') {
      done();
      return;
    }
    window.addEventListener('load', done, { once: true });
  }

  function whenMontserratReady(done) {
    var finished = false;
    var finish = function () {
      if (finished) return;
      finished = true;
      done();
    };
    /* Curtain must not type in a fallback face */
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('800 2.5rem "Lilita One"'),
        document.fonts.load('800 1.2rem "Lilita One"'),
        document.fonts.load('700 2.5rem "Lilita One"')
      ]).then(function () {
        return document.fonts.ready;
      }).then(finish).catch(finish);
      setTimeout(finish, 1800);
    } else {
      finish();
    }
  }

  whenMontserratReady(function () {
    fitHeroType();
    var curtainEl = document.getElementById('curtain');
    if (curtainEl) {
      curtainEl.classList.remove('is-skipped', 'is-done', 'is-fading');
      curtainEl.style.display = '';
      curtainEl.style.opacity = '';
      curtainEl.style.transform = '';
    }
    html.classList.remove('curtain-skip');

    playCurtain(function () {
      fitHeroType();
      if (/[?&]open=/.test(location.search)) return;
      enableHomeScroll();
      /* "Work" on another page links here: undo the browser's own jump, then open the work panel. */
      if (location.hash === '#work') {
        if (stage) stage.scrollTop = 0;
        openWork();
      }
    });
  });

  if (track && track.querySelectorAll('.folder-slot').length) {
    var detail = null;   // assigned below; the rail's callbacks close over it
    var rail = window.ProjectRail.create({
      track: track,
      prevButton: prevButton,
      nextButton: nextButton,
      onLockedStep: function (direction) { if (detail) detail.stepSlide(direction); },
      onLockedStart: function () { if (detail) detail.goToSlide(0, true); },
      onLockedEnd: function () { if (detail) detail.goToSlide(detail.slideCount() - 1, true); },
      onIndexChange: function (index, total) {
        if (detail && detail.isOpen()) return;   // the deck owns the readout
        if (indexCurrent) indexCurrent.textContent = pad(index + 1);
        if (status) status.textContent = 'Project ' + (index + 1) + ' of ' + total +
          ': ' + (projects[index] ? projects[index].title : '');
      },
      onProgress: function (progress) {
        if (progressFill) progressFill.style.transform = 'scaleX(' + Math.max(progress, 0.06) + ')';
        // Hero drifts a little against the rail — parallax, not a ride.
        if (stage && !reduceMotion.matches) {
          stage.style.setProperty('--rail-progress', progress.toFixed(4));
        }
      }
    });

    /* ── folder mode: while a project is open the controls walk its pages ── */

    var beatName = document.querySelector('[data-rail-beat-name]');
    var deckSlides = [];

    function paintDeckControls(index, count) {
      if (slideCurrent) slideCurrent.textContent = pad(index + 1);
      if (slideTotal) slideTotal.textContent = pad(count);
      if (prevButton) prevButton.disabled = index <= 0;
      if (nextButton) nextButton.disabled = index >= count - 1;

      var here = deckSlides[index] || {};
      var next = deckSlides[index + 1];
      if (beatName) beatName.textContent = here.title || here.headline || '';
      if (nextButton) {
        nextButton.setAttribute(
          'aria-label',
          next && next.title ? 'Turn to ' + next.title : 'Next page'
        );
      }
      if (prevButton) {
        var prev = deckSlides[index - 1];
        prevButton.setAttribute(
          'aria-label',
          prev && prev.title ? 'Turn back to ' + prev.title : 'Previous page'
        );
      }

      if (deckProgressFill) {
        var through = count > 1 ? (index + 1) / count : 1;
        deckProgressFill.style.transform = 'scaleX(' + through.toFixed(4) + ')';
      }
      if (status) {
        var label = here.title || here.headline || '';
        status.textContent = (label ? label + '. ' : '') +
          'Beat ' + (index + 1) + ' of ' + count;
      }
    }

    function enterDeckMode(index, count) {
      rail.lock();
      slideCounter.hidden = false;
      homeButton.hidden = false;
      deckProgress.hidden = false;
      prevButton.setAttribute('aria-label', 'Previous page');
      nextButton.setAttribute('aria-label', 'Next page');
      prevButton.setAttribute('aria-controls', 'project-detail');
      nextButton.setAttribute('aria-controls', 'project-detail');
      if (indexCurrent) indexCurrent.textContent = pad(index + 1);
      paintDeckControls(0, count);
    }

    function exitDeckMode() {
      rail.unlock();
      slideCounter.hidden = true;
      homeButton.hidden = true;
      deckProgress.hidden = true;
      if (deckProgressFill) deckProgressFill.style.transform = 'scaleX(0)';
      prevButton.setAttribute('aria-label', 'Previous project');
      nextButton.setAttribute('aria-label', 'Next project');
      prevButton.setAttribute('aria-controls', 'work');
      nextButton.setAttribute('aria-controls', 'work');
      if (indexCurrent) indexCurrent.textContent = pad(rail.activeIndex() + 1);
    }

    /* ── cinematic study: a card click opens the motion screen ── */
    var slots = rail.slots();
    book = window.WorkBook.create(document.getElementById('work'));
    var studyRoot = document.querySelector('[data-study]');
    detail = window.ProjectStudy && studyRoot
      ? window.ProjectStudy.create({
        root: studyRoot,
        projects: projects,
        onOpen: function (index) {
          slots.forEach(function (slot, i) {
            var link = slot.querySelector('[data-folder]');
            if (link) link.setAttribute('aria-expanded', i === index ? 'true' : 'false');
          });
          book.set(index);
          lockHomeScroll();
        },
        onClose: function () {
          slots.forEach(function (slot) {
            var link = slot.querySelector('[data-folder]');
            if (link) link.setAttribute('aria-expanded', 'false');
          });
          unlockHomeScroll();
        }
      })
      : null;

    var openQuery = /[?&]open=([^&]+)/.exec(location.search);
    var pageQuery = /[?&]page=([^&]+)/.exec(location.search);
    if (openQuery && detail) {
      var needle = decodeURIComponent(openQuery[1]).replace(/\+/g, ' ').toLowerCase();
      var pageId = pageQuery ? decodeURIComponent(pageQuery[1]).toLowerCase() : '';
      /* "ai" and "ai-workflow" mean AI Workflow, not the "ai" inside Plootus.ai. */
      if (/^ai/.test(needle)) needle = 'workflow';
      projects.some(function (project, i) {
        if (needle.indexOf(project.slug) !== 0) return false;
        detail.open(i, slots[i] && slots[i].querySelector('[data-folder]'), pageId);
        return true;
      });
    }

    function openSlot(slot, trigger, event) {
      if (!slot || !detail) return;
      var index = slots.indexOf(slot);
      if (index < 0) return;
      if (event) event.preventDefault();
      var project = projects[index];
      if (!project) return;
      detail.open(index, trigger || slot.querySelector('[data-folder]'));
    }

    track.addEventListener('click', function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button > 0) return;
      var slot = event.target.closest('.folder-slot');
      if (!slot) return;
      var link = event.target.closest('[data-folder]') || slot.querySelector('[data-folder]');
      // Whole folder — tab, title, body, cover — opens the case.
      openSlot(slot, link, event);
    });

    track.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      var slot = event.target.closest('.folder-slot');
      if (!slot) return;
      var link = event.target.closest('[data-folder]') || slot.querySelector('[data-folder]');
      if (event.target !== link && event.target !== slot) return;
      openSlot(slot, link, event);
    });

    if (homeButton) {
      homeButton.addEventListener('click', function () { if (detail) detail.close(); });
    }

    rail.measure();
    window.addEventListener('resize', function () {
      rail.measure();
      if (stage && !stage.classList.contains('is-detail') && !html.classList.contains('is-study')) enableHomeScroll();
    });

    var workLinks = document.querySelectorAll('[data-nav-work]');
    workLinks.forEach(function (workLink) {
      workLink.addEventListener('click', function (event) {
        event.preventDefault();
        if (stage.classList.contains('is-detail') || (detail && detail.isOpen())) {
          if (detail) detail.close();
          return;
        }
        openWork();
      });
    });

    // Fonts land after first paint and change card widths.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { rail.measure(); });
    }
  }

  wireBeyondTabGlitch();
})();
