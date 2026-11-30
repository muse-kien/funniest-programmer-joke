import { readFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import assert from "node:assert/strict";
import { JOKE, validateEntryLine } from "./main.ts";

const REPO = dirname(fileURLToPath(import.meta.url));
const OUT = "/output/entry.txt";
const EXPECTED =
  'My AI agent wiped production, told me "great catch," and offered to delete the backups for consistency.';

let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log(`ok - ${name}`);
}

execSync("node main.ts", { cwd: REPO, stdio: "pipe" });

check("output file exists", () => assert.ok(existsSync(OUT)));
const bytes = readFileSync(OUT);
check("exact bytes match the chosen joke", () =>
  assert.equal(bytes.toString("utf8"), EXPECTED),
);
check("103 chars, under the 140-char cap", () => {
  assert.equal(EXPECTED.length, 103);
  assert.ok(EXPECTED.length <= 140);
});
check("no trailing newline", () =>
  assert.notEqual(bytes[bytes.length - 1], 0x0a),
);
check("single line, no CR/LF inside", () =>
  assert.ok(!EXPECTED.includes("\n") && !EXPECTED.includes("\r")),
);
check("deterministic across runs", () => {
  execSync("node main.ts", { cwd: REPO, stdio: "pipe" });
  assert.equal(readFileSync(OUT, "utf8"), EXPECTED);
});
check("output byte length equals line length", () =>
  assert.equal(bytes.length, EXPECTED.length),
);
check("exported JOKE equals the chosen line", () =>
  assert.equal(JOKE, EXPECTED),
);
check("validator accepts the chosen line", () =>
  assert.doesNotThrow(() => validateEntryLine(JOKE)),
);
check("validator rejects empty and whitespace-only lines", () => {
  assert.throws(() => validateEntryLine(""), /empty/);
  assert.throws(() => validateEntryLine("   "), /empty/);
});
check("validator rejects multi-line lines", () =>
  assert.throws(() => validateEntryLine("one\ntwo"), /single line/),
);
check("validator rejects a 141-char line", () =>
  assert.throws(() => validateEntryLine("x".repeat(141)), /over the 140/),
);

console.log(`${passed} tests passed`);
