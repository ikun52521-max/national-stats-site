// Aldoria National Statistics Office site — hand-in program (Node 22, stdlib only).
//
// The site itself is plain static files under app/ (index.html, style.css,
// data.js, charts.js, views.js, main.js): it opens in a browser with no
// build step and makes no network request. This program hands it in: it
// stages app/ and screenshots/ from beside this file into the output
// directory and writes /output/dossier.json, the summary the judge reads,
// using the vendored make.fun dossier library. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The grader mounts /output itself, so this program never removes that
// directory — it only clears the children it owns (app, screenshots,
// dossier.json) before writing fresh ones.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function clearOwnedChildren(dir) {
  // Remove only what this program owns, so a mounted /output survives.
  for (const name of ["app", "screenshots", "dossier.json"]) {
    const target = join(dir, name);
    if (existsSync(target)) rmSync(target, { recursive: true, force: true });
  }
}

function stage() {
  mkdirSync(outDir, { recursive: true });
  clearOwnedChildren(outDir);
  cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
  const shots = join(repoRoot, "screenshots");
  if (existsSync(shots)) {
    cpSync(shots, join(outDir, "screenshots"), { recursive: true });
  } else {
    mkdirSync(join(outDir, "screenshots"), { recursive: true });
  }
}

function writeDossier() {
  // The scorer's own caps, from the kit: at most 4 screenshots of 256 KiB,
  // app/ at most 993 files and 16 MiB, dossier text capped at 160 KiB.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);
  return dossier;
}

function report(dossierBytes) {
  const appFiles = readdirSync(join(outDir, "app"));
  const shotFiles = readdirSync(join(outDir, "screenshots"));
  console.log(`staged ${appFiles.length} app entries and ${shotFiles.length} screenshots into ${outDir}`);
  console.log(`dossier.json: ${dossierBytes} bytes`);
}

stage();
const dossier = writeDossier();
console.log(`dossier.json written (${Buffer.byteLength(dossier, "utf8")} bytes)`);
report(Buffer.byteLength(dossier, "utf8"));
