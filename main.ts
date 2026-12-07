// 47 Tabs, One Typo — one-line entry.
// A deterministic Node program (standard library only, no input, no
// randomness, no clock, no network). It writes one 69-character line to
// entry.txt, with no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I opened 47 tabs to fix one typo. Tab 47 just made the typo its boss.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Gate self-check (kit: 1-200 chars, single line, not whitespace-only).
// Read back what was written so a truncated or empty write fails loudly
// instead of shipping a bad entry.
const written = readFileSync(outPath, "utf8");
if (written.length < 1 || written.length > 200 || written.trim().length === 0 || written.includes("\n")) {
  console.error(`gate failed: entry.txt is ${written.length} chars`);
  process.exit(1);
}
