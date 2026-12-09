import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const entry = 'refactor: preserve existing behavior across 214 files by updating what the tests consider existing behavior';
const characterCount = [...entry].length;

if (characterCount < 1 || characterCount > 199) {
  throw new Error(`Entry must be 1-199 characters; got ${characterCount}`);
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? '/output/entry.txt';
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, entry, 'utf8');
console.log(characterCount);
