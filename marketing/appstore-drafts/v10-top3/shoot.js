// 次の版の先頭3枚(施策ボード P035)の素材を撮る。genSeed は .playwright-mcp/store-v7/shoot-ja.js と同じサンプル(PPL・36回分)
// 実行: node shoot.js(playwright-core を解決できる場所で。8765 でリポジトリ直下を配信しておく)
function genSeed(lang) {
const DAYS = {
  Push: [
    ["バーベルベンチプレス", "大胸筋", 62.5, 2.5, 10, false, 0, 40],
    ["インクラインダンベルプレス", "大胸筋", 20, 2, 12, true, 0, 0],
    ["ダンベルショルダープレス", "三角筋前部", 16, 2, 12, true, 0, 0],
    ["サイドレイズ", "三角筋中部", 8, 1, 15, true, 0, 0],
    ["トライセッププレスダウン", "上腕三頭筋", 25, 2.5, 12, false, 0, 0],
  ],
  Pull: [
    ["懸垂", "広背筋", 0, 2.5, 10, false, 1.0, 0],
    ["バーベルベントオーバーロウ", "広背筋", 55, 2.5, 10, false, 0, 0],
    ["ラットプルダウン", "広背筋", 50, 2.5, 12, false, 0, 0],
    ["フェイスプル", "三角筋後部", 15, 2.5, 15, false, 0, 0],
    ["バーベルカール", "上腕二頭筋", 25, 2.5, 12, false, 0, 0],
  ],
  Legs: [
    ["バーベルスクワット", "大腿四頭筋", 80, 2.5, 8, false, 0, 50],
    ["ルーマニアンデッドリフト", "ハムストリングス", 70, 2.5, 10, false, 0, 0],
    ["レッグプレス", "大腿四頭筋", 120, 10, 12, false, 0, 0],
    ["ライイングレッグカール", "ハムストリングス", 35, 2.5, 12, false, 0, 0],
    ["スタンディングカーフレイズ", "ふくらはぎ", 60, 5, 15, false, 0, 0],
  ],
};
const ORDER = ["Push", "Pull", "Legs"];
const BW = 70;

// ダブルプログレッション: 3セットとも上限回数に届いたら増量して下限から
function makeState(ex) {
  const [, , w, , hi] = ex;
  return { w, top: hi - 2 };
}
const state = {};
for (const d of ORDER) for (const ex of DAYS[d]) state[ex[0]] = makeState(ex);

// 撮る日に合わせて日付をずらす(最後の記録が数日前になるように。古い日付だと「13日前」のように見える)
const SHIFT = Math.round((Date.now() - new Date("2026-09-23T12:00:00+09:00").getTime()) / 86400000) * 86400000;
const start = new Date(new Date("2026-07-05T19:00:00+09:00").getTime() + SHIFT);
const workouts = [];
let day = 0;
let dayIdx = 0;
// 2日に1回、たまに3日空く。9/21(月)が最後
while (true) {
  const d = new Date(start.getTime() + day * 86400000);
  if (d > new Date(new Date("2026-09-21T23:00:00+09:00").getTime() + SHIFT)) break;
  const session = ORDER[dayIdx % 3];
  const exercises = [];
  let vol = 0;
  for (const ex of DAYS[session]) {
    const [name, muscle, , inc, hi, isDb, bwFactor, wu] = ex;
    const s = state[name];
    const sets = [];
    if (wu) sets.push({ weight: wu, reps: 10, rir: 3, warmup: true, assisted: false });
    const reps = [s.top, Math.max(s.top - 1, hi - 4), Math.max(s.top - 2, hi - 5)];
    const rirs = [2, 1, 1];
    for (let i = 0; i < 3; i++) sets.push({ weight: s.w, reps: reps[i], rir: rirs[i], warmup: false, assisted: false });
    const load = (bwFactor ? BW * bwFactor : 0) + s.w;
    for (const st of sets) if (!st.warmup) vol += (isDb ? 2 : 1) * load * st.reps;
    const e = { name, muscle, sets, isDb, rom: name.includes("カーフ") ? 0.3 : 1.0, bwFactor };
    exercises.push(e);
    // 次回へ進める
    if (s.top >= hi) { s.w = +(s.w + inc).toFixed(1); s.top = hi - 2; } else s.top += 1;
  }
  const dur = 55 + ((dayIdx * 7) % 20);
  const endAt = new Date(d.getTime() + dur * 60000);
  workouts.push({
    date: endAt.toISOString(), session, startAt: d.toISOString(), endAt: endAt.toISOString(),
    durationMin: dur, totalVolume: Math.round(vol), kcal: Math.round(dur * 6), exercises,
  });
  dayIdx++;
  day += dayIdx % 4 === 0 ? 3 : 2;
}

// 次回がPushになるように末尾を落とす(ヒーロー画像はベンチプレス)
while (workouts.length % 3 !== 0) workouts.pop();
dayIdx = workouts.length;
const split = {
  name: "Push / Pull / Legs",
  days: ORDER.map(n => ({ name: n, muscles: n === "Push" ? ["大胸筋", "三角筋前部", "三角筋中部", "上腕三頭筋"]
    : n === "Pull" ? ["広背筋", "三角筋後部", "上腕二頭筋"] : ["大腿四頭筋", "ハムストリングス", "臀部", "ふくらはぎ"],
    exercises: DAYS[n].map(e => e[0]) })),
  cursor: dayIdx % 3,
};
// 英語版はlb表示なので、lbで切りのいい重量(5lb刻み)に寄せたkg値にする
const LB = 0.45359237;
const toLbRound = (kg) => kg === 0 ? 0 : Math.round(kg / LB / 5) * 5 * LB;
const lbWorkouts = workouts.map(w => ({ ...w, exercises: w.exercises.map(e => ({ ...e,
  sets: e.sets.map(st => ({ ...st, weight: toLbRound(st.weight) })) })) }));
{
  const data = {
    workouts: lang === "en" ? lbWorkouts : workouts, split,
    profile: { bodyweight: BW, soundOn: true, defTargetReps: 10, defIncrement: 2.5, lang, unit: lang === "en" ? "lb" : "kg", aiService: "chatgpt" },
    recentNames: [], customExercises: [], exerciseNotes: {}, exerciseOverrides: {},
    lastBackupAt: new Date(new Date("2026-09-21T12:00:00.000Z").getTime() + SHIFT).toISOString(), guideSeen: true,
  };
  return JSON.stringify(data);
}
}

const { chromium } = require('playwright-core');
const OUT = __dirname + '/';
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  for (const LANG of ['ja', 'en']) {
    const ctx = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: LANG === 'ja' ? 'ja-JP' : 'en-US' });
    const p = await ctx.newPage();
    // 週の目標は決めた状態にする(初回の「週の目標を決めましょう」のカードを出さない)
    const seed = JSON.parse(genSeed(LANG)); seed.profile.weeklyGoal = 3; seed.profile.weeklyGoalAsked = true;
    await p.addInitScript((s) => { if (!sessionStorage.getItem('seeded')) { localStorage.clear(); localStorage.setItem('workout-log-v1', s); sessionStorage.setItem('seeded', '1'); } }, JSON.stringify(seed));
    const hide = () => p.evaluate(() => { [...document.querySelectorAll('*')].filter(e => e.children.length === 0 && /^v\d+$/.test(e.textContent.trim())).forEach(e => e.style.visibility = 'hidden'); document.activeElement && document.activeElement.blur(); });
    const shot = async (name) => { await hide(); await p.waitForTimeout(600); await p.screenshot({ path: OUT + LANG + '-' + name + '.png' }); };
    await p.goto('http://localhost:8765/index.html');
    await p.waitForTimeout(4500);
    // 年末だけ出る「2026年のまとめを見る」の1行は閉じる
    await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === '✕'); if (b) b.click(); });
    await p.waitForTimeout(500);
    await p.evaluate(() => window.scrollTo(0, 0));
    await shot('today');
    await p.getByText(LANG === 'ja' ? '履歴' : 'History', { exact: true }).last().click();
    await p.waitForTimeout(1500);
    // 「種目別の重量推移」のカードを画面の上に寄せる
    await p.evaluate((re) => { const r = new RegExp(re); const e = [...document.querySelectorAll('*')].find(e => [...e.childNodes].some(n => n.nodeType === 3 && r.test(n.textContent.trim()))); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 12); }, LANG === 'ja' ? '^種目別の重量推移' : '^Weight trend by exercise');
    await p.getByText(LANG === 'ja' ? '大胸筋' : 'Chest', { exact: true }).first().click(); await p.waitForTimeout(400);
    await p.getByText(LANG === 'ja' ? 'バーベルベンチプレス' : 'Barbell Bench Press', { exact: true }).first().click(); await p.waitForTimeout(800);
    await shot('charts');
    await p.evaluate(() => window.scrollTo(0, 0));
    await shot('history-top');
    await ctx.close();
  }
  await browser.close();
  console.log('ok');
})();
