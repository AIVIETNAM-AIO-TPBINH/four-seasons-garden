// Vườn Bốn Mùa — hand-in for Make.Fun (Node 22, standard library only).
//
// Copies this folder's game/ and screenshots/ to /output (or to the folder
// named by $MAKEFUN_OUTPUT_DIR) and writes /output/dossier.json with the
// vendored make.fun library, so the grader can read the game, its screenshots
// and the source outline from one place.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// The scorer's own caps, so a broken hand-in is refused here with a clear
// message instead of reaching the gate: at most 4 screenshots, each at most
// 256 KiB; game/ at most 993 files and 48 MiB in all; no path under game/
// over 1000 bytes. Only text_max_bytes changes the dossier's bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// A hand-in with no game or no screenshots is a mistake, not an entry.
if (!existsSync(join(here, 'game', 'index.html'))) {
  fail('game/index.html is missing; nothing to hand in');
}
const shotDir = join(here, 'screenshots');
const shotFiles = existsSync(shotDir)
  ? readdirSync(shotDir).filter((name) => /\.(jpe?g|png)$/i.test(name))
  : [];
if (shotFiles.length === 0) {
  fail('screenshots/ holds no images; the entry needs 3 or 4 screenshots');
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotDir, join(out, 'screenshots'), { recursive: true });

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) fail(`no dossier.json written: ${err.message}`);
  throw err;
}
