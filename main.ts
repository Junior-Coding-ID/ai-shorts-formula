import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

const entryBuf = readFileSync(entryPath);
const entry = entryBuf.toString("utf8");
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} out of range 1-280`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line: no newline characters allowed");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace (a stray space on paste changes the length)");
}

let outPath: string;
try {
  mkdirSync("/output", { recursive: true });
  outPath = join("/output", "entry.txt");
  writeFileSync(outPath, entryBuf);
} catch {
  const outDir = join(here, "output");
  mkdirSync(outDir, { recursive: true });
  outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entryBuf);
}

const backBuf = readFileSync(outPath);
if (backBuf.length !== entryBuf.length || !backBuf.equals(entryBuf)) {
  throw new Error(
    `read-back mismatch: output is not byte-identical to entry.txt (output ${backBuf.length} bytes, entry ${entryBuf.length} bytes)`
  );
}
console.log(`OK: wrote ${entry.length} chars (${entryBuf.length} bytes) to ${outPath}`);
