// ===========================================================================
// Tours: a few views of one thing, for Giles to look at.
//
// When something has been built or changed, he is sent a link, and the link opens the page at a view of it with two arrows
// to step through the others. It is how he looks at work on a phone without having to walk to it, and how he and the agent
// come back to the same view after each change. CLAUDE.md, "Showing the owner", says when to make one and what goes in it.
// (The site template's src/70-tour.js, taken on 1 January 2027. It is numbered to come before 85-visitors.js, which reads
// `tour` as the page loads, to connect to nothing.)
//
//   ?tour=moor            the first stop of the tour called moor
//   ?tour=moor.ring       that tour, at its stop called ring
//
// A tour is walked alone: the page makes no connection for presence, chat or voice, so nobody is met and no one need sign
// in (it still fetches its pictures). Walking and looking work as ever, the moor's own sound can be turned on, and the
// arrows bring the view back. A tour is not a place: it is not in the Places menu, not in place.json, and no other site can
// ask for it. Whatever else the address holds is kept as the stops change (?tour=moor.ring&paint=off, say, for a switch
// made to compare two ways of doing something). The same stops serve the pictures the tests take: a shot may name one
// ({ "tour": "moor.ring" } in a spec for the shot tool).
//
// **A tour on the published site can be opened by anyone who has its address.** So a stop shows nothing that a visitor is
// meant to find by walking (the cairn), and the tours of trials that were dropped are taken out.
//
// To add a tour, add a list. To add a stop, add a row:
//   [name, what the bar says, x, z, heading, how far up they look, more]
// The numbers are as for PLACES in 90-player.js. Keep the words short: about twenty letters fit a phone, and longer ones
// are cut off with dots. `more` may be left out. It can hold:
//   tall: [x, z, heading, up, zoom]   where to stand on a screen taller than it is wide, when the first framing loses the point there.
//                                Its zoom is its own: left out it is 1, whatever the stop's `zoom` is
//   zoom: times                  how much nearer the view is brought, for a thing no one can walk close enough to; less than 1 takes it
//                                further off. An ordinary stop is 1. The zoom stays while the visitor walks and looks about from the
//                                stop, and goes at the next stop
//   clock: seconds               THE WALL CLOCK is put to this on arriving, and again when the bar's words are pressed. Nearly all that
//                                happens here goes by it, so that every visitor has it together: the sleeper's stirring, the dreams
//                                in the doors, the far house, the lights, the tape. A second or two before the moment worth seeing,
//                                so that it need not be waited for. What builds up as that clock runs is made as it would be by
//                                then (wallClockTo in 90-player.js: the fog's parting, the drums). It is what #clock= in the
//                                address sets as the page loads; a stop's own wins over that
//   t: seconds                   the page's own clock, which counts from when the page opened and only the wind, the fog's drift
//                                and its flicker go by. Seldom wanted
//   under: y                     the floor at or below this height, for a stop under the barrow's mound (1.5 there)
//   people: [[x, z, heading, look], ...]   stand-in figures, for work on how people are drawn (the foot of this file)
//
// For pictures of a stop (`npm run check`, then `npm run shot`), a shot names it: {"out":"shots/try.jpg","tour":"moor.ring"}.
// With "address":"?tour=moor" beside "shots" in the spec the page is opened at that address, as a link opens it, so the tour is
// open and the bar is in the picture. There is no test setting that opens a tour, and there should be none: one that stood in
// for the address would pass when the address itself was broken. Any shot may give "clock", "t" and "zoom". A shot of a stop
// may give "after", seconds later than the stop's own times: the start, the middle and the end of a stirring are then three
// shots of one stop. The clocks jump there, and the frames between are not played.
//
// test/tour.json, test/tour-phone.json and test/tour-gaze.json check this file's own tours (npm run test:tour). Change them when the tours change.
// ===========================================================================
// The tour `moor` is the least that the tests can step between: the site needs the means to show something, not a tour of
// itself. The ring's stop is two seconds before a stirring (turn 6 of the clock, in which the sleeper stirs from 1129.6 for
// 87.5 seconds: `__dbg.turn(1130)` says so. It is the turn the tests' own clock is in, test/site.cjs).
const TOURS = {
  moor: [
    ['arrival', 'On arriving', 1, 39, 0, 2],
    ['ring', 'The ring, as it stirs', 0.4, 11.5, 0, 3, { clock: 1127.6 }],
  ],
  // How a figure's head shows where its visitor is looking, up or down (85-visitors.js, NECK; docs/DECISIONS.md, "The people").
  // A tour is walked alone, so these are stand-ins: three figures on open ground south of the ring, the first looking up as
  // far as a head tips here (30 degrees), the second level, the third down as far as it tips (54). Giles chose the two limits
  // from a trial of this tour that had one figure and a slider (1 January 2027).
  gaze: [
    ['side', 'Looks, from the side', 4.8, 22, 90, 0, { people: [[0.9, 23.4, 180, 30], [0.9, 22, 180, 0], [0.9, 20.6, 180, -54]] }],
    ['front', 'Looks, from in front', 5.2, 25.8, 0, 0, { people: [[3.8, 22, 180, 30], [5.2, 22, 180, 0], [6.6, 22, 180, -54]] }],       // east of the way in, clear of the gate: nearer it, the door's sign comes up over the view
  ],
  // A dream in each of its two doors (75-portals.js): at the far end of the barrow, and in the gap north of the ring, where
  // it comes up as the fog parts. Giles judged Vaporum Base as a dream by these, and how the door in the gap comes up
  // (2 January 2027; docs/DECISIONS.md, "The place"). The clocks are turns in which Vaporum Base is the dream: turn 3 for the
  // barrow, and turn 5 for the gap, two seconds before the sleeper stirs at 6225.3 (test/fog.json checks the turns).
  dream: [
    ['barrow', 'The dream in the barrow', 24.5, -5, 270, 0, { under: 1.5, clock: 3605 }],
    ['door', 'Its door, close to', 29.6, -5, 270, 0, { under: 1.5, clock: 3605 }],
    ['parting', 'The dream in the parting', -2.4, -9, 15, 8, { clock: 6223.3 }],
  ],
};

// Which tour was asked for, by the page's address: the tour's name, then a stop's if one is named. A stop's name need only be
// its own within its tour, since the address always says both. What the address says is only ever looked up in the lists
// above: a name that is not there opens the page as usual.
const tour = (() => {
  const asked = String(new URLSearchParams(location.search).get('tour') || '');
  const [name, stop] = asked.split('.'), stops = Object.hasOwn(TOURS, name) ? TOURS[name] : null;
  return stops ? { name, stops, at: Math.max(0, stops.findIndex((row) => row[0] === stop)) } : null;
})();

// A stop as a view: where to stand, which way to look, how near the view is brought, and the clocks' times if it sets them.
// The shot tool's shots are the same shape, which is how one row serves a picture and a tour.
function tourView(row) {
  const more = row[6] || {}, tall = more.tall && camera.aspect < 1, v = tall ? more.tall : row.slice(2, 6);
  return { walk: [v[0], v[1]], yaw: v[2], pitch: v[3] || 0, under: more.under, clock: more.clock, t: more.t, zoom: (tall ? more.tall[4] : more.zoom) || 1 };
}
// The view of a stop named as an address names it ('moor.ring'), or null. For the test hooks in 90-player.js. If that tour
// is the one open, the tour goes to the stop as it does for a visitor, so that the bar in the picture, and the address, are
// the stop's own.
function tourShot(asked) {
  const [name, stop] = String(asked).split('.'), stops = Object.hasOwn(TOURS, name) ? TOURS[name] : [], row = stops.find((r) => r[0] === stop) || (stop === undefined ? stops[0] : null);
  if (row && tour && tour.name === name) tourGo(stops.indexOf(row) - tour.at);
  return row ? tourView(row) : null;
}
// Go to the stop `step` on from this one (0 is this one again, from its start), and say so in the bar and in the address, so
// that a link copied now, or a page loaded again, opens here.
function tourGo(step) {
  const n = tour.stops.length; tour.at = (tour.at + step + n) % n;
  const row = tour.stops[tour.at], v = tourView(row);
  placeAt(v.walk[0], v.walk[1], v.yaw, v.pitch, v.under);
  if (v.clock !== undefined) wallClockTo(v.clock);          // after the visitor is put there: the fog parts by where they stand
  if (v.t !== undefined) pageClockTo(v.t);
  zoomTo(v.zoom);
  $('tourName').textContent = row[1]; $('tourCount').textContent = (tour.at + 1) + ' of ' + n;       // the words are this file's own, and are put in as text
  const address = new URL(location.href); address.searchParams.set('tour', tour.name + '.' + row[0]);       // only the tour's part of the address changes
  history.replaceState(null, '', address);
  address.searchParams.delete('tour'); $('tourExit').href = address.pathname + address.search + address.hash;       // the way out: the page as it is now, with no tour
}
// Called once the place is made, if a tour was asked for: show the bar and go to the first stop asked for.
function tourBegin() {
  document.body.classList.add('tour');
  $('tourPrev').onclick = () => tourGo(-1); $('tourNext').onclick = () => tourGo(1); $('tourHere').onclick = () => tourGo(0);
  tourGo(0);
}

// --- stand-in figures at a stop -----------------------------------------------------------------------------------------
// A tour is walked alone, so there is nobody in it to look at. A stop may stand figures, for work on how people are drawn:
// `people: [[x, z, heading, how far up they look], ...]` in its `more`, the last in degrees and 0 if left out. They are
// drawn as visitors are (drawVisitors in 85-visitors.js), with no names, and are nobody: they are not on the network, do not
// move, and cannot be walked into or spoken to.
// Each frame while a tour is open: the stop's stand-ins, if it has any.
function tourFrame() {
  const people = (tour.stops[tour.at][6] || {}).people;
  if (!people) { if (tour.drawn) { drawVisitors([]); tour.drawn = false; } return; }
  drawVisitors(people.map(([x, z, heading, look], i) => ({ x, y: terrainHeight(x, z), z, yaw: heading * PI / 180, pitch: (look || 0) * PI / 180, s: 1, tall: 1, bob: 0, coat: COATS[i % COATS.length], colour: ['#e8b34a', '#7fb7d9', '#c9d98a'][i % 3] })));
  tour.drawn = true;
}
