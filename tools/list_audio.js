// Lista [clave, texto, voz] de todo lo que tiene audio en la app (para gen_audio.py)
const m = require("../data.js");
const seen = new Map();
for (const [t, v] of m.audioTexts()) seen.set(m.akey(t), [m.cleanTTS(t), v]);
process.stdout.write(JSON.stringify([...seen.entries()].map(([k, [t, v]]) => [k, t, v])));
