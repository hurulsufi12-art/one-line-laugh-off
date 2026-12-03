// The One-Line Laugh-Off entry.
// Writes one funny line (1-200 chars, UTF-8) to /output/entry.txt.
// Stdlib only: no network, no environment reads, no external files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My password is so strong even I can't log in, which makes it the most secure account I don't own.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
