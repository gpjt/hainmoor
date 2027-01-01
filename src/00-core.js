import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------------------
// Hainmoor, remade (docs/BRIEF.md, docs/REMAKE.md): a ring of low stones on a
// moor in fog, with taller, older stones standing round it and a barrow to one
// side. It is drawn as a watercolour: the fog is the paper. Everything is made
// by this page when it opens. Units are metres. +Y is up; north is -Z.
//
// The walking is the shared library from wwwad-walk; who else is here, the chat
// and the links between sites are wwwad-core's.
// ---------------------------------------------------------------------------

const TEST = window.__HAINMOOR_TEST__ || null;       // set only by the headless test harness
// Files that arrive after the page: the views through the portals (75-portals.js), which are pictures served beside it. One
// promise a file, settled when the file has come or been given up; none ever fails. The tool that takes pictures waits for
// them all (__dbg.loaded in 90-player.js), so that a picture shows the same thing each time.
const arriving = [];
const canvas = document.getElementById('view');
const TOUCH = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(pointer: fine)').matches);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

const Q = {                                          // quality tier: phones get the lighter one
  maxPixelRatio: TOUCH ? 1.5 : 2,
  terrainN: TOUCH ? 130 : 170,
  paper: 2,                                          // how much of the paper pass is done: 2 all of it, 1 fewer samples, 0 none (10-paint.js)
};
if (TEST) Object.assign(Q, { maxPixelRatio: 1 }, TEST.q || {});
const animated = [];                                 // callbacks run every frame: (time, dt)

// --- small maths helpers ------------------------------------------------------
const PI = Math.PI, TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const smax = (a, b, k) => { const h = Math.max(0, 1 - Math.abs(a - b) / k); return Math.max(a, b) + h * h * k * 0.25; };

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20261206);                   // one seeded stream: the scene is the same on every load
const rr = (a, b) => a + (b - a) * rand();
const pick = (arr) => arr[(rand() * arr.length) | 0];

// --- gradient noise -----------------------------------------------------------
const _perm = new Uint8Array(512);
{
  const p = new Uint8Array(256); for (let i = 0; i < 256; i++) p[i] = i;
  const r = mulberry32(977);
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; const t = p[i]; p[i] = p[j]; p[j] = t; }
  for (let i = 0; i < 512; i++) _perm[i] = p[i & 255];
}
const _gx = [1, -1, 1, -1, 1, -1, 0, 0], _gy = [1, 1, -1, -1, 0, 0, 1, -1];
function noise2(x, y) {                               // Perlin noise, roughly in [-1, 1]
  const X = Math.floor(x), Y = Math.floor(y), xf = x - X, yf = y - Y, xi = X & 255, yi = Y & 255;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  const a = _perm[xi + _perm[yi]] & 7, b = _perm[xi + 1 + _perm[yi]] & 7;
  const c = _perm[xi + _perm[yi + 1]] & 7, d = _perm[xi + 1 + _perm[yi + 1]] & 7;
  const n00 = _gx[a] * xf + _gy[a] * yf, n10 = _gx[b] * (xf - 1) + _gy[b] * yf;
  const n01 = _gx[c] * xf + _gy[c] * (yf - 1), n11 = _gx[d] * (xf - 1) + _gy[d] * (yf - 1);
  const p = n00 + u * (n10 - n00), q = n01 + u * (n11 - n01);
  return (p + v * (q - p)) * 1.5;
}
function fbm(x, y, oct = 5) {
  let a = 0.5, f = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) { s += a * noise2(x * f, y * f); n += a; a *= 0.5; f *= 2.02; }
  return s / n;
}
// --- renderer, scene, camera ----------------------------------------------------
// Nothing here is lit and nothing is tone-mapped: every shader writes the colour the screen is to show (10-paint.js).
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
let pixelRatio = Math.min(window.devicePixelRatio || 1, Q.maxPixelRatio);
renderer.setPixelRatio(pixelRatio);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.2, 400);
// Half the height of the view, as a tangent: whatever is sized by how much of the picture it fills is worked out from this.
// It takes the camera's zoom (a stop of a tour, or a picture, may bring the view nearer: 82-tour.js), which camera.fov alone
// does not: something sized from the fov alone is drawn half its size in a view brought twice as near.
const viewHalf = () => Math.tan(camera.fov * PI / 360) / camera.zoom;
camera.rotation.order = 'YXZ';

// --- the lie of the land (docs/remake-plan.svg) --------------------------------------
const LOW = 7;                                       // radius of the ring of low stones
const TALL = 15;                                     // and of the tall ones outside it
const THICK = 42;                                    // from here out the fog thickens
const EDGE = 60;                                     // nobody walks further out than this

// --- the clock ----------------------------------------------------------------------
// The sleeper stirs, and the doors change, by the clock on the wall: every visitor's page works out the same from its own
// clock, and no server knows of it. #clock=N in the address sets this visitor's clock to N seconds, counting on from there,
// so that a stirring or a door can be had without waiting for it (the Interstice does the same).
const clockAsked = (hash) => { const m = /(?:^|[#&])clock=(\d+(?:\.\d+)?)(?:&|$)/.exec(hash || ''); return m ? +m[1] : null; };
let clockShift = (() => { const n = clockAsked(location.hash) ?? (TEST && TEST.clock !== undefined ? TEST.clock : null); return n === null ? 0 : n - Date.now() / 1000; })();       // a test sets it too, so that which dreams are here does not depend on when the test is run
const wallClock = () => Date.now() / 1000 + clockShift;
