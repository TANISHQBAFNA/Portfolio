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

  /* Traced from the designer's own comic portrait; units are the kit's (head centred on 0,0). */
  var MY = {
    hair: 'M-55.6 -2.9L-59.5 -9.8C-62.5 -19.8 -65 -34.5 -66.1 -43.4C-66.9 -47.8 -67.6 -51.4 -67.2 -56.3L-63.8 -57.3C-61 -74.2 -50 -89.7 -33.1 -97.5C-22 -102.5 -10.3 -103.9 0 -103.9C19.8 -103.9 36 -98.5 44.8 -87.5L49.7 -79.4C56.6 -78.6 63.2 -74.2 67.3 -69.5L61 -71.6C66.9 -63.9 69.4 -55.1 68.8 -46L65.4 -50.7C66.1 -37.5 63.9 -23.5 58.8 -9.6L55.1 -2.2C54.4 -15.4 53.2 -24.3 50.7 -29.4C47.8 -34.5 45.9 -36.7 44.8 -41.9C43.8 -49.2 42.9 -56.6 40.9 -62.5C34.5 -56.6 25 -51 15.4 -51.4C22.8 -55.1 29.4 -60.7 32.6 -64.8C26.5 -60.7 17.6 -61.3 8.1 -57.8C-2.2 -53.7 -8.8 -51 -17.3 -51.9C-8.8 -55.9 -1.5 -61.7 3.7 -68.4C-4.4 -63.9 -13.2 -63.7 -23.5 -59.8C-30.9 -56.9 -36 -52.5 -40.3 -48.1C-39.4 -53.7 -36 -57.3 -33.1 -61.7C-39 -58.1 -44.1 -50.7 -44.7 -42.6C-45 -36 -46.3 -34.5 -50.3 -29.4C-52.9 -25 -53.7 -19.8 -53.9 -11Z',
    face: 'M-53.7 -43.4C-48.5 -88.9 48.5 -88.9 53.7 -43.4C55.1 -19.8 55.1 -6.6 54.1 8.1L51.5 24.3C49.2 37.5 47 43.4 42.6 50C35.3 59.5 25 71.3 16.2 76.7C11 79.8 5.9 81 0 81C-5.9 81 -11.5 79.8 -16.2 77.5C-25 72 -36 59.5 -41.9 51.5C-45.6 46.3 -47.3 41.9 -49.2 36C-51.7 25.7 -53.7 16.9 -55.3 2.9C-55.9 -11 -54.4 -31.6 -53.7 -43.4Z',
    ears: 'M-53.7 -8.1C-57.3 -16.2 -66.1 -16.6 -69.8 -11C-72.8 -5.9 -72 2.2 -70.3 8.8C-68.4 15.4 -65.4 22 -62.5 25C-59.5 27.5 -55.9 26 -53.7 22.8ZM53.7 -8.1C57.3 -16.2 66.1 -16.6 69.8 -11C72.8 -5.9 73.2 2.2 70.9 8.8C68.4 16.2 65.4 22 61.7 25C58.8 27.2 55.6 26 53.7 22.8Z',
    torso: 'M-155.8 330C-157.3 200.7 -147 125.7 -110.2 106.6C-91.1 97.8 -72 91.1 -57.6 83.8C-51.4 74.2 -47 66.9 -40.9 64.2L-36.7 86L0 139.7L36.8 86L40.9 64.2C47 66.9 51.5 74.2 57.6 83.8C72 91.1 91.1 97.8 110.3 106.6C147 125.7 157.3 200.7 155.8 330Z',
    neck: 'M-41.2 46.3L-37.5 87.5C-31.6 100.7 -25.7 109.5 -21.3 119.1L0 140.7L21.3 119.1C27.2 109.5 33.1 99.2 37.5 87.5L41.2 46.3Z'
  };

  function me(mood) {
    var wow = mood === 'wow';
    function p(d, a) { return '<path d="' + d + '"' + (a || '') + '/>'; }
    function fill(d, c) { return p(d, ' fill="' + c + '"'); }
    function dots(d, c) { return fill(d, c) + fill(d, 'url(#cbx-ben)'); }
    function ink(d, w) { return p(d, ' fill="none" stroke="' + INK + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"'); }
    function edged(body) { return '<g stroke="' + INK + '" stroke-width="4.2" stroke-linejoin="round">' + body + '</g>'; }
    var ghost = p(MY.hair) + p(MY.face) + p(MY.ears) + p(MY.torso);
    return '<g fill="' + PINK + '" transform="translate(-7 -1)">' + ghost + '</g>' +
      '<g fill="' + CYAN + '" transform="translate(7 1)">' + ghost + '</g>' +
      edged(fill(MY.torso, '#506685')) +
      dots('M41.2 66.1C47 67.6 51.5 74.2 57.6 83.8C72 91.1 91.1 97.8 110.3 106.6C147 125.7 157.3 200.7 155.8 330L60.3 330C64.7 215.4 66.1 149.2 64.7 109.5C55.9 100.7 47 91.9 39 96.3Z', '#42536f') +
      edged(fill(MY.neck, '#cd946e')) +
      dots('M-40 56.6C-27.9 71.3 -16.2 80.1 0 81C16.2 81 28.7 71.3 40.3 53.7L37.5 87.5C33.8 96.3 27.2 107.3 20.6 117.6C25.7 106.6 28.7 94.8 27.2 87.5C20.6 91.1 14.7 96.3 3.7 95.7C-14.7 94.1 -27.9 77.2 -37.9 66.9Z', '#b57a54') +
      edged(fill(MY.ears, '#cd946e')) +
      fill('M-67.6 -5.9C-63.2 -7.3 -59.5 0.7 -56.2 14.7C-61.7 17.6 -67.6 5.9 -67.6 -5.9ZM67.6 -5.9C63.2 -7.3 59.5 0.7 56.2 14.7C61.7 17.6 67.6 5.9 67.6 -5.9Z', '#b57a54') +
      ink('M-68.4 -5.4C-66.4 -10.7 -62.5 -8.4 -59.2 -2.5M68.4 -5.4C66.4 -10.7 62.5 -8.4 59.2 -2.5', 3.2) +
      edged(fill(MY.face, '#cd946e')) +
      dots('M36.8 -55.1C43.4 -43.4 50 -34.5 52.2 -27.9C55.1 -12.5 55.1 -2.2 53.7 9.6C50.7 30.1 46.3 43.4 41.9 50C34.5 60.3 24.3 72 16.2 76.4C25 65.4 33.1 50.7 37.5 37.5C40.4 25.7 47 14 46.7 0.7C45.9 -11 41.2 -19.8 39.7 -31.6C37.5 -40.4 36.8 -47.8 36.8 -55.1Z', '#b57a54') +
      fill('M-40.3 -48.1C-33.8 -50.7 -27.9 -55.1 -17.3 -51.9C-8.8 -48.5 0 -52.9 8.1 -55.1C11.8 -56.6 14.7 -54.4 15.4 -51.4C22 -49.2 33.8 -55.1 40.9 -62.5L41.9 -56.6C35.3 -50.7 26.5 -46.3 16.2 -47.8C13.2 -50.7 9.6 -52.2 5.9 -50.7C-2.9 -47.8 -10.3 -45.6 -19.1 -48.5C-26.5 -50.7 -33.8 -49.2 -39.7 -44.1Z', '#b57a54') +
      fill('M-23.5 -23.1C-14.7 -22 -8.8 -19.8 -8.1 -10.3C-13.2 -17.6 -17.6 -21.3 -23.5 -23.1ZM22.8 -23.1C14 -21.3 7.4 -17.6 8.1 -9.8C12.5 -9.6 11.8 -16.9 22.8 -23.1Z', '#b57a54') +
      '<g fill="#1b1c39"' + (wow ? ' transform="translate(0 -7)"' : '') + '>' + p('M-47.9 -21.3C-44.8 -27.2 -41.2 -31.9 -36 -32.5C-27.9 -32.3 -20.6 -31 -14 -29.4C-11.5 -27.9 -10.6 -23.5 -12.1 -21.9C-16.2 -21.3 -27.9 -25 -36 -25.4C-39.7 -25.1 -44.1 -23.1 -47 -20.7ZM47.9 -21.3C44.8 -27.2 41.2 -31.9 36 -32.5C27.9 -32.3 20.6 -31 14 -29.4C11.5 -27.9 10.6 -23.5 12.1 -21.9C16.2 -21.3 27.9 -25 36 -25.4C39.7 -25.1 44.1 -23.1 47 -20.7Z') + '</g>' +
      fill('M-40.3 -9.3C-36.7 -14.7 -31.6 -16.9 -26.5 -16.9C-20.6 -16.6 -16.2 -13.2 -14 -9.3C-17.6 -5.1 -22 -3.7 -27.2 -4C-32.3 -4 -36.7 -5.7 -40.3 -9.3ZM40.3 -9.3C36.8 -14.7 31.6 -16.9 26.5 -16.9C20.6 -16.6 16.2 -13.2 14 -9.3C17.6 -5.1 22 -3.7 27.2 -4C32.3 -4 36.8 -5.7 40.3 -9.3Z', '#fff') +
      '<circle cx="-26.3" cy="-11.3" r="6.9" fill="#10112a"/><circle cx="-26.3" cy="-11.3" r="5.6" fill="#75422b"/><circle cx="-26.2" cy="-11.6" r="3.1" fill="#10112a"/><circle cx="-28.8" cy="-13.8" r="1.6" fill="#fff"/><circle cx="26.3" cy="-11.3" r="6.9" fill="#10112a"/><circle cx="26.3" cy="-11.3" r="5.6" fill="#75422b"/><circle cx="26.5" cy="-11.6" r="3.1" fill="#10112a"/><circle cx="23.8" cy="-13.8" r="1.6" fill="#fff"/>' +
      ink('M-39.7 -8.4L-41.7 -11C-38.2 -16.9 -33.1 -19.6 -27.2 -19.6C-20.6 -19.6 -16.2 -15.4 -13.7 -9.8M39.7 -8.4L41.7 -11C38.2 -16.9 33.1 -19.6 27.2 -19.6C20.6 -19.6 16.2 -15.4 13.7 -9.8', 3.4) +
      ink('M-9.1 -18.1C-6.6 -15.4 -5.6 -12.5 -6.2 -8.1L-9.6 10.3M-12.5 15.4C-14 17.6 -15.1 21.6 -13.8 23.7C-12.1 26 -9.1 25 -6.6 26.9C-4.1 29.1 -2.2 29.8 0 29.8C2.6 29.8 4.7 28.7 7.1 26.5C9.1 24.7 10.6 23.8 12.6 24.3', 3) +
      fill('M-11.5 26C-7.3 28.7 -4.4 30.9 0 30.9C4.4 30.9 8.1 27.5 12.6 25.4C8.8 29.4 5.1 33.1 0 33.1C-5.1 33.1 -7.3 29.4 -11.5 26Z', '#b57a54') +
      (wow
        ? '<ellipse cx="0" cy="44" rx="13" ry="13" fill="#7a2434" stroke="' + INK + '" stroke-width="3.6"/><path d="M-8 36Q0 33 8 36" fill="none" stroke="#fff" stroke-width="4"/>'
        : ink('M-27.2 34.8C-20.6 40.1 -11 42.8 0 42.8C11 42.8 20.6 40.1 27.2 34.8', 3.4) + ink('M-25.3 33.1C-27.6 32.6 -29.4 34.8 -29.4 37.5M25.3 33.1C27.6 32.6 29.4 34.8 29.4 37.5', 2.6) + ink('M-10 50.9C-4.4 52.6 4.4 52.6 10 50.9', 2.8) + fill('M-8.8 52.9C-3.7 54.1 3.7 54.1 8.8 52.9C6.6 56 3.2 57.5 0 57.5C-3.2 57.5 -6.6 56 -8.8 52.9Z', '#b57a54')) +
      edged(fill('M-41.2 66.1C-45.6 69.1 -52.2 77.9 -57.8 86.3C-60.3 97.8 -62.5 115.4 -64.7 133C-65 136.7 -62.5 136.3 -59.5 134.5C-48.5 127.9 -41.2 119.8 -36 117.2C-32.6 115.7 -31.6 119.8 -29.4 123.5C-25.7 128.6 -16.2 130.8 -5.6 141.6C-12.5 130.1 -22 119.1 -27.9 108.8C-33.1 100 -37.5 90.4 -39.7 83.1ZM41.2 66.1C45.6 69.1 52.2 77.9 57.8 86.3C60.3 97.8 62.5 115.4 64.7 133C65 136.7 62.5 136.3 59.5 134.5C48.5 127.9 41.2 119.8 36 117.2C32.6 115.7 31.6 119.8 29.4 123.5C25.7 128.6 16.2 130.8 5.6 141.6C12.5 130.1 22 119.1 27.9 108.8C33.1 100 37.5 90.4 39.7 83.1Z', '#506685')) +
      ink('M-110.2 119.1C-95.5 111.7 -77.9 105.1 -61 98.5M61 98.5C77.9 105.1 95.6 112.2 110.3 119.1M0 140.1C-3.7 144.8 -6.6 149.2 -7.3 163.9L-7.3 330M12.5 136.3C10.6 149.2 9.6 163.9 9.6 330', 2.6) +
      edged(fill(MY.hair, '#1b1c39')) +
      p('M-41.7 -85.3C-34.5 -91.9 -25.7 -96 -15.9 -96.7M-20.3 -91.9C-26.5 -88.2 -30.9 -84.5 -34.4 -81.3C-30.9 -80.8 -25.7 -83.8 -20.3 -86.7M-29.4 -78.6C-20.6 -82.8 -11.8 -84.2 -4.1 -83.9C-8.8 -80.8 -18.4 -78.6 -21.8 -75.4C-13.2 -73.1 0 -75.7 12.9 -77.2M47.8 -61C50.3 -56.6 52.2 -52.2 52.9 -47M50.3 -65.1C53.2 -61.7 55.1 -58.8 56.2 -54.8M54.7 -68.1C57 -65.7 58.8 -62.8 59.5 -59.5', ' fill="none" stroke="#48487e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"');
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

  /* Stacks a set of panels in one drawing. uid keeps the clip and dot ids apart. */
  function compose(set, uid, tall) {
    var h = tall || 660;
    var FRAME = '<rect x="18" y="18" width="684" height="' + (h - 36) + '" rx="6"/>';
    var panels = Object.keys(set).map(function (id) {
      var panel = set[id];
      return '<g class="cbx-panel" data-cbx-layer="' + id + '">' +
        '<g fill="' + CYAN + '" transform="translate(9 9)">' + FRAME + '</g>' +
        '<g fill="' + PINK + '" transform="translate(-9 -6)">' + FRAME + '</g>' +
        '<g clip-path="url(#' + uid + '-clip)"><rect width="720" height="' + h + '" fill="' + panel.bg + '"/>' + panel.art() + '</g>' +
        '<g fill="none"><g stroke="#fff" stroke-width="14">' + FRAME + '</g><g stroke="' + INK + '" stroke-width="6">' + FRAME + '</g></g>' +
        '</g>';
    }).join('');
    return '<svg viewBox="0 0 720 ' + h + '" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="' + uid + '-clip">' + FRAME + '</clipPath><pattern id="cbx-ben" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(17)"><circle cx="4" cy="4" r="2.1" fill="' + INK + '" opacity="0.22"/></pattern></defs>' + panels + '</svg>';
  }

  /* One comic book: the stage drawing plus the spoken description of each panel. */
  function make(set, uid, tall) {
    return {
      scene: function () { return compose(set, uid, tall); },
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
    kit: { INK: INK, PINK: PINK, CYAN: CYAN, YELLOW: YELLOW, screen: screen, boom: boom, person: person, me: me, place: place, words: words, bubble: bubble, caption: caption, phone: phone, laptop: laptop, desk: desk, city: city }
  };
})();
