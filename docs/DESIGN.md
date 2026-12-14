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
- `75-portals.js` the three portals: the palace in the arch of the great
  trilithon, Nerathis in a lesser one, the street in the doorway at the
  end of the barrow
- `85-visitors.js` how other people look, and what core's visitors code
  needs to know about the moor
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
  sites' scenes (`build.mjs` says where each comes from). When one of
  those places changes its look, the picture is remade there and copied
  here.
- **A portal names the place it leads back to** (`back` in `PORTALS`),
  and each other site's portal here asks for that place by name
  (`#arrive=lariano-gate`, `#arrive=amagasa-gate`, `#arrive=nerathis-gate`).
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

## Done since the move

1. This repository's build deployed in place of the one from
   `world-wide-wad` (reported 13 December 2026).
2. The moor removed from `world-wide-wad` (13 December 2026). Its portal
   test there now uses a stand-in for this site, so no test walks a
   browser between this site and a real other one: each side is tested
   alone.
