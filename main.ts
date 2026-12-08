// ai-shorts-vnext — entrypoint for make.fun bounty
// u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Reads entry.txt (the FINAL LOCK formula, 280 chars), validates the kit gate
// (UTF-8 text, 1-280 chars, not only whitespace, single line, ASCII), and writes
// it byte-for-byte to /output/entry.txt.
//
// Safety note (lesson from NatStats v1): never delete the /output directory
// itself — on the grader it is a docker bind-mount and deleting it throws EBUSY.
// We only mkdir (recursive) and overwrite the single output file.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = dirname(fileURLToPath(import.meta.url));
const ENTRY_PATH = join(ROOT, "entry.txt");
const OUT_DIR = "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`GATE FAIL: ${message}`);
  process.exit(1);
}

function main(): void {
  const raw = readFileSync(ENTRY_PATH, "utf-8");

  // Gate 1: length in characters (JS string length == char count for ASCII).
  const chars = raw.length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`entry is ${chars} chars, gate requires ${MIN_CHARS}-${MAX_CHARS}`);
  }

  // Gate 2: not only whitespace.
  if (raw.trim().length === 0) {
    fail("entry is only whitespace");
  }

  // Gate 3: exactly one line — no embedded newline at all.
  if (raw.includes("\n") || raw.includes("\r")) {
    fail("entry must be a single line (found newline)");
  }

  // Gate 4: pure ASCII (formula uses only ASCII by design).
  if (!/^[\x00-\x7F]*$/.test(raw)) {
    fail("entry must be ASCII");
  }

  // Gate 5: no leading / trailing whitespace (280 chars is exactly at the
  // limit, so even one stray space would break the gate).
  if (raw !== raw.trim()) {
    fail("entry has leading or trailing whitespace");
  }

  // Write out. mkdir recursive is safe on a bind-mount; no deletion of /output.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, raw, "utf-8");

  const digest = createHash("sha256").update(raw, "utf-8").digest("hex");
  // Word count + remaining headroom to the 280-char limit: useful telemetry
  // for the formula author (words are split on whitespace; the formula has
  // no spaces inside its semicolon-delimited beats, so this counts tokens).
  const words = raw.trim().split(/\s+/).filter(Boolean).length;
  const remaining = MAX_CHARS - chars;
  console.log(`OK chars=${chars} words=${words} remaining=${remaining} sha256=${digest}`);
  console.log(`Wrote ${OUT_PATH}`);
}

main();
