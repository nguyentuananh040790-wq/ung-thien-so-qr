import glob
import json
import os
import subprocess
import time
import urllib.request
import urllib.error

OUT_DIR = "audio"

VBEE_APP_ID = os.environ.get("VBEE_APP_ID", "").strip()
VBEE_ACCESS_TOKEN = os.environ.get("VBEE_ACCESS_TOKEN", "").strip()
VBEE_VOICE_CODE = os.environ.get("VBEE_VOICE_CODE", "").strip() or "n_hanoi_male_protrainer_education_vc"
VBEE_SPEED = float(os.environ.get("VBEE_SPEED", "1.0"))

VBEE_TTS_URL = "https://vbee.vn/api/v1/tts"

def load_slides_from_js(js_path="slides.js"):
    node_code = (
        "const fs = require('fs');"
        "const vm = require('vm');"
        f"const code = fs.readFileSync({json.dumps(js_path)}, 'utf8');"
        "const out = vm.runInNewContext("
        "  code + '\\n;({ SLIDES: typeof SLIDES !== \"undefined\" ? SLIDES : [] });'"
        ");"
        "process.stdout.write(JSON.stringify(out.SLIDES));"
    )
    raw = subprocess.check_output(["node", "-e", node_code], text=True)
    return json.loads(raw)

def vbee_request(url, method="GET", payload=None):
    headers = {
        "Authorization": f"Bearer {VBEE_ACCESS_TOKEN}",
        "Content-Type": "application/json",
    }
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads([invalid URL]().decode("utf-8"))

def synthesize_with_vbee(index, slide, version):
    text = (slide.get("voice") or "").strip()
    if not text:
        title = (slide.get("title") or "").strip()
        bullets = ". ".join((slide.get("bullets") or []))
        text = f"{title}. {bullets}".strip()

    # 1. Gửi yêu cầu chuyển văn bản sang giọng nói (POST)
    create_payload = {
        "app_id": VBEE_APP_ID,
        "response_type": "indirect",
        "callback_url": "https://example.com/vbee-callback",
        "input_text": text,
        "voice_code": VBEE_VOICE_CODE,
        "audio_type": "mp3",
        "bitrate": 128,
        "speed_rate": VBEE_SPEED,
    }
    res = vbee_request(VBEE_TTS_URL, method="POST", payload=create_payload)
    if res.get("status") != 1:
        raise RuntimeError(f"Vbee tạo audio thất bại (Slide {index + 1:02d}): {res}")

    request_id = res["result"]["request_id"]

    # 2. Chờ Vbee xử lý xong và lấy audio_link (GET polling)
    audio_link = None
    for _ in range(40):
        time.sleep(1.5)
        poll = vbee_request(f"{VBEE_TTS_URL}/{request_id}", method="GET")
        result = poll.get("result") or {}
        status = result.get("status")
        if status == "SUCCESS" and result.get("audio_link"):
            audio_link = result["audio_link"]
            break
        if status in ("FAILURE", "FAILED", "ERROR"):
            raise RuntimeError(f"Vbee xử lý lỗi (Slide {index + 1:02d}): {poll}")

    if not audio_link:
        raise TimeoutError(f"Vbee quá thời gian chờ ở Slide {index + 1:02d} (request_id={request_id})")

    # 3. Tải ngay file MP3 về thư mục audio/ (link Vbee chỉ sống 3 phút)
    filename = f"s{index + 1:02d}.mp3"
    filepath = os.path.join(OUT_DIR, filename)
    urllib.request.urlretrieve(audio_link, filepath)

    print(f"[OK - Vbee] Slide {index + 1:02d} -> {filepath} (voice={VBEE_VOICE_CODE}, {len(text.split())} từ)")
    return str(index), f"./{OUT_DIR}/{filename}?v={version}"

def main():
    if not VBEE_APP_ID or not VBEE_ACCESS_TOKEN:
        raise EnvironmentError(
            "Thiếu VBEE_APP_ID hoặc VBEE_ACCESS_TOKEN trong GitHub Secrets!"
        )

    slides = load_slides_from_js("slides.js")
    if not slides:
        print("Không tìm thấy SLIDES trong slides.js")
        return

    os.makedirs(OUT_DIR, exist_ok=True)
    for old_file in glob.glob(os.path.join(OUT_DIR, "s*.mp3")):
        os.remove(old_file)

    version = str(int(time.time()))
    manifest_files = {}

    for idx, slide in enumerate(slides):
        key, url = synthesize_with_vbee(idx, slide, version)
        manifest_files[key] = url
        time.sleep(0.5)

    manifest = {
        "version": version,
        "engine": "vbee",
        "voice": VBEE_VOICE_CODE,
        "count": len(manifest_files),
        "files": manifest_files,
    }
    with open(os.path.join(OUT_DIR, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    print(f"Hoàn tất thu âm {len(manifest_files)} slide bằng Vbee ({VBEE_VOICE_CODE}).")

if __name__ == "__main__":
    main()
