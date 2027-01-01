/**
 * SME case study, printed as a comic book: the picture on the left page, the story
 * on the right, one spread per gesture. The page turn is WorkBook.fold (work-book.js).
 * Lisa Charlie stays the bank in the screens. Aisha is the story.
 */
window.SmePoster = (function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function list(tag, className, items, fill) {
    var node = el(tag, className);
    items.forEach(function (item) {
      var li = el('li');
      fill(li, item);
      node.appendChild(li);
    });
    return node;
  }

  /* The colour round the edge of a part, so the section can carry on in it. */
  function tone(img, at, pan) {
    var n = 40, c = document.createElement('canvas');
    c.width = c.height = n;
    var x = c.getContext('2d');
    var W = img.naturalWidth / 100, H = img.naturalHeight / 100;
    x.drawImage(img, at[0] * W, at[1] * H, at[2] * W, at[3] * H, 0, 0, n, n);
    var d = x.getImageData(0, 0, n, n).data, seen = [[], [], []];
    for (var i = 0; i < n; i++) {
      [i, (n - 1) * n + i, i * n, i * n + n - 1].forEach(function (p) {
        for (var k = 0; k < 3; k++) seen[k].push(d[p * 4 + k]);
      });
    }
    pan.style.setProperty('--tone', 'rgb(' + seen.map(function (a) { a.sort(function (p, q) { return p - q; }); return a[a.length >> 1]; }) + ')');
  }

  /* One comic section, filled edge to edge by the real screen. at [x, y, w, h] (percent of the picture)
     is the part that must show; the section fills the rest with what surrounds it, never stretched.
     Without h the part hangs from the top of the section, or with end from its foot (y then trims the foot).
     A narrower part (w under 99, or only: true) shows alone, centred on its own colour. most caps the zoom.
     full is the screen Enlarge opens when src is a cut made for the section. */
  function panel(spec, n) {
    var at = spec.at || [0, 0, 100];
    var only = spec.only != null ? spec.only : at.length === 4 && at[2] < 99;
    var pan = el('button', 'cbx-pan' + (at.length === 4 ? ' is-card' : ' is-window') + (spec.end ? ' is-end' : '') + (only ? ' is-only' : ''));
    pan.type = 'button';
    pan.setAttribute('data-cbx-zoom', '');
    pan.setAttribute('aria-label', 'Enlarge the whole screen: ' + spec.label + '. ' + spec.alt);
    if (spec.phone) pan.setAttribute('data-phone', '');
    if (spec.full) pan.setAttribute('data-full', spec.full);
    pan.style.setProperty('--n', n);
    pan.style.setProperty('--x', at[0] / 100);
    pan.style.setProperty('--y', at[1] / 100);
    pan.style.setProperty('--w', at[2] / 100);
    pan.style.setProperty('--h', (at[3] || 100) / 100);
    pan.style.setProperty('--ar', (spec.phone ? 880 / 1912 : 1.6).toFixed(4));
    pan.style.setProperty('--most', (spec.most || (spec.phone ? 640 : 1800)) + 'px');   /* past this it goes soft */
    var label = el('span', 'cbx-pan__label');
    label.appendChild(el('b', '', '0' + (n + 1)));
    label.appendChild(el('span', '', spec.label));
    pan.appendChild(label);
    var frame = el('span', 'cbx-frame');
    var canvas = el('span', 'cbx-canvas');
    var img = el('img');
    img.dataset.src = spec.src;   // loaded by want()
    img.alt = spec.alt;
    img.decoding = 'async';
    canvas.appendChild(img);
    if (only) {
      var paint = function () { tone(img, at, pan); };
      if (img.complete && img.naturalWidth) paint(); else img.addEventListener('load', paint);
    }
    frame.appendChild(canvas);
    pan.appendChild(frame);
    if (spec.note) pan.appendChild(el('span', 'cbx-pan__note', spec.note));   /* a fact in the blank space under the crop */
    return pan;
  }

  /* The sections tile the whole page. top: wide section over two. side: tall section beside two. stack and
     flow: strips. focal: big section over a proof strip. quad: two by two. row: columns. inset: one card. */
  function grid(spec) {
    var node = el('figure', 'cbx-grid is-' + spec.layout);
    spec.panels.forEach(function (one, n) { node.appendChild(panel(one, n)); });
    if (spec.rows) node.style.setProperty('--rows', spec.rows);
    if (spec.cols) node.style.setProperty('--cols', spec.cols);
    return node;
  }

  /* Real screens with numbered pins and the design choice each one points at (assets/js/design-notes.js). */
  /* A window on a real screen that always fills its panel. focus [x, y, w, h] (percent of the picture) is the part
     to keep in view. */
  function window_(phone, src, focus, label, cls) {
    var pan = el('button', 'cbx-pan cbx-win ' + cls);
    pan.type = 'button';
    pan.setAttribute('data-cbx-zoom', '');
    if (phone) pan.setAttribute('data-phone', '');
    pan.setAttribute('aria-label', 'Enlarge the whole screen: ' + label);
    var frame = pan.appendChild(el('span', 'cbx-crop'));
    var img = frame.appendChild(el('img'));
    img.dataset.src = 'assets/img/' + src;   // loaded by want()
    img.alt = label;
    img.decoding = 'async';
    frame.style.setProperty('--a', (phone ? 880 / 1912 : 1.6).toFixed(5));
    frame.style.setProperty('--fw', focus[2] / 100);
    frame.style.setProperty('--fh', focus[3] / 100);
    frame.style.setProperty('--cx', (focus[0] + focus[2] / 2) / 100);
    frame.style.setProperty('--cy', (focus[1] + focus[3] / 2) / 100);
    return pan;
  }
  /* Sets --{name}x and --{name}y to the middle of the pins: what a narrow panel centres on so none is cut off. */
  function onPins(pan, pins, name) {
    ['x', 'y'].forEach(function (k) {
      var v = pins.map(function (pin) { return pin[k]; });
      pan.firstChild.style.setProperty('--' + name + k, (Math.min.apply(null, v) + Math.max.apply(null, v)) / 200);
    });
  }
  /* A diagram shows edge to edge at any panel shape, on its own ground colour. */
  function keepWhole(pan, shot) {
    if (!shot.whole) return;
    pan.classList.add('is-whole');
    pan.style.setProperty('--ground', shot.whole);
  }
  function dot(pan, pin, n) {
    var mark = pan.firstChild.appendChild(el('i', 'cbx-pin', String(n)));
    mark.setAttribute('aria-hidden', 'true');
    mark.style.left = pin.x + '%';
    mark.style.top = pin.y + '%';
  }

  /* One big screen, then a close-up for each numbered choice. */
  function panels(shot) {
    var phone = shot.phone;
    var fig = el('figure', 'cbx-notes is-panels' + (phone ? '' : ' is-wide'));
    var big = window_(phone, shot.src, shot.crop, shot.label, 'cbx-shot__screen');
    onPins(big, shot.pins, 'p');
    keepWhole(big, shot);
    fig.appendChild(el('div', 'cbx-shot__fit')).appendChild(big);
    var list = fig.appendChild(el('ol', 'cbx-cells'));
    /* A pin with no focus of its own gets the patch of screen around it. */
    function around(pin) { return pin.focus || [Math.max(0, Math.min(60, pin.x - 20)), Math.max(0, Math.min(84, pin.y - 8)), 40, 16]; }
    /* The step before (`from`) or after (`next`), as a small panel. */
    function step(other) {
      if (!other) return;
      var li = list.appendChild(el('li', 'cbx-cell is-from'));
      li.appendChild(window_(phone, other.src, other.focus, other.label, ''));
      li.appendChild(el('span', 'cbx-cell__cap', other.note));
    }
    step(shot.from);
    shot.pins.forEach(function (pin, i) {
      dot(big, pin, i + 1);
      var cell = list.appendChild(el('li', 'cbx-cell'));
      cell.appendChild(window_(phone, shot.src, around(pin), shot.label + ': ' + pin.note, ''));
      var cap = cell.appendChild(el('span', 'cbx-cell__cap'));
      cap.appendChild(el('b', '', String(i + 1)));
      cap.appendChild(el('span', '', pin.note));
      if (pin.grow) cell.style.flexGrow = pin.grow;
    });
    step(shot.next);
    return fig;
  }

  /* Several screens: one comic panel each, its notes in a yellow narration box. */
  function notes(shots) {
    if (shots.length === 1) return panels(shots[0]);
    var fig = el('figure', 'cbx-notes is-comic is-many' + (shots[0].phone ? ' is-phone' : ' is-web') + (shots[0].rows ? ' is-rows' : ''));
    var n = 0;
    shots.forEach(function (shot) {
      var box = fig.appendChild(el('div', 'cbx-shot'));
      var inner = box.appendChild(el('div', 'cbx-shot__in'));
      var pan = window_(shot.phone, shot.src, shot.crop, shot.label, 'cbx-shot__screen');
      if (!shots[0].rows) onPins(pan, shot.pins, 'c');
      keepWhole(pan, shot);
      inner.appendChild(el('div', 'cbx-shot__fit')).appendChild(pan);
      var list = inner.appendChild(el('ol', 'cbx-shot__notes'));
      shot.pins.forEach(function (pin) {
        dot(pan, pin, ++n);
        var li = list.appendChild(el('li'));
        li.appendChild(el('b', '', String(n)));
        li.appendChild(el('span', '', pin.note));
      });
    });
    return fig;
  }

  /* One right-hand page, or with p.fold a centerfold over both. node.cbx tells the left page what to show. */
  function make(p) {
    var node = el('section', 'cbx-scene');
    node.cbx = p;
    var body = el('div', 'cbx-scene__body');
    var head = el('div', 'cbx-scene__head');
    /* cameo: the designer looks in, once per case, on the page that says what they did. */
    if (p.cameo) {
      var me = el('img', 'cbx-scene__cameo');
      me.src = 'assets/img/comic/' + p.cameo + '.svg?v=me7';
      me.alt = '';
      head.appendChild(me);
    }
    var note = window.DesignNotes && window.DesignNotes[p.ask];
    if (note) {   // the person's question leads; what the page is about sits in the caption above it
      var tag = head.appendChild(el('p', 'cbx-scene__tag', p.ask));
      if (p.tagged) tag.insertBefore(el('b', 'cbx-scene__step', p.label), tag.firstChild);
      head.appendChild(el('h2', 'cbx-poster__ask', note.q));   // one question per page: p.label repeats across a chapter
      node.classList.add('is-noted');
    } else {
      if (p.label) head.appendChild(el('p', 'cbx-scene__chap', p.label));
      /* In a drawn panel the character already says it, in a bubble. */
      if (p.worry && p.visual !== 'illo') head.appendChild(el('p', 'cbx-poster__worry', p.worry));
      head.appendChild(el('h2', 'cbx-poster__ask', p.ask));
      if (p.ask.length > 40) node.classList.add('is-long');   // a sentence for a heading is set smaller
    }
    body.appendChild(head);
    /* Upright phones have no room beside the screen: the pin notes move under the question. */
    if (note && note.shots && !p.fold) {
      var all = note.shots.reduce(function (pins, shot) { return pins.concat(shot.pins); }, []);
      body.appendChild(list('ol', 'cbx-shot__notes is-scene', all, function (li, pin) {
        li.appendChild(el('b', '', String(all.indexOf(pin) + 1)));
        li.appendChild(el('span', '', pin.note));
      }));
    }
    if (p.points) body.appendChild(list('ul', 'cbx-points', p.points, function (li, line) {   // *asterisks* set the words to scan for in bold
      var text = li.appendChild(el('span'));
      line.split('*').forEach(function (part, i) { text.appendChild(i % 2 ? el('b', '', part) : document.createTextNode(part)); });
    }));
    if (p.why) {
      var why = el('p', 'cbx-why');
      why.appendChild(el('span', 'cbx-why__k', 'Why this design'));
      why.appendChild(document.createTextNode(p.why));
      body.appendChild(why);
    }
    /* The thinking behind a beat: ux: { problem, decision, tradeoff, system }. Any subset. */
    if (p.ux) {
      var ux = el('dl', 'cbx-ux');
      [['problem', 'Problem'], ['decision', 'Decision'], ['tradeoff', 'Trade-off'], ['catch', 'Catch'], ['system', 'System']].forEach(function (row) {
        if (!p.ux[row[0]]) return;
        var pair = el('div', 'cbx-ux__row is-' + row[0]);
        pair.appendChild(el('dt', '', row[1]));
        pair.appendChild(el('dd', '', p.ux[row[0]]));
        ux.appendChild(pair);
      });
      body.appendChild(ux);
    }
    if (p.answers) {
      body.appendChild(list('ol', 'cbx-resolve', p.answers, function (li, item) {
        li.appendChild(el('b', '', item.num));
        li.appendChild(el('span', '', item.text));
      }));
    }
    if (p.steps) {
      var steps = list('ol', 'cbx-progress', p.steps, function (li, step) {
        li.textContent = step.num + ' ' + step.name;
        if (step.on) li.className = 'is-on';
      });
      steps.setAttribute('aria-label', 'Aisha grows through three stages');
      head.appendChild(steps);
    }
    if (p.next) {
      var ask = body.querySelector('h2');
      var btn = el('button', 'cbx-poster__next', p.ask);
      btn.type = 'button';
      btn.setAttribute('data-cbx-next', '');
      btn.tabIndex = -1;
      var arrow = el('span', 'cbx-poster__arrow', '\u2192');
      arrow.setAttribute('aria-hidden', 'true');
      btn.appendChild(arrow);
      ask.textContent = '';
      ask.appendChild(btn);
      head.appendChild(el('p', 'cbx-poster__lead', p.next));
      /* A reader who is convinced should not have to close the case to act on it. */
      var reach = el('p', 'cbx-reach');
      [['Email me', 'mailto:tanishkbafnaa@gmail.com'], ['Resume (PDF)', 'resume.pdf']].forEach(function (pair) {
        var link = el('a', '', pair[0]);
        link.href = pair[1];
        if (pair[1] === 'resume.pdf') link.download = 'Tanishq-Bafna-Resume.pdf';
        link.tabIndex = -1;
        reach.appendChild(link);
      });
      head.appendChild(reach);
    }
    if (p.fold) {
      node.classList.add('is-fold');
      var fold = note && note.shots ? notes(note.shots) : p.fold.node ? p.fold.node(el, panel) : grid(p.fold);
      fold.classList.add('cbx-fold');
      body.insertBefore(fold, head.nextSibling);
    }
    node.appendChild(body);
    if (p.hook) node.appendChild(el('p', 'cbx-scene__hook', p.hook));
    return node;
  }

  return { make: make, grid: grid, notes: notes };
})();

window.SmeCase = (function () {
  'use strict';

  var motion = {};

  var BEATS = [
    {
      id: 'freelancer',
      label: 'Sole proprietor',
      num: '01',
      kicker: '01 Sole proprietor',
      ask: '1 person. No finance team.',
      worry: 'Can I last until the client pays?',
      points: [
        'She *checks her balance quickly* on her phone between client meetings. She needs the main numbers right away without digging through a long statement.',
        'There is *no accountant or finance team* yet. She sends invoices, tracks who has paid, and manages expenses on her own.',
        'Because *client payments can arrive late*, she needs a clear view of what came in and what went out before spending more.'
      ],
      hook: 'Next, she makes her first hire.',
    },
    {
      id: 'sole',
      label: 'Small team',
      num: '02',
      kicker: '02 Small team',
      ask: '2 people. First monthly salary.',
      worry: 'Can I make payroll without the overdraft?',
      points: [
        'Hiring her first employee means a fixed salary leaves the account on *the same date every month*. Missing payday is not an option.',
        'Banks often add overdraft credit and locked deposits into *one big total*. At a quick glance, borrowed money can look like cash she actually owns.',
        'Before running payroll, she needs to clearly separate *her real available cash* from credit limits and deposits that have not unlocked yet.'
      ],
      hook: 'Next, the team grows to 25.',
    },
    {
      id: 'mid',
      label: 'Team of 25',
      num: '03',
      kicker: '03 Team of 25',
      ask: '25 people. Too many approvals.',
      worry: 'What\u2019s waiting on my approval?',
      points: [
        'Vendor payments, utility bills, and monthly payroll all *pile up in different places* waiting for her signature. Anything she misses delays the team.',
        'Staff members prepare the payments and attach invoices, while Aisha reviews the details and *gives the final approval*.',
        'Approving on the go has to be quick, but *one accidental tap* cannot send real money. She needs a clear list and a safe final step.'
      ],
      hook: 'She should not have to switch banking apps as she grows.',
    }
  ];

  /* Page turn in seconds, the pause after it, and the wheel threshold. */
  var TURN = 0.4;
  var LOCK_MS = 200;   // only long enough that one flick is one page; a new push cuts a turn short
  var WHEEL_STEP = 48;
  var QUIET_MS = 180;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function reduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* Motion that must restart on demand. Skipped when the visitor asks for less. */
  function play(node, frames, ms, delay) {
    if (reduced() || !node.animate) return;
    node.animate(frames, { duration: ms, delay: delay || 0, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
  }

  function retrigger(node, name) {
    node.classList.remove(name);
    void node.offsetWidth;
    node.classList.add(name);
  }

  var SME_COVER = {
    title: 'SME Banking',
    kicker: 'Banking that',
    accent: 'Grows',
    word: 'with the\nBusiness',
    hook: 'Business banking that scales from a solo founder to a growing team.',
    meta: [
      ['Role', 'UI/UX Designer, since Oct\u00a02025'],
      ['Scope', 'Web and phone, used in bank presales demos'],
      ['Design system', 'Tokens + 56 coded components'],
      ['Designed to prevent', 'Unnoticed overdraft, stray-tap payments']
    ],
    devices: ['sme/open-dashboard-dark.webp', 'sme/s04-grow-1-home-3.webp', 'sme/s03-ch3-phone-slide-to-approve.webp'],
    alt: 'The banking app: the dashboard on a laptop, with the home screen and a payment to approve on two phones'
  };

  function buildCover(c) {
    var section = el('section', 'cbx-cover');
    section.setAttribute('aria-labelledby', 'cbx-cover-heading');
    section.cbx = { act: 'cover', ask: c.title };

    var media = el('figure', 'cbx-cover__media');
    media.setAttribute('role', 'img');
    media.setAttribute('aria-label', c.alt);
    if (c.art) {
      media.className += ' is-art';
      media.innerHTML = c.art;
    } else {
      media.className += ' has-devices' + (c.webOnly ? ' is-web-only' : '');   // a laptop over two phones, or two laptops: card-art.css
      c.devices.forEach(function (src, n) {
        var img = media.appendChild(el('span', 'art-shot ' + (c.webOnly ? ['is-laptop', 'is-laptop'] : ['is-laptop', 'is-phone', 'is-phone is-foot'])[n])).appendChild(el('span', 'device')).appendChild(el('img'));
        img.src = 'assets/img/' + src;
        img.alt = '';
      });
    }

    var type = el('div', 'cbx-cover__type');
    var heading = el('h1', 'cbx-cover__heading');
    heading.id = 'cbx-cover-heading';
    heading.style.setProperty('--letters', Math.max.apply(null, (c.accent + '\n' + c.word).split('\n').map(function (line) { return line.length; })));   // the longest line fills the panel
    ['kicker', 'accent', 'word'].forEach(function (part) {
      var line = heading.appendChild(el('span', 'cbx-cover__line cbx-cover__line--' + part));
      // Lilita One's comma stands off from the word before it, so it is tucked in.
      c[part].split(',').forEach(function (bit, n) {
        if (n) line.appendChild(el('span', 'cbx-cover__comma', ','));
        line.appendChild(document.createTextNode(bit));
      });
    });
    type.appendChild(heading);
    type.appendChild(el('p', 'cbx-cover__hook', c.hook));
    var cue = el('p', 'cbx-cover__cue', window.matchMedia('(pointer: coarse)').matches ? 'Swipe' : document.body.classList.contains('sc') ? 'Scroll' : 'Turn the page');
    cue.setAttribute('aria-hidden', 'true');
    type.appendChild(cue);
    section.appendChild(type);
    /* The six-second skim: meta: [['Role', '...'], ['Scope', '...']] */
    if (c.meta) {
      var meta = el('dl', 'cbx-cover__meta');
      c.meta.forEach(function (row) {
        var pair = el('div');
        pair.appendChild(el('dt', '', row[0]));
        pair.appendChild(el('dd', '', row[1]));
        meta.appendChild(pair);
      });
      section.appendChild(meta);
    }

    section.appendChild(media);
    return section;
  }

  function buildStory() {
    var frag = document.createDocumentFragment();
    frag.appendChild(window.SmePoster.make({
      act: 'story',
      ask: 'Where does this app start and stop?',
      fold: { node: scale },
      hook: 'My working model. This case study focuses on levels 3 to 6; the app handles 7 and up too.'
    }));
    frag.appendChild(window.SmePoster.make({
      act: 'story',
      visual: 'illo',
      stage: 'meet',
      label: 'The story',
      ask: 'Meet Aisha.',
      points: [
        'Aisha is a business owner who manages money on the side, not a full-time finance expert. Every banking screen needs to use *plain words and clear numbers*.',
        'This case study follows her as her company grows from a sole proprietor to a small team of two, and finally to *a 25-person business*.',
        'At each stage her tasks change, so *one app adapts* with her, from complexity level 3 to 6, instead of forcing her to switch banks.'
      ],
      hook: 'It starts with just her.'
    }));
    BEATS.forEach(function (beat, i) {
      frag.appendChild(window.SmePoster.make({
        act: 'story',
        visual: 'illo',
        stage: beat.id,
        label: beat.kicker,
        worry: beat.worry,
        ask: beat.ask,
        points: beat.points,
        hook: beat.hook,
        steps: BEATS.map(function (step, n) {
          return { num: step.num, name: step.label, on: n === i };
        })
      }));
    });
    return frag;
  }

  /* 1 to 10, by how complex the money decisions are. Three bands that overlap: the overlaps are where products break. */
  function scale() {
    var node = el('div', 'cbx-map10');
    var chart = node.appendChild(el('div', 'cbx-map10__chart'));
    chart.setAttribute('role', 'img');
    chart.setAttribute('aria-label', 'Complexity from 1 to 10: retail 1 to 4, SME 3 to 8, corporate 7 to 10. This case study focuses on 3 to 6; 7 to 8 is handled by the app but not covered here.');
    ['3\u20134 overlap', 'Not in study'].forEach(function (text) { chart.appendChild(el('i', 'cbx-map10__zone', text)); });
    [['retail', 'Retail 1\u20134'], ['sme', 'SME 3\u20138'], ['corp', 'Corporate 7\u201310']].forEach(function (bar) {
      chart.appendChild(el('b', 'cbx-map10__bar is-' + bar[0], bar[1]));
    });
    chart.appendChild(el('b', 'cbx-map10__scope', 'This study: 3\u20136'));
    for (var i = 1; i <= 10; i++) chart.appendChild(el('span', 'cbx-map10__tick', String(i)));

    var levels = node.appendChild(el('ol', 'cbx-map10__levels'));
    /* The last field marks each card against what this app covers: inside, deliberately outside, or neither. */
    [['1\u20132', 'Pure retail', 'Student, salaried, household', 'One login. Instant payments, cards, savings, simple loans.'],
      ['3\u20134', 'Micro \u00b7 SME', 'Sole proprietor, home baker, local shop', 'Personal-app ease, with business money kept apart, tax and invoices.', 'Starts here. They think like one person, so a dense dashboard loses them.', 'Year one', 'is-scope'],
      ['5\u20136', 'Small \u00b7 SME', 'Caf\u00e9 chain, boutique agency, small clinic', 'Several accounts, staff cards, batch payroll, maker-checker, working capital.', 'Stops here. The same app, now with teammates, roles and approvals.', '25 people', 'is-scope'],
      ['7\u20138', 'Larger SME', 'Distributor, 300-person factory, funded startup', 'ERP sync, multi-level approvals, trade finance, higher limits.', 'Handled by our SME bank app as well as the corporate banking application, just not covered in this case study.', '', 'is-excluded'],
      ['9\u201310', 'Pure corporate', 'Multinational, listed firm, conglomerate', 'Many legal entities, currency liquidity, FX hedging, syndicated loans.']].forEach(function (level) {
      var li = levels.appendChild(el('li', level[6] || ''));
      var head = li.appendChild(el('p', 'cbx-map10__head'));
      head.appendChild(el('b', '', level[0]));
      head.appendChild(el('strong', '', level[1]));
      li.appendChild(el('p', 'cbx-map10__who', level[2]));
      li.appendChild(el('p', '', level[3]));
      if (level[4]) li.appendChild(el('p', 'cbx-map10__break', level[4]));
      if (level[5]) li.appendChild(el('em', '', level[5]));
    });

    var ask = node.appendChild(el('dl', 'cbx-map10__ask'));
    [['Who approves?', 'One tap \u2192 prepare, then approve \u2192 committee'],
      ['How does money move?', 'One transfer \u2192 bulk files \u2192 sweeps across currencies'],
      ['How many entities?', 'One account \u2192 branches \u2192 subsidiaries'],
      ['What credit?', 'Instant loan \u2192 working capital \u2192 negotiated treasury']].forEach(function (q) {
      var row = ask.appendChild(el('div'));
      row.appendChild(el('dt', '', q[0]));
      row.appendChild(el('dd', '', q[1]));
    });
    return node;
  }

  function paintStage(host, id) {
    Array.prototype.forEach.call(host.querySelectorAll('[data-cbx-layer]'), function (node) {
      node.classList.toggle('is-live', node.getAttribute('data-cbx-layer') === id);
    });
    host.setAttribute('aria-label', motion.art.label(id));
  }

  function buildDeck(world, name) {
    var deck = el('div', 'cbx-deck');
    deck.setAttribute('data-book', name);
    var sheets = el('div', 'cbx-book');
    var stage = el('div', 'cbx-stage');
    var box = el('div', 'cbx-stage__box');
    var illo = el('div', 'cbx-visual cbx-illo');
    illo.setAttribute('role', 'img');
    illo.innerHTML = motion.art.scene();
    var dots = el('nav', 'cbx-dots');
    dots.setAttribute('aria-label', 'Sections');

    var figs = [illo];
    var cover = world.querySelector('.cbx-cover');
    var scenes = [cover];
    sheets.appendChild(cover);
    sheets.appendChild(stage);
    Array.prototype.forEach.call(world.querySelectorAll('.cbx-scene'), function (node) {
      var p = node.cbx;
      node.setAttribute('data-act', p.act);
      if (p.panels) {
        var note = window.DesignNotes && window.DesignNotes[p.ask];
        p.fig = note && note.shots ? window.SmePoster.notes(note.shots) : window.SmePoster.grid(p);
        p.fig.classList.add('cbx-visual');
        figs.push(p.fig);
      }
      sheets.appendChild(node);
      scenes.push(node);
    });

    scenes.forEach(function (node, i) {
      var dot = el('button', 'cbx-dot');
      dot.type = 'button';
      dot.setAttribute('data-cbx-dot', String(i));
      dot.setAttribute('aria-label', node.cbx.ask);
      dot.appendChild(el('span', '', node.cbx.ask));
      dots.appendChild(dot);
    });

    figs.forEach(function (fig) { box.appendChild(fig); });
    stage.appendChild(box);
    var zoomed = el('dialog', 'cbx-zoom');
    zoomed.setAttribute('aria-label', 'Enlarged screen');
    zoomed.innerHTML = '<button type="button" class="cbx-zoom__close" data-cbx-unzoom>Close</button><button type="button" class="cbx-zoom__close cbx-zoom__mag" data-cbx-mag>Zoom in</button><img alt="" />';
    var turner = el('div', 'cbx-turn');
    turner.setAttribute('aria-hidden', 'true');
    turner.inert = true;
    sheets.appendChild(turner);
    var corner = el('button', 'cbx-corner');
    corner.type = 'button';
    corner.setAttribute('data-cbx-corner', '');
    corner.setAttribute('aria-label', 'Next page');
    deck.appendChild(sheets);
    deck.appendChild(corner);
    deck.appendChild(dots);
    world.innerHTML = '';
    world.appendChild(deck);
    deck.appendChild(zoomed);
    /* A screen reader hears which page it turned to. */
    var said = el('p', 'cbx-said');
    said.setAttribute('role', 'status');
    deck.appendChild(said);

    motion.zoom = zoomed;
    motion.said = said;
    motion.deck = deck;
    motion.book = sheets;
    motion.turner = turner;
    motion.corner = corner;
    motion.stage = stage;
    motion.scenes = scenes;
    motion.illo = illo;
    motion.figs = figs;
    motion.index = 0;
    apply(0);
  }

  /* A page's screens load when the reader is near it. loading=lazy cannot: the pages are stacked, so all count as on screen. */
  function want(i) {
    var p = (motion.scenes[i] || {}).cbx;
    if (!p) return;
    [p.fig, motion.scenes[i]].forEach(function (part) {
      if (part) Array.prototype.forEach.call(part.querySelectorAll('img[data-src]'), function (img) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    });
  }

  /* Decode the next page's screens now, or its turn stutters. */
  function ready(i) {
    var p = (motion.scenes[i] || {}).cbx;
    if (!p) return;
    Array.prototype.forEach.call((p.fig || motion.scenes[i]).querySelectorAll('img'), function (img) {
      if (img.decode) img.decode().catch(function () {});
    });
  }

  function openZoom(pan) {
    var img = pan.querySelector('img');
    if (!img || !motion.zoom.showModal) return;
    var big = motion.zoom.querySelector('img');
    big.src = pan.getAttribute('data-full') || img.src;
    big.alt = img.alt;
    motion.zoom.classList.toggle('is-phone', pan.hasAttribute('data-phone'));
    motion.zoom.classList.remove('is-in');
    motion.zoom.querySelector('[data-cbx-mag]').textContent = 'Zoom in';
    motion.zoom.showModal();
    motion.zoom.scrollTo(0, 0);
  }

  /* The whole screen first, then close up. x and y say which part of it to keep in view. */
  function magnify(x, y) {
    var box = motion.zoom, big = box.querySelector('img'), on = box.classList.toggle('is-in');
    box.querySelector('[data-cbx-mag]').textContent = on ? 'Zoom out' : 'Zoom in';
    if (on) box.scrollTo(big.offsetLeft + big.offsetWidth * x - box.clientWidth / 2, big.offsetTop + big.offsetHeight * y - box.clientHeight / 2);
  }

  function apply(i) {
    var p = motion.scenes[i].cbx;
    motion.index = i;
    motion.deck.classList.toggle('is-cover', i === 0);
    motion.corner.hidden = i === motion.scenes.length - 1;
    motion.scenes.forEach(function (node, n) {
      node.classList.toggle('is-on', n === i);
      node.setAttribute('aria-current', n === i ? 'true' : 'false');
      if (n !== i) node.scrollTop = 0;
      /* An off-screen button must not catch Tab: focus would drag the story along. */
      Array.prototype.forEach.call(node.querySelectorAll('[data-cbx-next], .cbx-reach a'), function (stop) { stop.tabIndex = n === i ? 0 : -1; });
    });
    Array.prototype.forEach.call(motion.deck.querySelectorAll('.cbx-dot'), function (dot, n) {
      dot.classList.toggle('is-on', n === i);
      dot.tabIndex = n === i ? 0 : -1;   /* one tab stop; the arrow keys turn pages */
    });
    motion.deck.setAttribute('data-act', p.act);
    motion.said.textContent = 'Page ' + (i + 1) + ' of ' + motion.scenes.length + ': ' + (p.ask || '');
    document.dispatchEvent(new CustomEvent('cbx:page', { detail: { book: motion.deck.getAttribute('data-book'), page: i, of: motion.scenes.length } }));   // tracking.js listens
    /* A centerfold covers both pages. The cover has no left visual of its own; keep the drawing ready underneath. */
    var drawn = !p.fold && (p.visual === 'illo' || !p.visual);
    motion.deck.setAttribute('data-kind', p.fold ? 'fold' : drawn ? 'illo' : 'grid');
    motion.figs.forEach(function (fig) {
      var on = fig === p.fig || (drawn && fig === motion.illo);
      fig.classList.toggle('is-on', on);
      fig.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    if (drawn) paintStage(motion.illo, p.stage || 'freelancer');
    want(i);
    want(i + 1);
    want(i + 2);
    ready(i + 1);
    if (motion.onStep) motion.onStep(i);
  }

  /* ── the page turn ── */

  /* The drawing as it stands: its shared shapes and the one panel showing. */
  function still(fig) {
    var copy = fig.cloneNode(false);
    var art = copy.appendChild(fig.firstElementChild.cloneNode(false));
    art.appendChild(fig.querySelector('defs').cloneNode(true));
    art.appendChild((fig.querySelector('.cbx-panel.is-live') || fig.querySelector('.cbx-panel')).cloneNode(true));
    return copy;
  }

  /* A still copy of the open spread. Only what shows is copied: one picture, one screen. */
  function print(i) {
    var sheet = el('div', 'cbx-print');
    if (i === 0) {
      var art = sheet.appendChild(motion.scenes[0].cloneNode(true)).querySelector('.cbx-cover__media.is-art');
      /* A drawn cover clips by id. The original is hidden mid-turn, so the print needs ids of its own. */
      if (art) art.innerHTML = art.innerHTML.replace(/(id="|url\((?:&quot;)?#)([\w-]+)/g, '$1$2-print');
    } else {
      if (!motion.scenes[i].cbx.fold) {
        var stage = motion.stage.cloneNode(false);
        var box = stage.appendChild(motion.stage.firstElementChild.cloneNode(false));
        Array.prototype.forEach.call(motion.stage.querySelectorAll('.cbx-visual.is-on'), function (fig) {
          if (fig !== motion.illo) { box.appendChild(fig.cloneNode(true)); return; }
          box.appendChild(still(fig));
        });
        sheet.appendChild(stage);
      }
      sheet.appendChild(motion.scenes[i].cloneNode(true));
    }
    Array.prototype.forEach.call(sheet.querySelectorAll('img'), function (img) { img.decoding = 'sync'; });
    Array.prototype.forEach.call(sheet.querySelectorAll('h1[id]'), function (node) { node.removeAttribute('id'); });
    return sheet;
  }

  function endTurn() {
    if (motion.tween) motion.tween.kill();
    motion.tween = null;
    if (!motion.turner) return;
    motion.turner.textContent = '';
    motion.deck.classList.remove('is-turning');
  }

  /* The live page is already the new one. Forward, the old sheet folds away from it;
     back, the new sheet folds out over the old one. The back of the leaf is a left page. */
  function turn(old, now, forward) {
    window.dispatchEvent(new CustomEvent('tb-turn', { detail: forward ? 1 : -1 }));   // eggs.js: SWISH
    var layer = motion.turner;
    var sheet = forward ? old : now;
    var back = el('div', 'cbx-back');
    var shade = el('div', 'cbx-shade');
    now.classList.add('is-new');
    back.appendChild(forward ? now : old.cloneNode(true));
    if (!forward) layer.appendChild(old);
    sheet.classList.add('is-sheet');
    layer.appendChild(sheet);
    layer.appendChild(shade);
    layer.appendChild(back);
    motion.deck.classList.add('is-turning');
    var size = { W: motion.book.clientWidth, H: motion.book.clientHeight, left: motion.book.offsetLeft, single: stacked(), lean: window.WorkBook.tilt };
    var state = { p: forward ? 0 : 1 };
    function draw() { window.WorkBook.fold(sheet, back, shade, size, state.p); }
    draw();
    motion.tween = window.gsap.to(state, {
      p: forward ? 1 : 0,
      duration: TURN,
      ease: 'sine.inOut',
      onUpdate: draw,
      onComplete: function () { endTurn(); slip(); }
    });
  }

  /* The print slips as a page lands. A new chapter tears harder. */
  function slip() {
    var p = motion.scenes[motion.index].cbx;
    var world = p.act + (p.stage || '');
    retrigger(motion.deck, 'is-pop');
    if (motion.world !== world) retrigger(motion.deck, 'is-glitch');
    else motion.deck.classList.remove('is-glitch');
    motion.world = world;
  }

  /* Same query as the stacked layout in sme-case.css. */
  function stacked() {
    return window.matchMedia('(max-width: 720px), (max-aspect-ratio: 1/1)').matches;
  }

  function go(i) {
    /* Turning past either cover: the book around this chapter decides what comes next. */
    if (i < 0 || i >= motion.scenes.length) { window.dispatchEvent(new CustomEvent('cbx-edge', { detail: i < 0 ? -1 : 1 })); return; }
    if (i === motion.index) return;
    var forward = i > motion.index;
    var turns = !reduced() && window.gsap && window.WorkBook;
    endTurn();
    var old = turns && print(motion.index);
    motion.lockUntil = Date.now() + (turns ? LOCK_MS : 80);
    apply(i);
    if (turns) turn(old, print(i), forward);
  }

  /* A section taller than its space scrolls first, then hands on. */
  function canScrollInside(dy) {
    var node = motion.scenes[motion.index];
    if (node.scrollHeight - node.clientHeight < 4) return false;
    if (dy > 0) return node.scrollTop + node.clientHeight < node.scrollHeight - 2;
    return node.scrollTop > 1;
  }

  function onWheel(event) {
    if (event.ctrlKey || motion.zoom.open) return;
    event.preventDefault();
    var unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    var dy = (Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY) * unit;
    if (!dy) return;
    var now = Date.now();
    var mag = Math.abs(dy);
    var dir = dy > 0 ? 1 : -1;
    var w = motion.wheel;
    /* A new gesture: a pause, a change of direction, or a fresh push over fading momentum. */
    if (now - w.at > QUIET_MS || dir !== w.dir || (now >= motion.lockUntil && mag > 24 && mag > w.mag * 1.6)) {
      w.sum = 0;
      w.spent = false;
      w.inside = false;
    }
    w.at = now;
    w.mag = mag;
    w.dir = dir;
    if (w.spent || now < motion.lockUntil) return;
    if (canScrollInside(dy)) {
      motion.scenes[motion.index].scrollTop += dy;
      w.inside = true;
      return;
    }
    if (w.inside) return;
    w.sum += dy;
    if (Math.abs(w.sum) < WHEEL_STEP) return;
    w.spent = true;
    go(motion.index + dir);
  }

  function onKey(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || motion.zoom.open) return;
    var target = event.target;
    var tag = target && target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    var key = event.key;
    if (key === ' ' && (tag === 'BUTTON' || tag === 'A')) return;
    var to = null;
    if (key === 'ArrowDown' || key === 'ArrowRight' || key === 'PageDown' || (key === ' ' && !event.shiftKey)) to = motion.index + 1;
    else if (key === 'ArrowUp' || key === 'ArrowLeft' || key === 'PageUp' || key === ' ') to = motion.index - 1;
    else if (key === 'Home') to = 0;
    else if (key === 'End') to = motion.scenes.length - 1;
    if (to === null) return;
    event.preventDefault();
    if (event.repeat || Date.now() < motion.lockUntil) return;
    go(to);
  }

  function onTouchStart(event) {
    if (motion.zoom.open) return;
    var node = motion.scenes[motion.index];
    motion.touch = { x: event.touches[0].clientX, y: event.touches[0].clientY, top: node.scrollTop };
  }

  function onTouchMove(event) {
    if (!motion.touch) return;
    var dy = motion.touch.y - event.touches[0].clientY;
    if (motion.scenes[motion.index].contains(event.target) && canScrollInside(dy)) return;
    if (Math.abs(dy) > 10 && event.cancelable) event.preventDefault();
  }

  function onTouchEnd(event) {
    var touch = motion.touch;
    motion.touch = null;
    if (!touch || Date.now() < motion.lockUntil) return;
    if (Math.abs(motion.scenes[motion.index].scrollTop - touch.top) > 8) return;
    var dx = touch.x - event.changedTouches[0].clientX;
    var dy = touch.y - event.changedTouches[0].clientY;
    var far = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(far) >= 52) go(motion.index + (far > 0 ? 1 : -1));
  }

  function onClick(event) {
    var hit = event.target.closest && event.target.closest('[data-cbx-corner], [data-cbx-dot], [data-cbx-next], [data-cbx-unzoom], [data-cbx-mag], .cbx-zoom, .cbx-pan');
    if (!hit) return;
    event.preventDefault();
    if (hit.classList.contains('cbx-pan')) { openZoom(hit); return; }
    if (hit.hasAttribute('data-cbx-mag')) { magnify(0.5, 0.3); return; }
    if (hit === motion.zoom && event.target.tagName === 'IMG') {
      var r = event.target.getBoundingClientRect();
      magnify((event.clientX - r.left) / r.width, (event.clientY - r.top) / r.height);
      return;
    }
    if (hit.hasAttribute('data-cbx-unzoom') || hit === motion.zoom) { motion.zoom.close(); return; }
    if (hit.hasAttribute('data-cbx-corner')) go(motion.index + 1);
    else if (hit.hasAttribute('data-cbx-dot')) go(Number(hit.getAttribute('data-cbx-dot')));
    else window.dispatchEvent(new CustomEvent('cbx-open-next'));
  }

  function listen(on) {
    var method = on ? 'addEventListener' : 'removeEventListener';
    window[method]('wheel', onWheel, { passive: false });
    window[method]('keydown', onKey);
    window[method]('touchstart', onTouchStart, { passive: true });
    window[method]('touchmove', onTouchMove, { passive: false });
    window[method]('touchend', onTouchEnd, { passive: true });
    window[method]('resize', endTurn);
    if (motion.deck) motion.deck[method]('click', onClick);
  }

  function bind(world, opts) {
    listen(false);
    if (!motion.deck) return;
    motion.onStep = (opts && opts.onStep) || null;
    motion.lockUntil = 0;
    motion.wheel = { at: 0, mag: 0, dir: 0, sum: 0, spent: false, inside: false };
    apply(motion.index);
    listen(true);
    /* The curtain is up by now, so the cover can make its entrance. */
    motion.deck.classList.add('is-live');
  }

  /* The study shell calls kill() right before bind(), so keep the deck; only let go of events and timers. */
  function kill() {
    listen(false);
    endTurn();
  }

  /* project.book picks another story from case-books.js; without one it is SME Banking. */
  function mount(world, project) {
    if (!world) return null;
    kill();
    motion = {};
    world.innerHTML = '';
    world.classList.add('cbx-world');
    var book = window.CaseBooks && window.CaseBooks[project && project.book];
    motion.art = book ? book.art : window.SmeComic;
    world.appendChild(buildCover(book ? book.cover : SME_COVER));
    if (book) book.scenes.forEach(function (spec) { world.appendChild(window.SmePoster.make(spec)); });
    else {
      world.appendChild(buildStory());
      world.appendChild(window.SmeAnswers.build());
      window.SmeFinish.build(world);
    }
    buildDeck(world, (project && project.book) || 'sme');
    return {
      pageCount: function () { return motion.scenes ? motion.scenes.length : 20; },
      bind: function (opts) { bind(world, opts); },
      kill: kill
    };
  }

  /* Open at a page without turning; -1 is the last one. */
  function jump(i) {
    if (!motion.scenes) return;
    endTurn();
    apply(i < 0 ? motion.scenes.length - 1 : Math.min(i, motion.scenes.length - 1));
  }

  /* For scroll.html: the same pages and pictures, handed over to be laid out without the book. */
  function pages(host, project) {
    mount(host, project);
    return motion.scenes.map(function (node, i) {
      var p = node.cbx, fig = null;
      want(i);
      if (i && !p.fold) {
        if (p.visual === 'illo' || !p.visual) {
          paintStage(motion.illo, p.stage || 'freelancer');
          fig = still(motion.illo);
        } else fig = p.fig;
      }
      if (fig) fig.setAttribute('aria-hidden', 'false');
      node.classList.add('is-on');
      return { node: node, p: p, fig: fig };
    });
  }

  return { mount: mount, bind: bind, kill: kill, jump: jump, pages: pages };
})();
