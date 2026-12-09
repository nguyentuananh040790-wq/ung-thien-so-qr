import asyncio
import glob
import json
import os
import subprocess
import time
import edge_tts

# Dự phòng nếu không có GEMINI_API_KEY
VOICE = "vi-VN-NamMinhNeural"
RATE = "-3%"
PITCH = "-10Hz"
VOLUME = "+0%"

OUT_DIR = "audio"
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()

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

def synthesize_with_gemini(text, filepath):
    """Dùng Gemini TTS tạo giọng BTV Nam miền Bắc chuẩn Hà Nội, trầm ấm."""
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=GEMINI_API_KEY)
    prompt = (
        "Đọc chính xác nguyên văn bản tin sau bằng giọng nam biên tập viên thời sự "
        "miền Bắc chuẩn Hà Nội, giọng trầm ấm, điềm đạm, truyền cảm, rõ chữ, "
        "phát âm chuẩn thanh điệu miền Bắc, không thêm bớt lời:\n\n" + text
    )
    resp = client.models.generate_content(
        model="gemini-2.5-flash-preview-tts",
        contents=prompt,
        config=types.GenerateContentConfig(
            response_modalities=["AUDIO"],
            speech_config=types.SpeechConfig(
                voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(
                        voice_name="Charon"  # Giọng nam trầm ấm chuẩn tin tức (hoặc Algenib / Orus)
                    )
                )
            ),
        ),
    )
    pcm_bytes = resp.candidates[0].content.parts[0].inline_data.data
    subprocess.run(
        [
            "ffmpeg", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1",
            "-i", "pipe:0", "-b:a", "128k", filepath,
        ],
        input=pcm_bytes,
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

async def synthesize_slide(index, slide, version, retries=3):
    text = (slide.get("voice") or "").strip()
    if not text:
        title = (slide.get("title") or "").strip()
        bullets = ". ".join((slide.get("bullets") or []))
        text = f"{title}. {bullets}".strip()

    filename = f"s{index + 1:02d}.mp3"
    filepath = os.path.join(OUT_DIR, filename)

    # Ưu tiên tuyệt đối Gemini TTS giọng Nam miền Bắc chuẩn Hà Nội
    if GEMINI_API_KEY:
        for g_attempt in range(1, 3):
            try:
                synthesize_with_gemini(text, filepath)
                print(f"[OK - Gemini TTS] Slide {index + 1:02d} -> {filepath}")
                return str(index), f"./{OUT_DIR}/{filename}?v={version}"
            except Exception as exc:
                print(f"[Cảnh báo Gemini] Slide {index + 1:02d} lần {g_attempt}/2: {exc}")
                if g_attempt < 2:
                    await asyncio.sleep(10)

    # Dự phòng Edge TTS nếu Gemini lỗi hoặc chưa cấu hình GEMINI_API_KEY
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
            print(f"[OK - Edge Fallback] Slide {index + 1:02d} -> {filepath}")
            return str(index), f"./{OUT_DIR}/{filename}?v={version}"
        except Exception as exc:
            print(f"[Cảnh báo Edge] Slide {index + 1:02d} lần {attempt}/{retries}: {exc}")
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
        await asyncio.sleep(4.5 if GEMINI_API_KEY else 0.4)

    manifest = {
        "version": version,
        "engine": "gemini-tts" if GEMINI_API_KEY else "edge-tts",
        "voice": "Charon (Nam miền Bắc)" if GEMINI_API_KEY else VOICE,
        "count": len(manifest_files),
        "files": manifest_files,
    }
    with open(os.path.join(OUT_DIR, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    print(f"Hoàn tất thu âm {len(manifest_files)} slide giọng BTV Nam miền Bắc.")

if __name__ == "__main__":
    asyncio.run(main())
