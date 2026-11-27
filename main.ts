// main.ts — the entry program for the Black Friday deal finder.
//
// What this program does: it hands the entry in. It copies the site
// (app/) and the screenshots (screenshots/) from beside this file into the
// output directory — /output inside the grader, or MAKEFUN_OUTPUT_DIR
// outside it — and writes /output/dossier.json with buildDossier from
// vendor/makefun-frontend.ts, so the dossier is exactly what the library
// writes from those files. It runs with the Node standard library only and
// reads nothing from the network.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The caps the competition's scorer hands to buildDossier: the dossier
// text cap, at most 4 screenshots of at most 256 KiB each, and the app/
// limits (at most 993 files and directories, 16 MiB in all, paths at most
// 1,000 UTF-8 bytes).
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
  app_path_max_bytes: 1000,
};

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name: string): void {
  const from = join(repoDir, name);
  const to = join(outputDir, name);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree('app');
copyTree('screenshots');

const dossier = buildDossier(outputDir, DOSSIER_CAPS);
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`wrote ${join(outputDir, 'dossier.json')} (${dossier.length} bytes)`);
