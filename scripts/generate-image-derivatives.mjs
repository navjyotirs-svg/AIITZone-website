import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const projectRoot = process.cwd();
const sourcePublicDir = path.join(projectRoot, "public", "images");
const sourceAssetsDir = path.join(projectRoot, "source-assets", "images");
const responsiveDir = path.join(projectRoot, "public", "images", "responsive");
const manifestPath = path.join(projectRoot, "source-assets", "image-source-register.json");

const widths = [480, 768, 1080, 1440, 1920];
const targetRatio = 16 / 10;

fs.mkdirSync(sourceAssetsDir, { recursive: true });
fs.mkdirSync(responsiveDir, { recursive: true });

for (const fileName of fs.readdirSync(responsiveDir)) {
  fs.rmSync(path.join(responsiveDir, fileName), { force: true });
}

const sourceFiles = fs
  .readdirSync(sourcePublicDir)
  .filter((file) => file.endsWith("-premium.webp"))
  .sort();

const manifest = {
  generatedAt: new Date().toISOString(),
  imagePolicy: {
    targetAspectRatio: "16:10",
    exportedWidths: widths,
    avifQuality: 60,
    webpQuality: 84,
    jpegQuality: 86,
    upscaling: "disabled",
    metadata: "stripped",
    sourceDirectory: "source-assets/images",
    productionDirectory: "public/images/responsive",
  },
  assets: [],
};

for (const fileName of sourceFiles) {
  const baseName = fileName.replace("-premium.webp", "");
  const inputPath = path.join(sourcePublicDir, fileName);
  const sourceCopyPath = path.join(sourceAssetsDir, `${baseName}-source.webp`);
  const metadata = await sharp(inputPath).metadata();
  const sourceWidth = metadata.width ?? 0;
  const sourceHeight = metadata.height ?? 0;
  const acceptedWidths = widths.filter((width) => {
    const requiredHeight = Math.round(width / targetRatio);
    return width <= sourceWidth && requiredHeight <= sourceHeight;
  });

  fs.copyFileSync(inputPath, sourceCopyPath);

  const outputs = [];

  for (const width of acceptedWidths) {
    const height = Math.round(width / targetRatio);
    const stem = `${baseName}-${width}`;
    const avifPath = path.join(responsiveDir, `${stem}.avif`);
    const webpPath = path.join(responsiveDir, `${stem}.webp`);
    const jpgPath = path.join(responsiveDir, `${stem}.jpg`);

    const pipeline = () =>
      sharp(inputPath)
        .resize(width, height, {
          fit: "cover",
          position: "attention",
          kernel: sharp.kernel.lanczos3,
          withoutEnlargement: true,
        })
        .modulate({ saturation: 1.04, brightness: 1.01 })
        .sharpen({ sigma: 0.6, m1: 0.8, m2: 1.25, x1: 2, x2: 8, y2: 10, y3: 14 })
        .rotate();

    await pipeline().avif({ quality: 60, effort: 2 }).toFile(avifPath);
    await pipeline().webp({ quality: 84, effort: 5, smartSubsample: true }).toFile(webpPath);
    await pipeline().jpeg({ quality: 86, mozjpeg: true, progressive: true }).toFile(jpgPath);

    outputs.push({
      width,
      height,
      avif: `public/images/responsive/${stem}.avif`,
      webp: `public/images/responsive/${stem}.webp`,
      jpeg: `public/images/responsive/${stem}.jpg`,
    });
  }

  manifest.assets.push({
    slug: baseName,
    source: `source-assets/images/${baseName}-source.webp`,
    originalPublicSource: `public/images/${fileName}`,
    sourceResolution: `${sourceWidth}x${sourceHeight}`,
    sourceType: "project-local generated/processed image",
    legalUse: "No external hotlink. Treat as project-local generated asset; owner visual/legal approval required before final launch.",
    checklistStatus: acceptedWidths.length > 0 ? "technical pass, owner visual approval required" : "rejected: source too small",
    mobileSafeCrop: acceptedWidths.length > 0,
    skippedWidths: widths.filter((width) => !acceptedWidths.includes(width)),
    outputs,
  });
}

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

console.log(`Generated responsive derivatives for ${manifest.assets.length} images.`);
console.log(`Source copies: ${path.relative(projectRoot, sourceAssetsDir)}`);
console.log(`Production derivatives: ${path.relative(projectRoot, responsiveDir)}`);
console.log(`Source register: ${path.relative(projectRoot, manifestPath)}`);
