// news-image-20261203: one image summing up the world's news of Thursday
// 3 December 2026. The image is entry.png beside this file — a front page
// with the day's four biggest stories (Hormuz tanker mine, Russian strikes
// on Ukraine, the Epstein Files Act passing Congress, Nepal's flood toll)
// plus three briefs — and this program copies it to /output/entry.png.
// Node 22, standard library only. It runs twice and writes the same bytes
// both times, because all it does is copy.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The gate's limits: a whole PNG or JPEG, at most 1 MiB and 1024 by 1024.
const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const targetPath = join(outDir, 'entry.png');

const bytes = readFileSync(sourcePath);
const problems = gateProblems(bytes);
mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, bytes);

// Read it back: the copy must be byte-for-byte the source, so a second run
// always writes the same bytes.
const writtenBack = readFileSync(targetPath);
if (!writtenBack.equals(bytes)) console.error('gate: copy does not match entry.png');

const written = writtenBack.length;
const size = imageSize(bytes);
const sizeText = size === null ? 'unknown size' : `${size.width}x${size.height}`;
console.log(`entry.png: ${bytes.length.toLocaleString('en-US')} bytes, ${sizeText} -> ${targetPath} (${written.toLocaleString('en-US')} bytes written)`);
for (const problem of problems) console.error(`gate: ${problem}`);

// Every gate limit the picture is past, as plain lines; empty when it is fine.
// This only warns: the scorer's gate is the one that decides.
function gateProblems(b: Buffer): string[] {
  const found: string[] = [];
  if (b.length > MAX_BYTES) found.push(`entry.png is ${b.length.toLocaleString('en-US')} bytes, over the 1 MiB cap`);
  const s = imageSize(b);
  if (s === null) found.push('entry.png is neither a PNG nor a JPEG');
  else if (s.width > MAX_SIDE || s.height > MAX_SIDE) found.push(`entry.png is ${s.width}x${s.height}, over the 1024x1024 cap`);
  else if (s.width < 1 || s.height < 1) found.push('entry.png has a zero side');
  return found;
}

// Width and height from the first bytes: a PNG's IHDR chunk, or a JPEG's
// first frame header. Null when the bytes are neither.
function imageSize(b: Buffer): { width: number; height: number } | null {
  const pngMark = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (b.length >= 24 && b.subarray(0, 8).equals(pngMark) && b.toString('ascii', 12, 16) === 'IHDR') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const mark = b[at + 1] as number;
    if (mark === 0xff) { at += 1; continue; }
    if (mark === 0x01 || (mark >= 0xd0 && mark <= 0xd8)) { at += 2; continue; }
    if (mark >= 0xc0 && mark <= 0xcf && mark !== 0xc4 && mark !== 0xc8 && mark !== 0xcc) {
      return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) };
    }
    if (mark === 0xd9 || mark === 0xda) return null;
    at += 2 + b.readUInt16BE(at + 2);
  }
  return null;
}
