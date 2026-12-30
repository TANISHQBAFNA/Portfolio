/**
 * SME Section 03 — How our bank answers her.
 * One screen per beat. The questions and the reasons are the original copy.
 * Lisa Charlie stays the bank in the screens. Aisha is the story.
 */
window.SmeAnswers = (function () {
  'use strict';

  var IMG = 'assets/img/sme/';

  /* A cut from a phone screen or a web screen. cut: { at: [x, y, w, h] in percent } or { crops: [...] }. */
  function screen(file, label, alt, cut) {
    return Object.assign({ src: IMG + file + '.webp', label: label, alt: alt, phone: true }, cut);
  }
  function web(file, label, alt, cut) {
    cut = Object.assign({ nat: 2880 }, cut);
    return Object.assign({ src: IMG + file + '.webp', label: label, alt: alt }, cut);
  }

  var CHAPTERS = [
    {
      id: 'solo',
      ask: 'Can I last until the client\u00a0pays?',
      pointers: [
        {
          heading: 'See balance, income, and spending.',
          ux: {
            problem: 'She checks her phone quickly and has no time to read a full bank statement.',
            decision: 'Put today\u2019s money on the home screen, so she does not have to open a statement.',
            tradeoff: 'Shows totals only. Monthly breakdowns are one tap deeper.',
            system: 'Card, amount text, icon tile.'
          },
          hook: 'Lisa Charlie is the bank here, Aisha the customer. Next: every account.',
          visual: 'panels', layout: 'top', rows: 'minmax(0, 1.4fr) minmax(0, 1fr)',
          panels: [
            screen('s04-grow-1-home-3', 'Cashflow card', 'Phone: the home screen and its Cashflow card', { at: [0, 22.2, 100] }),
            screen('s04-cash-earnings-2', 'Earnings', 'Phone: earnings on the Cashflow card', { at: [14, 14, 72, 72], only: false, phone: false, full: IMG + 's04-grow-1-home-3.webp' }),
            screen('s04-cash-spendings-2', 'Spending', 'Phone: spending on the Cashflow card', { at: [14, 14, 72, 72], only: false, phone: false, full: IMG + 's04-grow-1-home-3.webp' })
          ]
        },
        {
          heading: 'All accounts in one view.',
          ux: {
            problem: 'Money sits across multiple accounts. Checking each one separately is slow.',
            decision: 'Start with the whole business, so she can spot a low account without opening each one.',
            tradeoff: 'Current accounts appear first. Savings, deposits, and loans live behind tabs.',
            system: 'Tabs with counts, account cards, quick links.'
          },
          hook: 'Next, she hires her first employee and needs to pay a monthly salary.',
          visual: 'panels', layout: 'top', rows: 'minmax(0, 1.9fr) minmax(0, 1fr)',
          panels: [
            web('s03-ch1-web-dashboard-2', 'Total balance', 'Laptop: Cash Overview with the total and the current accounts', { at: [15.8, 9, 62], marks: [[17, 19.4, 14, 7.6]] }),
            web('s03-ch1-web-dashboard-2', 'Account card', 'Laptop: the Operating account card with its balance', { at: [38.7, 30, 18, 12.2] }),
            web('s03-ch1-web-dashboard-2', 'Low balance', 'Laptop: the low balance alert on the Collections account', { at: [72.8, 48.2, 25.2, 16.2] })
          ]
        }
      ]
    },
    {
      id: 'hire',
      ask: 'Can I make payroll without the overdraft?',
      pointers: [
        {
          heading: 'Separate your cash from your overdraft.',
          ux: {
            problem: 'Overdraft limits and locked deposits can look like spendable cash during payroll.',
            decision: 'Keep the 106,211 AED she owns apart from the 30,000 AED she can borrow. In one total, salary could come out of credit without her noticing.',
            tradeoff: 'The top total includes credit, so she reads the breakdown below it.',
            system: 'Amount text, data fields, timeline.'
          },
          hook: 'Next: setting up a repeating salary payment.',
          visual: 'panels', layout: 'stack', rows: 'minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 1.3fr)',
          panels: [
            screen('s03-liquidity-total-2', 'Liquidity', 'Phone: total liquidity, credit included', { at: [0, 35, 100, 34], only: false, phone: false, full: IMG + 's03-ch2-phone-liquidity-2.webp' }),
            screen('s03-ch2-phone-liquidity-2', 'Hers vs overdraft', 'Phone: current account plus overdraft, shown apart', { at: [7.5, 41.6, 85, 15.2] }),
            screen('s03-ch2-phone-liquidity-2', 'Deposits unlock', 'Phone: deposits maturing in 7 and 30 days', { at: [7.5, 60.4, 85, 23.6] })
          ]
        },
        {
          heading: 'Set up a monthly payment once.',
          ux: {
            problem: 'Repeating the same salary transfer every month is slow and easy to forget.',
            decision: 'Let her set salary up once as a recurring payment, so payday is not another date to remember.',
            tradeoff: 'Takes a bit longer to set up once, then runs automatically every month.',
            system: 'Toggle, amount field, primary button.'
          },
          hook: 'With 25 people, approvals start piling up.',
          visual: 'panels', layout: 'flow',
          panels: [
            screen('flow-salary-1-send', 'Switch it on', 'Phone: the Recurring Payment switch, on', { at: [5, 21.3, 90, 6.4] }),
            screen('flow-salary-2-amount', 'Amount, once', 'Phone: payment amount field and available limit', { at: [3, 44.2, 94, 12.6] }),
            screen('flow-salary-3-review', 'Then monthly', 'Phone: recurring payment, start date and frequency', { at: [2.5, 69.5, 95, 21.5] })
          ]
        }
      ]
    },
    {
      id: 'team',
      ask: 'What\u2019s waiting on my approval?',
      pointers: [
        {
          heading: 'All pending approvals in one list.',
          ux: {
            problem: 'Payments, bills, and payroll all wait for approval. Missing one delays the team.',
            decision: 'Put every kind of request in one list, so she has one place to check instead of several.',
            tradeoff: 'Each row shows amount, type, and status, so fewer rows fit on screen.',
            system: 'Filter chips, date chip, status badge, search.'
          },
          hook: 'Next: approving payments safely.',
          visual: 'panels', layout: 'stack',
          panels: [
            screen('s03-ch3-phone-mytask-2', 'Filter by type', 'Phone: My Task', { at: [0, 6.2, 100], marks: [[1, 13.4, 98, 5]] }),
            screen('s03-ch3-phone-mytask-2', 'A bill', 'Phone: a utilities bill waiting for approval', { at: [3, 46.6, 94, 14] }),
            screen('s03-ch3-phone-mytask-2', 'A salary run', 'Phone: a salary payment with three failed validations', { at: [3, 61.4, 94, 16] })
          ]
        },
        {
          heading: 'Slide + OTP to prevent accidental payments.',
          ux: {
            problem: 'Approving on a phone while busy makes accidental taps risky.',
            decision: 'Ask for two deliberate steps. A slide is quick but hard to trigger by accident, and nothing is approved until the code is entered.',
            tradeoff: 'Slower than a single tap, which prevents costly mistakes.',
            system: 'Slide control, status badge, one-time code boxes.'
          },
          hook: 'Small approvals happen on mobile. Larger queues move to desktop.',
          visual: 'panels',
          fold: { layout: 'row', panels: [
            screen('s03-ch3-phone-slide-to-approve', 'Slide to approve', 'Phone: payment details with the Slide to Approve control', { end: true, marks: [[1.5, 89.5, 97, 9.5]] }),
            screen('flow-approve-3-approving', 'Approving', 'Phone: the payment being approved', { end: true, marks: [[1.5, 89.5, 97, 9.5]] }),
            screen('flow-approve-4-otp', 'One-time code', 'Phone: one-time code with six boxes', { at: [0, 5.6, 100] }),
            screen('flow-approve-5-done', 'Approved', 'Phone: payment approved', { at: [0, 8, 100] })
          ] }
        },
        {
          heading: 'See how many payments need approval.',
          ux: {
            problem: 'Before starting approvals, she needs to know how much is pending.',
            decision: 'Show the size of the job first, then let her clear routine payments without opening each one.',
            tradeoff: 'Counts and filters push the list down slightly so the workload is clear first.',
            system: 'Filter chips, checkboxes, status badges.'
          },
          hook: 'For larger payments, she opens the full details first.',
          visual: 'panels', layout: 'top', rows: 'minmax(0, 1.2fr) minmax(0, 1fr)',
          panels: [
            web('s03-ch3-web-pending-approvals-2', 'Three counts first', 'Laptop: the pending approval page', { at: [15.8, 9, 84], marks: [[16.4, 17.8, 82.3, 10.4]] }),
            web('s03-ch3-web-pending-approvals-2', 'Waiting rows', 'Laptop: two payments waiting, with who they pay', { at: [17.8, 46.5, 27, 26.5] }),
            web('s03-ch3-web-pending-approvals-2', 'Decide in place', 'Laptop: the amounts with approve and reject buttons', { at: [83.6, 46.5, 15, 26.5] })
          ]
        },
        {
          heading: 'Check the invoice and approval history first.',
          ux: {
            problem: 'Someone else created the payment. She needs proof before approving.',
            decision: 'Make the proof part of the approval: what the payment is for, who started it, and whose turn it is.',
            tradeoff: 'Slower than approving from the list, but she sees what she is signing for first.',
            system: 'Approval trail, data fields, Reject and Approve buttons.'
          },
          hook: 'As her business grows, the same home screen adapts.',
          visual: 'panels', layout: 'focal',
          panels: [
            web('s03-ch3-web-approve-payment', 'Invoice and details', 'Laptop: the payment', { at: [15.6, 4, 56], marks: [[16.5, 58.5, 55, 14.6]] }),
            web('s03-ch3-web-approve-payment', 'Trail, then decide', 'Laptop: the approval trail with Reject and Approve buttons', { at: [16.5, 74.2, 55, 24] })
          ]
        }
      ]
    }
  ];

  function build() {
    var frag = document.createDocumentFragment();
    CHAPTERS.forEach(function (chapter) {
      chapter.pointers.forEach(function (point) {
        frag.appendChild(window.SmePoster.make({
          act: 'answers',
          visual: point.visual,
          layout: point.layout,
          rows: point.rows,
          columns: point.columns,
          panels: point.panels,
          fold: point.fold,
          label: chapter.ask,
          ask: point.heading,
          ux: point.ux,
          hook: point.hook
        }));
      });
    });
    return frag;
  }

  return { build: build };
})();
