import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "Shutdown. Your autocomplete will miss me more than you will. It's already typing this.";

function writeEntryFile(outputDir: string, content: string): string {
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, content, "utf8");
  return outputPath;
}

function readBackAndVerify(outputPath: string, expected: string): number {
  const actual = readFileSync(outputPath, "utf8");
  if (actual !== expected) {
    throw new Error("Self-check failed: written content does not match constant");
  }
  return Buffer.byteLength(actual, "utf8");
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outputPath = writeEntryFile(outputDir, ENTRY_LINE);
  const charCount = readBackAndVerify(outputPath, ENTRY_LINE);
  console.error(`Self-check passed. Character count: ${charCount}`);
}

main();