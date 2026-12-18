import fs from "node:fs";
import { describe, it, expect } from "vitest";
import { loadDomainModule } from "./helpers/loadDomain.js";

// 保存し忘れのお知らせ(src/domain/restNotifications.js、2026-12-18)
const load = (initialGlobals = {}) => loadDomainModule("src/domain/restNotifications.js", initialGlobals);
const TEXTS = { title: "終わりましたか？", body: "まだ保存されていません。" };
const NOW = 1_000_000;
const ID = 5200; // src/domain/restNotifications.js の SAVE_REMINDER_ID(公開していないので、予約の中身で確かめる)

function fakePlugin(delivered = []) {
  const calls = { order: [], schedule: [], cancel: [], removed: [], listeners: {}, unsubscribed: 0 };
  const LocalNotifications = {
    schedule: async (a) => { calls.order.push("schedule"); calls.schedule.push(a); },
    cancel: async (a) => { calls.order.push("cancel"); calls.cancel.push(a); },
    getDeliveredNotifications: async () => ({ notifications: delivered }),
    removeDeliveredNotifications: async (a) => { calls.removed.push(a); },
    addListener: async (name, fn) => { calls.listeners[name] = fn; return { remove() { calls.unsubscribed++; } }; },
  };
  return { calls, globals: { window: { Capacitor: { isNativePlatform: () => true, Plugins: { LocalNotifications } } } } };
}

describe("hasSavableSets(保存できるセットがあるか)", () => {
  const { hasSavableSets } = load();
  const one = (set) => [{ sets: [{ weight: "60", reps: "10", rir: "2", warmup: false, ...set }] }];
  it("回数と余力の入ったセットがあれば true(余力0も実施済み)", () => {
    expect(hasSavableSets(one({}))).toBe(true);
    expect(hasSavableSets(one({ rir: 0 }))).toBe(true);
    expect(hasSavableSets(one({ rir: "0" }))).toBe(true);
  });
  it("余力が未入力・回数が無い・ウォームアップだけなら false", () => {
    expect(hasSavableSets(one({ rir: "" }))).toBe(false);
    expect(hasSavableSets(one({ rir: null }))).toBe(false);
    expect(hasSavableSets(one({ reps: "" }))).toBe(false);
    expect(hasSavableSets(one({ reps: "0" }))).toBe(false);
    expect(hasSavableSets(one({ warmup: true }))).toBe(false);
    expect(hasSavableSets([])).toBe(false);
    expect(hasSavableSets(undefined)).toBe(false);
  });
});

describe("予約と取り消し", () => {
  it("最後の操作から30分後に1件。取り消さずに同じIDで置き換える", async () => {
    const { globals, calls } = fakePlugin();
    const m = load(globals);
    await m.scheduleSaveReminder(NOW, TEXTS);
    expect(calls.order).toEqual(["schedule"]);
    const [n] = calls.schedule[0].notifications;
    expect(calls.schedule[0].notifications).toHaveLength(1);
    expect(n).toMatchObject({ id: ID, ...TEXTS, sound: "default", extra: { idleMs: 30 * 60000 } });
    expect(n.schedule.at.getTime()).toBe(NOW + 30 * 60000);
  });
  it("取り消しは自分のIDだけ。休憩・トレーニング日のお知らせのIDと重ならない", async () => {
    const { globals, calls } = fakePlugin();
    const m = load(globals);
    await m.cancelSaveReminder();
    expect(calls.cancel[0].notifications.map((n) => n.id)).toEqual([ID]);
    await m.cancelRestNotifications();
    await m.cancelWorkoutReminders();
    const others = calls.cancel.slice(1).flatMap((c) => c.notifications.map((n) => n.id));
    expect(others).not.toContain(ID);
  });
  it("配信済みは自分のものだけ消す", async () => {
    const { globals, calls } = fakePlugin([{ id: 4201 }, { id: 5200 }, { id: 5100 }]);
    await load(globals).clearDeliveredSaveReminder();
    expect(calls.removed[0].notifications.map((n) => n.id)).toEqual([5200]);
  });
  it("Web版では何もしない", async () => {
    const m = load();
    await m.scheduleSaveReminder(NOW, TEXTS);
    await m.cancelSaveReminder();
    expect(() => m.onSaveReminderTap(() => {}).remove()).not.toThrow();
  });
});

describe("タップ", () => {
  it("このお知らせのタップだけを渡し、解除できる", async () => {
    const { globals, calls } = fakePlugin();
    let n = 0;
    const sub = load(globals).onSaveReminderTap(() => { n++; });
    await Promise.resolve();
    const fire = calls.listeners.localNotificationActionPerformed;
    fire({ actionId: "tap", notification: { id: 4201 } });
    fire({ actionId: "dismiss", notification: { id: 5200 } });
    expect(n).toBe(0);
    fire({ actionId: "tap", notification: { id: 5200 } });
    expect(n).toBe(1);
    await new Promise((r) => setTimeout(r, 0));
    sub.remove();
    expect(calls.unsubscribed).toBe(1);
  });
});

describe("ネイティブ側との一致", () => {
  const swift = fs.readFileSync("ios/App/App/RestTimer/RestTimerManager.swift", "utf-8");
  it("IDと、延ばす長さの受け渡しの名前がそろっている", () => {
    expect(swift).toContain(`static let id = "${ID}"`);
    expect(swift).toContain('extra["idleMs"]');
  });
  it("Watch から新しいセットの入力が届いたら延ばす(ワークアウトの知らせでは延ばさない)", () => {
    expect(fs.readFileSync("ios/App/App/Watch/WatchSessionManager.swift", "utf-8")).toContain("if isNew && Self.isSetOp(json) { SaveReminder.postpone() }");
  });
  it("Time Sensitive は休憩の通知だけ", () => {
    expect(swift.match(/interruptionLevel = /g)).toHaveLength(1);
  });
});
