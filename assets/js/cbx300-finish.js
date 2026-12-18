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

  function build(world) {
    if (!world) return;
    STEPS.forEach(function (step, i) {
      add(world, {
        section: i === 0 ? '04' : '',
        live: i === 0,
        kicker: '04 · The app grows with her',
        ask: i === 0 ? 'Her business got bigger. The app kept up.' : step.cap,
        lead: i === 0 ? LEAD : '',
        does: i === 0 ? step.cap : '',
        device: 'phone',
        src: IMG + step.src,
        alt: step.alt,
        stamp: true,
        mark: 'The app grows with her'
      });
    });
    TRUST.forEach(function (point, i) {
      add(world, {
        section: i === 0 ? '05' : '',
        live: i === 0,
        kicker: i === 0 ? '05 · Trust and team' : '05 · Who is on my team?',
        ask: i === 0 ? 'Who is on my team?' : point.worry,
        does: i === 0 ? point.worry + ' ' + point.does : point.does,
        why: point.why,
        device: 'phone',
        src: point.src,
        alt: point.alt,
        stamp: true,
        mark: 'Trust and team'
      });
    });
    QS.forEach(function (item, i) {
      add(world, {
        section: i === 0 ? '06' : '',
        live: i === 0,
        kicker: '06 · Her business got bigger',
        ask: i === 0 ? 'Her business got bigger. Her worries got smaller.' : item.q,
        does: item.q + ' ' + item.a,
        device: 'phone',
        src: IMG + item.src,
        alt: item.alt,
        stamp: true,
        mark: 'Her worries got smaller'
      });
    });
    world.appendChild(endCard());
    var end = world.lastElementChild;
    var prev = end && end.previousElementSibling;
    if (prev && !prev.classList.contains('is-band')) end.classList.add('is-band');
  }

  function bind() {
    var root = document.querySelector('[data-cbx-end]');
    if (root) root.dataset.ready = '1';
  }

  function kill() {}

  return { build: build, bind: bind, kill: kill };
})();
