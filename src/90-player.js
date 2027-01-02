// ===========================================================================
// Walking. The body, the input and the controls round the view are the shared
// code in wwwad-walk.js, from the wwwad-walk repository; this file tells it about the moor, and
// runs the frame loop. There is land everywhere; a floor lies under the barrow and another on the middle stone; and there is
// an edge in the fog.
// ===========================================================================

const $ = (id) => document.getElementById(id);

// --- places -------------------------------------------------------------------------
const CHAMBER = [30.9, BARROW.cz, 90, 0, BY + 1];       // in the chamber with the dream's doorway behind
const PLACES = [   // name, x, z, heading (0 = north, 90 = west, 180 = south, 270 = east), pitch, and for a spot under a roof the height to find the floor below
  ['The moor', 1, 39, 0, 2],                                // where a visitor begins: lost, with a faint path and nothing else in view
  ['The ring', 0.4, 11.5, 0, 3], ['The barrow', BARROW.face - 5.5, BARROW.cz + 0.4, 268, 1],
  ['Interstice gate', -2.6, 28.4, 331, 2],                  // three metres in front of the gate, as if having stepped out of it and turned to the path: looking along it toward the ring
  ['Barrow chamber', ...CHAMBER],                           // kept so that old links to it still lead there
  ['Amagasa gate', ...CHAMBER], ['Nerathis gate', ...CHAMBER], ['Palazzo gate', ...CHAMBER], ['Tallowwick gate', ...CHAMBER], ['Vaporum gate', ...CHAMBER],       // where each dream's site sends people, when that dream is in the barrow
];
// Places by doors are left out of the Places menu, so that doors are found by walking. They are still places: the site at
// the other end of each asks for its one by name, and place.json lists them all.
const OFF_MENU = PLACES.slice(3).map((p) => p[0]);
// The place a name leads to just now. A visitor who asks for the gate of a dream that is not in the barrow at this hour, or for
// a place that is not here at all, begins lost in the mist (docs/DESIGN.md, "The portals").
function placeFor(slug) {
  const i = PLACES.findIndex((p) => wwwadSlug(p[0]) === slug), dream = DREAMS.find((d) => wwwadSlug(d.back) === slug);
  return i < 0 || (dream && dreamsAt(wallClock()).barrow !== dream) ? 0 : i;
}

wwwadIcon($('placesBtn'), 'places'); wwwadIcon($('fsBtn'), 'fullscreen');       // the buttons at the top are round pictures, as the sound controls' are (wwwad-icons.js in wwwad-core)
const walker = wwwadWalk({
  view: canvas, camera, colliders, floors, reduced: REDUCED, test: !!TEST,
  body: { radius: 0.38, step: 0.5, drop: 0.95, eye: EYES }, speed: { walk: 2.7, run: 5.6 }, start: { x: 1, z: 39, yaw: 0 },
  ground: (x, z, y) => groundAt(x, z, y),
  refuse: (x, z) => { const out = x * x + z * z; return out > EDGE * EDGE && out > P.x * P.x + P.z * P.z; },       // far out in the fog there is no going further, only back
  places: PLACES, offMenu: OFF_MENU,
  elements: { placesBtn: $('placesBtn'), places: $('places'), fsBtn: $('fsBtn'), hint: $('hint'), fade: $('fade'), joy: $('joy'), knob: $('knob') },
  canChat: () => net.present, openChat: () => net.chat.open(),
  onPlace() { standAside(); net.enter(); },                 // step aside from anyone already there, and tell the server
  onMode() { resize(); },                                   // the overview and the walk have different fields of view
});
const { P, keys, placeAt, tryMove, resolve, goTo, closePlaces } = walker;
function groundAt(x, z, y) {                             // highest ground or floor underfoot that a step could reach: on the barrow that is the mound, inside it the passage floor
  const land = terrainHeight(x, z), best = Math.max(land <= y + walker.body.step ? land : -Infinity, walker.floorAt(x, z, y));
  return best === -Infinity ? land : best;
}

// --- lost in the mist -------------------------------------------------------------------
// Out where the fog thickens, somebody walking is turned, a little at each step and more the further out they are, until
// the stones are in front of them again. Only their heading is changed, never where they are, and only as they walk: a
// visitor who stands and looks about is left alone. Not for a visitor who has asked for less motion: the view turning by
// itself is motion, and the edge stops them instead.
const strayed = { x: 1, z: 39 };
function mistTurns(dt) {
  const mx = P.x - strayed.x, mz = P.z - strayed.z, m = Math.hypot(mx, mz), r = Math.hypot(P.x, P.z); strayed.x = P.x; strayed.z = P.z;
  if (REDUCED || r < THICK || m < 1e-5 || m > 1) return;        // not out there, not walking, or just put somewhere
  const outward = (mx * P.x + mz * P.z) / (m * r), side = mx * P.z - mz * P.x >= 0 ? 1 : -1;       // how far from walking toward the middle, and which way round is the shorter
  P.yaw += side * 0.42 * smoothstep(THICK, EDGE - 6, r) * smoothstep(-0.998, -0.93, outward) * m;      // by the metre, so that running out is turned as surely as walking out
}

// --- sound: wind, made from noise; shut out inside the barrow, and dropping when the sleeper stirs --------------------
// It is worked by the sound controls at the top of the page (wwwad-core's wwwad-sound.js, joined up in 89-voice.js), which
// call moorSound(play, level) whenever either may have changed: `play`, whether the moor is to be heard at all, and `level`,
// 1 for the mix as it was set by ear, and from 0 to 2 once a visitor has moved the slider. Nothing is made until the first
// call with play true, which comes at a press or a key: a browser starts no sound before one. (Until 22 December 2026 this
// was a button of the page's own, "Sound off".)
let audio = null;
const MASTER = 0.6;        // how loud the whole of the moor's sound is, before Giles's mix and the visitor's slider (`level`, below). With voices to hear beside it he had the moor at 75% of this: that is in his mix (SOUND_SETTINGS in 89-voice.js), where for some hours of 22 December 2026 it was here, as 0.45
function moorSound(play, level) {
  if (!audio) {
    if (!play) return;
    const AC = window.AudioContext || window.webkitAudioContext; let ctx = null;
    try { ctx = AC ? new AC() : null; } catch (err) { ctx = null; }
    if (!ctx) { audio = { ctx: null, on: false }; return; }       // a browser with no sound: the loudspeaker then does nothing for the moor
    const n = ctx.sampleRate * 4, buf = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); let last = 0; for (let i = 0; i < n; i++) { last = last * 0.985 + (Math.random() * 2 - 1) * 0.12; d[i] = last; } }       // brown-ish noise: more body than hiss
    const src = ctx.createBufferSource(), gust = ctx.createBiquadFilter(), whistle = ctx.createBiquadFilter(), thin = ctx.createGain(), out = ctx.createGain();
    src.buffer = buf; src.loop = true;
    gust.type = 'lowpass'; gust.frequency.value = 420; gust.Q.value = 0.6; whistle.type = 'bandpass'; whistle.frequency.value = 780; whistle.Q.value = 5; thin.gain.value = 0.5; out.gain.value = 0;
    src.connect(gust); gust.connect(out); src.connect(whistle); whistle.connect(thin); thin.connect(out); src.start();
    // In its gusts the wind has always gone past the loudest that can be played, and been cut off flat there. With tones sounding at the same time that would spoil them, so the wind is cut off
    // by itself first (cut: it sounds as it did), and then everything is turned down together (master) by enough that the wind and the rest (88-sound.js) fit. The rest has its loudest moments held down.
    const cut = ctx.createWaveShaper(), master = ctx.createGain(); cut.curve = new Float32Array([-1, 1]); master.gain.value = MASTER * level; out.connect(cut); cut.connect(master); master.connect(ctx.destination);
    const all = ctx.createGain(), hold = ctx.createDynamicsCompressor(), trim = ctx.createGain(); all.gain.value = 0; hold.threshold.value = -8; hold.knee.value = 4; hold.ratio.value = 12; hold.attack.value = 0.003; hold.release.value = 0.25; trim.gain.value = 0.7;
    all.connect(hold); hold.connect(trim); trim.connect(master);
    audio = { ctx, gust, whistle, thin, out, all, master, music: buildMusic(ctx, all, 7, TURN), on: false, level };
  }
  if (!audio.ctx) return;
  const t = audio.ctx.currentTime;
  if (play !== audio.on) {                                 // (called again and again with the same values: nothing is done then)
    audio.on = play;
    if (play) moorWakes(); else audio.out.gain.setTargetAtTime(0, t, 0.25);
    audio.all.gain.setTargetAtTime(play ? 1 : 0, t, 0.25);
  }
  if (level !== audio.level) { audio.level = level; audio.master.gain.setTargetAtTime(MASTER * level, t, 0.1); }       // Giles's mix times the visitor's slider: the whole of the moor's sound, wind and all, louder or quieter
}
function moorWakes() { if (audio && audio.ctx && audio.on && audio.ctx.state !== 'running') { const r = audio.ctx.resume(); if (r && r.catch) r.catch(() => {}); } }       // at a press or a key: a browser may have held the sound back until one
function soundFollows() {                                  // the wind comes and goes in gusts; under the mound it is a murmur from the door
  if (!audio || !audio.on) return;
  const t = audio.ctx.currentTime, blow = gust(clock), hush = cairn.hush;       // (hush: by the cairn the wind drops and the rest is dulled, 67-cairn.js)
  const inside = walker.mode === 'walk' && P.x > BARROW.face && P.gy < BY + 1 && Math.abs(P.z - BARROW.cz) < 3, deep = inside ? clamp((P.x - BARROW.face) / 6, 0, 1) : 0;
  audio.out.gain.setTargetAtTime((0.5 + 0.9 * blow) * (1 - 0.8 * deep) * (1 - 0.8 * fog.stir) * (1 - Math.min(1, 0.85 * hush)), t, 0.3);
  // (The choir, the drums and the birds are heard from where the ring is. side: how far to the right of the way the visitor faces the middle
  // stone is, -1 to 1, and nothing for somebody in the ring, who has it all round them. away: how far out on the moor they are, 0 at the tall stones to 1 at the edge.)
  let side = 0, away = 0;
  { const e = camera.matrixWorld.elements, cx = -camera.position.x, cz = -camera.position.z, o = Math.hypot(cx, cz) || 1; side = (e[0] * cx + e[2] * cz) / o * smoothstep(LOW * 0.5, LOW + 8, o); away = smoothstep(TALL, EDGE, o); }
  audio.music.plan(t + 2); audio.music.follow({ stir: fog.stir, part: fog.eased, under: Math.max(deep, Math.min(1, 0.5 * hush)), clock: wallClock(), side, away }, t);
  audio.gust.frequency.setTargetAtTime((260 + 420 * blow) * (1 - 0.6 * deep), t, 0.3);
  audio.whistle.frequency.setTargetAtTime(620 + 420 * blow, t, 0.5); audio.thin.gain.setTargetAtTime(0.5 * blow * (1 - deep) * (1 - Math.min(1, hush)), t, 0.3);
}

// --- frame loop ------------------------------------------------------------------------
let lastT = 0, clock = 0, fpsEMA = 16.7;
const tune = { on: true, t: -4, ceil: Infinity, ceilT: 0, lastDrop: 0, noGain: 0 };
function resize() {
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect >= 1.2 ? (walker.mode === 'intro' ? 50 : 62) : clamp(2 * Math.atan(Math.tan(27.5 * PI / 180) / camera.aspect) * 180 / PI, 60, 84);   // keep the width of view on a tall phone
  camera.updateProjectionMatrix();
}
// The clocks, and how near the view is, put somewhere else at a stroke: for a stop of a tour (82-tour.js) and a picture of one.
// wallClockTo: the clock that the stirring, the dreams, the far house, the lights and the tape go by (00-core.js), with what
// builds up as it runs made as it would be by then: the fog's parting, for somebody at `at` ([x, z]; where the visitor is, if
// left out), and the drums' place on the tape. pageClockTo: the page's own clock, with the fog carried as far as a middling
// wind would have carried it by then. zoomTo: how many times nearer the view is brought, 1 for as usual.
function wallClockTo(n, at) { clockShift = n - Date.now() / 1000; fogSettle(at); if (audio && audio.music) audio.music.jumped(); }
function pageClockTo(t) { clock = t; fog.blown = REDUCED ? 0 : t * 1.6; }
function zoomTo(times) { camera.zoom = times || 1; camera.updateProjectionMatrix(); }
function update(dt) {
  clock += dt;
  for (const fn of animated) fn(clock, dt);
  if (tour) tourFrame();                                   // a stop's stand-in figures, if it has any (82-tour.js)
  soundFollows();

  if (walker.mode === 'intro') {                                  // an overview nobody reaches by walking: the test hooks use it, to remake the picture in another scene's portal. a slow walk round the stones at the edge of sight, looking in
    const a = REDUCED ? 0.5 : clock * 0.028 + 0.5, far = camera.aspect >= 1.2 ? 25 : 30, y = terrainHeight(0, 0);
    camera.position.set(Math.sin(a) * far, y + 2.6 + Math.sin(a * 0.7) * 0.6, Math.cos(a) * far);
    camera.lookAt(0, y + (camera.aspect >= 1.2 ? 4.5 : 3), 0);
    fogFrame(dt);
    return;
  }
  if (walker.mode !== 'walk') return;
  walker.step(dt); mistTurns(dt);
  fogFrame(dt); lightsFrame(dt);
  net.frame(dt);
  portalFrame();
}
function frame_(t) {
  const dt = Math.min(0.1, (t - lastT) / 1000 || 0.016); lastT = t;
  update(dt);
  draw();
  // Trade resolution for smoothness on slower GPUs, and take it back when there is headroom.
  fpsEMA += (dt * 1000 - fpsEMA) * 0.05;
  if (tune.on) {
    tune.t += dt; tune.ceilT += dt;
    if (tune.t > 1.5) {
      tune.t = 0;
      const max = Math.min(window.devicePixelRatio || 1, Q.maxPixelRatio), min = Math.min(max, 0.85);
      if (tune.ceilT > 30) { tune.ceil *= 1.12; tune.ceilT = 0; }
      let next = pixelRatio;
      if (fpsEMA > 25 && pixelRatio > min) {
        tune.noGain = tune.lastDrop && fpsEMA > tune.lastDrop - 1.5 ? tune.noGain + 1 : 0;
        if (tune.noGain >= 2 && Q.paper > 0 && !TEST) { tune.paper ??= Q.paper; Q.paper--; tune.noGain = 0; tune.lastDrop = 0; }       // fewer pixels did not help: do less of the paper pass (10-paint.js)
        else if (tune.noGain >= 2) { tune.on = false; next = max; Q.paper = tune.paper ?? Q.paper; }      // nor did that: the frame rate is capped elsewhere, so all of it is given back
        else { next = Math.max(min, pixelRatio * 0.85); tune.ceil = next; tune.ceilT = 0; tune.lastDrop = fpsEMA; }
      } else if (fpsEMA > 25 && Q.paper > 0 && !TEST) { Q.paper--;       // as few pixels as there may be, and still slow: do less of the paper pass
      } else {
        tune.lastDrop = 0; tune.noGain = 0;
        if (fpsEMA < 18 && pixelRatio < Math.min(max, tune.ceil)) next = Math.min(max, tune.ceil, pixelRatio * 1.08);
      }
      if (next !== pixelRatio) { pixelRatio = next; renderer.setPixelRatio(pixelRatio); resize(); }
    }
  }
  requestAnimationFrame(frame_);
}

// --- assembly ----------------------------------------------------------------------------
async function main() {
  { // Web fonts are a nicety: fetch them without holding up the scene if their host is slow or unreachable.
    const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Karla:wght@400;600&display=swap';
    document.head.appendChild(l);
  }
  window.__boot('three.js loaded, WebGL context ok');
  const pause = () => new Promise((r) => (TEST ? r() : requestAnimationFrame(() => setTimeout(r, 0))));
  const stage = async (label, fn) => { window.__boot(label.toLowerCase() + ' ...'); await pause(); fn(); };
  resize();
  await stage('Stretching the paper', () => { buildPaper(); buildTerrain(); buildSky(); });
  await stage('Raising the stones', () => { buildRing(); buildTall(); buildGate(); });
  await stage('Heaping the barrow', () => { buildBarrow(); buildThorn(); buildForest(); });
  await stage('Waiting for the fog', () => { buildPortals(); buildLeft(); buildCairn(); flushBatches(); buildVisitors(); buildLights(); });
  scene.updateMatrixWorld(true);
  walker.bind(); net.bind(); bindSound();
  addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  const arrival = wwwadArrival();                           // did the link that brought them here say where to appear, or who they are? (wwwad-links.js in wwwad-core)
  walker.startPlace = placeFor(arrival.arrive);            // a place that is not here, or a door that is not here just now: lost in the mist
  net.arrive(arrival);
  window.__boot('ready'); document.body.dataset.ready = '1';
  walker.land(walker.startPlace); canvas.focus({ preventScroll: true });       // straight in: there is no title card (decision 20 in the design note)
  if (net.returning) { const [x, y, z, yaw] = net.returning; placeAt(x, z, yaw * 180 / PI, 0, y + 1); }       // back from signing in: put them where they stood
  if (tour) tourBegin();                                    // the address asked for a tour: its bar, and its first view (82-tour.js)

  if (TEST) installDebug();
  if (!TEST || !TEST.manual) requestAnimationFrame((t) => { lastT = t; frame_(t); });
  window.__ready = true;
}

function installDebug() {                                  // hooks for the headless render harness; never set on the published page
  window.__dbg = {
    // A picture. Besides where to stand: part holds the fog and the stirring at a value, wherever that is (0 shut, 1 parted; null lets them go by the clock again),
    // and clock sets this visitor's clock, in seconds. tour: 'moor.ring' is a stop of a tour (82-tour.js), which is then the view Giles is shown by that name; what
    // else the shot gives is laid over the stop's own. after: seconds later than the stop's own times (or than t, with no stop). zoom: times brings the view nearer.
    view(s) {
      const named = !!s.tour;
      if (named) { const stop = tourShot(s.tour); if (!stop) throw new Error('no such stop of a tour: ' + s.tour); s = Object.assign(stop, s); }
      if (s.after) { if (s.clock !== undefined) s.clock += s.after; if (s.t !== undefined || s.clock === undefined) s.t = (s.t || 0) + s.after; }
      if (s.ui !== undefined) document.body.dataset.ui = s.ui ? '1' : '0';
      if (s.part !== undefined) fog.held = s.part;
      if (s.house !== undefined) fog.housed = s.house;       // how far the fog has opened on the far house (0 to 1; null lets it go by the clock again)
      if (s.stir !== undefined) fog.stirred = s.stir;       // only the stirring held (null lets it go by the clock again): the fog is then as it would be where the eye is, as a visitor finds it
      if (s.clock !== undefined) { if (named) wallClockTo(s.clock, s.walk); else clockShift = s.clock - Date.now() / 1000; }       // a stop's clock brings the fog's parting with it, as the tour does; a plain shot's does not, and the tests count on that
      if (s.t !== undefined) pageClockTo(s.t);              // the fog as it would be after that long of a middling wind
      if (s.place !== undefined) { const p = PLACES[s.place]; placeAt(p[1], p[2], s.yaw ?? p[3], s.pitch ?? p[4], p[5]); walker.setMode('walk'); update(0.016); }
      else if (s.walk) { placeAt(s.walk[0], s.walk[1], s.yaw || 0, s.pitch || 0, s.under); walker.setMode('walk'); update(0.016); }
      else if (s.intro !== undefined) { walker.setMode('intro'); clock = s.intro; update(0); }
      else { walker.mode = 'free'; camera.position.fromArray(s.pos); camera.lookAt(new THREE.Vector3().fromArray(s.look)); for (const fn of animated) fn(clock, 0); fogFrame(0); }
      if (s.fov) { camera.fov = s.fov; camera.updateProjectionMatrix(); } else { resize(); if (walker.mode === 'intro') update(0); }
      zoomTo(s.zoom);                                       // a view that asks for none is at 1, whatever the one before was. After resize(), which sets the field of view and leaves the zoom alone
      for (const fn of animated) fn(clock, 0);            // once more, now that the fog is as asked: what shows in the parting goes by it
      draw();
      return { calls: drawn.calls, tris: drawn.tris, cam: camera.position.toArray().map((v) => +v.toFixed(1)), part: +fog.eased.toFixed(2) };
    },
    // What is painted at a spot of the picture, drawn afresh: across and down it from 0 to 1. Red, green and blue, 0 to 255.
    look(fx, fy) { draw(); const gl = renderer.getContext(), px = new Uint8Array(4); gl.readPixels(Math.floor(fx * gl.drawingBufferWidth), Math.floor((1 - fy) * gl.drawingBufferHeight), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return [px[0], px[1], px[2]]; },
    loaded: () => Promise.all(arriving),                                             // settles when every picture has come or been given up, and says which came
    portals: () => Object.fromEntries(PORTALS.map((p) => [p.key, pictures[p.key].has])),       // which doors have their pictures
    dreams: (t) => { const d = dreamsAt(t ?? wallClock()); return { barrow: d.barrow.key, parting: d.parting.key }; },       // which dreams are here at a time
    stirring: (t) => +stirring(t ?? wallClock()).toFixed(3), fog, draw, windSpeed, PACE, U, leftShown: () => !!leftMesh && leftMesh.visible, wisps, wisp, lightsAt, lightsShown: () => !!wispPoints && wispPoints.visible,
    get time() { return clock; },                            // the page's own clock, in seconds: what a shot's t sets. (Not `clock`: in these tests that word is the wall clock, which wallClock() gives)
    get zoom() { return camera.zoom; },                      // how near the view is brought: 1 unless a stop or a shot says otherwise
    setClock(n) { clockShift = n - Date.now() / 1000; }, turn: (t) => turn(t ?? wallClock()), glimpse, housing: (t) => +housing(t ?? wallClock()).toFixed(3), wallClock, placeFor,
    walk: (from, to, speed, under) => walker.walkLine(from, to, speed, under),       // drive the real body in a straight line and report where it ends up
    frames(n, dt = 0.1) { for (let i = 0; i < n; i++) update(dt); return { part: +fog.part.toFixed(3), yaw: +P.yaw.toFixed(3) }; },       // run the place on for a while, as the frame loop would
    stats: () => ({ geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, colliders: colliders.length, floors: floors.length, programs: renderer.info.programs.length }),
    voice, sound,                                            // voice chat and the sound controls (89-voice.js), for the voice test
    barrowBetween, underMound,                               // what the barrow does to a voice (89-voice.js; test/barrow.json)
    moor: () => (audio ? { made: !!audio.ctx, on: audio.on, level: audio.level, state: audio.ctx ? audio.ctx.state : 'none' } : null),       // the moor's own sound, as the controls have left it (test/sound.json)
    P, PLACES, THREE, scene, camera, renderer, net, keys, Q, CAIRN, cairn, portalLeaving: () => portalWays.leaving, floorAt: groundAt, BY, terrainHeight, portalReset() { portalWays.leaving = null; delete window.__dbg.portalTaken; }, drawVisitors: (list) => drawVisitors(list),
    visitors: () => [...net.visitors.values()].map((v) => ({ id: v.id, name: v.name, colour: v.colour, at: [+v.x.toFixed(2), +v.y.toFixed(2), +v.z.toFixed(2)], target: v.person.p, shown: v.el.style.display !== 'none' })),
  };
}

main().catch((err) => { console.error(err); window.__fail(err && err.message ? err.message : 'WebGL error'); });
