const fs = require("fs");
const path = require("path");

const outDir = "/output";
const line = "This cube was cut from a glacier older than your grandfather’s grandfather — one of fifty ever made, and the other forty-nine already belong to penguins wealthier than you.";

if ([...line].length === 0 || [...line].length > 199) {
  console.error("Error: pitch line must be non-empty and at most 199 characters");
  process.exit(1);
}

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(path.join(outDir, "entry.txt"), line, { encoding: "utf8" });
