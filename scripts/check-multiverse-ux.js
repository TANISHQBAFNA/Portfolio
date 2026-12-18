#!/usr/bin/env node
'use strict';

/**
 * Guards the Multiverse-only landing:
 * 1. Main index always boots is-multiverse. Light = is-print, dark = is-dark.
 * 2. No cream is-light-home world. No Go Beyond / Go Home dock.
 * 3. Portal must not whisper GO HOME / GO BEYOND.
 * 4. First paint is an ink void until Multiverse CSS has rules.
 * 5. index-multiverse.html redirects to the main landing.
 */
var fs = require('fs');
var path = require('path');
var assert = require('assert');

var ROOT = path.resolve(__dirname, '..');
var index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
var mvIndex = fs.readFileSync(path.join(ROOT, 'index-multiverse.html'), 'utf8');
var mvCss = fs.readFileSync(path.join(ROOT, 'assets/css/landing-multiverse.css'), 'utf8');
var creamCss = fs.readFileSync(path.join(ROOT, 'assets/css/landing.css'), 'utf8');
var beyondJs = fs.readFileSync(path.join(ROOT, 'assets/js/beyond-transition.js'), 'utf8');
var mvLanding = fs.readFileSync(path.join(ROOT, 'assets/js/landing-multiverse.js'), 'utf8');
var mvMotion = fs.readFileSync(path.join(ROOT, 'assets/js/iris-motion-multiverse.js'), 'utf8');
var studyJs = fs.readFileSync(path.join(ROOT, 'assets/js/project-study.js'), 'utf8');
var creamLanding = fs.readFileSync(path.join(ROOT, 'assets/js/landing.js'), 'utf8');

function mediaBlocks(css, query) {
  var needle = '@media (' + query + ')';
  var out = [];
  var from = 0;
  while (from < css.length) {
    var start = css.indexOf(needle, from);
    if (start === -1) break;
    var brace = css.indexOf('{', start);
    if (brace === -1) break;
    var depth = 0;
    var i;
    for (i = brace; i < css.length; i += 1) {
      if (css[i] === '{') depth += 1;
      else if (css[i] === '}') {
        depth -= 1;
        if (depth === 0) {
          out.push(css.slice(brace + 1, i));
          from = i + 1;
          break;
        }
      }
    }
    if (i >= css.length) break;
  }
  return out.join('\n');
}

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

function headBootScript(html) {
  var marker = html.indexOf("root.classList.add('is-multiverse')");
  assert.ok(marker !== -1, 'index.html missing Multiverse boot');
  var start = html.lastIndexOf('<script>', marker);
  var end = html.indexOf('</script>', marker);
  assert.ok(start !== -1 && end !== -1, 'index.html missing head boot script bounds');
  return html.slice(start, end);
}

check('multiverse CSS hides .multiverse-tab', function () {
  assert.ok(
    /html\.is-multiverse\s+\.multiverse-tab\s*\{[^}]*display\s*:\s*none/.test(mvCss),
    'landing-multiverse.css must hide .multiverse-tab under html.is-multiverse'
  );
});

check('multiverse CSS hides .home-tab (one theme, no Go Home world)', function () {
  assert.ok(
    /html\.is-multiverse\s+\.home-tab\s*\{[\s\S]{0,80}display\s*:\s*none/.test(mvCss),
    'landing-multiverse.css must hide .home-tab under html.is-multiverse'
  );
});

check('portal JS does not set GO HOME / GO BEYOND whispers', function () {
  assert.ok(
    !/setWhisper\(\s*['"]GO HOME['"]\s*\)/.test(beyondJs),
    'beyond-transition.js still calls setWhisper(\'GO HOME\')'
  );
  assert.ok(
    !/setWhisper\(\s*['"]GO BEYOND['"]\s*\)/.test(beyondJs),
    'beyond-transition.js still calls setWhisper(\'GO BEYOND\')'
  );
  assert.ok(
    !/['"]GO HOME['"]/.test(beyondJs),
    'beyond-transition.js still contains GO HOME copy'
  );
  assert.ok(
    !/['"]GO BEYOND['"]/.test(beyondJs),
    'beyond-transition.js still contains GO BEYOND copy'
  );
});

check('html markup is not globally skin-pending', function () {
  assert.ok(
    /<html\s+lang="en"\s+class="is-curtain"\s*>/.test(index),
    'html class must stay is-curtain only — JS adds is-multiverse'
  );
  assert.ok(
    !/\bis-skin-pending\b/.test(index),
    'index.html must not revive rejected is-skin-pending'
  );
});

check('main landing always boots Multiverse light/dark', function () {
  var boot = headBootScript(index);
  assert.ok(
    /classList\.add\(\s*['"]is-multiverse['"]\s*\)/.test(boot),
    'boot must always add is-multiverse'
  );
  assert.ok(
    !/is-light-home/.test(boot),
    'boot must not add a cream is-light-home world'
  );
  assert.ok(
    /is-print/.test(boot) && /is-dark/.test(boot),
    'boot must set is-print (light) or is-dark'
  );
  assert.ok(
    /#0e1018/.test(boot),
    'pending void must use Multiverse ink #0e1018'
  );
  assert.ok(
    /is-mv-skin-pending/.test(boot),
    'boot must gate first paint on is-mv-skin-pending'
  );
  assert.ok(
    /cssRules/.test(boot),
    'boot must wait for stylesheet cssRules'
  );
  assert.ok(
    /classList\.remove\(\s*['"]is-mv-skin-pending['"]\s*\)/.test(boot),
    'boot must drop is-mv-skin-pending after skin has rules'
  );
  assert.ok(
    /tb-world-theme/.test(boot),
    'boot must read persisted light/dark'
  );
});

check('index-multiverse.html redirects to the main landing', function () {
  assert.ok(
    /location\.replace\(\s*['"]\.\//.test(mvIndex),
    'index-multiverse.html must replace to ./'
  );
  assert.ok(
    /rel="canonical"\s+href="https:\/\/tanishqbafna.com\/"/.test(mvIndex),
    'redirect page canonical must point at the main site'
  );
});

check('dock is theme toggle only — no world switch', function () {
  assert.ok(!/class="multiverse-tab"/.test(index), 'index.html still has Go Beyond');
  assert.ok(!/class="home-tab"/.test(index), 'index.html still has Go Home');
  assert.ok(/data-theme-toggle/.test(index), 'index.html missing theme toggle');
  assert.ok(
    /tb-world-theme/.test(mvLanding),
    'landing-multiverse.js must persist light/dark'
  );
});

check('base masthead name size sits before cream --mark-size (the premature copy)', function () {
  var baseName = creamCss.indexOf('.masthead__name {');
  var markVar = creamCss.indexOf('--mark-size:');
  var lightName = creamCss.indexOf('html.is-light-home .masthead__name');
  assert.ok(baseName !== -1 && markVar !== -1 && lightName !== -1, 'landing.css missing mark size rules');
  assert.ok(
    baseName < markVar && baseName < lightName,
    'base .masthead__name (tiny clamp) must precede --mark-size so a >10 cssRules poll copies the speck'
  );
});

check('cream playCurtain does not lock mark font-size from a premature logo compute', function () {
  var start = creamLanding.indexOf('function playCurtain');
  var end = creamLanding.indexOf('function fitHeroType');
  assert.ok(start !== -1 && end !== -1 && end > start, 'landing.js missing playCurtain');
  var play = creamLanding.slice(start, end);
  assert.ok(
    /getPropertyValue\(\s*['"]--mark-size['"]\s*\)/.test(play),
    'playCurtain must read computed --mark-size before locking curtain type'
  );
  assert.ok(
    !/mark\.style\.fontSize\s*=\s*window\.getComputedStyle\(logo\)\.fontSize/.test(play),
    'playCurtain must not copy logo fontSize before layout is known'
  );
  assert.ok(
    /1\.15/.test(play),
    'playCurtain must keep a --mark-size floor so base masthead clamp cannot lock a speck'
  );
});

check('legacy goHome helper still exists but is unused by the dock', function () {
  assert.ok(/function goHome/.test(beyondJs), 'beyond-transition.js missing goHome');
});

check('cream CSS file does not gain skin-pending / FOUC cover', function () {
  assert.ok(
    !/is-skin-pending|is-mv-skin-pending|is-home-arrive-pending/.test(creamCss),
    'landing.css must stay free of FOUC pending classes'
  );
});

check('cache queries bumped for My Work glitch skin', function () {
  assert.ok(
    /landing-multiverse\.css\?v=mv14/.test(index),
    'index.html must bump landing-multiverse.css cache to mv14'
  );
  assert.ok(
    /iris-motion-multiverse\.js\?v=mv9/.test(index),
    'index.html must bump iris-motion-multiverse.js cache to mv9'
  );
  assert.ok(
    /landing-multiverse\.js\?v=mv13/.test(index),
    'index.html must bump landing-multiverse.js cache to mv13'
  );
  assert.ok(
    /project-study\.js\?v=film11/.test(index),
    'index.html must bump project-study.js cache to film11'
  );
  assert.ok(
    /landing\.css\?v=aeo33/.test(index),
    'index.html must bump landing.css cache to aeo33 for shared chrome layout'
  );
  assert.ok(
    /landing\.css\?v=aeo33/.test(index),
    'index.html must load shared landing.css (aeo33)'
  );
  assert.ok(
    /beyond-transition\.js\?v=bx20/.test(index),
    'index.html must keep beyond-transition.js cache at bx20 (Go Home FOUC cover)'
  );
  assert.ok(
    /landing\.js\?v=aeo34/.test(index),
    'index.html must bump landing.js cache for cream curtain mark-size lock'
  );
});

check('shared markup wraps My Work in landing-chrome', function () {
  assert.ok(
    /<div class="landing-screen">[\s\S]*<div class="landing-chrome">[\s\S]*class="work-cta"[\s\S]*class="edge-dock"[\s\S]*<\/div>\s*<\/div>/.test(index),
    'index.html must wrap hero chrome in landing-screen / landing-chrome'
  );
  assert.ok(
    /<div class="landing-screen">[\s\S]*<div class="landing-chrome">[\s\S]*class="work-cta"[\s\S]*class="edge-dock"[\s\S]*<\/div>\s*<\/div>/.test(index),
    'index.html must wrap hero chrome in landing-screen / landing-chrome'
  );
});

function sharedChrome(sel) {
  return new RegExp(
    'html\\.is-light-home ' + sel + '\\s*,\\s*html\\.is-multiverse ' + sel
  );
}

check('My Work + landing-chrome + rise live in one shared landing.css rule set', function () {
  assert.ok(
    sharedChrome('\\.work-cta').test(creamCss),
    'landing.css must list html.is-light-home .work-cta, html.is-multiverse .work-cta'
  );
  assert.ok(
    sharedChrome('\\.landing-chrome').test(creamCss),
    'landing.css must list html.is-light-home .landing-chrome, html.is-multiverse .landing-chrome'
  );
  var desk = mediaBlocks(creamCss, 'min-width: 768px');
  assert.ok(desk.length, 'landing.css missing min-width 768px block');
  assert.ok(
    sharedChrome('\\.work-cta').test(desk) &&
      /translate3d\(\s*-50%\s*,\s*calc\(\s*\(var\(--rise,\s*1\)\s*-\s*1\)\s*\*\s*100svh\s*\)/.test(desk),
    'desktop shared .work-cta must use one --rise handle math for both worlds'
  );
  assert.ok(
    /html\.is-light-home\.is-curtain \.work-cta\s*,\s*html\.is-multiverse\.is-curtain \.work-cta[\s\S]{0,180}translate3d\(\s*-50%\s*,\s*36px/.test(creamCss),
    'curtain hide must keep My Work centered (-50%) so it does not jump on lift'
  );
  var creamMobile = mediaBlocks(creamCss, 'max-width: 767px');
  assert.ok(
    sharedChrome('\\.landing-chrome').test(creamMobile) &&
      /position:\s*absolute/.test(creamMobile.match(/html\.is-light-home \.landing-chrome[\s\S]{0,280}/)[0]),
    'shared mobile landing-chrome must sit on the first screen'
  );
  assert.ok(
    sharedChrome('\\.work-cta').test(creamMobile) &&
      /position:\s*relative/.test(creamMobile.match(/html\.is-light-home \.work-cta[\s\S]{0,420}/)[0]),
    'shared mobile .work-cta must drop position:fixed'
  );
});

check('Multiverse CSS does not re-specify My Work / chrome layout', function () {
  function isHandleRule(rule) {
    var sel = rule.split('{')[0];
    return sel.split(',').some(function (part) {
      var s = part.replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (/::/.test(s) || /\.work-cta__/.test(s)) return false;
      return /\.work-cta(?:\.[a-zA-Z0-9_-]+)*\s*$/.test(s);
    });
  }
  var workRules = mvCss.match(/html\.is-multiverse[^{}]*\.work-cta[^{]*\{[^}]*\}/g) || [];
  workRules.forEach(function (rule) {
    if (!isHandleRule(rule)) return;
    assert.ok(
      !/\bposition\s*:/.test(rule),
      'landing-multiverse.css .work-cta must not set position: ' + rule.slice(0, 120)
    );
    assert.ok(
      !/\btransform\s*:/.test(rule),
      'landing-multiverse.css .work-cta handle must not set transform: ' + rule.slice(0, 120)
    );
    assert.ok(
      !/--rise/.test(rule),
      'landing-multiverse.css .work-cta must not set --rise: ' + rule.slice(0, 120)
    );
  });
  assert.ok(
    !/html\.is-multiverse \.landing-chrome\s*\{/.test(mvCss),
    'landing-multiverse.css must not redefine .landing-chrome layout'
  );
  assert.ok(
    /html\.is-light-home \.home-tab\s*\{[^}]*display:\s*none/.test(creamCss),
    'cream must hide .home-tab so Go Home does not leak onto production dock'
  );
});

check('Multiverse My Work has comic / RGB skin; cream does not', function () {
  var mvBlock = mvCss.match(/html\.is-multiverse \.work-cta\s*\{[^}]+\}/);
  assert.ok(mvBlock, 'landing-multiverse.css must skin html.is-multiverse .work-cta');
  assert.ok(/border-radius:\s*0/.test(mvBlock[0]), 'Multiverse My Work must be square comic');
  assert.ok(
    /box-shadow:[\s\S]*cyan/.test(mvBlock[0]) && /box-shadow:[\s\S]*ink/.test(mvBlock[0]),
    'Multiverse My Work must use cyan + ink comic offset'
  );
  assert.ok(
    /html\.is-multiverse \.work-cta::before/.test(mvCss) &&
      /html\.is-multiverse \.work-cta::after/.test(mvCss),
    'Multiverse My Work must have RGB fringe plates'
  );
  assert.ok(
    /function burstWorkCta\(/.test(mvMotion) && /burstWorkCta\(reduceMotion/.test(mvLanding),
    'Multiverse hitch loop + hover must pulse My Work'
  );
  assert.ok(
    !/html\.is-light-home \.work-cta\s*\{[^}]*border-radius:\s*0/.test(creamCss),
    'cream landing.css must not square My Work'
  );
  assert.ok(
    /border-radius:\s*18px 18px 0 0/.test(creamCss),
    'shared landing.css must keep cream My Work as a rounded pull-tab'
  );
});

check('main landing loads shared landing.css then Multiverse skin', function () {
  assert.ok(
    /landing\.css\?v=aeo33/.test(index),
    'index.html must load shared landing.css'
  );
  assert.ok(
    /landing-multiverse\.css\?v=mv14/.test(index),
    'index.html must load Multiverse skin'
  );
});

check('project curtain name stays bottom-left in Multiverse', function () {
  assert.ok(
    /html\.is-multiverse \.study__veil\s*\{[\s\S]{0,280}align-items:\s*flex-end/.test(mvCss),
    'Multiverse study veil must align the name to the bottom'
  );
  assert.ok(
    /html\.is-multiverse \.study__veil\s*\{[\s\S]{0,280}justify-content:\s*flex-start/.test(mvCss),
    'Multiverse study veil must keep the name on the left, not centered like curtain__mark'
  );
  assert.ok(
    !/html\.is-multiverse \.study__veil[\s\S]{0,200}justify-content:\s*center/.test(mvCss),
    'Multiverse study veil must not center the project name'
  );
});

check('project open curtain uses the same IrisMotion hitch / letter-glitch as home', function () {
  assert.ok(
    /pulseStudyCurtain/.test(mvMotion),
    'iris-motion-multiverse.js must export pulseStudyCurtain'
  );
  assert.ok(
    /pulseStudyCurtain\(\s*['"]plate['"]\s*\)/.test(studyJs) ||
      /pulseStudyCurtain\([^)]*['"]plate['"]/.test(studyJs),
    'project-study.js must hitch the veil plate after it lands (not at wipe start)'
  );
  assert.ok(
    /pulseStudyCurtain\([^)]*['"]name['"]/.test(studyJs),
    'project-study.js must burst letter-glitch on study__curtain-name after paint'
  );
  assert.ok(
    !/is-study-wipe[\s\S]{0,180}hitchVeil/.test(mvLanding),
    'landing-multiverse.js must not hitch the project curtain on is-study-wipe start (veil still offscreen)'
  );
});

if (failed) {
  console.log('\n' + failed + ' failed, ' + passed + ' passed');
  process.exit(1);
}
console.log('\nall passed');
