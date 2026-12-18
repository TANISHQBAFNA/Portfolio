/**
 * CBX300 product posters. One device per beat.
 * Lisa Charlie stays the bank in the screens. Aisha is the story.
 */
window.Cbx300Answers = (function () {
  'use strict';

  var IMG = 'assets/img/cbx300/';
  var POSTERS = [
    {
      timeline: '01', stage: 'Freelancer', mark: 'Timeline 01 · Freelancer', section: '02', live: true,
      device: 'phone', src: IMG + 's03-ch1-phone-home.png', alt: 'Phone home, earnings under the balance',
      ask: 'Did the client pay yet?', em: 'pay',
      does: 'Earnings sits right under her balance: 2,164,200.00 AED.',
      why: 'A freelancer checks between jobs, on her phone. Money in sits right next to her total, so she knows if the client paid without opening a statement.',
      trade: 'The other cut buried earnings inside a statement she had to open.'
    },
    {
      timeline: '01', stage: 'Freelancer', mark: 'Timeline 01 · Freelancer',
      device: 'desk', src: IMG + 's03-ch1-web-dashboard.png', alt: 'Web dashboard, cash overview first',
      ask: 'What’s in the business today?', em: 'business',
      does: 'On the laptop, Cash Overview comes first: 4,369,500.50 AED.',
      why: 'At her desk she wants the whole business at once. The total comes first, and each account sits one click below it.',
      trade: 'The other cut led with a chart, and the total came second.'
    },
    {
      timeline: '02', stage: 'First Hire', mark: 'Timeline 02 · First Hire', section: '03', live: true,
      device: 'phone', src: IMG + 's03-ch2-phone-liquidity.png', alt: 'Phone liquidity',
      ask: 'Can I afford her salary this month?', em: 'salary',
      does: 'Liquidity shows the cash she can use: 7,106,211.00 AED.',
      why: 'An overdraft looks like money but isn\'t hers. We split her own cash from her credit line, so salary never comes out of borrowed money by mistake.',
      trade: 'The other cut treated the overdraft as cash she could spend.'
    },
    {
      timeline: '02', stage: 'First Hire', mark: 'Timeline 02 · First Hire',
      device: 'phone', src: IMG + 's03-ch2-phone-liquidity.png', alt: 'Phone deposits freeing up',
      ask: 'When does the rest free up?', em: 'free',
      does: 'Deposits show what frees up in 7 days and in 30 days.',
      why: 'Payday is fixed; deposits are not. Showing when locked money frees up turns "can I?" into "when can I?".',
      trade: 'The other cut showed a balance and hid the date it frees up.'
    },
    {
      timeline: '02', stage: 'First Hire', mark: 'Timeline 02 · First Hire',
      device: 'phone', src: IMG + 's03-ch2-phone-recurring.png', alt: 'Phone recurring payment',
      ask: 'Can it repeat by itself?', em: 'repeat',
      does: 'She sets it once. Frequency: Monthly.',
      why: 'Salary is the same every month. Setting it once removes a monthly chore and the risk of a missed payday.',
      trade: 'The other cut made her rebuild the salary payment every month.'
    },
    {
      timeline: '03', stage: 'Growing Team', mark: 'Timeline 03 · Growing Team', section: '04', live: true,
      device: 'phone', src: IMG + 's03-ch3-phone-mytask.png', alt: 'Phone my task',
      ask: 'What needs me right now?', em: 'right',
      does: 'My Task lists each request waiting for her yes.',
      why: 'With eight people, requests reach her from everywhere. One list, in a place she already looks, means nothing waits because she missed a message.',
      trade: 'The other cut left requests in chat, where they get missed.'
    },
    {
      timeline: '03', stage: 'Growing Team', mark: 'Timeline 03 · Growing Team',
      device: 'phone', src: IMG + 's03-ch3-phone-slide-to-approve.png', alt: 'Phone slide to approve',
      ask: 'Can I approve from my phone?', em: 'phone',
      does: 'She slides to approve, right in Payment Details.',
      why: 'She approves between meetings. A slide is quick but hard to trigger by accident, and the payment details are in front of her as she says yes.',
      trade: 'The other cut used a confirm dialog she could tap by accident.'
    },
    {
      timeline: '03', stage: 'Growing Team', mark: 'Timeline 03 · Growing Team',
      device: 'desk', src: IMG + 's03-ch3-web-approve-payment.png', alt: 'Web payment approval',
      ask: 'Who started this, and who is next?', em: 'next',
      does: 'Adnan Ali started the Al Futtaim Group LLC payment. Micheal J Davis is next.',
      why: 'Approvals stall when nobody knows whose turn it is. Showing who started it and who is next tells her who to chase.',
      trade: 'The other cut hid who started the payment and who is next.'
    },
    {
      timeline: '03', stage: 'Growing Team', mark: 'Timeline 03 · Growing Team',
      device: 'desk', src: IMG + 's03-ch3-web-pending-approvals.png', alt: 'Web pending approvals',
      ask: 'What kind of request is this?', em: 'kind',
      does: 'Pending Approvals groups requests by kind, with a count on each.',
      why: 'She clears similar requests together, and the count on each group shows the size of the job before she starts.',
      trade: 'The other cut was one long list, with no count per kind.'
    }
  ];

  function build() {
    var frag = document.createDocumentFragment();
    POSTERS.forEach(function (p, i) {
      var node = window.Cbx300Poster.make(p);
      if (i === 0) node.setAttribute('data-cbx-answers', '');
      frag.appendChild(node);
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
