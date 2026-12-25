// 3枚を書き出す: out/{ja,en}/01〜03.png(1320x2868)。8765 でリポジトリ直下を配信しておく
const { chromium } = require('playwright-core');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const ctx = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  const base = 'http://localhost:8765/marketing/appstore-drafts/v10-top3/';
  const names = { 1: '01-workout-log', 2: '02-progress-charts', 3: '03-today' };
  for (const lang of ['ja', 'en']) {
    fs.mkdirSync(`${__dirname}/out/${lang}`, { recursive: true });
    for (const n of [1, 2, 3]) {
      await p.goto(n === 1 ? `${base}compose-01-${lang}.html` : `${base}compose.html?lang=${lang}&n=${n}`);
      await p.waitForTimeout(800);
      await p.screenshot({ path: `${__dirname}/out/${lang}/${names[n]}.png` });
    }
  }
  // 4〜8枚目: v9 の 02 AIコーチ・03 Watch・06 休憩・07 履歴・08 フォーム(04 今日のメニューは 03 と重なるので外す。09 料金は載せない)
  const rest = [[2, 4, '04-ai-coach'], [3, 5, '05-apple-watch'], [6, 6, '06-rest-timer'], [7, 7, '07-history-calendar'], [8, 8, '08-form']];
  for (const lang of ['ja', 'en']) for (const [n, num, name] of rest) {
    await p.goto(`${base}compose-rest.html?lang=${lang}&n=${n}&num=${num}`);
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${__dirname}/out/${lang}/${name}.png` });
  }
  await browser.close();
  console.log('ok');
})();
