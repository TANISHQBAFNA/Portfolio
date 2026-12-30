#!/usr/bin/env node
'use strict';
/* Regenerates the comic dot screens: one grid for every file (same pitch and angle),
   dots shrinking away from a page corner. Pink and cyan are layered a few px apart. */
var fs = require('fs');
var path = require('path');
var OUT = path.resolve(__dirname, '../public/assets/img/comic');
var SIZE = 560, GAP = 10, MAX = 3, COS = Math.cos(0.3), SIN = Math.sin(0.3);

function screen(cx, cy, color) {
  var bySize = {};
  for (var i = -100; i <= 100; i++) {
    for (var j = -100; j <= 100; j++) {
      var x = cx + (i * COS - j * SIN) * GAP;
      var y = cy + (i * SIN + j * COS) * GAP;
      if (x < 0 || y < 0 || x > SIZE || y > SIZE) continue;
      var w = (Math.round(2 * MAX * (1 - Math.hypot(x - cx, y - cy) / SIZE) * 5) / 5).toFixed(1);
      if (w > 0.7) bySize[w] = (bySize[w] || '') + 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h0';
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + SIZE + '" height="' + SIZE + '" viewBox="0 0 ' + SIZE + ' ' + SIZE + '" fill="none" stroke="' + color + '" stroke-opacity="0.7" stroke-linecap="round">' +
    Object.keys(bySize).map(function (w) { return '<path stroke-width="' + w + '" d="' + bySize[w] + '"/>'; }).join('') + '</svg>';
}

[['pink', '#ff2e88'], ['cyan', '#2fe0f2']].forEach(function (c) {
  fs.writeFileSync(path.join(OUT, 'dots-' + c[0] + '-bl.svg'), screen(0, SIZE, c[1]));
  fs.writeFileSync(path.join(OUT, 'dots-' + c[0] + '-tr.svg'), screen(SIZE, 0, c[1]));
});

/* The book cover's sky: largest in the four corners, specks in the middle so the words stay clear.
   Drawn at the cover's usual 3:4; cover.css crops it to fit. */
var W = 600, H = 800, STEP = 12, BIG = 8.4, SMALL = 1.4;

function sky(color) {
  var bySize = {};
  for (var i = -90; i <= 90; i++) {
    for (var j = -90; j <= 90; j++) {
      var x = W / 2 + (i * COS - j * SIN) * STEP;
      var y = H / 2 + (i * SIN + j * COS) * STEP;
      if (x < -5 || y < -5 || x > W + 5 || y > H + 5) continue;
      var r = Math.min(1, Math.hypot((x - W / 2) / (W / 2), (y - H / 2) / (H / 2)) / Math.SQRT2);   // 0 in the middle, 1 in a corner
      var w = (SMALL + (BIG - SMALL) * Math.pow(r, 2.6)).toFixed(1);
      bySize[w] = (bySize[w] || '') + 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h0';
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" fill="none" stroke="' + color + '" stroke-linecap="round">' +
    Object.keys(bySize).map(function (w) { return '<path stroke-width="' + w + '" d="' + bySize[w] + '"/>'; }).join('') + '</svg>';
}

fs.writeFileSync(path.join(OUT, 'cover-dots-day.svg'), sky('#f0a21c'));
fs.writeFileSync(path.join(OUT, 'cover-dots-night.svg'), sky('#1b3fb0'));
