// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot, voice) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here.
module.exports = {
  name: 'hainmoor',                                         // the page is served to the tests at https://hainmoor.test/
  called: 'the moor',                                       // in the wording of checks
  flag: '__HAINMOOR_TEST__',                                // the global the page reads its test settings from
  // The moor is light enough for software rendering as it is. clock: the page's clock starts at this many seconds, so that
  // which dreams are here does not depend on when a test is run. At 1205 the street is in the barrow and the palace is the
  // one in the parting (test/fog.json checks that).
  quick: { clock: 1205 },

  // Two browsers at once: two spots on open ground, and what the third entry of the Places menu is.
  presence: { front: [0.9, 22], behind: [1.2, 26.5], third: ['the barrow', [16.1, -4.6]], phoneDensity: 2 },

  // Voice: where the one who speaks stands, where the one who listens stands (4.5 m off, well within the radius in
  // place.json), and the listener at that same spot turned so the speaker is square on their right, then on their left.
  // The speaker is north of the listener: facing west (90) puts the north on the right, facing east (270) on the left.
  // between: what the barrow does to a voice (`barrowBetween` in src/89-voice.js), tried with the two real pages: both in
  // the passage; one outside with the mouth open between them; one round the corner of the doorway; and one in the chamber
  // with the other on the mound over them, where nothing is to be heard though they are under five metres apart. `under`
  // starts someone beneath the mound and not on it. What the rule answers everywhere else is test/barrow.json's to check.
  voice: { speaker: { walk: [0.9, 22] }, listener: { walk: [1.2, 26.5] }, onRight: { walk: [1.2, 26.5], yaw: 90 }, onLeft: { walk: [1.2, 26.5], yaw: 270 }, ownSound: '__dbg.moor() && __dbg.moor().on ? __dbg.moor().level : 0', phoneDensity: 2,
    between: [
      { name: 'both in the barrow\'s passage', speaker: { walk: [24, -5], under: 1.5 }, listener: { walk: [27, -5], under: 1.5 }, metres: 3, hears: 'as usual' },
      { name: 'one in the passage and one outside, with the mouth open between them', listener: { walk: [18.6, -5] }, metres: 5.4, hears: 'as usual' },
      { name: 'one in the passage and one round the corner of the doorway', listener: { walk: [19.8, -8.5] }, metres: 5.5, hears: 'less' },
      { name: 'one in the chamber and one on the mound over it', speaker: { walk: [30.9, -5], under: 1.5 }, listener: { walk: [30.5, -5] }, metres: 4.6, speakerAt: [30.9, 0.46, -5], listenerAt: [30.5, 5.03, -5], hears: 'nothing' },
    ] },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [1, 39], named: ['the-ring', [0.4, 11.5]] },

  // Each door: where to stand to walk into it, what the page says, the place its link asks the other site for, and the
  // place here (and where that is) that the other site's door asks for. `under`: start beneath the barrow's mound, not on
  // it. `part`: with the fog held parted, for the door that is only there then. Somebody who comes back from the palace
  // while its dream is not in the barrow begins where everybody begins, lost in the mist.
  portals: [
    { to: 'the Interstice', key: 'interstice', start: { walk: [-2.6, 28.4], yaw: 62 }, sign: 'To the Interstice', asks: 'hainmoor-door', back: 'interstice-gate', at: [-2.6, 28.4], y: -0.1 },
    { to: 'the street', key: 'amagasa', start: { walk: [26, -5], yaw: 270, under: 1.5 }, sign: 'To Amagasa Street', asks: 'hainmoor-gate', back: 'amagasa-gate', at: [30.9, -5], y: 0.46 },
    { to: 'the palace', key: 'palazzo', start: { walk: [-3, -11.3], yaw: 15, part: 1 }, sign: 'To the Palazzo Lariano', asks: 'hainmoor-door', back: 'palazzo-gate', at: [1, 39], y: -0.15 },
  ],
};
