#!/usr/bin/env node
'use strict';

/**
 * Direction C posters. Natural scroll, one uncropped mockup, stamp, close.
 */
var path = require('path');
var fs = require('fs');
var http = require('http');

var puppeteer;
try {
  puppeteer = require('puppeteer-core');
} catch (err) {
  puppeteer = require('/tmp/pptr/node_modules/puppeteer-core');
}

var CHROME = process.env.CHROME || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : '/usr/local/bin/google-chrome');
var PORT = Number(process.env.CBX_PORT || 8765);
var ROOT = path.resolve(__dirname, '..');
var SIZES = [
  { w: 1440, h: 820 },
  { w: 1280, h: 720 },
  { w: 1440, h: 900 },
  { w: 390, h: 844 }
];

function serve() {
  var types = { html: 'text/html', css: 'text/css', js: 'text/javascript', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', woff2: 'font/woff2' };
  return http.createServer(function (req, res) {
    var url = decodeURIComponent(req.url.split('?')[0]);
    if (url === '/') url = '/index-multiverse.html';
    var file = path.join(ROOT, url);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404); res.end('no'); return;
    }
    res.writeHead(200, { 'content-type': types[path.extname(file).slice(1)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
}

function expectWidth(kind, vw, vh) {
  if (kind === 'phone') {
    if (vw <= 720) return Math.min(vw * 0.82, 310);
    return Math.min(vh * 0.56, 340);
  }
  if (vw <= 720) return vw * 0.94;
  return Math.min(vw * 0.70, 920);
}

async function readState(page) {
  return page.evaluate(function () {
    var posters = Array.prototype.map.call(document.querySelectorAll('.cbx-poster'), function (poster) {
      var device = poster.querySelector('.cbx-device');
      var ask = poster.querySelector('.cbx-poster__ask');
      var out = {
        devices: poster.querySelectorAll('.cbx-device').length,
        bg: getComputedStyle(poster).backgroundColor,
        shift: poster.classList.contains('is-shift'),
        trade: poster.querySelector('.cbx-poster__trade') ? getComputedStyle(poster.querySelector('.cbx-poster__trade')).display : 'none'
      };
      if (device && ask) {
        var dr = device.getBoundingClientRect();
        var ar = ask.getBoundingClientRect();
        var cs = getComputedStyle(device);
        out.kind = device.classList.contains('is-phone') ? 'phone' : 'mac';
        out.w = dr.width;
        out.h = dr.height;
        out.top = parseFloat(cs.top) || 0;
        out.overlap = !(ar.bottom < dr.top || ar.top > dr.bottom || ar.right < dr.left || ar.left > dr.right);
      }
      return out;
    });
    var text = document.body.innerText || '';
    return {
      scrollH: document.documentElement.scrollHeight,
      vh: window.innerHeight,
      vw: window.innerWidth,
      y: window.scrollY,
      posters: posters,
      demo: /demo/i.test(text),
      banned: /intellect|symphony|purple fabric|\bcoin\b/i.test(text),
      study: document.documentElement.classList.contains('is-study-page')
    };
  });
}

async function main() {
  var server = serve();
  await new Promise(function (resolve) { server.listen(PORT, '127.0.0.1', resolve); });
  var browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  var fails = [];
  try {
    for (var s = 0; s < SIZES.length; s += 1) {
      var size = SIZES[s];
      var page = await browser.newPage();
      await page.setViewport({ width: size.w, height: size.h, deviceScaleFactor: 1 });
      await page.goto('http://127.0.0.1:' + PORT + '/index-multiverse.html?open=SME%20Banking&theme=dark', { waitUntil: 'networkidle0', timeout: 60000 });
      await page.waitForSelector('[data-cbx-answers][data-ready="1"]', { timeout: 20000 });
      await new Promise(function (r) { setTimeout(r, 200); });
      var state = await readState(page);
      console.log('\n' + size.w + 'x' + size.h + ' scroll ' + state.scrollH + ' study ' + state.study);
      if (state.scrollH <= size.h + 40) fails.push(size.w + ' page does not scroll');
      if (state.demo) fails.push(size.w + ' demo copy');
      if (state.banned) fails.push(size.w + ' banned name');
      var phones = [];
      var macs = [];
      state.posters.forEach(function (poster, i) {
        if (poster.devices > 1) fails.push(size.w + ' poster ' + i + ' has ' + poster.devices + ' devices');
        if (poster.bg === 'rgb(30, 21, 16)' || poster.bg === 'rgb(42, 30, 23)') fails.push(size.w + ' coffee ' + poster.bg);
        if (poster.overlap) fails.push(size.w + ' overlap poster ' + i);
        if (!poster.kind) return;
        var want = expectWidth(poster.kind, state.vw, state.vh);
        var delta = Math.abs(poster.w - want);
        if (delta > 8) fails.push(size.w + ' ' + poster.kind + ' ' + Math.round(poster.w) + ' want ' + Math.round(want));
        if (Math.abs(poster.top) > 1) fails.push(size.w + ' cropped top ' + poster.top);
        (poster.kind === 'phone' ? phones : macs).push(Math.round(poster.w));
      });
      console.log('  phone ' + phones[0] + 'px (' + phones.length + ') mac ' + macs[0] + 'px (' + macs.length + ')');
      if ((size.w === 1440 && size.h === 820) || size.w === 390) {
        await page.$eval('.cbx-device.is-phone', function (node) {
          node.scrollIntoView({ block: 'center' });
        });
        await page.screenshot({ path: '/tmp/poster-phone-' + size.w + 'x' + size.h + '.png' });
        await page.$eval('.cbx-device.is-mac', function (node) {
          node.scrollIntoView({ block: 'center' });
        });
        await page.screenshot({ path: '/tmp/poster-mac-' + size.w + 'x' + size.h + '.png' });
      }
      if (size.w === 1440 && size.h === 820) {
        await page.$eval('.cbx-poster__stamp', function (node) {
          node.scrollIntoView({ block: 'center', inline: 'center' });
        });
        var hit = await page.evaluate(function () {
          var stamp = document.querySelector('.cbx-poster__stamp');
          var box = stamp.getBoundingClientRect();
          var top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
          return top && (top === stamp || stamp.contains(top)) ? 'stamp' : (top ? top.className : 'none');
        });
        await page.click('.cbx-poster__stamp');
        await new Promise(function (r) { setTimeout(r, 250); });
        var shifted = await page.$eval('.cbx-poster__stamp', function (node) {
          var poster = node.closest('.cbx-poster');
          return poster.classList.contains('is-shift') && getComputedStyle(poster.querySelector('.cbx-poster__trade')).display !== 'none';
        });
        if (!shifted) fails.push('stamp did not shift (' + hit + ')');
        else {
          await page.click('.cbx-poster__stamp');
          var back = await page.$eval('.cbx-poster__stamp', function (node) {
            return node.closest('.cbx-poster').classList.contains('is-shift');
          });
          if (back) fails.push('stamp did not shift back');
          else console.log('  stamp ok');
        }
      }
      if (size.w === 390 || (size.w === 1440 && size.h === 820)) {
        var closeHit = await page.evaluate(function () {
          var btn = document.querySelector('[data-study-close]');
          var box = btn.getBoundingClientRect();
          var top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
          return top && (top === btn || btn.contains(top)) ? 'close' : (top ? (top.className || top.tagName) : 'none');
        });
        await page.click('[data-study-close]');
        await new Promise(function (r) { setTimeout(r, 2800); });
        var closed = await page.evaluate(function () {
          var work = document.querySelector('#work');
          var box = work ? work.getBoundingClientRect() : null;
          return {
            open: document.documentElement.classList.contains('is-study-page'),
            workTop: box ? Math.round(box.top) : null
          };
        });
        if (closed.open) fails.push(size.w + ' close failed (' + closeHit + ')');
        else if (size.w === 390 && (closed.workTop === null || closed.workTop > 80)) {
          fails.push('390 close missed work grid ' + closed.workTop);
        } else console.log('  close ok' + (size.w === 390 ? ' work ' + closed.workTop : ''));
      }
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  if (fails.length) {
    console.error('\nFAIL');
    fails.forEach(function (line) { console.error(' - ' + line); });
    process.exit(1);
  }
  console.log('\nposter walk passed');
}

main().catch(function (err) {
  console.error(err);
  process.exit(1);
});
