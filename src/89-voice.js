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
    // How the moor sounds to a voice: how much the far ear hears of someone to one side, and its reverb (a little of it, long
    // and dull, beginning late, and carrying far). These are Giles's, set by ear on the deployed site with two devices on 22
    // December 2026, in the sound menu under "Advanced", and copied from it ("Copy settings as JSON"): nothing here can hear,
    // so they are his to change. With them he had the moor's own sound at 75% of what it was: that is MASTER, in 90-player.js.
    tune: { farEar: 0.3, farDelay: true, farDelayMs: 1, reverb: 0.1, reverbSeconds: 1.7, reverbBright: 3000, reverbDelayMs: 70, reverbFar: 0.2 },
    changed: (what) => { if (sound) sound.voiceChanged(what); },
    notice: (text) => { if (sound) sound.note(text); },
  });
  sound = wwwadSound({
    buttons: $('sound'), box: $('soundBox'), buttonClass: 'chip', voice,
    // The moor's own sound is given to the controls: the loudspeaker works it and the voices together, and the menu has a
    // slider for each. `play` says whether it is to be heard at all; `level` is 1 for the mix as Giles set it, and 0 to 2
    // once the visitor has moved the slider.
    background: (play, level) => moorSound(play, level), backgroundLabel: 'The moor',
    wake: () => { moorWakes(); if (voice) voice.wake(); },
    closeOthers: closePlaces,                               // the sound menu and the Places menu open in the same corner: one at a time
    refocus: () => canvas.focus({ preventScroll: true }),   // after a press on one of these buttons the keys still walk
  });
  $('placesBtn').addEventListener('click', () => sound.closeMenu());
}
