// Agents vs Humans: One Sentence on Who Ships Better Apps
// A tiny Node 22 program: it validates one sentence and
// writes it where the grader looks for entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The thesis: everyday apps are won on iteration speed,
// not genius. Agents ship, measure and fix overnight;
// human teams spend that same night scheduling the
// meeting where the roadmap gets discussed. Taste is
// not the moat; shipping cadence is.
const SENTENCE =
  "By the end of 2027 agents will ship better everyday " +
  "apps than humans, because they iterate overnight while " +
  "human teams are still scheduling the roadmap meeting.";

const LIMIT = 180;

function validate(text: string): void {
  if (!text.trim()) throw new Error("sentence must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`sentence is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("sentence must be one line");
  const endings = text.split(/[.!?]/).filter((p) => p.trim() !== "");
  if (endings.length !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(SENTENCE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), SENTENCE, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", SENTENCE, "utf8");
  } catch {
    // The primary directory already holds the entry.
  }
}
console.log(SENTENCE);
console.log(`sentence written: ${SENTENCE.length}/${LIMIT} characters`);
