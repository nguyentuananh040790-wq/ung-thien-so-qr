import asyncio
import glob
import json
import os
import subprocess
import time
import edge_tts

# Khớp giọng BTV Nam miền Bắc trầm ấm với live.html v3.1
# live.html: Microsoft NamMinh Online (Natural), rate = 0.94, pitch = 0.90
VOICE = "vi-VN-NamMinhNeural"
RATE = "-6%"     # Tương ứng rate = 0.94 (khoan thai, rõ chữ)
PITCH = "-8Hz"   # Tương ứng pitch = 0.90 (trầm ấm kiểu BTV thời sự miền Bắc)
VOLUME = "+0%"

OUT_DIR = "audio"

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

async def synthesize_slide(index, slide, version, retries=3):
    text = (slide.get("voice") or "").strip()
    if not text:
        title = (slide.get("title") or "").strip()
        bullets = ". ".join((slide.get("bullets") or []))
        text = f"{title}. {bullets}".strip()

    filename = f"s{index + 1:02d}.mp3"
    filepath = os.path.join(OUT_DIR, filename)

    for attempt in range(1, retries + 1):
        try:
            communicate = edge_tts.Communicate(
                text=text,
                voice=VOICE,
                rate=RATE,
                pitch=PITCH,
                volume=VOLUME,
            )
            await communicate.save(filepath)
            print(f"[OK] Slide {index + 1:02d} -> {filepath} ({len(text.split())} từ)")
            return str(index), f"./{OUT_DIR}/{filename}?v={version}"
        except Exception as exc:
            print(f"[Cảnh báo] Slide {index + 1:02d} lỗi lần {attempt}/{retries}: {exc}")
            if attempt == retries:
                raise
            await asyncio.sleep(1.5 * attempt)

async def main():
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
        key, url = await synthesize_slide(idx, slide, version)
        manifest_files[key] = url
        await asyncio.sleep(0.3)

    manifest = {
        "version": version,
        "voice": VOICE,
        "rate": RATE,
        "pitch": PITCH,
        "count": len(manifest_files),
        "files": manifest_files,
    }
    with open(os.path.join(OUT_DIR, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    print(f"Hoàn tất thu âm {len(manifest_files)} slide giọng BTV Nam miền Bắc (version={version}).")

if __name__ == "__main__":
    asyncio.run(main())
