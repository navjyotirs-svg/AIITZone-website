import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const sourceImage = "C:\\Users\\singh\\.gemini\\antigravity-ide\\brain\\cbc74549-192b-4abf-9e15-0c7394eec928\\media__1785560388784.png";
const brandDir = path.join(process.cwd(), "public", "images", "brand");

async function updateLogos() {
  if (!fs.existsSync(sourceImage)) {
    console.error("Source image not found at: " + sourceImage);
    process.exit(1);
  }

  // Ensure directories exist
  fs.mkdirSync(brandDir, { recursive: true });

  const targets = [
    { name: "logo-light", ext: "png", format: "png" },
    { name: "logo-light", ext: "webp", format: "webp" },
    { name: "logo-dark", ext: "png", format: "png" },
    { name: "logo-dark", ext: "webp", format: "webp" },
    { name: "navjyoti-logo", ext: "png", format: "png" },
    { name: "navjyoti-logo", ext: "webp", format: "webp" }
  ];

  for (const target of targets) {
    const targetPath = path.join(brandDir, `${target.name}.${target.ext}`);
    console.log(`Writing to ${targetPath}...`);
    
    let pipeline = sharp(sourceImage);
    
    // Trim any unnecessary extra padding to fit the logo container cleanly
    pipeline = pipeline.trim();

    if (target.format === "png") {
      await pipeline.png({ quality: 100 }).toFile(targetPath);
    } else {
      await pipeline.webp({ quality: 90 }).toFile(targetPath);
    }
  }

  console.log("All brand logo files successfully updated to the latest design!");
}

updateLogos().catch(console.error);
