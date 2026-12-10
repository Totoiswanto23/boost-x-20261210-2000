// Boost X entry for make.fun bounty "boost-x-daily-20261210-2000".
// Play code: makefun-gallop-warbler-cake
// The 4 quote posts are from @Alesazalinarafa on X.
// This script validates POSTS.json and copies it to the output directory
// where the make.fun runner picks it up. No network access needed.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const srcPath = join(botDir, "POSTS.json");

function fail(message) {
  console.error(message);
  process.exit(1);
}

let raw;
try {
  raw = readFileSync(srcPath, "utf8");
} catch (err) {
  fail(`Cannot read ${srcPath}: ${err.message}`);
}

let parsed;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${err.message}`);
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object with a posts array");
}

const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("posts must be an array of 1 to 4 URLs");
}

const postUrl = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
for (const url of posts) {
  if (typeof url !== "string" || !postUrl.test(url)) {
    fail(`Not a valid X post URL: ${String(url)}`);
  }
}

// Every post URL must be different — duplicates would double-count one post.
if (new Set(posts).size !== posts.length) {
  fail("Every post URL must be different");
}

// The output copy is byte-identical to the input, so a re-run is a no-op.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(`OK: ${posts.length} post(s) validated, POSTS.json written to ${outDir}`);
