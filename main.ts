// Apakah semua air sama? — a one-line answer in Indonesian:
// tap water carries chlorine, seawater is salty, distilled water
// carries nothing but a fancy name.
// The program writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak sama: air keran pakai klorin, air laut asin, dan air suling tidak punya apa-apa selain nama yang mewah.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
