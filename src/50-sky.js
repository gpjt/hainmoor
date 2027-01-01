// ===========================================================================
// The sky and the fog. There is no sky: paper in every direction. And the fog
// is the heart of the place (docs/DESIGN.md): shut, a visitor sees a few stones
// and no more; when the sleeper stirs it parts for whoever is in the ring, and
// they see where they are. From out on the moor there is then a light in it.
// ===========================================================================

function buildSky() {
  const mat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 mv = modelViewMatrix * vec4(position, 0.0);   // rotation only: the dome is always centred on the eye
        gl_Position = projectionMatrix * vec4(mv.xyz, 1.0);
        gl_Position.z = gl_Position.w;                     // and always at the far plane
      }`,
    fragmentShader: /* glsl */`precision highp float; varying vec3 vDir; ${COMMON} void main() { vec3 d = normalize(vDir); gl_FragColor = vec4(dimmed(paper(d), uEye + d * 40.0), 1.0 - 0.9 * farLight(d).y); }` });       // (the far window is not let run as the rest of the sky is: it stays sharp)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), mat); dome.frustumCulled = false; dome.renderOrder = -1000; scene.add(dome);
}

// --- the stirring: the clock's, and so everybody's ---------------------------------------
// Time is cut into turns of three minutes. In each, from a seed made of the turn's number, the sleeper stirs once, for
// between 60 and 90 seconds. How much it stirs at clock time t, from 0 to 1: it comes on over six seconds and goes over eight.
const TURN = 180;
// turn(t): the turn that clock time t is in: its number, when its stirring begins, how long that lasts, and the one moment
// in it, not near either end, when something goes over (the dimming, below).
function turnOf(k) {
  const r = mulberry32(k * 7919 + 17), long = 60 + r() * 30, from = k * TURN + 8 + r() * (TURN - long - 16);
  return { k, long, from, swoop: from + 12 + r() * (long - 24) };
}
function turn(t) { return turnOf(Math.floor(t / TURN)); }
function stirring(t) { const u = turn(t), at = t - u.from; return at <= 0 || at >= u.long ? 0 : Math.min(1, at / 6, (u.long - at) / 8); }

// --- the far house: between stirrings, and the clock's ---------------------------------------
// The house with the lit window, far to the south (farLight() in 10-paint.js), is the builders': the horns would drive a
// visitor from the stones, and the house would draw them away. So it is not seen while the sleeper stirs. It is seen
// between stirrings: once in each gap between one stirring and the next the fog opens toward it, for a minute, and closes
// again (docs/DECISIONS.md, "The far house"; Giles, 22 December 2026: "random (but the same for everyone), but about once
// every 3 minutes, for 1 minute"). The gaps are from a quarter of a minute to nearly four minutes long, as the stirrings
// fall: where there is not room for a minute the glimpse is shorter, and in a gap with no room for a short one there is none.
// long: seconds the house is seen for. comes, goes: seconds the fog takes to open on it and to close. after: seconds it
// keeps clear of the end of a stirring, while the parting shuts. before: and of the next one. least: the shortest glimpse.
const HOUSE = { long: 60, comes: 9, goes: 12, after: 12, before: 6, least: 25 };
// glimpse(k): the glimpse in the gap after the stirring of turn k: when it begins and how long it lasts, or null.
function glimpse(k) {
  const u = turnOf(k), a = u.from + u.long + HOUSE.after, room = turnOf(k + 1).from - HOUSE.before - a;
  if (room < HOUSE.least) return null;
  const long = Math.min(HOUSE.long, room); return { from: a + mulberry32(k * 3571 + 29)() * (room - long), long };
}
// housing(t): how far the fog has opened on the house at clock time t, 0 to 1.
function housing(t) {
  const k = Math.floor(t / TURN);
  for (const g of [glimpse(k - 1), glimpse(k)]) { const at = g ? t - g.from : -1; if (g && at > 0 && at < g.long) return smoothstep(0, 1, Math.min(1, at / HOUSE.comes, (g.long - at) / HOUSE.goes)); }
  return 0;
}

// --- the breath ---------------------------------------------------------------------------
// While the sleeper stirs the wind has dropped, and the fog that hangs is drawn in toward the middle stone and let out
// again, as slowly as something very large breathes asleep: once in eleven seconds, in for five, held for one, out for
// five. It goes by the clock, so two visitors see it together. breathing(t): 1 drawn in, -1 let out.
// deep: how far, against the first build of it, which was too faint to see: Giles tried depths in his own browser and chose
// four (docs/DECISIONS.md, "Ten trials").
const BREATH = 11, BREATH_DEEP = 4;
function breathing(t) { const f = (((t % BREATH) + BREATH) % BREATH) / BREATH; return f < 0.45 ? -Math.cos(PI * f / 0.45) : f < 0.55 ? 1 : Math.cos(PI * (f - 0.55) / 0.45); }

// --- what keeps pace ------------------------------------------------------------------------
// While the sleeper stirs, something goes beside a visitor who walks: ahead of them and to one side, about ten metres off,
// toward the edge of what they see. It is never seen. What is seen is the furrow it leaves in the fog (furrow() in 10-paint.js).
// It goes as they go and gives way if they turn toward it; when they stop it goes on for a moment and stops too, and the
// furrow closes. It is a visitor's own: nobody else sees it. Not for a visitor who has asked for less motion.
// Where it goes is worked out from how wide the visitor's picture is. As first built it was six metres ahead and five aside,
// which on a desktop is just past the side of the picture and on a phone held upright is well past it: Giles could not see
// it. It is now ten metres off and about two thirds of the way from the middle of the picture to its side; and it goes
// faster than a visitor runs, where before a runner left it behind.
const PACE = { far: 10, out: 0.62, speed: 7, lag: 0.9, opens: 1, closes: 4, lasts: 5, drop: 1.3 };
function paceFrame(dt) {
  const k = fog.pace, T = U.uTrail.value;
  if (dt > 0) {
    const mx = P.x - k.px, mz = P.z - k.pz, m = Math.hypot(mx, mz); k.px = P.x; k.pz = P.z; k.t += dt;
    if (m > 1.5) { k.placed = false; k.idle = 99; }                                 // the visitor was put somewhere else: begin again
    else if (m > 0.3 * dt) {                                                        // walking: it takes the visitor's way, and after a long stop it may take the other side
      if (k.idle > 6) k.side = Math.sin(wallClock() * 1.7) > 0 ? 1 : -1;
      k.idle = 0; const f = Math.min(1, dt * 4), dx = k.dx + (mx / m - k.dx) * f, dz = k.dz + (mz / m - k.dz) * f, l = Math.hypot(dx, dz) || 1; k.dx = dx / l; k.dz = dz / l;
    } else k.idle += dt;
    const bear = PACE.out * Math.atan(viewHalf() * camera.aspect), ahead = PACE.far * Math.cos(bear), aside = PACE.far * Math.sin(bear);
    const tx = P.x + k.dx * ahead - k.dz * k.side * aside, tz = P.z + k.dz * ahead + k.dx * k.side * aside;
    let ex = tx - k.x, ez = tz - k.z, e = Math.hypot(ex, ez);
    if (!k.placed || e > 25) { k.x = tx; k.z = tz; k.s = 0; k.trail.length = 0; k.placed = true; e = 0; }
    const step = k.idle < PACE.lag ? Math.min(e, Math.min(PACE.speed, e / 0.6) * dt) : 0;       // it stops a beat after they do
    if (e > 1e-4) { k.x += ex / e * step; k.z += ez / e * step; }
    k.going = step / dt;
    k.s = clamp(k.s + (k.going > 0.6 ? dt / PACE.opens : -dt / PACE.closes), 0, 1);
    const h = k.trail[0];
    if (!h || Math.hypot(k.x - h.x, k.z - h.z) > PACE.drop) { k.trail.unshift({ x: k.x, z: k.z, t: k.t, s: k.s }); if (k.trail.length > 5) k.trail.length = 5; }
  }
  T[0].set(k.x, k.z, k.s);
  for (let i = 1; i < 6; i++) { const p = k.trail[i - 1]; if (p) T[i].set(p.x, p.z, p.s * clamp(1 - (k.t - p.t) / PACE.lasts, 0, 1)); else T[i].set(T[i - 1].x, T[i - 1].y, 0); }
  k.shown = REDUCED ? 0 : fog.stir * smoothstep(2.5, 5.5, Math.hypot(k.x - P.x, k.z - P.z));       // come too near, it is not there
  U.uPace.value = k.shown;
}

// --- the dimming that passes over -----------------------------------------------------------
// Once in each stirring something goes over a visitor's head, fast: a dimming with no shape (over() in 10-paint.js) that
// comes from behind them, is on them, and is gone into the fog ahead, all in under a second. Its moment is the clock's, so
// everybody has it at once; where it goes is each visitor's own, over their own head and the way they are looking, a
// little to one side. It is never seen for what it is, and it is not there for a visitor who has asked for less motion.
// As first built it went round and round slowly, and Giles could not see it at all; this is what he asked for instead
// (docs/DECISIONS.md, "Ten trials").
// speed: metres a second. from, to: how far behind the visitor it begins and how far ahead it ends. aside: how far off
// the way they look it may go, in radians.
const SHADE = { speed: 75, from: 25, to: 42, aside: 0.45, deep: 2.2 };
function shadeFrame(dt) {
  const s = fog.shade, u = turn(wallClock()), late = wallClock() - u.swoop;
  if (!REDUCED && s.turn !== u.k && late >= 0 && late < 0.5) {             // its moment: once, and not at all if the page was not looking
    const a = P.yaw + (mulberry32(u.k * 31 + 5)() - 0.5) * 2 * SHADE.aside;
    Object.assign(s, { turn: u.k, going: true, age: 0, ox: P.x, oz: P.z, dx: -Math.sin(a), dz: -Math.cos(a) });
  }
  s.deep = 0;
  if (s.going) {
    s.age += dt; const d = s.age * SHADE.speed - SHADE.from; s.x = s.ox + s.dx * d; s.z = s.oz + s.dz * d;
    if (d > SHADE.to) s.going = false;
    else s.deep = SHADE.deep * smoothstep(-SHADE.from, 8 - SHADE.from, d) * (1 - smoothstep(SHADE.to - 12, SHADE.to, d)) * fog.stir * fog.stir * (3 - 2 * fog.stir);
  }
  U.uShade.value.set(s.x, s.z, s.deep);
}

// --- the parting: of the ring ---------------------------------------------------------------
// While the sleeper stirs, the fog is parted in the low ring, for whoever is there: it goes by where a visitor is, and so
// two people at one spot see the same. (Until 22 December 2026 it came only to somebody who had stood still in the ring
// for ten seconds. Giles: "I suspect no visitor will ever actually discover it". docs/DECISIONS.md, "The fog".) In the
// low ring the fog is as parted as the sleeper is stirring; from there out to the tall stones less and less; beyond them
// not at all, and there a visitor sees thick fog with a warm light in it where the ring is (lured() in 10-paint.js). It
// opens over eight seconds for somebody walking in. It shuts when the stirring ends, or when they walk out: over eighteen
// seconds then, which is time enough to reach the door that was seen from the stone, at a walk and not dawdling
// (75-portals.js). The fog is one thickness for the whole of a view, set by where the eye is: nobody sees a clear place
// from outside it. fog.held: a test, or a picture, holds the parting and the stirring at a value, wherever the eye is.
// fog.stirred: a picture holds only the stirring, and the fog is at once as it would come to be where the eye is.
// fog.housed: a picture, or a test, holds how far the fog has opened on the far house (null lets it go by the clock).
const fog = { part: 0, stir: 0, held: null, stirred: null, house: 0, housed: null, eased: 0, blown: 0, breath: 0,
  pace: { x: 0, z: 0, s: 0, px: 0, pz: 0, dx: 0, dz: -1, side: 1, idle: 99, t: 0, going: 0, shown: 0, placed: false, trail: [] }, shade: { x: 0, z: 0, deep: 0, going: false, age: 0, turn: null } };
// The wind: from the west and a little north, as the thorn is bent. It comes in gusts (the sound of it goes by the same
// gusts, 90-player.js), it carries the fog, and it drops when the sleeper stirs: the fog then hangs. fog.blown: how far the
// wind has carried the fog, in metres.
const WIND = [0.97, 0.24], CALM = 0.85;
const gust = (t) => 0.5 + 0.3 * Math.sin(t * 0.31) + 0.2 * Math.sin(t * 0.83 + 1.7) * Math.sin(t * 0.13);       // 0 to 1
const windSpeed = (t, stir) => (0.8 + 1.6 * gust(t)) * (1 - CALM * stir);                                         // metres a second
// The hollow under the mound, where there is no fog: the passage and the chamber, as a box (way() in 10-paint.js).
U.uHollowA.value.set(BARROW.face, BY - 0.5, BARROW.cz - 2.1); U.uHollowB.value.set(BARROW.end + 0.6, BY + 2.9, BARROW.cz + 2.1);
// fogSettle(at): the parting as it would be by now for somebody who had stood at `at` ([x, z]; where the visitor is, if left
// out) since this turn of the clock began. For when the clock is put somewhere else at a stroke (a stop of a tour, 82-tour.js):
// the parting is eased from frame to frame, and left alone it would carry on from wherever the clock had been before. It is
// shut at the start of every turn (a stirring ends eight seconds or more before one, and the fog shuts in eight), so the
// easing is played through from there.
function fogSettle(at) {
  if (fog.held !== null || fog.stirred !== null) return;
  const now = wallClock(), [x, z] = at || [P.x, P.z], here = 1 - smoothstep(LOW + 0.8, TALL, Math.hypot(x, z)), dt = 0.05;
  let part = 0;
  for (let t = Math.floor(now / TURN) * TURN; t < now; t += dt) { const stir = stirring(t), to = stir * here; part = to > part ? Math.min(to, part + dt / 8) : Math.max(to, part - dt / (stir > 0 ? 18 : 8)); }
  fog.part = part;
}
function fogFrame(dt) {
  fog.stir = fog.held !== null ? fog.held : fog.stirred !== null ? fog.stirred : stirring(wallClock());
  const out = Math.hypot(camera.position.x, camera.position.z), to = fog.stir * (walker.mode === 'intro' ? 0 : 1 - smoothstep(LOW + 0.8, TALL, out));
  fog.part = fog.held !== null ? fog.held : fog.stirred !== null ? to : to > fog.part ? Math.min(to, fog.part + dt / 8) : Math.max(to, fog.part - dt / (fog.stir > 0 ? 18 : 8));
  const p = fog.eased = fog.part * fog.part * (3 - 2 * fog.part);
  const r = Math.hypot(camera.position.x, camera.position.z), close = smoothstep(THICK, EDGE, r);                // past the tall stones the fog closes in: that, not a wall, is what turns a visitor back
  const breath = REDUCED ? 1 : 1 + 0.07 * Math.sin(clock * 0.23) + 0.04 * Math.sin(clock * 0.091 + 2);
  fog.house = (fog.housed !== null ? fog.housed : fog.held !== null || fog.stirred !== null ? 0 : housing(wallClock())) * (1 - p) * (walker.mode === 'intro' ? 0 : 1);       // never in the parting
  U.uHouse.value = fog.house;
  U.uPart.value = p; U.uDens.value = lerp(SHUT, PARTED, p) * breath + close * close * 0.25;       // (under the mound there is no fog: way() in 10-paint.js leaves out what of a line of sight is in there)
  if (!REDUCED) fog.blown += windSpeed(clock, fog.stir) * dt;                                                    // for somebody who has asked for less motion the fog stands
  U.uBlown.value.set(WIND[0] * fog.blown, WIND[1] * fog.blown);
  shadeFrame(dt); paceFrame(dt);
  // While the sleeper stirs, what hangs or burns leans toward the middle stone; and the fog breathes. Neither for a visitor
  // who has asked for less motion.
  U.uLean.value = REDUCED ? 0 : fog.stir * fog.stir * (3 - 2 * fog.stir);
  fog.breath = REDUCED ? 0 : breathing(wallClock()) * fog.stir * fog.stir * (3 - 2 * fog.stir); U.uBreath.value = fog.breath * BREATH_DEEP;
  U.uEye.value.copy(camera.position); U.uTime.value = REDUCED ? 0 : clock; U.uStir.value = REDUCED ? 0 : fog.stir;
  // The light where the ring is, for whoever is out in the fog: none for somebody in the parting, who has the place itself to see. It comes and goes a little with the breath.
  { const s = fog.stir * fog.stir * (3 - 2 * fog.stir), o = Math.max(out, 0.001), half = Math.atan2(11, o); U.uLure.value.set(-camera.position.x / o, -camera.position.z / o, s * (1 - p) * smoothstep(3, LOW + 4, o) * (1 + 0.18 * fog.breath), 1 / (half * half)); }
  if (forestMesh) forestMesh.visible = p > 0.003;
  cairnFrame();                                            // (67-cairn.js)
}
