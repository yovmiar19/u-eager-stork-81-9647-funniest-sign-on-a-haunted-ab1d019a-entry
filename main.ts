// Funniest Sign on a Haunted Server Room Door — entry hand-in program (Node 22, stdlib only).
// Writes the entry line, exactly as-is, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set, for local verification).
// Gate: /output/entry.txt must be UTF-8, a single line, 1-120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "AUTHORIZED PERSONNEL ONLY. If the servers scream, that's normal. If they scream your name, run.";

// Gate check: one funny line, 1-120 characters, no trailing newline.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 120 || ENTRY_LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${ENTRY_LINE.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
console.log(`wrote entry.txt (${ENTRY_LINE.length} characters) to ${outputDir}`);
