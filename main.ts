import { mkdirSync, writeFileSync } from "node:fs";

// One sentence that makes a stranger smile.
// A small, concrete kindness: a neighbour, a lift button at 7:12,
// and a whispered line that reframes an ordinary morning as a small win.
const sentence =
  "At 7:12 this morning, the woman from flat 4B pressed the lift button for me, then whispered, 'You look like someone who needed one small win today — this is it.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, sentence, "utf8");
