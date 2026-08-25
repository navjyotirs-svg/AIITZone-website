import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const projectRoot = process.cwd();
const originalsDir = path.join(projectRoot, "source-assets", "generated-originals");
const sourceDir = path.join(projectRoot, "source-assets", "images");
const publicDir = path.join(projectRoot, "public", "images");
const width = 4096;
const height = 2560;

if (!fs.existsSync(originalsDir)) {
  throw new Error(`Missing generated source directory: ${originalsDir}`);
}

const originals = fs
  .readdirSync(originalsDir)
  .filter((fileName) => fileName.endsWith("-original.png"))
  .sort();

if (originals.length === 0) {
  throw new Error("No generated image originals were found.");
}

fs.mkdirSync(sourceDir, { recursive: true });
fs.mkdirSync(publicDir, { recursive: true });

for (const fileName of originals) {
  const slug = fileName.replace("-original.png", "");
  const inputPath = path.join(originalsDir, fileName);
  const outputPath = path.join(publicDir, `${slug}-premium.webp`);
  const sourcePath = path.join(sourceDir, `${slug}-source.webp`);

  await sharp(inputPath)
    .resize(width, height, {
      fit: "cover",
      position: "attention",
      kernel: sharp.kernel.lanczos3,
    })
    .sharpen({ sigma: 0.72, m1: 0.85, m2: 1.4, x1: 2, x2: 8, y2: 12, y3: 18 })
    .webp({ quality: 92, effort: 5, smartSubsample: true })
    .toFile(outputPath);

  fs.copyFileSync(outputPath, sourcePath);
}

console.log(`Regenerated ${originals.length} scene-specific 4K masters at ${width}x${height}.`);
