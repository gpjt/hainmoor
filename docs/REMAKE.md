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
  south-east, seen only in the parting. Giles asked for it on 21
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
remain). None of the six is ever a shape of the sleeper, and none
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
  the wind's sound only drops, as before.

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
place that cannot be reached"): a lit window a long way off. Built on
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
- **When**: only in the parting. It comes with the square of how far
  the fog has parted, so it is the last thing to show and the first
  to go.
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
6. **The rest**: what people left, the far light. (Carvings were to be here; Giles withdrew them on 21 December 2026.)
   Both are built, and he has seen both.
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
