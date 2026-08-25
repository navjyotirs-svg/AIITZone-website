import Client from "ssh2-sftp-client";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

// Load .env.local for local FTP credentials
dotenv.config({ path: ".env.local" });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function deploy() {
  const host = process.env.FTP_HOST;
  const user = process.env.FTP_USER;
  const password = process.env.FTP_PASSWORD;

  if (!host || !user || !password) {
    console.error("=========================================");
    console.error("❌ SFTP CREDENTIALS ARE MISSING!");
    console.error("=========================================");
    console.error("Please add the following lines to your .env.local file:");
    console.error("");
    console.error("FTP_HOST=your_godaddy_ip_or_domain");
    console.error("FTP_USER=your_godaddy_username");
    console.error("FTP_PASSWORD=your_godaddy_password");
    console.error("FTP_REMOTE_DIR=public_html");
    console.error("=========================================");
    process.exit(1);
  }

  console.log("🚀 Starting deployment process (SFTP Mode)...");
  console.log("📦 Building Next.js project...");
  
  try {
    execSync("npm run build", { stdio: "inherit" });
  } catch (error) {
    console.error("❌ Build failed. Deployment aborted.");
    process.exit(1);
  }

  console.log("✅ Build complete.");
  console.log("🌐 Connecting to GoDaddy SFTP server (" + host + " on port 22)...");

  const sftp = new Client();

  try {
    await sftp.connect({
      host: host,
      port: 22,
      username: user,
      password: password
    });

    console.log("✅ Connected securely via SFTP!");
    
    // Navigate to remote directory
    // Ensure it starts with a leading slash if it's absolute, or let it be relative to user home.
    let remoteDir = process.env.FTP_REMOTE_DIR || "public_html";
    if (remoteDir && !remoteDir.startsWith('/')) {
        remoteDir = '/' + remoteDir;
    }

    const localOutPath = path.join(__dirname, "../out");
    console.log(`📂 Uploading files from 'out' folder directly to '${remoteDir}'...`);
    console.log(`This might take a moment. Please wait...`);

    // uploadDir automatically handles creating missing directories and overwriting files.
    // It emits events if we want to listen, but we'll just wait for the promise.
    await sftp.uploadDir(localOutPath, remoteDir);

    console.log("🎉 SFTP Deployment successful! All files uploaded to GoDaddy.");
  } catch (err) {
    console.error("❌ Deployment failed:", err.message);
  } finally {
    sftp.end();
  }
}

deploy();
