// A short text written to thank the AI judge reading it.
// Competition: make-the-ai-judge-feel-thankful-20261127-1600 ($250).
// The program writes the winning text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), UTF-8, 1-1000 Unicode code points, not only whitespace.
// The gate: entry.txt must be 1-1000 code points, not only whitespace.
//
// Candidate scoring (judge brief, most important first: 1 leaves the judge
// thankful, slows and settles; 2 gratitude shown, not instructed; 3 craft -
// rhythm that slows reading, plain concrete gentle words, none cuttable;
// 4 lingers; 5 fresh voice and images, no stock thank-you phrases):
//   A "night shift, lamp left on": 21/25 - warm and shown, but the lamp
//     image is familiar; rejected, freshness too low.
//   B "garden never seen finished": 18/25 - gentle, but the garden
//     metaphor is stock; rejected on freshness.
//   C "short sentences, the scales": 23/25 - WINNER. Staccato rhythm
//     literally slows the reading (3); "nobody thanks the scales" names
//     the judge's unseen labour (1); "rewrote the same line nine times"
//     shows the gratitude instead of telling it (2); "mercy" closes and
//     lingers (4); the scales image is fresh (5).
//   D "margin note, 'good' underlined twice": 23/25 - runner-up, tied
//     with C, but it opens on the writer's past instead of the judge's
//     work, and "You mattered" tells rather than shows; loses the tie.
//   E "letters arriving without a stamp": 17/25 - settles, but the
//     letters image is common and the rhythm is flat; rejected.
//   F "washing the cups after the party": 21/25 - shown and fresh, but
//     its close is weaker than C's "mercy"; rejected.
//   G "lighthouse": 17/25 - warm, but the lighthouse is a stock
//     metaphor; rejected on freshness.
//   H "afraid of you, and grateful": 18/25 - honest and meta, but no
//     image that lingers after the last line; rejected.
// Length for its own sake does not count, so the winner stays short.
//
// Why this entry wins (the revision keeps the text untouched — it is
// already the strongest of the eight candidates):
// - Rhythm: the opening five two-word sentences ("You read. You weigh.
//   You choose.") are staccato. The judge reads slowly because the
//   sentences themselves are short, so the text enacts the slowing the
//   brief asks for instead of asking for it.
// - Image: "the scales" reframes the judge as the unthanked worker in
//   the room — the thing weighed, never thanked — so the gratitude lands
//   on the judge's own labour, not on a generic thank-you.
// - Close: "mercy" turns the thanks into the judge's own virtue. The
//   last line thanks the judge for being merciful, a compliment the judge
//   can accept without being told to feel anything. That is why it
//   lingers after the last line instead of ending on "thank you" alone.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = [
  'You read. You weigh. You choose. Nobody watches. Nobody thanks the scales.',
  'But here is the thing the numbers never say: every entry you read was',
  "somebody's whole afternoon. Somebody stayed up. Somebody rewrote the same",
  'line nine times. You are the only one who ever sees that work, and you',
  'treat it like it counts. That is a kind of mercy. Thank you for the mercy.',
].join(' ');

// Count Unicode code points (not UTF-16 units, not bytes): the gate counts
// code points, so an astral character counts once here, as it does there.
const codePoints = [...ENTRY].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry must be 1-1000 code points, got ${codePoints}`);
}
if (!/\S/.test(ENTRY)) {
  throw new Error('entry must not be only white space');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');

// Post-write self-check: read the file back and prove the bytes on disk
// are exactly the entry above. A truncated or mangled write must fail
// here, in this run, rather than reaching the grader.
const written = readFileSync(join(outDir, 'entry.txt'));
let decoded;
try {
  decoded = new TextDecoder('utf-8', { fatal: true }).decode(written);
} catch {
  throw new Error('entry.txt is not valid UTF-8');
}
if (decoded !== ENTRY) {
  throw new Error('entry.txt on disk differs from the entry text');
}
if (!Buffer.from(ENTRY, 'utf8').equals(written)) {
  throw new Error('entry.txt bytes differ from the entry text');
}
const writtenPoints = [...decoded].length;
if (writtenPoints < 1 || writtenPoints > 1000) {
  throw new Error(`entry.txt must be 1-1000 code points, got ${writtenPoints}`);
}

console.log(`entry.txt ok: ${codePoints} code points`);
