// main.ts — hands in the "Deal or No Deal" Black Friday deal finder.
// Node 22, standard library only. It copies this repository's app/ (the static
// deal-finder site) and screenshots/ (renders of the site) into the output
// directory, then writes output/dossier.json with buildDossier from the
// vendored make.fun library, which must stay byte-for-byte as the kit ships it.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Dossier caps from the competition's gate: text at most 160 KiB, at most
// 4 screenshots of at most 256 KiB each, app/ at most 993 files and 16 MiB.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, "dossier.json"), dossier);

// Say what was handed in, so a run's output confirms the entry at a glance:
// how many app files were copied and how big the dossier came out.
function countFiles(dir) {
  let n = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    n += statSync(p).isDirectory() ? countFiles(p) : 1;
  }
  return n;
}
const appFiles = countFiles(join(out, "app"));
const shotFiles = readdirSync(join(out, "screenshots")).filter((f) => !f.startsWith(".")).length;
console.log(
  `Deal or No Deal handed in: ${appFiles} app files, ${shotFiles} screenshots, ` +
  `dossier.json ${dossier.length} bytes.`,
);
