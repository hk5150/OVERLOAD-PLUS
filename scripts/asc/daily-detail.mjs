// 毎朝 Gmail に送る詳しい報告(公開中の4本)の本文をプレーンテキストで出す。読むだけ。
// 使い方: node scripts/asc/daily-detail.mjs [--days 14]
//
// 2026-11-06 北村さんの「もうちょっと詳細データ送れる?」から。ミューズ(Meta AI)が Gmail で読む前提なので、
// Markdown を使わず、表は「|」区切りの素の文字にする。
// 2026-12-25 に KURABELL・HEART HIIT の2本から、100マスクエスト・Karapal を足した4本に広げた(アプリの並びと読み方は apps.mjs)。
// - 売上レポート(4本): 初回DL・再DL・アップデート・課金、国別・端末別。太平洋時間の日付。
//   課金は親アプリの SKU で振り分ける(以前は全部 KURABELL に寄せていた)。2日たってもレポートが無い日は0件
// - 新着レビュー(4本): 本文つきのものだけ。作成日を太平洋時間の日付にそろえる
// - 分析レポート(KURABELL・HEART HIIT だけ): 表示・閲覧・初回DL・閲覧率・CVR、流入元別。依頼はアプリから API でたどる。
//   100マスクエスト・Karapal は分析レポートの依頼を出していない(依頼は書き込みになるので、このスクリプトでは作らない)
//   分析は数え方の閾値で少ない行が落ちるので、空でも0とは限らない
import { gunzipSync } from "node:zlib";
import { all, opt } from "./client.mjs";
import { APPS, ymd, addDays, parseTsv, get, blank, salesDay, reviewsByDate, reviewCell } from "./apps.mjs";

// 分析レポートを読むアプリ(依頼を出してあるもの)
const ANALYTICS = ["6816090624", "6821939071"];
const DAYS = +opt("--days", 14);
const pct = (a, b) => (b ? `${Math.round((a / b) * 1000) / 10}%` : "-");

// ---- 分析(KURABELL) ----
async function dailyRows(appId, reportName) {
  const instances = [];
  for (const req of await all(`/v1/apps/${appId}/analyticsReportRequests`)) {
    const reqId = req.id;
    const reports = await all(`/v1/analyticsReportRequests/${reqId}/reports?filter[name]=${encodeURIComponent(reportName)}`);
    for (const rep of reports) instances.push(...await all(`/v1/analyticsReports/${rep.id}/instances?filter[granularity]=DAILY&limit=200`));
  }
  instances.sort((a, b) => (a.attributes.processingDate < b.attributes.processingDate ? -1 : 1));
  const byDate = new Map();
  for (const inst of instances.slice(-(DAYS + 5))) {
    const rows = [];
    for (const seg of await all(`/v1/analyticsReportInstances/${inst.id}/segments`)) {
      const res = await get(seg.attributes.url, false);
      rows.push(...parseTsv(gunzipSync(Buffer.from(await res.arrayBuffer())).toString()));
    }
    const fresh = new Map();
    for (const r of rows) { const d = r.Date || inst.attributes.processingDate; if (!fresh.has(d)) fresh.set(d, []); fresh.get(d).push(r); }
    for (const [d, rs] of fresh) byDate.set(d, rs); // 同じ日は新しいインスタンスで上書き(kurabell-metrics.mjs と同じ数え方)
  }
  return byDate;
}

async function analytics(appId) {
  const eng = await dailyRows(appId, "App Store Discovery and Engagement Standard");
  const dl = await dailyRows(appId, "App Downloads Standard");
  const dates = [...new Set([...eng.keys(), ...dl.keys()])].sort();
  if (!dates.length) return null;
  const last = dates.at(-1);
  const start = addDays(last, -(DAYS - 1));
  const daily = {};
  const src = { view: {}, dl: {} };
  for (let d = start; d <= last; d = addDays(d, 1)) daily[d] = { imp: 0, view: 0, dl: 0 };
  for (const [d, rows] of eng) {
    if (d < start) continue;
    for (const r of rows) {
      const n = +r.Counts || 0;
      if (r.Event === "Impression") daily[d].imp += n;
      if (r.Event === "Page view") { daily[d].view += n; src.view[r["Source Type"]] = (src.view[r["Source Type"]] || 0) + n; }
    }
  }
  for (const [d, rows] of dl) {
    if (d < start) continue;
    for (const r of rows) {
      if (r["Download Type"] !== "First-time download") continue;
      const n = +r.Counts || 0;
      daily[d].dl += n;
      src.dl[r["Source Type"]] = (src.dl[r["Source Type"]] || 0) + n;
    }
  }
  return { start, last, daily, src };
}

// ---- 本文 ----
const IDS = Object.keys(APPS);
const end = addDays(ymd(new Date()), -1);
const sales = [];
for (let i = DAYS - 1; i >= 0; i--) { const d = addDays(end, -i); sales.push({ date: d, ...(await salesDay(d)) }); }
const latest = [...sales].reverse().find((s) => s.status === "ok")?.date || "なし";
const failed = sales.filter((s) => s.status === "error").map((s) => s.date);
const { byDate: reviews, errors: reviewErrors } = await reviewsByDate();

const L = [];
L.push(`App Store 日次レポート(${IDS.map((id) => APPS[id].name).join("・")}) 作成: ${new Date().toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })}`);
L.push(`売上レポートの最新の日: ${latest}(太平洋時間。朝の時点では2日前までのことが多い)`);
if (failed.length) L.push(`Apple 側のエラーで取れなかった日: ${failed.join(", ")}(翌日の報告で埋まる)`);
L.push("");

const sum = (id) => {
  const t = blank();
  for (const s of sales) {
    const o = s.apps?.[id];
    if (!o) continue;
    for (const k of ["firstDL", "reDL", "updates", "iap"]) t[k] += o[k] || 0;
    for (const f of ["country", "device", "proceeds"]) for (const [k, v] of Object.entries(o[f])) t[f][k] = (t[f][k] || 0) + v;
  }
  return t;
};
const top = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join("、") || "なし";

L.push(`■ 1. ダウンロードと課金(売上レポート、直近${DAYS}日)`);
for (const id of IDS) {
  const t = sum(id);
  const proceeds = Object.entries(t.proceeds).map(([c, v]) => `${Math.round(v * 100) / 100} ${c}`).join("、") || "0";
  L.push(`${APPS[id].name}: 初回DL ${t.firstDL} / 再DL ${t.reDL} / アップデート ${t.updates} / 課金 ${t.iap}件(収益 ${proceeds})`);
  L.push(`  国別(初回+再DL): ${top(t.country)}`);
  L.push(`  端末別(初回+再DL): ${top(t.device)}`);
}
L.push("");
L.push(`日付 | ${IDS.map((id) => `${APPS[id].name} 初回/再/更新/課金`).join(" | ")}`);
for (const s of sales) {
  const cell = (id) => (s.status === "error" ? "取得失敗" : !s.apps ? "-" : `${s.apps[id].firstDL}/${s.apps[id].reDL}/${s.apps[id].updates}/${s.apps[id].iap}`);
  L.push(`${s.date} | ${IDS.map(cell).join(" | ")}`);
}
L.push("2日たってもレポートが無い日は0件として0を入れた。「-」はまだレポートが出ていない日");
L.push("");

L.push(`■ 2. 新着レビュー(本文つき、直近${DAYS}日)`);
const recent = sales.flatMap((s) => (reviews[s.date] || []).map((r) => ({ ...r, date: s.date })));
if (!recent.length) L.push("なし");
for (const r of recent) L.push(`${r.date} ${r.app} ★${r.rating} ${r.territory}「${r.title}」${String(r.body || "").replace(/\s+/g, " ").slice(0, 120)}`);
if (reviewErrors.length) L.push(`取得に失敗したアプリ: ${reviewErrors.join(" / ")}`);
L.push(`日ごと: ${sales.filter((s) => reviews[s.date]?.length).map((s) => `${s.date} ${reviewCell(reviews[s.date])}`).join(" / ") || "なし"}`);
L.push("");

let n = 3;
for (const id of ANALYTICS) {
  const name = APPS[id].name;
  L.push(`■ ${n++}. ${name} の App Store 入口(分析レポート)`);
  try {
    const a = await analytics(id);
    if (!a) L.push("まだデータがありません(依頼から最初のデータまで1〜2日かかる)");
    else {
      let ti = 0, tv = 0, td = 0;
      L.push(`期間: ${a.start} 〜 ${a.last}`);
      L.push("日付 | 表示 | 閲覧 | 初回DL | 閲覧率 | CVR");
      for (const [d, v] of Object.entries(a.daily)) {
        ti += v.imp; tv += v.view; td += v.dl;
        L.push(`${d} | ${v.imp} | ${v.view} | ${v.dl} | ${pct(v.view, v.imp)} | ${pct(v.dl, v.view)}`);
      }
      L.push(`合計 | ${ti} | ${tv} | ${td} | ${pct(tv, ti)} | ${pct(td, tv)}`);
      L.push(`閲覧の流入元: ${top(a.src.view)}`);
      L.push(`初回DLの流入元: ${top(a.src.dl)}`);
    }
  } catch (e) {
    L.push(`取得に失敗: ${String(e.message || e).split("\n")[0].slice(0, 150)}`);
  }
  L.push("");
}
L.push("100マスクエスト・Karapal の分析レポートは依頼を出していないので載せていない");
L.push("閲覧率 = 閲覧 ÷ 表示、CVR = 初回DL ÷ 閲覧。分析レポートは少ない行が落ちることがあり、売上レポートとは日付が1日ずれることがある");

console.log(L.join("\n"));
