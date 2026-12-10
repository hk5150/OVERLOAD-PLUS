#!/bin/bash
# 朝の4役(marketing/roles/)が無人で使う入口。reel.sh に無いものだけをここに置く。
# 無人の回は許可の一覧に無い形のコマンドで止まるので、許可の一覧には
# `Bash(/Users/hajimekitamura/OVERLOAD-PLUS/marketing/tools/morning.sh *)` の1行で入れる。
# 使い方:
#   morning.sh grid <出力.png> <画像>...        画像を高さ540にそろえて横に並べた1枚を作る(カバーの並びの確認用)
#   morning.sh gain <入力.mp4> <出力.mp4> <dB>   音量を dB だけ上げ下げした別の mp4 を作る(映像はそのまま)
#   morning.sh unlock                           朝の4役の作業中の印(.locks/morning-sns.md)を消す
#   morning.sh caption <caption.txt>...         キャプションの長さとタグ数を確かめ、ファイルごとに OK か理由を出す
#   morning.sh abstract <PMID>...               PubMed の抄録を eutils から読んで出す(数字の PMID だけ受ける)
#   morning.sh transcribe <mp4> <出力.txt> <ja|en>  ナレーションを書き起こす(whisper.cpp。音声を耳で確かめる代わり)
#   morning.sh img <出力.png> <英語のプロンプト>  写真を1枚(9:16)。Antigravity(agy)の Nano Banana で作り、失敗したら Genspark(gsk img)
# 入力のファイルは消さない・上書きしない。
set -euo pipefail

LOCK="/Users/hajimekitamura/OVERLOAD-PLUS/.locks/morning-sns.md"

cmd="${1:-}"; shift || true
case "$cmd" in
  grid)
    [ $# -ge 3 ] || { echo "使い方: morning.sh grid <出力.png> <画像> <画像>..." >&2; exit 2; }
    out="$1"; shift
    args=(); filters=""; labels=""
    i=0
    for img in "$@"; do
      args+=(-i "$img")
      filters+="[$i:v]scale=-2:540[v$i];"
      labels+="[v$i]"
      i=$((i+1))
    done
    mkdir -p "$(dirname "$out")"
    ffmpeg -loglevel error -y "${args[@]}" -filter_complex "${filters}${labels}hstack=inputs=$i" -frames:v 1 "$out"
    echo "$out"
    ;;
  gain)
    [ $# -eq 3 ] || { echo "使い方: morning.sh gain <入力.mp4> <出力.mp4> <dB>" >&2; exit 2; }
    in="$1"; out="$2"; db="$3"
    [ "$in" != "$out" ] || { echo "入力と出力を同じにしない" >&2; exit 2; }
    [ ! -e "$out" ] || { echo "出力がもうある: $out" >&2; exit 2; }
    ffmpeg -loglevel error -i "$in" -c:v copy -af "volume=${db}dB" -c:a aac -b:a 192k "$out"
    ffmpeg -hide_banner -nostats -i "$out" -af volumedetect -vn -f null - 2>&1 | grep -E 'mean_volume|max_volume' | sed -e 's/.*\] //'
    ;;
  unlock)
    rm -f "$LOCK"
    echo "消した: $LOCK"
    ;;
  caption)
    # validate_caption は問題が無いと何も返さない。2026-11-09 の品質チェックは結果を見ようと print() で包み、
    # 許可の一覧の形から外れて確認待ちになり、2回とも止まった。結果はここで文字にして出す。
    [ $# -ge 1 ] || { echo "使い方: morning.sh caption <caption.txt>..." >&2; exit 2; }
    /Users/hajimekitamura/Insta/.venv/bin/python - "$@" <<'PY'
import sys
sys.path.insert(0, "/Users/hajimekitamura/Insta/scripts")
import ig_client
failed = False
for path in sys.argv[1:]:
    text = open(path, encoding="utf-8").read()
    try:
        ig_client.validate_caption(text)
        print(f"OK {len(text)}文字 タグ{text.count('#')}個 {path}")
    except Exception as e:
        failed = True
        print(f"NG {e} {path}")
sys.exit(1 if failed else 0)
PY
    ;;
  abstract)
    [ $# -ge 1 ] || { echo "使い方: morning.sh abstract <PMID>..." >&2; exit 2; }
    for id in "$@"; do
      [[ "$id" =~ ^[0-9]+$ ]] || { echo "PMID は数字だけ: $id" >&2; exit 2; }
      echo "=== PMID $id"
      curl -sS --fail --max-time 60 "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=$id&rettype=abstract&retmode=text"
      echo
    done
    ;;
  img)
    # 2026-12-11 北村さん「基本的に画像は Antigravity で作って、ナレーションは Genspark で」「API は使わず、Antigravity と連携して」。
    # 12/08〜12/10 は Genspark のクレジット切れで写真が作れず、制作が止まった。Antigravity(Nano Banana)を先に試し、だめなら Genspark。
    # agy は北村さんの Antigravity のログイン(Google AI Pro)で動く。11/26 の「Claude から agy を呼ばない」は 12/11 に北村さんが撤回した
    # (規約上のリスクは説明済み)。Nano Banana は混雑(503)が数十分続くことがある(12/11 0時台)。agy に読み上げは無い。
    [ $# -eq 2 ] || { echo "使い方: morning.sh img <出力.png> <英語のプロンプト>" >&2; exit 2; }
    out="$1"; prompt="$2"
    [ ! -e "$out" ] || { echo "出力がもうある: $out" >&2; exit 2; }
    mkdir -p "$(dirname "$out")"; dir="$(cd "$(dirname "$out")" && pwd)"
    out="$dir/$(basename "$out")"
    via=""
    for try_ in 1 2; do
      perl -e 'alarm shift; exec @ARGV' 600 /Users/hajimekitamura/.local/bin/agy --model gemini-4-neon-medium --print-timeout 540s --add-dir "$dir" \
        -p "画像を1枚だけ生成して、$out に保存してください。縦長 9:16。他のファイルは作らないでください。画像生成が混雑で失敗したら、2分待って2回までやり直してください。終わったら、保存したファイルの絶対パスだけを1行で答えてください。保存できなかったときは「失敗」と理由を1行で答えてください。プロンプト: $prompt" \
        >"$dir/.agy-img.log" 2>&1 || true
      [ -s "$out" ] && { via="Antigravity"; break; }
      echo "img: Antigravity の $try_ 回目は作れなかった: $(tail -3 "$dir/.agy-img.log" | tr '\n' ' ')" >&2
      [ "$try_" -lt 2 ] && sleep 180
    done
    rm -f "$dir/.agy-img.log"
    if [ -z "$via" ]; then
      rm -f "$out"
      echo "img: Antigravity で作れなかった。Genspark に切り替える" >&2
      if perl -e 'alarm shift; exec @ARGV' 300 gsk img "$prompt" -r 9:16 -o "$out" >/dev/null 2>&1 && [ -s "$out" ]; then
        via="Genspark"
      else
        rm -f "$out"
        echo "img: Antigravity でも Genspark でも作れなかった" >&2
        exit 1
      fi
    fi
    # 名前どおり PNG にそろえる(JPEG で保存されることがある。reel.html・covers.json はファイル名で指す)
    if [ "$(head -c 4 "$out" | xxd -p)" != "89504e47" ]; then
      sips -s format png "$out" --out "$out.tmp.png" >/dev/null && mv "$out.tmp.png" "$out"
    fi
    echo "$out $(sips -g pixelWidth -g pixelHeight "$out" | awk '/pixel/{printf "%s ", $2}')($via)"
    ;;
  transcribe)
    # 2026-11-13 品質チェックが4回続けて「音声を誰も聞いていない」と指摘した。読み間違い(数字・英語・「クラベル」)を拾うため、
    # 書き起こした文を台本と照らす。BGM の無い narr.mp4 を渡すと精度が上がる。
    [ $# -eq 3 ] || { echo "使い方: morning.sh transcribe <mp4> <出力.txt> <ja|en>" >&2; exit 2; }
    in="$1"; out="$2"; lang="$3"
    [[ "$lang" == ja || "$lang" == en ]] || { echo "言語は ja か en" >&2; exit 2; }
    [[ "$out" == *.txt ]] || { echo "出力は .txt" >&2; exit 2; }
    model="/Users/hajimekitamura/.cache/whisper/ggml-large-v3-turbo-q5_0.bin"
    [ -f "$model" ] || { echo "モデルが無い: $model" >&2; exit 2; }
    hint="クラベル(KURABELL)は筋トレ記録アプリ。"   # 無いと固有名詞を「比べるなら」と書き起こす
    [ "$lang" = en ] && hint="KURABELL is a workout log app."
    tmp="$(mktemp -d)"
    trap 'rm -rf "$tmp"' EXIT
    ffmpeg -loglevel error -y -i "$in" -vn -ar 16000 -ac 1 -c:a pcm_s16le "$tmp/a.wav"
    mkdir -p "$(dirname "$out")"
    /opt/homebrew/bin/whisper-cli -m "$model" -l "$lang" -f "$tmp/a.wav" -otxt -of "${out%.txt}" -np --prompt "$hint" >/dev/null 2>&1
    cat "$out"
    ;;
  *)
    sed -n '2,13p' "$0" | sed 's/^# \{0,1\}//'
    exit 2
    ;;
esac
