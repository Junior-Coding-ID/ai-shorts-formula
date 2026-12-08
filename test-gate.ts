// test-gate.ts — local fuzz / edge-case harness for ai-shorts-vnext.
// Mirrors the gate checks in main.ts (1-280 chars, single line, ASCII,
// no leading/trailing whitespace, not only whitespace) and runs them against
// a battery of deadly edge cases plus the real entry.txt.
// Run: node test-gate.ts  (exit 0 = all green, exit 1 = any red)
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = dirname(fileURLToPath(import.meta.url));

type GateResult = { ok: boolean; reason: string };

function checkGate(raw: string): GateResult {
  if (raw.length < 1 || raw.length > 280) {
    return { ok: false, reason: `length ${raw.length} outside 1-280` };
  }
  if (raw.trim().length === 0) return { ok: false, reason: "only whitespace" };
  if (raw.includes("\n") || raw.includes("\r")) {
    return { ok: false, reason: "multi-line" };
  }
  if (!/^[\x00-\x7F]*$/.test(raw)) return { ok: false, reason: "non-ASCII" };
  if (raw !== raw.trim()) {
    return { ok: false, reason: "leading/trailing whitespace" };
  }
  return { ok: true, reason: "pass" };
}

const FINAL_LOCK =
  '0-2:06:00 alarm+wallet+18,"AI ran,1 fail" loop:why;2-13:02/3:30/05 mint/swap/stake 1ln;13-22 Rehook:RPC bug-6;22-30:+12tETH,"Fix RPC?"->0s;Cap:word/word Inter60B y68%,gold=num:proof,red=err:risk;SDXL832x1472/DPM++2M25/CFG5+Piper1x+WhisperV3+CapCut1080p30,cut/2s;Next:3locks,new tx';

const OLD_ENTRY =
  '0-2 Hook:06:00 alarm+wallet+18,"AI ran,1 fail"(loop);2-13:02/3:30/05 mint/swap/stake 1-line;13-21 Re-hook:RPC bug -6;21-30s:+12tETH,"Fix RPC?";Cap:word-by-word Inter60B y=68%,gold=num/red=fail(cue);SDXL832x1472/DPM++2M25/CFG5+Piper1x+WhisperV3+CapCut1080p30;Next:3 locks,new log';

// [name, input, expected ok]
const CASES: Array<[string, string, boolean]> = [
  ["final-lock-v3-real", FINAL_LOCK, true],
  ["old-entry-278", OLD_ENTRY, true],
  ["empty", "", false],
  ["only-spaces", "   ", false],
  ["281-chars-over-limit", "x".repeat(281), false],
  ["280-chars-boundary", "y".repeat(280), true],
  ["two-lines", "abc\ndef", false],
  ["trailing-newline", FINAL_LOCK + "\n", false],
  ["leading-space", " " + FINAL_LOCK, false],
  ["trailing-space", FINAL_LOCK + " ", false],
  ["non-ascii-emoji", FINAL_LOCK.slice(0, 100) + "🎬" + FINAL_LOCK.slice(100), false],
  ["one-char", "A", true],
];

let passed = 0;
let failed = 0;
for (const [name, input, expected] of CASES) {
  const want = expected;
  const got = checkGate(input);
  const good = got.ok === want;
  if (good) passed++;
  else failed++;
  console.log(
    `${good ? "GREEN" : "RED  "} ${name} (len=${input.length}, want=${want}, got=${got.ok} ${got.reason})`,
  );
}

// Real file check: entry.txt on disk must equal FINAL_LOCK byte-for-byte.
const disk = readFileSync(join(ROOT, "entry.txt"), "utf-8");
const diskSha = createHash("sha256").update(disk, "utf-8").digest("hex");
const fileOk = disk === FINAL_LOCK && disk.length === 280;
console.log(
  `${fileOk ? "GREEN" : "RED  "} entry.txt-on-disk len=${disk.length} sha256=${diskSha} matches-final-lock=${disk === FINAL_LOCK}`,
);
if (fileOk) passed++;
else failed++;

console.log(`\n${passed} passed, ${failed} failed (${CASES.length + 1} checks)`);
process.exit(failed === 0 ? 0 : 1);
