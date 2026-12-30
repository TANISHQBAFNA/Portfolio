/**
 * Screen-page notes: the user's question, the real screen, and pins on the design choices.
 * Keys are the page headings. crop and pins are percent of the whole picture.
 * whole: the picture is the explanation, so no edge is ever cut; its value is the picture's own ground, which fills the rest.
 * rows: the screens stack, each as wide as the page.
 */
window.DesignNotes = {
  /* AI Workflow: the question only, the page keeps its drawing. */
  'AI answers fast, even when it drifts off track.': { q: 'Why does AI go off track?' },
  'Separate what is actually true from habit.': { q: 'What do we really know?' },
  'MDIL knows what is true. Resolve keeps AI on track.': { q: 'Who does which job?' },
  'Keep each problem\u2019s facts in its own box.': { q: 'Can one problem pollute another?' },
  'Real decisions shouldn\u2019t die inside old chats.': { q: 'Where did the \u201cwhy\u201d go?' },
  'Resolve picks the right part and blocks drift.': { q: 'What stops the AI drifting?' },
  '7 steps from messy problem to checked work.': { q: 'What happens, in what order?' },
  'Two thin helpers, kept outside the project copy.': { q: 'Where do the helpers live?' },
  'Same roles, applied to UI and design systems.': { q: 'Does this work for design?' },
  'Detects 15 shared components across 42 places.': { q: 'Is this row already built?' },
  'Same label, different rules across two products.': { q: 'Which \u201cPending Approval\u201d is ours?' },
  'One task, start to finish, with zero drift.': { q: 'How does one task get done?' },
  'Four stops catch drift before it ships.': { q: 'What if the AI guesses wrong?' },
  'See what breaks before editing one shared part.': { q: 'What will this edit break?' },
  'What works, what is untested, and what is next.': { q: 'So what works today?' },

  'See balance, income, and spending.': {
    q: 'Can I last until the client pays?',
    shots: [
      { src: 'sme/s04-grow-1-home-3.webp', phone: true, crop: [0, 6, 100, 54], label: 'Home',
        pins: [
          { x: 40, y: 13.6, focus: [2, 13.5, 56, 5.5], note: 'Active label fits 5 filters on one mobile row' },
          { x: 58, y: 33.6, focus: [2, 29.5, 54, 6.5], note: 'Today\u2019s balance leads so she skips statements' },
          { x: 40.5, y: 41.3, focus: [3, 39, 76, 6], note: 'In vs. out pairs together for a quick net check' }
        ] }
    ]
  },
  'All accounts in one view.': {
    q: 'How much do I have altogether?',
    shots: [
      { src: 'sme/s03-ch1-web-dashboard-2.webp', phone: false, crop: [15.8, 9.5, 84.2, 60], label: 'Cash Overview',
        pins: [
          { x: 29.8, y: 22.8, note: 'Combined total first, low accounts right below' },
          { x: 66.1, y: 19.8, note: 'Tab counts show where cash sits without clicking' },
          { x: 82, y: 58, note: 'Alert names account and threshold' }
        ] }
    ]
  },
  'Separate your cash from your overdraft.': {
    q: 'Which of this money is really mine?',
    shots: [
      { src: 'sme/s03-ch2-phone-liquidity-2.webp', phone: true, crop: [0, 19.5, 100, 66], label: 'Liquidity',
        pins: [
          { x: 68, y: 34.1, focus: [4, 29, 60, 7], note: 'Full capacity leads, cash vs. credit below' },
          { x: 86.4, y: 54.9, focus: [6, 50, 78, 6], note: 'Splits owned cash from overdraft before payday' },
          { x: 12.3, y: 75.3, focus: [7, 69, 44, 14], note: 'Dates show when locked deposits turn spendable' }
        ] }
    ]
  },
  'Set up a monthly payment once.': {
    q: 'Do I have to retype this monthly?',
    shots: [
      { src: 'sme/flow-salary-1-send.webp', phone: true, crop: [0, 6, 100, 49], label: 'Switch on',
        pins: [
          { x: 87.3, y: 24.6, note: 'One switch makes it recurring' }
        ] },
      { src: 'sme/flow-salary-2-amount.webp', phone: true, crop: [0, 12.5, 100, 63], label: 'Set amount',
        pins: [
          { x: 68.2, y: 54, note: 'Limit sits under the amount' }
        ] },
      { src: 'sme/flow-salary-3-review.webp', phone: true, crop: [0, 37, 100, 63], label: 'Review',
        pins: [
          { x: 29.5, y: 88.6, note: 'Schedule read back before confirming' }
        ] }
    ]
  },
  'All pending approvals in one list.': {
    q: 'What\u2019s stuck waiting on me?',
    shots: [
      { src: 'sme/s03-ch3-phone-mytask-2.webp', phone: true, crop: [0, 6, 100, 74], label: 'My Task',
        next: { src: 'sme/s03-ch3-phone-slide-to-approve.webp', focus: [3, 88, 78, 9], label: 'Payment Details', note: 'Next: open one, slide to approve' },
        pins: [
          { x: 79.9, y: 17.6, focus: [1, 13.3, 66, 4.5], note: 'Filters separate payroll, bills, and transfers' },
          { x: 84, y: 22.3, focus: [3, 19.3, 78, 6], note: 'Press and hold, so a stray tap selects nothing' },
          { x: 72, y: 74.3, focus: [3, 70, 64, 6], note: 'Failed validations surface before opening' }
        ] }
    ]
  },
  'Slide + OTP to prevent accidental payments.': {
    q: 'Could one stray tap send money?',
    shots: [
      { src: 'sme/s03-ch3-phone-slide-to-approve.webp', phone: true, crop: [0, 35, 100, 65], label: 'Slide',
        pins: [
          { x: 68.2, y: 92.5, note: 'Slide, not tap, to approve' }
        ] },
      { src: 'sme/flow-approve-3-approving.webp', phone: true, crop: [0, 35, 100, 65], label: 'Approving',
        pins: [
          { x: 71, y: 89.7, note: 'Spinner shows approval in progress' }
        ] },
      { src: 'sme/flow-approve-4-otp.webp', phone: true, crop: [0, 6, 100, 63], label: 'One-time code',
        pins: [
          { x: 50, y: 46, note: 'Six boxes, with a countdown' }
        ] },
      { src: 'sme/flow-approve-5-done.webp', phone: true, crop: [0, 16, 100, 84], label: 'Approved',
        pins: [
          { x: 75, y: 60.7, note: 'Copy, share, download the receipt' }
        ] }
    ]
  },
  'See how many payments need approval.': {
    q: 'How big is my approval pile?',
    shots: [
      { src: 'sme/s03-ch3-web-pending-approvals-2.webp', phone: false, crop: [15.8, 9.5, 84.2, 66], label: 'Pending Approval',
        pins: [
          { x: 88.8, y: 22.8, note: 'Filled card highlights the actionable queue' },
          { x: 30.2, y: 38.7, note: 'Multi-select clears routine approvals in batch' },
          { x: 93.8, y: 52.9, note: 'Inline actions skip details for small amounts' }
        ] }
    ]
  },
  'Check the invoice and approval history first.': {
    q: 'Who started this, and why?',
    shots: [
      { src: 'sme/s03-ch3-web-approve-payment.webp', phone: false, crop: [15.8, 34, 56, 65], label: 'Payment',
        pins: [
          { x: 43.9, y: 67.1, note: 'Invoice attached above the trail' },
          { x: 27.3, y: 84.8, note: 'Trail names maker and checker' },
          { x: 49.8, y: 93.6, note: 'Decision buttons come last' }
        ] }
    ]
  },
  'One home screen that adapts as the team grows.': {
    q: 'Will I have to relearn this?',
    shots: [
      { src: 'sme/s04-grow-1-home-3.webp', phone: true, crop: [0, 13, 100, 62], label: 'Sole proprietor',
        pins: [
          { x: 63.6, y: 51.8, note: 'First job: add a payee' }
        ] },
      { src: 'sme/s04-grow-2-home-2.webp', phone: true, crop: [0, 13, 100, 66], label: 'Small team',
        pins: [
          { x: 34.7, y: 52.7, note: 'Saved payees line up here' }
        ] },
      { src: 'sme/s04-grow-3-multi-entity-2.webp', phone: true, crop: [0, 20, 100, 70], label: 'Team of 25',
        pins: [
          { x: 50.6, y: 75.8, note: 'My Task joins home, counted' }
        ] }
    ]
  },
  'See who has access and who is waiting.': {
    q: 'Who can touch my company money?',
    shots: [
      { src: 'sme/s05-user-management.webp', phone: true, crop: [0, 6, 100, 75], label: 'User Management',
        next: { src: 'sme/s05-access-roles-2.webp', focus: [3, 14.5, 62, 7], label: 'Add New User', note: 'Next: set their access' },
        pins: [
          { x: 73.9, y: 16.2, focus: [18, 14.5, 64, 4.5], note: 'One full-width button to add' },
          { x: 57.4, y: 54.6, focus: [3, 52, 56, 14], note: 'Pending users get their own card' },
          { x: 75.6, y: 28.8, focus: [3, 27, 94, 8], note: 'Status badge on every person' }
        ] }
    ]
  },
  'Add a new user from mobile.': {
    q: 'Can I set them up myself?',
    shots: [
      { src: 'sme/s05-access-roles-2.webp', phone: true, crop: [0, 13, 100, 87], label: 'Add New User',
        from: { src: 'sme/s05-user-management.webp', focus: [20, 14, 60, 5], label: 'User Management', note: 'Starts at Add New User' },
        pins: [
          { x: 29, y: 30.7, focus: [3, 30, 56, 14], note: 'Required identity fields come before permissions' },
          { x: 33, y: 67.5, focus: [3, 59.5, 45, 12.5], note: 'Multi-select lets approvers pair OTP with backup' },
          { x: 80, y: 94.1, focus: [22, 91, 56, 6], note: 'CTA previews the next step to reduce drop-off' }
        ] }
    ]
  },
  'Set payment limits for each user.': {
    q: 'What if they send too much?',
    shots: [
      { src: 'sme/s05-limits.webp', phone: true, crop: [0, 22.5, 100, 77.5], label: 'Limits',
        from: { src: 'sme/s05-access-roles-2.webp', focus: [3, 14.5, 62, 7], label: 'Access & Roles', note: 'Earlier: Access & Roles' },
        pins: [
          { x: 72, y: 31.3, focus: [3, 28.5, 80, 8], note: 'Single choice avoids overlapping limit rules' },
          { x: 87.5, y: 44, focus: [3, 36.5, 94, 6], note: 'Plain rule copy prevents misconfigured caps' },
          { x: 34.1, y: 63.7, focus: [3, 59, 58, 26], grow: 1.9, note: 'Splits count, daily total, and per-payment risk' }
        ] }
    ]
  },
  'Update one token to rebrand every screen.': {
    q: 'Can one change restyle every screen?',
    shots: [
      { src: 'sme/ds-tokens-2.webp', phone: false, whole: '#f9fbfc', crop: [0, 3, 100, 93], label: 'Token chain',
        pins: [
          { x: 37.2, y: 12.2, focus: [0, 10, 100, 20], note: 'Three layers, read left to right' },
          { x: 89.4, y: 24.3, focus: [68, 17.5, 32, 13], note: 'Each chain ends on screen' },
          { x: 66, y: 83, focus: [46, 84, 38, 13], note: 'Status color skips component layer' }
        ] }
    ]
  },
  'One theme file recolors the whole app.': {
    q: 'Will it look like our bank?',
    shots: [
      { src: 'sme/s03-ch1-web-dashboard-2.webp', phone: false, crop: [0, 0, 100, 62], label: 'Base',
        pins: [
          { x: 34.5, y: 24.6, note: 'Base theme' }
        ] },
      { src: 'sme/ds-rebrand-blue.webp', phone: false, crop: [0, 0, 100, 62], label: 'Bank demo',
        pins: [
          { x: 34.5, y: 24.6, note: 'Same screen, one file changed' }
        ] }
    ]
  },
  '56 coded components synced with Figma.': {
    q: 'Will every button match the next?',
    shots: [
      { src: 'sme/ds-controls-2.webp', phone: false, whole: '#f9fbfc', crop: [0, 3, 100, 93], label: 'Controls',
        pins: [
          { x: 96.6, y: 52.4, note: 'Confirm controls are shared parts' }
        ] },
      { src: 'sme/ds-data.webp', phone: false, whole: '#f9fbfc', crop: [0, 3, 100, 96], label: 'Data',
        pins: [
          { x: 86.6, y: 83.4, note: 'Table reuses the status badge' }
        ] }
    ]
  },
  'One component set for light and dark mode.': {
    q: 'Does it still work after dark?',
    shots: [
      { src: 'sme/ds-controls-2.webp', phone: false, whole: '#f9fbfc', crop: [0, 3, 100, 93], label: 'Light',
        pins: [
          { x: 47.4, y: 44.8, note: 'One status word, one color' }
        ] },
      { src: 'sme/ds-controls-dark-2.webp', phone: false, whole: '#283037', crop: [0, 3, 100, 93], label: 'Dark',
        pins: [
          { x: 47.4, y: 44.8, note: 'Status colors hold in dark' }
        ] }
    ]
  },
  'I dropped the closed menu from my Figma design.': {
    q: 'Where do I find Bulk Payments?',
    shots: [
      { src: 'sme/s07-menu-figma.webp', phone: true, whole: '#eaf2ed', crop: [0, 0, 100, 100], label: 'Figma',
        pins: [
          { x: 74, y: 38.5, note: 'Figma: closed group, pages hidden' }
        ] },
      { src: 'sme/s07-menu-prototype.webp', phone: true, whole: '#e6f2e9', crop: [0, 0, 100, 100], label: 'Prototype',
        pins: [
          { x: 74, y: 88.5, note: 'Prototype: open group, one click away' }
        ] }
    ]
  },
  'Create an AI agent in 8 steps.': {
    q: 'Where do I even start?',
    shots: [
      { src: 'plootus/w2.webp', phone: false, crop: [16, 13, 46, 45], label: 'Agent type',
        pins: [
          { x: 33.1, y: 18.6, note: 'Named step bar shows progress' }
        ] },
      { src: 'plootus/w3.webp', phone: false, crop: [16, 24, 46, 45], label: 'Personality',
        pins: [
          { x: 52.5, y: 30.8, note: 'Sliders with named stops' }
        ] },
      { src: 'plootus/w5.webp', phone: false, crop: [16, 24, 46, 45], label: 'Messages',
        pins: [
          { x: 31.2, y: 41.5, note: 'Type @ to add variables' }
        ] },
      { src: 'plootus/w6.webp', phone: false, crop: [42, 53, 46, 45], label: 'Knowledge',
        pins: [
          { x: 71.1, y: 91, note: 'Save to Draft stays visible' }
        ] }
    ]
  },
  'Quick setup through a 9-question chat.': {
    q: 'Can I just answer a few questions?',
    shots: [
      { src: 'plootus/d-quick.webp', phone: false, crop: [25, 13, 50, 74], label: 'Quick Create',
        pins: [
          { x: 41.8, y: 29.1, note: 'Fixed 9-dot track removes open-ended chat anxiety' },
          { x: 56.2, y: 42.9, note: 'Prior answers stay visible without backtracking' },
          { x: 43.8, y: 78.1, note: 'Preset options speed setup and keep inputs clean' }
        ] }
    ]
  },
  'A dedicated field for telling callers it is an AI.': {
    q: 'Will my agent admit it\u2019s a bot?',
    shots: [
      { src: 'plootus/w3.webp', phone: false, crop: [14, 45, 72, 53], label: 'Personality',
        pins: [
          { x: 52, y: 81.5, focus: [5, 76, 90, 12], note: 'Pulled out of the prompt so compliance isn\u2019t buried' },
          { x: 38, y: 85.8, focus: [5, 80, 90, 12], note: 'Shows the exact trigger so replies sound natural' }
        ] }
    ]
  },
  'Set forbidden claims and warn when missing.': {
    q: 'Could my agent promise too much?',
    shots: [
      { src: 'plootus/w7.webp', phone: false, crop: [16, 25, 52, 38], label: 'Setup',
        pins: [
          { x: 25, y: 27.4, note: 'Splits banned claims from required guardrails' }
        ] },
      { src: 'plootus/d-safety.webp', phone: false, crop: [59.5, 22, 40.5, 35], label: 'On the agent',
        pins: [
          { x: 77.5, y: 30.8, note: 'Color coding lets reviewers scan risk fast' }
        ] },
      { src: 'plootus/d-missing.webp', phone: false, crop: [59, 9, 41, 35], label: 'Warning',
        pins: [
          { x: 78.8, y: 20.4, note: 'Warning blocks launching an unguarded agent' }
        ] }
    ]
  },
  'Make a test call and read the transcript.': {
    q: 'How will my agent actually sound?',
    shots: [
      { src: 'plootus/d-test-call.webp', phone: false, crop: [21.5, 6, 57, 88], label: 'Test call',
        pins: [
          { x: 45, y: 20.8, note: 'Test and Train are tabs' },
          { x: 57.2, y: 63.7, note: 'One green button starts it' },
          { x: 71.9, y: 87.6, note: 'Tip explains the live transcript' }
        ] }
    ]
  },
  'Different dashboards for CSO, Director, Manager, and Rep.': {
    q: 'Am I on track this quarter?',
    shots: [
      { src: 'plootus/d-cso.webp', phone: false, crop: [4, 4, 54, 52], label: 'CSO',
        pins: [
          { x: 11, y: 12.4, note: 'The role is named under the title' }
        ] },
      { src: 'plootus/d-director.webp', phone: false, crop: [26, 18, 52, 44], label: 'Director',
        pins: [
          { x: 58.8, y: 24.7, note: 'Filters change with the role' }
        ] },
      { src: 'plootus/d-manager.webp', phone: false, crop: [6, 52, 52, 46], label: 'Manager',
        pins: [
          { x: 26.2, y: 75.9, note: 'Reps ranked, each with progress' }
        ] },
      { src: 'plootus/d-agent.webp', phone: false, crop: [48, 32, 50, 46], label: 'Rep',
        pins: [
          { x: 91.9, y: 43.3, note: 'Commission gets its own panel' }
        ] }
    ]
  },
  'Track where leads drop off in the funnel.': {
    q: 'Where am I losing people?',
    shots: [
      { src: 'plootus/d-funnel.webp', phone: false, crop: [6, 30, 93, 70], label: 'Funnel',
        pins: [
          { x: 57.5, y: 59.6, note: 'Drop-off sits between stages so leaks pop fast' },
          { x: 82.5, y: 50, note: 'Counts anchor percentages to real pipeline size' },
          { x: 36, y: 83.2, note: 'Inner bar shows stage-to-stage survival rate' }
        ] }
    ]
  },
  'Approve new users and track role changes.': {
    q: 'Who gets into my workspace?',
    shots: [
      { src: 'plootus/d-users.webp', phone: false, crop: [6, 4, 94, 75], label: 'Users',
        pins: [
          { x: 60, y: 50, note: 'Pins pending requests first so access won\u2019t stall' }
        ] },
      { src: 'plootus/d-activity.webp', phone: false, crop: [14, 3, 72, 93], label: 'Activity log',
        pins: [
          { x: 31.2, y: 36.5, note: 'Audit log ties every role change to one owner' }
        ] }
    ]
  },
  'Mobile views for checking on the go.': {
    q: 'Can I check this between meetings?',
    shots: [
      { src: 'plootus/m-cso.webp', phone: true, crop: [0, 6, 100, 94], label: 'Dashboard',
        pins: [
          { x: 19.1, y: 93.9, note: 'Side rail becomes bottom bar' }
        ] },
      { src: 'plootus/m-funnel.webp', phone: true, crop: [0, 6, 100, 94], label: 'Funnel',
        pins: [
          { x: 62, y: 67.3, note: 'Losses stay labeled between stages' }
        ] }
    ]
  },
  'Shared color and button rules.': {
    q: 'Will my screens all look related?',
    shots: [
      { src: 'plootus/d-users-light-clean.webp', phone: false, rows: true, crop: [0, 0, 100, 50], label: 'Light theme',
        pins: [
          { x: 91, y: 16, note: 'Gradient marks the main action' }
        ] },
      { src: 'plootus/d-colors.webp', phone: false, crop: [0, 53, 100, 46], label: 'Colors',
        pins: [
          { x: 13, y: 70.6, note: 'Each accent has a job' }
        ] },
      { src: 'plootus/d-buttons.webp', phone: false, crop: [0, 44, 100, 48], label: 'Buttons',
        pins: [
          { x: 28.8, y: 65.5, note: 'Secondary buttons stay quiet outlines' }
        ] }
    ]
  }
};
