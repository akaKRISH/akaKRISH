const puppeteer = require('puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: '+e.message));
  page.on('requestfailed', r => errors.push('reqfail: '+r.url()));
  for (const w of [390, 768, 1024, 1440]) {
    await page.setViewport({ width: w, height: 844, isMobile: w <= 430, hasTouch: w <= 430 });
    await page.goto('file:///C:/Users/2k25c/PROJECTS/ruru-profile/interactive/character/index.html', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await page.screenshot({ path: `shots/char-${w}.png` });
    console.log(`width ${w}: overflow=${overflow}px`);
  }
  // reduced motion
  const p2 = await browser.newPage();
  await p2.setViewport({ width: 1440, height: 900 });
  await p2.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p2.goto('file:///C:/Users/2k25c/PROJECTS/ruru-profile/interactive/character/index.html', { waitUntil: 'networkidle0' });
  await p2.screenshot({ path: 'shots/char-reducedmotion.png' });
  // contribution field page still loads
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('file:///C:/Users/2k25c/PROJECTS/ruru-profile/interactive/index.html', { waitUntil: 'networkidle0' });
  const charLink = await page.$eval('a[href="character/"]', a => a.href);
  console.log('wired link:', charLink);
  await browser.close();
  console.log('errors:', errors.length ? errors : 'none');
})().catch(e => { console.error('FATAL', e); process.exit(1); });
