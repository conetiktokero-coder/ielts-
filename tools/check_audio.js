// Comprueba que todo lo que tiene botón de audio tiene su MP3, y (con --write) rehace audio/index.json.
const fs = require("fs"), path = require("path"), m = require("../data.js");
const dir = path.join(__dirname, "..", "audio");
global.window = {}; eval(fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8") + ";globalThis.LT=LIS_TESTS");
const keys = new Set(m.audioTexts().map(([t]) => m.akey(t)));
LT.forEach(t => keys.add("lis-" + t.id));
const missing = [...keys].filter(k => !fs.existsSync(path.join(dir, k + ".mp3")));
if (process.argv.includes("--write")) fs.writeFileSync(path.join(dir, "index.json"), JSON.stringify([...keys].filter(k => !missing.includes(k)).sort()));
const orphans = fs.readdirSync(dir).filter(f => f.endsWith(".mp3") && !keys.has(f.slice(0, -4)));
console.log(`${keys.size} audios · ${missing.length} faltan · ${orphans.length} sobran`);
if (missing.length) { console.log("Faltan:", missing.join(" ")); process.exit(1) }
