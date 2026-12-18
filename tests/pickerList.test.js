import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

// 種目を選ぶ一覧(記録タブ・途中挿入・変更・履歴の追加)で、種目の一部しか見えなくなるのを防ぐ。
// 2026-12-19 の報告「カスタム追加したいときに種目が全部出てこない」の原因は2つ:
//   1. 枠のスクロール位置が絞り込みを変えても残り、「肩」に替えると末尾の5種目だけが見えた(枠も行5つ分ちょうど)
//   2. 途中挿入・変更は先頭60件、履歴の追加は先頭30件で打ち切っていた(「最近使った順」などで残りが出ない)
// npm test は画面を動かさないので、書き方だけを縛る。枠や一覧を足したときは、下の件数も直すこと。
const html = fs.readFileSync(path.resolve(import.meta.dirname, "../index.html"), "utf8");

describe("種目を選ぶ一覧", () => {
  it("候補を件数で打ち切らない", () => {
    expect(html).not.toMatch(/(pickerList|dayPickerList)\s*\.slice\(0,/);
    const lists = html.split(/\{allExercises\s*\n\s*\.filter\(/).slice(1).map(s => s.slice(0, s.indexOf(".map(e =>")));
    expect(lists.length).toBe(2); // 「変更」と、履歴の「種目を追加」
    for (const l of lists) expect(l).not.toContain(".slice(");
  });

  it("枠の中でスクロールする一覧は、絞り込みが変わったら先頭に戻る(key が付いている)", () => {
    const frames = html.split("\n").filter(l => /maxHeight: \d+, overflowY: "auto"/.test(l));
    expect(frames.length).toBe(3);
    for (const l of frames) expect(l).toMatch(/<div key=\{/);
  });

  it("途中挿入はその位置、一番下は insertAt に従う(null を渡すと末尾になってしまう)", () => {
    const calls = [...html.matchAll(/\{pickerResults\(([^)]*)\)\}/g)].map(m => m[1]).sort();
    expect(calls).toEqual(["exIdx + 1", "undefined"]);
  });
});
