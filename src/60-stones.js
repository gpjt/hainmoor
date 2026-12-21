// ===========================================================================
// The stones (docs/remake-plan.svg). A ring of low rounded stones with a flat
// one in the middle: the holy place, as later people left it. Outside it,
// far taller, what the builders made: dark slabs, some broken, some gone.
// Two more of those make a gate on the way in. To the east a barrow. A thorn,
// and when the fog parts, the forest that was.
// A direction here is an angle from north, going round by east: a stone at
// angle a and distance r stands at x = sin(a) r, z = -cos(a) r.
// ===========================================================================

const MIDDLE = { x: 0.1, z: 0.3, yaw: 0.5, w: 2.3, d: 1.25, top: 0.42 };       // the flat stone in the middle: it can be stepped onto
const DARK = [0.06, 0.07, 0.10];                                                // the pigment of the tall stones
const TALL_STONES = [];                                                         // where the tall ones stand, for whatever is set between two of them

function buildRing() {
  const r = mulberry32(4242);
  for (let i = 0; i < 9; i++) {                             // nine, with a gap at the south where the way in comes
    const a = PI + (i + 1) / 10 * TAU + (r() - 0.5) * 0.12, rad = LOW + (r() - 0.5) * 1.0, x = Math.sin(a) * rad, z = -Math.cos(a) * rad, big = r();
    const w = 1.0 + big * 0.7, h = 0.75 + big * 0.75, d = 0.7 + r() * 0.4, y = terrainHeight(x, z) - 0.05;
    stand(boulder(w, h, d, 500 + i), { x, y, z, yaw: r() * TAU, roll: (r() - 0.5) * 0.2, pig: [0.30 + r() * 0.06, 0.29 + r() * 0.05, 0.27 + r() * 0.04], mist: 0.03, moss: 0.9, vein: 0.7 });
    collideCircle(x, z, Math.max(w, d) * 0.4, y - 1, y + h);
  }
  // The one in the middle, which everybody takes for an altar. Low enough to step onto.
  const y = terrainHeight(MIDDLE.x, MIDDLE.z) - 0.05, c = Math.cos(MIDDLE.yaw), s = Math.sin(MIDDLE.yaw);
  stand(boulder(MIDDLE.w, 0.55, MIDDLE.d, 599), { x: MIDDLE.x, y, z: MIDDLE.z, yaw: MIDDLE.yaw, pig: [0.33, 0.32, 0.29], mist: 0.03, moss: 0.9, vein: 1 });
  floors.push({ x0: MIDDLE.x - 1.2, x1: MIDDLE.x + 1.2, z0: MIDDLE.z - 1.2, z1: MIDDLE.z + 1.2, y: y + MIDDLE.top,
    in: (x, z) => { const dx = x - MIDDLE.x, dz = z - MIDDLE.z, u = (dx * c - dz * s) / (MIDDLE.w * 0.43), v = (dx * s + dz * c) / (MIDDLE.d * 0.4); return u * u + v * v < 1; } });
}

// A tall stone at (x, z), its broad face turned by yaw, leaning toward (lx, lz).
function tallStone(x, z, yaw, w, h, seed, lean, o = {}) {
  const y = terrainHeight(x, z) - 0.4;
  stand(slabStone(w, h, seed, o), { x, y, z, yaw, lean, roll: o.roll || 0, pig: DARK, mist: 3.2, layer: 0.06, keep: [1, 0.6] });
  for (const t of [-0.32, 0, 0.32]) collideCircle(x + Math.cos(yaw) * w * t, z - Math.sin(yaw) * w * t, Math.max(0.5, w * 0.19), y - 1, y + h);
}
function buildTall() {
  const r = mulberry32(1512), kinds = 'ssgbsgsbsgbg';       // twelve places: standing, broken, gone. The path to the barrow goes out where the third stood
  for (let i = 0; i < 12; i++) {
    const a = (i + 0.5) / 12 * TAU, rad = TALL + ((i * 5) % 4 - 1.5) * 0.8, x = Math.sin(a) * rad, z = -Math.cos(a) * rad, kind = kinds[i], turn = (r() - 0.5) * 0.5, tip = 0.02 + r() * 0.12, roll = (r() - 0.5) * 0.16;
    const h = kind === 'b' ? 5 + r() * 3 : 10 + r() * 8, w = 3.6 + r() * 2.4, slant = (r() - 0.5) * (kind === 'b' ? 1.3 : 0.6);
    TALL_STONES.push({ a, x, z, kind });
    if (kind === 'g') {                                     // taken away: of two of them a stump is left in the grass
      if (i === 2 || i === 9) { const y = terrainHeight(x, z) - 0.1; stand(boulder(2.6, 0.8 + r() * 0.4, 1.3, 700 + i), { x, y, z, yaw: -a, pig: [0.16, 0.17, 0.19], mist: 0.05, moss: 0.8 }); collideCircle(x, z, 0.9, y - 1, y + 1); }
      continue;
    }
    tallStone(x, z, -a + turn, w, h, 600 + i, { x: -Math.sin(a), z: Math.cos(a), by: tip }, { slant, roll });
  }
}
// The gate: two more of the tall stones, beside the way in, leaning together. The way goes past them, not between.
function buildGate() {
  const c = Math.cos(GATE.yaw), s = Math.sin(GATE.yaw), off = GATE.half + 0.95;
  tallStone(GATE.x - c * off, GATE.z + s * off, GATE.yaw, 1.9, 7.4, 650, { x: c, z: -s, by: 0.09 }, { slant: 0.5, thick: 0.5, waist: 0.2 });
  tallStone(GATE.x + c * off, GATE.z - s * off, GATE.yaw, 2.1, 6.3, 651, { x: -c, z: s, by: 0.13 }, { slant: -0.4, thick: 0.5, waist: 0.25 });
}

// --- the barrow ---------------------------------------------------------------------
// Inside the mound each surface is given its light here, once: how much of the grey day reaches it from the mouth, and how
// much of the dream's light from the far end. The colour of that light is the shader's to say, since the dream changes.
function caveLight(x, y, z, nx, ny, nz, out) {
  const depth = Math.max(0, x - BARROW.face);
  out[0] = 0.62 * Math.exp(-depth / 1.7) * (0.35 + 0.65 * Math.max(0, -nx));
  const sx = BARROW.end - 0.15 - x, sy = BY + 1.15 - y, sz = BARROW.cz - z, d2 = sx * sx + sy * sy + sz * sz, d = Math.sqrt(d2) || 1e-3;
  out[1] = 0.62 * (0.12 + 0.88 * Math.max(0, (nx * sx + ny * sy + nz * sz) / d)) / (1 + d2 * 0.16);
}
function buildBarrow() {
  const { face, cz, hall, end } = BARROW, PW = 0.8, CW = 1.9, PH = 1.98, CH = 2.75;       // half-widths and heights of the passage and of the chamber
  const grey = [0.34, 0.33, 0.30];
  // the front: a row of stones holding back the cut end of the mound, with the mouth in the middle under a capstone
  const row = [[-4.2, 1.3], [-2.8, 1.3], [-1.45, 1.3], [1.45, 1.3], [2.8, 1.3], [4.2, 1.3]];
  row.forEach(([dz, w], i) => {
    const jamb = Math.abs(dz) < 2, top = jamb ? 2.75 : Math.max(1.0, moundHeight(face + 0.4, cz + dz) + 0.55 + (i % 3) * 0.14), y = BY - 0.3;
    stand(megalith(w, top + 0.3, 0.8, 200 + i, { taper: jamb ? 0.08 : 0.2 }), { x: face - 0.42, y, z: cz + dz, yaw: PI / 2, pig: grey, foot: BY, mist: 0.05, moss: 0.8, keep: [0.9, 0.7] });
    dark(face - 0.1, face + 0.3, BY - 0.2, BY + Math.min(top - 0.25, moundHeight(face + 0.3, cz + dz) + 0.1), Math.max(cz + dz - w / 2 - 0.1, dz > 0 ? cz + PW + 0.06 : -1e9), Math.min(cz + dz + w / 2 + 0.1, dz < 0 ? cz - PW - 0.06 : 1e9));       // the earth behind it
  });
  stand(megalith(3.5, 0.75, 1.2, 210, { taper: 0.04 }), { x: face - 0.38, y: BY + PH + 0.02, z: cz, yaw: PI / 2, pig: [0.40, 0.39, 0.35], foot: BY - 9, mist: 0.1, moss: 0.25, keep: [0.9, 0.7] });
  dark(face - 0.05, face + 0.3, BY + PH + 0.1, BY + moundHeight(face + 0.3, cz) + 0.05, cz - 0.9, cz + 0.9);
  collideBox(face - 0.9, face + 0.3, cz - 4.9, cz - PW, BY - 1, BY + 3.2); collideBox(face - 0.9, face + 0.3, cz + PW, cz + 4.9, BY - 1, BY + 3.2);

  // the passage and the chamber: upright slabs for walls, slabs laid across for a roof, trodden earth underfoot, and blackness in the gaps
  const set = (g, x, y, z, yaw) => { g.rotateY(yaw); g.translate(x, y, z); cave(g); };
  const wallStone = (x, z, yaw, w, h, seed) => set(megalith(w, h + 0.4, 0.5, seed, { taper: 0.07, rough: 0.12 }), x, BY - 0.4, z, yaw);
  for (let i = 0, x = face + 0.55; x < hall - 0.3; i++, x += 1.04) for (const s of [-1, 1]) wallStone(x, cz + s * (PW + 0.24), 0, 1.0 + ((i + (s > 0 ? 1 : 0)) % 3) * 0.05, PH + 0.1, 300 + i * 2 + s);
  for (let i = 0, x = hall + 0.62; x < end; i++, x += 1.06) for (const s of [-1, 1]) wallStone(x, cz + s * (CW + 0.24), 0, 1.04, CH + 0.1, 340 + i * 2 + s);
  for (const s of [-1, 1]) {
    wallStone(hall - 0.1, cz + s * (PW + (CW - PW) / 2 + 0.12), PI / 2, CW - PW + 0.3, CH + 0.1, 360 + s);                 // the shoulders where the passage opens out
    wallStone(end + 0.24, cz + s * (0.75 + (CW - 0.75) / 2 + 0.1), PI / 2, CW - 0.75 + 0.35, CH + 0.1, 364 + s);       // the end wall, either side of the last doorway
  }
  set(megalith(2.4, 0.7, 0.5, 368, { taper: 0.04 }), end + 0.24, BY + 2.12, cz, PI / 2);                               // and the stone over it
  for (let i = 0, x = face + 0.75; x < hall; i++, x += 1.15) set(megalith(1.25, 0.5, 2.7, 370 + i, { taper: 0.04, rough: 0.06 }), x, BY + PH + (i % 2) * 0.04, cz, 0);
  for (let i = 0, x = hall + 0.72; x < end + 0.3; i++, x += 1.42) set(megalith(1.55, 0.55, 4.9, 380 + i, { taper: 0.04, rough: 0.05 }), x, BY + CH + (i % 2) * 0.05, cz, 0);
  const earth = (x0, x1, hw) => { const g = new THREE.PlaneGeometry(x1 - x0, hw * 2, Math.ceil((x1 - x0) * 2), Math.ceil(hw * 4)).rotateX(-PI / 2).translate((x0 + x1) / 2, BY + 0.03, cz); cave(g, true); };
  earth(face - 0.05, hall, PW + 0.5); earth(hall, end + 0.3, CW + 0.5);
  for (const s of [-1, 1]) {                                                              // what shows between the stones
    dark(face + 0.3, hall, BY - 0.1, BY + PH + 0.5, cz + s * (PW + 0.45) - 0.05, cz + s * (PW + 0.45) + 0.05);
    dark(hall - 0.4, end + 0.6, BY - 0.1, BY + CH + 0.6, cz + s * (CW + 0.45) - 0.05, cz + s * (CW + 0.45) + 0.05);
  }
  dark(hall - 0.45, end + 0.6, BY + CH + 0.5, BY + CH + 0.6, cz - CW - 0.5, cz + CW + 0.5);
  dark(hall - 0.45, hall - 0.35, BY + PH + 0.3, BY + CH + 0.6, cz - CW - 0.5, cz + CW + 0.5);       // behind the shoulders of the chamber, over the passage's roof
  for (const s of [-1, 1]) dark(hall - 0.45, hall - 0.35, BY - 0.1, BY + CH + 0.6, Math.min(cz + s * (PW + 0.42), cz + s * (CW + 0.5)), Math.max(cz + s * (PW + 0.42), cz + s * (CW + 0.5)));
  dark(face + 0.3, hall, BY + PH + 0.45, BY + PH + 0.55, cz - PW - 0.5, cz + PW + 0.5);
  dark(end + 0.55, end + 0.65, BY - 0.1, BY + CH + 0.6, cz - CW - 0.5, cz + CW + 0.5);

  floorRect(face - 0.05, end, cz - CW, cz + CW, BY + 0.03);
  // Colliders stop at head height, so that they do not catch someone walking over the mound above.
  for (const s of [-1, 1]) {
    collideBox(face, hall, Math.min(cz + s * PW, cz + s * (CW + 0.7)), Math.max(cz + s * PW, cz + s * (CW + 0.7)), BY - 1, BY + 1.9);
    collideBox(hall, end + 0.6, Math.min(cz + s * CW, cz + s * (CW + 0.7)), Math.max(cz + s * CW, cz + s * (CW + 0.7)), BY - 1, BY + 1.9);
  }
  collideBox(end, end + 0.6, cz - CW - 0.7, cz + CW + 0.7, BY - 1, BY + 1.9);
}

const THORN = { x: 0, y: 0, z: 0, tips: [] };              // where it stands and where its twigs end, in its own metres: rags are tied to them (65-signs.js)
// One thorn outside the tall stones, bent by the wind, that nobody has dared to cut: a black tangle.
function buildThorn() {
  const x = -17.7, z = -2, y = terrainHeight(x, z) - 0.1;       // outside the tall stones, to the west: where Giles stood and said to put it (21 December 2026). It was between the two rings
  stand(tree(4.6, 7, 77, { wind: new THREE.Vector3(0.5, -0.12, 0.12), spread: 1.5, trunk: 0.22, rad: 0.15, tips: THORN.tips }), { x, y, z, pig: [0.06, 0.06, 0.07], mist: 0.25 });
  Object.assign(THORN, { x, y, z });
  collideCircle(x, z, 0.3, y - 1, y + 3);
}
// And when the fog parts, the forest that was: three ranks of it, each a paler wash than the one in front, thickest to the
// north where the haze is. It is not there to be walked into: a visitor goes through where its trees are as through air.
function buildForest() {
  const r = mulberry32(2706), ranks = [[27, 0.52, [0.13, 0.16, 0.15], 17, 6], [41, 0.72, [0.18, 0.24, 0.20], 22, 8], [58, 0.85, [0.20, 0.29, 0.23], 28, 10]];
  for (const [far, layer, pig, north, rest] of ranks) for (let i = 0; i < north + rest; i++) {
    const a = i < north ? -1.7 + (i + r()) / north * 3.0 : 1.3 + (i - north + r()) / rest * (TAU - 3.0), rad = far + (r() - 0.5) * 9, x = Math.sin(a) * rad, z = -Math.cos(a) * rad, h = 15 + r() * 11, seed = 3000 + far * 40 + i;
    if (moundHeight(x, z) > 0 || (Math.abs(x) < 6 && z > 18)) { r(); continue; }               // none on the mound, and none in the way in
    stand(tree(h, 5, seed, { spread: 0.7, trunk: 0.46, rad: h * 0.016 }), { x, y: terrainHeight(x, z) - 0.4, z, yaw: r() * TAU, pig, mist: 5 + far * 0.08, layer, forest: true });
  }
}
