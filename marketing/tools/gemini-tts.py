#!/usr/bin/env python3
"""Genspark が使えないときのナレーション: Gemini API の TTS を直接呼ぶ(無料枠だけで使う)。

2026-12-11 北村さん「Gemini API で無料の枠内で作ってください」。写真は Antigravity、ナレーションは Genspark が基本で、
Genspark が音声を返さなかったときだけ tts.sh から呼ばれる。モデルと声は Genspark 経由と同じ(gemini-3.8-flash-tts・Charon)。

使い方: gemini-tts.py <出力.wav> <読む文> <話し方の指示> [声]
  出力は 24kHz・モノラル・16bit の WAV(tts.sh が mp3 にする)

API キー: ファイル ~/.config/kurabell/gemini-api-key(1行。chmod 600)か、環境変数 GEMINI_API_KEY。キーの中身は表示しない。
  **課金を設定していないプロジェクトのキーを使う**(無料枠の上限に当たったら 429 で失敗するだけで、お金はかからない)。
書式は https://aistudio.google.com/docs/speech-generation(2026-12-11 に読んだ Interactions API)。
終了コード: 0 成功 / 3 キーが無い / 1 API の失敗(429 = 無料枠の上限)。
"""
import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request
import wave

ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions"
KEY_FILE = os.path.expanduser("~/.config/kurabell/gemini-api-key")


def api_key():
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key and os.path.exists(KEY_FILE):
        with open(KEY_FILE, encoding="utf-8") as f:
            key = f.read().strip()
    if not key:
        print(f"gemini-tts: API キーが無い({KEY_FILE})", file=sys.stderr)
        sys.exit(3)
    return key


def find_audio(resp):
    found = []

    def walk(x):
        if isinstance(x, dict):
            if x.get("type") == "audio" and isinstance(x.get("data"), str):
                found.append(x["data"])
            for v in x.values():
                walk(v)
        elif isinstance(x, list):
            for v in x:
                walk(v)

    walk(resp)
    if not found:
        keys = list(resp.keys()) if isinstance(resp, dict) else type(resp).__name__
        print(f"gemini-tts: 応答に音声が無い(キー: {keys})", file=sys.stderr)
        sys.exit(1)
    return base64.b64decode(found[-1])


def main():
    if len(sys.argv) not in (4, 5):
        print(__doc__, file=sys.stderr)
        sys.exit(2)
    out, text, style = sys.argv[1:4]
    voice = sys.argv[4] if len(sys.argv) == 5 else "Charon"
    body = {
        "model": os.environ.get("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts"),
        "input": [{
            "type": "user_input",
            "content": [{
                "type": "text",
                "text": text,
                "annotations": [{"type": "speech_metadata", "style": style}],
            }],
        }],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": [{"voice": voice}]},
    }
    data = json.dumps(body).encode("utf-8")
    headers = {"x-goog-api-key": api_key(), "Content-Type": "application/json"}
    resp = None
    for attempt in range(4):
        req = urllib.request.Request(ENDPOINT, data=data, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                resp = json.load(r)
            break
        except urllib.error.HTTPError as e:
            detail = e.read().decode("utf-8", "replace")[:600]
            # 無料枠は1分に3回まで(2026-12-12 に当たった)。1分の上限なら待ってやり直す。1日の上限なら待っても戻らないので終わる
            if e.code == 429 and "per minute" in detail and attempt < 3:
                print("gemini-tts: 無料枠の1分の上限。65秒待ってやり直す", file=sys.stderr)
                time.sleep(65)
                continue
            note = "(無料枠の上限)" if e.code == 429 else ""
            print(f"gemini-tts: HTTP {e.code}{note} {detail}", file=sys.stderr)
            sys.exit(1)
        except Exception as e:
            print(f"gemini-tts: 通信に失敗: {e}", file=sys.stderr)
            sys.exit(1)
    raw = find_audio(resp)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    if raw.startswith(b"RIFF"):
        with open(out, "wb") as f:
            f.write(raw)
    else:  # 見出しの無い 16bit PCM(audio/l16)なら WAV に包む
        with wave.open(out, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(24000)
            w.writeframes(raw)
    print(out)


if __name__ == "__main__":
    main()
