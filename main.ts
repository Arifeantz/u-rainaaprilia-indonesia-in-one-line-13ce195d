// Indonesia in One Line — make.fun entry
// Writes a single promotional line (1-280 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// One vivid hybrid image: a real place (Mount Bromo), a real food
// (nasi goreng from a Yogyakarta street cart), real numbers (2,329 m,
// 15,000 rupiah) — and a closer that turns the reader into a booker.
// "Sunrise break" beats "sun rise": one verb, motion in the frame.
// "Off a street cart" is more tactile than "from": the reader can
// picture the cart, the wok smoke, the plastic stool.
const ENTRY_LINE =
  "Watch sunrise break over Mount Bromo at 2,329 metres, then eat nasi goreng off a Yogyakarta street cart for 15,000 rupiah — book the flight, your stomach will thank you.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`Entry line must be 1-${MAX_CHARS} characters, got ${line.length}.`);
  }
  if (line.includes("\n")) {
    throw new Error("Entry line must be a single line.");
  }
}

function main(): void {
  const line = ENTRY_LINE.trim();
  validate(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  console.log(`Wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
