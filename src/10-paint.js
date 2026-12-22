// ===========================================================================
// The paint and the paper. The place is drawn as a watercolour, after the
// study in docs/study/look.html, which is the picture to match: the fog is
// the paper, and the paper is where the light is. Nothing is lit. Every
// surface has a shader of this site's own that writes paint: the colour the
// screen is to show, and in the fourth channel how much of the paper has
// come through it (0 none, 1 all). Then one pass over the whole picture, the
// paper pass, lets edges wander, softens what is far, darkens where a wash
// stops and settles pigment in the paper's tooth.
//
// All noise is read from a small texture and none is worked out with sines:
// those sums come out differently on different graphics chips (the Interstice
// met that on a phone, and its notes say so).
// ===========================================================================

const noiseTex = (() => {
  const r = mulberry32(771203), d = new Uint8Array(256 * 256 * 4); for (let i = 0; i < d.length; i++) d[i] = (r() * 256) | 0;
  const t = new THREE.DataTexture(d, 256, 256, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
})();
const GLOW = new THREE.Vector3(-0.25, 0, -1).normalize();        // where the haze is brightest when the fog parts: beyond the ring, to the north
const SHUT = 0.115, PARTED = 0.024;                               // how thick the fog is, shut and parted
// What every shader is told each frame (fogFrame in 50-sky.js): how far the fog has parted (0 shut, 1 parted), how thick it
// is, where the eye is, the time, how far the wind has carried the fog (in metres, east and south), how much the sleeper
// stirs, how far the fog has opened on the far house (uHouse), how far its breath has drawn the fog in (uBreath, 1 in to -1 out), the furrow of what keeps pace with a walker (uPace, uTrail), where the dimming that passes over is and how deep (uShade: east, south, depth), and the colour of the dream at the
// end of the barrow.
const U = { uNoise: { value: noiseTex }, uPart: { value: 0 }, uDens: { value: SHUT }, uEye: { value: new THREE.Vector3() }, uHollowA: { value: new THREE.Vector3() }, uHollowB: { value: new THREE.Vector3() }, uGlow: { value: GLOW }, uTime: { value: 0 }, uBlown: { value: new THREE.Vector2() }, uShade: { value: new THREE.Vector3() }, uBreath: { value: 0 }, uLean: { value: 0 },
  uPace: { value: 0 }, uTrail: { value: [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector3()) }, uStir: { value: 0 }, uHouse: { value: 0 }, uLure: { value: new THREE.Vector4() }, uLane: { value: new THREE.Vector4() }, uDream: { value: new THREE.Color(0.9, 0.2, 0.6) } };

const FAR = { bearing: 166, up: 0.035 };                     // where the far house is: degrees round from north by east, and how far above the level its foot is (the sine of it)
const COMMON = /* glsl */`
const vec2 FAR_AT = vec2(${(FAR.bearing * Math.PI / 180).toFixed(5)}, ${FAR.up.toFixed(5)});
uniform sampler2D uNoise; uniform float uPart, uDens, uTime, uStir, uHouse, uBreath, uPace; uniform vec3 uTrail[6]; uniform vec3 uEye, uGlow, uShade, uHollowA, uHollowB; uniform vec2 uBlown; uniform vec4 uLure, uLane;
vec4 cell(vec2 p) { return texture2D(uNoise, (floor(p) + 0.5) / 256.0); }
vec4 soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return texture2D(uNoise, (i + f + 0.5) / 256.0); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * soft(p).r; p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; } return s / 0.9375; }
// The paper, which is the fog and the sky: pale, greyer low down, and when the fog parts a sick green gold comes up in it
// from beyond the ring, with veins in it like roots seen from beneath.
// The far light: the one kindly thing, a lit window a long way off, low to the south where a tall stone is gone. It is
// the builders', as the horns are: they would drive a visitor from the stones, and this would draw them away. So it is
// seen between stirrings, for a minute at a time, when the fog opens on it (uHouse; housing() in 50-sky.js), and never
// in the parting, which is the sleeper's. It is at a bearing and not at a place, as the sky is: nobody comes nearer to it
// by walking. A warm point in the fog is what a visitor's lantern is, so what says this is something else is its shape:
// a house, as pale as the trees that were, with smoke going up from it and the window in it. And the window is not
// painted as the rest is: it is the one thing here that is hot and sharp, candlelight, and does not belong to the moor.
// farLight(): for a direction, how much of the house's wash is there (x), how much of the window (y), and how much of
// the light that falls from it on the wall round it (z).
vec3 farLight(vec3 d) {
  float come = uHouse; if (come < 0.001) return vec3(0.0);
  vec3 n = normalize(d); float u = atan(n.x, -n.z) - FAR_AT.x; u -= 6.28319 * floor(u / 6.28319 + 0.5); float v = n.y - FAR_AT.y;
  if (abs(u) > 0.14 || v < -0.03 || v > 0.20) return vec3(0.0);
  float wob = (fbm(vec2(u, v) * 70.0 + 3.0) - 0.5) * 0.006, e = 0.0022;       // the hand's edge is not straight
  const float W = 0.048, wall = 0.028, roof = 0.030, cu = 0.026, ctop = 0.059;
  float au = abs(u + wob * 0.6), vv = v + wob, ridge = wall + roof * (1.0 - au / (W + 0.007));
  float house = (1.0 - smoothstep(W + 0.007 - e, W + 0.007 + e, au)) * (1.0 - smoothstep(ridge - e, ridge + e, vv)) * (vv > wall ? 1.0 : (1.0 - smoothstep(W - e, W + e, au)));
  house = max(house, (1.0 - smoothstep(0.0055 - e, 0.0055 + e, abs(u - cu + wob * 0.5))) * (1.0 - smoothstep(ctop - e, ctop + e, vv)) * step(wall, vv));       // the chimney
  house *= smoothstep(-0.006, 0.014, v + (fbm(vec2(u * 60.0, 5.0)) - 0.5) * 0.016);       // its foot is in the mist
  float up = v - ctop, lean = 0.10 * up + 0.006 * sin(up * 55.0 + 1.0 - uTime * 0.25) * smoothstep(0.0, 0.03, up);       // the smoke, going up and over
  float smoke = step(0.0, up) * (1.0 - smoothstep(0.0, 0.004 + 0.07 * up, abs(u - cu - lean))) * (1.0 - smoothstep(0.03, 0.13, up)) * 0.6;
  vec2 q = vec2(u + 0.004, v - 0.014), wh = vec2(0.0085, 0.0100);
  float lit = (1.0 - smoothstep(wh.x - 0.0006, wh.x + 0.0006, abs(q.x))) * (1.0 - smoothstep(wh.y - 0.0006, wh.y + 0.0006, abs(q.y)));
  lit *= 1.0 - 0.8 * (1.0 - min(smoothstep(0.0010, 0.0020, abs(q.x)), smoothstep(0.0010, 0.0020, abs(q.y))));       // the bars across it
  float flame = 0.93 + 0.07 * sin(uTime * 6.1) * sin(uTime * 2.3 + 1.0);       // a candle is never quite steady (and is, for whoever has asked for less motion: uTime stands)
  // The fog between is never still: wisps of it go across the house with the wind, and take more or less of it. The
  // window's light comes through them better than the wall does.
  float veil = smoothstep(0.25, 0.75, fbm(vec2(u * 22.0 - uBlown.x * 0.13, v * 30.0 + uBlown.x * 0.02) + 51.0)), seen = come * mix(1.0 - 0.75 * veil, 1.0, come * come * 0.4);
  return vec3(max(house, smoke) * seen, lit * flame * come * mix(1.0 - 0.35 * veil, 1.0, come * 0.4), house * exp(-dot(q, q) / 0.00042) * flame * seen);
}
// The light where the ring is (22 December 2026; docs/REMAKE.md, "The clearing"): from out in the fog while the sleeper stirs, a warm light toward the middle stone. uLure: the way to the middle stone from
// the eye (xy: east, south), how strong the light is (z), and how narrow (w: one over the square of half its width, in radians; it is wider from near by).
// lured(): a colour of the paper, with that light in it, for the direction it is truly seen in: the light is round, and low, and does not lie along the ground
// to the visitor's feet.
const float LURE_TALL = 1.5, LURE_UNDER = 3.0; const vec3 LURE_WARM = vec3(0.96, 0.80, 0.42), LURE_CORE = vec3(1.0, 0.94, 0.70);
vec3 lured(vec3 col, vec3 d) {
  if (uLure.z < 0.002) return col;
  float to = dot(normalize(d.xz), uLure.xy), tall = d.y > 0.0 ? LURE_TALL : LURE_UNDER;
  float lit = clamp(uLure.z * exp(-(2.0 * (1.0 - to) + tall * d.y * d.y) * uLure.w) * (0.8 + 0.4 * fbm(vec2(atan(d.x, -d.z) * 1.8, d.y * 3.6) + 9.0)), 0.0, 1.0);
  return mix(mix(col, LURE_WARM, lit * 0.85), LURE_CORE, lit * lit * lit * 0.6);
}
vec3 plain(vec3 d) {                                          // the paper without the far light's glow: the ground takes this, at the level of the sky's edge, and the glow by where it truly is
  vec2 q = vec2(atan(d.x, -d.z) * 1.5, d.y * 3.0);
  vec3 col = mix(vec3(0.80, 0.82, 0.78), vec3(0.935, 0.93, 0.885), smoothstep(-0.05, 0.45, d.y + (fbm(q * 0.8) - 0.5) * 0.3));
  col = mix(col, vec3(0.56, 0.61, 0.66), smoothstep(0.55, 0.78, fbm(q * vec2(0.7, 1.6) + 40.0 - vec2(uBlown.x * 0.006, 0.0))) * 0.30 * smoothstep(0.1, 0.4, d.y));      // a wet grey blue, let run, and going over slowly with the wind
  float toward = pow(max(dot(normalize(d.xz), normalize(uGlow.xz)), 0.0), 2.0), low = exp(-pow(max(d.y - 0.04, 0.0) * 2.6, 1.4));
  float glow = toward * low * (0.75 + 0.5 * fbm(q * 1.2 + 9.0));
  col = mix(col, vec3(0.80, 0.86, 0.40), clamp(glow, 0.0, 1.0) * uPart * 0.85);
  col = mix(col, vec3(0.97, 0.96, 0.72), pow(clamp(glow, 0.0, 1.0), 3.0) * uPart * 0.6);
  float v1 = abs(fbm(q * vec2(1.6, 2.6) + 70.0) - 0.5), v2 = abs(fbm(q * vec2(3.4, 5.0) + 120.0) - 0.5);
  float vein = (1.0 - smoothstep(0.0, 0.022, v1)) + 0.6 * (1.0 - smoothstep(0.0, 0.012, v2));
  col = mix(col, vec3(0.50, 0.58, 0.24), clamp(vein, 0.0, 1.0) * uPart * (0.06 + 0.42 * toward) * smoothstep(0.05, 0.35, d.y));
  return col;
}
vec3 bare(vec3 d) { return lured(plain(d), d); }
// The land the far house stands on: a low rise a long way off, seen where the fog has opened and nowhere else, paler than
// the house and with its foot in the mist. Without it the house hung in the air. farLand(): how much of its wash, 0 to 1.
float farLand(vec3 d) {
  if (uHouse < 0.002) return 0.0;
  vec3 n = normalize(d); float u = atan(n.x, -n.z) - FAR_AT.x; u -= 6.28319 * floor(u / 6.28319 + 0.5); float v = n.y - FAR_AT.y;
  if (abs(u) > 0.6 || v > 0.06 || v < -0.09) return 0.0;
  float top = 0.004 + 0.020 * (fbm(vec2(u * 5.0, 2.0) + 7.0) - 0.5) + 0.006 * (fbm(vec2(u * 31.0, 9.0)) - 0.5) - 0.05 * u * u;       // its skyline: a long back, lower to either side
  float veil = smoothstep(0.25, 0.75, fbm(vec2(u * 9.0 - uBlown.x * 0.05, v * 30.0) + 51.0));
  return uHouse * (1.0 - smoothstep(top - 0.0025, top + 0.0025, v)) * smoothstep(-0.075, -0.012, v + (fbm(vec2(u * 24.0 - uBlown.x * 0.03, 5.0)) - 0.5) * 0.03) * exp(-u * u / 0.05) * (1.0 - 0.5 * veil);
}
// housed(): a colour of the paper with the far house in it, and its land, as much as is seen of them (see: 0 to 1).
vec3 housed(vec3 base, vec3 d, float see) {
  if (uHouse * see < 0.002) return base;
  vec3 f = farLight(d) * see; const vec3 hot = vec3(1.0, 0.985, 0.84);
  base = mix(base, vec3(0.46, 0.50, 0.50), farLand(d) * see * 0.30);
  return mix(mix(mix(base, vec3(0.36, 0.40, 0.44), f.x * 0.5), vec3(1.0, 0.80, 0.40), f.z * 0.6), hot, f.y);
}
vec3 paper(vec3 d) { return housed(bare(d), d, 1.0); }       // the far house is behind the fog: the sky shows it
// gone(): what a thing goes to as the fog takes it (v: the way to it from the eye, in metres; w: how far taken). The far
// house is behind everything, so whatever stands between it and the eye hides it: a stone that can be made out has no
// window in it, nor has its foot where the mist lies on it. Only something a long way off that the fog has wholly taken
// lets the house show, so that what cannot be seen does not cut a piece out of it.
vec3 gone(vec3 v, float w) { vec3 d = normalize(v); return housed(bare(d), d, smoothstep(0.9, 1.0, w) * smoothstep(22.0, 34.0, length(v))); }
// What keeps pace with a walker is never seen. What is seen is the fog and the mist on the ground parted along the way it
// has just gone, heaped to either side, and closing again behind it: a furrow, ragged, a couple of metres wide. uTrail:
// where it is now and five spots it has been, each with how far the fog there is still parted. furrow(): over a spot, how
// far the fog is parted (x) and how much of it is heaped there (y), each 0 to 1.
vec2 furrow(vec2 p) {
  if (uPace < 0.002) return vec2(0.0);
  vec2 g = vec2(0.0); float ragged = 0.75 + 0.6 * soft(p * 0.45 + 11.0).g;
  for (int i = 0; i < 5; i++) {
    vec2 a = uTrail[i].xy, ab = uTrail[i + 1].xy - a; float h = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0), d = length(p - a - ab * h) / (1.1 * ragged);
    g = max(g, mix(uTrail[i].z, uTrail[i + 1].z, h) * vec2(exp(-d * d), exp(-(d - 1.7) * (d - 1.7) * 2.5)));
  }
  return g * uPace;
}
// The lane to the cairn (67-cairn.js): while the sleeper stirs, the fog is open along the line from the eye to the cairn
// (uLane: where the cairn is, and how far open, 0 to 1), narrow at the eye and wider at the cairn, ragged, and ending there.
// lane(): over a spot, how far the fog is open.
float lane(vec2 p) {
  if (uLane.z < 0.002) return 0.0;
  vec2 a = uEye.xz, ab = uLane.xy - a; float h = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0), d = length(p - a - ab * h) / ((1.0 + 1.8 * h) * (0.75 + 0.6 * soft(p * 0.45 + 37.0).b));
  return uLane.z * exp(-d * d);
}
// The sleeper's breath. While it stirs the fog is drawn in toward the middle stone and let out again: the fog that is seen
// at a spot is the fog from further out, or from further in. Most at twelve metres from the stone, where it comes and goes
// three and a half metres; nothing far out. drawn(): where the fog now at a spot would be lying, had nothing breathed.
vec2 drawn(vec2 p) { return p * (1.0 + max(uBreath * 0.29 * exp(1.0 - length(p) / 12.0), -0.85)); }       // (held, so that a deep breath cannot fold the fog through the stone)
// How thick the fog is at a point in the air: about 1, taking one place with another. It lies in banks some twenty-five
// metres across, and in them are wisps: thin layers one above another, drawn out along the wind. All of it goes with the
// wind (uBlown), the wisps faster than the banks, so that no shape lasts.
float thick(vec3 q) {
  float gathered = max(1.0 + 0.3 * uBreath * exp(-dot(q.xz, q.xz) / 400.0), 0.15) * (1.0 - 0.85 * furrow(q.xz).x) * (1.0 - 0.9 * lane(q.xz));          // drawn in, there is more of it about the stone; and less where something has just gone through it
  q.xz = drawn(q.xz);
  float bank = soft((q.xz - uBlown) * 0.040 + vec2(3.0, 7.0)).r * 0.65 + soft((q.xz - uBlown * 1.3) * 0.095 + vec2(31.0, 5.0)).g * 0.35;
  float along = dot(q.xz - uBlown * 1.7, vec2(0.97, 0.24)), across = dot(q.xz, vec2(-0.24, 0.97));
  float wisp = soft(vec2(along * 0.19 + across * 0.05, q.y * 0.5 + across * 0.17 + bank * 2.2) + vec2(60.0, 22.0)).b;       // the layers rise and dip with the banks
  return (0.30 + 1.2 * smoothstep(0.30, 0.70, bank) + 1.1 * (wisp - 0.5)) * gathered;
}
// How much of the paper has come through between the eye and a point: the fog that lies along the way there, taken at
// four distances from the eye. So a bank that passes between the eye and a stone takes the stone, and the ground behind it.
// Under the mound there is no fog: none between an eye in there and the way out, and none between the mouth and what is
// seen in there from outside. So the fog is reckoned along the part of the way from the eye to a point that is under the
// sky, and not by where the eye is: somebody looking out from the chamber sees the moor in as much fog as lies between the
// doorway and what they look at. The hollow is a box (uHollowA, uHollowB: two corners of the passage and chamber).
// way(): for a point, where the fog between the eye and it begins (xyz) and how many metres of fog there are (w).
vec4 way(vec3 p) {
  vec3 v = p - uEye; float d = length(v);
  vec3 inv = 1.0 / (v + (sign(v) + 1.0 - abs(sign(v))) * 0.00001), a = (uHollowA - uEye) * inv, b = (uHollowB - uEye) * inv, lo = min(a, b), hi = max(a, b);
  float t0 = max(max(lo.x, lo.y), max(lo.z, 0.0)), t1 = min(min(hi.x, hi.y), min(hi.z, 1.0));       // the part of the way that is in the hollow: from t0 to t1 of it, if t1 is the greater
  if (t1 <= t0) return vec4(uEye, d);
  return t0 > 0.0 ? vec4(uEye, d * t0) : vec4(uEye + v * t1, d * (1.0 - t1));                        // looking in: the fog ends at the mouth. Looking out: it begins there
}
float washed(vec3 p) {
  vec4 from = way(p); float d = from.w; vec3 by = (p - uEye) / max(length(p - uEye), 0.001);
  float t = thick(from.xyz + by * min(d, 2.5)) * min(d, 5.0) + thick(from.xyz + by * min(d, 8.0)) * clamp(d - 5.0, 0.0, 6.5)
          + thick(from.xyz + by * min(d, 16.0)) * clamp(d - 11.5, 0.0, 10.5) + thick(from.xyz + by * min(d, 30.0)) * max(d - 22.0, 0.0);
  return 1.0 - exp(-max(t, 0.0) * uDens);
}
// The mist that lies on the ground, knee deep: tongues of it drawn out along the wind and going with it, which take the
// grass and the feet of the stones as they pass. up: how far above the ground the point is. Seen from a standing height,
// the further off the ground is the more of the mist lies along the way to it.
float lying(vec3 p, float up) {
  vec2 q = drawn(p.xz) - uBlown * 1.4; float along = dot(q, vec2(0.97, 0.24)), across = dot(q, vec2(-0.24, 0.97)), d = way(p).w;
  float n = soft(vec2(along * 0.07, across * 0.20) + 80.0).a * 0.6 + soft(vec2(along * 0.17, across * 0.45) + 15.0).r * 0.4;
  vec2 f = furrow(p.xz);
  return max(smoothstep(0.42, 0.72, n) * (1.0 - f.x) * (1.0 - lane(p.xz)), 0.9 * f.y) * exp(-max(up, 0.0) * 1.6) * smoothstep(1.5, 6.0, d) * min(d * 0.10, 1.6) * mix(1.0, 0.35, uPart);
}
// The dimming that passes over while the sleeper stirs, as if something large had come between the moor and the day. It is
// never a shape: a patch some eighteen metres across with no edge to it, never the same from one moment to the next. Nothing
// here is lit, so it is painted: the day is taken out of the ground, of whatever stands, and of the fog that lies along the
// way from the eye. over(): how deep it is above a spot. dimmed(): a colour at a point, seen through it.
float over(vec2 p) {
  vec2 v = p - uShade.xy; float r = length(v) / (9.0 * (0.7 + 0.6 * soft(v * 0.11 + vec2(uTime * 0.07, 5.0)).r));
  return uShade.z * exp(-r * r * 0.9);
}
vec3 dimmed(vec3 c, vec3 p) {
  if (uShade.z < 0.002) return c;
  vec3 v = p - uEye; float d = length(v); vec2 by = v.xz / max(d, 0.001);
  float s = 0.45 * over(p.xz) + 0.30 * over(uEye.xz + by * min(d, 9.0)) + 0.25 * over(uEye.xz + by * min(d, 22.0));
  return c * mix(vec3(1.0), vec3(0.60, 0.63, 0.70), min(s, 1.0)) * (1.0 - 0.3 * clamp(s - 1.0, 0.0, 1.0));       // (it is deeper than the tint alone goes: SHADE.deep in 50-sky.js)
}
`;

// --- the ground -----------------------------------------------------------------------
// Winter moor, with a green that should not be there round the ring and on the mound. uPath: how trodden, as a picture of
// the middle ninety-six metres seen from above (40-terrain.js).
function groundMaterial(mound, path) {
  return new THREE.ShaderMaterial({ uniforms: { ...U, uMound: { value: mound }, uPath: { value: path } },
    vertexShader: /* glsl */`
      varying vec3 vP;
      void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      precision highp float; varying vec3 vP; uniform vec2 uMound; uniform sampler2D uPath; ${COMMON}
      void main() {
        // Winter: straw, umber, a dull olive, laid wet so that each runs into the next.
        float a = fbm(vP.xz * 0.09 + 11.0), b = fbm(vP.xz * 0.21 + 4.0), c = fbm(vP.xz * 0.6 + 30.0);
        vec3 col = mix(vec3(0.78, 0.73, 0.56), vec3(0.56, 0.49, 0.39), smoothstep(0.38, 0.64, a));
        col = mix(col, vec3(0.50, 0.52, 0.38), smoothstep(0.48, 0.70, b) * 0.7);
        col = mix(col, vec3(0.34, 0.35, 0.37), smoothstep(0.60, 0.78, c) * 0.35);                                            // dark where it is wet
        // Green where it should not be: round the ring and on the mound, thinning out into the straw over a long way and in patches.
        float r = length(vP.xz), reach = (fbm(vP.xz * 0.16 + 50.0) - 0.5) * 7.0 + (fbm(vP.xz * 0.7) - 0.5) * 1.6;
        float lush = 1.0 - smoothstep(5.0, 27.0, r + reach);
        lush = max(lush, 1.0 - smoothstep(4.0, 15.0, length(vP.xz - uMound) + reach * 0.6));
        lush = smoothstep(0.2, 0.8, lush + (fbm(vP.xz * 0.22 + 120.0) - 0.5) * 1.1 * (1.0 - abs(lush * 2.0 - 1.0)));      // and where it thins it breaks into patches
        vec3 green = mix(vec3(0.10, 0.22, 0.10), vec3(0.42, 0.56, 0.14), smoothstep(0.35, 0.75, fbm(vP.xz * 0.38 + 80.0)));
        col = mix(col, green, lush * (0.55 + 0.4 * smoothstep(0.3, 0.6, fbm(vP.xz * 0.9 + 140.0))));
        // Where feet have gone: the grass worn thin and the earth showing, faintly. It is all there is to follow.
        float worn = texture2D(uPath, vP.xz / 96.0 + 0.5).r * (0.5 + 0.5 * fbm(vP.xz * 1.3 + 9.0));
        col = mix(col, vec3(0.40, 0.33, 0.26), worn * 0.85);
        // The mist lies on the ground: far land goes to paper sooner than what stands on it, so no colour ends in a line.
        float far = way(vP).w, w = washed(vP); w = 1.0 - (1.0 - w) * exp(-max(far - 9.0, 0.0) * 0.075 * (1.0 - furrow(vP.xz).x) * (0.7 + 0.6 * fbm((drawn(vP.xz) - uBlown * 1.4) * 0.11 + 33.0))) * exp(-lying(vP, 0.0));
        vec2 went = furrow(vP.xz); w = mix(w * (1.0 - 0.8 * went.x), 1.0, 0.45 * went.y * (1.0 - went.x));       // where something has just gone the ground is bare of fog, however thick it hangs, and the fog is heaped pale to either side
        vec3 d = normalize(vP - uEye);
        gl_FragColor = vec4(dimmed(mix(col, lured(plain(vec3(d.x, 0.02, d.z)), d), w), vP), w);
      }` });
}

// --- whatever stands -----------------------------------------------------------------
// One material for every stone and tree: a stain of one pigment, paler with distance, coming apart at the foot. What differs
// from one thing to the next is carried in its corners, so that everything of a kind is one mesh (stand() in 30-builders.js):
//   aLocal  where the corner is in the thing's own shape, in metres, y up from its foot: the wash and the moss follow it
//   aPig    the pigment
//   aWash   the height of its foot; how far up the mist at its foot reaches; the least wash it ever has (a far rank of trees
//           is pale however near the eye); and its kind: 0 always there, 1 the forest that was, there as the fog parts
//   aGrow   moss; carved lines; and how much of the fog it takes, with the fog shut and parted (the tall stones stand
//           dark in the parted haze)
const standMaterial = () => new THREE.ShaderMaterial({ uniforms: U,
  vertexShader: /* glsl */`
    attribute vec3 aLocal, aPig; attribute vec4 aWash, aGrow; varying vec3 vP, vN, vL, vPig; varying vec4 vWash, vGrow;
    uniform vec3 uEye; uniform float uLean, uTime, uStir;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0); vWash = aWash;
      if (aWash.w > 0.5 && aWash.w < 1.5) { vec2 d = w.xz - uEye.xz; float l = max(length(d), 0.001); w.xz = uEye.xz + d * (sqrt(l * l + 256.0) / l); }       // the forest that was is never reached: it draws back from whoever walks toward it, and is never nearer than sixteen metres
      else if (aWash.w < 2.5 && aWash.w > 1.5) {            // a rag: it hangs from where it is tied (aLocal.y is how far below that), and the wind has it. When the sleeper stirs the wind drops, and it hangs; or, if that is being tried, it lifts toward the middle stone
        float hang = -aLocal.y, blow = 1.0 - 0.85 * uStir, phase = w.x * 3.1 + w.z * 2.3;
        w.xz += vec2(0.97, 0.24) * hang * blow * (0.30 + 0.20 * sin(uTime * 2.6 + phase) + 0.09 * sin(uTime * 5.3 + phase * 1.7)); w.y += hang * blow * 0.12;
        w.xz -= normalize(w.xz) * (0.3 * hang + 0.7 * hang * hang) * uLean; w.y += 0.55 * hang * hang * uLean;       // lifting more toward its free end, as cloth does
      }
      vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vL = aLocal; vPig = aPig; vGrow = aGrow; gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: /* glsl */`
    precision highp float; varying vec3 vP, vN, vL, vPig; varying vec4 vWash, vGrow; ${COMMON}
    void main() {
      vec3 n = normalize(vN), d = normalize(vP - uEye);
      vec3 col = vPig * (0.78 + 0.5 * fbm(vL.xy * 1.3 + vL.z * 0.7));                                  // one wash, uneven as a wash is
      col = mix(col, col * 1.9 + vec3(0.10, 0.10, 0.07), smoothstep(0.25, 0.95, n.y) * 0.55);          // the top left pale, where the paper shows
      col = mix(col, col * 0.55, smoothstep(0.1, 0.8, -dot(n, uGlow)) * 0.5);                           // darker on the side turned from the haze
      // What grows on it: green from the foot, and lines that branch, cut by somebody and softened since.
      float moss = (1.0 - smoothstep(0.0, 0.55 + 0.5 * fbm(vL.xz * 2.0), vL.y)) * smoothstep(0.42, 0.55, fbm(vP.xy * vec2(4.0, 2.0) + vP.z * 3.0));
      col = mix(col, mix(vec3(0.20, 0.40, 0.11), vec3(0.50, 0.64, 0.17), fbm(vP.xy * 5.0)), moss * vGrow.x);
      float cut = 1.0 - smoothstep(0.0, 0.030, abs(fbm(vL.xy * 1.9 + vL.z * 1.3 + 7.0) - 0.5));
      col = mix(col, col * 0.5, cut * vGrow.y * smoothstep(0.2, 0.5, fbm(vL.xy * 0.9 + 3.0)));
      // Distance, as layers of wash; and at the foot it comes apart into the paper.
      float w = max(washed(vP), vWash.z);
      float off = way(vP).w;
      float foot = (1.0 - smoothstep(0.0, vWash.y * (0.6 + 0.9 * fbm((vP.xz - uBlown) * 0.35 + vP.y * 0.2)), vP.y - vWash.x)) * smoothstep(5.0, 20.0, off);       // far off: close to, a thing stands on the ground
      w = 1.0 - (1.0 - w) * exp(-lying(vP, vP.y - vWash.x));
      w = clamp(w + foot * (0.25 + 0.75 * w) * 0.9, 0.0, 1.0) * mix(vGrow.z, vGrow.w, uPart);
      if (vWash.w > 0.5 && vWash.w < 1.5) { w = mix(1.0, w, smoothstep(0.0, 1.0, uPart)); }                // the forest that was: not there at all until the fog parts
      gl_FragColor = vec4(dimmed(mix(col, gone(vP - uEye, w), w), vP), w);
    }` });

// --- under the mound -------------------------------------------------------------------
// Inside the barrow the paper does not come: it is dark, and each stone is given its light once, in its corners (caveLit
// in 60-stones.js): grey day falling off from the mouth, and from the far end the colour of whatever dream is there (uDream).
const caveMaterial = () => new THREE.ShaderMaterial({ uniforms: U,
  vertexShader: /* glsl */`
    attribute vec3 aCave; varying vec3 vP, vCave;
    void main() { vP = position; vCave = aCave; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    precision highp float; varying vec3 vP, vCave; uniform vec3 uDream; ${COMMON}
    void main() {
      float grain = 0.7 + 0.6 * fbm(vP.xy * 1.7 + vP.z * 1.3);
      vec3 stone = mix(vec3(0.46, 0.44, 0.40), vec3(0.50, 0.40, 0.31), vCave.z) * grain;               // stone, or the trodden earth
      float flick = 1.0 - 0.10 * uStir * (0.5 + 0.5 * soft(vec2(uTime * 9.0, 3.0)).r);
      vec3 col = stone * (0.035 + vCave.x * vec3(0.92, 0.94, 0.90)) + stone * vCave.y * mix(uDream, vec3(dot(uDream, vec3(0.3, 0.5, 0.2)) + 0.25), 0.4) * 2.6 * flick;       // the dream's light on stone, with less of its colour than the dream has
      float w = washed(vP); w *= mix(mix(0.6, 0.3, uPart), 1.0, smoothstep(10.0, 22.0, length(vP - uEye))); w = 1.0 - (1.0 - w) * exp(-lying(vP, 0.0));       // seen from outside, the mouth goes into the fog as the rest does, and a little later
      gl_FragColor = vec4(mix(col, gone(vP - uEye, w), w), w);
    }` });
// What shows between the stones in there: nothing. The only true black in the place.
const darkMaterial = () => new THREE.ShaderMaterial({ uniforms: U,
  vertexShader: /* glsl */`varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    precision highp float; varying vec3 vP; ${COMMON}
    void main() { float w = washed(vP); w *= mix(mix(0.6, 0.3, uPart), 1.0, smoothstep(10.0, 22.0, length(vP - uEye))); w = 1.0 - (1.0 - w) * exp(-lying(vP, 0.0)); gl_FragColor = vec4(mix(vec3(0.012, 0.014, 0.016), gone(vP - uEye, w), w), w); }` });

// --- the paper pass -------------------------------------------------------------------
// The picture is painted into `paint`, with how far off each point is kept beside it, and then drawn to the screen through
// the paper. Lengths in it are in the study's pixels (the study was 760 high), so that the paper's grain is the same size
// in the hand on any screen. The grain is not fixed to the screen: it is carried with the direction looked in (uShift), so
// that turning the head does not drag every edge through it.
let paint = null;
const paperScene = new THREE.Scene(), paperCamera = new THREE.Camera();
const paperUniforms = { uNoise: U.uNoise, tPaint: { value: null }, tDepth: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uUnit: { value: 1 }, uShift: { value: new THREE.Vector2() }, uNear: { value: 0.2 }, uFar: { value: 400 } };
const paperMaterial = (full) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: paperUniforms, defines: full ? { FULL: 1 } : {},
  vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: /* glsl */`
    precision highp float; varying vec2 vUv; uniform sampler2D uNoise, tPaint, tDepth; uniform vec2 uRes, uShift; uniform float uUnit, uNear, uFar;
    vec4 soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return texture2D(uNoise, (i + f + 0.5) / 256.0); }
    float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * soft(p).r; p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; } return s / 0.9375; }
    float away(vec2 uv) { float z = texture2D(tDepth, uv).r * 2.0 - 1.0; return min(2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)), 300.0); }       // metres from the eye
    float jump(vec2 uv, float r) {                           // where one thing ends and the next begins: how far off things are changes suddenly
      vec2 px = r * uUnit / uRes; float c = away(uv);
      return smoothstep(0.03, 0.10, (abs(away(uv + vec2(px.x, 0.0)) + away(uv - vec2(px.x, 0.0)) - 2.0 * c) + abs(away(uv + vec2(0.0, px.y)) + away(uv - vec2(0.0, px.y)) - 2.0 * c)) / max(c, 0.5));
    }
    void main() {
      vec2 at = (vUv * uRes + uShift) / uUnit, px = uUnit / uRes;
      // Wet paint does not keep to its edges: every edge wanders, and the further off a thing is the softer it has run.
      vec2 run = (soft(at / 60.0 + 9.0).rg - 0.5) * 9.0 + (soft(at / 11.0).ba - 0.5) * 5.0;
      vec2 uv = vUv + run * px; float far = texture2D(tPaint, uv).a, blur = 1.0 + 4.5 * far, turn = soft(at / 3.0).r * 6.283;
      #ifdef FULL
        vec4 p = vec4(0.0); for (int i = 0; i < 8; i++) { float a = float(i) * 0.785 + turn; p += texture2D(tPaint, uv + vec2(cos(a), sin(a)) * blur * (0.4 + 0.6 * fract(float(i) * 0.37)) * px); }
        vec3 col = p.rgb / 8.0;
        float e = max(jump(uv, 1.6), 0.6 * jump(uv, 3.2)) * (1.0 - smoothstep(0.3, 0.85, far)) * step(away(uv), 299.0);
      #else
        vec4 p = vec4(0.0); for (int i = 0; i < 4; i++) { float a = float(i) * 1.571 + turn; p += texture2D(tPaint, uv + vec2(cos(a), sin(a)) * blur * (0.5 + 0.5 * fract(float(i) * 0.37)) * px); }
        vec3 col = p.rgb / 4.0;
        float e = jump(uv, 2.0) * (1.0 - smoothstep(0.3, 0.85, far)) * step(away(uv), 299.0);
      #endif
      col *= 1.0 - 0.33 * e;                                 // where a wash stops, the pigment gathers: a darker edge, in the wash's own colour. (Not in the sky: the edge is the nearer thing's, and is drawn on it; the far window, which is sky and sharp, would have the edge of whatever the fog had taken in front of it)
      float ink = 1.0 - dot(col, vec3(0.33));               // how much paint is there to move
      #ifdef FULL
        // Backruns: water let back into a drying wash leaves a pale bloom with a crinkled dark rim.
        float b = fbm(at / 260.0 + 5.0) + 0.03 * fbm(at / 14.0), rim = 1.0 - smoothstep(0.0, 0.016, abs(b - 0.60));
        col = mix(col, col * 0.86, rim * ink * 0.6); col = mix(col, col * 1.10 + 0.03, smoothstep(0.60, 0.68, b) * ink * 0.5);
      #endif
      // The paper's tooth: pigment settles in its hollows, most where there is most of it.
      float tooth = soft(at / 1.4).r * 0.5 + soft(at / 3.7 + 20.0).g * 0.5;
      col *= 1.0 - (tooth - 0.5) * (0.04 + 0.20 * ink);
      col = mix(col, vec3(0.945, 0.94, 0.90), smoothstep(0.78, 0.92, tooth) * 0.12 * ink);
      gl_FragColor = vec4(col, 1.0);
    }` });
let paperSheets = null;
const drawn = { calls: 0, tris: 0 };                       // what the paint took, for the tests' hooks: the renderer forgets it when the paper is drawn
function buildPaper() {
  // Where the paper cannot be afforded the paint is shown as it is. It still goes by way of the sheet: what the paint keeps
  // in alpha is how much of it is paper, and put straight on the page that would be taken for how much of it is not there.
  const plain = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: paperUniforms,
    vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */`precision highp float; varying vec2 vUv; uniform sampler2D tPaint; void main() { gl_FragColor = vec4(texture2D(tPaint, vUv).rgb, 1.0); }` });
  paperSheets = [plain, paperMaterial(false), paperMaterial(true)];
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), paperSheets[2]); sheet.frustumCulled = false; paperScene.add(sheet);
}
function sizePaper() {                                     // called whenever the picture changes size
  const w = renderer.domElement.width, h = renderer.domElement.height;
  if (paint && paint.width === w && paint.height === h) return;
  if (paint) { paint.depthTexture.dispose(); paint.dispose(); }
  paint = new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true });
  paint.depthTexture = new THREE.DepthTexture(w, h); paint.depthTexture.type = THREE.UnsignedIntType;
  paperUniforms.tPaint.value = paint.texture; paperUniforms.tDepth.value = paint.depthTexture; paperUniforms.uRes.value.set(w, h); paperUniforms.uUnit.value = h / 760;
}
function draw() {                                          // one picture: the paint, then the paper
  sizePaper();
  renderer.setRenderTarget(paint); renderer.render(scene, camera); renderer.setRenderTarget(null);
  drawn.calls = renderer.info.render.calls; drawn.tris = renderer.info.render.triangles;
  const perRadian = paint.height / (2 * Math.tan(camera.fov * PI / 360));
  paperUniforms.uShift.value.set(-camera.rotation.y * perRadian, camera.rotation.x * perRadian);
  paperUniforms.uNear.value = camera.near; paperUniforms.uFar.value = camera.far;
  paperScene.children[0].material = paperSheets[Q.paper]; renderer.render(paperScene, paperCamera);
}
