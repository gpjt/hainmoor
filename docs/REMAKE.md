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
  south-east, seen only in the parting (until 22 December 2026:
  it is now seen between stirrings and never in the parting, "The
  far light", below). Giles asked for it on 21
  December 2026 ("Let's add on the far light"), and it is built
  ("The far light", below): as a house with a lit window, since a
  light alone he could not tell from a lantern. He has seen it in
  his own browser: "That is exactly right, I think."
- **A portal keeps its label**, as the shared code draws it. Not
  answered; it is as the shared code draws it.
- **The sound is made in the page and comes late.** Not answered.
  All that is built is that the wind drops at a stirring.
- **The work is done on `main`**, and the public site stays as it was
  last deployed until the remade one is ready. Not answered in
  words; he had the first build committed and pushed to `main` on 20
  December 2026. **Deployed on 21 December 2026**, at commit
  `b00dd71`, by Giles, once he had been through the trials: "All
  done -- looks great! And now I've seen the denizens, which look
  excellent." So the other visitors, drawn as stains with lanterns,
  have been seen by him with people in them and are as he wants.
  Asked from outside that day, the public page was that build byte
  for byte, and wwwad-core's `check` said `ok` for the pictures,
  sent by nginx.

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
- **A hook for trying it**: `#wind=N` in the address made the wind
  N times what it is (`#wind=4`, or with the clock
  `#clock=0&wind=4`), so that a speed could be found by eye. It was
  found, and the flag is gone since 23 December 2026: "The sound", "The flags are gone".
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
- **The thorn**, bent by the wind, outside the tall stones to the
  west, 18 m from the middle stone (17.7 m west, 2 m north). It was
  first built just outside the low ring; Giles stood where it is now
  on 21 December 2026 and said to put it there, "outside the circle".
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
  bearing, as the sky is: 166 degrees round from north by east,
  in the gap where the sixth of the tall stones is gone.

## Trials

Ten things that might make the place threatening were built on 20
and 21 December 2026, each behind a flag in the address, for Giles
to try in his own browser and keep or throw out. He went through all
ten. **Six are kept and are now on for every visitor; four are
dropped and their code is gone. The flags are gone too** (`#trials=1`,
`#breath=1` and the rest now do nothing; `#clock=N` and `#wind=N`
remained, and since 23 December 2026 only `#clock=N` does). None of the six is ever a shape of the sleeper, and none
can stop or hurt a visitor.

| What | When | Giles | Where it is told of |
|---|---|---|---|
| the fog is drawn in toward the middle stone and let out | at a stirring | **kept**, four times as deep as first built: "setting it to 4 gets about the right effect", confirmed 21 December | "The fog breathes" |
| a furrow in the fog keeps pace with a walker | at a stirring | **kept**: "That works. Let's keep it." | "Something keeps pace" |
| a dimming goes over the visitor's head, fast | once in a stirring | **kept**, in the form he asked for: "Yes, that's good. Unshelved and we'll keep it like that." | "Something goes over" |
| what people left: rags, white stones, a bowl | always | **kept**: "Left stuff confirmed OK." | "The others" |
| rags and lantern flames lean to the middle stone | at a stirring | **kept**: "Lean is good" | "The others" |
| a light in the fog that is not a visitor | once in five minutes | **kept**: "Lights are good, but too frequent", made rarer; then "The light setup is good" | "The light that is not a visitor" |
| the green spreads outward at a stirring | | **dropped**: "Let's pull the green option" | "The others" |
| carvings that are not as they were | | **dropped** | "The others" |
| a stone that is not on the plan | | **dropped** | "The others" |
| a carving that becomes words | | **dropped**, though it was his idea | "The others" |

**What the trying showed**, for whoever builds the next thing here:
of the first five he looked at, four could not be seen at all as
first built (the breath, the furrow, the dimming, the carvings), and
each had passed its test and been looked at in stills. Stills taken
by somebody who knows where to look, and tests of numbers, do not
show whether a thing is noticed. What did: taking the picture from
where a walker stands and looks, and measuring on the page as a
visitor has it how much the picture changes.

Shown by tests (`test/fog.json` for the breath, the furrow and the
dimming; `test/signs.json` for what was left, the leaning and the
light). The sections below are the record of each as it was tried:
where one says a thing shows "with `#pace=1`" or the like, that was
while it was a trial.

### The others

- **The green spreads** (`#green=1`): **dropped, and its code is
  gone.** While the sleeper stirred, the green round the ring went
  eleven metres further out into the straw over half a minute, and
  went back. Giles, 21 December 2026: "Let's pull the green option."
- **What people left** (`#left=1`). Rags tied in the thorn, sixteen
  of them, faded and two new; they move in the wind and hang when it
  drops. A line of fifteen white stones across the gap at the south
  of the ring, where the way in goes, two of them strayed. On the
  middle stone a shallow dark bowl, a bundle of twigs tied with red
  and a green sprig. Small heaps of stones at the feet of three of
  the tall stones. None of it stops a walker. Seen: the rags, the
  line and the stone's top; the heaps were not looked at.
  **Kept**: Giles looked on 20 December 2026, "Left stuff confirmed
  OK." On for everybody.
- **Leaning to the middle** (`#lean=1`). While the sleeper stirs,
  the rags lift toward the middle stone, against where the wind had
  them, and each visitor's lantern bloom is drawn a third of a metre
  that way. Without `#left=1` there are no rags, and alone on the
  moor there are no lanterns to see. Not for a visitor who has asked
  for less motion. Seen: the rags. The lanterns were not looked at.
  **Kept**: Giles looked on 21 December 2026, "Lean is good", and
  asked for the thorn to be moved outside the circle (done: "The
  plan", above).
- **Carvings that are not as they were** (`#carve=1`): **dropped,
  and its code is gone.** It moved the lines on a low stone a little
  whenever the stone had been seen and was then out of view. Giles,
  21 December 2026: "With carve=1 I don't see any carvings on any of
  the rocks. Indeed, I never have." He was right: all there is on
  the low stones are a few thin wandering lines that read as cracks.
  Cups with rings round them were then cut in the low stones so that
  there were carvings to see, and he looked at those: "Not a big
  fan. I think we drop those... The carvings on the stones look too
  much." So the rings are gone too, and the stones are as they were
  first built, with their thin lines. **No carvings are to be added
  without his asking.**
- **A stone that is not on the plan** (`#stone=1`): **dropped, and
  its code is gone.** With the fog shut, a dark standing stone was
  put down out past the tall ones, behind the visitor, and was
  nearer each time it had been seen and then lost to view; walked up
  to, it was gone. It was the nearest of the ten to "a shape in the
  mist". Giles, 21 December 2026: "Having thought about it, the
  stone is probably not going to work either."
- **The carving that becomes words** (`#words=1`): **dropped, and
  its code is gone.** It was Giles's idea and is in the brief
  (`docs/BRIEF.md`, "Carvings"); built, a visitor who looked at a
  low stone for a minute or two saw its lines become a few words for
  ten seconds. On 21 December 2026 he dropped it: "I think that the
  words appearing was the wrong direction, on reconsideration." So
  that point of the brief is withdrawn by him, and the place says
  nothing in words. The pieces that were drafted for it were never
  committed and are gone.

### The light that is not a visitor

`#lights=1`. The brief: "Some lights in the fog are not visitors."
**As it is now**, after Giles looked on 21 December 2026: "Lights
are good, but too frequent. I think they should only appear ~every 5
minutes."

- **When**: once in every five minutes, for fifty seconds: it comes
  over five seconds and goes over seven. The moment is worked out
  from the clock, so everybody on the moor has it at once. From
  `#clock=0` the first three begin 173, 406 and 628 seconds after
  the page opens (`#clock=165&lights=1` has one eight seconds in).
- **What**: one light, out past the tall stones about thirty metres
  from the middle stone, 0.95 m off the ground (a visitor's lantern
  hangs at 0.9 m), rising and falling 3.5 cm as a step would, going
  slowly about as somebody walking might, with nobody under it. A
  visitor's lantern gutters when the sleeper stirs; this does not.
- **Where**: at one of three haunts, and which is each visitor's
  own: the one most nearly in front of them when it comes, so that
  something this rare is not spent behind their back. The builder's
  guess, put to Giles: "The light setup is good."
- **Gone toward**, it draws back, away and further out, faster than
  a visitor can run (6.5 metres a second to their 5.6), so it is
  never come up with and leads them out to where the mist turns them
  round. Left alone, with nobody within twenty-four metres, it goes
  home at a walk.
- It is drawn with the lanterns' own bloom, made about twice as wide
  and nearly twice as strong, since there is no figure under it to
  catch the eye; and there is some green in its colour. For a
  visitor who has asked for less motion it stays where it is, but
  still draws back.
- **Shown by a test** (`test/trials.json`). **Seen** in stills, when
  there were three and they were always there: a soft yellow light
  in the mist at twenty-three metres and at thirteen. Giles has seen
  them moving, and that they are good. Not seen: one beside a real
  visitor's lantern.

### The fog breathes

One of nine ideas for making the place threatening that were put to
Giles on 20 December 2026; he asked for this one to be tried. Built
that day. A film of it on his phone did not show him enough to
judge, and he asked for it to be behind a flag, as the dimming
below is, until he has looked at them on a desktop: **it shows only
with `#breath=1` in the address**. Those that work
are then to be deployed and looked at full screen on a phone.

- **What it is**: while the sleeper stirs, the wind has dropped and
  the fog hangs. It is then drawn in toward the middle stone and let
  out again, as slowly as something very large breathes asleep: once
  in eleven seconds, in for five, held for one, out for five.
- **What is seen**: the fog and the mist on the ground slide toward
  the stone and back, most at twelve metres from it, where they come
  and go three and a half metres; and drawn in there is more fog
  about the stone, so that the ring goes into it and comes out again
  with each breath.
- **It goes by the clock**, so two visitors see it together, and it
  comes to everybody on the moor: it is one of the lesser signs, and
  plainest to somebody who is not in the parting, where the fog is
  thin.
- **Not for a visitor who has asked for less motion.**
- **Shown by a test** (`test/fog.json`): off unless asked for; and
  asked for, none while the sleeper sleeps, and in and out once in
  eleven seconds while it stirs. **Seen**
  as a sheet of stills from one film, from just outside the low
  ring: the stones of the ring fade and come back with each breath.
  Whether the fog is seen to go in and out, and not only to thicken
  and thin, cannot be told from stills.
- **Every number is a first guess.** The sound does not breathe:
  the wind's sound only drops, as before. (Since 21 December 2026
  the warning has a breath of its own, which is not this one: "The
  sound".)

**As first built it is too faint.** Giles looked on 20 December 2026
(`#breath=1&clock=0`) and saw no breath the first time and something
"very subtle" the second. Measured on the page as he had it, from
where a visitor arrives: half a breath changed the picture only a
little more than the fog's own leftover drift did. So the number in
the address now sets how deep the breath is, as `#wind=N` did for the
wind: `#breath=3` is three times the first guess (at most 6). In
stills at 3, from twelve metres south of the middle stone, the ring
is nearly clear with the breath let out and the tall stones are lost
with it drawn in. **His choice is 4**: "setting it to 4 gets about
the right effect." On 21 December he confirmed it ("confirm the
breath=4"), and 4 is built in: `BREATH_DEEP` in `src/50-sky.js`.

### Something keeps pace

From the brief ("something keeping pace just beyond the light"), and
the next of the ideas put to Giles on 20 December 2026; he asked for
it behind a flag, to be judged on a desktop with the other two.
**It shows only with `#pace=1` in the address.**

- **What it is**: while the sleeper stirs, something goes beside a
  visitor who walks: ahead of them and to one side, about ten
  metres off, some two thirds of the way from the middle of their
  picture to its side, on a wide screen or an upright phone. It is
  never seen. What
  is seen is a furrow in the fog and in the mist on the ground,
  along the way it has just gone: parted in the middle, heaped pale
  to either side, ragged, a couple of metres wide and some six long,
  closing over about five seconds.
- **How it goes**: as the visitor goes. If they turn toward it, it
  gives way and comes round to their side again. When they stop it
  goes on for a moment (0.9 s) and stops, and the furrow closes.
  After a long stop it may take the other side. Come within a few
  metres, it is not there.
- **It is a visitor's own**: two visitors do not see each other's.
- **Not for a visitor who has asked for less motion.**
- **Shown by a test** (`test/fog.json`): off unless asked for; and
  asked for, that it keeps its distance, stops a moment after the
  visitor, and closes. **Seen** in one pair of stills, the same
  moment with it and without: a pale band across the ground at the
  left of the picture, with a darker line in it, and nothing where
  it is switched off (those stills were taken turned toward it, and
  are superseded: see the last point). Whether it is noticed moving, and whether it
  reads as something keeping pace, cannot be told from stills.
- **What it costs**: with the flag, five more sums for each of the
  six places a painted point asks about the fog. Without it,
  nothing but one comparison.
- **Every number is a first guess.**
- **As first built it could not be seen**, and Giles said so on
  20 December 2026 (`#pace=1&clock=0`). Two causes, both found by
  taking the picture a walker has, where the first stills were taken
  turned toward it. It was six metres ahead and five aside, which is
  just past the side of a desktop's picture and well past a phone's.
  And the ground within nine metres of a visitor has almost no fog
  on it to part, while further off the thick of the fog was not
  parted at all. Now it is placed by the width of the picture, and
  where it has gone the ground is bare of fog however thick the fog
  hangs. Seen in stills from a walker's eye, walking north at a
  stirring: a strip of bare brown ground in the pale fog, ahead and
  to the left, and nothing with it off. Not seen moving. It also now
  goes faster than a visitor runs (7 metres a second), where before
  a runner left it behind.
- **Kept.** Giles saw it so on 20 December 2026: "That works. Let's
  keep it." It is on for everybody.

### Something goes over (was "Something passes over")

**As it is now**, at Giles's asking on 20 December 2026, when the
slow circling described below could not be seen at all: "I think we
should try making it much faster. The impact we want to get is of
something swooping fast over the viewer's head. So just once,
lasting less than a second."

- **What it is**: once in each stirring, the same formless dimming,
  now going fast and straight. It begins 25 m behind the visitor,
  goes over their head and on the way they are looking (up to 26
  degrees to one side), and is gone into the fog 42 m ahead: 75
  metres a second, so nine tenths of a second in all and about a
  quarter of a second overhead. It is more than twice as deep as the
  circling was, since it has so little time to be noticed in.
- **When**: at one moment in each stirring, at least twelve seconds
  from either end of it, worked out from the clock as the stirring
  is; so everybody on the moor has it at the same moment, each over
  their own head. From `#clock=0` the first is 66 seconds after the
  page opens. A page that is not being drawn at that moment misses
  it.
- **Not for a visitor who has asked for less motion.**
- **Shown by a test** (`test/fog.json`): off unless asked for;
  nothing before its moment; at its moment it goes over the visitor,
  deep, in under a second; it does not come again in that stirring;
  and the moment is always inside a stirring. **Seen** as six stills
  through one pass, from a walker's eye: the ground at the visitor's
  feet goes dark, the dark runs away ahead and greys the fog and the
  stones it crosses, and it is gone. In the last still there is a
  soft grey patch in the fog ahead, between two tall stones, as it
  fades: the nearest it comes to being a thing. Not seen moving.
- **Every number is a first guess.**
- **Kept, and no longer shelved.** Giles saw it so on 20 December
  2026: "Yes, that's good. Unshelved and we'll keep it like that."
  It is on for everybody.

What follows is the first form, the slow circling, kept as the
record of what was tried. Its code is gone.


Giles's idea, 20 December 2026: "a circling flying predator is
inherently unnerving. So perhaps a moving shadow, as if cast by a
large bird or dragon or something overhead?" The brief's first rule
is that it is never seen, "not a shape, not a shadow in the mist",
and that was put to him. What he agreed: "a formless dimming that
passes over", "definitely not something clear". Built as a trial
the same day, and two films of it sent to him. **He then shelved
it** ("let's shelve that for a bit"), without saying what he made of
it. It is in the source and switched off: it shows only with
`#shade=1` in the address (with the clock, `#clock=0&shade=1`).
What follows is the trial as it was built.

- **What it is**: while the sleeper stirs, a patch some eighteen
  metres across where the day is taken out of the ground, of
  whatever stands, and of the fog between. It has no edge and no
  outline, and its extent wavers. Nothing says what casts it, and
  everything else in the place points under the hill.
- **Nothing is lit**, here or anywhere in the place: the dimming is
  painted by the same shaders as the rest, and the lanterns and the
  dreams in the doors are not dimmed.
- **How it moves**: round and round, once in about twenty seconds,
  wide and then close (from 26 m out to 2 m, over about fifty
  seconds), and slowest when it is closest. It goes by the clock, so
  two visitors see it turn together. What it goes round is a spot
  half way between the middle stone and the visitor, which follows
  them slowly: so sooner or later it is over them.
- **When** (if it is switched on): only while the sleeper stirs.
  Not at all for a visitor who has asked for less motion.
- **Shown by a test** (`test/fog.json`): off unless asked for; and
  asked for, none while the sleeper sleeps; while it stirs, within a minute it is within five metres
  of a visitor by the middle stone. **Seen**, as sheets of stills
  from two films: in shut fog it is plain, as the light going from
  the ground and the stones and coming back; with the fog parted it
  is faint. Whether it reads as something passing over, and not as
  the weather, is for Giles to say from the films.
- **Every number is a first guess**: its size, how deep it is, how
  fast it turns, and that it comes only at a stirring.

**Looked at again, and too faint to see.** On 20 December 2026 Giles
tried it on the page (`#shade=1&clock=0`) and saw nothing. It was
there: measured on the page as he had it, the lower half of the
picture went darker by up to a twelfth, over five to eight seconds,
three times in three quarters of a minute. That is a change too slow
and too slight for an eye to catch without something beside it to
compare. So the number in the address now sets how deep it is, as
for the breath: `#shade=3` is three times the first guess (at most
4). Seen in stills at 2 and 3, over the visitor and ahead of them:
plainly darker than at 1. Not seen moving. It is still shelved until
he says otherwise.

## The fog

**Two things, and only one of them is shared.**

- **The stirring is the clock's.** Time is cut into turns of about
  three minutes. In each turn, from a seed made of the turn's number,
  the sleeper stirs once, for between 60 and 90 seconds, beginning at
  a moment the seed chooses. Every visitor's page works out the same
  stirring from its own clock, as the Interstice's sphere and chant
  are worked out, and no server knows of it. A visitor's clock may be
  some seconds out; nothing here needs better.
- **The parting is of the ring** (since 22 December 2026: "The
  clearing", under "The sound", has how it came about). While the
  sleeper stirs, the fog is parted for whoever is inside the low
  ring, moving or not; it thins from the tall stones in; and from
  further out there is thick fog with a warm light in it where the
  ring is. It opens over eight seconds and closes over eight when
  the stirring ends. Two people at one spot see the same.
  (As first built it was a visitor's own: it came to somebody inside
  the low ring who had not moved for ten seconds, took fifteen
  seconds to open, and somebody walking past the ring saw only the
  lesser signs.)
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

**Under the mound there is no fog, and from in there the moor is
still in fog.** As first built the fog's thickness was one number for
the whole picture, and it was turned down by five sixths whenever
the eye was in the barrow: so a visitor in the chamber, looking out
of the passage, saw the moor with almost no fog on it. Giles found
this on the deployed place on 21 December 2026, and guessed the
cause. Now the fog is reckoned along each line of sight, leaving out
whatever part of it is inside the passage and chamber (`way()` in
`src/10-paint.js`; the hollow is a box, `uHollowA` and `uHollowB`).
Looking out, the fog begins at the doorway; looking in from the
moor, it ends there. Seen in stills from the chamber, from the
passage, from outside and looking in. Shown by a test
(`test/fog.json`) that reads the picture: from the chamber, a stone
outside is pale with fog and the chamber's wall is dark. The test
fails on the code as it was.

**The far light.** The one kindly thing (`docs/BRIEF.md`, "A safe
place that cannot be reached"): a lit window a long way off. **Since
22 December 2026 it is the builders', and is seen between stirrings
and not in them** ("Whose it is, and when", at the end of this part:
read that first, since much of what follows was written when it
showed in the parting). Built on
21 December 2026 at Giles's asking, and changed three times that day
by what he saw. Of the last, in his own browser: "That is exactly
right, I think", and he had it committed and deployed (commit
`df8d0ec`): "That looks exactly right on prod too."

- **It is a house, because a light alone is a lantern.** It was
  first built as a small warm light with a glow round it. Giles, of
  the stills: "it's not distinguishable from a yellow lantern. And
  I'm not sure that tweaking the colour would help. Visitors will not
  know the specific set of colours we use". So what tells it from a
  lantern is its shape. Of three studies (a gabled house with one
  window; a long low house with a window and an open door; the first
  with smoke from its chimney) he chose the third: "Let's try 3".
- **The window is not painted as the rest is.** Of the study: "the
  light is wrong, because it fits the current aesthetic so it's not
  clearly out of place. Maybe a bit hotter, candlelight rather than
  firelighters?" And, having seen a candle yellow in his own
  browser: "I think it can be even hotter yet." So it is close to
  white, with only a little yellow in it, where the study had a flat
  orange; it is sharp where everything else far off is let run (the
  sky's shader gives it less paper: `src/50-sky.js`); its light
  falls warm on the wall round it; and it is never quite steady.
- **Outlines showing through the fog.** In his browser, as he ran
  toward the house, "essentially four black squares appeared and
  expanded then disappeared". That was not made to happen here, in
  four tries (the tests' browser at three sizes, and system Chrome
  drawing through Mesa). What found it was his own guess: "it might
  be a case of outlines showing through the fog", because he had
  just seen part of the outline of the barrow's doorway from across
  the ring when the barrow itself could not be seen. That was made
  to happen here at once, and it is in the deployed place too.
  - **The cause, read in the source and shown by drawing the
    doorway with and without the paper.** The paper pass draws a
    dark edge where one thing ends and the next begins, and holds it
    back only where the paint says a place is mostly paper. The
    dream in the barrow said it was 40% paper however much fog lay
    on it, so its edge was drawn when nothing else of the barrow
    was. The far window said it was 10% paper, to stay sharp: so the
    edge of any tree the fog had taken in front of it was drawn
    across the panes. One such line through the window was seen in a
    still.
  - **What was done.** The dream in the barrow goes to paper as the
    fog takes it (`src/75-portals.js`). The trees that were are not
    drawn in front of the house (`farClear` in `src/10-paint.js`).
    No edge is drawn on the sky, which the window is part of
    (`paperMaterial`): an edge is the nearer thing's, and is still
    drawn on it. The barrow's lining takes the fog sooner and has
    the mist that lies on the ground, as its stones have.
  - **Seen in stills**: the doorway from 30, 24, 18 and 13 m with no
    stray line, and the window from the standpoint that had the
    line, without it. The black squares themselves were never seen
    here; he looked again after the change and said of the whole
    "That is exactly right, I think".
  - Also put right, with no evidence that it mattered: the house's
    edges were written with `smoothstep`'s first edge the greater,
    which GLSL leaves undefined.
- **Where**: at a bearing and a height, not at a place (`FAR` in
  `src/10-paint.js`): 166 degrees round from north, its foot two
  degrees above the level, in the gap where a tall stone is gone.
  Nobody comes nearer to it by walking, and a tall stone can stand in
  front of it. It is about five and a half degrees wide: some 55
  pixels on a desktop and 45 across a phone held upright, where the
  window is a few pixels and its bars cannot be made out. Of its
  size in his browser: "it was a decent size".
- **When**: as first built, only in the parting: it came with the
  square of how far the fog had parted. Not since 22 December 2026:
  "Whose it is, and when", below.
- **How it is painted** (`farLight` in `src/10-paint.js`): the house
  is a pale grey wash, as the trees that were are, with its foot in
  the mist. It is in `paper()`, the colour that whatever the fog
  takes goes to, so a tree wholly taken by the fog in front of it
  does not cut a piece out of it. The ground takes `bare()`, the
  paper without the house: it borrows the colour of the sky's edge at
  its bearing, and the first build's glow showed on it in blocks
  between the trees. (Found by looking closely at a still.)
- **For a visitor who has asked for less motion** the candle is
  steady and the smoke stands: both go by `uTime`, which stands.
- **Seen in stills**: from the middle stone, wide and close, parted,
  half parted and shut, and in a phone's shape.
- **Shown by a test** (`test/fog.json`): looking closely, a pane of
  the window is much brighter than the wall beside it with the fog
  parted, there is neither with it shut, and it is the same from
  three metres nearer.
- **A thing to know**: a house with a chimney and a window of four
  panes is plainly much later than the stones. The brief asks for
  nothing of the modern world, and names "a lit window" itself.

**Whose it is, and when** (22 December 2026). Giles: "The 'safe
haven' that appears during stirrings, I think, is actually a message
from those who are trying to protect you from the sleepers. The
carnyxes ... are trying to drive you away, the warm farmhouse is
trying to draw you away. Therefore it should *not* be visible during
stirrings. Instead, it should be visible at random intervals during
the period between stirrings. That will also stop it from competing
with the circle to draw people away." So the builders have a stick
and a carrot, and the two lights (the gold stain where the ring is,
the hot sharp window) take turns and pull opposite ways. **Built the
same day. He saw stills, then watched it in his own browser on a
server here: "That works well!", and had it committed.** He said
nothing of how often or how long it shows, which is as below.

- **By the clock, the same for everybody** (his answer: "Yes, I
  think so"), and "random (but the same for everyone), but about
  once every 3 minutes, for 1 minute". As built (`glimpse` and
  `housing` in `src/50-sky.js`): once in each gap between one
  stirring and the next the fog opens on the house, at a moment in
  the gap that a seed made of the turn's number chooses. It keeps
  twelve seconds clear of the end of a stirring, while the parting
  shuts, and six of the next. It opens over nine seconds and closes
  over twelve.
- **It cannot always be a minute.** The gaps are as the stirrings
  fall: from sixteen seconds to nearly four minutes. Where there is
  room the glimpse is a minute; where there is not it is as long as
  there is room for; and where there is not room for twenty-five
  seconds there is none. Reckoned over twenty thousand turns: 95 in
  100 gaps have a glimpse and 75 in 100 a whole minute; they last 57
  seconds taking one with another; and there is one every 189
  seconds. **That is the nearest to his words that the stirrings
  allow without moving them, and is his to change.** With `#clock=0`
  the sleeper stirs from 24 to 104 seconds and the house is seen
  from 138 to 198.
- **Never in the parting**, whatever is held: the house is taken out
  by as much as the fog is parted. So in the parting the gap to the
  south where a tall stone is gone has only the trees that were in
  it. Asked whether that is all right: "Yes, I think that is OK.
  I'll have to eyeball it to be sure."
- **Walking toward it still ends in the mist turning the walker
  back to the stones**, so the builders call a visitor away and
  their own fog returns them, as is already so of the horns. Asked:
  "Yes, that's right."
- **It has land to stand on.** With the fog shut there is nothing
  round it, and the house alone hung in the air. So it stands on a
  low rise a long way off (`farLand` in `src/10-paint.js`): a pale
  wash with a long back, lower to either side, its foot in the mist,
  seen only where the fog has opened and fading out to either side
  of the house's bearing. That fading is all the shape the opening
  has.
- **The fog between is never still**: wisps go across the house and
  the rise with the wind and take more or less of them; the window's
  light comes through better than the wall does. For a visitor who
  has asked for less motion they stand.
- **Whatever stands nearer hides it** (`gone` in `src/10-paint.js`).
  Until now everything went to `paper()` as the fog took it, house
  and all, which in the thin fog of the parting was right. In shut
  fog it was not: a tall stone ten metres off, half taken, had the
  window showing through it, and with that put right the window
  still showed at the stone's foot, where the mist lies. Now a thing
  lets the house show only if it is more than some thirty metres off
  and the fog has wholly taken it, which in shut fog is anything
  that far. Seen in a still from north-west of the ring, where a
  tall stone stands in the way: the stone is whole and the house is
  behind it.
- **Tried and taken out: a rift.** What was proposed to him was that
  the fog should thin along the way to the house. Built so, it made
  no difference that could be seen on the ground (two stills, with
  and without, could not be told apart), and it left a dark smudge
  on any stone that stood in it. The rise and the wisps do what it
  was for.
- **The trees that were no longer need keeping out of its way**
  (`farClear`, gone): they are drawn only in the parting, and the
  house is never there then.
- **Seen in stills**: from the middle stone wide, close and in a
  phone's shape; a quarter, six tenths and wholly come; from thirty
  metres east in the open; from the north-west with a stone before
  it; and the parting with the house held, where it is not.
  Moving, it has been seen only by Giles, in his browser ("That
  works well!"); nothing here has seen the wisps cross it.
- **Shown by a test** (`test/fog.json`): a pane of the window is
  much brighter than the wall beside it when the fog has opened on
  the house, with the fog shut; there is neither otherwise, nor in
  the parting; it is the same from three metres nearer. And of the
  clock: a glimpse in the gap after a stirring, never during one in
  two thousand turns, never under twenty-five seconds; and with
  nothing held the page's own fog opens on the house at its moment
  and not in a stirring.
- **For a picture**: `house` in `__dbg.view` holds how far the fog
  has opened on it (0 to 1; `null` lets it go by the clock).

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

### Where they look

A figure's head tips about its neck as far as its visitor looks up
or down, so that people can read each other's gaze. Giles found the
lack of it on 30 December 2026, trying the eye heights with two
devices: "in neither of our sites does the pitch of someone's gaze
alter how their head looks". Built on 1 January 2027.

- **How far.** Up to thirty degrees up and fifty-four down, and no
  further, however far the visitor looks (`NECK` in
  `src/85-visitors.js`). Those are his, chosen from a trial that
  stood one figure in a tour with a slider for its head, which went
  to eighty degrees either way: "I think we can go up to 54 down, 30
  up. There's something quite Hainmooresque about not wanting to
  look too far up." **Do not change them without his asking.** (The
  site template's limit is thirty-four each way. By sixty down the
  head has slid forward off the shoulders.)
- **How it is drawn.** The figure was one shape and is now two: the
  body, and the head (the hood, its peak and what shows of the
  face), which turns about the neck at a metre and a half. The neck
  of the hood stays with the body, so no gap opens. From the side it
  is the peak that tells, swinging down behind as the head tips up
  and lifting as it tips down; from in front, the face rising or
  sinking and the peak showing over the top. At eight metres in the
  fog it barely reads, which he was told and let stand. The view
  itself is from `EYES` whichever way the head tips.
- **The page sends the look**, as it did not: the fifth number of
  `me` where `src/85-visitors.js` calls `wwwadVisitors`. So the
  server, and through it the people nearby, are now told how far up
  or down a visitor here looks, as they were already told where they
  stand and which way they face. That bears on his privacy page,
  which was raised with him; his answer: "All of the other sites
  already handle gaze pitch, I think, apart from the Interstice...?"
  So this site now sends what his other sites send. (The page itself
  was not read again for this: it is his.)
- **Seeing it.** `?tour=gaze` after the page's address: three
  stand-in figures, looking up as far as a head goes, level, and
  down as far as it goes, from the side and from in front
  (`src/82-tour.js`; a tour is walked alone, so they are nobody).
  `npm run test:gaze` is two real pages against the real server: one
  visitor looks up and down, and the other's page must be told and
  must tip her head as far and no further, about a neck that stays
  put. It leaves `shots/gaze_*.jpg`. What shows that it reads
  between visitors is two devices on the deployed site, joined in,
  facing each other a few metres apart: one looks up at the sky and
  down at the ground, and the other watches the head. **Giles did
  that on 1 January 2027**, with commit `f1a8d0e` deployed: "Tested
  and that looks good!"

### The names

How the names over people's heads and what they say look, since 22
December 2026. Giles, the day before: "The ID tags above denizens'
heads don't fit in with our aesthetic". Asked what it was about
them: "Yes, it's the pill's look." (Not, then, that names show
through fog and stone, which is the shared code's and stands.) The
shared code places each name and gives it a look of its own, a dark
pill with a border in the visitor's colour; this site's stylesheet
overrides the look (`src/page.html`, the rules for `.wwwad-tag`).

What he was shown, as stills of trial styles laid over the page, and
what he said:

- Three directions first (lettering only with a dot of colour; a
  soft stain of paper; a quieter pill), each in the lantern's own
  colour at his asking: "I think it would also be good if we could
  soften the colours; I think you've already done that in that the
  lanterns that people carry are a softer version of their chosen
  colour, so perhaps it could match those?" Of the three: "I like
  using the font from the title, that's much more in keeping than
  the sans. However, might it be possible to put the names inside
  roughly-drawn boxes using the colour that matches the lantern?",
  with a picture of hand-drawn frames to go by (boxes of separate
  pen strokes that cross at the corners, one side gone over twice).
- The boxes, with a thin wash of paper inside (without it a small
  name over a dark hood or stone cannot be read): "A is good. Can we
  have less overlap at the corners, and maybe make the verticals
  slant slightly? For each bubble, they would slant the same way,
  but different bubble would slant differently. Not too much,
  between 0 and 10 degrees. I think that would make it more hand
  drawn".
- Built leaning either way, up to 10 degrees. He agreed that 10 was
  too much and that 6 looked right, and: "Let's set the max to 7
  degrees, and also have them only slant in the direction that
  Ada's does (but by random amounts 0-7) -- having them slant in
  different directions is a bit confusing." (Ada's: the top to the
  right.)
- What is said was first made a torn scrap of paper with a faint
  line round it, which was not what he meant: "No outlines, and blur
  the edges, but keep the roughness of the edges. The idea is that
  it's a part of the watercolour that was never painted on."
- Of the whole: "I think this is a good starting point. I suspect
  I'll have more thoughts after trying it, though." He had it built
  in and committed on that, having seen stills only.
- Deployed by him the same day (commit `5220b91`: asked from
  outside, the public page was that build byte for byte), and then:
  "That looks great! I think we can treat this as done for now." So
  it is kept, and closed on the list. What he looked at it with (a
  phone, which browser, other people there or not) he did not say.

What is built:

- **A name** is the title's lettering (`--display`) in ink, with a
  pale halo, in a box of four strokes in the lantern's colour. The
  strokes run about two pixels past the corners at a name's own
  size, the right-hand one is drawn twice, the top and bottom are a
  hair out of true with the sides, and a thin wash of paper lies
  inside. They are two layers under the name (its `::before` and
  `::after`), drawn as plain bars and roughened by a filter
  (`#rough`, at the foot of `src/page.html`), so every box is
  roughened alike.
- **The lean.** Both layers are skewed by `--lean`, so the uprights
  lean and the lettering does not: 0 to 7 whole degrees, always the
  same way. `dress` in `src/85-visitors.js` sets it on a visitor's
  name from the number the shared code gives them for their stay, so
  it is theirs while they stay and may differ the next time, as
  their height does.
- **The colour** (`--soft`) is the lantern's, by the sum that paints
  the lantern in `src/85-visitors.js`: 65% of the visitor's colour
  and 35% of a warm white, mixed as light. If that sum changes
  there, change it here. It needs a browser that can do arithmetic
  on a colour's parts; one that cannot gets a plainer mix of the
  two, and one older still the visitor's colour as it is.
- **What is said** is a patch of paper under the words, with no
  outline: uneven corners, an edge roughened by a second filter
  (`#torn`) and then blurred. In the fog it is only a little paler
  than what is round it; in the parting it shows plainly. The
  lettering is the page's sans, as it was: he was shown it in the
  title's lettering too and has not said which.
- A program's "BOT" mark sits inside the box, as the shared code
  makes it.

What it rests on, and what is not known:

- Seen in stills of the built page: fog shut, the parting, close, a
  phone's shape, and without the web fonts (the names fall back to
  another serif). The stills were made by a script of mine that
  draws seven people and their names without a server, placing the
  names by the shared code's own sum; it is not in the repository.
  The two-browser tests' pictures show real ones.
- `dress` reaches the name through `v.el`, which the shared code
  hands over but does not document. If it is ever not there, the
  boxes lean four degrees, all alike.
- Only the tests' Chromium has drawn this. Whether Safari and
  Firefox roughen the lines and the patch as it does is not known;
  where a browser does not, the boxes are straight-edged and the
  patch smooth. What the filters cost a phone with many people in
  view has not been measured. (On Giles's own phone, "a high end
  one", they "perform fine": 23 December 2026, in "The sound", where
  his words are. A lesser phone is not known.)
- Not changed, because they are the shared code's: names are drawn
  over the picture, so they show through fog and stone out to 45 m,
  where no figure can be seen; and two people standing close have
  names that lie across each other.

## The rest of what is in it

Each of these is small, comes after the fog works, and is shown to
Giles as a picture before it is kept.

- (**Withdrawn by Giles on 21 December 2026**: no carvings are to
  be added and nothing is to become words. "Trials", above, says
  why. What was planned:) **Carvings** on the middle stone and on two of the tall ones:
  lines that branch like roots, and one worn head with leaves. The
  one that becomes words does so after a visitor has stood close and
  looked at it for between one and two minutes, for a few seconds,
  with words written for this place.
- **What people left**: rags on the thorn, and small things at the
  foot of the middle stone.
- **Lights that are not visitors**: now and then, far off in the
  shut fog, a lantern with nobody under it.
- **The far light**, between stirrings (in the parting, until 22 December 2026).
- **The cairn**, out to the north-west (22 December 2026): below.

## The cairn

The one more thing to be found, which was the last item on the list:
"I think we need at least one more discoverable thing." (Giles, 21
December 2026.) Built on 22 December 2026 in `src/67-cairn.js`.

**What he asked for.** Offered three kinds of thing (a place to
find, a thing that happens, a thing a visitor does), he had the
first in mind: "A cairn that you cannot climb. On top is a stake and
slumped against it is a form, which could be a corpse or a guy
Fawkes like effigy. Sometimes it appears to have glowing green eyes
that are looking at you, regardless of where you are and your angle
(as if it's twisting its head). Lore is that it is the remnants of
some sacrifice (form unclear) by the people who have mistakenly been
worshipping the containment system and it has been taken over by the
sleeper as a connection to the world. Different viewers will see
different things -- the eyes. What do you think. Too cheesy?"

**What was said of it.** That the cairn and the form fit the place,
and that the risk was all in the glowing eyes; and that eyes which
look at a visitor come close to the brief's first rule ("It is never
seen") and its "It is not horror". Giles: "I agree that glowing
green eyes is weak. Can we think of some way to indicate that it's
looking at someone without doing that? We probably don't want to
give it a well-defined head as that would make it too obvious."
Four ways were put to him: that it has no back; that the fog opens
between it and a visitor; that its rags lean toward them; and a dark
fold always on their side. "Let's try the first two together. And
yes, a hush near the cairn is good." The other two are not built.
So there are no eyes, no light and no head, and nothing here is a
shape of the sleeper.

**What is built.**

- **Where.** At 38 m from the middle stone, to the north-west (a
  bearing of 312 degrees), past the pool: inside where the fog
  thickens, away from the barrow, the way in and the far house's
  bearing. It is not in the Places menu and `place.json` does not
  know of it: it is found by walking.
- **The heap.** Five courses of rounded stones, about two metres
  high, with a flat one on top. It is lopsided on purpose: it has
  slipped to the south-west, where stones lie in the grass (one of
  them white, like those laid at the way into the ring), and on the
  steep side a dark slab leans against it. A stake stands in the
  top, a little out of true, with three rags tied to it that the
  wind moves. A walker cannot get onto the heap or through it (one
  collider, a circle).
- **The form** is tied to the stake and fallen to one side, its legs
  out over the edge of the top stone. What might be a head is a lump
  between the shoulders, the colour of the rest. Whether it was a
  body or a thing of sacking is not to be told from it.
- **It has no back.** It is a mesh of its own that is turned, every
  frame, about the stake toward the eye. To each visitor it is
  always as it was, slumped toward them with the stake behind it,
  and what goes round as they walk is the heap. It is never seen to
  turn. Two visitors on two sides each have it facing them: that is
  his "Different viewers will see different things". Why the heap is
  lopsided: were it alike all round, a form that always faces the
  visitor would only look like a form.
- **The lane.** While the sleeper stirs, the fog is open along the
  line from a visitor's eye to the cairn (`lane()` in
  `src/10-paint.js`, `uLane`): narrow at the eye, wider at the
  cairn, ragged, and ending at the cairn, so that it stands sharp
  against shut fog. The fog along it is thinned to a tenth, and the
  mist on the ground is gone from it. It is whole for a visitor
  within 34 m of the cairn and gone at 48 m: at the middle stone,
  38 m off, it is four fifths open (where in a stirring the fog is
  parted anyway), and it does not reach the way in. It is real fog thinned, as
  the furrow is: nothing is painted as clearer than the fog on it.
  Each visitor has their own.
- **The hush.** By the cairn the wind drops and the rest is dulled:
  it begins 16 m off and is whole at 5 m, all the time and not only
  in a stirring. Whole, the wind is at about a seventh, and the
  horns and whatever else is sounding are as they are halfway into
  the tunnel under the mound (the same filters, by `under` in
  `follow()`; `soundFollows` in `src/90-player.js`). `#hush=N` in
  the address made it N times as deep, for trying (0: none; 2: the
  wind gone and everything as at the end of the tunnel); he found it
  right as built, and the flag is gone since 23 December 2026: "The sound", "The flags are gone".

**What it rests on.** Giles walked up to it on a server here and
said: "I think that works really well. Let's commit it and push it,
then deploy". Asked afterwards about the two things that had not
been judged: "I did have the sound on, and it was just right", so
the hush is settled as built, by his ear, and is not to be changed
without his asking; and "The lane is good -- you can clearly see it
from the centre." Stills were looked at from
four sides at seven metres, close, and from 24 m with the fog shut
(the cairn is barely there) and in a stirring (it stands sharp at
the end of the lane). `test/signs.json` checks that a walker is
stopped at the heap from four sides, that the form faces the eye
from five places, that the lane is open only in a stirring and only
near, and that the hush is whole at the heap's foot and nothing at
the pool and in the ring.

**How it is come upon** (Giles, the same day): "Initially I was
uncertain, because it's not clear from the entry point, but I think
that we have a clear exploration route now. From the entry point
you're lured into the ring for a stirring. From there you can see
the cairn, so you can explore that. And of course there are always
the floating lights. So I think we're all good." So that the lane
reaches the middle of the ring is wanted: it is what shows a
visitor in the parting where to go next. Do not draw it in.

**Deployed** by him the same day: asked from outside after his
update, the public page was the build of `23f188c` byte for byte
(the same page as `14d4277`'s, since only notes changed between
them). A first asking, some minutes earlier, had found the build
before it: his pull had come but the page had not yet been rebuilt.

**Not known, or left.**

- Whether a visitor who has not been told notices that the form has
  no back. It was the worry before it was built, and stills cannot
  show it.
- From the middle of the ring in the parting the cairn is 38 m off,
  where the forest's shadows are. He sees it clearly from there. In
  the one still taken from in the ring, a pace or two off the
  middle, a tall stone stood in the way: it is not seen from every
  spot.
- The form's legs pass through the stones under them as it turns,
  by a few centimetres: not seen in the stills.
- The form turns the same for a visitor who has asked for less
  motion: to them, too, it does not move.
- The scene has about 12,000 more triangles for it (some 112,000
  where there were 100,000). What that costs a phone has not been
  measured on one. (On Giles's own phone, "a high end one", the
  cairn is among what "perform fine": 23 December 2026, in "The
  sound". A lesser phone is not known.)

## The sound

Made in the page from oscillators and noise, as the wind is, with no
recording. Nobody who writes it can hear it: it is measured as it is
built (levels, which notes, whether a thing happens at all), and Giles
says what is right.

**What it means (Giles, 21 December 2026).** The two voices disagree,
and the sound has the reason the brief did not. The fog is the
builders' work, and so is the dark sound in it: "the containment
system telling us to run away". The parting is the sleeper getting
through, and what is heard there is "the entity trying to coax us":
lighter, and lovely, while what is seen (the rags leaning in, the
thing overhead) is not. Neither explains the other. Three things he
settled:

- The lure "should have something subtly wrong with it": "occasional
  slight but sudden surprising wobbles (mostly downwards) in pitch
  while maintaining good relative intonation ... Think wobbly tape
  drive."
- The warning breathes in slow waves and never stops outside a
  stirring.
- For later, not now: "maybe the safe haven appears when the entity
  is weaker -- outside the stirring." (The far house showed in the
  parting then, which by this reading is when the sleeper is
  strongest. It was moved to between stirrings on 22 December 2026:
  "The far light".)

**A first pass was built and he has heard it as two files** (one
stirring, with and without the wind), not yet in the place. His
verdict, 21 December 2026: "the chord needs to be deeper, more
brooding. Let's drop it an octave"; "both sounds are too synth-y";
the sag "is a bit too subtle, I think we might even be able to handle
a semitone"; and "apart from the pitch I think the returning chord
lands well."

**What is built now** (`src/88-sound.js`; he has not said which of
the three ways is right, and none may be):

- *The warning*, while the fog is shut: one minor chord (F minor), an
  octave lower than the first and spread wide, dull, that breathes
  and is struck again every 7 to 16 seconds, over a quiet muddle of
  notes that belong to nothing and are out of tune with each other.
- *At a stirring* the wind drops (as before) and the warning falters;
  as the fog parts its bass (the Fs) goes from under it first.
- *The lure*, in the parting: a choir on A flat major, which is what
  is left of the chord without its bass, with E flat; and the birds
  of the forest, far off and never in time. Every pitch in the lure
  hangs from one control, so the sag moves all of it together and it stays in tune with
  itself. The sag as Giles settled it by ear on 21 December 2026,
  over three clips: 55 to 100 cents down; an eighth to six tenths of
  a second falling and 1.6 to 3.3 seconds coming back, each anywhere
  between the least and the most in the clip he approved ("That
  works, both the timing, amount and the double-catch"); one in four
  catches a second time; they come "at random intervals, mean 15s,
  SD 3s". One in three goes up instead, by less (it was one in
  five; he heard one and asked for more). And it does not come back
  right: "We make the point it recovers to also follow a gaussian,
  with the original note being the mean, but an SD of maybe 7 cents,
  so that it never quite gets it right and sometimes underrecovers
  and sometimes goes too far. I want the sleeping entity to be having
  slight problems with the concept of objective time." It rests off
  true until it next slips, and off true is measured from the note,
  not from where it last rested, so it never wanders away. (Measured
  in a clip: resting at 7, -9, 1, 2 and -3 cents where 5.8, -9.9,
  1.5, 1.4 and -4.2 were asked for.) Seven cents was thought too
  slight to hear beside the voices' own waver, and at his word it is
  now 14. He chose the choir made the first way, `a`.
- *The drums* (21 December 2026; Giles has heard them alone, not in
  the place): "some very subtle, just at the edge of hearing, rhythm
  under that. For some reason polyrhythm Tom Toms sounds plausible
  for an entity whose preferred humans are hunter gatherers." They
  are "the entity's thing, only audible during the stirring", and
  fade in. Three skins struck by hand (E flat, A flat, C, low), each
  on its own pulse: four, three and two and a half to a bar of 2.4
  seconds, the last two a little out, so they never fall together
  the same way twice; some strokes are left out. Each skin is a few
  ringing parts set going by one push, with the slap of the hand.
  They begin with the stirring, before the choir.
- *The tape goes by the clock, and the drums are on it.* The sags
  were each listener's own; they are now made from the number of the
  stirring's turn, so two people at the stone hear the same slip at
  the same moment. A slip drags the drumming as it drags the pitch:
  the strokes are placed by how much tape has gone by. (Measured:
  the drums rest at -15, 14 and -1 cents where the tape rests at
  -12, 17 and 2; a beat after a slip is about a twentieth longer.)
- *When the stirring ends* the chord comes back in one step, struck
  hard.
- It follows each visitor's own fog, so somebody who has not stood
  still in the ring hears the warning falter and a little of the
  choir, and no more.

**The warning is now horns, not a chord** (21 December 2026).
Giles: "I like the idea of using a carnyx", and then, of a recording
he gave as a model: "it is just using single notes where we have
chords. That actually works well! That sets an unsettling ground.
Then there are others coming in with much higher pitched totally
discordant notes ... The closer we can get to this, the better." The
recordings are not ours and are not in the repository; what was
taken from them is measurements of how such a horn sounds and the
manner of the arrangement. No note of theirs is copied: ours are
drawn at random each time, on tubes of our own choosing.

- *The horn.* A bronze horn with no holes, made from a plain tone for
  its note and, over it, every harmonic through a bell: the brass
  grows faster than the note as it is blown harder, the bell and head
  ring at their own places, noise shakes its loudness and pitch and
  moves its colour. He heard a single one against a recording: "That
  sounds good, right up to the slide up to the last note, which
  sounds artificial." That slide was a quick break; a slow glide
  (about 0.4 s) was tried next and was no better (below, "Fourth"
  and "Fifth").
- *The ground:* one long horn on one low note (69 Hz), blown in long
  breaths of five to eight seconds that swell and die, every 10 to 18
  seconds. A growl: there is more in its harmonics around 550 Hz than
  in the note. It is one note, but never quite the same one, and it
  does not hold still (below, "Third").
- *Over it:* two shorter horns, high and seldom. Each can sound only
  the notes of its own tube, and their tubes are not tuned to the
  ground's or to each other's (4.6 and 7.3 semitones above), so the
  discord is nobody's choice. They hold a note, waver on it by up to
  a quarter-tone, and take a new breath for the next (below,
  "Fifth").
- *The returning chord is the ground blown as hard as it can be*:
  full in a quarter of a second, and brassy with it.
- `#ground=`
  moves all three horns (12 is where they are; 10 is two semitones
  lower). `#highs=` is how much of the two high horns (1 as they
  are, 0 none). (Until 23 December 2026 `#chord=h` was this, and what
  there was with no flag, and the three chords below were still there
  to compare, `#chord=a`, `b`, `c`: taken out that day, below.)

What he heard of the horns alone, and what each turned out to be
(all 21 December 2026; the measurements are of rendered files, since
nothing here can be heard by the one building it):

- First: "That's sounding quite close. Both horns sound muffled,
  though, and perhaps we're clipping? Theres also an artificial
  sounding slide at about 1m". *Muffled:* the ground horn was also
  going out through the old chord's dulling filter, four times as
  loud as by its own way, and the high horns had almost no brass
  unless blown hard. *Clipping:* nothing was cut off, but the horn's
  wave was one tall spike a turn and the thing that holds the music's
  loudest moments down was clamping it by up to 20 dB. *The slide:* a
  high horn sliding over two notes of its tube at once, a sixth in
  under half a second. A high horn now slides only to the next note
  of its tube, and only high on it where they are close; to anything
  else it takes a new breath.
- Second: "Still sounding a bit muffled. Is there also a quiet
  underlying hiss?", and then: "the last recording sounded a bit like
  a very old much played vinyl of what we want". The hiss was the
  murmur left from the first pass (noise in drifting bands and faint
  notes out of tune, under the chord): "drop the hiss and keep the
  breath", so under the horns there is none (it is still under the
  chords). The rest, by measuring ours note for note against notes of
  such horns: the high horns were ten decibels quieter than the
  ground where in the model they are as loud or louder, and had
  nothing above their fifth harmonic; a note began with no burst of
  air; the ground's loudness and pitch shook more than a horn's do
  (the pitch flutter was a mistake carried over from a damaged file);
  and with its harmonics begun at scattered points the ground had
  lost its buzz. All five were changed.
- Third: "The burst of air should go, I think, and the high horn is
  too bright. The muffled feeling is gone, though, and the bass
  sounds right. But maybe it needs more pitch variation?" The burst
  is gone. The high horns have less in their upper harmonics and a
  narrower ring (one, at 1,200 Hz), which by measurement puts them
  about where the horns measured are, where before they were above.
  "It" was taken to be the bass, which had kept within a tenth of a
  semitone: now each call is pitched a little differently (from 70
  cents under to 30 over), comes up to its note from below, drifts
  as the breath goes, wanders by 20 cents either way and falls away
  at the end, and one in three sags by 50 to 110 cents in the middle
  and is pulled back. The high horns' wavering is as it was.
- Fourth: "The bass is perfect. The higher horn has a hiss above it,
  which we should lose, but we're getting there! Tonewise the only
  thing that didn't sound right was the slide at around 16s in, which
  felt artificial". **The ground horn is settled**: do not change it
  without his asking. The hiss was the high horns' breath, which had
  been raised twice; it is now an eighth of what it was. The slide
  was a smooth line from one note to the next over 0.4 s, and that
  is the second time he has heard it as artificial (the first slide,
  a break of 0.06 s with nothing in it, was the other). Traced every
  fiftieth of a second, a horn of this kind does neither: it holds
  its note, and then for a tenth to a third of a second the pitch is
  thrown about between the two, not always forward, and is unsure,
  and then it is on the new note. That is what is built: a few
  crooked steps across, with the pitch and the loudness shaken hard
  for just that long. (So the "slow glide" said above, of the horn,
  was a wrong reading of the same recordings at too coarse a grain.)
- Fifth: "there is a hiss above the bass that I didn't notice before.
  Breath noise there too? If so, let's remove it. The two new changes
  at around 20s and 30s just sound like glitches, sadly". The ground
  horn's breath is cut to what the high horns' is (a ninth of what it
  was; what is left above 4 kHz is 15 dB less, by measurement), and
  nothing else of the ground is touched. **A horn no longer goes from
  note to note within a breath**: three ways were built (a cut of
  0.06 s; a smooth slide of 0.4 s; a break of 0.1 to 0.3 s with the
  pitch thrown about) and he heard each as false, the last although
  it traced like the horns measured. Every note is now a new breath,
  as most already were, which he had foreseen ("perhaps we don't need
  to worry, as we won't be changing notes on each instrument"). If
  notes are ever to be joined again, do not try a fourth kind of
  slide of one voice: what is untried is the old note dying as the
  new one starts, the two sounding together for a moment.
- Sixth, of that: "That sounds just right. Let's put it all
  together." **The horns are settled as they stand**, both the
  instruments and how often they sound. He then asked to hear
  everything with no wind: twenty seconds of the warning, a stirring
  all the way through, and twenty seconds of the warning again. In
  making that, one thing was changed: after the blow at a stirring's
  end the ground horn now calls again three to seven seconds after
  the blow has died (it could be eighteen). What he makes of the
  whole (the drums' rhythm and slap, when the choir comes in, the
  balance) is not yet heard as this is written.
- Of the whole, as a file: "That worked really well! My one worry is
  if the choir and drums are too loud, but I think I need to hear it
  while in the space now." For that he asked for temporary sliders,
  shut and of another colour while the sound was changing "so that I
  only change them when we're in a steady state": wind, horns, high
  horns, choir, drums and birds, each a multiplier of what was built.
  **What he set, in the place, is now what is built**: "Horns ...
  can go to 1.25, high horns down to 0.6. Choir 0.7, drums 0.85.
  Birds and wind stay at 1.0." (He took the horns slider to be the
  deep horn alone; it was all three, so the ground horn is 1.25 of
  what it was and the high ones 0.75. What is built is what he
  heard.) The sliders are gone again. A render of the whole as built
  measures the same, stretch for stretch, as one with his numbers
  given as flags to the build before. Left from the sliders: how loud
  each part is to be is a gain of its own after the part's own
  (`level` in `src/88-sound.js`), which the flags `#warn=`, `#lure=`,
  `#drums=`, `#birds=` and `#highs=` move at once. With the horns
  louder, the thing that holds the music's loudest moments down now
  works on the ground horn's calls a little (about 3 dB at their
  loudest) and on the blow at a stirring's end by about 7 dB: that is
  how he heard it and set it.
- All of the above was committed and pushed at his asking (`532ba23`).
  Then: "Next I want to play with reverb on the horns, both high and
  low (they should have the same settings) ... add on sliders for
  that, and we can get it sorted." **The horns now have a
  reverberation of their own** (`hall` in `src/88-sound.js`), and no
  longer go by the one the choir, drums and birds share. It has five
  settings, each a slider while he finds them (only with `#mix` in
  the address; TEMPORARY, as the level sliders were, and shut while
  the sound is changing) and each a flag: how much of the horns comes
  straight (`#halldry=`, 1), how much by the reverberation
  (`#hallwet=`; 1 is as loud as straight, by measurement), how long
  it takes to die away by 60 dB (`#halllong=`, seconds), above what
  it gives nothing back (`#halltone=`, kHz), and how long before it
  answers (`#hallwait=`, seconds). **What he set, in the place, is
  what is built**: "Direct 1.0, reverb 3.0, length 3.5s, tone 5.5kHz,
  delay 0.05s", and then "Actually, sorry, direct should be 0.5". So:
  straight 0.5, by the reverberation 3, 3.5 s, 5.5 kHz, 0.05 s. The
  sliders are gone again. (Three was as far as the reverb's slider
  went, so he may have wanted more: asked.) Two things this does that
  he set in the fog and may not have weighed: the warning is now
  about 7 dB louder than it was, so about 7 dB louder than a
  stirring, where they were level; and the thing that holds the
  loudest moments down now works on the horns by 2 to 6 dB in their
  calls and by up to 11 dB at the blow when a stirring ends and the
  call after it (measured with and without it). Told to him.
  Committed and pushed at his asking, "so that I can test it on
  mobile": nothing of the sound had been heard on a phone in the
  place before that.
- *There is next to no reverberation*, though one is built: by the
  arithmetic of how a browser sizes one, what comes back from it is
  about 20 dB under the sound itself (worked out, not measured; what
  is measured is that a call is 40 dB down a second and a half after
  it ends). Giles heard none: "I'm not getting a reverb and was
  actually going to suggest adding it later! ... I think we might
  want different reverbs for different sounds. At the very least,
  tons for the warnings and then much less during a stirring. But
  yes, let's come back to that." Not done. The choir, the birds and
  the drums go through the same one, so what he passed of them he
  passed dry.

**Three ways of making the chord and the choir**, because plain
oscillators were what he heard as a synthesiser (`#chord=a`, `b` or
`c`; `#choir=a`, `b` or `c`; `a` is what there is with no flag). The
chord's three and the choir's `b` and `c`, and both flags, are out
of the code since 23 December 2026 (below): the choir is `a`, which
he chose.

- `a`: from noise, through a narrow filter on each harmonic of each
  note. Each harmonic rings on as a string's does (the chord) or is
  breathed (the choir), and none is ever steady.
- `b`: from oscillators, but four to a note (the chord) or three
  singers (the choir), each drifting in pitch and loudness its own
  way, the singers each wavering at their own speed, with bow noise
  or breath.
- `c`: both together.

Two things found in building them. The chord in `a` was first made
with one delay to a note, noise going round it, which is the same
sound from seven parts and not sixty; but a browser adds a delay of
its own to such a loop (Chrome 128 samples) and they do not agree on
it, so every note was flat by a different amount. And the cost: a
second of sound takes this machine 93 ms (`a`), 124 ms (`b`) or
173 ms (`c`) to make, on its own thread. A phone is several times
slower, so whichever is chosen will want making cheaper, and has not
been tried on one.

From the address bar, until 23 December 2026 (below, "The flags are
gone"): `#warn=`, `#lure=`, `#birds=`, `#drums=` and `#wow=`
multiplied each part (0 to 8); `#solo=warn`, `lure`, `birds`, `drums` or `wind`
was that part alone at full strength whatever the fog was doing.
`#clock=0` puts a stirring at 24 to 104 seconds, and still does.

**The wind was being cut off.** Measured while building this: at the
top of its gusts the wind has always gone past the loudest a browser
can play (by up to 6 dB) and been cut off flat, about one sample in
twenty. In noise that is hardly heard; with tones sounding at the same
time it would have roughened them. So the wind is now cut off by
itself, which leaves it sounding as it did, and then everything is
turned down together by 4.4 dB (`MASTER` in `src/90-player.js`) so
that the wind and the rest fit. **The wind is therefore quieter than
the one Giles set by ear**, and whether that is right is his to say.

Not built: any sound for the thing that passes overhead, for the far
house, or for the dreams in the doors.

**Left here on 21 December 2026**, to be taken up "tomorrow with
fresh ears". The horns' reverberation is built with his settings but
he has not heard it through a whole stirring, nor any of it on a
phone: he means to deploy it and try, and to say what he finds
before the next things are begun. He listed three things to look
at next, "just listing for now, we can discuss later": none is
decided, and none is to be built before it has been talked through.

(The list itself is kept in one place now: "The list", near the end
of this note. What follows it here is what came of working down it.)

**Under the mound the horns go as the wind goes** (21 December 2026).
Giles, of the tunnel: "The wind dies off as we walk into the tunnel,
but the horns either don't, or are less quietened. At least on the
phone it felt like they were not losing any volume". Measured, he was
right. Deep inside, the wind falls by 13 dB below 250 Hz and by 20 to
32 dB above it, because it is dulled as well as turned down; a phone
plays only the part above. The horns were only turned down, by 14 dB,
and 9 to 11 dB came of it, because the thing that holds the music's
loudest moments down lets go as they fall (with his reverberation the
horns are in it most of the time). Now the horns are turned down and
dulled (`sunk` and `earth` in `src/88-sound.js`), after their
reverberation so that what is ringing dulls with the rest, on a curve
found by measuring: at a quarter, a half, three quarters and all of
the way in they fall, between 250 Hz and 1 kHz, by 3 to 5, 6 to 8, 13
to 19 and 19 to 27 dB, where the wind falls by 2 to 4, 5 to 10, 11 to
18 and 21 to 29. The low horn's own note is left as a murmur, as the
wind's is. Giles, having heard it (not deployed: the site is updated
from what is pushed, and this was not yet committed): "That worked
well."

**The choir, drums and birds go the same way** (the same day). This
note first said that they were left alone because the sleeper is
under the mound. That was wrong, and Giles corrected it: "the barrow
is a later accretion, from when people misunderstood the nature of
the stone circle as a containment system for something evil. The
sleeper itself is under the stone circle itself." **The sleeper is
under the ring, not under the mound.** The brief had a line that led
to the mistake, the barrow "with the dream leaking strongest at its
far end", and he had it taken out: "it pretty much contradicts the
'tomb of people who mistook the place' line. We can keep the portal
there, as it's an excellent place to have one." (`docs/BRIEF.md` says
where it was.) And of the sound: "the stirring music, drums and birds
should be quietened by going inside it just as the horns and the wind
are". They were already turned down in there; now they are dulled as
well (`door` in `src/88-sound.js`), and measured the same way the
choir falls, between 250 Hz and 2 kHz, by 2, 4 to 13, 10 to 31 and
19 to 42 dB at a quarter, a half, three quarters and all of the way
in. The birds, being high, are gone by halfway. Out on the moor a
render of the whole measures as it did. Giles, having heard it (22
December 2026): "That worked well", and he had both committed and
pushed.

**The clearing** (22 December 2026: tried behind a flag,
`#clearing=1`, and kept the same day; the flag is gone). It came of
the first thing on his list, the onset of the stirring. Giles: "the
stirring should not be dependent on where the user is standing";
and of the parting as built, "the problem with stillness being
rewarded is that I suspect no visitor will ever actually discover
it ... in a virtual world, people are unlikely to do that unless
there's a really good reason to stop", and "The mist is so thick
that I think people will be discouraged from exploring too much
because they have no points of reference". He first asked for the
fog to thin over the whole place in every stirring. Told that the
place would then be clear for a third to a half of all time (a
stirring is 60 to 90 seconds in 180, and was given that length when
it did not clear the fog), he called that "a good point". Three
reaches for a parting that is of the place and not of the visitor
were put to him: the low ring only; growing outward through the
stirring to the edge; the whole place at once. He chose the first
to try: "You're in the mist, the wind drops down to fifth, and if
you look around you see a warm, enticing light coming from the
centre. The mist is still thick. We could also have the horns drop
a bit more than they do, and the choir and drums increase in
volume. Ideally they would be positioned on the stereo stage so
that they are coming from the inner stone circle ... If you go to
the centre of the circle, you see what you would have seen if you'd
started there."

He tried it and kept it: "That works really well!", and then "I
think that works really well. Let's bake it in". What it is:

- The parting goes by where the eye is and not by standing still
  (`fogFrame` in `src/50-sky.js`): in the low ring the fog is as
  parted as the sleeper is stirring, between there and the tall
  stones less and less, beyond them not at all. It opens over eight
  seconds for somebody walking in (and so eight seconds into a
  stirring for somebody already there, where it was twenty-five),
  and shuts over eighteen on the way out, as before. The fog is
  still one thickness for the whole view, set by where the eye is:
  somebody outside does not see a clear place in the ring, they see
  thick fog with a light in it.
- The light (`lured()` in `src/10-paint.js`, `uLure`): a warm gold
  stain in the paper in the direction of the middle stone, round and
  low, wider from near by, a little stronger and weaker with the
  breath, and gone for somebody in the parting. It is warm at his
  word; the parting's own haze is the brief's sick green-gold, so
  walking in goes from the one to the other. Seen in pictures from
  39 and 48 m, at the tall stones, between the rings and in the
  ring.
- The sound (`follow()` in `src/88-sound.js`; `soundFollows` in
  `src/90-player.js` says where the ring is): choir, drums and birds
  are put to the left or right by where the middle stone is from the
  way the visitor faces (up to three quarters of the way over;
  nothing in the ring), and are fainter far out, by a third at the
  edge. Nothing tells in front from behind. Out in the fog, measured
  at the height of a stirring against what was built: the horns 2.6
  dB lower, the choir 4.5 dB higher, the drums 2.3 dB higher. The
  drums are higher by that in the ring too, since what is heard from
  the ring cannot be louder far off than in it: that is a change to
  a level he had set, made only under the flag. The horns are still
  some 11 dB over the choir out there. With the ring fully to one
  side the choir is 13.6 dB louder in that ear. All of these were
  told to him before he kept it. So `DRUM_MIX` is 0.221 where he had
  set 0.17.
- What he asked to be sure of, and was told: what a visitor sees
  and hears goes only by where they are and how far on the stirring
  is, not by where they were when it began, but for the seconds the
  fog takes to open (eight) and shut (eighteen). The eighteen are so
  that a door seen from the stone can be reached before the fog
  takes it; he was offered a shorter time and did not ask for it.
  What keeps pace with a walker and the dimming that goes over were
  always the visitor's own, and are as they were.

With it, the brief's "Stillness is rewarded" went and its open
question 1 was answered (`docs/BRIEF.md` says what was there), and
`test/fog.json`, which checked the parting by standing still, checks
it by place, and checks the light. For a picture, `__dbg.view` takes
`stir` to hold only the stirring, so that the fog is as it would be
where the eye is; `part` holds both, wherever the eye is, as it did.
Not looked at on a phone as this is written. And he has "a related
modification" to propose next.

**The sound is worked by the shared controls** (22 December 2026,
with voice chat: `CLAUDE.md`, "Voice"). The page's own Sound button
is gone. In its place is wwwad-core's loudspeaker, one switch for
everything a visitor hears, with a menu that has a slider for the
moor's sound ("The moor": wind, horns and the rest together, from
nothing to double) and one for voices. Nothing of the mix was
changed: at 100% the moor sounds as it did. The slider turns the
last gain, after the wind's clamp and the music's limiter
(`moorSound()` in `src/90-player.js`), so above 100% the loudest
moments can go past what can be played and be cut off: the shared
controls allow double on purpose. What changes for a visitor, as the
template's notes warn: the browser now remembers whether they left
the sound on, and starts it at their first press or key next time;
somebody who has never been here still finds it off. Voices are
played by the shared code on a sound path of its own, as loud as
they arrive: the moor's limiter does not see them, and nothing here
turns the moor down under a voice. **How voices sit against the
horns has not been heard by anyone.** (So it stood when this was
written. The same day Giles deployed it, tried it with two devices,
and gave "the sound settings that worked", copied from the menu:
the moor at 75% beside voices at 100%, and for voices a little
reverb, long and dull, that begins late and carries far (reverb
0.1, 1.7 seconds, dulled above 3000 Hz, beginning after 70 ms,
fading with distance at 0.2; the far ear as the shared code has it,
0.3 and 1 ms). The reverb's numbers are `tune` in
`src/89-voice.js`. The 75% is `MASTER` in `src/90-player.js`, 0.45
where it was 0.6: the whole of the moor's sound, wind and all, 2.5
dB lower, which is exactly what the slider did when he heard it.
Nothing within the moor's own mix was changed. A browser that still
remembers the slider at 75% turns the new level down again, until
"Reset the mix" is pressed. Later the same day the shared code
learned to take an owner's mix, and the 75% moved to where it
belongs: what he copied is in the site whole (`SOUND_SETTINGS` in
`src/89-voice.js`), `MASTER` is 0.6 again, and the moor is played at
0.6 times 75%, which is what it was. Nothing a visitor hears is
changed by that. What it buys is that the next settings he copies
replace these as they come, and that the menu's "The moor 100%" and
what "Copy settings as JSON" gives now mean his mix and what is
heard. On a phone the walking hint was lifted clear of the chat's
newest line in the same piece of work, as the template has it.)

Still open from before, for the same time: the drums' rhythm and
their slap, which he put off until the whole could be heard; whether
the choir should come in earlier; reverberation for the choir, drums
and birds ("much less during a stirring"); the safe haven outside a
stirring; whether the wind is right at its quieter level; the old
chords `#chord=a`, `b`, `c`, which are still in the code; and what
all this costs a phone, which has not been measured on one.

**Closed by Giles on 22 December 2026**, with voice chat in and the
mix beside voices set: "the sound is, I think, just right on
Hainmoor". He was asked by name about the mix, how far a voice
carries, the drums' rhythm and slap, the choir's coming in, the
reverberation and the wind's level, and closed them all. The safe
haven outside a stirring was built the same day ("The far light").
So nothing of the sound is open, and nothing of it is to be changed
without his asking. Two things in that list were not put to him and
stand as they were, neither of them a question of how it sounds: the
old chords' flags are still in the code, and what the sound costs a
phone has not been measured on one.

**Both were put to him on 23 December 2026.** Of the cost: "Name
filters, cairn and sound perform fine on my phone, though it's a
high end one. Will have to see how it holds up with lower end ones
-- that holds for everything though." So on a phone of his it is
well, and a lesser phone is not known, for this as for the rest of
the place. (Of the sound menu lying over the title on a phone, the
same day: "Not bothered about the sound menu covering things, that's
OK for a pop-up.") Of the old chords: "We can get rid of the #chord
flag." So the chord that the horns replaced, in its three makings,
is out of `src/88-sound.js`, with what only it used: its notes, the
murmur of off-tune notes and breath under it, a second noise that
its strings were made from, and its being struck again every few
seconds, which with the horns did nothing. `#chord=` now does
nothing. It can be read at `git show ed5df1a:src/88-sound.js`.

What that rests on. The horns are built by the same lines as
before, and nothing that was taken out made a sound with them: by
reading. A minute of the warning alone, made from the old code and
from the new at eight seeds each, measures the same within the
spread from one seed to the next (old: 13.4 dB below full on
average, from 12.2 to 14.8; new: 13.8, from 12.9 to 14.8; and within
half a decibel on average below 250 Hz, between that and 2 kHz, and
above). That would not show a difference of less than a decibel or
so, and nothing here can hear. One thing does differ, and is chance
and not a setting: the horns take their numbers of chance from one
run of them, and the old chord's noise and its strokes drew from the
same run, so with those gone each horn has other harmonics' phases
than it had, and calls at other moments, wavering otherwise, all
from the same ranges as before. (The phases already differed from
one device to another, since how many numbers the noise takes goes
by the device's sample rate.)

The same day, with that committed: "let's remove the choir flag as
well". So the choir made from oscillators (`b`) and from both (`c`)
is out too, with what only it used (the singers' wave and the slow
crooked line that made them drift), and `#choir=` does nothing. The
choir he chose, `a`, is built by the same lines as before. Half a
minute of it alone, from the old code and the new at four seeds
each, measures the same to a tenth of a decibel on average, overall
and in each of the three bands (29.2 dB below full; no seed differs
from another by more than half a decibel). The crooked line drew
from the horns' run of chance as well, so their chance has moved
once more, as above.

**The flags are gone** (23 December 2026). Asked what other flags
were left in the code, and shown the list, Giles said: "Clock is
definitely useful, but I'm tempted to remove all of the others." So
every flag that was for trying something by ear or eye is out, each
number left as it was built: `#wind=` (the fog's wind), `#hush=`
(the cairn's hush), `#warn=`, `#lure=`, `#birds=`, `#drums=`,
`#highs=` and `#wow=` (so much of each part of the sound),
`#ground=` (the horns' pitch), `#halldry=`, `#hallwet=`,
`#halllong=`, `#halltone=` and `#hallwait=` (the horns'
reverberation, whose numbers are `HALL` in `src/88-sound.js`), and
`#solo=` (one part alone). Wherever this note says above that a flag
does something, it did. **`#clock=N` is the one flag left**, and is
not a trial: it is how to see what the clock brings round seldom.
What went with the flags: a gain of 1 after each part, which a flag
moved; the horns' room being made again when a flag changed its
length; and the settings being laid down again at every frame.

What that rests on. The sound was made from the code before and the
code after in one page, with the same chance given to both (the
room's noise, which is not drawn from the seed, was given a seed
for this), forty seconds each of the fog shut, the parting, under
the mound, and a stirring ending with the ground blown hard. The
levels agree to a hundredth of a decibel in all four, and the
greatest difference between any sample and its fellow is 97 dB below
full (104, 128, 122 and 97). So the horns' chance has not moved
this time. The wind's and the hush's flags multiplied by one, which
is taken out: by reading. To try any of these numbers again, the
flags are at `git show 715b8b1:src/88-sound.js` (and `#wind=`,
`#hush=` in `src/00-core.js` and `src/67-cairn.js` there).

He also asked whether sliders for the important ones could go under
"Advanced" in the sound menu. Not as things stand: that menu is the
shared code's, lists only the voice code's own numbers, and is
hidden from anyone who cannot speak (so from everyone on a server
with no sign-in, where most trying has been done). It is on the
list, to be passed to whoever keeps the shared code.

## The barrow and voices

Built on 30 December 2026, at Giles's asking, after the shared code
learned to be told what lies between two people (`between`, in
`wwwad-core` since its change of 26 December 2026;
`node_modules/wwwad-core/docs/VOICE.md`, "What lies between two
people", is the guide, and says how soon a change is heard). Until
then a voice went 12 m in a straight line through anything: someone
on top of the mound heard a person in the chamber 4.6 m under their
feet at about 70% of full.

**What he decided.**

- Only the barrow: "I think that muting due to any of the other
  scenery on the page would lose the openness of the scene, but the
  barrow is naturally enclosed." (Agreed, and for two more reasons
  put to him: a standing stone is a slab in open air, which a voice
  goes round; and in fog a voice is how people find each other. The
  place's own sound already treats the barrow as enclosed: the wind
  is shut out under the mound.)
- Nothing comes through the earth. Asked whether it should be
  silence or a faint dull murmur: "Silence, I think. Let's start
  with that and tweak if we need to".
- Not the Interstice, for now ("open enough that sound has many
  possible routes").

**What was built** (`barrowBetween` in `src/89-voice.js`, given to
`wwwadVoice` as `between`). The shape was put to him before he chose
silence, and he did not question it; the numbers are places to
start, and are his by ear.

- Two people who are both under the mound, or both not: nothing is
  said of the voice, and it is as it always was. "Under the mound"
  is in the passage or the chamber, by where the feet are
  (`underMound`): not on the mound above them.
- One under the mound and one not: the voice is taken to have come
  by the mouth, the only way in or out.
  - Where the straight line between them passes through the
    opening of the doorway, nothing is said of the voice. So
    someone standing in front of the mouth hears the passage as
    before, and nothing changes at a step over the threshold.
  - Otherwise the way round is found: from the one inside to the
    nearest part of the opening's edge, and from there to the one
    outside. The voice is made as loud as that longer way would
    make it by the shared code's own fall with distance (so it is
    never louder than distance alone would make it), and then
    quieter, duller and nearer the middle of the head the more
    sharply the way bends at the mouth: at a right angle 0.35 of
    it is left and what is above 1,200 Hz is dulled; turned right
    back, 0.1 and 600 Hz; hardly bent, all of it and 8,000 Hz
    (`BARROW_VOICE`; the right angle's numbers are the guide's for
    a wall). It is put in the middle because the shared code would
    place it on the side its speaker is, through the hillside.
  - Where the way round is longer than a voice carries, the voice
    is silent. That is every pair with the chamber on one side and
    the top or the flanks of the mound on the other.
- It is the same whichever of the two is listening.

**What that does, by the numbers** (from the rule itself, asked in
the page; nothing was heard): from the passage 2.4 m in, someone
5.5 m off round the corner of the doorway gets 0.66 of what
distance gives, dulled above 3,400 Hz; further along the front,
0.46 and 2,200 Hz; on the stone over the mouth, 0.27 and 1,100 Hz.
Someone on the mound over the passage near its front still gets a
faint, dull part of a voice just inside (about 0.18 of what distance
gives, under 1,000 Hz): that is round by the mouth, not through the
earth, and is the first thing to turn down (`gain90`, `gain180`) if
it sounds like a leak. Over the chamber and beside the mound there
is nothing.

**What is not done, and why.**

- **The passage's length is counted as it is**, so a voice in the
  chamber hardly reaches the open air: at the mouth it is at about
  a quarter, as it was before this. A stone passage carries better
  than open ground, and counting its length at a discount was put
  to him as a number to set later. It can only do so much: past
  12 m in a straight line the server sends no voice at all, and the
  chamber's middle is 9.3 m from the mouth.
- **No ring to a voice in the chamber.** A site may only take away
  from a voice's echo, not add to it, so voices under the mound
  echo as they do on the moor.
- **Nothing else on the moor does anything to a voice**: not the
  stones, the cairn or the fog. That is his decision, above.
- **It keeps nothing private.** The server still sends the voice to
  every page within 12 m. Nothing in the place may say or suggest
  that the barrow keeps what is said in it from anyone.
- A voice silenced here still counts among the four nearest that a
  listener is sent (the guide, "A voice you silence still takes a
  place"). With four people talking in the chamber, someone on the
  mound might not hear a fifth beside them. Not met yet.

**What was checked.** `npm run test:barrow` (`test/barrow.json`)
asks the rule about spots inside and out: who counts as under the
mound, where it says nothing, that it grows quieter and duller the
further round, silence over the chamber and beside the mound, that
it is the same both ways round, and that over some hundreds of
pairs every answer is in range. `npm run test:voice` tries four
pairs with two real pages and the real server (`between` under
`voice` in `test/site.cjs`): both in the passage and through the
open mouth, heard as usual; round the corner of the doorway, less;
the chamber and the mound over it, nothing, though the voice is
still sent. Both pass. No test can say how it sounds.

**Deployed, and tried by Giles** (30 December 2026, commit
`3062143`; asked from outside that day, the public page was that
build byte for byte). He was given these steps, for two devices both
joined in: one a couple of metres into the passage and kept
talking; the other in front of the mouth (as it always was), then
sideways along the front stones (quieter, duller, toward the
middle), then on the mound over the passage near the front (a
faint, dull trace, to be named if it sounded like a leak), then the
speaker in the chamber and the listener on the mound over it
(silence), then the two the other way round. His answer: "That
worked well!", and to note it as "done and working". He named no
leak and asked for no number to be changed, so `BARROW_VOICE`
stands as built. Which of the steps he did, and on which devices,
he did not say.

## The list

What Giles has said he wants looked at and has not yet been done,
kept in one place (since 22 December 2026; before that it was in the
middle of "The sound"). Nothing on it is decided, and nothing on it
is to be built before he has talked it through. When something is
taken up, say so here and say where its account is.

**Nothing is on it** (1 January 2027).

Each thing he named has been taken up and closed, below.

Closed, or never a thing of its own:

- **Sliders for a site's own sound, under "Advanced": closed, and
  nothing passed on** (1 January 2027; its end is the last paragraph
  here). With the
  trial flags taken out ("The sound", "The flags are gone"), Giles:
  "We can potentially put sliders into advanced settings for the
  important ones, no?" That section of the sound menu is the shared
  code's (`wwwad-core`'s `wwwad-sound.js`), and a site cannot add to
  it. What would be asked of whoever keeps the template and core:
  that a site may hand the sound controls numbers of its own (a
  name, a range, what it is as built, and something to call when it
  moves), shown under "Advanced" beside the voice code's, given back
  by "Copy settings as JSON" and put back by "Reset advanced"; and
  that "Advanced" not be hidden from a visitor who cannot speak when
  a site has such numbers, since trying is mostly done on a server
  with no sign-in. Here the ones worth it would be how much there is
  of the horns, the choir, the drums and the birds, and the horns'
  reverberation. (Of the Interstice it was thought then that
  perhaps only the chant was worth one: that is that site's to
  say now.) One thing to say with it: a slider is remembered by
  the browser, as a
  flag was not, which is the trap the mix already has. He asked
  that he be reminded of this once the template update then on its
  way had been taken in ("you can remind me that we should pass the
  sliders suggestion on to the template side. Please document that
  in our to do list so that it doesn't get dropped"). That update
  (the microphone fix, core `39b4d7e`) was taken in the same day and
  he was reminded. His answer: "Please log it as a future item;
  there may be other stuff we should do first." So it waits, and is
  not passed on: raise it again when he next asks what is on the
  list, or when the sound next needs trying by ear. When he says
  to, write it as an entry in a new `TEMPLATE-NOTES.md` for him to
  hand over.

  Since then (read on 30 December 2026, when the pins were moved to
  core `081245f` and walk `a6aa1fd`): the template has advice of its
  own on this, its entry of 26 December 2026, "sliders for the owner
  to balance a place's sounds", written at the owner's asking after
  four sites set their mix so. It goes the other way from what is
  logged here: a temporary panel of the site's own with a slider for
  each sound, shown only when something in the address asks for it,
  one button to copy the numbers, nothing remembered between visits,
  and "Do not put your sliders into the shared menu, and do not
  change it." That is how the levels were set here ("The sound"),
  and it answers the trap named above. So what is left to pass on
  may be nothing: that is his to say, and he was told. His answer
  (30 December 2026): "I think that we should keep our sliders
  suggestion pending. I need to decide which direction I prefer."
  So it stays here as it is, not passed on and not withdrawn, until
  he has chosen between the two ways.

  **Closed on 1 January 2027, with nothing passed on.** By then the
  template's way had been used here, for how far a figure's head
  tips ("Where they look", under "The people"): a slider on the page
  for a while, the number written into the code, the slider taken
  out. Asked which of the two ways he wanted, with that one
  recommended, Giles: "Yes, I think you're right. Temporary sliders
  to get the right balance are easy for an agent to put together and
  then delete. Thinking about it, the same could be said of the
  existing advanced audio. So let's get it off our list here (and
  I'll do the same on the Interstice)." So when the sound next needs
  balancing, a panel of the site's own is made for the purpose and
  deleted afterwards (`CLAUDE.md`, "Showing the owner"), and nothing
  is asked of the shared menu. He means to put to core's keeper
  whether "Advanced" in the sound menu should itself go, or be shown
  only to someone developing a site: that is his and theirs, and
  nothing here waits on it.

- **A figure's head shows whether its visitor is looking up or
  down.** Put on this list on 30 December 2026 ("we need to address
  that, but not right now"), taken up on 1 January 2027 ("Let's work
  on that now"), tried by him alone in a tour with a slider, and
  built the same day with the two limits he chose. Its account, with
  his words, is "Where they look" under "The people".

- **What the barrow does to a voice.** Put on this list on 30
  December 2026 ("Let's put the wall-aware sound on our list.
  Provisionally we should do it for hainmoor's barrow, but I think
  that the Interstice is open enough that sound has many possible
  routes and so should not use it. But we can revisit"), talked
  through, built and deployed the same day, and tried by him on the
  deployed site: "That worked well!" Its account is "The barrow and
  voices". He changed none of the numbers.

- **"I think we need at least one more discoverable thing."** (21
  December 2026.) Taken up on 22 December 2026: a cairn out to the
  north-west that cannot be climbed, with a stake in it and a form
  slumped against the stake that has no back; in a stirring the fog
  opens between it and a visitor; and by it there is a hush. Its
  account, with his words, is "The cairn". He walked up to it and
  kept it: "I think that works really well."; and of the place as
  it now is, with the list empty: "So I think we're all good."
- **"The ID tags above denizens' heads don't fit in with our
  aesthetic"** (21 December 2026). Taken up on 22 December 2026:
  names in roughly drawn boxes in the lantern's colour, and what is
  said on a patch of unpainted paper, all in this site's own
  stylesheet. Its account, with his words, is "The names" under
  "The people". Deployed, and: "That looks great! I think we can
  treat this as done for now." Left as they were, because they are
  the shared code's and he said it was the pill's look that was
  wrong: names show through fog and stone out to 45 m, and two
  people standing close have names that lie across each other.
- **The far house is the builders', and should show between
  stirrings and not in them** (22 December 2026). Taken up and built
  the same day: its account, with his words and his answers to what
  was asked, is "The far light" under "The fog" ("Whose it is, and
  when"). He watched it in his browser and kept it: "That works
  well!" He was told that a minute does not fit every gap between
  stirrings, and what was built instead, and did not ask for a
  change. Deployed by him the same day: asked from outside, the
  public page was the build of commit `2f0b58f` byte for byte.
- **The mix.** After trying the sound deployed on a phone ("It
  worked really well!") he had said: "there are some mix changes
  we'll need, but that can wait a bit -- I'm doing some work on
  voice chat in another session that may interact". Voice chat was
  joined up on 22 December 2026, and the same day he set the moor
  against voices (75%) and how a voice echoes here, by ear with two
  devices. Asked afterwards what within the moor's mix was to
  change, and whether twelve metres is how far a voice should carry:
  "the sound is, I think, just right on Hainmoor". Closed, with the
  smaller things at the end of "The sound".
- **"The onset of the stirring. I'd like to talk through this in
  detail."** (21 December 2026.) Taken up on 22 December 2026, and
  "The clearing" (under "The sound") came of it. Asked then whether
  more was meant, Giles: "I think random times (that are the same
  for everyone) is enough, and then we can close that." That is how
  a stirring begins already: at a moment in each turn of three
  minutes that the turn's seed chooses, worked out from the clock by
  every visitor's page ("The fog", above). So nothing more is to be
  done for it. (Read here as said of the stirring's onset, the item
  he named; it is also the answer he would give of the far house's
  glimpses, where the same was asked.) Told to him and left: nothing
  marks the moment a stirring begins, where its end is marked by the
  ground horn's blast.
- **"A related modification"**, which he said on 22 December 2026 he
  would propose after the clearing: "it was how I expressed" the far
  house, the first item above, "earlier". Not a separate thing.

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
6. **The rest**: what people left, the far light. (Carvings were to be here; Giles withdrew them on 21 December 2026.)
   Both are built, and he has seen both.
7. **The sound.** A first pass is built (21 December 2026) and Giles has not
   heard it in the place ("The sound", above).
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
