/**
 * CBX300 Sections 04–06 and the coffee-curtain ending.
 * Same stage, type and ScrollTrigger grammar as Sections 01–03.
 * Lisa Charlie is a demo brand. Aisha is a representative story.
 */
window.Cbx300Finish = (function () {
  'use strict';

  var IMG = 'assets/img/cbx300/';
  var STAGE_W = 1440;
  var STAGE_H = 900;
  var PX = 170;
  var SCRUB = 1.0;

  var motion = { triggers: [], tweens: [], reduce: false };

  var STEPS = [
    { src: 's04-grow-1-home-min.png', alt: 'CBX300 phone · Add beneficiary', cap: 'Just Add Beneficiary, DEWA, SEWA and a card offer.' },
    { src: 's04-grow-2-home.png', alt: 'CBX300 phone · Send money', cap: 'Send Money shows saved people. DEWA is on Autopay.' },
    { src: 's04-grow-3-multi-entity.png', alt: 'CBX300 phone · More than one business', cap: 'Her next business sits beside Cashflow. My Task lists Oliver Davis.' }
  ];

  var TRUST = [
    {
      id: 'trust',
      hero: 'phone',
      noDesk: true,
      kicker: '',
      people: [],
      ask: 'Who is on my team?',
      focus: '',
      openShot: 'users',
      phoneShots: [
        { id: 'users', src: IMG + 's05-user-management.png', alt: 'CBX300 phone · User management' },
        { id: 'roles', src: IMG + 's05-access-roles.png', alt: 'CBX300 phone · Access and roles' },
        { id: 'limits', src: IMG + 's05-limits.png', alt: 'CBX300 phone · Limits' }
      ],
      region: { phone: '[data-ans-device="phone"]', desk: null },
      pointers: [
        {
          worry: 'Who has access?',
          does: 'Two lists: Active Users and Pending Approval, each person with a role.',
          shot: 'users',
          rect: { x: 8, y: 26, w: 84, h: 58 },
          dot: { x: 50, y: 50.5 },
          device: 'phone'
        },
        {
          worry: 'What can a new person do?',
          does: 'The form sets the role, the group, and how they sign in.',
          shot: 'roles',
          rect: { x: 5, y: 28, w: 90, h: 40 },
          device: 'phone'
        },
        {
          worry: 'What if someone pays too much?',
          does: 'Each person has a limit per day and per payment.',
          shot: 'limits',
          rect: { x: 5, y: 30, w: 90, h: 36 },
          device: 'phone'
        }
      ]
    }
  ];

  var ROLES = [
    { lab: 'Role', text: 'Lead product designer, design system and end-to-end screens' },
    { lab: 'When', text: 'Jan 2026 – present' },
    { lab: 'Scope', text: 'Mobile and web, design system to delivery' }
  ];

  var Qs = [
    { src: 's03-ch1-phone-home.png', alt: 'CBX300 phone · Earnings under the balance', q: 'Did the client pay yet?', a: 'Earnings sits under her balance.' },
    { src: 's03-ch2-phone-liquidity.png', alt: 'CBX300 phone · Liquidity', q: 'Can I afford her salary?', a: 'She can see what is really hers, and a payment can repeat monthly.' },
    { src: 's03-ch3-phone-slide-to-approve.png', alt: 'CBX300 phone · Slide to approve', q: 'Who’s waiting on me?', a: 'One list, one slide.' }
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function picture(src, alt, w, h) {
    var pic = document.createElement('picture');
    pic.className = 'cbx-fin__pic';
    var source = document.createElement('source');
    source.type = 'image/webp';
    source.srcset = src.replace(/\.png$/, '.webp');
    var img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.width = w;
    img.height = h;
    img.decoding = 'async';
    pic.appendChild(source);
    pic.appendChild(img);
    return pic;
  }

  function pfMark(pic, src) {
    if (!src || (src.indexOf('s03-ch1-phone-home') === -1 && src.indexOf('s04-grow-2-home') === -1)) return;
    var mark = el('span', 'device-pf');
    mark.setAttribute('aria-hidden', 'true');
    pic.appendChild(mark);
  }

  function iphoneButtons(dev) {
    dev.appendChild(el('i', 'device-iphone__island'));
    ['action', 'vol-up', 'vol-dn', 'power'].forEach(function (name) {
      dev.appendChild(el('i', 'device-iphone__btn is-' + name));
    });
  }

  function phone(src, alt) {
    return phoneGroup([{ src: src, alt: alt }]);
  }

  function phoneGroup(items) {
    var dev = el('div', 'cbx-fin__phone device-iphone');
    var screen = el('div', 'device-iphone__screen');
    screen.setAttribute('data-ans-screen', '');
    items.forEach(function (item, i) {
      var pic = picture(IMG + item.src, item.alt, 440, 956);
      pic.setAttribute('data-pair', String(i));
      if (i) pic.style.opacity = '0';
      screen.appendChild(pic);
    });
    dev.appendChild(screen);
    iphoneButtons(dev);
    return dev;
  }

  function explodePairs(section) {
    ['.cbx-s04__chosen', '.cbx-s04__dropped'].forEach(function (sel) {
      var box = section.querySelector(sel);
      if (!box) return;
      var dev = box.querySelector('.device-iphone');
      if (!dev) return;
      var pics = Array.prototype.slice.call(dev.querySelectorAll('.cbx-fin__pic'));
      pics.forEach(function (pic, i) {
        pic.style.opacity = '1';
        if (i === 0) return;
        var clone = dev.cloneNode(true);
        var screen = clone.querySelector('.device-iphone__screen');
        screen.innerHTML = '';
        screen.appendChild(pic);
        box.appendChild(clone);
      });
    });
  }

  function fit(section) {
    var s = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
    if (!isFinite(s) || s <= 0) s = 1;
    section.style.setProperty('--ans-scale', String(s));
    return s;
  }

  function pinOn(on) {
    document.documentElement.classList.toggle('is-cbx-finish-pin', !!on);
  }

  /* Settled frames only. A pause lands on the beat already reached,
     never on a later one, and never on the pin start by default. */
  function beatSnap(section) {
    return {
      snapTo: function (value) {
        var times = section._cbxBeats || [];
        var dur = section._cbxDur || 1;
        if (!times.length || !dur) return value;
        var t = value * dur;
        var last = times[times.length - 1];
        var exitAt = last + Math.min(0.35, Math.max(0.12, (dur - last) * 0.45));
        if (t > exitAt) return value;
        var prev = null;
        var i;
        for (i = 0; i < times.length; i += 1) {
          if (times[i] <= t + 0.04) prev = times[i];
          else break;
        }
        if (prev == null) return value;
        return prev / dur;
      },
      delay: 0.18,
      duration: { min: 0.35, max: 0.85 },
      ease: 'sine.inOut',
      inertia: false
    };
  }

  function markBeats(section, dur, times) {
    section._cbxDur = dur || 1;
    section._cbxBeats = times;
  }

  function buildGrow() {
    var section = el('section', 'cbx-s04');
    section.setAttribute('data-cbx-section', '04');
    section.setAttribute('data-cbx-live', '');
    section.setAttribute('data-cbx-grow', '');
    section.setAttribute('aria-label', 'She grows, the app grows');
    var stage = el('div', 'cbx-s04__fit');
    var kicker = el('p', 'cbx-s04__kicker');
    kicker.appendChild(el('span', 'cbx-s04__num', '04'));
    kicker.appendChild(document.createTextNode(' · The app grows with her'));
    stage.appendChild(kicker);
    var h2 = el('h2', 'cbx-s04__title', 'Her business got bigger. The app kept up.');
    if (document.documentElement.classList.contains('is-multiverse')) {
      h2.classList.add('glitch');
      h2.setAttribute('data-text', h2.textContent);
      h2.setAttribute('data-latin', h2.textContent);
    }
    var device = phoneGroup(STEPS.map(function (item) {
      return { src: item.src, alt: item.alt };
    }));
    device.classList.add('cbx-s04__phone');
    var caps = el('div', 'cbx-s04__caps');
    STEPS.forEach(function (item, i) {
      var cap = el('p', 'cbx-s04__cap' + (i ? '' : ' is-on'), item.cap);
      cap.setAttribute('data-cap', String(i));
      caps.appendChild(cap);
    });
    stage.appendChild(h2);
    stage.appendChild(device);
    stage.appendChild(caps);
    section.appendChild(stage);
    return section;
  }

  function buildRole() {
    var section = el('section', 'cbx-s06');
    section.setAttribute('data-cbx-section', '06');
    section.setAttribute('data-cbx-live', '');
    section.setAttribute('data-cbx-role', '');
    section.setAttribute('aria-label', 'Outcome and my role');
    var stage = el('div', 'cbx-s06__fit');
    var beat = el('div', 'cbx-s06__beat is-worry');
    var h2 = el('h2', 'cbx-s06__title', 'Her business got bigger. Her worries got smaller.');
    if (document.documentElement.classList.contains('is-multiverse')) {
      h2.classList.add('glitch');
      h2.setAttribute('data-text', h2.textContent);
      h2.setAttribute('data-latin', h2.textContent);
    }
    beat.appendChild(h2);
    var row = el('div', 'cbx-s06__illos cbx-ink');
    Qs.forEach(function (item) {
      var col = el('div', 'cbx-s06__illo');
      var slot = phone(item.src, item.alt);
      slot.classList.add('cbx-s06__proof');
      col.appendChild(slot);
      var q = el('p', 'cbx-s06__q');
      q.appendChild(el('span', 'cbx-s06__q-text', item.q));
      q.appendChild(el('span', 'cbx-s06__strike'));
      col.appendChild(q);
      col.appendChild(el('p', 'cbx-s06__a', item.a));
      row.appendChild(col);
    });
    beat.appendChild(row);
    var role = el('div', 'cbx-s06__beat is-role');
    var phoneSlot = phone('s06-welcome.png', 'CBX300 phone · Welcome');
    phoneSlot.classList.add('cbx-s06__phone');
    var rows = el('div', 'cbx-s06__rows');
    ROLES.forEach(function (item) {
      var line = el('div', 'cbx-s06__row');
      line.appendChild(el('p', 'cbx-s06__lab', item.lab));
      line.appendChild(el('p', 'cbx-s06__text', item.text));
      rows.appendChild(line);
    });
    rows.appendChild(el('p', 'cbx-s06__note', 'Lisa Charlie is a demo brand. Aisha is a representative story.'));
    role.appendChild(phoneSlot);
    role.appendChild(rows);
    stage.appendChild(beat);
    stage.appendChild(role);
    section.appendChild(stage);
    return section;
  }

  function buildEnd() {
    var section = el('section', 'cbx-end');
    section.setAttribute('data-cbx-end', '');
    section.setAttribute('aria-label', 'Next project');
    var sheet = el('div', 'cbx-end__sheet');
    var inner = el('div', 'cbx-end__inner');
    var title = el('p', 'cbx-end__kicker', 'Next project');
    if (document.documentElement.classList.contains('is-multiverse')) {
      title.classList.add('glitch');
      title.setAttribute('data-text', 'Next project');
      title.setAttribute('data-latin', 'Next project');
    }
    var card = el('button', 'cbx-end__card work-card');
    card.type = 'button';
    var cap = el('span', 'cbx-end__cap');
    cap.appendChild(el('span', 'work-card__title', 'Plootus.ai'));
    cap.appendChild(el('span', 'work-card__caption', 'AI · Sales · Agents that call, dashboards that read'));
    card.appendChild(cap);
    card.addEventListener('click', function () {
      window.dispatchEvent(new CustomEvent('cbx-open-next'));
    });
    var back = el('button', 'cbx-end__back', 'Back to all work');
    back.type = 'button';
    back.addEventListener('click', function () {
      window.dispatchEvent(new CustomEvent('cbx-close-study'));
    });
    inner.appendChild(title);
    inner.appendChild(card);
    inner.appendChild(back);
    sheet.appendChild(inner);
    section.appendChild(sheet);
    return section;
  }

  function fillIllos(section) {
    Array.prototype.forEach.call(section.querySelectorAll('[data-illo]'), function (slot) {
      var src = slot.getAttribute('data-illo');
      window.fetch(src).then(function (res) { return res.text(); }).then(function (markup) {
        slot.innerHTML = markup;
        var svg = slot.querySelector('svg');
        if (svg) {
          svg.classList.add('cbx-s06__art');
          svg.setAttribute('aria-hidden', 'true');
        }
      }).catch(function () {
        var img = document.createElement('img');
        img.src = src;
        img.alt = '';
        slot.appendChild(img);
      });
    });
  }

  function showGrow(section, index) {
    var pics = section.querySelectorAll('.cbx-s04__phone .cbx-fin__pic');
    var caps = section.querySelectorAll('.cbx-s04__cap');
    Array.prototype.forEach.call(pics, function (pic, i) {
      pic.style.opacity = i === index ? '1' : '0';
    });
    Array.prototype.forEach.call(caps, function (cap, i) {
      cap.classList.toggle('is-on', i === index);
    });
  }

  function bindGrow(section) {
    var gsap = window.gsap;
    section.dataset.bound = motion.reduce ? 'reduce' : (gsap ? 'motion' : 'nogsap');
    fit(section);
    showGrow(section, 0);
    if (motion.reduce || !gsap) {
      section.classList.add('is-static');
      return;
    }
    var pics = section.querySelectorAll('.cbx-s04__phone .cbx-fin__pic');
    var caps = section.querySelectorAll('.cbx-s04__cap');
    if (pics.length < 3 || caps.length < 3) return;
    var tl = gsap.timeline({ paused: true });
    tl.to({}, { duration: 1.4 }, 0);
    tl.to(pics[0], { opacity: 0, duration: 0.45, ease: 'sine.inOut' }, 1.5);
    tl.to(pics[1], { opacity: 1, duration: 0.45, ease: 'sine.inOut' }, 1.5);
    tl.to(caps[0], { opacity: 0, duration: 0.35, ease: 'sine.inOut' }, 1.45);
    tl.to(caps[1], { opacity: 1, duration: 0.45, ease: 'power3.out' }, 1.65);
    tl.to({}, { duration: 2.2 }, 2.1);
    tl.to(pics[1], { opacity: 0, duration: 0.45, ease: 'sine.inOut' }, 4.4);
    tl.to(pics[2], { opacity: 1, duration: 0.45, ease: 'sine.inOut' }, 4.4);
    tl.to(caps[1], { opacity: 0, duration: 0.35, ease: 'sine.inOut' }, 4.35);
    tl.to(caps[2], { opacity: 1, duration: 0.45, ease: 'power3.out' }, 4.55);
    tl.to({}, { duration: 2.2 }, 5.0);
    var st = window.ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: function () { return '+=' + Math.round(tl.duration() * PX); },
      pin: true,
      pinSpacing: true,
      pinType: 'fixed',
      scrub: SCRUB,
      animation: tl,
      anticipatePin: 1,
      refreshPriority: -2,
      snap: beatSnap(section),
      onToggle: function (self) { pinOn(self.isActive); }
    });
    markBeats(section, tl.duration(), [0.7, 3.1, 5.8]);
    motion.tweens.push(tl);
    motion.triggers.push(st);
  }

  function bindRole(section) {
    var gsap = window.gsap;
    fillIllos(section);
    fit(section);
    if (motion.reduce || !gsap) {
      section.classList.add('is-static');
      return;
    }
    var illos = section.querySelectorAll('.cbx-s06__illo');
    var strikes = section.querySelectorAll('.cbx-s06__strike');
    var answers = section.querySelectorAll('.cbx-s06__a');
    var worry = section.querySelector('.is-worry');
    var role = section.querySelector('.is-role');
    var rows = section.querySelectorAll('.cbx-s06__row');
    gsap.set(illos, { y: 40, opacity: 0 });
    gsap.set(strikes, { scaleX: 0, transformOrigin: '0 50%' });
    gsap.set(answers, { opacity: 0, y: 16 });
    gsap.set(role, { opacity: 0, y: 40 });
    var tl = gsap.timeline({ paused: true });
    var beats;
    var narrow = window.matchMedia && window.matchMedia('(max-width: 859px)').matches;
    if (narrow && illos.length > 1) {
      /* Phones stack at this width, so one snap was jumping from the
         first answer to Role. Each answer gets its own held beat. */
      beats = [];
      var t = 0.2;
      var i;
      for (i = 0; i < illos.length; i += 1) {
        if (i) {
          tl.to(illos[i - 1], { opacity: 0, y: -12, duration: 0.35, ease: 'power2.inOut' }, t);
          tl.to(answers[i - 1], { opacity: 0, duration: 0.3, ease: 'power2.inOut' }, t);
          t += 0.32;
        }
        tl.to(illos[i], { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, t);
        tl.to(strikes[i], { scaleX: 1, duration: 0.4, ease: 'sine.inOut' }, t + 0.25);
        tl.to(answers[i], { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, t + 0.35);
        var held = t + 0.95;
        beats.push(held);
        tl.to({}, { duration: 1.6 }, held);
        t = held + 1.6;
      }
      tl.to(worry, { opacity: 0, duration: 0.4, ease: 'power2.inOut' }, t);
      tl.to(role, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, t + 0.15);
      tl.fromTo(rows, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power3.out' }, t + 0.4);
      beats.push(t + 1.2);
      tl.to({}, { duration: 1.6 }, t + 1.2);
    } else {
      tl.to(illos, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.15 }, 0.2);
      tl.to(strikes, { scaleX: 1, duration: 0.6, ease: 'sine.inOut', stagger: 0.1 }, 1.1);
      tl.to(answers, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.1 }, 1.5);
      tl.to({}, { duration: 2.2 }, 2.2);
      tl.to(worry, { x: -80, opacity: 0, duration: 0.85, ease: 'power2.inOut' }, 4.4);
      tl.to(role, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }, 4.7);
      tl.fromTo(rows, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }, 5.1);
      tl.to({}, { duration: 2.4 }, 6.0);
      beats = [2.6, 6.6].filter(function (beat) { return beat < tl.duration() - 0.1; });
    }
    var st = window.ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: function () { return '+=' + Math.round(tl.duration() * PX); },
      pin: true,
      pinSpacing: true,
      pinType: 'fixed',
      scrub: SCRUB,
      animation: tl,
      anticipatePin: 1,
      refreshPriority: -4,
      snap: beatSnap(section),
      onToggle: function (self) { pinOn(self.isActive); }
    });
    markBeats(section, tl.duration(), beats);
    motion.tweens.push(tl);
    motion.triggers.push(st);
  }

  function curtainColor() {
    var html = document.documentElement;
    if (html.classList.contains('is-multiverse') && html.classList.contains('is-print')) return '#f3eee4';
    if (html.classList.contains('is-multiverse') && html.classList.contains('is-dark')) return '#0e1018';
    return '#1E1510';
  }

  function bindEnd(section) {
    var gsap = window.gsap;
    var sheet = section.querySelector('.cbx-end__sheet');
    sheet.style.background = curtainColor();
    if (motion.reduce || !gsap) {
      section.classList.add('is-static');
      gsap && gsap.set(sheet, { y: '0%' });
      return;
    }
    gsap.set(sheet, { y: '100%' });
    var tl = gsap.timeline({ paused: true });
    tl.to(sheet, { y: '0%', duration: 0.9, ease: 'power3.inOut' }, 0);
    tl.to({}, { duration: 0.45 }, 0.9);
    var jumped = false;
    var st = window.ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: function () { return '+=' + Math.round(tl.duration() * PX); },
      pin: true,
      pinSpacing: true,
      pinType: 'fixed',
      scrub: SCRUB,
      animation: tl,
      anticipatePin: 1,
      refreshPriority: -5,
      snap: beatSnap(section),
      onToggle: function (self) { pinOn(self.isActive); },
      onLeave: function (self) {
        if (jumped || self.direction < 0) return;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY < max - 120) return;
        jumped = true;
        window.dispatchEvent(new CustomEvent('cbx-open-next'));
      }
    });
    markBeats(section, tl.duration(), [0.95]);
    motion.tweens.push(tl);
    motion.triggers.push(st);
  }

  function finishBeatYs() {
    if (!window.ScrollTrigger) return null;
    var ys = null;
    window.ScrollTrigger.getAll().forEach(function (st) {
      if (!st.isActive || !st.pin || !st.trigger) return;
      var t = st.trigger;
      if (!t._cbxBeats || !t._cbxBeats.length) return;
      var dur = t._cbxDur || 1;
      var span = Math.max(1, st.end - st.start);
      var out = [];
      var prev = -1e9;
      t._cbxBeats.forEach(function (tm) {
        var y = st.start + span * (tm / dur);
        if (y - prev > 16) out.push(Math.round(y));
        prev = y;
      });
      ys = out;
    });
    return ys;
  }

  function build(world) {
    if (!world) return;
    world.appendChild(buildGrow());
    if (window.Cbx300Answers && window.Cbx300Answers.build) {
      world.appendChild(window.Cbx300Answers.build({
        chapters: TRUST,
        num: '05',
        title: 'Trust and team',
        attr: 'data-cbx-trust',
        aria: 'Trust and team',
        refreshPriority: -3
      }));
    }
    world.appendChild(buildRole());
    world.appendChild(buildEnd());
  }

  function kill() {
    pinOn(false);
    motion.tweens.forEach(function (tl) { if (tl && tl.kill) tl.kill(); });
    motion.triggers.forEach(function (st) { if (st && st.kill) st.kill(); });
    motion.tweens = [];
    motion.triggers = [];
  }

  function bind(world, opts) {
    kill();
    opts = opts || {};
    motion.reduce = !!(opts.reduce || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    var grow = world && world.querySelector('[data-cbx-grow]');
    var role = world && world.querySelector('[data-cbx-role]');
    var end = world && world.querySelector('[data-cbx-end]');
    if (grow) bindGrow(grow);
    if (role) bindRole(role);
    if (end) bindEnd(end);
    if (window.Cbx300Case && window.Cbx300Case.installBeatWheel) {
      window.Cbx300Case.installBeatWheel('finish', {
        active: function () {
          if (motion.reduce) return false;
          if (document.documentElement.classList.contains('is-cbx-finish-pin')) return true;
          var y = window.scrollY || 0;
          var on = false;
          if (!window.ScrollTrigger) return false;
          window.ScrollTrigger.getAll().forEach(function (st) {
            var t = st.trigger;
            if (!t || !st.pin || !t._cbxBeats) return;
            if (y >= st.start + 1 && y < st.end - 1) on = true;
          });
          return on;
        },
        beats: finishBeatYs
      });
    }
  }

  return { build: build, bind: bind, kill: kill };
})();
