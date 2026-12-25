// 毎朝の数字(downloads.mjs・daily-detail.mjs)と reviews.mjs --all が共通で使う、公開中のアプリと売上レポートの読み方。読むだけ。
//
// 2026-12-25、北村さんの依頼で KURABELL・HEART HIIT の2本から、公開中の4本に広げた。
// 売上レポートはチーム(ベンダー番号)単位で1本なので、同じキーで4本とも読める。
// - 初回DL = Product Type Identifier が 1 系(1・1F など)、再DL = 3 系、アップデート = 7 系
// - 課金 = IA 系(IA1 買い切り・IA9・IAY 自動更新など)。課金の行の Apple Identifier は課金アイテム自身の ID なので、
//   どのアプリの課金かは「Parent Identifier」(親アプリの SKU)で見分ける。SKU は App Store Connect の各アプリの SKU(2026-12-25 に API で確認)
// - 日次レポートは太平洋時間の1日ぶん。DL も課金も0件の日はレポート自体が無い(404)。
//   出るのは日本時間でおおむね翌日の昼〜夕方。**2日たっても無い日は0件と決めて0を入れる**(北村さんの依頼、2026-12-25)。
//   それより新しい日はまだ出ていないだけのことがあるので、空欄(「-」)のままにする
import { gunzipSync } from "node:zlib";
import { cfg, token } from "./client.mjs";

// 並びは報告・表の列の順
export const APPS = {
  "6816090624": { name: "KURABELL", sku: "kurabell-ios-001" },
  "6821939071": { name: "HEART HIIT", sku: "emberhiit" },
  "6830072874": { name: "100マスクエスト", sku: "masukeiquest" },
  "6830049856": { name: "Karapal", sku: "mikata" },
};
const BY_SKU = Object.fromEntries(Object.entries(APPS).map(([id, a]) => [a.sku, id]));

export const ymd = (d) => d.toISOString().slice(0, 10);
export const addDays = (s, n) => { const d = new Date(`${s}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return ymd(d); };
// 日本時間の今日(YYYY-MM-DD)
export const todayJst = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
// レポートが無いとき0と決めてよい日か(日本時間の今日から見て2日以上前)
export const settled = (date) => date <= addDays(todayJst(), -2);

export function parseTsv(text) {
  const lines = text.replace(/\r/g, "").trim().split("\n").filter(Boolean);
  const head = lines[0]?.split("\t") || [];
  return lines.slice(1).map((l) => Object.fromEntries(l.split("\t").map((v, i) => [head[i], v])));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Apple 側の 500 がときどき続けて出る(2026-11-06)。5xx は間をあけて4回まで取り直す
export async function get(url, auth = true) {
  let res;
  for (let i = 0; i < 4; i++) {
    res = await fetch(url, auth ? { headers: { Authorization: `Bearer ${token()}` } } : {});
    if (res.status < 500) return res;
    await sleep(4000 * (i + 1));
  }
  return res;
}

export const kind = (t) => (/^IA/.test(t) ? "iap" : t.startsWith("1") ? "firstDL" : t.startsWith("3") ? "reDL" : t.startsWith("7") ? "updates" : "other");
export const blank = () => ({ firstDL: 0, reDL: 0, updates: 0, iap: 0, proceeds: {}, country: {}, device: {} });

// 1日ぶんの売上レポートをアプリごとに数える。
// 戻り値: { status: "ok" | "zero" | "pending" | "error", apps, error }
//   ok = レポートあり / zero = 2日たっても無いので0 / pending = まだ出ていない(数は空欄) / error = 取れなかった
export async function salesDay(date) {
  const res = await get(`https://api.appstoreconnect.apple.com/v1/salesReports?filter[frequency]=DAILY&filter[reportType]=SALES&filter[reportSubType]=SUMMARY&filter[vendorNumber]=${cfg.vendorNumber}&filter[reportDate]=${date}`);
  const apps = Object.fromEntries(Object.keys(APPS).map((id) => [id, blank()]));
  if (res.status === 404) return settled(date) ? { status: "zero", apps } : { status: "pending", apps: null };
  if (!res.ok) return { status: "error", apps: null, error: `${res.status}` };
  for (const r of parseTsv(gunzipSync(Buffer.from(await res.arrayBuffer())).toString())) {
    const k = kind(r["Product Type Identifier"] || "");
    const id = k === "iap" ? BY_SKU[(r["Parent Identifier"] || "").trim()] : r["Apple Identifier"];
    const o = apps[id];
    if (!o) continue;
    const u = +r.Units || 0;
    o[k] = (o[k] || 0) + u;
    if (k === "firstDL" || k === "reDL") {
      o.country[r["Country Code"]] = (o.country[r["Country Code"]] || 0) + u;
      o.device[r.Device] = (o.device[r.Device] || 0) + u;
    }
    const p = (+r["Developer Proceeds"] || 0) * u;
    if (p) o.proceeds[r["Currency of Proceeds"]] = (o.proceeds[r["Currency of Proceeds"]] || 0) + p;
  }
  return { status: "ok", apps };
}

// 本文つきのカスタマーレビュー(星だけの評価は API に出てこない)。アプリごとに新しい順で limit 件
export async function reviewsOf(appId, limit = 50) {
  const res = await get(`https://api.appstoreconnect.apple.com/v1/apps/${appId}/customerReviews?sort=-createdDate&limit=${limit}`);
  if (!res.ok) throw new Error(`customerReviews ${APPS[appId]?.name || appId}: ${res.status}`);
  const j = await res.json();
  return (j.data || []).map((r) => ({
    id: r.id, app: APPS[appId]?.name || appId, rating: r.attributes.rating, title: r.attributes.title, body: r.attributes.body,
    reviewer: r.attributes.reviewerNickname, territory: r.attributes.territory, createdDate: r.attributes.createdDate,
    // 売上レポートの日付(太平洋時間)と並べるための日付
    datePT: new Date(new Date(r.attributes.createdDate).getTime() - 8 * 3600e3).toISOString().slice(0, 10),
  }));
}

// 4本のレビューを日付(太平洋時間)ごとにまとめる。{ "2026-12-23": [review, …] }。失敗したアプリは errors に
export async function reviewsByDate() {
  const byDate = {};
  const errors = [];
  for (const id of Object.keys(APPS)) {
    try {
      for (const r of await reviewsOf(id)) (byDate[r.datePT] ||= []).push(r);
    } catch (e) { errors.push(String(e.message || e).split("\n")[0]); }
  }
  return { byDate, errors };
}

// Notion の「新着レビュー」列に入れる短い文。無ければ「なし」
export const reviewCell = (list) => {
  if (!list?.length) return "なし";
  const by = {};
  for (const r of list) (by[r.app] ||= []).push(`★${r.rating}`);
  return Object.entries(by).map(([app, stars]) => `${app} ${stars.length}件(${stars.join(",")})`).join("、");
};
