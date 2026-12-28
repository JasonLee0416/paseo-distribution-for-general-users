import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PPQ = 480;
const BAR = PPQ * 4;
const BPM = 112;

const NOTE_OFFSETS = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };

function midiNote(name) {
  const match = /^([A-G]#?)(-?\d)$/.exec(name);
  if (!match) throw new Error(`Invalid note: ${name}`);
  return (Number(match[2]) + 1) * 12 + NOTE_OFFSETS[match[1]];
}

function vlq(value) {
  const bytes = [value & 0x7f];
  while ((value >>= 7)) bytes.unshift((value & 0x7f) | 0x80);
  return Buffer.from(bytes);
}

function u16(value) {
  const b = Buffer.alloc(2);
  b.writeUInt16BE(value);
  return b;
}

function u32(value) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(value);
  return b;
}

function chunk(id, payload) {
  return Buffer.concat([Buffer.from(id), u32(payload.length), payload]);
}

function meta(type, data) {
  const payload = Buffer.isBuffer(data) ? data : Buffer.from(data, 'utf8');
  return Buffer.concat([Buffer.from([0xff, type]), vlq(payload.length), payload]);
}

function event(tick, data, order = 0) {
  return { tick, data: Buffer.from(data), order };
}

function buildTrack(name, events) {
  const all = [event(0, meta(0x03, name), -10), ...events];
  all.sort((a, b) => a.tick - b.tick || a.order - b.order);
  let previous = 0;
  const bytes = [];
  for (const item of all) {
    bytes.push(vlq(item.tick - previous), item.data);
    previous = item.tick;
  }
  bytes.push(vlq(0), meta(0x2f, Buffer.alloc(0)));
  return chunk('MTrk', Buffer.concat(bytes));
}

function noteEvents(channel, note, startBeat, durationBeats, velocity = 80, lyric = null) {
  const start = Math.round(startBeat * PPQ);
  const end = Math.round((startBeat + durationBeats) * PPQ);
  const items = [];
  if (lyric) items.push(event(start, meta(0x05, lyric), -2));
  items.push(event(start, [0x90 | channel, note, velocity], 0));
  items.push(event(end, [0x80 | channel, note, 0], -1));
  return items;
}

function program(channel, value) {
  return event(0, [0xc0 | channel, value]);
}

function control(channel, controller, value) {
  return event(0, [0xb0 | channel, controller, value]);
}

const tempoEvents = [
  event(0, meta(0x51, Buffer.from([0x08, 0x2c, 0xa2]))),
  event(0, meta(0x58, Buffer.from([4, 2, 24, 8]))),
  event(0, meta(0x59, Buffer.from([1, 0]))),
  event(0, meta(0x01, `Original easy-listening Vocaloid demo · ${BPM} BPM · G major`)),
];

const chordMap = {
  G: ['G3', 'B3', 'D4'],
  'D/F#': ['F#3', 'A3', 'D4'],
  D: ['D3', 'A3', 'D4', 'F#4'],
  Em: ['E3', 'B3', 'E4', 'G4'],
  C: ['C3', 'G3', 'C4', 'E4'],
  Am7: ['A2', 'E3', 'G3', 'C4'],
  Bm7: ['B2', 'F#3', 'A3', 'D4'],
};

const progression = [
  'G', 'D/F#', 'Em', 'C',
  'G', 'D/F#', 'Em', 'C', 'G', 'D/F#', 'Em', 'C',
  'Am7', 'Bm7', 'C', 'D',
  'G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D',
  'Em', 'Bm7', 'C', 'D',
  'G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D',
  'G', 'D/F#', 'C', 'G',
];

const chordEvents = [program(0, 4), control(0, 7, 78), control(0, 10, 50)];
const padEvents = [program(1, 89), control(1, 7, 54), control(1, 10, 76)];
const bassEvents = [program(2, 33), control(2, 7, 72), control(2, 10, 64)];

const bassRoots = { G: 'G2', 'D/F#': 'F#2', D: 'D2', Em: 'E2', C: 'C2', Am7: 'A2', Bm7: 'B2' };

progression.forEach((chordName, bar) => {
  const start = bar * 4;
  const tones = chordMap[chordName];
  tones.forEach((tone, i) => {
    chordEvents.push(...noteEvents(0, midiNote(tone), start, 1.8, 55 - i * 2));
    chordEvents.push(...noteEvents(0, midiNote(tone), start + 2, 1.8, 48 - i * 2));
    padEvents.push(...noteEvents(1, midiNote(tone), start, 3.85, 38 - i));
  });
  const root = midiNote(bassRoots[chordName]);
  bassEvents.push(...noteEvents(2, root, start, 1.5, 62));
  bassEvents.push(...noteEvents(2, root + 12, start + 2, 0.75, 50));
  bassEvents.push(...noteEvents(2, root + 7, start + 3, 0.75, 52));
});

const drumEvents = [control(9, 7, 62)];
for (let bar = 4; bar < progression.length; bar += 1) {
  const start = bar * 4;
  const chorus = (bar >= 16 && bar < 24) || (bar >= 28 && bar < 36);
  for (let beat = 0; beat < 4; beat += 1) {
    drumEvents.push(...noteEvents(9, 42, start + beat, 0.08, chorus ? 46 : 34));
  }
  drumEvents.push(...noteEvents(9, 36, start, 0.12, chorus ? 78 : 58));
  drumEvents.push(...noteEvents(9, 38, start + 1, 0.12, chorus ? 72 : 52));
  drumEvents.push(...noteEvents(9, 36, start + 2, 0.12, chorus ? 72 : 54));
  drumEvents.push(...noteEvents(9, 38, start + 3, 0.12, chorus ? 74 : 54));
  if (chorus) drumEvents.push(...noteEvents(9, 36, start + 2.5, 0.1, 48));
}

const vocalEvents = [program(3, 80), control(3, 7, 94), control(3, 10, 64)];

function addPhrase(startBar, notes, syllables, totalBeats = 8, velocity = 84) {
  if (notes.length !== syllables.length) throw new Error('Note and syllable counts differ');
  const durations = Array(notes.length).fill(0.5);
  let remainingHalfBeats = Math.round((totalBeats - notes.length * 0.5) / 0.5);
  let cursor = notes.length - 1;
  while (remainingHalfBeats > 0) {
    durations[cursor] += 0.5;
    remainingHalfBeats -= 1;
    cursor -= 1;
    if (cursor < Math.max(0, notes.length - 4)) cursor = notes.length - 1;
  }
  let beat = startBar * 4;
  notes.forEach((name, i) => {
    vocalEvents.push(...noteEvents(3, midiNote(name), beat, durations[i] * 0.92, velocity, syllables[i]));
    beat += durations[i];
  });
}

// Verse, bars 5–12.
addPhrase(4,
  ['B3','D4','E4','D4','E4','G4','F#4','E4','D4','E4','F#4','E4'],
  ['ma','do','ni','u','tsu','ru','a','o','i','no','i','zu'], 8, 72);
addPhrase(6,
  ['B3','D4','E4','D4','E4','F#4','G4','F#4','E4','D4','E4','D4'],
  ['ne','mu','ru','ma','chi','no','su','mi','de','hi','ka','ru'], 8, 74);
addPhrase(8,
  ['B3','D4','E4','G4','F#4','E4','D4','B3','D4','E4','F#4','G4','F#4'],
  ['chi','i','sa','na','ne','ga','i','ki','i','o','u','te','ba'], 8, 76);
addPhrase(10,
  ['D4','E4','F#4','G4','A4','G4','F#4','E4','D4','D4'],
  ['ki','mi','ni','to','do','ku','ki','ga','shi','ta'], 8, 78);

// Pre-chorus, bars 13–16.
addPhrase(12,
  ['E4','F#4','G4','A4','G4','F#4','E4','F#4','G4','A4','B4','A4'],
  ['u','ma','ku','i','e','na','i','ko','to','ba','de','mo'], 8, 80);
addPhrase(14,
  ['F#4','G4','A4','B4','A4','G4','A4','B4','C5','B4','A4','A4'],
  ['o','to','ni','su','re','ba','ya','sa','shi','ku','na','ru'], 8, 82);

const chorusLines = [
  {
    notes: ['B4','B4','A4','G4','A4','B4','D5','C5','B4','A4'],
    lyrics: ['hi','ka','ri','no','a','to','o','na','zo','tte'],
  },
  {
    notes: ['B4','A4','G4','A4','B4','D5','E5','D5','B4','A4'],
    lyrics: ['ki','mi','no','ko','e','o','mi','tsu','ke','ta'],
  },
  {
    notes: ['G4','A4','B4','D5','C5','B4','A4','G4','A4','B4','A4','G4'],
    lyrics: ['to','o','i','a','shi','ta','mo','ko','wa','ku','na','i'],
  },
  {
    notes: ['G4','A4','B4','D5','B4','A4','G4','A4','B4','A4','G4'],
    lyrics: ['ko','no','me','ro','di','tsu','na','ga','ru','ka','ra'],
  },
];

function addChorus(startBar, velocity, final = false) {
  chorusLines.forEach((line, index) => {
    const notes = final && index === 3
      ? ['G4','A4','B4','D5','B4','A4','G4','B4','A4','G4','G4']
      : line.notes;
    addPhrase(startBar + index * 2, notes, line.lyrics, 8, velocity + index);
  });
}

addChorus(16, 88);

// Airy bridge humming, bars 25–28.
['E4', 'F#4', 'G4', 'A4'].forEach((name, index) => {
  vocalEvents.push(...noteEvents(3, midiNote(name), (24 + index) * 4, 3.75, 66, 'a'));
});

addChorus(28, 92, true);

const tracks = [
  buildTrack('Tempo & Markers', tempoEvents),
  buildTrack('Electric Piano Chords', chordEvents),
  buildTrack('Warm Pad', padEvents),
  buildTrack('Soft Bass', bassEvents),
  buildTrack('Light Drums', drumEvents),
  buildTrack('Miku Guide Vocal', vocalEvents),
];

const header = chunk('MThd', Buffer.concat([u16(1), u16(tracks.length), u16(PPQ)]));
const output = Buffer.concat([header, ...tracks]);
const here = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.join(here, 'hikari-no-ato.mid');
fs.writeFileSync(outputPath, output);
console.log(`Wrote ${outputPath} (${output.length} bytes)`);
