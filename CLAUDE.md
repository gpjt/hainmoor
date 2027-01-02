# Hainmoor

A moor in fog, with stones in it, and something under them that stirs:
a World-wide WAD site, built on `wwwad-core` and `wwwad-walk`, at
`hainmoor.gpjt.dev`. Giles owns it and decides what it is; an agent
builds it with him.

**Read before changing anything:**

- `docs/DESIGN.md`: what the place is and means, what is in it, how
  it is built, and what to know before editing it.
- `docs/DECISIONS.md`: what Giles decided, refused or set by ear, and
  what was tried and dropped. Read the part that bears on a thing
  before proposing a change to it.
- `docs/DEPLOY.md`: how it is deployed.
- The protocol and the shared code's guides are in
  `node_modules/wwwad-core/docs/`.

Words these notes use: **the sleeper** is what lies under the stones,
and **the builders** those who buried it. It **stirs** about once in
three minutes, for everybody at once, and then in the ring the fog
**parts**. The **dreams** are the doors to other sites that come and
go. A **watcher** is a visitor who has not signed in and joined in:
they see, and are not seen; one who has **joined in** (a denizen) is
seen, and can chat and speak. **The mix** is how loud voices and the
moor's own sound are beside each other.

## Where things stand

- **Deployed**: the build of commit `d1153a7` (2 January 2027), which
  is the last that changed what a visitor meets; asked from outside,
  the public page was that build byte for byte, and the newest
  picture was served. **Keep this point true**: when he says a
  deploy is done and it is checked, put the new commit here in place
  of the old.
- **Pins**: `wwwad-core` `c8f8e23`, `wwwad-walk` `6ef3ccb`, brought up
  to the site template's `CHANGES.md` at its `0912cbf` (its
  `agents-size.mjs` is not taken: "Keeping the notes", below). The template
  is `gpjt/wwwad-site-template` on GitHub: clone it into a scratch
  folder to read it. Its `CHANGES.md` is the list of what a site
  takes, newest first, and each entry names the commits to pin to.
  To move the pins is to take its newer entries, in order: read what
  each changes for a visitor, for the privacy page and for the
  server, tell Giles what you see and what you plan, and run
  `npm test` whole on the new pins before changing anything else.
  Giles usually says when there is an entry to take.
- **The site is open**: anyone with a Google account may join in,
  chat and speak ("Privacy, and the open site", below).
- **Everything that was asked for is built.** "The list", below, is
  empty.

## The list

What Giles has named for later. Add to it when he does, with his
words and the day. **Nothing on it is built before he has talked it
through.** When a thing is done, take it off, and put what he decided
in `docs/DECISIONS.md`.

**Nothing is on it** (1 January 2027).

## What is switched off

- **Avatars** (figures of a visitor's own, from a file), which the
  shared code can do: `place.json` has no `"avatars"` line,
  `build.mjs` does not list `wwwad-avatar.js`, and there is no
  `test:avatar`. Giles: "leave avatars switched off". To turn them on
  is his decision and a piece of design work
  (`node_modules/wwwad-core/docs/AVATARS.md`): this place draws its
  people with a shader of its own.
- **Bots.** None is let in.

## Commands

```
npm run check       # build + syntax check
npm test            # check, then test:page, test:walk, test:pictures, test:fog, test:signs, test:sound, test:barrow, test:presence, test:portal, test:voice, test:gaze, test:tour
npm run serve       # http://127.0.0.1:8767/
npm run shot -- '{"shots":[{"out":"shots/look.jpg","place":1}]}'     # a picture, to be looked at
npm run study       # the still the look starts from, drawn into shots/
```

**None of the test commands builds the page** but `npm test` itself
and `test:tour`; nor does `npm run shot`. Run `npm run check` first,
or they test the last build. `docs/DESIGN.md`, "What is checked, and
what is not", says what each test shows; `test/site.cjs` is what the
shared test tools are told about this site, and the tools and their
guides are in `node_modules` (`docs/TESTING.md` in each library).
`npm run test:presence`, `test:voice`, `test:gaze` and `test:tour`
leave pictures in `shots/`: look at them.

`#clock=N` after the address sets a visitor's clock to N seconds, to
see what the clock brings round seldom (`docs/DESIGN.md`, "The two
clocks"). It is the only flag of the site's own, besides `?tour=`.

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

- **This is the only site kept from here.** Each of Giles's sites
  has an agent of its own. His words (1 January 2027): "From now on
  you keep only Hainmoor: do not change anything in the Interstice's
  repository, and read it only when I ask." The same goes for every
  other site's checkout on this machine, for `wwwad-core`'s
  (`/home/giles/Dev/wwwad-core`: use what is in `node_modules`, or a
  clone of your own in a scratch folder) and for the repository of
  his privacy page. What follows from it:
  - What has happened at another site is not known here: ask him,
    and do not go and look.
  - What this place has from other sites is as it was copied: the
    list of dreams in the barrow's doors and the six pictures in
    `static/pictures/` (`docs/DESIGN.md`, "The portals"). To bring
    any of it up to date needs another repository read, so ask him
    first.
  - The Interstice's door to the moor asks for the place
    `interstice-gate`. To rename or move a place by a door is a
    change to another site too: raise it with him.
  - **Other agents' servers and browser tests run on this machine.**
    Leave them alone, and stop only what you started. The test tools
    take turns: a test that finds another site's running prints whose
    it is waiting for, so allow for the wait in a time limit
    (`WWWAD_TEST_LOCK=off` runs without waiting).
- **What is settled stays settled.** The rules of the place
  (`docs/DESIGN.md`, "Rules": the sleeper is never seen, it is not
  horror, nothing explains, nothing can hurt a visitor) are not
  bent. No carvings and no words are added. The cairn is in no menu
  and in no tour. Every number in the table at the head of
  `docs/DECISIONS.md` is Giles's, and the whole of the sound is
  settled by his ear: none of it is changed without his asking.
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
- **What is shared lives in its own repository, and has a keeper of
  its own.** Presence, chat, voice, portal links and the server are
  `wwwad-core`'s; walking is `wwwad-walk`'s; another agent keeps
  them and the site template. They are not changed from here, and no
  private or patched copy is kept here. If something of theirs is
  wrong or lacking, tell Giles and write it in `TEMPLATE-NOTES.md`
  ("Voice", below, says what goes in it). When a fix is made there,
  this site is pinned to the new commit:
  `npm install "git+https://github.com/gpjt/<repo>.git#<commit>"`
  (editing the commit in `package.json` and running `npm install`
  keeps the old one, because the lock file still names it).
  Rendering code is this site's own.
- **Names and chat are untrusted text.** Never put them into `innerHTML`,
  a shader or a URL without escaping. Use `wwwadCleanName`,
  `wwwadCleanText` and `wwwadCleanColour` from core.
- **Keys and people's addresses never go in the repo.** Do not ask Giles
  to paste a secret into a conversation.
- **A change to the protocol is a design decision**, made in core by
  its keeper and raised with Giles first. So is anything that changes what the site
  keeps, stores in a browser or sends ("Privacy, and the open site",
  below).
- No real brands, people or copied artwork. At present, textures
  are painted in code; a picture of our own (a photograph Giles took,
  say) may be used where it is the better way. The six pictures in
  `static/pictures/` are the views through the doors, rendered from
  the other sites' own scenes (`docs/DESIGN.md`, "The pictures"). No
  recorded music that is not ours: the sound is made in the page.
- **Nothing of Giles's own life goes into the repository**: not what
  the mood of the place came from, nor any story he tells in passing.
  Pictures he sends as reference are reference only and are not kept.
- **No private address goes into the repository**: not this
  machine's address on Tailscale or any other network, nor its name,
  in a note, a test or an example. (The sites' public addresses, and
  paths, are another matter.)
- **Anything new that moves must stand still for a visitor who has
  asked for less motion** (`REDUCED`; `docs/DESIGN.md`, "The fog",
  lists what does). No test keeps it: try it by hand in a browser
  set that way.
- One required runtime dependency: three.js 0.185.1 from jsDelivr. The
  web fonts (Cormorant Garamond and Karla, from Google Fonts) are
  optional: the page must work and look acceptable without them.
- Phones matter as much as desktops. Test touch as well as keyboard and
  mouse.

## Voice

People who have joined in can talk to each other (`docs/DESIGN.md`,
"Voices"; `node_modules/wwwad-core/docs/VOICE.md` is the guide: read
"The page's side" before changing anything of it). These rules are
about people's microphones, and so are not Giles's to waive lightly:
raise it with him if a change would touch one.

- **Only the visitor turns their microphone on**, by pressing its
  button, in this visit: never from a remembered setting, a link, or
  code here. Nothing may call `sound.microphone(true)` or
  `voice.speak(true)` unasked.
- **Nothing a microphone picks up is kept, logged, measured or sent
  anywhere but to the people nearby.**
- **Do not change how the buttons and the menu behave, and do not
  patch the shared files.** If something of theirs is wrong, tell
  Giles, and write it in `TEMPLATE-NOTES.md` (below).
- **Nothing in the place may say or suggest that the barrow, or
  anything else, keeps what is said from anyone.** A voice the barrow
  silences is still sent to every page within the radius.
- **`SOUND_SETTINGS` in `src/89-voice.js` is his, by ear.** He copies
  it from the sound menu on the deployed site, under "Tuning", which
  is shown only when the address ends `?sound=tune`
  (`https://hainmoor.gpjt.dev/?sound=tune`). Signing in comes back to
  the plain address, so he signs in and joins in first and then opens
  that one; nothing moved under "Tuning" is remembered, so he presses
  "Copy settings as JSON" before leaving the page. What he copies
  goes there whole, in place of what is there. Then ask him to press
  "Reset the mix" in his own browser, which still remembers the two
  sliders for how loud, or he hears the mix twice over: his sliders
  on top of the site's. A number that does not fit its range is named
  in a console warning, on which the voice test fails.
- **Do not change `MASTER` in `src/90-player.js` to set the moor
  against voices**: that is what the mix is for.
- **No test can hear.** What is heard is tried by people, on the
  deployed site (sign-in and https are needed: a browser gives a
  microphone to no other kind of page), with a second person or a
  second device in another room, on a phone as well as a desktop.
  Give him a short script: what to do on each device, in order, and
  what should then be heard. On `npm run serve` with no sign-in
  everyone is a watcher and there is no microphone: that is not a
  fault.

`TEMPLATE-NOTES.md` is for whoever keeps the template, core and walk:
anything of theirs that was wrong, misleading or missing (what
happened, what that rests on, one thing that would have prevented it;
no keys, nothing true only of one person's machines). **There is no
such file just now.** When there is something to say, start it with
only the new entries and tell Giles; he decides whether to send it,
and has it taken out once it is passed on.

## Privacy, and the open site

- **Giles has a privacy page for all his sites**,
  https://wwwad.gpjt.dev/privacy.html, kept in a repository that is
  not this one's to change. It says it lists everything a site keeps,
  logs, stores in a visitor's browser or sends to anyone. So a change
  here that alters any of that (a new host a file is fetched from,
  something more remembered in the browser, something more sent to
  the server, avatars turned on, a bot let in) is raised with him as
  a change to that page too. So is a move of the pins:
  `node_modules/wwwad-core/docs/PRIVACY.md` is core's own list to
  read against. The link to the page is the last thing in the row of
  buttons (`privacy`, where `src/85-visitors.js` calls
  `wwwadVisitors`).
- **Nothing in the place may say that anything is private that is
  not.**
- **The site is open** to anyone with a Google account (30 December
  2026), so strangers may be here, and a list of those kept out is
  all the moderation there is. Opening and shutting it is Giles's,
  done on the server (`docs/DEPLOY.md`, "Who may join in").
- **The server's log holds strangers' addresses**, in its lines of
  who arrived. **Nothing of those is pasted into a conversation, and
  do not ask him for it.** The lines `docs/DEPLOY.md` has him look
  for after a restart (that it is listening, that voice is on, who
  may join in) name nobody: he may say what they read. That a server
  was restarted rests on his word; the check from outside shows only
  the page.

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
   (What is on "The list", above, is still talked through with him
   first: this is what happens after the talking.)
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
  2026 were this, behind flags: `docs/DECISIONS.md`, "Ten trials",
  which also says what the trying showed.)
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
  The page's own clock (a stop's `t`) moves only the wind's gusts,
  the fog's drift and flicker.
- **Sound.** A tour makes no connection, so there are no voices in
  it, but the moor's own sound plays once the loudspeaker is pressed:
  a stop set before a stirring is the quick way for him to hear one.
  Nothing here can hear, so how anything sounds is his to judge, and
  the settled levels are not changed without his asking. **When he
  asks for a level to change**, make a panel of the site's own for a
  while, shown only when the address asks for it, with a slider for
  each part and its number beside it, shut while the sound is
  changing; he sets it by ear in the place and sends the numbers
  back; they are written into the code (`follow()` in
  `src/88-sound.js`, where a comment says how loud each part is) and
  the panel is deleted. Never sliders in the shared sound menu.
- **Let him try a choice with his own hands.** Where the question is
  which of two looks better, or how much of something is right (a
  colour, a size, a speed, how loud), a switch or a slider on the
  page, for a while, answers it faster than rounds of pictures. Show
  the number it is at, so that he can send it back. A setting in the
  address (`?tour=moor.ring&paint=off`) is kept from stop to stop, so
  two links can show the two ways. When the choice is made, write the
  number into the code and take the control out. Nothing for trying
  is left in the page.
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
  of something, say what. Like this (the address and the numbers are made up):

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
  shows it: that is the shared code's, in `wwwad-visitors.js`), make that the first stop of what you send back.
- **Afterwards**, keep the tours that show something he agreed to,
  and say in `docs/DESIGN.md`, with the thing itself, which link
  shows it. What he said goes in `docs/DECISIONS.md`. Take out the tours of trials that were dropped. **A tour on
  the published site can be opened by anyone who has its address**:
  so no stop shows what a visitor is meant to find by walking (the
  cairn is in no menu, and in no tour).

Three tours are there. `moor` has two stops and is there for the
tests to step between (`npm run test:tour`): the site took the means
to show something, not a tour of itself. `gaze` shows what Giles
agreed for a figure's head (`docs/DECISIONS.md`, "The people"), and
`dream` a dream in each of its two doors ("The place", there).

## Owner preferences

- Giles reviews design decisions. If a change contradicts the design
  note, stop and raise it; do not quietly redesign.
- Say what a claim rests on: read in the source, shown by a test,
  documented, or only plausible.
- Commit or push only when asked, and each asking is for that commit
  only. Commit directly to `main`.
- He deploys, by hand (`docs/DEPLOY.md`, "Updating"): tell him which
  of the two ways a change needs, by one test alone: are
  `package.json` or `place.json` touched? Then it is the whole
  update. **Give the commands to deploy, and what to try after them,
  only once what they deploy is pushed**: ask whether to commit and
  push in a message with no deploy command in it, and give the
  commands in the message that reports the push. A command that
  stands above a closing question is easily run before the question
  is read. When he says it is done, ask the
  public page from outside and compare it with the build of the
  commit (`docs/DEPLOY.md` has the line; the working copy must be at
  the commit he deployed, with nothing changed in `src/`, comments
  included, since they are in the page), and say what you found.
- He often reads on a phone. Put a plan of work in the conversation
  itself, since the app there does not show a plan kept in a file.
  Send stills one to a message, each with a lettered caption: sent
  together, they arrive in another order.
- When asking him to approve something, end with the question in a
  paragraph of its own, naming what would be done and to what.

## Keeping the notes

Each kind of thing has one home. Put it there, and put it nowhere
else.

| What | Where |
|---|---|
| what the place is, what is in it and how it is built, as it is now | `docs/DESIGN.md` |
| what Giles decided, refused or set, with his words and the day | `docs/DECISIONS.md` |
| what he has named for later | "The list", above |
| how to work here, and the rules | this file |
| how it is deployed | `docs/DEPLOY.md` |
| what was done and when | the commit's message |
| which commit is deployed now | "Where things stand", above: one point, replaced each time |

- **This file is read at the start of every session, so keep it
  short.** It is not a diary: when something is built, its account
  goes in `docs/DESIGN.md` in place of what was there, and only a
  rule that an agent must know every time comes here.
  One coding agent (Codex) loads only the first 32,768 bytes of a
  project's instructions and works on as if the rest were not there;
  this file was some 27,000 on 2 January 2027 (`wc -c CLAUDE.md`). The
  template has a check of that size for its `AGENTS.md`
  (`agents-size.mjs`, which warns past 26,000), **not taken here**:
  if this file grows, move a long section ("Showing the owner" is
  the longest) to a guide under `docs/` before it nears the limit.
- **Write the place as it is, not the story of getting there.** "The
  fog shuts over eighteen seconds", not "on 22 December the fog was
  changed to shut over eighteen seconds". The day belongs with a
  decision.
- **Keep what is not known**, and what a thing was judged by: it is
  what stops the next agent from taking a guess for a fact.
- Until 1 January 2027 the notes were a brief, a design log of some
  two thousand lines and a `CLAUDE.md` of eight hundred, which was
  a diary of every piece of work. They are in the history
  (`git show 2394b42:CLAUDE.md`; `docs/DESIGN.md`, "Where it came
  from", names the others).
