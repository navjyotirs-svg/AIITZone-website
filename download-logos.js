import fs from "node:fs";
import https from "node:https";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const companies = {
  "maruti-suzuki": "marutisuzuki.com",
  "mahindra": "mahindra.com",
  "lnt": "larsentoubro.com",
  "tata-steel": "tatasteel.com",
  "hero": "heromotocorp.com",
  "reliance-retail": "relianceretail.com",
  "dmart": "dmart.in",
  "croma": "croma.com",
  "sap": "sap.com",
  "zoho": "zoho.com",
  "microsoft": "microsoft.com",
  "oracle": "oracle.com",
  "salesforce": "salesforce.com",
  "freshworks": "freshworks.com",
  "tcs": "tcs.com",
  "infosys": "infosys.com",
  "wipro": "wipro.com",
  "hcl": "hcltech.com",
  "tech-mahindra": "techmahindra.com",
  "cognizant": "cognizant.com",
  "concentrix": "concentrix.com",
  "genpact": "genpact.com",
  "teleperformance": "teleperformance.com",
  "wns": "wns.com",
  "exl": "exlservice.com",
  "firstsource": "firstsource.com",
  "compass-group": "compass-group.com",
  "sodexo": "sodexo.com",
  "nasscom": "nasscom.in",
  "startup-india": "startupindia.gov.in",
  "digital-india": "digitalindia.gov.in",
  "nsdc": "nsdcindia.org"
};

const logoDir = path.join(__dirname, "public", "images", "company-logos");

async function downloadLogo(id, domain) {
  const url = `https://logo.clearbit.com/${domain}`;
  const dest = path.join(logoDir, `${id}.png`); // Clearbit returns PNG

  const response = await new Promise((resolve, reject) => {
    https.get(url, (res) => resolve(res)).on("error", reject);
  });

  if (response.statusCode !== 200) {
    console.log(`Failed to download: ${id}.png (Status: ${response.statusCode})`);
    return false;
  }

  await new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    response.pipe(file);
    file.on("finish", () => {
      file.close();
      console.log(`Downloaded: ${id}.png`);
      resolve();
    });
    file.on("error", reject);
  });
  return true;
}

async function main() {
  for (const [id, domain] of Object.entries(companies)) {
    await downloadLogo(id, domain);
  }
}

main();