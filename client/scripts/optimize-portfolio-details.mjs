import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const covers = {
  UZIMA: "U1.png",
  "LANCEMENT OFFICIEL I-TECH": "Plan de travail 1.png",
  "WEB TRADE": "WT 10.png",
  YIMATEY: "Plan de travail 1.png",
};

for (const [folder, cover] of Object.entries(covers)) {
  const source = path.join(publicDir, "portfolio", folder);
  const destination = path.join(publicDir, "media/portfolio/real/details", folder);
  await mkdir(destination, { recursive: true });

  for (const file of await readdir(source)) {
    if (file === cover || path.extname(file).toLowerCase() !== ".png") continue;

    await sharp(path.join(source, file))
      .rotate()
      .resize({ width: 1200, height: 1600, fit: "inside", withoutEnlargement: true })
      .toColourspace("srgb")
      .webp({ quality: 88 })
      .toFile(path.join(destination, path.parse(file).name + ".webp"));
  }
}
