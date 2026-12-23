// 分割の Day の組み立て(改善要望 2・3a、docs/改善要望_2026-10.md)。
// index.htmlの#appsrcから<script src>で素のグローバルスクリプトとして読み込まれる
// (importやexportは使わない。ビルド不要の原則を維持するため)。

// 「おまかせで入れる」の部位ごとの優先順。上から取る。
// 種目名は index.html の EXERCISE_DB の正式名で持つこと(別名だと前回の記録と名前が一致しなくなる)。
// tests/dayPlan.test.js が、全部の名前が EXERCISE_DB にあり、部位も一致することを縛っている。
// キーの並びは、Day の中で先に取る部位の順(大きい部位から)。
// 脊柱起立筋・前腕・腹筋は北村さんの表に無く、こちらで1つずつ決めた。
const STARTER_PICKS = {
  "大胸筋": ["バーベルベンチプレス", "インクラインダンベルプレス", "ケーブルフライ"],
  "広背筋": ["ラットプルダウン", "ケーブルシーテッドロウ", "ワンハンドダンベルロウ"],
  "大腿四頭筋": ["バーベルスクワット", "レッグプレス", "レッグエクステンション"],
  "ハムストリングス": ["ルーマニアンデッドリフト"],
  "臀部": ["ヒップスラスト"],
  "内転筋": ["ヒップアダクション"],
  "脊柱起立筋": ["デッドリフト"],
  "僧帽筋": ["ダンベルシュラッグ"],
  "三角筋前部": ["ダンベルショルダープレス"],
  "三角筋中部": ["サイドレイズ"],
  "三角筋後部": ["フェイスプル"],
  "上腕二頭筋": ["ダンベルカール"],
  "上腕三頭筋": ["トライセッププレスダウン"],
  "ふくらはぎ": ["スタンディングカーフレイズ"],
  "前腕": ["リストカール"],
  "腹筋": ["クランチ"],
};
const STARTER_FULL_BODY = ["バーベルスクワット", "バーベルベンチプレス", "デッドリフト", "ラットプルダウン", "ダンベルショルダープレス"];
const STARTER_MAX = 5;

// Day の部位から、登録する種目を最大5つ選ぶ。部位を順番に1つずつ回して取るので、
// 部位が少ない Day ほど1部位から多く取る(胸だけの Day は胸の3種目、胸・肩・三頭の Day は各1つ+胸の2つ目)。
function starterPicks(muscles) {
  const ms = muscles || [];
  if (ms.includes("全身")) return STARTER_FULL_BODY.slice();
  const order = Object.keys(STARTER_PICKS);
  const lists = ms.filter(m => STARTER_PICKS[m]).sort((a, b) => order.indexOf(a) - order.indexOf(b)).map(m => STARTER_PICKS[m]);
  const out = [];
  for (let r = 0; out.length < STARTER_MAX; r++) {
    const row = lists.filter(l => r < l.length).map(l => l[r]);
    if (row.length === 0) break;
    for (const n of row) if (out.length < STARTER_MAX && !out.includes(n)) out.push(n);
  }
  return out;
}

// 部位から付ける Day 名(「胸・肩」)。保存は常に日本語で、英語の画面では dayName が
// 「・」で区切って1語ずつ訳す(Chest & Shoulders)。言語を切り替えても名前が混ざらないように。
const DAY_GROUP_OF = {
  "大胸筋": "胸",
  "広背筋": "背中", "僧帽筋": "背中", "脊柱起立筋": "背中",
  "三角筋前部": "肩", "三角筋中部": "肩", "三角筋後部": "肩",
  "上腕二頭筋": "腕", "上腕三頭筋": "腕", "前腕": "腕",
  "大腿四頭筋": "脚", "ハムストリングス": "脚", "臀部": "脚", "内転筋": "脚", "ふくらはぎ": "脚",
  "腹筋": "腹",
  "全身": "全身",
};
const DAY_GROUP_ORDER = ["全身", "胸", "背中", "肩", "腕", "脚", "腹"];

// 部位を選ぶ画面で見せる「まとまり」(UI レビュー 2026-11 の3、docs/UIレビュー_2026-11.md)。
// 解剖学名の17部位を1段に並べていたのを、初めての人が考える単位(胸・背中・肩…)にまとめて見せる。
// **表示のまとめ方だけ**で、保存する部位名(index.html の MUSCLES)は変えない。
// Day 名の DAY_GROUP_OF とほぼ同じだが、お尻(臀部)だけ脚から分けて見せる(お尻を目的に来る人が多いため)。
// Day 名は今までどおり DAY_GROUP_OF で付ける(臀部は「脚」)。
// tests/dayPlan.test.js が、全部の部位がちょうど1回ずつ入っていることを縛っている。
const MUSCLE_GROUPS = [
  { id: "chest",     muscles: ["大胸筋"] },
  { id: "back",      muscles: ["広背筋", "僧帽筋", "脊柱起立筋"] },
  { id: "shoulders", muscles: ["三角筋前部", "三角筋中部", "三角筋後部"] },
  { id: "arms",      muscles: ["上腕二頭筋", "上腕三頭筋", "前腕"] },
  { id: "legs",      muscles: ["大腿四頭筋", "ハムストリングス", "内転筋", "ふくらはぎ"] },
  { id: "glutes",    muscles: ["臀部"] },
  { id: "abs",       muscles: ["腹筋"] },
  { id: "full",      muscles: ["全身"] },
];
// その部位が入っているまとまり。MUSCLES に無い部位(改名前の「胸」のまま残ったカスタム種目など)は null
function groupOfMuscle(muscle) {
  return MUSCLE_GROUPS.find(g => g.muscles.includes(muscle)) || null;
}
// まとまりを押したときの Day の部位。全部入っていれば外し、そうでなければ足りない分を足す
function toggleMuscleGroup(muscles, group) {
  const cur = muscles || [];
  const all = group.muscles.every(m => cur.includes(m));
  return all ? cur.filter(m => !group.muscles.includes(m)) : [...cur, ...group.muscles.filter(m => !cur.includes(m))];
}
function autoDayName(muscles) {
  const groups = [...new Set((muscles || []).map(m => DAY_GROUP_OF[m]).filter(Boolean))];
  if (groups.includes("全身")) return "全身";
  return groups.sort((a, b) => DAY_GROUP_ORDER.indexOf(a) - DAY_GROUP_ORDER.indexOf(b)).join("・");
}

// 部位の表示名のうち、Day 名にまだ出ていないもの。「肩」の Day なら「腕・脚・お尻」だけを返す。
// 英字の名前は単語ごとに比べ("Charms day" に "Arms" があるとはみなさない)、単数・複数の違いは見ない("Leg day" と "Legs")。
// 日本語は「お」を外して比べる(自動で付く Day 名は「腹」、表示名は「お腹」)
function labelsNotInName(name, labels) {
  const n = String(name || "").toLowerCase().replace(/-/g, " ");
  return (labels || []).filter(label => {
    const l = String(label).toLowerCase();
    if (!l) return false;
    return /^[a-z ]+$/.test(l) ? !new RegExp(`(^|[^a-z])${l.replace(/s$/, "")}s?($|[^a-z])`).test(n) : !n.includes(l.replace(/^お/, ""));
  });
}

// 部位を変えたときの Day 名。まだ手で名前を付けていない(既定の「Day 3」か、前の部位から
// 自動で付けた名前のまま)ときだけ付け直す。手で付けた名前(「Push」など)は触らない。
// opts.locked: その名前の記録がすでにある。Day 名は記録の session に入っていて、前回の同じ Day・
//   同じ Day の平均・今日のメニューを名前で引いている。変えるとつながりが切れるので、記録がある Day は変えない
//   (5分割のプリセットの「脚」は autoDayName と同じ形なので、これが無いと腹筋を足しただけで「脚・腹」になった。reviewer 指摘)
// opts.taken: ほかの Day の名前。同じ名前が2つあると記録が混ざるので、重なったら「胸・肩 2」のように番号を付ける
function nextDayName(day, nextMuscles, index, opts) {
  const o = opts || {};
  if (o.locked) return day.name;
  const auto = autoDayName(day.muscles);
  const base = day.name.replace(/ \d+$/, "");
  const untouched = /^Day \d+$/.test(day.name) || (auto !== "" && base === auto);
  if (!untouched) return day.name;
  const next = autoDayName(nextMuscles);
  return next ? uniqueDayName(next, o.taken) : uniqueDayName(`Day ${index + 1}`, o.taken, true);
}

// taken に無い名前にする。isDayN なら「Day N」の N を進め、そうでなければ「 2」「 3」を付ける
function uniqueDayName(name, taken, isDayN) {
  const t = taken || [];
  if (!t.includes(name)) return name;
  if (isDayN) {
    let n = parseInt(name.slice(4), 10);
    while (t.includes(`Day ${n}`)) n++;
    return `Day ${n}`;
  }
  let k = 2;
  while (t.includes(`${name} ${k}`)) k++;
  return `${name} ${k}`;
}

// 保存した後の「今日」の Day(2026-10-11、北村さん)。以前は並び順の次(cursor + 1)に進むだけで、
// Day を飛ばしたり「今日はこれ」で選んだりした後も順番どおりに進み、放っておかれた Day が後回しになった。
// 最後にやってから一番時間がたっている Day を返す。一度もやっていない Day は最優先。
// 同じなら fromIdx の次から並び順に見て先に来るもの(全部未実施の新しい分割では、今までのローテーションと同じ動き)。
// opts.includeFrom: 画面を開いた時点で「今日」を合わせるとき(index.html の useEffect)は、今日の Day も候補に入れ、
// 同じなら今日の Day を優先する(合っていれば動かさない)。保存のときは既定で外す:
// 今日の Day(fromIdx)は、Day が2つ以上あれば候補から外す。時刻が未来の記録(時計の進んだ端末のバックアップ・端末の時刻を戻した等)が
// ほかの Day にあると、今保存した Day の方が「古い」と判定されて同じ Day が居座るため(reviewer 指摘)。
// 記録の Day 名(保存時の Day の name)で引くので、Day 名を変えると前の記録とはつながらない
function stalestDayIndex(days, workouts, fromIdx, opts) {
  const n = (days || []).length;
  if (n === 0) return 0;
  // 時刻が未来の記録(時計の進んだ端末のバックアップ・端末の時刻を戻した等)は、未来でない記録のうち一番新しい時刻として扱う。
  // そのままだと、今保存した Day の方が「古い」と判定され、開いた時点の判定(includeFrom)で同じ Day に戻り続ける(reviewer 指摘)
  const now = opts && opts.now != null ? opts.now : Date.now();
  const times = [];
  for (const w of workouts || []) {
    if (!w || w.session == null) continue;
    const t = Date.parse(w.date);
    if (!Number.isNaN(t)) times.push([w.session, t]);
  }
  let cap = -Infinity;
  for (const [, t] of times) if (t <= now && t > cap) cap = t;
  if (cap === -Infinity) cap = now;
  const last = new Map();
  for (const [name, raw] of times) {
    const t = Math.min(raw, cap);
    if (!last.has(name) || t > last.get(name)) last.set(name, t);
  }
  const start = ((Number(fromIdx) || 0) % n + n) % n;
  let best = -1, bestT = Infinity;
  // k = 0 が今日の Day。外すときは 1 から(Day が1つだけなら外しようがないので 0 から)
  const first = (opts && opts.includeFrom) || n === 1 ? 0 : 1;
  for (let k = first; k < n; k++) {
    const i = (start + k) % n;
    const t = last.has(days[i].name) ? last.get(days[i].name) : -Infinity;
    if (t < bestT) { best = i; bestT = t; }
  }
  return best;
}

// 今日のメニューに出す種目名(2026-10-20、北村さん「今回行う種目が多すぎる。前回行ったメニューをそのまま表示して」)。
// 前回の同じ Day の記録があれば、その種目だけを出す。登録(registered)は記録中に足すたびに増え、
// 今日やらなかった種目も残るので、登録を足すと前回より多く出た(2026-10-05 からの「登録 + 前回」の並べ方)。
// 並びは前回の順。ただし登録にもある種目どうしは登録の順に入れ替える(分割タブの ▲▼ が次回に効くように。
// 保存のときの登録の並べ替え(index.html の saveWorkout)と同じ「占めていた位置に入れ直す」形)。
// 前回の記録が無い Day は登録の順。どちらも無ければ null(呼び出し側で部位一致の履歴から組む)。
function dayMenuNames(registered, lastNames) {
  const last = [...new Set(lastNames || [])];
  const reg = registered || [];
  if (last.length) {
    const inReg = reg.filter(n => last.includes(n));
    let k = 0;
    return last.map(n => reg.includes(n) ? inReg[k++] : n);
  }
  return reg.length ? reg.slice() : null;
}

// 内転筋(2026-10 に部位を追加)を、保存済みの分割の脚の Day に1回だけ足す。
// 足さないと、脚の Day でアダクションを入れたときに「今日の部位外」のバッジが出る。
// adductorV1 は「もう足した」の印。これが無いと、利用者が外した後も読み込みのたびに足し直してしまう。
// 新しく作る分割(プリセット・カスタム)には最初から印を付けて、ここを通らないようにしている(index.html)。
function addAdductorDays(sp) {
  if (!sp || sp.adductorV1) return sp;
  return {
    ...sp, adductorV1: true,
    days: (sp.days || []).map(d => {
      const ms = d.muscles || [];
      const legDay = !ms.includes("全身") && (ms.includes("大腿四頭筋") || ms.includes("臀部"));
      return legDay && !ms.includes("内転筋") ? { ...d, muscles: [...ms, "内転筋"] } : d;
    }),
  };
}

// 履歴のカレンダー用。日付ごとに、その日に記録した分割の Day 名を記録の時刻の順に並べて返す
// (キーは index.html と同じ `年-月(0始まり)-日`)。同じ日に肩と脚を別々に記録したとき、
// 以前は最初の1つだけを出していた(2026-12-23 北村さん「2部位やった時は2部位表示する」)。
// 同じ名前は1回だけ。名前の無い記録(分割なしで記録した日)は、その日に名前のある記録が
// 1つも無いときだけ空の配列として残る(カレンダーでは点で示す)。
function sessionsByDay(workouts) {
  const out = new Map();
  // 保存の配列は時刻の順とは限らない(Watch から後で届いた記録、バックアップの復元)ので、時刻で並べてから数える
  [...(workouts || [])].sort((a, b) => new Date(a.date) - new Date(b.date)).forEach(w => {
    const d = new Date(w.date);
    if (isNaN(d)) return;
    const k = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const names = out.get(k) || [];
    const name = (w.session || "").trim();
    if (name && !names.includes(name)) names.push(name);
    out.set(k, names);
  });
  return out;
}

globalThis.STARTER_PICKS = STARTER_PICKS;
globalThis.STARTER_FULL_BODY = STARTER_FULL_BODY;
globalThis.STARTER_MAX = STARTER_MAX;
globalThis.starterPicks = starterPicks;
globalThis.DAY_GROUP_OF = DAY_GROUP_OF;
globalThis.MUSCLE_GROUPS = MUSCLE_GROUPS;
globalThis.groupOfMuscle = groupOfMuscle;
globalThis.toggleMuscleGroup = toggleMuscleGroup;
globalThis.autoDayName = autoDayName;
globalThis.labelsNotInName = labelsNotInName;
globalThis.nextDayName = nextDayName;
globalThis.uniqueDayName = uniqueDayName;
globalThis.stalestDayIndex = stalestDayIndex;
globalThis.addAdductorDays = addAdductorDays;
globalThis.dayMenuNames = dayMenuNames;
globalThis.sessionsByDay = sessionsByDay;
