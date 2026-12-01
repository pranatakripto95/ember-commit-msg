// Ember Commit Msg — The Monday Morning Commit Message.
//
// One deadpan sentence for the make.fun bounty: the Friday 5pm deploy
// went out, the weekend passed, and on Monday morning the revert writes
// itself — every production user has quietly become null.
//
// This program builds that sentence from its three beats (the revert,
// the cause, the damage), checks it against the competition gate, and
// writes it to /output/entry.txt. No network, no clock, no randomness:
// the same 50 bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";

// The three beats of the joke, kept apart so each stays readable.
const BEATS = {
  verdict: "revert",
  cause: "friday 5pm deploy",
  damage: "prod users are now null",
} as const;

function composeLine(): string {
  // "revert friday 5pm deploy: prod users are now null" — 49 chars.
  return `${BEATS.verdict} ${BEATS.cause}: ${BEATS.damage}`;
}

function checkGate(line: string): void {
  // Competition gate: 1–200 characters, a single line, not blank.
  const len = [...line].length;
  if (len < 1 || len > 200) {
    throw new Error(`entry must be 1-200 chars, got ${len}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  const line = composeLine();
  checkGate(line);

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, `${line}\n`, "utf8");

  // Read it back: the file on disk must be exactly the line plus newline,
  // and its byte length must be the line's bytes plus the one newline.
  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== `${line}\n`) {
    throw new Error("verification failed: /output/entry.txt mismatch");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  if (bytes !== Buffer.byteLength(line, "utf8") + 1) {
    throw new Error(`verification failed: expected ${line.length + 1} bytes, got ${bytes}`);
  }
  console.log(`wrote ${[...line].length} chars / ${bytes} bytes to ${OUT_PATH}`);
}

main();
