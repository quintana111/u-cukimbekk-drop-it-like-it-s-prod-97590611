// Gate: writes /output/entry.txt, UTF-8, 1-280 chars, single locked line.
import * as fs from "node:fs";
import * as path from "node:path";

const entry = "I dropped production to reduce its attack surface; it now has an attack surface of zero and a restore ETA of 45 minutes.";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
}

const outDir = resolveOutDir();
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
