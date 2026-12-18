/**
 * CBX300 Sections 04–06. The growth, the trust decisions, and the close.
 * Lisa Charlie stays the bank in the screens. Aisha is the story.
 */
window.Cbx300Finish = (function () {
  'use strict';

  var IMG = 'assets/img/cbx300/';

  var STEPS = [
    {
      src: 's04-grow-1-home-min.png',
      alt: 'CBX300 phone · Cashflow',
      cap: 'Balance first. Cashflow shows what is available, with Earnings and Spendings right under it, so she reads her position in one glance.'
    },
    {
      src: 's04-grow-2-home.png',
      alt: 'CBX300 phone · Send money',
      cap: 'Send Money shows saved people, so a repeat payment is one tap, not a search.'
    },
    {
      src: 's04-grow-3-multi-entity.png',
      alt: 'CBX300 phone · More than one business',
      cap: 'More cards sit beside Cashflow, and My Task lists Oliver Davis in the place she already looks.'
    }
  ];

  var LEAD = 'As Aisha’s business grows, the home screen does not get busier. The same layout keeps her money first, then the people she pays, then the bills that repeat. New tools appear as she needs them, in the places she already looks.';

  var TRUST = [
    {
      worry: 'Who has access?',
      does: 'Two lists: Active Users and Pending Approval, each person with a role.',
      why: 'Access to the business account is a trust question. Seeing who is in and who is still waiting keeps her in control as the team grows.',
      src: IMG + 's05-user-management.png',
      alt: 'CBX300 phone · User management'
    },
    {
      worry: 'What can a new person do?',
      does: 'The form sets the role, the group, and how they sign in.',
      why: 'She should not need IT to add someone. Role and sign-in are set at the door, so a new hire gets only what the job needs.',
      src: IMG + 's05-access-roles.png',
      alt: 'CBX300 phone · Access and roles'
    },
    {
      worry: 'What if someone pays too much?',
      does: 'Each person has a limit per day and per payment.',
      why: 'Limits let her hand off payments without signing every one, and still cap the cost of a mistake.',
      src: IMG + 's05-limits.png',
      alt: 'CBX300 phone · Limits'
    }
  ];

  var QS = [
    { src: 's03-ch1-phone-home.png', alt: 'CBX300 phone · Earnings under the balance', q: 'Did the client pay yet?', a: 'Earnings sits under her balance.' },
    { src: 's03-ch2-phone-liquidity.png', alt: 'CBX300 phone · Liquidity', q: 'Can I afford her salary?', a: 'She can see what is really hers, and a payment can repeat monthly.' },
    { src: 's03-ch3-phone-slide-to-approve.png', alt: 'CBX300 phone · Slide to approve', q: 'Who’s waiting on me?', a: 'One list, one slide.' }
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function add(world, spec) {
    world.appendChild(window.Cbx300Poster.make(spec));
  }

  function endCard() {
    var band = el('section', 'cbx-poster is-end');
    band.setAttribute('data-cbx-end', '');
    var kick = el('p', 'cbx-poster__kicker', 'Next project');
    var btn = el('button', 'cbx-poster__next', 'Plootus.ai');
    btn.type = 'button';
    btn.setAttribute('data-cbx-next', '');
    band.appendChild(kick);
    band.appendChild(btn);
    return band;
  }

  var GROW_HOOK = 'The last step of growing up isn\u2019t approving faster\u2014it\u2019s letting go safely.';
  var TRUST_BEATS = [
    {
      heading: 'Know who holds the keys.',
      copy: 'Before handing off payments, Aisha needs certainty. Active Users and Pending Approval show everyone in the account and their exact role.',
      hook: 'Adding a new teammate shouldn\u2019t require a ticket to IT.'
    },
    {
      heading: 'Invite in one flow. Scope from day one.',
      copy: 'Aisha sets role, group, and sign-in method in a single form\u2014each hire gets only what their job needs.',
      hook: 'Trust is easier when the downside is capped.'
    },
    {
      heading: 'Delegate the routine. Cap the mistake.',
      copy: 'Daily and per-payment limits let the team pay routine bills without waking Aisha\u2014while keeping big money behind her approval.',
      hook: 'Three years of growth. Three worries answered.'
    }
  ];

  function build(world) {
    if (!world) return;
    add(world, {
      section: '04',
      live: true,
      ask: 'Growth without clutter.',
      lead: 'Most enterprise tools punish growth with a busier screen. Here, Aisha\u2019s home screen keeps the exact same bones\u2014Cashflow first, then Send Money for one-tap repeats, then multi-entity cards and My Task (Oliver Davis) right where her thumb already goes.',
      hook: GROW_HOOK,
      frames: STEPS.map(function (step) {
        return { src: IMG + step.src, alt: step.alt };
      }),
      mark: 'Growth without clutter.'
    });
    TRUST.forEach(function (point, i) {
      var beat = TRUST_BEATS[i];
      add(world, {
        section: i === 0 ? '05' : '',
        live: i === 0,
        ask: beat.heading,
        lead: beat.copy,
        why: point.why,
        hook: beat.hook,
        device: 'phone',
        src: point.src,
        alt: point.alt,
        chain: 'trust',
        motion: 'push',
        stamp: true,
        mark: beat.heading
      });
    });
    add(world, {
      section: '06',
      live: true,
      ask: 'One bank. Three chapters. Zero migrations.',
      answers: [
        { num: '01 Freelancer', text: 'Earnings sits under her balance.' },
        { num: '02 Shop of two', text: 'She can see what is really hers, and a payment can repeat monthly.' },
        { num: '03 Mid-size', text: 'One list, one slide.' }
      ],
      mark: 'Three chapters'
    });
    var end = endCard();
    end.classList.add('is-band');
    var sub = el('p', 'cbx-poster__lead', 'AI \u00b7 Sales \u00b7 Agents that call, dashboards that read.');
    end.insertBefore(sub, end.querySelector('button'));
    world.appendChild(end);
  }

  function bind() {
    var root = document.querySelector('[data-cbx-end]');
    if (root) root.dataset.ready = '1';
  }

  function kill() {}

  return { build: build, bind: bind, kill: kill };
})();
