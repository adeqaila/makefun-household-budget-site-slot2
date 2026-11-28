// Hartono HQ — the entrypoint (Node 22, standard library only).
// The site lives in app/ as plain static files: index.html plus the modules
// and stylesheet it loads, no build step, nothing fetched from the network.
// This program hands the site in: it copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there,
// the summary the judge reads, using the vendored make.fun library.
// vendor/makefun-frontend.ts stays exactly as the kit shipped it: the
// scorer rebuilds the dossier with its own copy and compares byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appSource = join(repoRoot, "app");
const shotsSource = join(repoRoot, "screenshots");

// Start from an empty output directory so a stale file can never ride along.
rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });
cpSync(appSource, join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(shotsSource)) {
  cpSync(shotsSource, join(outputDir, "screenshots"), { recursive: true });
}

// The gate's own caps, as the kit states them: at most 4 screenshots and
// none over 256 KiB; at most 993 files and directories in app/ and 16 MiB
// of app files; the dossier text capped at 160 KiB. Only the text cap
// shapes the bytes — the others refuse an entry the scorer would refuse.
import { writeFileSync } from "node:fs";

writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
