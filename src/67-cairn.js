// ===========================================================================
// The cairn (docs/REMAKE.md, "The cairn"). Out to the north-west, past the
// pool: a heap of stones too steep to climb, a stake in the top of it, and
// slumped against the stake a form that might be a body or might be a thing
// made of sacking. Whichever side a visitor comes from, it is slumped toward
// them, the stake behind it: it has no back. It is never seen to turn, since
// to each visitor it is always as it was, and what goes round is the heap
// under it. So two visitors on two sides each have it facing them.
// While the sleeper stirs, the fog opens along the line between it and
// whoever is near enough, each visitor's own lane. And near it there is a
// hush: the wind drops, and the rest is heard as if through earth.
// It is never a shape of the sleeper, and it cannot stop or hurt anyone: only
// the heap is in a walker's way.
// Built on 22 December 2026 at his asking; Giles walked up to it on a server here and kept it.
// ===========================================================================

const CAIRN = { x: -28.2, z: -25.4, r: 2.15, h: 2.05, lane: [34, 48], hush: [5, 16] };       // where; how wide at the foot and how high; from how far the fog opens on it (all of it, none of it); from how near the hush is whole, and where it begins
const HUSH_TRIED = (() => { const m = /(?:^|[#&])hush=(\d+(?:\.\d+)?)(?:&|$)/.exec(location.hash || ''); return m ? Math.min(+m[1], 2) : 1; })();       // #hush=N: the hush N times as deep, for trying by ear (0: none)
const cairn = { form: null, top: 0, lane: 0, hush: 0 };    // the form's mesh; the height of the top of the heap; how far the fog is open on it for this visitor; how deep the hush is where they stand
batches.form = [];

// A stone for heaping: rounded, flat underneath. Far fewer corners than a boulder of the ring has, since there are sixty of them.
function cobble(w, h, d, seed) {
  let g = new THREE.IcosahedronGeometry(1, 2); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4);
  const r = mulberry32(seed), p = g.attributes.position, L = lump(r() * 90, r() * 90);
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i), Z = p.getZ(i), Y = Math.max(p.getY(i), -0.45), k = 1 + 0.2 * L(X * 2.1 + Y, Z * 2.3) + 0.08 * L(X * 5, Z * 5 + Y * 3);
    p.setXYZ(i, X * k * w * 0.5, (Y + 0.45) * k * h / 1.45, Z * k * d * 0.5);
  }
  g.computeVertexNormals(); return g;
}

function buildCairn() {
  const r = mulberry32(6161), gy = terrainHeight(CAIRN.x, CAIRN.z), grey = () => { const v = 0.29 + r() * 0.09; return [v, v - 0.01, v - 0.035]; };
  // The heap: five courses, each smaller, and not one above another: it has slipped to the south-west, where its stones lie
  // in the grass, and stands steep to the north-east. So no two sides of it are alike, and a walker going round it sees it go round.
  const slip = [-0.72, 0.69], courses = [[CAIRN.r, 0], [1.74, 0.42], [1.34, 0.82], [0.98, 1.17], [0.64, 1.47]];
  courses.forEach(([R, up], k) => {
    const cx = CAIRN.x + slip[0] * (4 - k) * 0.13, cz = CAIRN.z + slip[1] * (4 - k) * 0.13, n = Math.round(TAU * R / 0.7);
    stand(cobble(R * 1.75, 0.62, R * 1.75, 6200 + k), { x: cx, y: gy + up - 0.14, z: cz, yaw: r() * TAU, pig: grey(), mist: 0.03, foot: gy });       // what fills the middle of the course
    for (let i = 0; i < n; i++) {
      const a = (i + r() * 0.5) / n * TAU, rad = R * (0.84 + r() * 0.16), x = cx + Math.sin(a) * rad, z = cz - Math.cos(a) * rad;
      stand(cobble(0.6 + r() * 0.36, 0.42 + r() * 0.2, 0.5 + r() * 0.3, 6210 + k * 40 + i), { x, y: gy + up - 0.13 + r() * 0.09, z, yaw: r() * TAU, roll: (r() - 0.5) * 0.5, pig: grey(), mist: 0.03, foot: gy, moss: k < 2 ? 0.7 : 0.2 });
    }
  });
  stand(cobble(1.34, 0.4, 1.22, 6190), { x: CAIRN.x, y: gy + CAIRN.h - 0.36, z: CAIRN.z, yaw: 0.7, pig: [0.36, 0.35, 0.31], mist: 0.03, foot: gy });       // the flat one on top
  cairn.top = gy + CAIRN.h;
  // Where it has slipped: stones in the grass, and one white one among them, as at the way into the ring.
  for (let i = 0; i < 9; i++) {
    const a = Math.atan2(slip[0], -slip[1]) + (r() - 0.5) * 1.3, d = 2.3 + r() * 1.7, x = CAIRN.x + Math.sin(a) * d, z = CAIRN.z - Math.cos(a) * d, s = 0.3 + r() * 0.34;
    stand(cobble(s, s * 0.7, s * 0.85, 6400 + i), { x, y: terrainHeight(x, z) - 0.05, z, yaw: r() * TAU, pig: i === 5 ? [0.77, 0.76, 0.70] : grey(), mist: 0.03, moss: i === 5 ? 0.2 : 0.8 });
  }
  // On the steep side a slab has been leaned against it.
  { const a = Math.atan2(-slip[0], slip[1]) + 0.5, x = CAIRN.x + Math.sin(a) * 2.1, z = CAIRN.z - Math.cos(a) * 2.1;
    stand(megalith(1.15, 1.75, 0.34, 6450, { taper: 0.2 }), { x, y: terrainHeight(x, z) - 0.25, z, yaw: -a, lean: { x: -Math.sin(a), z: Math.cos(a), by: 0.34 }, pig: [0.22, 0.22, 0.23], mist: 0.05, moss: 0.6 }); }
  collideCircle(CAIRN.x, CAIRN.z, CAIRN.r + 0.45, gy - 2, gy + 6);
  // The stake, and what the wind has left of the rags tied to the top of it.
  const post = 2.5, tip = [0.6, 0.8], by = 0.045, sx = CAIRN.x + tip[0] * by * (post - 0.5), sz = CAIRN.z + tip[1] * by * (post - 0.5);
  stand(new THREE.CylinderGeometry(0.04, 0.062, post, 6).translate(0, post / 2, 0), { x: CAIRN.x, y: cairn.top - 0.5, z: CAIRN.z, lean: { x: tip[0], z: tip[1], by }, pig: [0.11, 0.09, 0.075], mist: 0.03, foot: gy });
  [[0.42, 0.17, 0.14], [0.50, 0.39, 0.18], [0.56, 0.53, 0.45]].forEach((pig, i) => {
    const len = 0.3 + r() * 0.3;
    stand(new THREE.PlaneGeometry(0.06 + r() * 0.03, len, 1, 5).translate(0, -len / 2, 0), { batch: 'left', x: sx, y: cairn.top + post - 0.56 - i * 0.07, z: sz, yaw: r() * TAU, pig, kind: 2, mist: 0.03, foot: gy });
  });

  // The form. In its own metres: the stake goes up through the origin, y is up from the top of the heap, and +z is toward
  // whoever is looking. It sits with its back to the stake, tied to it, fallen forward and to one side, its legs out over
  // the edge of the top stone. What might be a head is a lump sunk between the shoulders: nothing of it is a face.
  const cloth = [0.21, 0.19, 0.155], dark = [0.14, 0.125, 0.11], o = (more) => Object.assign({ batch: 'form', x: 0, y: 0, z: 0, mist: 0.03, foot: gy, pig: cloth }, more);
  const limb = (a, b, r0, r1, more) => {
    const u = new THREE.Vector3(...a), v = new THREE.Vector3(...b), dir = v.clone().sub(u), len = dir.length(), g = new THREE.CylinderGeometry(r1, r0, len, 6).translate(0, len / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(_up, dir.normalize())); g.translate(u.x, u.y, u.z); stand(g, o(more));
  };
  stand(cobble(0.56, 0.36, 0.5, 6500), o({ x: -0.02, y: -0.03, z: 0.27 }));                                                    // where it sits
  stand(cobble(0.46, 0.8, 0.38, 6501), o({ x: 0.0, y: 0.14, z: 0.2, lean: { x: 1, z: 0.45, by: 0.46 } }));                     // the body, fallen to one side as far as what ties it lets it
  stand(cobble(0.5, 0.3, 0.42, 6502), o({ x: 0.24, y: 0.62, z: 0.25, lean: { x: 1, z: 0.8, by: 0.5 } }));                      // the shoulders
  stand(cobble(0.34, 0.24, 0.3, 6503), o({ x: 0.33, y: 0.63, z: 0.36, lean: { x: 0.8, z: 1, by: 1.0 } }));                       // and what is sunk between them, hanging forward
  limb([0.02, 0.8, 0.2], [-0.22, 0.34, 0.34], 0.055, 0.045); limb([-0.22, 0.34, 0.34], [-0.3, 0.04, 0.52], 0.045, 0.04);       // an arm, drawn up by the fall
  limb([0.46, 0.62, 0.3], [0.56, 0.12, 0.42], 0.055, 0.045); limb([0.56, 0.12, 0.42], [0.6, -0.2, 0.52], 0.045, 0.04);         // and one hanging straight down
  limb([-0.14, 0.13, 0.4], [-0.33, 0.1, 0.9], 0.085, 0.07, { pig: dark }); limb([-0.33, 0.1, 0.9], [-0.4, -0.42, 1.04], 0.07, 0.055, { pig: dark });       // the legs, out over the edge, one turned in
  limb([0.12, 0.13, 0.4], [0.1, 0.12, 0.9], 0.085, 0.07, { pig: dark }); limb([0.1, 0.12, 0.9], [-0.04, -0.38, 1.0], 0.07, 0.055, { pig: dark });
  stand(new THREE.TorusGeometry(0.27, 0.017, 5, 16).rotateX(PI / 2), o({ x: 0.1, y: 0.52, z: 0.12, roll: 0.42, pig: [0.46, 0.42, 0.31] }));      // what ties it
  stand(new THREE.TorusGeometry(0.25, 0.017, 5, 16).rotateX(PI / 2), o({ x: 0.05, y: 0.34, z: 0.13, roll: 0.2, pig: [0.46, 0.42, 0.31] }));
  const g = mergeGeometries(batches.form, false); batches.form.forEach((x) => x.dispose()); batches.form.length = 0;
  cairn.form = new THREE.Mesh(g, standMaterial()); cairn.form.position.set(CAIRN.x, cairn.top, CAIRN.z); cairn.form.frustumCulled = false; scene.add(cairn.form);
}

// Every frame (from fogFrame, so that a picture taken from anywhere has it right): the form is turned to whoever is looking;
// the fog opens between it and them while the sleeper stirs; and the hush is as deep as they are near.
function cairnFrame() {
  if (!cairn.form) return;
  const dx = camera.position.x - CAIRN.x, dz = camera.position.z - CAIRN.z, far = Math.hypot(dx, dz), walking = walker.mode !== 'intro';
  cairn.form.rotation.y = Math.atan2(dx, dz);
  cairn.lane = walking ? fog.stir * fog.stir * (3 - 2 * fog.stir) * (1 - smoothstep(CAIRN.lane[0], CAIRN.lane[1], far)) : 0;
  U.uLane.value.set(CAIRN.x, CAIRN.z, cairn.lane, 0);
  cairn.hush = walker.mode === 'walk' ? 1 - smoothstep(CAIRN.hush[0], CAIRN.hush[1], Math.hypot(P.x - CAIRN.x, P.z - CAIRN.z)) : 0;
}
