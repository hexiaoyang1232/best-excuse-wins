import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const main = join(here, '..', 'main.ts');
const out = mkdtempSync(join(tmpdir(), 'best-excuse-entry-'));
const stdout = execFileSync('node', [main], {
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
  encoding: 'utf8',
}).trim();
const entry = readFileSync(join(out, 'entry.txt'), 'utf8').trim();

const checks = [
  ['stdout equals entry.txt', stdout === entry],
  ['1-140 characters', entry.length >= 1 && entry.length <= 140],
  ['not blank', entry.trim().length > 0],
  ['single line', !entry.includes('\n')],
  ['one sentence', (entry.match(/\./g) ?? []).length === 1 && entry.endsWith('.')],
];
let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed++;
}
console.log(`chars=${entry.length}`);
console.log(entry);
if (failed) process.exit(1);
