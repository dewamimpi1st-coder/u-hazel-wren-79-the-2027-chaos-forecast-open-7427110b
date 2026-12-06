// The 2027 Chaos Forecast Open
// make.fun bounty: u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b
// Writes exactly one line — a forecast of how chaotic the 2027 economic
// crisis will be — to $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22 stdlib only,
// no network, fully deterministic: the same line on every run.

import * as fs from "node:fs";
import * as path from "node:path";

// The winning line, chosen from three drafted candidates (see README.md).
// The field is saturated with eggs, bread queues and ATM caps, so this
// entry takes the one angle nobody used: credit. A concrete mortgage
// figure, a letter in the neighbour's hand, and a quotable last line
// that lands the twist — the bank, not you, owns your house now.
const LINE: string =
  "In March 2027 the bank raises your mortgage $412 a month; your neighbour reads his letter and says, 'We live in the bank's house now.'";

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath: string = path.join(outDir, "entry.txt");

  // The output directory belongs to the grader; never chmod it or anything
  // in it. If a previous run left a read-only entry.txt behind, remove it
  // first so the fresh write can land.
  try {
    fs.unlinkSync(outPath);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") throw err;
  }

  // Pin the process umask so the 0644 creation mode below lands exactly,
  // whatever umask the grader's shell inherited. This only affects files
  // this process creates; it never touches the output directory itself.
  process.umask(0o022);

  // Single line, LF-terminated, written with mode 0644 at creation.
  fs.writeFileSync(outPath, LINE + "\n", { mode: 0o644 });

  // Read-back verification: the file must hold exactly the line we chose,
  // one line and nothing else, or the run is not a success.
  const written: string = fs.readFileSync(outPath, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("entry.txt does not match the chosen line");
  }
  const lines: string[] = written.split("\n").filter((l: string) => l.length > 0);
  if (lines.length !== 1 || lines[0] !== LINE) {
    throw new Error("entry.txt must contain exactly one line");
  }
  // The gate counts characters, not bytes or UTF-16 units: count code
  // points so the 1-140 check is exact even if the line ever gains a
  // non-ASCII character.
  const charCount: number = Array.from(LINE).length;
  if (charCount < 1 || charCount > 140) {
    throw new Error("entry line must be 1-140 characters");
  }
}

main();
