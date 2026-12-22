# Notes for the keeper of the template, wwwad-core and wwwad-walk

This file is for whoever keeps `gpjt/wwwad-site-template`,
`gpjt/wwwad-core` and `gpjt/wwwad-walk`, and for nobody else: it is not
instructions for this site, and nothing here need be acted on. What the
next agent working *here* needs is in `CLAUDE.md`.

Each entry says what happened, what that rests on (read in the code,
seen when run, told by the owner), and one thing that would have
prevented it. Things that worked and should be kept are here too. No
keys, and nothing that is true only of one person's machines.

The owner decides whether to send it.

## Built on

Hainmoor was **not made from the template**: it is older (built on 8
December 2026 inside another repository, and given its own on 12
December). So it has no `CHANGES.md` of its own, its files have other
names (`src/90-player.js` where the template has `src/90-walk.js`), and
it already had a sound of its own with a button for it.

- Before this work: `wwwad-core` at `73d34c3`, `wwwad-walk` at
  `787e097`.
- This work (22 December 2026): voice chat, added by the ten steps
  under "22 December 2026" in the template's `CHANGES.md`, read at the
  template's commit `b4129c7`. `wwwad-core` moved to `a73b154`;
  `wwwad-walk` unchanged, as the entry says.
- Done by a coding agent that had not seen the voice code before, with
  the template fetched from GitHub and the two libraries read only as
  installed in this site's `node_modules`. No other site's source was
  looked at.

## What worked, and should be kept

1. **The ten steps were enough, for a site that is not a copy.** Each
   names what to add and where, not a whole file to replace, so they
   mapped onto files with other names without guessing. The voice test
   passed the first time it was run. (Seen when run: 19 checks, "all
   checks passed".)
2. **"Run `npm test` before changing anything else"** (step 1). It
   took about ten minutes here and passed, and so everything after it
   was known to be this work's. Keep it as the first step.
3. **`wwwad-core`'s `docs/VOICE.md`, "A site with a sound of its
   own"**, says when `background` is called and with what, and that
   was all that was needed to hand an existing sound over. In
   particular "it must be cheap to call again with the same values"
   and "make the `AudioContext` ... inside that first call" are the
   two things an old toggle-button gets wrong.
4. **The words of the voice test's checks** read as a description of
   what a visitor should find, which made it plain what had been
   shown and what had not ("It cannot show how any of it sounds").
5. **`"which side"` in the test** caught nothing here, but is the
   right check: `right` is the easiest of the three functions to get
   backwards.

## Notes

### The template (`CHANGES.md`, `AGENTS.md`)

1. **Step 8 does not say to take the old button out of `wwwadWalk`'s
   `alsoButtons`.**
   - What happened: this site had `alsoButtons: [$('soundBtn')]`, as
     the walking library's own header suggests for a sound button.
     With the button gone from the page that is `[null]`, and the page
     would stop as it starts. It was noticed by reading, before
     anything was run.
   - Rests on: read in `wwwad-walk.js` (its header, and the line that
     calls `addEventListener` on each entry with no check).
   - Would have prevented it: a line in step 8, "and take it out of
     `alsoButtons` if you gave it to `wwwadWalk`"; see also the note
     on wwwad-walk below.
2. **Step 8 does not mention the old button's own style rule or its
   click handler.** Both were found by searching for the button's id.
   Small, but "search your source for the button's id and remove every
   use" would cover this and note 1 in one sentence. (Read in this
   site's source.)
3. **Step 4 says "Copy `src/85-sound.js`".** A site with a sound of
   its own may well have a file about sound already, and one numbered
   85 or after (here `85-visitors.js` and `88-sound.js`). The new file
   went in as `89-voice.js`. The step could say what the name must
   satisfy: after the file that makes `net`, before the one that calls
   `bindSound()`, and any name. (What was done here.)
4. **Step 7 does not say that the hooks must be made after
   `bindSound()` has run.** `voice` and `sound` are put into `__dbg`
   by value when `installDebug` runs. In the template that is after
   `bindSound()`, and so it was here; in a site that makes its hooks
   earlier they would be `null` for good, and the test's first check
   would fail without saying why. A word in step 7, or the hooks
   written as functions in the template, would cover it. (Read in the
   template's `src/90-walk.js` and this site's `src/90-player.js`. Not
   met in practice.)
5. **Nothing checks a site's own sound under the controls.**
   `voice.cjs` shows that voice is joined up; for `background` there
   is no shared check, and step 8 is the one step with nothing to run
   afterwards. This site wrote its own (`test/sound.json`, run by
   `shot.cjs`): a new visitor finds the sound off and nothing made; a
   press starts it at level 1; the menu has the site's slider by its
   label, and moving it to 50 gives 0.5; a second press stops it.
   - One thing had to be worked out for it: the controls do not count
     a visitor as having pressed anything until a `pointerup`,
     `keydown` or `touchend` reaches the window, and a button's
     `click()` from a script sends none of those. The spec sends a
     `pointerup` first. (Read in `wwwad-sound.js`; seen when run.)
   - Would help: either a few lines in `voice.cjs` for a site that
     gives `background` (it already opens the menu and looks at its
     rows), or a paragraph in `docs/TESTING.md` on pressing the
     loudspeaker from a spec.
6. **"Tell the owner" in step 8 is right, and one more thing changes
   for visitors than it lists.** It says that a new visitor finds the
   sound off and that the old choice is not carried over. Also: the
   choice is now *remembered*, where a site's own button may never
   have remembered it (this one did not), so a returning visitor's
   sound starts at their first press or key anywhere. (Read in
   `wwwad-sound.js`; seen in a browser, loading the page a second
   time.)
7. **A site that keeps `CLAUDE.md` and has no `AGENTS.md`.** Step 9
   says to take "Voice" from `AGENTS.md` "into your own". It was taken
   into `CLAUDE.md` here, in this site's own words. Nothing went
   wrong; the step might say "into your own notes for agents,
   whatever they are called".

### wwwad-core

8. **The slider goes to double, and nothing says what that does to a
   site's sound.** `level` is "from 0 to 2 once the visitor has moved
   the slider: multiply your own loudness by it". A site whose sound
   already fills what can be played (this one holds its loudest
   moments down with a limiter and then sets one last gain) has
   nowhere to put the second half: the last gain is what `level`
   multiplies here, so above 100% the peaks are cut off. The comment
   in `wwwad-sound.js` gives the reason double is allowed, and that is
   the owner's choice; but `docs/VOICE.md` could say in one sentence
   that above 1 a full mix will clip, and that this is expected, so
   that nobody builds headroom for it or thinks it a fault. (Read in
   both files; the clipping is by arithmetic and has not been
   measured.)
9. **A browser with no Web Audio.** This site's old button hid itself
   when no `AudioContext` could be made. A site cannot now say "I have
   no sound after all": the loudspeaker stays, pressed or not, and
   does nothing. Probably nobody is in that case any more. Noted only
   because it is a thing the old code did that the new cannot. (Read
   in `wwwad-sound.js`.)
10. **Voices and a site's sound are two sound paths with nothing
    between them.** The voice code has "one AudioContext for voice,
    apart from any sound of the site's own" and plays voices as loud
    as they arrive. So a site's limiter never sees a voice, and a loud
    site (here horns that sit in their limiter most of the time) will
    be mixed against voices by ear alone, through two sliders.
    `voice.hearing()` would let a site turn itself down while someone
    is heard, and nothing in `docs/VOICE.md` suggests it or warns
    against it. A paragraph on how a loud site and voices are meant to
    sit together would save the next such site a design question.
    (Read in `wwwad-voice.js`. Not heard: nobody has yet listened to
    the two together here.)
11. **`docs/VOICE.md` on nginx contradicts itself across two
    places.** "A web server in front" says of `/voice` behind
    `deploy/nginx.conf`: "**this has not been tried**". Its status
    paragraph at the top, and the template's `docs/DEPLOY.md`, say two
    sites are deployed with voice behind nginx set up that way. One of
    them is out of date. (Read in both.)
12. **Earshot counts height and knows no walls** (`docs/VOICE.md`,
    the settings table). Said clearly, and worth keeping said: this
    place has a chamber under a mound, and someone in it is within
    twelve metres of someone standing on top. Nothing to fix; a site's
    owner needs to know it when choosing a radius.

### wwwad-walk

13. **The header's example for `alsoButtons` is a sound button**:
    `alsoButtons: [soundBtn],  // optional: other buttons that should
    hand the keyboard back to the view after a click`. Since 22
    December 2026 the template's advice is that a site has no sound
    button of its own. The example now points at the pattern a site is
    told to remove (note 1). Another example, or a word that the sound
    controls hand the keyboard back themselves (`refocus`), would keep
    the two in step. (Read in `wwwad-walk.js`.)
14. **An entry of `alsoButtons` that is not an element stops the
    page.** `for (const b of [...(o.alsoButtons || []), fs])
    b.addEventListener(...)`. Skipping what is not there would turn a
    dead page into a button that keeps the keyboard. (Read in
    `wwwad-walk.js`; not run.)

### Seen in the voice test's pictures

15. **On a phone, the chat's line "One other person is here." lies
    across the walking hint** ("Left thumb walks, right thumb looks").
    - Rests on: seen in `shots/voice_phone.jpg`, which `voice.cjs`
      takes while the hint is still up. The page's rule lifts the hint
      to clear the chat's buttons (`body[data-net="on"] #hint {
      bottom: 62px; }`, the same rule the template has) and not the
      line above them. It is not new with voice: the presence test's
      phone pictures are taken later, after the hint has gone, and do
      not show it.
    - Would prevent it: the hint lifted further while that line is
      shown, or the two given different sides. Which of the three
      repositories owns that is the keeper's to say: the hint is
      wwwad-walk's, the line is wwwad-core's, the rule is the page's.

### Small things

16. **After loading the page a second time in the tests' browser, the
    sound started with no press.** A `pointerup` that the browser
    marked as its own arrived at the button the mouse had last been
    over. Probably the test browser's doing, and harmless (the sound
    was on from last time, which is the case the controls mean to
    start). Its cause was not found. Mentioned in case a test of "a
    link makes no noise" ever passes or fails for this reason. (Seen
    when run, in headless Chromium driven by Playwright.)
