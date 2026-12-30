import { chromium } from '/Users/tanishq.bafna/Desktop/bbl-prototype/source/node_modules/playwright/index.mjs'
const b = await chromium.launch({ executablePath: '/Users/tanishq.bafna/Library/Caches/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-mac-arm64/chrome-headless-shell' })
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1600 / 1440 })
await p.addInitScript(() => localStorage.setItem('theme', 'light'))
await p.goto('http://127.0.0.1:4397/'); await p.waitForTimeout(3500)
const seen = () => p.evaluate(() => [...document.querySelectorAll('button,a,[role=button]')].filter(e => e.checkVisibility()).map(e => (e.innerText || e.getAttribute('aria-label') || e.title || '').trim().replace(/\n/g, ' ')).filter(Boolean).slice(0, 40).join(' | '))
const click = t => p.evaluate(t => { const e = [...document.querySelectorAll('button,a,[role=button]')].filter(e => e.checkVisibility()).find(e => (e.innerText || e.getAttribute('aria-label') || e.title || '').trim().replace(/\n/g, ' ').startsWith(t)); if (e) e.click(); return !!e }, t)
console.log('start:', await seen())
if (await click('Sign In')) await p.waitForTimeout(3000)
console.log('in:', await seen(), '| html class:', await p.evaluate(() => document.documentElement.className))
console.log('agent', await click('AI Agent')); await p.waitForTimeout(2000); console.log('list:', await seen())
console.log('create', await click('Advanced Create')); await p.waitForTimeout(2000)
const stepText = () => p.evaluate(() => (document.body.innerText.match(/Step \d of 8: [A-Za-z ]+/) || [''])[0])
for (let i = 0; i < 5; i++) {
  const s = await stepText(); console.log('at', s); if (/Step 3 /.test(s)) break
  for (const f of await p.locator('input[type=text]:visible, textarea:visible').all()) if (!(await f.inputValue())) await f.fill('Outbound Agent').catch(() => {})
  if (/Step 2 /.test(s)) await p.getByText('Outbound SDR').first().click().catch(() => {})
  await click('Next'); await p.waitForTimeout(1200)
}
await p.mouse.move(5, 5); await p.waitForTimeout(600)
await p.screenshot({ path: 'w3-light.png' })
await b.close()
