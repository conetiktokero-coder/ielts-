# IELTS

App personal para preparar el IELTS Academic. Funciona sin conexión (GitHub Pages + service worker).

- **Reading · Listening · Writing · Speaking**: estrategia, trucos, plantillas y frases de cada parte.
- **Lengua**: conectores, vocabulario útil por temas, verbos irregulares, tiempos verbales y tests de gramática.
- **Audio**: voz neuronal natural (Kokoro, voces británicas y americanas) pregenerada en `audio/`. Si falta un archivo, usa la mejor voz del sistema.

## Archivos
- `index.html` (estilos y estructura) · `app.js` (lógica) · `data.js` (todo el contenido)
- `sw.js`: caché sin conexión. Sube la versión de `C` cuando cambies la app.

## Regenerar el audio
```
pip install kokoro-onnx soundfile   # y ffmpeg
node tools/list_audio.js > lista.json
python3 tools/gen_audio.py lista.json kokoro-v1.0.int8.onnx voices-v1.0.bin audio/
```
Solo genera los que faltan. Después actualiza `audio/index.json`.
