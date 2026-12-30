/**
 * projectData - single source of truth for the project rail and detail view.
 * ---------------------------------------------------------------------------
 * Edit / reorder / add entries here. The rail, the counter, the keyboard
 * navigation and the detail panel all derive from this array.
 *
 * index    zero-padded string shown on the folder tab ("01")
 * title    project name, rendered in the display serif
 * category product / discipline label shown above the title
 * blurb    ONE line on the folder. Keep it under ~90 characters.
 * detail   2-4 sentences shown on the opening slide of the project deck.
 * slides   the presentation deck for this project. Each slide is
 *            { title, headline, body, images?, type? }
 *          Board placement is computed in project-detail.js (wander path).
 *          `type` is optional and changes what KIND of slide it is:
 *            'full'      - one big picture; only bites on a one-image slide
 *            'statement' - no pictures at all, claim at title size, a section beat
 *          Leave it off for the default two-column grid.
 *          `body` is the slide's paragraph - plain language, ~45 words, which
 *          sets four lines and fills the band the layout reserves for it. Wrap a
 *          word or phrase in *asterisks* to give it the accent italics the hero
 *          heading uses; it works in `headline` too. Keep it to the words that
 *          carry the sentence, one or two a slide.
 *          A `points` array is still rendered when a slide genuinely is a list,
 *          but `body` wins if both are present.
 *          `images` takes plain paths or { src, alt, caption } objects. TWO is
 *          the maximum per slide - more and none of them is readable. A pair is
 *          laid out as a simple two-column grid: same size, sitting level, every
 *          slide the same. Every
 *          slide is arranged the same way - claim and paragraph across the top,
 *          imagery in the row beneath - so a slide has no layout to choose.
 *          With no images the words simply take the whole panel.
 * year     free text ("2025 - Present", "2022 - 2024", "Ongoing")
 * role     shown on hover and in the detail view
 * scope    shown on hover and in the detail view
 * href     "#" = no case study page yet. Point at a real page when one exists.
 * cover    16:11-ish image. SVG placeholders ship in assets/img/covers/.
 * coverTag short caption printed over the cover
 * status   "live" (href goes somewhere) | "placeholder" (no page yet)
 * tools    what you built it with - rendered on a slip of paper clipped to the
 *          folder. Two to four reads best; leave the field off for no slip.
 * tone     card stock: 'coral' | 'mint' | 'butter' | 'lavender' | 'sky'
 *          (landing assigns these in order). Legacy manila/sage/kraft/slate still paint.
 * attach   how the tools are attached: 'clip' (default) | 'note' for a sticky
 *          note instead. One note in a row of clips is the point; more is noise.
 */
window.PORTFOLIO_PROJECTS = [
  {
    index: '01',
    title: 'SME Banking',
    studyTemplate: 'sme',
    tone: 'manila',
    tools: ['Figma', 'Design tokens', 'Storybook'],
    category: 'Fintech Product Design',
    hook: 'Banking that grows with the business.',
    blurb: 'Banking that grows with the business, on web and phone.',
    detail: 'Banking app for balances, payments, approvals, and team access.',
    slides: [],
    year: 'Oct 2025 – present',
    role: 'UI/UX Designer: design system, end-to-end screens and developer handoff',
    scope: 'Web + phone, design system',
    href: '?open=sme',
    cover: 'assets/img/covers/cover-01.svg',
    coverTag: 'Fintech · Web + mobile',
    status: 'live'
  },
  {
    index: '02',
    title: 'Plootus.ai',
    studyTemplate: 'sme',
    book: 'plootus',
    tools: ['Figma', 'Figma Make', 'Design system'],
    category: 'AI Product Design',
    blurb: 'AI sales platform for automated calling, emails, and team reporting dashboards.',
    detail: 'UI/UX design for Plootus.ai: moodboards, brand guidelines and the SaaS dashboard for AI agent calling, prospect management and meeting booking.',
    slides: [],
    year: '2025 - present',
    role: 'UI/UX Designer',
    scope: 'Zoos Global · brand guidelines and product UI',
    href: '#',
    cover: 'assets/img/work/cin-work-plootus-v2.webp',
    coverTag: 'AI · Sales',
    status: 'live'
  },
  {
    index: '03',
    title: 'AI Workflow',
    studyTemplate: 'sme',
    book: 'aiworkflow',
    tools: ['MDIL', 'Resolve', 'Claude'],
    category: 'AI method',
    blurb: 'Think first, then let two tools keep AI to the facts and the rules.',
    detail: 'A 7-step way to solve a technical problem with AI: clear the noise with First Principles, keep facts and walls in MDIL, and let Resolve pick the right parts and enforce the rules. UI/UX is the first live example.',
    slides: [],
    year: '2025 - present',
    role: 'UI/UX Designer',
    scope: 'First Principles, MDIL, Resolve',
    href: '#',
    cover: 'assets/img/work/cin-work-aiflow-v2.webp',
    coverTag: 'AI · Practice',
    status: 'live'
  }
];
