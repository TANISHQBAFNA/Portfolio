/**
 * AI workflow film — Multi Dimensional Intelligence Layer under Gemini.
 * User-facing name is never MSOCK.
 * Story grammar from Echo/Chris: claim first, Finding → Choice, no invented results.
 * Experience grammar from Iris: Infoviz scroll, Multiverse light/dark, transform not fade.
 * sme-gemini / index-multiverse.html is the generated study, not a live bank.
 */
window.MsockCase = (function () {
  'use strict';

  var META = {
    hook: 'AI can draw a screen. It cannot know which screen is allowed.',
    promise: 'I used a Multi Dimensional Intelligence Layer to turn the design system into connected knowledge — so generated UI stays on one grammar.',
    product: 'Agentic AI workflow · Multi Dimensional Intelligence Layer + Gemini · design system as knowledge, not a prompt',
    role: 'Design technologist — encode the design system, then generate from it',
    duration: 'Ongoing',
    status: 'System in use. Generated study exists. Measured outcomes still blank.',
    demo: 'The sme-gemini Multiverse file is a generated study. It is not a live bank.',
    finding: 'One design system the model can use. Not a longer prompt.'
  };

  var BEATS = [
    {
      id: 'cover',
      num: '',
      title: META.hook,
      recipe: 'cover',
      pin: true,
      layout: 'cover',
      captions: ['Generated study. Same cash and approval grammar as the live system.']
    },
    {
      id: 'scatter',
      num: '01',
      title: 'Prompts without a system.',
      body: 'Gemini can paint a dashboard in a pass. Without the live grammar underneath, the next pass invents a different one.',
      recipe: 'scatter',
      pin: true,
      decision: {
        kind: 'Finding',
        finding: 'Tokens, journeys, and rules lived in different files and heads. Every generate started from a blank prompt.',
        choice: 'Stop generating screens from vibes. Capture the design estate first.',
        ruledOut: 'Ruled out: a longer prompt. A longer prompt is still a prompt.'
      },
      captions: [
        'Figma here. Tokens there. Memory nowhere.',
        'Each pass looks finished. None of them share a grammar.',
        'The ask is not prettier output. The ask is one system.'
      ],
      ask: 'If I change a token, which screens break?'
    },
    {
      id: 'sock',
      num: '02',
      title: 'One capture, not a pile.',
      body: 'The Multi Dimensional Intelligence Layer starts with connected knowledge. Lists do not tell a model what depends on what.',
      recipe: 'sock',
      pin: true,
      decision: {
        kind: 'Finding',
        finding: 'Design knowledge was a list: tokens, components, journeys, rules. AI cannot act on a list.',
        choice: 'Encode the design system as connected units — from the user’s screen down to the rule that allows it.'
      },
      captions: [
        'Journeys and UI flows.',
        'Tokens and components.',
        'Business rules that a screen must honour.',
        'Seven layers. One capture. Evidence behind every link.'
      ],
      ask: 'Can two people look at the same object?'
    },
    {
      id: 'graph',
      num: '03',
      title: 'Same object. Different questions.',
      body: 'Product, compliance, and engineering each held a different picture of the same screen. The graph is one model with many views.',
      recipe: 'graph',
      pin: true,
      decision: {
        kind: 'Finding',
        finding: 'Context was lost at every hand-off. A local screen decision could still collide with a control underneath.',
        choice: 'One spatial graph. Start from a journey or a token. Follow the evidence, not a summary of it.'
      },
      captions: [
        'Experience view: the journey and the screen.',
        'Governance view: the rule and the control.',
        'Same object. Different question.',
        '21 dimensions are navigation, not a poster.'
      ],
      ask: 'If I change this, what exactly will break?'
    },
    {
      id: 'blast',
      num: '04',
      title: 'Connected is not the same as affected.',
      body: 'A token change looks small. Tracing every link makes it look like the whole bank. Missing a link hides the real hit.',
      recipe: 'blast',
      pin: true,
      decision: {
        kind: 'Finding',
        finding: '“Everything this touches” is not a useful answer. Teams then test everything, or they miss the real risk.',
        choice: 'Direct hits, retest scope, and safe zones — with the chain that explains why.'
      },
      captions: [
        'The change: one token, one component.',
        'Must change — the screens that use it.',
        'Needs a retest — journeys that share the rule.',
        'Left untouched — safe zones with evidence.'
      ],
      ask: 'Can the model build from that answer?'
    },
    {
      id: 'machines',
      num: '05',
      title: 'Generate from the system, not the void.',
      body: 'BUILD, RUN, CHANGE, MODERNISE are different jobs. A new screen is not the same as a live payment change. I used BUILD.',
      recipe: 'machines',
      pin: true,
      decision: {
        kind: 'Finding',
        finding: 'A prompt-in, screen-out tool treats every task the same. Banking UI is not a blank canvas.',
        choice: 'Gemini draws on the Multi Dimensional Intelligence Layer. The sme-gemini Multiverse study is that output.',
        ruledOut: 'Ruled out: prompting Gemini as if the bank were empty.'
      },
      captions: [
        'Four machines. One knowledge foundation.',
        'BUILD is the job here: new surfaces on the live grammar.',
        'Without the layer the model invents. With it, it reuses.',
        'Keep the agents. Keep AIDLC. Add the knowledge layer.'
      ],
      ask: 'Who still has to say yes?'
    },
    {
      id: 'govern',
      num: '06',
      title: 'AI does not ship the screen.',
      body: 'A tracker can say a task moved. It cannot say what had to be true before that move was allowed.',
      recipe: 'govern',
      pin: true,
      decision: {
        kind: 'Finding',
        finding: 'As the model does more of the drawing, the gap between “moved” and “allowed” gets wider.',
        choice: 'Four gates. Design still signs the screen. The Command Centre carries the method across the tools we already use.'
      },
      captions: [
        'Ideation — the job, not the vibe.',
        'Construction — generate against the capture.',
        'Validation — drift against the live grammar.',
        'Release — a person still signs.',
        'Job, capture, generate, sign, ship. The method travels with the work.'
      ],
      ask: 'What did this produce?'
    },
    {
      id: 'scale',
      num: '',
      title: META.finding,
      body: 'The finding is the system, not a score. Hours saved stay blank until they are measured.',
      recipe: 'finding',
      pin: true,
      hold: 'short',
      finding: true,
      captions: [
        'One design system the model can use.',
        'The Multiverse study is generated output. Lisa Charlie remains a demo brand.'
      ],
      next: [
        'Swap these study screens for the live sme-gemini export when it lands.',
        'Measure drift between generated screens and the live system.',
        'Keep human gates. Do not let BUILD skip validation.',
        'Reuse the same capture for CHANGE, not only for new screens.'
      ]
    }
  ];

  var LAYERS = [
    { id: 'ui', name: 'Journeys and UI', note: 'Flows, click paths, empty states' },
    { id: 'token', name: 'Tokens', note: 'Colour, type, space, motion' },
    { id: 'comp', name: 'Components', note: 'Buttons, tables, approval rows' },
    { id: 'rule', name: 'Business rules', note: 'Who may act, on which account' },
    { id: 'api', name: 'Contracts', note: 'What the screen is allowed to call' },
    { id: 'data', name: 'Data', note: 'Balances, files, evidence' },
    { id: 'ops', name: 'Ops', note: 'How it runs after ship' }
  ];

  var NODES = [
    { id: 'journey', focus: 'journey', name: 'Approve a file', kind: 'Journey' },
    { id: 'token', focus: 'token', name: 'Teal / cream', kind: 'Token' },
    { id: 'comp', focus: 'comp', name: 'Approval row', kind: 'Component' },
    { id: 'rule', focus: 'rule', name: 'Prepare then approve', kind: 'Rule' }
  ];

  var MACHINES = [
    { id: 'build', focus: 'build', name: 'BUILD', note: 'New surfaces on the live grammar' },
    { id: 'run', focus: 'run', name: 'RUN', note: 'Support the people who operate' },
    { id: 'change', focus: 'change', name: 'CHANGE', note: 'Know the hit before the edit' },
    { id: 'mod', focus: 'mod', name: 'MODERNISE', note: 'Move with proof, not a rewrite' }
  ];

  var GATES = [
    { id: 'g1', name: 'Ideation', who: 'Product + design' },
    { id: 'g2', name: 'Construction', who: 'Gemini on the layer' },
    { id: 'g3', name: 'Validation', who: 'Design signs drift' },
    { id: 'g4', name: 'Release', who: 'A person still signs' }
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null && text !== '') node.textContent = text;
    return node;
  }

  function paperNote(text) {
    return el('p', 'film-slot-note', text);
  }

  function captionStack(list) {
    var wrap = el('div', 'film-caption-stack');
    list.forEach(function (text, i) {
      var p = el('p', 'film-caption', text);
      p.setAttribute('data-caption', String(i));
      wrap.appendChild(p);
    });
    return wrap;
  }

  function decisionChip(d) {
    if (!d) return null;
    var aside = el('aside', 'film-decision');
    aside.setAttribute('data-film-decision', '');
    aside.appendChild(el('p', 'film-decision__label', d.kind || 'Finding'));
    aside.appendChild(el('p', 'film-decision__finding', d.finding));
    aside.appendChild(el('p', 'film-decision__choice-label', 'Choice'));
    aside.appendChild(el('p', 'film-decision__choice', d.choice));
    if (d.ruledOut) {
      var ruled = el('p', 'film-decision__ruled', d.ruledOut);
      ruled.setAttribute('data-film-ruled', '');
      aside.appendChild(ruled);
    }
    return aside;
  }

  function uiBand(mods) {
    return el('span', 'film-ui-band' + (mods ? ' ' + mods : ''));
  }

  function uiCard(title, note) {
    var card = el('div', 'film-ui-card');
    if (title) card.appendChild(el('strong', '', title));
    if (note) card.appendChild(el('span', '', note));
    card.appendChild(uiBand('film-ui-band--lg'));
    card.appendChild(uiBand());
    return card;
  }

  function payRow(name, state, bad) {
    var row = el('div', 'film-ui-line' + (bad ? ' is-bad' : ''));
    row.appendChild(el('strong', '', name));
    row.appendChild(el('span', '', state));
    return row;
  }

  function generatedDash() {
    var wrap = el('div', 'film-gen');
    var hero = el('div', 'film-ui-hero');
    hero.appendChild(el('p', 'film-ui-kicker', 'Company cash'));
    hero.appendChild(el('strong', 'film-gen__sum', 'Spendable leads'));
    hero.appendChild(uiBand('film-ui-band--teal'));
    wrap.appendChild(hero);
    var row = el('div', 'film-ui-row');
    row.appendChild(uiCard('Spendable', 'What you can pay today'));
    row.appendChild(uiCard('Approvals', 'Waiting on you'));
    wrap.appendChild(row);
    return wrap;
  }

  function generatedQueue() {
    var wrap = el('div', 'film-gen');
    wrap.appendChild(el('p', 'film-ui-kicker', 'Approvals'));
    wrap.appendChild(el('strong', '', 'Approve (3)'));
    var list = el('div', 'film-ui-stack');
    list.appendChild(payRow('Vendor payout', 'Ready'));
    list.appendChild(payRow('Salary file', 'Ready'));
    list.appendChild(payRow('Tax payment', 'Ready'));
    wrap.appendChild(list);
    return wrap;
  }

  function inventedDash() {
    var wrap = el('div', 'film-gen film-gen--invented');
    wrap.appendChild(el('p', 'film-gen__hello', 'Welcome back'));
    wrap.appendChild(el('p', 'film-gen__sub', 'Your all-in-one workspace'));
    var row = el('div', 'film-ui-row film-ui-row--three');
    ['Insights', 'Boost', 'Explore'].forEach(function (label) {
      var card = el('div', 'film-ui-card');
      card.appendChild(el('strong', '', label));
      card.appendChild(el('span', '', 'Learn more'));
      row.appendChild(card);
    });
    wrap.appendChild(row);
    var cta = el('p', 'film-gen__cta', 'Get started');
    wrap.appendChild(cta);
    return wrap;
  }

  function shot(id, inner) {
    var figure = el('figure', 'film-shot');
    figure.setAttribute('data-shot', id);
    figure.appendChild(inner);
    return figure;
  }

  function coverCompose() {
    var board = el('div', 'film-board film-compose film-msock-cover');
    var web = el('div', 'film-device film-device--web film-paper');
    var bar = el('div', 'film-device__bar');
    bar.setAttribute('aria-hidden', 'true');
    bar.appendChild(el('span', 'film-device__dot'));
    bar.appendChild(el('span', 'film-device__dot'));
    bar.appendChild(el('span', 'film-device__dot'));
    bar.appendChild(el('span', 'film-device__url', 'sme-gemini / index-multiverse'));
    var body = el('div', 'film-device__body');
    body.appendChild(generatedDash());
    web.appendChild(bar);
    web.appendChild(body);
    web.appendChild(paperNote('Generated study. Not a live bank.'));
    var phone = el('div', 'film-device film-device--phone film-paper');
    var pchrome = el('div', 'film-device__phone-bar');
    pchrome.appendChild(el('span', 'film-device__pill'));
    var pbody = el('div', 'film-device__body');
    pbody.appendChild(generatedQueue());
    phone.appendChild(pchrome);
    phone.appendChild(pbody);
    board.appendChild(web);
    board.appendChild(phone);
    return board;
  }

  function scatterBoard() {
    var board = el('div', 'film-board film-scatter');
    [
      { id: 'figma', name: 'Figma file' },
      { id: 'token', name: 'Token sheet' },
      { id: 'prompt', name: 'Gemini prompt' },
      { id: 'head', name: 'Someone’s memory' }
    ].forEach(function (item) {
      var chip = el('article', 'film-chip film-paper');
      chip.setAttribute('data-focus', item.id);
      chip.appendChild(el('strong', '', item.name));
      chip.appendChild(uiBand());
      board.appendChild(chip);
    });
    var hub = el('div', 'film-chip film-chip--hub film-paper');
    hub.setAttribute('data-focus', 'hub');
    hub.appendChild(el('strong', '', 'No shared capture'));
    hub.appendChild(el('p', '', 'Four sources. Zero links.'));
    board.appendChild(hub);
    return board;
  }

  function sockBoard() {
    var board = el('div', 'film-board film-sock');
    var world = el('div', 'film-sock__world');
    world.setAttribute('data-sock-world', '');
    LAYERS.forEach(function (layer, i) {
      var card = el('article', 'film-layer film-paper');
      card.setAttribute('data-focus', layer.id);
      card.appendChild(el('span', 'film-stage-card__num', String(i + 1).padStart(2, '0')));
      card.appendChild(el('strong', '', layer.name));
      card.appendChild(el('p', '', layer.note));
      world.appendChild(card);
    });
    board.appendChild(world);
    return board;
  }

  function graphBoard(view) {
    var board = el('div', 'film-board film-graph');
    board.setAttribute('data-graph-view', view);
    var map = el('div', 'film-graph__map');
    NODES.forEach(function (node) {
      var card = el('article', 'film-node film-paper');
      card.setAttribute('data-focus', node.focus);
      card.appendChild(el('small', '', node.kind));
      card.appendChild(el('strong', '', node.name));
      map.appendChild(card);
    });
    board.appendChild(map);
    board.appendChild(el('p', 'film-graph__note', view === 'gov' ? 'Governance view' : 'Experience view'));
    return board;
  }

  function blastBoard() {
    var board = el('div', 'film-board film-blast');
    var change = el('div', 'film-chip film-chip--hub film-paper');
    change.setAttribute('data-focus', 'change');
    change.appendChild(el('strong', '', 'Teal token'));
    change.appendChild(el('p', '', 'The change'));
    board.appendChild(change);
    [1, 2, 3].forEach(function (n) {
      var ring = el('span', 'film-ring film-ring--' + n);
      ring.setAttribute('aria-hidden', 'true');
      board.appendChild(ring);
    });
    var zones = el('div', 'film-blast__zones');
    [
      { id: 'hit', name: 'Must change', note: 'Screens on that token' },
      { id: 'test', name: 'Needs a retest', note: 'Journeys that share the rule' },
      { id: 'safe', name: 'Left untouched', note: 'Safe, with evidence' }
    ].forEach(function (z) {
      var card = el('article', 'film-zone film-paper');
      card.setAttribute('data-focus', z.id);
      card.appendChild(el('strong', '', z.name));
      card.appendChild(el('p', '', z.note));
      zones.appendChild(card);
    });
    board.appendChild(zones);
    return board;
  }

  function machinesBoard() {
    var row = el('div', 'film-machines');
    MACHINES.forEach(function (item) {
      var card = el('article', 'film-machine film-paper');
      card.setAttribute('data-focus', item.focus);
      card.appendChild(el('strong', '', item.name));
      card.appendChild(el('p', '', item.note));
      row.appendChild(card);
    });
    return row;
  }

  function promptPair() {
    var pair = el('div', 'film-pair');
    var blank = el('figure');
    var a = el('div', 'film-screen film-paper film-screen--invented');
    a.appendChild(inventedDash());
    blank.appendChild(a);
    blank.appendChild(el('figcaption', '', 'Prompt only — invented layout'));
    var on = el('figure');
    var b = el('div', 'film-screen film-paper');
    b.appendChild(generatedDash());
    on.appendChild(b);
    on.appendChild(el('figcaption', '', 'On the layer — same grammar as the bank'));
    pair.appendChild(blank);
    pair.appendChild(on);
    return pair;
  }

  function governBoard() {
    var board = el('div', 'film-board film-govern');
    GATES.forEach(function (gate, i) {
      var card = el('article', 'film-gate film-paper');
      card.setAttribute('data-focus', gate.id);
      card.appendChild(el('span', 'film-stage-card__num', 'G' + (i + 1)));
      card.appendChild(el('strong', '', gate.name));
      card.appendChild(el('p', '', gate.who));
      board.appendChild(card);
    });
    return board;
  }

  function pipelineBoard() {
    var board = el('div', 'film-board film-pipe');
    [
      { n: '01', name: 'Job', note: 'A screen is needed' },
      { n: '02', name: 'Capture', note: 'The layer answers' },
      { n: '03', name: 'Generate', note: 'Gemini draws' },
      { n: '04', name: 'Sign', note: 'Design checks drift' },
      { n: '05', name: 'Ship', note: 'A person still says yes' }
    ].forEach(function (step, i) {
      var card = el('article', 'film-pipe__step film-paper');
      card.setAttribute('data-focus', 'p' + i);
      card.appendChild(el('span', 'film-stage-card__num', step.n));
      card.appendChild(el('strong', '', step.name));
      card.appendChild(el('p', '', step.note));
      board.appendChild(card);
    });
    return board;
  }

  function contactSheet() {
    var sheet = el('div', 'film-sheet film-sheet--gen');
    [
      { label: 'Cash', amount: 'Spendable' },
      { label: 'Queue', amount: 'Approve (3)' },
      { label: 'Pay', amount: 'Vendor payout' },
      { label: 'Empty', amount: 'Nothing waiting' },
      { label: 'Review', amount: 'Sign off' },
      { label: 'Code', amount: 'Tokens live' },
      { label: 'Done', amount: 'Released' },
      { label: 'Phone', amount: 'Same grammar' }
    ].forEach(function (item, i) {
      var tile = el('article', 'film-mini film-paper');
      tile.setAttribute('data-focus', item.label.toLowerCase());
      tile.appendChild(el('p', 'film-ui-kicker', item.label));
      tile.appendChild(el('strong', '', item.amount));
      tile.appendChild(uiBand(i % 2 === 0 ? 'film-ui-band--teal' : ''));
      sheet.appendChild(tile);
    });
    return sheet;
  }

  function buildCover(beat) {
    var claim = el('div', 'film-claim film-claim--cover');
    claim.appendChild(el('h1', 'film-title film-title--hook', beat.title || META.hook));
    claim.appendChild(el('p', 'film-promise', META.promise));
    claim.appendChild(el('p', 'film-meta', META.role + ' · ' + META.duration));
    claim.appendChild(el('p', 'film-line', META.product));
    claim.appendChild(el('p', 'film-demo', META.demo));
    return claim;
  }

  function buildClaim(beat) {
    var claim = el('div', 'film-claim');
    claim.setAttribute('data-film-claim', '');
    if (beat.num) claim.appendChild(el('p', 'film-num', beat.num));
    claim.appendChild(el('h2', 'film-title', beat.title));
    if (beat.body) claim.appendChild(el('p', 'film-body', beat.body));
    var chip = decisionChip(beat.decision);
    if (chip) claim.appendChild(chip);
    if (beat.ask) {
      var ask = el('p', 'film-ask', beat.ask);
      ask.setAttribute('data-film-ask', '');
      claim.appendChild(ask);
    }
    if (beat.next && beat.next.length) {
      var list = el('ul', 'film-next');
      beat.next.forEach(function (line) {
        list.appendChild(el('li', '', line));
      });
      claim.appendChild(list);
    }
    if (beat.finding) {
      var end = el('div', 'film-end');
      var back = el('button', 'study__end-btn', 'Back to work');
      back.type = 'button';
      back.setAttribute('data-study-close', '');
      end.appendChild(back);
      claim.appendChild(end);
    }
    return claim;
  }

  function buildViz(beat) {
    var viz = el('div', 'film-viz');
    var stack = el('div', 'film-shot-stack');
    stack.setAttribute('data-shot-stack', '');

    switch (beat.id) {
      case 'cover':
        stack.appendChild(shot('cover', coverCompose()));
        break;
      case 'scatter':
        stack.appendChild(shot('scatter', scatterBoard()));
        break;
      case 'sock':
        stack.appendChild(shot('sock', sockBoard()));
        break;
      case 'graph':
        stack.appendChild(shot('exp', graphBoard('exp')));
        stack.appendChild(shot('gov', graphBoard('gov')));
        break;
      case 'blast':
        stack.appendChild(shot('blast', blastBoard()));
        break;
      case 'machines':
        stack.appendChild(shot('machines', machinesBoard()));
        stack.appendChild(shot('pair', promptPair()));
        break;
      case 'govern':
        stack.appendChild(shot('govern', governBoard()));
        stack.appendChild(shot('pipe', pipelineBoard()));
        break;
      case 'scale':
        stack.appendChild(shot('sheet', contactSheet()));
        break;
      default: {
        var unknown = beat.id;
        stack.appendChild(shot('board', el('div', 'film-paper film-screen', unknown)));
        break;
      }
    }

    viz.appendChild(stack);
    return viz;
  }

  function buildBeat(beat) {
    var section = el('section', 'film-beat' + (beat.layout === 'cover' ? ' film-beat--cover' : ' film-beat--chapter'));
    section.setAttribute('data-film-beat', beat.id);
    section.setAttribute('data-recipe', beat.recipe);
    section.setAttribute('data-pin', beat.pin ? 'true' : 'false');
    if (beat.hold) section.setAttribute('data-hold', beat.hold);
    if (beat.finding) section.setAttribute('data-finding', 'true');

    var hold = el('div', 'film-hold');
    hold.setAttribute('data-film-hold', '');
    var stage = el('div', 'film-stage');
    stage.setAttribute('data-film-stage', '');

    if (beat.layout === 'cover') stage.appendChild(buildCover(beat));
    else stage.appendChild(buildClaim(beat));

    stage.appendChild(buildViz(beat));
    stage.appendChild(captionStack(beat.captions || []));

    hold.appendChild(stage);
    section.appendChild(hold);
    return section;
  }

  function mount(world, project) {
    if (!world) return null;
    world.innerHTML = '';
    world.classList.add('film-world');
    BEATS.forEach(function (beat) {
      world.appendChild(buildBeat(beat));
    });
    return {
      beats: BEATS,
      project: project || null,
      pageCount: function () { return BEATS.length; }
    };
  }

  return {
    mount: mount,
    BEATS: BEATS,
    META: META
  };
})();
