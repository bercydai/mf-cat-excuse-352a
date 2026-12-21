import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const targetFolder = "/output";
const targetPath = join(targetFolder, "entry.txt");
const charCap = 280;

const line =
  "You put a full glass of water in my 2:15 sunbeam; I gave it one warning tap to move, it refused so I sent it off the edge, and your laptop is already three inches into my 3:00 spot.";

function checkConstraints(candidate: string): void {
  const chars = [...candidate].length;
  if (candidate.trim().length === 0) {
    throw new Error("Line cannot be blank");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("Line cannot contain line breaks");
  }
  if (chars > charCap) {
    throw new Error(`Line has ${chars} chars; limit is ${charCap}`);
  }
}

function saveLine(candidate: string): void {
  checkConstraints(candidate);
  if (candidate !== candidate.trim()) {
    throw new Error("Line must not have leading or trailing whitespace");
  }
  if (!existsSync(targetFolder)) {
    mkdirSync(targetFolder, { recursive: true, mode: 0o755 });
  }
  writeFileSync(targetPath, candidate, { encoding: "utf8", mode: 0o644 });
  chmodSync(targetPath, 0o644);
  const saved = readFileSync(targetPath, "utf8");
  if (saved !== candidate) {
    throw new Error("Saved output did not match expected line");
  }
}

saveLine(line);
