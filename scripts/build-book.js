#!/usr/bin/env node
'use strict';

/**
 * The home comic holds About and Resume as chapters. Their words live in about.html and resume.html;
 * this copies them into the home page. Run it after editing either:
 *   node scripts/build-book.js          write
 *   node scripts/build-book.js --check  fail if the home pages are out of date
 */
var fs = require('fs');
var path = require('path');

var ROOT = path.resolve(__dirname, '../public');
function read(name) { return fs.readFileSync(path.join(ROOT, name), 'utf8'); }

function chapter(name) {
  var html = read(name + '.html');
  var from = html.indexOf('<article class="folder-slot">');
  var to = html.indexOf('</main>', from);
  if (from < 0 || to < 0 || html.indexOf('data-flow>', from) < 0) throw new Error(name + '.html: no book found');
  var book = html.slice(from, to).replace(/\s*<\/div>\s*$/, '');   // the end of rail__track
  return book
    .replace('<article class="folder-slot">', '<li class="folder-slot chapter is-' + name + '" data-chapter="' + name + '">')
    .replace(/<\/article>(\s*<div class="leaf-flow" data-flow>)/, '</li>$1')
    .replace('<div class="leaf-flow" data-flow>', '<div class="leaf-flow" data-flow="' + name + '">')
    .replace(/\s*<nav class="frame is-end"[\s\S]*?<\/nav>/, '')   // turning the page is the next issue
    .replace(/ fetchpriority="high"/g, '')                             // the cover's picture comes first
    .replace(/<(\/?)h1\b/g, '<$1h2')                                  // the home page keeps one h1
    .replace(/ id="/g, ' id="' + name + '-');                        // "work" is already the home section
}

var block = '<!-- book:chapters (scripts/build-book.js, from about.html, resume.html: edit those) -->\n' +
  '  <template id="home-chapters">\n      ' + ['about', 'resume'].map(chapter).join('\n      ') + '\n  </template>\n  <!-- /book:chapters -->';

var stale = [];
['index.html'].forEach(function (name) {
  var page = read(name);
  var next = page.replace(/<!-- book:chapters[\s\S]*<!-- \/book:chapters -->/, function () { return block; });
  if (next.indexOf(block) < 0) throw new Error(name + ': no book:chapters markers');
  if (next === page) return;
  if (process.argv.indexOf('--check') >= 0) stale.push(name);
  else fs.writeFileSync(path.join(ROOT, name), next);
});

if (stale.length) { console.error(stale.join(', ') + ' out of date: run node scripts/build-book.js'); process.exit(1); }
console.log('book chapters ' + (process.argv.indexOf('--check') >= 0 ? 'up to date' : 'written'));
