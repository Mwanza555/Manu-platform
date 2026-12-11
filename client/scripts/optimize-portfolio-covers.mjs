import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const output = path.join(publicDir, "media/portfolio/real");
const covers = [
  ["UZIMA/U1.png", "uzima"],
  ["LANCEMENT OFFICIEL I-TECH/Plan de travail 1.png", "i-tech"],
  ["WEB TRADE/WT 10.png", "webtrade"],
  ["YIMATEY/Plan de travail 1.png", "yimatey-online"],
  ["MOCKUP AFRICATECH/MOCKUP AFRICATECH.png", "africatech"],
];
await mkdir(output, { recursive: true });
for (const [source, slug] of covers) {
  for (const width of [480, 768, 1200, 1600]) {
    const image = sharp(path.join(publicDir, "portfolio", source))
      .rotate().resize({ width, withoutEnlargement: true }).toColourspace("srgb");
    const name = path.join(output, slug + "-" + width);
    await image.clone().webp({ quality: 86, effort: 4, smartSubsample: true }).toFile(name + ".webp");
    await image.clone().avif({ quality: 60, effort: 3 }).toFile(name + ".avif");
    console.log(slug, width);
  }
}
