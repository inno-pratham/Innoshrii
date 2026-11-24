const fs = require('fs');
const path = require('path');

function getFiles(dir, exts) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.next') {
        results = results.concat(getFiles(full, exts));
      }
    } else if (exts.includes(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

const files = getFiles('src', ['.tsx', '.ts', '.json']);
const regex = /["']((\/assets|\/brand_logos)[^"'<>{}()\s]+)["']/g;
const missing = new Map();
const found = new Set();

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = regex.exec(content)) !== null) {
    let imgPath = match[1];
    // Clean query params or anchors if any
    imgPath = imgPath.split('?')[0].split('#')[0];
    const ext = path.extname(imgPath).toLowerCase();
    if (['.png', '.jpg', '.jpeg', '.svg', '.webp', '.gif', '.ico'].includes(ext)) {
      const localPath = path.join('public', imgPath);
      if (fs.existsSync(localPath)) {
        found.add(imgPath);
      } else {
        if (!missing.has(imgPath)) missing.set(imgPath, []);
        missing.get(imgPath).push(path.relative(process.cwd(), file));
      }
    }
  }
}

console.log('--- FOUND IMAGES COUNT: ' + found.size);
console.log('--- MISSING IMAGES COUNT: ' + missing.size);
for (const [img, refs] of missing.entries()) {
  console.log('MISSING:', img, '-> Used in:', refs.join(', '));
}
