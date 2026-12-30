import { chromium } from '/Users/tanishq.bafna/Desktop/bbl-prototype/source/node_modules/playwright/index.mjs'
const b = await chromium.launch({ executablePath: '/Users/tanishq.bafna/Library/Caches/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-mac-arm64/chrome-headless-shell' })
const site = 'file:///Users/tanishq.bafna/Desktop/bbl-prototype/site/'
// Same screens, with the case study's own story data on them (the prototype's demo data is Thai).
const MAP = [
  [/Khun Kanya/g, 'Aisha Al Mansouri'], [/Khun Nok/g, 'Adnan Ali'], [/^KA$/g, 'AA'], [/Vroom Car Dealership/g, 'Aisha Consumer Vehicles'],
  [/Thai Lube Distribution and Petrochemicals Co\., Ltd\./g, 'Sandquill Group LLC'], [/Krungthep Media and Advertising Services Co\., Ltd\./g, 'Inkmarsh Media and Advertising LLC'],
  [/Lanna Logistics( and Freight Forwarding Co\., Ltd\.)?/g, 'Palewind Logistics'], [/^KB$/g, 'DB'],
  [/Bangkok Tyre Supply.*/g, 'Tealmere Tyre Supply LLC'], [/Nippon Auto Parts.*/g, 'Larkfen Auto Parts LLC'], [/Siam Auto Parts.*/g, 'Oliver Davis Auto Parts'],
  [/Silom Motors.*/g, 'Quillstone Motors Trading LLC'], [/Andaman Paint.*/g, 'Brightmoor Facility Services LLC'], [/Bangna Security.*/g, 'Fernholt Paint and Body LLC'],
  [/CBX(?=26\d{8})/g, 'REF'], [/INV-TL-/g, 'INV-SG-'], [/THB/g, 'AED'],
]
const retext = (map) => {
  const rules = map.map(([s, f, to]) => [new RegExp(s, f), to])
  const walk = root => { for (const n of root.querySelectorAll('*')) { if (n.shadowRoot) walk(n.shadowRoot) }
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let t
    while ((t = it.nextNode())) { let v = t.nodeValue.trim(); if (!v) continue; let w = v; for (const [r, to] of rules) w = w.replace(r, to); if (w !== v) t.nodeValue = t.nodeValue.replace(v, w) } }
  walk(document.body)
}
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
await p.addInitScript(() => { if (!sessionStorage.getItem('cbx300-demo-v22')) sessionStorage.setItem('cbx300-demo-v22', JSON.stringify({ user: 'kanya' })) })
const shot = async (name) => {
  // no demo pill or assistant button; other banks' real logos become initials
  await p.evaluate(() => { const marks = { 'Nippon': 'LP', 'Andaman': 'BF', 'Bangna': 'FP' }
    document.querySelectorAll('details.demo, bbl-assistant').forEach(e => e.style.display = 'none')
    const walk = r => { for (const n of r.querySelectorAll('*')) { if (n.shadowRoot) walk(n.shadowRoot)
      if (n.tagName === 'BBL-QUICK-LINK') for (const [k, m] of Object.entries(marks)) if ((n.getAttribute('title') || '').startsWith(k)) { n.removeAttribute('logo'); n.setAttribute('mark', m) } } }
    walk(document.body) })
  await p.waitForTimeout(400)
  await p.addStyleTag({ content: '*{caret-color:transparent!important}' })
  await p.evaluate(retext, MAP.map(([r, to]) => [r.source, r.flags, to]))
  await p.waitForTimeout(300)
  await p.screenshot({ path: name + '.png' })
}
const go = async (u) => { await p.goto(site + u + '?theme=cbx300&mode=light'); await p.waitForTimeout(3500) }
await go('home/index.html'); await shot('dash')
await go('pending-approval/index.html'); await shot('pending')
await go('payment-center/index.html')
await p.evaluate(() => document.querySelector('body > [x-data]')._x_dataStack[0].openDetail('CBX2612020142'))
await p.waitForTimeout(4000)
await p.mouse.move(700, 500); for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(250) } await p.waitForTimeout(1200); await shot('detail')
console.log(p.url())
await b.close()
