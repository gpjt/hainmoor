// ===========================================================================
// Builders. What stops a walker, what can be stood on, and the shapes things
// are made from. Everything that stands is gathered and made into one mesh
// at the end (flushBatches), and so is everything under the mound.
// ===========================================================================

const colliders = [];          // things the walker cannot pass: boxes {x0,x1,z0,z1,y0,y1} and posts {cx,cz,r,y0,y1}
const floors = [];             // walkable surfaces over the ground: {x0,x1,z0,z1,y | y(x,z), in?(x,z)}
const collideBox = (x0, x1, z0, z1, y0, y1) => colliders.push({ x0, x1, z0, z1, y0, y1 });
const collideCircle = (cx, cz, r, y0, y1) => colliders.push({ cx, cz, r, y0, y1 });
const floorRect = (x0, x1, z0, z1, y) => floors.push({ x0, x1, z0, z1, y });

const batches = { stand: [], forest: [], cave: [], dark: [], left: [] };
const _mx = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0), _n3 = new THREE.Matrix3();

// Stand a shape in the world. The shape is in its own metres with y up from its foot. o: where (x, y, z); yaw; lean { x, z, by }
// (tipped by so many radians toward that direction on the ground); roll; and what the paint needs to know of it, which is
// written into its corners (standMaterial in 10-paint.js): pig, mist, layer, moss, vein, keep [shut, parted], forest.
// kind: 2 a rag, which the wind moves.
// batch: the mesh it is to be part of, if not the one everything stands in.
function stand(geo, o) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const n = g.attributes.position.count, fill = (size, vals) => { const a = new Float32Array(n * size); for (let i = 0; i < a.length; i++) a[i] = vals[i % size]; return new THREE.BufferAttribute(a, size); };
  g.setAttribute('aLocal', g.attributes.position.clone());
  _q.setFromAxisAngle(_up, o.yaw || 0); if (o.roll) _q.multiply(_q2.setFromAxisAngle(_v.set(0, 0, 1), o.roll));
  if (o.lean) _q.premultiply(_q2.setFromAxisAngle(_v.set(o.lean.z, 0, -o.lean.x).normalize(), o.lean.by));       // about the line on the ground that lies across the way it leans
  g.applyMatrix4(_mx.compose(_v.set(o.x, o.y, o.z), _q, _s.set(1, 1, 1)));
  const keep = o.keep || [1, 1];
  g.setAttribute('aPig', fill(3, o.pig)); g.setAttribute('aWash', fill(4, [o.foot ?? o.y, o.mist ?? 0.3, o.layer || 0, o.forest ? 1 : o.kind || 0])); g.setAttribute('aGrow', fill(4, [o.moss || 0, o.vein || 0, keep[0], keep[1]]));
  batches[o.batch || (o.forest ? 'forest' : 'stand')].push(g); return g;
}
// The same for what is under the mound: already where it belongs, and lit once here. earth: trodden earth, not stone.
function cave(g, earth) {
  if (g.index) g = g.toNonIndexed();
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const p = g.attributes.position, nm = g.attributes.normal, a = new Float32Array(p.count * 3), c = [0, 0];
  for (let i = 0; i < p.count; i++) { caveLight(p.getX(i), p.getY(i), p.getZ(i), nm.getX(i), nm.getY(i), nm.getZ(i), c); a[i * 3] = c[0]; a[i * 3 + 1] = c[1]; a[i * 3 + 2] = earth ? 1 : 0; }
  g.setAttribute('aCave', new THREE.BufferAttribute(a, 3)); batches.cave.push(g);
}
function dark(x0, x1, y0, y1, z0, z1) { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).toNonIndexed(); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.deleteAttribute('uv'); batches.dark.push(g); }

let forestMesh = null, standMesh = null, leftMesh = null;
function flushBatches() {
  const make = (list, mat) => { if (!list.length) return null; const g = mergeGeometries(list, false); list.forEach((x) => x.dispose()); list.length = 0; const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.frustumCulled = false; scene.add(m); return m; };
  standMesh = make(batches.stand, standMaterial()); forestMesh = make(batches.forest, standMaterial());
  leftMesh = make(batches.left, standMaterial()); if (leftMesh) leftMesh.material.side = THREE.DoubleSide;       // rags are seen from both sides
  make(batches.cave, caveMaterial()); make(batches.dark, darkMaterial());
}

// --- shapes --------------------------------------------------------------------------
const lump = (sx, sz) => (a, b) => Math.sin(a * 1.7 + sx) * Math.cos(b * 1.3 + sz) * 0.6 + Math.sin(a * 3.9 + sz) * Math.sin(b * 3.1 + sx) * 0.4;

// A low rounded stone, as later people left the ring: sunk in the ground, a little flat on top.
function boulder(w, h, d, seed) {
  const r = mulberry32(seed), g = new THREE.IcosahedronGeometry(1, 4), p = g.attributes.position, L = lump(r() * 90, r() * 90);
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i), Z = p.getZ(i); let Y = p.getY(i);
    const k = 1 + 0.16 * L(X * 2.1 + Y, Z * 2.3) + 0.07 * L(X * 5, Z * 5 + Y * 3);
    Y = Math.max(Y, -0.35) * (Y > 0.55 ? 0.86 : 1);
    p.setXYZ(i, X * k * w * 0.5, (Y + 0.35) * k * h / 1.35, Z * k * d * 0.5);
  }
  g.computeVertexNormals(); return g;
}
// A tall stone, as the builders left them: a slab, its broad face along x, a little narrower above, its shoulders worn and its
// top uneven. o.slant tips the top; o.waist is how much it narrows.
function slabStone(w, h, seed, o = {}) {
  const r = mulberry32(seed), g = new THREE.CylinderGeometry(1, 1, h, 8, 14); g.translate(0, h / 2, 0);
  const p = g.attributes.position, L = lump(r() * 90, r() * 90), slant = o.slant ?? (r() - 0.5) * 0.6, waist = o.waist ?? 0.12 + r() * 0.2, thick = o.thick ?? 0.36;
  for (let j = 0; j < p.count; j++) {
    const t = clamp(p.getY(j) / h, 0, 1), top = Math.max(0, (t - 0.8) / 0.2), k = w * 0.5 * (1 - waist * t) * (1 - 0.22 * top * top);
    const X = p.getX(j) * k * (1 + 0.16 * L(t * 7, p.getZ(j) * 3));
    p.setXYZ(j, X, p.getY(j) - top * (X * slant + 0.4 * L(X * 1.3, 4.0)), p.getZ(j) * k * thick * (1 + 0.2 * L(t * 5 + 2, p.getX(j) * 3)));
  }
  g.computeVertexNormals(); return g;
}
// A stone made from a box, its corners rounded off and its surface pushed in and out: the walls and roof of the barrow.
// It stands on y = 0 with its width along x and its thickness along z; seed picks the shape.
function megalith(w, h, d, seed, o = {}) {
  let g = new THREE.BoxGeometry(1, 1, 1, Math.max(2, Math.round(w * 1.6)), Math.max(2, Math.round(h * 1.4)), Math.max(2, Math.round(d * 1.6)));
  g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4);
  const p = g.attributes.position, taper = o.taper === undefined ? 0.16 : o.taper, rough = o.rough === undefined ? 0.09 : o.rough, sx = seed * 7.31, sz = seed * 3.77;
  for (let i = 0; i < p.count; i++) {
    let a = p.getX(i) * 2, b = p.getY(i) * 2, c = p.getZ(i) * 2;                       // -1..1 across the box
    const k = Math.pow(a * a * a * a + b * b * b * b + c * c * c * c, 0.25 * 0.85);      // 1 on a face, more at an edge, most at a corner: pull those in
    a /= k; b /= k; c /= k;
    const t = (b + 1) / 2, n = 1 - taper * t * t;
    let x = a * w / 2 * n, y = t * h, z = c * d / 2 * n;
    const s = Math.min(w, d) * rough;
    x += noise2(y * 0.55 + sx, z * 0.8 + sz) * s + noise2(y * 1.9 + sz, z * 2.3 + sx) * s * 0.35;
    z += noise2(x * 0.6 + sz, y * 0.55 + sx + 9) * s + noise2(x * 2.1 + sx, y * 1.8 + 4) * s * 0.35;
    y += noise2(x * 0.7 + sx + 3, z * 0.7 + sz + 5) * s * 0.9 * t;
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); return g;
}
// A tree: a stem that forks, and forks again. o.wind bends it; o.spread is how wide it forks. o.tips, if given, is filled
// with where its twigs end.
function tree(h, depth, seed, o = {}) {
  const r = mulberry32(seed), parts = [], wind = o.wind || new THREE.Vector3(), spread = o.spread ?? 1.1;
  const grow = (p, dir, len, rad, n) => {
    const q = p.clone().addScaledVector(dir, len), g = new THREE.CylinderGeometry(rad * 0.68, rad, len, n > 2 ? 5 : 3, 1, true);
    g.translate(0, len / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(_up, dir)); g.translate(p.x, p.y, p.z); parts.push(g);
    if (n === 0) { if (o.tips) o.tips.push(q); return; }
    const kids = n > depth - 2 ? 2 : 2 + (r() < 0.45 ? 1 : 0);
    for (let i = 0; i < kids; i++) grow(q, dir.clone().add(new THREE.Vector3((r() - 0.5) * spread + wind.x, (r() - 0.25) * spread * 0.7 + wind.y, (r() - 0.5) * spread + wind.z)).normalize(), len * (0.6 + r() * 0.22), rad * 0.64, n - 1);
  };
  grow(new THREE.Vector3(), new THREE.Vector3(wind.x * 0.4, 1, wind.z * 0.4).normalize(), h * (o.trunk ?? 0.34), o.rad ?? h * 0.022, depth);
  const g = mergeGeometries(parts, false); parts.forEach((x) => x.dispose()); return g;
}
