const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const output = path.join(root, "dist");
const entries = ["index.html", "assets", "__l5e"];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const entry of entries) {
  const source = path.join(root, entry);
  const destination = path.join(output, entry);
  fs.cpSync(source, destination, { recursive: true });
}

console.log(`Static site built in ${output}`);
