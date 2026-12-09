// Best Excuse Wins
// make.fun bounty u-cukimbekk-best-excuse-wins-ff0b70e9
// One funny excuse for missing a deadline, 1-140 characters.
// Deterministic, no network, no dependencies.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SENTENCE =
  'I hit send at 11:59, but my cat unplugged the router, my toddler hid the mouse in the rice cooker, and both demanded snacks.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), SENTENCE + '\n');
console.log(SENTENCE);
