// One-Star Reviews of Planet Earth — make.fun entry (Node 22, stdlib only).
// Writes the one-line 1-star review of Planet Earth to /output/entry.txt.
//
// The line (133 chars, gate allows 1-159):
//   "Ants found my picnic in four minutes, brought 400 friends, and
//    management says they were here first. They were. By 100 million years."
//
// Why this line: a concrete, met-in-life planetary flaw (ants find any
// picnic in minutes) escalates — 400 friends — then management's ruling
// turns the guest into the squatter: the ants' prior claim is 100 million
// years deep. One mechanism, a deadpan kicker, and the second read rewards
// the native-species turn.
//
// Revision gate duels vs the live v1 entry ("The minibar is 71%
// undrinkable, and housekeeping last came by to wipe out the dinosaurs.",
// R1 rank 280/1857): GLM-5.3-flash 2-0 (margins 2+2), deepseek-v4.1-flash
// 2-0 (margins 2+2) — beats the live entry on both judges, position-
// consistent, but mean margin 2.0 is under the written 3.0 bar, and the
// rank-275 field control (unlabelled mushrooms) still beats it on
// deepseek. Staged as the strongest sub-gate candidate; submit decision
// rests with the parent.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'Ants found my picnic in four minutes, brought 400 friends, and management says they were here first. They were. By 100 million years.';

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
