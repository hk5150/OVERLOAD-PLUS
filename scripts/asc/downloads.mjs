// 公開中の4本(KURABELL・HEART HIIT・100マスクエスト・Karapal)の日次ダウンロード・課金・新着レビューを出す。読むだけ。
// 使い方: node scripts/asc/downloads.mjs [--days 7] [--json | --md]
//
// 毎朝のダウンロード報告を、ブラウザのサインイン(2段階認証で止まる)から API に移すために作った(2026-11-06)。
// 2026-12-25 に2本から4本へ広げ、課金と新着レビューも足した。アプリの並びと売上レポートの読み方は apps.mjs。
// - 数は「初回DL / 再DL / 課金」(7 系のアップデートは数えない)
// - 日次レポートは太平洋時間の1日ぶん。前日分が出るのは日本時間でおおむね翌日の昼〜夕方。
//   レポートが無い日のうち、2日たった日は0件と決めて 0 を入れる(レポート列は「なし(0)」)。
//   それより新しい日は「未公開」で、数は「-」のまま(まだ出ていないだけのことがある)
// - 新着レビューは本文つきのものだけ(星だけの評価は API に出てこない)。作成日時を太平洋時間の日付にそろえて並べる
import { has, opt } from "./client.mjs";
import { APPS, ymd, addDays, salesDay, reviewsByDate, reviewCell } from "./apps.mjs";

const DAYS = +opt("--days", 7);
const IDS = Object.keys(APPS);
const NAMES = IDS.map((id) => APPS[id].name);

const end = addDays(ymd(new Date()), -1);
const days = [];
for (let i = DAYS - 1; i >= 0; i--) {
  const date = addDays(end, -i);
  days.push({ date, ...(await salesDay(date)) });
}
const latest = [...days].reverse().find((d) => d.status === "ok")?.date || null;
const { byDate: reviews, errors: reviewErrors } = await reviewsByDate();

const LABEL = { ok: "あり", zero: "なし(0)", pending: "未公開", error: "取得失敗" };
const cell = (d, id) => (d.apps ? `${d.apps[id].firstDL} / ${d.apps[id].reDL} / ${d.apps[id].iap}` : "-");
const reviewOf = (d) => (reviewErrors.length ? `${reviewCell(reviews[d.date])}(一部取得失敗)` : reviewCell(reviews[d.date]));

if (has("--md")) {
  // 毎朝 06:00 の launchd(scripts/asc/downloads-morning.sh)が reports/downloads/latest.md に書き出す形(06:10 の定時タスクが Notion に写す)
  const now = new Date().toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });
  const lines = [
    "---", `date: ${ymd(new Date())}`, "tags: [appstore, downloads, kurabell, heart-hiit, masukeiquest, karapal]", "project: overload-plus", "related: [[kurabell-metrics]]", "---", "",
    `# アプリの日次ダウンロード(${NAMES.join("・")})`, "",
    `毎朝 06:00 に Mac の launchd が App Store Connect API(売上レポート・カスタマーレビュー)から書き直す。最終更新: ${now}`, "",
    `最新のデータ: **${latest || "なし"}**(太平洋時間の日付。朝の時点では2日前までのことが多い)。` +
      "数は「初回DL / 再DL / 課金」。レポートが「なし(0)」の日は2日たっても出ていないので0件と決めた日、「未公開」の日はまだ出ていないだけで数は「-」",
    "",
    `| 日付 | レポート | ${NAMES.join(" | ")} | 新着レビュー |`,
    `|---|---|${IDS.map(() => "--:").join("|")}|---|`,
    ...days.map((d) => `| ${d.date} | ${LABEL[d.status]} | ${IDS.map((id) => cell(d, id)).join(" | ")} | ${reviewOf(d)} |`),
    "",
  ];
  if (reviewErrors.length) lines.push(`レビューの取得に失敗したアプリ: ${reviewErrors.join(" / ")}`, "");
  console.log(lines.join("\n"));
} else if (has("--json")) {
  console.log(JSON.stringify({
    apps: APPS, latestDateWithData: latest, reviewErrors,
    days: days.map((d) => ({ ...d, reviews: reviews[d.date] || [] })),
  }, null, 2));
} else {
  console.log(`日次ダウンロード(初回DL / 再DL / 課金)。最新のデータ: ${latest || "なし"}(太平洋時間の日付)`);
  console.log(["日付", "レポート", ...NAMES, "新着レビュー"].join("\t"));
  for (const d of days) console.log([d.date, LABEL[d.status], ...IDS.map((id) => cell(d, id)), reviewOf(d)].join("\t"));
  console.log("「なし(0)」= 2日たってもレポートが無いので0件、「未公開」= まだ出ていない(数は「-」)");
  if (reviewErrors.length) console.log(`レビューの取得に失敗: ${reviewErrors.join(" / ")}`);
}
