#!/usr/bin/env node
'use strict';

/**
 * Direction C posters. One mockup, normal scroll, no pin, no demo.
 */
var fs = require('fs');
var path = require('path');
var assert = require('assert');

var ROOT = path.resolve(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

var index = read('index.html');
var mvIndex = read('index-multiverse.html');
var pages = read('assets/js/cbx300-case.js');
var answers = read('assets/js/cbx300-answers.js');
var finish = read('assets/js/cbx300-finish.js');
var css = read('assets/css/cbx300-case.css');
var skin = read('assets/css/cbx300-case-multiverse.css');
var data = read('assets/js/project-data.js');
var landing = read('assets/js/landing.js');
var landingMv = read('assets/js/landing-multiverse.js');
var about = read('about.html');
var aboutAlt = read('About me.html');
var visible = [index, mvIndex, pages, answers, finish, css, skin, data, landing, landingMv, about, aboutAlt].join('\n');
var motion = pages + '\n' + answers + '\n' + finish;

var passed = 0;
function check(name, fn) {
  try {
    fn();
    passed += 1;
    console.log('ok  ' + name);
  } catch (err) {
    console.error('FAIL ' + name);
    console.error(err && err.stack ? err.stack : err);
    process.exit(1);
  }
}

check('cache busters', function () {
  ['index.html', 'index-multiverse.html'].forEach(function (file) {
    var html = file === 'index.html' ? index : mvIndex;
    assert.ok(html.indexOf('cbx300-case.css?v=s69') !== -1, file);
    assert.ok(html.indexOf('cbx300-case.js?v=s69') !== -1, file);
    assert.ok(html.indexOf('cbx300-answers.js?v=s69') !== -1, file);
    assert.ok(html.indexOf('cbx300-finish.js?v=s69') !== -1, file);
    assert.ok(html.indexOf('cbx300-case-multiverse.css?v=mv35') !== -1, file);
  });
  assert.ok(index.indexOf('landing.js?v=aeo35') !== -1);
  assert.ok(index.indexOf('landing-multiverse.js?v=mv22') !== -1);
  assert.ok(mvIndex.indexOf('landing-multiverse.js?v=mv22') !== -1);
});

check('no pin, scrub, or wheel hijack', function () {
  assert.ok(motion.indexOf('ScrollTrigger') === -1);
  assert.ok(motion.indexOf('scrub:') === -1);
  assert.ok(motion.indexOf('pin:') === -1);
  assert.ok(motion.indexOf('Lenis') === -1);
  assert.ok(motion.indexOf('installBeatWheel') === -1);
  assert.ok(pages.indexOf("addEventListener('wheel'") !== -1);
  assert.ok(pages.indexOf('ArrowRight') !== -1);
  assert.ok(pages.indexOf('data-cbx-hook') !== -1);
  assert.ok(pages.indexOf('Cbx300Case') !== -1);
  assert.ok(pages.indexOf('mount:') !== -1 && pages.indexOf('kill:') !== -1);
});

check('one device per poster, phone and mac sizes', function () {
  assert.ok(answers.indexOf("hero:") === -1);
  assert.ok(finish.indexOf("hero:") === -1);
  assert.ok(css.indexOf('min(620px, 100dvh - 300px)') !== -1);
  assert.ok(css.indexOf('min(82vw, 310px)') !== -1);
  assert.ok(css.indexOf('min(100%, 760px, calc((100svh - 340px) * 1.66))') !== -1);
  assert.ok(css.indexOf('min(94vw, 560px)') !== -1);
  assert.ok(css.indexOf('drop-shadow(0 40px 80px rgba(0, 0, 0, 0.65))') !== -1);
  assert.ok(css.indexOf('drop-shadow(0 50px 90px rgba(0, 0, 0, 0.7))') !== -1);
  assert.ok(css.indexOf('top: -300px') === -1 && css.indexOf('top: -70px') === -1);
  assert.ok(pages.indexOf("kind === 'desk'") !== -1);
});

check('palette, type, watermark, stamp', function () {
  assert.ok(css.indexOf('#080a10') !== -1 && css.indexOf('#0e1018') !== -1);
  assert.ok(css.indexOf('#f3eee4') !== -1 && css.indexOf('#3de8f5') !== -1);
  assert.ok(css.indexOf('#1e1510') === -1 && css.indexOf('#2A1E17') === -1);
  assert.ok(css.indexOf('clamp(28px, 3.1vw, 56px)') !== -1);
  assert.ok(css.indexOf('clamp(28px, 6.4vw, 44px)') !== -1);
  assert.ok(css.indexOf('min(1520px, 100%)') !== -1);
  assert.ok(css.indexOf('clamp(120px, 18vw, 280px)') !== -1);
  assert.ok(css.indexOf('opacity: 0.05') !== -1);
  assert.ok(css.indexOf('25.2048° N · 55.2708° E') !== -1 || pages.indexOf('25.2048° N · 55.2708° E') !== -1);
  assert.ok(pages.indexOf('tap to shift') !== -1);
  assert.ok(pages.indexOf('is-shift') !== -1 && pages.indexOf('is-glitch') !== -1);
  assert.ok(skin.indexOf('cbx-shift') !== -1);
  assert.ok(css.indexOf('font-size: 13px') !== -1);
});

check('locked copy and names', function () {
  assert.ok(finish.indexOf('Earnings sits under her balance.') !== -1);
  assert.ok(finish.indexOf('She can see what is really hers, and a payment can repeat monthly.') !== -1);
  assert.ok(finish.indexOf('One list, one slide.') !== -1);
  assert.ok(answers.indexOf('Adnan Ali') !== -1);
  assert.ok(answers.indexOf('Micheal J Davis') !== -1);
  assert.ok(answers.indexOf('Al Futtaim Group LLC') !== -1);
  assert.ok(finish.indexOf('Oliver Davis') !== -1);
  assert.ok(pages.indexOf('Lisa Charlie') !== -1);
  assert.ok(pages.indexOf('hero__') === -1);
  assert.ok(css.indexOf('cbx-cover__line') !== -1);
  assert.ok(pages.indexOf('Banking that') !== -1);
  assert.ok(pages.indexOf('Grows with') !== -1);
  assert.ok(pages.indexOf('Year one. Just her.') !== -1);
  assert.ok(pages.indexOf('Two desks. One payroll.') !== -1);
  assert.ok(pages.indexOf('Eight people. One bottleneck.') !== -1);
  assert.ok(pages.indexOf('Every business starts with one person and one question.') !== -1);
  assert.ok(pages.indexOf('Shop of two') !== -1);
  assert.ok(pages.indexOf('Why this design') !== -1);
  assert.ok((answers.match(/why: '/g) || []).length === 9);
  assert.ok((finish.match(/why: '/g) || []).length === 3);
  assert.ok(answers.indexOf('How our bank answers her') !== -1);
  assert.ok(answers.indexOf('Did the client pay') !== -1);
  assert.ok(answers.indexOf('Can I afford her salary this month?') !== -1);
  assert.ok(finish.indexOf('Growth without clutter.') !== -1);
  assert.ok(finish.indexOf('One bank. Three chapters. Zero migrations.') !== -1);
  assert.ok(finish.indexOf('Agents that call, dashboards that read.') !== -1);
  assert.ok(answers.indexOf('One glance between jobs.') !== -1);
  assert.ok(pages.indexOf('header-mvdark.png') !== -1);
  assert.ok(pages.indexOf('illo-d2-scene.svg?v=s10cards') !== -1);
  assert.ok(pages.indexOf('cbx-deck__count') === -1);
  assert.ok(css.indexOf('max-height: 34svh') !== -1);
  assert.ok(css.indexOf('aspect-ratio: 9 / 19.5') !== -1);
  assert.ok(css.indexOf('repeat(3, minmax(0, 1fr))') !== -1);
  assert.ok(pages.indexOf('illo-d2-1.svg') === -1);
  assert.ok(pages.indexOf('data-cbx-chain') !== -1);
  assert.ok(answers.indexOf("device: 'desk'") !== -1);
  assert.ok(answers.indexOf("device: 'phone'") !== -1);
  assert.ok(answers.indexOf('s03-ch1-phone-home.png') !== -1);
  assert.ok(answers.indexOf('s03-ch1-web-dashboard.png') !== -1);
  assert.ok(answers.indexOf('s03-ch3-web-approve-payment.png') !== -1);
  assert.ok(answers.indexOf('s03-ch3-web-pending-approvals.png') !== -1);
  assert.ok(finish.indexOf('s05-user-management.png') !== -1);
  assert.ok(landing.indexOf('SME Banking · Fintech · Money flows that finish') !== -1);
  assert.ok(landingMv.indexOf('SME Banking · Fintech · Money flows that finish') !== -1);
});

check('no demo and no banned names in visible copy', function () {
  assert.ok(!/demo/i.test(visible), 'visible demo');
  assert.ok(visible.indexOf('Intellect') === -1);
  assert.ok(visible.indexOf('Symphony') === -1);
  assert.ok(visible.indexOf('Purple Fabric') === -1);
  assert.ok(!/\bCOIN\b/.test(visible));
});

console.log(passed + ' passed');
