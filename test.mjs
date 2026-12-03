// Tests for the One-Line Laugh-Off entry.
// Gate (sealed scorer): /output/entry.txt is UTF-8 text of 1-200 chars,
// not only white space. Task: exactly one funny line.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SLUG_DIR = dirname(HERE);
const DRAFTS_DIR = join(SLUG_DIR, "drafts");
const EXPECTED = readFileSync(join(DRAFTS_DIR, "d5-password.txt"), "utf8").replace(/\n$/, "");

let passed = 0;
let failed = 0;
function check(name, ok) {
  if (ok) {
    passed++;
    console.log("PASS " + name);
  } else {
    failed++;
    console.log("FAIL " + name);
  }
}

// The sealed gate: 1-200 chars, UTF-8, not only white space.
function gate(text) {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim() === "") return false;
  return true;
}
// The task adds: exactly one line.
function oneLine(text) {
  return !text.includes("\n") && !text.includes("\r");
}

// 1. Every draft passes the gate and is one line.
const draftFiles = ["d1-plant.txt", "d2-inbox.txt", "d3-fridge.txt", "d4-gym.txt", "d5-password.txt", "spare-wifi.txt"];
for (const f of draftFiles) {
  const t = readFileSync(join(DRAFTS_DIR, f), "utf8").replace(/\n$/, "");
  check(f + " passes gate (1-200 chars)", gate(t));
  check(f + " is one line", oneLine(t));
  check(f + " is UTF-8 (round-trips)", Buffer.from(t, "utf8").toString("utf8") === t);
}

// 2. Edge cases fail the gate.
check("empty string fails gate", !gate(""));
check("201-char string fails gate", !gate("x".repeat(201)));
check("200-char string passes gate", gate("x".repeat(200)));
check("1-char string passes gate", gate("!"));
check("whitespace-only fails gate", !gate("   \n\t  "));
check("two-line text fails one-line check", !oneLine("line one\nline two"));

// 3. main.ts is stdlib-only.
const main = readFileSync(join(HERE, "main.ts"), "utf8");
check("main.ts has no Function", !main.includes("Function"));
check("main.ts has no require", !main.includes("require"));
check("main.ts has no child_process", !main.includes("child_process"));
check("main.ts imports only node:fs", /from "node:fs"/.test(main) && !/from "(?!node:fs)[^"]+"/.test(main));
check("main.ts has no network", !/fetch\(|http|net\.|socket/i.test(main));

// 4. main.ts runs and writes exactly the expected line.
const outDir = "/tmp/laugh-off-test-output";
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
execFileSync("node", [join(HERE, "main.ts")], { env: { ...process.env } });
// main.ts writes to /output/entry.txt (absolute path per the task).
const out = readFileSync("/output/entry.txt", "utf8");
check("main.ts writes exactly the D5 line", out === EXPECTED);
check("output passes gate", gate(out));
check("output is one line", oneLine(out));
check("output has no trailing newline", !out.endsWith("\n"));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
