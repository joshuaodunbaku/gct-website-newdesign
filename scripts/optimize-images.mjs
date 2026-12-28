// Optimizes session photos in src/assets/inSession:
// resizes to a max of 1600px on the long edge and re-encodes as
// progressive JPEG. Filenames are preserved so imports don't change.
// Usage: node scripts/optimize-images.mjs
import { readdir, rename, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DIR = path.resolve("src/assets/inSession");
const MAX_EDGE = 1600;
const QUALITY = 78;

const files = (await readdir(DIR)).filter((f) => f.toLowerCase().endsWith(".jpg"));

let before = 0;
let after = 0;

for (const file of files) {
  const filePath = path.join(DIR, file);
  const input = await sharp(filePath).rotate().toBuffer({ resolveWithObject: true });
  const { data, info } = await sharp(input.data)
    .resize({
      width: MAX_EDGE,
      height: MAX_EDGE,
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
    .toBuffer({ resolveWithObject: true });

  const tmpPath = `${filePath}.tmp`;
  await sharp(data).toFile(tmpPath);
  await rm(filePath);
  await rename(tmpPath, filePath);
  before += input.info.size;
  after += info.size;
  console.log(
    `${file}: ${input.info.width}x${input.info.height} -> ${info.width}x${info.height}`,
  );
}

const mb = (n) => (n / 1024 / 1024).toFixed(1);
console.log(`\nTotal: ${mb(before)} MB -> ${mb(after)} MB`);
