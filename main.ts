import { mkdirSync, existsSync, openSync, readSync, writeSync, closeSync, fstatSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
const target = join(outDir, "entry.png");
const CHUNK_BYTES = 65536;

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
const srcFd = openSync(source, "r");
const dstFd = openSync(target, "w");
const total = fstatSync(srcFd).size;
const buf = Buffer.alloc(CHUNK_BYTES);
let offset = 0;
while (offset < total) {
  const n = readSync(srcFd, buf, 0, Math.min(CHUNK_BYTES, total - offset), offset);
  writeSync(dstFd, buf, 0, n);
  offset += n;
}
closeSync(srcFd);
closeSync(dstFd);
console.log("wrote " + target);
