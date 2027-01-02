# Hainmoor

A moor in fog. A visitor begins lost on a faint path, with perhaps one
stone in view. Now and then the fog parts, and they find that they
were standing among stones all along: a ring of low ones round a flat
stone, and outside them far taller, older slabs, some broken and some
gone. There is a barrow to the east, a bent thorn, a pool, a heap of
stones out in the fog. Other visitors are cloaked figures carrying
lanterns, each seen as a light before it is seen as a person. Horns
sound in the fog; when it parts there is a choir.

It is a World-wide WAD site: an ordinary web page that draws its own
3D scene, with a shared protocol for seeing other visitors and portals
that are plain links. It is deployed at `hainmoor.gpjt.dev`.

**This note is the account of the place as it is**: what it means,
what is in it, how it is built, and what to know before changing it.
Beside it:

- `docs/DECISIONS.md`: what Giles decided, refused or set by ear, and
  what was tried and dropped, with his words. Read it before proposing
  anything, and before changing any number it names.
- `CLAUDE.md`: how to work here, and the rules.
- `docs/DEPLOY.md`: how it is put on the internet.
- `docs/plan.svg`: the plan, drawn. `docs/study/look.html`: the still
  picture the look starts from.

Where a point here rests on something other than the source, it says
what: shown by a test, seen in a picture, judged by Giles, or not
known.

## Where it came from

Hainmoor was built on 8 December 2026 as the project's hub: a henge
in fog whose trilithons each led to another site. It moved to this
repository on 12 December 2026. The Interstice then took the hub's
part, and the moor was left as a famous monument with some portals in
it. Giles (20 December 2026) found that it read as what was asked for
and no more, with little personality of its own: a copy of a monument
everybody knows, "so the eye names it and stops looking"; a flat grey
noon; nothing withheld and nothing happening.

So it was remade, from a brief he agreed on 20 December 2026. Two
things were kept in spirit from the old place: the barrow's dark
passage with another world's light at its far end, and the lanterns.
The remade place was deployed on 21 December 2026 and has grown since
by his asking, one thing at a time.

The notes of that work were three files that are no longer here: the
brief, a long design log, and the account of the old henge. They are
in the repository's history at commit `2394b42`
(`git show 2394b42:docs/REMAKE.md`, and likewise `docs/BRIEF.md`,
`docs/DESIGN.md` and the old `CLAUDE.md`). This note and `docs/DECISIONS.md` were made from
them on 1 January 2027, each fact checked against the source as it
was moved. The log has the measurements and the order in which things
were found; nothing in it is needed to work here.

## What the place is

This is what the design knows. Almost none of it is told to a visitor
("Rules", below). It is the brief as Giles agreed it, with what he
has added since.

**Before farming, something lived here.** A predator, more than
natural, cleverer and more vicious than people, at the top of
everything that ate and was eaten. The land was forest then. It
regarded the people who hunted and gathered there as it regarded the
deer: part of the same web. It is not evil. (Giles.)

**Farmers destroyed its world.** They cleared the forest, and it
fought them. There was a war. The moor is what that war left: the
bare upland is the forest's grave. This much is real history, the
uplands of the south-west having been woodland until they were
cleared in prehistoric times. (Giles: "I love the idea".)

**It was beaten and could not be killed.** So it was buried, and the
stones were raised over it: a means of holding it and a warning to
whoever came after, in one. The victors raised no monument to
themselves. Nothing esteemed is commemorated here; what is here was
dangerous, and they were afraid of it and perhaps ashamed. The model
is the warnings designed for places where nuclear waste is buried,
which must still be understood when every language now spoken is
forgotten. (Giles.)

**The warning failed.** Later people saw strange stones and took them
for a holy place. They came to worship, left offerings, buried their
own dead beside it, moved stones and took some away. What a visitor
finds is that later, softened place, with the hostile original
showing through it. (Giles chose the softened surface over the
hostile one.)

**It is dead but dreaming.** It lies under the stones and dreams of
getting out. In its dreams it sees other worlds: new hunting grounds,
full of people and with no farmers in them. Those dreams, and other
disturbing things, leak out through what is left of the works that
hold it, which are decayed, partly taken down and altered. (Giles.)

**The softening may be its own work.** Something cleverer than
people, leaking dreams for thousands of years, may have brought them
to think the place holy and to move the stones.

**It is stirring, and might wake soon. It never does.** The place
stays poised for ever and does not change over the months. (Giles.)

What follows from that, and is built:

- **The sleeper is under the ring, not under the mound.** The barrow
  is "a later accretion, from when people misunderstood the nature of
  the stone circle": the tomb of people who mistook the place, built
  close to what they thought holy. (Giles, 21 December 2026.)
- **Two voices, and they disagree.** The fog is the builders' work,
  and so is the dark sound in it: "the containment system telling us
  to run away". The parting is the sleeper getting through, and what
  is heard there is "the entity trying to coax us": lighter, and
  lovely, while what is seen is not. Neither explains the other.
  (Giles, 21 December 2026.)
- **The builders have a stick and a carrot.** The horns would drive a
  visitor away; a far house with a lit window would draw them away.
  "The carnyxes ... are trying to drive you away, the warm farmhouse
  is trying to draw you away." (A carnyx is an Iron Age war horn of
  bronze: the horns are modelled on it.) So the house is seen between stirrings
  and never in them. (Giles, 22 December 2026.)
- **The portals are its hunting grounds**: what it sees in its
  dreams, and not doors that anybody built. To go through one is to
  go where it has been looking.
- **Its influence looks like growth**: "a vegetation-like hint"
  (Giles). Roots, not tentacles. Green where it should not be. Green
  is the sleeper's colour.
- **The stone in the middle**, which everybody takes for an altar and
  sits on, is the stopper. The danger is greatest there, and the
  parting comes there.
- **The cairn** is "the remnants of some sacrifice (form unclear) by
  the people who have mistakenly been worshipping the containment
  system and it has been taken over by the sleeper as a connection to
  the world." (Giles, 22 December 2026.)
- **The lanterns.** A flame that gutters as the sleeper stirs is the
  one warning still working.
- **Those who kept it.** An order was charged with carrying the
  warning down as rite and legend, and kept the rites and forgot the
  reason. The tale that one should not walk the moor in mist is the
  last of the warning. For the design to know, not to tell.
- **The sleeper has "slight problems with the concept of objective
  time"** (Giles): its music slips, as a tape does on a worn drive.

### What a visitor should feel

- **Fey.** Not kindly. The place has rules of its own, a visitor is
  put up with and not welcomed, and the danger is the kind the sea
  has. (Giles's word.)
- **Old, tired danger.** Something powerful that is asleep. Nothing
  here hunts the visitor, and it could. (Giles.)
- **Lost, and then shown.** Not knowing where one is, and finding
  that one was in the middle of it all along.
- **Psychedelic, Gothic, druidic.** His three words for the register.
  As they were read back to him: a world a little too alive; age and
  decay, not a postcard; old rites whose reasons are forgotten.

It is not horror, and it is not witty. The Interstice is the
project's dry, fussy catalogue of doors. This is its opposite.

### Rules

1. **It is never seen.** Not a shape, not a shadow in the mist. Only
   what it does to the fog, the sound, the growing things and the
   lanterns.
2. **A visitor cannot put it all together.** The place gives pieces
   that do not add up, and some that disagree. They are to come away
   knowing that something is under the hill and that the place is not
   what it seems, and no more. (Giles.)
3. **Nothing explains.** No text that tells the story, anywhere in
   the place. Since 21 December 2026 nothing in the scene is written
   at all, and there are no carvings (`docs/DECISIONS.md`, "Carvings
   and words"). What the page itself says (a door's label, people's
   names, the chat) is not the place's.
4. **Nothing of the modern world.** No quotation from the nuclear
   warnings or from anything else a visitor could recognise: it would
   tie the place to our own century.
5. **The Green Man is an echo and no more.** Not pushed. (Giles.)
6. **Nothing can hurt a visitor.** The danger is felt. All that the
   place does to a visitor is turn them, in the thick fog far out, so
   that walking away brings them back to the stones; where they are
   is never changed.

## What happens there

- **A visitor arrives lost**, 39 m south of the middle stone, in
  thick fog, on a faint path. Two leaning stones are faintly in view
  to one side, with a drawing in the fog between them: the way out.
- **The sleeper stirs, about once in three minutes**, for a minute to
  a minute and a half, for everybody at once. The wind drops and the
  fog hangs. The horns falter; a choir, hand drums and birds come up.
  Every lantern gutters. From out on the moor there is a warm light in
  the fog where the ring is, and the music comes from that side.
- **In the ring the fog parts.** A visitor inside the low ring sees
  where they are: the tall stones round them, the forest that was as
  ranks of pale bare trees beyond, veins in the sky like roots seen
  from beneath, and a door to another world in a gap to the north.
  The fog is drawn in toward the middle stone and let out again, as
  slowly as something very large breathes. Something keeps pace with
  a walker, just a furrow in the fog. Once, something goes over.
  Toward the cairn, for a visitor near enough, the fog opens in a
  lane.
- **The stirring ends** with the low horn blown as hard as it can be,
  and the fog shuts.
- **Between stirrings**, for about a minute, the fog opens to the
  south on a far house with a lit window. It is never reached.
- **About once in five minutes** there is a light out in the fog with
  nobody under it. Followed, it draws away.
- **A visitor who walks out too far** finds the stones in front of
  them again.

How a visitor comes on these, in Giles's words (22 December 2026):
"From the entry point you're lured into the ring for a stirring. From
there you can see the cairn, so you can explore that. And of course
there are always the floating lights."

## The plan

`docs/plan.svg`. North is up on it. In the code a visitor's east is
+x and south is +z, metres from the middle stone. **Two ways of
giving an angle are in use.** Where a thing stands is a bearing: an
angle from north, going round by east (`src/60-stones.js`, the far
house, the cairn). Which way a visitor faces is a heading, and goes
the other way round: 0 north, 90 west, 180 south, 270 east
(`PLACES`, a tour's stops, `yaw` in a test). The drawing was made by
hand: if the stones move, it moves with them. The
lengths that everything else goes by are `LOW`, `TALL`, `THICK` and
`EDGE` in `src/00-core.js`.

- **The middle stone**: flat, 2.3 m long, low enough to step onto.
- **The low ring**: nine rounded stones 7 m out, 0.75 to 1.5 m high,
  mossed, with a gap to the south where the way in comes. The holy
  place, as later people left it.
- **The tall stones**: twelve places 15 m out. Eight stand, 10 to
  18 m high, three of them broken off at 5 to 8 m; four are gone, and
  of two a stump is left. Dark slabs with worn shoulders, their broad
  faces to the middle, each leaning a little inward and a little to
  one side or the other: what the builders made. They are blunt (pointed ones were drawn and refused:
  `docs/DECISIONS.md`, "The look"). The path to the barrow goes out
  through the gap to the east, and the door in the parting stands in
  the gap to the north (fifteen degrees west of it).
- **The gate**: two more tall stones 27 m to the south, leaning
  together, 5 m west of the way in. The path goes past it, not
  through: a path between the stones would walk every visitor into
  the Interstice.
- **The barrow**: a low mound to the east, its mouth 21.6 m east of
  the middle and facing it, a passage 7 m long and a chamber at the end
  (`BARROW` in `src/40-terrain.js`). The mound can be walked over; its
  front cannot be stepped off.
- **The thorn**, bent by the wind, 18 m out to the west, outside the
  tall stones, hung with rags.
- **The pool**: a hollow with standing water, 26 m out to the
  north-north-west. It can be waded into.
- **The cairn**: 38 m out to the north-west, past the pool ("The
  cairn", below).
- **The way in**: a faint path from where a visitor begins to the gap
  in the low ring. A second goes from the ring to the barrow's mouth.
- **The green**: deepest inside the low ring, thinning to nothing by
  about 27 m, and again on the barrow's mound.
- **The forest that was**: all round from about 27 m out, thickest to
  the north, there only when the fog parts. It is never reached: it
  draws back from whoever walks toward it and is never nearer than
  16 m.
- **The edge**: from 42 m the fog thickens, and at 60 m the walking
  library is told to refuse any step further out (`refuse` in
  `src/90-player.js`). There is no wall.
- **The far house** has no place on the plan. It is drawn at a
  bearing, as the sky is: 166 degrees, in the gap where a tall stone
  is gone.

A wider moor to be lost in was thought of and not built ("Let's start
small. If getting lost turns out to be valuable, we'll add it").

## The two clocks

Nearly everything that happens goes by **the wall clock**, so that
every visitor has it at the same moment and no server need know:
`wallClock()` in `src/00-core.js`, the clock's time in seconds. The
stirring, the dreams in the doors, the far house, the lights and the
music's tape are each worked out from it with a seed made of a turn's
number (`mulberry32`). A visitor's clock may be some seconds out;
nothing needs better.

- **`#clock=N` in the address** sets a visitor's wall clock to N
  seconds and counts on from there. It is the only flag of the
  site's own besides `?tour=` (the shared code reads `#arrive=` and
  `#position=`), and it is not a trial: it is how to see what the clock
  brings round seldom. With `#clock=0` the sleeper stirs from 24 to
  104 seconds after the page opens and the house is seen from 138 to
  198; with `#clock=165` a light comes eight seconds in.
- The tests set theirs to 1205 (`test/site.cjs`), when Amagasa Street
  is the dream in the barrow and the palace the one in the parting.
- A stop of a tour sets it too, and then what builds up as the clock
  runs is made as it would be by then ("Tours", below).

**The page's own clock** (seconds since the page opened) moves what
need not be the same for two visitors: the wind's gusts, the fog's
drift, flicker, the rags, the far house's smoke, the pool, and where
the light with nobody under it wanders. **Mind the names**: in
a tour's stop and in a test's shot, `clock` is the wall clock and `t`
is the page's own; in `src/90-player.js` the variable `clock` is the
page's own.

## The fog

The fog is the heart of the place. Its thickness is one number for
the whole of a view, set by where the eye is (`fogFrame` in
`src/50-sky.js`); how far it is parted is one number from 0 to 1 that
every shader takes (`uPart`).

- **The stirring is the clock's** (`turnOf`, `stirring`). Time is cut
  into turns of three minutes. In each the sleeper stirs once, for
  between 60 and 90 seconds, beginning at a moment the turn's seed
  chooses. It comes on over six seconds and goes over eight.
- **The parting goes by where a visitor is.** While the sleeper
  stirs, the fog is parted for whoever is inside the low ring, moving
  or not; between there and the tall stones it is parted less and
  less; beyond them not at all. It opens over eight seconds for
  somebody walking in, and shuts over eighteen behind somebody
  walking out, so that a door seen from the stone can be reached
  before the fog takes it. Two people at one spot see the same.
  Somebody outside does not see a clear place in the ring: they see
  thick fog with a light in it.
- **The light where the ring is** (`lured()` in `src/10-paint.js`): a
  warm gold stain in the paper toward the middle stone, round and
  low, for anybody out in the fog while the sleeper stirs, and gone
  for somebody in the parting. It is warm; the parting's own haze is
  a sick green-gold, so walking in goes from the one to the other.
- **The fog moves.** The wind is from the west and a little north, as
  the thorn is bent, at 0.8 to 2.4 metres a second in gusts
  (`windSpeed`), and the sound of the wind goes by the same gusts.
  The fog is thicker and thinner in banks some twenty-five metres
  across, so the tall stones come and go; in the banks are wisps
  drawn out along the wind; and knee-deep mist lies on the ground in
  tongues. When the sleeper stirs the wind drops to about a seventh
  and the fog hangs.
- **The breath** (`BREATH`, `BREATH_DEEP`). While the sleeper stirs
  the fog is drawn in toward the middle stone and let out: once in
  eleven seconds, in for five, held for one, out for five. Most at
  twelve metres from the stone, so that the ring goes into the fog
  and comes out again with each breath. By the clock, so two visitors
  see it together.
- **Something keeps pace** (`PACE`). While the sleeper stirs,
  something goes beside a visitor who walks: ahead and to one side,
  about ten metres off, placed by the width of the picture so that it
  is in view on a desktop and on a phone. It is never seen. What is
  seen is a furrow in the fog, bare ground where it has just gone,
  closing over about five seconds. It stops a moment after the
  visitor stops, gives way if they turn toward it, and is not there
  if they come close. Each visitor has their own.
- **Something goes over** (`SHADE`). Once in each stirring, at least
  twelve seconds from either end, a formless dimming comes from
  behind a visitor, over their head and on the way they are looking,
  and is gone: under a second. The moment is the clock's, so
  everybody has it together, each over their own head. It has no
  edge and no outline.
- **Lost in the mist** (`mistTurns` in `src/90-player.js`). From 42 m
  out a walker's heading is bent a little with each metre, more the
  further out, until the stones are in front of them again. Only the
  heading changes, and only as they walk: somebody standing and
  looking about is left alone. Their position is never changed (the
  server would take a jump for an impossible move).
- **Under the mound there is no fog, and from in there the moor is
  still in fog.** The fog is reckoned along each line of sight,
  leaving out whatever part of it is inside the passage and chamber
  (`way()` in `src/10-paint.js`). Looking out, it begins at the
  doorway.
- **The lane to the cairn** (`lane()` in `src/10-paint.js`): "The
  cairn", below.

**For a visitor who has asked for less motion** (`REDUCED`): the fog
stands; there is no breath, nothing keeps pace and nothing goes over;
the rags do not lean; the candle in the far window is steady; and the
mist does not turn a walker, whom the edge stops instead. The parting
is a slow change of state. (Shown once by hand in a browser set that
way; no test keeps it.)

## The far house

The one kindly thing: a house with a lit window, a long way off to
the south. It is the builders' ("What the place is").

- **When** (`glimpse`, `housing` and `HOUSE` in `src/50-sky.js`):
  once in each gap between one stirring and the next the fog opens on
  it, at a moment the turn's seed chooses, for a minute where there
  is room. It keeps twelve seconds clear of the end of a stirring and
  six of the next, opens over nine seconds and closes over twelve. A
  gap with room for less than twenty-five seconds has no glimpse.
  Reckoned over twenty thousand turns: 95 gaps in 100 have one, 75 in
  100 a whole minute, and there is one every 189 seconds.
- **Never in the parting**: the house is taken out by as much as the
  fog is parted.
- **Where** (`FAR` in `src/10-paint.js`): at a bearing of 166 degrees
  and two degrees above the level, about five and a half degrees
  wide. Nobody comes nearer to it by walking, and whatever stands
  nearer hides it (`gone`).
- **What**: a gabled house with one window and smoke from its
  chimney, a pale grey wash with its foot in the mist, on a low rise
  (`farLand`). **The window is not painted as the rest is**: close to
  white with a little yellow, sharp where everything else far off is
  let run, never quite steady. Wisps cross it with the wind.
- Walking toward it ends in the mist turning the walker back to the
  stones: the builders call a visitor away and their own fog returns
  them.
- A house with a chimney and a window of four panes is plainly much
  later than the stones. The brief named "a lit window" itself.

## What people left, and the lights

`src/65-signs.js`. None of it stops a walker.

- **What people left.** Rags tied in the thorn, sixteen of them,
  faded and two new, that move in the wind. A line of fifteen white
  stones across the gap at the south of the ring, two of them
  strayed. On the middle stone a shallow dark bowl, a bundle of twigs
  tied with red and a green sprig. Small heaps of stones at the feet
  of three of the tall stones.
- **Leaning to the middle.** While the sleeper stirs, the rags lift
  toward the middle stone, against the wind, and each lantern's bloom
  is drawn a third of a metre that way.
- **A light that is not a visitor** (`LIGHTS`, `lightsAt`): once in
  every five minutes, for fifty seconds, by the clock. One light
  about thirty metres out, at the height a lantern hangs, rising and
  falling as a step would, with nobody under it. There is some green
  in its colour and it does not gutter. It is at one of three haunts,
  and which is each visitor's own: the one most nearly in front of
  them. Gone toward, it draws back faster than a visitor can run, and
  so leads them out to where the mist turns them round.

## The cairn

`src/67-cairn.js`. **It is found by walking**: it is not in the
Places menu, not in `place.json`, and in no tour.

- **The heap.** Five courses of rounded stones, about two metres
  high, lopsided on purpose: it has slipped to the south-west, where
  stones lie in the grass, and on the steep side a dark slab leans
  against it. A stake stands in the top with three rags tied to it.
  A walker cannot get onto it or through it (one collider).
- **The form** is tied to the stake and fallen to one side, its legs
  out over the edge. What might be a head is a lump between the
  shoulders, the colour of the rest. Whether it was a body or a thing
  of sacking is not to be told. **It has no eyes, no light and no
  head.**
- **It has no back.** It is turned, every frame, about the stake
  toward the eye. To each visitor it is always as it was, slumped
  toward them, and what goes round as they walk is the heap, which
  is why the heap is lopsided. It is never seen to turn. Two visitors
  on two sides each have it facing them.
- **The lane.** While the sleeper stirs, the fog is open along the
  line from a visitor's eye to the cairn: narrow at the eye, wider at
  the cairn, ragged. It is whole for a visitor within 34 m of the
  cairn and gone at 48 m, so from the middle stone it is four fifths
  open and it does not reach the way in. Each visitor has their own.
  **That it shows from the middle of the ring is how a visitor learns
  the cairn is there: do not draw it in.**
- **The hush.** By the cairn the wind drops and the rest is dulled,
  all the time: it begins 16 m off and is whole at 5 m.

## The portals

`src/75-portals.js`. Walking into one navigates the browser to that
site, as clicking a link would.

- **The gate, to the Interstice, always.** The space between the two
  leaning stones. The Interstice is a pen drawing on pale paper, and
  here the fog is the paper: so its door is a patch of fog with a
  drawing in it, the one place on the moor with a line. A visitor who
  arrives must be able to leave without waiting on the fog, and the
  Interstice joins this place to every other.
- **The barrow's far end, one dream at a time.** A dark passage with
  another world's light at its end, spilling back along the stones.
  Which world changes by the clock, in turns of twenty minutes
  (`dreamsAt`). It can be walked into at any time.
- **A third, only in the parting**: another dream, never the one in
  the barrow, in the gap to the north of the ring, or in the pool,
  looked down into, if it is Nerathis, the drowned city. It comes up
  as the fog parts, over the eight seconds that takes, and goes as
  the fog shuts, over eighteen (`uShow`, which is `fog.eased`). With
  the fog shut it is not there, and it cannot be walked into until
  the fog is a third open.
- **The dreams** are every other site: Amagasa Street, Nerathis, the
  Palazzo Lariano, Tallowwick and Vaporum Base (`PORTALS`).
- **Which dream is where** is drawn afresh for each turn from a seed
  (`dreamsAt`). The seed's number was chosen so that the turns the
  tests look at hold particular dreams: a dream added or taken away
  moves every turn, and a number that keeps them must be found again
  (the comment there says which turns; `test/fog.json` checks them).
- `?tour=dream.barrow`, `?tour=dream.door` and `?tour=dream.parting`
  show a dream in the barrow from the passage, its door close to,
  and the dream in the gap from two seconds before the sleeper
  stirs. At those clocks the dream is Vaporum Base.
- **Arriving.** Another site's door asks for a place here by name.
  `interstice-gate` is three metres in front of the gate. A dream's
  gate (`amagasa-gate`, `nerathis-gate`, `palazzo-gate`,
  `tallowwick-gate`, `vaporum-gate`) is the barrow's chamber if that dream is in the
  barrow just now; otherwise, and for any name the place does not
  have, the visitor begins lost in the mist (`placeFor` in
  `src/90-player.js`). "Barrow chamber" is kept so that old links
  still lead there.
- **Going.** Each door asks the other site for a place by name
  (`arrive` in `PORTALS`).
- **A dream need not have a door back.** The doors are what the
  sleeper sees, and nobody at the other end built one: a site it
  dreams of may have no door to the moor at all, and that is not a
  fault to be mended (`docs/DECISIONS.md`, "The place"). The
  Interstice, Amagasa Street and Nerathis each have a door to the
  moor, with a picture of it ("The pictures", below). On 20 December
  2026 the palace and Tallowwick had none, and no place for a visitor
  from the moor to arrive at; whether they have since is not known
  here, and need not be. Nor is it known whether Vaporum Base has the
  place its door asks for (`hainmoor-door`) or a door to the moor:
  its repository has not been read.
- **The Places menu** has three: the moor (the start), the ring and
  the barrow. The places by doors are left out (`OFF_MENU`), so that
  doors are found by walking.
- **`place.json` lists every place a visitor may be put**, since the
  server uses that list to tell a menu jump from an impossible move.
  If `PLACES` changes, change `place.json` too; the portal test
  checks that the two agree.
- **The label.** The shared code shows a site's name and address as a
  visitor nears a door. It is kept: walking into an unnamed door to
  another site is a thing a visitor should be able to decline.

### The pictures

Each door shows a small picture of the place it leads to, because
code here cannot draw another site's scene. They are six files in
`static/pictures/`, served beside the page and not part of it
(`place.json` lists the folder under `static`; wwwad-core's
`docs/STATIC.md` is the account of such files).

- **The files are plain pictures, and the door does the styling as
  it draws one** (`SHEET_FRAG` in `src/75-portals.js`): without its
  small detail, swimming a little; bright and guttering in the
  barrow's dark; a stain of colour in the parted haze; ink on the
  fog for the Interstice. A door cuts a picture down to its middle.
- **A door does not wait for its picture.** The place starts without
  them. Without its picture the barrow's doorway glows in the dream's
  colour and the other doors show nothing, and each leads where it
  leads all the same. `npm run test:pictures` checks both ways.
- **Everything in `static/pictures/` is public.**
- **A picture's name is in two places**: the file's own and
  `PORTALS`. A name that matches no file fails `npm test`.
- **They are copies, as they were on the day each was made.** The
  Interstice's was rendered in a copy of that site's repository
  (18 December 2026); Nerathis's in its own; the street's is the
  picture the palace showed of it; the palace's and Tallowwick's are
  copies of the Interstice's pictures of those sites (20 December
  2026), and so is Vaporum Base's (2 January 2027, at Giles's
  asking). To remake one needs another site's repository, which is not
  this session's to read: ask Giles (`CLAUDE.md`, "Rules for working
  here"). A replaced picture needs no build.
- **Opened from disk, with no server, the doors have no pictures.**
  Giles (17 December 2026): opening the page from a file is an edge
  case that need not be supported.
- **The other sites' pictures of the moor are of the place as it
  was remade.** The Interstice's was taken here on 22 December 2026
  (the view on the path between the tall stones), while this session
  kept that site; Amagasa Street's and Nerathis's are up to date on
  Giles's word (2 January 2027). They are those sites' own files:
  whatever changes here later is in them only when their keepers
  take it.

## The people

`src/85-visitors.js` draws them; wwwad-core's shared code keeps the
list of who is here, places their names and runs the chat.

- **A visitor is a hooded, cloaked figure holding a lantern out**,
  lit in their own colour. The figure is a dark stain that the fog
  takes as it takes a stone; the lantern's light is a warm bloom in
  the paper that the fog takes far more slowly, so it is seen first.
  When the sleeper stirs every lantern gutters, each in its own time.
  Visitors are not colliders. Giles, with people in them: "the
  denizens ... look excellent."
- **The view is from the figure's eyes.** `EYES` (1.62 m) is where
  the figure sees from at its middle size, and each visitor's view is
  put at that height times the size their figure is drawn for
  everyone else (`worn`), so that two people facing each other each
  see the other looking at them. **Change `EYES` if the figure
  changes.**
- **A figure's head tips** about its neck as far as its visitor looks
  up or down: up to thirty degrees up and fifty-four down, and no
  further (`NECK`, `headAt`). The two limits are Giles's. The figure
  is two instanced meshes, 'visitor bodies' and 'visitor heads'; the
  neck of the hood stays with the body, so no gap opens. From the
  side it is the hood's peak that tells. At eight metres in fog it
  barely reads. The page sends how far its visitor looks up or down:
  the fifth number of `me`, which is what the shared code is told of
  this visitor and passes to the server and the people nearby.
  `?tour=gaze` shows it.
- **The names** over people's heads are this site's own look, over
  the shared code's placing (`.wwwad-tag` in `src/page.html`, two
  filters at the foot of that page, and `dress` in
  `src/85-visitors.js`):
  - A name is the title's lettering in ink with a pale halo, in a
    roughly drawn box of four strokes in the lantern's colour, with a
    thin wash of paper inside.
  - The box's uprights lean by 0 to 7 whole degrees, always the same
    way (the top to the right), set from the number the shared code
    gives a visitor for their stay.
  - The colour is the lantern's: 65% of the visitor's colour and 35%
    of a warm white, by the same sum that paints the lantern. If that
    sum changes there, change it in the stylesheet.
  - What is said is a soft patch of unpainted paper under the words,
    with no outline, its edge roughened and then blurred.
  - `dress` reaches the name through `v.el`, which the shared code
    hands over but does not document. If it is ever not there, the
    boxes lean four degrees, all alike.
  - Left as the shared code has them: names show through fog and
    stone out to 45 m, and two people standing close have names that
    lie across each other.
- **Names and chat are untrusted text**: `CLAUDE.md`, "Rules for
  working here".
- **Avatars** (figures of a visitor's own, from a file) are off:
  `CLAUDE.md`, "What is switched off".

## The look, and how it is drawn

**It is a watercolour**, where the Interstice is a pen's line. The
study, `docs/study/look.html` (`npm run study` draws it into
`shots/`), is the picture to match standing still; Giles agreed it as
"the right starting point". Change the study by copying it, so that
what was agreed can still be drawn.

- **The fog is the paper, and the paper is where the light is.**
  Things are stains of colour in it. Distance is layers of wash: what
  is further off is paler. Far ground goes to paper sooner than what
  stands on it, so that no colour ends in a line.
- **The picture with the fog shut is the one to work from**: nearly
  bare paper, the nearest low stones, the rest of their ring fading,
  and the tall stones as ghosts above.
- **The low stones keep a dark edge**, where a wash has stopped and
  the pigment gathered. Giles: "an ukiyo-e vibe without going too
  hard". Moss softens them, and stays on them.
- **Not one colour only.** The moor is winter: straw, umber, a grey
  like bone. Round the ring and on the mound the ground is a deep wet
  green, too green for the moor about it, thinning into it in patches
  with no edge.
- **The mouth of the mound is the only true black.**
- **When the fog parts**, a sick green-gold comes up in the haze
  beyond the ring; the forest that was stands in it as ranks of bare
  trees, each rank a paler wash; and there are faint veins in the
  sky.
- **It is day.** A pale day in fog, not dusk. (Giles.)

How it is made (`src/10-paint.js`):

- **No lights and no stock materials.** Every surface has a shader of
  the site's own that writes paint: a colour, and in the fourth
  channel how much of the paper has come through.
- **Two passes.** The first keeps its depth as a texture. The second,
  the paper pass, reads edges from that: it lets edges wander,
  softens what is far, darkens where a wash stops and settles pigment
  in the paper's tooth.
- **All noise is read from a small texture**, not worked out with
  sines: those sums come out differently on different graphics
  chips.
- **The paper's grain is carried with the direction looked in**, so
  that turning does not make edges swim.
- **Each surface's shader asks how much fog lies along the line from
  the eye** at four distances. That is the cost of moving fog.
- **Nothing painted may claim to be less fog than lies on it.** The
  paper pass draws a dark edge where one thing ends and the next
  begins, and holds it back only where the paint says a place is
  mostly paper. A thing that says it is less paper than the fog has
  made it has its outline drawn through the fog. That was the cause
  of outlines showing where nothing else could be seen (the barrow's
  doorway from across the ring; lines across the far window). A door
  goes to paper as the fog takes it, and no edge is drawn on the sky.
- **Whatever is sized from the camera's field of view takes its zoom
  too**: use `viewHalf()` in `src/00-core.js`, not `camera.fov`.
- **Phones.** The paper pass is the cost. There are three levels
  (`Q.paper`): all of it; fewer samples; none, the paint shown as it
  is. The resolution tuner in `src/90-player.js` first makes the
  picture smaller, and drops a level if that gains nothing; if
  neither level gains anything either (a screen held to thirty frames
  a second), all of it is given back and the tuner stops. Pictures of each were looked at. How
  often a real phone drops a level is not known.

## The sound

`src/88-sound.js`, and the wind in `src/90-player.js`. All of it is
made in the page from oscillators and noise, with no recordings.
**Nothing here can hear.** It was worked out by rendering files,
measuring them and sending them to Giles, and then by sliders he set
in the place. Every level and every instrument is settled by his ear
(22 December 2026: "the sound is, I think, just right on Hainmoor"),
and **nothing of it is changed without his asking**
(`docs/DECISIONS.md`, "The sound", has each verdict).

- **The wind**, from noise, in the fog's own gusts. It drops when the
  sleeper stirs and is shut out under the mound.
- **The warning**, while the fog is shut: horns (`TUBE`, `HORNS`).
  Bronze horns with no holes, which can sound only the notes of their
  own tubes. One long one gives the ground: a single low note (69
  Hz), a growl, blown in breaths of five and a half to eight seconds every 10 to
  18 seconds, never quite the same pitch twice. Two shorter ones go
  over it, high and seldom, on tubes tuned neither to the ground's
  nor to each other's: the discord is nobody's choice. Every note is
  a new breath; a horn never goes from note to note within one. The
  horns have a reverberation of their own (`HALL`).
- **At a stirring** the warning falters.
- **The lure**: a choir on A flat major (`LURE_CHORD`), made from
  noise through a narrow filter on each harmonic; hand drums
  (`DRUMS`), three skins each on its own pulse so that they never
  fall together the same way twice, at the edge of hearing
  (`DRUM_MIX`); and the birds of the forest that was, far off and
  never in time. The choir and the drums both come with the
  stirring, the drums slowly, and the choir is fuller as the fog
  parts.
- **The tape slips** (`WOW`). Every pitch in the lure hangs from one
  control, so now and then the whole of it sags together and comes
  back, staying in tune with itself, and never comes back quite
  right. The slips are made from the number of the stirring's turn,
  so two people hear the same slip at the same moment, and a slip
  drags the drumming as it drags the pitch.
- **When the stirring ends** the ground horn is blown as hard as it
  can be.
- **It follows where a visitor is** (`follow()`; `soundFollows` in
  `src/90-player.js`). Out in the fog the choir, drums and birds are
  put to the left or right by where the middle stone is, and are
  fainter far out. Nothing tells in front from behind.
- **Under the mound** the wind, the horns, the choir, the drums and
  the birds are all turned down and dulled, the more the further in
  (`sunk`, `earth`, `door`).
- **By the cairn** there is the hush: the wind at about a seventh,
  and the rest as it is halfway into the tunnel.
- **Not built**: any sound for what goes over, for the far house, or
  for the dreams in the doors. Nothing marks the moment a stirring
  begins.

**The controls** are wwwad-core's, at the top of the page: a
loudspeaker that starts and stops everything a visitor hears, and a
menu with a slider called "The moor" and one called "Voices". They
call `moorSound(play, level)` in `src/90-player.js`. Nothing is made
until the first press or key, since a browser starts no sound before
one. The browser remembers whether a visitor left the sound on.

- `MASTER` in `src/90-player.js` (0.6) is how loud the whole of the
  moor's sound is before the mix. **Do not change it to set the moor
  against voices**: that is what the mix is for ("Voices", below).
- The slider turns the last gain, after the wind's clamp and the
  music's limiter, so above 100% the loudest moments can be cut off.
  The shared controls allow double on purpose.

## Voices

People who have joined in can talk to each other. It is wwwad-core's
shared code, joined up in `src/89-voice.js`;
`node_modules/wwwad-core/docs/VOICE.md` is its guide (read "The
page's side" before changing anything), and `CLAUDE.md`, "Voice", has
the rules, which are about people's microphones.

- `place.json`: `"voice": {"radius": 12}` turns it on and says how
  many metres a voice carries. Take the entry out and there is no
  voice and no microphone; the loudspeaker stays, for the moor's own
  sound. `VOICE_RADIUS` in `src/89-voice.js` must agree with it.
- `src/89-voice.js` tells the shared code where the visitor is, where
  the others are and which way is the visitor's right, and gives the
  moor's own sound to the controls.
- **`SOUND_SETTINGS`** at its top is Giles's: how a voice echoes
  here, how much the far ear hears, and how loud voices and the moor
  are for a visitor who has touched nothing (the moor at 75% of what
  `MASTER` makes, voices at full). `CLAUDE.md`, "Voice", says how it
  is changed.
- `src/page.html` has `#sound` in the row of buttons and `#soundBox`
  under it, which the shared code fills. Places and Full screen are
  round pictures too (`wwwadIcon`): code that changes what such a
  button says must set its `aria-label`, not its text.
- A listener plays a voice 0.12 to 0.4 seconds behind (read in the
  shared code). Nothing holds down how loud several voices are
  together, and nobody has yet heard whether that matters.

### The barrow and voices

Everywhere else on the moor a voice goes 12 m in a straight line and
nothing stops it. **Only the barrow does anything to a voice**, and
that is Giles's decision (`docs/DECISIONS.md`, "Voices"): do not add
the stones, the cairn or the fog. `barrowBetween` in
`src/89-voice.js` is the rule, given to the shared code as `between`.

- Two people who are both under the mound, or both not: nothing is
  said of the voice. "Under the mound" is in the passage or the
  chamber, by where the feet are (`underMound`): not on the mound
  above them.
- One under the mound and one not: the voice is taken to have come by
  the mouth.
  - Where the straight line between them passes through the opening
    of the doorway, nothing is said of the voice.
  - Otherwise the way round is found, by the nearest part of the
    opening's edge. The voice is made as loud as that longer way
    would make it, and then quieter, duller and nearer the middle of
    the head the more sharply the way bends at the mouth
    (`BARROW_VOICE`: at a right angle 0.35 of it is left and what is
    above 1,200 Hz is dulled; turned right back, 0.1 and 600 Hz).
  - Where the way round is longer than a voice carries, there is
    silence: nothing comes through the earth. That is so between the
    chamber and anyone over it or beside the mound, and between the
    back of the chamber and anywhere on the mound.
- It is the same whichever of the two is listening.
- **It keeps nothing private.** The server still sends the voice to
  every page within the radius. Nothing in the place may say or
  suggest that the barrow keeps what is said in it from anyone.
- Someone on the front of the mound, over or beside the mouth, still
  gets a faint, dull part of a voice in the passage, and a fainter
  one of a voice in the front half of the chamber (about a tenth of
  what distance alone would leave, from the chamber's place to the
  stone over the mouth: worked out from the rule on 1 January 2027,
  not heard, and no test asks it). That is round by the mouth, not
  through the earth; `gain90` and `gain180` are the first things to
  turn down if it ever sounds like a leak. Giles heard the barrow as
  built and changed nothing.
- Not done: the passage's length is counted as it is, so a voice in
  the chamber hardly reaches the open air; and there is no ring to a
  voice in the chamber, since a site may only take away from a
  voice's echo. A voice silenced here still counts among the four
  nearest that a listener is sent.

## Tours

`src/82-tour.js`; `CLAUDE.md`, "Showing the owner", says what they
are for and when to make one. `?tour=name.stop` after the address
opens the page at a view, alone (no connection for presence, chat or
voice), with a bar to step between stops (`#tour` in `src/page.html`).

- A stop is a row: a name, words for the bar, where to stand, a
  heading, a pitch, and more (`tall`, `zoom`, `clock`, `t`, `under`,
  `people`). The top of the file says what each does.
- **A stop can set the wall clock** (`clock`). `wallClockTo` in
  `src/90-player.js` puts it there and makes what builds up as the
  clock runs as it would be by then: the fog's parting (`fogSettle`
  in `src/50-sky.js`) and the sound (`jumped` in `src/88-sound.js`).
  **If you make something else that builds up as the clock runs, add
  it there.** A plain shot's `clock`, and `setClock`, do none of
  this: the tests count on it.
- **A stop can stand figures** (`people`), for work on how people are
  drawn: a tour is walked alone.
- Three tours are there. `moor` has two stops and is for the tests
  to step between. `gaze` shows three stand-in figures looking up as
  far as a head goes, level, and down as far as it goes, from the
  side and from in front. `dream` shows a dream in the barrow and in
  the gap ("The portals").
- **A tour on the published site can be opened by anyone who has its
  address**: no stop shows what a visitor is meant to find by
  walking.
- A tour stores nothing in the browser and connects to no server (it
  still fetches three.js, the fonts and the pictures).

## The files

`build.mjs` joins wwwad-core's client files, wwwad-walk and
`src/*.js`, in name order, into `src/page.html`, and writes
`dist/index.html`: one file. A file of wwwad-core's that `build.mjs`
does not list is not in the page. Before it writes anything it
checks that `node_modules` holds the commits `package.json` names,
and refuses if not; after building it prints a `NOTE` if the server
has no `.venv` to run from (`docs/DEPLOY.md`, "Updating").
`place.json` is what the server is told about the place. The test flag is `window.__HAINMOOR_TEST__`;
the local server is on port 8767.

| File | What is in it |
|---|---|
| `src/00-core.js` | the renderer, quality, helpers, noise, the lie of the land, the wall clock |
| `src/10-paint.js` | the paint and the paper: every shader's common part, the fog along a line of sight, the far house, the paper pass |
| `src/30-builders.js` | `colliders`, `floors`, and the shapes things are made from |
| `src/40-terrain.js` | the height of the ground, the barrow's mound, the pool, the gate's place |
| `src/50-sky.js` | the stirring, the far house's glimpses, the breath, what keeps pace, what goes over, `fogFrame` |
| `src/60-stones.js` | the ring, the tall stones, the gate, the barrow, the thorn, the forest that was |
| `src/65-signs.js` | what people left, and the light that is not a visitor |
| `src/67-cairn.js` | the cairn |
| `src/75-portals.js` | the doors, the dreams by the clock, the pictures |
| `src/82-tour.js` | tours (numbered to come before the visitors' file, which reads `tour` as the page loads) |
| `src/85-visitors.js` | how other people are drawn, and what the shared code is told about the moor |
| `src/88-sound.js` | the horns, the choir, the drums, the birds |
| `src/89-voice.js` | the join to voice chat and the sound controls; the barrow's rule |
| `src/90-player.js` | the places, what the walking library is told, the wind, the frame loop, the tuner, start-up, the tests' hooks |
| `src/page.html` | the page, its styles, the names' look |
| `test/site.cjs` | what the shared test tools need to know about this site |

Shared code is in `node_modules`, pinned to a commit in
`package.json`: `wwwad-core` (the protocol, presence, chat, portal
links, voice, the sound controls, the server, test tools) and
`wwwad-walk` (walking, test tools). Its guides are beside it:
`node_modules/wwwad-core/docs/` (`PROTOCOL.md`, `VOICE.md`,
`STATIC.md`, `PRIVACY.md`, `AVATARS.md`, `BOTS.md`, `TESTING.md`,
`SIGN-IN-SETUP.md`, `DEPLOY.md`). What a site takes from the shared
code, and how, is the site template's to say
(`gpjt/wwwad-site-template`, its `CHANGES.md`); `CLAUDE.md`, "Where
things stand", names the commits this site is at.

One required runtime dependency: three.js 0.185.1 from jsDelivr. The
web fonts (Cormorant Garamond and Karla, from Google Fonts) are
optional.

## Things to know before editing

- **The ground is `terrainHeight`, everywhere.** `groundAt` (in
  `src/90-player.js`) takes the
  highest of the land and any floor that a step could reach, which is
  what lets a visitor walk over the barrow's mound and also along the
  passage beneath it. A place under the mound carries a sixth value
  in `PLACES`: the height to look for the floor below.
- **Colliders under the mound stop at head height**, so that they do
  not catch someone walking over it.
- **Shapes come from seeds.** Changing a seed or a count moves
  things: run `npm run test:walk` afterwards.
- **Other sites ask for places here by name.** The Interstice's door
  asks for `interstice-gate`. To rename or move a place by a door is
  a change to another site too, which no test here can see.
- **There is an overview camera** (`walker.mode === 'intro'`) that
  nobody reaches by walking. The tests' hooks use it, to make the
  picture of the moor that other sites show in their doors.
- **The camera's near limit is 0.2 m.** The template says 0.1 m or
  less where the view can come close to a wall, which is for a small
  figure of a visitor's own: to be looked at if avatars are ever
  turned on.
- **The tests' hooks** are `__dbg` in `src/90-player.js`, never set
  on the published page. `__dbg.view` takes a picture's view: `place`
  or `walk` (with `yaw`, `pitch`, `under`), `clock` (the wall clock),
  `t` (the page's own), `part` (0 to 1: the fog and the stirring
  held, wherever the eye is), `stir` (only the stirring held, so that
  the fog is as it would be where the eye is), `house` (0 to 1: how
  far the fog has opened on the far house), `tour` (a stop by name),
  `after` (seconds later than the stop's own times), `zoom`. `null`
  lets a held thing go by the clock again. Also: `__dbg.time` (the
  page's own clock), `__dbg.zoom`, `__dbg.turn(t)` (the stirring of
  the turn a time is in), `__dbg.dreams(t)`, `__dbg.moor()` (the
  moor's sound, as the controls have left it).

## What is checked, and what is not

The tests assert behaviour, not appearance: pictures still have to be
looked at. They run in headless Chromium only. `CLAUDE.md` has the
commands.

| Test | What it shows |
|---|---|
| `test:page` | the page as published (no test flag, no server) starts and takes real input at a desktop's and a phone's size; it says so when its library or WebGL is missing; it starts without its pictures |
| `test:walk` | every walking route in `test/walk.json` ends where it is expected to |
| `test:pictures` | each door with its picture and without |
| `test:fog` | the stirring, the parting by place, the light, the wind, the breath, the furrow, what goes over, the dreams by the clock, arriving, the mist turning a walker, the fog from under the mound, the far house and its glimpses |
| `test:signs` | what was left, the leaning, the light, the cairn's collider, its facing, the lane and the hush |
| `test:sound` | the loudspeaker starts the moor's sound, a new visitor gets it at 0.75, the slider turns it down, a second press stops it |
| `test:barrow` | the barrow's rule for voices, asked about spots inside and out |
| `test:presence` | two browsers see each other; its pictures show the names |
| `test:portal` | the gate, the dream in the barrow and the dream in the gap, as they are at the tests' clock (the Interstice, the street, the palace): each takes its link, arriving, the Back button; and that `PLACES` and `place.json` agree. No test walks into the pool's door or Tallowwick's |
| `test:voice` | the real server and two browsers, one with a sound file for a microphone: the controls, the mix, and four pairs in and about the barrow |
| `test:gaze` | two real pages: one looks up and down, and the other's page tips her head as far and no further |
| `test:tour` | the tours: stepping, the clock, loading again, a phone's shape, the stand-in figures |

What no test shows, and rests on Giles having looked or listened on
the deployed site: how anything sounds; that a real microphone works;
how the names look; that two people's eyes meet; the fog and the
signs moving.

Not known:

- How the place runs on a lesser phone. On Giles's own, "a high end
  one", the names' filters, the cairn and the sound "perform fine".
- Whether Safari and Firefox roughen the names' boxes as Chromium
  does. Where a browser does not, the boxes are straight-edged.
- Whether a visitor who has not been told notices that the form on
  the cairn has no back.
- The lantern's glow and the wisps in a view brought nearer by a
  zoom: read, not seen.
- The eye heights on a lesser phone.
- No test walks a browser from this site into a real other one.
