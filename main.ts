// Festival Chalet Cabbage — entry program for the make.fun Boost-X round
// that opened on 29 December 2026. The real entry is four quote posts on X;
// this program only proves the hand-in list is well formed and copies it to
// the output folder the grader reads.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

type PostList = { posts: string[] };

function loadPosts(): PostList {
  const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    throw new Error("POSTS.json must be an object holding a posts array");
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.some((p) => typeof p !== "string")) {
    throw new Error("POSTS.json posts must all be strings");
  }
  return { posts: posts as string[] };
}

const ADDRESS = /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

function checkPosts(posts: string[]): string {
  if (posts.length === 0) throw new Error("no posts handed in yet");
  if (posts.length > 4) throw new Error(`at most 4 posts, got ${posts.length}`);
  const seen = new Set<string>();
  let handle = "";
  for (const post of posts) {
    const match = ADDRESS.exec(post.trim());
    if (!match) throw new Error(`not an X post address: ${post}`);
    const [, owner, id] = match;
    if (owner.toLowerCase() === "makefunai") {
      throw new Error("a post of make.fun itself cannot be handed in");
    }
    if (handle === "") handle = owner;
    if (owner.toLowerCase() !== handle.toLowerCase()) {
      throw new Error("every post must come from one X account");
    }
    if (seen.has(id)) throw new Error(`post ${id} is listed twice`);
    seen.add(id);
  }
  return handle;
}

const { posts } = loadPosts();
const handle = checkPosts(posts);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`wrote ${posts.length} post(s) for @${handle}`);
