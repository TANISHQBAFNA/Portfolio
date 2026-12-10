/**
 * CBX300 Section 03 — How our bank answers her.
 * Layout is fixed per worry. Scroll only swaps the answer.
 * Lisa Charlie is a demo brand. Aisha is a representative example.
 */
window.Cbx300Answers = (function () {
  'use strict';

  var STAGE_W = 1440;
  var STAGE_H = 900;
  /* One answer per 60vh. Nine answers is 5.4 screens, under the 6-screen cap. */
  var STEP_VH = 0.6;
  var SCRUB = true;

  var motion = {
    mm: null,
    triggers: [],
    tween: null,
    pin: null,
    reduce: false,
    fit: null
  };

  var IMG = 'assets/img/cbx300/';

  var CHAPTERS = [
    {
      id: 'solo',
      hero: 'both',
      kicker: '',
      people: [],
      ask: 'Did the client pay\u00a0yet?',
      focus: '',
      phoneShots: [
        { id: 'home', src: IMG + 's03-ch1-phone-home.png', alt: 'CBX300 phone · Home' }
      ],
      openShot: 'home',
      deskShots: [
        { id: 'dash', src: IMG + 's03-ch1-web-dashboard.png', alt: 'CBX300 web · Dashboard' }
      ],
      openDesk: 'dash',
      deskShot: IMG + 's03-ch1-web-dashboard.png',
      deskAlt: 'CBX300 web · Dashboard',
      deskTitle: 'Dashboard',
      region: {
        phone: '[data-ans-device="phone"] [data-ans-screen]',
        desk: '[data-ans-device="desk"] [data-ans-screen]'
      },
      pointers: [
        { worry: '', does: 'Earnings sits right under her balance: 2,164,200.00 AED.', why: 'A freelancer checks between jobs, on her phone. Money in sits right next to her total, so she knows if the client paid without opening a statement.', shot: 'home', deskShot: 'dash', rect: { x: 6, y: 40, w: 40, h: 8 }, dot: { x: -1.5, y: 40.5 }, device: 'phone', a: 'c', off: 0 },
        { worry: 'What’s in the business today?', does: 'On the laptop, Cash Overview comes first: 4,369,500.50 AED.', why: 'At her desk she wants the whole business at once. The total comes first, and each account sits one click below it.', shot: 'home', deskShot: 'dash', rect: { x: 22, y: 24, w: 28, h: 10 }, dot: { x: 60, y: 23 }, device: 'desk', a: 'c', off: 0 }
      ]
    },
    {
      id: 'hire',
      hero: 'both',
      kicker: '',
      people: [],
      ask: 'Can I afford her salary this month?',
      focus: '',
      /* ponytail: no desk screen for this worry, so the laptop stays on the cash dashboard */
      deskShots: [
        { id: 'dash', src: IMG + 's03-ch1-web-dashboard.png', alt: 'CBX300 web · Dashboard' }
      ],
      openDesk: 'dash',
      phoneShots: [
        { id: 'liq', src: IMG + 's03-ch2-phone-liquidity.png', alt: 'CBX300 phone · Liquidity' },
        { id: 'recur', src: IMG + 's03-ch2-phone-recurring.png', alt: 'CBX300 phone · Recurring payment' }
      ],
      openShot: 'liq',
      region: { phone: '[data-ans-device="phone"]', desk: null },
      pointers: [
        { worry: 'Is this money really mine?', does: 'Liquidity shows the cash she can use: 7,106,211.00 AED.', why: 'An overdraft looks like money but isn\'t hers. We split her own cash from her credit line, so salary never comes out of borrowed money by mistake.', shot: 'liq', rect: { x: 5, y: 50, w: 90, h: 14 }, device: 'phone', a: 'c', off: 0 },
        { worry: 'When does the rest free up?', does: 'Deposits show what frees up in 7 days and in 30 days.', why: 'Payday is fixed; deposits are not. Showing when locked money frees up turns "can I?" into "when can I?".', shot: 'liq', rect: { x: 5, y: 68, w: 90, h: 16 }, dot: { x: 78, y: 64 }, device: 'phone', a: 'c', off: 0 },
        { worry: 'Can it repeat by itself?', does: 'She sets it once. Frequency: Monthly.', why: 'Salary is the same every month. Setting it once removes a monthly chore and the risk of a missed payday.', shot: 'recur', rect: { x: 8, y: 12, w: 70, h: 8 }, dot: { x: 78, y: 47 }, device: 'phone', a: 'c', off: 0 }
      ]
    },
    {
      id: 'team',
      hero: 'both',
      kicker: '',
      people: [],
      ask: 'Who’s waiting on me today?',
      focus: '',
      phoneShots: [
        { id: 'task', src: IMG + 's03-ch3-phone-mytask.png', alt: 'CBX300 phone · My Task' },
        { id: 'slide', src: IMG + 's03-ch3-phone-slide-to-approve.png', alt: 'CBX300 phone · Slide to approve' },
        { id: 'maker', src: IMG + 's03-ch3-phone-maker-submitted.png', alt: 'CBX300 phone · Payment sent' },
        { id: 'approved', src: IMG + 's03-ch3-phone-approved.png', alt: 'CBX300 phone · Approved' }
      ],
      openShot: 'task',
      deskShots: [
        { id: 'queue', src: IMG + 's03-ch3-web-pending-approvals.png', alt: 'CBX300 web · Pending approvals' },
        { id: 'detail', src: IMG + 's03-ch3-web-approve-payment.png', alt: 'CBX300 web · Payment detail and approval trail' }
      ],
      openDesk: 'queue',
      deskShot: IMG + 's03-ch3-web-pending-approvals.png',
      deskAlt: 'CBX300 web · Pending approvals',
      deskTitle: 'Pending approvals',
      region: {
        phone: '[data-ans-device="phone"] [data-ans-screen]',
        desk: '[data-ans-device="desk"] [data-ans-screen]'
      },
      pointers: [
        { worry: 'What needs me right now?', does: 'My Task lists each request waiting for her yes.', why: 'With eight people, requests reach her from everywhere. One list, in a place she already looks, means nothing waits because she missed a message.', shot: 'task', deskShot: 'queue', rect: { x: 5, y: 34, w: 90, h: 28 }, device: 'phone', a: 'c', off: 0 },
        { worry: 'Can I approve from my phone?', does: 'She slides to approve, right in Payment Details.', why: 'She approves between meetings. A slide is quick but hard to trigger by accident, and the payment details are in front of her as she says yes.', shot: 'slide', deskShot: 'queue', rect: { x: 8, y: 88, w: 84, h: 8 }, device: 'phone', a: 'c', off: 0 },
        { worry: 'Who started this, and who is next?', does: 'Adnan Ali started the Al Futtaim Group LLC payment. Micheal J Davis is next.', why: 'Approvals stall when nobody knows whose turn it is. Showing who started it and who is next tells her who to chase.', shot: 'slide', deskShot: 'detail', rect: { x: 20, y: 74, w: 52, h: 12 }, dot: { x: 34, y: 76.8 }, device: 'desk', a: 'c', off: 0 },
        { worry: 'What kind of request is this?', does: 'Pending Approvals groups requests by kind, with a count on each.', why: 'She clears similar requests together, and the count on each group shows the size of the job before she starts.', shot: 'slide', deskShot: 'queue', rect: { x: 20, y: 16, w: 72, h: 14 }, dot: { x: 19.6, y: 25.2 }, device: 'desk', a: 'c', off: 0 }
      ],
    }
  ];

  function isMultiverse() {
    return document.documentElement.classList.contains('is-multiverse');
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null && text !== '') node.textContent = text;
    return node;
  }

  function html(tag, className, markup) {
    var node = el(tag, className);
    if (markup) node.innerHTML = markup;
    return node;
  }

  function ic(name) {
    var d = {
      home: '<path d="M3 9l6-5 6 5v6H3z"/>',
      payments: '<path d="M2 5h14v9H2zM2 8h14"/>',
      invoices: '<path d="M4 2h8l3 3v11H4zM7 8h5M7 11h5"/>',
      cashplan: '<path d="M3 14V8M8 14V4M13 14v-4"/>',
      salary: '<path d="M9 3a3 3 0 110 6 3 3 0 010-6zM3 15c1-3 4-4 6-4s5 1 6 4"/>',
      tax: '<path d="M4 14L14 4M5 5h.01M13 13h.01"/>',
      approvals: '<path d="M3 9l4 4 8-9"/>',
      team: '<path d="M6 4a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM12 5a2 2 0 110 4 2 2 0 010-4zM2 15c.5-3 2.5-4 4-4s3.5 1 4 4M11 11c2 0 4 1 4.5 3.5"/>',
      vendors: '<path d="M2 7l2-4h10l2 4v8H2zM2 7h14M7 15v-4h4v4"/>',
      search: '<circle cx="6" cy="6" r="4"/><path d="M9 9l3 3"/>',
      check: '<path d="M2 6l3 3 5-6"/>'
    };
    return '<svg class="ic cbx-ui__ic" viewBox="0 0 18 18" aria-hidden="true">' + (d[name] || d.home) + '</svg>';
  }

  function portrait(name) {
    var faces = {
      aisha: '<path d="M8 14 C7 3 27 3 26 14 L26.5 21 C24 22 23 19 23 19 L11 19 C11 19 10 22 7.5 21 Z" fill="#1B120D"/><path d="M5 40 C5 29 10 25 17 25 C24 25 29 29 29 40 Z" fill="#E9C85A"/><rect x="14" y="20" width="6" height="7" rx="2.5" fill="#C98E6B"/><ellipse cx="17" cy="15" rx="7.5" ry="8.5" fill="#C98E6B"/><path d="M9 13 C10 5 24 4 25.5 12 C21 8.5 14 8.5 9 13 Z" fill="#1B120D"/><circle cx="13.6" cy="15" r="2.7" fill="none" stroke="#1E1510" stroke-width="1.1"/><circle cx="20.4" cy="15" r="2.7" fill="none" stroke="#1E1510" stroke-width="1.1"/><path d="M16.3 15 H17.7" stroke="#1E1510" stroke-width="1.1"/>',
      lina: '<circle cx="17" cy="4.5" r="4" fill="#6E4630"/><path d="M5 40 C5 29 10 25 17 25 C24 25 29 29 29 40 Z" fill="#8FA58A"/><rect x="14" y="20" width="6" height="7" rx="2.5" fill="#E0B08A"/><ellipse cx="17" cy="15" rx="7.5" ry="8.5" fill="#E0B08A"/><path d="M9 13 C9 4.5 25 4.5 25 13 C21 9 13 9 9 13 Z" fill="#6E4630"/>',
      dev: '<path d="M5 40 C5 29 10 25 17 25 C24 25 29 29 29 40 Z" fill="#C8664A"/><rect x="14" y="20" width="6" height="7" rx="2.5" fill="#8A5A3C"/><ellipse cx="17" cy="15" rx="7.5" ry="8.5" fill="#8A5A3C"/><path d="M9.5 11 C9.5 4.5 24.5 4.5 24.5 11 C21 8.5 13 8.5 9.5 11 Z" fill="#1B120D"/>',
      mira: '<path d="M8.5 13 C8 4 26 4 25.5 13 L26 26 L8 26 Z" fill="#3A2A20"/><path d="M5 40 C5 29 10 25 17 25 C24 25 29 29 29 40 Z" fill="#7F95B0"/><rect x="14" y="20" width="6" height="7" rx="2.5" fill="#D9A57E"/><ellipse cx="17" cy="15" rx="7.5" ry="8.5" fill="#D9A57E"/><path d="M9 13 C10 5 24 5 25 13 C20 9 14 9 9 13 Z" fill="#3A2A20"/>',
      arjun: '<path d="M5 40 C5 29 10 25 17 25 C24 25 29 29 29 40 Z" fill="#E8A96B"/><rect x="14" y="20" width="6" height="7" rx="2.5" fill="#B97A55"/><ellipse cx="17" cy="15" rx="7.5" ry="8.5" fill="#B97A55"/><circle cx="11" cy="9" r="3.4" fill="#2A1E17"/><circle cx="15" cy="6.5" r="3.4" fill="#2A1E17"/><circle cx="19.5" cy="6.5" r="3.4" fill="#2A1E17"/><circle cx="23" cy="9" r="3.4" fill="#2A1E17"/><circle cx="10" cy="12.5" r="3.4" fill="#2A1E17"/><circle cx="24" cy="12.5" r="3.4" fill="#2A1E17"/>'
    };
    return '<svg class="pp cbx-pp" viewBox="0 0 34 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + (faces[name] || faces.aisha) + '</svg>';
  }

  function av(name, size) {
    return '<span class="av cbx-av' + (size ? ' ' + size : '') + '">' + portrait(name) + '</span>';
  }

  function ini(letter, color) {
    return '<span class="ini cbx-ini" style="background:' + color + '">' + letter + '</span>';
  }

  function picture(src, alt, w, h) {
    var pic = document.createElement('picture');
    pic.className = 'cbx-ans__frame';
    var webp = src.replace(/\.png(\?.*)?$/, '.webp');
    var source = document.createElement('source');
    source.type = 'image/webp';
    source.srcset = webp;
    var img = document.createElement('img');
    img.className = 'cbx-ans__shot';
    img.src = src;
    img.alt = alt || '';
    img.width = w;
    img.height = h;
    img.decoding = 'async';
    pic.appendChild(source);
    pic.appendChild(img);
    if (src && src.indexOf('s03-ch2-phone-recurring') !== -1) pic.classList.add('is-sheet');
    return pic;
  }

  function shot(src, alt) {
    return picture(src, alt, 440, 956);
  }

  function navItems(items) {
    return items.map(function (item) {
      var cls = 'si cbx-si' + (item.on ? ' act is-on' : '') + (item.neu ? ' new is-new' : '');
      return '<div class="' + cls + '">' + ic(item.id) + '<span>' + item.label + '</span>' +
        (item.neu ? '<em>New</em>' : '') + '</div>';
    }).join('');
  }

  function deskChrome(ch, main) {
    return '<div class="ui desk ch-' + ch.id + '">' +
      '<div class="bar cbx-desk__bar"><i></i><i></i><i></i><span class="ttl">CBX300 · Business banking</span></div>' +
      '<div class="body cbx-desk__body">' +
        '<aside class="sb cbx-desk__sb">' +
          '<div class="logo cbx-desk__logo"><b></b><span>CBX300</span></div>' +
          '<nav>' + navItems(ch.nav) + '</nav>' +
          '<div class="sbme cbx-desk__me">' + av('aisha', 's is-s') + '<span>Aisha</span></div>' +
        '</aside>' +
        '<div class="main cbx-desk__main" data-ans-screen>' +
          '<div class="mh cbx-ui__mh"><div><span class="crumb cbx-ui__crumb">' + ch.deskCrumb + '</span><h3>' + ch.deskTitle + '</h3></div>' +
          '<div class="mhr cbx-ui__mhr"><span class="search cbx-ui__search">' + ic('search') + 'Search</span>' + av('aisha', 's is-s') + '</div></div>' +
          main +
        '</div>' +
      '</div></div>';
  }

  function deskMain() {
    return '';
  }

  function phoneScreen() {
    return '';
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

  function browserBar() {
    var bar = el('div', 'device-browser__bar');
    var i;
    for (i = 0; i < 3; i += 1) bar.appendChild(el('i', 'device-browser__dot'));
    bar.appendChild(el('span', 'device-browser__url'));
    return bar;
  }

  function mountMac(screen) {
    var wrap = el('div', 'cbx-desk device-browser device-mac');
    var lid = el('div', 'device-mac__lid');
    lid.appendChild(el('i', 'device-mac__cam'));
    screen.classList.add('device-mac__screen');
    lid.appendChild(screen);
    var base = el('div', 'device-mac__base');
    base.appendChild(el('i'));
    wrap.appendChild(lid);
    wrap.appendChild(el('div', 'device-mac__hinge'));
    wrap.appendChild(base);
    return wrap;
  }

  function buildDesk(ch) {
    var screen = el('div', 'device-browser__screen');
    screen.setAttribute('data-ans-screen', '');
    var shots = ch.deskShots;
    if (shots && shots.length) {
      var openId = ch.openDesk || shots[0].id;
      shots.forEach(function (s) {
        var frame = picture(s.src, s.alt, 1440, 900);
        frame.setAttribute('data-shot', s.id);
        if (s.id !== openId) frame.style.opacity = '0';
        screen.appendChild(frame);
      });
    } else if (ch.deskShot) {
      var frame = picture(ch.deskShot, ch.deskAlt || ('CBX300 web · ' + ch.deskTitle), 1440, 900);
      frame.setAttribute('data-shot', 'desk');
      screen.appendChild(frame);
    } else {
      var wrapEmpty = el('div', 'cbx-desk device-browser device-mac');
      wrapEmpty.setAttribute('data-slot', 'desk');
      wrapEmpty.setAttribute('data-ans-device', 'desk');
      return wrapEmpty;
    }
    var wrap = mountMac(screen);
    wrap.setAttribute('data-slot', 'desk');
    wrap.setAttribute('data-ans-device', 'desk');
    return wrap;
  }

  function buildPhone(ch) {
    var wrap = el('div', 'cbx-phone device-iphone');
    wrap.setAttribute('data-slot', 'phone');
    wrap.setAttribute('data-ans-device', 'phone');
    if (ch.phoneShots && ch.phoneShots.length) {
      var screen = el('div', 'device-iphone__screen');
      screen.setAttribute('data-ans-screen', '');
      var stack = el('div', 'cbx-ans__stack');
      var openId = ch.openShot || ch.phoneShots[0].id;
      ch.phoneShots.forEach(function (s) {
        var frame = picture(s.src, s.alt, 440, 956);
        frame.setAttribute('data-shot', s.id);
        if (s.id !== openId) frame.style.opacity = '0';
        stack.appendChild(frame);
      });
      if (ch.inset) {
        var inset = picture(ch.inset.src, ch.inset.alt, 440, 574);
        inset.classList.add('cbx-ans__inset');
        inset.setAttribute('data-inset', '');
        stack.appendChild(inset);
      }
      screen.appendChild(stack);
      wrap.appendChild(screen);
      iphoneButtons(wrap);
      return wrap;
    }
    if (ch.phoneShot) {
      var screenOne = el('div', 'device-iphone__screen');
      screenOne.setAttribute('data-ans-screen', '');
      var one = picture(ch.phoneShot, 'CBX300 phone · ' + ch.focus, 440, 956);
      screenOne.appendChild(one);
      wrap.appendChild(screenOne);
      iphoneButtons(wrap);
      return wrap;
    }
    wrap.innerHTML =
      '<div class="cbx-phone__bezel">' +
        '<div class="cbx-phone__stat"><span>9:41</span><b></b></div>' +
        '<div class="cbx-phone__screen ui phone">' + phoneScreen(ch) + '</div>' +
        '<div class="cbx-phone__tabs">' +
          '<span class="tb">Home</span><span class="tb act is-on">' + ch.focus + '</span><span class="tb">Pay</span>' +
        '</div>' +
        '<i class="cbx-phone__home"></i>' +
      '</div>';
    return wrap;
  }

  function peopleRow(names) {
    return '<span class="mk cbx-mk">' + names.map(function (n) {
      return '<span class="mkp cbx-mkp">' + portrait(n) + '</span>';
    }).join('') + '</span>';
  }

  function buildWorld(ch) {
    var world = el('div', 'cbx-ans__world cbx-d1');
    world.appendChild(buildDesk(ch));
    world.appendChild(buildPhone(ch));
    return world;
  }

  function buildScene(ch, index) {
    var scene = el('div', 'cbx-ans__scene is-both');
    scene.setAttribute('data-ans-ch', String(index));
    scene.setAttribute('data-ans-hero', ch.hero);
    if (index) scene.setAttribute('hidden', '');
    scene.style.opacity = index ? '0' : '1';

    var sharp = el('div', 'cbx-ans__cam is-sharp');
    var sharpIn = el('div', 'cbx-ans__camin');
    sharpIn.appendChild(buildWorld(ch));
    sharp.appendChild(sharpIn);

    var spot = el('div', 'cbx-ans__spot');
    var mkr = el('div', 'cbx-ans__mkr');
    mkr.textContent = '1';

    var note = el('div', 'cbx-ans__note');
    var col = el('div', 'cbx-ans__ncol ncol');
    var sline = ch.kicker
      ? html('div', 'cbx-ans__sline nsline', '<span class="sline cbx-sline">' + peopleRow(ch.people) + '<span>' + ch.kicker + '</span></span>')
      : el('div', 'cbx-ans__sline nsline is-quiet');
    var ask = el('h2', 'cbx-ans__ask q serif', '“' + ch.ask + '”');
    var wrap = el('div', 'cbx-ans__panel');
    wrap.setAttribute('aria-live', 'polite');
    var head = el('div', 'cbx-ans__phead');
    var ticks = el('div', 'cbx-ans__ticks');
    ticks.setAttribute('aria-hidden', 'true');
    ch.pointers.forEach(function () {
      ticks.appendChild(html('i', 'cbx-ans__tick', '<b></b>'));
    });
    head.appendChild(ticks);
    wrap.appendChild(head);
    var body = el('div', 'cbx-ans__pbody');
    ch.pointers.forEach(function (p, i) {
      var ptr = el('div', 'cbx-ans__ptr cbx-ans__step ptr' + (i === 0 ? ' is-on' : ''));
      ptr.setAttribute('data-n', String(i));
      ptr.setAttribute('data-device', p.device);
      ptr.innerHTML =
        (p.worry ? '<p class="cbx-ans__pw pw cbx-ans__ln">“' + p.worry + '”</p>' : '') +
        '<p class="cbx-ans__pd pd cbx-ans__ln">' + p.does + '</p>' +
        (p.why ? '<p class="cbx-ans__whyk">Why this design</p><p class="cbx-ans__whyb">' + p.why + '</p>' : '');
      body.appendChild(ptr);
    });
    wrap.appendChild(body);
    col.appendChild(sline);
    col.appendChild(ask);
    col.appendChild(wrap);
    note.appendChild(col);

    scene.appendChild(sharp);
    scene.appendChild(spot);
    scene.appendChild(mkr);
    scene.appendChild(note);
    return scene;
  }

  function buildHud(chapters, num, title) {
    var hud = el('div', 'cbx-ans__hud hud');
    var bars = '';
    chapters.forEach(function () { bars += '<i><b></b></i>'; });
    hud.innerHTML = '<div class="cbx-ans__lab lab"><span class="cbx-ans__num n">' + num + '</span><span class="cbx-ans__title t">' + title + '</span></div>' +
      '<div class="cbx-ans__prog prog" aria-hidden="true">' + bars + '</div>';
    return hud;
  }

  function build(config) {
    config = config || {};
    var chapters = config.chapters || CHAPTERS;
    var section = el('section', 'cbx-ans');
    if (!config.num) section.setAttribute('data-cbx-section', '03');
    else section.setAttribute('data-cbx-section', config.num);
    section.setAttribute('data-cbx-live', '');
    section.setAttribute(config.attr || 'data-cbx-answers', '');
    section.setAttribute('aria-label', config.aria || 'How our bank answers her');
    section._cbxChapters = chapters;
    if (config.refreshPriority != null) section._cbxRefresh = config.refreshPriority;
    var fit = el('div', 'cbx-ans__fit');
    fit.appendChild(buildHud(chapters, config.num || '03', config.title || 'How our bank answers her'));
    var stage = el('div', 'cbx-ans__stage');
    var cream = el('div', 'cbx-ans__cream');
    stage.appendChild(cream);
    chapters.forEach(function (ch, i) {
      stage.appendChild(buildScene(ch, i));
    });
    fit.appendChild(stage);
    section.appendChild(fit);
    if (!config.num) armShots(section);
    return section;
  }

  /* Decode every S03 shot at init. The section stays hidden until the
     first scene's bitmaps are decoded, so the pin never opens on empty glass. */
  function armShots(section) {
    var first = section.querySelector('.cbx-ans__scene');
    var gate = first ? first.querySelectorAll('img') : [];
    var all = section.querySelectorAll('img');
    var left = gate.length;
    section._cbxShots = left === 0;
    function ready() {
      section._cbxShots = true;
      if (window.Cbx300Case && window.Cbx300Case.paintHandoff) window.Cbx300Case.paintHandoff();
    }
    function done() {
      left -= 1;
      if (left > 0) return;
      window.requestAnimationFrame(function () { window.requestAnimationFrame(ready); });
    }
    Array.prototype.forEach.call(all, function (img) {
      img.loading = 'eager';
      if (img.decode) img.decode().then(function () {}, function () {});
    });
    if (!left) return;
    Array.prototype.forEach.call(gate, function (img) {
      if (img.decode) img.decode().then(done, done);
      else if (img.complete && img.naturalWidth) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
    });
  }

  function buildNext() {
    var section = el('section', 'cbx-next');
    section.setAttribute('data-cbx-section', '04');
    section.setAttribute('data-cbx-next', '');
    section.innerHTML = '<p class="cbx-next__kicker">Next</p><h2 class="cbx-next__title">04</h2><p class="cbx-next__body">Next chapter in this case.</p>';
    return section;
  }

  function fitScale(section) {
    var band = 68;
    var s = Math.min(window.innerWidth / STAGE_W, (window.innerHeight - band) / STAGE_H);
    if (!isFinite(s) || s <= 0) s = 1;
    section.style.setProperty('--ans-scale', String(s));
    return s;
  }

  function themeColors(section) {
    var cs = window.getComputedStyle(section);
    function pick(name, fb) {
      var v = (cs.getPropertyValue(name) || '').trim();
      return v || fb;
    }
    var html = document.documentElement;
    var mv = html.classList.contains('is-multiverse');
    var print = mv && html.classList.contains('is-print');
    var dark = html.classList.contains('is-dark') && !print;
    var ink = pick('--ans-ink', '#1E1510');
    var cream = pick('--ans-cream', '#f4efe6');
    var zoom = pick('--ans-on-dim', '');
    if (!zoom) {
      if (print) zoom = ink;
      else if (dark || mv) zoom = ink;
      else zoom = cream;
    }
    return {
      ink: ink,
      ink2: pick('--ans-ink-2', dark ? 'rgba(244,239,230,.68)' : '#54463c'),
      coffee: pick('--ans-coffee', '#2A1E17'),
      cream: cream,
      zoom: zoom,
      zoom2: pick('--ans-on-dim-2', 'rgba(244,239,230,.8)'),
      mkd: pick('--ans-mkd', '#3a2a20')
    };
  }

  function chaptersOf(section) {
    return (section && section._cbxChapters) || CHAPTERS;
  }


  function localBox(node, root) {
    var a = node.getBoundingClientRect();
    var b = root.getBoundingClientRect();
    var sx = b.width / (root.offsetWidth || b.width || 1);
    var sy = b.height / (root.offsetHeight || b.height || 1);
    return {
      x: (a.left - b.left) / sx,
      y: (a.top - b.top) / sy,
      w: a.width / sx,
      h: a.height / sy
    };
  }

  function stepsOf(section) {
    if (section._cbxSteps) return section._cbxSteps;
    var steps = [];
    chaptersOf(section).forEach(function (ch, k) {
      ch.pointers.forEach(function (p, i) {
        steps.push({ ch: k, i: i, p: p });
      });
    });
    section._cbxSteps = steps;
    return steps;
  }

  function shotOpacity(scene, device, id) {
    if (!id) return;
    var root = scene.querySelector('[data-ans-device="' + device + '"]');
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll('[data-shot]'), function (n) {
      n.style.opacity = n.getAttribute('data-shot') === id ? '1' : '0';
    });
  }

  function placeMark(section, scene, p) {
    var screen = scene.querySelector('[data-ans-device="' + p.device + '"] [data-ans-screen]');
    if (!screen || !p.rect) return;
    var box = localBox(screen, scene);
    var x = box.x + box.w * p.rect.x / 100;
    var y = box.y + box.h * p.rect.y / 100;
    var w = Math.max(12, box.w * p.rect.w / 100);
    var h = Math.max(12, box.h * p.rect.h / 100);
    var dot = p.dot || { x: p.rect.x + p.rect.w / 2, y: p.rect.y + p.rect.h / 2 };
    var mx = box.x + box.w * dot.x / 100;
    var my = box.y + box.h * dot.y / 100;
    var dur = section._cbxSeen ? 0.4 : 0;
    var gsap = window.gsap;
    function put(node, props) {
      if (!node) return;
      if (!gsap) return;
      gsap.to(node, {
        left: props.left, top: props.top, width: props.width, height: props.height,
        opacity: 1, duration: dur, ease: 'power2.out', overwrite: 'auto'
      });
    }
    put(scene.querySelector('.cbx-ans__spot'), { left: x, top: y, width: w, height: h });
    put(scene.querySelector('.cbx-ans__mkr'), { left: mx, top: my });
  }

  function showChapter(section, ch) {
    var scenes = section.querySelectorAll('.cbx-ans__scene');
    if (!scenes[ch]) return;
    Array.prototype.forEach.call(scenes, function (scene, k) {
      var on = k === ch;
      if (on) scene.removeAttribute('hidden');
      else scene.setAttribute('hidden', '');
      scene.style.visibility = on ? 'visible' : 'hidden';
      scene.style.opacity = on ? '1' : '0';
    });
  }

  /* Chapter visibility is a function of pin progress, so a jump and a
     reverse land on the same answer. No tl.call, so scrub can go backwards. */
  function applySceneVisibility(section, progress) {
    var steps = stepsOf(section);
    var n = steps.length || 1;
    var t = Math.max(0, Math.min(0.9999, progress || 0)) * n;
    var idx = Math.min(n - 1, Math.floor(t));
    if (section._cbxIdx === idx) return;
    var cur = steps[idx];
    section._cbxIdx = idx;
    section._cbxCh = cur.ch;
    var chs = chaptersOf(section);
    var ch = chs[cur.ch];
    var scene = section.querySelectorAll('.cbx-ans__scene')[cur.ch];
    showChapter(section, cur.ch);
    if (!scene || !ch) return;
    shotOpacity(scene, 'phone', cur.p.shot);
    shotOpacity(scene, 'desk', cur.p.deskShot);
    Array.prototype.forEach.call(scene.querySelectorAll('.cbx-ans__step'), function (step, i) {
      step.classList.toggle('is-on', i === cur.i);
    });
    var mkr = scene.querySelector('.cbx-ans__mkr');
    if (mkr) mkr.textContent = String(cur.i + 1);
    var num = section.querySelector('.cbx-ans__num');
    if (num && chs.length > 1) {
      num.textContent = (cur.ch < 9 ? '0' : '') + (cur.ch + 1);
    }
    placeMark(section, scene, cur.p);
    section._cbxSeen = true;
  }

  function syncSceneFromTrigger(section, tl, progress) {
    applySceneVisibility(section, progress);
  }

  function coverCoffee(on) {
    var pin = document.querySelector('[data-cbx-growth]');
    if (pin) pin.classList.toggle('is-covered', !!on);
  }

  function syncCoffee(section, self) {
    if (!section.hasAttribute('data-cbx-answers') || !self) return;
    var passed = self.progress >= 0.98;
    var inside = self.isActive && self.progress > 0.01;
    coverCoffee(passed || inside);
  }

  function pinPriority(section) {
    if (section && section._cbxRefresh != null) return section._cbxRefresh;
    return -1;
  }

  function pinActive(on) {
    document.documentElement.classList.toggle('is-cbx-ans-pin', !!on);
    if (window.Cbx300Case && window.Cbx300Case.syncCloseInk) {
      window.Cbx300Case.syncCloseInk();
    }
  }

  function bindStage(section) {
    var ScrollTrigger = window.ScrollTrigger;
    if (window.matchMedia && window.matchMedia('(max-width: 859px)').matches) {
      section.classList.add('is-narrow');
    }
    fitScale(section);
    var steps = stepsOf(section);
    section._cbxIdx = -1;
    section._cbxSeen = false;
    applySceneVisibility(section, 0);
    var run = window.Cbx300Case && window.Cbx300Case.plateRunner
      ? window.Cbx300Case.plateRunner(section) : section;
    var st = ScrollTrigger.create({
      trigger: run,
      start: 'top top',
      end: function () {
        return '+=' + Math.round(steps.length * STEP_VH * window.innerHeight);
      },
      pin: true,
      pinSpacing: true,
      pinType: 'fixed',
      scrub: SCRUB,
      anticipatePin: 0,
      invalidateOnRefresh: false,
      refreshPriority: pinPriority(section),
      onUpdate: function (self) {
        syncSceneFromTrigger(section, null, self.progress);
        syncCoffee(section, self);
        if (motion.onStep) motion.onStep(self.progress > 0.02 ? 2 : 1);
      },
      onToggle: function (self) {
        pinActive(self.isActive);
        syncSceneFromTrigger(section, null, self.progress);
        syncCoffee(section, self);
        if (self.isActive && motion.onStep) motion.onStep(2);
      },
      onLeaveBack: function () {
        if (section.hasAttribute('data-cbx-answers')) coverCoffee(false);
      },
      onRefresh: function () { fitScale(section); }
    });
    motion.triggers.push(st);
    if (run !== section) run._cbxST = st;
    section.dataset.ready = '1';
    section.dataset.dur = String(steps.length);
    section.dataset.screens = String(Math.round(steps.length * STEP_VH * 100) / 100);
  }


  /* Reduced motion: no pin, no camera. Every pointer is its own block
     in document flow, with the screen that belongs to that pointer. */
  function bindReduced(section) {
    section.classList.add('is-static', 'is-flow');
    var chs = chaptersOf(section);
    var scenes = section.querySelectorAll('.cbx-ans__scene');
    Array.prototype.forEach.call(scenes, function (scene, k) {
      var ch = chs[k];
      if (!ch) return;
      scene.removeAttribute('hidden');
      scene.style.opacity = '1';
      Array.prototype.forEach.call(scene.querySelectorAll('.cbx-ans__cam, .cbx-ans__spot, .cbx-ans__dim, .cbx-ans__nbg'), function (n) {
        n.style.display = 'none';
      });
      var steps = scene.querySelectorAll('.cbx-ans__step');
      Array.prototype.forEach.call(steps, function (step, i) {
        step.classList.add('is-current');
        var p = ch.pointers[i];
        if (!p) return;
        var src = '';
        var alt = 'CBX300 phone · ' + (ch.focus || 'screen');
        if (p.device === 'desk') {
          var deskId = p.deskShot;
          var deskHit = null;
          if (ch.deskShots && deskId) {
            ch.deskShots.forEach(function (s) { if (s.id === deskId) deskHit = s; });
          }
          if (deskHit) {
            src = deskHit.src;
            alt = deskHit.alt;
          } else if (ch.deskShot) {
            src = ch.deskShot;
            alt = ch.deskAlt || 'CBX300 web · ' + ch.focus;
          }
        } else if (ch.phoneShots) {
          var shot = null;
          ch.phoneShots.forEach(function (s) { if (s.id === p.shot) shot = s; });
          if (shot) { src = shot.src; alt = shot.alt; }
        }
        if (!src) return;
        var fig = picture(src, alt, p.device === 'desk' ? 1440 : 440, p.device === 'desk' ? 900 : 956);
        var framed;
        if (p.device === 'desk') {
          var dscreen = el('div', 'device-browser__screen');
          dscreen.appendChild(fig);
          framed = mountMac(dscreen);
          framed.classList.add('cbx-ans__flowshot');
        } else {
          framed = el('div', 'device-iphone cbx-ans__flowshot');
          var pscreen = el('div', 'device-iphone__screen');
          pscreen.appendChild(fig);
          framed.appendChild(pscreen);
          iphoneButtons(framed);
        }
        step.insertBefore(framed, step.firstChild);
      });
    });
    if (section.hasAttribute('data-cbx-answers') && window.IntersectionObserver) {
      var watch = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) coverCoffee(true);
          else if (e.boundingClientRect.top > 40) coverCoffee(false);
        });
      }, { threshold: [0, 0.05] });
      watch.observe(section);
    }
    section.dataset.ready = '1';
  }

  function pageFromUrl() {
    var q = /[?&]page=([^&]+)/.exec(location.search);
    if (q) return decodeURIComponent(q[1]).toLowerCase();
    var h = /^#(?:page=)?([a-z0-9-]+)$/i.exec(location.hash);
    if (h) return h[1].toLowerCase();
    return '';
  }

  function seekIfNeeded() {
    var page = (motion.page || pageFromUrl() || '').replace(/^0+/, '');
    if (page !== '3' && page !== '03' && page !== 'answers' && page !== 's03') return;
    var st = motion.triggers[0];
    if (!st) return;
    window.requestAnimationFrame(function () {
      window.scrollTo(0, st.start + 8);
      if (window.ScrollTrigger && window.ScrollTrigger.update) window.ScrollTrigger.update();
      if (motion.pin && motion.tween) {
        var p = (st.start + 8 - st.start) / Math.max(1, st.end - st.start);
        syncSceneFromTrigger(motion.pin, motion.tween, p);
      }
    });
  }

  function kill() {
    pinActive(false);
    if (motion.fit) {
      window.removeEventListener('resize', motion.fit);
      motion.fit = null;
    }
    if (motion.mm && motion.mm.revert) motion.mm.revert();
    motion.mm = null;
    if (motion.tween && motion.tween.kill) motion.tween.kill();
    motion.tween = null;
    motion.triggers.forEach(function (t) {
      if (t && t.kill) t.kill();
    });
    motion.triggers = [];
    motion.pin = null;
    motion.onStep = null;
  }

  function answerBeatYs() {
    if (!window.ScrollTrigger) return null;
    var ys = null;
    window.ScrollTrigger.getAll().forEach(function (st) {
      if (!st.isActive || !st.pin || !st.trigger) return;
      var t = st.trigger;
      if (!t.hasAttribute('data-cbx-answers') && !t.hasAttribute('data-cbx-trust')) return;
      var n = parseFloat(t.dataset.dur || '0') || 0;
      var span = Math.max(1, st.end - st.start);
      var out = [];
      var i;
      for (i = 0; i < n; i += 1) out.push(Math.round(st.start + span * (i / n)));
      ys = out;
    });
    return ys;
  }

  function bind(world, opts) {
    kill();
    opts = opts || {};
    var sections = world ? world.querySelectorAll('.cbx-ans') : [];
    var section = world && world.querySelector('[data-cbx-answers]');
    if (!section) return;
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    motion.pin = section;
    motion.onStep = opts.onStep || null;
    motion.page = opts.page || '';
    motion.reduce = !!(opts.reduce || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    if (!gsap || !ScrollTrigger) {
      Array.prototype.forEach.call(sections, function (node) { node.classList.add('is-static'); });
      if (opts.onReady) opts.onReady();
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Cbx300Case && window.Cbx300Case.installBeatWheel) {
      window.Cbx300Case.installBeatWheel('answers', {
        active: function () {
          if (motion.reduce) return false;
          if (document.documentElement.classList.contains('is-cbx-ans-pin')) return true;
          var y = window.scrollY || 0;
          var on = false;
          if (!window.ScrollTrigger) return false;
          window.ScrollTrigger.getAll().forEach(function (st) {
            var t = st.trigger;
            if (!t || !st.pin) return;
            if (!t.hasAttribute('data-cbx-answers') && !t.hasAttribute('data-cbx-trust')) return;
            if (y >= st.start + 1 && y < st.end - 1) on = true;
          });
          return on;
        },
        beats: answerBeatYs
      });
    }
    motion.fit = function () {
      Array.prototype.forEach.call(sections, function (node) { fitScale(node); });
    };
    window.addEventListener('resize', motion.fit);
    function go() {
      motion.fit();
      var mm = gsap.matchMedia();
      motion.mm = mm;
      mm.add({
        isWide: '(min-width: 860px)',
        isNarrow: '(max-width: 859px)',
        reduce: '(prefers-reduced-motion: reduce)'
      }, function (ctx) {
        var c = ctx.conditions || {};
        Array.prototype.forEach.call(sections, function (node) {
          if (c.reduce || motion.reduce) bindReduced(node);
          else bindStage(node);
        });
        seekIfNeeded();
        if (window.ScrollTrigger && window.ScrollTrigger.refresh) {
          window.requestAnimationFrame(function () {
            window.ScrollTrigger.refresh();
            seekIfNeeded();
          });
        }
        if (opts.onReady) opts.onReady();
        return function () {
          pinActive(false);
          if (motion.tween && motion.tween.kill) motion.tween.kill();
          motion.tween = null;
          motion.triggers.forEach(function (t) { if (t && t.kill) t.kill(); });
          motion.triggers = [];
          Array.prototype.forEach.call(sections, function (node) {
            node.classList.remove('is-static', 'is-narrow');
          });
        };
      });
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(go).catch(go);
    } else {
      go();
    }
  }

  return {
    build: build,
    buildNext: buildNext,
    bind: bind,
    kill: kill,
    CHAPTERS: CHAPTERS
  };
})();
