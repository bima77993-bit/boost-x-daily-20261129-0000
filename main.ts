// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
// The posts themselves are the entry: four quote posts on X, each quoting a different
// one of make.fun's newest posts, all from one public account. This program reads
// POSTS.json, checks it holds 1 to 4 https post addresses, then copies it to
// /output/POSTS.json, where the gate reads the post addresses. Nothing this program
// writes about the posts is scored.
// Run locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const source = join(BOT_DIR, 'POSTS.json');
let parsed;
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
let valid = parsed !== null && typeof parsed === 'object' && Array.isArray(parsed.posts)
  && parsed.posts.length >= 1 && parsed.posts.length <= 4;
if (valid) {
  for (const p of parsed.posts) {
    if (typeof p !== 'string' || p.indexOf('https://') !== 0) { valid = false; break; }
  }
}
if (!valid) {
  console.error('POSTS.json must hold {"posts": [...]} with 1 to 4 https post addresses');
  process.exit(1);
}
try {
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
