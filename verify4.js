const puppeteer = require('puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  page.on('response', r => { if (r.status() >= 400) console.log('404 for:', r.url()); });
  await page.goto('https://akakrish.github.io/akaKRISH/interactive/character/', { waitUntil: 'networkidle0', timeout: 45000 });
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });
