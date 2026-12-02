"""Genera los MP3 de la app con Kokoro (voz neuronal, offline).
Uso: node tools/list_audio.js > lista.json && python3 tools/gen_audio.py lista.json kokoro.onnx voices.bin audio/
Solo genera los que faltan."""
import json, os, sys, subprocess, tempfile, time
import soundfile as sf
from kokoro_onnx import Kokoro

lst, model, voices, out = sys.argv[1:5]
items = json.load(open(lst))
k = Kokoro(model, voices)
todo = [x for x in items if not os.path.exists(os.path.join(out, x[0] + ".mp3"))]
print(len(items), "total,", len(todo), "por generar", flush=True)
t0 = time.time()
for n, (key, text, voice) in enumerate(todo, 1):
    t = text if text[-1] in ".?!" else text + "."
    lang = "en-gb" if voice.startswith("b") else "en-us"
    speed = 1.0 if len(t) > 60 else 0.92
    samples, sr = k.create(t, voice=voice, speed=speed, lang=lang)
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name, samples, sr)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", w.name, "-af",
                        "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.15",
                        "-ac", "1", "-ar", "24000", "-b:a", "32k", os.path.join(out, key + ".mp3")], check=True)
    if n % 25 == 0:
        el = time.time() - t0
        print(f"{n}/{len(todo)} · {el/n:.2f}s/clip · faltan ~{(len(todo)-n)*el/n/60:.0f} min", flush=True)
print("OK", flush=True)
