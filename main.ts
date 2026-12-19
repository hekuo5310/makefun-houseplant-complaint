// Houseplant's one-line complaint after a week without water.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Brittle dignity plus gossip: the plant survives on spite and has
// already told the cactus — the one neighbour who needs no water.
// Revised: "day seven" anchors the week of neglect in two words.
const entry =
  'Day seven without water: I have started photosynthesizing out of ' +
  'spite and told the cactus everything.';

const cap = 160;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
