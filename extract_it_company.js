
const fs = require("fs");
const readline = require("readline");

const transcriptPath = "C:\\Users\\singh\\.gemini\\antigravity-ide\\brain\\79e7cb92-65bd-476f-ad24-454fff634d2c\\.system_generated\\logs\\transcript_full.jsonl";

async function extract() {
    const fileStream = fs.createReadStream(transcriptPath);
    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    let foundGlobals = false;
    let foundLayout = false;

    for await (const line of rl) {
        try {
            const entry = JSON.parse(line);
            if (entry.type === "RUN_COMMAND" && entry.content.includes("File Path:") && entry.content.includes("IT%20Company")) {
                const isGlobals = entry.content.includes("globals.css");
                const isLayout = entry.content.includes("layout.tsx");

                if ((isGlobals && !foundGlobals) || (isLayout && !foundLayout)) {
                    const match = entry.content.match(/Showing lines 1 to \d+\n([\s\S]*?)The above content shows/);
                    if (match) {
                        let content = match[1];
                        content = content.replace(/^\d+: /gm, "");
                        
                        if (isGlobals) {
                            fs.writeFileSync("d:\\IT Company\\NGSPL IT COMPANY\\src\\app\\globals.css", content);
                            foundGlobals = true;
                            console.log("Restored globals.css");
                        } else if (isLayout) {
                            fs.writeFileSync("d:\\IT Company\\NGSPL IT COMPANY\\src\\app\\layout.tsx", content);
                            foundLayout = true;
                            console.log("Restored layout.tsx");
                        }
                    }
                }
            }
        } catch (e) {
        }
        if (foundGlobals && foundLayout) break;
    }
}
extract();

