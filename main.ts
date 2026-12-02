import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, one line, an unpopular food opinion picked from
// 18 candidates by a pairwise knockout scored on the bounty's judge brief
// (real opinion first, then wit, originality, relatability, brevity).
const LINE =
  "You don't love spicy food, you love telling the table you love spicy food.";

// Gate self-check, mirroring the sealed scorer's caps: the file must be
// UTF-8 text of 1-180 characters, a single line, not only white space.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
