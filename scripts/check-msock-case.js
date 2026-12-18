#!/usr/bin/env node
'use strict';

var fs = require('fs');
var path = require('path');
var assert = require('assert');

var ROOT = path.resolve(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

var index = read('index.html');
var mvIndex = read('index-multiverse.html');
var kit = read('assets/js/case-scroll-kit.js');
var pages = read('assets/js/msock-case.js');
var study = read('assets/js/project-study.js');
var landing = read('assets/js/landing.js');
var mvLanding = read('assets/js/landing-multiverse.js');
var data = read('assets/js/project-data.js');
var css = read('assets/css/msock-case.css');
var brief = read('docs/case-study-ai-workflow-msock.md');

var failed = 0;
var passed = 0;

function check(name, fn) {
  try {
    fn();
    passed += 1;
    console.log('ok  - ' + name);
  } catch (err) {
    failed += 1;
    console.log('fail - ' + name);
    console.log('     ' + (err && err.message ? err.message : err));
  }
}

check('wires MSOCK film into ProjectStudy + both landings', function () {
  assert.ok(study.indexOf("template === 'msock'") !== -1, 'project-study missing msock bind');
  assert.ok(study.indexOf('MsockCase.mount') !== -1, 'does not mount MsockCase');
  assert.ok(study.indexOf("bindFilmWorld(template)") !== -1, 'missing shared film binder');
  assert.ok(landing.indexOf("studyTemplate: 'msock'") !== -1, 'landing.js missing msock template');
  assert.ok(mvLanding.indexOf("studyTemplate: 'msock'") !== -1, 'multiverse landing missing msock template');
  assert.ok(index.indexOf('data-world="msock"') !== -1, 'index.html missing msock world');
  assert.ok(index.indexOf('msock-case.css') !== -1, 'index missing msock css');
  assert.ok(index.indexOf('msock-case.js') !== -1, 'index missing msock js');
  assert.ok(/location\.replace\(\s*['"]\.\//.test(mvIndex), 'index-multiverse.html must redirect to the main landing');
  assert.ok(data.indexOf("studyTemplate: 'msock'") !== -1, 'project-data missing msock template');
});

check('eight beats cover through close', function () {
  ['cover', 'scatter', 'sock', 'graph', 'blast', 'machines', 'govern', 'scale'].forEach(function (id) {
    assert.ok(pages.indexOf("id: '" + id + "'") !== -1, 'missing beat ' + id);
  });
});

check('Chris hook and system claims', function () {
  assert.ok(pages.indexOf('AI can draw a screen. It cannot know which screen is allowed.') !== -1, 'missing hook');
  assert.ok(pages.indexOf('I used a Multi Dimensional Intelligence Layer') !== -1, 'must say used the layer, not invented');
  assert.ok(pages.indexOf('Prompts without a system.') !== -1, 'missing problem title');
  assert.ok(pages.indexOf('One capture, not a pile.') !== -1, 'missing SOCK title');
  assert.ok(pages.indexOf('Same object. Different questions.') !== -1, 'missing graph title');
  assert.ok(pages.indexOf('Connected is not the same as affected.') !== -1, 'missing blast title');
  assert.ok(pages.indexOf('Generate from the system, not the void.') !== -1, 'missing BUILD title');
  assert.ok(pages.indexOf('AI does not ship the screen.') !== -1, 'missing govern title');
  assert.ok(data.indexOf('AI can draw a screen. It cannot know which screen is allowed.') !== -1, 'project-data missing hook');
});

check('kit has MSOCK recipes with transform, not only fades', function () {
  ['bindScatter', 'bindSock', 'bindGraph', 'bindBlast', 'bindMachines', 'bindGovern'].forEach(function (fn) {
    assert.ok(kit.indexOf('function ' + fn) !== -1, 'missing ' + fn);
  });
  assert.ok(kit.indexOf("case 'scatter':") !== -1, 'recipeFor missing scatter');
  assert.ok(kit.indexOf('scatter: 2.8') !== -1, 'END_RATIO missing scatter');
});

check('named Multi Dimensional Intelligence Layer; no invented outcomes', function () {
  assert.ok(/generated study/i.test(pages), 'sme-gemini not labelled study');
  assert.ok(pages.indexOf('not a live bank') !== -1, 'missing live-bank disclaimer');
  assert.ok(!/\bNPS\b/.test(pages), 'invented NPS');
  assert.ok(!/time saved|time-saved/i.test(pages), 'invented time-saved');
  assert.ok(!/adoption rate/i.test(pages), 'invented adoption');
  assert.ok(pages.indexOf('Hours saved stay blank') !== -1, 'missing honest results line');
  assert.ok(!/I invented MSOCK|I built MSOCK/i.test(pages), 'claims invention');
  assert.ok(pages.indexOf('Multi Dimensional Intelligence Layer') !== -1, 'missing new name');
  assert.ok(!/'[^']*\bMSOCK\b[^']*'/.test(pages.replace(/User-facing name is never MSOCK\./, '')), 'MSOCK leaked into a string');
  assert.ok(!/\bMSOCK\b/.test(data), 'MSOCK leaked into project-data');
  assert.ok(!/\bMSOCK\b/.test(landing), 'MSOCK leaked into cream landing copy');
  assert.ok(!/\bMSOCK\b/.test(mvLanding), 'MSOCK leaked into Multiverse landing copy');
});

check('Echo avoid-list stays off the film', function () {
  assert.ok(!/maker-checker/i.test(pages), 'maker-checker on page');
  assert.ok(!/mental model/i.test(pages), 'mental model on page');
  assert.ok(!/entitlements/i.test(pages), 'entitlements jargon on page');
  assert.ok(!/\bseamless\b/i.test(pages), 'seamless on page');
  assert.ok(!/\bintuitive\b/i.test(pages), 'intuitive on page');
});

check('Decision layer on six chapters, not cover or scale', function () {
  var n = (pages.match(/decision:\s*\{/g) || []).length;
  assert.strictEqual(n, 6, 'expected 6 Decision chips, got ' + n);
  assert.ok(pages.indexOf('finding: true') !== -1, 'close is not a finding');
});

check('brief locks the story', function () {
  assert.ok(brief.indexOf('He did not invent the platform') !== -1, 'brief missing used-not-invented lock');
  assert.ok(brief.indexOf('sme-gemini') !== -1, 'brief missing sme-gemini');
  assert.ok(/no glitch theatre/i.test(brief), 'brief missing calm-film lock');
  assert.ok(brief.indexOf('Never print MSOCK') !== -1, 'brief missing name lock');
});

check('lives on the one Multiverse landing, light and dark', function () {
  assert.ok(/classList\.add\(\s*['"]is-multiverse['"]\s*\)/.test(index), 'index must boot Multiverse');
  assert.ok(!/is-light-home/.test(index), 'index must not keep a cream home world');
  assert.ok(/data-theme-toggle/.test(index), 'missing light/dark toggle');
  assert.ok(css.indexOf('html.is-multiverse.is-dark') !== -1 || /html\.is-multiverse\.is-dark/.test(read('assets/css/cbx300-case.css')), 'film missing Multiverse dark tokens');
});

check('css exists and does not add glitch', function () {
  assert.ok(css.indexOf('.film-sock') !== -1, 'missing sock board');
  assert.ok(css.indexOf('.film-blast') !== -1, 'missing blast board');
  assert.ok(!/@keyframes\s+.*glitch/i.test(css), 'glitch keyframes in msock css');
});

check('generated proof boards, not grey tiles', function () {
  assert.ok(pages.indexOf('Spendable leads') !== -1, 'cover missing spendable cash');
  assert.ok(pages.indexOf('Approve (3)') !== -1, 'phone missing approval queue');
  assert.ok(pages.indexOf('Welcome back') !== -1, 'missing invented prompt-only screen');
  assert.ok(pages.indexOf('function pipelineBoard') !== -1, 'missing job-capture-generate pipeline');
  assert.ok(pages.indexOf('Generated frames later') === -1, 'grey contact-sheet note still on film');
  var ai = data.split("title: 'Agentic AI Workflow Design'")[1] || '';
  assert.ok(ai.indexOf('[Where this sat') === -1, 'dummy slides still in AI workflow project-data');
});

console.log(passed + ' passed, ' + failed + ' failed');
if (failed) process.exit(1);
