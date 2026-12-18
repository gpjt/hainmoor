// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here.
module.exports = {
  name: 'hainmoor',                                         // the page is served to the tests at https://hainmoor.test/
  called: 'the moor',                                       // in the wording of checks
  flag: '__HAINMOOR_TEST__',                                // the global the page reads its test settings from
  quick: {},                                                // the moor is light enough for software rendering as it is

  // Two browsers at once: two spots on open ground, and what the third entry of the Places menu is.
  presence: { front: [0.6, 26], behind: [1.0, 30.5], third: ['the barrow', [38.5, -17.2]], phoneDensity: 2 },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [0, 40], named: ['ring-stones', [-44, 49]] },

  // Each portal: where to stand to walk into it, what the page says, the place its link asks the other site for, and the
  // place here (and where that is) that the other site's portal asks for. `under`: start beneath the barrow's mound, not on it.
  portals: [
    { to: 'the street', key: 'amagasa', start: { walk: [55.4, -18], yaw: 270, under: 4 }, sign: 'To Amagasa Street', asks: 'hainmoor-gate', back: 'amagasa-gate', at: [56.2, -18], y: 3.01 },
    { to: 'the Interstice', key: 'interstice', start: { walk: [0, -2.6], yaw: 0 }, sign: 'To the Interstice', asks: 'hainmoor-door', back: 'interstice-gate', at: [0, -3.7], y: 5.38 },
    { to: 'Nerathis', key: 'nerathis', start: { walk: [-2.6, -1.9], yaw: 54 }, sign: 'To Nerathis', asks: 'hainmoor-door', back: 'nerathis-gate', at: [-3.9, -2.8], y: 5.37 },
  ],
};
