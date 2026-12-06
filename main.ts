import * as fs from "node:fs";
import * as path from "node:path";

const entry = "I dropped production to reduce its attack surface; it now has an attack surface of zero and a restore ETA of 45 minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
