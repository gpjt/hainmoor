# Hainmoor

A rise on a moor in fog. On its crown a henge, with a horseshoe of
trilithons at its heart. To the east a barrow, with a passage
under the mound to a chamber. Seventy metres out, a ring of small stones,
and past them the fog thickens until there is no going further. Other
visitors are cloaked figures, each carrying a lantern lit in their own
colour, which is seen through the fog before its bearer is.

It is a World-wide WAD site. The project's decisions are recorded in
`DESIGN.md` of the `world-wide-wad` repository, by number; this note
is about this place only.

## Where it came from

Hainmoor was the project's third scene, built on 8 December 2026 in
`world-wide-wad` from copies of the palace's code, to find out what the
scenes had in common before that was made into shared libraries
(milestone 3 there). It was deployed from that repository on 10 December
2026.

On 12 December 2026 it was moved here with its history, the first of the
three walking sites to get a repository of its own (decision 24). It now
takes the protocol client, the chat box, the visitors code, the portal
links and the server from `wwwad-core`, and walking from `wwwad-walk`,
both as git dependencies pinned to a commit. The scene's own files did
not change in the move, apart from comments and two test hooks; its
walking routes (`test/walk.json`) pass unchanged.

## What the move showed

1. **Core's client files were a drop-in replacement** for the copies in
   `world-wide-wad`, although core's had since been changed for a site
   that swims. Nothing in `src/` had to change for them. (Shown by this
   repository's tests.)
2. **The moor now runs on core's server**, which sends `pitch` with
   every position. The moor ignores it: its figures stand upright.
3. **The browser test tools came across by copying**: `prod`, `live`,
   `fail`, `shot` and `presence` needed only to stop taking a scene's
   name. They are now in three places (here, `world-wide-wad` and, more
   loosely, Nerathis). Whether they should be shared is undecided; the
   next two sites to move will show how alike the copies stay.
4. **The portal test could not come across as it was.** In
   `world-wide-wad` one browser walked between three real sites. Here
   plain web servers stand in for the other sites, and the test checks
   this side only: the link each portal takes, where a visitor arriving
   by it is put, and the Back button. No test anywhere now walks a
   browser from one real site into another.

**Since then (14 December 2026):** the copied test tools are gone from
this repository. They are shared: wwwad-core's `test/tools/` and
wwwad-walk's, run from `node_modules` and told about this site by
`test/site.cjs`. The checks are the ones the copies made, by name, apart
from two in the published-page test that were each split in two. What
the tools need of a page is now written down, in each library's
`docs/TESTING.md`.

## The files

Test flag `window.__HAINMOOR_TEST__`; served on port 8767. Stock three.js
materials and lights (one hemisphere light, one weak directional, no
shadows), no post-processing.

- `00-core.js` renderer, quality settings, helpers, the fog
- `10-textures.js` painted grass, stone and tussock textures; materials
- `30-builders.js` batching, `colliders`, `floors`, and `megalith()`,
  which makes every stone from a rounded, roughened box
- `40-terrain.js` the height function (the rise, and the barrow's mound),
  the ground mesh, and the instanced tussocks that sway
- `50-sky.js` the dome, the lights, and `fogFrame()`
- `60-stones.js` henge, barrow (front, passage, chamber), ring stones
- `75-portals.js` the three portals: the Interstice in the arch of the
  great trilithon (the palace, until 18 December 2026), Nerathis in a lesser one, the street in the doorway at the
  end of the barrow
- `85-visitors.js` how other people look, and what core's visitors code
  needs to know about the moor
- `88-sound.js` the moor's music, and `89-voice.js` the join to
  wwwad-core's voice chat and sound controls (22 December 2026;
  `CLAUDE.md` has both)
- `90-player.js` the places, what wwwad-walk needs to know about the
  moor (its ground rule and its edge), wind sound, the frame loop, the
  resolution tuner, start-up and the tests' hooks

## Things to know before editing it

- **The fog is the edge.** Density is set every frame by `fogFrame()`.
  Past the ring of stones (`RING`) it thickens; at `EDGE` (86 m) the
  walking library is told to refuse any step that goes further out.
  There is no wall.
- **The ground is `terrainHeight`, everywhere.** `groundAt` takes the
  highest of the land and any floor that a step could reach. That is
  what lets a visitor walk over the barrow's mound and also along the
  passage beneath it. A place under the mound carries a sixth value in
  `PLACES`: the height to look for the floor below.
- **Inside the barrow nothing is lit by the lights.** Its stones use an
  unlit material and carry their light in vertex colours, set once by
  `caveLight()`: daylight fading from the door, neon from the far end.
  Colliders there stop at head height so that they do not catch someone
  walking over the mound above.
- **Custom shaders mix the fog in themselves** (the sky, the portals,
  the lantern glows), using `fogNow` and `FOG_SEEN`, and write screen
  colours directly. A lantern's glow is fogged less than its bearer, on
  purpose.
- **The portal pictures are copies** of pictures rendered from the other
  sites' scenes, kept as files beside the page: "The views through the
  portals", below, says how the portals use them and where each comes
  from.
- **A portal names the place it leads back to** (`back` in `PORTALS`),
  and each other site's portal here asks for that place by name
  (`#arrive=interstice-gate`, `#arrive=amagasa-gate`, `#arrive=nerathis-gate`).
  Those three places are left out of the Places menu (`OFF_MENU` in
  `src/90-player.js`), so that the portals are found by walking: decision
  25 in `world-wide-wad`'s design note, 14 December 2026. "Amagasa gate"
  was added then, at the same spot as "Barrow chamber", which the
  street's portal used to ask for. "Barrow chamber" is kept as a place,
  so that old links to it still lead there, and is out of the menu too:
  the menu's "Barrow" is outside the mound, and the chamber is found by
  walking in.
  Renaming one of those three places
  breaks the way in from another site, which no test here can see.
- Stone shapes come from a seed passed to `megalith()`; the ring stones
  and tussocks from their own seeded random streams. Changing a seed or
  a count moves things, so run `npm run test:walk` afterwards.
- There is an overview camera (`walker.mode === 'intro'`) that nobody
  reaches by walking. The test hooks use it to remake the picture of the
  moor that other sites show in their portals.

## The views through the portals

Each portal shows the place it leads to: a small picture of that site's
scene, because code here cannot draw another site's scene. The three
are `portal-interstice.jpg` (51 kB: a pen drawing, all fine lines,
which does not pack down as the others do), `portal-amagasa.jpg`
(46 kB) and `portal-nerathis.jpg` (21 kB), in `static/pictures/`.

**They are files beside the page, since 17 December 2026** (decision 30
in `world-wide-wad`'s design note; wwwad-core's `docs/STATIC.md` is the
account of such files). Until then the build wrote them into the page
as text, and the page was 296 kB; it is now 171 kB. `place.json` lists
the folder under `static`, with the name `pictures` and the address
`/static/pictures/`. The build writes that name and address into the
page (`build.mjs`), and `75-portals.js` asks for each picture by name
(`wwwadStatic('pictures', ...)`) as it makes the portal. The portals
themselves are drawn exactly as before. Amagasa Street made the same
move first, the same day; its design note has the fuller account.

- **A portal does not wait for its picture.** The place starts without
  them. Until a picture has come, and for good if it never does, the two in the henge show nothing between their stones and the doorway in the barrow shows a dark glow
  (`uHas` in the shader), and the portal leads there all the same.
- **Everything in `static/pictures/` is public**, sent to anyone who
  asks. Put nothing there that is not meant to be published.
- **A picture's name is in two places**: the file's own, and
  `75-portals.js`. A name that matches no file fails `npm test`: the shared
  tools count a file the page asked for and did not get as a failure.
- **Opened from disk, with no server, the portals have no pictures.** A
  browser will not give a page opened from disk a picture to draw a 3D
  scene with. The place is otherwise the same. Giles, 17 December
  2026: opening the page from a file is an edge case that need not be
  supported, there being no other people and no sign-in that way
  either.
- **The tests' hooks.** `__dbg.loaded()` settles when every picture has
  come or been given up, and says which came; `__dbg.portals()` says which
  portals are showing theirs. `test/portals.json` requires all three and
  pictures each portal; `test/portals-without.json` has the tools withhold
  the files, requires none, and takes the same pictures
  (`npm run test:pictures`). The page fades in at start-up, and its
  boot log fades out. Until 18 December 2026 both specs began by
  waiting two seconds for that. The picture tool now runs every CSS
  transition to its end before a picture (wwwad-core `73d34c3`), and
  the waits are gone: the six pictures taken with them and without
  are the same in every pixel.
- **Who sends them** is a matter for whoever deploys: the site's own
  server by default, and nginx as `docs/DEPLOY.md` has it.

**Where each picture comes from.** They are copies. That of the street
is the picture the palace shows of it, rendered from its scene: the
design note in `gpjt/amagasa` says how it is made. That of the
Interstice was made on 18 December 2026 in a copy of `gpjt/interstice`
at its commit `207d87f` (a copy, so as to leave nothing behind in a
repository another session keeps):

```
npm run shot -- '{"w":216,"h":450,"shots":[{"out":"shots/portal_view.jpg","ui":0,"place":6,"pitch":7,"fov":44,"t":3}]}'
```

Place 6 there is "Hainmoor door", just inside its door to the moor:
the picture is what a visitor sees on stepping through. That of
Nerathis is rendered in `gpjt/nerathis`:

```
node test/shot.cjs '{"out":"portal-view.jpg","w":328,"h":400,"at":[0,5.2,27],"yaw":0,"pitch":3,"t":3}'
```

and its `shots/portal-view.jpg` copied over
`static/pictures/portal-nerathis.jpg` here. When one of those places
changes its look, the picture is remade there and copied here again. A
replaced picture needs no build: the page holds only its name.

## The gate to the Interstice

On 18 December 2026 the arch of the great trilithon, which had led to
the Palazzo Lariano, was given to the Interstice (`gpjt/interstice`;
decision 31 in `world-wide-wad`'s design note): the project's hub, a
tower with a door to every site, so that a site with one portal, to
it, is joined to all the rest. Giles chose to replace the gate to the
palace and not to add a fourth portal. The same day the palace's door
to the moor was given to the Interstice too, which had left this gate
leading to a place the palace no longer has. The way between the two
is now through the Interstice.

- **The gate is the same stones and the same arch.** No geometry and
  no collider changed, and the walking routes end where they did.
- **What changed to the eye:** the picture between the stones, a pen
  drawing where the palace's garden was. It is drawn as the palace
  was (the first of the shader's three ways): pale, most of its
  colour lost to the fog, and nothing at all until it has come.
- **The place by it is "Interstice gate"**, where "Lariano gate" was:
  the same spot inside the horseshoe, left out of the Places menu.
  `place.json` has it. "Lariano gate" is gone.
- **It asks the Interstice for `hainmoor-door`**, the place there that
  is just inside its door to the moor. (The palace's place had the
  same name.)
- **Two expectations in `test/walk.json` were changed by hand**, not
  recorded again: the list of places, for the new name, and the link
  that walking into the gate takes, for the new address. Their
  numbers are as they were.
- **The other end.** The Interstice's door to the moor asks for "The
  moor" as built: changing it to ask for `interstice-gate` is for
  that site's repository.

## What has and has not been checked

- Since the move, in headless Chromium only (12 December 2026): the page
  loads at desktop and phone sizes with real input, says what is wrong
  when it cannot start, its walking routes end where they did, two
  browsers see and hear each other through core's server, and the three
  portals take their links.
- Before the move, built from `world-wide-wad`: Giles has walked
  between the deployed sites, this one among them, from a desktop and a
  phone. That was a sanity check, not exhaustive.
- Its animation (grass, fog, motes, flicker) and its wind sound were
  not checked by any test; only stills were looked at.

- Deployed from this repository: Giles reported on 13 December 2026
  that he had swapped the services by `docs/DEPLOY.md` and that all looks
  good. What he looked at, and on which devices, is not recorded.
- The portals' pictures as files (17 December 2026), in headless
  Chromium only, at wwwad-core `d974173`. The whole suite passes, with
  two new specs for the portals and a new check, from the shared tools,
  that the place starts with every static file withheld. Pictures from
  the source as it was and as it is were compared (900 by 600, the
  same views in the same order): the palace's gate, Nerathis's gate
  and the open moor are the same in every pixel; the street's doorway
  in the barrow differs by one level in 255 at most, and it was taken
  while the page's fade at start-up was ending, which run-to-run
  comparisons showed changes a picture by itself. The street's doorway
  and the palace's gate were looked at with their pictures and
  without: without, the doorway is a dark glow and the gate is empty
  air between its stones, and nothing in the page fails.
  wwwad-core's real server, run here, sent each picture as the file
  is. **Not
  checked:** the page opened from disk.
- The same, deployed (18 December 2026), with nginx sending the
  pictures: Giles reports that the site is right on a desktop and on a
  phone. From another machine, the public page is the one built from
  this repository and each picture comes as the file here, sent by
  nginx.
- Moved to wwwad-core `73d34c3` and wwwad-walk `787e097` (18 December
  2026), which change the test tools and nothing a visitor meets: a
  picture is taken with every fade run to its end, the quick page test
  checks each place's height against `place.json`, and a route's
  result has `y0`, the height it set off from. The whole suite passes.
  The two-second waits at the head of the portals' specs are gone, and
  the six portal pictures taken with them and without are the same in
  every pixel: so the one level in 255 above was the fade, as was
  thought. The routes were recorded again for `y0`: 15 lines gained
  it and nothing else changed. Not deployed: the page built now differs from the one
  on the web only in comments and in what a function that tests call
  reports.

- The gate to the Interstice (18 December 2026), in headless
  Chromium only, at wwwad-core `73d34c3`. The whole suite passes,
  with the gate under its new name in the portals' two specs and in
  the shared portal test. All 20 expectations in `test/walk.json`
  pass, the two changed by hand among them; nothing was recorded
  again. The gate was looked at from inside the horseshoe, close to,
  from outside (where the drawing is seen the other way round, as the
  palace's garden was), from "Henge", and without its picture: empty
  air between the stones, with the motes rising in it.
  **Not checked:** the real way through, which needs this deployed; a
  phone in the hand.

## Done since the move

1. This repository's build deployed in place of the one from
   `world-wide-wad` (reported 13 December 2026).
2. The moor removed from `world-wide-wad` (13 December 2026). Its portal
   test there now uses a stand-in for this site, so no test walks a
   browser between this site and a real other one: each side is tested
   alone.
3. The views through the portals moved out of the page into
   `static/pictures/` (17 December 2026): decision 30 in
   `world-wide-wad`'s design note. With it the site moved to
   wwwad-core `d974173`. Deployed on 18 December 2026 with nginx sending the pictures: Giles
   reports the site right on a desktop and on a phone, and from another
   machine the page and all three pictures are those of this
   repository (`docs/DEPLOY.md` has the record).
4. The great trilithon's gate given to the Interstice, where it had
   led to the palace (18 December 2026): "The gate to the
   Interstice", above.
