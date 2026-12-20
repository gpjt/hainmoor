# Hainmoor, remade: the design

**A draft of 20 December 2026, and since then a first build.** Giles
answered its main questions that day and asked for it to be built
while he was away, with pictures sent when it was done. He saw the
pictures (stills: nothing moving, and not on a phone), called it "a
good start" and had it committed. It is
made from `docs/BRIEF.md`, which is agreed and is not repeated here:
read that first. `docs/DESIGN.md` is still the account of the place
as it is deployed, and nothing below is deployed.

Where a point rests on something read in the source, shown by a test
or seen in a picture, it says so; the rest is judgement.

## What was decided, and what is still asked

Agreed by Giles on 20 December 2026:

1. **The plan is the small one** (`docs/remake-plan.svg`, and "The
   plan" below): the middle stone, a low ring 7 m out, the tall
   stones 15 m out, a barrow to the east, and no going further than
   60 m. "Let's start small. If getting lost turns out to be
   valuable, we'll add it": a wider moor to be lost in is not built,
   and may come later.
2. **The sleeper stirs by the clock; the fog parts for whoever is
   still.** ("The fog".)
3. **The doors, and the list of dreams: every site there is.** The
   Interstice's gate is always there; the others are dreams. The
   list is taken from the Interstice's own (`src/60-portal.js`
   there, read on 20 December 2026): Amagasa Street, Nerathis, the
   Palazzo Lariano and Tallowwick.
4. **Lost in the mist**: a path that bends in thick fog, so that
   walking out brings a visitor round to the stones. No visitor is
   ever moved.
5. **It is built first and shown in pictures**, from chosen points,
   for him to say what is wrong. Of phones: "Historically we've had
   few problems with phone performance."

Still asked, and built as proposed or not built:

- **The safe place as a far light**, warm, low in the fog to the
  south-east, seen only in the parting. Not answered, and not built.
- **A portal keeps its label**, as the shared code draws it. Not
  answered; it is as the shared code draws it.
- **The sound is made in the page and comes late.** Not answered.
  All that is built is that the wind drops at a stirring.
- **The work is done on `main`**, and the public site stays as it was
  last deployed until the remade one is ready. Not answered in
  words; he had the first build committed and pushed to `main` on 20
  December 2026, and it is not deployed.

## The first build

Built on 20 December 2026, in one go at Giles's asking, where "The
order of the work" below had it in steps with a look between each.

- **There**: the land, the paths, the low ring and the middle stone,
  the tall stones, the gate, the barrow, the thorn, the pool, the
  forest that was; the fog, shut and parted, by the clock; the mist
  that turns a walker back; the five doors and arriving by them;
  other visitors, as stains with lanterns; three levels of drawing
  for slower machines.
- **Not there**: the far light; the worn head, the carving that
  becomes words, what people left, lights with nobody under them;
  any sound but the wind. The stones do have lines that branch,
  painted by the same shader as the rest of them.
- **Shown by the tests** (`npm test`, all passing on 20 December
  2026, in headless Chromium): the page starts with and without its
  library, its pictures and its server; every walking route in
  `test/walk.json`, written new for this plan; the stirring, the
  parting, the dreams by the clock, arriving, the door that is only
  there in the parting, and the mist turning a walker
  (`test/fog.json`, new); two browsers seeing each other; the three
  doors that can be tested at one clock time.
- **Seen in pictures** by the one who built it: every place named in
  "The plan", shut and parted, desktop and phone shapes, and the two
  cheaper levels of drawing.
- **Not known**: how fast it runs, and how it does on a phone.
  Giles has since looked at it moving in a browser of his own ("The
  fog moves", below); what he made of the paper as a visitor turns
  he has not said.

## The fog moves

Giles, having seen the stills: "let's have fog move. Right now the
scene is too static, but I think moving fog will bring it to life."
Built on 20 December 2026. He looked at it in the page itself: at
the first guess of the wind's speed it looked static to him, and
with the hook below he chose twice that ("enough movement to catch
the eye, not so much that it looks busy"). The speed is his choice;
the other numbers here are still first guesses.

- **The wind** is from the west and a little north, as the thorn is
  bent. It carries the fog at between 0.8 and 2.4 metres a second, in
  gusts, and the sound of the wind goes by the same gusts.
- **Banks.** The fog is thicker and thinner in banks some twenty-five
  metres across. A bank that passes between a visitor and a stone
  takes the stone; one that passes over a visitor closes the place
  in to a few metres. So the tall stones come and go.
- **Wisps.** In the banks are thin layers one above another, drawn
  out along the wind and going faster than the banks: they are seen
  as pale bands that cross the standing stones.
- **The mist on the ground** lies knee deep in tongues, also going
  with the wind, which take the grass and the feet of the stones as
  they pass.
- **The paper's grey wash** overhead goes over very slowly the same
  way. The glow and the veins of the parting do not move.
- **When the sleeper stirs the wind drops** to about a seventh, and
  the fog hangs: that is now one of the lesser signs, to the eye as
  well as the ear. The fog does not curl.
- **A hook for trying it**: `#wind=N` in the address makes the wind
  N times what it is (`#wind=4`, or with the clock
  `#clock=0&wind=4`), so that a speed can be found by eye.
- **For a visitor who has asked for less motion** the fog stands.
  (Shown once by hand in a browser set that way; no test keeps it.)
- **How it is drawn**: each surface's shader asks how much fog lies
  along the line from the eye, at four distances (2.5, 8, 16 and 30
  metres), where before it asked only at the surface. That is twelve
  more readings of the noise texture for every painted point, and
  two more for the ground mist. **What that costs a phone is not
  known.**
- **Shown by tests** (`test/fog.json`): the wind carries the fog, and
  at a stirring it all but stops. **Seen**: by Giles, moving, in his
  own browser. By the one who built it, only as sheets of stills
  from four films made of the software renderer's pictures at the
  first, slower speed: standing at the start, standing in the ring,
  a stirring and a parting from the middle stone, and a walk in.

What building it changed in the design is said where it belongs
below, each marked **as built**.

## The plan

`docs/remake-plan.svg`. North is up; the numbers are metres from the
middle stone. A visitor's own east is +x and south is +z, as now.

- **The middle stone**, flat, 2.3 m long, at the middle. It can be
  sat on: a visitor who stands on or beside it and stops is "still"
  ("The fog").
- **The low ring**: nine rounded stones 7 m out, between 0.75 and
  1.5 m high, with a gap to the south where the way in comes.
- **The tall stones**: twelve places 15 m out. Eight stand, between
  10 and 18 m high, three of those broken off at 5 to 8 m. Four are
  gone, and of two of them a stump is left. They are slabs, their
  broad faces to the middle. **As built**, two of the gaps are used:
  the path to the barrow goes out through the one to the east, past
  its stump, and the door in the parting stands in the one due north.
- **The gate**: two more tall stones 27 m to the south, 4 m apart,
  leaning together. The door to the Interstice is the space between
  ("The portals"). **As built, the gate stands beside the way in,
  5 m to its west, and the path goes past it.** The draft had the
  way in go between the stones: every visitor who followed the path
  would have walked into the Interstice.
- **The barrow**: a low mound to the east, its mouth 21.6 m from the
  middle and facing it, a passage 7 m long, a chamber 4.4 m long at
  the end. Smaller than the one there now, and the same idea. The
  mound can be walked over; its front cannot be stepped off.
- **The thorn**, bent by the wind, just outside the low ring to the
  west.
- **The pool**: a hollow with standing water, 26 m out to the
  north-west. It can be waded into.
- **The way in**: a faint path from where a visitor begins, 39 m
  south, past the gate to the gap in the low ring. **As built**, the
  gate is in view from the start, 13 m off and faint, with its
  drawing between the stones: the draft had nothing in view but the
  path. A second path goes from the ring to the barrow's mouth.
- **The green**: deepest inside the low ring, thinning to nothing by
  about 27 m, and again on the barrow's mound.
- **The forest that was**: all round, from about 27 m out, thickest
  to the north. It is there only when the fog parts. **As built, it
  is never reached**: it draws back from whoever walks toward it and
  is never nearer than 16 m. Trees that could be walked through had
  to be thinned away close to, and that could not be painted.
- **The edge**: from 42 m the fog thickens, and at 60 m the walking
  library is told to refuse any step further out, as it is now at
  86 m (`refuse`, read in `src/90-player.js`).
- **The far light** has no place on the plan. It is drawn at a fixed
  bearing, as the sky is.

## The fog

**Two things, and only one of them is shared.**

- **The stirring is the clock's.** Time is cut into turns of about
  three minutes. In each turn, from a seed made of the turn's number,
  the sleeper stirs once, for between 60 and 90 seconds, beginning at
  a moment the seed chooses. Every visitor's page works out the same
  stirring from its own clock, as the Interstice's sphere and chant
  are worked out, and no server knows of it. A visitor's clock may be
  some seconds out; nothing here needs better.
- **The parting is a visitor's own.** While the sleeper stirs, the
  fog parts for a visitor who is inside the low ring and has not
  moved for ten seconds. It takes about fifteen seconds to open and
  closes over eight when the stirring ends. Two people sitting on the
  stone see it together, because both are still at the same stirring.
  Somebody walking past the ring sees only the lesser signs.
- **As built, it closes slowly behind a visitor who walks out**: over
  eighteen seconds. The draft had it close "sooner and faster", and
  then the door in the parting could never have been reached: it is
  8 m beyond the ring, or 19 m if it is the pool. Eighteen seconds
  is enough at a walk for somebody who does not dawdle, and the door
  is there until the fog is about two thirds shut. **This is a
  change to what was agreed, and is Giles's to keep or not.**
- **The lesser signs** come to everybody on the moor at each
  stirring: the wind drops, the lanterns gutter, the sound shifts,
  the fog curls. (Built: the wind, which drops, so that the fog
  hangs, "The fog moves" above; and the lanterns. The fog does not
  yet curl, and there is no other sound.)
- **So nobody waits more than about three minutes**, and a visitor
  who sits down as a stirring begins has it at once. Nothing tells
  them to sit.
- **A hook for trying it**: `#clock=N` sets a visitor's own clock,
  as on the Interstice, so that a stirring can be had without the
  wait. With `#clock=0` the sleeper stirs from 24 seconds after the
  page opens until 104 (worked out in the page from `stirring`), which
  is time to walk to the middle stone and stand.

**Lost in the mist.** From 42 m out, a visitor's heading is bent a
little at each step, more the further out they are, until the stones
are in front of them again. Their position is never changed: the
server would take a jump for an impossible move (it is told the
fastest a visitor may go, in `place.json`). **As built**: only while
they walk, by the metre, so that running out is turned as surely as
walking; somebody standing and looking about is left alone; and not
at all for a visitor who has asked for less motion, whom the edge
stops instead. The walking library needed no change: it gives a site
the visitor's heading to read and to set (`P.yaw`, read in
`wwwad-walk.js`). A test walks straight out from 44 m, at a walk and
at a run, and is among the tall stones within forty seconds without
having reached the edge.

## The portals

- **The gate, to the Interstice, always.** The space between the two
  stones on the way in. The Interstice is a pen drawing on pale
  paper, and here the fog is the paper: so its door is a patch of
  fog with a drawing in it, the one place on the moor with a line.
  It is the same with the fog shut or parted. The place by it is
  `interstice-gate`, which that site's door asks for.
- **The barrow's far end, one dream at a time.** What the brief
  keeps of the place as it stands: a dark passage with another
  world's light at its end, spilling back along the stones. Which
  world it is changes by the clock, in turns of twenty minutes,
  chosen from the list by a seed made of the turn's number. It can
  be walked into at any time.
- **A third, only in the parting**: another from the list, chosen by
  the same seed and never the one in the barrow. Its threshold is
  its own: a drowned city would be the pool, looked down into; a
  street would be a gap between two of the tall stones, lit from
  beyond. With the fog shut it is not there and cannot be walked
  into.
- **The list** is every other site: Amagasa Street, Nerathis, the
  Palazzo Lariano and Tallowwick. **As built**, the dream in the
  parting stands in the gap to the north, whichever it is, unless it
  is Nerathis, which is in the pool.
- **Arriving.** A visitor who asks for a dream's gate
  (`amagasa-gate`, `nerathis-gate`, `palazzo-gate`,
  `tallowwick-gate`) is put in the barrow's chamber if that dream is
  in the barrow just now, and otherwise begins lost in the mist, as
  the brief has it. The page works that out from the clock before it
  places them.
- **Going.** Amagasa Street and Nerathis each have a place for
  somebody coming from the moor, and the moor asks for it. The
  palace and Tallowwick have none (their `place.json`, read on 20
  December 2026), so a visitor who walks into either dream begins
  where that site begins, and neither has a door back. Whether they
  should is theirs and Giles's.
- **`place.json` lists every place a visitor may be put**, whether
  or not its door is there just now, since the server uses that list
  to tell a menu jump from an impossible move.
- **The Places menu**, as built, has three: the moor (the start),
  the ring, and the barrow. The draft had the start and no more;
  the shared test of two browsers opens the menu's third entry (read
  in `wwwad-walk`'s `test/tools/presence.cjs`), and three is the
  fewest that passes it without changing that.
- **The views through the doors** stay pictures kept beside the
  page, drawn as stains in the fog. The place starts without them (a
  test). **As built**, the palace's and Tallowwick's pictures are
  copies of the Interstice's pictures of those sites
  (`static/pictures/` there), which it rendered from their scenes.
  Without its picture the barrow's doorway glows in the dream's
  colour, and the other doors show nothing and still lead where
  they lead.
- **The label.** The shared code shows a site's name and address as
  a visitor nears a door. It is kept: walking into an unnamed door to
  another site is a thing a visitor should be able to decline. If it
  is to look different here, that is a change to `wwwad-core`.

## How it is drawn

The study (`docs/study/look.html`) is the reference for every
picture, and the site is to match it standing still. What differs is
that the site moves, and runs on phones.

- **No lights and no stock materials.** Every surface has a shader of
  the site's own that writes paint: a colour, and in the fourth
  channel how much of the paper has come through.
- **Two passes where the study has three.** The study draws the
  scene a second time to learn where one thing ends and the next
  begins. The site keeps the depth of the first pass as a texture
  and reads edges from that. (Built, and the pictures show the dark
  edges the study has.)
- **The paper pass** does what the study's does: lets edges wander,
  softens what is far, darkens where a wash stops, and settles
  pigment in the paper's tooth.
- **All noise is read from a small texture**, not worked out with
  sines. The Interstice's notes say why: the sums come out
  differently on different graphics chips.
- **The paper stays still while the visitor moves.** That is the
  thing most likely to look wrong: the paper's grain is fixed to the
  screen, and the wandering of edges with it, so that turning may
  make edges swim. **As built**, the grain and the wander are carried
  with the direction looked in from the start. **Still not known
  until it is seen moving**: nobody has.
- **The parting is one number**, from 0 to 1, that every shader
  takes: the fog's thickness, the glow, the veins, and how much of
  the forest has come up.
- **Phones.** The paper pass is the cost. There are three levels,
  chosen by the resolution tuner the site has already, after it has
  made the picture as small as it may: all of it; fewer samples and
  no backruns; and none of it, the paint shown as it is. Pictures of
  each were looked at; the lowest is plainer and is still the place.
  If dropping a level gains nothing (a screen held to thirty frames
  a second, say), it is given back. **How often a real phone drops a
  level is not known.**
- **A visitor who has asked for less motion** gets the parting as a
  slow change of state with no curling fog and no flicker.

## The people

Other visitors are drawn by the site and placed by the shared code,
as now. A visitor is a cloaked figure, a dark stain like the stones,
with a lantern. The lantern is a warm bloom in the paper that is
fogged less than its bearer, so that it is seen first: the place as
it stands does this already. In a stirring every lantern gutters.
Names are drawn by the shared code and are cleaned by it. (Built;
seen in the pictures the two-browser test takes.)

## The rest of what is in it

Each of these is small, comes after the fog works, and is shown to
Giles as a picture before it is kept.

- **Carvings** on the middle stone and on two of the tall ones:
  lines that branch like roots, and one worn head with leaves. The
  one that becomes words does so after a visitor has stood close and
  looked at it for between one and two minutes, for a few seconds,
  with words written for this place.
- **What people left**: rags on the thorn, and small things at the
  foot of the middle stone.
- **Lights that are not visitors**: now and then, far off in the
  shut fog, a lantern with nobody under it.
- **The far light**, in the parting.

## The sound

Made in the page from oscillators and noise, as the wind is now, with
no recording. Shut: wind, and something low under it. At a stirring
the wind drops. In the parting it opens into something brighter, and
there are the sounds of a forest. Nobody who writes it can hear it,
so it is built last, with its numbers gathered where Giles can change
them from the address bar and say what is right.

## The order of the work

Each step ends with something Giles looks at, and nothing is deployed
to the public before the last. **Steps 1 to 5 were built together on
20 December 2026**, at his asking, and are to be looked at together;
6 and 7 are not begun.

1. **The look, walking.** The ground, the low ring and three tall
   stones in the real page, drawn as the study is, with the fog shut
   and parted by a hook. Seen moving on a desktop and **in the hand
   on a phone**. If it cannot be afforded there, the design changes
   before anything else is built.
2. **The land and the stones** to the plan, with what stops a walker
   and what does not; the places; `place.json`; the walking routes
   written again.
3. **The fog**: the stirring by the clock, the parting, the forest,
   the bending path.
4. **The portals**: the gate, the barrow, the one in the parting;
   arriving; the pictures.
5. **The people**: cloaks and lanterns in this hand.
6. **The rest**: carvings, what people left, the far light.
7. **The sound.**
8. **Finishing**: less motion; phones again; `docs/DESIGN.md`
   written again as the account of the place; the other sites'
   pictures of the moor remade; deployed.

## What changes outside this repository

- **Nothing in the protocol.**
- **Nothing in `wwwad-walk` or `wwwad-core`.**
- **The palace and Tallowwick**, if either is to have a door back to
  the moor ("The portals").
- **Each site that shows the moor through a door** needs its picture
  remade when this is deployed.
- **The Interstice's door** already asks for `interstice-gate`.
  (`docs/DESIGN.md` here still says it asks for "The moor"; that
  note is out of date.)

## What this rests on

`docs/BRIEF.md`; the study; Giles's answers of 20 December 2026; the
source as built that day, and its tests. Read for it: `wwwad-walk.js`
and the shared test tools in `node_modules`, the Interstice's
`src/60-portal.js`, and the other four sites' `place.json`. The
pictures were drawn by a software renderer in headless Chromium.
Moving, it has been seen only in films made of those pictures, and
never on a phone.
