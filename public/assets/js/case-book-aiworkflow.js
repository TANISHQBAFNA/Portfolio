/**
 * AI Workflow: a 7-step way to solve a technical problem with AI, then UI/UX as live example #1.
 * Told on the same comic stage as SME Banking.
 * Needs sme-comic.js. The engine is sme-case.js (project.book = 'aiworkflow').
 */
window.CaseBooks = window.CaseBooks || {};
window.CaseBooks.aiworkflow = (function () {
  'use strict';

  var C = window.SmeComic;
  var K = C.kit;
  var INK = K.INK, PINK = K.PINK, CYAN = K.CYAN, YELLOW = K.YELLOW;
  var RED = '#ff5a5a', BUTTON = '#22552f', PAPER = '#fff';

  /* The designer (K.me in sme-comic.js) and the AI helper: the two characters of this story. */
  function me(mood, x, y, s, delay) {
    return K.place('cbx-hero', x, y, s, K.me(mood), delay);
  }

  /* Head centred at 0,0, about 150 wide. */
  function bot(x, y, s, delay) {
    var body = '<g stroke="' + INK + '" stroke-width="6" stroke-linejoin="round">' +
      '<path class="cbx-stem" d="M0 -66V-100" fill="none"/><circle cx="0" cy="-108" r="12" fill="' + PINK + '"/>' +
      '<rect x="-52" y="72" width="104" height="92" rx="18" fill="#aab6d3"/>' +
      '<rect x="-76" y="-66" width="152" height="124" rx="34" fill="#e8ecf7"/>' +
      '<rect x="-56" y="-42" width="112" height="74" rx="22" fill="#1b1c39"/>' +
      '<path class="cbx-stem" d="M-20 58V72M20 58V72" fill="none"/></g>' +
      '<g fill="' + CYAN + '"><circle cx="-24" cy="-8" r="12"/><circle cx="24" cy="-8" r="12"/></g>' +
      '<path d="M-18 16Q0 26 18 16" fill="none" stroke="' + CYAN + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="0" cy="116" r="14" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="5"/>';
    return K.place('cbx-friend', x, y, s, body, delay);
  }

  function box(x, y, w, h, fill, inner, rot) {
    return '<g transform="rotate(' + (rot || 0) + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')">' +
      '<rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + w + '" height="' + h + '" rx="10" fill="' + INK + '"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || PAPER) + '" stroke="' + INK + '" stroke-width="5"/>' +
      (inner || '') + '</g>';
  }

  /* The group that animates in as one prop. */
  function prop(body, delay) { return K.place('cbx-prop', 0, 0, 1, body, delay); }

  function line(x1, y1, x2, y2) {
    return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
  }

  var LINE = 'fill="none" stroke="' + INK + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"';

  /* A labelled box centred on x, y. lines is one or two short lines. */
  function node(x, y, w, h, lines, fill, size, delay, color) {
    var f = size || 24;
    var top = y - (lines.length - 1) * f * 0.56 + f * 0.34;
    return prop(box(x - w / 2, y - h / 2, w, h, fill || PAPER, K.words(x, top, lines, f, color)), delay);
  }

  /* An arrow through the given points, with a white keyline so it reads on any colour. */
  /* White outline first, ink on top, so shaft and head read as one shape. The shaft stops inside the head. */
  function arrow(pts, delay) {
    var a = pts[pts.length - 2], b = pts[pts.length - 1];
    var rad = Math.atan2(b[1] - a[1], b[0] - a[0]);
    var end = [b[0] - 14 * Math.cos(rad), b[1] - 14 * Math.sin(rad)];
    var d = 'M' + pts.slice(0, -1).concat([end]).map(function (p) { return p.join(' '); }).join('L');
    var head = '<path d="M0 0L-18 -11V11Z" transform="translate(' + b.join(' ') + ') rotate(' + rad * 180 / Math.PI + ')" stroke-linejoin="round" ';
    return prop('<path d="' + d + '" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round"/>' +
      head + 'fill="#fff" stroke="#fff" stroke-width="6"/>' +
      '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      head + 'fill="' + INK + '"/>', delay);
  }

  function lane(x, y, w, h, fill, title) {
    return prop(box(x, y, w, h, fill, K.words(x + w / 2, y + 34, [title], 26)), 0.1);
  }

  /* The layer itself: a disc with what it connects around it. */
  function hub(x, y, r, lines, size) {
    return prop('<circle cx="' + (x + 8) + '" cy="' + (y + 8) + '" r="' + r + '" fill="' + INK + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="6"/>' +
      K.words(x, y - (lines.length - 1) * size * 0.56 + size * 0.34, lines, size), 0.15);
  }

  /* ── the cover: four comic panels, the scene over the three layers. Styles: .cbx-cover__pan in sme-case.css ── */

  /* One picture in a cover panel: never cut, it stands on the panel's own ground. */
  function pan(kind, view, body, name, does) {
    return '<span class="cbx-cover__pan is-' + kind + '">' + (name ? '<b>' + name + '</b><i>' + does + '</i>' : '') +
      '<svg viewBox="' + view + '" preserveAspectRatio="xMid' + (name ? 'YMid' : 'YMax') + ' meet" focusable="false"><g class="cbx-panel is-live">' + body + '</g></svg></span>';
  }
  function slab(x, y, w, h, fill, text, size, color) { return box(x, y, w, h, fill, text ? K.words(x + w / 2, y + h / 2 + size * 0.34, [text], size, color) : ''); }

  /* A cloud full of scribble: the fuzzy ask. */
  function tangle(x, y, s) {
    var puffs = [[-100, 10, 55], [-40, -30, 70], [50, -24, 64], [108, 16, 52], [0, 24, 80]]
      .map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join('');
    return prop('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<g fill="#fff" stroke="' + INK + '" stroke-width="12">' + puffs + '</g><g fill="#fff">' + puffs + '</g>' +
      '<path d="M-110 16C-60 -70 40 60 -10 -40C-50 -90 -90 60 30 30C130 0 40 -90 10 10C-20 90 130 50 110 0C90 -40 -20 40 -70 20" ' + LINE + '/></g>', 0.15);
  }

  function funnel(pts) { return prop('<path d="' + pts + '" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>', 0.3); }

  /* The screen being made: every piece is a real part, outlined as picked. */
  function draft() {
    var pick = 'fill="none" stroke="' + PINK + '" stroke-width="4" stroke-dasharray="9 6"';
    return box(222, 116, 212, 330, PAPER,
      '<path d="M222 160H434" stroke="' + INK + '" stroke-width="5"/>' + K.words(328, 147, ['Payment'], 25) +
      K.words(328, 204, ['10,000.00'], 36) +
      slab(268, 226, 112, 34, YELLOW, 'Pending', 21) +
      '<path d="M250 296H406M250 320H362" stroke="#c3c8dd" stroke-width="9" stroke-linecap="round"/>' +
      slab(250, 350, 148, 54, BUTTON, 'Pay now', 26, '#fff') +
      '<path d="M258 218H398V276H258Z" ' + pick + '/><path d="M240 341H416V420H240Z" ' + pick + '/>');
  }

  var coverArt = pan('scene', '0 0 656 500',
      '<defs><pattern id="aiwcover-ben" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(17)"><circle cx="4" cy="4" r="2.1" fill="' + INK + '" opacity="0.22"/></pattern></defs>' +
      K.boom(328, 290, 206, 236, '#fff') + me('smile', 104, 336, 1).split('#cbx-ben').join('#aiwcover-ben') + bot(552, 346, 0.98) + draft() +
      '<g transform="rotate(-9 328 452)">' + slab(222, 424, 212, 56, PINK, 'CHECKED', 34, '#fff') + '</g>' +
      K.bubble(130, 84, 226, ['I DECIDE.'], [118, 218], 32) + K.bubble(536, 112, 190, ['I DRAFT.'], [548, 218], 32, 1, '#fff')) +
    pan('rules', '0 0 240 250',
      tangle(120, 42, 0.52) + funnel('M44 90H196L136 142V160H104V142Z') +
      [[24, 170, CYAN], [126, 170, YELLOW], [24, 212, PINK], [126, 212, PAPER]].map(function (b) { return slab(b[0], b[1], 90, 32, b[2], '', 0); }).join(''),
      'First Principles', 'What we solve') +
    pan('map', '0 0 240 250',
      ['FACTS', 'DOMAIN', 'PROBLEM', 'SOLUTION'].map(function (level, i) { return slab(60 - i * 16, 8 + i * 60, 112 + i * 32, 48, i === 3 ? YELLOW : PAPER, level, 25); }).join(''),
      'MDIL', 'Memory &amp; rules') +
    pan('parts', '0 0 240 250',
      slab(8, 8, 120, 54, PAPER, 'Task', 28) + arrow([[34, 68], [34, 118], [56, 118]]) +
      slab(62, 92, 170, 54, YELLOW, 'Matched part', 24) + arrow([[90, 152], [90, 204], [112, 204]]) +
      slab(118, 178, 114, 54, BUTTON, 'Checked', 26, '#fff'),
      'Resolve', 'Resolve &amp; enforce');

  function card(x, y, w, text, fill, delay) { return node(x, y, w, 62, [text], fill, 28, delay); }

  var PANELS = {
    first: {
      label: 'Comic panel: the robot, lost in a tangled cloud, says it can build anything. Three questions wait: what is true, which rules, and who checks it.',
      bg: '#e52682',
      art: function () {
        return K.screen(360, 350, '#5b1a9e') +
          tangle(540, 320, 1.3) + bot(548, 360, 1.15, 0.2) +
          card(220, 262, 330, 'WHAT IS TRUE?', PAPER, 0.35) +
          card(220, 360, 330, 'WHICH RULES?', CYAN, 0.5) +
          card(220, 458, 330, 'WHO CHECKS IT?', YELLOW, 0.65) +
          K.bubble(400, 110, 420, ['I CAN BUILD', 'ANYTHING!'], [520, 222], 38, 0.9);
      }
    },
    noise: {
      label: 'Comic panel: a tangled cloud pours through a First Principles funnel into four clean stones: real need, constraints, known facts and open questions.',
      bg: '#0e9c9a',
      art: function () {
        return K.screen(360, 330, '#0b4f8a') +
          tangle(390, 128, 1.15) + funnel('M180 226H540L404 350V394H316V350Z') +
          prop(K.words(360, 268, ['FIRST PRINCIPLES'], 28), 0.4) +
          node(188, 466, 300, 74, ['REAL NEED'], PAPER, 30, 0.55) + node(532, 466, 300, 74, ['CONSTRAINTS'], CYAN, 30, 0.65) +
          node(188, 560, 300, 74, ['KNOWN FACTS'], YELLOW, 30, 0.75) + node(532, 560, 300, 74, ['OPEN QUESTIONS'], PAPER, 28, 0.85) +
          K.caption(34, 38, 'BEFORE AI');
      }
    },
    layer: {
      label: 'Comic panel: three stacked bars. First Principles decides what we are solving, MDIL keeps memory and rules, and Resolve picks and enforces.',
      bg: '#5b2fd0',
      art: function () {
        return K.screen(360, 332, '#1d1466') +
          [['FIRST PRINCIPLES', 'WHAT ARE WE SOLVING?', YELLOW], ['MDIL', 'MEMORY &amp; RULES', CYAN], ['RESOLVE', 'RESOLVER &amp; ENFORCER', PINK, '#fff']].map(function (l, i) {
            var y = 84 + i * 166;
            return prop(box(74, y, 572, 134, l[2], K.words(360, y + 62, [l[0]], 50, l[3]) + K.words(360, y + 106, [l[1]], 28, l[3])), 0.2 + i * 0.2);
          }).join('') +
          K.caption(34, 588, 'ONE JOB EACH');
      }
    },
    scale: {
      label: 'Comic panel: core facts and domain rules are shared. Below them a brick wall separates Problem A and its solution from Problem B and its solution.',
      bg: '#5b2fd0',
      art: function () {
        var bricks = '';
        for (var i = 0; i < 8; i++) bricks += '<path d="M332 ' + (252 + i * 36) + 'H388M' + (i % 2 ? 350 : 370) + ' ' + (252 + i * 36) + 'v36"/>';
        return K.screen(360, 380, '#1d1466') +
          node(360, 100, 600, 66, ['CORE FACTS'], PAPER, 32, 0.15) + node(360, 186, 600, 66, ['DOMAIN RULES'], PAPER, 32, 0.25) +
          prop('<g stroke="' + INK + '" stroke-width="5"><rect x="332" y="252" width="56" height="288" fill="' + RED + '"/><g fill="none">' + bricks + '</g></g>', 0.4) +
          node(176, 318, 232, 110, ['PROBLEM A'], CYAN, 32, 0.45) + node(544, 318, 232, 110, ['PROBLEM B'], PINK, 32, 0.55, '#fff') +
          node(176, 464, 232, 110, ['SOLUTION A'], CYAN, 30, 0.65) + node(544, 464, 232, 110, ['SOLUTION B'], PINK, 30, 0.75, '#fff') +
          K.caption(34, 574, 'NO MIXED ANSWERS');
      }
    },
    save: {
      label: 'Comic panel: left to right, messy session prompts pass through a filter to a yes, edit or skip checklist, then into guidelines.md and intent.json.',
      bg: '#2a63e8',
      art: function () {
        function step(x, text) { return prop(K.words(x, 486, [text], 24, '#fff'), 0.7); }
        return K.screen(360, 330, '#3b1a8f') +
          node(104, 244, 150, 62, ['fix typo'], '#c3c8dd', 24, 0.15) + node(104, 330, 150, 62, ['why this?'], YELLOW, 24, 0.25) +
          node(104, 416, 150, 62, ['move 2px'], '#c3c8dd', 24, 0.35) +
          arrow([[188, 330], [228, 330]], 0.4) + funnel('M234 244L296 306V354L234 416Z') + arrow([[302, 330], [340, 330]], 0.5) +
          prop(box(346, 232, 146, 196, PAPER, K.words(419, 280, ['YES'], 30) + K.words(419, 342, ['EDIT'], 30) + K.words(419, 404, ['SKIP'], 30) +
            '<path d="M346 300H492M346 362H492" stroke="' + INK + '" stroke-width="4"/>'), 0.55) +
          arrow([[498, 330], [528, 330]], 0.6) +
          node(613, 282, 164, 76, ['guidelines.md'], CYAN, 22, 0.65) + node(613, 378, 164, 76, ['intent.json'], CYAN, 23, 0.7) +
          step(104, 'CHATS') + step(266, 'FILTER') + step(419, 'YOU CHECK') + step(613, 'SAVED') +
          K.bubble(360, 118, 330, ['KEEP THE WHY.'], [418, 222], 36, 0.9) +
          K.caption(34, 578, 'A PERSON SAYS YES');
      }
    },
    link: {
      label: 'Comic panel: left to right, what the AI offers passes through Resolve. The real match is picked; a look-alike, a made-up name and a wrong setting are blocked.',
      bg: '#ff6b3d',
      art: function () {
        function row(y, offer, ok, delay) {
          return arrow([[266, y], [306, y]], delay) + arrow([[414, y], [454, y]], delay + 0.1) +
            node(159, y, 206, 62, [offer], PAPER, 26, delay) +
            node(561, y, 206, 62, [ok ? '\u2713 PICKED' : '\u2717 BLOCKED'], ok ? BUTTON : '#ff8fbd', 26, delay + 0.15, ok ? '#fff' : INK);
        }
        return K.screen(360, 330, '#d91e63') +
          lane(34, 62, 250, 450, '#fdf0d5', 'AI OFFERS') + lane(436, 62, 250, 450, '#dfeaff', 'RESULT') +
          prop(box(314, 62, 92, 450, YELLOW, '<g transform="rotate(-90 360 287)">' + K.words(360, 299, ['RESOLVE CHECKS'], 34) + '</g>'), 0.2) +
          row(172, 'real match', true, 0.35) + row(262, 'look-alike', false, 0.45) +
          row(352, 'made-up name', false, 0.55) + row(442, 'wrong setting', false, 0.65) +
          node(360, 572, 620, 70, ['PICKED, CHECKED &amp; ENFORCED'], YELLOW, 30, 0.9);
      }
    },
    ask: {
      label: 'Comic panel: two robots, Builder and QA, stand over a shared base of First Principles, MDIL and Resolve.',
      bg: '#2a63e8',
      art: function () {
        return K.screen(360, 330, '#3b1a8f') +
          bot(196, 306, 1.02, 0.2) + bot(524, 306, 1.02, 0.35) +
          arrow([[290, 330], [430, 330]], 0.6) +
          K.bubble(170, 116, 256, ['I BUILD IT.'], [194, 194], 34, 0.7) + K.bubble(546, 116, 256, ['I CHECK IT.'], [526, 194], 34, 1, '#fff') +
          node(196, 454, 236, 56, ['BUILDER'], CYAN, 30, 0.4) + node(524, 454, 236, 56, ['QA'], YELLOW, 30, 0.5) +
          prop(box(34, 516, 644, 104, '#1b1c39'), 0.55) +
          node(184, 568, 270, 62, ['FIRST PRINCIPLES'], PAPER, 26, 0.6) + node(408, 568, 136, 62, ['MDIL'], PAPER, 28, 0.7) + node(576, 568, 164, 62, ['RESOLVE'], PAPER, 27, 0.8);
      }
    },
    same: {
      label: 'Comic panel: a comparison card. The same three roles, First Principles, MDIL and Resolve, with their UI and UX type beside their type for other technical work.',
      bg: '#ff6b3d',
      art: function () {
        var rows = [
          [['FIRST', 'PRINCIPLES'], ['User need,', 'screen limits'], ['Real need,', 'real limits']],
          [['MDIL'], ['Themes and', 'UI guidelines'], ['Service and', 'schema rules']],
          [['RESOLVE'], ['Part picker', '+ strict checker'], ['That field\u2019s', 'matcher + checker']]
        ];
        var cells = [[['SAME', 'ROLE'], ['UI/UX', 'EXAMPLE #1'], ['OTHER', 'TECHNICAL WORK']]].concat(rows).map(function (row, r) {
          var y = r ? 164 + (r - 1) * 134 : 64;
          return row.map(function (lines, c) {
            var x = [119, 337, 578][c];
            return K.words(x, y + (r ? 67 : 50) - (lines.length - 1) * 14 + 9, lines, 25, !r && c !== 1 ? '#fff' : INK);
          }).join('');
        }).join('');
        return K.screen(360, 330, '#d91e63') +
          prop(box(24, 64, 672, 502, PAPER,
            '<rect x="24" y="64" width="672" height="100" rx="10" fill="#1b1c39"/>' +
            '<rect x="214" y="69" width="246" height="492" fill="' + YELLOW + '"/>' +
            '<path d="M214 64V566M460 64V566M24 164H696M24 298H696M24 432H696" stroke="' + INK + '" stroke-width="4" fill="none"/>' +
            cells), 0.2) +
          K.caption(34, 590, 'SAME JOBS');
      }
    },
    gates: {
      label: 'Comic panel: four hard stops guard the handoff, and a person decides what is worth sharing.',
      bg: '#0e9c9a',
      art: function () {
        return K.screen(360, 350, '#0b4f8a') +
          me('smile', 176, 392, 1.05) + bot(584, 400, 0.95, 0.2) +
          K.desk(548) +
          prop(box(330, 386, 170, 196, PAPER,
            '<path d="M352 420H478M352 448H478M352 476H440" ' + LINE + '/>' +
            '<g transform="rotate(-14 415 528)"><rect x="336" y="500" width="158" height="56" rx="8" fill="#fff" stroke="' + PINK + '" stroke-width="7"/>' +
            K.words(415, 539, ['4 STOPS'], 28, PINK) + '</g>'), 0.35) +
          K.bubble(246, 136, 330, ['STOP &amp; FLAG,', 'NEVER GUESS.'], [196, 268], 35) +
          K.bubble(548, 182, 280, ['WORTH SHARING?'], [584, 280], 28, 1.1, '#fff');
      }
    },
    impact: {
      label: 'Comic panel: one part at the center with rings around it for the parts made of it, the screens that use it and its versions.',
      bg: '#ff6b3d',
      art: function () {
        function ring(r, fill) { return '<circle cx="360" cy="348" r="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="6"/>'; }
        return K.screen(360, 348, '#d91e63') +
          prop(ring(290, '#ffe9d6'), 0.1) + prop(ring(214, YELLOW), 0.2) + prop(ring(134, CYAN), 0.3) +
          K.boom(360, 348, 82, 70, PAPER) +
          prop(K.words(360, 340, ['ONE', 'PART'], 30), 0.4) +
          node(360, 244, 214, 52, ['MADE OF IT'], PAPER, 23, 0.55) +
          node(512, 462, 196, 52, ['SCREENS'], PAPER, 25, 0.7) +
          node(184, 530, 196, 52, ['VERSIONS'], PAPER, 25, 0.85) +
          K.caption(34, 50, 'BEFORE A CHANGE');
      }
    },
    keep: {
      label: 'Comic panel: the designer and the robot side by side. The robot drafts and the designer decides.',
      bg: '#e52682',
      art: function () {
        return K.screen(360, 390, '#5b1a9e') + K.boom(360, 390, 250, 220, '#fff') +
          me('smile', 244, 390, 1.14) + bot(528, 416, 1.12, 0.25) +
          K.bubble(190, 126, 280, ['I DECIDE.'], [232, 248], 40) +
          K.bubble(528, 156, 260, ['I DRAFT.'], [528, 290], 36, 1, '#fff') +
          K.caption(34, 578, 'THE DEAL');
      }
    },
    next: {
      label: 'Comic panel: the robot waves the reader on to the About pages.',
      bg: '#2a63e8',
      art: function () {
        return K.screen(360, 390, '#3b1a8f') + K.boom(360, 400, 260, 220, '#fff') + bot(360, 390, 1.4) +
          K.bubble(360, 126, 440, ['SEE YOU IN', 'ABOUT ME!'], [366, 226], 40);
      }
    }
  };

  /* A second strip under each drawing: a title and three short facts. Phones stack the page, so they skip it.
     ponytail: screen size is read once at load; rebuild the drawing on resize if that ever matters. */
  var TALL = !window.matchMedia('(max-width: 720px), (max-aspect-ratio: 1/1), (max-height: 500px)').matches;
  var STRIPS = {
    first: ['ASK FOR \u201cA PAYMENT SCREEN\u201d', ['IT GUESSES', 'how much you', 'can pay'], ['IT INVENTS', 'a new button', 'style'], ['IT FORGETS', 'what we chose', 'last week']],
    noise: ['SORT IT BEFORE YOU ASK', ['WE KNOW', 'you pick who,', 'then how much'], ['OLD HABIT', '\u201cwe always did', 'it this way\u201d'], ['NOT SURE', 'what if the', 'payment fails?']],
    layer: ['WHAT YOU GET FROM EACH', ['THE GOAL', 'what we are', 'solving'], ['THE FACTS', 'only the ones', 'for this job'], ['A CHECK', 'real parts only,', 'or it stops']],
    scale: ['WHAT IF IT IS NOT CLEAR?', ['2 RULES FIT', 'MDIL asks you', 'which one'], ['WORKS TWICE', 'MDIL marks it', 'as proven'], ['NO RULE', 'MDIL tells you', 'it has none']],
    save: ['WHICH CHAT NOTES GET SAVED?', ['SMALL FIX', 'like a typo:', 'not saved'], ['REAL CHOICE', 'saved, with the', 'reason why'], ['OLD NOTE', 'code changed?', 'you get warned']],
    link: ['ON A SCREEN, IT ALSO CHECKS', ['REAL PARTS', 'no made-up', 'buttons'], ['COLORS', 'only the design', 'system\u2019s own'], ['ALL STATES', 'loading, empty,', 'error, disabled']],
    ask: ['BEFORE THE WORK IS HANDED OVER', ['RULES', 'every check', 'has passed'], ['STATES', 'loading, empty,', 'error are there'], ['NO MIX-UPS', 'each problem stays', 'in its own box']],
    same: ['WHAT HAS BEEN SCANNED', ['2', 'design', 'systems'], ['4', 'projects', 'in total'], ['56', 'coded parts in', 'SME Banking']],
    gates: ['WHEN RESOLVE STOPS', ['IT TELLS', 'you what', 'is wrong'], ['IT ASKS', 'instead of', 'faking a part'], ['YOU DECIDE', 'a person says', 'yes or no']],
    impact: ['THE STATUS BADGE IN SME BANKING', ['60', 'places', 'use it'], ['14', 'screens and', 'shared pages'], ['NOT YET', 'no tests of how', 'screens look']],
    keep: ['WHO DOES WHAT', ['YOU', 'make the final', 'call'], ['AI', 'drafts with', 'real parts'], ['RESOLVE', 'blocks made-up', 'work']],
    next: ['THE THREE PROJECTS', ['SME', 'banking for', 'small firms'], ['PLOOTUS.AI', 'AI that helps', 'sales teams'], ['THIS ONE', 'how I work', 'with AI']]
  };
  function strip(s) {
    var gutter = '<path d="M0 636H720" stroke="' + INK + '" stroke-width="16"/><path d="M0 636H720" stroke="#fff" stroke-width="6"/>';
    return '<rect y="636" width="720" height="224" fill="#fdf0d5"/>' + gutter + prop(K.words(360, 684, [s[0]], 27), 0.5) +
      s.slice(1).map(function (card, i) {
        var x = 36 + i * 220;
        return prop(box(x, 704, 208, 118, [PAPER, CYAN, YELLOW][i], K.words(x + 104, 745, [card[0]], 28) + K.words(x + 104, 778, card.slice(1), 21)), 0.6 + i * 0.15);
      }).join('');
  }
  if (TALL) Object.keys(STRIPS).forEach(function (id) {
    var spec = PANELS[id], art = spec.art, s = STRIPS[id];
    spec.art = function () { return art() + strip(s); };
    spec.label += ' Below it, ' + s[0].toLowerCase() + ': ' + s.slice(1).map(function (card) { return card.join(' '); }).join('; ') + '.';
  });

  function panel(act, stage, spec) {
    spec.act = act;
    spec.visual = 'illo';
    spec.stage = stage;
    return spec;
  }

  /* Crops of the real screens with labels on top. Counts come from MDIL's scan. */
  var IMG = 'assets/img/aiworkflow/';

  /* A small drawing of who does a step: the designer or the helper. */
  function who(draw) {
    var box = document.createElement('span');
    box.className = 'cbx-who';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = art(draw === 'bot' ? bot(0, 0, 1) : me('smile', 0, 0, 1));
    return box;
  }
  function art(body) { return '<svg viewBox="-95 -125 190 235" focusable="false">' + body + '</svg>'; }

  /* Centerfold: seven steps across the spread. The last is the gate, and it loops back to the second. */
  function journey(el) {
    var wrap = el('div', 'cbx-loop');
    var road = wrap.appendChild(el('ol', 'cbx-road'));
    [['Clear the noise', 'First Principles', 'me', 'A clear need and its limits'],
      ['Pull facts & rules', 'MDIL', 'bot', 'Only the facts that fit'],
      ['Pick the right part', 'Resolve', 'bot', 'A real part, or a stop'],
      ['Pick smallest safe way', 'Human choice', 'me', 'One approach, chosen by a person'],
      ['Draft with real parts', 'AI builder', 'bot', 'A draft with no made-up parts'],
      ['Enforce & check', 'Resolve + tests', 'bot', 'A pass, or back to fix'],
      ['Approve & save', 'Human sign-off', 'me']].forEach(function (step, i) {
      var li = el('li', 'is-' + step[2] + (i === 6 ? ' is-gate' : ''));
      li.appendChild(el('b', '', String(i + 1)));
      if (i === 6) li.appendChild(el('em', '', 'A person approves'));
      if (step[3]) li.appendChild(el('p', 'cbx-road__out', step[3]));
      li.appendChild(who(step[2]));
      li.appendChild(el('strong', '', step[0]));
      li.appendChild(el('span', '', step[1]));
      road.appendChild(li);
    });
    wrap.appendChild(el('p', 'cbx-loop__back')).appendChild(el('span', '', 'Step 7 saves what you learned back to step 2'));
    return wrap;
  }

  /* Centerfold: one task traced for Bank A (an SME payment), from what is known to the designed screen to handoff. */
  function systemMap(el) {
    var node = el('div', 'cbx-map');
    function column(kind, title, items) {
      var col = el('div', 'cbx-map__col is-' + kind);
      col.appendChild(el('h3', '', title));
      var list = el('ol');
      items.forEach(function (item) {
        var li = el('li', '', item[0]);
        if (item[1]) li.appendChild(el('small', '', item[1]));
        if (item[2]) {
          var img = li.insertBefore(el('img'), li.firstChild);
          img.src = 'assets/img/sme/' + item[2] + '.webp';
          img.alt = item[3];
          img.width = 880; img.height = 1912;
          img.loading = 'lazy';
        }
        list.appendChild(li);
      });
      col.appendChild(list);
      node.appendChild(col);
    }
    column('in', '1. MDIL knows', [['SME Banking: pay someone', 'Pick who, amount, confirm'], ['Bank\u00a0A\u2019s look', 'A theme on top of the base look. Bank\u00a0B is walled off'], ['Design system v1.0.0', '56 coded components']]);
    column('lane', '2. Resolve: resolver & enforcer', [['Header \u2192 <ds\u2011header>', 'The real part, not a look\u2011alike'], ['Listed settings only', 'No invented props, classes or colors'], ['Amount \u2192 <ds\u2011amount>', 'The amount field gets its matching part'], ['Empty, loading, disabled, error', 'All four states must be there'], ['Unmapped? Stop', 'It asks instead of faking one'], ['Nothing from Bank\u00a0B', 'No leaks before handoff']]);
    column('screen', '3. Design: SME screens', [['Pick who', '', 'flow-salary-1-send', 'SME Banking phone screen: Send Money, with a list of people to pay'], ['Amount', '', 'flow-salary-2-amount', 'SME Banking phone screen: Domestic Payment, amount within the limit'], ['Confirm', '', 'flow-salary-3-review', 'SME Banking phone screen: review and Confirm Payment']]);
    column('out', 'Handoff', [['Save it for reuse', 'Other teams can use it too'], ['You approve it', 'Nothing ships without a yes'], ['Hand to developers', 'As HTML, React, Vue or Angular']]);
    return node;
  }

  var scenes = [
    panel('story', 'first', {
      label: 'The problem',
      ask: 'AI answers fast, even when it drifts off track.',
      ux: {
        problem: 'Give AI a fuzzy ask and it starts guessing. It forgets last week\u2019s decisions, mixes one problem\u2019s rules into another\u2019s, and builds pieces that do not exist.',
        decision: 'Fix what happens before and after the draft: clarify the real problem first, feed AI verified facts, and enforce the rules before anything ships.',
        catch: 'Someone still has to keep the facts honest as real projects change.'
      },
      hook: 'I spent less time writing longer prompts and more time building the system around the AI.'
    }),
    panel('story', 'noise', {
      label: 'Step 1 \u00b7 First Principles',
      ask: 'Separate what is actually true from habit.',
      ux: {
        problem: 'Teams jump straight to asking AI for code or screens before agreeing on what the problem actually needs.',
        decision: 'Before opening an AI tool, sort the ask into two piles: what is proven and required, and what is a guess or \u201cwe always did it this way.\u201d',
        catch: 'It feels slower in minute one, especially when everyone wants a quick answer.'
      },
      hook: 'A fast AI draft built on a fuzzy requirement just creates rework faster.'
    }),
    panel('story', 'layer', {
      label: 'The system \u00b7 Three jobs',
      cameo: 'me',
      ask: 'MDIL knows what is true. Resolve keeps AI on track.',
      ux: {
        problem: 'When rules, matching logic, and project parts sit in one folder, every new project copies old prompts and drifts apart.',
        decision: 'First Principles decides what we are actually solving. MDIL (Multidimensional Intelligence Layer) holds the memory and rules: facts, a wall around each problem, reuse history, and the saved \u201cwhy\u201d. Resolve picks the exact part and enforces.',
        catch: 'There are three jobs to keep in step instead of one messy pile.'
      },
      hook: 'Each role stays the same across domains. Only the type of data inside each slot changes.'
    }),
    panel('growth', 'scale', {
      label: 'Step 2 \u00b7 MDIL',
      ask: 'Keep each problem\u2019s facts in its own box.',
      ux: {
        problem: 'When you use AI across different problems, assumptions and answers from one problem spill into the next.',
        decision: 'MDIL keeps knowledge in four layers: Core Facts \u2192 Domain Rules \u2192 Problem \u2192 Solution. Each problem sits behind a wall so only the facts that belong to it load.',
        catch: 'When two rules could fit the same question, MDIL pauses and asks instead of guessing.'
      },
      hook: 'When the same pattern solves multiple problems, MDIL marks it as proven instead of treating it as a random copy.'
    }),
    panel('growth', 'save', {
      label: 'MDIL \u00b7 Saving decisions',
      ask: 'Real decisions shouldn\u2019t die inside old chats.',
      ux: {
        problem: 'Code shows what exists, not why a team chose it. Without the reason, AI treats a temporary workaround like a permanent rule.',
        decision: 'After a work session, drop one-off tweaks (\u201cfix typo,\u201d \u201cmove 2px\u201d). Pull out real decisions, let a person say yes or no, and save the keepers in guidelines.md (readable rules for people) and intent.json (structured rules the AI reads).',
        catch: 'A person still spends a quick minute approving each new rule.'
      },
      hook: 'If the code changes later, MDIL warns you that the old note may be out of date so you can re-check it before AI uses it.'
    }),
    panel('growth', 'link', {
      label: 'Step 3 \u00b7 Resolve',
      ask: 'Resolve picks the right part and blocks drift.',
      ux: {
        problem: 'AI drifts easily: it picks a look-alike part, invents a class, or uses a setting that does not fit what we are solving.',
        decision: 'Resolve is the resolver and enforcer. It picks the exact part for the task, blocks invented work, and checks that the output stays true to what we are solving.',
        catch: 'Its live proof today is UI/UX: real parts picked, then the finished screen checked. On another kind of project, you swap in that field\u2019s checker. The job stays the same.'
      },
      hook: 'MDIL answers \u201cwhat is true here?\u201d Resolve makes sure the AI doesn\u2019t wander away from it.'
    }),
    {
      act: 'growth', fold: { node: journey },
      label: 'The full flow \u00b7 Any technical task',
      ask: '7 steps from messy problem to checked work.',
      ux: {
        problem: 'AI drafts fast, which means a wrong assumption can reach production just as fast.',
        decision: 'Follow the same 7 steps on any technical challenge, from First Principles up front to human sign-off and saving what you learned back into MDIL.',
        catch: 'It starts slower than firing off one prompt, because facts and rules are confirmed before building.'
      },
      hook: 'The 7 steps stay identical. Only the type inside MDIL and Resolve changes.'
    },
    panel('growth', 'ask', {
      label: 'Two small agents',
      ask: 'Two thin helpers, kept outside the project copy.',
      ux: {
        problem: 'Helper prompts stored inside a shared library get copied into every project, and each copy goes out of date.',
        decision: 'Keep two small helpers outside the library so you update them in one place. Builder runs Step 5: it reads MDIL and Resolve and drafts with real parts. QA runs Step 6: it runs Resolve checks, catches missing states, and confirms zero leaks before handoff.',
        catch: 'Both helpers are only as strong as what MDIL knows and what Resolve enforces.'
      },
      hook: 'For UI work, QA can also convert plain HTML into React, Vue, or Angular.'
    }),
    panel('trust', 'same', {
      label: 'Live example #1 \u00b7 UI/UX',
      ask: 'Same roles, applied to UI and design systems.',
      points: [
        '*First Principles (same role):* real user need and screen limits before drawing anything.',
        '*MDIL (UI/UX type):* design-system versions, bank themes, and UI guidelines (human-readable notes and structured AI rules).',
        '*Resolve (UI/UX type):* component picker plus strict HTML, CSS and token checker (reads the brief, picks the real part, fills its settings, and checks the finished code).',
        '*Swap the type:* for an API, data job, or internal tool, MDIL holds service and schema rules and Resolve swaps in that field\u2019s matcher and checker.'
      ],
      hook: 'UI/UX is the proof you can see on screen. The method doesn\u2019t stop there.'
    }),
    {
      act: 'trust', visual: 'panels', layout: 'stack', label: 'Example #1 \u00b7 SME Banking',
      panels: [
        { src: IMG + 'real-sme-row.webp', label: 'One payment row', alt: 'SME Banking, Pending Approval: one payment row outlined', at: [0, 0, 100, 100] },
        { src: IMG + 'real-sme-parts.webp', label: 'Inside: 15 shared parts, 42 places', alt: 'Close-ups from that row: logo tile, status badge, amount and buttons', at: [2.5, 14, 95, 83] }
      ],
      ask: 'Detects 15 shared components across 42 places.',
      ux: {
        problem: 'From a picture alone, AI has to guess which pieces are shared components.',
        decision: 'MDIL read the coded version directly and found 15 unique shared components reused in 42 places across that payment row and its nested parts.',
        catch: 'It reads code only. Anything that exists only as a static drawing is not in its answers.'
      },
      hook: 'The picture shows the design. MDIL read the real code behind it.'
    },
    {
      act: 'trust', visual: 'panels', layout: 'stack', label: 'Example #1 \u00b7 Two products',
      panels: [
        { src: IMG + 'real-two-products.webp', label: 'SME Banking', alt: 'SME Banking, scanned: an orange Pending Approval pill with tick and cross buttons', at: [2.5, 5, 95, 42], note: 'MDIL holds the rule: the status word picks the badge color.' },
        { src: IMG + 'real-two-products.webp', label: 'Plootus.ai', alt: 'Plootus.ai, not scanned: a yellow Pending Approval tag with Accept and Reject buttons', at: [2.5, 53, 95, 42], note: 'No rule yet, so MDIL says so instead of copying SME\u2019s.' }
      ],
      ask: 'Same label, different rules across two products.',
      ux: {
        problem: 'Both apps say Pending Approval. Copying styles or logic from one to the other gets it wrong.',
        decision: 'For SME Banking, MDIL holds the exact rule: the status word picks the badge color. Plootus.ai stays separate and marked as not scanned yet.',
        catch: 'Until a project uses a shared library, MDIL says it has no rule for it.'
      },
      hook: 'Knowing what is not mapped yet stops AI from guessing.'
    },
    {
      act: 'trust', fold: { node: systemMap },
      label: 'Example #1 \u00b7 Designing a Bank A payment',
      ask: 'One task, start to finish, with zero drift.',
      points: [
        '*MDIL knows the product and the bank:* SME Banking\u2019s payment journey, design system 1.0.0, and Bank A\u2019s theme inside it (keeping Bank B, a separate client theme, walled off).',
        '*Resolve, the resolver and enforcer:* real parts only, listed settings and tokens, four states, nothing from Bank B. Unmapped? It stops.',
        '*Then the screens get designed:* pick who to pay, enter the amount within the limit, then confirm.',
        '*A person approves the handoff:* nothing ships without a yes. QA can turn the plain HTML into React, Vue, or Angular.'
      ],
      hook: 'No invented classes, no hardcoded colors or corner sizes, and no forced style overrides (!important).'
    },
    panel('trust', 'gates', {
      label: 'When Resolve stops',
      ask: 'Four stops catch drift before it ships.',
      answers: [
        { num: '01 Wrong version', text: 'The library version does not match. It flags the mismatch before writing code.' },
        { num: '02 No match', text: 'A part has no real twin. It stops and asks instead of faking one.' },
        { num: '03 Style-only change', text: 'One client wants a new look. It flags it so the change goes in that client\u2019s theme, never the shared part.' },
        { num: '04 Worth sharing', text: 'Multiple teams need the same pattern. Resolve flags it, and a person decides whether to add it to the shared library.' }
      ]
    }),
    panel('trust', 'impact', {
      label: 'Before a change',
      ask: 'See what breaks before editing one shared part.',
      ux: {
        problem: 'Changing one component or module can silently break places you never opened.',
        decision: 'For SME Banking, MDIL traced 60 uses of the status badge across 14 screens and shared pages, including nested payment rows and tables.',
        catch: 'It lists every place found at the last scan. It does not run visual pixel tests yet.'
      },
      hook: 'A quick check up front beats chasing broken pages after release.'
    }),
    panel('close', 'keep', {
      label: 'Where it stands',
      ask: 'What works, what is untested, and what is next.',
      answers: [
        { num: '01 Works today', text: '2 design systems and 4 projects scanned. MDIL passes 92/92 automated tests. Resolve passes 1,192 of 1,193 checks (the 1 check sensitive to timing passed 19/19 on rerun), plus 104/104 generated code examples.' },
        { num: '02 Not measured yet', text: 'No speed or quality savings over manual work have been measured yet.' },
        { num: '03 Next', text: 'Run the controlled A/B test on real screens, capture the \u201cwhy\u201d rules automatically, and test the same MDIL and Resolve roles with non-UI types.' }
      ]
    }),
    panel('close', 'next', {
      label: 'Next up',
      ask: 'About me',
      next: 'Who made these three projects, and how I work.'
    })
  ];

  /* The label rides in the yellow caption box, so the step numbers stay readable beside each question. */
  scenes.forEach(function (scene) { scene.tagged = true; });

  return {
    cover: {
      title: 'AI Workflow',
      kicker: 'AI Workflow',
      accent: 'Think first.',
      word: 'Enforce the rest.',
      hook: 'A 7-step way to solve any technical problem with AI\u2014decide what you are solving with First Principles, keep memory and rules in MDIL, and let Resolve pick the exact parts and enforce.',
      meta: [
        ['Role', 'Systems & UI/UX Designer, built both tools'],
        ['Method', 'First Principles + 7-step flow'],
        ['Tools', 'MDIL (memory & rules), Resolve (enforcer)'],
        ['Example #1', 'UI/UX (2 design systems, 4 projects)']
      ],
      alt: 'Comic panels: the designer decides and the robot drafts a checked payment screen. Below, First Principles decides what we solve, MDIL keeps memory and rules, and Resolve picks and enforces.',
      art: coverArt
    },
    art: C.make(PANELS, 'aiw', TALL ? 860 : 660),
    scenes: scenes
  };
})();
