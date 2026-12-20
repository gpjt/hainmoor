// ===========================================================================
// The sky and the fog. There is no sky: paper in every direction. And the fog
// is the heart of the place (docs/BRIEF.md): shut, a visitor sees a few stones
// and no more; when the sleeper stirs it parts for whoever is in the ring and
// still, and they see where they are.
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
    fragmentShader: /* glsl */`precision highp float; varying vec3 vDir; ${COMMON} void main() { gl_FragColor = vec4(paper(normalize(vDir)), 1.0); }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), mat); dome.frustumCulled = false; dome.renderOrder = -1000; scene.add(dome);
}

// --- the stirring: the clock's, and so everybody's ---------------------------------------
// Time is cut into turns of three minutes. In each, from a seed made of the turn's number, the sleeper stirs once, for
// between 60 and 90 seconds. How much it stirs at clock time t, from 0 to 1: it comes on over six seconds and goes over eight.
const TURN = 180;
function stirring(t) {
  const k = Math.floor(t / TURN), r = mulberry32(k * 7919 + 17), long = 60 + r() * 30, from = 8 + r() * (TURN - long - 16), at = t - k * TURN - from;
  return at <= 0 || at >= long ? 0 : Math.min(1, at / 6, (long - at) / 8);
}

// --- the parting: a visitor's own ----------------------------------------------------------
// While the sleeper stirs, the fog parts for a visitor who is inside the low ring and has not moved for ten seconds. It
// takes about fifteen seconds to open. Once open it stays while they are in the ring, and shuts when the stirring ends, or
// when they walk out: over eighteen seconds then, which is time enough to reach the door that was seen from the stone, at
// a walk and not dawdling (75-portals.js). fog.held: a test, or a picture, holds it at a value.
const fog = { part: 0, stir: 0, still: 0, held: null, x: 0, z: 0, eased: 0, blown: 0 };
// The wind: from the west and a little north, as the thorn is bent. It comes in gusts (the sound of it goes by the same
// gusts, 90-player.js), it carries the fog, and it drops when the sleeper stirs: the fog then hangs. fog.blown: how far the
// wind has carried the fog, in metres.
const WIND = [0.97, 0.24], CALM = 0.85;
const gust = (t) => 0.5 + 0.3 * Math.sin(t * 0.31) + 0.2 * Math.sin(t * 0.83 + 1.7) * Math.sin(t * 0.13);       // 0 to 1
const windSpeed = (t, stir) => (0.8 + 1.6 * gust(t)) * (1 - CALM * stir) * WIND_TRIED;                                         // metres a second
function fogFrame(dt) {
  fog.stir = fog.held !== null ? fog.held : stirring(wallClock());
  if (Math.hypot(P.x - fog.x, P.z - fog.z) > 0.25) { fog.x = P.x; fog.z = P.z; fog.still = 0; } else fog.still += dt;
  const inside = walker.mode === 'walk' && Math.hypot(P.x, P.z) < LOW + 0.8 && P.gy > BY - 5, want = fog.stir > 0 && inside && (fog.part > 0.02 || fog.still > 10) ? 1 : 0;
  if (fog.held !== null) fog.part = fog.held;
  else fog.part = clamp(fog.part + (want ? dt / 15 : -dt / (fog.stir > 0 && !inside ? 18 : 8)), 0, 1);
  const p = fog.eased = fog.part * fog.part * (3 - 2 * fog.part);
  const r = Math.hypot(camera.position.x, camera.position.z), close = smoothstep(THICK, EDGE, r);                // past the tall stones the fog closes in: that, not a wall, is what turns a visitor back
  const breath = REDUCED ? 1 : 1 + 0.07 * Math.sin(clock * 0.23) + 0.04 * Math.sin(clock * 0.091 + 2);
  const under = camera.position.x > BARROW.face && camera.position.y < BY + 2.6 && Math.abs(camera.position.z - BARROW.cz) < 3 ? clamp((camera.position.x - BARROW.face + 0.5) / 2.5, 0, 1) : 0;       // under the mound there is no fog
  U.uPart.value = p; U.uDens.value = (lerp(SHUT, PARTED, p) * breath + close * close * 0.25) * (1 - 0.85 * under);
  if (!REDUCED) fog.blown += windSpeed(clock, fog.stir) * dt;                                                    // for somebody who has asked for less motion the fog stands
  U.uBlown.value.set(WIND[0] * fog.blown, WIND[1] * fog.blown);
  U.uEye.value.copy(camera.position); U.uTime.value = REDUCED ? 0 : clock; U.uStir.value = REDUCED ? 0 : fog.stir;
  if (forestMesh) forestMesh.visible = p > 0.003;
}
