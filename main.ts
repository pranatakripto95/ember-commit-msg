import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Ember Commit Msg — the Monday Morning Commit Message.
//
// The joke, assembled from its beats so each piece stays legible:
// a Friday 5pm deploy (the cause), a revert (the commit's voice),
// and the Monday discovery that every production user is now null.
// No network, no randomness, no clock: the same bytes every run.

const OUT_PATH = "/output/entry.txt";

function buildLine(): string {
  const action = "revert";
  const when = "friday 5pm deploy";
  const fallout = "prod users are now null";
  return [action, when + ":", fallout].join(" ");
}

function main(): void {
  const line = buildLine();

  // Gate shape, checked before writing: one line, 1-200 chars, not blank.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line must be 1-200 chars, got ${line.length}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry line must be a single non-blank line");
  }

  const dir = dirname(OUT_PATH);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(OUT_PATH, line + "\n", { encoding: "utf8" });
}

main();
