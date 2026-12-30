#!/usr/bin/env node
'use strict';

/**
 * Reproducible production build for tanishqbafna.com.
 * Keeps all readable source files in public/ untouched and emits
 * deduplicated, bundled, minified outputs into dist/.
 *
 * Usage:
 *   node scripts/build.js
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');

function hashOf(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
}

function brSize(buf) {
  return zlib.brotliCompressSync(buf, {
    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 }
  }).length;
}

function fmt(bytes) {
  return (bytes / 1024).toFixed(1) + ' KB';
}

function copyDir(src, dest, skipRel) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    const rel = path.relative(SRC, s).replace(/\\/g, '/');
    if (skipRel && skipRel.has(rel)) continue;
    if (entry.isDirectory()) {
      copyDir(s, d, skipRel);
    } else if (entry.isFile()) {
      fs.copyFileSync(s, d);
    }
  }
}

/* Strip CSS comments safely without breaking strings */
function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function normWS(s) {
  return s.replace(/\s+/g, ' ').replace(/\s*([{}:;,>+~])\s*/g, '$1').trim();
}

/*
 * Parse CSS into a flat list of nodes preserving exact order:
 *   { type: 'rule', ctx, sel, body, raw }
 *   { type: 'at', raw }  (for @keyframes, @font-face, etc.)
 *   { type: 'block', header, children } (for @media, @supports)
 */
function parseCssBlocks(css) {
  const clean = stripComments(css);
  const root = [];
  let i = 0;

  function parseList(stopAtBrace) {
    const nodes = [];
    let buf = '';
    while (i < clean.length) {
      const ch = clean[i];
      if (ch === '{') {
        const header = buf.trim();
        buf = '';
        i++;
        if (/^@(media|supports|layer|container)\b/i.test(header)) {
          const children = parseList(true);
          nodes.push({ type: 'group', header, children });
        } else {
          // Consume until matching '}'
          let depth = 1;
          const start = i;
          while (i < clean.length && depth > 0) {
            if (clean[i] === '{') depth++;
            else if (clean[i] === '}') depth--;
            i++;
          }
          const body = clean.slice(start, i - 1);
          if (header.startsWith('@')) {
            nodes.push({ type: 'at', header, body, key: null });
          } else {
            nodes.push({ type: 'rule', header, body });
          }
        }
      } else if (ch === '}' && stopAtBrace) {
        i++;
        break;
      } else if (ch === ';' && !buf.trim().startsWith('@import') && !buf.trim().startsWith('@charset')) {
        buf += ch;
      } else if (ch === ';' && /^@(import|charset)\b/i.test(buf.trim())) {
        nodes.push({ type: 'stmt', raw: buf.trim() + ';' });
        buf = '';
        i++;
        continue;
      } else {
        buf += ch;
      }
      i++;
    }
    return nodes;
  }

  return parseList(false);
}

function collectEffectiveRules(nodes, ctx, map) {
  for (const n of nodes) {
    if (n.type === 'group') {
      collectEffectiveRules(n.children, ctx + '|' + normWS(n.header), map);
    } else if (n.type === 'rule') {
      const key = ctx + '>>' + normWS(n.header);
      map.set(key, normWS(n.body));
    }
  }
}

function emitDedupedAgainst(nodes, ctx, baseMap, stats) {
  let out = '';
  for (const n of nodes) {
    if (n.type === 'stmt') {
      out += n.raw + '\n';
    } else if (n.type === 'at') {
      out += n.header + '{' + n.body + '}\n';
    } else if (n.type === 'group') {
      const inner = emitDedupedAgainst(n.children, ctx + '|' + normWS(n.header), baseMap, stats);
      if (inner.trim()) {
        out += n.header + '{\n' + inner + '}\n';
      }
    } else if (n.type === 'rule') {
      const selNorm = normWS(n.header);
      const bodyNorm = normWS(n.body);
      const key = ctx + '>>' + selNorm;
      if (baseMap.has(key) && baseMap.get(key) === bodyNorm) {
        stats.dropped++;
        continue;
      }
      // Track that this rule now overrides baseMap for any subsequent identical rule
      stats.kept++;
      out += n.header + '{' + n.body + '}\n';
    }
  }
  return out;
}

/* Collapse exact duplicate rules where an identical rule appears again later in the same context */
function dedupeSelf(nodes, ctx, stats) {
  const seen = new Map();
  // First pass: find last index of each exact (ctx, sel, body)
  const items = [];
  function flatten(list, curCtx) {
    for (const n of list) {
      if (n.type === 'group') {
        flatten(n.children, curCtx + '|' + normWS(n.header));
      } else if (n.type === 'rule') {
        const key = curCtx + '>>' + normWS(n.header) + '||' + normWS(n.body);
        seen.set(key, (seen.get(key) || 0) + 1);
      }
    }
  }
  flatten(nodes, ctx);

  // Drop earlier exact duplicate ONLY if we track exact duplicates cleanly
  function emit(list, curCtx) {
    let out = '';
    for (const n of list) {
      if (n.type === 'stmt') out += n.raw + '\n';
      else if (n.type === 'at') out += n.header + '{' + n.body + '}\n';
      else if (n.type === 'group') {
        const inner = emit(n.children, curCtx + '|' + normWS(n.header));
        if (inner.trim()) out += n.header + '{\n' + inner + '}\n';
      } else if (n.type === 'rule') {
        const selNorm = normWS(n.header);
        const bodyNorm = normWS(n.body);
        const key = curCtx + '>>' + selNorm + '||' + bodyNorm;
        const left = seen.get(key) || 1;
        if (left > 1) {
          seen.set(key, left - 1);
          stats.dropped++;
          continue;
        }
        out += n.header + '{' + n.body + '}\n';
      }
    }
    return out;
  }
  return emit(nodes, ctx);
}

function minifyCss(cssText) {
  return esbuild.transformSync(cssText, {
    loader: 'css',
    minify: true,
    legalComments: 'none'
  }).code;
}

function minifyJs(jsText) {
  return esbuild.transformSync(jsText, {
    loader: 'js',
    minify: true,
    legalComments: 'none',
    target: 'es2019'
  }).code;
}

function writeHashed(dirRel, baseName, ext, content) {
  const buf = Buffer.from(content, 'utf8');
  const h = hashOf(buf);
  const fileName = `${baseName}.${h}.${ext}`;
  const fullPath = path.join(DIST, dirRel, fileName);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, buf);
  return { fileName, rel: `${dirRel}/${fileName}`, raw: buf.length, br: brSize(buf) };
}

function extractCssLinks(html) {
  const re = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](assets\/css\/[^"?]+)(?:\?[^"']*)?["'][^>]*\/?>/gi;
  return [...html.matchAll(re)].map(m => ({ tag: m[0], file: m[1] }));
}

function extractJsScripts(html) {
  const re = /<script\b[^>]*src=["'](assets\/(?:vendor|js)\/[^"?]+)(?:\?[^"']*)?["'][^>]*><\/script>/gi;
  return [...html.matchAll(re)].map(m => ({ tag: m[0], file: m[1] }));
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });

  // Copy everything except raw CSS/JS (we emit minified bundles in dist/assets/css and dist/assets/js)
  copyDir(SRC, DIST, new Set(['assets/css', 'assets/js', 'assets/vendor']));

  // Build landing.css & deduplicated landing-multiverse.css
  const landingRaw = fs.readFileSync(path.join(SRC, 'assets/css/landing.css'), 'utf8');
  const mvRaw = fs.readFileSync(path.join(SRC, 'assets/css/landing-multiverse.css'), 'utf8');
  const landingNodes = parseCssBlocks(landingRaw);
  const mvNodes = parseCssBlocks(mvRaw);
  const landingMap = new Map();
  collectEffectiveRules(landingNodes, '', landingMap);

  const mvStats = { dropped: 0, kept: 0 };
  const mvDeduped = emitDedupedAgainst(mvNodes, '', landingMap, mvStats);

  // Dedupe exact duplicate rules in sme-case.css
  const smeRaw = fs.readFileSync(path.join(SRC, 'assets/css/sme-case.css'), 'utf8');
  const smeStats = { dropped: 0 };
  const smeDeduped = dedupeSelf(parseCssBlocks(smeRaw), '', smeStats);

  function readCss(rel) {
    if (rel === 'assets/css/landing-multiverse.css') return mvDeduped;
    if (rel === 'assets/css/sme-case.css') return smeDeduped;
    return fs.readFileSync(path.join(SRC, rel), 'utf8');
  }

  // Minify landing.css and landing-multiverse.css separately so ?home=1 can still strip #mv-skin
  const landingOut = writeHashed('assets/css', 'landing', 'css', minifyCss(landingRaw));
  const mvOut = writeHashed('assets/css', 'mv', 'css', minifyCss(mvDeduped));

  // Build index.html
  const indexHtml = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  const indexCss = extractCssLinks(indexHtml);
  const indexAppCssFiles = indexCss
    .map(x => x.file)
    .filter(f => f !== 'assets/css/landing.css' && f !== 'assets/css/landing-multiverse.css');
  const indexAppCssRaw = indexAppCssFiles.map(readCss).join('\n');
  const indexAppCssOut = writeHashed('assets/css', 'home-app', 'css', minifyCss(indexAppCssRaw));

  // JS for index.html: vendor bundle + app bundle
  const indexJs = extractJsScripts(indexHtml);
  const vendorFiles = indexJs.map(x => x.file).filter(f => f.startsWith('assets/vendor/'));
  const appJsFiles = indexJs.map(x => x.file).filter(f => f.startsWith('assets/js/'));
  const vendorRaw = vendorFiles.map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n;\n');
  const vendorOut = writeHashed('assets/js', 'vendor', 'js', vendorRaw);
  const appJsRaw = appJsFiles.map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n;\n');
  const appJsOut = writeHashed('assets/js', 'home-app', 'js', minifyJs(appJsRaw));

  // Rewrite index.html
  let outIndex = indexHtml;
  // Replace landing & mv stylesheet links
  outIndex = outIndex.replace(
    /<link rel="stylesheet" href="assets\/css\/landing\.css\?[^"]*"\s*\/>/,
    `<link rel="stylesheet" href="${landingOut.rel}" />`
  );
  outIndex = outIndex.replace(
    /<link rel="stylesheet" id="mv-skin" href="assets\/css\/landing-multiverse\.css\?[^"]*"\s*\/>/,
    `<link rel="stylesheet" id="mv-skin" href="${mvOut.rel}" />`
  );
  // Replace remaining stylesheet links with single home-app CSS bundle
  let replacedAppCss = false;
  for (const item of indexCss) {
    if (item.file === 'assets/css/landing.css' || item.file === 'assets/css/landing-multiverse.css') continue;
    if (!replacedAppCss) {
      outIndex = outIndex.replace(item.tag, `<link rel="stylesheet" href="${indexAppCssOut.rel}" />`);
      replacedAppCss = true;
    } else {
      outIndex = outIndex.replace(item.tag + '\n', '').replace(item.tag, '');
    }
  }
  // Replace JS scripts with vendor + home-app bundles (both deferred in order)
  let firstJs = true;
  for (const item of indexJs) {
    if (firstJs) {
      outIndex = outIndex.replace(
        item.tag,
        `<script src="${vendorOut.rel}" defer></script>\n  <script src="${appJsOut.rel}" defer></script>`
      );
      firstJs = false;
    } else {
      outIndex = outIndex.replace(item.tag + '\n', '').replace(item.tag, '');
    }
  }
  // Clean up any blank lines from removed tags
  outIndex = outIndex.replace(/\n[ \t]*\n[ \t]*\n/g, '\n\n');
  fs.writeFileSync(path.join(DIST, 'index.html'), outIndex, 'utf8');

  // Build subpages (about.html, resume.html, contact.html, 404.html, scroll.html)
  const subpages = ['about.html', 'resume.html', 'contact.html', '404.html', 'scroll.html'];
  const pageBundleCache = new Map();
  for (const page of subpages) {
    const srcPath = path.join(SRC, page);
    if (!fs.existsSync(srcPath)) continue;
    let html = fs.readFileSync(srcPath, 'utf8');
    // Match both relative and root-relative CSS links (404.html uses /assets/...)
    const cssRe = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](\/?assets\/css\/[^"?]+)(?:\?[^"']*)?["'][^>]*\/?>/gi;
    const cssMatches = [...html.matchAll(cssRe)].map(m => ({ tag: m[0], href: m[1], file: m[1].replace(/^\//, ''), leadingSlash: m[1].startsWith('/') }));
    if (cssMatches.length) {
      const key = cssMatches.map(m => m.file).join('|');
      let out = pageBundleCache.get(key);
      if (!out) {
        const raw = cssMatches.map(m => readCss(m.file)).join('\n');
        const name = page.replace(/\.html$/i, '').replace(/\s+/g, '-').toLowerCase();
        out = writeHashed('assets/css', name, 'css', minifyCss(raw));
        pageBundleCache.set(key, out);
      }
      const prefix = cssMatches[0].leadingSlash ? '/' : '';
      let first = true;
      for (const m of cssMatches) {
        if (first) {
          html = html.replace(m.tag, `<link rel="stylesheet" href="${prefix}${out.rel}" />`);
          first = false;
        } else {
          html = html.replace(m.tag + '\n', '').replace(m.tag, '');
        }
      }
    }
    const jsRe = /<script\b[^>]*src=["'](\/?assets\/(?:vendor|js)\/[^"?]+)(?:\?[^"']*)?["'][^>]*><\/script>/gi;
    const jsMatches = [...html.matchAll(jsRe)].map(m => ({ tag: m[0], href: m[1], file: m[1].replace(/^\//, ''), leadingSlash: m[1].startsWith('/') }));
    if (jsMatches.length) {
      const key = 'JS:' + jsMatches.map(m => m.file).join('|');
      let out = pageBundleCache.get(key);
      if (!out) {
        const raw = jsMatches.map(m => fs.readFileSync(path.join(SRC, m.file), 'utf8')).join('\n;\n');
        const name = page.replace(/\.html$/i, '').replace(/\s+/g, '-').toLowerCase();
        out = writeHashed('assets/js', name, 'js', minifyJs(raw));
        pageBundleCache.set(key, out);
      }
      const prefix = jsMatches[0].leadingSlash ? '/' : '';
      let first = true;
      for (const m of jsMatches) {
        if (first) {
          html = html.replace(m.tag, `<script src="${prefix}${out.rel}" defer></script>`);
          first = false;
        } else {
          html = html.replace(m.tag + '\n', '').replace(m.tag, '');
        }
      }
    }
    fs.writeFileSync(path.join(DIST, page), html, 'utf8');
  }

  // Summary report
  const srcCssTotal = indexCss.reduce((a, x) => a + fs.readFileSync(path.join(SRC, x.file)).length, 0);
  const srcCssBrTotal = indexCss.reduce((a, x) => a + brSize(fs.readFileSync(path.join(SRC, x.file))), 0);
  const distCssTotal = landingOut.raw + mvOut.raw + indexAppCssOut.raw;
  const distCssBrTotal = landingOut.br + mvOut.br + indexAppCssOut.br;

  const srcJsTotal = indexJs.reduce((a, x) => a + fs.readFileSync(path.join(SRC, x.file)).length, 0);
  const srcJsBrTotal = indexJs.reduce((a, x) => a + brSize(fs.readFileSync(path.join(SRC, x.file))), 0);
  const distJsTotal = vendorOut.raw + appJsOut.raw;
  const distJsBrTotal = vendorOut.br + appJsOut.br;

  console.log('=== Build complete -> dist/ ===');
  console.log(`CSS dedup: dropped ${mvStats.dropped} identical rules from landing-multiverse.css (kept ${mvStats.kept})`);
  console.log(`CSS dedup: dropped ${smeStats.dropped} exact duplicate rules from sme-case.css`);
  console.log('');
  console.log(`index.html CSS: ${indexCss.length} files -> 3 files`);
  console.log(`  BEFORE: ${fmt(srcCssTotal)} raw / ${fmt(srcCssBrTotal)} br`);
  console.log(`  AFTER:  ${fmt(distCssTotal)} raw / ${fmt(distCssBrTotal)} br`);
  console.log(`    - ${landingOut.fileName}: ${fmt(landingOut.raw)} raw / ${fmt(landingOut.br)} br`);
  console.log(`    - ${mvOut.fileName}: ${fmt(mvOut.raw)} raw / ${fmt(mvOut.br)} br`);
  console.log(`    - ${indexAppCssOut.fileName}: ${fmt(indexAppCssOut.raw)} raw / ${fmt(indexAppCssOut.br)} br`);
  console.log('');
  console.log(`index.html JS: ${indexJs.length} files -> 2 files`);
  console.log(`  BEFORE: ${fmt(srcJsTotal)} raw / ${fmt(srcJsBrTotal)} br`);
  console.log(`  AFTER:  ${fmt(distJsTotal)} raw / ${fmt(distJsBrTotal)} br`);
  console.log(`    - ${vendorOut.fileName}: ${fmt(vendorOut.raw)} raw / ${fmt(vendorOut.br)} br`);
  console.log(`    - ${appJsOut.fileName}: ${fmt(appJsOut.raw)} raw / ${fmt(appJsOut.br)} br`);
}

build();
