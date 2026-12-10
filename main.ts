// Boost X entry — round boost-x-daily-20261210-2000 (10 Dec 2026).
// Four quote posts by @Alesazalinarafa, each quoting a different @makefunai
// pool post and carrying the play code makefun-gallop-warbler-cake.
// This program checks POSTS.json and copies it to the output directory
// where the gate reads it. The posts themselves are the entry.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');

const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list 1-4 posts');
  process.exit(1);
}
const ok = (u: unknown): u is string =>
  typeof u === 'string' && /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(u);
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json must name different posts');
  process.exit(1);
}
for (const p of posts) {
  if (!ok(p)) {
    console.error(`Not an X post address: ${String(p)}`);
    process.exit(1);
  }
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'POSTS.json'));
console.log(`Copied ${posts.length} post address(es) to ${join(outDir, 'POSTS.json')}`);
