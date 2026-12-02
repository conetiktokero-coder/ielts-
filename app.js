"use strict";
const VERSION = "2026-12-02.2";
/* ================= estado (se guarda solo en este móvil) ================= */
let S = {};
try { S = JSON.parse(localStorage.getItem("c1app") || "{}") } catch (e) {}
function initS() { S.cards = S.cards || {}; S.custom = S.custom || []; S.gram = S.gram || {}; S.dir = S.dir || "mix"; if (S.auto === undefined) S.auto = true }
initS();
function save() { try { localStorage.setItem("c1app", JSON.stringify(S)) } catch (e) {} }

/* ================= utilidades ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'").replace(/[.,;:!?£€$]/g, "").replace(/\s+/g, " ").trim();
const pad = n => String(n).padStart(2, "0");
const dayNum = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) };
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` };
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove("on"), 2200) }
const CHEV = `<svg class="go" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>`;

/* ================= audio (voz natural grabada, con la voz del sistema como reserva) ================= */
let AK = null; // claves con archivo
fetch("audio/index.json").then(r => r.json()).then(a => { AK = new Set(a) }).catch(() => {});
const AUD = { list: [] };
const SPK = `<svg class="spk" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 6h2.5l3.5-3v10l-3.5-3H2.5z" fill="currentColor" stroke="none"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.5a6.3 6.3 0 0 1 0 9"/></svg>`;
function sayEx(text) { if (!text) return ""; const i = AUD.list.push(text) - 1; return `<div class="ex say" role="button" tabindex="0" data-a="${i}">${esc(text)}${SPK}</div>` }
function pbtn(text, cls) { if (!text || !/[a-z]/i.test(cleanTTS(text))) return ""; const i = AUD.list.push(text) - 1; return `<button class="play ${cls || ""}" data-a="${i}" aria-label="Escuchar"><svg viewBox="0 0 12 14"><path d="M1 1.2v11.6c0 .6.7 1 1.2.7l9.3-5.8c.5-.3.5-1 0-1.3L2.2.5C1.7.2 1 .6 1 1.2z" fill="currentColor"/></svg><span class="eq"><i></i><i></i><i></i></span></button>` }
let curA = null, curB = null;
function stopAudio() { if (curA) { curA.onended = curA.onerror = null; try { curA.pause() } catch (e) {} } curA = null; try { speechSynthesis.cancel() } catch (e) {} if (curB) curB.classList.remove("on"); curB = null }
function play(text, btn) {
  stopAudio(); if (!text) return;
  curB = btn || null; if (curB) curB.classList.add("on");
  const k = akey(text);
  if (AK && !AK.has(k)) { S.miss = S.miss || {}; if (!S.miss[k]) { S.miss[k] = cleanTTS(text); save() } return sysVoice(text) }
  const a = new Audio("audio/" + k + ".mp3"); curA = a;
  const end = () => { if (curA === a) { curA = null; if (curB) curB.classList.remove("on"); curB = null } };
  a.onended = end; a.onerror = () => { if (curA === a) { curA = null; sysVoice(text) } };
  a.play().catch(() => { if (curA === a) { curA = null; sysVoice(text) } });
}
function bestVoice() {
  const vs = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en/i.test(v.lang));
  const bad = /compact|eloquence|albert|bad news|bahh|bells|boing|bubbles|cellos|wobble|zarvox|trinoids|whisper|jester|organ|superstar|ralph|fred|junior|kathy|grandma|grandpa|rocko|shelley|flo|reed|sandy|eddy/i;
  const sc = v => (/premium|enhanced|neural|natural|siri/i.test(v.name) ? 10 : 0) + (/en-GB/i.test(v.lang) ? 3 : 0) + (/daniel|serena|kate|arthur|martha|stephanie|oliver/i.test(v.name) ? 2 : 0) - (bad.test(v.name) ? 30 : 0);
  return vs.sort((a, b) => sc(b) - sc(a))[0];
}
function sysVoice(text) {
  try {
    const u = new SpeechSynthesisUtterance(cleanTTS(text)); const v = bestVoice(); if (v) { u.voice = v; u.lang = v.lang } else u.lang = "en-GB";
    u.rate = .95; const b = curB; u.onend = u.onerror = () => { if (b) b.classList.remove("on") }; speechSynthesis.speak(u)
  } catch (e) { if (curB) curB.classList.remove("on") }
}
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("say")) { e.preventDefault(); e.target.click() } });
document.addEventListener("click", e => { const b = e.target.closest(".play,.say"); if (!b) return; e.stopPropagation(); if (b.classList.contains("on")) { stopAudio(); return } play(AUD.list[+b.dataset.a], b) }, true);

/* ================= tarjetas con repaso espaciado ================= */
const INT = [0, 1, 3, 7, 14, 30, 60];
const isDue = k => { const c = S.cards[k]; return c && c.due <= dayNum() };
const isNew = k => !S.cards[k];
const known = k => { const c = S.cards[k]; return c && c.box >= 3 };
function grade(k, ok) { const c = S.cards[k] || { box: 0, due: 0, seen: 0 }; c.seen++; c.box = ok ? Math.min(c.box + 1, INT.length - 1) : 0; c.due = dayNum() + (ok ? INT[c.box] : 0); S.cards[k] = c; save() }

/* ================= navegación ================= */
const TABS = ["reading", "listening", "writing", "speaking", "lengua"];
let TAB = TABS.includes(S.tab) ? S.tab : "reading";
const stack = [];
function setTab(t) {
  while (stack.length) closeTop(true);
  TAB = t; S.tab = t; save(); document.body.dataset.tab = t;
  document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === t));
  document.querySelectorAll(".root").forEach(r => r.classList.toggle("on", r.id === "root-" + t));
  renderRoot(t); window.scrollTo(0, 0);
}
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => { if (stack.length) { if (b.dataset.t !== TAB) PENDING_TAB = b.dataset.t; goRoot(); return } if (b.dataset.t !== TAB) setTab(b.dataset.t) });
/* atrás del sistema (Android), del navegador y deslizar desde el borde: todo pasa por el historial */
let REPL = false, PENDING_TAB = null;
history.replaceState({ d: 0 }, "");
function goBack() { if (stack.length) history.back() }
function goRoot() { if (stack.length) history.go(-stack.length) }
function replaceTop(fn) { closeTop(true); REPL = true; try { fn() } finally { REPL = false } }
window.addEventListener("popstate", e => {
  const d = (e.state && e.state.d) || 0, many = stack.length - d > 1;
  while (stack.length > d) closeTop(many);
  if (!stack.length) { if (PENDING_TAB) { const t = PENDING_TAB; PENDING_TAB = null; setTab(t) } else if (many) renderRoot(TAB) }
});
const STANDALONE = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
function enableSwipe(pg) {
  const el = pg.el; let x0 = null, y0 = 0, dx = 0, t0 = 0, lock = null;
  el.addEventListener("touchstart", e => { const t = e.touches[0]; if (t.clientX > 30 || stack[stack.length - 1] !== pg) return; x0 = t.clientX; y0 = t.clientY; dx = 0; t0 = Date.now(); lock = null; el.style.transition = "none" }, { passive: true });
  el.addEventListener("touchmove", e => { if (x0 === null) return; const t = e.touches[0]; if (lock === null) lock = Math.abs(t.clientX - x0) > Math.abs(t.clientY - y0) ? "x" : "y"; if (lock !== "x") return; dx = Math.max(0, t.clientX - x0); el.style.transform = `translateX(${dx}px)` }, { passive: true });
  const end = () => { if (x0 === null) return; x0 = null; el.style.transition = ""; if (lock === "x" && (dx > innerWidth * .33 || (dx > 50 && Date.now() - t0 < 260))) goBack(); else el.style.transform = "" };
  el.addEventListener("touchend", end); el.addEventListener("touchcancel", end);
}

/* push(título, html o función(cuerpo)) */
function push(title, content, opt) {
  opt = opt || {}; stopAudio();
  const p = document.createElement("section"); p.className = "page";
  p.innerHTML = `<div class="bar"><button class="back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>${esc(opt.back || "Atrás")}</button><div class="tt">${esc(title)}</div><div class="rt"></div></div><div class="pbody"><div class="in"></div></div>`;
  document.body.appendChild(p);
  const body = p.querySelector(".in"), sc = p.querySelector(".pbody"), bar = p.querySelector(".bar");
  sc.addEventListener("scroll", () => bar.classList.toggle("sc", sc.scrollTop > 30), { passive: true });
  p.querySelector(".back").onclick = () => goBack();
  const pg = { el: p, body, bar, title, onClose: opt.onClose, rt: p.querySelector(".rt") };
  if (stack.length) stack[stack.length - 1].el.classList.add("under");
  stack.push(pg);
  if (REPL) { history.replaceState({ d: stack.length }, ""); REPL = false } else history.pushState({ d: stack.length }, "");
  if (STANDALONE) enableSwipe(pg);
  if (typeof content === "function") content(body, pg); else body.innerHTML = (opt.noTitle ? "" : `<div class="ptitle">${esc(title)}</div>`) + content;
  requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add("in")));
  return pg;
}
function closeTop(instant) {
  const pg = stack.pop(); if (!pg) return; stopAudio(); clearTimer(); if (pg.onClose) pg.onClose();
  if (stack.length) stack[stack.length - 1].el.classList.remove("under");
  if (instant) { pg.el.remove(); return }
  pg.el.classList.remove("in"); pg.el.style.transform = ""; setTimeout(() => pg.el.remove(), 340);
  if (!stack.length) renderRoot(TAB);
}

/* ================= piezas de interfaz ================= */
const SRCH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg>`;
const head = (eb, t, lead) => `<div class="hrow"><div class="eyebrow">${eb}</div><button class="srch" aria-label="Buscar" data-x="${act(() => searchPage())}">${SRCH}</button></div><h1>${t}</h1><p class="lead">${lead}</p>${backupNote()}`;
const daysSince = s => s ? Math.round((Date.parse(todayStr()) - Date.parse(s)) / 864e5) : null;
function backupNote() {
  if (!S.since) { S.since = todayStr(); save() }
  const n = Object.keys(S.cards).length + S.custom.length; if (n < 15) return "";
  const d = daysSince(S.lastBackup), ds = daysSince(S.since); if ((d !== null && d < 30) || (d === null && ds < 30)) return "";
  return `<div class="note bk"><b>Copia de seguridad.</b> ${d === null ? "Aún no has guardado ninguna copia de tu progreso." : `Hace ${d} días de tu última copia.`} Si borras la app, se pierde. <button class="lnk" data-x="${act(exportBackup)}">Exportar ahora</button></div>`;
}
function exportBackup() {
  const data = JSON.stringify(S), name = `ielts-progreso-${todayStr()}.json`;
  const done = () => { S.lastBackup = todayStr(); save(); toast("Copia guardada"); renderRoot(TAB) };
  try { const f = new File([data], name, { type: "application/json" }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: name }).then(done).catch(() => {}); return } } catch (e) {}
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: "application/json" })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); done();
}
const ICO = {
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
  bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>', alert: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5v.1"/>', swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  wave: '<path d="M3 12h2l2-6 3 12 3-14 3 16 2-8h3"/>', hash: '<path d="M5 9h15M4 15h15M10 3.5l-2 17M16 3.5l-2 17"/>', grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  doc: '<path d="M6 2.5h8l5 5v14H6z"/><path d="M14 2.5v5h5M9 13h7M9 17h7"/>', star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/>', check: '<path d="M4 12.5l5 5L20 6.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', repeat: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>', book: '<path d="M4 4.5h6a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4zM20 4.5h-6a2 2 0 0 0-2 2V20a2 2 0 0 1 2-2h6z"/>', verb: '<path d="M4 7h16M4 12h10M4 17h13"/>'
};
const ico = n => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICO[n] || ""}</svg>`;
const ACT = [];
const act = fn => ACT.push(fn) - 1;
document.addEventListener("click", e => { const b = e.target.closest("[data-x]"); if (b) ACT[+b.dataset.x](b, e) });
const tile = (t, s, fn, i, main) => `<button class="tile ${main ? "main" : ""}" data-x="${act(fn)}">${ico(i)}<div><b>${t}</b><small>${s}</small></div></button>`;
const item = (t, s, fn, mk) => `<button class="item" data-x="${act(fn)}">${mk ? `<span class="mk">${mk}</span>` : ""}<span class="tx"><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span>${CHEV}</button>`;
const list = rows => `<div class="list">${rows.join("")}</div>`;
const cards = arr => arr.map(x => `<div class="card"><h3>${esc(x[0])}</h3><p class="m">${esc(x[1])}</p></div>`).join("");
const phRow = (en, es, ex, tag) => `<div class="ph">${pbtn(en.includes("[") ? "" : en)}<div class="tx"><div class="en">${esc(en)}${tag ? `<span class="tag">${tag}</span>` : ""}</div>${es ? `<div class="es">${esc(es)}</div>` : ""}${sayEx(ex)}</div></div>`;
function scoreTable(rows) { return `<div class="card"><table class="sc">${rows.map(r => `<tr class="${parseFloat(r[1]) >= 7 ? "hl" : ""}"><td>${r[0]} aciertos</td><td>${r[1]}</td></tr>`).join("")}</table></div><p class="foot">Tabla orientativa publicada por IELTS; puede variar ligeramente entre exámenes.</p>` }

/* ================= READING ================= */
function rootReading(el) {
  el.innerHTML = head("Academic · 60 min · 40 preguntas", "Reading", "Cómo atacar cada tipo de pregunta y las trampas que más puntos quitan.") +
    `<div class="hero">${tile("Practicar", "3 textos originales con preguntas tipo examen y corrección", () => readMenu(), "doc", 1)}
    ${tile("Estrategia", "Cómo repartir los 60 minutos", () => push("Estrategia", cards(READING.strategy)), "target")}
    ${tile("Paráfrasis", "Cómo cambian las palabras", () => paraPage(), "swap")}
    ${tile("Trampas", "Lo que más resta", () => push("Trampas típicas", cards(READING.traps)), "alert")}
    ${tile("Nota", "Aciertos → band", () => push("Aciertos → nota", `<p class="psub">Reading Academic</p>` + scoreTable(READING.score)), "hash")}</div>
    <h2>Tipos de pregunta</h2>${list(READING.types.map((t, i) => item(esc(t.t), esc(t.what), () => readType(i))))}
    <h2>Examen</h2>${list([item("Lo esencial", "Formato en ordenador", () => push("Lo esencial", cards(READING.facts)))])}`;
}
function readType(i) {
  const t = READING.types[i];
  push(t.t, `<p class="psub">${esc(t.what)}</p><div class="card"><div class="lbl" style="margin-top:0">Cómo</div><ul>${t.how.map(h => `<li>${esc(h)}</li>`).join("")}</ul></div>
  <div class="note"><b>Truco.</b> ${esc(t.trick)}</div><div class="note warn"><b>Trampa.</b> ${esc(t.trap)}</div>`);
}
function paraPage() {
  push("Paráfrasis", `<p class="psub">En Reading y Listening la respuesta casi nunca usa las palabras de la pregunta. Estas son las sustituciones más típicas.</p>
  <button class="btn soft" data-x="${act(() => runCards("Paráfrasis", READING.para.map(p => ({ k: "pa:" + p[0], f: p[0], b: p[1], au: p[0] + ": " + p[1], kind: "¿Cómo puede aparecer en el texto?" }))))}">Practicar con tarjetas</button>
  <h2>Lista</h2><div class="list">${READING.para.map(p => phRowAu(p[0], p[1], p[0] + ": " + p[1])).join("")}</div>`);
}
const phRowAu = (en, es, au) => `<div class="ph">${pbtn(au)}<div class="tx"><div class="en">${esc(en)}</div><div class="ex">${esc(es)}</div></div></div>`;

/* ================= LISTENING ================= */
const DICT_HINT = { "Nombres": "Escribe el nombre que deletrean.", "Números": "Escribe el número.", "Precios": "Escribe el precio final.", "Fechas y horas": "Escribe la fecha u hora correcta.", "Direcciones": "Escribe la dirección, código o web.", "Correcciones": "Escribe la información FINAL (después de la corrección).", "Palabras": "Escribe la palabra que falta." };
function rootListening(el) {
  el.innerHTML = head("4 partes · 30 min · 40 preguntas", "Listening", "Dictado con voz natural para nombres, números y ortografía, más la estrategia de cada parte.") +
    `<div class="hero">${tile("Practicar", "4 audios tipo examen, uno por parte, con varias voces", () => lisMenu(), "wave", 1)}
    ${tile("Dictado", "Nombres, números, fechas", () => dictMenu(), "hash")}
    ${tile("Las 4 partes", "Qué esperar en cada una", () => lisParts(), "grid")}
    ${tile("Estrategia", "Antes y durante el audio", () => push("Estrategia", cards(LISTENING.strategy)), "target")}
    ${tile("Trampas", "Correcciones, números, letras", () => push("Trampas típicas", cards(LISTENING.traps)), "alert")}</div>
    <h2>Vocabulario</h2>${list([
      item("Direcciones y mapas", "Para la Part 2", () => push("Mapas", `<p class="psub">Las preguntas de mapa dependen de estas expresiones.</p><div class="list">${LISTENING.mapw.map(m => phRow(m[0], m[1])).join("")}</div>`)),
      item("Palabras que tienes que saber escribir", "Las que más se fallan por ortografía", () => spellPage()),
      item("Paráfrasis", "Las mismas que en Reading", () => paraPage()),
      item("Números, fechas y letras", "Cómo se dicen", () => push("Números, fechas y letras", cards(LISTENING.nums)))])}
    <h2>Examen</h2>${list([item("Lo esencial y nota", "Formato en ordenador y tabla de aciertos", () => push("Lo esencial", cards(LISTENING.facts) + `<h2>Aciertos → nota</h2>` + scoreTable(LISTENING.score)))])}`;
}
function lisParts() { push("Las 4 partes", LISTENING.parts.map(p => `<div class="card"><h3>${p.t}</h3><p>${esc(p.what)}</p><p class="m">Preguntas: ${esc(p.q)}</p><ul>${p.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")) }
function spellPage() {
  push("Ortografía", `<p class="psub">Palabras típicas del Listening que la gente escribe mal. Una letra mal = fallo.</p>
  <button class="btn" data-x="${act(() => runDict(shuffle(LISTENING.spelling).map(w => ({ k: "Palabras", tts: w, ans: w, solo: 1 })), "Dictado de palabras"))}">Dictado de estas palabras</button>
  <h2>Lista</h2><div class="list">${LISTENING.spelling.map(w => `<div class="ph">${pbtn(w)}<div class="tx"><div class="en">${esc(w)}</div></div></div>`).join("")}</div>`);
}
function dictMenu() {
  const cats = [...new Set(LISTENING.dict.map(d => d.k))];
  push("Dictado", `<p class="psub">Escuchas una frase (como en la Part 1) y escribes la respuesta. Puedes repetir el audio, pero en el examen solo lo oirás una vez.</p>
  <button class="btn" data-x="${act(() => runDict(shuffle(LISTENING.dict).slice(0, 12), "Dictado mixto"))}">Mezcla de 12</button>
  <h2>Por tipo</h2>${list(cats.map(c => item(c, DICT_HINT[c], () => runDict(shuffle(LISTENING.dict.filter(d => d.k === c)), c))))}`);
}
function runDict(items, title) {
  let i = 0, ok = 0;
  push(title, (body, pg) => {
    const show = () => {
      if (i >= items.length) { body.innerHTML = `<div class="big">${ok}/${items.length}</div><p class="center m" style="color:var(--muted)">${ok === items.length ? "Perfecto." : "Repasa las que has fallado: suelen ser letras o números."}</p><button class="btn" data-x="${act(() => replaceTop(() => runDict(shuffle(items), title)))}">Otra vez</button>`; pg.rt.textContent = ""; return }
      const d = items[i]; pg.rt.textContent = `${i + 1} / ${items.length}`;
      const gap = d.k === "Palabras" && !d.solo ? esc(d.tts).replace(new RegExp("\\b" + d.ans.split("|")[0] + "\\b", "i"), "<u>_____</u>") : "";
      body.innerHTML = `<div class="prog"><i style="width:${i / items.length * 100}%"></i></div><div class="kind">${esc(d.k)}</div>
      <div class="center" style="margin:10px 0 18px">${pbtn(d.tts).replace('class="play ', 'class="play big-play ')}</div>
      <p class="q" style="font-size:17px">${gap || esc(d.solo ? "Escribe la palabra." : DICT_HINT[d.k])}</p>
      <input class="in" id="dans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tu respuesta"><div id="dres"></div>
      <button class="btn" id="dgo">Comprobar</button>`;
      const btn = body.querySelector(".play"); btn.style.cssText = "width:72px;height:72px;margin:0 auto"; btn.querySelector("svg").style.cssText = "width:22px;height:22px";
      setTimeout(() => play(d.tts, btn), 250);
      const inp = $("#dans"), go = $("#dgo");
      const check = () => {
        const alts = d.ans.split("|"); const good = alts.some(a => norm(a).replace(/\s/g, "") === norm(inp.value).replace(/\s/g, ""));
        if (good) ok++; inp.classList.add(good ? "ok" : "no"); inp.disabled = true;
        $("#dres").innerHTML = `<div class="note ${good ? "" : "warn"}" style="margin-top:12px"><b>${good ? "Correcto" : "Respuesta: " + esc(alts[0])}</b>${d.solo ? "" : `<div class="m" style="margin-top:4px">«${esc(d.tts)}»</div>`}</div>`;
        go.textContent = "Siguiente"; go.onclick = () => { i++; show() };
      };
      go.onclick = check; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); go.click() } };
    };
    show();
  }, { noTitle: 1 });
}

/* ================= WRITING ================= */
function rootWriting(el) {
  const t1 = WRITING.templates.filter(t => t.task === "Task 1"), t2 = WRITING.templates.filter(t => t.task === "Task 2");
  el.innerHTML = head("Academic · 60 min · 2 tareas", "Writing", "Plantillas claras, frases que funcionan y lo que necesitas para un 7.") +
    `<div class="hero">${tile("Plantillas Task 2", "Opinion, Discuss, Adv/Disadv, Problem/Solution, Two-part", () => tplList(t2, "Plantillas Task 2"), "doc", 1)}
    ${tile("Plantillas Task 1", "Gráficos, procesos y mapas", () => tplList(t1, "Plantillas Task 1"), "grid")}
    ${tile("Trucos", "Lo que sube nota", () => push("Trucos", cards(WRITING.tricks)), "bolt")}
    ${tile("Para un 7", "Los 4 criterios", () => push("Criterios para un 7", `<p class="psub">Cada criterio vale un 25 %. Esto es lo que pide un 7, resumido.</p>` + cards(WRITING.crit)), "target")}
    ${tile("Ensayos modelo", "Uno de cada tipo, con audio", () => essaysPage(), "star")}</div>
    <h2>Frases</h2>${list(WRITING.banks.map((b, i) => item(esc(b.t), b.items.length + " frases", () => bankPage("write", i))))}
    <h2>Task 1</h2>${list([item("Tipos de gráfico", "Cómo organizar cada uno", () => push("Tipos de Task 1", cards(WRITING.t1types)))])}
    <h2>Task 2</h2>${list([item("Preguntas típicas", "Y qué plantilla usar", () => promptsPage()), item("Errores que bajan la nota", "", () => push("Errores", cards(WRITING.errors))), item("Checklist final", "Los 3 últimos minutos", () => checkPage())])}
    <h2>Examen</h2>${list([item("Lo esencial", "Tiempos, palabras y formato", () => push("Lo esencial", cards(WRITING.facts)))])}`;
}
function tplList(arr, title) { push(title, `<p class="psub">Resaltadas, las frases fijas para memorizar. En gris y cursiva, lo que pones tú.</p>` + list(arr.map(t => item(esc(t.t), t.task, () => tplPage(WRITING.templates.indexOf(t)))))) }
function tplHTML(t, hide) { return t.paras.map(p => `<div class="lbl">${esc(p[0])}</div><p>${esc(p[1]).replace(/\[\[(.+?)\]\]/g, (m, a) => `<span class="k ${hide ? "hide" : ""}">${a}</span>`).replace(/\[(.+?)\]/g, (m, a) => `<span class="y">${a}</span>`)}</p>`).join("") }
function tplPage(i) {
  const t = WRITING.templates[i]; let hide = false;
  push(t.t, (body) => {
    const draw = () => {
      body.innerHTML = `<div class="ptitle">${esc(t.t)}</div><p class="psub">${t.task} · ${hide ? "Toca cada hueco para comprobar si lo recordabas." : "Lee y memoriza las frases resaltadas."}</p>
      <div class="card tpl">${tplHTML(t, hide)}</div><button class="btn ${hide ? "ghost" : ""}" id="tg">${hide ? "Ver todo" : "Modo memorizar"}</button>`;
      $("#tg").onclick = () => { hide = !hide; draw() };
      body.querySelectorAll(".k.hide").forEach(k => k.onclick = () => k.classList.remove("hide"));
    }; draw();
  }, { noTitle: 1 });
}
function bankItems(kind, bi) { const b = kind === "write" ? WRITING.banks[bi] : SPEAKING.banks[bi]; return b.items.map((x, j) => ({ k: (kind === "write" ? "wb:" : "sb:") + b.t + ":" + j, f: x[0], b: x[1], x: kind === "write" ? x[2] : "", au: x[1].includes("[") ? (x[2] || "") : x[1], aux: kind === "write" ? x[2] : "", kind: "¿Cómo se dice en inglés?" })) }
function bankPage(kind, bi) {
  const b = kind === "write" ? WRITING.banks[bi] : SPEAKING.banks[bi];
  push(b.t, `<button class="btn soft" data-x="${act(() => runCards(b.t, bankItems(kind, bi)))}">Practicar con tarjetas</button><div class="list" style="margin-top:16px">${b.items.map(x => `<div class="ph">${pbtn(x[1].includes("[") ? "" : x[1])}<div class="tx"><div class="es">${esc(x[0])}</div><div class="en">${esc(x[1])}</div>${kind === "write" ? sayEx(x[2]) : ""}</div></div>`).join("")}</div>`);
}
function essaysPage() { push("Ensayos modelo", `<p class="psub">Nivel 7: lenguaje claro y preciso, sin frases rebuscadas.</p>` + list(WRITING.models.map((m, i) => item(esc(m.type), m.task, () => modelEssay(i), m.task === "Task 1" ? "T1" : "T2")))) }
function modelEssay(i) {
  const m = WRITING.models[i], labs = m.task === "Task 1" ? ["Introducción", "Overview", "Body 1", "Body 2"] : ["Introducción", "Body 1", "Body 2", "Conclusión"];
  const tbl = m.table ? `<table class="sc data">${m.table.map((r, j) => `<tr>${r.map(c => j ? `<td>${esc(c)}</td>` : `<td><b>${esc(c)}</b></td>`).join("")}</tr>`).join("")}</table>` : "";
  push(m.type, `<div class="card"><div class="lbl" style="margin-top:0">${m.task} · pregunta</div><p>${esc(m.q)}</p>${tbl}</div>${m.a.map((p, j) => `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><div class="lbl" style="margin:0">${labs[j]}</div>${pbtn(p, "sm")}</div><p style="margin-top:8px;line-height:1.65">${esc(p)}</p></div>`).join("")}<div class="note">${esc(m.notes)}</div>`);
}
const TPLMAP = { "Opinion": "t2op", "Discussion": "t2disc", "Adv/Disadv": "t2adv", "Problem/Solution": "t2ps", "Two-part": "t2two" };
function promptsPage() {
  const types = [...new Set(WRITING.prompts.map(p => p.type))];
  push("Preguntas típicas", types.map(ty => { const ti = WRITING.templates.findIndex(t => t.id === TPLMAP[ty]); return `<h2>${ty}</h2>` + WRITING.prompts.filter(p => p.type === ty).map(p => `<div class="card"><p>${esc(p.q)}</p></div>`).join("") + `<button class="btn soft" style="margin:0 0 6px" data-x="${act(() => tplPage(ti))}">Ver plantilla ${esc(WRITING.templates[ti].t)}</button>` }).join(""));
}
function checkPage() { push("Checklist", `<p class="psub">Antes de entregar, repasa esto. Toca para marcar.</p><div class="list">${WRITING.check.map(c => `<button class="item" onclick="this.classList.toggle('done');this.querySelector('.mk').innerHTML=this.classList.contains('done')?'✓':''"><span class="mk"></span><span class="tx"><b style="font-weight:500">${esc(c)}</b></span></button>`).join("")}</div>`) }

/* ================= SPEAKING ================= */
function rootSpeaking(el) {
  el.innerHTML = head("3 partes · 11–14 min", "Speaking", "Estructuras para organizar las ideas, frases naturales y práctica para dejar de traducir.") +
    `<div class="hero">${tile("Reformula", "De frase traducida del español a frase de nivel 7", () => startReform(), "repeat", 1)}
    ${SPEAKING.frameworks.map((f, i) => tile(f.part, f.name, () => framePage(i), ["chat", "clock", "target"][i])).join("")}
    ${tile("Trucos", "Lo que sube y lo que baja", () => push("Trucos", cards(SPEAKING.tricks)), "bolt")}</div>
    <h2>Practicar</h2>${list([item("Part 2 con tiempo", "Tarjeta al azar · 1 min de preparación · 2 min hablando", () => startP2()), item("Respuestas modelo", SPEAKING.models.length + " respuestas con audio, por parte", () => modelsPage())])}
    <h2>Frases que suman</h2>${list(SPEAKING.banks.map((b, i) => item(esc(b.t), b.items.length + " frases", () => bankPage("speak", i))))}
    <h2>Preguntas típicas</h2>${list([item("Part 1", SPEAKING.p1.length + " temas", () => qsPage(1)), item("Part 2", SPEAKING.p2.length + " tarjetas", () => qsPage(2)), item("Part 3", SPEAKING.p3.length + " temas", () => qsPage(3))])}
    <h2>Examen</h2>${list([item("Criterios para un 7", "Lo que mira el examinador", () => push("Criterios para un 7", cards(SPEAKING.criteria))), item("Lo esencial", "Formato y tiempos", () => push("Lo esencial", cards(SPEAKING.facts)))])}`;
}
function framePage(i) {
  const f = SPEAKING.frameworks[i];
  push(f.part, `<p class="psub">${esc(f.time)} · estructura <b>${esc(f.name)}</b></p>${f.steps.map((s, j) => `<div class="card"><div class="lbl" style="margin-top:0">${j + 1} · ${esc(s[0])}</div><p class="m">${esc(s[1])}</p><div class="ph" style="padding:8px 0 0">${pbtn(s[2], "sm")}<div class="tx"><div class="ex" style="margin:0">${esc(s[2])}</div></div></div></div>`).join("")}
  <h2>Consejos</h2><div class="card"><ul>${f.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
  <button class="btn soft" data-x="${act(() => qsPage(i + 1))}">Ver preguntas típicas de ${f.part}</button>`);
}
function qsPage(n) {
  if (n === 2) return push("Part 2 · tarjetas", `<button class="btn" data-x="${act(() => startP2())}">Practicar una al azar con tiempo</button><div style="height:12px"></div>` + SPEAKING.p2.map(c => `<div class="cue" style="margin-bottom:10px"><b>${esc(c.q)}</b><div class="m" style="color:var(--muted);font-size:14px">You should say:</div><ul>${c.b.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join(""));
  const src = n === 1 ? SPEAKING.p1 : SPEAKING.p3;
  push("Part " + n + " · preguntas", `<p class="psub">${n === 1 ? "Responde con A·R·E: respuesta + razón + ejemplo." : "Responde con O·R·E·C: opinión + razón + ejemplo + contraste."}</p>` + src.map(t => `<h2>${esc(t.topic)}</h2><div class="list">${t.qs.map(q => `<div class="ph"><div class="tx"><div class="en" style="font-weight:500">${esc(q)}</div></div></div>`).join("")}</div>`).join(""));
}
function modelsPage() { push("Respuestas modelo", `<p class="psub">Escúchalas, fíjate en la estructura y luego responde tú a la misma pregunta.</p>` + ["Part 1", "Part 2", "Part 3"].map(p => `<h2>${p}</h2>` + list(SPEAKING.models.map((m, i) => [m, i]).filter(([m]) => m.part === p).map(([m, i]) => item(esc(m.q), "", () => modelPage(i))))).join("")) }
function modelPage(i) {
  const m = SPEAKING.models[i];
  push(m.part, `<div class="ptitle" style="font-size:22px">${esc(m.q)}</div><div style="margin:12px 0 14px;display:flex;align-items:center;gap:10px">${pbtn(m.a)}<span class="m" style="color:var(--muted);font-size:14px">Escuchar la respuesta</span></div>
  <div class="card">${m.a.split("\n\n").map(p => `<p style="line-height:1.65">${esc(p)}</p>`).join("")}</div><div class="note"><b>Fíjate.</b> ${esc(m.notes)}</div>`, { noTitle: 1 });
}
function startReform() {
  const items = SPEAKING.upgrade.map((u, i) => ({ u, k: "rf:" + i }));
  const due = items.filter(x => isDue(x.k)), nw = items.filter(x => isNew(x.k));
  let L = shuffle(due).concat(shuffle(nw).slice(0, 10)); if (!L.length) L = shuffle(items).slice(0, 10);
  let i = 0, ok = 0; const missed = new Set();
  push("Reformula", (body, pg) => {
    const show = () => {
      if (i >= L.length) { pg.rt.textContent = ""; body.innerHTML = `<div class="big">${ok}/${new Set(L).size}</div><p class="center" style="color:var(--muted)">a la primera</p><p class="center" style="color:var(--muted);font-size:14.5px">Las que has fallado volverán mañana.</p><button class="btn" data-x="${act(() => replaceTop(startReform))}">Otra ronda</button>`; return }
      const [simple, good, st] = L[i].u; pg.rt.textContent = `${i + 1} / ${L.length}`;
      body.innerHTML = `<div class="prog"><i style="width:${i / L.length * 100}%"></i></div><div class="kind">Dilo en voz alta mejor y después compara</div>
      <div class="fc" style="min-height:180px;cursor:default"><div class="w" style="font-size:21px;color:var(--muted);text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--bad) 60%,transparent)">${esc(simple)}</div><div class="h">Pista: ${esc(st)}</div></div>
      <div id="rv"><button class="btn" id="rshow">Ver versión natural</button></div>`;
      $("#rshow").onclick = () => {
        $("#rv").innerHTML = `<div class="card" style="margin-top:12px"><div class="ph" style="padding:0">${pbtn(good)}<div class="tx"><div class="en">${esc(good)}</div><div class="es">${esc(st)}</div></div></div></div><div class="row2" style="margin-top:12px"><button class="btn ghost" id="rno">Me ha costado</button><button class="btn" id="rok">Me ha salido</button></div>`;
        if (S.auto) play(good, $("#rv .play"));
        $("#rno").onclick = () => { grade(L[i].k, false); if (!missed.has(L[i])) { missed.add(L[i]); L.push(L[i]) } i++; show() };
        $("#rok").onclick = () => { grade(L[i].k, true); if (!missed.has(L[i])) ok++; i++; show() };
      };
    }; show();
  }, { noTitle: 1 });
}
let TM = null;
function clearTimer() { if (TM) { clearInterval(TM); TM = null } stopRec(true) }
function countdown(sec, el, onEnd) { clearInterval(TM); const end = Date.now() + sec * 1000; const tick = () => { const r = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = `${Math.floor(r / 60)}:${pad(r % 60)}`; el.classList.toggle("warn", r <= 10); if (r <= 0) { clearInterval(TM); TM = null; onEnd && onEnd() } }; tick(); TM = setInterval(tick, 250) }
function startP2() {
  const c = shuffle(SPEAKING.p2)[0];
  push("Part 2", (body) => {
    body.innerHTML = `<div class="cue"><b>${esc(c.q)}</b><div style="color:var(--muted);font-size:14px">You should say:</div><ul>${c.b.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div class="kind center" id="ph" style="margin-top:22px">Preparación: apunta 1 palabra por punto</div><div class="timer" id="tmr">1:00</div>
    <div style="display:flex;align-items:center;gap:14px;justify-content:center;margin-top:16px"><button class="recbtn" id="rec" aria-label="Grabar"></button><span style="color:var(--muted);font-size:14px;max-width:180px" id="recs">Grábate y escúchate después (opcional)</span></div><div id="takes"></div>
    <div class="row2" style="margin-top:18px"><button class="btn ghost" id="skip">Empezar a hablar ya</button><button class="btn soft" id="other">Otra tarjeta</button></div>`;
    const talk = () => { $("#ph").textContent = "¡Habla! Intenta llegar a los 2 minutos"; countdown(120, $("#tmr"), () => { $("#ph").textContent = "Tiempo. En el examen el examinador te pararía aquí."; stopRec() }); $("#skip").style.visibility = "hidden" };
    countdown(60, $("#tmr"), talk); $("#skip").onclick = talk; $("#other").onclick = () => replaceTop(startP2); $("#rec").onclick = toggleRec;
  });
}
let REC = null;
async function toggleRec() {
  const b = $("#rec"), s = $("#recs"); if (!b) return;
  if (REC && REC.mr.state === "recording") { stopRec(); return }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }); const mr = new MediaRecorder(st); const ch = [];
    REC = { mr, st }; mr.ondataavailable = e => ch.push(e.data);
    mr.onstop = () => { st.getTracks().forEach(t => t.stop()); if (REC && REC.discard) return; const url = URL.createObjectURL(new Blob(ch, { type: mr.mimeType })); const t = $("#takes"); if (t) t.innerHTML = `<audio controls src="${url}" style="width:100%;margin-top:14px"></audio>`; if (s) s.textContent = "Escúchate: ¿pausas largas? ¿«eeeh»? ¿has usado pasado?" };
    mr.start(); b.classList.add("on"); s.textContent = "Grabando… toca para parar";
  } catch (e) { s.textContent = "No se puede usar el micrófono aquí." }
}
function stopRec(discard) { if (REC && REC.mr.state === "recording") { REC.discard = !!discard; REC.mr.stop() } const b = $("#rec"); if (b) b.classList.remove("on") }

/* ================= LENGUA ================= */
function parseVocab() {
  const cats = []; let cur = null;
  RAW_VOCAB.trim().split("\n").forEach(l => { if (l.startsWith("## ")) { cur = { name: l.slice(3), words: [] }; cats.push(cur); return } const [w, tr, ex] = l.split("|"); if (w && tr) cur.words.push({ w: w.trim(), tr: tr.trim(), ex: (ex || "").trim(), k: "v:" + w.trim().toLowerCase() }) });
  if (S.custom.length) cats.push({ name: "Mis palabras", mine: 1, words: S.custom.map(x => ({ w: x.w, tr: x.tr, ex: x.ex || "", k: "v:" + x.w.toLowerCase() })) });
  return cats;
}
const vocabCards = ws => ws.map(w => ({ k: w.k, f: w.w, b: w.tr, x: w.ex, au: w.w, aux: w.ex, vocab: 1 }));
const connItems = () => CONNECTORS.flatMap(g => g.items.map(c => ({ k: "c:" + c[0], f: c[1], b: c[0], x: c[2], au: c[0], aux: c[2], kind: "Conector · " + g.f })));
const irrItems = () => IRREG.map(v => ({ k: "i:" + v[0], f: v[0] + "  ·  " + v[3], b: v[1] + "  ·  " + v[2], x: v[4], au: irrTTS(v), aux: v[4], kind: "Pasado y participio" }));
function allDecks() {
  const out = [...vocabCards(parseVocab().flatMap(c => c.words)), ...connItems(), ...irrItems(), ...READING.para.map(p => ({ k: "pa:" + p[0], f: p[0], b: p[1], au: p[0] + ": " + p[1], kind: "¿Cómo puede aparecer en el texto?" }))];
  WRITING.banks.forEach((b, i) => out.push(...bankItems("write", i))); SPEAKING.banks.forEach((b, i) => out.push(...bankItems("speak", i)));
  const seen = new Set(); return out.filter(x => !seen.has(x.k) && seen.add(x.k));
}
function rootLengua(el) {
  const due = allDecks().filter(x => isDue(x.k)).length;
  el.innerHTML = head("Gramática · conectores · vocabulario", "Lengua", "Lo que usas en las cuatro partes: verbos, tiempos, conectores y vocabulario útil de verdad.") +
    `<div class="hero">${tile("Repaso de hoy", due ? `${due} ${due === 1 ? "tarjeta pendiente" : "tarjetas pendientes"} de lo que ya has estudiado` : "Nada pendiente. Aprende palabras nuevas.", () => startReview(), "repeat", 1)}
    ${tile("Conectores", "Por función, Writing y Speaking", () => connPage(), "link")}
    ${tile("Vocabulario", "Útil, por temas del examen", () => vocabIndex(), "book")}
    ${tile("Verbos irregulares", IRREG.length + " con ejemplos reales", () => irrPage(), "verb")}
    ${tile("Tiempos verbales", "Cuándo usar cada uno", () => tensesPage(), "clock")}</div>
    <h2>Gramática</h2>${list([item("Tests de gramática", GRAMMAR.length + " temas B2–C1", () => gramIndex())])}
    <h2>Tuyo</h2>${list([item("Mis palabras", S.custom.length ? S.custom.length + " palabras (Reverso, clase…)" : "Añade las tuyas de Reverso o de clase", () => minePage()), item("Ajustes", "Audio sin conexión, copia de seguridad", () => settingsPage())])}`;
}
function startReview() {
  const D = allDecks(); let L = shuffle(D.filter(x => isDue(x.k)));
  if (!L.length) { const nw = vocabCards(parseVocab().flatMap(c => c.words)).filter(x => isNew(x.k)); L = nw.slice(0, 15); if (!L.length) L = shuffle(D).slice(0, 15) }
  runCards("Repaso de hoy", L.slice(0, 40), { keepOrder: 1 });
}
function connPage() {
  push("Conectores", `<p class="psub"><span class="tag" style="margin:0 4px 0 0;font-size:10.5px;border:1px solid var(--line);border-radius:5px;padding:0 5px;color:var(--muted);font-weight:700">W</span> Writing · <span style="font-size:10.5px;border:1px solid var(--line);border-radius:5px;padding:0 5px;color:var(--muted);font-weight:700">S</span> Speaking</p>
  <button class="btn soft" data-x="${act(() => runCards("Conectores", connItems()))}">Practicar con tarjetas</button>
  <div class="chips" style="margin-top:16px">${CONNECTORS.map((g, i) => `<button class="chip" data-x="${act(() => { const h = document.getElementById("cg" + i); h && h.scrollIntoView({ behavior: "smooth", block: "start" }) })}">${g.f}</button>`).join("")}<button class="chip" data-x="${act(() => document.getElementById("cgt").scrollIntoView({ behavior: "smooth" }))}">Errores</button></div>
  ${CONNECTORS.map((g, i) => `<h2 id="cg${i}" style="scroll-margin-top:70px">${g.f}</h2><div class="list">${g.items.map(c => phRow(c[0], c[1], c[2], c[3].split("").join(" · "))).join("")}</div>`).join("")}
  <h2 id="cgt" style="scroll-margin-top:70px">Errores típicos</h2>${cards(CONNECTOR_TIPS)}`);
}
function vocabIndex() {
  const cats = parseVocab();
  push("Vocabulario", (body) => {
    body.innerHTML = `<div class="ptitle">Vocabulario</div><p class="psub">Palabras que sí vas a usar en Writing y Speaking. Sin rarezas.</p>
    <input class="search" id="vs" placeholder="Buscar en inglés o español" autocomplete="off">
    <div id="vres"></div><div id="vcats"><div class="row2"><button class="btn soft" data-x="${act(() => vocabQuiz(cats.flatMap(c => c.words), "Test de vocabulario"))}">Test rápido</button><button class="btn soft" data-x="${act(() => runCards("Palabras nuevas", vocabCards(cats.flatMap(c => c.words).filter(w => isNew(w.k))).slice(0, 15)))}">15 nuevas</button></div>
    <h2>Temas</h2>${list(cats.map((c, i) => item(esc(c.name), `${c.words.length} palabras${c.words.some(w => !isNew(w.k)) ? ` · ${c.words.filter(w => known(w.k)).length} dominadas` : ""}`, () => vocabCat(i))))}</div>`;
    const vs = $("#vs"); vs.oninput = () => { const q = norm(vs.value); $("#vcats").style.display = q ? "none" : ""; $("#vres").innerHTML = q ? (() => { const r = cats.flatMap(c => c.words).filter(w => norm(w.w + " " + w.tr).includes(q)).slice(0, 40); return r.length ? `<div class="list">${r.map(w => phRow(w.w, w.tr, w.ex)).join("")}</div>` : `<div class="empty">Nada con «${esc(vs.value)}»</div>` })() : "" };
  }, { noTitle: 1 });
}
function vocabCat(i) {
  const c = parseVocab()[i];
  push(c.name, `<p class="psub">${c.words.length} palabras · toca un ejemplo para escucharlo</p><div class="row2"><button class="btn" data-x="${act(() => { const w = c.words; runCards(c.name, vocabCards(w.filter(x => isDue(x.k)).concat(w.filter(x => isNew(x.k)), w.filter(x => !isDue(x.k) && !isNew(x.k))).slice(0, 20)), { keepOrder: 1 }) })}">Tarjetas</button><button class="btn soft" data-x="${act(() => vocabQuiz(c.words, c.name))}">Test</button></div>
  <div class="list" style="margin-top:16px">${c.words.map(w => `<div class="ph">${pbtn(w.w)}<div class="tx"><div class="en">${esc(w.w)}</div><div class="es">${esc(w.tr)}</div>${sayEx(w.ex)}</div></div>`).join("")}</div>`);
}
function irrPage() {
  push("Verbos irregulares", (body) => {
    body.innerHTML = `<div class="ptitle">Verbos irregulares</div><p class="psub">Infinitivo · pasado · participio, con una frase real de cada uno.</p>
    <div class="row2"><button class="btn" data-x="${act(() => irrTest())}">Test: escribe las formas</button><button class="btn soft" data-x="${act(() => runCards("Verbos irregulares", irrItems().filter(x => isDue(x.k)).concat(shuffle(irrItems().filter(x => isNew(x.k)))).slice(0, 20), { keepOrder: 1 }))}">Tarjetas</button></div>
    <input class="search" id="is" placeholder="Buscar verbo" autocomplete="off" style="margin-top:16px"><div class="list" id="il"></div>`;
    const draw = q => { $("#il").innerHTML = IRREG.filter(v => !q || norm(v.join(" ")).includes(q)).map(v => `<div class="ph">${pbtn(irrTTS(v))}<div class="tx"><div class="en">${esc(v[0])} <span style="color:var(--faint);font-weight:400">·</span> ${esc(v[1])} <span style="color:var(--faint);font-weight:400">·</span> ${esc(v[2])}</div><div class="es">${esc(v[3])}</div>${sayEx(v[4])}</div></div>`).join("") || `<div class="empty">No está en la lista</div>` };
    draw(""); $("#is").oninput = e => draw(norm(e.target.value));
  }, { noTitle: 1 });
}
function irrTest() {
  const L = shuffle(IRREG.filter(v => isDue("i:" + v[0])).concat(shuffle(IRREG))).filter((v, i, a) => a.indexOf(v) === i).slice(0, 12); let i = 0, ok = 0;
  push("Test de verbos", (body, pg) => {
    const show = () => {
      if (i >= L.length) { pg.rt.textContent = ""; body.innerHTML = `<div class="big">${ok}/${L.length}</div><button class="btn" data-x="${act(() => replaceTop(irrTest))}">Otra ronda</button>`; return }
      const v = L[i]; pg.rt.textContent = `${i + 1} / ${L.length}`;
      body.innerHTML = `<div class="prog"><i style="width:${i / L.length * 100}%"></i></div><div class="kind">Escribe el pasado y el participio</div><div class="q" style="font-size:26px">${esc(v[0])}</div><p style="color:var(--muted);margin:2px 0 18px">${esc(v[3])}</p>
      <input class="in" id="ip" placeholder="Pasado" autocomplete="off" autocapitalize="off" spellcheck="false"><input class="in" id="ipp" placeholder="Participio" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:10px"><div id="ires"></div><button class="btn" id="igo">Comprobar</button>`;
      const p = $("#ip"), pp = $("#ipp"), go = $("#igo"); setTimeout(() => p.focus(), 350);
      const okf = (inp, s) => s.replace(/\(.*?\)/g, "").split("/").map(x => norm(x)).filter(Boolean).includes(norm(inp.value));
      go.onclick = () => {
        const a = okf(p, v[1]), b = okf(pp, v[2]); const good = a && b; if (good) ok++; grade("i:" + v[0], good);
        p.classList.add(a ? "ok" : "no"); pp.classList.add(b ? "ok" : "no"); p.disabled = pp.disabled = true;
        $("#ires").innerHTML = `<div class="card" style="margin-top:12px"><div class="ph" style="padding:0">${pbtn(irrTTS(v))}<div class="tx"><div class="en">${esc(v[0])} · ${esc(v[1])} · ${esc(v[2])}</div><div class="ex">${esc(v[4])}</div></div></div></div>`;
        if (S.auto) play(irrTTS(v), $("#ires .play")); go.textContent = "Siguiente"; go.onclick = () => { i++; show() };
      };
      p.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); pp.focus() } }; pp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); go.click() } };
    }; show();
  }, { noTitle: 1 });
}
function tensesPage() {
  push("Tiempos verbales", `<p class="psub">Cuándo usar cada tiempo de forma natural, con ejemplos que puedes decir en el examen.</p>
  ${list([item("Qué tiempo usar en cada parte del examen", "Speaking Part 1, 2, 3 y Writing", () => push("Tiempos por parte", cards(TENSE_PARTS)))])}
  <h2>Los tiempos</h2>${list(TENSES.map((t, i) => item(esc(t.t), esc(t.form), () => tensePage(i))))}`);
}
function tensePage(i) {
  const t = TENSES[i];
  push(t.t, `<p class="psub" style="font-family:ui-monospace,Menlo,monospace;font-size:14px">${esc(t.form)}</p><div class="card"><div class="lbl" style="margin-top:0">Cuándo se usa</div><p>${esc(t.use)}</p></div>
  <h2>Ejemplos reales</h2><div class="list">${t.ex.map(e => `<div class="ph">${pbtn(e)}<div class="tx"><div class="ex" style="margin:0;font-size:15.5px">${esc(e)}</div></div></div>`).join("")}</div>
  ${t.sig ? `<div class="note" style="margin-top:14px"><b>Palabras señal:</b> ${esc(t.sig)}</div>` : ""}<div class="note warn"><b>Error típico.</b> ${esc(t.err)}</div>`);
}
function gramIndex() {
  push("Gramática", `<button class="btn" data-x="${act(() => { const qs = shuffle(GRAMMAR.flatMap(g => g.qs.map(q => ({ q, topic: g.t })))).slice(0, 12); runQuiz("Test mixto", qs.map(x => gq(x.q, x.topic))) })}">Test mixto · 12 preguntas</button><h2>Temas</h2>` +
    list(GRAMMAR.map((g, i) => item(esc(g.t), g.lvl + (S.gram[g.id] != null ? ` · mejor: ${S.gram[g.id]}%` : ""), () => gramTopic(i)))));
}
function gq(q, topic) { const order = shuffle([...q[1].keys()]); return { q: esc(q[0]).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>"), opts: order.map(k => q[1][k]), a: order.indexOf(q[2]), expl: q[3], topic } }
function gramTopic(i) {
  const g = GRAMMAR[i];
  push(g.t, `<p class="psub">${g.lvl}</p><div class="card">${g.notes.map(n => `<p style="margin:8px 0">${n}</p>`).join("")}</div><button class="btn" data-x="${act(() => runQuiz(g.t, shuffle(g.qs).map(q => gq(q)), sc => { S.gram[g.id] = Math.max(S.gram[g.id] || 0, sc); save() }))}">Hacer el test (${g.qs.length})</button>`);
}
function vocabQuiz(words, title) {
  const pool = words.length >= 4 ? words : parseVocab().flatMap(c => c.words);
  const L = shuffle(words.filter(w => !isNew(w.k)).length >= 8 ? words.filter(w => !isNew(w.k)) : words).slice(0, 10);
  runQuiz(title, L.map(w => { const d = shuffle(pool.filter(x => x.tr !== w.tr)).slice(0, 3).map(x => x.tr); const opts = shuffle([w.tr, ...d]); return { q: esc(w.w), au: w.w, opts, a: opts.indexOf(w.tr), expl: w.ex, k: w.k } }));
}
function runQuiz(title, qs, onEnd) {
  let i = 0, ok = 0;
  push(title, (body, pg) => {
    const show = () => {
      if (i >= qs.length) { const sc = Math.round(ok / qs.length * 100); onEnd && onEnd(sc); pg.rt.textContent = ""; body.innerHTML = `<div class="big">${ok}/${qs.length}</div><p class="center" style="color:var(--muted)">${sc >= 85 ? "Muy bien." : sc >= 60 ? "Bien, repasa las que has fallado." : "Vuelve a leer la teoría y repite."}</p><button class="btn" data-x="${act(() => goBack())}">Terminar</button>`; return }
      const q = qs[i]; pg.rt.textContent = `${i + 1} / ${qs.length}`;
      body.innerHTML = `<div class="prog"><i style="width:${i / qs.length * 100}%"></i></div>${q.topic ? `<div class="kind">${esc(q.topic)}</div>` : ""}<div class="q">${q.q}${q.au ? " " + pbtn(q.au, "sm inl") : ""}</div><div id="opts">${q.opts.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div><div id="qx"></div>`;
      if (q.au && S.auto) play(q.au, body.querySelector(".q .play"));
      body.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        if (body.dataset.done === "1") return; body.dataset.done = "1"; const j = +b.dataset.j, good = j === q.a; if (good) ok++; if (q.k) grade(q.k, good);
        body.querySelectorAll(".opt")[q.a].classList.add("right"); if (!good) b.classList.add("wrong");
        $("#qx").innerHTML = `${q.expl ? `<p class="expl">${esc(q.expl)}</p>` : ""}<button class="btn" id="qn">Siguiente</button>`; $("#qn").onclick = () => { body.dataset.done = ""; i++; show() };
      });
    }; show();
  }, { noTitle: 1 });
}
/* tarjetas: items {k, f (delante), b (detrás), x (ejemplo), au (audio), kind, vocab} */
function runCards(title, items, opt) {
  opt = opt || {}; if (!items.length) { toast("No hay tarjetas aquí ahora mismo."); return }
  let L = opt.keepOrder ? items.slice() : shuffle(items).slice(0, 25); const n0 = L.length; let i = 0, ok = 0; const missed = new Set();
  push(title, (body, pg) => {
    const show = () => {
      if (i >= L.length) { pg.rt.textContent = ""; body.innerHTML = `<div class="big">${ok}/${n0}</div><p class="center" style="color:var(--muted)">a la primera</p><p class="center" style="color:var(--muted);font-size:14.5px">Cada tarjeta volverá cuando toque repasarla.</p><button class="btn" data-x="${act(() => goBack())}">Terminar</button>`; return }
      const c = L[i]; pg.rt.textContent = `${Math.min(i + 1, n0)} / ${n0}`;
      const box = (S.cards[c.k] || {}).box || 0;
      const rev = c.vocab && (S.dir === "es" || (S.dir === "mix" && box >= 2)); // palabras ya vistas: de español a inglés
      const front = rev ? c.b : c.f, back = rev ? c.f : c.b;
      const kind = c.kind || (c.vocab ? (rev ? "¿Cómo se dice en inglés?" : "¿Qué significa?") : "");
      body.innerHTML = `<div class="prog"><i style="width:${i / L.length * 100}%"></i></div><div class="kind">${esc(kind)}</div>
      <div class="fc" id="fc"><div class="w">${esc(front)}</div>${!rev && c.vocab ? pbtn(c.au) : ""}<div class="h">Toca para ver la respuesta</div></div><div id="fb"></div>`;
      if (!rev && c.vocab && S.auto) play(c.au, body.querySelector("#fc .play"));
      const reveal = () => {
        if ($("#fb").innerHTML) return;
        $("#fc").innerHTML = `<div class="w" style="font-size:20px;color:var(--muted);font-weight:600">${esc(front)}</div><div class="a" style="font-size:22px">${esc(back)}</div>${c.x ? `<div class="x">${esc(c.x)}</div>` : ""}${pbtn(c.aux || c.au || c.x)}`;
        $("#fb").innerHTML = `<div class="row2" style="margin-top:14px"><button class="btn ghost" id="cn">Otra vez</button><button class="btn" id="cy">Lo sé</button></div>`;
        if (S.auto && (c.au || c.x)) play(rev || !c.vocab ? (c.au || c.x) : (c.aux || c.au), $("#fc .play"));
        $("#cn").onclick = () => { grade(c.k, false); if (!missed.has(c.k)) { missed.add(c.k); L.push(c) } i++; show() };
        $("#cy").onclick = () => { grade(c.k, true); if (!missed.has(c.k)) ok++; i++; show() };
      };
      $("#fc").onclick = e => { if (!e.target.closest(".play")) reveal() };
    }; show();
  }, { noTitle: 1 });
}
function minePage() {
  push("Mis palabras", (body) => {
    body.innerHTML = `<div class="ptitle">Mis palabras</div><p class="psub">Pega palabras de Reverso, de clase o de goprep.gg. Una por línea: <b>palabra - traducción - ejemplo</b> (el ejemplo es opcional).</p>
    <textarea class="in" id="imp" placeholder="tackle - abordar - We need to tackle this problem."></textarea><button class="btn" id="addw">Añadir</button>
    ${S.custom.length ? `<h2>${S.custom.length} palabras</h2><div class="list">${S.custom.map((w, i) => `<div class="ph">${pbtn(w.w)}<div class="tx"><div class="en">${esc(w.w)}</div><div class="es">${esc(w.tr)}</div>${w.ex ? `<div class="ex">${esc(w.ex)}</div>` : ""}</div><button style="color:var(--bad);font-size:14px;padding:6px" data-x="${act(() => { S.custom.splice(i, 1); save(); replaceTop(minePage) })}">Quitar</button></div>`).join("")}</div><p class="foot">Tus palabras usan la voz del iPhone (las de la app tienen voz grabada).</p>` : ""}`;
    $("#addw").onclick = () => {
      const have = new Set(S.custom.map(x => x.w.toLowerCase())); let n = 0;
      $("#imp").value.split(/\r?\n/).map(l => l.trim()).filter(Boolean).forEach(l => {
        let p = l.includes("\t") ? l.split("\t") : l.includes(";") ? l.split(";") : l.includes("|") ? l.split("|") : l.includes(" - ") ? l.split(" - ") : l.includes(" – ") ? l.split(" – ") : l.split(",");
        p = p.map(x => x.replace(/^"|"$/g, "").trim()).filter(Boolean); if (p.length < 2) return; const w = p[0];
        if (/^(source|word|english|inglés|front)$/i.test(w) || have.has(w.toLowerCase())) return; S.custom.push({ w, tr: p[1], ex: p.slice(2).join(" ") }); have.add(w.toLowerCase()); n++;
      });
      save(); if (n) { toast(`Añadidas ${n} palabras`); replaceTop(minePage) } else toast("Usa el formato «palabra - traducción»");
    };
  }, { noTitle: 1 });
}
function settingsPage() {
  push("Ajustes", (body) => {
    const draw = () => {
      body.innerHTML = `<div class="ptitle">Ajustes</div>
      <h2>Audio</h2><div class="list">
        <button class="item" id="sa"><span class="tx"><b>Reproducir audio automáticamente</b><small>En tarjetas y tests</small></span><span style="color:var(--muted)">${S.auto ? "Sí" : "No"}</span></button>
        <button class="item" id="sd"><span class="tx"><b>Tarjetas de vocabulario</b><small>Mixto: las nuevas en inglés; cuando ya las conoces, de español a inglés</small></span><span style="color:var(--muted)">${{ mix: "Mixto", en: "EN → ES", es: "ES → EN" }[S.dir]}</span></button>
        <button class="item" id="dl"><span class="tx"><b>Descargar todo el audio</b><small id="dls">Para escucharlo sin datos (metro, tren). Unos 15 MB.</small></span></button>
        <button class="item" id="rv"><span class="tx"><b>Revisar el audio</b><small>Escucha las grabaciones y marca las que suenen raras${Object.keys(S.flags || {}).length ? ` · ${Object.keys(S.flags).length} marcadas` : ""}</small></span>${CHEV}</button>
        ${Object.keys(S.flags || {}).length ? `<button class="item" id="cf"><span class="tx"><b>Copiar las marcadas</b><small>Pégamelas en el chat y las vuelvo a grabar</small></span></button>` : ""}
        <button class="item" id="ma"><span class="tx"><b>Comprobación del audio</b><small id="mas">Comprobando…</small></span></button></div>
      <h2>Copia de seguridad</h2><p class="foot" style="margin-top:0">El progreso se guarda solo en este móvil. Si borras la app de la pantalla de inicio, se pierde.</p>
      <div class="list"><button class="item" id="ex"><span class="tx"><b>Exportar copia</b><small>A Archivos, Drive, AirDrop…</small></span></button>
      <label class="item"><span class="tx"><b>Importar copia</b></span><input type="file" accept=".json,application/json,text/plain" style="display:none" id="imf"></label></div>
      <div class="list" style="margin-top:22px"><button class="item" id="rs"><span class="tx"><b style="color:var(--bad)">Borrar todo el progreso</b></span></button></div><p class="foot center">Versión ${VERSION}${S.lastBackup ? ` · última copia: ${S.lastBackup}` : ""}</p>`;
      $("#sa").onclick = () => { S.auto = !S.auto; save(); draw() };
      $("#sd").onclick = () => { S.dir = { mix: "en", en: "es", es: "mix" }[S.dir]; save(); draw() };
      $("#dl").onclick = downloadAudio; $("#rv").onclick = audioReview; if ($("#cf")) $("#cf").onclick = () => copyList(S.flags, "Lista");
      const miss = missingAudio(), mn = miss ? Object.keys(miss).length : null;
      $("#mas").textContent = mn === null ? "No se ha podido comprobar (sin conexión)" : mn ? `${mn} frases sin audio grabado (suenan con la voz del iPhone). Toca para copiar la lista.` : "Todo el contenido tiene su audio grabado ✓";
      $("#ma").onclick = () => { if (mn) copyList(miss, "Lista") };
      $("#ex").onclick = exportBackup;
      $("#imf").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (!d.cards) throw 0; S = d; initS(); save(); toast("Progreso restaurado") } catch (x) { toast("Ese archivo no es una copia válida") } }) };
      $("#rs").onclick = e => { const b = e.currentTarget; if (!b.dataset.a) { b.dataset.a = 1; b.querySelector("b").textContent = "Toca otra vez para confirmar"; return } S = {}; initS(); save(); toast("Progreso borrado"); draw() };
    }; draw();
  }, { noTitle: 1 });
}
async function downloadAudio() {
  const st = $("#dls"); if (!("caches" in window)) { st.textContent = "Este navegador no permite guardar el audio."; return }
  try {
    const keys = await (await fetch("audio/index.json", { cache: "no-cache" })).json(); const c = await caches.open("ielts-audio-v1"); let done = 0, fail = 0, idx = 0;
    const worker = async () => { while (idx < keys.length) { const k = keys[idx++]; const u = "audio/" + k + ".mp3"; try { if (!(await c.match(u))) { const r = await fetch(u); if (r.ok) await c.put(u, r); else fail++ } } catch (e) { fail++ } done++; if (done % 20 === 0 || done === keys.length) st.textContent = `Descargando… ${Math.round(done / keys.length * 100)} %` } };
    await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
    st.textContent = fail ? `Listo, pero ${fail} archivos fallaron. Vuelve a tocar con buena cobertura.` : "Audio descargado. Ya funciona sin datos.";
  } catch (e) { st.textContent = "Sin conexión. Inténtalo con datos o wifi." }
}

/* ================= PRÁCTICA DE READING ================= */
const fmt = s => `${Math.floor(s / 60)}:${pad(s % 60)}`;
function readMenu() {
  S.read = S.read || {};
  push("Practicar Reading", `<p class="psub">Textos escritos para la app, con preguntas como las del examen. En el examen tendrías unos 20 minutos por texto.</p>` +
    list(READ_TESTS.map((r, i) => { const qn = r.blocks.reduce((s, b) => s + b.qs.length, 0), best = S.read[r.id]; return item(esc(r.t), `${r.lvl} · ${qn} preguntas · ${r.min} min${best != null ? ` · mejor: ${best}/${qn}` : ""}`, () => readTest(i), String(i + 1)) })) +
    `<div class="note" style="margin-top:16px"><b>Cómo usarlo.</b> Lee primero las preguntas, después el texto. Cambia entre «Texto» y «Preguntas» arriba. Al final pulsa «Corregir» y lee por qué en las que falles.</div>`);
}
const TF = { tfng: ["TRUE", "FALSE", "NOT GIVEN"], ynng: ["YES", "NO", "NOT GIVEN"] };
function readTest(ri) {
  const r = READ_TESTS[ri], ans = {}; let done = false, sec = 0, view = "q";
  const qs = []; r.blocks.forEach((b, bi) => b.qs.forEach((q, qi) => qs.push({ b, q, id: bi + "-" + qi, n: qs.length + 1 })));
  push(r.t, (body, pg) => {
    clearInterval(TM); TM = setInterval(() => { if (!done) { sec++; pg.rt.textContent = fmt(sec) } }, 1000);
    const okOf = x => { const v = ans[x.id]; if (v == null || v === "") return false; if (x.b.type === "gap") return x.q.a.split("|").some(a => norm(a) === norm(v)); if (x.b.type === "mc") return +v === x.q.a; return String(v).trim() === x.q.a };
    const qHTML = x => {
      const { b, q, id, n } = x, v = ans[id], res = done ? (okOf(x) ? "ok" : "no") : "";
      let ctl = "";
      if (TF[b.type]) ctl = `<div class="seg3">${TF[b.type].map(o => `<button class="sgb ${v === o ? "on" : ""} ${done && o === q.a ? "right" : ""}" data-q="${id}" data-v="${o}">${o}</button>`).join("")}</div>`;
      else if (b.type === "head") ctl = `<select class="in sel" data-q="${id}"><option value="">Elige heading</option>${b.opts.map(o => { const k = o.split(/\s+/)[0]; return `<option value="${k}" ${v === k ? "selected" : ""}>${esc(o)}</option>` }).join("")}</select>`;
      else if (b.type === "para") ctl = `<div class="seg3">${r.paras.map(p => `<button class="sgb ${v === p[0] ? "on" : ""} ${done && p[0] === q.a ? "right" : ""}" data-q="${id}" data-v="${p[0]}">${p[0]}</button>`).join("")}</div>`;
      else if (b.type === "gap") ctl = `<input class="in gapin ${res}" data-q="${id}" value="${esc(v || "")}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tu respuesta">`;
      else if (b.type === "mc") ctl = q.opts.map((o, j) => `<button class="opt sm ${+v === j && v !== undefined ? "sel" : ""} ${done && j === q.a ? "right" : ""} ${done && +v === j && j !== q.a ? "wrong" : ""}" data-q="${id}" data-v="${j}"><b>${"ABCD"[j]}</b> ${esc(o)}</button>`).join("");
      const sol = done ? `<div class="note ${res === "ok" ? "" : "warn"}" style="margin:8px 0 0"><b>${res === "ok" ? "Bien" : "Respuesta: " + esc(b.type === "mc" ? "ABCD"[q.a] + " · " + q.opts[q.a] : q.a.split("|")[0])}.</b> ${esc(q.why || "")}</div>` : "";
      return `<div class="rq ${res}"><div class="rqn">${n}</div><div class="rqb"><p class="rqt">${esc(q.q).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</p>${ctl}${sol}</div></div>`;
    };
    const draw = () => {
      const score = qs.filter(okOf).length;
      body.innerHTML = `<div class="segtop"><button class="${view === "t" ? "on" : ""}" id="vt">Texto</button><button class="${view === "q" ? "on" : ""}" id="vq">Preguntas</button></div>` +
        (view === "t" ? `<div class="ptitle" style="font-size:22px;margin-top:14px">${esc(r.t)}</div>${r.paras.map(p => `<div class="rp"><span class="rpl">${p[0]}</span><p>${esc(p[1])}</p></div>`).join("")}<button class="btn soft" id="toq">Ir a las preguntas</button>`
          : `${done ? `<div class="big" style="margin-top:12px">${score}/${qs.length}</div><p class="center" style="color:var(--muted)">en ${fmt(sec)} · ${score / qs.length >= .75 ? "nivel 7 o más en este texto" : score / qs.length >= .6 ? "cerca del 7" : "por debajo del 7: lee bien las explicaciones"}</p>` : ""}` +
            r.blocks.map((b, bi) => `<h2 style="text-transform:none;letter-spacing:0;font-size:14px;line-height:1.4">${esc(b.ins)}</h2>${b.type === "head" ? `<div class="card" style="font-size:14.5px">${b.opts.map(o => `<div style="margin:5px 0">${esc(o)}</div>`).join("")}</div>` : ""}${qs.filter(x => x.b === b).map(qHTML).join("")}`).join("") +
            (done ? `<button class="btn ghost" id="again">Repetir</button>` : `<button class="btn" id="fix">Corregir</button>`));
      const sc = body.parentElement; if (view === "t" || done) sc.scrollTop = 0;
      $("#vt").onclick = () => { view = "t"; draw(); body.parentElement.scrollTop = 0 }; $("#vq").onclick = () => { view = "q"; draw(); body.parentElement.scrollTop = 0 };
      if ($("#toq")) $("#toq").onclick = () => $("#vq").click();
      if (done) { const ag = $("#again"); if (ag) ag.onclick = () => replaceTop(() => readTest(ri)); return }
      body.querySelectorAll("[data-q]").forEach(el => {
        if (el.tagName === "INPUT") el.oninput = () => { ans[el.dataset.q] = el.value };
        else if (el.tagName === "SELECT") el.onchange = () => { ans[el.dataset.q] = el.value };
        else el.onclick = () => { ans[el.dataset.q] = el.dataset.v; const keep = body.parentElement.scrollTop; draw(); body.parentElement.scrollTop = keep };
      });
      const fx = $("#fix"); if (fx) fx.onclick = () => { done = true; S.read = S.read || {}; S.read[r.id] = Math.max(S.read[r.id] || 0, qs.filter(okOf).length); save(); draw() };
    };
    draw();
  }, { noTitle: 1 });
}

/* ================= PRÁCTICA DE LISTENING ================= */
const WHO = { l1: { bf_emma: "Recepcionista", bm_george: "Daniel" }, l2: { bf_emma: "Claire" }, l3: { af_heart: "Tutora", bf_emma: "Maya", bm_george: "Tom" }, l4: { bm_lewis: "Profesor" } };
function lisMenu() {
  S.lis = S.lis || {};
  push("Practicar Listening", `<p class="psub">Guiones escritos para la app y grabados con voces distintas. Lee las preguntas antes de darle al play, como en el examen.</p>` +
    list(LIS_TESTS.map((t, i) => item(esc(t.t), `${t.part} · ${t.desc}${S.lis[t.id] != null ? ` · mejor: ${S.lis[t.id]}/${t.qs.length}` : ""}`, () => lisTest(i), t.part.replace("Part ", "P")))));
}
let LA = null;
function lisTest(li) {
  const t = LIS_TESTS[li], ans = {}; let done = false, plays = 0;
  push(t.t, (body, pg) => {
    stopAudio(); if (LA) LA.pause(); LA = new Audio("audio/lis-" + t.id + ".mp3");
    pg.onClose = () => { LA.pause() };
    const okOf = (q, i) => { const v = ans[i]; if (v == null || v === "") return false; return q.type === "mc" ? +v === q.a : q.a.split("|").some(a => norm(a).replace(/\s/g, "") === norm(v).replace(/\s/g, "")) };
    const draw = () => {
      const score = t.qs.filter(okOf).length;
      body.innerHTML = `<div class="kind" style="margin-top:6px">${t.part}</div><div class="ptitle" style="font-size:24px">${esc(t.t)}</div>
      <div class="player card"><button class="pbig" id="pp" aria-label="Reproducir"><svg viewBox="0 0 12 14" width="18" height="18"><path d="M1 1.2v11.6c0 .6.7 1 1.2.7l9.3-5.8c.5-.3.5-1 0-1.3L2.2.5C1.7.2 1 .6 1 1.2z" fill="currentColor"/></svg></button><div style="flex:1"><div class="pbar"><i id="pbi"></i></div><div class="ptime" id="ptm">0:00</div></div></div>
      <p class="foot" style="margin-top:0">${plays ? "En el examen solo lo oirías una vez." : "Lee las preguntas antes de empezar. En el examen solo se oye una vez."}</p>
      ${done ? `<div class="big" style="margin-top:6px">${score}/${t.qs.length}</div>` : ""}
      <h2 style="text-transform:none;letter-spacing:0;font-size:14px">${esc(t.ins)}</h2>
      ${t.qs.map((q, i) => { const v = ans[i], res = done ? (okOf(q, i) ? "ok" : "no") : "";
        const ctl = q.type === "mc" ? q.opts.map((o, j) => `<button class="opt sm ${v !== undefined && +v === j ? "sel" : ""} ${done && j === q.a ? "right" : ""} ${done && v !== undefined && +v === j && j !== q.a ? "wrong" : ""}" data-q="${i}" data-v="${j}"><b>${"ABC"[j]}</b> ${esc(o)}</button>`).join("") : `<input class="in gapin ${res}" data-q="${i}" value="${esc(v || "")}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
        const sol = done && res === "no" ? `<div class="note warn" style="margin:8px 0 0"><b>Respuesta:</b> ${esc(q.type === "mc" ? "ABC"[q.a] + " · " + q.opts[q.a] : q.a.split("|")[0])}</div>` : "";
        return `<div class="rq ${res}"><div class="rqn">${i + 1}</div><div class="rqb"><p class="rqt">${esc(q.q).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</p>${ctl}${sol}</div></div>` }).join("")}
      ${done ? `<h2>Transcripción</h2><div class="card">${t.lines.map(l => `<p style="margin:8px 0"><b>${esc((WHO[t.id] || {})[l[0]] || "")}:</b> ${esc(l[1])}</p>`).join("")}</div><button class="btn ghost" id="again">Repetir</button>` : `<button class="btn" id="fix">Corregir</button>`}`;
      const pp = $("#pp"), bi = $("#pbi"), tm = $("#ptm");
      const sync = () => { pp.classList.toggle("on", !LA.paused); pp.innerHTML = LA.paused ? '<svg viewBox="0 0 12 14" width="18" height="18"><path d="M1 1.2v11.6c0 .6.7 1 1.2.7l9.3-5.8c.5-.3.5-1 0-1.3L2.2.5C1.7.2 1 .6 1 1.2z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 12 14" width="16" height="16"><rect x="1" y="1" width="3.5" height="12" rx="1" fill="currentColor"/><rect x="7.5" y="1" width="3.5" height="12" rx="1" fill="currentColor"/></svg>' };
      LA.ontimeupdate = () => { if (LA.duration) { bi.style.width = (LA.currentTime / LA.duration * 100) + "%"; tm.textContent = `${fmt(Math.floor(LA.currentTime))} / ${fmt(Math.floor(LA.duration))}` } };
      LA.onplay = LA.onpause = sync; LA.onended = () => { plays++; sync() }; LA.onerror = () => { tm.textContent = "No se ha podido cargar el audio (¿sin conexión?)" };
      pp.onclick = () => { stopAudio(); if (LA.paused) LA.play().catch(() => {}); else LA.pause() }; sync(); LA.ontimeupdate();
      if (done) { $("#again").onclick = () => replaceTop(() => lisTest(li)); return }
      body.querySelectorAll("[data-q]").forEach(el => {
        if (el.tagName === "INPUT") el.oninput = () => { ans[el.dataset.q] = el.value };
        else el.onclick = () => { ans[el.dataset.q] = el.dataset.v; const keep = body.parentElement.scrollTop; draw(); body.parentElement.scrollTop = keep };
      });
      $("#fix").onclick = () => { done = true; LA.pause(); S.lis = S.lis || {}; S.lis[t.id] = Math.max(S.lis[t.id] || 0, t.qs.filter(okOf).length); save(); draw(); body.parentElement.scrollTop = 0 };
    };
    draw();
  }, { noTitle: 1 });
}

/* ================= BUSCADOR GLOBAL ================= */
function searchIndex() {
  const L = [];
  parseVocab().forEach(c => c.words.forEach(w => L.push({ src: c.mine ? "Mis palabras" : "Vocabulario", en: w.w, es: w.tr, ex: w.ex })));
  CONNECTORS.forEach(g => g.items.forEach(c => L.push({ src: "Conector · " + g.f, en: c[0], es: c[1], ex: c[2] })));
  IRREG.forEach(v => L.push({ src: "Verbo irregular", en: `${v[0]} · ${v[1]} · ${v[2]}`, au: irrTTS(v), es: v[3], ex: v[4] }));
  SPEAKING.banks.forEach(b => b.items.forEach(x => L.push({ src: "Speaking · " + b.t, en: x[1], es: x[0] })));
  WRITING.banks.forEach(b => b.items.forEach(x => L.push({ src: "Writing · " + b.t, en: x[1], es: x[0], ex: x[2] })));
  SPEAKING.upgrade.forEach(u => L.push({ src: "Reformula", en: u[1], es: "En vez de: " + u[0] }));
  READING.para.forEach(p => L.push({ src: "Paráfrasis", en: p[0], es: p[1], au: p[0] + ": " + p[1] }));
  LISTENING.mapw.forEach(m => L.push({ src: "Mapas", en: m[0], es: m[1] }));
  TENSES.forEach(t => t.ex.forEach(e => L.push({ src: "Tiempos · " + t.t, en: e, es: "" })));
  return L;
}
function searchPage() {
  const IDX = searchIndex();
  push("Buscar", (body) => {
    body.innerHTML = `<input class="search" id="gs" placeholder="Palabra, conector o verbo, en inglés o español" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:8px"><div id="gr"><p class="empty">Busca en todo: vocabulario, conectores, verbos, frases de Writing y Speaking, paráfrasis…</p></div>`;
    const inp = $("#gs"); setTimeout(() => inp.focus(), 380);
    inp.oninput = () => {
      const q = norm(inp.value); if (q.length < 2) { $("#gr").innerHTML = ""; return }
      const hits = IDX.map(x => { const en = norm(x.en), es = norm(x.es); const s = en.startsWith(q) ? 3 : en.includes(q) ? 2 : es.includes(q) ? 1.5 : norm(x.ex).includes(q) ? 1 : 0; return [s, x] }).filter(h => h[0]).sort((a, b) => b[0] - a[0]).slice(0, 60);
      $("#gr").innerHTML = hits.length ? `<p class="foot" style="margin:4px 4px 10px">${hits.length === 60 ? "60+" : hits.length} resultados</p><div class="list">${hits.map(([, x]) => `<div class="ph">${pbtn(x.au || (x.en.includes("[") ? "" : x.en))}<div class="tx"><div class="src">${esc(x.src)}</div><div class="en">${esc(x.en)}</div>${x.es ? `<div class="es">${esc(x.es)}</div>` : ""}${sayEx(x.ex)}</div></div>`).join("")}</div>` : `<div class="empty">Nada con «${esc(inp.value)}»</div>`;
    };
  }, { noTitle: 1 });
}

/* ================= REVISAR EL AUDIO ================= */
function audioReview() {
  const all = []; const seen = new Set(); audioTexts().forEach(([t]) => { const k = akey(t); if (!seen.has(k)) { seen.add(k); all.push([k, t]) } });
  S.flags = S.flags || {};
  push("Revisar el audio", (body, pg) => {
    let i = Math.min(S.revPos || 0, all.length - 1);
    const show = (auto) => {
      const [k, t] = all[i]; pg.rt.textContent = `${i + 1} / ${all.length}`;
      body.innerHTML = `<div class="prog"><i style="width:${i / all.length * 100}%"></i></div><p class="psub">Escucha y marca lo que suene raro: una palabra mal pronunciada, un corte, un ruido. Te las regenero.</p>
      <div class="fc" style="min-height:200px;cursor:default"><div class="w" style="font-size:${t.length > 80 ? 16 : 22}px;font-weight:600">${esc(t.length > 300 ? t.slice(0, 300) + "…" : t)}</div>${pbtn(t)}${S.flags[k] ? `<div class="h" style="color:var(--bad)">Marcada como rara</div>` : ""}</div>
      <div class="row2" style="margin-top:14px"><button class="btn ghost" id="rb">Suena raro</button><button class="btn" id="rg">Bien</button></div>
      <div class="row2" style="margin-top:10px"><button class="btn ghost" id="rp">Anterior</button><button class="btn ghost" id="rn">Saltar 10</button></div>`;
      if (auto) play(t, body.querySelector(".fc .play"));
      const go = d => { i = Math.max(0, Math.min(all.length - 1, i + d)); S.revPos = i; save(); show(true) };
      $("#rb").onclick = () => { S.flags[k] = t; save(); toast("Marcada"); go(1) };
      $("#rg").onclick = () => { delete S.flags[k]; save(); go(1) };
      $("#rp").onclick = () => go(-1); $("#rn").onclick = () => go(10);
    };
    show(false);
  }, { noTitle: 1 });
}
function copyList(obj, label) {
  const txt = Object.values(obj).map(t => "- " + t).join("\n");
  const ok = () => toast(label + " copiada: pégamela en el chat");
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, () => toast("No se ha podido copiar")); else toast("No se puede copiar aquí");
}

/* ================= COMPROBACIÓN DE AUDIO Y ACTUALIZACIONES ================= */
function missingAudio() { if (!AK) return null; const m = {}; audioTexts().forEach(([t]) => { const k = akey(t); if (!AK.has(k)) m[k] = cleanTTS(t) }); return Object.assign(m, S.miss || {}) }
function checkUpdate() {
  fetch("version.json", { cache: "no-store" }).then(r => r.json()).then(j => {
    if (!j.v || j.v === VERSION || $("#upd")) return;
    const b = document.createElement("button"); b.id = "upd"; b.className = "upd"; b.innerHTML = `<b>Hay una versión nueva</b><span>Actualizar</span>`;
    b.onclick = async () => { b.querySelector("span").textContent = "Actualizando…"; try { for (const k of await caches.keys()) if (k.startsWith("ielts-app")) await caches.delete(k); const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update() } catch (e) {} location.reload() };
    document.body.appendChild(b);
  }).catch(() => {});
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkUpdate() });

/* ================= arranque ================= */
const ROOTS = { reading: rootReading, listening: rootListening, writing: rootWriting, speaking: rootSpeaking, lengua: rootLengua };
function renderRoot(t) { ROOTS[t](document.getElementById("root-" + t)) }
setTab(TAB);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
setTimeout(checkUpdate, 1500);
if (window.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {} }
