import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readSync,
  writeSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const CHUNK_BYTES = 65536;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
const inFd = openSync(source, "r");
const outFd = openSync(join(outDir, "entry.png"), "w");
const buf = Buffer.alloc(CHUNK_BYTES);
let n;
while ((n = readSync(inFd, buf, 0, CHUNK_BYTES, null)) > 0) {
  writeSync(outFd, buf, 0, n);
}
closeSync(inFd);
closeSync(outFd);
