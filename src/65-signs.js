// ===========================================================================
// Signs: what people left, and a light that is not a visitor. They were tried
// behind flags with several other things on 20 and 21 December 2026, and
// these are the two that Giles kept (docs/REMAKE.md, "Trials", which also
// says what was dropped). Three more that he kept are in 50-sky.js: the
// breath, what keeps pace, and the dimming that goes over; and the leaning to
// the middle is in the rags' and the lanterns' shaders. Nothing here is ever a
// shape of the sleeper, and nothing can stop or hurt a visitor: none of it is
// a collider.
// ===========================================================================

// --- what people left -------------------------------------------------------------------------
// Offerings, and precautions taken long ago and kept up: rags tied in the thorn, a line of white stones laid across the way
// into the ring, a bowl and a bundle of twigs on the middle stone, small heaps at the feet of three of the tall stones. Some
// of it is fresh. They are their own mesh, since the rags are seen from both sides.
function buildLeft() {
  const r = mulberry32(90210), o = (more) => Object.assign({ batch: 'left', mist: 0.02 }, more);
  // Rags in the thorn, on the twigs a hand can reach. Faded madder, ochre, undyed wool, woad; and two that are new.
  const cloths = [[0.42, 0.17, 0.14], [0.50, 0.39, 0.18], [0.56, 0.53, 0.45], [0.22, 0.28, 0.37], [0.46, 0.42, 0.36]], fresh = [0.58, 0.12, 0.10];
  const low = THORN.tips.filter((t) => t.y > 1.1 && t.y < 3.3).sort((a, b) => a.y - b.y).filter((_, i) => i % 3 === 0).slice(0, 16);
  low.forEach((t, i) => {
    const len = 0.28 + r() * 0.34, w = 0.05 + r() * 0.04, g = new THREE.PlaneGeometry(w, len, 1, 5).translate(0, -len / 2, 0);
    stand(g, o({ x: THORN.x + t.x, y: THORN.y + t.y, z: THORN.z + t.z, yaw: r() * TAU, pig: i === 3 || i === 11 ? fresh : cloths[i % cloths.length], kind: 2, foot: THORN.y }));
  });
  // White stones in a line across the gap at the south of the ring, where the way in goes. Kept up, mostly: two have strayed.
  const pale = () => [0.74 + r() * 0.06, 0.73 + r() * 0.06, 0.68 + r() * 0.06];
  for (let i = 0; i < 15; i++) {
    const t = i / 14, stray = i === 4 || i === 12 ? 0.5 + r() * 0.4 : 0, x = -1.9 + t * 4.2 + (r() - 0.5) * 0.08, z = LOW + 0.35 - Math.sin(t * PI) * 0.25 + stray, s = 0.16 + r() * 0.12;
    stand(boulder(s, s * 0.75, s * 0.85, 800 + i), o({ x, y: terrainHeight(x, z) - 0.02, z, yaw: r() * TAU, pig: pale(), moss: 0.25 }));
  }
  // On the middle stone: a shallow bowl of dark clay, a bundle of twigs tied with red, and a sprig that is still green.
  const top = terrainHeight(MIDDLE.x, MIDDLE.z) - 0.05 + MIDDLE.top + 0.03, c = Math.cos(MIDDLE.yaw), s = Math.sin(MIDDLE.yaw), on = (u, v) => [MIDDLE.x + u * c + v * s, MIDDLE.z - u * s + v * c];
  const [bx, bz] = on(0.55, 0.08), bowl = new THREE.LatheGeometry([[0.02, 0.0], [0.09, 0.012], [0.135, 0.05], [0.15, 0.075], [0.135, 0.07], [0.08, 0.03], [0.0, 0.022]].map((p) => new THREE.Vector2(p[0], p[1])), 14);
  stand(bowl, o({ x: bx, y: top, z: bz, pig: [0.20, 0.13, 0.10] }));
  const [tx, tz] = on(-0.5, -0.1);
  for (let i = 0; i < 6; i++) stand(new THREE.CylinderGeometry(0.007, 0.01, 0.42 + r() * 0.1, 4).rotateZ(PI / 2).translate(0, 0.02 + (i % 3) * 0.014, (i - 2.5) * 0.013), o({ x: tx, y: top, z: tz, yaw: 0.6 + (r() - 0.5) * 0.12, pig: [0.16, 0.12, 0.09] }));
  stand(new THREE.CylinderGeometry(0.05, 0.05, 0.035, 8).rotateZ(PI / 2).translate(0.02, 0.03, 0), o({ x: tx, y: top, z: tz, yaw: 0.6, pig: fresh }));
  const [gx, gz] = on(0.05, -0.28);
  for (let i = 0; i < 4; i++) stand(new THREE.CylinderGeometry(0.004, 0.006, 0.2, 4).rotateZ(PI / 2 - 0.25 + i * 0.16).translate(0, 0.015, 0), o({ x: gx, y: top, z: gz, yaw: 1.9, pig: [0.20, 0.42, 0.13] }));
  // Small heaps of stones at the feet of three of the tall ones, on the side toward the ring.
  for (const k of [0, 4, 7]) {
    const t = TALL_STONES[k], hx = t.x * 0.86, hz = t.z * 0.86;
    for (let i = 0; i < 7; i++) { const a = r() * TAU, d = i < 2 ? 0 : 0.16 + r() * 0.1, x = hx + Math.cos(a) * d, z = hz + Math.sin(a) * d, sz = 0.2 + r() * 0.1; stand(boulder(sz, sz * 0.7, sz * 0.9, 840 + k * 9 + i), o({ x, y: terrainHeight(x, z) - 0.03 + (i < 2 ? 0.12 + i * 0.1 : 0), z, yaw: r() * TAU, pig: i === 0 ? pale() : [0.36, 0.35, 0.32], moss: 0.5 })); }
  }
}

// --- a light that is not a visitor ---------------------------------------------------------------
// "Some lights in the fog are not visitors" (docs/BRIEF.md). About once in five minutes, for fifty seconds, a lantern light
// out past the tall stones, at the height a lantern is carried, going slowly about as somebody walking would, with nobody
// under it. It is not quite a lantern's colour: there is some of the parting's green in it. And it does not gutter when
// the sleeper stirs, as every lantern does, because no flame is in it. Walk toward it and it draws back, further out, and
// is never come up with: so it leads a visitor out to where the mist turns them round. Left alone it drifts home.
// As first built there were three and they were always there; Giles: "Lights are good, but too frequent. I think they
// should only appear ~every 5 minutes." When it comes is the clock's, so everybody has it at once; which of its three
// haunts it is at is each visitor's own: the one most nearly in front of them, so that it is not spent behind their back.
const LIGHTS = { every: 300, lasts: 50 };
function lightsAt(t) {                                     // the appearance in the five minutes that clock time t is in: when it begins, and how much of it there is at t (0 to 1)
  const k = Math.floor(t / LIGHTS.every), from = k * LIGHTS.every + 15 + mulberry32(k * 7907 + 3)() * (LIGHTS.every - LIGHTS.lasts - 30), at = t - from;
  return { k, from, show: at <= 0 || at >= LIGHTS.lasts ? 0 : Math.min(1, at / 5, (LIGHTS.lasts - at) / 7) };
}
const wisps = [{ a: 2.18, r: 30 }, { a: 4.36, r: 31 }, { a: 0.35, r: 29 }].map((h, i) => ({ ...h, i, x: 0, z: 0, ox: 0, oz: 0 }));       // each haunt: its bearing and how far from the middle stone
const wisp = { k: null, now: -1, show: 0 };                // which appearance has been given a haunt, which haunt, and how much of the light there is
let wispPoints = null;
function buildLights() {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array([0.72, 0.9, 0.5]), 3));
  wispPoints = new THREE.Points(g, bloomMaterial(true)); wispPoints.renderOrder = 4; wispPoints.frustumCulled = false; wispPoints.visible = false; scene.add(wispPoints);
}
function lightsFrame(dt) {
  if (!wispPoints) return;
  const u = lightsAt(wallClock()), t = REDUCED ? 0 : clock, at = wispPoints.geometry.attributes.position; wisp.show = u.show;
  for (const w of wisps) {                                 // where each haunt's light would be now
    const a = w.a + 0.35 * Math.sin(t * 0.021 + w.i * 2.1) + 0.12 * Math.sin(t * 0.057 + w.i), r = w.r + 4 * Math.sin(t * 0.033 + w.i * 1.3);
    let x = Math.sin(a) * r + w.ox, z = -Math.cos(a) * r + w.oz; const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz) || 1e-3;
    if (d < 14 && dt > 0 && wisp.show > 0 && w.i === wisp.now) {       // come toward, it draws back: away from the visitor and out from the stones, faster the nearer they are, and faster than anybody runs
      const out = Math.hypot(x, z) || 1, ax = dx / d + 0.6 * x / out, az = dz / d + 0.6 * z / out, l = Math.hypot(ax, az) || 1, step = Math.min(6.5, (14 - d) * 2 + 1) * dt;
      w.ox += ax / l * step; w.oz += az / l * step;
    } else if ((d > 24 || w.i !== wisp.now || !wisp.show) && dt > 0) { const o = Math.hypot(w.ox, w.oz); if (o > 0) { const s = Math.min(o, 1.2 * dt); w.ox -= w.ox / o * s; w.oz -= w.oz / o * s; } }       // left alone, it drifts home
    w.x = Math.sin(a) * r + w.ox; w.z = -Math.cos(a) * r + w.oz;
  }
  if (wisp.show > 0 && wisp.k !== u.k) {                   // it has just come: at the haunt most nearly in front of the visitor, of those not right beside them
    const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), ahead = (w) => { const dx = w.x - P.x, dz = w.z - P.z, d = Math.hypot(dx, dz); return d < 14 ? -2 : (dx * fx + dz * fz) / d; };
    wisp.k = u.k; wisp.now = wisps.reduce((best, w) => (ahead(w) > ahead(best) ? w : best)).i;
  }
  wispPoints.visible = wisp.show > 0 && wisp.now >= 0; if (!wispPoints.visible) return;
  const w = wisps[wisp.now]; at.setXYZ(0, w.x, terrainHeight(w.x, w.z) + 0.95 + (REDUCED ? 0 : 0.035 * Math.sin(t * 3.1 + w.i * 2)), w.z); at.needsUpdate = true;
  const m = wispPoints.material.uniforms; m.uScale.value = renderer.domElement.height / (2 * Math.tan(camera.fov * PI / 360)); m.uGain.value = 1.8 * wisp.show;
}

