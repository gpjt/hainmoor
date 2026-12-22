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
// from it ("Advanced", "Copy settings as JSON"): nothing here can hear, so they are his to change. What he copies goes
// here whole, in place of what is here. The voice code takes its own numbers from it (`tune`: how much the far ear hears
// of someone to one side, and the reverb: a little of it, long and dull, beginning late, and carrying far) and the sound
// controls take theirs (`mix`: the moor at 75% of what 90-player.js makes, voices at full). Both sliders in the menu read
// 100% at this mix. After a change here he presses "Reset the mix" and "Reset advanced" in his own browser, which still
// remembers his sliders, or he hears the mix twice over.
const SOUND_SETTINGS = {"backgroundPercent":75,"voicesPercent":100,"farEar":0.3,"farDelay":true,"farDelayMs":1,"reverb":0.1,"reverbSeconds":1.7,"reverbBright":3000,"reverbDelayMs":70,"reverbFar":0.2};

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
