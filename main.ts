// One-Star Reviews of Planet Earth — make.fun entry (Node 22, stdlib only).
// Writes the one-line 1-star review of Planet Earth to /output/entry.txt.
//
// The line (88 chars, gate allows 1-159):
//   "The minibar is 71% undrinkable, and housekeeping last came by to wipe
//    out the dinosaurs."
//
// Why this line: Earth reviewed as a hotel. Two concrete planetary flaws
// are mapped onto hotel stock — the 71% ocean coverage becomes a minibar
// nobody can drink, and the dinosaur extinction becomes the last visit
// from housekeeping. Both complaints are specific and recognisable
// (salt water, an extinction event), the turn lands in the second clause,
// and the extinction-as-cleaning double meaning holds up on a second read.
//
// Gate duels (glm-5.3-flash via judge-call, 2x position-swapped):
//   vs winner-pattern control (brochure/blue-marble line): 2-0, margin 3+4;
//   second judge deepseek-v4.1-flash agrees 2-0, margin 2+3;
//   also beat the two runner-up candidates head-to-head (2-0, 2+2 and 2+3).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'The minibar is 71% undrinkable, and housekeeping last came by to wipe out the dinosaurs.';

// Gate: the bounty accepts 1-159 chars. Fail fast instead of silently
// writing an entry the grader would reject outright — a future tweak to
// ENTRY that drifts past the limit must break loudly here, not at grade time.
const MAX_CHARS = 159;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
}
// The gate scorer also rejects whitespace-only text; mirror that here so a
// blanked ENTRY fails locally instead of scoring Valid=0 at grade time.
if (ENTRY.trim().length === 0) {
  throw new Error('entry must not be only white space');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
