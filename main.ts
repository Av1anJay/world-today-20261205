// The World Today — Saturday 5 December 2026, in one image.
// The front page was rendered ahead of time and ships beside this file as
// entry.png; the program's whole job is to hand that image to the grader.
// It writes the same bytes on every run: a straight copy, nothing generated.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, 'entry.png');

// Locally MAKEFUN_OUTPUT_DIR stands in for the grader's /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, 'entry.png');
copyFileSync(sourceImage, destination);
console.log(`entry.png written to ${destination}`);
