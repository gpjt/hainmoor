// This side of the moor's three portals, and what the moor does with the link that brings a visitor. The other sites are in
// repositories of their own, so plain web servers stand in for them here: these checks are the link each portal takes, where
// a visitor who comes back by it arrives, and the Back button. Each of those sites tests its own side. (Until 12 December 2026
// one test in world-wide-wad walked a browser between the real sites; no test does that now.)
//   npm run build && node test/portal.cjs
const path = require('path'), fs = require('fs'), http = require('http');
const { startServer, asUser } = require('wwwad-core/test/server.cjs');
const { launch, serveLibrary, watch, checker, SCENE: MOOR, REPO } = require('./browser.cjs');

const HOSTILE_NAME = '<img src=x onerror="window.__xss=1">';
const { check, fails } = checker();
const near = (a, b, tol) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= tol;

function standIn(name) {
  const server = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end('<!DOCTYPE html><title>a stand-in for ' + name + '</title>'); });
  return new Promise((r) => server.listen(0, '127.0.0.1', () => { server.port = server.address().port; r(server); }));
}

(async () => {
  const moor = await startServer({ place: path.join(REPO, 'place.json'), page: MOOR.page });
  const street = await standIn('Amagasa Street'), palace = await standIn('the Palazzo Lariano'), sea = await standIn('Nerathis');
  const browser = await launch();
  const context = await browser.newContext({ viewport: { width: 900, height: 520 } }), page = await context.newPage(), errs = [];
  await asUser(context, 'ada@example.com');
  await context.request.get(moor.http + 'auth/google/login');       // Ada has signed in here before she sets out
  watch(page, errs);
  await serveLibrary(page);
  // The portals are told which ports the stand-ins are on for this run; in the built page they are 8765, 8766 and 8768.
  await page.addInitScript(([flag, amagasa, lariano, nerathis]) => { window[flag] = { manual: false, portals: true, portalHref: { amagasa, lariano, nerathis } }; },
    [MOOR.flag, ':' + street.port + '/', ':' + palace.port + '/', ':' + sea.port + '/']);
  const ready = () => page.waitForFunction('window.__ready === true', null, { timeout: 120000 });
  const until = (js, ms = 20000) => page.waitForFunction(js, null, { timeout: ms }).then(() => true, () => false);
  const where = () => page.evaluate(() => ({ mode: document.body.dataset.mode, me: [+__dbg.P.x.toFixed(2), +__dbg.P.z.toFixed(2)], y: +__dbg.P.gy.toFixed(2), hash: location.hash, port: location.port, faded: document.getElementById('fade').classList.contains('on'), keys: __dbg.keys.size }));
  const fresh = async (url) => { await page.goto('about:blank'); await page.goto(url); await ready(); };       // a change of fragment alone does not reload a page

  // --- the place file ---
  await fresh(moor.http);
  const arrivals = JSON.parse(fs.readFileSync(path.join(REPO, 'place.json'), 'utf8')).arrivals;
  const places = await page.evaluate(() => __dbg.PLACES.map((p, i) => { __dbg.view({ place: i }); return { name: p[0], x: p[1], z: p[2], y: +__dbg.P.gy.toFixed(2), yaw: p[3] }; }));
  check('place.json lists the same arrival points as the Places menu', arrivals.length === places.length && arrivals.every((a, i) => a.name === places[i].name && a.p[0] === places[i].x && a.p[2] === places[i].z && Math.abs(a.p[1] - places[i].y) < 0.05 && a.yaw === places[i].yaw), { arrivals, places });

  // --- each portal: stand a few metres short of it facing it, and walk ---
  const through = async (what, start, sign, to, slug, back, at, y) => {
    await fresh(moor.http + '#from=somewhere.example&name=Ada&colour=%23ff2e88');
    await until('document.body.dataset.mode === "walk" && __dbg.net.present');
    await page.evaluate((s) => __dbg.view(s), start); await page.waitForTimeout(400);
    await page.evaluate(() => document.getElementById('view').focus());
    await page.keyboard.down('KeyW');
    const named = await until('document.getElementById("door").classList.contains("on")', 30000), text = await page.evaluate(() => document.getElementById('door').textContent);
    check(what + ': coming up to it, the page names the site, as a browser shows a link', named && text === sign + ' · 127.0.0.1:' + to.port, text);
    if (what === 'to the palace') await page.screenshot({ path: path.join(MOOR.shots, 'portal_approach.jpg'), type: 'jpeg', quality: 88 });
    const went = await page.waitForURL((url) => url.port === String(to.port), { timeout: 60000 }).then(() => true, () => false);
    const link = new URLSearchParams(new URL(page.url()).hash.slice(1));
    check(what + ': walking in takes the browser there, asking for the place by the portal that leads back, as Ada',
      went && link.get('arrive') === slug && link.get('from') === '127.0.0.1:' + moor.port && link.get('name') === 'Ada' && link.get('colour') === '#ff2e88', page.url());
    if (went) {                                             // the W key is still held: the Back button must not bring back a page that is still walking into the portal
      await page.goBack(); await ready(); await page.waitForTimeout(800);
      const b = await where();
      check(what + ': the Back button returns to the moor, usable: not faded, walking, no key held, and outside the portal', b.port === String(moor.port) && !b.faded && b.mode === 'walk' && b.keys === 0 && !(await page.evaluate(() => !!__dbg.portalLeaving())), b);
    }
    await page.keyboard.up('KeyW');
    await fresh(moor.http + '#arrive=' + back + '&from=somewhere.example&name=Ada&colour=%23ff2e88');
    await until('document.body.dataset.mode === "walk" && __dbg.net.present');
    const s = await where(), me = await page.evaluate(() => ({ name: __dbg.net.name, colour: __dbg.net.colour }));
    check(what + ': someone who comes from there arrives by that portal, already walking, and is not at once sent back', s.mode === 'walk' && near(s.me, at, 1.3) && Math.abs(s.y - y) < 0.15 && s.hash === '#arrive=' + back && !(await page.evaluate(() => document.getElementById('door').classList.contains('on'))), s);
    check(what + ': under the name and colour the link carried', me.name === 'Ada' && me.colour === '#ff2e88', me);
    await page.waitForTimeout(500); await page.screenshot({ path: path.join(MOOR.shots, 'portal_from_' + back + '.jpg'), type: 'jpeg', quality: 88 });
  };
  await through('to the street', { walk: [55.4, -18], yaw: 270, under: 4 }, 'To Amagasa Street', street, 'hainmoor-gate', 'barrow-chamber', [56.2, -18], 3.01);
  await through('to the palace', { walk: [0, -2.6], yaw: 0 }, 'To Palazzo Lariano', palace, 'hainmoor-door', 'lariano-gate', [0, -3.7], 5.38);
  await through('to Nerathis', { walk: [-2.6, -1.9], yaw: 54 }, 'To Nerathis', sea, 'hainmoor-door', 'nerathis-gate', [-3.9, -2.8], 5.37);

  // --- what the moor does with the link that brought the visitor ---
  await fresh(moor.http + '#arrive=ring-stones');
  let p = await where();
  check('a link that only names a spot starts the visitor walking at that spot', p.mode === 'walk' && near(p.me, [-44, 49], 1.3) && p.hash === '#arrive=ring-stones', p);
  await fresh(moor.http + '#arrive=the-moon');
  p = await where();
  check('an unknown spot falls back to the default', near(p.me, [0, 40], 1.3), p);

  await context.request.get(moor.http + 'auth/signout');
  await fresh(moor.http + '#arrive=henge&from=somewhere.example');
  check('a watcher who walks through a portal arrives walking, and still a watcher', (await until('document.body.dataset.mode === "walk" && document.body.dataset.net === "watch"')) && (await page.evaluate(() => !__dbg.net.joined && !document.querySelector('#chat .wwwad-join').hidden)));
  check('and a watcher carries no name or colour onward', await page.evaluate(() => JSON.stringify(__dbg.net.identity()) === '{}'));
  await fresh(moor.http + '#from=somewhere.example&name=Ada&colour=%23ff2e88');
  check('a denizen who walks into the moor without having signed in here arrives a watcher, and is offered sign-in', (await until('document.body.dataset.net === "watch" && !__dbg.net.joined && !document.querySelector("#chat .wwwad-join").hidden'))
    && (await page.evaluate(() => document.querySelector('#chat .wwwad-join').textContent)) === 'Sign in with Google', await page.evaluate(() => [document.body.dataset.net, __dbg.net.joined, document.querySelector('#chat .wwwad-join').textContent]));
  await context.request.get(moor.http + 'auth/google/login');
  await fresh(moor.http + '#arrive=henge&from=evil.example&name=' + encodeURIComponent(HOSTILE_NAME) + '&colour=' + encodeURIComponent('red;background:url(//evil.example)'));
  await until('document.body.dataset.mode === "walk" && __dbg.net.present'); p = await where();
  const who = await page.evaluate(() => ({ name: __dbg.net.name, colour: __dbg.net.colour, xss: window.__xss, made: document.querySelectorAll('img[src="x"]').length, hash: location.hash }));
  check('a hostile name in the link is kept as text, cut to 24 characters, and nothing in it runs', who.name === HOSTILE_NAME.slice(0, 24) && who.xss === undefined && who.made === 0, who);
  check('a colour that is not a colour is ignored', /^#[0-9a-f]{6}$/.test(who.colour), who);
  check('the address is tidied to the spot alone', who.hash === '#arrive=henge' && near(p.me, [0, 9], 1.3), [who, p]);

  check('no page errors or warnings', errs.length === 0, errs);
  await browser.close(); await moor.stop(); for (const s of [street, palace, sea]) s.close();
  console.log(fails.length ? fails.length + ' FAILED: ' + fails.join('; ') : 'all checks passed');
  process.exit(fails.length ? 1 : 0);
})().catch((err) => { console.error(err); process.exit(1); });
