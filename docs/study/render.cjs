// Draws the look study (look.html, beside this file) in the tests' browser and saves pictures of it in shots/.
//   npm run study                        the four pictures Giles was shown
//   npm run study -- 'part=0&view=2'     one of your own: part 0 the fog shut, 1 parted; view 0, 1 or 2
//   PAGE=other.html npm run study        a copy of the study that has been changed
// It needs no network and no server: three.js is read from node_modules.
const fs = require('fs'), path = require('path');
const REPO = path.join(__dirname, '..', '..'), MODULES = path.join(REPO, 'node_modules'), OUT = path.join(REPO, 'shots');
const { chromium } = require(path.join(MODULES, 'playwright'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const SHOWN = ['part=0&view=0', 'part=1&view=0', 'part=1&view=2', 'part=1&view=1'];
(async () => {
  const queries = process.argv.slice(2), pageName = process.env.PAGE || 'look.html';
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 1200, height: 760 } })).newPage();
  let wrong = false;
  page.on('console', (m) => { if (m.type() === 'error') { wrong = true; console.log('[error]', m.text().slice(0, 600)); } });
  page.on('pageerror', (e) => { wrong = true; console.log('[pageerror]', e.message); });
  await page.route('http://study.test/**', (route) => {
    const u = new URL(route.request().url()), file = u.pathname.startsWith('/three/') ? path.join(MODULES, u.pathname) : path.join(__dirname, path.basename(u.pathname));
    if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: 'none' });
    route.fulfill({ status: 200, contentType: TYPES[path.extname(file)] || 'application/octet-stream', body: fs.readFileSync(file) });
  });
  for (const q of queries.length ? queries : SHOWN) {
    await page.goto('http://study.test/' + pageName + '?' + q);
    await page.waitForFunction('window.__done === true', null, { timeout: 60000 });
    const name = path.join(OUT, 'study_' + q.replace(/[^a-z0-9]+/gi, '_') + '.jpg');
    await page.screenshot({ path: name, type: 'jpeg', quality: 92 }); console.log('wrote', path.relative(REPO, name));
  }
  await browser.close();
  if (wrong) { console.log('FAIL: the page reported an error'); process.exit(1); }
})().catch((e) => { console.error(e); process.exit(1); });
