# Portfolio review, 25 Dec 2026

Scope: `public/` served locally, plus the live domain and the external links. Window sizes from 375×553 to 1920×1080, both themes, phone and tablet, upright and sideways. Every home page of the book, all 54 case study pages, a 200% zoom pass, a page walk in Safari's and Firefox's engines, every Enlarge view, the About, Resume, Contact and 404 pages, the PDF and the image files. Every distinct painted frame of each transition in Chrome (near-identical ones dropped), at normal speed and with the processor slowed four times. An iPhone 17e simulator for Safari. Two fresh reviewers read the words and images without my opinions. The audit was made with nothing changed; the fixes listed next came after it.

## Verdict

The identity clears the bar. The work of persuading a hiring manager does not yet. It is memorable and well made, but these would hurt you: a confidential screen inside a shipped file, resume links that will break when you deploy, banking sample data that contradicts its own story, case study text hidden below the fold on a phone, a headline printed over the index on small sideways screens, screens too small to read, no context or result for any case, and a resume with avoidable doubts in it.

**Your domain still shows the 2024 site** (`tanishqbafna.com`, "Copyright © 2024"). None of this work is visible to anyone yet. Do fixes 1 and 2 before you deploy.

## Fixed after the audit (same day, not deployed)

The sections below "Fix first" describe the site as audited. Since then:

| Fix | Result, checked locally |
|---|---|
| Hidden bank screen in `frame-iphone.png` | Gone. The frame looks identical and is 46 KB instead of 608 KB |
| Old-site links, including the three in the resume PDF | Redirect to home (`firebase.json`). **Check after deploy**, this cannot be tested locally |
| Case pages with Safari's bars showing (390×664) | No page needs a second swipe (30 did). Seen in the iPhone simulator too. On an iPhone SE size, 14 SME pages still scroll, by 41 px at most |
| Headline over the Index | Fixed at 667×375, 740×360 and 735×435. The waiting page no longer shows underneath |
| End of each case | "Email me" and "Resume (PDF)" added under "Next issue" |
| Speech bubble replaying, cream flash before the intro | Both gone |
| Screen readers | Covered pages are hidden from them; page turns are announced with the page name |
| Enlarge | Every screen opens fitted, then "Zoom in" (or a click) shows it close up |
| Wait into and out of a case | Curtain shortened: opening 5.2 s → about 2 s, closing 3.4 s → about 1.4 s. To undo: `OPEN_MS`, `CLOSE_MS`, `HOLD_MS` in `project-study.js` |
| Copy | Removed "Multidimensional Intelligence Layer" and "examples, not a closed lane"; "a plugin Tanishq built" is now "I built"; the Plootus funnel line now leads into the next page |
| Smaller faults | Teal headline passes contrast; sound words no longer cover button labels; the 404 shows at once; `index.html#work` opens My Work in Safari (it never did) |
| Short phones | The four fact cards and speech bubbles on Resume, About and Contact went from about 5 px to readable |
| Plootus page 7 | The setup field sits below the two characters, not over them |
| Without JavaScript | The home page shows its words and links, not a blank sheet |
| Turning back | The speech bubble no longer blinks out; laptop screens cross-fade in 0.3 s, not 0.9 |
| Screen reader landmarks | The home page has a `main` region. Its repeated headings were already hidden from readers |
| `llms.txt` | Private note removed |
| Browser Back and section links | Back steps through Index, My Work, Resume, About and Contact, then leaves. `#resume`, `#about` and `#contact` can be shared, and a reload keeps your place |
| Phones held sideways | On 844×390 and 932×430 screens no case page scrolls, down to 340 px of visible height. With Safari's tab bar showing (about 280 px), 16 SME pages scroll by up to 38 px and one page in each other case by up to 48 px. On an iPhone SE sideways (667×375), 20 SME pages and 5 others still scroll, by up to 38 px. The case cover no longer overlaps itself |
| Image weight | 22 screenshots converted to WebP: SME case 11.5 → 3.7 MB, home 2.8 → 1.7 MB |

A copy of the site from before all changes is in `docs/backup-2026-12-25/` (`-b/` and `-c/` hold the states between rounds). It still holds the old frame image, so never publish anything from `docs/`.

**Also done:** no case page scrolls at 375×553 (14 did), and four orphaned files moved from the site to `docs/unused/`. Two earlier findings were wrong: the cover swing does not clip the headline in the current build, and the back of a turning page on a phone is your halftone paper, not a blank.

**Still open:** a phone held sideways at 667×375, or with Safari's tab bar showing, still scrolls a little on many SME pages. The old `?home=1` design and its images are still shipped.

**Left as they were, on purpose:** the 5-second intro, the sound words and the whole-spread click are your design. Sample data, resume wording and metrics need your facts. Screens are still small on the page itself (Zoom in now shows them); cropping them is a choice for you.

## The case books now (re-checked after the last rebuild)

All 55 case pages were screenshotted again at laptop size, and the changed pages at phone sizes. The home book and page-turn speed were re-run afterwards (next section). Internal links and asset paths were re-checked: none broken (the #home links are handled by script). External links (Behance, GitHub, LinkedIn) were not opened.

Left pages now follow your W1 to W4 wireframes. Departures: the Plootus funnel is three stacked strips, and slide-to-approve and growth are centerfolds. Earlier states: `docs/backup-2026-12-25-f/` to `-i/`.

Still wrong, most damaging first:

| Where | Problem | Fix |
|---|---|---|
| SME 13, 16, 20; Plootus 5, 9 | Screen text still small without Enlarge | SME 20 is a tall diagram in a wide panel: show three of its five rows larger, or keep all five |
| SME 1, Plootus 1 | "since Jan 2026" and "2025 to now" read as two current jobs | Goes with the resume decision (#4) |
| AI 9, 11, 14 | "A person approves" is made three times | Keep it on 9 and 14 |
| SME 21, 22 | Both open on the same Controls picture | Give 21 a different crop, or merge |
| Plootus 5 | Messages and Knowledge look empty: faint placeholder UI | Recapture with filled fields |
| SME 24, Plootus 16, AI 15 | Closing jokes in faint small grey | Cut them (already on the cut list) |
| SME 22 | The dark-theme screen is charcoal, not your navy | Your call: it is the product's theme |

Fixed after your note on SME 6: page turns into centerfolds showed no new left page, the fold shadow was hidden under the panels, and small phones pushed centerfolds down. SME 6 is now a comparison table; its rows are general banking knowledge for you to check (backup: `docs/backup-2026-12-25-k/`).

Second round of your notes: SME 6 is back to the three level blocks with more text; "Meanwhile" and "This story" are gone; every screen panel now fills its frame (no dotted padding, inner card or pink outline). SME 9, 11 and 18 became full-width strips, and SME 7 Earnings and Spendings are re-centred cuts of the real screen (`s04-cash-*.webp`). Backup: `docs/backup-2026-12-25-l/`.

Found and fixed in this pass: on phones, the Bot Disclosure field on Plootus 7 had shrunk to an empty box. Also fixed: "Behance" crossing its tile on Contact, and the robot's missing antenna stem on AI 9 (backup: `docs/backup-2026-12-25-j/`).

## Home book and page turns (re-run after the rebuild)

All home pages at laptop size (17) and phone size (32). No console errors.

Page turns, pre-rebuild copy against now, 10 SME and 9 Plootus turns each: no real change. Chrome slowed four times showed 0 to 2 slow frames in about 700 to 780; Safari's engine 2 to 6. No stalls, worst frame 50 ms. This is a headless test, not a real phone.

New since the audit (the older home findings below still stand):

| Where | Problem | Fix |
|---|---|---|
| Resume, About, case covers | Three date styles: "06/2025 - Present", "Jun 2025 to now", "since Jan 2026" | Use one |
| Resume, laptop | Most panels are half empty under the text, and "continued" phone pages more so | Goes with cutting the resume to one spread |

## Fix first, in order

"Me" = I can do it here. "You" = needs your facts, your accounts or a re-export from Figma.

| # | Fix | Who / status |
|---|-----|-----|
| 1 | Remove the hidden bank screen from `frame-iphone.png` | Done |
| 2 | Keep the resume PDF's links working after deploy | Done: redirect to home |
| 3 | One believable set of sample data for SME Banking, then re-export | You (Figma) |
| 4 | Resume: PDF and site agree, two "full-time" jobs explained, weak metrics cut | You decide, me edit |
| 5 | Fit case study pages on a real phone screen, upright and sideways | Done |
| 6 | Stop the headline printing over the Index (200% zoom, small phones sideways) | Done |
| 7 | Make screens readable: crop to the part that matters, fit Enlarge to the window | Done, except the pages in the table above |
| 8 | One context page per case: team, your part, constraint, status, what you learned | You give facts, me build |
| 9 | Give the end of each case a next step: email and resume beside "Next issue" | Done |
| 10 | Shorten the curtain into and out of a case; stop the cream flash and the pop-in replay | Done |
| 11 | Lead with your best line and get to the work faster | Me |
| 12 | Make browser Back and section links work | Done |
| 13 | Screen readers: hide covered pages, announce page turns | Done |
| 14 | Cut the repeats and filler (list below) | Partly done |
| 15 | Cut image weight | Done |
| 16 | Update Behance and GitHub, which the site sends people to | You |

## 1. Trust and confidentiality

**A full product screen is hidden in `public/assets/img/sme/frame-iphone.png`.** It looks like an empty phone frame, but the fully transparent pixels still hold a home screen with real bank logos, a real company name and utility names. Anyone can download the file and drop the transparency. It was not found in the other images. The live domain does not serve this file today, so it has not leaked from there.

Smaller leaks:
- CSS classes still start with `cbx-`, visible in view-source.
- `llms.txt` is public and contains notes to yourself ("Do not treat analytics, GTM, or Search Console as proof...").
- `resume.pdf` names your employer's platform ("eMACH.ai"), which the site never does. It also prints your phone number. Both may be what you want; decide on purpose.

## 2. Links that break or mislead

- **The PDF links "Daughters App", "Fruitful" and "CX Studios" to `/Daughters.html`, `/Fruitful.html` and `/CXStudios.html`.** Those pages exist only on the old site. The new build has neither them nor redirects, so all three go to the 404 page once you deploy. Either keep the three pages, redirect them, or remove the links from the PDF.
- The old site's other addresses (its case pages, FAQ and testimonials) will stop working too. Redirect them to the home page.
- **Behance** says "Blacksburg, VA, USA" and shows Daughters App and student work. A recruiter who clicks from a Mumbai banking portfolio meets an older you.
- **GitHub** profile says "Mumbai, Inida".
- LinkedIn answers with a sign-in wall, so I could not see your profile as a visitor.

## 3. SME Banking data breaks its own story

A banking hiring manager will zoom in.
- "Year one. Just her. Can I last until the client pays?" shows 10,124,560 AED available.
- The same company has 37,001,050 on the web overview and 7,106,211 on Liquidity.
- The freelancer's web view has 13 current accounts.
- The team is 25, the salary run has 45 transactions.
- Three transactions share the reference REF89237842387.
- Current account: 2,400,211 on one screen, 106,211 on the next.
- Oliver Davis is a domestic AED payee on one screen and an international EUR payee on another.
- The web approval queue is dated 2 Dec 2026 and waits on 2 items; the phone queue is dated March and April 2026 and lists more, with different amounts.
- Payees include Ross Geller, Sarah Connor and Mike Myers.
- "You will be setting an automatic recurring payments."
- A 6-digit code is typed on a QWERTY keyboard.
- "See who has it before you sign" shows a screen scrolled past the payee and amount, with loan ads in the right third.
- "Lisa Charlie" is your stand-in bank wordmark but reads as a person, beside "Good morning, Aisha".

Plootus: "$-60K" remaining; a $2.92M target over six $500K quotas; a guide that says "Pure Black #000000" is the background while every screen is navy (and you never use black).

## 4. Resume

- Intellect (from 06/2025, full-time) and Zoos (from 03/2025, "Full-time Freelance" in the PDF) run at once. A recruiter, or your employer, can read that as two full-time jobs.
- The PDF lists only wholesale banking. SME Banking, your lead case, and the AI plugin are missing.
- "15% increase in user insights" means nothing. "2x engagement" and "25%" from contracts of two to four months invite questions you must be able to answer. Keep only those with a baseline and your share.
- Summary is filler: "a knack for blending innovation, functionality and aesthetics", "able to work independently".
- Degrees have no years. Years of experience and the role you want next appear nowhere.
- "Figma" is listed twice; about 40 skills bury the few that matter. The children's counselling entry does not help a design application.
- "SMEs" in the PDF means subject-matter experts, beside SME Banking. Spell it out.
- PDF typos: "Banking(Wholesale", "(02/2021" (no closing bracket), "Co-Architected", "Fulltime".

## 5. Case studies, as senior-level evidence

**What works:** the Problem, Decision, Trade-off rhythm. Overdraft versus own money, slide plus code to approve, and per-user caps are real product thinking. "I claim no results here. I would first measure finished setups" and "No effect is measured" are rare and credible.

**What is missing, all three:** team size and who did what, constraints, any research (is Aisha real or illustrative?), whether it shipped, and what you learned.

- **SME (23 pages, about 7 minutes):** ownership is one line on page 18. Too long. Pages 20 and 21 open on the same image.
- **Plootus (16 pages):** several trade-offs read as defects you left in ("It never asks about safety", "nothing forces a team to add them", "easy to skip"). Say what you gained, or label it "Known gap" with the next fix. "856 outreach attempts end in 67 booked meetings" is sample data posed as a real problem. Page 4, "I led the design", opens on a login screen. Page 13, "Check the numbers on a phone", opens on a login screen.
- **AI Workflow (15 pages):** mostly cartoon diagrams and very little proof, for your most current claim. "The Multidimensional Intelligence Layer" is exactly the buzzword you asked to avoid. "AI drafts, a person decides" is said four times. Say who has used it, or call the flow proposed.

## 6. Images and mockups

- (Audit state, before the panels; current state is in "The case books now" above.) **Unreadable screens** are the largest visual fault: Plootus pages 4 to 14 (dark UI at laptop-thumbnail size) and SME web pages 7, 12, 13. On phones they are texture, not proof. Crop to the dialog or panel that the page talks about.
- **Enlarge does not rescue them.** On a phone, all 16 wide screenshots open twice as wide as the screen, so you see half and pan sideways; several Plootus ones are mostly dimmed background. On a 1470×870 laptop they are about 80 px taller than the window. Fit to the window first, zoom on a second tap. (All 27 views do close with Escape and return focus.)
- Home spreads repeat themselves: "Slide to Approve" twice, "Meetings Booked" twice.
- Plootus page 7: the field screenshot covers the characters' faces and bodies.
- Files the current home does not appear to show, about 1.8 MB: `header-mvdark.png` and `.jpg`, the two `cin-work-*.png`, `cover-01.svg`, `aisha.svg`, `caller.svg`, `helper.svg`. Some are still named in code, so remove them with the old `?home=1` design and test.

**Strong:** the comic art is crisp and consistent, and the token, component and two-product comparison images prove their point at a glance.

## 7. Words, layout and navigation

**Instant clarity**
- The cover does name, role, city and domains well.
- "I DESIGN THOUGHTFUL EXPERIENCES" could be anyone. "I make complex products simple enough to trust" is yours, and it is buried on About.
- Project spreads do not say your role. Add one line: "Led design" or "Designer on a team".

**Intro (your call, stated once)**
- You asked for the 5 seconds twice. The cost: your name is misspelled on screen for about 3 of them, it replays on every reload, and the first project is still two actions away. Playing it once per visitor would keep the moment. The Skip button is full size and works as a way out.
- The hand-off to the cover double-exposes the name over the drawing for about 0.3 s.
- Before the intro starts, an empty cream book flashes for about half a second.

**Navigation**
- Browser Back leaves the portfolio after any number of page turns. On a phone, a back swipe loses the visitor.
- Turning to Resume or About does not change the address, so a section cannot be shared and a reload starts over with the intro.

**The next step**
- Every case ends with "Next issue" and nothing else: no email, no resume. A reader who is convinced has to close the case (3.4 s), then find Contact. This is the cheapest big win on the list.

**The book is too long for what it holds**
- Contact is page 16 on desktop, 25 on a phone and 36 on a small phone. Resume alone is about 14 to 22 phone pages.

**Phones, the way people hold them**
- With Safari's bars showing (390×664), content sits below the fold on 19 of 23 SME pages, 7 of 15 AI pages and 4 of 16 Plootus pages. Those pages need two swipes: one for the rest of the page, one to turn. It is easy to miss that there is more. On a full 390×844 screen there is no problem, so design to the shorter height.
- On an iPhone SE size it is 21 of 23 SME pages. Sideways it is also 21 of 23, and the pictures become tiny.
- Once you scroll a page, the pinned picture covers the question and part of the headline.
- At 360 px wide the "Now / Domains / Strengths / Background" cards render at about 5 px, and bookmark labels at 9.5 px.

**Accessibility and robustness**
- **At 667×375 and 740×360 (small phones sideways) and at 735×435 (a 1470-wide laptop at 200% zoom), "I DESIGN THOUGHTFUL EXPERIENCES" is printed straight over "INDEX" and "Contact" drops off the page.** It is the first screen after the cover. 844×390, 980×580 and 320×568 are fine, and nothing scrolls sideways at 200%.
- "THOUGHTFUL" teal on cream is 2.88:1 (large text needs 3:1). No other failure on flat backgrounds; halftone areas were not measured.
- The home page has three h1 copies and no `main` landmark.
- With JavaScript off, the home page is a blank cream sheet.
- A screen reader is given the Index links while the cover is still shut, and in iPhone Safari it still gets the cover and its "Open the book" button after the book is open.
- Page turns in a case study are silent. The home book announces "Page 2 of 17" without saying which page.
- Good already: tab order is sensible, buttons are named, the case dots are named by page title.

**Speed**
- Home loads about 2.7 MB of images. Opening SME Banking loads about 11.8 MB, slow on mobile data. WebP at display size should cut most of it.
- About 1 MB of CSS and JS before compression, partly the old `?home=1` design.

**Email**
- "tanishbafnaa" next to "Tanishq" looks like a typo, more so beside "it's spelled Tanishq". An address on your domain would fix it.

**Word by word**
- Your role is named several ways: "Product & UX Designer" on the cover, "Product Designer" in the resume pages, "UI/UX Designer" in the case studies and PDF. Pick one and use it everywhere.
- The SME case never says the product is sold to banks and rebranded by each. "Each bank brings its own brand" arrives from nowhere in a story about one business. Say it on page 2.
- About, on Daughters: "The first session had to complete a prayer, or there was nothing to launch." A hiring reader will not know what this means.
- The FAQ answer says "a plugin Tanishq built" inside pages otherwise written as "I".
- Plootus offers a shortcut to an eight-step setup: a chat with "nine short questions". It sounds longer, not shorter.
- "The biggest drop here is 467, before conversations. So who gets to see this?" The second sentence does not follow from the first.
- `llms.txt` promises onboarding and wholesale banking work. No page shows either.
- The home page HTML still holds hidden text from the old design ("Go Beyond", "Back to all projects", a letter-spaced copy of your name). Search engines read it. Delete it with `?home=1`.

## 8. Motion, measured

| Movement | Time | Call |
|---|---|---|
| Name intro to cover | 4.6 s | Yours; play once per visitor |
| Cover opens | 1.2 s | Good |
| Page turn, home | 1.8 s with the bubble and widget popping in | Fine once, slow by page 10 |
| Page turn, case | 2.0 s with the bubbles | Same; let the bubbles start during the turn |
| Jump from Index to a section | 1.7 s | Good |
| **Open a case** | **5.2 s until it stops moving; a plain navy screen for 1.8 s of it** | Cut to under 1.5 s |
| **Close a case** | **3.4 s; 1.8 s of navy** | Cut to under 1 s |
| Theme switch | 0.25 s | Good |

- At full speed everything holds 60 frames a second, apart from one 0.1 s stall as a case opens.
- With the processor slowed four times (a stand-in for a cheap phone) page turns stay smooth, but the cover opening, your first impression after the intro, drops about a third of its frames, and opening a case can freeze for 0.3 to 0.4 s.
- During the curtain the case title crosses the cream page edge and half disappears for a few frames.

**Seen frame by frame**
- **A click anywhere on a project spread, blank paper included, opens the case.** A stray click costs about 8 seconds to get in and out. Keep the button and the artwork clickable, not the whole spread.
- As a case opens, the speech bubble and "Slide to Approve" vanish and pop in again, in full view, before the curtain arrives. Cause: opening resets the page underneath too early.
- The click sound word lands on top of the "Read the case" label.
- As the cover opens, the left page swings past the window edge and the headline loses its first letter for about a quarter of a second.
- On a phone the back of the turning page is blank, so each turn sweeps an empty cream sheet across most of the screen.
- Turning back, the speech bubble blinks out before the page lifts.
- The self-changing screens cross-fade through a moment where two screens of text overlap.
- The 404 page plays the curtain too: over a second before the reader learns the page is missing.

## Cut or tighten

| Element | Call |
|---|---|
| Resume pages inside the book (7 spreads) | Cut to one spread plus the PDF button |
| "Hiring managers, in short" and "Before you write" | Same questions twice. Cut both from the book; keep on About for search if you like |
| "examples, not a closed lane" (three places) | Cut |
| "Free to read", "Still reading the footer?", "In this universe, it's spelled Tanishq" | Cut |
| "No cold caller was harmed", "Aisha is still approving payroll", "Money flows that finish" | Cut |
| "The System line names the shared parts..." and the System box on every SME page | Cut; the design system section already proves it |
| AI page 10 (repeats page 9), SME page 21 (repeats 20) | Merge |
| "Long version, Earth-2" toggle | Cut |
| "Scroll →" button on a sideways-turning book | Say "Next" or "Read" |
| Sound words on every click (you asked for them) | Charming once, noisy on the tenth. I would keep them for artwork only |
| Unused files and `?home=1` | Delete |

## Keep

The link preview image (name, role, city, domains, drawing: clean and on brand), the page walks in Safari's and Firefox's engines (no errors, nothing broken at laptop or phone size), halftone, comic panels, speech bubbles that carry the user's question, the light and dark bookmark, the page turn, the 404 page, reduced-motion support, Escape to close a case, the honest "not yet" statements.

## Not checked

- **Real phones and Dia.** Safari was tried in a simulator and in its engine. Open the site on your own phone, upright and sideways, before you send the link.
- **A screen reader by ear.** I read what the browser hands to one. To hear it: Cmd+F5 starts VoiceOver on your Mac.
- **Smoothness outside Chrome.** A test copy of Firefox with no graphics card dropped 18 of 105 frames on one laptop-size page turn. That may not happen on a real one, so try a few turns in Firefox and Safari.
- **Your LinkedIn page** (sign-in wall), and the old live site beyond its home page, its links and which files it serves.
- **Whether any metric or claim is true.** Only you know. For each number, be ready to say the baseline, how it was measured and your share.
- **The new build on Firebase,** since it is not deployed.
