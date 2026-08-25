
const fs = require("fs");
let content = fs.readFileSync("d:\\IT Company\\NGSPL IT COMPANY\\src\\app\\globals.css", "utf-8");
content = content.replace(/^[\s\S]*?(?=@tailwind base;)/, "");
fs.writeFileSync("d:\\IT Company\\NGSPL IT COMPANY\\src\\app\\globals.css", content);

