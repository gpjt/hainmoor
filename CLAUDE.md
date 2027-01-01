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
  tests set theirs in `test/site.cjs`). It is the only flag the
  site reads: every flag that was for trying something (`#wind=`,
  `#hush=`, the sound's) was taken out on 23 December 2026 at
  Giles's asking, each number left as built (`docs/REMAKE.md`, "The
  flags are gone"). On 20 and 21 December 2026 ten
  things that might make the place threatening were tried behind
  flags; Giles kept six, which are now on for everybody, and dropped
  four, and the flags are gone (`docs/REMAKE.md`, "Trials", has each
  verdict in his words: read it before adding anything of the kind,
  and note that he withdrew carvings and words). What he kept is in
  `src/50-sky.js` and `src/65-signs.js`. Also, and `__dbg.view` takes
  `part` (0 to 1, to hold the fog) and `clock` for a picture. Since
  then, the same day: under the mound there is no fog, but the moor
  seen from in there is still in fog; and there is a far house with a
  lit window, to the south (`docs/REMAKE.md`, "The far light", which
  also says why nothing painted may claim to be less fog than lies
  on it). **The house is the builders', and since 22 December 2026
  it is seen between stirrings, for about a minute in each gap, by
  the clock, and never in the parting** (`glimpse` and `housing` in
  `src/50-sky.js`; `__dbg.view` takes `house`, 0 to 1, to hold it
  for a picture; with `#clock=130` it comes eight seconds after the
  page opens). Built that day at Giles's asking; he watched it in
  his browser on a server here ("That works well!") and had it
  committed. Whether it is deployed is not known here.
- **The sound is built, and deployed as it was at `5f34042`** (21
  December 2026, when Giles tried it on a phone: "It worked really
  well!"; what the tunnel under the mound does to it came after and is
  pushed, and whether that is deployed is not known here;
  step 7 of the remake): `src/88-sound.js`, started by the
  loudspeaker at the top of the page (the shared sound controls,
  since 22 December 2026: "Voice", below; until then a Sound button
  of the page's own), all of it made in the page from oscillators and noise, with
  no recordings. Horns warn in the fog; in a stirring a choir, hand
  drums and birds lure, on a tape that slips. `docs/REMAKE.md`, "The
  sound", has what it means, every verdict Giles gave by ear, what is
  settled (the choir and its slipping, the horns, the levels: do not
  change them without his asking), what was tried and refused, and
  the address flags there were for trying it, all gone since 23
  December 2026. (The chord the horns replaced and the
  two makings of the choir he did not choose, with their `#chord=`
  and `#choir=` flags, were taken out on 23 December 2026 at his
  asking; the horns and the choir are built as they were.) It was worked out by rendering files,
  measuring them and sending them to him: nothing here can hear, so
  a change to the sound is his to judge. No test checks how it
  sounds: `test/sound.json` checks only that the loudspeaker starts
  it, that the menu's slider turns it down, and that a second press
  stops it.
- **The parting goes by where a visitor is** (22 December 2026;
  `docs/REMAKE.md`, "The clearing"): while the sleeper stirs the fog
  is parted in the low ring for whoever is there, thins from the tall
  stones in, and from further out is thick with a warm light in it
  where the ring is; the choir, drums and birds are heard from that
  side. Standing still no longer matters. Giles tried it behind a
  flag and kept it. `__dbg.view` takes `stir` (the stirring held, the
  fog by where the eye is) as well as `part` (both held).
- **Voice chat is joined up, deployed, and tried by Giles with two
  devices** (22 December 2026: he gave "the sound settings that
  worked", which are in the code; and with them in, the same day:
  "the sound is, I think, just right on Hainmoor", which closed
  every open question about the sound and the mix,
  `docs/REMAKE.md`, "The list"). It is
  `wwwad-core`'s shared code (pinned at `47b8c79`, and `wwwad-walk`
  at `6ef3ccb`, since 1 January 2027: "Tours", below), joined by the
  steps in the site template's `CHANGES.md`
  (`gpjt/wwwad-site-template` at `b4129c7`, brought up to its
  `38cd362`, "the owner's mix", the same day, to its `ff94314`
  that night, to its `2d26fa5` on 23 December 2026, and to its
  `b021204` and then its `839a834` on 30 December 2026: below), and
  `node_modules/wwwad-core/docs/VOICE.md` is its guide: read "The
  page's side" before changing anything of it. What this site holds:
  - `place.json`: `"voice": {"radius": 12}` turns it on and says how
    many metres a voice carries (the template's number, which Giles
    has used and found right with the rest of the sound). Take the
    entry out and there is no
    voice and no microphone; the loudspeaker stays, for the moor's
    own sound.
  - `src/89-voice.js`: tells the shared code where the visitor is,
    where the others are and which way is the visitor's right, and
    gives the moor's own sound to the controls (`background`, which
    calls `moorSound()` in `src/90-player.js`; the slider is called
    "The moor"). `SOUND_SETTINGS` at its top is Giles's: how a voice
    echoes here, how much the far ear hears, and how loud voices and
    the moor are for a visitor who has touched nothing (the moor at
    75% of what `MASTER` in `src/90-player.js` makes, voices at
    full). He set it by ear on the deployed site with two devices on
    22 December 2026 and copied it from the sound menu ("Advanced",
    "Copy settings as JSON"). What he copies goes there whole, in
    place of what is there, and the file gives it to both pieces of
    shared code (`tune` and `mix`); then ask him to press "Reset the
    mix" and "Reset advanced" in his own browser, or he hears the
    mix twice over, his remembered sliders on top of the site's.
    Change it only with numbers he gives. **Do not change `MASTER`
    to set the moor against voices**: that is what the mix is for.
    (It was done so for some hours, 0.45 for 0.6, before the shared
    code took a mix; it sounds the same either way to a visitor who
    has touched nothing.) "Copy settings as JSON" gives what is being
    heard, of full, so what he copies next replaces what is there
    and nothing has to be multiplied.
  - `src/page.html`: `#sound` in the row of buttons and `#soundBox`
    under it, which the shared code fills. `build.mjs` lists
    `wwwad-icons.js`, `wwwad-voice.js` and `wwwad-sound.js`, in that
    order. Places and Full screen are round pictures now too
    (`wwwadIcon`, in `src/90-player.js`): code that changes what such
    a button says must set its `aria-label`, not its text.
  - `test/site.cjs`: `voice`, where the test's two visitors stand
    (on open ground, 4.5 m apart). `npm run test:voice` starts the
    real server and two browsers, one with a sound file for a
    microphone, and takes three pictures of the controls (a desktop
    with the menu open, a phone, the phone with its menu open): look
    at them. With `ownSound` there it also checks the moor's own
    sound under the loudspeaker and its slider, and
    `npm run test:sound` checks that a new visitor gets the moor at
    0.75. **None of the test commands builds the page** (but
    `test:tour`, since 1 January 2027): run
    `npm run check` first, or they test the last build.
    It cannot say how anything sounds or that a real microphone
    works.
  - **Rules for voice**, which are about people's microphones and so
    are not Giles's to waive lightly: raise it with him if a change
    would touch one. Only the visitor turns their microphone on, by
    pressing its button, in this visit: never from a remembered
    setting, a link, or code here (nothing may call
    `sound.microphone(true)` or `voice.speak(true)` unasked). Nothing
    a microphone picks up is kept, logged, measured or sent anywhere
    but to the people nearby. Do not change how the buttons and the
    menu behave, and do not patch the shared files: tell Giles, and
    note it in `TEMPLATE-NOTES.md`.
  - **To be tried by people**, since no test can hear: on the
    deployed site (sign-in and https are needed: only someone who
    has joined in can speak or hear, and a browser gives a microphone
    to no other kind of page), with a second person or a second
    device in another room, on a phone as well as a desktop. On
    `npm run serve` with no sign-in everyone is a watcher and there
    is no microphone: that is not a fault.
  - `TEMPLATE-NOTES.md`: notes for whoever keeps the template, core
    and walk, on anything of theirs that was wrong, misleading or
    missing (what happened, what that rests on, one thing that would
    have prevented it; no keys, nothing true only of one person's
    machines). **There is no such file just now.** What joining voice
    up found is in this repository's history, at commit `1d48391`
    (`git show 1d48391:TEMPLATE-NOTES.md`): Giles passed it to the
    keeper on 22 December 2026 and had the file taken out, so that
    the next notes are a clean set. When there is something new to
    say, start the file again with only the new entries, and tell
    him. He decides whether to send it. (What taking the owner's mix
    into this site found, later on 22 December 2026, was not kept
    here: the same piece of work did the Interstice too, and both
    sites' notes went into one file in that site's repository, so
    that he had one to hand over. He passed it on the same day and
    had it taken out; it is in that repository's history, at
    `git show aecb748:TEMPLATE-VOICE-NOTES.md`.)
- **The names over people's heads are this site's own look** (22
  December 2026): the title's lettering in a roughly drawn box in
  the colour of the visitor's lantern, leaning by 0 to 7 degrees,
  and what is said on a soft patch of unpainted paper. All of it is
  rules for `.wwwad-tag` in `src/page.html`, two filters at the foot
  of that page, and one line in `dress` (`src/85-visitors.js`); the
  shared code still makes and places the names. `docs/REMAKE.md`,
  "The names" (under "The people"), has what Giles asked for in his
  words and what is not known. He chose it from stills, and with
  it deployed (commit `5220b91`) said: "That looks great! I think we
  can treat this as done for now." No test checks how it looks: look
  at the pictures `npm run test:presence` takes.
- **There is a cairn out to the north-west** (22 December 2026;
  `src/67-cairn.js`; `docs/REMAKE.md`, "The cairn", has what Giles
  asked for in his words): a heap that cannot be climbed, a stake,
  and a form slumped against it that is turned to whoever looks, so
  that nobody sees its back and it is never seen to turn. In a
  stirring the fog opens between it and a visitor who is near
  (`lane()` in `src/10-paint.js`), and by it there is a hush (the
  wind drops, the rest is dulled). It has no eyes, no light and no head: he withdrew the eyes,
  and the brief's first rule stands. It is in no menu and not in
  `place.json`. He walked up to it on a server here and kept it,
  with the sound on: the hush "was just right" (so it is settled, as
  the rest of the sound is), and the lane, which shows from the
  middle of the ring, is how a visitor learns the cairn is there: do
  not draw it in. Deployed the same day (the public page was the
  build of `23f188c`).
  `test/signs.json` checks the collider, the facing, the lane and
  the hush.
- **A click on the view no longer takes hold of the mouse** (22
  December 2026, wwwad-walk `ebac33f`, by the template's entry "the
  view no longer takes hold of the mouse"): the mouse looks around
  only while a button is held, and the hint no longer says "(or
  click to hold the view)". Giles had only ever set the hold off by
  accident. The two calls that let the mouse go, on leaving by a
  portal and on opening the chat, are out of this site's code:
  nothing holds it. The same move of the pins brought wwwad-core
  `97a417a`: a sound setting in `SOUND_SETTINGS` that does not fit
  its range is now named in a console warning, on which the voice
  test fails, and that test prints the moor's share of the mix
  beside the voices'.
- **Someone who turns their microphone off and on is heard again**
  (23 December 2026, wwwad-core `39b4d7e`, by the template's entry
  "a microphone turned off and on is heard again"). Until then
  nobody who had heard them before heard them again, for up to some
  twenty-two minutes after they first turned it on: the count in
  each message of sound begins again when the microphone is opened
  again, and the listening page took that for a very long pause. The
  fix is one line of the shared voice code; what is sent and the
  server are as they were, and nothing of this site's own changed
  but the pin. No test here shows it (the voice test's one speaker
  presses the microphone once): it rests on core's own test of four
  people speaking. It is
  deployed: asked from outside on 28 December 2026, the public page
  was the build of this repository's head (`9ed0a0f`). **Giles
  tried it with two devices that day, here and on the Interstice,
  and it works** ("That all worked!"): one speaks and is heard,
  turns the microphone off and on, at once and after a minute or
  more, and is heard again, each way round. Of this site he added:
  "it seemed to take a second or two for the mic to come back after
  the off/on, but it did come back (and Hainmoor is noisy enough on
  its own that it can be hard to be sure)." Read in the shared
  code, not measured: a listener plays a voice 0.12 to 0.4 seconds
  behind, so a wait longer than that is on the speaker's side,
  where each turning-on asks the browser for the microphone afresh
  and starts its echo cancelling and levelling again. Core also
  notes that nothing holds down how loud several voices are
  together, and that nobody has yet heard whether that matters.
- **The arrow keys look, and the shared code can do avatars, which
  are off here** (30 December 2026, wwwad-core `081245f` and
  wwwad-walk `a6aa1fd`, by the template's `CHANGES.md` at its
  `b021204`; Giles asked for the move, "but leave avatars switched
  off"). What a visitor meets that is new:
  - W, A, S and D walk and the four arrow keys look, as dragging
    does. Until now the up and down arrows walked. The hint, which
    is the walking library's, reads "W A S D to walk, arrows or drag
    to look, Shift to hurry". Nothing of this site's own said
    anything about the arrow keys (looked for in the page, the
    README and the notes).
  - The box for joining in has the tick "Show my position" and a
    "Cancel" button, as the You panel has, and the cursor goes to
    the name box only for someone who has given no name in this
    browser.
  - **Avatars (figures of a visitor's own, from a file) are off**:
    `place.json` has no `"avatars"` line, `build.mjs` does not list
    `wwwad-avatar.js`, and there is no `test:avatar`. Read in core's
    own tests: a server whose place does not take them says nothing
    of them and refuses a file. To turn them on is Giles's decision
    and a piece of work (the template's entries from 28 December
    2026 on, and `node_modules/wwwad-core/docs/AVATARS.md`): this
    place draws its people with a shader of its own, so "draw them
    in your place's own manner" would be a design question here.
  - Also in core since 26 December 2026: a site may tell the voice
    code what lies between two people (`between`;
    `node_modules/wwwad-core/docs/VOICE.md`, "What lies between two
    people"). This site uses it for the barrow, and for nothing
    else: the next point.
  `npm test` passed whole on the new pins (30 December 2026), and
  the pictures of the box for joining in, the You panel and the
  sound menu were looked at. On a phone the hint shows faintly
  through the box for joining in, now behind the name box; by the
  sizes it lay behind that box before the update too (worked out,
  not seen). **The server and the page go together**
  in this update: deploy it whole, with a restart
  (`docs/DEPLOY.md`). Giles ran that update on both sites on 30
  December 2026 ("Done!"); asked from outside the same day, the
  public page was the build of this repository's head (`801d968`)
  byte for byte. That shows the page; that the server was restarted
  rests on his word, since a server with avatars off says nothing
  new to a page. Giles then looked at both deployed sites himself:
  "the arrow key changes are confirmed, as are the changes to the
  Join dialog."
- **The view is from the figure's eyes, and the site can be opened
  to everyone** (30 December 2026, later: wwwad-core `55b4e5f` and
  wwwad-walk `59b59ac`, by the template's `CHANGES.md` at its
  `839a834`; Giles: "let's get everything including the eye fix").
  - **Eyes.** Two people facing each other each seemed to the other
    to be looking at the ground: every view was from 1.68 m, while
    each visitor's figure is drawn a little larger or smaller than
    the next one's (`v.s`, `v.tall`). Now `EYES` in
    `src/85-visitors.js` (1.62 m: what shows of the face under the
    hood) is where the figure sees from at its middle size;
    `src/90-player.js` begins the view there; and `worn`, where
    that file calls `wwwadVisitors`, puts it at `EYES * drawn.s *
    drawn.tall` each time the visitor comes in, as the shared code
    says their figure is drawn for everyone else. **Change `EYES`
    if the figure changes.** A visitor alone, or watching, sees
    from 6 cm lower than before. Checked with two visitors joined
    in, two metres apart on the level ground before the barrow, each
    looking level: each one's view was at the height the other's
    page draws their eyes (1.67 m and 1.56 m above their feet, to
    2 mm), and in the two pictures the taller sees the other's face
    a little below the middle and the shorter a little above. No
    test of this site's checks it. Not seen by a person yet.
  - The camera's near limit here is 0.2 m (`src/00-core.js`). The
    template says to keep it at 0.1 m or less where the view can
    come close to a wall, which is for a small figure of a
    visitor's own; left alone, and to be looked at if avatars are
    ever turned on.
  - **A change of name or colour no longer turns the microphone
    off** (the shared code's; nothing here).
  - **Opening the site.** A site may now have a list of those kept
    out in place of its list of those let in, so that anyone else
    with a Google account may join in. **Nothing opens by itself**:
    it is two settings on the machine, after this update is there,
    and Giles's choice (he means to open it for a blog post).
    `docs/DEPLOY.md`, "Opening the site to everyone", has the
    lines, how to keep someone out, and what it means: strangers
    can chat and speak, the list is all the moderation there is,
    and the server's log then holds strangers' addresses, which are
    never to be pasted into a conversation. Whoever is turned away
    is told "That Google account may not join in here, so you are
    still watching."
  - Avatars are still off: nothing about that changed.
  `npm test` passed whole with all of this in. **The server and the
  page go together**: deploy it whole, with a restart.
  **Deployed, and the site is open** (30 December 2026). Giles ran
  the update; asked from outside, the public page was the build of
  this repository's head (`072911d`) byte for byte. He then ran the
  lines that open the site, here and at the Interstice (the file of
  those kept out "already existed from the previous deployments",
  and is shared), and the log showed that "both sites were started
  correctly" once it was asked after a pause. He was asked to sign
  in with an account never on the list, and to stand two devices
  facing each other; his answer: "Tests passed OK." From now on
  strangers may be here, and **the server's log holds their
  addresses: nothing from it is pasted into a conversation**.
  What he found in trying it is on the list, below: a figure's head
  does not show which way up or down its visitor is looking.
- **A link to the privacy page ends the row of buttons** (31
  December 2026, wwwad-core `0ff39b7`, by the template's
  `CHANGES.md` at its `80ed4d2`). Giles has a privacy page for all
  his World-wide WAD sites, https://wwwad.gpjt.dev/privacy.html,
  kept in a repository of its own that is not this one's to change.
  Its address is `privacy` where `src/85-visitors.js` calls
  `wwwadVisitors`; the shared code makes the link, "Privacy", last
  in the row at the foot of the page, for a watcher (beside "Sign in
  with Google") and for someone who has joined in (after Chat, the
  count of watchers and You). It opens in a tab of its own and the
  page it opens is not told where from. With no address there is no
  link. Only the page's side of core changed: the server is as it
  was. Looked at on a phone's width, 390 and 360 px, both ways, with
  a second page watching so that the count showed: the row is one
  line and ends at 291 px. No test of this site's checks it;
  `npm test` passed whole with it in. **Deployed and checked by
  Giles** (31 December 2026, commit `7dc0fdd`): "the privacy link is
  in the right place and goes to the right URL. Checked both signed
  in and as a watcher on both desktop and mobile."
  **That page says it lists everything the site keeps, logs, stores
  in a visitor's browser or sends to anyone** (read against this
  site and the shared code on 30 December 2026, twice, at Giles's
  asking). So a change here that alters any of that (a new host a
  file is fetched from, something more remembered in the browser,
  avatars turned on, a bot let in) is to be raised with him as a
  change to that page too; a move of the pins likewise, and
  `node_modules/wwwad-core/docs/PRIVACY.md` is core's own list to
  read against. Nothing in the place may say that anything is
  private that is not.
- **Tours: links that open the page at a view, for Giles to look at
  work as it is made** (1 January 2027, by the three newest entries
  of the template's `CHANGES.md` at its `c0e006f`; wwwad-core
  `47b8c79` and wwwad-walk `6ef3ccb`). "Showing the owner", below,
  is the way of working they are for, and is the point of this
  update: read it. What the site holds:
  - `src/82-tour.js`: the tours, and at its top all that a stop can
    hold. `?tour=moor.ring` after the address opens the page at that
    stop, alone (no connection for presence, chat or voice: the `url`
    line in `src/85-visitors.js`), with a bar to step between stops
    (`#tour` in `src/page.html`, in the look of a door's sign). The
    tour `moor` has two stops, for the tests: where a visitor
    arrives, and the ring two seconds before a stirring. The site
    took the means, not a tour of itself.
  - **A stop can set the wall clock** (`clock`), which the template's
    cannot: nearly all that happens here goes by it. `wallClockTo` in
    `src/90-player.js` puts it there and makes what builds up as it
    runs as it would be by then: the fog's parting (`fogSettle` in
    `src/50-sky.js`, which plays the easing through from the start
    of the turn) and the sound (`jumped` in `src/88-sound.js`: the
    drums' place on the tape is found afresh, and a stirring that a
    jump has left does not blow the ground as one that ended does).
    Nothing of how anything sounds was changed. Giles tried the
    ring's stop on a server here, over Tailscale, pressing its name
    with the sound on (1 January 2027): "Sound works well and
    restarts cleanly." A plain shot's `clock`, and
    `setClock`, do none of this, as before: the tests count on it.
  - `__dbg.view` takes `tour` (a stop by name), `after` (seconds
    later than the stop's own times) and `zoom`; `__dbg.time` is the
    page's own clock and `__dbg.zoom` the zoom. (`time`, because
    `clock` in these tests is the wall clock.)
  - **Whatever is sized from the camera's field of view takes its
    zoom too**: `viewHalf()` in `src/00-core.js`, used by the
    paper's shift, the wisps, the lanterns' glow and the bearing of
    the shape that paces. Use it, and not `camera.fov`, for anything
    new of the kind. The glow and the wisps were not in any picture
    taken with a zoom: that they come out right is read, not seen.
  - `test/tour.json` and `test/tour-phone.json`, run by
    `npm run test:tour`, which builds the page first (the template's
    advice; the other test commands still do not) and is the last
    part of `npm test`. They open the page at a real address and
    load it again. Their pictures, `shots/tour_*.jpg`, were looked
    at, at a desktop's shape and a phone's. `npm test` passed whole
    with the tours in (1 January 2027).
  - What the pins brought besides: the shot tool counts an error on
    the page's console as a problem (this site's shots printed none:
    `npm test` passed whole on the new pins before anything else was
    changed); a touch numbered below zero is a touch like any other
    (an iPhone fault, the walking library's); and the test tools
    take turns on a machine, so a test that finds another site's
    running prints whose it is waiting for (`WWWAD_TEST_LOCK=off`
    runs without waiting; allow for the wait in a time limit). Core
    also tips an avatar's head, which is nothing here while avatars
    are off.
  - **Nothing for the privacy page**: core's `docs/PRIVACY.md` is
    unchanged, and a tour stores nothing in the browser and connects
    to no server (it still fetches three.js, the fonts and the
    pictures, as the page always does).
  - The template's entry of 31 December 2026, "a figure's head tips
    with its visitor's view", was not taken with this and was taken
    later the same day: the next point.
  **Deployed** (1 January 2027, commit `057781f`): Giles ran the
  update ("Done."), and asked from outside, the public page was that
  build byte for byte.
- **A figure's head shows whether its visitor is looking up or
  down** (1 January 2027; `docs/REMAKE.md`, "Where they look", has
  what Giles decided in his words: read it before changing any of
  this). It was the first thing worked the new way: a trial in a
  tour, one stand-in figure and a slider, from which he chose how
  far a head tips. What the site holds:
  - `NECK` in `src/85-visitors.js`: thirty degrees up and fifty-four
    down, and no further. **The two numbers are his** ("There's
    something quite Hainmooresque about not wanting to look too far
    up"). The figure is two instanced meshes now, 'visitor bodies'
    and 'visitor heads', and `headAt` there turns the head about the
    neck.
  - **The page sends how far up or down its visitor looks** (the
    fifth number of `me`), which it did not. It is new in what this
    site sends to the server and on to the people nearby, so it was
    raised with him as a thing for his privacy page; he answered
    that his other sites already send it.
  - `?tour=gaze`: three stand-in figures at the two limits and
    level, from the side and from in front. A stop of a tour may
    stand figures (`people`, at the foot of `src/82-tour.js`), for
    work on how people are drawn: a tour is walked alone.
  - `npm run test:gaze` (`test/gaze.cjs`, the template's, reading
    this site's own meshes): two real pages against the real server.
    It is part of `npm test`, and like the rest does not build the
    page. `test/tour-gaze.json`, run by `test:tour`, checks the
    stand-ins. Their pictures were looked at, and `npm test` passed
    whole with all of this in.
  - **Deployed, and tried by Giles with two devices** (1 January
    2027, commit `f1a8d0e`; asked from outside, the public page was
    that build byte for byte): "Tested and that looks good!"
- **The barrow shuts a voice in, and nothing else on the moor does
  anything to one** (30 December 2026; `barrowBetween` in
  `src/89-voice.js`; `docs/REMAKE.md`, "The barrow and voices", has
  what Giles decided in his words, the rule, its numbers and what
  is not done: read it before changing any of this). Between
  someone in the passage or the chamber and someone who is not,
  nothing comes through the earth (his choice: silence), and what
  is heard has come by the mouth: unchanged where the mouth is open
  between the two, and otherwise quieter, duller and nearer the
  middle the more sharply the way round bends there, to nothing
  where that way is longer than a voice carries. The stones, the
  cairn and the fog do nothing to a voice, and that is his decision
  ("would lose the openness of the scene"): do not add them.
  `BARROW_VOICE` holds the numbers, which are places to start and
  **his to set by ear** (he has heard it as built and changed
  none: below). `VOICE_RADIUS`
  beside it must be the radius in `place.json`. **It keeps nothing
  private**: the voice is still sent to every page within the
  radius, and nothing in the place may say or suggest that the
  barrow keeps what is said in it from anyone. `npm run test:barrow`
  asks the rule about spots inside and out, and `npm run
  test:voice` tries four pairs with two real pages (`between` in
  `test/site.cjs`). **Deployed and tried by Giles** the same day
  (commit `3062143`; the public page was that build byte for byte):
  "That worked well!", to be noted as "done and working".
- **What Giles wants looked at next** is kept in one list:
  `docs/REMAKE.md`, "The list". Add to it when he names something
  for later, with his words; nothing on it is built before he has
  talked it through. One thing is on it (what the barrow does
  to a voice, and a head that shows where its visitor looks, were
  on it and are done: above). It is to pass
  on and not to build: sliders for
  a site's own sound under "Advanced" in the shared sound menu
  (23 December 2026). He was reminded of it once the template
  update of that day was in, and logged it for later
  ("there may be other stuff we should do first"): it is not passed
  on yet. Since then the template has written advice of its own on
  this (its entry of 26 December 2026, "sliders for the owner to
  balance a place's sounds"), which goes the other way: a temporary
  panel of the site's own, shown only when asked for, nothing
  remembered, and "Do not put your sliders into the shared menu".
  Told so, he kept it pending (30 December 2026): "I need to
  decide which direction I prefer." Asked again on 1 January 2027,
  with the template's way just used for the head's limits: "We can
  leave pending."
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
npm test            # check, then test:page, test:walk, test:pictures, test:fog, test:signs, test:sound, test:barrow, test:presence, test:portal, test:voice, test:gaze, test:tour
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

- **This is the only site kept from here.** Until 1 January 2027 one
  agent's session kept this site and the Interstice (a repository of
  its own, `/home/giles/Dev/interstice`). That day Giles had the
  session copied: the copy keeps the Interstice, and this one keeps
  Hainmoor. His words: "From now on you keep only Hainmoor: do not
  change anything in the Interstice's repository, and read it only
  when I ask." What follows from it:
  - Where these notes say "both sites" or "here and at the
    Interstice", that is the record of what was done up to then,
    and it stays. What has happened at the Interstice since is not
    known here: ask Giles, and do not go and look.
  - Each site's pins of the shared code are moved by its own agent
    from now on, so the two may come to differ.
  - What this place has from the Interstice is as it was read or
    copied then, and to bring any of it up to date needs that
    repository read, so ask him first: the list of dreams in the
    barrow's doors, and the palace's and Tallowwick's pictures in
    `static/pictures/`, which are copies of the Interstice's
    (`docs/REMAKE.md`, "The portals").
  - The Interstice's door to the moor asks for the place
    `interstice-gate`. To rename or move that place is a change to
    their site too: raise it with him.
  - The two lists of what is to come were kept together. This
    site's is `docs/REMAKE.md`, "The list", and speaks for Hainmoor
    only; the Interstice's agent keeps that site's.
- **Look at what you build.** A 3D scene cannot be reviewed by reading
  code. After any visual change, render pictures with `npm run shot` and
  view them. After any change to geometry or colliders, run
  `npm run test:walk`.
- **Make it easy for Giles to look too.** When he says to try
  something that can be seen, what comes back is links that open the
  page at views of it, and not a description of it. It is built in
  for good when he has looked and said it is right. "Showing the
  owner", below, has how.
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

## Showing the owner

Giles cannot review a place by reading what was built, any more than
an agent can by reading code. This is the way of working that has
served best in the sites made from the template (its `AGENTS.md`,
"Showing the owner", taken here on 1 January 2027 at his asking: "the
Vaporum agent and I have converged on a very rapid way to add stuff
and get it out the door"):

1. He says what he would like, or you suggest something and say
   briefly what you would do. Once he has said to try it, or to build
   what was his own idea, that is the go-ahead: do not ask twice.
   (What is on "The list" is still talked through with him first:
   this is what happens after the talking.)
2. **You build the least that shows it, look at it yourself, and send
   links** that open the page at views of it, with what you make of
   it.
3. He looks, usually on a phone, and says what he thinks. You change
   it and he loads the same links again, as often as it takes.
4. When he says it is right, it is finished properly (tests, notes)
   and it stays. Until then it is a trial. "That is right" is not
   "commit it": he asks for that separately ("Owner preferences").

The links are there to get the two of you standing in the same spot.
What is said there can go anywhere. If he starts on another idea
while looking at this one, he is doing what the views are for: go
with him, and do not hold him to the question you asked.

This is for whatever one visitor can see or hear. For sign-in,
deploying or a fix to a test, a test's result or a plain account is
the answer. For what visitors see and hear of each other (whether two
figures' eyes meet, how a voice carries, what the barrow does to
one), give him a short script for two devices: what to do on each, in
order, and what should then be seen or heard.

- **How he looks.** On his phone and on another machine, over
  Tailscale, which this machine is on too. Serve the working copy at
  this machine's Tailscale address and no wider (`README.md`,
  "Looking at work as it is made"; `tailscale ip -4` says what it
  is): `npm run serve -- --host ADDRESS`. **The address is his: do
  not write it in the repository**, nor the machine's name. Before a
  first link is sent, check that the server answers at it, with the
  page just built. He does not look in a browser on this machine,
  which cannot draw the place. If his device cannot reach this
  machine, send pictures (`npm run shot`) and say that a link would
  be better.
- **One question at a time, and the smallest thing that settles it.**
  One stone stood on the empty moor settles how tall the stones are,
  and the ring is then designed round a stone that is known to be
  right. A whole ring built first is expensive to think again about.
  Small is not rough: the one stone must be finished enough to judge
  what standing by it is like. (The ten trials of 20 and 21 December
  2026 were this, behind flags: `docs/REMAKE.md`, "Trials".)
- **Decide where he will stand as you decide what to build.** Ask
  from where the thing will be judged, and what must be in view
  together for that. It often changes what you build. Sometimes what
  is to be judged is going from one spot to another (in at the
  barrow's mouth, out from the ring into thick fog), and no view from
  one spot shows it: start him where the movement starts, and say
  what to do.
- **Choose the views that help him judge it.** A tour is a list in
  `src/82-tour.js` and a view is a row of it, a stop; the top of that
  file says all that a stop can hold. `?tour=moor.ring` after the
  page's address opens the page there, alone, with arrows to the
  tour's other stops. Every stop is there because it helps him judge
  something. Sometimes that is one stop. Do not make a tour because
  this file says to: a stone moved a little is one link to a stop
  that is there already, and a sentence. For a thing nobody can walk
  close to (the far house), a stop can bring the view nearer
  (`zoom`).
- **Nearly everything that happens here goes by the wall clock**, so
  that every visitor has it together: the stirring, the dreams in the
  doors, the far house, the lights, the tape. A stop sets that clock
  (`clock`), a second or two before the moment worth seeing: he sees
  it at once, and again by pressing the stop's name. What builds up
  as the clock runs is made as it would be by then (`wallClockTo` in
  `src/90-player.js`: the fog's parting, the drums' place on the
  tape). **If you make something else that builds up as the clock
  runs, add it there**, or a stop shows it wrongly the second time.
  The page's own clock (`t`) moves only the wind, the fog's drift and
  the breath in it.
- **Sound.** A tour makes no connection, so there are no voices in
  it, but the moor's own sound plays once the loudspeaker is pressed:
  a stop set before a stirring is the quick way for him to hear one.
  Nothing here can hear, so how anything sounds is his to judge, and
  the settled levels are not changed without his asking.
- **Let him try a choice with his own hands.** Where the question is
  which of two looks better, or how much of something is right (a
  colour, a size, a speed, how loud), a switch or a slider on the
  page, for a while, answers it faster than rounds of pictures. Show
  the number it is at, so that he can send it back. A setting in the
  address (`?tour=moor.ring&paint=off`) is kept from stop to stop, so
  two links can show the two ways. When the choice is made, write the
  number into the code and take the control out (`docs/REMAKE.md`,
  "The flags are gone", is the last time that was done).
- **Look at every stop yourself before you send it**, as he will see
  it: with the bar, and at a phone's shape as well as a desktop's.
  `npm run shot` does not build the page, so build first:

  ```
  npm run check
  npm run shot -- '{"w":390,"h":780,"address":"?tour=moor","shots":[{"out":"shots/try.jpg","tour":"moor.ring","after":30,"ui":1}]}'
  ```

  See that the thing is in the view at all, and not under the bar or
  lost in fog. Run the tests that bear on the change too
  (`npm run test:walk` after a change to what is solid). He should
  not be the first to find that a trial is broken.
- **Send the links, and say what you make of it.** He has a
  collaborator who has looked, and not only a builder. Say what
  changed and what did not, give each link whole with what to look
  for, and say what you think. If a choice is left, or you are unsure
  of something, say what. Like this (the address is made up):

  > The fog now takes twelve seconds to part in the ring, where it
  > took eight. Nothing else has changed.
  >
  > http://192.0.2.10:8767/?tour=moor.ring
  > From inside the ring, two seconds before the sleeper stirs. Press
  > the name to see it again.
  >
  > I think twelve is slow enough to be noticed coming. I am less
  > sure of the end, where it still shuts in eight: does that feel
  > abrupt to you now?

  Do not find a doubt to fill the space. Sometimes the whole message
  is one link and "I think we have it."
- **When he says something is wrong, keep everything that was
  right**: what he had agreed to, and the stop and the moment he
  looked from, so that he compares like with like. If he says where
  he stood when he saw a fault (`#position=on` after the address
  shows it), make that the first stop of what you send back.
- **Afterwards**, keep the tours that show something he agreed to,
  and say in `docs/REMAKE.md`, with the thing itself, which link
  shows it. Take out those of trials that were dropped. **A tour on
  the published site can be opened by anyone who has its address**:
  so no stop shows what a visitor is meant to find by walking (the
  cairn is in no menu, and in no tour).

Two tours are there. `moor` has two stops and is there for the tests
to step between (`npm run test:tour`): the site took the means to
show something, not a tour of itself. `gaze` shows what Giles agreed
for a figure's head (`docs/REMAKE.md`, "Where they look").

## Owner preferences

- Giles reviews design decisions. If a change contradicts the design
  note, stop and raise it; do not quietly redesign.
- Say what a claim rests on: read in the source, shown by a test,
  documented, or only plausible.
- Commit or push only when asked. Commit directly to `main`.
