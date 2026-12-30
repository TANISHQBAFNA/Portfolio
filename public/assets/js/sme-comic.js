/**
 * Aisha's story as comic panels: ink outlines, halftone dots, speech bubbles and a
 * red/blue misprint for the multiverse. All drawn here, so it stays sharp and animates.
 */
window.SmeComic = (function () {
  'use strict';

  var INK = '#10112a';
  var PINK = '#ff2e88';
  var CYAN = '#2fe0f2';
  var YELLOW = '#ffd84a';

  function n(v) { return Math.round(v * 10) / 10; }

  /* One comic screen per panel: the same dot grid everywhere, clean around the figure and
     heavier toward the panel edges, printed twice a little out of register. */
  function screen(cx, cy, color) {
    var gap = 11, cos = Math.cos(0.3), sin = Math.sin(0.3), bySize = {};
    for (var i = -90; i <= 90; i++) {
      for (var j = -90; j <= 90; j++) {
        var x = cx + (i * cos - j * sin) * gap;
        var y = cy + (i * sin + j * cos) * gap;
        if (x < 0 || y < 0 || x > 720 || y > 660) continue;
        var t = (Math.sqrt((x - cx) * (x - cx) / 1.2 + (y - cy) * (y - cy)) - 170) / 270;
        var w = (Math.round(Math.min(1, t) * 8 * 2) / 2).toFixed(1);
        if (w > 1) bySize[w] = (bySize[w] || '') + 'M' + n(x) + ' ' + n(y) + 'h0';
      }
    }
    var paths = Object.keys(bySize).map(function (w) { return '<path stroke-width="' + w + '" d="' + bySize[w] + '"/>'; }).join('');
    return '<g fill="none" stroke-linecap="round"><g stroke="#fff" opacity="0.2" transform="translate(3 2)">' + paths + '</g><g stroke="' + color + '" opacity="0.5">' + paths + '</g></g>';
  }

  /* The jagged action burst behind a character. */
  function boom(cx, cy, rx, ry, fill) {
    var pts = [];
    for (var k = 0; k < 36; k++) {
      var a = k / 36 * Math.PI * 2;
      var s = k % 2 ? 0.76 + (k * 29 % 13) / 100 : 1 + (k * 53 % 17) / 100;
      pts.push(n(cx + Math.cos(a) * rx * s) + ',' + n(cy + Math.sin(a) * ry * s));
    }
    var shape = '<polygon points="' + pts.join(' ') + '"';
    return '<g class="cbx-boom">' + shape + ' fill="' + INK + '" transform="translate(9 9)"/>' +
      shape + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/></g>';
  }

  /* ── people ──────────────────────────────────────────────────────── */

  var HAIR = {
    bob: {
      back: 'M-92 -12C-104 -128 104 -128 92 -12L98 66C100 96 58 100 50 80L46 14L-46 14L-50 80C-58 100 -100 96 -98 66Z',
      front: 'M-66 -14C-78 -104 64 -118 70 -26C42 -40 14 -54 -4 -74C-16 -48 -42 -30 -66 -14Z'
    },
    bun: {
      back: 'M-72 -30C-80 -116 80 -116 72 -30L60 6L-60 6ZM-8 -104C-40 -150 44 -156 26 -100Z',
      front: 'M-64 -24C-62 -92 62 -92 64 -24C40 -58 -12 -68 -64 -24Z'
    },
    short: {
      back: 'M-68 -20C-78 -112 78 -112 68 -20L60 -4L-60 -4Z',
      front: 'M-64 -28C-66 -96 40 -108 66 -40C30 -62 -20 -52 -64 -28Z'
    },
    curls: {
      back: 'M-66 8C-104 4 -104 -46 -80 -56C-90 -96 -52 -120 -26 -106C-10 -134 36 -128 44 -104C80 -108 98 -66 76 -48C102 -30 98 10 64 8Z',
      front: 'M-62 -30C-50 -52 -36 -48 -26 -60C-12 -44 8 -66 22 -54C34 -62 52 -46 64 -30C62 -100 -60 -100 -62 -30Z'
    },
    long: {
      back: 'M-78 -20C-88 -122 88 -122 78 -20L104 150C70 168 44 140 46 100L40 0L-40 0L-46 100C-44 140 -70 168 -104 150Z',
      front: 'M-64 -20C-70 -100 66 -104 66 -22C36 -38 6 -58 0 -76C-14 -48 -40 -32 -64 -20Z'
    }
  };

  var FACE = 'M-62 -22C-62 -92 62 -92 62 -22C62 32 30 72 0 72C-30 72 -62 32 -62 -22Z';
  var TORSO = 'M-156 330C-158 180 -110 122 -34 108C-18 134 18 134 34 108C110 122 158 180 156 330Z';

  function face(mood) {
    var brows = {
      smile: 'M-44 -34Q-30 -42 -14 -36M14 -36Q30 -42 44 -34',
      worried: 'M-44 -30Q-30 -34 -14 -46M14 -46Q30 -34 44 -30',
      wow: 'M-44 -42Q-30 -54 -14 -44M14 -44Q30 -54 44 -42'
    }[mood];
    var mouth = {
      smile: '<path d="M-22 34Q0 60 24 32Q2 40 -22 34Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/>',
      worried: '<path d="M-17 46Q0 32 17 44" fill="none" stroke="' + INK + '" stroke-width="5"/>',
      wow: '<ellipse cx="0" cy="42" rx="13" ry="15" fill="#7a2434" stroke="' + INK + '" stroke-width="4"/><path d="M-8 33Q0 30 8 33" fill="none" stroke="#fff" stroke-width="4"/>'
    }[mood];
    return '<path d="' + brows + '" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<g fill="#fff" stroke="' + INK + '" stroke-width="3"><ellipse cx="-28" cy="-12" rx="14" ry="11"/><ellipse cx="28" cy="-12" rx="14" ry="11"/></g>' +
      '<g fill="' + INK + '"><circle cx="-26" cy="-11" r="7"/><circle cx="30" cy="-11" r="7"/></g>' +
      '<g fill="#fff"><circle cx="-24" cy="-14" r="2.4"/><circle cx="32" cy="-14" r="2.4"/></g>' +
      '<path d="M2 -6Q10 18 -4 18" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      mouth;
  }

  /* Head centred at 0,0. o: skin, shade, hair, hairColor, top, topShade, mood, glasses. */
  function person(o) {
    var h = HAIR[o.hair];
    var ghost = '<path d="' + h.back + '"/><path d="' + FACE + '"/><path d="' + TORSO + '"/>';
    return '<g fill="' + PINK + '" transform="translate(-9 -2)">' + ghost + '</g>' +
      '<g fill="' + CYAN + '" transform="translate(9 2)">' + ghost + '</g>' +
      '<g stroke="' + INK + '" stroke-width="5" stroke-linejoin="round">' +
      '<path d="' + h.back + '" fill="' + o.hairColor + '"/>' +
      '<path d="M-24 44L-24 118Q0 134 24 118L24 44Z" fill="' + o.shade + '"/>' +
      '<path d="' + TORSO + '" fill="' + o.top + '"/>' +
      '<path d="M36 110C110 126 156 184 154 326L66 326C92 244 80 168 36 110Z" fill="' + o.topShade + '" stroke="none"/>' +
      '<path d="M36 110C110 126 156 184 154 326L66 326C92 244 80 168 36 110Z" fill="url(#cbx-ben)" stroke="none"/>' +
      '<path d="M-36 108C-22 138 22 138 36 108" fill="none"/>' +
      '<path d="M-62 -14Q-80 -16 -74 6Q-70 20 -58 14M62 -14Q80 -16 74 6Q70 20 58 14" fill="' + o.skin + '"/>' +
      '<path d="' + FACE + '" fill="' + o.skin + '"/>' +
      '</g>' +
      '<path d="M62 -22C62 32 30 72 0 72C26 52 40 16 38 -30Z" fill="' + o.shade + '"/>' +
      '<path d="M62 -22C62 32 30 72 0 72C26 52 40 16 38 -30Z" fill="url(#cbx-ben)"/>' +
      face(o.mood) +
      (o.glasses ? '<g fill="rgba(150,220,255,0.14)" stroke="' + INK + '" stroke-width="5"><rect x="-50" y="-30" width="42" height="34" rx="12"/><rect x="8" y="-30" width="42" height="34" rx="12"/><path d="M-8 -18Q0 -24 8 -18" fill="none"/></g>' : '') +
      '<path d="' + h.front + '" fill="' + o.hairColor + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M-58 -62Q-40 -88 -6 -90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.55"/>';
  }

  var AISHA = { skin: '#e3a47c', shade: '#c27e5a', hair: 'bob', hairColor: '#1b1c39', top: '#ffcf33', topShade: '#e8982a', glasses: true };

  function aisha(mood) {
    var o = { mood: mood };
    Object.keys(AISHA).forEach(function (key) { o[key] = AISHA[key]; });
    return person(o);
  }

  var LINA = { skin: '#a96a48', shade: '#8a4f33', hair: 'bun', hairColor: '#2a1712', top: '#2fbf9b', topShade: '#1c8a78', mood: 'smile' };

  var TEAM = [
    LINA,
    { skin: '#f0bd97', shade: '#cf9170', hair: 'short', hairColor: '#5a3320', top: '#ff6a5c', topShade: '#c7413f', mood: 'worried' },
    { skin: '#7d4a33', shade: '#613523', hair: 'curls', hairColor: '#1b1c39', top: '#7c5cff', topShade: '#533bbb', mood: 'smile' },
    { skin: '#dca07a', shade: '#b87a58', hair: 'long', hairColor: '#3a1f2b', top: '#3f8cff', topShade: '#2a62bd', mood: 'wow' },
    { skin: '#c98a62', shade: '#a66c48', hair: 'short', hairColor: '#1b1c39', top: '#f2f0ea', topShade: '#c3c0ba', mood: 'smile', glasses: true },
    { skin: '#f3c6a4', shade: '#d59c7c', hair: 'bun', hairColor: '#8a3d22', top: '#ff9f40', topShade: '#c96f1c', mood: 'smile' },
    { skin: '#94583b', shade: '#764229', hair: 'long', hairColor: '#1b1c39', top: '#e5489b', topShade: '#ab2b70', mood: 'worried' }
  ];

  /* The group carries the CSS animation; the inner one places it. */
  function place(cls, x, y, scale, body, delay) {
    return '<g class="' + cls + '"' + (delay ? ' style="animation-delay:' + delay + 's"' : '') + '><g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')">' + body + '</g></g>';
  }

  /* ── lettering ───────────────────────────────────────────────────── */

  function words(x, y, lines, size, color) {
    return '<text font-family="\'Comic Neue\', \'Comic Sans MS\', cursive" font-weight="700" font-size="' + size + '" fill="' + (color || INK) + '" text-anchor="middle">' +
      lines.map(function (line, i) { return '<tspan x="' + x + '" y="' + n(y + i * size * 1.12) + '">' + line + '</tspan>'; }).join('') +
      '</text>';
  }

  /* x, y is the bubble centre; tail points to whoever is speaking. */
  function bubble(x, y, w, lines, tail, size, delay, fill) {
    var f = size || 34;
    var h = lines.length * f * 1.12 + f * 1.1;
    var left = x - w / 2;
    var top = y - h / 2;
    var baseY = tail[1] > y ? top + h - 4 : top + 4;
    var shape = '<rect x="' + left + '" y="' + n(top) + '" width="' + w + '" height="' + n(h) + '" rx="' + n(Math.min(h / 2, 46)) + '"/>' +
      '<path d="M' + (x - 26) + ' ' + n(baseY) + 'L' + tail[0] + ' ' + tail[1] + 'L' + (x + 16) + ' ' + n(baseY) + 'Z"/>';
    return '<g class="cbx-bubble" style="animation-delay:' + n(Math.max(0, (delay || 0.55) - 0.5) * 0.4) + 's">' +
      '<g fill="' + INK + '" transform="translate(8 8)">' + shape + '</g>' +
      '<g fill="' + (fill || YELLOW) + '" stroke="' + INK + '" stroke-width="9">' + shape + '</g>' +
      '<g fill="' + (fill || YELLOW) + '">' + shape + '</g>' +
      words(x, top + f * 1.34, lines, f) + '</g>';
  }

  /* The narrator is yellow: one "Meanwhile" per case, at its biggest turn. */
  function caption(x, y, text, fill) {
    var w = text.length * 13.4 + 40;
    return '<g class="cbx-caption"><g transform="rotate(-2.5 ' + x + ' ' + y + ')">' +
      '<rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + w + '" height="42" fill="' + PINK + '"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="42" fill="' + (fill || '#fff') + '" stroke="' + INK + '" stroke-width="4"/>' +
      words(x + w / 2, y + 29, [text], 23) + '</g></g>';
  }

  function phone(x, y, skin) {
    return '<g stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" transform="translate(' + x + ' ' + y + ') rotate(9)">' +
      '<rect x="-42" y="-76" width="84" height="150" rx="14" fill="#1b1c39"/>' +
      '<rect x="-32" y="-60" width="64" height="112" rx="5" fill="' + CYAN + '"/>' +
      '<path d="M-20 -34H20M-20 -12H6M-20 10H14" fill="none" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M-54 40Q-60 10 -36 16L-24 22Q-12 34 -26 44L-4 52Q14 70 -8 84L-40 96Q-66 80 -54 40Z" fill="' + skin + '"/></g>';
  }

  function laptop(x, y) {
    return '<g stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" transform="translate(' + x + ' ' + y + ')">' +
      '<path d="M-96 -108H96L108 0H-108Z" fill="#c9d0e0"/><circle cx="0" cy="-56" r="13" fill="' + PINK + '"/>' +
      '<path d="M-132 0H132L120 18H-120Z" fill="#8f98ad"/></g>';
  }

  function desk(y) {
    return '<g stroke="' + INK + '" stroke-width="6"><rect x="-20" y="' + y + '" width="760" height="34" fill="#a8522f"/>' +
      '<rect x="-20" y="' + (y + 34) + '" width="760" height="140" fill="#6e2f24"/></g>';
  }

  function city() {
    var out = '';
    [[0, 300, 110], [96, 232, 96], [184, 340, 84], [520, 260, 104], [614, 180, 130]].forEach(function (b, i) {
      out += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="460" fill="' + (i % 2 ? '#241a63' : '#171048') + '" stroke="' + INK + '" stroke-width="5"/>';
      for (var y = b[1] + 22; y < 660; y += 38) {
        for (var x = b[0] + 16; x < b[0] + b[2] - 18; x += 30) {
          if ((x + y + i) % 3) out += '<rect x="' + x + '" y="' + y + '" width="13" height="18" fill="' + ((x + y) % 2 ? YELLOW : CYAN) + '" opacity="0.8"/>';
        }
      }
    });
    return out;
  }

  /* ── panels ──────────────────────────────────────────────────────── */

  var PANELS = {
    meet: {
      label: 'Comic panel: Aisha waves hello.',
      bg: '#e52682',
      art: function () {
        return screen(360, 330, '#5b1a9e') +
          boom(360, 330, 270, 250, YELLOW) +
          place('cbx-hero', 360, 320, 1.38, aisha('smile')) +
          bubble(542, 142, 270, ['HI, I\u2019M', 'AISHA!'], [474, 262], 40) +
          caption(34, 578, 'MEET AISHA');
      }
    },
    freelancer: {
      label: 'Comic panel: Aisha alone in the city, checking her phone. She asks, can I last until the client pays?',
      bg: '#2a63e8',
      art: function () {
        return screen(300, 340, '#3b1a8f') + city() +
          place('cbx-hero', 268, 360, 1.3, aisha('worried')) +
          place('cbx-prop', 462, 532, 1.15, phone(0, 0, AISHA.skin), 0.25) +
          bubble(490, 140, 390, ['CAN I LAST UNTIL', 'THE CLIENT PAYS?'], [368, 270], 32) +
          caption(34, 34, 'CHAPTER 01');
      }
    },
    sole: {
      label: 'Comic panel: Aisha and her first hire, Lina, at one desk. Aisha asks, can I make payroll without the overdraft?',
      bg: '#ff6b3d',
      art: function () {
        return screen(366, 380, '#d91e63') +
          '<g stroke="' + INK + '" stroke-width="6"><rect x="250" y="196" width="190" height="170" fill="#7fe3f0"/><path d="M345 196V366M250 280H440" fill="none"/></g>' +
          place('cbx-hero', 208, 366, 1.02, aisha('worried')) +
          place('cbx-friend', 532, 382, 0.96, person(LINA), 0.2) +
          desk(548) + place('cbx-prop', 214, 548, 0.92, laptop(0, 0), 0.3) +
          place('cbx-prop', 530, 548, 0.86, laptop(0, 0), 0.4) +
          bubble(258, 136, 376, ['PAYROLL WITHOUT', 'THE OVERDRAFT?'], [214, 262], 33) +
          bubble(580, 178, 172, ['DAY ONE!'], [546, 250], 27, 1.05, '#fff') +
          caption(462, 34, 'CHAPTER 02');
      }
    },
    mid: {
      label: 'Comic panel: Aisha in front of her team, 25 people, with requests arriving. She asks, what is stuck waiting on me?',
      bg: '#5b2fd0',
      art: function () {
        /* Two rows of twelve behind her: 25 people with Aisha. */
        var crowd = '';
        [306, 396].forEach(function (y, row) {
          for (var i = 0; i < 12; i++) {
            crowd += place('cbx-friend', 62 + i * 54 + row * 6, y + (i % 2) * 8, 0.34, person(TEAM[(i + row * 3) % TEAM.length]), 0.08 + i * 0.03 + row * 0.1);
          }
        });
        return screen(360, 400, '#1d1466') + boom(360, 460, 190, 170, CYAN) + crowd +
          place('cbx-hero', 360, 500, 0.92, aisha('wow')) +
          bubble(360, 118, 420, ['WHAT\u2019S STUCK', 'WAITING ON ME?'], [360, 414]) +
          bubble(108, 210, 160, ['PAYROLL?'], [116, 272], 26, 0.9, '#fff') +
          bubble(612, 210, 160, ['APPROVE?'], [602, 272], 26, 1.15, '#fff') +
          bubble(120, 566, 170, ['VENDOR!'], [176, 510], 26, 1.4, '#fff') +
          caption(34, 34, 'CHAPTER 03') + caption(528, 578, '25 PEOPLE');
      }
    },
    system: {
      label: 'Comic panel: under every screen, one design system. Tokens at the base, components on them, screens on top.',
      bg: '#0e9c9a',
      art: function () {
        function slab(y, w, fill, text, size, delay) {
          return place('cbx-prop', 0, 0, 1, '<g stroke="' + INK + '" stroke-width="6"><rect x="' + (370 - w / 2) + '" y="' + (y + 10) + '" width="' + w + '" height="104" rx="14" fill="' + INK + '"/>' +
            '<rect x="' + (360 - w / 2) + '" y="' + y + '" width="' + w + '" height="104" rx="14" fill="' + fill + '"/></g>' + words(360, y + 66, [text], size), delay);
        }
        return screen(360, 340, '#0b4f8a') + boom(360, 340, 300, 270, '#fff') +
          slab(424, 560, YELLOW, 'TOKENS', 44, 0.15) +
          slab(304, 450, CYAN, 'COMPONENTS', 44, 0.35) +
          slab(184, 340, '#fff', 'SCREENS', 44, 0.55) +
          bubble(360, 90, 420, ['ONE SYSTEM!'], [360, 176], 40, 0.9);
      }
    },
    close: {
      label: 'Comic panel: Aisha smiling with her team. Same bank, every jump.',
      bg: '#0e9c9a',
      art: function () {
        return screen(360, 390, '#0b4f8a') + boom(360, 390, 240, 220, '#fff') +
          place('cbx-friend', 116, 386, 0.72, person(TEAM[0]), 0.15) +
          place('cbx-friend', 604, 386, 0.72, person(TEAM[2]), 0.25) +
          place('cbx-friend', 208, 472, 0.7, person(TEAM[4]), 0.35) +
          place('cbx-friend', 512, 472, 0.7, person(TEAM[5]), 0.45) +
          place('cbx-hero', 360, 386, 1.16, aisha('smile')) +
          bubble(360, 126, 440, ['SAME BANK,', 'EVERY JUMP.'], [398, 262], 38);
      }
    },
    next: {
      label: 'Comic panel: Aisha holds a ringing phone and asks, who is calling?',
      bg: '#5b2fd0',
      art: function () {
        return screen(330, 360, '#1d1466') + boom(330, 380, 260, 240, PINK) +
          place('cbx-hero', 300, 366, 1.3, aisha('wow')) +
          place('cbx-prop', 520, 500, 1.15, phone(0, 0, AISHA.skin), 0.25) +
          bubble(468, 132, 350, ['WHO\u2019S CALLING?'], [386, 262], 38) +
          caption(34, 578, 'CHAPTER 2');
      }
    }
  };

  var FRAME = '<rect x="18" y="18" width="684" height="624" rx="6"/>';

  /* Stacks a set of panels in one drawing. uid keeps the clip and dot ids apart. */
  function compose(set, uid) {
    var panels = Object.keys(set).map(function (id) {
      var panel = set[id];
      return '<g class="cbx-panel" data-cbx-layer="' + id + '">' +
        '<g fill="' + CYAN + '" transform="translate(9 9)">' + FRAME + '</g>' +
        '<g fill="' + PINK + '" transform="translate(-9 -6)">' + FRAME + '</g>' +
        '<g clip-path="url(#' + uid + '-clip)"><rect width="720" height="660" fill="' + panel.bg + '"/>' + panel.art() + '</g>' +
        '<g fill="none"><g stroke="#fff" stroke-width="14">' + FRAME + '</g><g stroke="' + INK + '" stroke-width="6">' + FRAME + '</g></g>' +
        '</g>';
    }).join('');
    return '<svg viewBox="0 0 720 660" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="' + uid + '-clip">' + FRAME + '</clipPath><pattern id="cbx-ben" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(17)"><circle cx="4" cy="4" r="2.1" fill="' + INK + '" opacity="0.22"/></pattern></defs>' + panels + '</svg>';
  }

  /* One comic book: the stage drawing plus the spoken description of each panel. */
  function make(set, uid) {
    return {
      scene: function () { return compose(set, uid); },
      /* The cover has no panel of its own, so an unknown id is silent. */
      label: function (id) { return set[id] ? set[id].label : ''; }
    };
  }

  var own = make(PANELS, 'cbx');
  return {
    scene: own.scene,
    label: own.label,
    make: make,
    compose: compose,
    kit: { INK: INK, PINK: PINK, CYAN: CYAN, YELLOW: YELLOW, screen: screen, boom: boom, person: person, place: place, words: words, bubble: bubble, caption: caption, phone: phone, laptop: laptop, desk: desk, city: city }
  };
})();
