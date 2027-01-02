# Hainmoor: what was decided

What Giles decided, refused or set by ear, by subject, with his words
and the day. `docs/DESIGN.md` says what the place is; this says why
it is so and not otherwise, and what has already been tried.

**Read the part that bears on a thing before proposing a change to
it.** Much here was arrived at by trying several ways, and the ways
that were refused are as much a part of the design as the one that
was kept.

**Adding to it.** When he decides something, put it under its
subject: what was asked, what he said (his words, in quotation
marks), the day, and what was built. Keep what was refused. Leave
out how it was measured, who committed what, and when it was
deployed: the commits have those. The full record of everything
before 1 January 2027, with every measurement, is the old design log
in the repository's history (`git show 2394b42:docs/REMAKE.md`).

## What is his, and is not changed without his asking

Each of these he set by eye or by ear, or chose from things shown to
him. A test does not know they are right, and nothing here can hear.

| What | Where | His |
|---|---|---|
| how fast the fog's wind blows | `windSpeed` in `src/50-sky.js` | twice the first guess: "enough movement to catch the eye, not so much that it looks busy" |
| how deep the fog breathes | `BREATH_DEEP` in `src/50-sky.js` | "setting it to 4 gets about the right effect" |
| how often a light with nobody under it comes | `LIGHTS` in `src/65-signs.js` | "they should only appear ~every 5 minutes" |
| the far window's colour | `hot` in `housed()` in `src/10-paint.js` | "candlelight rather than firelighters", then "even hotter yet" |
| when the far house shows | `HOUSE` in `src/50-sky.js` | "about once every 3 minutes, for 1 minute", between stirrings |
| how far a head tips | `NECK` in `src/85-visitors.js` | "54 down, 30 up" |
| how far a name's box leans | `dress` in `src/85-visitors.js`, `--lean` | 0 to 7 degrees, one way |
| every level and instrument of the sound | `src/88-sound.js` | "The sound", below |
| the horns' reverberation | `HALL` in `src/88-sound.js` | straight 0.5, reverb 3, 3.5 s, 5.5 kHz, 0.05 s |
| the tape's slipping | `WOW` in `src/88-sound.js` | "The sound", below |
| the hush by the cairn | `CAIRN.hush` in `src/67-cairn.js` | "it was just right" |
| voices and the moor for a new visitor, and a voice's echo | `SOUND_SETTINGS` in `src/89-voice.js` | copied whole from the sound menu |
| how far a voice carries | `place.json`, 12 m | found right with the rest of the sound |
| what the barrow does to a voice | `BARROW_VOICE` in `src/89-voice.js` | places to start; he heard it as built and changed none |

## The place

- **Why it was remade** (20 December 2026): the old henge read as
  what was asked for and no more, and he "never found it truly
  engaging". `docs/DESIGN.md`, "Where it came from".
- **The backstory** is his, point by point (`docs/DESIGN.md`, "What
  the place is", marks which). The mood came from something that
  happened to him, which at his wish is not written down anywhere in
  the repository.
- **The softened surface over the hostile one.** What a visitor finds
  is the later, holy place with the builders' works showing through.
- **The plan is the small one.** "Let's start small. If getting lost
  turns out to be valuable, we'll add it": a wider moor to be lost in
  is not built.
- **The sleeper is under the ring, not under the mound** (21 December
  2026). The notes had taken it to be under the barrow, from a line
  in the brief (the barrow "with the dream leaking strongest at its
  far end"). He corrected it: "the barrow is a later accretion, from
  when people misunderstood the nature of the stone circle as a
  containment system for something evil. The sleeper itself is under
  the stone circle itself." He had the line taken out: "it pretty
  much contradicts the 'tomb of people who mistook the place' line.
  We can keep the portal there, as it's an excellent place to have
  one."
- **The doors**: the Interstice's gate is always there; the others
  are dreams, and the list of dreams is every site there is. They
  come and go by the clock (his idea). A visitor who comes by a door
  that is not there just now is lost in the mist (his idea).
- **A dream need not have a door back** (2 January 2027). Asked
  whether the palace's and Tallowwick's lack of a door to the moor
  was something left undone: "the idea was that the sleeper would
  see other worlds in its dreams and manifest portals to them, but
  they would not necessarily have portals back." So a site with no
  door here is not a gap, and no other site is asked to add one.
- **Vaporum Base is the fifth dream** (2 January 2027): "Yes, lets
  add vaporum." Its picture is the Interstice's picture of it,
  unchanged, at his asking ("look at the Interstice's and then
  stylise it": the door does the styling, as for every dream). Seen
  in the barrow and in the gap: "I think that it works." It was put
  to him that close to, the door shows the lounge's chairs and
  nothing that says the Moon, and that its light is near the
  palace's amber; he took it as it is.
- **The dream in the gap comes up with the parting** (2 January
  2027). Until then it was shown whole from the moment the fog began
  to part, for every dream; he saw it with Vaporum Base: "in the
  ring, it seems to suddenly jump into existence". Now it comes up
  over the eight seconds the fog takes to open, as the dream in the
  pool always did: "Yes, that's exactly right. Just the right level
  of fading in."
  Both were then looked at by him on the deployed site, through
  the `dream` tour's stops: "Confirmed good".
- **The label on a door is kept**, as the shared code draws it. It
  was put to him as explanation, which the rules are against; it was
  not answered in words, and it stands because walking into an
  unnamed door to another site is a thing a visitor should be able to
  decline.
- **The path goes past the gate, not through it.** The draft had the
  way in go between the gate's stones; every visitor who followed the
  path would have walked into the Interstice.
- **The thorn is outside the circle.** It was first built just
  outside the low ring; he stood where it is now and said to put it
  there (21 December 2026).
- **How the place is come upon** (22 December 2026), after the cairn:
  "Initially I was uncertain, because it's not clear from the entry
  point, but I think that we have a clear exploration route now. From
  the entry point you're lured into the ring for a stirring. From
  there you can see the cairn, so you can explore that. And of course
  there are always the floating lights. So I think we're all good."

The brief left eight questions open. Each is answered:

1. *Is the parting each visitor's own, or everybody's?* Of the place:
   "I basically want a stirring to be the same for everyone." The
   stirring goes by the clock and the parting by where a visitor is.
2. *How far does the place act on a visitor?* It turns a walker in
   the thick fog and does no more.
3. *The plan of the stones.* `docs/DESIGN.md`, "The plan".
4. *Which portals, how many, how long.* Every other site; one in the
   barrow and one in the parting; twenty minutes.
5. *The rest of the look.* Built, and seen by him moving.
6. *The sound.* "The sound", below.
7. *What the safe place is.* A house with a lit window, the
   builders'.
8. *How the page says where a portal leads.* The label, kept.

## The look

- **A watercolour.** Hyper-real was thought of and not taken.
- **Tried before it and dropped**: dark washes and a loose black
  line, a rust band at the horizon and shattered trunks, after
  English landscape painting of the 1930s and 1940s. "It's just after
  the war, not the decayed containment vessel we're looking for".
- **The picture with the fog shut** was the quietest of the study,
  with the least in it, and the one he chose to work from.
- **Blunt stones.** Pointed ones were drawn first: too like teeth,
  and heavy-handed.
- **Moss stays on the stones.** Letting its colour run past a stone's
  edge onto bare paper, as a painter's slip, was his idea, was drawn,
  and was dropped by him.
- **The dark edge on the low stones**: "an ukiyo-e vibe without going
  too hard".
- **It is day**, not dusk.
- The first build, in stills: "a good start". The remade place
  deployed (21 December 2026): "All done -- looks great!"

## The fog

- **It moves** (20 December 2026). Of the first stills: "let's have
  fog move. Right now the scene is too static, but I think moving fog
  will bring it to life." At the first guess of the wind's speed it
  looked static to him; he chose twice that.
- **The parting is of the ring, not a reward for standing still** (22
  December 2026). As first built it came to somebody inside the low
  ring who had not moved for ten seconds. He took that out: "the
  problem with stillness being rewarded is that I suspect no visitor
  will ever actually discover it ... in a virtual world, people are
  unlikely to do that unless there's a really good reason to stop";
  and "The mist is so thick that I think people will be discouraged
  from exploring too much because they have no points of reference".
  - He first asked for the fog to thin over the whole place in every
    stirring. Told that the place would then be clear for a third to
    a half of all time, he called that "a good point".
  - Three reaches were put to him: the low ring only; growing outward
    through the stirring; the whole place at once. He chose the
    first (the wind as built drops to about a seventh, which is what
    he then tried and kept): "You're in the mist, the wind drops down
    to fifth, and if
    you look around you see a warm, enticing light coming from the
    centre. The mist is still thick. We could also have the horns
    drop a bit more than they do, and the choir and drums increase in
    volume. Ideally they would be positioned on the stereo stage so
    that they are coming from the inner stone circle ... If you go to
    the centre of the circle, you see what you would have seen if
    you'd started there."
  - Tried behind a flag and kept: "That works really well! ... Let's
    bake it in".
  - The light in the fog is warm at his word, where the parting's own
    haze is green-gold.
- **The fog shuts slowly behind a visitor who walks out**: eighteen
  seconds. The draft had "sooner and faster", and then the door in
  the parting could never have been reached. It is a change to what
  was first agreed; he was told, was offered a shorter time, and did
  not ask for it.
- **How a stirring begins**: "I think random times (that are the same
  for everyone) is enough, and then we can close that." Told to him
  and left: nothing marks the moment a stirring begins, where its end
  is marked by the horn.
- **Under the mound there is no fog, but the moor seen from in there
  is still in fog.** He found the fault on the deployed place (21
  December 2026) and guessed the cause.

## Ten trials

On 20 and 21 December 2026 ten things that might make the place
threatening were built, each behind a flag, for him to try in his own
browser. Six are kept and on for everybody; four are dropped and
their code is gone.

| What | His verdict |
|---|---|
| the fog breathes, at a stirring | **kept**, four times as deep as first built |
| a furrow in the fog keeps pace with a walker | **kept**: "That works. Let's keep it." |
| a dimming goes over the visitor's head, fast | **kept**: "Yes, that's good. Unshelved and we'll keep it like that." |
| what people left: rags, white stones, a bowl | **kept**: "Left stuff confirmed OK." |
| rags and lantern flames lean to the middle stone | **kept**: "Lean is good" |
| a light in the fog that is not a visitor | **kept**, made rarer: "The light setup is good" |
| the green spreads outward at a stirring | **dropped**: "Let's pull the green option" |
| carvings that are not as they were | **dropped** |
| a stone that is not on the plan, nearer each time it is lost to view | **dropped**: "Having thought about it, the stone is probably not going to work either." It was the nearest of the ten to a shape in the mist. |
| a carving that becomes words | **dropped**, though it was his idea |

**What the trying showed, for whoever builds the next thing.** Of the
first five he looked at, four could not be seen at all as first
built, and each had passed its test and been looked at in stills.
Stills taken by somebody who knows where to look, and tests of
numbers, do not show whether a thing is noticed. What did: taking the
picture from where a walker stands and looks, and measuring on the
page how much the picture changes.

- **What goes over** was his idea in another form: "a circling flying
  predator is inherently unnerving. So perhaps a moving shadow, as if
  cast by a large bird or dragon or something overhead?" The first
  rule is that the sleeper is never seen, "not a shape, not a shadow
  in the mist", and that was put to him. What he agreed: "a formless
  dimming that passes over", "definitely not something clear". Built
  as a slow circling it could not be seen, and he shelved it. Then:
  "I think we should try making it much faster. The impact we want to
  get is of something swooping fast over the viewer's head. So just
  once, lasting less than a second." That is what is kept.
- **The furrow** could not be seen as first built: it was just past
  the side of the picture, and the ground near a visitor has almost
  no fog on it to part. Now it is placed by the width of the picture,
  and where it has gone the ground is bare.

### Carvings and words

**No carvings are to be added, and nothing in the place is to become
words, without his asking.**

- The brief had carvings: lines that branch like roots, a worn head
  with leaves, and one that, looked at for a minute or two, might
  become plain words for a few seconds (his idea).
- Of the carvings (21 December 2026): "With carve=1 I don't see any
  carvings on any of the rocks. Indeed, I never have." Cups with
  rings were then cut in the low stones so that there were carvings
  to see: "Not a big fan. I think we drop those... The carvings on
  the stones look too much." The stones are as first built, with a
  few thin wandering lines that read as cracks.
- Of the words: "I think that the words appearing was the wrong
  direction, on reconsideration."

## The far house

- **Asked for** on 21 December 2026 ("Let's add on the far light"),
  as the brief's one kindly thing.
- **A house, because a light alone is a lantern.** Of the first
  build, a small warm light: "it's not distinguishable from a yellow
  lantern. And I'm not sure that tweaking the colour would help.
  Visitors will not know the specific set of colours we use". Of
  three studies (a gabled house with one window; a long low house
  with a window and an open door; the first with smoke from its
  chimney) he chose the third.
- **The window is out of place on purpose.** "The light is wrong,
  because it fits the current aesthetic so it's not clearly out of
  place. Maybe a bit hotter, candlelight rather than firelighters?"
  And then: "I think it can be even hotter yet." Of the result: "That
  is exactly right, I think."
- **Whose it is, and when** (22 December 2026): "The 'safe haven'
  that appears during stirrings, I think, is actually a message from
  those who are trying to protect you from the sleepers. The carnyxes
  ... are trying to drive you away, the warm farmhouse is trying to
  draw you away. Therefore it should *not* be visible during
  stirrings. Instead, it should be visible at random intervals during
  the period between stirrings. That will also stop it from competing
  with the circle to draw people away."
  - By the clock, the same for everybody: "Yes, I think so"; and
    "random (but the same for everyone), but about once every 3
    minutes, for 1 minute".
  - A minute does not fit every gap between stirrings. He was told
    what was built instead and did not ask for a change. It is the
    nearest to his words that the stirrings allow without moving
    them, and is his to change.
  - That in the parting the gap to the south has only trees in it:
    "Yes, I think that is OK."
  - That walking toward it ends in the mist turning the walker back:
    "Yes, that's right."
  - Watched in his browser: "That works well!"
- **Tried and taken out: a rift**, the fog thinning along the way to
  the house. It made no difference that could be seen and left a dark
  smudge on any stone in it.

## The cairn

- **Asked for** (21 December 2026): "I think we need at least one
  more discoverable thing." Offered a place to find, a thing that
  happens, or a thing a visitor does, he had the first in mind: "A
  cairn that you cannot climb. On top is a stake and slumped against
  it is a form, which could be a corpse or a guy Fawkes like effigy.
  Sometimes it appears to have glowing green eyes that are looking at
  you, regardless of where you are and your angle (as if it's
  twisting its head). ... Different viewers will see different things
  -- the eyes. What do you think. Too cheesy?"
- **No eyes.** It was said that the risk was all in the glowing eyes,
  which come close to the first rule and to "It is not horror". He
  agreed: "I agree that glowing green eyes is weak. Can we think of
  some way to indicate that it's looking at someone without doing
  that? We probably don't want to give it a well-defined head as that
  would make it too obvious."
- **Four ways were put to him**: that it has no back; that the fog
  opens between it and a visitor; that its rags lean toward them; and
  a dark fold always on their side. "Let's try the first two
  together. And yes, a hush near the cairn is good." The other two
  are not built.
- **Kept**, having walked up to it: "I think that works really well."
  Of the hush, with the sound on: "it was just right". Of the lane:
  "The lane is good -- you can clearly see it from the centre."

## The people

- With people in them on the deployed place (21 December 2026): "now
  I've seen the denizens, which look excellent."
- **The names** (22 December 2026). "The ID tags above denizens'
  heads don't fit in with our aesthetic". Asked what it was about
  them: "Yes, it's the pill's look." (Not, then, that names show
  through fog and stone, which is the shared code's and stands.)
  - The colour: "perhaps it could match" the lanterns, which are a
    softer version of a visitor's chosen colour.
  - Of three directions shown as stills: "I like using the font from
    the title, that's much more in keeping than the sans. However,
    might it be possible to put the names inside roughly-drawn boxes
    using the colour that matches the lantern?"
  - Of the boxes: "Can we have less overlap at the corners, and maybe
    make the verticals slant slightly? ... Not too much, between 0
    and 10 degrees."
  - Built leaning either way, up to 10 degrees: "Let's set the max to
    7 degrees, and also have them only slant in the direction that
    Ada's does (but by random amounts 0-7) -- having them slant in
    different directions is a bit confusing."
  - What is said was first a torn scrap of paper with a faint line
    round it: "No outlines, and blur the edges, but keep the
    roughness of the edges. The idea is that it's a part of the
    watercolour that was never painted on."
  - Deployed: "That looks great! I think we can treat this as done
    for now." Whether what is said should be in the title's lettering
    too he was shown and has not said; it is the page's sans.
- **Eyes** (30 December 2026). Two people facing each other each
  seemed to the other to be looking at the ground. Fixed by putting
  the view at the figure's eyes. Tried by him with two devices:
  "Tests passed OK."
- **Where they look** (1 January 2027). In that trying he found that
  "in neither of our sites does the pitch of someone's gaze alter how
  their head looks". Tried alone in a tour with one stand-in figure
  and a slider that went to eighty degrees either way: "I think we
  can go up to 54 down, 30 up. There's something quite Hainmooresque
  about not wanting to look too far up." (The site template's limit
  is thirty-four each way. By sixty down the head has slid forward
  off the shoulders.) That at eight metres in fog it barely reads he
  was told and let stand. Tried with two devices: "Tested and that
  looks good!"

## The sound

**Closed on 22 December 2026**: "the sound is, I think, just right on
Hainmoor". He was asked by name about the mix, how far a voice
carries, the drums' rhythm and slap, when the choir comes in, the
reverberation and the wind's level, and closed them all.

What it means, and the three things he settled at the start (21
December 2026):

- The fog's sound is "the containment system telling us to run away";
  the parting's is "the entity trying to coax us".
- The lure "should have something subtly wrong with it": "occasional
  slight but sudden surprising wobbles (mostly downwards) in pitch
  while maintaining good relative intonation ... Think wobbly tape
  drive."
- The warning breathes in slow waves and never stops outside a
  stirring.

### The horns

The warning was first a minor chord. His verdict on it: "the chord
needs to be deeper, more brooding"; "both sounds are too synth-y".
Then: "I like the idea of using a carnyx", and of a recording he gave
as a model: "it is just using single notes where we have chords. That
actually works well! That sets an unsettling ground. Then there are
others coming in with much higher pitched totally discordant notes
... The closer we can get to this, the better." The recordings are
not ours and are not in the repository. What was taken from them is
measurements of how such a horn sounds and the manner of the
arrangement; no note of theirs is copied.

He heard the horns alone six times. What each hearing settled:

- **The ground horn**: "The bass is perfect." Settled at the fourth
  hearing. Each call is pitched a little differently, comes up to its
  note from below and falls away at the end, because he asked for
  "more pitch variation".
- **No burst of air at the start of a note, and almost no breath
  noise.** "The burst of air should go"; a hiss over the high horn
  and then over the bass were both breath, and both were cut.
- **No murmur under the horns.** "Drop the hiss and keep the breath."
- **The high horns** were "too bright" and were brought down to where
  the horns measured are.
- **A horn never goes from note to note within a breath.** Three ways
  of joining two notes were built (a cut of 0.06 s; a smooth slide of
  0.4 s; a break of 0.1 to 0.3 s with the pitch thrown about, which
  is what such a horn measures as doing) and he heard each as false:
  "artificial", and of the last, "just sound like glitches, sadly".
  Every note is a new breath, which he had foreseen ("perhaps we
  don't need to worry, as we won't be changing notes on each
  instrument"). **If notes are ever to be joined again, do not try a
  fourth kind of slide of one voice.** What is untried is the old
  note dying as the new one starts, the two sounding together for a
  moment.
- Of the whole, at the sixth: "That sounds just right. Let's put it
  all together."

### The lure

- **The choir** is made from noise through filters, the first of
  three ways built because plain oscillators were what he heard as a
  synthesiser. He chose it. The other two are gone.
- **The tape's slipping**, settled by ear over three clips: "That
  works, both the timing, amount and the double-catch"; slips come
  "at random intervals, mean 15s, SD 3s". One in three goes up
  instead (it was one in five; he heard one and asked for more). And
  it does not come back right: "We make the point it recovers to also
  follow a gaussian, with the original note being the mean, but an SD
  of maybe 7 cents, so that it never quite gets it right and
  sometimes underrecovers and sometimes goes too far. I want the
  sleeping entity to be having slight problems with the concept of
  objective time." Seven cents was too slight to hear, and at his
  word it is 14.
- **The drums** were his idea: "some very subtle, just at the edge of
  hearing, rhythm under that. For some reason polyrhythm Tom Toms
  sounds plausible for an entity whose preferred humans are hunter
  gatherers." They are "the entity's thing, only audible during the
  stirring".
- **The returning horn at a stirring's end**: "lands well."

### The levels

- Of the whole, as a file: "That worked really well! My one worry is
  if the choir and drums are too loud, but I think I need to hear it
  while in the space now." He set them in the place with temporary
  sliders: "Horns ... can go to 1.25, high horns down to 0.6. Choir
  0.7, drums 0.85. Birds and wind stay at 1.0." Each is a multiple of
  what was built before it: the drums at 0.85 came to the 0.17 named
  below.
  (He took the horns
  slider to be the deep horn alone; it was all three. What is built
  is what he heard.)
- **The horns' reverberation**: "Direct 1.0, reverb 3.0, length 3.5s,
  tone 5.5kHz, delay 0.05s", and then "Actually, sorry, direct should
  be 0.5". Three was as far as the reverb's slider went; whether he
  wanted more was asked and not answered.
- Told to him with that: the warning is now about 7 dB louder than a
  stirring, where they were level, and the limiter that holds the
  loudest moments down works on the horns.
- **With the clearing** the drums went up by three tenths (`DRUM_MIX`
  0.221 where he had set 0.17), the choir is louder and the horns
  lower out in the fog. All told to him before he kept it.
- **The wind** is 4.4 dB quieter than the one he first set by ear: it
  was being cut off at the top of its gusts, and everything was
  turned down together to fit. Closed with the rest.
- On a phone, deployed (21 December 2026): "It worked really well!"

### In the barrow, and by the cairn

- "The wind dies off as we walk into the tunnel, but the horns either
  don't, or are less quietened." Measured, he was right. Now the
  horns are turned down and dulled as the wind is: "That worked
  well."
- "The stirring music, drums and birds should be quietened by going
  inside it just as the horns and the wind are." (This is where he
  corrected where the sleeper lies: "The place", above.) "That worked
  well."
- The hush by the cairn: "it was just right".

### What was refused or taken out

- **The trial flags are gone** (23 December 2026): "Clock is
  definitely useful, but I'm tempted to remove all of the others."
  Every number was left as built. To try one again, the flags are at
  `git show 715b8b1:src/88-sound.js` (and `#wind=`, `#hush=` in
  `src/00-core.js` and `src/67-cairn.js` there).
- **The old chord and the two other choirs are gone** ("We can get
  rid of the #chord flag"; "let's remove the choir flag as well").
  They can be read at `git show ed5df1a:src/88-sound.js`.
- **Sliders for a site's own sound in the shared sound menu**: his
  suggestion of 23 December 2026, closed on 1 January 2027 with
  nothing passed on. "Temporary sliders to get the right balance are
  easy for an agent to put together and then delete. Thinking about
  it, the same could be said of the existing advanced audio." So
  when the sound next needs balancing, make a panel of the site's own
  for it, shown only when the address asks, with the number beside
  each slider, and delete it afterwards. He means to ask core's
  keeper whether "Advanced" in the sound menu should itself go or be
  for developers only. It was done in the shared code on 2 January
  2027: the section is "Tuning", shown only at `?sound=tune`, and no
  browser remembers its numbers (`CLAUDE.md`, "Voice").
- **A place's own sound is not turned down to make voices easier to
  hear.** It was suggested from here to whoever keeps the shared
  code, and refused for every site (22 December 2026): "The idea of
  background sounds being reduced in noisy environments has been
  rejected: a noisy site should always be noisy. In Hainmoor in
  particular, I did drop the background noise a bit, but even after
  that I had to huddle with people and speak louder in order to be
  heard -- which is exactly what we want in terms of the feeling of
  the world! Places to meet and chat should be quieter, just like in
  the real world." **Do not raise it again.** It is also why the moor
  is loud beside voices: that is wanted.
- **Browsers without Web Audio are not provided for**, suggested and
  refused the same day: they "are too old to be able to run any of
  this stuff, so we decided to not worry about them."
- **Different reverberation for the choir, drums and birds** ("much
  less during a stirring") was his thought on 21 December 2026 and
  was closed with the rest; they pass through one that gives almost
  nothing back.
- Not built: any sound for what goes over, for the far house, or for
  the dreams in the doors.

## Voices

- **The mix beside voices** (22 December 2026), set by ear on the
  deployed site with two devices and copied from the sound menu: the
  moor at 75% beside voices at 100%, and for voices a little reverb,
  long and dull, that begins late and carries far.
- **Twelve metres** is how far a voice carries: the template's
  number, which he used and found right.
- **Only the barrow does anything to a voice** (30 December 2026): "I
  think that muting due to any of the other scenery on the page would
  lose the openness of the scene, but the barrow is naturally
  enclosed." Agreed, and for two more reasons put to him: a standing
  stone is a slab in open air, which a voice goes round; and in fog a
  voice is how people find each other.
- **Nothing comes through the earth.** Asked whether it should be
  silence or a faint dull murmur: "Silence, I think. Let's start with
  that and tweak if we need to".
- Tried on the deployed site with two devices: "That worked well!" He
  named no leak and changed no number.
- **A microphone turned off and on** (tried 28 December 2026): "it
  seemed to take a second or two for the mic to come back after the
  off/on, but it did come back (and Hainmoor is noisy enough on its
  own that it can be hard to be sure)." Read in the shared code, not
  measured: the wait is on the speaker's side, where each turning-on
  asks the browser for the microphone afresh.

## The site and the shared code

- **Avatars are off** (30 December 2026): "leave avatars switched
  off"; "we're not going to enable that yet". To turn them on is his
  decision and a piece of design work: this place draws its people
  with a shader of its own.
- **The site is open to anyone with a Google account** (30 December
  2026), his choice, for a blog post about the project. Opening and
  shutting it is done on the server, by him (`docs/DEPLOY.md`).
- **The look a visitor's page sends** (1 January 2027): raised with
  him as new for his privacy page. "All of the other sites already
  handle gaze pitch, I think, apart from the Interstice...?" So it
  rests on his word that the page already covers it: the page was not
  read again for this.
- **A click on the view does not take hold of the mouse** (22
  December 2026): he had only ever set the hold off by accident.
- **The page opened from a file, with no server,** need not be
  supported (17 December 2026).
- **On a phone**: "Historically we've had few problems with phone
  performance." And of the names' filters, the cairn and the sound
  (23 December 2026): they "perform fine on my phone, though it's a
  high end one. Will have to see how it holds up with lower end ones
  -- that holds for everything though."
- **The sound menu lying over the title on a phone**: "Not bothered
  about the sound menu covering things, that's OK for a pop-up."
- **Portal arrival points are not in the Places menu**: "portal
  arrival points don't appear in places with the current codebase,
  unless they're configured specifically to do so. That's what we
  want."

## How the work is done

- **Showing him** (1 January 2027; Vaporum is another of his sites):
  "the Vaporum agent and I have
  converged on a very rapid way to add stuff and get it out the
  door". It is `CLAUDE.md`, "Showing the owner". The head's limits
  were the first thing worked that way here.
- **One agent to a site** (1 January 2027): "From now on you keep
  only Hainmoor: do not change anything in the Interstice's
  repository, and read it only when I ask."
- **Notes for whoever keeps the shared code** go in a file,
  `TEMPLATE-NOTES.md`, that he hands over and then has taken out. The
  last set is at `git show 1d48391:TEMPLATE-NOTES.md`.
