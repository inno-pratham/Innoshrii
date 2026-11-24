const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px 24px; background: #031723; display: inline-flex; align-items: center; gap: 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  .cube { width: 44px; height: 38px; }
  .brand { display: flex; flex-direction: column; }
  .brand-name { font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: 1.5px; line-height: 1; }
  .brand-sub { font-size: 10px; font-weight: 700; color: #61aaff; letter-spacing: 1.5px; text-transform: uppercase; margin-top: 4px; }
</style>
</head>
<body>
  <img class="cube" src="file:///C:/innoshri/public/assets/logo-cube.svg" />
  <div class="brand">
    <div class="brand-name">INNOSHRI</div>
    <div class="brand-sub">ResilBiz-AI Enterprise</div>
  </div>
</body>
</html>`;

const htmlPath = path.join(__dirname, 'temp-logo.html');
const outPng = path.join(__dirname, '..', 'public', 'assets', 'innoshri-logo-email.png');

fs.writeFileSync(htmlPath, html, 'utf-8');

try {
  execSync(`"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe" --headless --disable-gpu --screenshot="${outPng}" --window-size=300,75 "file:///${htmlPath.replace(/\\\\/g, '/')}"`);
  console.log('Generated logo PNG successfully! Size:', fs.statSync(outPng).size);
} catch (err) {
  console.error('Error generating logo:', err.message);
} finally {
  if (fs.existsSync(htmlPath)) fs.unlinkSync(htmlPath);
}
