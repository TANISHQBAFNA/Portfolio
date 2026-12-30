# SME Banking & Plootus.ai Case Study Audit Report

**Portfolio:** `tanishqbafna.com` (`portfolio-latest/public/`)  
**Date:** December 27, 2026

Your structure and comic-book pacing work, and the design system diagram (`ds-tokens.webp`), Maker/Checker approval flow, and 3-stage growth narrative are strong portfolio anchors. All code-side copy, pin, routing, timing, email, and resume PDF fixes are already shipped in `portfolio-latest/public/`. The remaining work sits in **5 exported Figma screenshots** and **3 missing case-study substance beats**.

## At a Glance

- **32** callout pins rewritten in `design-notes.js` to explain UX decisions instead of visible UI (**Done**)
- **5** routing, speed, email, and PDF fixes shipped (**Done**)
- **5** screenshot & token defects left to fix in Figma before re-export (**Open**)
- **3** case-study substance beats hiring managers expect: rejected option, role split, outcomes (**Open**)

## What Already Works Well

- **Comic-book pacing & voice:** The anthology structure, full-bleed UI crops, and plain-English rewrite give the site a memorable identity without pretentious jargon.
- **3-stage growth narrative:** Following Aisha from sole proprietor to a team of 25 clearly communicates how one banking app adapts without switching products.
- **Maker / checker approval flow:** Showing the invoice, approval trail, Slide to Approve, and 6-digit OTP frames real enterprise risk decisions rather than generic screens.
- **Token chain diagram (`ds-tokens.webp`):** Showing raw values → semantic meanings → component tokens → live UI anchors your systems thinking.

## 1. Highlighted Pins (Upgraded in `design-notes.js`)

The previous version of `design-notes.js` labeled obvious UI parts (asterisks, checkboxes, date chips). These replacements are now live:

| Screen | Previous weak pin | Why it fell flat | Updated decision-focused pin | Status |
|---|---|---|---|---|
| Home (`s04-grow-1-home-min`) | Only the active tab gets words | Read like a discoverability flaw without explaining the mobile width trade-off. | Active label fits 5 filters on one mobile row | Done |
| Home (`s04-grow-1-home-min`) | One balance first, biggest type / In and out, side by side | Stated obvious visual layout instead of why monthly charts were omitted. | Today’s balance leads so she skips statements / In vs. out pairs together for a quick net check | Done |
| Add New User (`s05-access-roles`) | Required fields carry an asterisk | Basic HTML form convention, not a portfolio-worthy UX call. | Required identity fields come before permissions | Done |
| Add New User (`s05-access-roles`) | Sign-in methods are checkboxes | Only named the widget type rather than why multi-select matters. | Multi-select lets approvers pair OTP with backup | Done |
| My Task (`s03-ch3-phone-mytask`) | Chips filter by request type / Requests grouped under date chips | Generic list anatomy; missed the press-and-hold batch-approval banner. | Filters separate payroll, bills, and transfers / Date groups help clear oldest requests first | Done* |
| Pending Approval (`s03-ch3-web-pending-approvals`) | Checkboxes pick several at once | Obvious UI without showing a bulk-action bar state. | Multi-select clears routine approvals in batch | Done |
| Bot Disclosure (`plootus/w3.webp`) | Disclosure line has its own field / Hint quotes the buyer’s question | Left side of the field was clipped behind yellow boxes; copy described trivia. | Full-width `focus` crops + Pulled out of the prompt so compliance isn’t buried / Shows the exact trigger so replies sound natural | Done |

*\*Optional upgrade on **My Task**: swap one pin directly onto the `"Press and hold to approve multiple payments"` banner and explain why long-press avoids accidental multi-select on mobile.*

**Strong existing pins kept untouched:**
- Low balance alert copy (`"Collections Account is at 300,000 AED, below your 500,000 AED level"`)
- Failed validation count (`"Total 45 Transactions • 3 Failed Validation"`)
- Slide to Approve + 6-digit OTP
- Payment details trail + invoice above buttons

## 2. Contradictions & Mock-Data Bugs in Exported Screenshots (Open)

Senior reviewers zoom into exported mockups. Every item below lives inside the WebP artwork itself and needs a Figma fix and re-export:

| Asset / screen | What the screenshot shows | Why reviewers catch it | Recommended Figma fix |
|---|---|---|---|
| Home & Cash Overview (`s04-grow-1-home-min`, `s03-ch1-web-dashboard`) | Sole proprietor shows `10,124,560.00 AED` on phone and `37,001,050.00 AED` on web, plus a `"Wealth Platinum"` card promo. | Contradicts a 1-person owner wondering if she can last until a client pays. | Use realistic Stage 01 numbers (`45,000–85,000 AED`) or relabel the persona stage to match mid-market volume. |
| Liquidity Breakdown (`s03-ch2-phone-liquidity`) | `7,106,211.00 AED` labeled `"Total Available Cash"` bundles Overdraft (`300,000`) and Credit Card Limit (`120,211`); visible cards sum to `4,540,422 AED`. | Directly contradicts the slide headline (`"Separate your cash from your overdraft"`) and leaves `~2.56M AED` unexplained. | Rename top metric to `"Total Liquidity (incl. Credit)"` and reconcile card totals (or add a scroll indicator / missing card). |
| Task, Dashboard & Approvals (`s03-ch3-phone-mytask`, `s03-ch1-web-dashboard`, `s03-ch3-web-pending-approvals`) | All 3 rows share `REF89237842387`. `Oliver Davis` is `DB`; 3 vendors share `LC`; `Larkfen` is `LP`; `Sandquill` is `DB`; `Inkmarsh` is `SB`. | Copy-paste mock data undermines attention to craft in a visual portfolio. | Give each row a unique reference ID and match every 2-letter monogram to the vendor/person name (`OD`, `TT`, `LA`, `QM`, `SG`, `IM`). |
| Design System Tokens (`ds-tokens.webp`) | Row 3 maps `success` → `text-success` → `toggle-on` (surface fill). Label reads `Favourite` (UK) while site uses US spelling. | Design-systems leads instantly flag a text token driving a toggle background fill. | Rename semantic token to `surface-success` (or `control-on`) and standardize spelling to `Favorite`. |
| Add New User (`s05-access-roles`) | Primary CTA button reads `"Continue to Functions"`. | `"Functions"` is internal banking jargon that clashes with the plain-English promise. | Change button copy to `"Continue to Permissions"` or `"Continue to Access"`. |

## 3. Missing Case-Study Substance (Open)

Right now the deck reads as a strong UI tour. Adding one compact slide or tight callout block for each of these closes the gap:

1. **Before / after or rejected option:** Show one annotated wireframe, dropped layout, or `"why we moved away from X"` to prove iteration.
2. **Exact role clarity:** Clarify what you owned on the banking screens vs. the design system — especially for `"56 coded components"` (whether you coded them, paired with engineers, or authored specs and tokens).
3. **Concrete outcomes:** If live metrics are confidential, close with verifiable delivery outcomes (handoff speed, component reuse across screens, stakeholder sign-off, or usability testing feedback) right before the Plootus.ai transition.

## Shipped Fixes Already Live in `portfolio-latest/public/`

- **Plootus bookmark routing (`assets/js/home.js`):** Removed mid-chapter `resume(k)` jumps from Contents, divider clicks, and deep links so chapters always open on the cover/divider; updated button labels to stop promising `"Resume at page X"`. Browser Back/Forward still restores your prior page.
- **Unified page-turn timing (`cover.css`, `work-book.js`, `home.js`):** Synced view transitions and book turns from `0.45s` to `0.4s` (and wheel lock from `550ms` to `480ms`) to match `sme-case.js`.
- **7–8 complexity card (`assets/js/sme-case.js`):** Replaced `"Out of scope"` with `"Larger MSME"` / `"Not in study"` and noted: `"Handled by our SME bank app as well as the corporate banking application, just not covered in this case study."`
- **Email & resume PDF consistency:** Replaced `tanishbafnaa@gmail.com` with `tanishkbafnaa@gmail.com` across `llms.txt`, `index.html`, `about.html`, `contact.html`, `scroll.html`, and `assets/js/sme-case.js` (11 occurrences), and updated both visible text and clickable links in `public/resume.pdf`.
- **Bot Disclosure Line & 32 pin callouts (`assets/js/design-notes.js`):** Added full-width `focus` crops to stop left-edge clipping behind yellow boxes and rewrote 32 weak pins across SME Banking and Plootus.ai.

## Recommended Fix Order

1. **P0 — Figma mock data:** Fix Stage 01 balances, Liquidity total/math, duplicate `REF89237842387`, mismatched initials (`DB`, `LC`, `LP`, `SB`), and `"Continue to Functions"` → `"Continue to Permissions"`; re-export WebP screens.
2. **P0 — `ds-tokens.webp`:** Change `text-success` → `toggle-on` to a surface/control token (e.g., `surface-success`) and standardize `Favourite` → `Favorite`.
3. **P1 — Outcomes closing beat (`sme-finish.js`):** Add one concise slide before the `Plootus.ai` transition covering one rejected option, exact role split on the 56 components, and concrete delivery or testing outcomes.
4. **P2 — My Task pin (`design-notes.js`):** Move one pin directly onto `"Press and hold to approve multiple payments"` and explain why long-press avoids accidental multi-select on mobile.
5. **P2 — Browser QA pass:** Hard refresh (`Cmd + Shift + R`) and check every bookmark, `0.4s` turn, Bot Disclosure close-up crop, and enlarged modal screenshot on desktop and mobile.
