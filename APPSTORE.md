# App Store Connect 掲載情報(ドラフト)

このファイルはApp Store Connectでアプリを登録する際に、そのままコピー&ペーストするための下書きです。実際の入力はApp Store Connect(https://appstoreconnect.apple.com)の管理画面で行います。

## 掲載方針(2026-09-23 改訂)

- **売りは2つだけに絞る。**「前回の自分がセットごとに見える」と「サブスクなしの買い切り」。
  競合(Strong・Hevy等)はサブスク主体なので、買い切りはそれだけで購入理由になる
- **否定形から書き出さない。** 旧版は「次の重量を自動で決めません」「広告なし」から始まっていて守りに見えた。
  冒頭は得られるものを書き、「〜なし」の列挙は後ろにまとめる
- **課金条件は説明文の冒頭3行に入れる**(「続きを読む」の前に見える範囲)。Guideline 3.1.1 の開示要件も兼ねる
- **価格は書かない。** App内課金の価格はストアが自動で表示する。説明文に書くと価格改定のたびに審査が要る
- **「Apple Watch対応」は 1.1 から書く。** 1.0 には Watch アプリが無く(ロック中の通知が転送されるだけ)、
  書くと Guideline 2.3(メタデータの正確性)に触れるので書かなかった。1.1 で Watch アプリが入る。
  1.1 で差し替える文面は末尾の「1.1(Apple Watch 版)の掲載情報」

## 基本情報

| 項目 | 値 |
|---|---|
| アプリ名・日本語 (30文字以内) | `KURABELL｜筋トレ記録・前回比較` (19文字) |
| **次の版で変える日本語名** | `KURABELL｜伸びが見える筋トレ記録`(19文字。2026-10-10 北村さんが決定。1.4 は審査中で App Info がロックされているため、1.4 公開後の次の版で入れる。「前回比較」が名前から外れるので、キーワード欄に足すか検討する) |
| サブタイトル・日本語 (30文字以内) | `ジムで前回超え。サブスクなし` (14文字) |
| ホーム画面の表示名 | `KURABELL`(`Info.plist` の `CFBundleDisplayName`。掲載名とは別フィールドなので変更不要) |
| プライマリカテゴリ | ヘルスケア/フィットネス(Health & Fitness) |
| セカンダリカテゴリ(任意) | スポーツ(Sports) |
| 価格 | **無料**(App本体)。フル解除は非消耗型App内課金(後述) |
| Copyright | © 2026 (ご自身の氏名または個人事業の名称を入れてください) |
| サポートURL | `https://hk5150.github.io/OVERLOAD-PLUS/support.html` (GitHub Pagesを有効化後にアクセス可能。mailtoはApp Store Connectのサポート URL欄には使えないため、support.html内の問い合わせリンクとして残している) |
| マーケティングURL(任意) | GitHub PagesのURL(公開している場合) |
| プライバシーポリシーURL | `https://hk5150.github.io/OVERLOAD-PLUS/privacy.html` (GitHub Pagesを有効化後にアクセス可能) |
| 対応言語 | 日本語・英語。App Store Connectで **English (U.S.)** のローカライズを追加する(文面は後述の「英語ローカライズ」節) |

アプリ名を日本語ローカライズだけ変えるのは、アプリ名が検索で最も重く効く欄のため。
英語名のままだと「筋トレ記録」で検索されたときに不利になる。英語ローカライズは `KURABELL Workout Log` のまま。

## キーワード (100文字以内、カンマ区切り)

アプリ名・サブタイトルに入っている語(筋トレ記録・前回比較・ジム・サブスク)はキーワード欄に入れても重複になるので外している。

```
筋トレ,ベンチプレス,スクワット,漸進性過負荷,RIR,1RM,自己ベスト,買い切り,オフライン,休憩タイマー,ワークアウト,トレーニング日記
```

## プロモーションテキスト (170文字以内、審査不要で更新可能)

```
前回の重量・回数・余力が、セットごとに横に並ぶ筋トレ記録。最初の10回は全機能無料、あとは一度の購入でずっと使えます。サブスクなし・広告なし・アカウント登録なし。記録は端末内だけに保存され、電波のないジムでも動きます。
```

## 概要(Description、4000文字以内)

```
前回の重量・回数・余力が、セットごとに横に並ぶ。
思い出す手間はゼロ。「今日は前回を超える」ことだけに集中できる筋トレ記録アプリです。

最初の10回の記録まで、すべての機能を無料で使えます。
気に入ったら一度の購入でずっと使えます。サブスクリプションはありません。

■ 前回の自分と、セットごとに勝負
ベンチプレスの2セット目を入力するとき、その横には前回の2セット目「70×9 RIR1」が出ています。重量・回数・余力(RIR=あと何回できたか)を前回と並べて比べられるので、今日どこで上乗せするかがその場で決まります。推定1RMが自己ベストを超えると、その場で緑の印と「1RM更新」のバッジでお知らせ。

■ 今日やることは、もう並んでいる
全身・上下・Push/Pull/Legs・5分割・カスタムから分割を選ぶと、ローテーションに合わせて「今日のメニュー」を前回の記録から用意します。ジムに着いたらタップ1回で記録開始。同じ重量が3回続いたら「そろそろ上げどき」とお知らせします。次の重量を決めるのは、アプリではなくあなたです。

■ スマホを置いても、休憩時間がわかる
セットを記録すると休憩タイマーが自動で始まり、1分ごとに通知でお知らせ。ロック中でも届くので、画面を見ずに次のセットへ。

■ 伸びが、線で見える
・推定1RMと最大重量の推移(種目別)
・総ボリュームの推移(全体・週別・部位別)
・直近7日間の部位別セット数とボリューム
・カレンダーで、どの日にどの分割をやったか振り返り

■ ヘルスケアと連携
設定でオンにすると、保存したワークアウトをヘルスケアに記録し、体重をヘルスケアと同期します。体重計アプリで量った体重が、懸垂やディップスなど自重種目の計算にそのまま使われます。

■ 記録をそのままAIに相談
「AI相談」を押すと、記録と相談文がクリップボードにコピーされ、設定で選んだAIチャットが開きます。貼り付けて送るだけ。記録がアプリから自動で送信されることはありません。

■ その他
・約95種目を内蔵、カスタム種目も追加可能
・ダンベル種目は片手の重量で記録、自重種目は体重を加味して計算
・ウォームアップ・補助ありセットを区別
・kg / lb 切り替え、日本語 / 英語 切り替え
・JSONでバックアップと復元、CSV書き出し

■ 料金
・最初の10回の記録まで、すべての機能を無料で使えます
・11回目の記録を保存するには、フル解除(買い切りのApp内課金)が必要です
・それまでの記録・グラフ・バックアップは、購入しなくてもいつでも見られます
・月額・年額の課金はありません
・機種変更や再インストール時は「購入を復元」で元に戻せます

■ 安心して使える理由
・アカウント登録なし
・広告なし
・トラッキングなし
・記録は端末の中だけに保存
・記録・グラフ・バックアップはすべてオフラインで動作(電波の悪いジムでも使えます)
種目のフォームをYouTubeで調べる機能と、AI相談でチャットを開く機能を使ったときだけ外部ブラウザが開きます。どちらもアプリから記録を送信することはありません。
```

---

# 英語(English (U.S.))ローカライズ

App Store Connect の「App情報」→ 言語を追加 で **English (U.S.)** を足し、以下を入力する。
プライバシーポリシーURLとサポートURLは日本語版と同じで構わない
(1つのURLが端末の言語に応じて日英を出し分けるため。`privacy.html` / `support.html` を参照)。

| 項目 | 値 |
|---|---|
| App名 (30文字以内) | `KURABELL Workout Log` |
| サブタイトル (30文字以内) | `Beat your last session` (22文字) |

## キーワード (100文字以内、カンマ区切り)

アプリ名に含まれる語(workout, log)はキーワードに入れても重複になるため外している。

```
gym,lifting,strength,training,tracker,rir,1rm,progressive overload,barbell,offline,rest timer
```

## プロモーションテキスト (170文字以内、審査不要で更新可能)

```
Your last weight, reps and RIR sit on every set row, so beating last time is the only thing to think about. First 10 workouts free, then one purchase. No subscription.
```

## 概要(Description)

```
Your last weight, reps and RIR — right there on every set row.
Nothing to remember. Just beat last time.

Your first 10 workouts are free, with every feature included.
Like it? Unlock the full app with a single purchase. No subscription.

■ Beat your last session, set by set
When you log your second set of bench, your last second set — "155×9 RIR1" — is sitting right next to it. Weight, reps and RIR (reps in reserve) side by side, so you know exactly where to push today. Beat your best estimated 1RM and it lights up green with a "1RM" badge, right on the set.

■ Today's plan is already waiting
Pick a split — full body, upper/lower, push/pull/legs, 5-day or your own — and each day's menu is built from your last session of that day. One tap at the gym and you're logging. Stuck at the same weight three sessions running? You'll get a nudge. The next weight is still your call, not the app's.

■ Put the phone down. We'll keep time.
The rest timer starts when you log a set and sends a notification every minute, even with the phone locked.

■ Watch your numbers climb
・Estimated 1RM and top weight per exercise
・Total volume over time — overall, weekly and by muscle
・Sets and volume per muscle for the last 7 days
・A calendar showing which split you trained on each day

■ Works with Apple Health
Turn it on in Settings to save your workouts to Apple Health and keep your body weight in sync. The weight from your smart scale goes straight into bodyweight lifts like pull-ups and dips.

■ Ask AI about your training
Tap "Ask AI" and your log is copied to the clipboard along with a prompt, then the AI chat you picked in Settings opens. Paste and send. The app never sends your log anywhere on its own.

■ And more
・About 95 built-in exercises, plus your own
・Dumbbell lifts logged per hand; bodyweight lifts include your bodyweight
・Warm-up and assisted sets kept apart
・kg or lb, English or Japanese
・JSON backup and restore, CSV export

■ Pricing
・Your first 10 workouts are free, with every feature
・Saving your 11th workout requires the one-time full unlock (in-app purchase)
・Everything you logged before that — history, charts, backups — stays available without buying
・No monthly or yearly fees
・New phone or reinstall? Use "Restore Purchases"

■ Built to stay out of your way
・No account
・No ads
・No tracking
・Your records stay on your device
・Logging, charts and backups all work offline — no signal at the gym, no problem
The app only opens your browser when you choose to look up an exercise on YouTube or open an AI chat. Neither sends your records anywhere.
```

## App Review用の申し送り事項(英語)

```
This app requires no account. Logging, totals, charts and backups run entirely on local device storage, with no communication to any server. No test credentials are needed.

In-app purchase: the app is free for the first 10 saved workouts. Saving the 11th workout shows a paywall offering a one-time non-consumable unlock (com.hajime5150.kurabellplus.unlock). Previously saved workouts, charts and backups remain accessible without purchasing. "Restore Purchases" is available in the Settings tab.

Each exercise card has a "Form" button (in its row of actions) that optionally opens the system browser to YouTube search results, passing only the exercise name. The "Ask AI" button copies the user's log to the clipboard and opens the AI chat site selected in Settings; nothing is placed in the URL and nothing is transmitted by the app itself. Unless the reviewer taps one of these buttons, the app makes no network requests (apart from StoreKit).

HealthKit: off by default. When the user turns on "Connect to Apple Health" in the Settings tab, the app asks for permission and then (1) saves each workout the user logs as Traditional Strength Training with its start and end times only (no calories), (2) reads the latest body weight to calculate bodyweight exercises, and (3) saves the body weight the user enters in Settings. Deleting a workout in the app also deletes the workout the app wrote to Health. Health data stays on the device; it is never sent to a server or used for advertising.

The app ships in English and Japanese; the language follows the device setting on first launch and can be changed in the Settings tab. Weight units (kg/lb) are a separate switch in the same tab.
```

## App内課金

| 項目 | 値 |
|---|---|
| 種類 | 非消耗型(Non-Consumable) |
| 商品ID | `com.hajime5150.kurabellplus.unlock`(`src/domain/iap.js` の `IAP_PRODUCT_ID` と一致させる) |
| 参照名 | Full Unlock |
| 表示名(日本語) | フル解除 |
| 説明(日本語) | 記録の保存回数の上限をなくします |
| 表示名(英語) | Full Unlock |
| 説明(英語) | Removes the 10-workout limit |
| 価格 | App Store Connectで設定(`ios/App/KurabellPlus.storekit` の¥600はテスト用の仮の値) |
| ファミリー共有 | 有効にする(`MONETIZATION.md` 参照) |
| 審査用スクリーンショット | ペイウォール画面(記録を10回保存した状態で11回目を保存しようとすると出る) |

## 年齢制限(Age Rating)アンケートの回答方針

すべて「なし」でよい想定です(暴力・アダルト・ギャンブル要素等は一切なし)。想定レーティング: 4+

## App Privacy(データ収集に関する質問)への回答方針

App Store Connectの「App Privacy」セクションでは、以下の方針で回答します。

- **データの収集: 収集なし(Data Not Collected)**
  - 入力されたトレーニング記録は端末のローカルストレージにのみ保存され、アプリ自身が外部サーバーへ送信することはありません。
  - アナリティクス・広告・トラッキングSDK、サードパーティ連携は組み込んでいません。
  - 外部サービスを開く機能が2つありますが、いずれも `window.open()` によるOS標準の外部リンク遷移で、SDK埋め込みではありません。どちらもアプリから外部へデータを送信しないため、「収集なし」の回答で問題ありません。
    - **YouTube検索**: 種目カードの操作の行の「フォーム」(1.3 から。1.2 までは「⋯」メニューの「YouTube」)。種目名 + 固定の検索語のみをURLに載せます。トレーニング記録は渡しません。
    - **AIに相談**: 記録タブの「AI相談」ボタンと履歴タブの「AIに相談」ボタン。押すと記録を**端末のクリップボードにコピー**し、設定で選んだAIチャットのページ(ChatGPT / Claude / Gemini / Perplexity / Grok)を開くだけです。**URLのクエリには記録を一切載せていません**(この方式を意図的に避けています。理由は `docs/vite移行.md` を参照)。記録がAIサービスに渡るのは、ユーザー自身がチャット欄へ貼り付けたときだけで、アプリの送信行為ではありません。
  - **ヘルスケア(HealthKit)連携**(iOS、既定オフ): ワークアウトと体重をヘルスケアと端末内でやりとりするだけで、外部へは送信しません。
    Appleの定義上「収集」は端末の外へ送ることなので、これも「収集なし」のままでよい。
    ただし Guideline 5.1.3 により、ヘルスケアのデータを広告・マーケティングに使わないこと、プライバシーポリシーに明記することが必要(privacy.html の4章)。
  - 詳細は [privacy.html](privacy.html) を参照。

## スクリーンショット

- **iPad用は不要です。** iPhone専用アプリ(`TARGETED_DEVICE_FAMILY = "1"`)として提出するため、iPadではiPhone互換モードで動作します(縦画面前提のレイアウトのため、この構成にしています)。
- **スクリーンショットはローカライズごとに必要です。** 英語用を登録しないと、英語圏のユーザーに日本語版が表示されます。
- 検索結果に表示されるのは**先頭3枚だけで、しかもかなり小さく表示されます**。1枚目に一番の売り(前回との比較)を置き、該当部分は拡大表示で重ねてあります。

### 実物(v2、2026-09-23作成)

`~/Desktop/KURABELL-appstore-screenshots/v2/{ja,en}/` に 1320×2868(6.9インチ)で各6枚。
v1(`{ja,en}/` 直下の5枚、v93時点)はアプリ画面をそのまま撮ったもので、見出しもなく前回値がサムネイルでは読めなかったため作り直した。

| ファイル | 見出し(日本語) | 見出し(English) | 見せている画面 |
|---|---|---|---|
| `01-last-session.png` | 前回の自分が、セットごとに見える | Your last session, on every set | 記録画面。前回を超えた状態(1.1 までは YOU WIN!、1.2 からは緑の比較行)+セット行の拡大 |
| `02-todays-menu.png` | 今日やることは、もう並んでいる | Today's plan is already waiting | 今日のメニュー(前回からの引き継ぎ) |
| `03-progress-charts.png` | 伸びが、線で見える | Watch your numbers climb | ボリューム推移と種目別の推定1RM推移 |
| `04-rest-timer.png` | スマホを置いても、休憩時間がわかる | Put the phone down. We'll keep time. | 休憩タイマー拡大表示+通知バナー(実際の通知文言) |
| `05-history-calendar.png` | 続けた日が、残っていく | Every session, on the calendar | 履歴カレンダー(日ごとの分割名) |
| `06-pricing.png` | サブスクなし。一度買えばずっと | No subscription. Pay once, keep it. | 画面なし。料金条件と「〜なし」の一覧 |

作り方(撮り直すとき):

1. Web版(`kurabell-dev`, 8765)を開く。SWが古いファイルを掴む罠を避けるため、Playwrightで
   `serviceWorkers: 'block'` の新しいコンテキスト(440×956、deviceScaleFactor 3 = 1320×2868)を作る
2. サンプル履歴(PPL・約11週間、36回分)を `localStorage` の `workout-log-v1` に入れてから起動する。
   英語版は `profile.unit: "lb"` にし、重量を5lb刻みに寄せたkg値で入れる(lbで端数が出ないように)
3. 今日のメニューから記録を開始し、ベンチプレスで前回(70kg×10)を超える72.5kg×10を入力して、前回を超えた状態(1.2 からは緑の比較行)を出す
4. 経過時間・休憩時間は下書き(`workout-draft-v1`)の `startAt` / `restStartAt` を書き換えてから再読み込みして作る
5. バージョンバッジ(`vNNN`)は非表示にしてから撮る
6. 見出し・端末フレーム・拡大部分・通知バナーはHTMLで合成して書き出す

撮影スクリプトと合成用HTMLはgitignore済みの `.playwright-mcp/store/` に置いてある(`shoot-{ja,en}.js`・`compose.html`)。
Web版で撮っているので、iOSのネイティブ版と見た目が違う箇所(ステータスバーなど)は合成側で描いている。
**画面の中身はすべて実際のアプリの表示で、文言も実装にあるもの**(通知の本文は `rest.notifyBody`)。

## App Review用の申し送り事項(App Review Information)

「メモ」欄に、審査担当者向けに以下のような一文を入れておくとスムーズです。

```
本アプリはアカウント登録が不要で、記録・集計・グラフ・バックアップなどの主要機能はすべて端末内のローカルストレージのみで完結し、外部サーバーとの通信は行いません。テスト用のログイン情報は不要です。

App内課金: 記録の保存10回までは無料で、11回目の保存時に買い切りのフル解除(非消耗型)を案内します。購入しなくても、それまでの記録・グラフ・バックアップは閲覧できます。「購入を復元」は設定タブにあります。

種目カードの操作の行に「フォーム」ボタンがあり、任意でOS標準の外部ブラウザを開いてYouTube検索結果を表示します(種目名のみを検索語として渡します)。「AI相談」ボタンは記録をクリップボードにコピーし、設定で選んだAIチャットのページを開くだけで、URLに記録は載せず、アプリから送信もしません。これらの操作を行わない限り、アプリは(StoreKitを除き)通信を発生させません。

ヘルスケア(HealthKit)連携: 既定はオフです。設定タブの「ヘルスケアと連携」をオンにすると権限を求め、(1)記録したワークアウトを「従来型筋力トレーニング」として開始・終了時刻のみ書き込み(消費カロリーは書きません)、(2)自重種目の計算のため最新の体重を読み込み、(3)設定で入力した体重を書き込みます。アプリで記録を削除すると、アプリが書き込んだワークアウトもヘルスケアから削除します。ヘルスケアのデータは端末内だけで扱い、外部への送信や広告目的の利用はしません。
```

## 提出記録

### 1.0 (ビルド3) — 2026-09-26 0:18 に審査へ提出

App Store Connect の Apple ID は 6816090624、SKU は `kurabell-ios-001`。アプリ内課金 `Full Unlock` と同時に提出した。

入力のときに決めたこと(この文書の上の方針に書いていなかったもの):
- **価格と配信**: 無料、175か国。**Apple シリコン搭載の Mac と Apple Vision Pro での配信はオフ**
  (未検証の環境で、Mac にはヘルスケアも無い。審査で Mac の動作を見られるのも避けた)
- **年齢制限**: すべて「なし/いいえ」で 4+。「健康またはウェルネス関連(セルフケアや生活習慣の推奨)」も「いいえ」
  (記録を並べて見せるだけで、生活習慣の推奨はしない)
- **コンテンツ配信権**: 第三者のコンテンツは含まない(YouTube・AIチャットは外部ブラウザで開くだけ)
- **規制対象の医療用デバイス**: 該当しないと申告(ヘルスケア/フィットネスのカテゴリでは申告が必須)
- **プライバシー**: 「データの収集なし」を公開。ポリシー URL は日英とも同じ `privacy.html`
- **リリース**: 承認後に自動でリリース
- **著作権**: `© 2026 Hajime Kitamura`
- **スクリーンショット**: 6.9インチ(1320×2868)の枠に日英それぞれ6枚。**同時にアップロードすると順番が崩れる**ので1枚ずつ入れた。
  6.5インチの枠には 6.9インチの画像が自動で使われる
- **課金の審査用スクリーンショット**: TestFlight の実機で撮ったペイウォール。923×2000 では寸法エラーになったので 1290×2796 に拡大して添付

### 1.0 (ビルド3) — 2026-09-26 に「2.1 Information Needed」→ 2026-09-27 8:09 に返信して再提出

不具合の指摘ではなく、実績の少ない新規アカウントへの定型の追加情報依頼だった。求められたのは
(1) 実機の画面収録(起動から、有料機能にたどり着くまで)と、(2)〜(7) 目的・使い方・外部サービス・地域差・規制・課金の説明。
返信と「App Review に関する情報」のメモ欄の両方に入れる必要がある(メモ欄は4000文字までなので、まとめ直した版を入れた)。

- **画面収録**: TestFlight で一度購入した端末はペイウォールが出ない(TestFlight の購入履歴は消せない)。
  1.0 (3) と同じコミットの作業ツリーから `xcodebuild` で開発版を作り、`devicectl` で実機に入れて、
  **Sandbox テスター**(ASC の「ユーザとアクセス」→ Sandbox で作成、`+sandbox` 付きの Gmail で可)で購入を撮った。
  アプリを消して入れ直さないと、前の購入が端末に残っていて「購入済み」になる。記録10件は JSON バックアップを iCloud Drive 経由で読み込んだ
- Xcode の画面から実機で Run すると「Personal development teams … do not support Time Sensitive / In-App Purchase」で失敗した。
  Xcode がチームを無料の Personal Team として覚えたまま(`defaults read com.apple.dt.Xcode IDEProvisioningTeamByIdentifier`)。
  サインインし直すと Individual に直ったが、今度は「capability USERNOTIFICATIONS_TIMESENSITIVE could not be determined」で失敗。
  **コマンドの `xcodebuild -allowProvisioningUpdates` は通る**ので、実機への開発版はコマンドで入れるのが確実
- ヘルスケアの権限シートで「許可しない」を選ぶと「Could not connect to Apple Health.」と出る(収録から切り落とした)。1.1 で修正(v127、docs/ヘルスケア連携.md)
- スクリーンショットの6枚目(文字だけの料金説明)は Guideline 2.3.3 の注意に当たりうるので削除し、日英5枚にした
- 返信後、バージョンのページで「**審査内容を更新**」→ 提出物の画面で「App Review に再提出」の順に押す必要があった
  (メタデータを変えた後は、再提出ボタンがグレーのまま)。新しいビルド(1.0 (5))があると確認が出るが、そのまま「提出」で 1.0 (3) のまま出せる

---

## 1.1(Apple Watch 版)の掲載情報

1.0 の審査中に書き始め、2026-09-29 に 1.1 用にまとめた。**1.0 の説明文は 1.0 の動作どおりなので、1.1 の提出まで変えない。**
App Store Connect で「+ バージョン」→ 1.1 を作り、下の内容で差し替える。変えない欄(アプリ名・サブタイトル・料金・安心の節など)は 1.0 のまま。

**実機で確かめてから出す主張** → **2026-09-30、TestFlight 1.1 (10) の実機で確認済み**(docs/Watchアプリ.md):
「心拍数と消費カロリー付き」「アクティビティのリングに反映」「アプリで記録を削除するとヘルスケアからも削除」のいずれも動いた。下の文面はそのまま使う。

### このバージョンの最新情報(What's New)

日本語:
```
・Apple Watch に対応しました。iPhone で記録を始めると Watch の KURABELL が自動で開き、セットごとに前回の重量・回数・余力を見ながら手元で入力できます。入力すると休憩タイマーが始まり、次のセットの重量×回数も表示されます
・ヘルスケア連携をオンにしていると、Watch で記録したワークアウトに心拍数と消費カロリーが付きます
・分割タブで Day に種目を登録するとき、検索・カスタム種目・最近使った順の並びが使えるようになりました。見つからない種目は、その場でカスタム種目として作れます
・バックアップと CSV を、共有シートから「ファイル」や AirDrop に書き出せるようになりました
・アプリを裏に回してから戻ると保存できなくなることがある不具合と、保存に失敗すると入力中の記録が消える不具合を直しました。バックアップの復元まわりも直しています
```

English:
```
• Apple Watch app: start a workout on iPhone and KURABELL opens on your watch. Log each set with your last weight, reps and RIR right beside it. Logging a set starts the rest timer, which also shows the next set.
• With Apple Health on, workouts recorded on the watch include heart rate and active energy.
• Adding exercises to a Day in the Split tab now has search, your custom exercises, and recently used exercises first. Can't find one? Create it as a custom exercise right there.
• Export your backup and CSV through the share sheet to Files or AirDrop.
• Fixed a bug where saving could fail after the app had been in the background, and a bug where a failed save discarded the workout you were logging. Also fixed issues around restoring from a backup.
```

### プロモーションテキスト(審査不要。1.1 の公開に合わせて差し替える)

日本語:
```
Apple Watch に対応。iPhone で記録を始めると Watch が自動で開き、前回の重量・回数・余力を見ながら手元でセットを入力できます。最初の10回は全機能無料、あとは一度の購入でずっと使えます。サブスクなし・広告なし・アカウント登録なし。
```

English:
```
Now on Apple Watch: start on iPhone and your watch opens with your last weight, reps and RIR on every set. First 10 workouts free, then one purchase. No subscription.
```

### キーワード

日本語(86文字): 末尾に「アップルウォッチ,watch」を足す。
```
筋トレ,ベンチプレス,スクワット,漸進性過負荷,RIR,1RM,自己ベスト,買い切り,オフライン,休憩タイマー,ワークアウト,トレーニング日記,アップルウォッチ,watch
```

English(99文字): 末尾に「watch」を足す(「apple watch」だと100文字を超える。「apple」は単独では検索語として弱い)。
```
gym,lifting,strength,training,tracker,rir,1rm,progressive overload,barbell,offline,rest timer,watch
```

### 概要(Description)の差し替え

サブタイトルは 1.0 のまま(「ジムで前回超え。サブスクなし」/ `Beat your last session`)。Watch は説明文とスクリーンショットの**2番目**で見せる
(一番の売りの前回比較は1番目のまま。2026-09-29 に決定)。

1行目を次に置き換える(課金条件が「続きを読む」の前に収まるよう、行は増やさない)。

日本語: `前回の重量・回数・余力が、セットごとに横に並ぶ。iPhone でも、Apple Watch でも。`
English: `Your last weight, reps and RIR — right there on every set row, on iPhone and Apple Watch.`

「■ 前回の自分と、セットごとに勝負」「■ Beat your last session, set by set」の直後(2番目の節)に、次の節を足す。

日本語:
```
■ Apple Watch で、スマホを出さずに記録
iPhone で記録を始めると、Apple Watch の KURABELL が自動で開きます。セットごとに前回の重量・回数・余力が並び、重量と回数は −/+ ボタン、余力はワンタップで入力。入力すると休憩タイマーが全画面で始まり、次のセットの重量×回数も表示されます。ヘルスケア連携をオンにしていれば、心拍数と消費カロリー付きのワークアウトとして記録され、アクティビティのリングにも反映されます。
※ Apple Watch 版を使うには iPhone 版が必要です
```

English:
```
■ Log from your wrist with Apple Watch
Start a workout on iPhone and KURABELL opens on your Apple Watch. Every set shows your last weight, reps and RIR. Set weight and reps with the −/+ buttons and RIR with a single tap. Logging a set starts a full-screen rest timer that also shows the next set. With Apple Health on, the watch records the workout with heart rate and active energy, so it counts toward your Activity rings.
* The Apple Watch app requires the iPhone app.
```

「■ ヘルスケアと連携」「■ Works with Apple Health」の末尾に1文足す。

日本語: `Apple Watch で記録したワークアウトには、心拍数と消費カロリーが付きます。`
English: `Workouts recorded on Apple Watch include heart rate and active energy.`

### スクリーンショット

- **Apple Watch 用の枠が別にある**(Watch アプリを含むビルドを選ぶと、バージョンのページに Apple Watch の欄が出る)。1枚以上が必須。
  Watch の実機・シミュレータの画面をそのまま使う(Series 10/11 の 46mm なら 416×496)。
  **2026-09-30 に実機(Series 10)で3枚撮影済み**: `~/Desktop/KURABELL-appstore-screenshots/watch/`
  (`watch-1-input.png` セット入力、`watch-2-sets-rest.png` 休憩タイマー付きのセット一覧、`watch-3-sets.png` セット一覧)。
  並び順は 1 → 2 → 3(入力画面が売り)
- iPhone の6.9インチの枠にも、**iPhone と Watch を並べた1枚を2枚目に**足した(検索結果に出るのは先頭3枚)。
  **2026-09-30 に作成: `~/Desktop/KURABELL-appstore-screenshots/v3/{ja,en}/` 1320×2868 各7枚**
  (`02-apple-watch.png` が新規。見出し「Apple Watch で、そのまま記録」/ `Log from your wrist`。v2 の2〜6枚目は 03〜07 に)。
  日本語の Watch 画面は実機(Series 10)のスクリーンショット、英語は Watch シミュレータを `-KurabellSample -KurabellLang en -KurabellOpen a1 -KurabellEdit 3`
  で起動して撮った(`SampleData.snapshotEn`、単位 lb)。合成は `.playwright-mcp/store/compose.html?lang=..&n=2`

### 審査メモ(App Review Information のメモ欄)

1.0 のメモの「ヘルスケア」の段落を、下の段落で置き換える。ほかの段落は 1.0 のまま。

#### 英語

HealthKit: off by default. When the user turns on "Connect to Apple Health" in the Settings tab, the app asks for permission and then (1) saves each workout the user logs as Traditional Strength Training with its start and end times only (no calories), (2) reads the latest body weight to calculate bodyweight exercises, and (3) saves the body weight the user enters in Settings. If the companion Apple Watch app is installed, starting a workout on iPhone launches the watch app with HKHealthStore.startWatchApp and starts a strength-training HKWorkoutSession; the watch reads heart rate and active energy and saves that workout (with heart rate and active energy) to Health, and the iPhone does not write a second copy. Because the watch app is launched in the background and cannot show the Health permission sheet, the iPhone app asks for the watch app's permissions (heart rate and active energy) on its behalf, only when the watch app is installed; the iPhone app itself does not read or write them. Deleting a workout in the app also deletes the workout written to Health. Health data stays on the device; it is never sent to a server or used for advertising.

#### 日本語

ヘルスケア(HealthKit)連携: 既定はオフです。設定タブの「ヘルスケアと連携」をオンにすると権限を求め、(1)記録したワークアウトを「従来型筋力トレーニング」として開始・終了時刻のみ書き込み、(2)自重種目の計算のため最新の体重を読み込み、(3)設定で入力した体重を書き込みます。Apple Watch 版が入っている場合は、iPhone で記録を始めると HKHealthStore.startWatchApp で Watch アプリを起動して筋トレの HKWorkoutSession を始め、Watch が心拍数と消費カロリーを読み込んで、それらを含むワークアウトとしてヘルスケアに保存します(iPhone からは同じワークアウトを書き込みません)。Watch アプリは裏で起動されて権限の画面を出せないため、Watch アプリが入っている場合に限り、iPhone のアプリが Watch 用の権限(心拍数・消費カロリー)を代わりに求めます。iPhone のアプリ自身はそれらを読み書きしません。アプリで記録を削除すると、ヘルスケアのワークアウトも削除します。ヘルスケアのデータは端末内だけで扱い、外部への送信や広告目的の利用はしません。

### App Privacy

「データの収集なし」のまま(Watch の心拍数・消費カロリーも端末の外に送らないため)。


### 1.1 (ビルド10) — 2026-09-30 23:24 に審査へ提出

Claude in Chrome で App Store Connect を操作して入力した(北村さんがサインイン、「審査へ提出」の前に確認)。

- **ビルド**: 1.1 (10)(v127。Apple Watch アプリを含む)
- **文面**: この文書の「1.1(Apple Watch 版)の掲載情報」のとおり(日本語・English (U.S.))。
  キーワードは日本語の「アップルウォッチ」が上限に収まらず、`,watch` だけ足した(残り文字数はバイト数に近い数え方)
- **スクリーンショット**: iPhone 6.9インチは v3 の 01〜06(2枚目が Apple Watch。**料金の 07 は 1.0 と同じ判断で外した**)。
  Apple Watch は日本語が実機の3枚、英語はシミュレータの3枚(`~/Desktop/KURABELL-appstore-screenshots/watch-en/`、
  `-KurabellSample -KurabellLang en` に `-KurabellOpen a1 -KurabellEdit 3` / `-KurabellOpen a1` / `-KurabellRest 1`)
- **審査メモ**: 冒頭の「9/27 に画面収録を送った」を外し、HEALTHKIT の段落を 1.1 版に差し替え(3,391 文字)
- **リリース**: 承認後に自動、段階的リリースなし、既存の評価を維持(1.0 と同じ)
- 入力の罠: 長い欄は `form_input` では反映されない(クリック → 全選択 → 貼り付けで入る)。
  1.1 を作ると 1.0 の画像が「6.9インチを 6.5インチに流用」の形で引き継がれ、バージョンのページの削除ボタンは無効。
  メディアマネージャーの 6.9インチの枠で「すべてを削除」してから1枚ずつ入れる。英語は「日本語の画像を流用中」になるので「編集」を押してから入れる。
  1枚ずつ入れれば順番どおりに並ぶ

## 1.1.1(不具合修正 + iOS 27 対応)の掲載情報

中身は v128〜v135 と UIScene 対応(`fee5499`)。ビルドは 1.1.1 (13)。
2026-10-01 夜、iOS 27 の実機で起動・Watch の画面・重量欄の2桁・共有シート・購入シートを確認済み(北村さん)。
変えるのは What's New だけ。説明文・スクリーンショット・審査メモ・キーワードは 1.1 のまま。
評価依頼(v132)は利用者に告知する変更ではないので書かない。

### このバージョンの最新情報(What's New)

日本語:
```
・Apple Watch で記録している間、iPhone の休憩表示が Watch の画面を隠すことがある問題を修正しました
・重量や回数の欄に2桁を入力すると、1桁しか入らないことがある問題を修正しました
・履歴を編集すると「補助あり」の印が消える問題を修正しました。履歴の編集画面でも補助の印を切り替えられます
・範囲外の値を含むバックアップを復元できない問題を修正しました
・CSV の書き出しで、補助ありのセットを区別できるようにしました
・iOS 27 に対応しました
```

English:
```
- Fixed an issue where the iPhone rest timer could cover the Apple Watch app while a workout was recorded on the watch.
- Fixed an issue where typing two digits into a weight or reps field could keep only one.
- Fixed an issue where editing a past workout removed the assisted mark. You can now toggle the assisted mark in the history editor.
- Fixed an issue where a backup containing out-of-range values could not be restored.
- CSV exports now mark assisted sets.
- Supports iOS 27.
```

### 1.1.1 (ビルド13) — 2026-10-01 22:56 に審査へ提出

Claude in Chrome で App Store Connect を操作して入力した(北村さんがサインイン、「審査へ提出」の前に確認)。

- バージョンは、1.1 のページのバージョン名の横の ⌄ → 「iOSアプリ」の ⊕ で作る(Chrome の窓が狭いと左の一覧が出ない)
- **新しいバージョンでは、プロモーション用テキストが日英とも空になる**(概要・キーワード・スクリーンショット・審査メモ・リリース設定は引き継がれる)。1.1 と同じ文面を入れ直した
- ビルドを選ぶ前は、スクリーンショットの欄に「iPad」のタブが出る。iPhone 専用のビルド(`TARGETED_DEVICE_FAMILY = 1`)を選んで保存すると消え、iPad の画像は求められない
- ビルドの一覧には (12) も出ていた(アップロードに失敗したと思っていた分)。(13) を選んだ
- Watch アプリは (13) に埋め込み。1.1 (10) からの Watch 側のコード変更は `SampleData.swift`(起動引数のときだけ)だけで、40/41mm の詰め(`71ef6fe`)は `ui-refresh` 側なので 1.2 で入る

## 1.2(画面改善・新アイコン)の掲載情報

ブランチ `ui-refresh` の内容(`docs/画面改善.md`・`docs/アイコン刷新.md`)を出すときのもの。2026-10-01 に用意した。

### 1.1 の掲載から変えたこと
- **概要(日英)**: 「■ 前回の自分と、セットごとに勝負」の最後の1文。「YOU WIN!」でお知らせ → 緑の印と「1RM更新」のバッジ(上の概要の本文は書き換え済み)
- **審査メモ(日英)とプライバシーの説明**: YouTube は「種目一覧のボタン」ではなく「種目カードの ⋯ メニュー」(上の本文は書き換え済み)
- サブタイトル・キーワード・プロモーションテキストは変えない(キーワードは次のバージョンで差し替える。下の「次のバージョンで差し替えるキーワード」)

### このバージョンの最新情報(What's New)

日本語:
```
・アイコンを新しくしました
・記録画面をすっきりさせました。種目ごとの操作は「⋯」にまとめ、前回との比較は1行に。各セットの横には前回の重量×回数と、今日との差が出ます
・履歴のカレンダーを、分割の日ごとの色で塗り分けるようにしました
・タブにアイコンを付け、小さい文字を読みやすくしました
・Apple Watch の入力画面で、前回の重量・回数・余力をそれぞれの欄に表示するようにしました
```

English:
```
• A new app icon.
• A cleaner logging screen: each exercise's actions now live under "⋯", the comparison with your best fits on one line, and every set shows last time's weight × reps and today's difference.
• The history calendar is now color-coded by split day.
• Icons on the tabs, and small text is easier to read.
• On Apple Watch, your last weight, reps and RIR now appear right next to each field.
```

### スクリーンショット

**2026-10-01 に作成: `~/Desktop/KURABELL-appstore-screenshots/v4/{ja,en}/` 1320×2868 各7枚**(並びと見出しは v3 と同じ。登録するのは 01〜06、07 の料金は外す)。
- 新しい画面(⋯・1行の比較・前回との差・タブのアイコン・色分けしたカレンダー)と新しいアイコン(通知バナー)で撮り直した
- 2枚目の Watch と、Apple Watch の枠の1枚目(入力画面)は、Watch シミュレータの新しい入力画面(前回を各欄に表示)に差し替えた:
  `~/Desktop/KURABELL-appstore-screenshots/watch-v4/watch-1-input-{ja,en}.png`(416×496)。Apple Watch の枠の2・3枚目(セット一覧・休憩)は 1.1 のまま
- 撮り方は上の「作り方」と同じ。今回のスクリプト(`shoot-{ja,en}.js`)と合成用 `compose.html` は gitignore 済みの `.playwright-mcp/store-v4/` にある。
  1.1 からの違い: 撮影先は worktree を配信した 8775 番、サンプルの記録は撮る日に合わせて日付をずらす(古いと「13日前」に見える)、
  休憩タイマーは「インターバル」の表示を押して開く(「タップで拡大」は使い始めの人にしか出なくなった)、カレンダーは前月に戻してから撮る

### 1.2 (ビルド14) — 2026-10-04 22:15 に審査へ提出

Claude in Chrome で App Store Connect を操作して入力した(北村さんがサインイン、「審査へ提出」の前に確認)。

- **文面**: What's New(日英)は上のとおり。概要は「YOU WIN!」の1文だけ差し替え(日英)。プロモーション用テキストは新しいバージョンで空になるので 1.1 と同じ文面を入れ直した
- **審査メモ**(英語のみ、3,538文字): 冒頭の「Version 1.1 adds an Apple Watch app…」を
  「The app includes an Apple Watch app… Version 1.2 redesigns the screens and the app icon; it adds no new data handling or external services.」に、
  外部サービスの段落の YouTube を「"YouTube" in each exercise card's "⋯" menu」に差し替えた
- **スクリーンショット**: iPhone 6.9インチは日英とも v4 の 01〜06。Apple Watch は日英とも1枚目を watch-v4 の入力画面、2・3枚目は 1.1 と同じファイル
- 入力の罠:
  - 長い欄の一部だけを直すときは、JS で `setSelectionRange` で該当の文を選んでから `type` で打つと、React の欄にも反映されて保存できる
  - メディアマネージャーには 6.9インチと 6.5インチの2つのファイル入力がある。6.5インチの方に入れると寸法エラーで弾かれる(枠は「6.9インチを使用」のまま変わらない)
  - バージョンのページを英語に切り替えても、6.5インチ枠の表示が「日本語6.9インチを使用」のまま古いことがある。実際の割り当てはメディアマネージャーで確かめる
- 同時刻に別のセッション(「Apple Watch制作」)も同じ入力を始めていてぶつかった → CLAUDE.md の「複数セッションの連携」

## 1.3(改善要望)の掲載情報

中身は `docs/改善要望_2026-10.md`(採用10項目)。2026-10-07 に用意した。

### このバージョンの最新情報(What's New)

日本語:
```
・各セットに推定1RMを表示。自己ベストを超えると緑になります
・種目ごとの操作(設定・フォーム・AI相談・変更・履歴)を「⋯」から外に出しました。削除は ✕ で、消した直後は元に戻せます
・ボリュームの目標を「過去3回平均まで あと480kg」のように表示
・分割の新しい Day に「おまかせで入れる」。登録した種目は並べ替えでき、その順で今日のメニューに並びます
・休憩の通知を出す時間を選べるように(1:00〜5:00)
・Apple Watch: −/+ の長押しで連続入力、ボリュームのリング、保存すると「お疲れ様でした」
・推定1RMは12回以下のセットから求めるようにしました
```

English:
```
• Every set now shows its estimated 1RM, and turns green when you beat your best.
• Exercise actions (Settings, Form, Ask AI, Swap, History) are out of the "⋯" menu. Remove an exercise with ✕ and undo it right away.
• Volume goal now reads like "480 kg short of last-3 avg".
• New split days can "Fill with the basics", and you can reorder a day's exercises — today's menu follows that order.
• Choose when rest alerts fire (1:00–5:00).
• Apple Watch: hold −/+ to keep stepping, a volume ring, and a "Great work" screen when you save.
• Estimated 1RM now uses only sets of 12 reps or fewer.
```

### 概要(Description)の差し替え(10d)
- 「■ 前回の自分と、セットごとに勝負」/「■ Beat your last session, set by set」の最後の1文:
  - ja: 自己ベストの推定1RMを超えると…(1.2 の「緑の印と『1RM更新』のバッジ」)→ `各セットに推定1RMが出て、自己ベストを超えると緑に光ります。`
  - en: `Beat your best estimated 1RM and it lights up green with a "1RM" badge, right on the set.` → `Every set shows its estimated 1RM, and it lights up green when you beat your best.`
- 休憩タイマーの節: 「1分ごとに通知」→ ja `選んだ時間(初期は1・2・3分)に通知でお知らせします。` / en `sends a notification at the times you choose (1, 2 and 3 minutes by default), even with the phone locked.`
- 「■ 伸びが、線で見える」(Watch your numbers climb)の後ろに足す節:
  - ja:
    ```
    ■ フォームは動画ですぐ確認
    種目ごとの「フォーム」をタップすると、その種目のフォームの解説動画を YouTube で検索します。初めての種目も、動画を見てから始められます。
    ```
  - en:
    ```
    ■ Check your form in one tap
    Tap "Form" on any exercise to search YouTube for how-to videos on it. Trying an exercise for the first time? Watch first, then lift.
    ```

### キーワード(10f)
- 日本語(77文字): `メモ,ノート,ログ,シンプル,トレーニング,ベンチプレス,デッドリフト,スクワット,BIG3,RIR,1RM,自己ベスト,オフライン,watch,フォーム`
  (下の「次のバージョンで差し替えるキーワード」の案に「フォーム」を足したもの)
- 英語は変えない(99文字で余地が無い)

### スクリーンショット(10e)
**2026-10-07 に作成: `~/Desktop/KURABELL-appstore-screenshots/v5/{ja,en}/` 1320×2868 各8枚**。登録するのは 01〜07(08 の料金は外す)。
- 1.3 の画面(操作の行・セット行の 1RM・ボリュームの文言)で撮り直し、**07「フォームの確認も、ワンタップで」/ `Check your form in one tap` を新しく足した**
- Apple Watch の枠は 1.2 のまま
- 撮り方: `.playwright-mcp/store-v5/`(gitignore 済み)の `shoot-{ja,en}.js` → `compose-run.js`。main を 8765 番で配信して撮る。
  Playwright MCP のブラウザが別のセッションに使われていたので、scratchpad に `playwright-core@1.63.0` を入れ、
  既存の `~/Library/Caches/ms-playwright/chromium-1234` を `executablePath` に渡して Node から同じ関数を実行した

### 審査メモ
- 英語の冒頭の版の1文を `Version 1.3 adds per-set estimates, reorganized exercise actions and Apple Watch improvements; it adds no new data handling or external services.` に
- 外部サービスの段落の YouTube は「"Form" button」に書き換え済み(上の本文)

### 1.3 (ビルド15) — 2026-10-07 19:10 に審査へ提出

**2026-10-08 4:55 に承認・公開**(差し戻しなし)。

Claude in Chrome で App Store Connect を操作して入力した(北村さんがサインイン、「審査へ提出」の前に確認)。
- 文面は上のとおり(What's New・概要の3箇所・日本語のキーワード・プロモーション用テキストは 1.1 と同じ文面を入れ直し・審査メモ)
- スクリーンショット: iPhone 6.9インチは日英とも v5 の 01〜07。Apple Watch は 1.2 のまま
- 入力の罠:
  - **What's New に「⋯」(U+22EF)と「✕」(U+2715)を入れると「無効な文字」で保存できない**。「…」「×」に置き換えた(−(U+2212)は通る)
  - 長い欄は、JS で textarea の value をネイティブの setter で入れて input イベントを出せば保存できた(読み込み直して残ることを確認)
  - メディアマネージャーは「すべて削除」の後、6.9インチの欄が畳まれる。開き直してから入れる。1枚入れるたびに file input の ref が変わるので、毎回探し直す
  - 入力の途中で2回、サインインが切れた

## 1.4(AIコーチ)の掲載情報(案、2026-10-09)

中身は `docs/AIコーチ.md`。「次の一手」は外したので、1.4 (16) は出さない。1.4 (17) で出す。
**まだ App Store Connect には何も入れていない。** TestFlight で北村さんが実物の ChatGPT などで試してから確定する。

### このバージョンの最新情報(What's New)

日本語:
```
・AIコーチ:今日のメニューを、ChatGPT・Claude・Gemini などのAIに組んでもらえるようになりました。相談文をコピーしてAIに送り、返ってきた答えを貼り付けると、種目・順番・各セットの重量と回数の案が並びます。使うかどうかは、案を見てから決められます
・記録の途中でも、終えたセットはそのままに、残りだけを組み直してもらえます
・種目ごとの「AI相談」は「AIコーチ」にまとめました
```

English:
```
• AI Coach: have ChatGPT, Claude, Gemini or another AI build today's session. Copy the request, send it to the AI, and paste the answer back — you'll see exercises, order, and weight and reps for every set. Nothing changes until you choose to use the plan.
• Mid-workout, ask it to rework just the rest. Sets you've finished stay as they are.
• The per-exercise "Ask AI" is now part of AI Coach.
```

### 概要(Description)の差し替え
- 「■ 記録をそのままAIに相談」/「■ Ask AI about your training」の節を置き換える:
  - ja:
    ```
    ■ 今日のメニューをAIコーチに相談
    「AIコーチに相談」を押すと、記録と相談文がクリップボードにコピーされ、設定で選んだAIチャットが開きます。貼り付けて送り、返ってきた答えをアプリに貼り付けると、今日のメニューの案が並びます。使うかどうかはあなたが決めます。記録がアプリから自動で送信されることはありません。
    ```
  - en:
    ```
    ■ Ask AI Coach for today's session
    Tap "Ask AI Coach" and your log is copied to the clipboard along with a request, then the AI chat you picked in Settings opens. Send it, paste the answer back, and the plan appears in the app — you decide whether to use it. The app never sends your log anywhere on its own.
    ```
- 「次の重量を決めるのは、アプリではなくあなたです。」はそのまま(AIの案も、使うかどうかを決めるのは利用者)

### 名前の由来の一文(2026-10-10)
- 改名を検討し、**KURABELL のまま**にした(北村さん)。経緯は Obsidian `Decisions/2026-10-10-kurabell-name.md`。
  候補は3系統で、どれも埋もれるかぶつかった:
  - Lift Log 系: App Store に同名・類似が多数ある
  - Overlift: 同じ考え方の筋トレアプリ「OverLift: Workout Tracker」が豪州で配信中
  - PlusRep: ドメインと Instagram の @plusrep が取得済み
- 弱いのは「由来が伝わっていない」ことなので、概要の2段落目(つかみの2行の直後)に由来の一文を足した(`appstore/1.4/*/description.txt`)。
  冒頭に置くと、「もっと見る」の前に見えるつかみが押し出されるため2段落目にした
- 英語の掲載名は「KURABELL Workout Log」のまま(Lift Log にしない。北村さん、2026-10-10)。「workout」の方が検索が多く、「lifting」はキーワードで拾えているため

### 審査メモ
- 英語の冒頭の版の1文: `Version 1.4 adds AI Coach, which copies a request to the clipboard and reads back an answer the user pastes in; it adds no new data handling or external services.`
- 外部サービスの段落の「"Ask AI" button」を `"AI Coach" (and "Ask AI" on the split and history screens)` に。送信しない・URL に載せない、の説明はそのまま
- 審査員が AI を使わなくても確かめられるように、貼り付け用の答えの見本をメモに入れるか検討(提出時に決める)

### プライバシーポリシー
- `privacy.html`(日英)の「AIに相談」の項を、AIコーチを含む書き方に直し、「答えの取り込みは端末の中だけ」を足した(最終更新日 2026-10-09)
- **公開ページは GitHub Pages の `web-v137` ブランチから出ている。** main やこのブランチで直しても公開ページは変わらないので、提出前に `web-v137` へ `privacy.html` だけを反映する(北村さんの確認を取ってから)

### スクリーンショット(v6、次の版で入れる)
**2026-10-11 に作成: `~/Desktop/KURABELL-appstore-screenshots/v6/{ja,en}/` 1320×2868 各9枚**。登録するのは 01〜08(09 の料金は外す)。
- **02 に AIコーチを足し**、v5 の 02〜08 を 03〜09 にずらした(ほかの画面は v5 のまま)。見出しは「今日のメニューを、AIと組む」/ `Build today's session with AI`
- 画面は AIコーチのシートで、答えを貼って「読み込む」を押した後(案の一覧と「この案を使う」)。見本の案は、見本の記録の前回値に沿わせた(重量据え置き・回数+1)。英語は lb の数字で書いた(kg のままだと丸めの注意が出る)
- ボタンに「ChatGPT」の名前が写る。1.4 の掲載文でも ChatGPT・Claude・Gemini と書いて審査を通っているので、そのままにした
- 撮り方: `.playwright-mcp/store-v6/`(gitignore 済み)の `coach-{ja,en}.js` → `compose-run.js`。main を 8765 番で配信し、
  Playwright MCP のブラウザが使用中だったので、scratchpad の `playwright-core@1.63.0` から `~/Library/Caches/ms-playwright/chromium-1234` を直接起動した。
  シートが画面の下まで届くよう、`compose.html` の `shift`(ja 112 / en 154)で表示を上にずらしている

### 1.4.11 (ビルド60) — 2026-12-25 19:47 に TestFlight へ(審査には出していない)

北村さん「次の版をTestFlightに上げて、iPhoneで試せるようにしますか?」への返事(12/25)。1.4.10 (59) が審査待ちなので版は 1.4.11、v181(`9305a00`)。
中身は (59) に、履歴のボリューム推移の「回ごと / 週ごと」(`66ab403`)を足したもの。**審査への提出と公開はこの依頼に含まない**(公開は 1/5 の判定のあとにする案)。

- `npm run ios:upload` で 19:44 にアップロード、19:47 に VALID・内部テスト(全ビルド)に配布。テスト内容は `appstore/1.4.11/testflight_{ja,en-US}.txt`(ツールが入れた)
- 掲載の下書きは `appstore/1.4.11/`。What's New は週ごとのボリュームと lb の直しの2点(1.4.10 が先に公開される前提)。説明文・プロモーション用テキストは 1.4.10 の写し(提出の前に配信中の値と見比べる)。審査メモは版の行だけ書き換えた
- **キーワード(P034)**: `appstore/1.4.11/ja/keywords.txt` に、P034 の案(85字。ノートを外し、日記・ワークアウトを足す)に「ダンベル」を足した90字。「ダンベル」は商品ページ「ダンベル」の検索語に使うため。英語は変えていない
- **先頭3枚(P035)**: `~/Desktop/KURABELL-appstore-screenshots/v10/{ja,en}/` の 01〜08(作り方は `marketing/appstore-drafts/v10-top3/`)。01 筋トレ記録(v9 の 01 の小見出しだけ変更)→ 02 種目別の重量推移 → 03「今日は何の日？」→ 04〜08 は v9 の AIコーチ・Watch・休憩・履歴・フォームで番号だけ付け直し。v9 の 04(今日のメニュー)は 03 と重なるので外した。別文脈の採点 84/83 点。**App Store Connect にはまだ入れていない**(入れるのは提出のとき。`screenshots.mjs 1.4.11 --dir ~/Desktop/KURABELL-appstore-screenshots/v10 --apply`)
- **商品ページ3枚**: 12/19 に作った下書き(PREPARE_FOR_SUBMISSION)のまま。「ダンベル」の検索語は 1.4.11 が承認されてから割り当てる(`appstore/product-pages/pages.json` に書いた)。審査に出す前に北村さんの確認を取る
- P034 と P035 を同じ版に入れるので、効果は分けて判定できない(表示はキーワード、閲覧率は画像の目安として見る)
- 未確認: 実機での週ごとのボリューム表示(シミュレータでは日英とも確認済み、`docs/画面改善.md`)

### 1.4.10 (ビルド59) — 2026-12-25 9:14 に審査へ提出

北村さん「テストフライトに上がってるバージョンを審査に出して」(12/23)。(58) は種目一覧の修正(`84d45f5`)を上げる前のビルドだったので、
プロジェクトチャットの「2部位の表示と種目一覧の修正を入れた新しいビルドで出しますか?」に北村さんが 👍。(58) は出さず、(59) / v180 を作った(`fb247a9`)。

- 12/24 5:47 に (59) が VALID・内部テストに配布。テスト内容は `appstore/1.4.10/testflight_{ja,en-US}.txt`
- `push 1.4.10 --apply`(版を作成)→ `build 1.4.10 59 --apply` → `check` で「提出できる状態」。承認後に自動公開(AFTER_APPROVAL)
- What's New は (58) の4点に、履歴カレンダーの2部位表示と種目一覧の修正を足した6点。説明文は `appstore/1.4.10/` の新しいもの。
  プロモーション用テキストは 12/19 に書き換えた配信中の値と同じ(施策ボード P036 の判定を崩さない)
- 審査メモは 1.4.10 から新しく作った(年間のまとめの画像・前回の記録・保存し忘れの通知。新しい許可なし。3,992字)
- `submit 1.4.10 --apply --yes-submit` は自動モードの確認で3回止まった(元の依頼の添付・別チャットの返事の引用では通らない)。北村さん「1.4.10 (59) を App Store の審査に提出してよいです。」(12/25 9:14、プロジェクトチャットで直接)の後に通り、**2026-12-25 9:14 に提出**(審査待ち。`status.mjs` で読み戻した)
- キーワードと商品ページ3枚は今回入れない(北村さん、12/25)。次の版で進める
- 未確認: 保存し忘れの通知が実機で届くか。種目一覧の英語の画面

### 1.4.9 (ビルド55) — 2026-12-11 0:58 に審査へ提出

北村さん「審査出して」「はい」(12/11、スレッドで直接)で `push 1.4.9 --apply` → `build 1.4.9 55 --apply` → `check`(提出できる状態)→ `submit 1.4.9 --apply --yes-submit`。
WAITING_FOR_REVIEW(`status.mjs` で読み戻した)。承認後に自動公開。

- 中身: 起動直後の「今日」の画面と、分割タブの Day の折りたたみ(`79f8a49`、`docs/画面改善.md` の末尾)
- 文面は `appstore/1.4.9/`。What's New は上の2点。説明文・キーワード・プロモーション用テキストは配信中の 1.4.8 と同じ(直前に `pull 1.4.8` で一致を確認)。審査メモは版の1文だけ差し替え(3,945字)
- 名前・サブタイトル・スクリーンショットは 1.4.8 を引き継ぎ。スクリーンショットに旧い分割タブが写っていれば次の版で撮り直す
- 12時の実績ルーティンの印(12/9 12:13 のまま残っていた、読むだけの回)があったので、北村さんの「はい」の後で `--ignore-locks` で進めた

### 1.4.8 (ビルド54) — 2026-11-24 16:33 に審査へ提出

1.4.7 (51) は版が ACCEPTED になったが、同じ提出の App 内イベントが REJECTED で、提出全体が「要対応」のまま 11/10〜11/24 止まった。
その間に北村さんが「無料は10回のままで」(11/14)と決めたので、30回の 1.4.7 (51) は公開しない。北村さん「お願いします」(11/24)で:
`metadata.mjs cancel 1.4.7 --apply --yes-cancel`(DEVELOPER_REJECTED)→ 版の versionString を API で 1.4.8 に変更 → `build 1.4.8 54 --apply` →
`push 1.4.8 --apply`(What's New・説明文とプロモーションテキストの10回・審査メモ)→ `submit 1.4.8 --apply --yes-submit`。WAITING_FOR_REVIEW、承認後に自動公開。
名前・サブタイトル・キーワード・スクリーンショットは 1.4.7 で入れたものを引き継いだ。App 内イベントは入れていない(却下の理由は画面で確かめる)。経緯は `docs/アプリ改善_2026-11-14.md`

### 1.4.7 (ビルド51) — 2026-11-10 9:50 に審査へ出し直し(App 内イベントと一緒に)

(50) を出した後、App 内イベントは deepLink が必須と分かった(アプリに URL スキームが無かった)。北村さん「出し直してください」で
`cancel 1.4.7 --apply --yes-cancel` → Info.plist に `kurabell://` を足したビルド 51(`993964d`、シミュレータで `simctl openurl` が KURABELL に解決されるのを確認)→
TestFlight(VALID)→ `build 1.4.7 51 --apply` → 同じ提出に版と App 内イベント(ID 6832765386、deepLink `kurabell://open`)を入れて提出。WAITING_FOR_REVIEW。

- App 内イベント: 大型アップデート(MAJOR_UPDATE)「「週に何回?」で今日のメニュー」/ EN「Pick your days, get a plan」。宣伝 11/10 12:00〜、イベント 11/13〜12/12。全地域。文面・画像は `appstore/events/1.4.6-weekly-menu/`、作り方は `scripts/asc/app-event.mjs`
- 踏んだこと: deepLink は `kurabell://` だけだと「URL ではない」と弾かれる(`kurabell://open` にした)。画像を入れ直した直後は「処理中」で提出に入れられない。en-US の画像が UPLOAD_COMPLETE のまま15分以上進まず、入れ直したら通った
- 取り下げた (50) の提出の後に作った空の提出(READY_FOR_REVIEW)を、この提出に使った(`metadata.mjs submit` は残っている提出を使うようにした)

### 1.4.7 (ビルド50) — 2026-11-10 8:39 に審査へ提出

北村さんの「全て対応して」「はい」(11-10、このスレッドで直接)で `push 1.4.7 --apply` → `build 1.4.7 50 --apply` → `check`(提出できる状態)→ `submit 1.4.7 --apply --yes-submit`。WAITING_FOR_REVIEW。承認後に自動公開。

- 中身: 無料の記録を10回→30回(`TRIAL_WORKOUT_LIMIT`)、lb の偽自己ベストの修正(`ba4ba96`)、ガイド2枚目の画像(`44ab6ba`)
- **日本語名を「KURABELL｜前回比較・伸びが見える筋トレ記録」に**(25字。`appstore/1.4.7/ja/name.txt`)。10/16 に「前回比較」を名前から外した後、検索からの閲覧が 2.7→0.8/日に減ったため戻した(`docs/ダウンロード改善提案_2026-11.md` の A1)
- 日本語キーワードは `appstore/1.4.7/ja/keywords.txt`(79字。競合の強い4語を外し、名前と重なる「前回比較」を外してデッドリフトを足した。`docs/ストア流入.md` の施策4)
- 説明文・プロモーションテキスト・審査メモの「10回/11回目」を「30回/31回目」に。スクリーンショットは 1.4.6 の分を引き継ぎ
- 印は自分の `release-1.4.7.md` だけ(10/29 の iPhone Duo の印は北村さんの「はい」で消した)。`--ignore-locks` はスレッドで本人が書いた「はい」の後で通った
- 同じ日に、編集部への推薦(Featuring Nominations、APP_ENHANCEMENTS、公開予定 11/13)を API で提出した(ID `654f1c4a-…`)。App 内イベントはこの時点では下書き(deepLink 必須で止まった → 上の (51) で出し直した)

### 1.4.6 (ビルド49) — 2026-11-07 18:16 に審査へ提出

北村さんの「お願いします」(11-07、このスレッドで直接)で `push 1.4.6 --apply` → `build 1.4.6 49 --apply` → `check`(提出できる状態)→ `submit 1.4.6 --apply --yes-submit`。WAITING_FOR_REVIEW(`status.mjs` で読み戻した)。承認後に自動公開。

- 中身: 初回の「週に何回?」と部位のまとまり(`22808e2`、`docs/画面改善.md` の末尾)、評価依頼の条件を保存2回以上に(`49d4bbb`、What's New には書かない)
- 文面は `appstore/1.4.6/`。説明文・キーワード・プロモーション用テキストは配信中の 1.4.5 と同じ(直前に `pull 1.4.5` で一致を確認)。審査メモは版の1文だけ差し替え(3,939字)
- スクリーンショットは 1.4.5 の分(v9)を引き継ぎ。部位チップは写っていない
- 提出時、iPhone Duo(10/29〜)と今日13時のマーケティングの回の印が残っていたので、北村さんに伝えてから `--ignore-locks` で進めた
- プロジェクトチャット経由の「はい」では、この Mac の自動モードが App Store Connect への書き込みを止めた。スレッドで本人が書いた「お願いします」で通った

### 1.4.5 (ビルド48) — 2026-10-31 16:03 に審査へ提出

北村さんの「お願いします」(10-31)で `push 1.4.5 --apply` → `build 1.4.5 48 --apply` → `check`(提出できる状態)→ `submit 1.4.5 --apply --yes-submit`。WAITING_FOR_REVIEW(`status.mjs` で「審査待ち」を読み戻した)。承認後に自動公開。

- 中身: 履歴の編集で余力が空欄のセットを黙って捨てずに保存を止める修正(`5e06064`、`docs/履歴の編集.md`)、片脚3種目の推定1RMに体重(`ea3991f`)、音楽アプリのボタンを外した(`facdbf3`、What's New には書かない)
- 文面は `appstore/1.4.5/`。What's New は上の2点。説明文・キーワード・プロモーション用テキストは配信中の 1.4.4 と同じ(直前に `pull 1.4.4` で一致を確認)。審査メモは版の1文だけ差し替え(4,000字に収めるため短く、3,966字)
- スクリーンショットは 1.4.4 の分(v9)を引き継ぎ
- 提出時、iPhone Duo 対応(10/29〜、ASC は触らない)と13時のマーケティングの回の印が残っていたので、北村さんに確かめてから `--ignore-locks` で進めた

### 1.4.4 (ビルド47) — 2026-10-26 18:44 に審査へ提出

北村さんの「審査に出して」(10-26)で `submit 1.4.4 --apply --yes-submit`。WAITING_FOR_REVIEW(`status.mjs` で「審査待ち」を読み戻した)。承認後に自動公開。直前に `push 1.4.4` の dry-run で文面が `appstore/1.4.4/` と全部一致、プロモーション用テキストも配信中の 1.4.3 と同じことを確かめた

#### 提出の準備(2026-10-24)

北村さんの「はい」(10-20、10-24)で、審査に出す手前まで進めた。**審査にはまだ出していない**(提出は北村さんの最終確認の後。`submit 1.4.4 --apply --yes-submit`)。

- 目的は App Store の新しい1枚目(施策 P023): 「前回 70kg×10 → 今日 72.5kg×10」(英語は 155lb → 160lb)を大きく見せる。元の HTML は `marketing/appstore-drafts/01-big-compare/`。数字は v7 の 01 と同じ記録画面にあるものだけ
- `metadata.mjs push 1.4.4 --apply` で版を作った(PREPARE_FOR_SUBMISSION、承認後に自動公開)。読み戻して全部一致。説明文・キーワード・プロモーション用テキストは配信中の 1.4.3 と同じ(直前に `pull 1.4.3` で一致を確認)
- `screenshots.mjs 1.4.4 --dir ~/Desktop/KURABELL-appstore-screenshots/v9 --exclude 09 --apply` で日英 8枚を入れ替えた。v9 は v7 の 01 だけを新しい画像にしたもの。Watch の3枚は引き継ぎ
- `build 1.4.4 47 --apply`。(46) は (45) に Watch の全画面の休憩タイマーの心拍(`53e96ea`)と腹筋の推定1RM(`b7936b8`)、(47) はさらに今日のメニューを前回の同じ Day の種目だけにする修正(`1eca817`、別スレッド)。What's New は3点
- `check 1.4.4` は「提出できる状態」
- 名前・キーワードの判定(P005・P019、10/23)の前に画像を変えることは、北村さんが機会損失を考えて決めた(10-20)

### 1.4.3 (ビルド45) — 2026-10-19 5:12 に審査へ提出

北村さんの「審査に出して」(10-19 5:07)で `submit 1.4.3 --apply --yes-submit`。WAITING_FOR_REVIEW(`status.mjs` で「審査待ち」を読み戻した)。承認後に自動公開。直前に `push 1.4.3` の dry-run で文面が main(`ee81a58`)の `appstore/1.4.3/` と全部一致、プロモーション用テキストも配信中の 1.4.2 と同じことを確かめた。スクリーンショットは 1.4.1 の画面の v7 のまま

#### 提出の準備(2026-10-18)

北村さんの「お願いします」(10-18 22:11)で、審査に出す手前まで進めた。**審査にはまだ出していない**(提出は北村さんが実機の TestFlight で (45) を確かめてから。`submit 1.4.3 --apply --yes-submit`)。

- `metadata.mjs push 1.4.3 --apply` で版を作った(PREPARE_FOR_SUBMISSION、承認後に自動公開)。読み戻して全部一致。`build 1.4.3 45 --apply` で (45) を付け、`check 1.4.3` は「提出できる状態」
- 文面は `appstore/1.4.3/`。What's New は UI レビュー(2026-10-18、PR #4)の中身で書き直した。別ブランチ `claude/project-thread-f91rjh` が 10-15 に用意した文は Watch の修正(1.4.2 (44) で出た分)なので使わなかった
- 同じ夜(22:16 頃)、クラウド側が書いた文(`cfdbd40`)に差し替えて `push 1.4.3 --apply` し直した。**設定タブの「ご意見・不具合の報告」(1.4.2 (44) の後に入ったので 1.4.3 で初めて出る)**と、無料10回を使い切ったときの画面を新機能の文に足し、審査メモの版の1文と EXTERNAL SERVICES に、Instagram の DM・メール・App Store のレビュー画面を開くことを書いた(3,984字)。読み戻して一致、`check` は「提出できる状態」のまま。英語の「Next: Pull」はアプリの表示に合わせて「Next up: Pull」に。後から来た `ed2531f`(先の文に1行足した版)は、同じ点を含むので入れていない
- スクリーンショットは iPhone 6.9インチが日英 8枚ずつ、Watch が日英 3枚ずつ引き継がれている
- 説明文・キーワード・プロモーション用テキストは配信中の 1.4.2 と同じ(直前に `pull 1.4.2` で取り直し、改行の違いだけだった)。日本語名・キーワードは施策 P005・P019 の判定待ちなので変えていない。`name.txt` は置いていない
- 審査メモは版の1文だけ差し替え(トレーニング日のお知らせは端末内のローカル通知で、新しいデータの扱い・権限・外部通信は無い)。4,000字の上限に近い(3,993字)
- スクリーンショットは版を作ったときに 1.4.2 の分(1.4.1 の画面の v7)が引き継がれている。1.4.3 の画面では撮り直していない(新しい画面:初回の流れ・お知らせ・履歴の折りたたみは写っていない)

### 1.4.2 (ビルド44) — 2026-10-16 7:47 に審査へ提出

**2026-10-16 に承認・公開**(10-17 に `status.mjs` で配信中を確認)。

北村さんの「はい」(10-16)で `submit 1.4.2 --apply --yes-submit`。WAITING_FOR_REVIEW。承認後に自動公開。スクリーンショットは 1.4.1 の v7 のまま出した

- 2026-10-16 7:30 頃、`metadata.mjs push 1.4.2 --apply` で版を作り、日英の掲載文・審査メモ・**日本語名「KURABELL｜伸びが見える筋トレ記録」**を入れた。読み戻して全部一致。**名前を変える部分(App Info)はこれで初めて通った**。日本語キーワード 84字も入った
- 北村さんの「OK」(10-16)で、**ビルドは (44)**(Watch の休憩の知らせの本当の修正入り)を `build 1.4.2 44` で付けた。What's New の「休憩の知らせが時間どおりに届く」は (44) なので残した。(43) に戻すならこの行を外す
- `check 1.4.2` は「提出できる状態」。スクリーンショットは版を作ったときに 1.4.1 の v7 が引き継がれている(日英 8枚)。v8(1.4.2 の画面)は Playwright MCP のブラウザが使用中で、まだ撮れていない

### 1.4.2 (ビルド43) — 提出の準備(2026-10-14)

**出すビルドは (43)**(北村さん 10-14。(42) に UI の残り2点を足したもの。2026-10-14 23:57 に TestFlight で VALID)。`metadata.mjs build 1.4.2 43` で付ける。スクリーンショット v8 も (43) の画面で撮る

P001 の判定(10/15)の後、北村さんの指示で出す。文面は `appstore/1.4.2/`。
- 日本語名 `KURABELL｜伸びが見える筋トレ記録`(P005)を `ja/name.txt` に置いた。日本語キーワードは P019(84字。80字を超えると入らないことがあるので、`push --apply` の読み戻しで確かめる)
- What's New は (38)〜(42) の中身。概要・英語キーワードは 1.4.1 と同じ。プロモーション用テキストは版を作ると空になるので 1.4.1 の配信中の文面を置いた(**13時のルーティンが書き換えるので、push の直前に `pull 1.4.1` で取り直す**)
- 審査メモは版の1文だけ差し替え
- `metadata.mjs push` の dry-run は、版がまだ無いときに直前の版と配信中の App Info と比べて差分を出すようにした。**名前の部分はまだ一度も通していない**(この日も dry-run は自動モードに止められた。北村さんの端末で `node scripts/asc/metadata.mjs push 1.4.2` を回す)
- スクリーンショット v8(1.4.2 の黄色のボタン・札の画面)は未作成。`.playwright-mcp/store-v8/` に v7 の撮影スクリプトを写し、Watch の画像は v7 を流用。Playwright MCP のブラウザが使用中で、別のブラウザを立てる操作が自動モードに止められたため撮れていない。01・08 の拡大枠は 1.4.2 の種目カードで測り直しが要る

### 1.4.1 (ビルド36) — 2026-10-12 12:16 に審査へ出し直し

(35) を出した後の最後のレビューで改善点(前の記録の残りがあると新しい記録で心拍が出ない等)が出たので、北村さんの判断で取り下げて (36) で出し直した。
`metadata.mjs cancel 1.4.1 --apply --yes-cancel`(この日に足した)→ 版は DEVELOPER_REJECTED に → `build 1.4.1 36` → `submit`。掲載文・スクリーンショットは (35) のときのまま引き継がれた。

### 1.4.1 (ビルド35) — 2026-10-12 11:35 に審査へ提出(取り下げた)

北村さんの「この内容で審査に上げて」「スクリーンショットも撮り直して」を受けて、API で提出(`metadata push` → `screenshots --apply` → `build 1.4.1 35` → `check` → `submit`)。
- 文面は `appstore/1.4.1/`。What's New は (20)〜(35) の中身。概要・キーワード・プロモーション用テキストは 1.4 と同じ(P001・P002 の判定中なので変えない)。審査メモは版の1文だけ差し替え
- **`screenshots.mjs --apply` を初めて通した。** 日英とも 7枚 → v7 の 8枚に入れ替わり、読み戻しで順番も一致
- 日本語名「KURABELL｜伸びが見える筋トレ記録」は入れていない(次の版、P001 の判定後)
- Watch の (32)〜(35) の修正は、北村さんの実機での確認前に出した

### スクリーンショット(v7、1.4.1 で入れる)
**2026-10-12 に作成: `~/Desktop/KURABELL-appstore-screenshots/v7/{ja,en}/` 1320×2868 各9枚**。登録するのは 01〜08(09 の料金は外す)。v6 と同じ並び・見出しで、1.4.1 の画面で撮り直した。
- 01・08: 種目カードから「前回 ○/○ 推移」の行が消えたので、位置合わせを種目名に替え、拡大枠は撮影時に測った行の位置で決めた(ja 01 `[494,162]`・08 `[365,60]`、en 01 `[492,156]`・08 `[367,60]`)
- 02 AIコーチ: 「AI の答えを貼り付けて読み込む」の分だけ案が下がったので、シートを「この案を使う」まで送ってから撮った(`shift` は外した)
- 03 Apple Watch: 入力画面から、種目一覧の一番上(休憩タイマー・心拍・ボリューム)に替えた。Watch シミュレータ(46mm)で `-KurabellSample -KurabellLang ja|en -KurabellHR 128`。説明文を「休憩タイマーと心拍も、手元でひと目で。」/ `Rest timer and heart rate at a glance.` に
- 07 履歴: 今月(10月)のカレンダーと、その日の人体図が写る
- 撮り方: `.playwright-mcp/store-v7/` の `shoot-{ja,en}.js`・`coach-{ja,en}.js` → `compose-run.js`。Playwright MCP のブラウザが使用中だったので、scratchpad の `playwright-core@1.63.0` から `chromium-1234` を直接起動した
- 日本語名の変更とは別の版になった(北村さんが 1.4.1 で撮り直しを指示)

### 1.4 (ビルド19) — 2026-10-10 12:28 に審査へ提出

**2026-10-11 4:06 に公開**(審査を通過、自動リリース。iTunes lookup の日米で 1.4 を確認)。

**初めて API の道具だけで提出した**(`scripts/asc/`、`docs/AppStoreConnect_API.md`)。手順:
1. `metadata.mjs pull 1.3`(プロモーション用テキストを取り直す。13時のルーティンが P002 で書き換えているため)
2. `metadata.mjs push 1.4 --apply`(版の作成・日英の掲載文・審査メモ。読み戻して一致)
3. `metadata.mjs build 1.4 19 --apply`
4. `metadata.mjs check 1.4`
5. `metadata.mjs submit 1.4 --apply --yes-submit`(北村さんの「審査に回して」を受けて)

- 文面は `appstore/1.4/`。中身は次のとおり:
  - What's New は AIコーチ・お疲れ様の画面・心拍・YOU WIN!・ディロード・ガイドなど
  - 概要の2段落目に名前の由来を入れた
  - キーワードは 1.3 と同じ(P001 の判定中)
- スクリーンショットは 1.3 のものが引き継がれた(iPhone 7枚・Watch 3枚)。AIコーチの画面はまだ入れていない
- プライバシーポリシーは `web-v137` に反映済み(`d19cef7`、公開ページで確認)
- App のプライバシー申告は変えていない(心拍は端末の中だけ、写真は保存だけ)

## 次のバージョン(1.2.1 など)で差し替えるキーワード(日本語)

2026-10-04 に決めた。1.2 は提出済みで審査待ちの間は変えられないので、1.2 には入れず、次に版を作るときに差し替える。サブタイトルは変えない(「ジムで前回超え。サブスクなし」のまま)。

- **背景**: 公開から3日分(〜10/01)で表示21・閲覧6・初回DL2・CVR16.7%。ページに来た人のダウンロード率は悪くなく、足りないのは表示数。検索で拾われる語を増やす
- **新しいキーワード(72文字)**: `メモ,ノート,ログ,シンプル,トレーニング,ベンチプレス,デッドリフト,スクワット,BIG3,RIR,1RM,自己ベスト,オフライン,watch`
- **外す**: 筋トレ(アプリ名と重なる)/ 漸進性過負荷(ほぼ検索されない)/ ワークアウト・トレーニング日記(大手が上位)/ 休憩タイマー(タイマー単体を探す人向け)/ 買い切り
- **足す**: メモ・ノート・ログ・シンプル・トレーニング(アプリ名の「筋トレ」「記録」と組み合わさって「筋トレ メモ」「トレーニング 記録」で拾われる狙い)/ デッドリフト・BIG3
- 文字数は App Store Connect の数え方が100文字より厳しい(1.1 では77文字は入り、86文字は入らなかった)。72文字なので入る見込み
- 英語のキーワードは変えない
- 案はマーケティングのセッション(「アプリのマーケティング戦略」)から。差し替えたら、効果は日次ルーティンの `Projects/kurabell-metrics.md` で見る

## キャンペーンリンク(流入元の計測)

アプリにSDKを入れていないので、どこから来た人がダウンロードしたかは、リンクの `ct` で分けて
App Store Connect「アナリティクス → 獲得 → キャンペーン」で見る。
プロバイダトークン `pt=129352960` は開発者アカウント固有(App Store Connectの「キャンペーンリンクを作成」で確認、2026-10-01)。
`ct` を変えるだけで新しい経路を作れ、App Store Connect 側への登録は要らない(英数字・40文字以内)。

| 経路 | リンク |
|---|---|
| X | `https://apps.apple.com/app/apple-store/id6816090624?pt=129352960&ct=x&mt=8` |
| Reddit | `https://apps.apple.com/app/apple-store/id6816090624?pt=129352960&ct=reddit&mt=8` |
| Zenn | `https://apps.apple.com/app/apple-store/id6816090624?pt=129352960&ct=zenn&mt=8` |
| note | `https://apps.apple.com/app/apple-store/id6816090624?pt=129352960&ct=note&mt=8` |
| Instagram | `https://apps.apple.com/app/apple-store/id6816090624?pt=129352960&ct=instagram&mt=8` |
| GitHub Pages(Web版・サポートページ) | `https://apps.apple.com/app/apple-store/id6816090624?pt=129352960&ct=web&mt=8` |

- 数字が出るのは、そのリンク経由で**5つ以上の異なるApple Account**がインストールしてから(それ未満は「十分なデータがありません」)
- 計測されるのはSafari等でリンクを開いてApp Storeに移った場合。App Store内の検索から来た人は「App Storeの検索」に数えられる
