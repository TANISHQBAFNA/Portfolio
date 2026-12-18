/**
 * CBX300 later posters: the app as it grows, trust, and the close.
 * Lisa Charlie stays the bank in the screens. Aisha is the story.
 */
window.Cbx300Finish = (function () {
  'use strict';

  var IMG = 'assets/img/cbx300/';

  var GROW = [
    {
      timeline: '03', stage: 'Growing Team', mark: 'Timeline 03 · Growing Team',
      device: 'phone', src: IMG + 's04-grow-1-home-min.png', alt: 'Phone cashflow',
      ask: 'Her business got bigger. The app kept up.', em: 'bigger',
      does: 'Balance first. Cashflow shows what is available, with Earnings and Spendings right under it, so she reads her position in one glance.',
      why: 'New tools show up in the places she already looks.',
      trade: 'The other cut added a new home for every new tool.'
    },
    {
      timeline: '03', stage: 'Growing Team', mark: 'Timeline 03 · Growing Team',
      device: 'phone', src: IMG + 's04-grow-2-home.png', alt: 'Phone send money',
      ask: 'A repeat payment is one tap.', em: 'one tap',
      does: 'Send Money shows saved people, so a repeat payment is one tap, not a search.',
      why: 'The people she pays stay on the home she already opens.',
      trade: 'The other cut made a repeat payment start from search.'
    },
    {
      timeline: '03', stage: 'Growing Team', mark: 'Timeline 03 · Growing Team',
      device: 'phone', src: IMG + 's04-grow-3-multi-entity.png', alt: 'Phone more than one business',
      ask: 'More than one business, same home.', em: 'same home',
      does: 'More cards sit beside Cashflow, and My Task lists Oliver Davis in the place she already looks.',
      why: 'A second business does not mean a second product to learn.',
      trade: 'The other cut hid the second business on another login.'
    }
  ];

  var TRUST = [
    {
      timeline: '04', stage: 'Trust & Control', mark: 'Timeline 04 · Trust & Control', section: '05', live: true,
      device: 'phone', src: IMG + 's05-user-management.png', alt: 'Phone user management',
      ask: 'Who is on my team?', em: 'team',
      does: 'Two lists: Active Users and Pending Approval, each person with a role.',
      why: 'Access to the business account is a trust question. Seeing who is in and who is still waiting keeps her in control as the team grows.',
      trade: 'The other cut showed access only to an admin on a laptop.'
    },
    {
      timeline: '04', stage: 'Trust & Control', mark: 'Timeline 04 · Trust & Control',
      device: 'phone', src: IMG + 's05-access-roles.png', alt: 'Phone access and roles',
      ask: 'What can a new person do?', em: 'person',
      does: 'The form sets the role, the group, and how they sign in.',
      why: 'She should not need IT to add someone. Role and sign-in are set at the door, so a new hire gets only what the job needs.',
      trade: 'The other cut sent a new hire to IT before they could sign in.'
    },
    {
      timeline: '04', stage: 'Trust & Control', mark: 'Timeline 04 · Trust & Control',
      device: 'phone', src: IMG + 's05-limits.png', alt: 'Phone limits',
      ask: 'What if someone pays too much?', em: 'too much',
      does: 'Each person has a limit per day and per payment.',
      why: 'Limits let her hand off payments without signing every one, and still cap the cost of a mistake.',
      trade: 'The other cut made her sign every payment herself.'
    }
  ];

  var CLOSE = [
    {
      timeline: '04', stage: 'Trust & Control', mark: 'Timeline 04 · Trust & Control', section: '06', live: true,
      device: 'phone', src: IMG + 's03-ch1-phone-home.png', alt: 'Phone earnings under the balance',
      ask: 'Did the client pay yet?', em: 'pay',
      does: 'Earnings sits under her balance.',
      why: 'The answer stayed on the home she already opens.',
      trade: 'The other cut made the answer a report she had to run.'
    },
    {
      timeline: '04', stage: 'Trust & Control', mark: 'Timeline 04 · Trust & Control',
      device: 'phone', src: IMG + 's03-ch2-phone-liquidity.png', alt: 'Phone liquidity',
      ask: 'Can I afford her salary?', em: 'salary',
      does: 'She can see what is really hers, and a payment can repeat monthly.',
      why: 'Own cash and the monthly salary stay on one phone.',
      trade: 'The other cut split “can I?” and “every month?” across two tools.'
    },
    {
      timeline: '04', stage: 'Trust & Control', mark: 'Timeline 04 · Trust & Control',
      device: 'phone', src: IMG + 's03-ch3-phone-slide-to-approve.png', alt: 'Phone slide to approve',
      ask: 'Who’s waiting on me?', em: 'waiting',
      does: 'One list, one slide.',
      why: 'The yes is the same gesture she already trusts.',
      trade: 'The other cut turned a yes into a trail of screens.'
    }
  ];

  function addAll(world, rows) {
    rows.forEach(function (p) {
      world.appendChild(window.Cbx300Poster.make(p));
    });
  }

  function endCard() {
    var band = document.createElement('section');
    band.className = 'cbx-poster is-end';
    band.setAttribute('data-cbx-end', '');
    var kick = document.createElement('p');
    kick.className = 'cbx-poster__kicker';
    kick.textContent = 'Next project';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cbx-poster__next';
    btn.setAttribute('data-cbx-next', '');
    btn.textContent = 'Plootus.ai';
    band.appendChild(kick);
    band.appendChild(btn);
    return band;
  }

  function build(world) {
    if (!world) return;
    addAll(world, GROW);
    addAll(world, TRUST);
    addAll(world, CLOSE);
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
