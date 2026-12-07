import * as fs from 'node:fs';
import * as path from 'node:path';

// The cat's verdict on its human, written out exactly as the single line.
const line =
  "One star: the food is late, the doors stay shut, and the human wakes me at 3am to ask why I'm running laps.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const targetFile = path.join(targetDir, 'entry.txt');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

fs.writeFileSync(targetFile, line, 'utf8');
