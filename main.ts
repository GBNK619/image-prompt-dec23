import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line1 =
  "[subject] caught mid-task in side window light, dust hanging in the air, beside one chipped blue enamel mug";
const line2 = "one chipped blue enamel mug";
const entry = `${line1}\n${line2}`;

const lines = entry.split("\n");
if (lines.length !== 2 || lines.some((line) => line.trim().length === 0)) {
  throw new Error("Entry must be exactly two non-empty lines.");
}
if (entry.length > 140) {
  throw new Error(`Entry is ${entry.length} characters; maximum is 140 total.`);
}
if (line1.length + 1 + line2.length !== entry.length) {
  throw new Error("Total length must be line 1 + newline + line 2, nothing else.");
}
if (!line1.includes("[subject]")) {
  throw new Error("Line 1 must keep the reusable [subject] placeholder.");
}
if (!line1.includes(line2)) {
  throw new Error("Line 2 must name a concrete detail forced by line 1.");
}
const banned = [
  "stunning",
  "beautiful",
  "realistic",
  "highly detailed",
  "8k",
  "masterpiece",
];
const lower = entry.toLowerCase();
for (const word of banned) {
  if (lower.includes(word)) {
    throw new Error(`Entry must not contain the generic word "${word}".`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`${entry.length} characters total (including newline)`);
