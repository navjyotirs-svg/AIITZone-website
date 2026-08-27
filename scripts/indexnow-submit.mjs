/**
 * IndexNow submit script for aiitzone.com (static Next.js export)
 * Usage: node scripts/indexnow-submit.mjs https://aiitzone.com/ https://aiitzone.com/about-us/ ...
 * Only submit URLs that were created / meaningfully modified / deleted. Do not submit 145 unchanged URLs per load.
 * Log: docs/seo/indexnow-log.csv
 */
import fs from "fs";
import path from "path";

const host = "aiitzone.com";
const key = "a7f3c9d1e8b2a4c6d5e0f9a8b7c1d2e3";
const keyLocation = `https://${host}/${key}.txt`;

const urls = process.argv.slice(2).filter((u) => u.startsWith("https://"));
if (urls.length === 0) {
  console.log("Usage: node scripts/indexnow-submit.mjs <url1> <url2> ...");
  console.log(`Key location: ${keyLocation} (must contain exactly: ${key})`);
  process.exit(0);
}

const payload = JSON.stringify({ host, key, keyLocation, urlList: urls });

const endpoint = "https://api.indexnow.org/indexnow";

async function submit() {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: payload,
  });
  const text = await res.text();
  const logLine = `${new Date().toISOString()},${res.status},${urls.join("|")},${text.replace(/\n/g, " ")}\n`;
  const logPath = path.join(process.cwd(), "docs/seo/indexnow-log.csv");
  if (!fs.existsSync(path.dirname(logPath))) fs.mkdirSync(path.dirname(logPath), { recursive: true });
  if (!fs.existsSync(logPath)) fs.writeFileSync(logPath, "timestamp,status,urls,response\n");
  fs.appendFileSync(logPath, logLine);
  console.log(`IndexNow ${res.status}: ${text}`);
  if (!res.ok) process.exit(1);
}

submit().catch((e) => {
  console.error("IndexNow failed", e);
  process.exit(1);
});
