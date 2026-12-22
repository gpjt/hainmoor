# Hainmoor

A henge and a barrow on a moor in fog: a World-wide WAD site, built on
`wwwad-core` and `wwwad-walk`. Read `docs/DESIGN.md` before changing
anything: it says what the place is, how it is built, and what to know
before editing it. The project's wider decisions are in `DESIGN.md`
of the `world-wide-wad` repository (decision 24 is why this repository
exists); the protocol is `node_modules/wwwad-core/docs/PROTOCOL.md`.

## State of the repo

- The scene was built in `world-wide-wad` (8 December 2026) and moved
  here with its history on 12 December 2026. Nothing about the place
  changed in the move: the same stones, the same walking routes. What
  changed is where the shared code comes from (`node_modules`) and that
  the tests are this repository's own.
- `src/*.js` the scene, joined in name order; `src/page.html` the page.
  `build.mjs` joins wwwad-core's client files, wwwad-walk and the scene
  into `dist/index.html`. `place.json` is what the server is told about
  the place. `npm run serve` runs wwwad-core's server (its `scripts/serve.cjs`).
- `static/pictures/`: the views through the portals (five in the
  remade place, `docs/REMAKE.md`). They are
  files served beside the page, not part of it (since 17 December 2026;
  wwwad-core's `docs/STATIC.md`). `place.json` lists the folder under
  `static`, and `docs/DESIGN.md` ("The views through the portals") says
  how the portals use them. A portal whose picture has not come shows
  nothing, or in the barrow a dark glow: the place must start and work
  without them.
- (Of the old place, which was deployed until 21 December 2026:) the three portals led to the
  Interstice, Amagasa Street and Nerathis. The gate in the great trilithon led to the Palazzo
  Lariano until 18 December 2026, when Giles had it given to the
  Interstice (the hub: decision 31 in `world-wide-wad`'s design note);
  its place is "Interstice gate", and "Lariano gate" is gone
  (`docs/DESIGN.md`, "The gate to the Interstice").
- **The place has been remade, and the remade one is deployed**
  (21 December 2026, commit `b00dd71`: Giles ran the update and
  reports "All done -- looks great!", and that the other visitors
  "look excellent"; asked from outside the same day, the public page
  was that build byte for byte; updated the same day to `df8d0ec`,
  the far light, which he says "looks exactly right on prod too").
  `docs/BRIEF.md` (agreed by Giles on 20 December 2026) says
  what it is to be, and `docs/REMAKE.md` is its design: what he
  agreed, what was built on 20 December 2026 at his asking, what
  building it changed, and what is not built. Read both before
  changing the scene. **He has seen stills of the build ("a good
  start"), asked for the fog to move, and has seen that in his own
  browser and chosen its speed (`docs/REMAKE.md`, "The fog moves");
  then tried ten more things and kept six (below)**. `docs/DESIGN.md`
  is still the account of the old place (its parts on
  how the site is built, tested and deployed mostly still hold; its
  account of the stones, the fog and the portals does not).
  `docs/study/look.html` is the study the look starts from, one still
  page that is no part of the site; `npm run study` draws it into
  `shots/`. Change the study by copying it, so that what was agreed
  can still be drawn.
- The sleeper's stirring and the dreams in the doors go by the clock.
  `#clock=N` in the address sets a visitor's clock to N seconds (the
  tests set theirs in `test/site.cjs`), `#wind=N` makes the wind that
  carries the fog N times what it is. On 20 and 21 December 2026 ten
  things that might make the place threatening were tried behind
  flags; Giles kept six, which are now on for everybody, and dropped
  four, and the flags are gone (`docs/REMAKE.md`, "Trials", has each
  verdict in his words: read it before adding anything of the kind,
  and note that he withdrew carvings and words). What he kept is in
  `src/50-sky.js` and `src/65-signs.js`. Also, and `__dbg.view` takes
  `part` (0 to 1, to hold the fog) and `clock` for a picture. Since
  then, the same day: under the mound there is no fog, but the moor
  seen from in there is still in fog; and in the parting there is a
  far house with a lit window, to the south (`docs/REMAKE.md`, "The
  far light", which also says why nothing painted may claim to be
  less fog than lies on it).
- **The sound is built, and deployed as it was at `5f34042`** (21
  December 2026, when Giles tried it on a phone: "It worked really
  well!"; what the tunnel under the mound does to it came after and is
  pushed, and whether that is deployed is not known here;
  step 7 of the remake): `src/88-sound.js`, started by the Sound
  button, all of it made in the page from oscillators and noise, with
  no recordings. Horns warn in the fog; in a stirring a choir, hand
  drums and birds lure, on a tape that slips. `docs/REMAKE.md`, "The
  sound", has what it means, every verdict Giles gave by ear, what is
  settled (the choir and its slipping, the horns, the levels: do not
  change them without his asking), what was tried and refused, and
  the address flags (`#warn=`, `#lure=`, `#drums=`, `#birds=`,
  `#highs=`, `#solo=`). It was worked out by rendering files,
  measuring them and sending them to him: nothing here can hear, so
  a change to the sound is his to judge. No test checks it beyond
  that pressing Sound raises no error.
- **The parting goes by where a visitor is** (22 December 2026;
  `docs/REMAKE.md`, "The clearing"): while the sleeper stirs the fog
  is parted in the low ring for whoever is there, thins from the tall
  stones in, and from further out is thick with a warm light in it
  where the ring is; the choir, drums and birds are heard from that
  side. Standing still no longer matters. Giles tried it behind a
  flag and kept it. `__dbg.view` takes `stir` (the stirring held, the
  fog by where the eye is) as well as `part` (both held).
- **What Giles wants looked at next** is kept in one list:
  `docs/REMAKE.md`, "The list". Add to it when he names something
  for later, with his words; nothing on it is built before he has
  talked it through.
- If the Places change (`PLACES` in `src/90-player.js`), change
  `place.json` too: the server uses that list to tell a menu jump from an
  impossible move. The portal test checks that the two agree.
- `test/`: `site.cjs` says what the shared test tools need to know
  about this site (its name, its test flag, where to stand, its
  portals); `walk.json` are its walking routes.
  The tools themselves are in `node_modules`: wwwad-core's `test/tools/`
  (`prod`, `fail`, `shot`) and wwwad-walk's (`prod`, `live`, `presence`,
  `portal`), each with a `docs/TESTING.md` beside it that says what they
  need of the page. Until 14 December 2026 this repository had its own
  copies. A fix to a tool is made in its library, and this site pinned
  to the new commit.
- `docs/DEPLOY.md`, `deploy/hainmoor.service` and `deploy/nginx.conf` (this
  site's part of the web server's configuration): how it is deployed at
  `hainmoor.gpjt.dev`.
- Deployed from this repository: Giles reported on 13 December 2026 that
  the swap was done and all looks good. The copy in `world-wide-wad` was
  then removed; this is the only one. The tests run in headless Chromium
  only.

## Commands

```
npm run check       # build + syntax check
npm test            # check, then test:page, test:walk, test:pictures, test:fog, test:signs, test:presence, test:portal
npm run serve       # http://127.0.0.1:8767/
npm run shot -- '{"shots":[{"out":"shots/look.jpg","place":1}]}'     # a picture, to be looked at
```

The tests assert: a failed check prints `FAIL` and the exit code is 1.
They check behaviour, not appearance, so pictures still have to be looked
at. Run browser tests one at a time: several software-rendered browsers
at once make screenshots time out. They need a network connection for the
page's web fonts (`NO_FONTS=1` tests the fallback instead).

`test/walk.json` holds the expected end point of every leg of the walking
routes. If a deliberate change to geometry moves them, check the new
routes by eye and then re-record with `RECORD=all npm run shot --
walk.json`, which rewrites every expectation in the file: look at each
one it changes (`git diff test/walk.json`). For a route just added,
`RECORD=new npm run shot -- walk.json` records only the entries that
have no expectation, and writes nothing if one that has fails.
(`RECORD=1`, the old way, is refused since wwwad-core `73d34c3`.)
Never re-record just to make a failure go away. Every route's result
also has `y0`, the height it set off from: a floor built over a
route's starting point shows there first.

## Rules for working here

- **Look at what you build.** A 3D scene cannot be reviewed by reading
  code. After any visual change, render pictures with `npm run shot` and
  view them. After any change to geometry or colliders, run
  `npm run test:walk`.
- **The page works alone.** With the server unreachable it must still
  load and be walkable, empty of other people.
- **What is shared lives in its own repository.** Presence, chat, portal
  links and the server are `wwwad-core`'s; walking is `wwwad-walk`'s.
  Change them there, test them there, then pin this site to the new
  commit: `npm install "git+https://github.com/gpjt/<repo>.git#<commit>"`
  (editing the commit in `package.json` and running `npm install` keeps
  the old one, because the lock file still names it). Do not keep a
  private copy here. Rendering code is this site's own.
- **Names and chat are untrusted text.** Never put them into `innerHTML`,
  a shader or a URL without escaping. Use `wwwadCleanName`,
  `wwwadCleanText` and `wwwadCleanColour` from core.
- **Keys and people's addresses never go in the repo.** Do not ask Giles
  to paste a secret into a conversation.
- **A change to the protocol is a design decision**, made in core and
  raised with Giles first.
- No real brands, people or copied artwork. At present, textures
  are painted in code; a picture of our own (a photograph Giles took,
  say) may be used where it is the better way (decision 17). The three
  pictures in `static/pictures/` are the views through the portals,
  rendered from the other sites' own scenes; `docs/DESIGN.md` says
  how each is remade.
- One required runtime dependency: three.js 0.185.1 from jsDelivr. The
  web fonts (Cormorant Garamond and Karla, from Google Fonts) are
  optional: the page must work and look acceptable without them.
- Phones matter as much as desktops. Test touch as well as keyboard and
  mouse.

## Owner preferences

- Giles reviews design decisions. If a change contradicts the design
  note, stop and raise it; do not quietly redesign.
- Say what a claim rests on: read in the source, shown by a test,
  documented, or only plausible.
- Commit or push only when asked. Commit directly to `main`.
