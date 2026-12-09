const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
const includedExtensions = new Set([
  ".css",
  ".html",
  ".jfif",
  ".jpeg",
  ".jpg",
  ".js",
  ".png",
  ".svg",
  ".webmanifest",
]);
const excludedDirectories = new Set([
  ".git",
  ".github",
  ".vscode",
  "android",
  "ios",
  "node_modules",
  "www",
]);

fs.rmSync(output, { recursive: true, force: true });

function copyWebFiles(sourceDirectory, destinationDirectory) {
  for (const entry of fs.readdirSync(sourceDirectory, { withFileTypes: true })) {
    if (entry.isDirectory() && excludedDirectories.has(entry.name)) {
      continue;
    }

    const sourcePath = path.join(sourceDirectory, entry.name);
    const destinationPath = path.join(destinationDirectory, entry.name);

    if (entry.isDirectory()) {
      copyWebFiles(sourcePath, destinationPath);
      continue;
    }

    if (!entry.isFile() || !includedExtensions.has(path.extname(entry.name).toLowerCase())) {
      continue;
    }

    fs.mkdirSync(destinationDirectory, { recursive: true });
    fs.copyFileSync(sourcePath, destinationPath);
  }
}

copyWebFiles(root, output);

if (!fs.existsSync(path.join(output, "index.html"))) {
  throw new Error("The mobile web bundle is missing its index.html entry point.");
}

console.log(`Built offline web bundle in ${path.relative(root, output)}.`);
