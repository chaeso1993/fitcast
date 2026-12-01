// src/icon.svg로 PNG 아이콘 생성 (Playwright 필요)
const { chromium } = require("playwright"); const fs = require("fs");
(async () => {
  const svg = fs.readFileSync(__dirname + "/src/icon.svg", "utf8");
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [name, size] of [["icon-192", 192], ["icon-512", 512], ["apple-touch-icon", 180]]) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
    await p.screenshot({ path: `${__dirname}/public/icons/${name}.png`, omitBackground: false });
  }
  await b.close(); console.log("아이콘 생성 완료");
})();
