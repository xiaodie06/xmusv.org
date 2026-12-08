// Regenerates favicon PNGs and the social-share (Open Graph) image from SVG/HTML.
// Usage: node scripts/make-images.mjs   (requires Playwright + Chromium; optional tool)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // set NODE_PATH=$(npm root -g) if installed globally
import { readFileSync } from 'node:fs';
const root = new URL('../public/', import.meta.url).pathname;
const fav = readFileSync(root + 'favicon.svg', 'utf8');
const pattern = readFileSync(root + 'images/pattern.svg', 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [size, out] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png'], [512, 'icon-512.png']]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0}svg{width:${size}px;height:${size}px;display:block}</style>${fav}`);
  await page.screenshot({ path: root + out, omitBackground: true });
}
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;width:1200px;height:630px;background:#123b60;color:#fff;font-family:Georgia,'Noto Serif CJK SC','Noto Serif SC',serif;position:relative;overflow:hidden}
.p{position:absolute;right:-40px;top:60px;width:760px;opacity:1}.p svg{width:100%;height:auto}
.c{position:absolute;left:80px;top:110px;right:300px}
.e{font-size:30px;letter-spacing:10px;color:#d9cba6;margin-bottom:26px}
h1{font-size:60px;line-height:1.15;margin:0 0 30px;font-weight:700}
.s{font-size:28px;font-style:italic;color:rgba(255,255,255,.88)}
.d{position:absolute;left:80px;bottom:56px;font-size:22px;letter-spacing:3px;color:rgba(255,255,255,.75);font-family:Arial,sans-serif}
.bar{position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(90deg,#9b2335 0 33%,#b59f6b 33% 66%,#1b4a74 66%)}
</style></head><body><div class="p">${pattern}</div><div class="c"><div class="e">厦门大学硅谷校友会</div>
<h1>Xiamen University Alumni Association of Silicon Valley</h1><div class="s">Connecting Alumni. Sharing Knowledge. Building Community.</div></div>
<div class="d">XMUSV.ORG · SAN FRANCISCO BAY AREA · NONPROFIT ORGANIZATION</div><div class="bar"></div></body></html>`);
await page.screenshot({ path: root + 'og-image.png' });
await browser.close();
console.log('images written');
