// ===========================================================================
// The ground: a slight rise with the stones on it, rolling a little further
// out, a hollow with a pool to the north-west, and level where the barrow
// stands. The barrow's mound is part of the height the walker stands on, but
// is drawn as a mesh of its own, because its front is cut off sheer behind
// the stones of the mouth.
// ===========================================================================

const BARROW = { face: 21.6, cx: 30.5, cz: -5, a: 11.5, b: 8, H: 4.6, hall: 28.6, end: 33.0 };     // a mound lying east-west, east of the ring, entered from its west end (x = face); a passage runs in to a chamber (hall..end)
const POOL = { x: -13, z: -23, r: 3.6, deep: 1.25 };                                                // the hollow to the north-west, and the water standing in it
const GATE = { x: -5.2, z: 27, half: 2.0, yaw: 1.07 };                                               // the two tall stones beside the way in: the middle of the gap between them, half its width, and how it is turned

function naturalHeight(x, z) {
  const r = Math.hypot(x, z), px = x - POOL.x, pz = z - POOL.z;
  return 1.3 * Math.exp(-(r * r) / 289) + fbm(x / 40 + 3, z / 40 - 2, 3) * 1.2 * smoothstep(12, 40, r) + fbm(x / 9, z / 9 + 7, 2) * 0.1 * smoothstep(3, 14, r)
    - POOL.deep * Math.exp(-(px * px + pz * pz) / (POOL.r * POOL.r));
}
const BY = naturalHeight(BARROW.face - 2, BARROW.cz);    // the level the barrow is built on
function baseHeight(x, z) {                             // the moor without the mound
  const n = naturalHeight(x, z);
  const dx = Math.max(BARROW.face - 3 - x, 0, x - (BARROW.cx + BARROW.a + 3)), dz = Math.max(BARROW.cz - BARROW.b - 2 - z, 0, z - BARROW.cz - BARROW.b - 2), d = Math.hypot(dx, dz);
  return d >= 7 ? n : lerp(BY, n, smoothstep(0, 7, d));
}
function moundHeight(x, z) {
  if (x < BARROW.face) return 0;
  const ex = (x - BARROW.cx) / BARROW.a, ez = (z - BARROW.cz) / BARROW.b, e = 1 - ex * ex - ez * ez;
  return e <= 0 ? 0 : BARROW.H * Math.pow(e, 0.8);
}
const terrainHeight = (x, z) => baseHeight(x, z) + moundHeight(x, z);
const WATER = naturalHeight(POOL.x, POOL.z) + 0.42;       // the height of the pool's surface

// The trodden ways: from where a visitor begins, past the gate, to the gap in the low ring; and from the ring to the barrow's mouth.
const PATHS = [[[1, 39], [0.2, 31], [0.9, 24], [1, 15], [0, LOW + 0.6]], [[5.4, 0.2], [8.6, -0.2], [14.4, -1.9], [BARROW.face - 1, BARROW.cz]]];       // the second leaves the ring between two of its stones, due east
function pathNear(x, z) {                               // 1 on the middle of a path, 0 a metre or so off it
  let best = 9;
  for (const way of PATHS) for (let i = 0; i + 1 < way.length; i++) {
    const [ax, az] = way[i], [bx, bz] = way[i + 1], ux = bx - ax, uz = bz - az, t = clamp(((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz), 0, 1);
    best = Math.min(best, Math.hypot(x - ax - ux * t, z - az - uz * t) + noise2(x / 4, z / 4) * 0.45);
  }
  return 1 - smoothstep(0.15, 0.95, best);
}

function buildTerrain() {
  const W = 512, trod = new Uint8Array(W * W);             // the paths, seen from above: 96 metres across, so a cell is under 20 cm
  for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) trod[j * W + i] = Math.round(255 * pathNear((i + 0.5) / W * 96 - 48, (j + 0.5) / W * 96 - 48));
  const path = new THREE.DataTexture(trod, W, W, THREE.RedFormat); path.magFilter = path.minFilter = THREE.LinearFilter; path.needsUpdate = true;
  const N = Q.terrainN, V = N + 1, coord = new Float32Array(V), mat = groundMaterial(new THREE.Vector2(BARROW.cx, BARROW.cz), path);
  for (let i = 0; i < V; i++) { const t = (i / N) * 2 - 1; coord[i] = 45 * t + 85 * t * t * t; }          // finer cells in the middle, where the visitor walks
  const grid = (xs, zs, height, keep) => {
    const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), idx = [];
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, x = xs[i], z = zs[j];
      pos[k * 3] = x; pos[k * 3 + 1] = height(x, z); pos[k * 3 + 2] = z;
    }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1;
      if (keep && !keep(xs[i], xs[i + 1], zs[j], zs[j + 1])) continue;
      idx.push(a, d, b, b, d, e);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
    const mesh = new THREE.Mesh(g, mat); mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; scene.add(mesh); return mesh;
  };
  grid(coord, coord, baseHeight);
  // the mound: half-metre cells, only where it rises
  const xs = [], zs = [];
  for (let x = BARROW.face; x <= BARROW.cx + BARROW.a + 0.5; x += 0.5) xs.push(x);
  for (let z = BARROW.cz - BARROW.b - 0.5; z <= BARROW.cz + BARROW.b + 0.5; z += 0.5) zs.push(z);
  grid(xs, zs, terrainHeight, (x0, x1, z0, z1) => moundHeight(x0, z0) + moundHeight(x1, z0) + moundHeight(x0, z1) + moundHeight(x1, z1) > 0);
}
