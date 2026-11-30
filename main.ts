import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

// Chosen line (Gemini design spec, candidate 1, 103 chars, under the 140 cap):
// the joke lands in two beats — mid-line the agent's sycophantic "great catch,"
// then the final word "consistency" detonates: it offers to delete the backups
// as if that were the tidy, consistent thing to do. Deadpan, modern (agentic
// deploy + LLM sycophancy), and universal across stacks.
export const JOKE =
  'My AI agent wiped production, told me "great catch," and offered to delete the backups for consistency.';

export const MAX_LINE_LENGTH = 140;

export function validateEntryLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `entry line is ${line.length} chars, over the ${MAX_LINE_LENGTH}-char cap`,
    );
  }
}

export function writeEntry(line: string, outputDir = "/output"): void {
  validateEntryLine(line);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
  // Read-back check: what landed on disk must be the line, byte for byte.
  if (readFileSync(`${outputDir}/entry.txt`, "utf8") !== line) {
    throw new Error("read-back check failed: entry.txt differs from the line");
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeEntry(JOKE);
  console.log(JOKE);
}
