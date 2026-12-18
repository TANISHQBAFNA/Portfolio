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
        { worry: '', does: 'Earnings sits right under her balance: 2,164,200.00 AED.', why: 'A freelancer checks between jobs, on her phone. Money in sits right next to her total, so she knows if the client paid without opening a statement.', shot: 'home', deskShot: 'dash', device: 'phone' },
        { worry: 'What’s in the business today?', does: 'On the laptop, Cash Overview comes first: 4,369,500.50 AED.', why: 'At her desk she wants the whole business at once. The total comes first, and each account sits one click below it.', shot: 'home', deskShot: 'dash', device: 'desk' }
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
        { worry: 'Is this money really mine?', does: 'Liquidity shows the cash she can use: 7,106,211.00 AED.', why: 'An overdraft looks like money but isn\'t hers. We split her own cash from her credit line, so salary never comes out of borrowed money by mistake.', shot: 'liq', device: 'phone' },
        { worry: 'When does the rest free up?', does: 'Deposits show what frees up in 7 days and in 30 days.', why: 'Payday is fixed; deposits are not. Showing when locked money frees up turns "can I?" into "when can I?".', shot: 'liq', device: 'phone' },
        { worry: 'Can it repeat by itself?', does: 'She sets it once. Frequency: Monthly.', why: 'Salary is the same every month. Setting it once removes a monthly chore and the risk of a missed payday.', shot: 'recur', device: 'phone' }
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
        { worry: 'What needs me right now?', does: 'My Task lists each request waiting for her yes.', why: 'With eight people, requests reach her from everywhere. One list, in a place she already looks, means nothing waits because she missed a message.', shot: 'task', device: 'phone' },
        { worry: 'Can I approve from my phone?', does: 'She slides to approve, right in Payment Details.', why: 'She approves between meetings. A slide is quick but hard to trigger by accident, and the payment details are in front of her as she says yes.', shot: 'slide', device: 'phone' },
        { worry: 'Who started this, and who is next?', does: 'Adnan Ali started the Al Futtaim Group LLC payment. Micheal J Davis is next.', why: 'Approvals stall when nobody knows whose turn it is. Showing who started it and who is next tells her who to chase.', shot: 'detail', device: 'desk' },
        { worry: 'What kind of request is this?', does: 'Pending Approvals groups requests by kind, with a count on each.', why: 'She clears similar requests together, and the count on each group shows the size of the job before she starts.', shot: 'queue', device: 'desk' }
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
          kicker: '03 · How our bank answers her',
          ask: point.worry || chapter.ask,
          does: point.does,
          why: point.why,
          device: point.device,
          src: shot.src,
          alt: shot.alt,
          stamp: true,
          mark: 'How our bank answers her'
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
