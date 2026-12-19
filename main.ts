// Photosynthesizing Out of Spite — entry for u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Day seven without water: I have started photosynthesizing out of spite and told the cactus everything.';
const cap = 160;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
