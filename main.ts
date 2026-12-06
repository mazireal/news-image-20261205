// news-image-20261205 entry program (Node 22, standard library only).
// The judged image ships in this repository as entry.png; the program
// copies those exact bytes to the output directory as entry.png.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
