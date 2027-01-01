
// ===========================================================================
// Other visitors. The shared code (wwwad-visitors.js in wwwad-core) keeps the list of
// who is here, their names over their heads and the chat box; this file draws
// them, each as a cloaked figure carrying a lantern, and tells the
// shared code about the moor. If there is no server, none of this shows and
// the moor is walked alone.
// ===========================================================================

// --- the figure ------------------------------------------------------------------
// A visitor here is someone in a hooded cloak holding a lantern out in front of them, lit in their own colour. In fog the light
// is seen before its bearer: the figure is a dark stain that the fog takes as it takes a stone, and the lantern's light is a
// warm bloom in the paper that the fog takes far more slowly. When the sleeper stirs, every lantern gutters: it is the one
// warning still working. Instanced meshes (figures, lanterns) and one set of points for the blooms; nothing is drawn until
// someone comes. Visitors are not colliders.
const VISITOR_MAX = 32;                                    // how many visitors from the network are drawn at once
const COATS = [[0.15, 0.13, 0.115], [0.1, 0.125, 0.14], [0.16, 0.11, 0.1], [0.11, 0.14, 0.105], [0.13, 0.12, 0.16], [0.08, 0.085, 0.1], [0.19, 0.175, 0.15]];       // dark wools
const LAMP_AT = [0.27, 0.9, 0.4];                          // where the lantern hangs, on a figure standing at the origin facing +z
// The bloom. On pale paper a light cannot be brighter than the paper, so it is a warm stain in it, strongest at the lantern.
// steady: a light that neither gutters nor leans when the sleeper stirs, because nobody carries it (65-signs.js). With no
// figure under it to catch the eye it is wider and stronger than a lantern's.
const bloomMaterial = (steady) => new THREE.ShaderMaterial({ uniforms: { ...U, uScale: { value: 1 }, uSteady: { value: steady ? 1 : 0 }, uWide: { value: steady ? 3.6 : 1.7 }, uGain: { value: steady ? 1.8 : 1 } }, transparent: true, depthWrite: false, vertexColors: true,
  vertexShader: /* glsl */`
    uniform float uScale, uDens, uStir, uTime, uLean, uSteady, uWide, uGain; uniform sampler2D uNoise; varying vec3 vC; varying float vA;
    void main() {
      vec3 at = position; float held = 1.0 - uSteady; at.xz -= normalize(at.xz + 0.0001) * 0.32 * uLean * held; at.y += 0.05 * uLean * held;       // when the sleeper stirs the flame is drawn toward the middle stone
      vec4 mv = modelViewMatrix * vec4(at, 1.0); gl_Position = projectionMatrix * mv;
      gl_PointSize = min(uScale * uWide / max(0.5, -mv.z), 240.0);            // a metre and three quarters of light round a lantern
      float gutter = 1.0 - 0.6 * uStir * held * texture2D(uNoise, vec2(uTime * 0.031 + position.x * 0.37, position.z * 0.41 + uTime * 0.017)).r;       // each in its own time
      vC = color; vA = min(exp(mv.z * uDens * 0.3) * gutter * uGain, 1.0);                    // the fog takes it far more slowly than it takes the figure
    }`,
  fragmentShader: /* glsl */`
    varying vec3 vC; varying float vA;
    void main() { float d = length(gl_PointCoord - 0.5) * 2.0, g = max(0.0, 1.0 - d); gl_FragColor = vec4(mix(vec3(1.0, 0.80, 0.42), vC, 0.45), g * g * (0.35 + 0.6 * g * g) * vA); }` });
// Where a figure sees from, in metres above its feet at its middle size: what shows of its face under the hood, below. The
// view is put there (90-player.js, and `worn` at the foot of this file), so that two people who face each other each see
// the other looking at them. Change it if the figure changes.
const EYES = 1.62;
// The head tips about the neck as far as its visitor looks up or down (v.pitch, which the shared code eases from one message to
// the next), and no further than a neck goes: a visitor may look nearly straight up, and a head does not. at: how high the neck
// is, in metres, at the figure's middle size. up and down: the most the head tips each way, in radians. Thirty degrees up
// and fifty-four down are Giles's, chosen with a slider on 1 January 2027: "There's something quite Hainmooresque about not
// wanting to look too far up." (docs/DECISIONS.md, "The people".) The view itself is from EYES whichever way the head tips.
const NECK = { at: 1.5, up: 30 * PI / 180, down: 54 * PI / 180 };
let drawVisitors = () => 0;                                // set by buildVisitors; draws the visitors in the list and says how many
function buildVisitors() {
  const paint = (g, c) => { g.deleteAttribute('uv'); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).map((_, i) => c[i % 3]), 3)); return g; };
  const cloth = [1, 1, 1], face = [1.5, 1.2, 1.0], dark = [0.3, 0.3, 0.3];       // cloth takes each visitor's own cloak colour; the rest are tints of it
  const [lx, ly, lz] = LAMP_AT;
  // The figure is in two pieces, so that the head can tip: the body, and the head (the hood, its peak and the face), which
  // turns about the neck. The neck of the hood stays with the body, and the hood's round sits down into it, so no gap opens.
  const figure = mergeGeometries([                         // stands on y = 0, faces +z
    paint(new THREE.CylinderGeometry(0.2, 0.36, 1.4, 10).translate(0, 0.7, 0), cloth),                       // cloak, ground to shoulder
    paint(new THREE.SphereGeometry(0.27, 10, 6).scale(1, 0.42, 0.82).translate(0, 1.39, 0), cloth),            // its fall over the shoulders
    paint(new THREE.CylinderGeometry(0.12, 0.19, 0.2, 8).translate(0, 1.5, -0.01), cloth),                     // neck of the hood
    paint(new THREE.CylinderGeometry(0.04, 0.045, 0.46, 6).rotateX(1.15).translate(lx - 0.04, 1.17, 0.21), cloth),       // the arm that holds the lantern out
    paint(new THREE.CylinderGeometry(0.006, 0.006, 0.17, 4).translate(lx, ly + 0.17, lz), dark),               // its ring and chain
    paint(new THREE.BoxGeometry(0.115, 0.025, 0.115).translate(lx, ly + 0.085, lz), dark), paint(new THREE.BoxGeometry(0.115, 0.025, 0.115).translate(lx, ly - 0.085, lz), dark),
  ], false);
  const head = mergeGeometries([
    paint(new THREE.SphereGeometry(0.15, 10, 8).scale(1, 1.08, 1.12).translate(0, 1.64, -0.02), cloth),        // hood
    paint(new THREE.ConeGeometry(0.11, 0.26, 8).rotateX(-2.1).translate(0, 1.74, -0.17), cloth),               // and its peak, hanging back: it swings as the head tips, which is what shows from the side
    paint(new THREE.SphereGeometry(0.1, 8, 6).translate(0, 1.615, 0.07), face),                                // what shows of the face: it is what shows from in front
  ], false);
  // A figure is painted as a stone is: one uneven wash of its coat's colour, paler where it faces up, gone into the fog with distance.
  const figureVert = (tinted) => /* glsl */`
    varying vec3 vP, vN, vC;
    void main() {
      vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
      vC = instanceColor${tinted ? ' * color' : ''}; gl_Position = projectionMatrix * viewMatrix * w;
    }`;
  const stain = new THREE.ShaderMaterial({ uniforms: U, vertexColors: true, vertexShader: figureVert(true), fragmentShader: /* glsl */`
    precision highp float; varying vec3 vP, vN, vC; ${COMMON}
    void main() {
      vec3 col = vC * (0.8 + 0.45 * fbm(vP.xy * 3.0 + vP.z * 2.0)); col = mix(col, col * 1.7 + 0.06, smoothstep(0.3, 0.95, normalize(vN).y) * 0.5);
      float w = washed(vP); gl_FragColor = vec4(dimmed(mix(col, gone(vP - uEye, w), w), vP), w);
    }` });
  const figures = new THREE.InstancedMesh(figure, stain, VISITOR_MAX), heads = new THREE.InstancedMesh(head, stain, VISITOR_MAX);
  figures.name = 'visitor bodies'; heads.name = 'visitor heads';       // named for a test to find
  const lamps = new THREE.InstancedMesh(new THREE.BoxGeometry(0.09, 0.15, 0.09).translate(lx, ly, lz), new THREE.ShaderMaterial({ uniforms: U, vertexShader: figureVert(false), fragmentShader: /* glsl */`
    precision highp float; varying vec3 vP, vN, vC; ${COMMON}
    void main() { float w = washed(vP) * 0.4; gl_FragColor = vec4(mix(vC, bare(normalize(vP - uEye)), w), 0.0); }` }), VISITOR_MAX);
  const glowGeo = new THREE.BufferGeometry();
  glowGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(VISITOR_MAX * 3), 3)); glowGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(VISITOR_MAX * 3), 3));
  const glowMat = bloomMaterial(false);
  const glows = new THREE.Points(glowGeo, glowMat); glows.renderOrder = 4;
  const M4 = new THREE.Matrix4(), TIP = new THREE.Matrix4(), HEAD = new THREE.Matrix4(), R = new THREE.Quaternion(), S = new THREE.Vector3(), at = new THREE.Vector3(), C = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
  for (const mesh of [figures, heads, lamps]) { mesh.setColorAt(0, C.setRGB(1, 1, 1)); mesh.count = 0; }
  for (const mesh of [figures, heads, lamps, glows]) { mesh.frustumCulled = false; scene.add(mesh); }
  // The head's place for a body at M4 whose visitor looks `pitch` up from level: turned about the neck. The figure faces +z, so
  // looking up is a turn the other way about x.
  const headAt = (body, pitch) => { const tip = -clamp(pitch || 0, -NECK.down, NECK.up); TIP.makeRotationX(tip).setPosition(0, NECK.at * (1 - Math.cos(tip)), -NECK.at * Math.sin(tip)); return HEAD.multiplyMatrices(body, TIP); };
  glowGeo.setDrawRange(0, 0);
  drawVisitors = (list) => {
    const n = Math.min(list.length, VISITOR_MAX), gp = glowGeo.attributes.position, gc = glowGeo.attributes.color;
    for (let i = 0; i < n; i++) {
      const v = list[i], turn_ = v.yaw + PI, cs = Math.cos(turn_), sn = Math.sin(turn_), sy = v.s * v.tall;       // a figure faces +z; a visitor's heading is the way their camera looks, which is -z
      M4.compose(at.set(v.x, v.y + v.bob, v.z), R.setFromAxisAngle(UP, turn_), S.set(v.s, sy, v.s));
      figures.setMatrixAt(i, M4); lamps.setMatrixAt(i, M4); heads.setMatrixAt(i, headAt(M4, v.pitch));
      figures.setColorAt(i, C.setRGB(v.coat[0], v.coat[1], v.coat[2])); heads.setColorAt(i, C); lamps.setColorAt(i, C.set(wwwadCleanColour(v.colour)).lerp(C2, 0.35));
      gp.setXYZ(i, v.x + (lx * cs + lz * sn) * v.s, v.y + v.bob + ly * sy, v.z + (-lx * sn + lz * cs) * v.s); C.set(wwwadCleanColour(v.colour)); gc.setXYZ(i, C.r, C.g, C.b);
    }
    figures.count = heads.count = lamps.count = n; glowGeo.setDrawRange(0, n);
    if (n) {
      for (const mesh of [figures, heads, lamps]) { mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; }
      gp.needsUpdate = true; gc.needsUpdate = true;
      glowMat.uniforms.uScale.value = renderer.domElement.height / (2 * viewHalf());
    }
    return n;
  };
  const C2 = new THREE.Color(1, 0.86, 0.6);
}

// --- everything else ---------------------------------------------------------------
// Who is here, their names and what they say, the name box and the chat: the shared code in wwwad-visitors.js in wwwad-core.
const net = wwwadVisitors({
  url: tour ? null : TEST && TEST.server !== undefined ? TEST.server || null : wwwadServerUrl(),       // a tour is walked alone (82-tour.js); a test can name a server, or say there is none
  camera, view: canvas, headHeight: 2.0,
  me: () => [P.x, P.gy, P.z, P.yaw, P.pitch],              // where this visitor is: their feet, the way they face, and how far up or down they look (which tips their figure's head for the others)
  draw: (list) => drawVisitors(list),
  // The view is from the eyes of the figure the others see this visitor as: each visitor's is drawn a little larger or
  // smaller than the next one's (v.s and v.tall, in drawVisitors above), and `drawn` is how theirs is. The shared code calls
  // this each time they come in. (`figure` is a figure of their own from a file, which this place does not take: never given.)
  worn: (figure, drawn) => walker.setBody(figure ? { eye: figure.eyes, fore: figure.fore, aft: figure.aft } : { eye: EYES * drawn.s * drawn.tall }),
  dress(v, n) { v.coat = COATS[n % COATS.length]; if (v.el) v.el.style.setProperty('--lean', -((n * 5 + 3) % 8) + 'deg'); },       // and how far the box round their name leans, 0 to 7 degrees, theirs for this stay (the rules for .wwwad-tag in page.html)
  privacy: 'https://wwwad.gpjt.dev/privacy.html',         // the owner's privacy page, for all his sites: a "Privacy" link ends the row of buttons at the foot of the page
  ...((el) => ({ labels: el('labels'), who: el('who'), nameBox: el('name'), swatchRow: el('swatches'), chat: el('chat') }))((id) => document.getElementById(id)),       // the page's elements
  chatOptions: { buttonClass: 'chip',
    onOpen() { keys.clear(); closePlaces(); },      // stop walking while typing
    onClose(byUser) { if (byUser) canvas.focus({ preventScroll: true }); } },                                      // and hand the keys back to walking afterwards
  onJoin() { standAside(); },
  onStatus() { walker.refreshHint(); },                    // while there is a server, the hint says how to chat
});

// With a server answering, do not put an arrival on top of someone: if anyone is within a metre, step up to a metre aside, onto floor that can be stood on.
function standAside() {
  if (!net.joined || (net.state !== 'open' && !net.present)) return;       // a watcher has no body to be in anyone's way
  if (![...net.visitors.values()].some((v) => Math.hypot(v.person.p[0] - P.x, v.person.p[2] - P.z) < 1 && Math.abs(v.person.p[1] - P.gy) < 2)) return;       // and only if someone is standing here already
  for (let tries = 0; tries < 10; tries++) {
    const a = Math.random() * TAU, r = 0.4 + Math.random() * 0.6, [x, z] = resolve(P.x + Math.cos(a) * r, P.z + Math.sin(a) * r, P.gy), g = groundAt(x, z, P.gy);
    if (Math.abs(g - P.gy) < 0.3 && Math.hypot(x - P.x, z - P.z) < 1.2) { P.x = x; P.z = z; P.gy = P.y = g; return; }
  }
}
