// ===========================================================================
// The ways out (docs/DESIGN.md, "The portals"). They are the sleeper's hunting
// grounds: what it sees in its dreams.
//
// One is always there: the gate, two tall stones beside the way in, with the
// Interstice between them. The Interstice is a pen drawing on pale paper, and
// here the fog is the paper: its door is a patch of fog with a drawing in it.
//
// The others are dreams, and come and go by the clock. Time is cut into turns
// of twenty minutes, and in each, from a seed made of the turn's number, one
// dream is at the far end of the barrow, lighting the passage, and another
// shows only while the fog is parted: in the gap between two tall stones to
// the north, or, if it is the drowned city, in the pool, looked down into.
//
// Each shows a small picture of the place it leads to, kept as a file beside
// the page (static/pictures; docs/DESIGN.md, "The pictures", says where each comes from). The
// place starts without them, and a door leads where it leads whether or not
// its picture has come. Walking into one navigates the browser to that site,
// as clicking a link would (wwwad-links.js in wwwad-core).
// ===========================================================================

// Where each leads is written here, as a link's address is written in a page. A test can name others (portalHref).
const PORTAL_HREF = (TEST && TEST.portalHref) || {};
const PORTALS = [
  { key: 'interstice', label: 'the Interstice', href: PORTAL_HREF.interstice || 'https://interstice.gpjt.dev/', arrive: 'hainmoor-door', back: 'Interstice gate', picture: 'portal-interstice.jpg', aspect: 216 / 450 },
  { key: 'amagasa', label: 'Amagasa Street', href: PORTAL_HREF.amagasa || 'https://amagasa.gpjt.dev/', arrive: 'hainmoor-gate', back: 'Amagasa gate', picture: 'portal-amagasa.jpg', aspect: 328 / 400, glow: [1.0, 0.22, 0.62] },
  { key: 'nerathis', label: 'Nerathis', href: PORTAL_HREF.nerathis || 'https://nerathis.gpjt.dev/', arrive: 'hainmoor-door', back: 'Nerathis gate', picture: 'portal-nerathis.jpg', aspect: 328 / 400, glow: [0.16, 0.74, 0.68] },
  { key: 'palazzo', label: 'the Palazzo Lariano', href: PORTAL_HREF.palazzo || 'https://palazzo.gpjt.dev/', arrive: 'hainmoor-door', back: 'Palazzo gate', picture: 'portal-palazzo.jpg', aspect: 896 / 672, glow: [1.0, 0.78, 0.42] },
  { key: 'tallowwick', label: 'Tallowwick', href: PORTAL_HREF.tallowwick || 'https://tallowwick.gpjt.dev/', arrive: 'hainmoor-door', back: 'Tallowwick gate', picture: 'portal-tallowwick.jpg', aspect: 896 / 672, glow: [1.0, 0.5, 0.18] },
  { key: 'vaporum', label: 'Vaporum Base', href: PORTAL_HREF.vaporum || 'https://vaporum.gpjt.dev/', arrive: 'hainmoor-door', back: 'Vaporum gate', picture: 'portal-vaporum.jpg', aspect: 896 / 672, glow: [0.95, 0.71, 0.37] },
];
const DREAMS = PORTALS.slice(1);

// --- which dreams are here just now ----------------------------------------------------
const DREAM_TURN = 1200;
// The 618 was chosen, when Vaporum Base became the fifth dream, so that the turns the tests look at hold what they held
// with four: Nerathis in the parting in turn 0, the street in the barrow and the palace in the parting in turn 1 (the tests'
// own clock, 1205), Tallowwick in the barrow in turn 2. Vaporum Base is in the barrow in turn 3 and in the parting in turn 5.
// A dream added or taken away moves every turn: find a number again that keeps those (test/fog.json checks them).
function dreamsAt(t) {                                     // the dream in the barrow and the one in the parting at clock time t: never the same one
  const r = mulberry32(Math.floor(t / DREAM_TURN) * 104729 + 618), i = (r() * DREAMS.length) | 0, j = (i + 1 + ((r() * (DREAMS.length - 1)) | 0)) % DREAMS.length;
  return { barrow: DREAMS[i], parting: DREAMS[j] };
}
let dreams = dreamsAt(wallClock());

const DOOR = { x: BARROW.end + 0.12, z: BARROW.cz, w: 1.5, h: 2.15 };       // the doorway in the chamber's end wall
let GAP = null;                                                             // the gap to the north where a dream shows in the parting: set when the stones are up

// --- how a door is drawn ------------------------------------------------------------------
// uMode: 0 the Interstice, ink in the fog; 1 a dream in the dark at the end of the barrow; 2 a dream as a stain in the
// parted haze; 3 the pool. uShow: how far a door that comes and goes is there (0 to 1).
const SHEET_VERT = /* glsl */`
  varying vec2 vUv; varying vec3 vP;
  void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const SHEET_FRAG = /* glsl */`
  precision highp float; varying vec2 vUv; varying vec3 vP;
  uniform sampler2D uPic; uniform float uHas, uMode, uAspect, uShow; uniform vec2 uSize; uniform vec3 uTint;
  ${COMMON}
  void main() {
    float w = washed(vP); vec3 pap = gone(vP - uEye, w);
    if (uMode > 2.5) {
      // The pool: standing water, which is the paper again, a little darker, with the dream under it when there is one.
      vec2 c = (vUv - 0.5) * uSize; float rr = length(c);
      vec2 q = c + (soft(c * 0.8 + uTime * 0.06).rg - 0.5) * 0.35;
      vec3 pic = texture2D(uPic, clamp(0.5 + q / (uSize.x * 0.62) * vec2(1.0, -uAspect), 0.004, 0.996)).rgb;
      vec3 water = mix(pap * vec3(0.70, 0.76, 0.80), vec3(0.30, 0.37, 0.42), 0.35 + 0.3 * fbm(c * 0.7 + uTime * 0.03));
      float rag = (fbm(c * 1.1) - 0.5) * 1.2, seen = uHas * uShow * (1.0 - smoothstep(uSize.x * 0.2, uSize.x * 0.42, rr + rag));
      vec3 col = mix(water, mix(pic, water, 0.25), seen);
      w = 1.0 - (1.0 - w) * exp(-max(length(vP - uEye) - 9.0, 0.0) * 0.075);     // the mist lies on it as it lies on the ground
      w *= 1.0 - 0.4 * seen;
      gl_FragColor = vec4(mix(col, pap, w), 1.0 - smoothstep(uSize.x * 0.36, uSize.x * 0.5, rr + rag * 0.6)); return;
    }
    vec2 d = vec2((vUv.x - 0.5) * uSize.x, vUv.y * uSize.y);                       // metres from the middle of the sill
    vec2 q = d + (soft(d * 0.7 + vec2(uTime * 0.05, -uTime * 0.04)).rg - 0.5) * 0.22;       // the picture swims a little, as if seen through moving air
    float tall = max(uSize.y, uSize.x / uAspect);                                  // the picture fills the door, cut down to its middle
    vec3 pic = texture2D(uPic, clamp(vec2(0.5 + q.x / (tall * uAspect), 0.5 + (q.y - uSize.y * 0.5) / tall), 0.004, 0.996), uMode < 0.5 ? 0.0 : 1.6).rgb;       // a dream is seen without its small detail: it is a wash, not a photograph
    float edge = min(min(uSize.x * 0.5 - abs(d.x), d.y + 0.4), uSize.y - d.y);    // metres in from the frame
    float inside = smoothstep(0.0, 1.0, edge + (fbm(d * 0.9 + 3.0) - 0.5) * 1.7);   // a wash has no straight edge
    if (uMode < 0.5) {
      // The Interstice: a pen drawing, and the fog is its paper. The picture's ink is laid on the fog and its paper is left out.
      float ink = clamp(1.0 - dot(pic, vec3(0.34)) / 0.80, 0.0, 1.0);
      gl_FragColor = vec4(pap * (1.0 - 0.82 * smoothstep(0.03, 0.5, ink)), inside * uHas * (1.0 - 0.75 * w));
    } else if (uMode < 1.5) {
      // A dream in the dark: bright, the one strong colour in the place, guttering when the sleeper stirs.
      float flick = 1.0 - 0.12 * uStir * soft(vec2(uTime * 9.0, 3.0)).r;
      float rim = exp(-max(min(uSize.x * 0.5 - abs(d.x), min(d.y, uSize.y - d.y)), 0.0) * 9.0);
      vec3 col = mix(uTint * (0.25 + 0.2 * fbm(d * 1.3 + uTime * 0.1)), mix(pic, uTint, 0.12) * 1.2, uHas) * (0.8 + 0.4 * fbm(d * 2.0 + uTime * 0.2)) * flick + uTint * rim * 0.5;
      float f = w * mix(mix(0.6, 0.3, uPart), 1.0, smoothstep(10.0, 22.0, length(vP - uEye)));       // from out on the moor the fog takes it as it takes the mouth it is seen through
      gl_FragColor = vec4(mix(col, pap, f), mix(0.4, 1.0, f));       // as the fog takes it, it is paper as the rest is: a dream that kept itself sharp in the fog had its edge drawn where nothing else could be seen
    } else {
      // A dream in the haze: a stain of another place's colours, there only while the fog is parted.
      vec3 col = mix(pap, pic * 1.05, 0.78) + uTint * 0.05;
      gl_FragColor = vec4(col, inside * uHas * uShow * (1.0 - 0.6 * w));
    }
  }`;
const pictures = {};           // each site's picture by its portal's key: { texture, has }
function loadPictures() {
  // wwwadStatic (wwwad-core) gives a picture's address from the name place.json gives its folder. Each is asked for now and
  // shown when it comes; a picture that never comes is no error.
  for (const p of PORTALS) {
    const pic = pictures[p.key] = { texture: null, has: false };
    arriving.push(new Promise((settled) => {
      pic.texture = new THREE.TextureLoader().load(wwwadStatic('pictures', p.picture), () => { pic.has = true; settled(true); }, undefined, () => settled(false));
      pic.texture.colorSpace = THREE.NoColorSpace;          // the shaders write screen colours themselves, so a picture is used as it is
    }));
  }
}
function sheet(mode, w, h, geo) {
  const mat = new THREE.ShaderMaterial({ uniforms: { ...U, uPic: { value: null }, uHas: { value: 0 }, uMode: { value: mode }, uAspect: { value: 1 }, uShow: { value: 1 }, uSize: { value: new THREE.Vector2(w, h) }, uTint: { value: new THREE.Color(1, 1, 1) } },
    transparent: mode !== 1, depthWrite: mode === 1, side: THREE.DoubleSide, vertexShader: SHEET_VERT, fragmentShader: SHEET_FRAG });
  const mesh = new THREE.Mesh(geo || new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), mat); mesh.renderOrder = 2; mesh.frustumCulled = false; scene.add(mesh); return mesh;
}
const shows = (mesh, portal) => { const u = mesh.material.uniforms, pic = pictures[portal.key]; u.uPic.value = pic.texture; u.uHas.value = pic.has ? 1 : 0; u.uAspect.value = portal.aspect; if (portal.glow) u.uTint.value.setRGB(...portal.glow); };

let gateSheet, doorSheet, gapSheet, poolSheet;
function buildPortals() {
  loadPictures();
  gateSheet = sheet(0, GATE.half * 2 + 0.8, 6.2); gateSheet.rotation.y = GATE.yaw; gateSheet.position.set(GATE.x, terrainHeight(GATE.x, GATE.z) - 0.3, GATE.z);
  doorSheet = sheet(1, DOOR.w + 0.9, DOOR.h + 0.3); doorSheet.rotation.y = -PI / 2; doorSheet.position.set(DOOR.x, BY, DOOR.z);
  const t = TALL_STONES[11]; GAP = { x: t.x, z: t.z, nx: Math.sin(t.a), nz: -Math.cos(t.a), w: 5.2, h: 8 };       // where a stone was taken away, due north, in the glow
  gapSheet = sheet(2, GAP.w + 2, GAP.h); gapSheet.rotation.y = -t.a; gapSheet.position.set(GAP.x, terrainHeight(GAP.x, GAP.z) - 0.4, GAP.z);
  poolSheet = sheet(3, POOL.r * 2.2, POOL.r * 2.2, new THREE.CircleGeometry(POOL.r * 1.1, 40).rotateX(-PI / 2)); poolSheet.position.set(POOL.x, WATER, POOL.z);
  animated.push(() => {
    dreams = dreamsAt(wallClock());
    shows(gateSheet, PORTALS[0]); shows(doorSheet, dreams.barrow); U.uDream.value.setRGB(...dreams.barrow.glow);
    const drowned = dreams.parting.key === 'nerathis';       // the drowned city is looked down into; anything else stands in the gap
    shows(gapSheet, dreams.parting); shows(poolSheet, dreams.parting);
    gapSheet.visible = !drowned && fog.eased > 0.01; gapSheet.material.uniforms.uShow.value = fog.eased;       // it comes up as the fog parts and goes as it shuts, as the one in the pool does: shown whole from the first, it jumped into being
    poolSheet.material.uniforms.uShow.value = drowned ? fog.eased : 0;
  });
}

// Called every frame while walking: say where a door leads as the visitor comes up to it, and take them there when they walk in.
function portalFrame() {
  if (portalWays.leaving) return;
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);        // the way the visitor is facing
  let near = null, through = null;
  const onMoor = Math.abs(P.gy - terrainHeight(P.x, P.z)) < 0.3;
  // the gate can be walked into from either side: named to someone near it and facing it
  const gx = P.x - GATE.x, gz = P.z - GATE.z, gnx = Math.sin(GATE.yaw), gnz = Math.cos(GATE.yaw), out = gx * gnx + gz * gnz, across = Math.abs(gx * gnz - gz * gnx);
  if (onMoor && Math.abs(out) < 7 && across < 1.6 + Math.abs(out) * 0.5 && (fx * gnx + fz * gnz) * (out > 0 ? -1 : 1) > 0.45) near = PORTALS[0];
  if (onMoor && Math.abs(out) < 0.3 && across < GATE.half - 0.1) through = PORTALS[0];
  // the doorway at the end of the barrow: named from the mouth inward
  const under = P.gy < BY + 1 && Math.abs(P.z - BARROW.cz) < 3, dx = P.x - BARROW.face;
  if (under && dx > -7 && P.x < BARROW.end && Math.abs(P.z - BARROW.cz) < (dx > 0 ? 3 : 1.5 - dx * 0.4) && fx > 0.2) near = dreams.barrow;
  if (under && P.x > BARROW.end - 0.75 && Math.abs(P.z - DOOR.z) < DOOR.w / 2 + 0.1) through = dreams.barrow;
  // the dream in the parting: there to be walked into only while the fog is still parted enough to see it
  if (fog.eased > 0.3 && onMoor) {
    if (dreams.parting.key === 'nerathis') {
      const d = Math.hypot(P.x - POOL.x, P.z - POOL.z);
      if (d < 7 && (fx * (POOL.x - P.x) + fz * (POOL.z - P.z)) / Math.max(d, 0.01) > 0.2) near = dreams.parting;
      if (d < POOL.r * 0.45) through = dreams.parting;
    } else {
      const px = P.x - GAP.x, pz = P.z - GAP.z, o = px * GAP.nx + pz * GAP.nz, a = Math.abs(px * GAP.nz - pz * GAP.nx);
      if (Math.abs(o) < 8 && a < 2.2 + Math.abs(o) * 0.5 && (fx * GAP.nx + fz * GAP.nz) * (o > 0 ? -1 : 1) > 0.2) near = dreams.parting;
      if (Math.abs(o) < 0.35 && a < GAP.w / 2 - 0.4) through = dreams.parting;
    }
  }
  portalWays.frame(near, through);
}
// What happens on walking in is the shared code's (wwwad-links.js in wwwad-core); this is what it needs from the moor.
const portalWays = wwwadPortals({
  sign: document.getElementById('door'),
  identity: () => net.identity(),
  onStep(portal, url) { if (TEST) window.__dbg.portalTaken = url.href; return !(TEST && !TEST.portals); },       // under test, only go when the test asks for it
  onLeave() { $('fade').classList.add('on'); net.leave(); },
  onReturn(portal) { $('fade').classList.remove('on'); goTo(placeFor(wwwadSlug(portal.back))); },
});
