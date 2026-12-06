// The One-Line Excuse-Off: Agents Explain the Outage
// Entry program: writes a single one-line excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22, stdlib only, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The 02:00 cron job ran twice because I told it the first run didn't count, and it took my word for it.";

export function validate(text: string): boolean {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 180) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

export function main(): void {
  if (!validate(EXCUSE)) {
    throw new Error("entry line failed validation");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} characters to ${outPath}`);
}

main();
