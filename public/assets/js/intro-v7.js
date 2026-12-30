/* First-load intro prototype, v7: calm name -> the whole screen glitches violently -> the three spellings -> home.
   One clock (seconds). Everything is a pure function of t, so ?capture=1 can seek frames.
   v7 removed the wormhole, the glyph storm, the throw, the dive and the emergence. The glitch is one 2D canvas. */
(function () {
  'use strict';

  var NAME = 'Tanishq Bafna';
  var KEY = 'tb-intro-seen';
  var params = new URLSearchParams(location.search);
  var CAPTURE = params.get('capture') === '1';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  try { seen = localStorage.getItem(KEY) === '1'; } catch (e) { /* private mode */ }
  var MODE = params.get('mode') ||
    (reduce ? 'reduced' : seen && params.get('replay') !== '1' ? 'short' : 'full'); // the 5 s cut once, then the short version; ?replay=1 plays the long film

  /* ── timeline (s) ─────────────────────────────────────────────────── */
  var SHORT = MODE === 'short';
  var FILM = MODE === 'full' && params.get('replay') === '1';   // the original 11.5 s film; a first visit gets the 5 s cut
  var BREAKS = document.documentElement.classList.contains('is-multiverse'); // the cream home stays calm on a repeat visit
  var TOTAL = 11.5; // the long film
  var T = {
    revealStart: FILM ? 0.30 : 0.10, revealStagger: FILM ? 0.065 : 0.04, revealDur: FILM ? 0.85 : 0.55, // calm write-in
    glitch0: 3.5, glitch1: 5.2,                               // the glitch as drawn: breaks at 3.5 s, settled by 5.2 s. The cuts sample it (quickTime)
    swapText: 3.90                                            // inside the hardest frames the name turns into the first spelling
  };
  T.xfade = 0.10;                                              // the settled glitch canvas fades off the (near-identical) spelling text over this long
  var QUICK = { t0: SHORT ? 0.50 : 1.15, half: 0.45 };         // both cuts: 0.9 s of the full glitch
  QUICK.t1 = QUICK.t0 + 2 * QUICK.half;
  T.hit = FILM ? T.glitch0 : QUICK.t0;                         // when the screen breaks
  T.land = SHORT ? 0 : FILM ? T.glitch1 : QUICK.t1;                              // from here the spelling host owns the centre (full), or the settle starts (repeat visit)
  T.landDur = 0.50;
  var SPELLS = !SHORT || BREAKS;                               // every break is followed by the three spellings
  T.spell = SHORT ? QUICK.t1 : T.land;                         // the first spelling is on screen from here
  var SPELL = ['Tanishk Bafnaa', 'Tanish Bafna', 'Tanishq Bafna'];
  var MORPH = { delDur: 0.38, delStagger: 0.04, insDur: 0.42, insStagger: 0.04, insOffset: 0.08 }; // morphName
  var HOLD = SHORT ? { s1: 0.55, s2: 0.50, final: 0.35 } : FILM ? { s1: 1.45, s2: 1.40, final: 0 } : { s1: 0.42, s2: 0.40, final: 0.20 };
  T.m1 = T.spell + HOLD.s1;                                     // Tanishk Bafnaa -> Tanish Bafna (two letters leave)
  T.m1End = T.m1 + MORPH.delDur + MORPH.delStagger;
  T.m2 = T.m1End + HOLD.s2;                                    // Tanish Bafna -> Tanishq Bafna (q arrives)
  T.m2End = T.m2 + MORPH.insDur;
  if (FILM) {
    HOLD.final = TOTAL - 1.05 - T.m2End;
    T.fly0 = T.m2End + HOLD.final; T.fly1 = T.fly0 + 0.80;     // name lifts to the header
  } else {                                                     // the same story, told quicker. On a repeat visit the cream home only settles
    T.fly0 = SPELLS ? T.m2End + HOLD.final : T.land + 0.83; T.fly1 = T.fly0 + 0.80;
  }
  T.swap = T.fly0 - 0.02;                                      // spelling host hands over to the flying name (identical pixels)
  T.home0 = T.fly0 + 0.40; T.home1 = T.fly0 + 1.05;
  T.mastBurst = T.fly1 + 0.03; T.end = T.home1;
  var SKIP_TO = T.fly0 - 0.25;                                 // Skip: straight to the final name, then header + home
  var SKIP_DUR = 0.75;                                         // and the whole remainder plays in this long

  /* ── easing ───────────────────────────────────────────────────────── */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  var Ease = {
    p3out: function (p) { return 1 - Math.pow(1 - p, 3); },
    p2out: function (p) { return 1 - (1 - p) * (1 - p); },
    p3inout: function (p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
    expoOut: function (p) { return p >= 1 ? 1 : 1 - Math.pow(2, -10 * p); },
    sine: function (p) { return 0.5 - 0.5 * Math.cos(Math.PI * p); }
  };

  /* ── seeded rng so every capture is identical ─────────────────────── */
  function rngFrom(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ── glitch: same glyph maps, counts and timings as iris-motion burstGlitch ── */
  var SCRIPT_MAPS = {
    devanagari: { T: 'ट', t: 'ट', A: 'अ', a: 'अ', N: 'न', n: 'न', B: 'ब', b: 'ब', Q: 'क', q: 'क' },
    cyrillic: { A: 'А', a: 'а', B: 'В', b: 'в', E: 'Е', e: 'е', H: 'Н', h: 'н', P: 'Р', p: 'р', C: 'С', c: 'с', T: 'Т', t: 'т', X: 'Х', x: 'х' },
    greek: { A: 'Α', a: 'α', B: 'Β', b: 'β', E: 'Ε', e: 'ε', H: 'Η', h: 'η', I: 'Ι', i: 'ι', K: 'Κ', k: 'κ', M: 'Μ', m: 'μ', N: 'Ν', n: 'ν', O: 'Ο', o: 'ο', P: 'Ρ', p: 'ρ', T: 'Τ', t: 'τ', X: 'Χ', x: 'χ', Y: 'Υ', y: 'υ' },
    arabic: { T: 'ت', t: 'ت', B: 'ب', b: 'ب', N: 'ن', n: 'ن', A: 'ا', a: 'ا' },
    cjk: { T: '丁', t: '丁', I: '工', i: '工', O: '口', o: '口', X: '乂', x: '乂' }
  };
  var ORDER = ['devanagari', 'cyrillic', 'greek', 'arabic', 'cjk'];
  function glyphsFor(ch) {
    var out = [];
    ORDER.forEach(function (s) {
      var g = SCRIPT_MAPS[s][ch];
      if (!g) return;
      var w = (s === 'arabic' || s === 'cjk') ? 1 : 2;
      for (var i = 0; i < w; i++) out.push(g);
    });
    return out;
  }

  function makeBurst(t0, heavy, rng, kind, latin) {
    latin = latin || NAME;
    var slots = [];
    for (var i = 0; i < latin.length; i++) if (latin[i] !== ' ' && glyphsFor(latin[i]).length) slots.push(i);
    for (i = slots.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var tmp = slots[i]; slots[i] = slots[j]; slots[j] = tmp; }
    var count;
    var roll = rng();
    if (heavy) count = Math.min(slots.length, Math.max(Math.ceil(slots.length * 0.82), 6));
    else count = roll < 0.42 ? 1 : roll < 0.72 ? 2 : roll < 0.9 ? 3 : 5;
    var chosen = slots.slice(0, count);
    var swaps = [];
    var last = heavy ? 0.72 : 0.38;
    var starts = [];
    function add(idx, a, hold) {
      var opts = glyphsFor(latin[idx]);
      var g = opts[Math.floor(rng() * opts.length)];
      swaps.push({ i: idx, a: a, b: a + hold, g: g });
      last = Math.max(last, a + hold);
    }
    chosen.forEach(function (idx) {
      var a = rng() * (heavy ? 0.08 : 0.16);
      var tries = 0;
      while (tries < 6 && starts.some(function (s) { return Math.abs(s - a) < 0.014; })) { a = rng() * 0.19; tries++; }
      starts.push(a);
      var hold = lerp(heavy ? 0.12 : 0.05, heavy ? 0.28 : 0.19, rng());
      add(idx, a, hold);
      if (rng() < (heavy ? 0.62 : 0.24)) add(idx, a + hold + lerp(0.018, 0.07, rng()), lerp(heavy ? 0.08 : 0.045, heavy ? 0.18 : 0.14, rng()));
    });
    return { t0: t0, heavy: heavy, swaps: swaps, end: last + 0.04, kind: kind || 'curtain', latin: latin };
  }

  /* plate keyframes copied from landing-multiverse.css (steps(2,end) per interval) */
  var KF = {
    'curtain-a': [[0, .52, [0, 0, 46, 0], -3], [.45, .58, [8, 0, 24, 0], -5], [1, 0, [0, 0, 0, 0], 0]],
    'curtain-b': [[0, .46, [38, 0, 0, 0], 3], [.5, .52, [10, 0, 22, 0], 5], [1, 0, [0, 0, 0, 0], 0]],
    'plain-a': [[0, .42, [0, 0, 55, 0], -2], [.45, .42, [10, 0, 30, 0], -3.5], [1, 0, [0, 0, 0, 0], 0]],
    'plain-b': [[0, .36, [42, 0, 0, 0], 2], [.5, .36, [12, 0, 28, 0], 3.5], [1, 0, [0, 0, 0, 0], 0]]
  };
  function plateAt(name, u) { // u = 0..1 progress through 0.38s
    var k = KF[name];
    if (u < 0 || u >= 1) return null;
    for (var i = 0; i < k.length - 1; i++) {
      if (u >= k[i][0] && u < k[i + 1][0]) {
        var l = (u - k[i][0]) / (k[i + 1][0] - k[i][0]);
        var s = Math.floor(l * 2) / 2;
        var A = k[i], B = k[i + 1];
        return {
          o: lerp(A[1], B[1], s),
          inset: A[2].map(function (v, n) { return lerp(v, B[2][n], s); }),
          x: lerp(A[3], B[3], s)
        };
      }
    }
    return null;
  }

  /* ── DOM: glitch text with main + two plates, words of chars ───────── */
  function buildGlitch(host, text) {
    host.innerHTML = '';
    var gx = document.createElement('span');
    gx.className = 'gx';
    var layers = {};
    ['main', 'r', 'b'].forEach(function (k) {
      var L = document.createElement('span');
      L.className = 'gx__layer gx__layer--' + k;
      var chars = [];
      var words = [];
      text.split(' ').forEach(function (word, wi) {
        if (wi) L.appendChild(document.createTextNode(' '));
        var w = document.createElement('span');
        w.className = 'gx__w';
        for (var i = 0; i < word.length; i++) {
          var c = document.createElement('span');
          c.className = 'gx__c';
          c.textContent = word[i];
          w.appendChild(c);
          chars.push(c);
        }
        L.appendChild(w);
        words.push(w);
      });
      if (k === 'main') { var bl = document.createElement('span'); bl.className = 'gx__bl'; L.appendChild(bl); layers.bl = bl; }
      gx.appendChild(L);
      layers[k] = { el: L, chars: chars, words: words };
    });
    host.appendChild(gx);
    // latin index -> char index (skip spaces)
    var map = [];
    var n = 0;
    for (var i = 0; i < text.length; i++) map.push(text[i] === ' ' ? -1 : n++);
    return { layers: layers, map: map, text: text, last: '' };
  }

  function paintGlitch(G, bursts, t, plateKind) {
    var live = G.text.split('');
    var plate = null;
    var shadow = false;
    bursts.forEach(function (b) {
      var lt = t - b.t0;
      if (lt < 0 || lt > b.end) return;
      shadow = shadow || lt <= b.end;
      b.swaps.forEach(function (s) { if (lt >= s.a && lt < s.b) live[s.i] = s.g; });
      var u = lt / 0.38;
      var pa = plateAt((b.kind === 'plain' ? 'plain' : plateKind) + '-a', u);
      var pb = plateAt((b.kind === 'plain' ? 'plain' : plateKind) + '-b', u);
      if (pa || pb) plate = { a: pa, b: pb };
    });
    var str = live.join('');
    if (str !== G.last) {
      for (var i = 0; i < live.length; i++) {
        var ci = G.map[i];
        if (ci < 0) continue;
        ['main', 'r', 'b'].forEach(function (k) {
          var c = G.layers[k].chars[ci];
          if (c.textContent !== live[i]) c.textContent = live[i];
        });
      }
      G.last = str;
    }
    setPlate(G.layers.r.el, plate && plate.a);
    setPlate(G.layers.b.el, plate && plate.b);
    G.layers.main.el.classList.toggle('is-shadow', shadow && plateKind === 'curtain');
  }
  function setPlate(el, p) {
    if (!p) { el.style.opacity = '0'; el.style.clipPath = ''; el.style.transform = ''; return; }
    el.style.opacity = p.o.toFixed(3);
    el.style.clipPath = 'inset(' + p.inset.map(function (v) { return v.toFixed(1) + '%'; }).join(' ') + ')';
    el.style.transform = 'translate(' + p.x.toFixed(2) + 'px,0)';
  }


  /* ── elements & layout ────────────────────────────────────────────── */
  var host = document.createElement('div');
  host.id = 'intro-v7';
  host.innerHTML = '<div class="mast" id="mast" aria-hidden="true"></div><div class="name" id="name" role="img" aria-label="Tanishq Bafna"></div><div class="name spell" id="spell" aria-hidden="true"></div><p class="role" id="intro-role">Product &amp; UX Designer \u00b7 Mumbai</p><canvas class="glitch" id="glitch" aria-hidden="true"></canvas><button class="skip" id="skip" type="button">Skip</button>';
  document.body.appendChild(host);
  var $ = function (id) { return document.getElementById(id); };
  var nameEl = $('name'), spellEl = $('spell'), mastEl = $('mast'), skipEl = $('skip'), glitchEl = $('glitch'), roleEl = $('intro-role');
  var stageEl = document.querySelector('.stage');
  var atmoEl = document.querySelector('.atmosphere');
  var webEl = null;
  function motion() {
    var M = window.IrisMotion;
    return M && M.setWebSplit ? M : null;
  }
  function splashWeb() { return document.documentElement.classList.contains('is-multiverse') && motion(); }
  function atmoBits() {
    if (!atmoEl) return [];
    return Array.prototype.filter.call(atmoEl.children, function (el) {
      return !el.hasAttribute('data-particles') && !el.classList.contains('atmosphere__scan') && !el.classList.contains('atmosphere__grain') && !el.classList.contains('atmosphere__chroma');
    });
  }
  function paintHome(hp) {
    var op = hp <= 0.001 ? '0' : hp >= 0.999 ? '1' : hp.toFixed(3);
    var y = hp >= 1 ? '' : 'translate3d(0,' + (28 * (1 - hp)).toFixed(2) + 'px,0)';
    if (stageEl) { stageEl.style.opacity = op; stageEl.style.transform = y; }
    if (splashWeb()) {
      atmoBits().forEach(function (el) { el.style.opacity = op; el.style.transform = y; });
      if (atmoEl) atmoEl.style.setProperty('--atmo', op);
    } else if (atmoEl) {
      atmoEl.style.opacity = op;
      atmoEl.style.transform = y;
    }
  }
  var WEB_CALM = 0.8;
  function webLevel(t) { return lerp(L.mobile ? WEB_CALM * 0.85 : WEB_CALM, 1, Ease.sine(seg(t, 7.5, 11))); }
  function webFade(t) {
    if (MODE === 'reduced') return Ease.sine(seg(t, 0.15, 0.7)) * (1 - Ease.sine(seg(t, 1.75, 2.35))) * (L.mobile ? WEB_CALM * 0.85 : WEB_CALM);
    return seg(t, 0, FILM ? 0.9 : 0.5) * lerp(webLevel(t), 1, Ease.sine(seg(t, T.fly0, T.end))); // full strength before the page takes over
  }
  function splitDue(t) {
    if (MODE === 'reduced') return false;
    if (SHORT) return t >= (BREAKS ? QUICK.t0 : T.home0);
    if (skipFrom !== null && skipFrom.t < T.hit) return t >= T.home0;
    return t >= T.hit;
  }
  /* First and repeat visits play the hardest 0.45 s of the same glitch, then its last 0.45 s, at normal speed. */
  function quickTime(t) {
    if (!SPELLS || t < QUICK.t0 || t >= QUICK.t1) return null;
    var u = t - QUICK.t0;
    return u < QUICK.half ? T.glitch0 + u : T.glitch1 - 2 * QUICK.half + u;
  }
  function glitchSampleTime(t) {
    if (MODE === 'reduced') return null;
    if (!FILM) return quickTime(t);
    var gOn = t >= T.glitch0 && t < T.land;
    var gOp = gOn ? 1 - seg(t, T.land - T.xfade, T.land) : 0;
    if (skipFrom !== null) gOp = skipFrom.glitch * (1 - seg(nowSec(), skipAt, skipAt + 0.12));
    return gOp > 0 ? (skipFrom !== null ? skipFrom.t : t) : null;
  }
  function syncWeb(t) {
    var M = motion();
    if (!M) return;
    webEl = document.querySelector('[data-particles]');
    if (!webEl) return;
    if (CAPTURE) M.setWebSplit(splitDue(t));
    else if (splitDue(t)) M.setWebSplit(true);
    var gT = glitchSampleTime(t);
    var I = gT == null ? 0 : glitchLevel(gT);
    if (I < 0.04) I = 0;
    M.setWebHitch(I);
    M.setWebGain(I > 0 ? 1.5 * (1 + 5 * I) : 1);
    if (gT != null && M.drawWebFrame) M.drawWebFrame();
    webEl.style.opacity = webFade(t).toFixed(3);
  }
  function armWebCalm() {
    var M = motion();
    if (!M) return;
    M.setWebSplit(false);
    M.setWebHitch(0);
    M.setWebGain(1);
    var c = document.querySelector('[data-particles]');
    if (c) c.style.opacity = '0';
  }
  function applyZones() {
    var M = motion();
    if (!M || !L.fs) return;
    var m = L.fs * 0.5;
    M.setWebZones([
      { x0: L.x - Math.max(m, 40), x1: L.x + L.w + Math.max(m, 40), y0: L.y - Math.max(m, 70), y1: L.y + L.h + Math.max(m, 70) },
      { x0: L.vw - (L.mobile ? 230 : 320), x1: L.vw, y0: 0, y1: 170 },
      { x0: 0, x1: L.mobile ? L.vw * 0.7 : L.vw * 0.42, y0: 0, y1: L.mobile ? 130 : 110 }
    ]);
  }
  function releaseWeb() {
    var M = motion();
    if (MODE === 'reduced' && M && M.clearWeb) M.clearWeb();
    if (webEl) webEl.style.opacity = '';
    if (!M) return;
    M.setWebGain(1);
    M.setWebZones([]);
    if (MODE === 'reduced') { M.setWebHitch(0); M.setWebSplit(false); }
    else { M.setWebHitch(-1); M.setWebSplit(true); }
  }
  var NG = buildGlitch(nameEl, NAME);
  var MG = buildGlitch(mastEl, NAME);
  var L = {};

  /* ── the name-spelling host: live loader's char-diff morph, rendered as a pure function of t ───────── */
  function diffChars(from, to) { // same LCS diff as landing-multiverse.js
    var a = from.split(''), b = to.split(''), m = a.length, n = b.length, dp = [], i, j;
    for (i = 0; i <= m; i++) { dp[i] = []; for (j = 0; j <= n; j++) dp[i][j] = 0; }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    var ops = [];
    i = m; j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) { ops.push({ type: 'keep', ch: a[i - 1] }); i--; j--; }
      else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) { ops.push({ type: 'ins', ch: b[j - 1] }); j--; }
      else { ops.push({ type: 'del', ch: a[i - 1] }); i--; }
    }
    return ops.reverse();
  }
  var SP = buildSpell(spellEl);
  function buildSpell(host) {
    var alive = SPELL[0].split('').map(function (ch, i) { return { ch: ch, born: 0, died: 99, ord: i, shown: ch }; });
    var slots = alive.slice();
    var aliveAt = [alive.slice()];
    var hasDel = [false];
    for (var k = 1; k < SPELL.length; k++) {
      var ops = diffChars(alive.map(function (s) { return s.ch; }).join(''), SPELL[k]);
      var ei = 0, nextAlive = [], dels = 0, ins = 0;
      ops.forEach(function (op) {
        if (op.type === 'keep') { nextAlive.push(alive[ei]); ei++; }
        else if (op.type === 'del') { alive[ei].died = k; alive[ei].delOrd = dels++; ei++; }
        else {
          var s = { ch: op.ch, born: k, died: 99, ord: ins++, shown: op.ch };
          var at = ei < alive.length ? slots.indexOf(alive[ei]) : slots.length;
          slots.splice(at, 0, s); nextAlive.push(s);
        }
      });
      hasDel[k] = dels > 0;
      alive = nextAlive;
      aliveAt[k] = alive.slice();
    }
    // DOM: three layers (main + red/blue plates), words split at the space
    var gx = document.createElement('span');
    gx.className = 'gx';
    var layers = {};
    ['main', 'r', 'b'].forEach(function (key) {
      var Ly = document.createElement('span');
      Ly.className = 'gx__layer gx__layer--' + key;
      var w = null;
      slots.forEach(function (s) {
        if (s.ch === ' ') { Ly.appendChild(document.createTextNode(' ')); w = null; return; }
        if (!w) { w = document.createElement('span'); w.className = 'gx__w'; Ly.appendChild(w); }
        var c = document.createElement('span');
        c.className = 'gx__c'; c.textContent = s.ch;
        w.appendChild(c);
        (s.els = s.els || {})[key] = c;
      });
      if (key === 'main') { var bl = document.createElement('span'); bl.className = 'gx__bl'; Ly.appendChild(bl); layers.bl = bl; }
      gx.appendChild(Ly);
      layers[key] = Ly;
    });
    host.innerHTML = '';
    host.appendChild(gx);
    return { slots: slots, aliveAt: aliveAt, hasDel: hasDel, layers: layers, gx: gx, spaceW: 0, last: -1 };
  }
  function layoutSpell() {
    SP.slots.forEach(function (s) {
      if (!s.els) return;
      ['main', 'r', 'b'].forEach(function (k) { var c = s.els[k]; c.style.width = ''; c.style.transform = ''; c.style.filter = ''; c.style.opacity = ''; c.style.overflow = ''; c.textContent = s.ch; });
      s.shown = s.ch;
    });
    spellEl.style.setProperty('--fs-intro', L.fs.toFixed(2) + 'px');
    spellEl.style.top = L.y.toFixed(2) + 'px';
    var fin = 0;
    SP.slots.forEach(function (s) { if (s.els) { s.w = s.els.main.getBoundingClientRect().width; if (s.died === 99) fin += s.w; } });
    SP.spaceW = Math.max(0, L.w - fin);
    SP.last = -1;
    SP.shownKey = '';
  }
  function spellState(s, t) { // opacity, y, blur(px), width factor: gsap morphName, as a pure function
    var op, y, bl, wk;
    if (s.born === 0) { op = 1; y = 0; bl = 0; wk = 1; } // v7: the first spelling is the screen's glitch landing, already formed
    else {
      var m = s.born === 1 ? T.m1 : T.m2;
      var q = Ease.p3out(seg(t, m + (SP.hasDel[s.born] ? MORPH.insOffset : 0) + s.ord * MORPH.insStagger, m + (SP.hasDel[s.born] ? MORPH.insOffset : 0) + s.ord * MORPH.insStagger + MORPH.insDur));
      op = q; y = 10 * (1 - q); bl = 8 * (1 - q); wk = q;
    }
    if (s.died < 99) {
      var md = s.died === 1 ? T.m1 : T.m2;
      var u = seg(t, md + s.delOrd * MORPH.delStagger, md + s.delOrd * MORPH.delStagger + MORPH.delDur);
      var e = u * u; // power2.in
      if (e > 0) { op = 1 - e; y = -12 * e; bl = 8 * e; wk = 1 - e; }
    }
    return { op: op, y: y, bl: bl, wk: wk };
  }
  function stepAt(t) { return t >= T.m2 ? 2 : t >= T.m1 ? 1 : 0; }
  function renderSpell(t, glitchBursts, opacity) {
    var total = SP.spaceW;
    SP.slots.forEach(function (s) {
      if (!s.els) return;
      var st = spellState(s, t);
      var w = (s.w * st.wk);
      total += w;
      var tr = st.y === 0 ? '' : 'translate3d(0,' + st.y.toFixed(2) + 'px,0)';
      var fl = st.bl < 0.05 ? '' : 'blur(' + st.bl.toFixed(2) + 'px)';
      ['main', 'r', 'b'].forEach(function (k) {
        var c = s.els[k];
        c.style.width = st.wk >= 0.999 ? '' : w.toFixed(2) + 'px';
        c.style.overflow = st.wk >= 0.999 ? '' : 'clip';
        c.style.transform = tr; c.style.filter = fl;
        c.style.opacity = st.op >= 0.999 ? '' : st.op.toFixed(3);
      });
    });
    spellEl.style.left = ((L.vw - total) / 2).toFixed(2) + 'px';
    setOpacity(spellEl, opacity);
    // glitch pulses: swap letters for another script, then always restore Latin
    var step = stepAt(t);
    var want = {};
    var plate = null, shadow = false;
    glitchBursts.forEach(function (b) {
      var lt = t - b.t0;
      if (lt < 0 || lt > b.end) return;
      shadow = true;
      var alive = SP.aliveAt[b.step];
      b.swaps.forEach(function (sw) {
        if (lt >= sw.a && lt < sw.b && alive[sw.i] && alive[sw.i].ch !== ' ') want[SP.slots.indexOf(alive[sw.i])] = sw.g;
      });
      var uu = lt / 0.38;
      var pa = plateAt('curtain-a', uu), pb = plateAt('curtain-b', uu);
      if (pa || pb) plate = { a: pa, b: pb };
    });
    SP.slots.forEach(function (s, i) {
      if (!s.els) return;
      var g = want[i] || s.ch;
      if (s.shown !== g) { ['main', 'r', 'b'].forEach(function (k) { s.els[k].textContent = g; }); s.shown = g; }
    });
    setPlate(SP.layers.r, plate && plate.a);
    setPlate(SP.layers.b, plate && plate.b);
    SP.layers.main.classList.toggle('is-shadow', shadow);
  }

  /* ── layout ───────────────────────────────────────────────────────── */
  var SC = { name: null, spell: null };
  function layout() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var root = document.documentElement.style;
    var mobile = vw < 768;
    // masthead seat, matched to the live site (see NOTES.md)
    var fsMast = clamp(vw * 0.0145, 18.4, 20.8);
    root.setProperty('--fs-mast', fsMast + 'px');
    root.setProperty('--mast-x', (mobile ? 20 : clamp(vw * 0.04, 20, 64)) + 'px');
    root.setProperty('--mast-y', (mobile ? 24 : 34) + 'px');
    root.setProperty('--mast-w', (mobile ? vw - 134 : vw * 0.45) + 'px');
    // intro size: a signature, not a billboard
    var fs = clamp(vw * 0.026, 24, 38);
    nameEl.style.setProperty('--fs-intro', fs.toFixed(2) + 'px');
    var r = NG.layers.main.el.getBoundingClientRect();
    var x = (vw - r.width) / 2, y = (vh - r.height) / 2;
    nameEl.style.left = x.toFixed(2) + 'px';
    nameEl.style.top = y.toFixed(2) + 'px';
    roleEl.style.top = (y + r.height + 14).toFixed(2) + 'px';
    L = { vw: vw, vh: vh, fs: fs, fsMast: fsMast, w: r.width, h: r.height, x: x, y: y, cx: vw / 2, cy: vh / 2, mobile: mobile };
    // word fly vectors (rest positions, before any transform)
    clearWordTransforms();
    var nw = NG.layers.main.words.map(function (w) { return w.getBoundingClientRect(); });
    var mw = MG.layers.main.words.map(function (w) { return w.getBoundingClientRect(); });
    L.fly = nw.map(function (a, i) { return { dx: mw[i].left - a.left, dy: mw[i].top - a.top, k: fsMast / fs }; });
    layoutSpell();
    sizeGlitch();
    measureScenes();
    applyZones();
  }
  function clearWordTransforms() {
    ['main', 'r', 'b'].forEach(function (k) { NG.layers[k].words.forEach(function (w) { w.style.transform = ''; }); });
  }

  /* ── the glitch: one 2D canvas over the whole screen ──────────────────────────────────────────────
     The canvas redraws the name from the exact DOM letter positions (so the hand-over is seamless), then breaks the
     frame: sheared slices, red/blue/teal split, pixel mosaic + macroblocks, vertically displaced columns, vertical bars
     and streaks, a few blackout frames. Palette only: navy, red, blue, teal, cream. No white wash, nothing warm. */
  var STACK = '"Lilita One", "Glyph Sans", "Glyph Devanagari", "Glyph Arabic", "Glyph JP"';
  var gctx = glitchEl.getContext('2d');
  var GD = 1, LAY = {}, strip = document.createElement('canvas'), pix = document.createElement('canvas');
  var BLACKOUT = [[3.60, 3.64], [3.87, 3.93], [4.07, 4.10]];
  var INK = '#10112a';
  function sizeGlitch() {
    GD = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = Math.round(L.vw * GD), h = Math.round(L.vh * GD);
    glitchEl.width = w; glitchEl.height = h;
    ['m', 'r', 'b', 't', 'w', 'wr', 'wb'].forEach(function (k) { var c = LAY[k] || (LAY[k] = document.createElement('canvas')); c.width = w; c.height = h; });
    strip.width = Math.ceil(160 * GD); strip.height = h;
    L.u = clamp(Math.sqrt(L.vw * L.vh) / 1000, 0.55, 1.2); // size unit for bars and blocks (phone 0.57, desktop 1.09)
  }
  function measureScenes() {
    var letters = NAME.replace(/ /g, '').split('');
    SC.name = {
      fs: L.fs, base: NG.layers.bl.getBoundingClientRect().top,
      chars: NG.layers.main.chars.map(function (c, i) { var r = c.getBoundingClientRect(); return { ch: letters[i], x: r.left, w: r.width }; })
    };
    if (SPELLS) { // the first spelling exactly as the spelling host lays it out at rest
      renderSpell(T.land + 0.001, [], 1);
      var sc = { fs: L.fs, base: SP.layers.bl.getBoundingClientRect().top, chars: [] };
      SP.slots.forEach(function (s) { if (s.els && s.born === 0) { var r = s.els.main.getBoundingClientRect(); sc.chars.push({ ch: s.ch, x: r.left, w: r.width }); } });
      SC.spell = sc;
    }
    [SC.name, SC.spell].forEach(function (s) {
      if (!s) return;
      var a = s.chars[0], z = s.chars[s.chars.length - 1];
      s.box = { x0: a.x, x1: z.x + z.w, y0: s.base - s.fs * 0.78, y1: s.base + s.fs * 0.22 };
    });
  }

  function hash(n) { n = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); n ^= n >>> 13; n = Math.imul(n, 0xc2b2ae35); n ^= n >>> 16; return n >>> 0; }
  function hrand(n) { return hash(n) / 4294967296; }
  function inBlackout(t) { for (var i = 0; i < BLACKOUT.length; i++) if (t >= BLACKOUT[i][0] && t < BLACKOUT[i][1]) return true; return false; }
  /* intensity 0..1: slams in at full strength at 3.5 s, stays hard until ~4.3 s, then settles with two small re-spikes */
  function glitchLevel(t) {
    var u = (t - T.glitch0) / (T.glitch1 - T.glitch0);
    if (u < 0 || u >= 1) return 0;
    var k = Math.floor(t * 30 + 1e-6), r = hrand(k * 5 + 2), lv;
    if (u < 0.45) lv = (r < 0.10 ? 0.40 : 0.78 + 0.22 * hrand(k * 5 + 3));
    else {
      lv = Math.pow(1 - seg(u, 0.45, 0.92), 1.5) * (0.55 + 0.45 * hrand(k * 5 + 3));
      if ((t >= 4.52 && t < 4.60) || (t >= 4.84 && t < 4.89)) lv = Math.max(lv, 0.62);
    }
    return u >= 0.92 ? 0 : lv;
  }

  function nameJitter(rnd, I, sc) { // per-letter jumps, stretches, tilts and script swaps; none once the glitch has settled
    var jit = sc.chars.map(function () { return { dx: 0, dy: 0, sx: 1, sy: 1, rot: 0, g: null }; });
    var n = jit.length, fs = sc.fs, i, j;
    if (I > 0.25) {
      var jumps = Math.round((1 + I * 5) * rnd());
      for (i = 0; i < jumps; i++) {
        j = jit[Math.floor(rnd() * n)];
        j.dy = (rnd() - 0.5) * fs * 0.7 * I; j.dx = (rnd() - 0.5) * fs * 0.32 * I;
        if (rnd() < 0.4) j.sy = 1 + rnd() * 1.0 * I;
        if (rnd() < 0.3) j.sx = 1 + rnd() * 0.7 * I;
        if (rnd() < 0.4) j.rot = (rnd() - 0.5) * 0.7 * I;
      }
    }
    if (I > 0.5) {
      var swaps = Math.round(rnd() * (1 + 3 * I));
      for (i = 0; i < swaps; i++) {
        var idx = Math.floor(rnd() * n), opts = glyphsFor(sc.chars[idx].ch);
        if (opts.length) jit[idx].g = opts[Math.floor(rnd() * opts.length)];
      }
    }
    return jit;
  }
  function drawLayer(c, sc, color, jit) {
    var x = c.getContext('2d');
    x.setTransform(GD, 0, 0, GD, 0, 0); x.clearRect(0, 0, L.vw, L.vh);
    x.font = '800 ' + sc.fs + 'px ' + STACK; x.textBaseline = 'alphabetic'; x.fillStyle = color;
    sc.chars.forEach(function (ch, i) {
      var j = jit[i], g = j.g || ch.ch;
      x.save();
      x.translate(ch.x + j.dx + ch.w / 2, sc.base + j.dy);
      if (j.rot) x.rotate(j.rot);
      if (j.sx !== 1 || j.sy !== 1) x.scale(j.sx, j.sy);
      x.fillText(g, -ch.w / 2, 0);
      x.restore();
    });
  }

  var CELL_COLS = ['rgba(40,52,96,.55)', 'rgba(16, 17, 42,.80)', 'rgba(224,36,94,.72)', 'rgba(59,111,224,.72)', 'rgba(0,160,160,.66)', 'rgba(150,158,176,.55)'];
  function cellColor(r) { return r < 0.24 ? CELL_COLS[0] : r < 0.40 ? CELL_COLS[1] : r < 0.58 ? CELL_COLS[2] : r < 0.76 ? CELL_COLS[3] : r < 0.91 ? CELL_COLS[4] : CELL_COLS[5]; }
  function barColor(r) { return r < 0.30 ? '224,36,94' : r < 0.58 ? '59,111,224' : r < 0.80 ? '0,160,160' : r < 0.92 ? '61,232,245' : '4,5,9'; }

  function drawGlitch(t) {
    var c = gctx, W = L.vw, H = L.vh, u = L.u, I = glitchLevel(t), i, k;
    var kA = Math.floor(t * 30 + 1e-6);
    var rnd = rngFrom(hash((kA - (hash(kA * 3 + 1) % 3 === 0 ? 1 : 0)) * 7 + 13)); // about every third frame repeats the one before: stutter
    var sc = SPELLS && t >= T.swapText ? SC.spell : SC.name, box = sc.box;
    var black = I > 0 && inBlackout(t);
    var slam = I > 0.6 && rnd() < 0.2;
    var torn = rnd() < 0.5; // half the frames keep the letters mostly whole but sheared; the other half corrupt them harder
    c.setTransform(GD, 0, 0, GD, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.fillStyle = black ? '#10112a' : INK; c.fillRect(0, 0, W, H);

    // sheared slices (finer across the name so the letters tear)
    var slices = [], yy = 0, maxShift = W * (slam ? 0.42 : 0.17);
    while (yy < H) {
      var near = yy > box.y0 - 24 && yy < box.y1 + 24;
      var h = Math.min(H - yy, near ? Math.max(4, Math.round(sc.fs * (0.08 + Math.pow(rnd(), 1.8) * 0.5))) : Math.max(3, Math.round((3 + Math.pow(rnd(), 2.2) * 150) * u)));
      var moved = I > 0.04 && rnd() < (near ? 0.10 + 0.5 * I : 0.08 + 0.5 * I) * (slam ? 1.3 : 1);
      var reach = near ? Math.min(maxShift, sc.fs * (torn ? 0.9 : 2.2)) : maxShift;
      var dx = moved ? (rnd() < 0.5 ? -1 : 1) * (6 + Math.pow(rnd(), 1.5) * reach * I) : 0;
      slices.push({ y: yy, h: h, dx: dx, mv: moved });
      yy += h;
    }
    slices.forEach(function (s) { // a torn slice also changes tone, so the break shows on the empty navy too
      if (!s.mv) return;
      var r = rnd();
      c.fillStyle = r < 0.30 ? 'rgba(40,52,96,.34)' : r < 0.52 ? 'rgba(16, 17, 42,.55)' : r < 0.70 ? 'rgba(59,111,224,.14)' : r < 0.86 ? 'rgba(224,36,94,.07)' : 'rgba(0,160,160,.12)';
      c.fillRect(0, s.y, W, s.h);
      if (rnd() < 0.35) { c.fillStyle = rnd() < 0.5 ? 'rgba(59,111,224,.55)' : 'rgba(61,232,245,.40)'; c.fillRect(0, s.y, W, 1); }
    });

    // the name: red / blue / teal copies sheared with the slices, then the cream letters on top
    var jit = nameJitter(rnd, I, sc);
    var sp = (2 + 18 * I * (0.4 + 0.6 * rnd())) * u;
    var layers = [['r', 'rgb(224,36,94)', -sp, 'lighter', 0.92], ['b', 'rgb(59,111,224)', sp, 'lighter', 0.92]];
    var webLayers = [];
    if (!black && webEl && webEl.width) {
      var wx = LAY.w.getContext('2d');
      wx.setTransform(1, 0, 0, 1, 0, 0);
      wx.globalCompositeOperation = 'source-over';
      wx.clearRect(0, 0, LAY.w.width, LAY.w.height);
      wx.drawImage(webEl, 0, 0, LAY.w.width, LAY.w.height);
      if (I >= 0.04) ['wr', 'wb'].forEach(function (k, n) {
        var x = LAY[k].getContext('2d');
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.globalCompositeOperation = 'source-over';
        x.clearRect(0, 0, LAY[k].width, LAY[k].height);
        x.drawImage(LAY.w, 0, 0);
        x.globalCompositeOperation = 'source-in';
        x.fillStyle = n ? 'rgb(59,111,224)' : 'rgb(224,36,94)';
        x.fillRect(0, 0, LAY[k].width, LAY[k].height);
        x.globalCompositeOperation = 'source-over';
      });
      var wl = I < 0.04 ? webLevel(t) : lerp(webLevel(t), 1, I);
      webLayers = I >= 0.04
        ? [['wr', null, -sp * 0.8, 'lighter', 0.85], ['wb', null, sp * 0.8, 'lighter', 0.85], ['w', null, 0, 'source-over', wl]]
        : [['w', null, 0, 'source-over', wl]];
    }
    if (I > 0.55) layers.push(['t', 'rgb(0,160,160)', sp * 0.45, 'lighter', 0.8]);
    layers.push(['m', 'rgb(243,238,228)', 0, 'source-over', 1]);
    if (black) layers.pop();
    if (I < 0.04) layers = [layers[layers.length - 1]]; // settled: only the clean cream name, identical to the page's own text
    layers = webLayers.concat(layers);
    layers.forEach(function (ly) {
      if (ly[1]) drawLayer(LAY[ly[0]], sc, ly[1], jit);
      c.globalCompositeOperation = ly[3]; c.globalAlpha = ly[4];
      slices.forEach(function (s) {
        var d = s.dx + ly[2] * (s.mv ? 2.2 : 1);
        c.drawImage(LAY[ly[0]], 0, s.y * GD, LAY[ly[0]].width, s.h * GD, d, s.y, W, s.h);
        if (d > 0.5) c.drawImage(LAY[ly[0]], 0, s.y * GD, LAY[ly[0]].width, s.h * GD, d - W, s.y, W, s.h);
        else if (d < -0.5) c.drawImage(LAY[ly[0]], 0, s.y * GD, LAY[ly[0]].width, s.h * GD, d + W, s.y, W, s.h);
      });
    });
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    if (I < 0.04) return;

    // pixel mosaic: chunks of the name and its surroundings turn into big pixels
    function pixelate(x, y, w, h, g) {
      x = Math.max(0, x); y = Math.max(0, y); w = Math.min(w, W - x); h = Math.min(h, H - y);
      if (w < g || h < g) return;
      var cw = Math.max(1, Math.round(w / g)), ch = Math.max(1, Math.round(h / g));
      pix.width = cw; pix.height = ch;
      var p = pix.getContext('2d'); p.imageSmoothingEnabled = true; p.imageSmoothingQuality = 'high';
      p.drawImage(glitchEl, x * GD, y * GD, w * GD, h * GD, 0, 0, cw, ch);
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.imageSmoothingEnabled = false;
      c.drawImage(pix, 0, 0, cw, ch, x, y, cw * g, ch * g);
      c.restore();
    }
    var G = [8, 12, 18, 26, 36];
    var nMos = Math.round(I * (torn ? 1 + 2 * rnd() : 2 + 5 * rnd()));
    for (i = 0; i < nMos; i++) {
      var g = Math.max(4, Math.round(G[Math.floor(rnd() * 4)] * u));
      var mw = g * (3 + Math.floor(rnd() * 11)), mh = g * (1 + Math.floor(rnd() * 4));
      pixelate(Math.round((box.x0 - g * 2 + rnd() * (box.x1 - box.x0 + g * 4)) / g) * g, Math.round((box.y0 - mh * 0.4 + rnd() * (box.y1 - box.y0)) / g) * g, mw, mh, g);
    }
    // macroblocks: rows of coloured cells, half of them across the name (letters break into pixels), half across the screen
    var nBlk = Math.round((3 + 11 * I) * (slam ? 1.5 : 1));
    for (i = 0; i < nBlk; i++) {
      var cg = Math.max(5, Math.round(G[Math.floor(rnd() * 5)] * u));
      var cw = 3 + Math.floor(rnd() * 20), chh = 1 + Math.floor(rnd() * 3), dens = 0.45 + 0.3 * rnd();
      var bx = Math.round((rnd() < (torn ? 0.25 : 0.5) ? box.x0 - cg * 3 + rnd() * (box.x1 - box.x0) : rnd() * W) / cg) * cg;
      var by = Math.round((rnd() < (torn ? 0.25 : 0.5) ? box.y0 - cg * 2 + rnd() * (box.y1 - box.y0) : rnd() * H) / cg) * cg;
      for (var ry = 0; ry < chh; ry++) for (var rx = 0; rx < cw; rx++) {
        if (rnd() > dens) continue;
        c.fillStyle = cellColor(rnd()); c.fillRect(bx + rx * cg, by + ry * cg, cg, cg);
      }
    }
    // dead pixels
    var nDead = Math.round(24 + 120 * I);
    for (i = 0; i < nDead; i++) { var ds = Math.max(2, Math.round((2 + rnd() * 6) * u)); c.fillStyle = cellColor(rnd()); c.fillRect(Math.round(rnd() * W), Math.round(rnd() * H), ds, ds); }

    // vertical hold: columns that scroll up or down inside their own strip, across the name and the screen
    var nCol = Math.round(1 + 5 * I * (slam ? 1.4 : 1));
    var sctx = strip.getContext('2d');
    for (i = 0; i < nCol; i++) {
      var cwid = Math.max(3, Math.round((5 + Math.pow(rnd(), 1.6) * 100) * u));
      var cx = Math.round(rnd() < 0.6 ? box.x0 - 10 + rnd() * (box.x1 - box.x0) : rnd() * (W - cwid));
      cx = clamp(cx, 0, W - cwid);
      var full = rnd() < 0.5, cy0 = full ? 0 : Math.round(rnd() * H * 0.55), ch0 = full ? H : Math.round(H * (0.25 + rnd() * 0.45));
      ch0 = Math.min(ch0, H - cy0);
      var cdy = (rnd() < 0.5 ? -1 : 1) * Math.round((24 + rnd() * H * 0.4) * (0.4 + 0.6 * I));
      cdy = ((cdy % ch0) + ch0) % ch0;
      sctx.setTransform(1, 0, 0, 1, 0, 0); sctx.clearRect(0, 0, strip.width, strip.height);
      sctx.drawImage(glitchEl, cx * GD, cy0 * GD, cwid * GD, ch0 * GD, 0, 0, cwid * GD, ch0 * GD);
      c.save(); c.beginPath(); c.rect(cx, cy0, cwid, ch0); c.clip();
      c.fillStyle = INK; c.fillRect(cx, cy0, cwid, ch0);
      c.drawImage(strip, 0, 0, cwid * GD, ch0 * GD, cx, cy0 + cdy, cwid, ch0);
      c.drawImage(strip, 0, 0, cwid * GD, ch0 * GD, cx, cy0 + cdy - ch0, cwid, ch0);
      c.restore();
      if (rnd() < 0.5) { c.fillStyle = 'rgba(' + barColor(rnd() * 0.8) + ',.55)'; c.fillRect(cx, cy0, 1, ch0); }
    }

    // vertical bars: thin and thick, full height and partial, thick ones with fine vertical striping
    var nBar = Math.round((3 + 12 * I) * (slam ? 1.6 : 1));
    for (i = 0; i < nBar; i++) {
      var thick = rnd() < 0.38, bw = thick ? Math.round((9 + rnd() * 62) * u) : (rnd() < 0.5 ? 1 : 2 + Math.floor(rnd() * 2));
      var bxx = Math.round(rnd() < 0.4 ? box.x0 - 20 + rnd() * (box.x1 - box.x0 + 40) : rnd() * W);
      var fullb = rnd() < 0.5, by0 = fullb ? 0 : Math.round(rnd() * H * 0.7), bh = fullb ? H : Math.round(H * (0.12 + rnd() * 0.5));
      var col = barColor(rnd());
      if (!thick && col === '4,5,9') col = '243,238,228';
      if (thick && col === '61,232,245') col = '59,111,224';
      c.fillStyle = 'rgba(' + col + ',' + (thick ? 0.42 + rnd() * 0.3 : 0.65 + rnd() * 0.35).toFixed(2) + ')';
      c.fillRect(bxx, by0, bw, bh);
      if (thick) { c.fillStyle = 'rgba(16, 17, 42,.35)'; for (var sx = 2; sx < bw; sx += 4) c.fillRect(bxx + sx, by0, 1, bh); }
    }
    var nStk = Math.round(2 + 7 * I);
    for (i = 0; i < nStk; i++) { // streaks that fade out along their length
      var sx0 = Math.round(rnd() * W), sy0 = rnd() * H, sl = H * (0.18 + rnd() * 0.6), cl = barColor(rnd() * 0.92);
      if (cl === '4,5,9') cl = '243,238,228';
      var gr = c.createLinearGradient(0, sy0, 0, sy0 + sl);
      gr.addColorStop(0, 'rgba(' + cl + ',.9)'); gr.addColorStop(1, 'rgba(' + cl + ',0)');
      c.fillStyle = gr; c.fillRect(sx0, sy0, rnd() < 0.5 ? 1 : 2, sl);
    }
    if (slam) { // a hard hit: wide saturated columns for one frame
      for (i = 0; i < 4; i++) { c.fillStyle = 'rgba(' + barColor(rnd() * 0.8) + ',.45)'; c.fillRect(Math.round(rnd() * W), 0, Math.round((20 + rnd() * 90) * u), H); }
    }
  }

  /* ── bursts ───────────────────────────────────────────────────────── */
  var rng = rngFrom(20261210);
  var NAME_BURSTS_FULL = [makeBurst(T.fly0, false, rng)]; // the live loader's burst as the name lifts
  var NAME_BURSTS_ARRIVE = [makeBurst(T.land + 0.54, false, rng), makeBurst(T.land + 0.90, false, rng)]; // repeat visit: settle
  // spelling pulses: one on each change, one settling the final name, one gentle mid-hold hitch per spelling.
  // The first two entries (the old write-in pulses) are parked at -99: they are kept only so the seeded random sequence,
  // and so the masthead burst at the very end, stays exactly as in v5/v6b.
  var SPELL_BURSTS = [
    [-99, 0], [-99, 0], [FILM ? T.land + 0.85 : -99, 0],
    [T.m1 + 0.04, 1], [T.m1End, 1], [T.m1End + 0.80, 1],
    [T.m2 + 0.04, 2], [T.m2End, 2], [T.m2End + 0.80, 2]
  ].map(function (e) { var b = makeBurst(e[0], false, rng, 'curtain', SPELL[e[1]]); b.step = e[1]; return b; });
  var MAST_BURSTS = [makeBurst(T.mastBurst, false, rng, 'plain')];
  for (var bt = T.end + 3.5; bt < 120; bt += 4 + rng() * 3) MAST_BURSTS.push(makeBurst(bt, false, rng, 'plain'));

  /* ── frame ────────────────────────────────────────────────────────── */
  var skipAt = -1, skipFrom = null;
  function setOpacity(el, v) { el.style.opacity = v <= 0.001 ? '0' : v >= 0.999 ? '1' : v.toFixed(3); }

  function renderFull(t, short) {
    var chars = NG.layers.main.chars;
    var calm = !short && t < T.hit;
    if (calm) { // calm write-in (brief)
      chars.forEach(function (c, i) {
        var p = Ease.p3out(seg(t, T.revealStart + i * T.revealStagger, T.revealStart + i * T.revealStagger + T.revealDur));
        c.style.opacity = p.toFixed(3);
        c.style.transform = p >= 1 ? '' : 'translate3d(0,' + (10 * (1 - p)).toFixed(2) + 'px,0)';
        c.style.filter = p >= 1 ? '' : 'blur(' + (8 * (1 - p)).toFixed(2) + 'px)';
      });
    } else {
      chars.forEach(function (c) { c.style.opacity = ''; c.style.transform = ''; c.style.filter = ''; });
    }
    var landP = Ease.p3out(seg(t, T.land, T.land + T.landDur));
    var glitchOn = FILM && t >= T.glitch0 && t < T.land;       // the glitch canvas owns the screen
    var spellFrom = T.spell - T.xfade;
    var spellOn = SPELLS && t >= spellFrom && t < T.swap; // then the spelling story owns the centre until it hands over (the canvas fades off it over the last 0.10 s)
    var nameVis = short ? (SPELLS && t >= spellFrom && t < T.swap ? 0 : landP) : (calm || t >= T.swap) ? 1 : 0;
    var gx = NG.layers.main.el.parentNode;
    if (short && t >= T.land && t < T.land + T.landDur) {
      gx.style.transform = 'scale(' + lerp(1.12, 1, landP).toFixed(4) + ')';
      gx.style.transformOrigin = '50% 50%';
      gx.style.filter = 'blur(' + (10 * (1 - landP)).toFixed(2) + 'px)';
    } else { gx.style.transform = ''; gx.style.filter = ''; }
    if (skipFrom !== null) { // skip ramp: name comes back from wherever it was
      var sp = seg(nowSec(), skipAt, skipAt + 0.25);
      nameVis = Math.max(lerp(skipFrom.name, 1, sp), 0);
      spellOn = false;
    }
    // fly to the masthead seat
    var fp = Ease.p3inout(seg(t, T.fly0, T.fly1));
    ['main', 'r', 'b'].forEach(function (k) {
      NG.layers[k].words.forEach(function (w, i) {
        var f = L.fly[i];
        w.style.transform = fp <= 0 ? '' : 'translate3d(' + (f.dx * fp).toFixed(2) + 'px,' + (f.dy * fp).toFixed(2) + 'px,0) scale(' + lerp(1, f.k, fp).toFixed(4) + ')';
      });
    });
    var landed = t >= T.fly1;
    setOpacity(nameEl, landed ? 0 : nameVis);
    mastEl.classList.toggle('is-on', landed);
    paintGlitch(NG, short ? NAME_BURSTS_ARRIVE : NAME_BURSTS_FULL, t, 'curtain');
    // the spelling story: Tanishk Bafnaa -> Tanish Bafna -> Tanishq Bafna, big and centred
    var spOp = 0;
    if (SPELLS && t >= spellFrom) {
      spOp = spellOn ? 1 : 0;
      if (skipFrom !== null) spOp = skipFrom.spell * (1 - seg(nowSec(), skipAt, skipAt + 0.12));
    }
    if (spOp > 0) renderSpell(skipFrom !== null ? skipFrom.t : t, SPELL_BURSTS, spOp);
    else setOpacity(spellEl, 0);
    if (landed) paintGlitch(MG, MAST_BURSTS, t, 'plain');
    // the real home, same fade and 28px rise as the prototype plate
    paintHome(Ease.p2out(seg(t, T.home0, T.home1)));
    // the glitch canvas
    var gOp = glitchOn ? 1 - seg(t, T.land - T.xfade, T.land) : 0;
    var quick = FILM ? null : quickTime(t);
    if (quick !== null) gOp = 1 - seg(t, QUICK.t1 - T.xfade, QUICK.t1);
    if (skipFrom !== null) gOp = skipFrom.glitch * (1 - seg(nowSec(), skipAt, skipAt + 0.12));
    setOpacity(glitchEl, gOp);
    glitchEl.style.display = gOp > 0 ? 'block' : 'none';
    if (gOp > 0) drawGlitch(skipFrom !== null ? skipFrom.g : quick !== null ? quick : t);
    // the role line sits under the name until the name lifts (the glitch canvas covers it while the screen is broken)
    setOpacity(roleEl, short ? 0 : seg(t, 0.3, 0.8) * (1 - seg(t, T.fly0 - 0.25, T.fly0)));
    // skip pill: in from 0.4 s (1.0 s in the long film), stays on through the glitch, out just before the name lifts
    var sk = !SPELLS || skipFrom !== null ? 0 : seg(t, FILM ? 1.0 : 0.4, FILM ? 1.3 : 0.6) * (1 - seg(t, T.fly0 - 0.30, T.fly0 - 0.10));
    setOpacity(skipEl, sk);
    skipEl.classList.toggle('is-on', sk > 0.5);
    if (!short && t >= T.land) markSeen();
    nameEl.dataset.on = calm ? '1' : '0';
  }

  function renderReduced(t) {
    // no glitch, no travel: the name fades in, then hands over to the page
    glitchEl.style.display = 'none';
    setOpacity(spellEl, 0); // the spelling host stays hidden (it was left visible in v6b's reduced mode)
    setOpacity(skipEl, 0);
    var inP = Ease.sine(seg(t, 0.2, 0.8));
    var outP = Ease.sine(seg(t, 1.4, 1.75));   // centre name leaves first
    var pageP = Ease.sine(seg(t, 1.75, 2.35)); // then the page and its masthead name arrive
    setOpacity(nameEl, inP * (1 - outP));
    setOpacity(roleEl, inP * (1 - outP));
    mastEl.classList.toggle('is-on', pageP > 0);
    setOpacity(mastEl, pageP);
    paintHome(pageP);
    if (t >= 0.8) markSeen();
  }

  function markSeen() { try { localStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ } }

  var ended = false, onDone = null;
  function finish() {
    if (ended) return;
    ended = true;
    releaseWeb();
    function wipe(el) { if (!el) return; el.style.opacity = '1'; el.style.transform = ''; }
    wipe(stageEl);
    if (splashWeb()) { atmoBits().forEach(wipe); if (atmoEl) atmoEl.style.removeProperty('--atmo'); }
    else wipe(atmoEl);
    document.documentElement.classList.remove('is-intro', 'is-intro-on');
    if (host.parentNode) host.parentNode.removeChild(host);
    if (stageEl) stageEl.style.opacity = '';
    if (splashWeb()) atmoBits().forEach(function (el) { el.style.opacity = ''; });
    else if (atmoEl) atmoEl.style.opacity = '';
    if (onDone) onDone();
  }
  function render(t) {
    if (ended) return;
    syncWeb(t);
    if (MODE === 'reduced') renderReduced(t);
    else renderFull(t, MODE === 'short');
    if (!CAPTURE && t >= (MODE === 'reduced' ? 2.35 : T.end)) finish();
  }

  /* ── clock ────────────────────────────────────────────────────────── */
  var t0 = 0, base = 0, rate = 1, curT = 0; // curT = base + (now - t0) * rate
  function nowSec() { return CAPTURE ? capNow : performance.now() / 1000; }
  var capNow = 0;
  function tick() {
    if (ended) return;
    if (!host.parentNode || document.documentElement.classList.contains('is-study-page')) {
      haltIntro();
      return;
    }
    curT = base + (nowSec() - t0) * rate;
    render(curT);
    if (!ended && curT < 200) requestAnimationFrame(tick);
  }
  /* Any click, tap, key, wheel or touch-move skips, as well as the Skip button. */
  var skipped = false;
  function skip() {
    if (skipped || ended) return;
    skipped = true;
    markSeen();
    if (!document.documentElement.classList.contains('is-intro-on') || MODE === 'reduced') { finish(); return; } // fonts still loading, or nothing to animate
    var t = curT;
    if (SPELLS && t < SKIP_TO) {
      var g0 = T.hit, inGlitch = t >= g0 && t < T.spell;
      skipFrom = { t: t, g: FILM ? t : quickTime(t), name: t < g0 ? 1 : 0, glitch: inGlitch ? 1 : 0, spell: (t >= T.spell - T.xfade && t < T.swap) ? 1 : 0 };
      t = SKIP_TO;
    }
    skipAt = t0 = nowSec();
    base = t;
    rate = Math.max(1, (T.end - t) / SKIP_DUR);
  }
  function onSkipInput(event) {
    if (event.type === 'keydown' && (event.metaKey || event.ctrlKey || event.altKey)) return; // browser shortcuts
    skip();
  }
  function armSkip() {
    ['click', 'keydown', 'wheel', 'touchmove'].forEach(function (type) { window.addEventListener(type, onSkipInput, { passive: true }); });
  }

  function hideCurtain() {
    var curtain = document.getElementById('curtain');
    if (window.gsap && window.gsap.killTweensOf && curtain) window.gsap.killTweensOf(curtain);
    if (!curtain) return;
    curtain.classList.remove('is-lifting', 'is-hitching', 'is-fading');
    curtain.classList.add('is-done', 'is-skipped');
    curtain.style.opacity = '0';
    curtain.style.pointerEvents = 'none';
    curtain.style.visibility = 'hidden';
    curtain.style.display = 'none';
  }

  function restoreHome() {
    releaseWeb();
    if (stageEl) { stageEl.style.opacity = ''; stageEl.style.transform = ''; }
    if (splashWeb()) {
      atmoBits().forEach(function (el) { el.style.opacity = ''; el.style.transform = ''; });
      if (atmoEl) atmoEl.style.removeProperty('--atmo');
    } else if (atmoEl) {
      atmoEl.style.opacity = '';
      atmoEl.style.transform = '';
    }
  }

  function haltIntro() {
    ended = true;
    hideCurtain();
    restoreHome();
    document.documentElement.classList.remove('is-intro', 'is-intro-on', 'is-curtain');
    if (host.parentNode) host.parentNode.removeChild(host);
  }

  function boot() {
    if (ended || !host.parentNode || document.documentElement.classList.contains('is-study-page')) {
      haltIntro();
      return;
    }
    document.documentElement.classList.add('is-intro-on');
    document.documentElement.dataset.introMode = MODE;
    layout();
    if (MODE === 'reduced') { var M = motion(); if (M && M.drawWebFrame) M.drawWebFrame(); }
    window.addEventListener('resize', function () { layout(); render(curT); });
    render(curT);
    if (CAPTURE) {
      window.__intro = {
        mode: MODE, T: T, L: L, level: glitchLevel,
        render: function (t) { curT = t; capNow = t; render(t); return true; },
        skipAtTime: function (t) { capNow = t; curT = t; skip(); },
        renderAfterSkip: function (wall) { capNow = wall; curT = base + (wall - t0) * rate; render(curT); return curT; }
      };
      document.documentElement.dataset.ready = '1';
      return;
    }
    t0 = nowSec();
    requestAnimationFrame(tick);
  }

  var booted = false;
  function start(done) {
    if (booted) return;
    booted = true;
    onDone = done || null;
    document.documentElement.classList.add('is-intro');
    document.documentElement.classList.remove('is-curtain');
    armSkip();
    armWebCalm();
    function go() {
      if (document.documentElement.classList.contains('is-mv-skin-pending') || document.documentElement.classList.contains('is-home-arrive-pending')) {
        requestAnimationFrame(go);
        return;
      }
      var fontsWanted = ['800 100px "Lilita One"', '500 16px Outfit', '800 64px "Glyph Sans"', '800 64px "Glyph Devanagari"', '800 64px "Glyph Arabic"', '800 64px "Glyph JP"'];
      var ready = Promise.all(fontsWanted.map(function (f) { return document.fonts.load(f, 'Tanishq Bafna Tanishk Bafnaa टअनबकАВαβتب丁工'); }));
      Promise.race([ready, new Promise(function (r) { setTimeout(r, 2500); })]).then(boot, boot);
    }
    go();
  }
  window.IntroV7 = { start: start, kill: haltIntro };
})();
