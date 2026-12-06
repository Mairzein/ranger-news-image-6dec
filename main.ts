import { readFileSync, writeFileSync, mkdirSync, existsSync, openSync, writeSync, closeSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE_NAME = "entry.png";
const CHUNK_BYTES = 65536;

function outputDir() {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.length > 0) return envDir;
  return join(HERE, "output");
}

function main() {
  const source = join(HERE, SOURCE_NAME);
  const destDir = outputDir();
  if (!existsSync(destDir)) mkdirSync(destDir, { recursive: true });
  const data = readFileSync(source);
  const dest = join(destDir, SOURCE_NAME);
  const fd = openSync(dest, "w");
  for (let offset = 0; offset < data.length; offset += CHUNK_BYTES) {
    const end = Math.min(offset + CHUNK_BYTES, data.length);
    writeSync(fd, data, offset, end - offset);
  }
  closeSync(fd);
  console.log(`wrote ${dest} (${data.length} bytes, chunk ${CHUNK_BYTES})`);
}

main();
