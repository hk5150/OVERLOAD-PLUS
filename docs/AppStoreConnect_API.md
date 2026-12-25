# App Store Connect API の道具(`scripts/asc/`)

2026-10-09 に作った。これまで Chrome で App Store Connect の画面を操作していた作業を、API で行う。画面の作業では次の罠を踏んでいた:
- 入力の途中でログインが切れる
- 「⋯」「✕」が無効な文字で保存できない
- メディアマネージャーで欄が畳まれる
- 別のセッションと同時に入力してぶつかる

キーはリポジトリに置かない。`~/.appstoreconnect/kurabell.json` と `private_keys/AuthKey_<keyId>.p8` を使う。日次の指標取得・`npm run ios:upload` と同じキー。

**書き込む操作は、どれも `--apply` を付けたときだけ行う。** 付けなければ、何をするか(差分)を表示して終わる。
`--apply` のときは `.locks/` に印があると止まる(自分の印なら `--ignore-locks`)。審査への提出は、さらに `--yes-submit` が要る。

| やること | コマンド |
|---|---|
| 審査・配信・ビルドの状態(前回から変わったことを先頭に) | `node scripts/asc/status.mjs`(`--json` はルーティン用) |
| 今の掲載情報をファイルに写す | `node scripts/asc/metadata.mjs pull 1.3` → `appstore/1.3/` |
| 掲載情報を入れる(版が無ければ作る。読み戻して確かめる) | `node scripts/asc/metadata.mjs push 1.4 --apply` |
| アプリ名・サブタイトルを変える | `appstore/<版>/ja/name.txt`(`subtitle.txt`)を置いて同じ `push`。App Info 側の項目で、版が審査中・配信中の間はロックされる(2026-10-10 に追加。**まだ一度も通していない**) |
| 版にビルドを付ける | `node scripts/asc/metadata.mjs build 1.4 17 --apply` |
| 提出できる状態か確かめる | `node scripts/asc/metadata.mjs check 1.4` |
| 審査へ提出(**北村さんの確認を取ってから**) | `node scripts/asc/metadata.mjs submit 1.4 --apply --yes-submit` |
| 審査を取り下げる(**確認を取ってから**。版は DEVELOPER_REJECTED に戻り、ビルドを付け替えて出し直せる) | `node scripts/asc/metadata.mjs cancel 1.4.1 --apply --yes-cancel` |
| TestFlight の処理を待って「テスト内容」を入れる | `node scripts/asc/testflight.mjs 17 --wait --apply`(`ios:upload` の最後で自動) |
| スクリーンショットを丸ごと入れ替える | `node scripts/asc/screenshots.mjs 1.4 --dir ~/Desktop/KURABELL-appstore-screenshots/v5 --exclude 08 --apply` |
| カスタムプロダクトページの下書きを作る(審査には出さない。2026-12-19 に3枚を作り、読み戻しで一致) | `node scripts/asc/product-pages.mjs --apply`(文面は `appstore/product-pages/pages.json`、考え方は `docs/次の施策_2026-12.md`) |
| 毎朝 Gmail に送る詳しい報告の本文(公開中の4本の DL・課金・新着レビュー、国・端末・アップデート、KURABELL・HEART HIIT の表示/閲覧/CVR/流入元) | `node scripts/asc/daily-detail.mjs --days 14` |
| アプリごとの日次ダウンロード・課金・新着レビュー(公開中の4本、読むだけ) | `node scripts/asc/downloads.mjs --days 7`(`--json`・`--md` もある。アプリの並びと読み方は `scripts/asc/apps.mjs`) |
| カスタマーレビューを読む(既定は KURABELL、`--all` で公開中の4本) / 返信(**確認を取ってから**) | `node scripts/asc/reviews.mjs` / `reviews.mjs --all` / `reviews.mjs reply <id> --text "…" --apply` |

## 掲載情報のファイル(`appstore/<版>/`)
- `ja/` と `en-US/` に `description.txt`・`keywords.txt`・`promotional_text.txt`・`whats_new.txt`
- `review_notes.txt`(審査メモ。連絡先は App Store Connect 側のまま)
- `testflight_ja.txt`(TestFlight の「テスト内容」)

無いファイルの項目は触らない。サブタイトル・アプリ名は扱わない(変えないと決めている)。
**`APPSTORE.md` は経緯と判断の記録、`appstore/<版>/` は実際に入れる文面**、と分ける。次の版は、前の版のフォルダを写してから直す。

**プロモーション用テキストは、13時のルーティンが配信中の版を API で書き換えることがある**(施策ボード `Projects/kurabell-pdca.md`)。
新しい版に `push` する直前に `metadata.mjs pull <配信中の版>` で今の文面を取り直し、`appstore/<新しい版>/*/promotional_text.txt` に写すこと。
古い文面のまま入れると、実施中の施策を黙って元に戻してしまう(2026-10-10 に P002 で気づいた)。

## 日次ルーティンとの関係
「【毎日12時】KURABELL App Store実績」が `status.mjs --json` と `reviews.mjs --json` を読む(審査の変化・差し戻し・新しいレビューの報告)。
前回の状態は `~/Library/Caches/kurabell-asc/` に残る(キーの置き場の `~/.appstoreconnect/` には書かない)。ルーティンは `--apply` を使わない。

## 確かめたこと・まだのこと(2026-10-09)
- 確かめた:
  - `status`・`reviews`(読むだけ)
  - `metadata pull 1.3`。`push 1.3` でも差分が出ず、往復で一致する
  - `testflight 17 --apply`(1.4 (17) に「テスト内容」を入れ、読み戻して一致)
  - `screenshots`(差分の表示まで)
- 2026-10-10 に確かめた: `metadata push --apply`(版の作成から)・`build`・`submit`。1.4 (19) をこれで審査に出した
- 2026-10-12 に確かめた: `screenshots --apply`(1.4.1 で日英8枚を入れ替え、読み戻しで順番も一致)
- まだ: なし。
  失敗したら、画面で直してから、このファイルに罠を書き足す

## 毎朝のダウンロード報告を API に移す(2026-11-06)
- 06:00 のダウンロード報告(KURABELL・HEART HIIT)は、ブラウザのサインインが2段階認証で止まり、11/5・11/6 の朝に数字が取れなかった。
  この報告は Mac の定時タスクにも claude.ai のルーティンにも無く、Meta のミューズ側で動いている。
- **新しいキーは発行しない。** HEART HIIT(6821939071)は KURABELL と同じチームで、売上レポートはベンダー番号単位なので、今のキーで両方読める。
  `.p8` は秘密鍵なので、チャット(ミューズを含む)には渡さない。
- `scripts/asc/downloads.mjs` を足した。初回DL(1系)と再DL(3系)をアプリごとに日次で出す。数字は `kurabell-metrics.mjs` の sales と一致を確認済み。
- 罠: 日次の売上レポートは太平洋時間の1日ぶんで、出るのは日本時間で翌日の昼以降。**06:00 の時点では2日前までしか出ていないことが多い**(11/6 12時台で最新は 11/3)。
  DLが0件の日もレポート自体が無く 404 になるので、「-」を0と読まない。
- 11/6 北村さんの判断で、ミューズ側の報告は残したまま、この Mac にも 06:00 の報告を作った。
  launchd の `com.kurabell.downloads`(`scripts/asc/com.kurabell.downloads.plist` → `downloads-morning.sh`)が
  `reports/downloads/latest.md` を書き直し(2026-11-19 から Obsidian には写さない。06:10 の定時タスクが Notion の「日次ダウンロード」に写す)、Mac に通知を出す。Claude を使わないので許可の確認で止まらない。
  Mac が寝ていた日は起きたときに1回動く。ログは `reports/downloads/`(gitに入れない)。11/6 に手動で1回動かして確認済み。
- 11/6 北村さんの判断で、ミューズにも API で確認させる。ミューズ用のキーは Mac のキーと分け、役割は「Sales」(売上とトレンドのレポートが読める最小の役割)で新しく発行する。Mac のキー(Admin)は渡さない。分けておけば、片方だけ失効できる。
- 11/6 北村さんの依頼で、毎朝 06:10 の定時タスク「【毎朝6時】KURABELL・HEART HIIT のDLをGmailへ」(`kurabell-downloads-gmail`)が `downloads.mjs` の結果を北村さんの Gmail に送る。ミューズは Gmail で読む。宛先は本人のアドレスだけ。11/6 に同じ形の試しのメールを1通送った。定時タスクとしてはまだ一度も動いていない(初回に Gmail の許可の確認で止まるかもしれない。12時のルーティンが点検する)。
- `downloads.mjs` は Apple の 500 を3回まで取り直す(11/6 に1回出た)。11/6 の昼は 500 が続けて出て、`~/.appstoreconnect/kurabell-metrics.mjs`(取り直しが無い)も2回続けて落ちた。12時のルーティンが止まったら、まずこれを疑う。
- 12/25 北村さんの依頼で、毎朝の数字(`downloads.mjs`・`daily-detail.mjs`)と `reviews.mjs --all` を公開中の4本(KURABELL・HEART HIIT・100マスクエスト 6830072874・Karapal 6830049856)に広げた。共通部分は `apps.mjs`。課金は親アプリの SKU(`Parent Identifier`)で振り分ける(以前は全部 KURABELL に寄せていた)。2日たってもレポートが無い日は0件として0を入れる。分析レポート(表示・閲覧)は依頼を出してある KURABELL・HEART HIIT だけ。12時のルーティンの `reviews.mjs --json` は KURABELL だけのまま(「新」の数え方を変えないため、`--all` は別のファイルで数える)。
- 11/6 北村さんの「もうちょっと詳細データ」で、Gmail の本文を `daily-detail.mjs` の出力に替えた(試しの詳細版を1通送信済み)。11/6 北村さんの「はい」で HEART HIIT の分析レポートの依頼(ONGOING、id `f2b2f779-…`)を API で作った(印を作って消した)。最初のデータまで1〜2日。`daily-detail.mjs` は依頼をアプリから API でたどるので、`kurabell.json` には足していない。
- 11/6 北村さんの「自分なりの分析と改善策を考えてメールに書いて」で、Gmail の定時タスクが本文の末尾に「Claude の分析と改善策」(現状・変化と理由の見当・改善策1〜2個・HEART HIIT)を書くようにした。材料は施策ボード・12時の分析・Instagram/TikTok の数字・前日の自分の案。提案はメールの中だけで、施策ボードには書かない。見本を1通送信済み。
- 11/6 北村さんの指示で、ミューズとのメール往復の自己改善サイクルにした。毎朝の定時タスクが同じ Gmail スレッド(ID は `reports/downloads/gmail-thread-id.txt`)に報告を送り、
  ミューズの返信を翌朝読んで、施策ボードに採用・見送り・保留を「出典: Muse」で残す。月曜は週次振り返りと「提案の出し方」の修正(ボード末尾の節)。
  ボードの判定欄は12時のルーティンのまま(朝のタスクは仮判定をメールに書くだけ)。初回分は P027〜P030 として手で取り込んだ。
  Instagram のプロフィール閲覧→リンクのタップは `marketing/tools/ig-funnel.py`(ミューズの提案 P029)。
- 罠: 11/6 の私のメールで「P019 が採用のまま止まっている」と書いたが誤りだった(1.4.2 で実施・判定済み)。ボードの状態欄だけで判断せず、メモの経緯まで読むこと。
- 残り(参考): ミューズ側の報告は、ブラウザのサインインのままなら引き続き止まる。直すなら、ミューズの報告を上のノートを読む形に変えるのが安全(キーは渡さない)。
