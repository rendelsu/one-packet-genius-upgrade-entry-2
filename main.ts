import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const SENTENCE = "Toast the dry noodle block in sesame oil until it turns amber and smells of roasted hazelnuts, then simmer it in its own broth for a nutty, chewy bowl that eats like fresh pasta.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 180
// characters, not only white space. Refuse to write anything else.
if (SENTENCE.length < 1 || SENTENCE.length > 180) {
  throw new Error("sentence must be 1 to 180 characters, got " + SENTENCE.length);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be only white space");
}

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, SENTENCE, "utf8");
chmodSync(outFile, 0o644);
