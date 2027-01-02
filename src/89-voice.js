// ===========================================================================
// Voice chat, and the sound controls at the top of the page (22 December
// 2026). Both are wwwad-core's shared code: wwwad-voice.js works the
// microphone and plays the people nearby, and wwwad-sound.js is the
// loudspeaker, the microphone button and the menu a visitor works them with.
// This file tells them about the moor. CLAUDE.md, "Voice", says what may be
// changed here and what may not; node_modules/wwwad-core/docs/VOICE.md is the
// guide. It was joined up by the steps in the site template's CHANGES.md
// (gpjt/wwwad-site-template, 22 December 2026).
//
// A visitor who has joined in hears the others who have, each quieter with
// distance and from the side they are on, and can speak to them. Nobody else
// hears or is heard. With no server, or with no "voice" entry in place.json,
// there is no microphone, and the loudspeaker is for the moor's own sound
// alone: the wind, the horns and the rest (88-sound.js and moorSound() in
// 90-player.js). Until this there was a Sound button of the page's own.
// ===========================================================================

// How a voice sounds on the moor, and how loud voices and the moor's own sound are for a visitor who has touched nothing.
// These are Giles's, set by ear on the deployed site with two devices on 22 December 2026, in the sound menu, and copied
// from it ("Copy settings as JSON", under "Tuning", which the menu shows only when the page's address ends ?sound=tune, and
// of which no browser remembers anything): nothing here can hear, so they are his to change. What he copies goes
// here whole, in place of what is here. The voice code takes its own numbers from it (`tune`: how much the far ear hears
// of someone to one side, and the reverb: a little of it, long and dull, beginning late, and carrying far) and the sound
// controls take theirs (`mix`: the moor at 75% of what 90-player.js makes, voices at full). Both sliders in the menu read
// 100% at this mix. After a change here he presses "Reset the mix" in his own browser, which still remembers those two
// sliders, or he hears the mix twice over.
const SOUND_SETTINGS = {"backgroundPercent":75,"voicesPercent":100,"farEar":0.3,"farDelay":true,"farDelayMs":1,"reverb":0.1,"reverbSeconds":1.7,"reverbBright":3000,"reverbDelayMs":70,"reverbFar":0.2};

// --- what the barrow does to a voice (30 December 2026) ----------------------------------------------------------------
// Everywhere else on the moor a voice goes in a straight line and nothing stops it: a standing stone is a slab in open
// air, and in fog a voice is how people find each other (Giles: muting by the other scenery "would lose the openness of
// the scene, but the barrow is naturally enclosed"). Under the mound it is otherwise. Between someone in the passage or
// the chamber and someone who is not, **nothing comes through the earth** (his choice: "Silence, I think. Let's start with
// that and tweak if we need to"), and what is heard has come by the mouth: as loud as the way round by the mouth is long,
// and quieter, duller and less to one side the more sharply that way bends there. Where the straight line between the
// two goes through the mouth, nothing is said of the voice and it is as it always was; and likewise for two people who
// are both inside, or both out. So nothing changes at a step across the threshold, and someone on the mound hears nothing
// of the chamber under their feet, the way round being longer than a voice carries.
// The numbers in BARROW_VOICE are places to start, from the guide's (node_modules/wwwad-core/docs/VOICE.md, "What lies
// between two people"): nothing here can hear, so they are Giles's to set by ear, with a second person. The length of
// the passage is counted as it is: a voice in the chamber hardly reaches the open air. A voice made quieter here is still
// sent to every page within the radius: **nothing may say or suggest that the barrow keeps what is said in it from anyone.**
const VOICE_RADIUS = 12, VOICE_FULL = 1.5;                 // metres a voice carries (the same number as place.json's "voice", which must agree), and within which it is at full: the shared code's
const BARROW_VOICE = {
  gain90: 0.35, gain180: 0.1,                              // how much is left of a voice that has turned a right angle at the mouth, and one that has turned right back
  hz0: 8000, hz90: 1200, hz180: 600,                       // what is above this is dulled: hardly bent, a right angle, right back
  head: 1.5,                                               // metres from feet to mouth and ear
};
const MOUTH = { x: BARROW.face, z0: BARROW.cz - 0.7, z1: BARROW.cz + 0.7, y0: BY + 0.2, y1: BY + 1.85 };       // the opening a voice can go through: a little inside the stones of the doorway
function underMound(p) { return p[0] > BARROW.face && p[0] < BARROW.end + 0.5 && Math.abs(p[2] - BARROW.cz) < 2.4 && p[1] < BY + 1; }       // in the passage or the chamber, and not on the mound above them
function voiceCarries(metres) { return clamp((VOICE_RADIUS - metres) / (VOICE_RADIUS - VOICE_FULL), 0, 1); }       // the shared code's own curve: full when close, evenly to nothing at the radius
const barrowSays = { gain: 0, lowpassHz: 600, stereo: 0 }, barrowSilent = { gain: 0 };       // the answer is read and not kept, so one object does for every call
function barrowBetween(q) {
  const a = underMound(q.me), b = underMound(q.them);
  if (a === b) return null;                                // both under the mound, or neither: nothing of the barrow's lies between them
  const I = a ? q.me : q.them, O = a ? q.them : q.me, V = BARROW_VOICE;
  const ix = I[0], iy = I[1] + V.head, iz = I[2], ox = O[0], oy = O[1] + V.head, oz = O[2];
  // Where the way between them goes through the mouth: on the straight line if that passes through the opening, and
  // otherwise at the nearest part of the opening's edge. Someone behind the face of the mound (beside it, or on it) is
  // reached from the part of the opening nearest them.
  const t = ox < MOUTH.x ? (MOUTH.x - ix) / (ox - ix) : 1, yAt = iy + (oy - iy) * t, zAt = iz + (oz - iz) * t;
  const my = clamp(yAt, MOUTH.y0, MOUTH.y1), mz = clamp(zAt, MOUTH.z0, MOUTH.z1);
  if (ox < MOUTH.x && my === yAt && mz === zAt) return null;       // the mouth is open between them
  const ux = MOUTH.x - ix, uy = my - iy, uz = mz - iz, vx = ox - MOUTH.x, vy = oy - my, vz = oz - mz;
  const inLeg = Math.hypot(ux, uy, uz), outLeg = Math.hypot(vx, vy, vz), far = voiceCarries(inLeg + outLeg);
  if (!(far > 0) || !(q.distanceLevel > 0)) return barrowSilent;       // further round than a voice carries
  const bend = inLeg > 1e-3 && outLeg > 1e-3 ? Math.acos(clamp((ux * vx + uy * vy + uz * vz) / (inLeg * outLeg), -1, 1)) / (PI / 2) : 0;       // 0 straight, 1 a right angle, 2 right back
  const k = Math.min(bend, 1), k2 = clamp(bend - 1, 0, 1);
  barrowSays.gain = clamp(far / q.distanceLevel, 0, 1) * lerp(lerp(1, V.gain90, k), V.gain180, k2);
  barrowSays.lowpassHz = V.hz0 * Math.pow(V.hz90 / V.hz0, k) * Math.pow(V.hz180 / V.hz90, k2);
  barrowSays.stereo = 1 - k;                               // a voice that has come round the corner is not heard through the hillside, on the side its speaker is: it is put in the middle
  return barrowSays;
}

let voice = null;                                          // voice chat, once the page has a connection to ask
let sound = null;                                          // the sound controls
const voiceRight = new THREE.Vector3();

function bindSound() {
  if (net.client) voice = wwwadVoice({
    client: net.client,
    me: () => [P.x, P.gy, P.z],                             // where this visitor is: their feet, as the server is told (85-visitors.js)
    where: (id) => { const v = net.visitors.get(id); return v ? [v.x, v.y, v.z] : null; },       // where someone else is, as they are drawn
    // The way the right-hand side of the view points: what is on the right of the screen is heard in the right ear.
    right: () => { camera.updateMatrixWorld(); voiceRight.setFromMatrixColumn(camera.matrixWorld, 0); return [voiceRight.x, voiceRight.y, voiceRight.z]; },
    tune: SOUND_SETTINGS,                                   // how a voice sounds on the moor: Giles's numbers, above
    between: barrowBetween,                                 // what the barrow does to a voice, above: nothing anywhere else
    changed: (what) => { if (sound) sound.voiceChanged(what); },
    notice: (text) => { if (sound) sound.note(text); },
  });
  sound = wwwadSound({
    buttons: $('sound'), box: $('soundBox'), buttonClass: 'chip', voice,
    // The moor's own sound is given to the controls: the loudspeaker works it and the voices together, and the menu has a
    // slider for each. `play` says whether it is to be heard at all; `level` is what to multiply the moor's loudness by:
    // Giles's mix (above) times the visitor's slider, so 0.75 for someone who has touched nothing.
    mix: SOUND_SETTINGS,                                    // how loud the moor and voices are: Giles's, from the same numbers
    background: (play, level) => moorSound(play, level), backgroundLabel: 'The moor',
    wake: () => { moorWakes(); if (voice) voice.wake(); },
    closeOthers: closePlaces,                               // the sound menu and the Places menu open in the same corner: one at a time
    refocus: () => canvas.focus({ preventScroll: true }),   // after a press on one of these buttons the keys still walk
  });
  $('placesBtn').addEventListener('click', () => sound.closeMenu());
}
