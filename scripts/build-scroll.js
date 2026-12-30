#!/usr/bin/env node
'use strict';

/**
 * scroll.html is the whole portfolio as one scrolling page, to compare with the book. The case studies are
 * built in the browser from the same scripts as the book's. The cover, contents and back cover are copied
 * from index.html, so run this after editing those:
 *   node scripts/build-scroll.js          write
 *   node scripts/build-scroll.js --check  fail if scroll.html is out of date
 */
var fs = require('fs');
var path = require('path');

var ROOT = path.resolve(__dirname, '../public');
var home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

/* The <div> that opens with this tag, through its own closing tag. */
function block(open) {
  var from = home.indexOf(open);
  if (from < 0) throw new Error('index.html: not found: ' + open);
  var tags = /<(\/?)div\b/g, depth = 0, hit;
  tags.lastIndex = from;
  while ((hit = tags.exec(home))) {
    depth += hit[1] ? -1 : 1;
    if (!depth) return home.slice(from, home.indexOf('>', hit.index) + 1);
  }
  throw new Error('index.html: never closed: ' + open);
}
function version(file) {
  var hit = home.match(new RegExp(file.replace(/\./g, '\\.') + '(\\?v=[\\w]+)?'));
  return hit ? hit[0] : file;
}

var cover = block('<div class="book-cover__front">')
  .replace(/<button class="book-cover__open"[^>]*>[\s\S]*?<\/button>/, '<a class="book-cover__open" href="#contents">Start reading ↓</a>');
/* In the book, home.js moves the opening headline onto the contents page. */
var headline = home.match(/<h1 class="hero__heading[^"]*" id="hero-heading">[\s\S]*?<\/h1>/);
if (!headline) throw new Error('index.html: no hero headline');
var contents = block('<div class="comic-page is-index">')
  .replace(/<img data-src=/g, '<img src=')   // home.js loads these late in the book; nothing does here
  .replace('<p class="toc__lede">', function () { return '<div class="hero__type">' + headline[0].replace(' reveal', '').replace(' id="hero-heading"', '') + '</div>\n          <p class="toc__lede">'; });
var back = block('<div class="comic-page is-backcover">')
  .replace(/href="(about|resume)\.html"/g, 'href="$1.html?scroll=1"');

var css = ['sme-case.css', 'card-art.css', 'cover.css', 'dark-book.css'].map(function (f) {
  return '  <link rel="stylesheet" href="' + version('assets/css/' + f) + '" />';
}).join('\n');
var js = ['sme-comic.js', 'design-notes.js', 'sme-case.js', 'sme-answers.js', 'sme-finish.js', 'case-book-plootus.js', 'case-book-aiworkflow.js'].map(function (f) {
  return '  <script src="' + version('assets/js/' + f) + '"></script>';
}).join('\n');

var page = `<!DOCTYPE html>
<!-- Made by scripts/build-scroll.js: do not edit. -->
<html lang="en" class="is-multiverse is-dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="robots" content="noindex" />
  <title>Tanishq Bafna, scrolling version</title>
  <script>
    try { if (localStorage.getItem('tb-theme') === 'light') document.documentElement.classList.replace('is-dark', 'is-print'); } catch (e) { }
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&amp;family=Outfit:wght@300;400;500;600;700&amp;family=Comic+Neue:wght@700&amp;display=swap" />
${css}
  <link rel="stylesheet" href="assets/css/scroll.css?v=7" />
  <link rel="stylesheet" href="${version('assets/css/eggs.css')}" />
  <style>html { font-synthesis: style small-caps; }</style>
</head>
<body class="sc">
  <header class="sc-bar">
    <a class="sc-bar__name" href="#top">Tanishq Bafna</a>
    <nav aria-label="Sections">
      <a href="#contents">Contents</a>
      <a href="#sme">SME</a>
      <a href="#plootus">Plootus</a>
      <a href="#ai">AI</a>
      <a href="#about">About</a>
    </nav>
    <a class="sc-bar__other" href="index.html">Book</a>
    <button class="sc-bar__theme" type="button" aria-label="Light or dark">◐</button>
  </header>

  <main>
    <section class="sc-hero" id="top">
      <div class="book-cover">
        ${cover}
      </div>
    </section>

    <section class="sc-page" id="contents">
      ${contents}
    </section>

    <section class="sc-case" id="sme" data-book="sme" aria-label="SME Banking"></section>
    <section class="sc-case" id="plootus" data-book="plootus" aria-label="Plootus.ai"></section>
    <section class="sc-case" id="ai" data-book="aiworkflow" aria-label="AI Workflow"></section>

    <section class="sc-page" id="about">
      ${back}
    </section>
  </main>

  <dialog class="sc-zoom" aria-label="Enlarged screen"><button type="button">Close</button><img alt="" /></dialog>

${js}
  <script src="assets/js/scroll.js?v=3"></script>
  <script src="${version('assets/js/eggs.js')}"></script>
</body>
</html>
`;

var out = path.join(ROOT, 'scroll.html');
if (process.argv.indexOf('--check') >= 0) {
  if (!fs.existsSync(out) || fs.readFileSync(out, 'utf8') !== page) { console.error('scroll.html out of date: run node scripts/build-scroll.js'); process.exit(1); }
  console.log('scroll.html up to date');
} else {
  fs.writeFileSync(out, page);
  console.log('scroll.html written');
}
