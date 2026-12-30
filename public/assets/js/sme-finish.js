/**
 * SME Sections 04–06. The growth, the trust decisions, and the close.
 * Lisa Charlie stays the bank in the screens. Aisha is the story.
 */
window.SmeFinish = (function () {
  'use strict';

  var IMG = 'assets/img/sme/';

  /* A cut from a screen. at: [x, y, w, h] in percent of the picture. */
  /* more: { marks: [...] }. */
  function cut(file, label, alt, at, phone, more) {
    return Object.assign({ src: IMG + file + '.webp', label: label, alt: alt, at: at, phone: phone }, more);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function add(world, spec) {
    world.appendChild(window.SmePoster.make(spec));
  }

  var GROW_HOOK = 'Next: adding teammates and setting payment limits.';
  var TRUST_BEATS = [
    {
      layout: 'top',
      rows: 'minmax(0, 1.7fr) minmax(0, 1fr)',
      panels: [
        cut('s05-user-management', 'Add someone', 'Phone: User Management and the Add New User button', [0, 6, 100, 15.4], true, { only: true }),
        cut('s05-user-management', 'Active now', 'Phone: two active users with their roles', [1.5, 22.2, 97, 28.6], true),
        cut('s05-user-management', 'Waiting', 'Phone: two users pending approval', [1.5, 52.4, 97, 29.6], true)
      ],
      heading: 'See who has access and who is waiting.',
      ux: {
        problem: 'More people now use the business account. She needs a quick view of access.',
        decision: 'Keep people who have access apart from people still waiting, so a request is not mistaken for access.',
        tradeoff: 'Shows the role name, not every permission, so the list stays easy to scan.',
        system: 'Primary button, status badges, search.'
      },
      hook: 'Adding someone should not require calling support.'
    },
    {
      layout: 'side',
      cols: 'minmax(0, 1.15fr) minmax(0, 1fr)',
      panels: [
        cut('s05-access-roles-2', 'Who they are', 'Phone: the Add New User form', null, true, { marks: [[2, 25, 96, 34]] }),
        cut('s05-access-roles-2', 'Sign-in method', 'Phone: authentication type: OTP, soft token, hard token', [3, 58.6, 64, 14], true),
        cut('s05-access-roles-2', 'Web and mobile', 'Phone: digital channel access for web and mobile', [3, 73.2, 64, 10.6], true)
      ],
      heading: 'Add a new user from mobile.',
      ux: {
        problem: 'New hires need account access right away without waiting for desktop setup.',
        decision: 'One form handles login ID, user type, group, sign-in method, and web or mobile access.',
        tradeoff: 'All required fields come first so nobody ends up half set up.',
        system: 'Text field, dropdown, checkbox, toggle.'
      },
      hook: 'Next: setting limits for each new user.'
    },
    {
      layout: 'stack',
      panels: [
        cut('s05-limits', 'Where limits apply', 'Phone: the limits step', [0, 14, 100], true, { marks: [[2, 25, 96, 18.5]] }),
        cut('s05-limits', 'Daily count, total', 'Phone: payments per day and daily total', [3, 57.6, 94, 18.8], true),
        cut('s05-limits', 'Single payment', 'Phone: the largest single payment', [3, 77.3, 94, 8.8], true)
      ],
      heading: 'Set payment limits for each user.',
      ux: {
        problem: 'Approving everything alone creates a bottleneck, but unlimited access is risky.',
        decision: 'Hand off routine payments, but cap the cost of a mistake: payments per day, daily total, and largest single payment.',
        tradeoff: 'Limits have to be picked upfront; too low means extra approvals.',
        system: 'Radio buttons, text fields, primary button.'
      },
      hook: 'Next: the shared design system behind all screens.'
    }
  ];

  /* The design system under the screens. Every picture is the coded system itself, rendered. */
  function chain(el, panel) {
    var node = el('figure', 'cbx-chain');
    var counts = el('ol');
    [['35', 'raw values'], ['49', 'meanings'], ['66', 'component tokens']].forEach(function (one) {
      var li = el('li');
      li.appendChild(el('b', '', one[0]));
      li.appendChild(document.createTextNode(one[1]));
      counts.appendChild(li);
    });
    node.appendChild(counts);
    node.appendChild(panel({ src: IMG + 'ds-tokens-2.webp', at: [1.25, 9, 92, 87], label: 'Each layer reads the one above', only: true, alt: 'Token chain: a raw color feeds a meaning, the meaning feeds a component, the component appears on screen' }, 0));
    return node;
  }

  function buildSystem(world) {
    var controls = 'Coded components: buttons, status badges, amount field and tabs';
    add(world, {
      act: 'system',
      visual: 'illo',
      stage: 'system',
      cameo: 'me',
      label: 'Design system \u00b7 My role',
      ask: 'I designed the screens and shared UI system.',
      ux: {
        problem: 'I started with base colors and fonts, not a design system. Each bank still needed its own branding.',
        decision: 'I designed and coded 56 components on shared tokens and icons. Each bank uses an updated copy.',
        tradeoff: 'Fixes go into the main system first instead of quick screen edits.',
        system: 'Update the main copy; never edit bank copies directly.'
      },
      hook: 'Every component mentioned earlier comes from this system.'
    });
    add(world, {
      act: 'system',
      visual: 'panels',
      fold: { node: chain },
      label: 'Design system \u00b7 Tokens',
      ask: 'Update one token to rebrand every screen.',
      ux: {
        problem: 'Hardcoded colors make rebranding slow and error-prone.',
        decision: '35 raw values feed 49 semantic tokens, which feed 66 component tokens. Components ask for a meaning, not a color, so a new brand changes values, not components.',
        tradeoff: 'Three layers take longer to learn than one list of colors.',
        system: 'Automated checks block hardcoded colors on pages.'
      },
      hook: 'Next: the same screen in another bank\u2019s colors.'
    });
    /* Presales work: never name the bank or show its logo. Picture: docs/logo-originals/capture-rebrand.mjs. */
    add(world, {
      act: 'system',
      visual: 'panels', layout: 'stack',
      panels: [
        cut('s03-ch1-web-dashboard-2', 'Base', 'Web home in the green base theme', [0, 0, 100], false),
        cut('ds-rebrand-blue', 'Bank demo', 'The same web home in a blue bank theme', [0, 0, 100], false)
      ],
      label: 'Design system \u00b7 Rebrand',
      ask: 'One theme file recolors the whole app.',
      ux: {
        problem: 'We show the app to banks in presales demos, and each bank has its own brand.',
        decision: 'Keep a bank\u2019s colors in one theme file. The blue version uses the same screens and components as the green one.',
        tradeoff: 'The file only handles the look. Logo and sample data are swapped separately.',
        system: 'One 47-line theme file.'
      },
      hook: 'From a real bank demo, with a made-up name and logo.'
    });
    add(world, {
      act: 'system',
      visual: 'panels', layout: 'stack',
      panels: [
        cut('ds-controls-2', 'Choices and confirm', 'Coded components: when to pay, toggle, slide to approve and code boxes', [2, 51, 96, 44], false, { bare: true, only: true }),
        cut('ds-data', 'Data, trail and table', 'Coded components: amount and data fields, approval trail and payment table', [0, 15, 100], false, { bare: true })
      ],
      label: 'Design system \u00b7 Components',
      ask: '56 coded components synced with Figma.',
      ux: {
        problem: 'Screens stop matching when developers style buttons and fields separately.',
        decision: 'Create one coded component per Figma component using the same name, so developers can find the exact part a design uses.',
        tradeoff: 'No quick one-off styles; changes apply everywhere.',
        system: 'Automated checks block hand-built tables and checkboxes.'
      },
      hook: 'Amounts, status badges, and Slide to Approve all use these parts.'
    });
    add(world, {
      act: 'system',
      visual: 'panels', layout: 'stack',
      panels: [
        cut('ds-controls-2', 'Light', controls, [0, 15, 100], false, { bare: true }),
        cut('ds-controls-dark-2', 'Dark', 'The same components in dark mode', [0, 15, 100], false, { bare: true })
      ],
      label: 'Design system \u00b7 Themes',
      ask: 'One component set for light and dark mode.',
      ux: {
        problem: 'Supporting dark mode can otherwise mean rebuilding every screen.',
        decision: 'The exact same components power both modes; only color tokens swap.',
        tradeoff: 'Every component gets tested in both light and dark mode.',
        system: 'Each status label keeps the same color meaning in both modes.'
      },
      hook: 'Change one token and both themes update together.'
    });
  }

  function build(world) {
    if (!world) return;
    add(world, {
      act: 'growth',
      visual: 'panels',
      label: 'Growth',
      ask: 'One home screen that adapts as the team grows.',
      ux: {
        problem: 'As a business grows, users should not have to learn a new app.',
        decision: 'Change what sits below the balance, not the whole screen, so what she already learned still works.',
        tradeoff: 'Each stage focuses on one main action, so approvals replace Send Money at 25 people.',
        system: 'Same card, amount text and icon tiles.'
      },
      hook: GROW_HOOK,
      fold: { layout: 'row', panels: [
        cut('s04-grow-1-home-3', 'Sole proprietor', 'Phone: home with the Cashflow card and a button to add a payee', [0, 20.5, 100], true, { nat: 480, marks: [[1.5, 47.8, 97, 21.5]] }),
        cut('s04-grow-2-home-2', 'Small team', 'Phone: home with the Cashflow card and a row of people to pay', [0, 20.5, 100], true, { nat: 480, marks: [[1.5, 48.6, 97, 20]] }),
        cut('s04-grow-3-multi-entity-2', 'Team of 25', 'Phone: home with the Cashflow card and My Task, seven waiting', [0, 42, 100], true, { nat: 480, marks: [[1.5, 72, 97, 17]] })
      ] }
    });
    TRUST_BEATS.forEach(function (beat) {
      add(world, {
        act: 'trust',
        visual: 'panels',
        layout: beat.layout,
        rows: beat.rows,
        panels: beat.panels,
        label: 'Team and access',
        ask: beat.heading,
        ux: beat.ux,
        hook: beat.hook
      });
    });
    buildSystem(world);
    /* What changed between Figma and the working prototype; the reason is the prototype's own note (docs/CONTRIBUTING.md there). */
    add(world, {
      act: 'close',
      visual: 'panels', layout: 'row',
      panels: [
        cut('s07-menu-figma', 'Figma', 'Web menu in Figma: four closed groups', null, true),
        cut('s07-menu-prototype', 'Prototype', 'Web menu in the working prototype: every group open, its pages listed', null, true)
      ],
      label: 'What I changed',
      ask: 'I dropped the closed menu from my Figma design.',
      ux: {
        problem: 'In Figma, the web menu hid its pages inside closed groups. Finding one meant opening the right group first.',
        decision: 'In the working prototype, every group starts open, so each page is one click away.',
        tradeoff: 'The menu is longer and scrolls on short screens.',
        system: 'Accordion, count badge, icons.'
      },
      hook: '14 pages now show without opening a group.'
    });
    add(world, {
      act: 'close',
      visual: 'illo',
      stage: 'close',
      ask: 'One app from 1 person to 25.',
      answers: [
        { num: '01 Sole proprietor', text: 'Clear balance, income, and spending.' },
        { num: '02 Small team', text: 'Cash separated from overdraft before payday.' },
        { num: '03 Team of 25', text: 'All pending approvals in one list.' },
        { num: 'The result', text: 'Handed off and developed. We now show it to banks in presales demos.' }
      ],
      hook: 'I designed and coded its 56 components.'
    });
    add(world, {
      act: 'close',
      visual: 'illo',
      stage: 'next',
      label: 'Next project',
      ask: 'Plootus.ai',
      next: 'An AI sales product, from brand guide to dashboards for four roles.'
    });
  }

  return { build: build };
})();
