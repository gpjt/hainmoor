'use strict';
// --- what is heard besides the wind ------------------------------------------------------------
// Two voices, and they disagree (docs/REMAKE.md, "The sound"). The fog is the builders' work, and so is the dark sound
// in it: a warning, to turn people away. It is one low minor chord that is struck again and again and breathes in slow
// waves, over something confused and muted. When the sleeper stirs the warning falters, and in the parting, where the
// sleeper is getting through, there is the other voice: a choir on the chord's own upper notes, which are a major chord
// once the bass has gone from under them, and the birds of the forest that was. It is lovely, and it is not quite
// right: now and then the whole of it sags in pitch at once and comes back, as a tape does on a worn drive. When the
// stirring ends the chord comes back in one step.
//
// All of it is made here from noise and oscillators. Nobody who wrote it has heard it: its numbers are in SOUND, and
// the address bar sets them (#warn=, #lure=, #birds=, #drums=, #wow= multiply; #solo=warn|lure|birds|drums|wind is that one alone, at
// its full strength whatever the fog is doing).
//
// The first chord and choir were plain oscillators, and Giles heard them as a synthesiser (21 December 2026). So each
// is now made three ways, to be chosen between by ear (#chord=a|b|c, #choir=a|b|c):
//   a  from noise, through a narrow filter on each harmonic of each note, so that each harmonic rings on as a string
//      does and none is ever exactly steady. (The chord was first noise going round a delay as long as one turn of the
//      note, which is the same sound from one part and not sixty. But a browser adds a delay of its own to such a
//      loop, Chrome 128 samples, and they do not agree on it: every note came out flat, each by a different amount.)
//   b  from oscillators, but many to a note, each drifting in pitch and loudness by itself, with bow noise or breath.
//   c  both together.
const SOUND = (() => {
  const num = (k, d) => { const m = new RegExp('(?:^|[#&])' + k + '=(\\d+(?:\\.\\d+)?)(?:&|$)').exec(location.hash || ''); return m ? Math.min(+m[1], 8) : d; };
  const solo = /(?:^|[#&])solo=(warn|lure|birds|drums|wind)(?:&|$)/.exec(location.hash || '');
  const kind = (k, d) => { const m = new RegExp('(?:^|[#&])' + k + '=([abch])(?:&|$)').exec(location.hash || ''); return m ? m[1] : d; };
  // hall: the horns' own reverberation (below). dry: how much of the horns comes straight; wet: how much by the hall (1: as loud as straight); long: seconds for it to die
  // away by 60 dB; tone: above this (kHz) the hall gives nothing back; wait: seconds before the hall answers. #halldry= #hallwet= #halllong= #halltone= #hallwait=.
  // As built they are what Giles set by ear in the place, with sliders, on 21 December 2026: straight 0.5, by the hall 3, 3.5 s, 5.5 kHz, 0.05 s.
  const hall = { dry: num('halldry', 0.5), wet: num('hallwet', 3), long: Math.max(0.3, num('halllong', 3.5)), tone: Math.max(0.2, num('halltone', 5.5)), wait: Math.min(1, num('hallwait', 0.05)) };
  return { hall, warn: num('warn', 1), lure: num('lure', 1), birds: num('birds', 1), drums: num('drums', 1), highs: num('highs', 1), wow: num('wow', 1), solo: solo ? solo[1] : '', chord: kind('chord', 'h'), choir: kind('choir', 'a'), ground: num('ground', 12) - 12 };       // (ground: semitones to move the horns by, from 12: #ground=10 is two lower)
})();
const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);       // a pitch by its MIDI number
// The chord: F minor, very low, and spread wide as low chords have to be. The Fs are its bass, which goes from under it as
// the fog parts; what is left, with E flat, is A flat major, which is what the choir sings.
const WARN_CHORD = [[29, 1.0], [36, 0.8], [41, 0.9], [44, 0.85], [48, 0.7], [53, 0.45], [56, 0.55]];       // note, strength: F C F A-flat C F A-flat
const WARN_OFF = [[66, 0.5], [66.6, 0.4], [76, 0.3], [76.5, 0.28], [83.3, 0.14]];                                                    // the confusion: notes that belong to nothing, and are not in tune with each other
const LURE_CHORD = [[56, 0.5], [63, 0.55], [68, 0.6], [70, 0.2], [72, 0.5], [75, 0.4], [80, 0.16]];                                  // A flat, E flat, A flat, (B flat), C, E flat, A flat
const WOW = { every: [15, 3], deep: [55, 100], drop: [0.125, 0.6], back: [1.64, 3.34], twice: 0.25, up: 1 / 3, rest: 14 };       // the sag: seconds between (the middle, and how far most are from it), cents, seconds to fall, seconds to come back, how often it catches twice, how often it goes up instead, and how far from true (in cents, most of the time) it comes to rest. The times are the least and most in the clip Giles approved.
// The sleeper's drums: skins struck by hand, each on a pulse of its own, and the pulses do not quite agree (four, three and
// two and a half to a bar of 2.4 seconds, the last two a little out), so they never fall together the same way twice. note,
// seconds between strokes, where it is, how many of its strokes are sounded, and which strokes are leaned on.
const DRUMS = [{ note: 39, every: 0.954, where: -0.5, sure: 0.8, lean: 2 }, { note: 44, every: 0.6, where: 0.15, sure: 0.75, lean: 4 }, { note: 48, every: 0.805, where: 0.6, sure: 0.65, lean: 3 }];
// The warning is horns (since 21 December 2026; #chord=h, and what there is with no flag). Bronze horns with no holes, which can sound only the notes their own
// tubes have. One long one gives the ground: a single low note, blown again and again, a growl with more in its upper harmonics than in the note. Two shorter
// ones go over it, high and seldom, on the notes of their own tubes, which are not tuned to the ground's or to each other's: that is the discord, and nobody
// chose it. They hold a note, waver on it, and slide to the next. TUBE: the ground's note (Hz), and how many semitones above it each high horn's tube is.
const TUBE = { ground: 69.3, high: [4.6, 7.3] };
// Each kind of horn: how its loudness shakes (flutter, about 15 times a second; tremble, at trembleAt; rough, about 32), where its bell and head ring (Hz, dB,
// how narrowly), how much brass there is to the note and how steeply that grows as it is blown harder, where the bell stops carrying harmonics when soft and when
// loud (Hz), and its breath. slope: how fast each harmonic is weaker than the last; thin: below this (Hz) the brass is thinned, so that a low horn is more growl than
// boom. From notes of such horns measured, not copied. (As first built both were muffled, Giles heard: they had a tenth of the sound between 1 and 2 kHz that the
// horns measured have, and too much under 250 Hz.)
const HORNS = { ground: { slope: 0.6, thin: 280, flutter: 0.065, tremble: 0.14, trembleAt: 5, rough: 0.07, rings: [[560, 4, 2]], brass: 2.2, steep: 0.4, bell: [1100, 1600], breath: 0.02, colours: [330, 480, 760, 1150] },
  high: { slope: 1.3, thin: 0, flutter: 0.03, tremble: 0.22, trembleAt: 3.2, rough: 0, rings: [[1200, 9, 4]], brass: 0.45, steep: 0.3, bell: [2400, 3600], breath: 0.02, colours: [420, 760, 1700] } };
const DRUM_MIX = 0.221;       // how much of the drums there is in the place, of what there is of them alone: they are meant to be at the edge of hearing (0.17 until 22 December 2026: 1.3 of that since, with the clearing, at Giles's asking)
const SKIN = [[1, 1, 0.13], [1.59, 0.55, 0.08], [2.14, 0.45, 0.06], [2.65, 0.3, 0.045], [3.16, 0.2, 0.035], [3.6, 0.14, 0.03]];       // how a skin rings: each part of its sound as a multiple of its note, how strong, and for how long (seconds)

function buildMusic(ctx, dest, seed, TURN) {       // TURN: the length of a turn of the stirring (50-sky.js), which the tape below is cut by
  const r = mulberry32(seed || 7), between = (a, b) => a + (b - a) * r(), gain = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const side = (to, where) => { if (!ctx.createStereoPanner) return to; const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, where)); p.connect(to); return p; };       // a place for a thing, to one side or the other
  const rate = ctx.sampleRate;
  // a room for it to be in: far off, and large. Noise dying away is all a reverberation is.
  const verb = ctx.createConvolver(); { const n = Math.floor(rate * 3.4), b = ctx.createBuffer(2, n, rate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (r() * 2 - 1) * Math.pow(1 - i / n, 2.6) * (i < 400 ? i / 400 : 1); } verb.buffer = b; }
  // (door: under the mound everything is dulled, as if heard from the door: the horns by a filter of their own, further on, and the rest by this one.)
  const out = gain(1), wet = gain(0.5), door = ctx.createBiquadFilter(); door.type = 'lowpass'; door.Q.value = 0.5; door.frequency.value = 20000; out.connect(door); verb.connect(wet); wet.connect(door);
  const stage = ctx.createStereoPanner ? ctx.createStereoPanner() : null; if (stage) { door.connect(stage); stage.connect(dest); } else door.connect(dest);       // (stage: where all that is heard from, to one side or the other: follow())
  // (how loud each part is to be, SOUND.warn and the rest, is a gain of its own after the part's: so it can be moved by hand, at once, whatever the part is doing)
  const level = {}, bus = (send, key, straight) => { const g = gain(0), k = gain(SOUND[key]), s = gain(send); g.connect(k); k.connect(straight || out); k.connect(s); s.connect(verb); level[key] = k; return g; };
  const slow = (period, depth, param) => { const o = ctx.createOscillator(), g = gain(depth); o.frequency.value = 1 / period; o.connect(g); g.connect(param); o.start(); };       // something that comes and goes, by itself

  // What the noise-made sounds are made from, and what makes the oscillators unsteady. hiss is white, hush has more body
  // than hiss (it falls away upward as a bowed string's harmonics do), and wander is a slow crooked line.
  const made = (secs, fill) => { const n = Math.floor(rate * secs), b = ctx.createBuffer(1, n, rate); fill(b.getChannelData(0), n); return b; };
  const hiss = made(7, (d, n) => { for (let i = 0; i < n; i++) d[i] = r() * 2 - 1; });
  const hush = made(9, (d, n) => { let last = 0; for (let i = 0; i < n; i++) { last = last * 0.98 + (r() * 2 - 1) * 0.2; d[i] = last; } for (let i = 0; i < 2000; i++) d[n - 1 - i] = d[n - 1 - i] * (i / 2000) + d[0] * (1 - i / 2000); });
  const wander = made(6, (d, n) => { const step = Math.floor(rate / 10); let a = 0, b = r() * 2 - 1; for (let i = 0; i < n; i++) { const k = i % step; if (k === 0) { a = b; b = i + step >= n ? d[0] : r() * 2 - 1; } const u = k / step; d[i] = a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * u)); } });
  const play = (buf, speed, to) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = speed; s.connect(to); s.start(0, r() * buf.duration * 0.9); return s; };
  const two = (buf, above) => { const thin = () => { const b = ctx.createBiquadFilter(); b.type = 'highpass'; b.frequency.value = above; return b; }, a = above ? thin() : gain(1), b = above ? thin() : gain(1); play(buf, 1, a); play(buf, 0.87, b); return (to, i) => { const x = gain(0.4 + 0.6 * ((i * 0.37) % 1)), y = gain(1 - 0.6 * ((i * 0.37) % 1)); a.connect(x); b.connect(y); x.connect(to); y.connect(to); }; };       // two runs of one noise, mixed differently for each thing fed, so that it is a long time before anything comes round again
  const drift = (depth, ...params) => { const g = gain(1); play(wander, between(0.25, 0.6), g); params.forEach((q, i) => { const h = gain(Array.isArray(depth) ? depth[i] : depth); g.connect(h); h.connect(q); }); };       // each thing drifted goes its own crooked way
  const hushed = two(hush, 30), hissed = two(hiss);       // (30: nothing below hearing goes into the strings, which would ring with that too)

  // the warning
  // The horns' own reverberation (21 December 2026). Giles heard none in the one above ("I'm not getting a reverb"), and wants each kind of sound to have its own:
  // "tons for the warnings and then much less during a stirring". So the horns, low and high alike, go by this and not by that one. It is noise dying away, as
  // that is, but made to a length (SOUND.hall.long), sized so that hall.wet 1 gives back as much as comes straight, kept from giving back what is above hall.tone,
  // and answering after hall.wait. He found the settings by ear in the place (SOUND.hall, above): six times as much comes back as comes straight.
  const horned = SOUND.chord === 'h', direct = gain(SOUND.hall.dry), hall = { into: gain(1), wait: ctx.createDelay(1), tone: ctx.createBiquadFilter(), wet: gain(SOUND.hall.wet), room: null, long: 0 };
  hall.tone.type = 'lowpass'; hall.tone.Q.value = 0.5; hall.tone.frequency.value = SOUND.hall.tone * 1000; hall.wait.delayTime.value = SOUND.hall.wait; hall.into.connect(hall.wait); hall.tone.connect(hall.wet);
  // Under the mound the horns are a murmur from the door, as the wind is: quieter (sunk), and with nothing left of them above a low pitch (earth). Both come after
  // the reverberation, so that what is still ringing goes dull with the rest. (As first built they were only turned down, by 14 dB, and less than that came of
  // it, because the thing that holds the loudest moments down let go as they fell: measured, 9 to 11 dB where the wind falls 20 to 32, which is all of the wind
  // that a phone can play. Giles, on a phone: "it felt like they were not losing any volume".)
  const earth = ctx.createBiquadFilter(), sunk = gain(1); earth.type = 'lowpass'; earth.Q.value = 0.5; earth.frequency.value = 20000; direct.connect(earth); hall.wet.connect(earth); earth.connect(sunk); sunk.connect(dest);
  function room(long, t) {                                   // a room that long: the one before it is faded out as this one comes in
    const n = Math.floor(rate * Math.min(long, 10)), b = ctx.createBuffer(2, n, rate), c = ctx.createConvolver(), g = gain(0), was = hall.room;
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let sum = 0; for (let i = 0; i < n; i++) { d[i] = (Math.random() * 2 - 1) * Math.pow(10, -3 * i / (rate * long)); sum += d[i] * d[i]; } const k = 1 / Math.sqrt(sum); for (let i = 0; i < n; i++) d[i] *= k; }
    c.normalize = false; c.buffer = b; hall.wait.connect(c); c.connect(g); g.connect(hall.tone); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.2);
    if (was) { was.g.gain.setValueAtTime(1, t); was.g.gain.linearRampToValueAtTime(0, t + 0.2); setTimeout(() => { was.c.disconnect(); was.g.disconnect(); hall.wait.disconnect(was.c); }, 1000); }
    hall.room = { c, g }; hall.long = long;
  }
  if (horned) room(SOUND.hall.long, 0);
  const warn = bus(horned ? 0 : 0.4, 'warn', horned ? direct : null), bass = gain(1), chord = gain(0.6), dull = ctx.createBiquadFilter(); dull.type = 'lowpass'; dull.frequency.value = 540; dull.Q.value = 0.5;
  chord.connect(dull); dull.connect(warn); if (horned) level.warn.connect(hall.into);
  const strung = !horned && SOUND.chord !== 'b', bowed = !horned && SOUND.chord !== 'a', share = SOUND.chord === 'c' ? 0.7 : 1, RING = 2.2;       // (RING: seconds a string goes on sounding)
  WARN_CHORD.forEach(([n, v], i) => { const f = NOTE(n), to = n % 12 === 5 ? bass : chord, where = i === 0 ? 0 : (i % 2 ? -1 : 1) * (0.25 + 0.08 * i);
    if (strung) { const feed = gain(1), g = gain(v * share * 9); hushed(feed, i); g.connect(side(to, where)); for (let k = 1; k <= 10 && f * k <= 900; k++) { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f * k; b.Q.value = Math.PI * f * k * RING; feed.connect(b); b.connect(g); } }
    if (bowed) for (let k = 0; k < 4; k++) { const o = ctx.createOscillator(), g = gain(v * share * 0.32); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = between(-11, 11); drift([9, v * share * 0.14], o.detune, g.gain); o.connect(g); g.connect(side(to, where + (k - 1.5) * 0.2)); o.start(); } });
  if (bowed) { const b = ctx.createBiquadFilter(), g = gain(0.012 * share); b.type = 'bandpass'; b.frequency.value = 2400; b.Q.value = 0.8; hissed(b, 1); b.connect(g); g.connect(warn); drift(0.006 * share, g.gain); }       // the hair of the bow
  if (!horned) { slow(23, 0.2, chord.gain); slow(37, 0.11, chord.gain); slow(29, 110, dull.frequency); }       // it breathes: never still, never gone
  // the horns. Each is a plain tone for its note and, over it, the brass: every harmonic, each weaker than the last, through the bell.
  // (The harmonics are each begun at a different point in their turn. Begun together they make one spike a turn, twenty times as tall as the sound is loud, and whatever
  // holds the loudest moments down then clamps every one of them: Giles heard that as clipping.)
  // (Not scattered all the way round, though: 1.2 of the 3.14 that would be. Lips open once a turn, and a horn's buzz is that; scattered wholly, the ground horn
  // lost it and was a smooth hum. Measured: the recording's ground shakes at its own note's rate by 39% of its loudness; ours wholly scattered 25%, like this 43%.)
  const SPREAD = 1.2;
  const brassWave = (slope) => { const N = 64, re = new Float32Array(N + 1), im = new Float32Array(N + 1); for (let k = 2; k <= N; k++) { const a = Math.pow(k, -slope), ph = between(-SPREAD, SPREAD); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); } return ctx.createPeriodicWave(re, im, { disableNormalization: true }); };
  const slowNoise = (type, hz, q) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = hz; b.Q.value = q; play(hiss, between(0.55, 1), b); return b; };       // noise made slow: what shakes a horn, and never twice the same
  const size = (bw) => 0.6 * Math.sqrt(Math.PI * bw / rate);       // about how big noise comes out of a filter that lets bw Hz of it through
  const into = (src, amount, param) => { const g = gain(amount); src.connect(g); g.connect(param); };
  const hold = (q, t) => { if (q.cancelAndHoldAtTime) q.cancelAndHoldAtTime(t); else q.cancelScheduledValues(t); };       // whatever was laid down for later is dropped, and it goes on from where it is
  function horn(to, where, H) {
    const note = ctx.createOscillator(), brass = ctx.createOscillator(), body = gain(0), bray = gain(0), air = gain(0), shake = gain(1), out = side(to, where); brass.setPeriodicWave(brassWave(H.slope));
    const lips = slowNoise('lowpass', 3, 0.7), flutter = slowNoise('bandpass', 15, 1.4), tremble = slowNoise('bandpass', H.trembleAt, 1.2);
    for (const o of [note, brass]) { into(lips, 4 / size(4.7), o.detune); into(flutter, 1.5 / size(10.7), o.detune); o.start(); }
    into(flutter, H.flutter / size(10.7), shake.gain); into(tremble, H.tremble / size(H.trembleAt / 1.2), shake.gain); into(lips, 0.07 / size(4.7), shake.gain); if (H.rough) into(slowNoise('bandpass', 32, 1), H.rough / size(32), shake.gain);
    const bells = [0, 1].map(() => { const b = ctx.createBiquadFilter(); b.type = 'lowpass'; b.Q.value = 0.6; b.frequency.value = H.bell[0]; return b; }); let last = bells[1]; bells[0].connect(bells[1]); if (H.thin) { const b = ctx.createBiquadFilter(); b.type = 'highpass'; b.frequency.value = H.thin; b.Q.value = 0.7; brass.connect(b); b.connect(bells[0]); } else brass.connect(bells[0]);
    for (const [hz, db, q] of H.rings) { const pk = ctx.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = hz; pk.gain.value = db; pk.Q.value = q; last.connect(pk); last = pk; }       // where the bell and the head ring
    for (const hz of H.colours) { const pk = ctx.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = hz; pk.gain.value = 0; pk.Q.value = 1.6; into(slowNoise('lowpass', 2, 0.7), 3.5 / size(3.1), pk.gain); last.connect(pk); last = pk; }       // its colour never holds still
    { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = 2600; b.Q.value = 0.5; play(hiss, 1, b); b.connect(air); }
    last.connect(bray); note.connect(body); for (const g of [body, bray, air]) g.connect(shake); shake.connect(out);
    // blow(t, line, s): from time t, one note, line being [[Hz, seconds]] (one note to a breath: see phrase, below). s.loud: dB below the loudest a horn is
    // blown; s.shape(u, long): how hard through the call, 0 to 1; s.lean: where the pitch leans, [part of the way through, cents]; s.body: more of the note itself;
    // s.scoop: how far under the note it begins (cents), coming up to it in a tenth of a second.
    function blow(t, line, s) {
      const hz = line[0][0], long = line[0][1], amp = Math.pow(10, s.loud / 20), N = Math.max(24, Math.round(long * 12));
      for (const o of [note, brass]) { hold(o.frequency, t); o.frequency.setValueAtTime(hz, t);
        hold(o.detune, t); o.detune.setValueAtTime(s.lean[0][1] - (s.scoop || 0), t); if (s.scoop) o.detune.linearRampToValueAtTime(s.lean[0][1], t + 0.1); for (const [u, c] of s.lean) if (u > 0) o.detune.linearRampToValueAtTime(c, t + u * long); }
      for (const q of [body.gain, bray.gain, air.gain, bells[0].frequency, bells[1].frequency]) hold(q, t);
      for (let i = 0; i <= N; i++) { const u = i / N, e = i === N ? 0 : amp * s.shape(u, long), at = t + 0.03 + u * long;
        body.gain.linearRampToValueAtTime(e * (s.body || 1), at); bray.gain.linearRampToValueAtTime(e * Math.pow(Math.min(1, e), H.steep) * H.brass, at); air.gain.linearRampToValueAtTime(e * H.breath, at);
        for (const b of bells) b.frequency.linearRampToValueAtTime(H.bell[0] + (H.bell[1] - H.bell[0]) * Math.pow(Math.min(1, e), 0.7), at); }
      return t + long + 0.03;
    }
    return { blow };
  }
  // (0.34: so that only the ground blown hard comes near the loudest that can be played. As first built everything the horns did was being held down, hard.)
  const brazen = gain(0.34), tuned = Math.pow(2, SOUND.ground / 12); brazen.connect(warn); bass.connect(horned ? brazen : chord);       // (the ground horn went by way of the chord's dulling as well, at first, four times as loud as by its own way: most of why it was muffled)
  const ground = horned ? horn(bass, -0.1, HORNS.ground) : null, over = gain(SOUND.highs * 1.2), highs = horned ? TUBE.high.map((up, i) => ({ horn: horn(over, i ? 0.6 : -0.55, HORNS.high), tube: TUBE.ground * tuned * Math.pow(2, up / 12), next: i ? between(20, 40) : between(1, 3), rest: i ? [14, 40] : [4, 14] })) : [];
  over.connect(brazen);       // (#highs= : how much of the high horns)
  const waver = (long, by, flat) => { const pts = [[0, between(-by, by)]]; for (let at = between(0.5, 1.1); at < long; at += between(0.5, 1.2)) pts.push([at / long, between(-by, by)]); if (flat) { const mid = between(0.35, 0.6); return [[0, 0], [mid - 0.12, 0], [mid, flat], [mid + 0.05, flat * 0.95], [mid + 0.2, 0], [1, between(0, 20)]]; } pts.push([1, between(-by, by)]); return pts; };
  const swelling = (u) => Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 1.5), blasted = (u, long) => { const at = u * long; return at < 0.28 ? at / 0.28 : (0.12 + 0.88 * Math.exp(-(at - 0.28) / 0.42)) * Math.min(1, (long - at) / 1.2); }, held = (u, long) => Math.min(1, u * long / 0.12, (1 - u) * long / 0.7) * (1 - 0.3 * u);
  // The ground's pitch through one call. It is one note, but a mouth holds it there, and not well: each call is pitched a little differently (mostly under), comes up
  // to its note from below, drifts (mostly down) as the breath goes, wanders, and falls away at the end; and one in three sags in the middle and is pulled back.
  // (Giles, of the ground when it kept within a tenth of a semitone: "the bass sounds right. But maybe it needs more pitch variation?")
  const groan = (long) => { const c0 = between(-70, 30), drift = between(-45, 15), sag = r() < 0.35 ? [between(0.35, 0.6), -between(50, 110)] : null, pts = [[0, c0 - between(30, 70)], [0.35 / long, c0]];
    for (let at = between(0.8, 1.3); at < long - 0.7; at += between(0.5, 1.1)) { const u = at / long; if (!sag || u < sag[0] - 0.13 || u > sag[0] + 0.21) pts.push([u, c0 + drift * u + between(-20, 20)]); }
    if (sag) { const at = (u) => c0 + drift * u; pts.push([sag[0] - 0.12, at(sag[0] - 0.12)], [sag[0], at(sag[0]) + sag[1]], [sag[0] + 0.05, at(sag[0]) + sag[1] * 0.95], [sag[0] + 0.2, at(sag[0] + 0.2)]); pts.sort((p, q) => p[0] - q[0]); }
    pts.push([1, c0 + drift - between(40, 100)]); return pts; };
  const call = (t) => { const long = between(5.5, 8); return ground.blow(t, [[TUBE.ground * tuned, long]], { loud: between(-9, -5), shape: swelling, lean: groan(long), body: 0.6 }); };       // the ground: one long breath, swelling and dying
  const blast = (t) => ground.blow(t, [[TUBE.ground * tuned, 4.5]], { loud: 0, shape: blasted, lean: [[0, -30], [0.05, 0], [1, -10]], body: 1.2 });                                      // and blown as hard as it can be
  // A high horn: one to four notes of its tube, each held and wavered on, and a new breath for each. It does not go from note to note within a breath: three ways of
  // doing that were built and Giles heard each as false (a cut, "artificial"; a smooth slide, "artificial"; a break with the pitch thrown about, as such horns
  // measure, "just sound like glitches"). docs/REMAKE.md has them.
  function phrase(h, t) {
    let p = 3 + Math.floor(r() * 6);
    for (let n = 1 + Math.floor(r() * r() * 4); n > 0; n--) { const long = between(1.6, 6); t = h.horn.blow(t, [[h.tube * p, long]], { loud: between(-6, -2), shape: held, scoop: between(30, 120), lean: waver(long, 45, 0) }) + between(0.25, 0.9);
      p = Math.max(3, Math.min(8, p + (r() < 0.5 ? -1 : 1) * (r() < 0.8 ? 1 : 2))); }
    return t;
  }
  // The murmur under the chord: not under the horns. Giles, of the horns with it: "Is there also a quiet underlying hiss?", and then "drop the hiss and keep the breath".
  const mutter = gain(horned ? 0 : 0.5); mutter.connect(warn);
  WARN_OFF.forEach(([n, v], i) => { const b = ctx.createBiquadFilter(), g = gain(v * 3); b.type = 'bandpass'; b.frequency.value = NOTE(n); b.Q.value = 60; hissed(b, i); b.connect(g); g.connect(side(mutter, i % 2 ? 0.7 : -0.7)); slow(11 + 3.7 * i, v * 2, g.gain); slow(17 + 2.3 * i, 14, b.detune); });
  for (const [f, q, per] of [[340, 5, 13], [820, 7, 19]]) { const b = ctx.createBiquadFilter(), g = gain(0.10); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; hissed(b, per); b.connect(g); g.connect(mutter); slow(per, f * 0.35, b.frequency); slow(per * 0.61, 0.06, g.gain); }

  // the other voice. Everything in it hangs from one thing, wow, so that when it sags it sags together and stays in tune with itself.
  const lure = bus(0.8, 'lure'), wow = ctx.createConstantSource ? ctx.createConstantSource() : null; if (wow) { wow.offset.value = 0; wow.start(); }
  const throat = gain(1), plain = ctx.createBiquadFilter(); plain.type = 'lowpass'; plain.frequency.value = 800; throat.connect(plain); { const g = gain(0.5); plain.connect(g); g.connect(lure); }
  for (const [f, q, v] of [[680, 5, 1], [1100, 7, 0.5], [2650, 9, 0.2], [3350, 10, 0.08]]) { const b = ctx.createBiquadFilter(), g = gain(v); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; throat.connect(b); b.connect(g); g.connect(lure); }       // an open mouth: "ah"
  const blown = SOUND.choir !== 'b', sung = SOUND.choir !== 'a', part = SOUND.choir === 'c' ? 0.7 : 1, Q = 150;
  const glottis = (() => { const N = 28, re = new Float32Array(N + 1), im = new Float32Array(N + 1); for (let k = 1; k <= N; k++) im[k] = Math.pow(k, -1.7); return ctx.createPeriodicWave(re, im); })();       // softer than a sawtooth: what a throat is given to shape
  LURE_CHORD.forEach(([n, v], i) => { const f = NOTE(n), g = gain(v * 0.3), feed = gain(1), where = (i % 2 ? 0.75 : -0.75) * (0.35 + 0.1 * i); g.connect(side(throat, where)); slow(9 + 2.9 * i, v * 0.12, g.gain);
    if (blown) { hissed(feed, i); for (let k = 1; k <= 7 && f * k < 5200; k++) { const b = ctx.createBiquadFilter(), h = gain(part * 60 * Math.sqrt(Q / (f * k)) * Math.pow(k, -0.7)); b.type = 'bandpass'; b.frequency.value = f * k; b.Q.value = Q; b.detune.automationRate = 'k-rate'; if (wow) wow.connect(b.detune); feed.connect(b); b.connect(h); h.connect(g); } }
    if (sung) for (let k = 0; k < 3; k++) { const o = ctx.createOscillator(), h = gain(part * 0.5), waver = ctx.createOscillator(), deep = gain(between(9, 17)); o.setPeriodicWave(glottis); o.frequency.value = f; o.detune.value = between(-9, 9); if (wow) wow.connect(o.detune);
      waver.frequency.value = between(4.6, 6.1); waver.connect(deep); deep.connect(o.detune); drift([8, 6, part * 0.22], o.detune, deep.gain, h.gain); o.connect(h); h.connect(g); o.start(); waver.start(); } });       // each singer wavers at their own speed, and not evenly
  if (sung) { const g = gain(0.03 * part); hissed(g, 3); g.connect(throat); }       // breath

  // the sleeper's drums. A skin is a few ringing parts set going by one push of a hand, and the slap of the hand on it. They hang from wow too.
  const drums = bus(0.45, 'drums'), push = ctx.createConstantSource ? ctx.createConstantSource() : null; if (push) { push.offset.value = 1; push.start(); }
  const skins = DRUMS.map((d, i) => { const f = NOTE(d.note), hand = gain(0), slap = gain(0), to = side(drums, d.where), sk = ctx.createBiquadFilter(), sg = gain(3.5); if (push) push.connect(hand);
    for (const [m, v, ring] of SKIN) { const b = ctx.createBiquadFilter(), g = gain(v * 36); b.type = 'bandpass'; b.frequency.value = f * m; b.Q.value = Math.PI * f * m * ring; b.detune.automationRate = 'k-rate'; if (wow) wow.connect(b.detune); hand.connect(b); b.connect(g); g.connect(to); }
    sk.type = 'bandpass'; sk.frequency.value = f * 5; sk.Q.value = 1.2; hissed(slap, i); slap.connect(sk); sk.connect(sg); sg.connect(to); return { hand, slap }; });
  function stroke(i, t, loud) { const s = skins[i]; s.hand.gain.setValueAtTime(0, t); s.hand.gain.linearRampToValueAtTime(loud, t + 0.0025); s.hand.gain.linearRampToValueAtTime(0, t + 0.006);
    s.slap.gain.setValueAtTime(0, t); s.slap.gain.linearRampToValueAtTime(loud * loud, t + 0.004); s.slap.gain.setTargetAtTime(0, t + 0.004, 0.014); }

  // the birds of the forest that was: far off, and never in time
  const birds = bus(0.9, 'birds'), far = ctx.createBiquadFilter(); far.type = 'lowpass'; far.frequency.value = 5200; far.connect(birds);
  const kinds = [{ at: [2600, 3400], sweep: [1.25, 0.8], len: [0.07, 0.13], gap: [0.05, 0.11], count: [2, 5] }, { at: [3600, 4600], sweep: [0.88, 1.1], len: [0.03, 0.05], gap: [0.02, 0.03], count: [6, 12] }, { at: [1900, 2400], sweep: [1.0, 1.35], len: [0.16, 0.3], gap: [0.12, 0.3], count: [1, 3] }];
  function song(t) {
    const k = kinds[Math.floor(r() * kinds.length)], f0 = between(...k.at), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : gain(1), loud = between(0.3, 1); if (pan.pan) pan.pan.value = between(-0.9, 0.9); pan.connect(far);
    let at = t; const count = Math.round(between(...k.count));
    for (let i = 0; i < count; i++) { const o = ctx.createOscillator(), g = gain(0), len = between(...k.len), f = f0 * between(0.96, 1.04);
      o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(f * between(...k.sweep), at + len); if (wow) wow.connect(o.detune);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.2 * loud, at + len * 0.25); g.gain.linearRampToValueAtTime(0, at + len);
      o.connect(g); g.connect(pan); o.start(at); o.stop(at + len + 0.02); at += len + between(...k.gap); }
  }
  // what is laid down ahead of time by nobody's clock but this listener's: the chord struck again, a bird. plan(until) lays down everything up to then.
  const next = { strike: between(4, 9), song: between(1, 4), call: between(5, 8) };
  function strike(t, hard) {                                 // the same chord, again; or, of the horns, the ground blown as hard as it can be
    if (horned) { if (hard) { const end = blast(t); next.call = end + between(3, 7); } return; }       // (and the ground calls again soon after: left to its own time it could be eighteen seconds)
    const top = 0.6 + (hard ? 0.75 : between(0.22, 0.4));
    chord.gain.setTargetAtTime(top, t, hard ? 0.02 : 0.05); chord.gain.setTargetAtTime(0.6, t + (hard ? 0.5 : 0.3), hard ? 2.6 : 1.8);
    dull.frequency.setTargetAtTime(hard ? 1400 : 900, t, 0.04); dull.frequency.setTargetAtTime(540, t + 0.4, 2.2);
  }
  // The tape. The sleeper's voice is as if played from a tape on a worn drive: it slips (down by 55 to 100 cents, or up by less), is held, and comes back; and one time in
  // four it catches a second time. It does not come back to where it was. It comes to rest a little off true, sharp or flat, and stays there until it next slips: the
  // sleeper "having slight problems with the concept of objective time" (Giles). Off true, not off where it last was: it never wanders away.
  // It goes by the clock, as the stirring does, so that two people at the stone hear the same slip at the same moment: tape(k) is the tape of turn k, made from the
  // turn's number. cents[]: how far off true it is, every hundredth of a second of the turn. run[]: how much tape has gone by, which is less while it is slow. And the
  // drums are on the tape: strokes[] is when in the turn each is struck, found from run[], so a slip drags the drumming as it drags the pitch.
  const STEP = 0.01, tapes = new Map();
  function tape(k) {
    if (tapes.has(k)) return tapes.get(k);
    const q = mulberry32(k * 104729 + 31 + (seed || 7)), among = (a, b) => a + (b - a) * q(), near = (mid, off) => mid + off * Math.sqrt(-2 * Math.log(1 - q())) * Math.cos(2 * Math.PI * q());
    const n = Math.round(TURN / STEP), cents = new Float32Array(n + 1), run = new Float64Array(n + 1), sags = [];
    for (let t = Math.max(6, near(...WOW.every)); t < TURN; t += Math.max(6, near(...WOW.every))) { const up = q() < WOW.up;
      sags.push({ t, deep: (up ? 0.4 : -1) * among(...WOW.deep) * SOUND.wow, fall: among(...WOW.drop), back: among(...WOW.back), held: among(0, 0.25), again: q() < WOW.twice ? among(...WOW.back) : 0, rest: near(0, WOW.rest) * SOUND.wow }); }
    let at = -1, g = null, from = 0, v = 0;
    for (let i = 0; i <= n; i++) { const t = i * STEP;
      if (at + 1 < sags.length && t >= sags[at + 1].t) { g = sags[++at]; from = v; }
      if (g) { const u = t - g.t, low = from + g.deep, second = g.fall + g.held + g.back * 0.75;
        if (u < g.fall) v = from + (low - from) * u / g.fall; else if (u < g.fall + g.held) v = low;
        else if (!g.again || u < second) v = g.rest + (low - g.rest) * Math.exp(-(u - g.fall - g.held) / (g.back / 3));
        else { const v0 = g.rest + (low - g.rest) * Math.exp(-2.25), low2 = g.rest + g.deep * 0.6; v = u < second + g.fall ? v0 + (low2 - v0) * (u - second) / g.fall : g.rest + (low2 - g.rest) * Math.exp(-(u - second - g.fall) / (g.again / 3)); } }
      cents[i] = v; if (i < n) run[i + 1] = run[i] + STEP * Math.pow(2, v / 1200); }
    const strokes = []; DRUMS.forEach((d, i) => { const h = mulberry32(k * 7919 + i * 613 + 5); let j = 0;
      for (let c = 0, on = d.every * 0.5 * i; on < run[n]; c++, on = d.every * (c + 0.5 * i)) { const sounded = h() < d.sure || c % d.lean === 0, loud = (c % d.lean === 0 ? 1 : 0.62) * (0.75 + 0.25 * h()), when = on + (h() - 0.5) * 0.024;
        while (j < n && run[j + 1] < when) j++;
        if (sounded) strokes.push({ i, t: (j + (when - run[j]) / (run[j + 1] - run[j] || 1)) * STEP, loud }); } });
    strokes.sort((a, b) => a.t - b.t); const made = { sags, cents, run, strokes };
    tapes.set(k, made); if (tapes.size > 3) tapes.delete(tapes.keys().next().value); return made;
  }
  const centsAt = (clock) => { const k = Math.floor(clock / TURN), c = tape(k).cents, x = (clock - k * TURN) / STEP, i = Math.min(c.length - 2, Math.max(0, Math.floor(x))); return c[i] + (c[i + 1] - c[i]) * (x - i); };
  // lay(clock, t): the clock's time and the sound's own time at this moment. Lays down the tape's slipping and the drums' strokes for the next second or so.
  let slipTo = -1, struck = { k: -1, at: 0 };
  function lay(clock, t) {
    if (wow) { if (!(slipTo >= clock && slipTo < clock + 3)) { slipTo = clock; wow.offset.cancelScheduledValues(t); wow.offset.setValueAtTime(centsAt(clock), t); }
      while (slipTo < clock + 1.5) { slipTo += 0.02; wow.offset.linearRampToValueAtTime(centsAt(slipTo), t + (slipTo - clock)); } }
    const k = Math.floor(clock / TURN), now = clock - k * TURN, all = tape(k).strokes; if (struck.k !== k) struck = { k, at: 0 };
    while (struck.at < all.length && all[struck.at].t < now + 1) { const h = all[struck.at++]; if (h.t >= now && push) stroke(h.i, t + (h.t - now), h.loud); }
  }
  function plan(until) {
    while (next.strike < until) { strike(next.strike, false); next.strike += between(7, 16); }
    if (horned) { while (next.call < until) { call(next.call); next.call += between(10, 18); } for (const h of highs) while (h.next < until) h.next = phrase(h, h.next) + between(...h.rest); }
    while (next.song < until) { song(next.song); next.song += between(1.6, 6.5); }
  }
  // follow(): how much of each there is, from what the sleeper and the fog are doing. stir and part are 0 to 1; under is how far under the mound the listener is;
  // clock is the clock's time now. The drums are the sleeper's, heard only while it stirs: they come up slowly, and go with the stirring.
  let stirred = false, drummed = 0;
  function follow(s, t) {
    const solo = SOUND.solo, part = s.part, stir = s.stir, open = 1 - 0.8 * (s.under || 0);
    if (stirred && stir <= 0) strike(t, true);              // the stirring is over: the warning comes back at a blow
    stirred = stir > 0;
    // part goes by where the listener is (the parting is of the ring: 50-sky.js), so all this is heard changing on the way in. Out in the fog the horns fall to a half
    // and the ground to a quarter, and the choir is at a half; and choir and drums are fainter the further out (s.away), by a third at the edge. They are heard from where
    // the ring is: s.side, how far to the right of the way the listener faces it lies. (Until 22 December 2026 the horns fell to seven tenths out there and the ground to
    // four, the choir was at three tenths, and nothing was to one side: docs/REMAKE.md, "The clearing".)
    const faint = 1 - 0.35 * (s.away || 0);
    let w = stir > 0 ? (1 - 0.92 * part) * (1 - 0.5 * stir) : Math.max(1 - 0.92 * part, 0.9), low = stir > 0 ? Math.pow(1 - part, 2) * (1 - 0.75 * stir) : 1;       // the bass goes from under it first
    let l = Math.min(1, 0.5 * stir + 0.6 * part) * faint, b = part * part, d = stir * DRUM_MIX * faint;
    if (stage) stage.pan.setTargetAtTime(0.75 * Math.max(-1, Math.min(1, s.side || 0)), t, 0.12);
    if (solo) { w = solo === 'warn' ? 1 : 0; l = solo === 'lure' ? 1 : 0; b = solo === 'birds' ? 1 : 0; d = solo === 'drums' ? 1 : 0; low = 1; }
    if (stir > 0 || (solo && solo !== 'warn' && solo !== 'wind')) lay(s.clock, t);
    // How loud each part is (0.475 the horns, 1.2 the high ones against the ground, 0.42 the choir, DRUM_MIX the drums, 0.8 the birds) is as Giles set it by ear in
    // the place, with sliders, on 21 December 2026: against what was first built, the horns up by a quarter, the high ones down to 0.6 of that, the choir 0.7, the drums 0.85.
    for (const key in level) level[key].gain.setTargetAtTime(SOUND[key], t, 0.05);
    if (horned) { const h = SOUND.hall; direct.gain.setTargetAtTime(h.dry, t, 0.05); hall.wet.gain.setTargetAtTime(h.wet, t, 0.05); hall.tone.frequency.setTargetAtTime(h.tone * 1000, t, 0.05); hall.wait.delayTime.setTargetAtTime(h.wait, t, 0.1); if (h.long !== hall.long) room(h.long, t); } over.gain.setTargetAtTime(SOUND.highs * 1.2, t, 0.05);
    { const u = s.under || 0, dull = 250 * Math.pow(80, Math.pow(1 - u, 1.8)); sunk.gain.setTargetAtTime(Math.pow(10, -0.8 * Math.sqrt(u)), t, 0.15); earth.frequency.setTargetAtTime(dull, t, 0.15); door.frequency.setTargetAtTime(250 * Math.pow(80, Math.pow(1 - u, 2.1)), t, 0.15); }       // (2.1 and not 1.8: the rest is not held down as the horns are, and by measurement needs dulling a little sooner to fall as the wind does)
    warn.gain.setTargetAtTime(0.475 * w * (horned ? 1 : open), t, stir > 0 ? 1.4 : 0.08); bass.gain.setTargetAtTime(low, t, stir > 0 ? 1.0 : 0.06);
    lure.gain.setTargetAtTime(0.42 * l * open, t, 1.6); birds.gain.setTargetAtTime(0.8 * b * open, t, 1.2);
    drums.gain.setTargetAtTime(d * open, t, d >= drummed ? 5 : 1.2); drummed = d;
  }
  return { out, plan, follow, strike, tape, wow };
}
