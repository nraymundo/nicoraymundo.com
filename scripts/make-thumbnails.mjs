// Small copies of the trip photos for the /photo grid. Run after adding photos:
//   npm run thumbs
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = "public/photos";
const out = path.join(root, "thumbs");

for (const trip of await readdir(root, { withFileTypes: true })) {
  if (!trip.isDirectory() || trip.name === "thumbs") continue;
  await mkdir(path.join(out, trip.name), { recursive: true });
  for (const file of await readdir(path.join(root, trip.name))) {
    if (!file.endsWith(".webp")) continue;
    await sharp(path.join(root, trip.name, file))
      .rotate()
      .resize({ width: 700, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(path.join(out, trip.name, file));
  }
}
