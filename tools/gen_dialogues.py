"""Genera el audio de cada diálogo de Listening (una voz por personaje, con pausas).
Uso: node tools/list_dialogues.js > d.json && python3 tools/gen_dialogues.py d.json kokoro.onnx voices.bin audio/"""
import json, os, sys, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
lst, model, voices, out = sys.argv[1:5]
k = Kokoro(model, voices)
for d in json.load(open(lst)):
    dest = os.path.join(out, d["id"] + ".mp3")
    if os.path.exists(dest): continue
    parts, sr = [], 24000
    for voice, text in d["lines"]:
        s, sr = k.create(text, voice=voice, speed=1.0, lang="en-gb" if voice.startswith("b") else "en-us")
        parts += [s, np.zeros(int(sr * 0.45), dtype=s.dtype)]
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name, np.concatenate(parts), sr)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", w.name, "-ac", "1", "-ar", "24000", "-b:a", "40k", dest], check=True)
    print("OK", d["id"], flush=True)
