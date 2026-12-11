// The last percent gets a proper send-off, byte for byte.
import * as fs from "node:fs";
import * as path from "node:path";

const MAX_CHARS = 160;

const LINE: string =
  "At 1% I typed 'I love you, don't wait up' to my charger, hit send, and watched my phone die braver than most of us live.";

const problems: string[] = [];
if (LINE.length > MAX_CHARS) problems.push(`too long: ${LINE.length}`);
if (LINE.trim() !== LINE) problems.push("leading or trailing whitespace");
if (/[\r\n]/.test(LINE)) problems.push("contains a line break");
if (LINE.includes("  ")) problems.push("contains a double space");
// The joke has to stay anchored to the dying-phone moment: the 1%
// battery, the charger it bargains with, and the death itself.
for (const anchor of ["1%", "charger", "die"]) {
  if (!LINE.includes(anchor)) problems.push(`missing anchor: ${anchor}`);
}
if (problems.length > 0) {
  throw new Error(`invalid entry line (${problems.join("; ")})`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir === undefined || outputDir === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR must be set");
}

fs.mkdirSync(outputDir, { recursive: true });
const entryPath = path.join(outputDir, "entry.txt");
const expected = Buffer.from(LINE + "\n", "utf8");
fs.writeFileSync(entryPath, expected);

const actual = fs.readFileSync(entryPath);
if (Buffer.compare(actual, expected) !== 0) {
  throw new Error("read-back verification failed for entry.txt");
}

console.log(LINE);
