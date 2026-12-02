// Lista los diálogos de Listening: [{id, lines:[[voz, texto]]}]
const fs = require("fs"); global.window = {};
eval(fs.readFileSync(__dirname + "/../data.js", "utf8") + ";globalThis.LT=LIS_TESTS");
process.stdout.write(JSON.stringify(LT.map(t => ({ id: "lis-" + t.id, lines: t.lines }))));
