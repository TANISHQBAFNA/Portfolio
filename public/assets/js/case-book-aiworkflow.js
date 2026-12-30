/**
 * AI Workflow: two plugins (MDIL, Resolve) and a design system, one job each.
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

  /* The designer (drawn like assets/img/comic/me.svg) and the AI helper: the two characters of this story. */
  var ME = { skin: '#c98a62', shade: '#a66c48', hair: 'short', hairColor: '#1b1c39', top: '#2fbf9b', topShade: '#1c8a78' };

  function me(mood, x, y, s, delay) {
    var o = { mood: mood };
    Object.keys(ME).forEach(function (key) { o[key] = ME[key]; });
    return K.place('cbx-hero', x, y, s, K.person(o), delay);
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
  function arrow(pts, delay) {
    var d = 'M' + pts.map(function (p) { return p.join(' '); }).join('L');
    var a = pts[pts.length - 2], b = pts[pts.length - 1];
    var angle = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    return prop('<path d="' + d + '" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M0 0L-18 -11V11Z" transform="translate(' + b.join(' ') + ') rotate(' + angle + ')" fill="' + INK + '" stroke="#fff" stroke-width="3"/>', delay);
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
      '<g transform="rotate(-9 328 452)">' + slab(222, 424, 212, 56, PINK, 'APPROVED', 34, '#fff') + '</g>' +
      K.bubble(130, 84, 226, ['I APPROVE.'], [118, 218], 32) + K.bubble(536, 112, 190, ['I DRAFT.'], [548, 218], 32, 1, '#fff')) +
    pan('rules', '0 0 240 250',
      ['CORE', 'PRODUCT', 'BANK', 'PROJECT'].map(function (level, i) { return slab(60 - i * 16, 8 + i * 60, 112 + i * 32, 48, i === 3 ? YELLOW : PAPER, level, 25); }).join(''), 'MDIL', 'The rules') +
    pan('map', '0 0 240 250',
      slab(34, 10, 166, 66, BUTTON, 'Pay now', 30, '#fff') + arrow([[118, 88], [118, 144]]) + slab(10, 160, 216, 66, PAPER, '&lt;ds-button&gt;', 28), 'Resolve', 'Figma to code') +
    pan('parts', '0 0 240 250',
      slab(10, 10, 104, 60, BUTTON, 'Pay', 29, '#fff') + slab(136, 10, 90, 60, YELLOW, '', 0) +
      '<path d="M160 41L176 56L204 26" ' + LINE + '/>' +
      box(10, 90, 216, 56, PAPER, '<path d="M30 118H112" stroke="#aab1cf" stroke-width="9" stroke-linecap="round"/><path d="M190 110L200 122L210 110" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>') +
      '<rect x="10" y="168" width="104" height="58" rx="29" fill="' + CYAN + '" stroke="' + INK + '" stroke-width="5"/><circle cx="85" cy="197" r="20" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
      slab(136, 168, 90, 56, PINK, 'New', 27, '#fff'), 'Design system', 'The real parts');

  function card(x, y, w, text, fill, delay) { return node(x, y, w, 62, [text], fill, 28, delay); }

  var PANELS = {
    first: {
      label: 'Comic panel: the robot says it can draw anything. Three questions wait: what exists, which rules, and who says yes.',
      bg: '#e52682',
      art: function () {
        return K.screen(360, 350, '#5b1a9e') +
          bot(548, 360, 1.25, 0.2) +
          card(230, 262, 340, 'WHAT EXISTS?', PAPER, 0.35) +
          card(230, 360, 340, 'WHICH RULES?', CYAN, 0.5) +
          card(230, 458, 340, 'WHO SAYS YES?', YELLOW, 0.65) +
          K.bubble(470, 126, 420, ['I CAN DRAW', 'ANYTHING!'], [540, 224], 38, 0.9) +
          K.caption(34, 578, 'BEFORE DRAWING');
      }
    },
    old: {
      label: 'Comic panel: by hand, the traditional flow. Requirement, Figma, notes, code and review, then back to code again.',
      bg: '#7a6f63',
      art: function () {
        return K.screen(360, 330, '#3d352e') +
          arrow([[264, 150], [404, 150]], 0.2) + arrow([[520, 190], [520, 262]], 0.3) +
          arrow([[410, 308], [318, 308]], 0.4) + arrow([[200, 350], [200, 428]], 0.5) +
          arrow([[96, 470], [50, 470], [50, 308], [82, 308]], 0.75) +
          node(160, 150, 208, 74, ['REQUIREMENT'], PAPER, 26, 0.15) +
          node(520, 150, 208, 74, ['FIGMA'], CYAN, 28, 0.25) +
          node(520, 308, 208, 74, ['NOTES'], PAPER, 28, 0.35) +
          node(200, 308, 236, 74, ['REDRAW IN CODE'], PAPER, 25, 0.45) +
          node(200, 470, 208, 74, ['REVIEW'], PAPER, 28, 0.55) +
          K.boom(512, 458, 108, 80, RED) + prop(K.words(512, 471, ['NO MATCH!'], 27, '#fff'), 0.8) +
          K.bubble(330, 586, 220, ['AGAIN?'], [236, 512], 32, 1);
      }
    },
    layer: {
      label: 'Comic panel: three layers, one job each. MDIL holds the rules, Resolve maps Figma to code, and the design system holds the parts.',
      bg: '#5b2fd0',
      art: function () {
        return K.screen(360, 332, '#1d1466') +
          [['MDIL', 'WHICH RULES APPLY?', CYAN], ['RESOLVE', 'WHICH PART IS IT?', PINK, '#fff'], ['DESIGN SYSTEM', 'HERE ARE THE PARTS', YELLOW]].map(function (l, i) {
            var y = 84 + i * 166;
            return prop(box(74, y, 572, 134, l[2], K.words(360, y + 62, [l[0]], 50, l[3]) + K.words(360, y + 106, [l[1]], 28, l[3])), 0.2 + i * 0.2);
          }).join('') +
          arrow([[360, 226], [360, 246]], 0.5) + arrow([[360, 392], [360, 412]], 0.7) +
          K.caption(34, 588, 'ONE JOB EACH');
      }
    },
    link: {
      label: 'Comic panel: Resolve matches the green Pay now button in Figma to its code tag, with type, size and state matched one to one.',
      bg: '#ff6b3d',
      art: function () {
        return K.screen(360, 330, '#d91e63') +
          lane(34, 112, 270, 400, '#fdf0d5', 'FIGMA') + lane(416, 112, 270, 400, '#dfeaff', 'CODE') +
          prop('<rect x="78" y="182" width="182" height="62" rx="8" fill="' + BUTTON + '" stroke="' + INK + '" stroke-width="5"/>' + K.words(169, 224, ['Pay now'], 30, '#fff'), 0.3) +
          prop(K.words(551, 224, ['&lt;ds-button&gt;'], 28), 0.4) +
          arrow([[304, 312], [416, 312]], 0.5) + arrow([[304, 392], [416, 392]], 0.6) + arrow([[304, 472], [416, 472]], 0.7) +
          node(169, 312, 214, 58, ['type: primary'], PAPER, 24, 0.45) + node(551, 312, 214, 58, ['variant="primary"'], PAPER, 24, 0.55) +
          node(169, 392, 214, 58, ['size: large'], PAPER, 24, 0.55) + node(551, 392, 214, 58, ['size="large"'], PAPER, 24, 0.65) +
          node(169, 472, 214, 58, ['state: disabled'], PAPER, 24, 0.65) + node(551, 472, 214, 58, ['disabled'], PAPER, 24, 0.75) +
          node(360, 566, 340, 66, ['SAME PART, BOTH SIDES'], YELLOW, 25, 0.9) +
          K.caption(34, 54, 'RESOLVE KEEPS THE MAP');
      }
    },
    ask: {
      label: 'Comic panel: two robots, Prototype Builder and Prototype QA. Below them are the three things they read: MDIL, Resolve and the design system.',
      bg: '#2a63e8',
      art: function () {
        return K.screen(360, 330, '#3b1a8f') +
          bot(196, 306, 1.02, 0.2) + bot(524, 306, 1.02, 0.35) +
          arrow([[276, 330], [440, 330]], 0.6) +
          K.bubble(170, 116, 256, ['I BUILD IT.'], [194, 194], 34, 0.7) + K.bubble(546, 116, 256, ['I CHECK IT.'], [526, 194], 34, 1, '#fff') +
          node(196, 454, 236, 52, ['BUILDER'], CYAN, 28, 0.4) + node(524, 454, 236, 52, ['QA'], YELLOW, 28, 0.5) +
          prop(box(34, 520, 644, 100, '#1b1c39'), 0.55) + arrow([[196, 520], [196, 486]], 0.9) + arrow([[524, 520], [524, 486]], 0.9) +
          node(130, 568, 164, 58, ['MDIL'], PAPER, 27, 0.6) + node(326, 568, 184, 58, ['RESOLVE'], PAPER, 27, 0.7) + node(554, 568, 222, 58, ['DESIGN SYSTEM'], PAPER, 25, 0.8);
      }
    },
    gates: {
      label: 'Comic panel: four hard stops guard the handoff, and a person approves any new shared recipe.',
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
          K.bubble(560, 182, 250, ['NEW RECIPE?'], [584, 280], 30, 1.1, '#fff');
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
    scale: {
      label: 'Comic panel: core and product rules are shared. Below them a brick wall separates Bank A and its project from Bank B and its project.',
      bg: '#5b2fd0',
      art: function () {
        var bricks = '';
        for (var i = 0; i < 8; i++) bricks += '<path d="M332 ' + (252 + i * 36) + 'H388M' + (i % 2 ? 350 : 370) + ' ' + (252 + i * 36) + 'v36"/>';
        return K.screen(360, 380, '#1d1466') +
          node(360, 100, 600, 66, ['CORE'], PAPER, 32, 0.15) + node(360, 186, 600, 66, ['PRODUCT'], PAPER, 32, 0.25) +
          prop('<g stroke="' + INK + '" stroke-width="5"><rect x="332" y="252" width="56" height="288" fill="' + RED + '"/><g fill="none">' + bricks + '</g></g>', 0.4) +
          arrow([[176, 226], [176, 278]], 0.5) + arrow([[544, 226], [544, 278]], 0.5) + arrow([[176, 368], [176, 416]], 0.7) + arrow([[544, 368], [544, 416]], 0.7) +
          node(176, 322, 232, 84, ['BANK A'], CYAN, 36, 0.45) + node(544, 322, 232, 84, ['BANK B'], PINK, 36, 0.55, '#fff') +
          node(176, 460, 232, 84, ['PROJECT'], CYAN, 32, 0.65) + node(544, 460, 232, 84, ['PROJECT'], PINK, 32, 0.75, '#fff') +
          K.caption(34, 574, 'NOTHING LEAKS ACROSS');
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
      label: 'Comic panel: the robot waves the reader on to volume one, SME Banking.',
      bg: '#2a63e8',
      art: function () {
        return K.screen(360, 390, '#3b1a8f') + K.boom(360, 400, 260, 220, '#fff') + bot(360, 390, 1.4) +
          K.bubble(360, 126, 440, ['SEE YOU IN', 'CHAPTER 1!'], [366, 226], 40);
      }
    }
  };

  function panel(act, stage, spec) {
    spec.act = act;
    spec.visual = 'illo';
    spec.stage = stage;
    return spec;
  }

  /* Crops of the real screens with labels on top. Counts come from MDIL's scan. */
  var IMG = 'assets/img/aiworkflow/';

  /* A small drawing of who does a step: the designer, the helper, or both. */
  function who(draw) {
    var box = document.createElement('span');
    box.className = 'cbx-who';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = draw === 'both' ? art(me('smile', 0, 0, 1)) + art(bot(0, 0, 1)) : art(draw === 'bot' ? bot(0, 0, 1) : me('smile', 0, 0, 1));
    return box;
  }
  function art(body) { return '<svg viewBox="-95 -125 190 235" focusable="false">' + body + '</svg>'; }

  /* Centerfold: seven steps across the spread. The sixth is the gate. */
  function journey(el) {
    var node = el('ol', 'cbx-road');
    [['Requirement', 'Product owner', 'team'],
      ['Rules', 'MDIL', 'bot'],
      ['Parts', 'Resolve', 'bot'],
      ['Coded prototype', 'Prototype Builder', 'bot'],
      ['Check', 'Prototype QA', 'bot'],
      ['Approval', 'Designer', 'me'],
      ['Build the UI', 'Developers', 'team']].forEach(function (step, i) {
      var li = el('li', 'is-' + step[2] + (i === 5 ? ' is-gate' : ''));
      li.appendChild(el('b', '', String(i + 1)));
      if (i === 5) li.appendChild(el('em', '', 'A person approves'));
      if (step[2] !== 'team') li.appendChild(who(step[2]));
      else li.appendChild(el('i', 'cbx-road__doc'));
      li.appendChild(el('strong', '', step[0]));
      li.appendChild(el('span', '', step[1]));
      node.appendChild(li);
    });
    return node;
  }

  /* Centerfold: the 4-step handoff contract for a single Figma frame (Issue LC, Bank A). */
  function systemMap(el) {
    var node = el('div', 'cbx-map');
    function column(kind, title, items) {
      var col = el('div', 'cbx-map__col is-' + kind);
      if (title) col.appendChild(el('h3', '', title));
      var list = el('ol');
      items.forEach(function (text) { list.appendChild(el('li', '', text)); });
      col.appendChild(list);
      node.appendChild(col);
    }
    column('in', '1. MDIL', ['Core \u2192 Trade \u2192 Bank A \u2192 Project', 'Shared and Bank\u00a0A recipes only', 'Design system v3.10.0']);
    column('lane', '2. Resolve', ['Header \u2192 <ds\u2011header>', 'Amount \u2192 <ds\u2011amount>', 'No match? Stop and ask']);
    column('plugin', '3. Manifest', ['Is it version 3.10.0?', 'Listed props, slots, events', 'Bank look goes in the theme']);
    column('lane is-code', '4. QA', ['Contract and tokens', 'Empty, loading, disabled, error', 'Nothing from Bank\u00a0B']);
    column('out', 'Handoff', ['Worth sharing? Flag it', 'Designer approves', 'HTML, React, Vue, Angular']);
    return node;
  }

  var scenes = [
    panel('story', 'first', {
      label: 'The problem',
      ask: 'AI invents UI parts that do not exist.',
      ux: {
        problem: 'Asked for a screen, AI makes up components. It can also mix one bank\u2019s rules into another\u2019s.',
        decision: 'Give it three answers before it draws: what exists, which rules apply and who approves.',
        tradeoff: 'Someone has to keep those answers true as the product changes.'
      },
      hook: 'So I worked on what the AI reads, not on longer prompts.'
    }),
    panel('growth', 'layer', {
      label: 'The architecture \u00b7 Three layers',
      cameo: 'me',
      ask: 'Three layers, one job each.',
      ux: {
        problem: 'Five AI agents used to sit inside the design system. They repeated what the two plugins already knew.',
        decision: 'MDIL (Multidimensional Intelligence Layer) holds the rules. Resolve maps Figma to code. The design system holds only the parts.',
        tradeoff: 'There are three things to keep in step instead of one.'
      },
      hook: 'Each bank gets its own copy of the design system. With no agents inside, the copy stays light and carries no old prompts.'
    }),
    panel('trust', 'ask', {
      label: 'Two small agents',
      ask: 'Two agents, both outside the design system.',
      ux: {
        problem: 'Agents stored with the components get copied to every bank, and each copy goes out of date.',
        decision: 'Prototype Builder asks MDIL for the rules and Resolve for the parts, then writes the screen. Prototype QA checks it and adds missing states.',
        tradeoff: 'Both agents are only as good as what MDIL and Resolve can tell them.'
      },
      hook: 'Prototype QA can also turn the HTML into React, Vue or Angular.'
    }),
    {
      act: 'trust', visual: 'panels', layout: 'stack', label: 'Real screen \u00b7 SME Banking',
      panels: [
        { src: IMG + 'real-sme-row.webp', label: 'One payment row', alt: 'SME Banking, Pending Approval: one payment row outlined', at: [0, 0, 100, 100] },
        { src: IMG + 'real-sme-parts.webp', label: 'Inside: 15 shared parts, 42 places', alt: 'Close-ups from that row: logo tile, status badge, amount and buttons', at: [2.5, 14, 95, 83] }
      ],
      ask: 'Detects 15 shared components across 42 places.',
      ux: {
        problem: 'From a screenshot alone, AI has to guess which pieces are shared components.',
        decision: 'MDIL read the screen\u2019s code. It found 15 shared components, used in 42 places.',
        tradeoff: 'It reads code only. A screen that exists only in Figma is not in its answers.'
      },
      hook: 'The picture is the design. MDIL read a coded version of the same screen.'
    },
    {
      act: 'trust', visual: 'panels', layout: 'stack', label: 'Real example \u00b7 Two products',
      panels: [
        { src: IMG + 'real-two-products.webp', label: 'SME Banking', alt: 'SME Banking, scanned: an orange Pending Approval pill with tick and cross buttons', at: [2.5, 5, 95, 42] },
        { src: IMG + 'real-two-products.webp', label: 'Plootus.ai', alt: 'Plootus.ai, not scanned: a yellow Pending Approval tag with Accept and Reject buttons', at: [2.5, 53, 95, 42] }
      ],
      ask: 'Same label, different styles across two products.',
      ux: {
        problem: 'Both apps say Pending Approval. Copying the style from one to the other gets it wrong.',
        decision: 'For SME Banking, MDIL holds the rule: the status word picks the badge color.',
        tradeoff: 'Plootus.ai is not scanned yet, because its UI is not a shared component library yet.'
      },
      hook: 'So AI gets exact rules for SME Banking, but not for Plootus.ai yet.'
    },
    panel('growth', 'link', {
      label: 'Resolve \u00b7 Design \u2194 code',
      ask: 'Resolve matches Figma parts to coded parts.',
      ux: {
        problem: 'A Figma button and a coded button can look alike and still have different settings.',
        decision: 'Resolve keeps a map of both sides, so each Figma part points to one exact code tag.',
        tradeoff: 'The map has to be checked again each time the design system changes.'
      },
      hook: 'Resolve only matches parts. Bank rules stay in MDIL.'
    }),
    panel('story', 'old', {
      label: 'The usual flow \u00b7 No AI',
      ask: 'Manual handoff causes rework and drift.',
      points: [
        'Designers draw in Figma and write handoff notes.',
        'Developers rebuild the screen from scratch in code.',
        'Reviews send it round again, and design and code slowly stop matching.'
      ],
      hook: 'Everything stays aligned only through manual checks.'
    }),
    {
      act: 'story', fold: { node: journey },
      label: 'The flow with AI',
      ask: '7-step workflow with designer sign-off before build.',
      ux: {
        problem: 'AI builds screens fast, so a wrong screen can reach developers just as fast.',
        decision: 'AI does steps 2 to 5: rules, parts, prototype and check. The designer approves in step 6.',
        tradeoff: 'It starts slower, because bank rules and states are checked first.'
      },
      hook: 'This is how the work is meant to run, from requirement to build.'
    },
    {
      act: 'trust', fold: { node: systemMap },
      label: 'The handoff \u00b7 Issue LC screen, Bank A',
      ask: '4 steps from Figma frame to checked prototype.',
      points: [
        'MDIL sets the scope: which levels apply, which recipes may load, and which version to use.',
        'Resolve\u2019s map gives each Figma part its code tag. It is rechecked after any change.',
        'The manifest lists every allowed setting. Bank A\u2019s look goes in [data-theme="bank-a"].',
        'QA checks the code, the four states, and that nothing from Bank B got in.'
      ],
      hook: 'No hardcoded colors or corner sizes, and no !important.'
    },
    panel('trust', 'gates', {
      label: 'When to stop',
      ask: 'Four stops catch a mistake before handoff.',
      answers: [
        { num: '01 Wrong version', text: 'The design system version does not match. It says so before writing any code.' },
        { num: '02 No match', text: 'A Figma part has no coded twin. It stops and asks instead of faking one.' },
        { num: '03 Only a new look', text: 'One bank wants its own style. It goes in that bank\u2019s theme, not the component.' },
        { num: '04 Worth sharing', text: 'Several banks need the same pattern. It is flagged, and a person decides.' }
      ]
    }),
    panel('growth', 'impact', {
      label: 'Before a change',
      ask: 'See every screen affected before editing a component.',
      ux: {
        problem: 'Changing one component can affect screens you did not open.',
        decision: 'For SME Banking, MDIL found 60 uses of the status badge across 14 screens and shared pages.',
        tradeoff: 'It lists where a component was used at the last scan. It does not run visual tests.'
      },
      hook: 'It also shows that payment rows and tables have the badge inside, so a change reaches them too.'
    }),
    panel('growth', 'scale', {
      label: 'MDIL \u00b7 More than one bank',
      ask: 'Bank A never sees Bank B\u2019s rules.',
      ux: {
        problem: 'When banks share one setup, one bank\u2019s styles can end up in another bank\u2019s screens.',
        decision: 'Rules stack in four levels: core, product, bank, project. The closest one wins. Bank A loads only shared and Bank A recipes.',
        tradeoff: 'When several versions fit, it asks instead of guessing.'
      },
      hook: 'A recipe is a reusable set of parts. Its name says who owns it: recipes\u2011trade\u2011amount\u2011002.'
    }),
    panel('close', 'keep', {
      label: 'Where it stands',
      ask: 'Current status: what works, what is untested, what is next.',
      answers: [
        { num: '01 Works', text: 'Two design systems and four projects are scanned, and AI tools can ask about them.' },
        { num: '02 Not tested', text: 'No effect on speed or quality has been measured yet.' },
        { num: '03 Next', text: 'Measure how far design and code move apart.' }
      ]
    }),
    panel('close', 'next', {
      label: 'Next project',
      ask: 'SME Banking',
      next: 'Banking app for balances, payments, approvals, and team access.'
    })
  ];

  return {
    cover: {
      title: 'AI Workflow',
      kicker: 'AI Workflow',
      accent: 'AI drafts.',
      word: 'Designers\napprove.',
      hook: 'Two plugins (MDIL and Resolve) and a design system give AI the real parts and the right bank\u2019s rules, so it stops inventing UI.',
      meta: [
        ['Role', 'UI/UX Designer, built both plugins'],
        ['Layers', 'MDIL, Resolve, design system'],
        ['Agents', 'Prototype Builder, Prototype QA'],
        ['Inside', '3 layers, 4-step handoff, 4 stops']
      ],
      alt: 'Comic panels: the robot drafts a payment screen and the designer approves it. Below, the three layers: MDIL has the rules, Resolve links Figma to code, the design system has the real parts.',
      art: coverArt
    },
    art: C.make(PANELS, 'aiw'),
    scenes: scenes
  };
})();
