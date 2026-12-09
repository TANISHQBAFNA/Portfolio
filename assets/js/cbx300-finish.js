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
  var SCRUB = true;
  var FADE = 0.42;

  var motion = { triggers: [], tweens: [], reduce: false };

  var STEPS = [
    {
      src: 's04-grow-1-home-min.png',
      alt: 'CBX300 phone · Cashflow',
      cap: 'Balance first. Cashflow shows what is available, with Earnings and Spendings right under it, so she reads her position in one glance.'
    },
    {
      src: 's04-grow-2-home.png',
      alt: 'CBX300 phone · Send money',
      cap: 'Send Money shows saved people, so a repeat payment is one tap, not a search.'
    },
    {
      src: 's04-grow-3-multi-entity.png',
      alt: 'CBX300 phone · More than one business',
      cap: 'More cards sit beside Cashflow, and My Task lists Oliver Davis in the place she already looks.'
    }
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
    section.setAttribute('aria-label', 'The app grows with her');
    var stage = el('div', 'cbx-s04__fit');
    var copy = el('div', 'cbx-s04__copy');
    var kicker = el('p', 'cbx-s04__kicker');
    kicker.appendChild(el('span', 'cbx-s04__num', '04'));
    kicker.appendChild(document.createTextNode(' · The app grows with her'));
    copy.appendChild(kicker);
    var h2 = el('h2', 'cbx-s04__title', 'Her business got bigger. The app kept up.');
    if (document.documentElement.classList.contains('is-multiverse')) {
      h2.classList.add('glitch');
      h2.setAttribute('data-text', h2.textContent);
      h2.setAttribute('data-latin', h2.textContent);
    }
    copy.appendChild(h2);
    copy.appendChild(el('p', 'hero__support cbx-s04__lead', 'As Aisha\u2019s business grows, the home screen does not get busier. The same layout keeps her money first, then the people she pays, then the bills that repeat. New tools appear as she needs them, in the places she already looks.'));
    var list = el('ol', 'cbx-s04__beats');
    STEPS.forEach(function (item, i) {
      var li = el('li', 'cbx-s04__beat' + (i ? '' : ' is-on'));
      li.setAttribute('data-beat', String(i));
      li.appendChild(el('span', 'cbx-s04__n', '0' + (i + 1)));
      li.appendChild(el('span', 'cbx-s04__words', item.cap));
      list.appendChild(li);
    });
    copy.appendChild(list);
    var device = phoneGroup(STEPS.map(function (item) {
      return { src: item.src, alt: item.alt };
    }));
    device.classList.add('cbx-s04__phone');
    var phoneCol = el('div', 'cbx-s04__stage');
    phoneCol.appendChild(device);
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'cbx-s04__pointers');
    svg.setAttribute('aria-hidden', 'true');
    stage.appendChild(svg);
    stage.appendChild(copy);
    stage.appendChild(phoneCol);
    section.appendChild(stage);
    return section;
  }

  function buildRole() {
    var section = el('section', 'cbx-s06');
    section.setAttribute('data-cbx-section', '06');
    section.setAttribute('data-cbx-live', '');
    section.setAttribute('data-cbx-role', '');
    section.setAttribute('aria-label', 'Her business got bigger');
    var stage = el('div', 'cbx-s06__fit');
    var h2 = el('h2', 'cbx-s06__title', 'Her business got bigger. Her worries got smaller.');
    if (document.documentElement.classList.contains('is-multiverse')) {
      h2.classList.add('glitch');
      h2.setAttribute('data-text', h2.textContent);
      h2.setAttribute('data-latin', h2.textContent);
    }
    stage.appendChild(h2);
    var view = el('div', 'cbx-s06__viewport');
    var track = el('div', 'cbx-s06__track');
    Qs.forEach(function (item) {
      var panel = el('article', 'cbx-s06__panel');
      var slot = phone(item.src, item.alt);
      slot.classList.add('cbx-s06__proof');
      panel.appendChild(slot);
      var q = el('p', 'cbx-s06__q');
      q.appendChild(el('span', 'cbx-s06__q-text', item.q));
      q.appendChild(el('span', 'cbx-s06__strike'));
      panel.appendChild(q);
      panel.appendChild(el('p', 'cbx-s06__a', item.a));
      track.appendChild(panel);
    });
    view.appendChild(track);
    stage.appendChild(view);
    var foot = el('div', 'cbx-s06__foot');
    foot.appendChild(el('p', 'cbx-s06__count', '1 / 3'));
    var bar = el('div', 'cbx-s06__bar');
    bar.appendChild(el('span', 'cbx-s06__bar-fill'));
    foot.appendChild(bar);
    stage.appendChild(foot);
    stage.appendChild(el('p', 'cbx-s06__note', 'Lisa Charlie is a demo brand. Aisha is a representative story.'));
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

  /* Last beat holds about 40vh after it is fully in. */
  var GROW_TAIL = 0.4;
  var GROW_IN = 0.18;

  function growSpan(n) {
    return n * 0.9;
  }

  function showGrow(section, index) {
    var pics = section.querySelectorAll('.cbx-s04__phone .cbx-fin__pic');
    var beats = section.querySelectorAll('.cbx-s04__beat');
    Array.prototype.forEach.call(pics, function (pic, i) {
      pic.style.opacity = i === index ? '1' : '0';
    });
    Array.prototype.forEach.call(beats, function (beat, i) {
      beat.classList.toggle('is-on', i === index);
      beat.style.opacity = i === index ? '1' : '0.45';
    });
  }

  function placePointers(section) {
    var svg = section.querySelector('.cbx-s04__pointers');
    var fitEl = section.querySelector('.cbx-s04__fit');
    var phone = section.querySelector('.cbx-s04__phone');
    var words = section.querySelector('.cbx-s04__beat.is-on .cbx-s04__words');
    if (!svg || !fitEl || !phone || !words) return;
    var narrow = window.matchMedia && window.matchMedia('(max-width: 1023px)').matches;
    if (narrow) {
      svg.setAttribute('hidden', '');
      svg.textContent = '';
      return;
    }
    svg.removeAttribute('hidden');
    var root = fitEl.getBoundingClientRect();
    var screen = phone.querySelector('.device-iphone__screen') || phone;
    var sr = screen.getBoundingClientRect();
    var beat = words.closest('.cbx-s04__beat');
    var idx = beat ? parseInt(beat.getAttribute('data-beat') || '0', 10) : 0;
    if (!isFinite(idx) || idx < 0) idx = 0;
    /* 01 Cashflow card, 02 Send Money row, 03 the card beside Cashflow / My Task. */
    var anchors = [0.30, 0.56, 0.64];
    var ay = anchors[Math.min(idx, anchors.length - 1)];
    var rects = words.getClientRects();
    var right = 0;
    var j;
    for (j = 0; j < rects.length; j += 1) {
      if (rects[j].right > right) right = rects[j].right;
    }
    var br = words.getBoundingClientRect();
    var x1 = sr.left - root.left;
    var y1 = sr.top + sr.height * ay - root.top;
    var x2 = (right || br.right) - root.left + 12;
    var y2 = br.top + br.height / 2 - root.top;
    svg.setAttribute('viewBox', '0 0 ' + root.width + ' ' + root.height);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" />';
  }

  function bindGrow(section) {
    var gsap = window.gsap;
    section.dataset.bound = motion.reduce ? 'reduce' : (gsap ? 'motion' : 'nogsap');
    fit(section);
    showGrow(section, 0);
    if (motion.reduce || !gsap) {
      section.classList.add('is-static');
      placePointers(section);
      return;
    }
    var pics = section.querySelectorAll('.cbx-s04__phone .cbx-fin__pic');
    var beats = section.querySelectorAll('.cbx-s04__beat');
    if (pics.length < 2 || beats.length < 2) return;
    var n = pics.length;
    gsap.set(pics, { opacity: 0 });
    gsap.set(pics[0], { opacity: 1 });
    gsap.set(beats, { opacity: 0.45 });
    gsap.set(beats[0], { opacity: 1 });
    var tl = gsap.timeline({ paused: true });
    /* Phone and beat share one progress. A rest on a beat is opacity 1;
       the crossfade is only the first slice of the next beat. */
    tl.to({}, { duration: 0.01 }, growSpan(n));
    function paintGrow(progress) {
      var span = growSpan(n);
      var beat = 0.9;
      var t = Math.min(span, Math.max(0, progress) * span);
      var fade = 0.18;
      var idx = Math.min(n - 1, Math.floor(t / beat + 0.0001));
      var frac = (t - idx * beat) / beat;
      var opP = [];
      var opB = [];
      var i;
      for (i = 0; i < n; i += 1) {
        opP[i] = 0;
        opB[i] = 0.45;
      }
      if (idx <= 0 || frac >= fade) {
        var on = Math.max(0, Math.min(n - 1, idx));
        opP[on] = 1;
        opB[on] = 1;
      } else {
        var half = fade * 0.5;
        var prev = idx - 1;
        if (frac < half) {
          var k = frac / half;
          opP[prev] = 1 - k;
          opP[idx] = 0;
          opB[prev] = 1 - (0.55 * k);
          opB[idx] = 0.45;
        } else {
          var k2 = (frac - half) / half;
          opP[prev] = 0;
          opP[idx] = k2;
          opB[prev] = 0.45;
          opB[idx] = 0.45 + (0.55 * k2);
        }
      }
      var best = 0;
      for (i = 1; i < n; i += 1) {
        if (opB[i] > opB[best]) best = i;
      }
      for (i = 0; i < n; i += 1) {
        pics[i].style.opacity = String(opP[i]);
        beats[i].style.opacity = String(opB[i]);
        beats[i].classList.toggle('is-on', i === best);
      }
    }
    paintGrow(0);
    var st = window.ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: function () { return '+=' + Math.round((window.innerHeight || 800) * growSpan(n)); },
      pin: true,
      pinSpacing: true,
      pinType: 'fixed',
      scrub: SCRUB,
      animation: tl,
      anticipatePin: 1,
      refreshPriority: -2,
      onToggle: function (self) { pinOn(self.isActive); },
      onUpdate: function (self) {
        paintGrow(self.progress);
        placePointers(section);
      }
    });
    markBeats(section, tl.duration(), [0.45, 1.35, 2.25].slice(0, n));
    motion.tweens.push(tl);
    motion.triggers.push(st);
    placePointers(section);
    if (!motion.onResize) {
      motion.onResize = function () {
        var grow = document.querySelector('[data-cbx-grow]');
        if (grow) placePointers(grow);
      };
      window.addEventListener('resize', motion.onResize);
    }
  }

  function bindRole(section) {
    var gsap = window.gsap;
    if (motion.reduce || !gsap) {
      section.classList.add('is-static');
      return;
    }
    var fit = section.querySelector('.cbx-s06__fit');
    var track = section.querySelector('.cbx-s06__track');
    var panels = section.querySelectorAll('.cbx-s06__panel');
    var strikes = section.querySelectorAll('.cbx-s06__strike');
    var count = section.querySelector('.cbx-s06__count');
    var fill = section.querySelector('.cbx-s06__bar-fill');
    if (!track || !panels.length) return;
    /* Scroll budget, in screens: the section rises over 05 (RISE), one screen
       per answer step, a short hold, then the next-project sheet rises over
       the close (LEAVE). */
    var RISE = 0.55;
    var steps = panels.length - 1;
    var hold = 0.3;
    var LEAVE = 1;
    var units = RISE + steps + hold + LEAVE;
    var pitch = 0;
    var parts = [];
    var i;
    for (i = 0; i < panels.length; i += 1) {
      parts.push({
        proof: panels[i].querySelector('.cbx-s06__proof'),
        q: panels[i].querySelector('.cbx-s06__q'),
        a: panels[i].querySelector('.cbx-s06__a')
      });
    }
    function clamp(v) { return Math.max(0, Math.min(1, v)); }
    function measure() {
      pitch = panels.length > 1 ? panels[1].offsetLeft - panels[0].offsetLeft : panels[0].offsetWidth;
    }
    function paint(progress) {
      var t = clamp(progress) * units;
      var rise = 1 - clamp(t / RISE);
      if (fit) fit.style.setProperty('--s06-rise', rise.toFixed(4));
      var pos = Math.max(0, Math.min(steps, t - RISE));
      if (!pitch) measure();
      track.style.transform = 'translate3d(' + (-pos * pitch).toFixed(2) + 'px,0,0)';
      var idx = Math.min(steps, Math.floor(pos + 0.5));
      var k;
      for (k = 0; k < parts.length; k += 1) {
        var d = Math.min(1, Math.abs(k - pos));
        var copyOp = clamp(1 - 2 * d);
        var part = parts[k];
        if (part.proof) {
          part.proof.style.opacity = (1 - 0.65 * d).toFixed(3);
          part.proof.style.transform = 'scale(' + (1 - 0.08 * d).toFixed(4) + ')';
        }
        if (part.q) part.q.style.opacity = copyOp.toFixed(3);
        if (part.a) part.a.style.opacity = copyOp.toFixed(3);
        var strike = k === 0 ? clamp((t - RISE * 0.55) / (RISE * 0.45)) : clamp((pos - k + 0.2) / 0.2);
        if (strikes[k]) strikes[k].style.transform = 'scaleX(' + strike.toFixed(3) + ')';
      }
      if (count) count.textContent = (idx + 1) + ' / ' + panels.length;
      if (fill) fill.style.transform = 'scaleX(' + ((idx + 1) / panels.length).toFixed(4) + ')';
    }
    gsap.set(strikes, { transformOrigin: '0% 50%' });
    measure();
    paint(0);
    var tl = gsap.timeline({ paused: true });
    tl.to({}, { duration: units });
    var st = window.ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: function () { return '+=' + Math.round((window.innerHeight || 800) * units); },
      pin: true,
      pinSpacing: true,
      pinType: 'fixed',
      scrub: true,
      animation: tl,
      anticipatePin: 0,
      invalidateOnRefresh: true,
      refreshPriority: -4,
      onRefresh: function (self) { measure(); paint(self.progress); },
      onToggle: function (self) { pinOn(self.isActive); },
      onUpdate: function (self) { paint(self.progress); }
    });
    markBeats(section, tl.duration(), [RISE, RISE + 1, RISE + 2]);
    section._cbxUnits = units;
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
    /* The sheet rises while 06 is still pinned underneath, so there is never
       an empty screen between the close and "Next project". */
    tl.to(sheet, { y: '0%', duration: 1, ease: 'none' }, 0);
    tl.to({}, { duration: 0.3 }, 1);
    var st = window.ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: function () { return '+=' + Math.round((window.innerHeight || 800) * tl.duration()); },
      pin: true,
      pinSpacing: true,
      pinType: 'fixed',
      scrub: SCRUB,
      animation: tl,
      anticipatePin: 0,
      invalidateOnRefresh: true,
      refreshPriority: -5,
      onToggle: function (self) { pinOn(self.isActive); }
    });
    markBeats(section, tl.duration(), [1]);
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
    if (motion.onResize) {
      window.removeEventListener('resize', motion.onResize);
      motion.onResize = null;
    }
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
