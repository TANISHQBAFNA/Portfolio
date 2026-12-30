# Multiverse study design guidelines (`index-multiverse.html`)

**Status:** Experimental **duplicate** study only — not production.  
**Scope:** `index-multiverse.html`, `assets/css/landing-multiverse.css`, `assets/js/landing-multiverse.js`, `assets/js/iris-motion-multiverse.js`, multiverse img assets (`assets/img/multiverse-*.svg`).  
**Layout exception:** My Work, `landing-chrome`, edge-dock geometry, and `--rise` live in `landing.css` (dual `html.is-light-home` / `html.is-multiverse` selectors). Edit those there. Do **not** re-specify `position` / `transform` / `--rise` on `.work-cta` in this sheet.  
**Forbidden:** Copying Multiverse glitch into cream `iris-motion.js` / cream home classes. Do not load Multiverse IrisMotion on cream.

Also read [`guidelines-index.md`](./guidelines-index.md) so shared layout (hero words, teal accent, theme meaning, My Work) does not drift.

---

## Product intent

Same portfolio information architecture as cream home, with a comic **dimensional glitch** on type, web, and loaders. Ben-Day is content-tied and subtle — not a wallpaper, not a blast/starburst. Idle type is clean Latin; glitch is episodic.

---

**Case-study comic panels are intentionally loud**, by the owner's choice. The no-starburst and quiet-dot locks below are for the landing, curtains and chrome.

## Hard locks (do not change without a new lock)

0. **Never black** (owner's rule, 2026-12-24). Wherever black would go, use the very dark blue `#10112a`: grounds, type, comic ink, shadows. Hair and gadgets drawn in the comics use the next step up, `#1b1c39`. Laptop and phone frames too. The Plootus screenshots too: only their blacks are tinted, and the untouched originals are in `docs/plootus-originals/`. In its brand guide the labelled swatches keep their true colours. SME Banking screenshots are untouched. `scripts/check-multiverse-ux.js` fails if black comes back.
1. **Duplicate only.** Never merge multiverse effects into production cream home unless Tanishk explicitly ships that decision.
2. **Theme parity with `index.html`:**
   - Light / print = cream ground (not a dark plate pretending to be light)
   - Dark = night ink
   - Toggle labels/icons must not feel inverted vs production
3. **Hero shout parity:**
   - `I DESIGN` / `THOUGHTFUL` / `EXPERIENCES`
   - **`THOUGHTFUL` = teal `#00a0a0`** in light and dark (not cyan, not coffee ink fill)
   - `EXPERIENCES` = body ink
4. **No Ben-Day / halftone dots on any curtain** — home loader and project/study loaders. Solid plates only.
5. ~~**One glitch system for both loaders.**~~ *Lifted 2026-12-24: no glitch.* Project loader and main loader must share the same glitch language (RGB fringe, multilingual letter swaps, hitch). Do not ship a weaker/different project-only effect.
6. **No glitch on project / work-card titles.**
7. ~~**Background web ≈ cream home constellation**~~ *Lifted 2026-12-24: no web.* (not comic-ink restyle).
8. **No blast / starburst / explosion graphic.**
9. Softboard / hologram are dead for this study’s case chrome unless reopened.

---

## Glitch behavior (current lock)

### Idle
- Latin spelling restored (`data-latin` / aria).
- No permanent red/cyan fringe on type.

### Multilingual letter flash
- Scripts allowed: Devanagari, Cyrillic, Greek, Arabic (sparse), light CJK lookalikes.
- Unpredictable: random letter subset, mixed scripts, staggered delays, uneven hold; occasional double-flash.
- Always restore Latin after the burst.

### Cadence
- Landing **header / masthead** regular glitches: **~15 seconds** between hits (landing header only).
- Nav labels (Work / About / Resume) glitch on the same cadence, slightly offset.
- Web hitch uses the same cadence on its own clock (async from type).
- During web hitch, **threads and knots** both glitch (shear, dropout, RGB split).
- Small organic bursts elsewhere may still jitter; do not use ~10s for the landing header cadence.
- **Bigger slam ~every 30s** (light jitter ~28–34s) on logo / shout / nav targets.
- **Logo (“Tanishq Bafna”)** glitches on that ~30s pulse on **landing and portfolio/case pages** that share multiverse chrome.
- **Work section is an open comic** (owner's request and reference, 2026-12-24): one project per two-page spread. Left: a short title panel with no badge, then one story panel, where a character asks the question the case answers. Right: the product's real screens and nothing else. The yellow caption on the story panel carries the number: "Vol. 1 · Fintech". Markup: `folder-card.js`. Story art: `assets/img/comic/story-*.svg`, drawn without words; the words are HTML.
- **The case studies are printed on the same pages** (owner's request, 2026-12-24): picture on the left page, story in inked panels on the right, one spread per gesture, turned with `WorkBook.fold`. Chapter colour is only the ground behind the screens; the screens stay flat and clean. Copy panels: Problem, Decision (yellow), Trade-off, System. `cbx300-case.js` and `cbx300-case.css` serve all three cases.
- **One closing phrase: "Next issue"**, on every case and on the last page of every book. The series is Vol. 1 SME Banking, Vol. 2 Plootus.ai, Vol. 3 AI Workflow; never "Issue #01", which reads as a problem (owner, 2026-12-26). Add a case, and the footer joke (Vol. 4) moves up by one.
- **Mockups on My Work and the case covers are printed, not photographed** (owner's request, 2026-12-24): a real screen in an inked frame, a cyan plate out of line, a shadow made of dots, on a dotted ground (`.mock` in `card-art.css`). My Work shows a browser window, a phone and one enlarged part. Covers show the whole app, never only cropped widgets: the web screen behind, three full phone screens in front (`screen` and `phones` in the cover data). Dots go behind and around, never over the screen. Dot masks use `var(--dots-bl)` / `var(--dots-tr)`: Safari ignores a mask in a separate file when the site is opened from disk. Photo-style laptop and phone frames stay inside the case pages.
- **The home page is one comic book** (owner's requests, 2026-12-24; `home.js`, `cover.css`). A five second name intro (Tanishk Bafnaa corrected to Tanishq Bafna at the old opening's small size, with the role line and a Skip button; no plate, glitch or web, and the book fades in under it), then a **closed cover**: the name and the drawing. It opens to the first spread: the headline alone on the left, a **plain index** on the right (My Work, Resume, About, Contact with page numbers, no boxes). Then SME Banking, Plootus.ai, AI Workflow, then Resume, About and Contact as pages of the same book, with **bookmark tabs** on the edge (bottom on phones), the first of which goes back to the **Index**. On the home pages the people are **happy**, saying what the product does for them (owner's request, 2026-12-24); worried faces belong only to the problem pages inside a case. No top nav and no My Work tab. The cover carries the role line under the name ("Product & UX Designer · Mumbai", "Banking · AI products · Design systems"); the index spread stays headline and index only. On wide screens the theme button is the top item of the bookmark strip, so the book has the same margin top and bottom; on narrow screens it stays beside the tabs under the page.
  The words of the last three live in `resume.html`, `about.html` and `contact.html`: edit those, then run `node scripts/build-book.js` (the checks fail if the home pages are stale).
- **No web and no glitch anywhere in the comic** (owner's request, 2026-12-24: "we are now fully comic book aesthetic"). This lifts hard locks 5 (one glitch system for the loaders) and 7 (background web). `landing-multiverse.js` and `iris-motion-multiverse.js` are no longer loaded; the cream home (`?home=1`) is unchanged.
- **"Next issue" is one curtain** (2026-12-24): the old name wipes off, the next one writes on, and the curtain lifts on the next case. My Work never shows in between (`covered` in `project-study.js`).
- **One yellow "Meanwhile…" caption per case**, at its biggest turn. Never a second one.
- **One cameo of the designer per case** (`cameo: 'me'` on a scene, art in `me*.svg`): a small inset in the title panel of the page that says what the designer did. Tear and dots only touch drawn pictures, never real screens or the Problem, Decision, Trade-off panels.
- **The first visit is a 5 second cut** (owner's request, 2026-12-24): name, 0.9s glitch, the three spellings, home. Skip shows from 0.4s. The original 11.5s film only plays with `?replay=1`.
- **Repeat visits keep a glitch at the start** (owner's request, 2026-12-24): the short intro breaks the screen for 0.9s, cut from the full intro's glitch, then tells the name story quicker: Tanishk Bafnaa, Tanish Bafna, Tanishq Bafna, then home. About 4.6s in all, and any key, click or scroll skips it. The cream home stays calm (1.9s, no glitch, no spellings).
- **Backwards, the pages turn first** (owner's report, 2026-12-24): My Work goes one step per scroll, like the cases: home, the curtain, SME Banking, Plootus, AI Workflow, and the same way back. So every page turns before the curtain moves, and the curtain never stops halfway. Wheel, trackpad and keys use `move` in `work-book.js`; on touch screens the browser scrolls and `hold` keeps the section up until the first page is back.
- **No row under the comic** (owner's request, 2026-12-24): the spread fills the screen (`--edge` is just room for the colour plates; keep it equal in `card-art.css` and `pages.css`). Scroll, arrow keys, swipe or the bottom-right corner turn the page. The corner lifts once on arrival. The list of projects only appears for keyboard focus.
- **About, Resume and Contact are one comic book each** (owner's request, 2026-12-24): scroll, arrow keys, swipe or the corner turn the pages, with the My Work paper, page turn and slip (`work-book.js` with `plain: true`). The bar on top is the case study's: Close (Esc works too), the page's name, the page count. Close goes home without the opening film (`index.html#home`). `pages.js` lays the panels into pages that fit the screen, so add or edit panels in `[data-flow]` and never place them by hand; `data-open="spread"` or `"leaf"` asks for a fresh page. The last panel links to the other pages, because the bar has no menu. 404 is a single page with the same bar.
- **One curtain between pages**: a plain plate drops, the page's name writes in bottom left, glitches, and flies to its place in the header. No dots on it. "Work" from another page opens My Work directly, without the intro. Reduced motion and no JavaScript get plain links and nothing covered.
- **My Work** uses the same comic dock language as Go Home / theme tabs / project cards: square ink edge, cyan offset, episodic RGB plates + letter hitch. Idle fill stays teal with a cream label. Do **not** set `position` / `transform` / `--rise` on `.work-cta` here.

### Intensity
- Keep the study readable; prefer slightly soft over seizure slam.
- Reduce intensity only by dialing fringe/swap aggression — do not remove the system.

### Main brand loader timing
- Whole main loader ~**10 seconds** before lift/fly-in completes.
- Curtain name cycles these **exact Latin forms**, **3.0 seconds each**:
  1. `Tanishk Bafnaa`
  2. `Tanish Bafna`
  3. `Tanishq Bafna`
- Then settle to full brand `Tanishq Bafna` for masthead fly-in.
- Multilingual RGB hitch may play *on* those strings; it must not replace this sequence.
- Project loader that shows the same brand mark uses the **same** sequence, gaps, and glitch system.

---

## Files & cache

- Always bump `?v=mvN` on multiverse CSS/JS when shipping a study pass.
- Prefer shared helpers so home curtain and project veil cannot drift.

---

## Cursor rules for this surface

1. **Read this file + `guidelines-index.md` before editing** multiverse files.
2. Touch Scope files for glitch/skin. Chrome layout (My Work / `landing-chrome` / `--rise`) is edited in `landing.css`.
3. After any glitch change, verify:
   - Home loader and project loader look like the same system
   - `THOUGHTFUL` still `#00a0a0`
   - Curtains have **no** dots
   - Light mode is real cream
   - Project titles do not glitch
4. If a request would break a hard lock, **stop and ask** rather than “improving” past the lock.

---

## Relationship to cream home

Multiverse is a **glitch skin** on the same IA and the same chrome layout. Shared copy, teal accent, theme meaning, web behavior, **My Work**, **dock**, and **`--rise`** come from cream home (`landing.css`). Glitch, multilingual flashes, comic print on type/cards, and Multiverse particles are this sheet + IrisMotion only.

Same control = same code. If My Work floats over `THOUGHTFUL`, a Multiverse layout fork is the bug — delete it, do not patch a second transform.

Both worlds load `landing.css`. This file stacks after it as skin. Phase B (later): collapse remaining duplicated layout in this file toward glitch-only overrides.
