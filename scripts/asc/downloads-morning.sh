#!/bin/zsh
# 毎朝 06:00 のダウンロード報告(launchd: scripts/asc/com.kurabell.downloads.plist)。
# API で公開中の4本(KURABELL・HEART HIIT・100マスクエスト・Karapal、2026-12-25 から)の日次DL・課金・新着レビューを読み、reports/downloads/latest.md を書き直して、Mac に通知を出す。
# 2026-11-19 から正は Notion の「日次ダウンロード」。06:10 の定時タスクが latest.md を Notion に写す(launchd は Notion に書けない。docs/Notion運用データ.md)。
# Obsidian の Projects/app-downloads-daily.md へのコピーはやめた(ノートは残してある)。
# ブラウザのサインインを使わないので、2段階認証では止まらない。
set -u
REPO="$HOME/OVERLOAD-PLUS"
LOG="$REPO/reports/downloads/run.log"
mkdir -p "$REPO/reports/downloads"
cd "$REPO" || exit 1
echo "=== $(date '+%F %T')" >> "$LOG"
if /usr/local/bin/node scripts/asc/downloads.mjs --days 14 --md > "$REPO/reports/downloads/latest.md" 2>> "$LOG"; then
  NOTE="$REPO/reports/downloads/latest.md"
  # 最新のデータがある日の行を通知に出す
  LATEST=$(grep -o '最新のデータ: \*\*[^*]*' "$NOTE" | sed 's/.*\*\*//')
  ROW=$(grep "^| $LATEST |" "$NOTE" | sed 's/^| //; s/ |$//')
  /usr/bin/osascript -e "display notification \"$ROW(レポート | KURABELL | HEART HIIT | 100マスクエスト | Karapal | レビュー、初回/再/課金)\" with title \"ダウンロード報告 $LATEST\"" 2>> "$LOG"
  echo "ok latest=$LATEST" >> "$LOG"
else
  /usr/bin/osascript -e 'display notification "API の読み取りに失敗。reports/downloads/run.log を見てください" with title "ダウンロード報告 失敗"'
  echo "failed" >> "$LOG"
fi
# 継続の数字(セッション・削除)。12時のルーティンが毎週月曜にこのファイルを読む(ルーティンからは node を直接呼ばない。許可の一覧に無く、無人の回が止まるため)
if /usr/local/bin/node scripts/asc/usage.mjs > "$REPO/reports/downloads/usage.txt.tmp" 2>> "$LOG"; then
  mv "$REPO/reports/downloads/usage.txt.tmp" "$REPO/reports/downloads/usage.txt"
  echo "usage ok" >> "$LOG"
else
  echo "usage failed" >> "$LOG"
fi
