const puppeteer = require('puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: '+e.message));
  page.on('requestfailed', r => errors.push('reqfail: '+r.url()));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: '+m.text()); });
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('https://akakrish.github.io/akaKRISH/interactive/character/', { waitUntil: 'networkidle0', timeout: 45000 });
  await new Promise(r => setTimeout(r, 800));
  const card = await page.$('#card'); const box = await card.boundingBox();
  await page.mouse.move(box.x + box.width*0.7, box.y + box.height*0.35);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: 'shots/live-1440.png' });
  console.log('live errors:', errors.length ? errors : 'none');
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });
