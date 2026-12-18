// カスタムプロダクトページ(通常のページとは別の入口)を、appstore/product-pages/pages.json から下書きで作る。
//   node scripts/asc/product-pages.mjs            # 今あるページと、これから作るもの(文字数・画像・検索語)を見るだけ
//   node scripts/asc/product-pages.mjs --apply    # 下書きを作る。審査には出さない
//   node scripts/asc/product-pages.mjs --apply --only apple-watch
//
// - 同じ名前のページがもうあれば触らない(直すときは App Store Connect の画面か、消してから作り直す)
// - 画像は上げ直さない。App Asset Library(これまで版に入れた画像の置き場)から、ファイル名と大きさが同じ承認済みのものを置く。
//   版の画像を入れる screenshots.mjs は旧方式(appScreenshotSets)のまま。Apple は API 4.5.1 でこれを非推奨にした
// - 検索語は「承認済みの最新版のキーワード欄」にある語しか割り当てられない。無い語は警告して飛ばす
// - 審査への提出はここに入れていない(docs/次の施策_2026-12.md の手順。北村さんの確認を取ってから)
import { readFileSync, statSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { api, all, APP_ID, APPLY, REPO, argv, checkLocks, dryNote, sleep } from "./client.mjs";

const only = argv.includes("--only") ? argv[argv.indexOf("--only") + 1] : null;
const conf = JSON.parse(readFileSync(path.join(REPO, "appstore/product-pages/pages.json"), "utf8"));
const base = conf.shots.replace(/^~/, homedir());
const SHOT_DIR = { ja: "ja", "en-US": "en" };
const GROUP = "IPHONE_DYNAMIC_ISLAND_LARGE_PROFILE"; // 6.9インチ(1320×2868)

const existing = await all(`/v1/apps/${APP_ID}/appCustomProductPages?limit=50`);
console.log(`今あるページ: ${existing.length}枚 ${existing.map(p => `${p.attributes.name}${p.attributes.visible ? "" : "(非表示)"}`).join(", ")}`);
const library = (await api(`/v1/apps/${APP_ID}/assetLibrary`)).data.id;
const images = await all(`/v1/appAssetLibraries/${library}/images?limit=200`);
const words = {};
const wordsOf = async (locale) => words[locale] ||= await all(`/v1/apps/${APP_ID}/searchKeywords?filter[locale]=${locale}&filter[platform]=IOS`);

const plan = [];
let bad = false;
for (const p of conf.pages) {
  if (only && p.key !== only) continue;
  if (existing.some(e => e.attributes.name === p.name)) { console.log(`\n= ${p.name}: もうあるので触らない`); continue; }
  console.log(`\n+ ${p.name}(${conf.deepLink})`);
  const locs = [];
  for (const [locale, l] of Object.entries(p.locales)) {
    const n = [...l.promotionalText].length;
    console.log(`  ${locale} プロモーションテキスト ${n}字${n > 170 ? " ← 170字を超えている" : ""}: ${l.promotionalText}`);
    if (n > 170) bad = true;
    const shots = l.screenshots.map(f => {
      const file = path.join(base, SHOT_DIR[locale] || locale, f);
      const size = existsSync(file) ? statSync(file).size : -1;
      const hit = images.find(i => i.attributes.fileName === f && i.attributes.fileSize === size && i.attributes.state === "APPROVED");
      if (!hit) { console.log(`  ${locale} ${f}: 承認済みの同じ画像がライブラリに無い`); bad = true; }
      return { f, id: hit?.id };
    });
    console.log(`  ${locale} 画像: ${shots.map(s => s.f).join(" → ")}`);
    const have = await wordsOf(locale);
    const keys = l.keywords.filter(k => have.some(w => w.id === k) || (console.log(`  ${locale} 「${k}」は今の版のキーワード欄に無いので割り当てない`), false));
    console.log(`  ${locale} 検索語: ${keys.join(", ") || "なし(専用の URL からだけ開く)"}`);
    locs.push({ locale, text: l.promotionalText, shots, keys });
  }
  plan.push({ name: p.name, locs });
}
if (bad) { console.error("\n上の問題を直してから実行する"); process.exit(1); }
if (!APPLY || !plan.length) { dryNote(); process.exit(0); }
checkLocks();

for (const p of plan) {
  const page = (await api("/v1/appCustomProductPages", { method: "POST", body: {
    data: { type: "appCustomProductPages", attributes: { name: p.name }, relationships: {
      app: { data: { type: "apps", id: APP_ID } },
      appCustomProductPageVersions: { data: [{ type: "appCustomProductPageVersions", id: "${v}" }] } } },
    included: [
      { type: "appCustomProductPageVersions", id: "${v}", attributes: { deepLink: conf.deepLink }, relationships: {
        appCustomProductPageLocalizations: { data: p.locs.map((_, i) => ({ type: "appCustomProductPageLocalizations", id: `\${l${i}}` })) } } },
      ...p.locs.map((l, i) => ({ type: "appCustomProductPageLocalizations", id: `\${l${i}}`, attributes: { locale: l.locale, promotionalText: l.text } })),
    ] } })).data;
  console.log(`作った: ${p.name} ${page.id}`);
  const [ver] = await all(`/v1/appCustomProductPages/${page.id}/appCustomProductPageVersions`);
  const made = await all(`/v1/appCustomProductPageVersions/${ver.id}/appCustomProductPageLocalizations`);
  for (const l of p.locs) {
    const loc = made.find(m => m.attributes.locale === l.locale);
    for (const s of l.shots) { // 置いた順に並ぶ。下の読み戻しで確かめる
      await api("/v1/appAssetLibraryPlacements", { method: "POST", body: { data: { type: "appAssetLibraryPlacements",
        attributes: { placementType: "APP_SCREENSHOT", placementGroup: GROUP }, relationships: {
          image: { data: { type: "appAssetLibraryImages", id: s.id } },
          appCustomProductPageLocalization: { data: { type: "appCustomProductPageLocalizations", id: loc.id } } } } } });
    }
    if (l.keys.length) await api(`/v1/appCustomProductPageLocalizations/${loc.id}/relationships/searchKeywords`, { method: "POST",
      body: { data: l.keys.map(id => ({ type: "appKeywords", id })) } });
    // 読み戻し。置いた画像が一覧に出るまで数秒かかる(2026-12-19 に、置いた直後は5枚中3枚しか出なかった)
    const want = l.shots.map(s => s.f).join();
    let names = [], same = false;
    for (let i = 0; i < 10 && !same; i++) {
      if (i) await sleep(3000);
      names = [];
      for (const set of await all(`/v1/appCustomProductPageLocalizations/${loc.id}/appScreenshotSets`)) {
        names.push(...(await all(`/v1/appScreenshotSets/${set.id}/appScreenshots?fields[appScreenshots]=fileName`)).map(x => x.attributes.fileName));
      }
      same = names.join() === want;
    }
    console.log(`  ${l.locale}: 文 ${loc.attributes.promotionalText === l.text ? "一致" : "違う"} / 画像 ${names.join(" → ")} ${same ? "(順番も一致)" : "← 順番か枚数が違う。画面で直す"}`);
  }
  console.log(`  状態 ${ver.attributes.state} / URL ${page.attributes.url}`);
}
