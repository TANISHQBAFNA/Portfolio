/**
 * CBX300 Section 03 — How our bank answers her.
 * One screen per beat. The questions and the reasons are the original copy.
 * Lisa Charlie stays the bank in the screens. Aisha is the story.
 */
window.Cbx300Answers = (function () {
  'use strict';

  var IMG = 'assets/img/cbx300/';

  var CHAPTERS = [
    {
      id: 'solo',
      ask: 'Did the client pay\u00a0yet?',
      phoneShots: [
        { id: 'home', src: IMG + 's03-ch1-phone-home.png', alt: 'CBX300 phone · Home' }
      ],
      deskShots: [
        { id: 'dash', src: IMG + 's03-ch1-web-dashboard.png', alt: 'CBX300 web · Dashboard' }
      ],
      pointers: [
        { heading: 'One glance between jobs.', copy: 'Aisha opens her phone with thirty seconds before her next meeting. She doesn\u2019t want a statement\u2014she wants proof the invoice landed. Earnings (2,164,200.00 AED) sits right under her balance.', hook: 'Phone gives her the pulse. At night, at her desk, she wants the whole picture.', why: 'A freelancer checks between jobs, on her phone. Money in sits right next to her total, so she knows if the client paid without opening a statement.', shot: 'home', device: 'phone' },
        { heading: 'The full business, above the fold.', copy: 'Back at her laptop, Aisha zooms out. Cash Overview (4,369,500.50 AED) comes first, with every account one click below.', hook: 'Solo was about money coming in. Hiring Lina makes it about money going out\u2014on time.', why: 'At her desk she wants the whole business at once. The total comes first, and each account sits one click below it.', shot: 'dash', device: 'desk' }
      ]
    },
    {
      id: 'hire',
      ask: 'Can I afford her salary this month?',
      phoneShots: [
        { id: 'liq', src: IMG + 's03-ch2-phone-liquidity.png', alt: 'CBX300 phone · Liquidity' },
        { id: 'recur', src: IMG + 's03-ch2-phone-recurring.png', alt: 'CBX300 phone · Recurring payment' }
      ],
      pointers: [
        { heading: 'Never pay salary from an overdraft.', copy: 'Payday is three days away. Aisha checks Liquidity: her real usable cash (7,106,211.00 AED) is cleanly separated from her credit line.', hook: 'She knows what\u2019s hers today\u2014now she needs to know what unlocks before rent is due.', why: 'An overdraft looks like money but isn\'t hers. We split her own cash from her credit line, so salary never comes out of borrowed money by mistake.', shot: 'liq', device: 'phone', chain: 'shop', motion: 'pan-top' },
        { heading: 'Locked money gets a countdown.', copy: 'Fixed deposits don\u2019t help if she can\u2019t see when they clear. Right below her cash, Deposits show what frees up in 7 days and 30 days.', hook: 'She can cover Lina\u2019s salary. Now she never wants to repeat this math on the 28th again.', why: 'Payday is fixed; deposits are not. Showing when locked money frees up turns "can I?" into "when can I?".', shot: 'liq', device: 'phone', chain: 'shop', motion: 'pan-down' },
        { heading: 'Set once. Never miss payday.', copy: 'Aisha sets Lina\u2019s transfer to Frequency: Monthly and closes the app. One less date to carry in her head.', hook: 'That worked for two people. Six hires later, the problem isn\u2019t one salary\u2014it\u2019s twenty requests a day.', why: 'Salary is the same every month. Setting it once removes a monthly chore and the risk of a missed payday.', shot: 'recur', device: 'phone', chain: 'shop', motion: 'push', fit: 'sheet' }
      ]
    },
    {
      id: 'team',
      ask: 'Who’s waiting on me today?',
      phoneShots: [
        { id: 'task', src: IMG + 's03-ch3-phone-mytask.png', alt: 'CBX300 phone · My Task' },
        { id: 'slide', src: IMG + 's03-ch3-phone-slide-to-approve.png', alt: 'CBX300 phone · Slide to approve' }
      ],
      deskShots: [
        { id: 'queue', src: IMG + 's03-ch3-web-pending-approvals.png', alt: 'CBX300 web · Pending approvals' },
        { id: 'detail', src: IMG + 's03-ch3-web-approve-payment.png', alt: 'CBX300 web · Payment detail and approval trail' }
      ],
      pointers: [
        { heading: 'Every \u201cneed your yes\u201d in one place.', copy: 'Requests used to hide in chats, email, and hallway nudges. Now My Task gathers every pending item right where Aisha already checks her cash.', hook: 'Seeing the queue is half the job. Clearing it before the elevator doors open is the other half.', why: 'With eight people, requests reach her from everywhere. One list, in a place she already looks, means nothing waits because she missed a message.', shot: 'task', device: 'phone', chain: 'task', motion: 'push' },
        { heading: 'Fast enough for a hallway. Safe enough for a wire.', copy: 'Between client calls, Aisha reviews the amount and slides to approve right inside Payment Details.', hook: 'Quick approvals happen on the phone. Complex supplier chains happen at her desk.', why: 'She approves between meetings. A slide is quick but hard to trigger by accident, and the payment details are in front of her as she says yes.', shot: 'slide', device: 'phone', chain: 'task', motion: 'push' },
        { heading: 'Every handoff, in plain sight.', copy: 'A vendor asks why an invoice hasn\u2019t cleared. One look at the trail: Adnan Ali started the Al Futtaim Group LLC payment; Micheal J Davis is next.', hook: 'When the queue hits double digits, one-by-one breaks down.', why: 'Approvals stall when nobody knows whose turn it is. Showing who started it and who is next tells her who to chase.', shot: 'detail', device: 'desk', chain: 'desk', motion: 'cross' },
        { heading: 'Know the size of the job before you start.', copy: 'Pending Approvals groups requests by type with live counts\u2014so Aisha clears payroll, vendors, and transfers in focused sweeps.', hook: 'Three stages of pressure\u2014yet look at Aisha\u2019s home screen across all three.', why: 'She clears similar requests together, and the count on each group shows the size of the job before she starts.', shot: 'queue', device: 'desk', chain: 'desk', motion: 'cross' }
      ]
    }
  ];

  function findShot(list, id) {
    var found = null;
    (list || []).forEach(function (shot) {
      if (shot.id === id) found = shot;
    });
    return found || (list && list[0]) || null;
  }

  function build() {
    var frag = document.createDocumentFragment();
    var first = true;
    CHAPTERS.forEach(function (chapter) {
      chapter.pointers.forEach(function (point) {
        var list = point.device === 'desk' ? chapter.deskShots : chapter.phoneShots;
        var shot = findShot(list, point.shot);
        var node = window.Cbx300Poster.make({
          section: first ? '03' : '',
          live: first,
          ask: point.heading,
          lead: point.copy,
          why: point.why,
          hook: point.hook,
          device: point.device,
          src: shot.src,
          alt: shot.alt,
          chain: point.chain,
          motion: point.motion,
          fit: point.fit,
          stamp: true,
          mark: point.heading
        });
        if (first) node.setAttribute('data-cbx-answers', '');
        first = false;
        frag.appendChild(node);
      });
    });
    return frag;
  }

  function bind() {
    var root = document.querySelector('[data-cbx-answers]');
    if (root) root.dataset.ready = '1';
  }

  function kill() {}

  return { build: build, bind: bind, kill: kill };
})();
