// App Store のカスタマーレビュー(評価と本文)を読む。返信も書ける。
//   node scripts/asc/reviews.mjs                 # 新しい順に20件(前回から増えたものに「新」)
//   node scripts/asc/reviews.mjs --json          # 日次ルーティン用。newReviews が前回から増えた分
//   node scripts/asc/reviews.mjs --all [--json]  # 公開中の4本(KURABELL・HEART HIIT・100マスクエスト・Karapal)。2026-12-25 に足した
//   node scripts/asc/reviews.mjs reply <レビューID> --text "返信" [--apply]   # 返信(北村さんの確認を取ってから)
// 前回までに見たレビューの ID は ~/Library/Caches/kurabell-asc/reviews-seen.json に残す。
// --all の「新」は別のファイル(reviews-seen-all.json)で数える。12時のルーティンが読む既定(KURABELL だけ)の「新」をずらさないため。
// 星だけの評価(本文なし)は API に出てこない。件数は App Store のページで見る。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { APPS, reviewsOf } from "./apps.mjs";
import { api, APP_ID, STATE_DIR, APPLY, has, opt, positional, checkLocks, dryNote } from "./client.mjs";

const SEEN_FILE = `${STATE_DIR}/reviews-seen.json`;
const [cmd, reviewId] = positional();

if (cmd === "reply") {
  const text = opt("--text");
  if (!reviewId || !text) { console.error('使い方: reply <レビューID> --text "返信"'); process.exit(1); }
  const r = (await api(`/v1/customerReviews/${reviewId}?include=response`));
  console.log(`★${r.data.attributes.rating} ${r.data.attributes.title}\n${r.data.attributes.body}\n\n→ 返信${r.included?.length ? "(今の返信を置き換える)" : ""}:\n${text}`);
  if (!APPLY) { dryNote(); process.exit(0); }
  checkLocks();
  // 返信は1件だけ持てる。あれば消してから書く
  for (const old of r.included || []) await api(`/v1/customerReviewResponses/${old.id}`, { method: "DELETE" });
  await api("/v1/customerReviewResponses", { method: "POST", body: { data: { type: "customerReviewResponses", attributes: { responseBody: text },
    relationships: { review: { data: { type: "customerReviews", id: reviewId } } } } } });
  console.log("返信した(公開されるまで少しかかる)");
  process.exit(0);
}

if (has("--all")) {
  const ALL_SEEN = `${STATE_DIR}/reviews-seen-all.json`;
  const seenAll = new Set(existsSync(ALL_SEEN) ? JSON.parse(readFileSync(ALL_SEEN, "utf8")) : []);
  const list = [];
  const errors = [];
  for (const id of Object.keys(APPS)) {
    try { list.push(...(await reviewsOf(id, 20))); } catch (e) { errors.push(String(e.message || e).split("\n")[0]); }
  }
  list.sort((a, b) => (a.createdDate < b.createdDate ? 1 : -1));
  for (const r of list) r.isNew = !seenAll.has(r.id);
  writeFileSync(ALL_SEEN, JSON.stringify([...new Set([...seenAll, ...list.map((r) => r.id)])]));
  if (has("--json")) {
    console.log(JSON.stringify({ total: list.length, errors, newReviews: list.filter((r) => r.isNew), reviews: list }, null, 2));
  } else {
    if (!list.length) console.log("本文つきのレビューはまだ無い");
    for (const r of list) {
      const date = new Date(r.createdDate).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
      console.log(`${r.isNew ? "新 " : "   "}${r.app} ★${r.rating} ${date} ${r.territory} ${r.reviewer}  id=${r.id}`);
      console.log(`     ${r.title}: ${String(r.body || "").replace(/\s+/g, " ").slice(0, 200)}`);
    }
    if (errors.length) console.log(`取得に失敗: ${errors.join(" / ")}`);
  }
  process.exit(0);
}

const res = await api(`/v1/apps/${APP_ID}/customerReviews?sort=-createdDate&limit=20&include=response`);
const responded = new Set((res.included || []).map(x => x.relationships?.review?.data?.id).filter(Boolean));
const seen = new Set(existsSync(SEEN_FILE) ? JSON.parse(readFileSync(SEEN_FILE, "utf8")) : []);
const rows = res.data.map(r => ({
  id: r.id, rating: r.attributes.rating, title: r.attributes.title, body: r.attributes.body,
  reviewer: r.attributes.reviewerNickname, territory: r.attributes.territory, createdDate: r.attributes.createdDate,
  responded: responded.has(r.id), isNew: !seen.has(r.id),
}));
writeFileSync(SEEN_FILE, JSON.stringify([...new Set([...seen, ...rows.map(r => r.id)])]));

if (has("--json")) {
  console.log(JSON.stringify({ total: rows.length, newReviews: rows.filter(r => r.isNew), reviews: rows }, null, 2));
} else if (rows.length === 0) {
  console.log("本文つきのレビューはまだ無い");
} else {
  for (const r of rows) {
    const date = new Date(r.createdDate).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
    console.log(`${r.isNew ? "新 " : "   "}★${r.rating} ${date} ${r.territory} ${r.reviewer}${r.responded ? "(返信済み)" : ""}  id=${r.id}`);
    console.log(`     ${r.title}: ${r.body.replace(/\s+/g, " ").slice(0, 200)}`);
  }
}
