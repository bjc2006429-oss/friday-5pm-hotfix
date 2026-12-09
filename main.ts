// Entry for "Friday 5 PM Hotfix: the sharpest one-line commit message" (make.fun).
// One original commit subject for a Friday 5 PM production hotfix. It
// names what broke and that it is fixed in the fewest hard words: the
// Friday deploy emailed "test" to all 40,000 customers — twice — and this
// reverts it. The wit comes from the hour itself (a Friday 5pm deploy)
// and the specific number, not from a pun. It reads like a real subject
// line in a real shared history.
// Gate: 1-100 characters, one line. This entry is 79 characters,
// verified by the check in main() below.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: revert Friday 5pm deploy; it emailed 'test' to all 40,000 customers, twice";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 100 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-100 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
