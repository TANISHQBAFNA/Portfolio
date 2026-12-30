# Brief: case studies scroll again, book stays as the front door

Draft, 26 December 2026. Nothing has been changed on the site yet.

## Why

Reading is interrupted. Each page turn takes 0.95 s (`TURN` in `assets/js/sme-case.js`), and
wheel, key and touch input are blocked while it runs.

## Goal

SME Banking, Plootus.ai and AI Workflow read as ordinary smooth scrolling pages. The cover and
contents stay a comic book (default choice; see "Open question").

## Where the code stands

- There is no old scroll version to restore. The 24 December backup is also a page-turning book.
- `assets/js/case-scroll-kit.js` (852 lines) is loaded but nothing calls it. Do not assume it works.
- `assets/js/iris-motion-multiverse.js` holds the glitch and transition effects, not a scroll flow.
- All three case studies run through `window.SmeCase` (`sme-case.js`), so one change covers them.
  The words and images stay where they are.

## Scroll behaviour

- Native scrolling. No `preventDefault` on wheel or touch, no input lock, no forced one-section jumps.
- Wide screens: the UI panel is `position: sticky` on the left, the story scrolls on the right.
  When a new story block reaches the middle of the screen (`IntersectionObserver`), the panel
  changes with a short slide or clip, about 0.3 s, without blocking the scroll.
- Narrow screens: one column, panel above its story.
- `prefers-reduced-motion`: panels swap with no movement.
- Address, Back button and side bookmarks keep working.

The Infoviz brief in `PROMPT.md` moves one section per gesture and locks input while it glides.
Take its two-column layout, not its lock.

## Keep

- Comic palette, navy (never black), ink borders, halftone accents, Lilita One headings.
- Plain-English copy exactly as written, and the Problem / Decision / Trade-off boxes.
- Full-bleed cropped UI panels with pins and Enlarge. No device frames.
- Full-width breaks for maps and journeys (the old centerfolds).
- The banking scale as it is now: 1–2, 3–4, 5–6, 7–8, 9–10, with Retail 1–4, SME 3–8,
  Corporate 7–10. The pasted advice says 0–3 / 3–7 / 8–10; that is not what the page says.

## Drop, inside case studies only

- Page turns, the fold shadow, the centre dip and seam notches (`spine-dip.js`), stacked page edges.
- Any glitch or noise on top of screenshots or body text.

## Three moments of motion

1. Entrance: one glitch reveal on the name and headline, then stillness.
2. Scrolling: panels slide or clip into place beside the copy.
3. Changing project: one quick glitch wipe.

## Order of work

1. Build SME Banking first, behind `?scroll=1`, so the book stays as it is for comparison.
2. Compare both on a laptop and a phone.
3. If scrolling wins, move Plootus.ai and AI Workflow over and delete the unused turn code.

## Done when

- A trackpad flick scrolls the page normally at every point.
- All copy and images from the book appear, in the same order.
- Light and dark both work, on wide and narrow screens, with no console errors.

## Open question

Do the cover and contents stay a book? Keeping them gives a memorable entrance. Dropping them
removes one metaphor but is a much larger change.

## Cheaper thing to try first

Shorten `TURN` from 0.95 to about 0.4 s and queue input during a turn instead of ignoring it.
It is a small edit, and it shows whether the trouble is the turn's speed or the book itself.
