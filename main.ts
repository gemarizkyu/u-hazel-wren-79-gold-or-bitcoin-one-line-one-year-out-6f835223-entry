// SPDX-License-Identifier: MIT
// Gold or Bitcoin: One Line, One Year Out — make.fun entry (program/v1).
// Writes one line of plain text to <output>/entry.txt.
// Deterministic: no network, no model calls, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The entry: 137 characters, one line, no trailing newline. Gold is the
// pick: record central-bank buying plus falling real yields is the concrete
// mechanism; the line faces its own risk head-on (Bitcoin may sprint harder)
// and still lands on gold, because a store of value is judged by what it
// keeps when the sprint ends, not by how fast it ran.
const ENTRY =
  "Gold: central banks keep buying record tonnage as real yields fall; Bitcoin may sprint harder, but gold holds value when the sprint ends.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
