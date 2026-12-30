/**
 * Plootus.ai, told on the same engine as SME Banking (sme-case.js).
 * Screens are the product's own; the figures in them are sample data.
 */
window.CaseBooks = window.CaseBooks || {};
window.CaseBooks.plootus = (function () {
  'use strict';

  var comic = window.SmeComic;
  var k = comic.kit;
  var IMG = 'assets/img/plootus/';

  var REP = { skin: '#c98a62', shade: '#a66c48', hair: 'curls', hairColor: '#1b1c39', top: '#3f8cff', topShade: '#2a62bd' };
  var BUYER = { skin: '#f0bd97', shade: '#cf9170', hair: 'long', hairColor: '#5a3320', top: '#ff6a5c', topShade: '#c7413f', glasses: true };

  function rep(mood) { return k.person(Object.assign({ mood: mood }, REP)); }

  /* The agent: a friendly bot with a headset. */
  function bot() {
    var head = '<rect x="-72" y="-70" width="144" height="128" rx="42"/>';
    var torso = '<path d="M-140 330C-140 170 -92 96 0 96C92 96 140 170 140 330Z"/>';
    return '<g fill="' + k.PINK + '" transform="translate(-9 -2)">' + head + torso + '</g>' +
      '<g fill="' + k.CYAN + '" transform="translate(9 2)">' + head + torso + '</g>' +
      '<g stroke="' + k.INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M0 -70V-102" fill="none"/><circle cx="0" cy="-114" r="13" fill="' + k.YELLOW + '"/>' +
      '<rect x="-24" y="52" width="48" height="56" fill="#8f98ad"/>' +
      '<g fill="#c9d0e0">' + torso + '</g><g fill="#f4f6fb">' + head + '</g>' +
      '<rect x="-52" y="-42" width="104" height="52" rx="22" fill="#1b1c39"/>' +
      '<g fill="' + k.CYAN + '" stroke="none"><circle cx="-22" cy="-16" r="10"/><circle cx="22" cy="-16" r="10"/></g>' +
      '<path d="M-22 30Q0 46 22 30" fill="none"/>' +
      '<path d="M-72 -28C-96 -28 -96 24 -72 24M72 -28C96 -28 96 24 72 24M82 24Q74 62 30 56" fill="none" stroke-width="11"/>' +
      '<circle cx="28" cy="56" r="11" fill="' + k.PINK + '"/>' +
      '<rect x="-50" y="152" width="100" height="58" rx="14" fill="' + k.CYAN + '"/>' +
      '<path d="M-30 174v14M-15 166v30M0 172v18M15 162v38M30 174v14" fill="none" stroke-width="6"/>' +
      '</g>';
  }

  function sheets(x, y) {
    var out = '';
    for (var i = 0; i < 6; i++) {
      out += '<g transform="rotate(' + ((i % 3) - 1) * 5 + ' ' + x + ' ' + (y - i * 22) + ')"><rect x="' + (x - 76) + '" y="' + (y - i * 22) + '" width="152" height="30" rx="4" fill="#fff" stroke="' + k.INK + '" stroke-width="4"/>' +
        '<path d="M' + (x - 58) + ' ' + (y - i * 22 + 15) + 'h76" stroke="' + k.INK + '" stroke-width="4" opacity="0.5"/></g>';
    }
    return out;
  }

  var PANELS = {
    rep: {
      label: 'Comic panel: a sales rep behind stacks of call lists, asking who to call next.',
      bg: '#e8682f',
      art: function () {
        return k.screen(360, 350, '#b5235c') +
          k.place('cbx-hero', 360, 330, 1.18, rep('worried')) +
          k.desk(548) +
          k.place('cbx-prop', 132, 520, 1, sheets(0, 0), 0.2) +
          k.place('cbx-prop', 590, 520, 1, sheets(0, 0), 0.3) +
          k.bubble(360, 128, 420, ['WHO DO I', 'CALL NEXT?'], [360, 244]) +
          k.caption(34, 578, 'THE OLD WAY');
      }
    },
    split: {
      label: 'Comic panel: an AI agent offers to make the calls, the rep answers that they will set the rules.',
      bg: '#2a63e8',
      art: function () {
        return k.screen(360, 380, '#3b1a8f') + k.boom(214, 390, 200, 200, k.YELLOW) +
          k.place('cbx-hero', 214, 372, 1.02, bot()) +
          k.place('cbx-friend', 520, 392, 1, rep('smile'), 0.2) +
          k.bubble(232, 134, 340, ['I\u2019LL MAKE', 'THE CALLS.'], [220, 236], 34, 0.55, '#fff') +
          k.bubble(532, 208, 300, ['I\u2019LL SET', 'THE RULES.'], [520, 298], 30, 1.1) +
          k.caption(462, 34, 'THE NEW SPLIT');
      }
    },
    bot: {
      label: 'Comic panel: mid-call, a buyer asks the agent if it is a bot, and it has an answer.',
      bg: '#5b2fd0',
      art: function () {
        return k.screen(360, 400, '#1d1466') +
          k.place('cbx-friend', 176, 320, 0.9, k.person(Object.assign({ mood: 'wow' }, BUYER)), 0.15) +
          k.place('cbx-hero', 530, 320, 0.9, bot()) +
          k.bubble(212, 90, 330, ['ARE YOU', 'A BOT?'], [188, 196], 36, 0.55, '#fff') +
          k.bubble(490, 160, 350, ['YES, AN AI', 'ASSISTANT.'], [528, 224], 32, 1.2);
      }
    },
    close: {
      label: 'Comic panel: the rep and the agent side by side after a meeting is booked.',
      bg: '#0e9c9a',
      art: function () {
        return k.screen(360, 390, '#0b4f8a') + k.boom(360, 390, 250, 220, '#fff') +
          k.place('cbx-friend', 224, 390, 1.04, rep('smile'), 0.15) +
          k.place('cbx-hero', 506, 390, 1.04, bot()) +
          k.bubble(360, 130, 390, ['MEETING', 'BOOKED!'], [430, 262], 42);
      }
    },
    next: {
      label: 'Comic panel: the agent waves the reader on to volume three, AI Workflow.',
      bg: '#e8682f',
      art: function () {
        return k.screen(360, 390, '#b5235c') + k.boom(360, 400, 260, 220, '#fff') +
          k.place('cbx-hero', 360, 384, 1.24, bot()) +
          k.bubble(360, 118, 440, ['SEE YOU IN', 'CHAPTER 3!'], [366, 226], 40);
      }
    }
  };

  /* One panel: a whole screen (box null) or one whole dialog or card from it. box and marks are [x, y, w, h]
     in the picture's own pixels: 1600x1000 for web screens, 880x1912 for phone shots (m-). */
  function cut(name, label, alt, box, marks) {
    var phone = name.indexOf('m-') === 0;
    var w = phone ? 880 : 1600;
    var h = phone ? 1912 : 1000;
    var pct = function (b) { return [b[0] * 100 / w, b[1] * 100 / h, b[2] * 100 / w].concat(b.length > 3 ? [b[3] * 100 / h] : []); };
    return { src: IMG + name + '.webp', label: label, alt: 'Plootus.ai \u00b7 ' + alt, phone: phone, at: box && pct(box), marks: (marks || []).map(pct) };
  }

  /* Each beat describes what its panels show. ux rows are problem, decision and what it costs. */
  var scenes = [
    {
      act: 'story', visual: 'illo', stage: 'rep', label: 'The problem',
      worry: 'Who do I call next?',
      ask: 'Sales reps waste time sorting call lists.',
      points: [
        'Before making a single dial, sales reps spend hours sorting through lead lists to figure out who to call first and what context matters.',
        'Every outreach call also needs a tailored script, a follow-up email, and clean notes logged afterward—work that quickly falls behind during a busy day.',
        'Adding more headcount raises sales costs fast without guaranteeing that every rep follows the same message or process.'
      ],
      hook: 'Plootus.ai gives that repeat work to an AI agent.'
    },
    {
      act: 'story', visual: 'illo', stage: 'split', label: 'The idea',
      ask: 'The AI makes the calls. The team sets the rules.',
      points: [
        'Plootus.ai lets an AI agent handle the high-volume outreach: dialing prospects, sending timely follow-ups, and booking qualified meetings on the calendar.',
        'Human teams stay in charge of the strategy—setting the agent\'s tone, message templates, product knowledge, and strict rules on what it can never claim.'
      ],
      hook: 'The goal: make the AI easy to configure, test, and track.'
    },
    {
      act: 'story', visual: 'panels', label: 'My role', cameo: 'me-phone',
      ask: 'I designed the brand, setup flow, and web dashboards.',
      points: [
        'I joined Zoos Global as a freelance UI/UX Designer in March 2025 to shape Plootus.ai from early visual direction into a working SaaS product.',
        'I started with the moodboard and brand guide, then designed the 8-step agent builder, role-based performance dashboards, and funnel views, with mobile layouts for quick checks.',
        'I worked closely with product and engineering teams to prototype flows, test interactions, and refine screens before handoff.'
      ],
      hook: 'First step: setting up how the AI behaves.',
      layout: 'stack',
      panels: [
        cut('d-colors', 'Brand guide', 'Brand guide accent colors, purple primary and blue secondary', [55, 585, 1490, 370]),
        cut('w2', 'Agent setup', 'Creating an agent: eight named steps, on agent type', [258, 150, 1080, 300]),
        cut('d-cso', 'Dashboard', 'Performance dashboard with role cards, filters and revenue against target', null)
      ]
    },
    {
      act: 'story', visual: 'panels', label: 'Build an agent',
      ask: 'Create an AI agent in 8 steps.',
      ux: {
        problem: 'Writing one long prompt is hard for sales teams.',
        decision: 'Split it into 8 named steps, so a team answers one topic at a time instead of facing a blank box.',
        tradeoff: 'Takes longer than one box, so an unfinished agent can be saved as a draft.'
      },
      hook: 'Some users just want to try an agent quickly.',
      layout: 'quad',
      panels: [
        cut('w2', 'Agent type', 'Setup step 2, choosing the agent type', [262, 255, 580]),
        cut('w3', 'Personality', 'Setup step 3, levels for tone, assertiveness and questions', [262, 255, 580]),
        cut('w5', 'Messages', 'Setup step 5, greeting and follow-up message templates', [262, 255, 580]),
        cut('w6', 'Knowledge', 'Setup step 6, product and ideal customer descriptions', [262, 255, 580])
      ]
    },
    {
      act: 'story', visual: 'panels', label: 'Quick Create',
      ask: 'Quick setup through a 9-question chat.',
      ux: {
        problem: 'Eight screens feel heavy just to test an idea.',
        decision: 'Offer two ways in: an 8-step builder for full control, or a 9-question quick chat to try an idea fast.',
        tradeoff: 'I left safety rules out on purpose to keep the first try fast. A warning on the agent shows they are missing.'
      },
      hook: 'Next: what happens when someone asks if it is a bot.',
      layout: 'focal',
      panels: [
        cut('d-quick', 'The chat asks', 'Quick Create chat at step 3 of 9, asking what type of agent to make', [426, 140, 752, 712], [[494, 576, 420, 236]]),
        cut('d-quick', 'Choices to click', 'The agent types offered as buttons', [494, 576, 420, 236])
      ]
    },
    {
      act: 'trust', visual: 'illo', stage: 'bot', label: 'Honesty',
      layout: 'inset',
      panels: [cut('w3', 'The real field', 'The Bot Disclosure Line field in setup, with the hint: Yes, I\u2019m an AI assistant here to help you', [256, 768, 388, 106])],   /* one small field laid over a drawing */
      ask: 'A dedicated field for telling callers it is an AI.',
      ux: {
        problem: 'Callers may ask directly if they are speaking to a bot.',
        decision: 'The Personality step includes a field for the team\'s AI disclosure answer.',
        tradeoff: 'Because it is free text, the team controls what it says.'
      },
      hook: 'Next: rules for what the AI must never say.'
    },
    {
      act: 'trust', visual: 'panels', label: 'Guardrails',
      ask: 'Set forbidden claims and warn when missing.',
      ux: {
        problem: 'Without limits, an AI agent could make false promises.',
        decision: 'Setup asks for forbidden claims and disclaimers. Missing rules trigger a warning.',
        tradeoff: 'The warning can be dismissed, so rules are recommended rather than forced.'
      },
      hook: 'Next: hearing how the agent sounds before launch.',
      layout: 'flow',
      panels: [
        cut('w7', 'Setup asks', 'Setup step 7, fields for forbidden claims and required disclaimers', [258, 262, 694, 252]),
        cut('d-safety', 'On the agent', 'Forbidden claims listed on a finished agent', [946, 236, 644, 156]),
        cut('d-missing', 'Without them', 'Warning that safety information is missing', [960, 166, 624, 132])
      ]
    },
    {
      act: 'trust', visual: 'panels', label: 'Test call',
      worry: 'What will it sound like?',
      ask: 'Make a test call and read the transcript.',
      ux: {
        problem: 'Forms alone do not show how the AI sounds on a real call.',
        decision: 'Test Agent places a live voice call and shows a live transcript.',
        tradeoff: 'It opens from the agent panel instead of inside setup, so teams can skip it.'
      },
      hook: 'Four different roles read the performance results.',
      layout: 'focal',
      panels: [
        cut('d-test-call', 'Call your agent', 'Interact with Agent, ready to start a test call', [364, 70, 872, 856], [[696, 598, 212, 68]]),
        cut('d-test-call', 'It writes it down', 'Start Test Call, with a note that the conversation is transcribed', [540, 505, 520, 175])
      ]
    },
    {
      act: 'growth', visual: 'panels', label: 'Four roles',
      ask: 'Different dashboards for CSO, Director, Manager, and Rep.',
      ux: {
        problem: 'CSO: are we on target? Director: which manager brings it in? Manager: who will hit quota? Rep: what have I earned?',
        decision: 'Open each view on that role\u2019s own question. On one shared page, a rep\u2019s commission would sit under company revenue.',
        tradeoff: 'Each account sees one role\u2019s view, so comparing means changing the account role.'
      },
      hook: 'Note: the Agent card shows the human rep\'s view. Sample data.',
      fold: { layout: 'quad', panels: [
        cut('d-cso', 'CSO: are we on target?', 'CSO view, revenue year to date against target', [104, 336, 1466, 280]),
        cut('d-director', 'Director: which manager?', 'Director view, revenue by manager or pod', [108, 736, 662, 222]),
        cut('d-manager', 'Manager: who hits quota?', 'Manager view, quota progress for each rep', [108, 734, 962, 266]),
        cut('d-agent', 'Rep: what have I earned?', 'Rep view, quota progress and estimated commission', [104, 336, 1466, 404])
      ] }
    },
    {
      act: 'growth', visual: 'panels', label: 'Funnel',
      worry: 'Where are we losing people?',
      ask: 'Track where leads drop off in the funnel.',
      ux: {
        problem: '856 outreach attempts become 67 booked meetings. Teams need to see where leads drop off.',
        decision: 'Each stage shows its count, with the drop-off highlighted in red.',
        tradeoff: 'Bars are not to scale so small stages stay readable.'
      },
      hook: 'Biggest drop: 467 before conversations. Next: team access.',
      layout: 'flow',
      panels: [
        cut('d-funnel', '856 to 67', 'Funnel stages from total outreach to meetings booked', [120, 318, 1450, 540]),
        cut('d-funnel', 'The big drop: 467', '645 contacts fall to 178 conversations, a 72.4 percent loss', [212, 462, 1250, 250]),
        cut('d-funnel', 'What is left: 67', '67 meetings booked, 38 percent conversion', [384, 754, 910, 104])
      ]
    },
    {
      act: 'growth', visual: 'panels', label: 'Access',
      ask: 'Approve new users and track role changes.',
      ux: {
        problem: 'Only approved team members should be able to run campaigns.',
        decision: 'Pending requests sit at the top with Accept and Reject. An activity log records changes.',
        tradeoff: 'Pending requests push active users lower on the page.'
      },
      hook: 'Next: checking dashboards on mobile.',
      layout: 'stack',
      panels: [
        cut('d-users', 'Waiting on top', 'User management, two people pending with Accept and Reject', [90, 250, 1510], [[108, 426, 1458, 150]]),
        cut('d-activity', 'Activity log', 'Activity log of role and permission changes', [240, 50, 1120])
      ]
    },
    {
      act: 'growth', visual: 'panels', label: 'On the phone',
      ask: 'Mobile views for checking on the go.',
      ux: {
        problem: 'Desktop sidebars do not fit on mobile screens.',
        decision: 'The sidebar becomes a bottom navigation bar and cards stack vertically.',
        tradeoff: 'The role menu and filters stay at the top, pushing charts lower.'
      },
      hook: 'Shared colors and buttons keep desktop and mobile consistent.',
      layout: 'row',
      panels: [
        Object.assign(cut('m-cso', 'CSO dashboard', 'CSO dashboard on a phone, with the bottom bar', null, [[0, 1745, 880, 160]]), { end: true }),
        Object.assign(cut('m-funnel', 'Funnel', 'Funnel on a phone', null, [[0, 1745, 880, 160]]), { end: true })
      ]
    },
    {
      act: 'growth', visual: 'panels', label: 'Brand guide',
      ask: 'Shared color and button rules.',
      ux: {
        problem: 'Without a guide, screens stop looking consistent.',
        decision: 'Each tab covers one rule. A purple-to-blue gradient marks primary buttons.',
        tradeoff: 'Two green accents exist for success, so teams need to pick the right one.'
      },
      hook: 'Dark mode is default; primary button colors stay the same in light mode.',
      layout: 'stack',
      panels: [
        cut('d-users-light-clean', 'Applied, light', 'User management in the light theme', [0, 0, 1600]),
        cut('d-colors', 'Colors', 'Brand guide, purple as the primary accent and blue as the secondary', [55, 590, 737, 176]),
        cut('d-buttons', 'Buttons', 'Brand guide, primary and secondary buttons', [40, 205, 790, 175])
      ]
    },
    {
      act: 'close', visual: 'illo', stage: 'close',
      ask: 'Teams can set up, test, and track their AI agents.',
      answers: [
        { num: '01 Configure', text: 'Eight guided steps control tone, scripts, and safety limits.' },
        { num: '02 Test', text: 'A live test call and transcript let teams verify how it sounds.' },
        { num: '03 Track', text: 'Four role dashboards and a conversion funnel show what works.' }
      ],
      hook: 'No live metrics claimed. First metrics to track: setup completion and booked meetings per agent.'
    },
    {
      act: 'close', visual: 'illo', stage: 'next', label: 'Next project',
      ask: 'AI Workflow',
      next: 'Two plugins and a design system that give AI tools real components, rules, and code.'
    }
  ];

  return {
    cover: {
      title: 'Plootus.ai',
      kicker: 'Plootus.ai',
      accent: 'AI sales',
      word: 'calls, emails\n& booking.',
      hook: 'An AI sales platform. I designed the brand guide, agent setup flow, and web dashboards.',
      meta: [
        ['Role', 'Freelance UI/UX Designer, Zoos Global, Mar 2025 to present'],
        ['Scope', 'Web dashboards and agent setup, plus mobile views'],
        ['Design system', 'Brand guide, dark-first with a light theme'],
        ['Designed to catch', 'Unsafe setups, unapproved users']
      ],
      devices: ['plootus/d-cso.webp', 'plootus/w3-light.webp'],
      webOnly: true,
      alt: 'Plootus.ai: the revenue dashboard, and the form that sets an AI agent\u2019s personality'
    },
    art: comic.make(PANELS, 'plo'),
    scenes: scenes
  };
})();
