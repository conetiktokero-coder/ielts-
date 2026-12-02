/* ================= READING (Academic) ================= */
const READING = {
facts:[
 ["Formato","60 min · 3 textos largos (entre 2.150 y 2.750 palabras en total) · 40 preguntas · cada texto es más difícil que el anterior."],
 ["En ordenador","Desde 2026 el IELTS es por ordenador: escribes las respuestas directamente, sin tiempo extra para pasarlas. Puedes subrayar (highlight) y marcar preguntas para revisar."],
 ["Puntuación","1 punto por respuesta. No restan los fallos: nunca dejes nada en blanco."],
 ["Para un 7","Unas 30 de 40. Para 7,5: 33. Para 8: 35."]
],
score:[["39–40","9"],["37–38","8.5"],["35–36","8"],["33–34","7.5"],["30–32","7"],["27–29","6.5"],["23–26","6"],["19–22","5.5"],["15–18","5"]],
strategy:[
 ["Reparte el tiempo","Texto 1: 17 min · Texto 2: 20 min · Texto 3: 23 min. Si una pregunta te atasca más de 1 minuto, pon tu mejor opción, márcala y sigue."],
 ["Preguntas primero","Lee las preguntas del bloque antes que el texto. Así lees buscando algo, no por leer."],
 ["Skim de 2 minutos","Lee el título, la primera frase de cada párrafo y la última del texto. Te da el mapa: de qué va cada párrafo."],
 ["Scan con palabras ancla","Busca nombres propios, fechas, cifras y palabras técnicas: no se pueden parafrasear y te llevan al sitio exacto."],
 ["Espera paráfrasis","La respuesta casi nunca usa las mismas palabras que la pregunta. Si ves la misma palabra exacta, desconfía: suele ser una trampa."],
 ["Sigue el orden","En casi todos los tipos las respuestas van en el orden del texto. Excepciones: matching headings, matching information y matching features."],
 ["Copia la ortografía","Las palabras de la respuesta salen del texto: cópialas tal cual. Una falta = respuesta incorrecta."]
],
types:[
 {t:"True / False / Not Given",what:"¿La frase coincide con la información del texto?",how:["True: el texto dice lo mismo con otras palabras.","False: el texto dice lo contrario.","Not Given: el texto no dice nada sobre eso (o solo habla del tema, sin confirmar ni negar)."],trick:"Pregunta clave: ¿puedo encontrar una frase que lo CONTRADIGA? Si sí → False. Si no hay nada que lo confirme ni lo niegue → Not Given. No uses lo que tú sabes del tema.",trap:"Palabras que lo cambian todo: all, always, only, never, most, some, may. «Most scientists agree» ≠ «All scientists agree» → False."},
 {t:"Yes / No / Not Given",what:"Igual que True/False, pero sobre la OPINIÓN del autor, no sobre hechos.",how:["Yes: el autor opina eso.","No: el autor opina lo contrario.","Not Given: el autor no da su opinión sobre eso."],trick:"Busca verbos y adjetivos de opinión: argue, claim, unfortunately, surprisingly, it is clear that.",trap:"Que otra persona del texto lo opine no significa que el autor esté de acuerdo."},
 {t:"Matching headings",what:"Elegir el título correcto para cada párrafo.",how:["Lee el párrafo entero rápido, no solo la primera frase.","Resume la idea principal con 3–4 palabras tuyas.","Busca el heading que diga esa idea general."],trick:"Haz primero los párrafos cortos o claros; así eliminas opciones para los difíciles. Sobran headings: siempre hay distractores.",trap:"Un heading que repite una palabra concreta del párrafo suele ser trampa: el heading resume la idea global, no un detalle."},
 {t:"Matching information",what:"¿Qué párrafo contiene…? (un ejemplo, una razón, una comparación…)",how:["Fíjate en el TIPO de información: an example of, a reason for, a description of.","Busca detalles, no ideas generales.","Haz este tipo al final: ya conocerás el texto."],trick:"Una letra puede salir más de una vez y algunos párrafos no salen. No van en orden.",trap:"No confundas el tema del párrafo con un detalle escondido en medio de él."},
 {t:"Matching features",what:"Relacionar afirmaciones con personas, investigadores, fechas o lugares.",how:["Localiza y subraya todos los nombres en el texto primero.","Lee lo que dice cada persona y compara con las afirmaciones."],trick:"Los nombres son fáciles de encontrar con scan: es el tipo más rápido si lo haces así.",trap:"Un mismo investigador puede aparecer en varios párrafos: lee todas sus menciones."},
 {t:"Matching sentence endings",what:"Completar el principio de una frase con el final correcto.",how:["Lee el principio y predice cómo podría acabar.","Busca la parte del texto con la idea del principio.","Comprueba que el final tenga sentido gramatical Y lógico."],trick:"Las respuestas van en orden. La gramática elimina opciones rápido (singular/plural, verbo/sustantivo).",trap:"Varios finales son ciertos según el texto, pero solo uno encaja con ESE principio."},
 {t:"Multiple choice",what:"Elegir A, B, C o D.",how:["Lee la pregunta (no las opciones) y localiza la zona del texto.","Lee esa zona con detalle.","Ahora descarta opciones una a una."],trick:"Elimina las que son falsas, las que no aparecen y las que son ciertas pero no responden a la pregunta.",trap:"La opción con las mismas palabras que el texto suele ser la trampa."},
 {t:"Summary / note / table completion",what:"Rellenar huecos de un resumen o tabla.",how:["Mira el límite: «NO MORE THAN TWO WORDS» = máximo 2.","Predice qué falta: ¿sustantivo, adjetivo, número? ¿Singular o plural?","Busca la paráfrasis de lo que hay alrededor del hueco."],trick:"Con caja de palabras: las opciones son sinónimos del texto, no copias. Sin caja: copias la palabra exacta del texto.",trap:"Pasarte del límite de palabras = 0. Los números cuentan como una palabra; «AND/OR A NUMBER» significa que puede haber un número además."},
 {t:"Sentence completion",what:"Completar frases con palabras del texto.",how:["Subraya las palabras clave antes del hueco.","Localiza la paráfrasis en el texto.","Copia la palabra exacta, sin cambiar la forma."],trick:"Lee la frase completa al final: tiene que ser gramaticalmente correcta.",trap:"No cambies la palabra del texto (decision → decide). Si no encaja, es otra."},
 {t:"Diagram / flow-chart",what:"Etiquetar un diagrama o completar un proceso.",how:["Mira el diagrama y entiende el orden del proceso.","Busca en el texto la parte que describe el diagrama (suele estar junta).","Sigue el orden de las etapas."],trick:"Las respuestas suelen estar concentradas en uno o dos párrafos.",trap:"Ojo con plurales: copia la palabra como esté en el texto."},
 {t:"Short-answer questions",what:"Responder preguntas con pocas palabras del texto.",how:["Subraya la palabra interrogativa: what, where, how many.","Localiza con palabras ancla.","Copia solo las palabras necesarias."],trick:"Van en orden. «How many» = número, «Where» = lugar.",trap:"Respetar el límite de palabras; no hace falta una frase completa."}
],
traps:[
 ["Usar lo que sabes","Si el texto no lo dice, no cuenta, aunque sea verdad en la vida real (ojo, como químico es fácil caer)."],
 ["Leer el texto entero con calma","No hay tiempo. Lee rápido para ubicarte y despacio solo donde está la respuesta."],
 ["Perder tiempo en una pregunta","Todas valen lo mismo. Pon algo, marca y sigue."],
 ["Ortografía y plurales","«equipment» y no «equipments»; «researchers» si el hueco pide plural."],
 ["Pasarse del límite de palabras","«NO MORE THAN TWO WORDS» y escribes tres: cero, aunque la idea sea correcta."]
],
/* Paráfrasis típicas: [palabra de la pregunta, cómo puede aparecer en el texto o el audio] */
para:[
 ["increase","rise · growth · go up · climb · surge"],
 ["decrease","fall · decline · drop · go down · shrink"],
 ["children","young people · youngsters · kids · minors"],
 ["old people","the elderly · older adults · senior citizens · pensioners"],
 ["important","significant · crucial · essential · key · vital"],
 ["problem","issue · challenge · difficulty · drawback"],
 ["cause","lead to · result in · bring about · trigger"],
 ["because of","due to · owing to · as a result of · thanks to"],
 ["help","assist · support · aid · make it easier to"],
 ["show","indicate · reveal · demonstrate · suggest"],
 ["start","begin · launch · set up · introduce"],
 ["stop","end · put an end to · ban · phase out"],
 ["make","produce · manufacture · create · build"],
 ["research","study · investigation · experiment · survey"],
 ["scientist","researcher · expert · specialist"],
 ["difficult","hard · challenging · demanding · tough"],
 ["about (≈)","roughly · approximately · around · nearly"],
 ["many","numerous · a large number of · plenty of"],
 ["not enough","a lack of · a shortage of · insufficient"],
 ["at first","initially · originally · in the beginning"],
 ["now","currently · at present · these days · nowadays"],
 ["common","widespread · typical · frequent"],
 ["rare","uncommon · unusual · scarce"],
 ["cheap","inexpensive · affordable · low-cost"],
 ["expensive","costly · pricey · high-priced"],
 ["benefit","advantage · upside · positive effect"],
 ["disadvantage","drawback · downside · negative effect"],
 ["change","alter · modify · transform · shift"],
 ["similar","alike · comparable · the same as"],
 ["different","distinct · varied · not the same as"]
]
};

/* ================= LISTENING ================= */
const LISTENING = {
facts:[
 ["Formato","Unos 30 min · 4 partes · 40 preguntas · cada audio se oye UNA sola vez. Igual en Academic y General."],
 ["En ordenador","Escribes las respuestas mientras escuchas. Al final tienes unos 2 minutos para revisar (ya no hay 10 minutos para pasar respuestas)."],
 ["Ortografía","Cuenta. Una letra mal = respuesta incorrecta. Mayúsculas y minúsculas no importan."],
 ["Para un 7","30 de 40. Para 7,5: 32. Para 8: 35."]
],
score:[["39–40","9"],["37–38","8.5"],["35–36","8"],["32–34","7.5"],["30–31","7"],["26–29","6.5"],["23–25","6"],["18–22","5.5"],["16–17","5"]],
parts:[
 {t:"Part 1",what:"Conversación entre 2 personas, situación cotidiana (reservar algo, apuntarse a un curso).",q:"Rellenar un formulario o notas.",tips:["Nombres deletreados, teléfonos, fechas, precios, direcciones.","Las correcciones son la trampa típica: «It's 15th… sorry, no, the 16th»."]},
 {t:"Part 2",what:"Una persona hablando de algo cotidiano (visita guiada, instalaciones, un evento).",q:"Mapas, opción múltiple, matching.",tips:["En los mapas, localiza primero dónde está el hablante y la entrada.","Aprende el vocabulario de direcciones (pestaña Listening → Mapas)."]},
 {t:"Part 3",what:"Conversación de 2–4 personas en un contexto académico (estudiantes y tutor hablando de un trabajo).",q:"Opción múltiple, matching de opiniones.",tips:["La parte más difícil para muchos: opiniones que cambian y gente que se interrumpe.","Escucha quién dice qué y si el otro está de acuerdo o no."]},
 {t:"Part 4",what:"Una clase o conferencia académica. Sin pausa en medio.",q:"Completar notas (sobre todo).",tips:["Lee todas las preguntas antes: no habrá pausa para leer las de la segunda mitad.","Los signposts te dicen dónde estás: «Moving on to…», «The second factor is…»."]}
],
strategy:[
 ["Usa el tiempo antes de cada parte","Lee las preguntas, subraya palabras clave y predice: ¿qué tipo de palabra falta? ¿Un número? ¿Un nombre? ¿Plural?"],
 ["Escucha sinónimos, no las palabras exactas","La pregunta dice «cheap» y el audio dice «it won't cost much». Repasa las paráfrasis en Reading."],
 ["Las respuestas van en orden","Si se te escapa una, olvídala y céntrate en la siguiente. Si no, pierdes dos o tres."],
 ["Cuidado con la primera opción que oyes","Muchas veces se menciona una opción y luego se descarta: «We thought about the museum, but it's closed on Mondays»."],
 ["Escribe mientras escuchas","Escribe rápido aunque sea con faltas y corrige en los 2 minutos finales."],
 ["Revisa al final","Ortografía, plurales, límite de palabras y que la frase tenga sentido."]
],
traps:[
 ["Correcciones","«The meeting is on Tuesday. Oh, actually, they've moved it to Thursday.» → Thursday."],
 ["Números parecidos","13 / 30, 14 / 40, 15 / 50: en los «-teen» el acento va al final (thir-TEEN), en los «-ty» al principio (THIR-ty)."],
 ["Letras que confunden a hispanohablantes","A (ei) · E (i) · I (ai) · G (yi) · J (yei) · R (ar) · Y (uai) · H (eich) · W (dabl-iu) · Z (zed en UK)."],
 ["Plurales","Si el audio dice «two bedrooms», escribe bedrooms. Una «s» olvidada = error."],
 ["Límite de palabras","«ONE WORD ONLY» y escribes «a lake»: incorrecto. Lake."],
 ["Distractores en el mapa","El hablante menciona edificios que no son la respuesta: espera a la referencia exacta."]
],
nums:[
 ["0 en teléfonos","«oh»: 07 = «oh seven»."],
 ["Dobles","«double five» = 55 · «triple two» = 222."],
 ["Fechas","«the third of May» o «May the third» → 3 May / May 3. Ambos valen."],
 ["Precios","«twelve fifty» = £12.50 · «a hundred and five pounds» = £105."],
 ["Horas","«half past six» = 6:30 · «quarter to nine» = 8:45."],
 ["Códigos postales UK","Mezclan letras y números: «BS8 2LT». Escucha con cuidado cada carácter."],
 ["Porcentajes y decimales","«nought point five» / «zero point five» = 0.5."]
],
mapw:[
 ["opposite","enfrente de"],["next to / beside","al lado de"],["adjacent to","contiguo a"],["between","entre"],["in front of","delante de"],["behind","detrás de"],["at the end of the corridor","al final del pasillo"],["on the corner of","en la esquina de"],["at the junction","en el cruce"],["across from","al otro lado de"],["to the left of the entrance","a la izquierda de la entrada"],["just past","justo después de"],["halfway along","a mitad de"],["in the north-east corner","en la esquina noreste"],["go straight ahead","sigue recto"],["turn right","gira a la derecha"],["the path runs alongside","el camino va paralelo a"],["clockwise","en el sentido de las agujas del reloj"]
],
spelling:["accommodation","address","beginner","business","calendar","centre","colleague","committee","convenient","definitely","environment","equipment","February","government","guarantee","library","licence","necessary","occasionally","parallel","questionnaire","receipt","recommend","restaurant","schedule","separate","souvenir","temperature","Thursday","vegetarian","Wednesday","weird"],
/* Dictado: tts = lo que se oye, ans = lo que tienes que escribir (varias opciones separadas por |) */
dict:[
 {k:"Nombres",tts:"My surname is Thompson. That's T, H, O, M, P, S, O, N.",ans:"Thompson"},
 {k:"Nombres",tts:"It's Gerrard. G, E, double R, A, R, D.",ans:"Gerrard"},
 {k:"Nombres",tts:"The street is called Whitley Road. That's W, H, I, T, L, E, Y.",ans:"Whitley Road|Whitley"},
 {k:"Nombres",tts:"Her name is Jessica Hale. Hale is spelt H, A, L, E.",ans:"Hale"},
 {k:"Nombres",tts:"The hotel is the Bayview. B, A, Y, V, I, E, W.",ans:"Bayview"},
 {k:"Nombres",tts:"I live in Greenfield. G, R, double E, N, F, I, E, L, D.",ans:"Greenfield"},
 {k:"Nombres",tts:"My first name is Joanne. J, O, A, double N, E.",ans:"Joanne"},
 {k:"Nombres",tts:"The company is called Fielding. F, I, E, L, D, I, N, G.",ans:"Fielding"},
 {k:"Nombres",tts:"The instructor's name is Mr Keighley. K, E, I, G, H, L, E, Y.",ans:"Keighley"},
 {k:"Nombres",tts:"It's on Quarry Lane. Q, U, A, double R, Y.",ans:"Quarry Lane|Quarry"},
 {k:"Números",tts:"My phone number is oh seven nine double four, three one six, eight two five.",ans:"07944316825|07944 316825|07944 316 825"},
 {k:"Números",tts:"The reference number is four seven triple two nine.",ans:"472229"},
 {k:"Números",tts:"There were thirteen people in the group.",ans:"13"},
 {k:"Números",tts:"About thirty people signed up for the course.",ans:"30"},
 {k:"Números",tts:"The room holds fifteen students, not fifty.",ans:"15"},
 {k:"Números",tts:"The population is roughly forty thousand.",ans:"40000|40,000"},
 {k:"Números",tts:"Your membership number is one eight oh, five five three.",ans:"180553"},
 {k:"Precios",tts:"The ticket costs twelve pounds fifty.",ans:"£12.50|12.50|12,50"},
 {k:"Precios",tts:"It's normally ninety pounds, but students pay sixty-five.",ans:"£65|65"},
 {k:"Precios",tts:"The deposit is a hundred and twenty pounds.",ans:"£120|120"},
 {k:"Fechas y horas",tts:"The course starts on the twenty-third of September.",ans:"23 September|23rd September|September 23|September 23rd|23/09|23 Sept"},
 {k:"Fechas y horas",tts:"We were going to meet on the fifth, but it's now the eighth of March.",ans:"8 March|8th March|March 8|March 8th|8/03|8 Mar"},
 {k:"Fechas y horas",tts:"The tour leaves at quarter to nine.",ans:"8:45|8.45|08:45"},
 {k:"Fechas y horas",tts:"The library closes at half past six on Saturdays.",ans:"6:30|6.30|18:30"},
 {k:"Direcciones",tts:"The postcode is B, S, 8, 2, L, T.",ans:"BS8 2LT|BS82LT"},
 {k:"Direcciones",tts:"I live at forty-two Hampton Street. That's H, A, M, P, T, O, N.",ans:"42 Hampton Street|42 Hampton St"},
 {k:"Direcciones",tts:"The website is W, W, W, dot greenpark dot org.",ans:"www.greenpark.org|greenpark.org"},
 {k:"Correcciones",tts:"The meeting is on Tuesday. Oh, sorry, they've moved it to Thursday.",ans:"Thursday"},
 {k:"Correcciones",tts:"We'll meet at the main entrance. Actually, no, let's say the side gate, it's quieter.",ans:"side gate|the side gate"},
 {k:"Correcciones",tts:"Bring a pen. Oh, and a calculator. Actually, forget the pen, we'll provide those.",ans:"calculator|a calculator"},
 {k:"Palabras",tts:"Students can find cheap accommodation near the campus.",ans:"accommodation"},
 {k:"Palabras",tts:"Please fill in the questionnaire before you leave.",ans:"questionnaire"},
 {k:"Palabras",tts:"All the equipment is provided by the centre.",ans:"equipment"},
 {k:"Palabras",tts:"Remember to keep your receipt.",ans:"receipt"},
 {k:"Palabras",tts:"The course is suitable for complete beginners.",ans:"beginners"},
 {k:"Palabras",tts:"There's a vegetarian option every day.",ans:"vegetarian"},
 {k:"Palabras",tts:"The government has introduced new rules.",ans:"government"},
 {k:"Palabras",tts:"I'd strongly recommend booking in advance.",ans:"recommend"},
 {k:"Palabras",tts:"The temperature drops quickly at night.",ans:"temperature"},
 {k:"Palabras",tts:"You'll need a driving licence for the trip.",ans:"licence|license"},
 {k:"Palabras",tts:"Classes are held on Wednesday evenings.",ans:"Wednesday"},
 {k:"Palabras",tts:"The new schedule starts in February.",ans:"February"}
]
};
/* ================= WRITING (Academic) ================= */
const WRITING = {
facts:[
 ["Task 1","20 min · mínimo 150 palabras (apunta a 170–190) · vale 1/3 de la nota. Describes un gráfico, tabla, proceso o mapa. Nunca opinas ni explicas causas."],
 ["Task 2","40 min · mínimo 250 palabras (apunta a 270–300) · vale 2/3 de la nota. Ensayo con una postura clara."],
 ["Orden","Empieza por la Task 2: vale el doble. Si te falta tiempo, que sea en la Task 1."],
 ["En ordenador","El contador de palabras sale en pantalla. Desde 2026 en algunos centros puedes elegir hacer el Writing a mano («Writing on Paper»)."],
 ["Contracciones","Nada de don't, it's, can't. Escribe do not, it is, cannot."]
],
crit:[
 ["Task Response / Achievement","Para un 7: responder a TODAS las partes de la pregunta, postura clara de principio a fin, ideas desarrolladas con explicación y ejemplo. En Task 1: overview claro con las tendencias principales."],
 ["Coherence & Cohesion","Para un 7: ideas en orden lógico, un tema central por párrafo y conectores variados, sin abusar (no empieces todas las frases con un conector)."],
 ["Lexical Resource","Para un 7: vocabulario variado y preciso, algunas palabras menos comunes bien usadas, buenas collocations. Pocos errores de ortografía."],
 ["Grammatical Range & Accuracy","Para un 7: mezcla de frases simples y complejas, y la MAYORÍA de frases sin errores. Más vale una frase simple correcta que una compleja rota."]
],
tricks:[
 ["Planifica 5 minutos","En la Task 2, 5 minutos de plan te ahorran 10 de borrar. Postura + 2 ideas + 1 ejemplo para cada una."],
 ["Parafrasea la pregunta","En la introducción cambia palabras (sinónimos) y estructura. Nunca copies la pregunta."],
 ["Un párrafo, una idea","Frase tema → explicación (por qué) → ejemplo → consecuencia. Mejor 2 ideas bien desarrolladas que 4 listadas."],
 ["Ejemplos realistas","Nada de estadísticas inventadas («según Oxford, el 82%…»). Usa ejemplos generales: «in Spain, for instance, rents in Barcelona…»."],
 ["Overview en Task 1","Sin overview la nota de Task Achievement se queda en 5. Ponlo justo después de la introducción: 2 tendencias principales, sin cifras."],
 ["Selecciona datos","En Task 1 no describas todo: compara, agrupa, destaca lo más alto, lo más bajo y los cambios grandes."],
 ["Tiempos verbales Task 1","Años pasados → past simple. Previsiones → is expected to / is projected to. Sin años → present simple."],
 ["Deja 3 minutos para revisar","Busca tus errores típicos: concordancia (people are), artículos, -s de tercera persona, plurales."],
 ["Ideas rápidas","Si te quedas en blanco: piensa en dinero, salud, tiempo, educación, medio ambiente, familia. Alguno siempre encaja."]
],
t1types:[
 ["Gráfico con años (dinámico)","Agrupa por tendencias: Body 1 lo que sube · Body 2 lo que baja o se mantiene. No describas año por año."],
 ["Gráfico sin años (estático)","Body 1 los valores más altos · Body 2 los más bajos y las excepciones. No uses verbos de cambio (increase) si no hay tiempo."],
 ["Dos gráficos","Body 1 = gráfico 1 · Body 2 = gráfico 2. La relación entre ambos va en el overview."],
 ["Proceso","Voz pasiva (is heated, is transported). Body 1 = primera mitad · Body 2 = segunda mitad. Di cuántas fases hay."],
 ["Mapas","Antes vs después. Body 1 lo que desapareció o cambió · Body 2 lo nuevo. Usa puntos cardinales."]
],
/* [[ ]] = frase fija para memorizar · [ ] = lo que pones tú */
templates:[
{id:"t1dyn",task:"Task 1",t:"Gráfico con años",paras:[
 ["Introducción","[[The line graph shows]] [qué se mide] [[in]] [dónde] [[between]] [año 1] [[and]] [año 2]."],
 ["Overview","[[Overall,]] [A] [[rose significantly over the period, while]] [B] [[declined]]. [[It is also clear that]] [A] [[remained the most]] [popular/common] [[throughout]]."],
 ["Body 1","[[In]] [año 1], [A] [[stood at]] [dato]. [[It then increased steadily, reaching]] [dato] [[by]] [año]. [[Similarly,]] [C] [[grew from]] [dato] [[to]] [dato]."],
 ["Body 2","[[By contrast,]] [B] [[fell from]] [dato] [[to just]] [dato]. [[After]] [año], [[it levelled off at around]] [dato]."]]},
{id:"t1sta",task:"Task 1",t:"Gráfico sin años",paras:[
 ["Introducción","[[The bar chart compares]] [qué se mide] [[in]] [número] [grupos/países] [[in]] [año]."],
 ["Overview","[[Overall,]] [A] [[was by far the most]] [común] [[in all]] [grupos], [[whereas]] [Z] [[was the least]] [común]."],
 ["Body 1","[A] [[accounted for the largest share in]] [grupo 1], [[at]] [dato]%, [[followed by]] [grupo 2] [[at]] [dato]%."],
 ["Body 2","[[The figures for]] [C] [[were much lower, ranging from]] [dato]% [[to]] [dato]%. [[The only exception was]] [grupo], [[where]] [dato]."]]},
{id:"t1pro",task:"Task 1",t:"Proceso",paras:[
 ["Introducción","[[The diagram illustrates how]] [producto] [[is produced]]."],
 ["Overview","[[Overall, the process consists of]] [número] [[main stages, beginning with]] [primera fase] [[and ending with]] [última fase]."],
 ["Body 1","[[First,]] [materia prima] [[is collected and]] [transported] [[to]] [lugar]. [[Next, it is]] [crushed/heated] [[until]] [resultado]."],
 ["Body 2","[[After that,]] [producto] [[is]] [cooled/filtered]. [[Finally, it is]] [packaged] [[and]] [distributed] [[to]] [destino]."]]},
{id:"t1map",task:"Task 1",t:"Mapas",paras:[
 ["Introducción","[[The maps show how]] [lugar] [[changed between]] [año 1] [[and]] [año 2]."],
 ["Overview","[[Overall, the area became much more]] [developed/residential], [[with]] [cambio principal]. [[However,]] [algo] [[remained unchanged]]."],
 ["Body 1","[[In]] [año 1], [[the]] [zona] [[was mainly]] [farmland]. [[By]] [año 2], [[this had been replaced by]] [nuevo]."],
 ["Body 2","[[In addition, a new]] [road/school] [[was built]] [ubicación]. [[The]] [algo] [[in the]] [north] [[was demolished to make way for]] [nuevo]."]]},
{id:"t2op",task:"Task 2",t:"Opinion (agree / disagree)",paras:[
 ["Introducción","[[It is often argued that]] [parafrasea la pregunta]. [[I completely agree / disagree with this view because]] [razón 1] [[and]] [razón 2]."],
 ["Body 1","[[The main reason I believe this is that]] [razón 1]. [[This is because]] [explicación]. [[For example,]] [ejemplo]. [[As a result,]] [consecuencia]."],
 ["Body 2","[[Another important point is that]] [razón 2]. [[In other words,]] [explicación]. [[A good example of this is]] [ejemplo]."],
 ["Conclusión","[[In conclusion, I firmly believe that]] [tu postura con otras palabras], [[mainly because]] [resumen de razones]."]]},
{id:"t2disc",task:"Task 2",t:"Discuss both views + opinion",paras:[
 ["Introducción","[[Some people believe that]] [postura A], [[while others argue that]] [postura B]. [[This essay will discuss both views, but I believe that]] [tu postura]."],
 ["Body 1 (A)","[[On the one hand, those who support]] [A] [[argue that]] [argumento]. [[This is because]] [explicación]. [[For instance,]] [ejemplo]."],
 ["Body 2 (B, la tuya)","[[On the other hand, I agree with those who believe that]] [B]. [[The main reason is that]] [argumento]. [[For example,]] [ejemplo], [[which shows that]] [conclusión]."],
 ["Conclusión","[[In conclusion, although there are good reasons to]] [A], [[I believe that]] [B] [[because]] [resumen]."]]},
{id:"t2adv",task:"Task 2",t:"Advantages vs disadvantages",paras:[
 ["Introducción","[[Nowadays,]] [tema con otras palabras]. [[Although this has some drawbacks, I believe the advantages are more significant.]]"],
 ["Body 1 (lo que pesa menos)","[[Admittedly, there are some disadvantages. The main one is that]] [desventaja]. [[For example,]] [ejemplo]."],
 ["Body 2 (lo que pesa más)","[[However, the benefits are far greater. Firstly,]] [ventaja 1]. [[Moreover,]] [ventaja 2]. [[For instance,]] [ejemplo]."],
 ["Conclusión","[[In conclusion, although]] [tema] [[has some drawbacks, I believe that its benefits clearly outweigh them.]]"]]},
{id:"t2ps",task:"Task 2",t:"Causes / problems + solutions",paras:[
 ["Introducción","[[In recent years,]] [problema] [[has become a serious issue in many countries. This essay will examine the main causes and suggest some possible solutions.]]"],
 ["Body 1 (causas)","[[There are two main causes of this problem. The first is]] [causa 1]. [[This means that]] [explicación]. [[Another cause is]] [causa 2], [[which]] [efecto]."],
 ["Body 2 (soluciones)","[[However, there are several ways to tackle this issue. Firstly, governments could]] [solución 1]. [[This would]] [efecto]. [[In addition,]] [solución 2]."],
 ["Conclusión","[[In conclusion,]] [problema] [[is mainly caused by]] [causas], [[but it can be reduced if]] [soluciones]."]]},
{id:"t2two",task:"Task 2",t:"Two-part question",paras:[
 ["Introducción","[[Nowadays,]] [fenómeno]. [[I believe this is mainly due to]] [respuesta 1], [[and I think it is a]] [positive/negative] [[development]]."],
 ["Body 1 (pregunta 1)","[[There are several reasons for this trend. The main one is that]] [razón + explicación + ejemplo]."],
 ["Body 2 (pregunta 2)","[[In my opinion, this is a]] [positive/negative] [[development because]] [argumento + ejemplo]."],
 ["Conclusión","[[In conclusion,]] [fenómeno] [[is mainly caused by]] [resumen 1], [[and I believe it is]] [resumen 2]."]]}
],
/* Bancos: [español (pista), inglés, ejemplo] */
banks:[
{t:"Task 1 · Subir y bajar",items:[
 ["subir","increase · rise · grow · climb","Sales rose to 40% in 2010."],
 ["subir mucho y rápido","rise sharply · surge · soar","Prices rose sharply after 2015."],
 ["bajar","decrease · fall · decline · drop","The number of visitors fell to 2 million."],
 ["bajar mucho y rápido","fall sharply · plummet","Coal use plummeted after 2012."],
 ["de forma constante / poco a poco","steadily · gradually","Exports grew steadily over the decade."],
 ["ligeramente","slightly · marginally","The figure dipped slightly in 2008."],
 ["estabilizarse","level off · stabilise","Prices levelled off at around 50 dollars."],
 ["mantenerse igual","remain stable · stay the same","Car use remained stable at 30%."],
 ["fluctuar","fluctuate","Demand fluctuated between 20 and 30 units."],
 ["alcanzar un máximo","peak at · reach a peak of","Unemployment peaked at 12% in 2013."],
 ["duplicarse / triplicarse","double · triple","The population doubled over the period."]]},
{t:"Task 1 · Sustantivos de cambio",items:[
 ["un fuerte aumento de","a sharp increase in","There was a sharp increase in online sales."],
 ["un descenso gradual de","a gradual decline in","The period saw a gradual decline in smoking."],
 ["un ligero aumento de","a slight rise in","There was a slight rise in prices in 2019."],
 ["el año X vio…","[year] saw a … in …","2015 saw a dramatic drop in car sales."]]},
{t:"Task 1 · Comparar y aproximar",items:[
 ["el doble que","twice as many / much as","Men spent twice as much as women."],
 ["mucho más alto que","considerably higher than","Spending in Spain was considerably higher than in Italy."],
 ["igual que","the same as · similar to","The figure for B was similar to that for A."],
 ["aproximadamente","about · around · roughly · approximately","Roughly 30% of students walked."],
 ["casi la mitad","just under half","Just under half of the respondents agreed."],
 ["algo más de un tercio","just over a third","Just over a third used public transport."],
 ["la gran mayoría","the vast majority","The vast majority of homes had internet."],
 ["una pequeña minoría","a small minority","Only a small minority cycled to work."],
 ["respectivamente","respectively","…at 30% and 45%, respectively."],
 ["mientras que","whereas · while","A rose, whereas B fell."]]},
{t:"Task 1 · Futuro y procesos",items:[
 ["se espera que","is expected to","Demand is expected to double by 2040."],
 ["se prevé que","is projected to · is predicted to","Solar is projected to overtake coal."],
 ["primero / luego / por último","First · Next · After that · Finally",""],
 ["una vez que","once","Once the beans are dried, they are roasted."],
 ["antes de ser","before being","Before being packaged, the juice is filtered."],
 ["fue sustituido por","was replaced by","The farm was replaced by houses."],
 ["se construyó","was built · was constructed","A new road was built to the north."],
 ["se mantuvo igual","remained unchanged","The school remained unchanged."]]},
{t:"Task 2 · Opinión",items:[
 ["creo firmemente que","I firmly believe that","I firmly believe that education should be free."],
 ["en mi opinión","In my view · In my opinion",""],
 ["estoy totalmente de acuerdo","I completely agree with this view",""],
 ["estoy de acuerdo hasta cierto punto","I agree to some extent","I agree to some extent, but…"],
 ["se suele decir que","It is often argued that",""],
 ["mucha gente cree que","Many people believe that",""],
 ["es cierto que… pero","While it is true that…, …","While it is true that cars are convenient, they cause pollution."]]},
{t:"Task 2 · Desarrollar ideas",items:[
 ["esto se debe a que","This is because","This is because public transport is cheaper."],
 ["esto significa que","This means that",""],
 ["como resultado","As a result · Consequently",""],
 ["por ejemplo","For example · For instance · such as",""],
 ["un buen ejemplo es","A good example of this is","A good example of this is Barcelona's bike-sharing system."],
 ["en otras palabras","In other words",""],
 ["lo que lleva a","which leads to","…which leads to higher costs."],
 ["así / de este modo",", which means that · , so that",""],
 ["si… no…, …","If…, … would …","If taxes were lower, more people would start businesses."]]},
{t:"Task 2 · Sube de nivel (básico → 7)",items:[
 ["big problem","a serious problem · a major issue",""],
 ["good / bad","beneficial / harmful",""],
 ["very important","essential · crucial",""],
 ["a lot of people","many people · a large number of people",""],
 ["solve a problem","tackle · deal with · address a problem",""],
 ["make worse","make (something) worse · worsen",""],
 ["have a bad effect on","have a negative impact on · harm",""],
 ["give money to","invest in · fund",""],
 ["think","believe · argue",""],
 ["because of","due to · as a result of",""],
 ["nowadays","these days · in recent years",""],
 ["get","obtain · gain · receive",""]]}
],
errors:[
 ["No responder a todas las partes","Si la pregunta tiene dos partes (why? + is it positive?), responde a las dos o la nota de Task Response se queda en 5–5,5."],
 ["Opinión solo al final","En Opinion y Discuss, tu postura va en la introducción y se mantiene igual hasta la conclusión."],
 ["Explicar causas en Task 1","Si no está en el gráfico, no lo digas."],
 ["Vocabulario rebuscado","Palabras raras mal usadas bajan la nota. Usa vocabulario que sabes usar bien."],
 ["Frases memorizadas largas","Los examinadores las detectan y no puntúan. Memoriza estructuras cortas, no párrafos."],
 ["Ideas listadas sin desarrollar","Tres razones de una línea valen menos que una bien explicada con ejemplo."],
 ["Ensayo corto","Menos de 250 palabras en Task 2 o 150 en Task 1 penaliza. Apunta un poco por encima."]
],
check:["¿He respondido a TODAS las partes de la pregunta?","¿Mi opinión está clara en la introducción y la conclusión?","¿Cada párrafo tiene una idea principal con explicación y ejemplo?","¿He variado los conectores sin abusar?","¿Concordancia: people are, everybody has, the number of… is?","¿Artículos y plurales?","¿Sin contracciones?","¿Task 1: hay overview? ¿Task 2: más de 250 palabras?"],
prompts:[
 {type:"Opinion",q:"Some people believe that university education should be free for everyone. To what extent do you agree or disagree?"},
 {type:"Opinion",q:"Governments should spend more money on public transport than on building new roads. To what extent do you agree or disagree?"},
 {type:"Opinion",q:"Scientific research should be funded and controlled by governments rather than private companies. To what extent do you agree or disagree?"},
 {type:"Discussion",q:"Some people think the best way to reduce crime is to give longer prison sentences. Others believe there are better ways. Discuss both views and give your opinion."},
 {type:"Discussion",q:"Some people believe individuals can do little to improve the environment and that only governments and large companies can make a difference. Discuss both views and give your opinion."},
 {type:"Adv/Disadv",q:"More and more people are working from home instead of in an office. Do the advantages of this trend outweigh the disadvantages?"},
 {type:"Adv/Disadv",q:"An increasing number of young people are choosing to study abroad. Do the advantages outweigh the disadvantages?"},
 {type:"Problem/Solution",q:"In many cities, housing has become unaffordable for young people. What are the causes of this problem and what can be done to solve it?"},
 {type:"Problem/Solution",q:"Obesity rates among children are rising in many countries. Why is this happening and what can be done about it?"},
 {type:"Two-part",q:"People today spend more time on social media than ever before. Why is this? Is it a positive or negative development?"},
 {type:"Two-part",q:"Many people choose to have fewer children or none at all. Why is this the case? Is this a positive or negative development?"}
],
model:{q:"Some people believe that university education should be free for everyone. To what extent do you agree or disagree?",
a:["It is often argued that university education should be free for all students. I completely agree with this view, because free higher education gives everyone the same opportunities and also benefits society as a whole.",
"The main reason I believe this is that tuition fees prevent many talented students from going to university. This is because young people from low-income families often cannot afford the fees, or they are afraid of taking on large loans. For example, in countries where fees are high, such as the United Kingdom, many students finish their degrees with debts of over forty thousand pounds. As a result, some capable young people choose not to study at all, which is unfair and a waste of talent.",
"Another important point is that the whole country benefits when more people have a degree. In other words, graduates usually earn higher salaries, pay more tax and are more likely to work in fields such as medicine, engineering or research. A good example of this is Germany, where most public universities do not charge tuition fees and which has one of the strongest economies in Europe. Therefore, the cost of free education can be seen as an investment rather than an expense.",
"In conclusion, I firmly believe that higher education should be free, mainly because it gives equal opportunities to all students and helps the economy in the long term."],
notes:"≈ 290 palabras. Fíjate en el esquema: postura en la intro → cada body con razón + This is because + ejemplo + consecuencia → conclusión con la misma postura. Lenguaje claro y preciso: esto ya es nivel 7."}
};
const SPEAKING = {
facts:[
 ["Formato","11–14 min con un examinador real (en persona; en algunos centros por videollamada). Se graba. No es en ordenador."],
 ["Part 1","4–5 min. Preguntas sobre ti: estudios, ciudad, aficiones. Respuestas de 2–3 frases."],
 ["Part 2","1 min para preparar + hasta 2 min hablando solo sobre una tarjeta (cue card). Te dan papel y lápiz."],
 ["Part 3","4–5 min. Preguntas abstractas relacionadas con el tema de la Part 2. Respuestas largas con opinión y ejemplos."]
],
criteria:[
 ["Fluency & Coherence","Para un 7: hablas largo sin esfuerzo visible, con alguna duda natural, y enlazas ideas con conectores variados (that said, on top of that, the thing is)."],
 ["Lexical Resource","Para un 7: vocabulario flexible, algunas expresiones naturales y collocations, y si no te sale una palabra la explicas con otras (paraphrase)."],
 ["Grammatical Range & Accuracy","Para un 7: mezclas frases simples y complejas con frecuencia y muchas frases te salen sin errores, aunque se te escape alguno."],
 ["Pronunciation","Para un 7: se te entiende sin esfuerzo en todo momento. Entonación y acento de palabra correctos. No hace falta acento nativo."]
],
tricks:[
 ["Alarga sin enrollarte","Part 1: 2–3 frases (respuesta + razón + ejemplo). Part 3: 4–5 frases. Nunca solo «Yes» o «No»."],
 ["No pasa nada por corregirte","«I went… sorry, I've been there twice» suma: demuestra control. Lo que resta es callarse."],
 ["Puedes pedir que repitan","«Sorry, could you repeat the question?» es totalmente válido. En Part 3 puedes pedir que la expliquen: «Do you mean… ?»."],
 ["Tu opinión no se puntúa","No hace falta decir la verdad ni ser original. Elige la respuesta que te resulte más fácil de explicar."],
 ["Rellenos naturales, no «eeeh»","«Well…», «Let me think…», «That's a tricky one…» te dan 2–3 segundos sin perder fluidez."],
 ["No memorices respuestas enteras","El examinador lo nota (entonación plana, no encaja con la pregunta) y baja la nota. Memoriza estructuras y frases cortas."],
 ["Tiempos verbales según la parte","Part 1: presente y present perfect. Part 2: pasado (past simple, past continuous, past perfect). Part 3: presente, futuro y condicionales. Lo tienes en Lengua → Tiempos verbales."],
 ["Part 2: usa el minuto entero","Apunta 1 palabra por punto de la tarjeta + 2–3 expresiones que quieras usar. Habla hasta que te paren."],
 ["Si no sabes la palabra, descríbela","«It's a kind of… », «the thing you use to…». Parafrasear también puntúa en Lexical Resource."]
],
frameworks:[
 {part:"Part 1",time:"4–5 min · respuestas de 15–25 s",name:"A · R · E",steps:[["Answer","Responde directo, sin repetir la pregunta palabra por palabra.","Yes, I'd say I'm quite an organised person,"],["Reason","Di por qué.","mainly because my degree forces me to juggle lab work and lectures."],["Extend / Example","Un ejemplo, un contraste o pasado vs presente.","For instance, I plan my whole week on Sunday evenings, which wasn't the case a few years ago."]],
  tips:["Nunca respondas solo 'Yes' o 'No'.","No hagas discursos de 1 minuto: 2–3 frases bastan.","Mete un contraste pasado/presente o una preferencia: muestra rango gramatical."]},
 {part:"Part 2",time:"1 min de preparación · habla 2 min",name:"Cue card en 4 bloques",steps:[["Intro (10 s)","Di de qué vas a hablar.","I'd like to talk about a time when I had to learn something difficult in a short period of time."],["Bullets 1–3 (70 s)","Cuenta la historia siguiendo los puntos, en pasado y con detalles concretos (dónde, cuándo, con quién).","It was during my third year at university, when..."],["Sentimientos / por qué (30 s)","El último bullet suele ser 'explain why…': aquí va lo más rico.","What made it so memorable was the fact that..."],["Cierre (10 s)","Una frase reflexiva.","All in all, it taught me that..."]],
  tips:["En el minuto de preparación escribe 1 palabra clave por bullet + 2–3 palabras 'caras' que quieras usar.","Si acabas antes de 2 min, añade: cómo te sentiste, qué harías distinto, si lo recomendarías.","Usa narrativas: past continuous, past perfect, 'I remember -ing', 'it turned out that'."]},
 {part:"Part 3",time:"4–5 min · respuestas de 30–45 s",name:"O · R · E · C",steps:[["Opinion","Postura clara y matizada.","I'd argue that, on the whole, technology has made education more accessible,"],["Reason","El porqué, con cadena causal (A lleva a B).","largely because students can now access high-quality resources for free, which levels the playing field."],["Example","Ejemplo general (no personal: países, generaciones, la sociedad).","Take online courses from top universities, for instance: anyone with an internet connection can follow them."],["Contrast / Conclusion","Matiza y cierra.","That said, it can widen the gap for families without reliable internet, so I think access still depends heavily on income."]],
  tips:["Part 3 es abstracta: habla de 'people', 'society', 'governments', no solo de ti.","Especula sobre el futuro: 'I suspect that…', 'It's likely that…'.","Compara: generaciones, países, pasado/presente."]}
],
banks:[
{t:"Ganar tiempo (sin quedarte en blanco)",items:[
 ["Qué pregunta tan interesante…","That's an interesting question, I've never really thought about it before."],
 ["Déjame pensar…","Let me think about that for a second."],
 ["Bueno, depende de…","Well, I suppose it depends on..."],
 ["Es difícil de decir, pero…","It's hard to say for sure, but..."],
 ["Cómo lo diría…","How can I put this..."],
 ["Lo que quiero decir es que…","What I'm trying to say is that..."],
 ["No me sale la palabra, pero es como…","I can't think of the exact word, but it's a kind of..."]]},
{t:"Dar opinión (más allá de 'I think')",items:[
 ["Yo diría que…","I'd say that... / I'd argue that..."],
 ["Personalmente, lo veo así…","Personally, the way I see it is that..."],
 ["Estoy bastante convencido de que…","I'm fairly convinced that..."],
 ["Me inclino a pensar que…","I'm inclined to think that..."],
 ["Por lo que he visto…","From what I've seen, ..."],
 ["Si te soy sincero…","To be honest, ... / If I'm being completely honest, ..."],
 ["Lo tengo claro: …","I'm absolutely certain that..."]]},
{t:"Matizar y contrastar",items:[
 ["Dicho esto…","That said, ..."],
 ["Por otro lado…","On the other hand, ... / Then again, ..."],
 ["Hasta cierto punto","To a certain extent / To some degree"],
 ["Aunque reconozco que…","Although I have to admit that..."],
 ["No es tan sencillo","It's not as clear-cut as it seems."],
 ["Depende mucho de la persona","It largely depends on the individual."],
 ["En general / en conjunto","On the whole / By and large / All things considered"]]},
{t:"Dar ejemplos y explicar",items:[
 ["Por ejemplo, mira…","Take ... for example."],
 ["Un buen ejemplo es…","A good case in point is..."],
 ["Me viene a la cabeza…","What springs to mind is..."],
 ["Te pongo un ejemplo","Let me give you an example."],
 ["Es decir…","In other words, ... / What I mean is..."],
 ["La razón principal es que…","The main reason is that... / It's largely down to the fact that..."]]},
{t:"Especular y hablar del futuro",items:[
 ["Sospecho que…","I suspect that..."],
 ["Es muy probable que…","It's highly likely that... / Chances are that..."],
 ["No me sorprendería que…","I wouldn't be surprised if..."],
 ["Con el tiempo, …","In the long run, ... / Over time, ..."],
 ["Puede que acabe…","It might well end up -ing..."],
 ["Si las cosas siguen así…","If things carry on like this, ..."]]},
{t:"Pasado vs presente",items:[
 ["Cuando era pequeño solía…","When I was a kid, I used to... / I would..."],
 ["Antes…, mientras que hoy en día…","In the past..., whereas these days..."],
 ["He cambiado bastante en eso","I've changed quite a lot in that respect."],
 ["Ya no… tanto como antes","I don't ... as much as I used to."],
 ["Hace unos años no me lo habría imaginado","A few years ago, I would never have imagined..."]]},
{t:"Part 2 · Contar una historia",items:[
 ["Me gustaría hablar de…","I'd like to talk about..."],
 ["Fue hace un par de años, cuando…","It was a couple of years ago, when..."],
 ["Recuerdo perfectamente…","I vividly remember -ing..."],
 ["Resultó que…","It turned out that..."],
 ["Para mi sorpresa…","To my surprise, ... / Much to my surprise, ..."],
 ["Lo que lo hizo tan especial fue…","What made it so special was..."],
 ["Mirando atrás…","Looking back, ..."],
 ["En resumen, me enseñó que…","All in all, it taught me that..."]]},
{t:"Frases que suben nota (naturalidad C1)",items:[
 ["Lo que más me gusta es…","What I like most about it is... (cleft)"],
 ["Lo que pasa es que…","The thing is, ..."],
 ["No es que…, sino que…","It's not that..., it's just that..."],
 ["Cuanto más…, más…","The more ..., the more..."],
 ["No solo…, sino que además…","Not only ..., but ... as well."],
 ["Ojalá hubiera…","I wish I had... / If only I had..."],
 ["Si no hubiera sido por…","If it hadn't been for..., I would..."],
 ["Me cuesta…","I find it hard to... / I struggle to..."],
 ["Estoy acostumbrado a…","I'm used to -ing..."],
 ["Tengo ganas de…","I'm looking forward to -ing... / I can't wait to..."],
 ["Me da igual","It makes no difference to me. / I'm not bothered either way."],
 ["Me apasiona","I'm really passionate about... / I'm really into..."]]}
],
/* Reformula: [frase "traducida"/simple, versión C1, estructura que se practica] */
upgrade:[
 ["I like chemistry because it is interesting.","What really draws me to chemistry is the way it explains everyday phenomena.","Cleft sentence (What… is…)"],
 ["I study a lot. I am very tired.","I've been studying all day, so I'm absolutely exhausted.","Present perfect continuous + adjetivo extremo"],
 ["If you study more, you will pass.","The more you study, the more likely you are to pass.","The more…, the more…"],
 ["People use phones a lot and this is a problem.","People's growing reliance on smartphones is becoming a pressing issue.","Nominalización"],
 ["When I arrived, the class started before.","By the time I arrived, the lecture had already started.","Past perfect"],
 ["I didn't study and now I have problems.","If I had studied harder, I wouldn't be in this situation now.","Mixed conditional"],
 ["I regret not going to the party.","I wish I had gone to the party.","Wish + past perfect"],
 ["It is possible that he is ill.","He might well be ill. / He may have come down with something.","Modales de deducción"],
 ["Sure he forgot.","He must have forgotten.","Must have + pp"],
 ["The government must do something for the young people for the houses.","The government ought to take action to make housing affordable for young people.","Collocations (take action, affordable housing)"],
 ["My city has changed very much.","My town has undergone a dramatic transformation over the last decade.","Collocation académica"],
 ["I think that it is a good idea but it has problems.","While I can see the appeal of the idea, it's not without its drawbacks.","While + concesión"],
 ["Many people think that tourism is bad.","Tourism is widely regarded as detrimental to local communities.","Pasiva impersonal"],
 ["They say that the economy will improve.","The economy is expected to recover.","Pasiva de reporting"],
 ["I make my hair cut every month.","I get my hair cut once a month.","Causativa (get sth done)"],
 ["The man that I spoke with him was nice.","The man I spoke to was really helpful.","Relativa (sin pronombre repetido)"],
 ["My sister lives in Girona. My sister is a teacher.","My sister, who lives in Girona, is a teacher.","Relativa non-defining"],
 ["He passed the exam. This surprised everybody.","He passed the exam, which came as a surprise to everyone.","Which = toda la frase"],
 ["I'm agree with you.","I couldn't agree more. / I completely agree with you.","Spanglish (to agree)"],
 ["It depends of the person.","It depends on the person.","Preposición (depend on)"],
 ["I have 22 years.","I'm 22 (years old).","Spanglish (edad)"],
 ["Explain me the problem.","Could you explain the problem to me?","Spanglish (explain sth to sb)"],
 ["The people is very friendly.","People are really friendly.","Concordancia (people = plural)"],
 ["I am studying chemistry since 4 years.","I've been studying chemistry for four years.","Present perfect continuous + for"],
 ["Yesterday I have gone to the lab.","Yesterday I went to the lab.","Past simple con tiempo terminado"],
 ["I want that you help me.","I'd like you to help me.","Want/like + objeto + to"],
 ["Is very difficult to find a flat.","It's really hard to find a flat.","Sujeto obligatorio (it)"],
 ["I go to the university by train since two years.","I've been commuting to uni by train for two years.","Present perfect + commute"],
 ["Last weekend I was in the beach with my friends.","Last weekend I went to the beach with some friends.","Preposiciones (to/at the beach)"],
 ["I don't have time for nothing.","I don't have time for anything. / I have no time for anything.","Doble negación"],
 ["I need to do a decision.","I need to make a decision.","Make vs do"],
 ["She did a mistake.","She made a mistake.","Make vs do"],
 ["Actually I am working in a laboratory.","At the moment / Currently, I'm working in a lab.","Falso amigo (actually)"],
 ["The informations are very usefuls.","The information is really useful.","Incontables + adjetivos sin plural"],
 ["I'm boring in the class.","I get bored in class.","-ed vs -ing"],
 ["It was a very good experience.","It was an incredibly rewarding experience.","Adjetivo preciso"],
 ["The weather was very bad.","The weather was absolutely dreadful.","Adjetivo extremo + absolutely"],
 ["Young people don't read books, they use mobile.","Young people tend to read less nowadays, as they spend most of their free time on their phones.","Hedging + causa"],
 ["Technology is good and bad.","Technology is something of a double-edged sword.","Idiom"],
 ["I'm going to start to study more.","I'm planning to step up my studying.","Phrasal verb natural"],
 ["I didn't go because it rained.","I didn't go owing to the heavy rain.","Owing to + sustantivo"],
 ["It's the first time that I come here.","It's the first time I've been here.","First time + present perfect"],
 ["I prefer stay at home than go out.","I'd rather stay in than go out.","Would rather"],
 ["Cities are more big and more dirty now.","Cities are becoming increasingly crowded and polluted.","Increasingly + adj"],
 ["When I finished the degree, I will look for a job.","Once I've finished my degree, I'll look for a job.","Time clause (no will)"],
 ["The pandemic did that many people work from home.","The pandemic led to a surge in remote working.","Lead to + noun"],
 ["I want to improve my English for to work abroad.","I want to improve my English so that I can work abroad.","Propósito (so that / to)"],
 ["My hobby is do sport.","I'm really into sport, especially going to the gym.","Gerundio + naturalidad"],
 ["Studying is very important for the future of the young.","Education plays a pivotal role in shaping young people's prospects.","Collocation (play a role, shape prospects)"],
 ["I don't like this. I don't like that either.","Neither option really appeals to me.","Neither + appeal to"],
 ["I can't stand to wait.","I can't stand waiting.","Can't stand + -ing"],
 ["I look forward to see you.","I'm looking forward to seeing you.","Look forward to + -ing"],
 ["I'm studying the career of chemistry.","I'm doing a degree in chemistry.","Falso amigo (carrera ≠ career)"],
 ["I'm in fourth course of the university.","I'm in my fourth and final year at university.","Curso = year"],
 ["I'm doing practices in a laboratory.","I'm doing an internship at a research lab.","Prácticas = internship"],
 ["I'm doing my TFG about proteins.","I'm working on my final-year project, which is on protein chemistry.","TFG = final-year project / dissertation"],
 ["I lost the train and I arrived late.","I missed the train, so I ended up arriving late.","Perder el tren = miss + end up"],
 ["I take one hour and a half to arrive home.","It takes me an hour and a half to get home.","It takes me + tiempo + to"],
 ["He said me that it was easy.","He told me it was easy.","Say vs tell (tell sb)"],
 ["Remember me to call my mother.","Remind me to call my mum.","Recordar a alguien = remind"],
 ["I have a doubt about the exercise.","I have a question about the exercise.","Duda = question"],
 ["We discussed about the problem.","We discussed the problem.","Discuss (sin about)"],
 ["I made a photo of the sunset.","I took a photo of the sunset.","Take a photo"],
 ["I assisted to a conference in Madrid.","I attended a conference in Madrid.","Falso amigo (assist ≠ asistir)"],
 ["I'm very excited, I'm very ilusionated.","I'm really looking forward to it — I'm thrilled.","Ilusión = excitement / look forward to"],
 ["There is a lot of people in the metro.","There are loads of people on the metro — it's absolutely packed.","There are + plural · on the metro"],
 ["I know him since 2015.","I've known him since 2015.","Present perfect + since"],
 ["I am used to study at night.","I'm used to studying at night.","Be used to + -ing"],
 ["It costs me a lot to speak English fluently.","I find it quite hard to speak English fluently.","Costar = find it hard"],
 ["How is called this in English?","What's this called in English?","Orden de la pregunta"],
 ["Everybody have a mobile now.","Everybody has a mobile now.","Everybody + singular"],
 ["In the other hand, it is expensive.","On the other hand, it's expensive.","On the other hand"],
 ["I did a resume of the article.","I wrote a summary of the article.","Falso amigo (resume ≠ resumen)"],
 ["The rent is very expensive and the salaries are very low.","Rents are sky-high, whereas salaries have barely risen.","Contraste con whereas + collocations"],
 ["I would like to work in a company of pharmacy.","I'd like to work for a pharmaceutical company.","Adjetivo antes del sustantivo"],
 ["Since I was child I like science.","I've been fascinated by science ever since I was a child.","Ever since + present perfect"],
 ["I think that yes.","I think so. / I'd say so.","Creo que sí = I think so"],
 ["It's a problem very important.","It's a really pressing problem.","Orden adjetivo + adjetivo preciso"],
 ["If I would have time, I would travel more.","If I had more time, I'd travel more.","2º condicional (no would en el if)"],
 ["I prefer the summer because I can do more things.","Summer's definitely my favourite season, mainly because the long evenings let me do so much more.","Respuesta Part 1: A-R-E"]
],
p1:[
 {topic:"Studies / Work",qs:["Do you work or are you a student?","Why did you choose that subject?","What do you find most challenging about your studies?","What would you like to do after you finish your degree?"]},
 {topic:"Hometown",qs:["Where are you from?","What do you like most about your hometown?","Has your hometown changed much in recent years?","Would you like to live there in the future?"]},
 {topic:"Home",qs:["Do you live in a house or a flat?","Which room do you spend the most time in?","What would you change about your home?"]},
 {topic:"Transport",qs:["How do you usually get to university?","Do you like using public transport? Why?","What do you do while you're travelling?","Has public transport improved where you live?"]},
 {topic:"Free time",qs:["What do you do in your free time?","Have your hobbies changed since you were a child?","Do you prefer spending free time alone or with others?"]},
 {topic:"Sport / Fitness",qs:["Do you do any sport?","Was sport important at your school?","Do you think people do enough exercise nowadays?"]},
 {topic:"Technology",qs:["How often do you use your phone?","What apps do you use the most?","Could you live without the internet for a week?"]},
 {topic:"Reading",qs:["Do you enjoy reading?","What kind of books did you read as a child?","Do you prefer paper books or e-books?"]},
 {topic:"Food",qs:["What's your favourite food?","Do you cook at home?","Has your diet changed in recent years?"]},
 {topic:"Weather / Seasons",qs:["What's the weather like where you live?","Which season do you like best?","Does the weather affect your mood?"]},
 {topic:"Music",qs:["What kind of music do you like?","Do you play any instruments?","Do you listen to music while you study?"]},
 {topic:"Friends",qs:["Do you prefer having a few close friends or many friends?","How do you usually keep in touch with friends?","Have you made any new friends recently?"]},
 {topic:"Mornings / Routine",qs:["Are you a morning person?","What's the first thing you do in the morning?","Would you like to change your daily routine?"]},
 {topic:"Languages",qs:["How many languages can you speak?","Why are you learning English?","What's the hardest thing about learning English?"]},
 {topic:"Travel",qs:["Do you like travelling?","Where did you go on your last holiday?","Do you prefer travelling alone or with others?"]}
],
p2:[
 {q:"Describe a skill that took you a long time to learn.",b:["what the skill is","when and how you learned it","why it took so long","and explain how you feel about it now"]},
 {q:"Describe a time you had to make an important decision.",b:["what the decision was","when you made it","what options you had","and explain how you felt about the outcome"]},
 {q:"Describe a person who has inspired you in your studies or career.",b:["who this person is","how you know them","what they have done","and explain why they inspire you"]},
 {q:"Describe a place where you like to study or work.",b:["where it is","how often you go there","what it looks like","and explain why it helps you concentrate"]},
 {q:"Describe a piece of technology you couldn't live without.",b:["what it is","when you got it","how you use it","and explain why it is so important to you"]},
 {q:"Describe an interesting science fact or discovery you learned about.",b:["what it is","where you learned about it","why it surprised you","and explain why you think it is important"]},
 {q:"Describe a journey you often make.",b:["where you go","how you travel","what you do during the journey","and explain how you feel about it"]},
 {q:"Describe a time when you helped someone.",b:["who you helped","why they needed help","how you helped them","and explain how you felt afterwards"]},
 {q:"Describe a goal you hope to achieve in the future.",b:["what the goal is","why you set it","what you are doing to achieve it","and explain how you will feel when you achieve it"]},
 {q:"Describe a book or article that you found useful.",b:["what it was","when you read it","what it was about","and explain why it was useful"]},
 {q:"Describe a time you were very busy.",b:["when it was","what you had to do","how you managed your time","and explain how you felt"]},
 {q:"Describe a place in your country that tourists should visit.",b:["where it is","what visitors can do there","when is the best time to go","and explain why you recommend it"]},
 {q:"Describe a team project you took part in.",b:["what the project was","who was in the team","what your role was","and explain whether it was successful"]},
 {q:"Describe a time you learned something from a mistake.",b:["what the mistake was","when it happened","what you did afterwards","and explain what you learned"]},
 {q:"Describe an activity you do to stay healthy.",b:["what it is","when you started","how often you do it","and explain how it benefits you"]},
 {q:"Describe a time you received good news.",b:["what the news was","how you received it","who you shared it with","and explain why it was important to you"]},
 {q:"Describe a teacher who had a big influence on you.",b:["who the teacher was","what subject they taught","what they were like","and explain why they influenced you"]},
 {q:"Describe something you would like to learn in the future.",b:["what it is","why you want to learn it","how you would learn it","and explain how it would help you"]},
 {q:"Describe a website or app you use regularly.",b:["what it is","how you found it","what you use it for","and explain why you like it"]},
 {q:"Describe a time you felt nervous before an important event.",b:["what the event was","why you were nervous","what you did to calm down","and explain how it went"]}
],
p3:[
 {topic:"Education",qs:["Should university education be free?","How has technology changed the way students learn?","What skills do young people need for the future job market?","Is it better to study what you love or what pays well?"]},
 {topic:"Science & Technology",qs:["Should governments fund scientific research, or should private companies?","Do the benefits of artificial intelligence outweigh the risks?","Why are some people suspicious of science?","How might technology change our lives in the next 20 years?"]},
 {topic:"Work",qs:["Is job security more important than salary?","What are the pros and cons of working from home?","Why do talented young people leave their countries to work abroad?","Should people retire later?"]},
 {topic:"Environment",qs:["Who is more responsible for protecting the environment: individuals or governments?","Should air travel be more expensive to reduce pollution?","Why don't more people change their habits to protect the planet?","Will renewable energy completely replace fossil fuels?"]},
 {topic:"Cities & Transport",qs:["Why is housing so expensive in big cities?","How could public transport be improved?","Should cars be banned from city centres?","Is life better in the city or the countryside?"]},
 {topic:"Health",qs:["Why are more people becoming overweight?","Should the government control what people eat?","Is mental health given enough attention nowadays?","How has the attitude towards exercise changed?"]},
 {topic:"Society & Media",qs:["How has social media changed relationships?","Should children have smartphones?","Can we trust the news we read online?","Do celebrities have a responsibility to be role models?"]},
 {topic:"Decisions & Goals",qs:["Do young people today have more choices than in the past?","Should parents make important decisions for their children?","Is it important to set long-term goals?","Why do some people find it hard to make decisions?"]}
],
models:[
 {part:"Part 1",q:"Do you work or are you a student?",a:"I'm a student. I'm in my final year of a Chemistry degree at the University of Barcelona, and at the moment I'm also doing my final-year project at a biomedical research institute, so I spend most of my days in the lab. It's pretty demanding, but what I enjoy most is that I'm finally applying what I've learned rather than just memorising it.",notes:"Respuesta directa → contexto → cleft sentence (what I enjoy most is…) + rather than."},
 {part:"Part 1",q:"How do you usually get to university?",a:"I take the train, which isn't ideal, to be honest, because it takes me around an hour and a half each way. That said, I've learned to make the most of it: I usually review vocabulary or listen to podcasts, so the time doesn't feel completely wasted.",notes:"Relativa (which…), 'That said' para matizar, collocation 'make the most of'."},
 {part:"Part 1",q:"What would you like to do after you finish your degree?",a:"I'm still weighing up my options, but I'm leaning towards doing a master's, possibly abroad. I'd love to work in the pharmaceutical industry eventually, since it combines research with a more practical, industrial side.",notes:"Phrasal verbs naturales (weigh up, lean towards), condicional de deseo."},
 {part:"Part 2",q:"Describe a skill that took you a long time to learn.",a:"I'd like to talk about something that might sound a bit nerdy: learning to run reactions properly in a research lab. It was during my internship this year, when I started working on organic synthesis. At university you follow procedures step by step, but in a real lab nobody tells you exactly what to do, so at first I felt completely out of my depth.\n\nWhat made it so slow was that every small mistake cost me days. I remember one reaction failing three times in a row because I hadn't dried the solvent properly, and it took me a while to realise that the problem was me, not the method. Little by little, though, I started to anticipate problems before they happened, and my supervisor began trusting me with more complex steps.\n\nLooking back, I think it took so long because it isn't a skill you can learn from a book; you need hours of trial and error. Now I feel genuinely confident in the lab, and, more importantly, I've learned to be patient with myself. All in all, it's probably the most valuable thing I've learned during my degree.",notes:"Intro → historia en pasado (past perfect, I remember + -ing) → 'What made it so slow was…' → reflexión (Looking back / All in all)."},
 {part:"Part 3",q:"Should governments fund scientific research, or should private companies?",a:"I'd argue that governments should play the leading role, although private companies clearly have a part to play. The main reason is that companies, understandably, invest in research that's likely to be profitable in the short term, whereas a lot of groundbreaking science starts out with no obvious commercial use. Take mRNA technology, for example: it was studied for decades with public money before anyone realised how valuable it was. That said, I think the ideal scenario is a partnership, where public funding covers basic research and industry helps turn those discoveries into real products.",notes:"O-R-E-C completo: opinión matizada → causa con whereas → ejemplo general → 'That said' + conclusión."},
 {part:"Part 3",q:"Why do talented young people leave their countries to work abroad?",a:"I think it largely comes down to opportunities and pay. In countries like Spain, for instance, young researchers often face low salaries and short-term contracts, so moving abroad becomes the only realistic way to build a stable career. On top of that, working in another country is seen as a real asset on your CV. The problem is that this brain drain means the country loses people it has invested heavily in educating, so in the long run it's governments that should make staying a more attractive option.",notes:"'comes down to', ejemplo de país, 'On top of that', cleft final (it's governments that…)."}
]
};
const GRAMMAR = [
{id:"tenses",t:"Verb Tenses",lvl:"B1–C1",icon:"⏱",
notes:["<b>Present perfect</b> = pasado conectado con el presente (sin tiempo concreto): <i>I've lived here since 2020.</i>","<b>Past perfect</b> = lo que pasó antes de otro pasado: <i>When I arrived, the film had started.</i>","<b>Future perfect</b> = acabado antes de un momento futuro: <i>By June I'll have finished.</i>","<b>Continuous</b> = acción en curso o temporal. Los verbos de estado (know, own, believe) no suelen ir en continuo."],
qs:[
["By the time we got to the station, the train ___.",["left","has left","had left","was leaving"],2,"Acción anterior a otra en pasado → past perfect."],
["I ___ here for three years and I still love it.",["live","have been living","am living","lived"],1,"Empezó en el pasado y continúa: present perfect continuous."],
["This time next week I ___ on a beach in Greece.",["will lie","will be lying","will have lain","lie"],1,"Acción en curso en un momento futuro → future continuous."],
["By 2030, scientists ___ a cure, hopefully.",["will find","are finding","will have found","find"],2,"Acabado antes de un momento futuro → future perfect."],
["She ___ the answer, so she didn't ask.",["was knowing","knew","had been knowing","has known"],1,"'Know' es verbo de estado: no va en continuo."],
["It's the first time I ___ sushi.",["eat","ate","have eaten","am eating"],2,"'It's the first time' + present perfect."],
["He was tired because he ___ all night.",["studied","has studied","had been studying","was studied"],2,"Causa prolongada anterior a un pasado → past perfect continuous."],
["The plane ___ at 6:40 tomorrow, according to the timetable.",["leaves","will be leaving","is leaving","left"],0,"Horarios fijos → present simple con valor de futuro."]]},
{id:"articles",t:"Articles & Determiners",lvl:"B2–C1",icon:"🔤",
notes:["<b>Zero article</b> con plurales/incontables en sentido general: <i>Water is essential.</i>","<b>The</b> con cosas únicas o ya conocidas: <i>the environment, the government.</i>","<b>Few / a few</b>: few = casi ninguno (negativo); a few = algunos (positivo).","<b>Each</b> = individual; <b>every</b> = todos como grupo (+ singular)."],
qs:[
["___ unemployment is a major concern in Spain.",["The","An","—","A"],2,"Sustantivo incontable en sentido general → sin artículo."],
["She plays ___ piano beautifully.",["a","the","—","an"],1,"Instrumentos musicales → the."],
["Very ___ people attended, so the event was cancelled.",["little","a few","few","a little"],2,"'Few' (sin a) = casi nadie, sentido negativo."],
["I have ___ advice for you.",["an","some","many","a few"],1,"'Advice' es incontable: some advice, no 'an advice'."],
["___ of the two candidates was qualified.",["Neither","None","No","Nothing"],0,"Entre dos → neither."],
["He's ___ honest man.",["a","an","the","—"],1,"'Honest' empieza por sonido vocálico (h muda) → an."],
["___ students in the class passed the exam.",["Every","All the","Each","Whole"],1,"Plural → all (the). Every/each van con singular."]]},
{id:"adjadv",t:"Adjectives & Adverbs",lvl:"B2–C1",icon:"🎨",
notes:["<b>-ed</b> = cómo te sientes (bored); <b>-ing</b> = qué lo provoca (boring).","Adjetivos extremos (huge, furious) van con <b>absolutely</b>, no con very.","<b>Hard</b> (duro) vs <b>hardly</b> (apenas); <b>late</b> vs <b>lately</b> (últimamente).","Orden: opinión-tamaño-edad-forma-color-origen-material."],
qs:[
["The lecture was so ___ that half the students fell asleep.",["bored","boring","boredom","bore"],1,"Lo que provoca el sentimiento → -ing."],
["The film was ___ amazing.",["very","absolutely","a bit","fairly"],1,"Adjetivo extremo → absolutely."],
["I've been really busy ___.",["late","lately","later","latest"],1,"'Lately' = últimamente."],
["He worked ___ to pass the exam.",["hardly","hard","harder than","hardness"],1,"'Hard' es adverbio; 'hardly' significa 'apenas'."],
["She bought a ___ dress.",["silk red beautiful","beautiful red silk","red beautiful silk","silk beautiful red"],1,"Opinión → color → material."],
["I can ___ hear you; speak up.",["hard","hardly","nearly","highly"],1,"'Hardly' = casi no."]]},
{id:"compar",t:"Comparative & Superlative",lvl:"B2–C1",icon:"⚖️",
notes:["<b>The + comp., the + comp.</b>: <i>The more you read, the better you write.</i>","Modificadores: <b>far / much / considerably</b> + comparativo; <b>slightly / a bit</b> para poco.","<b>Not nearly as… as</b> = ni de lejos tan…","<b>By far the + superlativo</b>."],
qs:[
["The more you practise, ___ you get.",["the better","better","the best","more better"],0,"Estructura 'the more…, the better'."],
["This method is ___ more efficient than the old one.",["very","far","too","so"],1,"'Very' no modifica comparativos; usa far/much."],
["It's by far ___ city I've visited.",["the more beautiful","most beautiful","the most beautiful","more beautiful"],2,"By far + the + superlativo."],
["The exam wasn't nearly ___ difficult as I expected.",["so","as","than","more"],1,"Not nearly as… as."],
["Prices are getting ___.",["high and high","higher and higher","more high","the higher"],1,"Cambio progresivo: comparative and comparative."],
["He's ___ than his brother.",["less tall","less taller","more tall","the taller"],0,"'Less' + adjetivo base."]]},
{id:"modals",t:"Modal Verbs",lvl:"B2–C1",icon:"🧩",
notes:["<b>Must have + pp</b> = deducción segura sobre el pasado.","<b>Can't have + pp</b> = imposible en el pasado.","<b>Should have + pp</b> = crítica/arrepentimiento.","<b>Needn't have + pp</b> = lo hiciste pero no hacía falta; <b>didn't need to</b> = no hacía falta (normalmente no se hizo)."],
qs:[
["The streets are wet. It ___ rained last night.",["must have","should have","can't have","needn't have"],0,"Deducción lógica segura del pasado."],
["She ___ seen me; she was in London that day.",["must have","can't have","should have","might"],1,"Imposible → can't have."],
["You ___ told me earlier! Now it's too late.",["must have","could","should have","would"],2,"Reproche → should have + pp."],
["I ___ brought so much food — nobody was hungry.",["mustn't have","needn't have","couldn't have","shouldn't"],1,"Lo hiciste pero era innecesario → needn't have."],
["He ___ be at home; the lights are on.",["must","can","should have","needn't"],0,"Deducción en presente."],
["You ___ smoke here; it's forbidden.",["don't have to","mustn't","needn't","might not"],1,"Prohibición → mustn't. 'Don't have to' = no es obligatorio."],
["When I was a child I ___ swim for hours.",["could","can","must","might"],0,"Habilidad en el pasado → could."],
["I'm not sure, but she ___ have missed the bus.",["must","can't","may","should"],2,"Posibilidad → may/might have."]]},
{id:"gerinf",t:"Gerund & Infinitive",lvl:"B2–C1",icon:"🔁",
notes:["Después de preposición → <b>-ing</b>: <i>interested in learning</i>.","<b>Remember/forget/stop/try/regret</b> cambian de significado con -ing o to.","<b>Look forward to / be used to / object to</b> + -ing (el 'to' es preposición).","Make/let + infinitivo sin to."],
qs:[
["I look forward to ___ from you.",["hear","hearing","to hear","heard"],1,"'To' es preposición → -ing."],
["He stopped ___ a cigarette (se paró para fumar).",["smoking","to smoke","smoke","smoked"],1,"Stop + to = parar para hacer algo."],
["I'll never forget ___ the Alps for the first time.",["to see","seeing","see","to seeing"],1,"Forget + -ing = recuerdo de algo pasado."],
["Remember ___ the door when you leave.",["locking","to lock","lock","locked"],1,"Remember + to = acordarse de hacer algo (futuro)."],
["She's not used to ___ so early.",["get up","getting up","got up","to get up"],1,"Be used to + -ing = estar acostumbrado."],
["My parents made me ___ my room.",["to tidy","tidying","tidy","tidied"],2,"Make + objeto + infinitivo sin to."],
["It's no use ___ about it now.",["to worry","worrying","worry","worried"],1,"It's no use + -ing."],
["I regret ___ you that your application was rejected.",["informing","to inform","inform","informed"],1,"Regret + to = lamentar comunicar (formal)."]]},
{id:"relative",t:"Relative Clauses",lvl:"B2–C1",icon:"🔗",
notes:["<b>Non-defining</b> (con comas): no se usa <i>that</i> ni se omite el pronombre.","<b>Which</b> puede referirse a toda la frase: <i>He passed, which surprised us.</i>","Preposición formal delante: <i>the person to whom I spoke</i>.","Cuantificadores: <i>many of whom, some of which</i>."],
qs:[
["My brother, ___ lives in Paris, is a doctor.",["that","who","which","—"],1,"Non-defining → who, nunca that."],
["He failed the exam, ___ surprised everyone.",["that","what","which","who"],2,"'Which' se refiere a toda la frase."],
["The man ___ car was stolen called the police.",["who","whose","whom","which"],1,"Posesión → whose."],
["She has three sons, all of ___ are doctors.",["them","who","whom","which"],2,"Tras preposición/cuantificador → whom."],
["This is the house ___ I grew up.",["which","where","that","what"],1,"Lugar → where (= in which)."],
["The person to ___ I spoke was very helpful.",["who","whom","that","which"],1,"Preposición + whom."],
["The book ___ I'm reading is fascinating.",["what","who","—","whose"],2,"En defining, si es objeto, se puede omitir."]]},
{id:"passive",t:"Passive Voice",lvl:"B2–C1",icon:"🔄",
notes:["<b>It is said that…</b> / <b>He is said to…</b> (reporting).","Pasado: <b>He is believed to have left</b>.","<b>Causative</b>: have/get something done.","Modal pasivo: <i>It must be done</i>; <i>It should have been done</i>."],
qs:[
["The new hospital ___ next year.",["will build","will be built","is building","builds"],1,"Pasiva futura: will be + pp."],
["The suspect is believed ___ the country.",["to leave","to have left","leaving","left"],1,"Acción anterior → to have + pp."],
["I'm going to ___ my hair cut tomorrow.",["make","have","do","let"],1,"Causativa: have something done."],
["It ___ that the economy will recover.",["is expected","expects","has expected","expected"],0,"It is expected that…"],
["The report should ___ last week.",["be finished","have been finished","have finished","been finished"],1,"Modal + have been + pp (pasado)."],
["The road ___ at the moment.",["is repaired","is being repaired","has repaired","repairs"],1,"Pasiva en continuo: is being + pp."],
["She hates ___ what to do.",["telling","being told","to tell","be told"],1,"Gerundio pasivo: being + pp."]]},
{id:"reported",t:"Reported Speech",lvl:"B2–C1",icon:"💬",
notes:["Backshift: present → past, will → would, past → past perfect.","Preguntas: orden de afirmativa: <i>She asked where I lived.</i>","Verbos: <b>suggest + -ing / that</b>, <b>advise sb to</b>, <b>accuse sb of + -ing</b>, <b>deny + -ing</b>.","No se suele usar 'suggest sb to'."],
qs:[
["She asked me where ___.",["did I live","I lived","do I live","I live?"],1,"Pregunta indirecta → orden afirmativo."],
["He suggested ___ to the cinema.",["us to go","going","to go","go"],1,"Suggest + -ing (o + that we go)."],
["They accused him ___ the money.",["to steal","of stealing","for stealing","stealing"],1,"Accuse sb of + -ing."],
["She denied ___ the window.",["to break","breaking","break","to have broke"],1,"Deny + -ing."],
["'I'll call you tomorrow,' he said. → He said he ___ me the next day.",["will call","would call","called","calls"],1,"Will → would."],
["The doctor advised me ___ more exercise.",["doing","to do","do","that do"],1,"Advise sb to + infinitivo."],
["He asked me ___ I had finished.",["that","if","what","did"],1,"Pregunta sí/no → if/whether."]]},
{id:"cond",t:"Conditionals",lvl:"B2–C1",icon:"🔀",
notes:["<b>Mixed</b>: If + past perfect, would + inf (pasado → presente).","<b>Unless</b> = if not. <b>Provided / as long as</b> = siempre que.","<b>Inversión</b>: Had I known… / Were I you… / Should you need…","<b>But for / Without</b> + sustantivo = si no fuera/hubiera sido por."],
qs:[
["If I ___ harder, I would have passed.",["studied","had studied","would study","have studied"],1,"Third conditional: if + past perfect."],
["If I had taken that job, I ___ rich now.",["would have been","would be","will be","am"],1,"Mixed: pasado → consecuencia presente."],
["___ I known, I would have helped.",["If","Had","Were","Should"],1,"Inversión del tercer condicional."],
["___ you need any help, call me.",["Should","Would","Had","Were"],0,"Should + sujeto = if you happen to."],
["We'll miss the train ___ we hurry.",["if","unless","provided","as long as"],1,"Unless = if not."],
["___ your help, I would have failed.",["Without","Unless","If not","Provided"],0,"Without + sustantivo."],
["If I ___ you, I'd accept the offer.",["am","was being","were","had been"],2,"Second conditional formal: were."],
["You can borrow it ___ you return it.",["unless","provided that","in case","otherwise"],1,"Condición → provided that."]]},
{id:"invers",t:"Inversions",lvl:"C1",icon:"🔃",
notes:["Adverbios negativos al principio → auxiliar + sujeto: <i>Never have I seen…</i>","<b>No sooner… than</b> / <b>Hardly… when</b> (+ past perfect).","<b>Not only… but also</b>; <b>Only when / Only after</b> → la inversión va en la segunda parte.","<b>Little did he know</b>…; <b>Under no circumstances</b>…"],
qs:[
["Never ___ such a beautiful sunset.",["I have seen","have I seen","I saw","did I saw"],1,"Never al inicio → have I seen."],
["No sooner had we arrived ___ it started raining.",["when","than","that","then"],1,"No sooner… than."],
["Hardly ___ the room when the phone rang.",["I had entered","had I entered","I entered","did I entered"],1,"Hardly + inversión + when."],
["Not only ___ late, but he also forgot the tickets.",["he was","was he","he is","did he"],1,"Not only + inversión."],
["Only when I got home ___ I had lost my keys.",["I realised","did I realise","realised I","I did realise"],1,"Only when…, inversión en la cláusula principal."],
["Little ___ that she was being watched.",["she knew","did she know","knew she","she did know"],1,"Little did + sujeto + verbo."],
["Under no circumstances ___ leave the building.",["you should","should you","you must","must"],1,"Under no circumstances + inversión."],
["So difficult ___ that nobody passed.",["the exam was","was the exam","the exam is","it was"],1,"So + adj al inicio + inversión."]]},
{id:"cleft",t:"Cleft Sentences (énfasis)",lvl:"C1",icon:"🎯",
notes:["<b>What + cláusula + is/was</b>: <i>What I need is more time.</i>","<b>It is/was … that/who</b>: <i>It was Laura who solved it.</i>","<b>All (that) I…</b> = lo único que: <i>All I want is to pass.</i>","<b>The reason why… is that…</b> / <b>The thing that… is…</b> — ideales para Speaking."],
qs:[
["___ I find most difficult is speaking fluently.",["That","What","Which","It"],1,"Cleft con What."],
["It was my supervisor ___ encouraged me to apply.",["which","what","who","whom"],2,"It was + persona + who."],
["All I want ___ to get a 7.5.",["are","is","be","it is"],1,"All I want is…"],
["The reason ___ I study at night is that I work during the day.",["why","because","of","what"],0,"The reason why… is that…"],
["What annoys me ___ people who talk on the phone on the train.",["are","is","be","were"],1,"Con What-cleft el verbo suele ir en singular."],
["It ___ until I moved abroad that I realised how lucky I was.",["was","wasn't","is","had been"],1,"It wasn't until… that… (no fue hasta que)."]]},
{id:"wish",t:"Wish / If only / I'd rather",lvl:"B2–C1",icon:"🌠",
notes:["<b>Wish + past simple</b> = deseo sobre el presente: <i>I wish I had more time.</i>","<b>Wish + past perfect</b> = arrepentimiento: <i>I wish I had studied more.</i>","<b>Wish + would</b> = queja sobre otro: <i>I wish you would stop.</i>","<b>I'd rather + sujeto + past</b>: <i>I'd rather you didn't smoke.</i> · <b>It's time + past</b>."],
qs:[
["I wish I ___ more free time (ahora).",["have","had","would have","had had"],1,"Presente irreal → past simple."],
["If only I ___ to the lecture yesterday!",["went","had gone","would go","go"],1,"Pasado → past perfect."],
["I wish my neighbours ___ so much noise.",["didn't make","wouldn't make","don't make","hadn't made"],1,"Queja sobre otro → wouldn't."],
["I'd rather you ___ me the truth.",["tell","told","will tell","had told"],1,"I'd rather + sujeto + past."],
["It's high time we ___ about the exam.",["think","thought","will think","have thought"],1,"It's (high) time + past simple."],
["I wish I ___ speak English like a native.",["can","could","would","will"],1,"Wish + could para habilidad."]]},
{id:"particip",t:"Participle Clauses",lvl:"C1",icon:"✂️",
notes:["Acortan frases y dan nivel: <b>-ing</b> (activo/simultáneo), <b>having + pp</b> (anterior), <b>pp</b> (pasivo).","<i>Having finished the report, she went home.</i>","<i>Built in 1900, the station is still in use.</i>","El sujeto debe ser el mismo en ambas partes (si no, es un 'dangling participle')."],
qs:[
["___ the exam, I went out to celebrate.",["Finishing","Having finished","Finished","To finish"],1,"Acción anterior → having + pp."],
["___ in 1882, the Sagrada Família is still unfinished.",["Starting","Having started","Started","Being start"],2,"Sentido pasivo → participio pasado."],
["___ the street, I saw an old friend.",["Crossed","Having crossed","Crossing","Cross"],2,"Acción simultánea → -ing."],
["The data ___ in this study come from 40 countries.",["using","used","having used","uses"],1,"Relativa reducida pasiva (= which are used)."],
["___ been warned, they still went ahead.",["Being","Having","Had","Have"],1,"Having been + pp."],
["Students ___ to apply must register by Friday.",["wished","wishing","have wished","wish"],1,"Relativa reducida activa (= who wish)."]]}
];

/* ===== WRITING (basado en tu "Guía Completa de IELTS Academic Writing") =====
   En las plantillas, [[texto]] = trozo que hay que memorizar (se oculta en el modo práctica) */
/* ================= LENGUA ================= */

/* Conectores: [inglés, español, ejemplo, dónde: W = Writing, S = Speaking, WS = los dos] */
const CONNECTORS = [
{f:"Añadir",items:[
 ["In addition,","Además,","In addition, public transport reduces traffic.","W"],
 ["Moreover, / Furthermore,","Además, (más formal)","Moreover, it is much cheaper than driving.","W"],
 ["What's more,","Y además, / Encima,","What's more, it's really close to my house.","S"],
 ["On top of that,","Encima de eso,","On top of that, the rent is ridiculously high.","S"],
 ["Not only… but also…","No solo… sino también…","It is not only cheaper but also faster.","WS"],
 ["as well as","además de","She speaks French as well as German.","WS"]]},
{f:"Contrastar",items:[
 ["However,","Sin embargo,","However, this is not always the case.","WS"],
 ["Nevertheless,","No obstante,","It was expensive. Nevertheless, it was worth it.","W"],
 ["On the other hand,","Por otro lado,","On the other hand, living in a city is more expensive.","WS"],
 ["whereas / while","mientras que","Some prefer the city, whereas others prefer the countryside.","WS"],
 ["although / even though","aunque","Although it was raining, we went out.","WS"],
 ["despite / in spite of + -ing / noun","a pesar de","Despite the rain, we went out.","WS"],
 ["That said,","Dicho esto,","I love my town. That said, it can be a bit boring.","S"],
 ["Then again,","Pero bueno, por otro lado,","It's expensive. Then again, it's really good quality.","S"],
 ["By contrast,","En cambio,","By contrast, coal use fell sharply.","W"]]},
{f:"Conceder",items:[
 ["Admittedly,","Es cierto que,","Admittedly, online learning has some drawbacks.","W"],
 ["While it is true that…,","Si bien es cierto que…,","While it is true that cars are convenient, they cause pollution.","W"],
 ["I have to admit that","Tengo que reconocer que","I have to admit that I'm not very good at cooking.","S"],
 ["To be fair,","Para ser justos,","To be fair, the service has improved a lot.","S"]]},
{f:"Causa",items:[
 ["because / because of + noun","porque / por","I stayed home because of the rain.","WS"],
 ["due to / owing to + noun","debido a","The flight was delayed due to fog.","W"],
 ["since / as","ya que, como","As it was late, we took a taxi.","WS"],
 ["mainly because","sobre todo porque","I chose chemistry mainly because I enjoyed it at school.","WS"],
 ["It's (largely) down to","Se debe (sobre todo) a","It's largely down to the price.","S"],
 ["The main reason is that","La razón principal es que","The main reason is that it saves time.","WS"]]},
{f:"Consecuencia",items:[
 ["As a result,","Como resultado,","As a result, prices went up.","WS"],
 ["Therefore,","Por lo tanto,","Therefore, governments should act now.","W"],
 ["Consequently,","Por consiguiente,","Consequently, many young people move abroad.","W"],
 ["so","así que","It was late, so I went home.","WS"],
 ["which means that","lo que significa que","The trains are often late, which means that I have to leave early.","WS"],
 ["This leads to","Esto provoca / lleva a","This leads to higher costs for families.","W"],
 ["That's why","Por eso","That's why I prefer studying at home.","S"]]},
{f:"Ejemplos",items:[
 ["For example, / For instance,","Por ejemplo,","For instance, many people now work from home.","WS"],
 ["such as","como (dentro de una lista)","Sports such as swimming are good for your back.","WS"],
 ["A good example of this is","Un buen ejemplo de esto es","A good example of this is Barcelona.","WS"],
 ["Take… for example.","Mira, por ejemplo,…","Take my brother, for example.","S"],
 ["like","como","Things like music and films.","S"]]},
{f:"Aclarar y enfatizar",items:[
 ["In other words,","En otras palabras,","In other words, it isn't worth the money.","WS"],
 ["What I mean is","Lo que quiero decir es","What I mean is that it depends on the person.","S"],
 ["In fact, / Actually,","De hecho, / En realidad,","Actually, I've never been there.","WS"],
 ["Especially / particularly","Sobre todo / en particular","I love sport, especially swimming.","WS"],
 ["The thing is,","La cosa es que,","The thing is, I don't have much free time.","S"]]},
{f:"Condición",items:[
 ["if / unless","si / a menos que","I'll go unless it rains.","WS"],
 ["as long as","siempre que","It's fine as long as you finish on time.","WS"],
 ["provided that","siempre y cuando","Students can borrow books provided that they return them.","W"],
 ["otherwise","si no, de lo contrario","Hurry up, otherwise we'll miss the train.","WS"]]},
{f:"Ordenar y concluir",items:[
 ["Firstly, / Secondly, / Finally,","En primer lugar / En segundo lugar / Por último","Firstly, it is cheaper.","W"],
 ["First of all,","Para empezar,","First of all, I'd say it depends on the job.","S"],
 ["In conclusion, / To sum up,","En conclusión, / Para resumir,","In conclusion, the advantages outweigh the disadvantages.","W"],
 ["Overall,","En general, (Task 1: overview)","Overall, car use increased.","W"],
 ["All in all,","En resumen,","All in all, it was a great experience.","S"],
 ["On the whole,","En general,","On the whole, I'm happy with my course.","WS"]]}
];
const CONNECTOR_TIPS = [
 ["No empieces todas las frases con un conector","Poner Moreover / Furthermore en cada frase suena forzado y baja Coherence. Usa 1 conector cada 2–3 frases."],
 ["Despite, nunca «despite of»","Despite the rain · In spite of the rain. Detrás va sustantivo o -ing, no una frase entera (para eso: although)."],
 ["On the other hand ≠ In addition","On the other hand presenta el otro lado, no algo más a favor."],
 ["Besides suena informal","En Writing mejor In addition o Moreover."],
 ["Actually no es «actualmente»","Actually = en realidad. Actualmente = currently / at the moment."],
 ["In conclusion solo al final","Y solo una vez."]
];

/* Vocabulario útil por temas: inglés|español|ejemplo */
const RAW_VOCAB = `## Verbos útiles
affect|afectar|Stress can affect your sleep.
improve|mejorar|My English has improved a lot this year.
reduce|reducir|We need to reduce plastic waste.
increase|aumentar|The number of students has increased.
encourage|animar, fomentar|Schools should encourage students to read.
prevent|evitar, prevenir|Exercise helps prevent heart disease.
provide|proporcionar, ofrecer|The university provides free accommodation.
require|requerir, exigir|The job requires a lot of patience.
consider|considerar|You should consider studying abroad.
achieve|lograr, conseguir|She achieved her goal of running a marathon.
afford|permitirse (pagar)|Many young people can't afford to rent a flat.
rely on|depender de, contar con|We rely too much on our phones.
cope with|lidiar con, sobrellevar|It's hard to cope with so much pressure.
deal with|ocuparse de, tratar|The government must deal with unemployment.
tackle|abordar, hacer frente a|We need to tackle climate change now.
benefit from|beneficiarse de|Everyone benefits from cleaner air.
contribute to|contribuir a|Cars contribute to air pollution.
lead to|provocar, llevar a|Poor diet can lead to health problems.
result in|dar como resultado|The changes resulted in lower costs.
focus on|centrarse en|I want to focus on my speaking.
support|apoyar|My family has always supported me.
avoid|evitar|I try to avoid sugary drinks.
take part in|participar en|I took part in a research project.
come up with|idear, ocurrírsele|We came up with a better solution.
carry out|llevar a cabo|They carried out a survey of 500 students.
find out|averiguar, enterarse|I found out about the course online.
set up|crear, montar|She set up her own company.
point out|señalar|My tutor pointed out a mistake in my report.
## Adjetivos útiles
essential|esencial|A good night's sleep is essential.
crucial|crucial, clave|Practice is crucial if you want to improve.
beneficial|beneficioso|Exercise is beneficial for mental health.
harmful|perjudicial, dañino|Smoking is harmful to your health.
reliable|fiable|Public transport here isn't very reliable.
affordable|asequible|There's a lack of affordable housing.
challenging|exigente, difícil (pero estimulante)|My degree is challenging but rewarding.
rewarding|gratificante|Teaching can be a very rewarding job.
demanding|exigente, que requiere mucho|Lab work is physically demanding.
overwhelming|abrumador|At first, the workload was overwhelming.
convenient|práctico, cómodo|Online shopping is really convenient.
efficient|eficiente|Trains are more efficient than cars.
significant|significativo, importante|There has been a significant increase in prices.
widespread|generalizado|Smartphone use is widespread among teenagers.
long-term|a largo plazo|We need long-term solutions.
reasonable|razonable|The price seems reasonable.
crowded|abarrotado|The metro is always crowded in the morning.
outdated|anticuado, desfasado|Some teaching methods are outdated.
worthwhile|que vale la pena|Learning a language is always worthwhile.
eye-opening|revelador|Living abroad was an eye-opening experience.
## Educación
degree|carrera, título universitario|I'm doing a degree in Chemistry.
course|curso, asignatura|I'm taking an online English course.
tuition fees|tasas de matrícula|Tuition fees are lower in Spain than in the UK.
scholarship|beca|She got a scholarship to study in Germany.
internship|prácticas|I'm doing an internship at a research lab.
final-year project|trabajo de fin de grado|My final-year project is on protein chemistry.
master's (degree)|máster|I'd like to do a master's abroad.
graduate|graduarse; graduado|I'll graduate next summer.
lecture|clase magistral|The lecture was really interesting.
assignment|trabajo, tarea|I have three assignments due next week.
skills|habilidades|University helps you develop practical skills.
hands-on experience|experiencia práctica|Internships give you hands-on experience.
learn by heart|aprender de memoria|We had to learn the formulas by heart.
fall behind|quedarse atrás|If you miss classes, you fall behind.
online learning|aprendizaje online|Online learning has become very popular.
## Trabajo
career|carrera profesional|I want a career in the pharmaceutical industry.
job opportunities|oportunidades de trabajo|There are more job opportunities in big cities.
salary|sueldo|Salaries in Spain are lower than in Germany.
workload|carga de trabajo|My workload is quite heavy this term.
work-life balance|conciliación vida-trabajo|A good work-life balance is really important to me.
job security|estabilidad laboral|Many young people lack job security.
remote work|teletrabajo|Remote work saves a lot of time.
apply for|solicitar (un puesto)|I've applied for a few jobs.
colleague|compañero de trabajo|My colleagues are really helpful.
promotion|ascenso|She got a promotion last year.
unemployment|desempleo|Youth unemployment is high in Spain.
brain drain|fuga de cerebros|Brain drain is a big problem for Spain.
## Tecnología y ciencia
device|dispositivo|We use too many devices.
screen time|tiempo de pantalla|Children's screen time should be limited.
social media|redes sociales|Social media can be addictive.
artificial intelligence|inteligencia artificial|AI is changing the way we work.
access to|acceso a|Not everyone has access to the internet.
online|en línea|I do most of my shopping online.
research|investigación|She does research on cancer drugs.
breakthrough|gran avance|It was a major breakthrough in medicine.
experiment|experimento|We carried out an experiment in the lab.
evidence|pruebas, evidencia|There's strong evidence that exercise helps.
data|datos|The data show a clear trend.
side effects|efectos secundarios|Every drug has some side effects.
keep up with|estar al día de|It's hard to keep up with new technology.
privacy|privacidad|Social media raises privacy concerns.
## Medio ambiente
climate change|cambio climático|Climate change is a global problem.
pollution|contaminación|Air pollution is a problem in big cities.
global warming|calentamiento global|Global warming is melting the ice caps.
greenhouse gases|gases de efecto invernadero|Cars produce greenhouse gases.
renewable energy|energía renovable|Spain produces a lot of renewable energy.
fossil fuels|combustibles fósiles|We still depend on fossil fuels.
recycle|reciclar|We recycle glass and plastic at home.
waste|residuos; desperdiciar|We waste too much food.
carbon footprint|huella de carbono|Flying increases your carbon footprint.
sustainable|sostenible|We need more sustainable transport.
endangered species|especie en peligro|The Iberian lynx is an endangered species.
drought|sequía|Catalonia has suffered a long drought.
protect the environment|proteger el medio ambiente|Everyone can help protect the environment.
## Salud
healthy lifestyle|estilo de vida saludable|A healthy lifestyle reduces the risk of disease.
balanced diet|dieta equilibrada|It's important to have a balanced diet.
junk food|comida basura|Junk food is cheap and easy to find.
sedentary|sedentario|Many office jobs are sedentary.
work out|entrenar, hacer ejercicio|I work out at the gym three times a week.
get in shape|ponerse en forma|I want to get in shape this summer.
mental health|salud mental|Mental health is finally getting more attention.
stress|estrés|Exams cause a lot of stress.
obesity|obesidad|Childhood obesity is increasing.
life expectancy|esperanza de vida|Spain has one of the highest life expectancies in the world.
healthcare|sanidad|Spain has a good public healthcare system.
## Ciudad y transporte
public transport|transporte público|Public transport in Barcelona is quite good.
commute|trayecto diario; ir al trabajo|My commute takes an hour and a half.
traffic jam|atasco|There are traffic jams every morning.
rush hour|hora punta|The trains are packed during rush hour.
cost of living|coste de vida|The cost of living keeps going up.
rent|alquiler; alquilar|Rents in Barcelona are very high.
housing|vivienda|There's a shortage of affordable housing.
neighbourhood|barrio|I live in a quiet neighbourhood.
crowded|abarrotado, lleno de gente|The beach gets really crowded in summer.
facilities|instalaciones, servicios|The town has good sports facilities.
countryside|campo|I'd love to live in the countryside one day.
tourism|turismo|Tourism is very important for the local economy.
## Sociedad y medios
generation|generación|My generation grew up with the internet.
older people / the elderly|las personas mayores|The elderly often feel lonely.
inequality|desigualdad|Inequality has increased in recent years.
the news|las noticias|I usually read the news on my phone.
fake news|noticias falsas|Fake news spreads quickly online.
advertising|publicidad|Advertising targets young people.
influence|influencia; influir|Celebrities influence young people.
role model|modelo a seguir|Parents should be good role models.
community|comunidad|I feel part of the local community.
government|gobierno|The government should invest more in education.
crime|delincuencia|Crime has fallen in many cities.
## Delincuencia y ley
crime rate|índice de delincuencia|The crime rate has fallen in recent years.
commit a crime|cometer un delito|Young people who commit crimes need support, not just punishment.
offender|delincuente|Many offenders reoffend after leaving prison.
reoffend|reincidir|Education reduces the chance that prisoners will reoffend.
prison sentence|pena de cárcel|He was given a three-year prison sentence.
rehabilitation|reinserción, rehabilitación|Prisons should focus more on rehabilitation.
community service|trabajos comunitarios|Minor offenders could do community service instead.
deter|disuadir|Harsh punishments don't always deter crime.
law-abiding|que cumple la ley|Most citizens are law-abiding.
break the law|infringir la ley|He didn't realise he was breaking the law.
surveillance cameras|cámaras de vigilancia|Surveillance cameras make people feel safer.
cybercrime|ciberdelincuencia|Cybercrime is growing rapidly.
## Familia y relaciones
upbringing|crianza, educación en casa|My upbringing was quite strict.
bring up|criar|My grandparents helped to bring me up.
close-knit|muy unido|We're a close-knit family.
get on well with|llevarse bien con|I get on really well with my brother.
look after|cuidar de|My mother looks after my grandmother.
generation gap|brecha generacional|There's a big generation gap in how we use technology.
extended family|familia extensa|We see our extended family at Christmas.
working parents|padres que trabajan|Working parents often rely on grandparents for childcare.
childcare|cuidado infantil|Childcare is very expensive in some countries.
peer pressure|presión de grupo|Teenagers are very sensitive to peer pressure.
keep in touch|mantener el contacto|I keep in touch with old friends online.
## Arte y cultura
the arts|las artes|The arts should receive more public money.
cultural heritage|patrimonio cultural|Old buildings are part of our cultural heritage.
exhibition|exposición|I went to a great photography exhibition.
performance|actuación, función|The performance was incredible.
creativity|creatividad|Art classes encourage creativity.
traditional|tradicional|Traditional festivals attract a lot of tourists.
appreciate|apreciar, valorar|I've learnt to appreciate classical music.
live music|música en directo|I love going to see live music.
public funding|financiación pública|Many theatres depend on public funding.
mainstream|convencional, comercial|I don't really listen to mainstream music.
## Globalización y economía
globalisation|globalización|Globalisation has made many products cheaper.
multinational company|multinacional|Multinational companies employ millions of people.
trade|comercio; comerciar|International trade has grown enormously.
economic growth|crecimiento económico|Tourism drives economic growth in Spain.
standard of living|nivel de vida|The standard of living has improved a lot.
income|ingresos|Many families live on a low income.
invest in|invertir en|The government should invest in public transport.
local businesses|comercios locales|Big supermarkets put pressure on local businesses.
consumer|consumidor|Consumers want cheaper products.
outsource|externalizar|Many companies outsource production to Asia.
cultural identity|identidad cultural|Some people fear that globalisation threatens cultural identity.
## Turismo y viajes
tourist attraction|atracción turística|The Sagrada Família is a major tourist attraction.
mass tourism|turismo de masas|Mass tourism is a big problem in Barcelona.
overcrowded|masificado|The old town gets overcrowded in summer.
local residents|vecinos, residentes|Local residents complain about the noise.
sightseeing|hacer turismo, ver monumentos|We spent the whole day sightseeing.
off the beaten track|lejos de las rutas turísticas|I prefer places off the beaten track.
broaden your horizons|ampliar horizontes|Travelling broadens your horizons.
jet lag|desfase horario|I always get jet lag after long flights.
book in advance|reservar con antelación|It's cheaper to book flights in advance.
eco-tourism|ecoturismo|Eco-tourism can help to protect natural areas.
holiday rentals|pisos turísticos|Holiday rentals push up rents for local people.
## Medios y comunicación
the media|los medios de comunicación|The media has a lot of influence on public opinion.
headline|titular|I usually just read the headlines.
reliable source|fuente fiable|Always check information against a reliable source.
biased|parcial, sesgado|Some newspapers are clearly biased.
go viral|hacerse viral|The video went viral overnight.
misinformation|desinformación|Misinformation spreads faster than the truth.
press|prensa|A free press is essential in a democracy.
streaming|streaming, plataformas de vídeo|Streaming has changed the way we watch TV.
target audience|público objetivo|Teenagers are the target audience for this advert.
## Comida
home-cooked|casero|Nothing beats a home-cooked meal.
processed food|comida procesada|Processed food often contains a lot of salt.
fresh produce|productos frescos|I buy fresh produce at the local market.
eat out|comer fuera|We eat out about once a week.
takeaway|comida para llevar|We ordered a takeaway last night.
food waste|desperdicio de comida|Food waste is a huge problem in rich countries.
nutritious|nutritivo|Lentils are cheap and nutritious.
portion|ración|Restaurant portions are getting bigger.
cut down on|reducir el consumo de|I'm trying to cut down on sugar.
## Describir experiencias (Part 2)
memorable|memorable|It was one of the most memorable days of my life.
unforgettable|inolvidable|The trip was unforgettable.
stressful|estresante|The exam period was really stressful.
nerve-racking|que pone muy nervioso|The interview was quite nerve-racking.
relieved|aliviado|I was so relieved when I passed.
proud of|orgulloso de|I'm really proud of what I achieved.
thrilled|encantado, emocionadísimo|I was thrilled when I got the news.
disappointed|decepcionado|I was a bit disappointed with the result.
look back on|recordar (mirando atrás)|I look back on that year with nostalgia.
turn out|resultar|It turned out to be a great decision.
end up|acabar (haciendo algo)|We ended up staying until midnight.
get used to|acostumbrarse a|It took me a while to get used to the lab.
## Describir personas y lugares (Part 2)
easy-going|tranquilo, de trato fácil|My best friend is really easy-going.
hard-working|trabajador|My supervisor is extremely hard-working.
supportive|que te apoya|My parents have always been very supportive.
patient|paciente|A good teacher has to be patient.
knowledgeable|que sabe mucho|She's really knowledgeable about science.
inspiring|inspirador|He was an inspiring teacher.
peaceful|tranquilo|It's a really peaceful place.
lively|animado|The town centre is lively at night.
picturesque|pintoresco|It's a picturesque little village by the sea.
breathtaking|impresionante (vistas)|The views from the mountain are breathtaking.
packed|a reventar|The restaurant was packed.
within walking distance|a poca distancia a pie|The beach is within walking distance.`;

/* Verbos irregulares: [infinitivo, pasado, participio, español, ejemplo real] */
const IRREG = [
["be","was / were","been","ser, estar","I've been to London twice."],
["become","became","become","convertirse en, llegar a ser","She became a doctor in 2020."],
["begin","began","begun","empezar","The course began in September."],
["break","broke","broken","romper","I broke my phone last week."],
["bring","brought","brought","traer","She brought some cake to the lab."],
["build","built","built","construir","They've built a new station near my house."],
["buy","bought","bought","comprar","I bought a new laptop for uni."],
["catch","caught","caught","coger, atrapar","I caught a cold last weekend."],
["choose","chose","chosen","elegir","I chose chemistry because I loved it at school."],
["come","came","come","venir","My cousin came to visit last summer."],
["cost","cost","cost","costar","The trip cost about 300 euros."],
["cut","cut","cut","cortar","I cut my finger while cooking."],
["deal","dealt","dealt","tratar, ocuparse","I've dealt with difficult customers before."],
["do","did","done","hacer","I did an internship last year."],
["draw","drew","drawn","dibujar; sacar (conclusión)","We drew some interesting conclusions."],
["drink","drank","drunk","beber","I've drunk too much coffee today."],
["drive","drove","driven","conducir","I've never driven abroad."],
["eat","ate","eaten","comer","We ate at a lovely restaurant by the sea."],
["fall","fell","fallen","caer","Prices fell sharply in 2020."],
["feel","felt","felt","sentir(se)","I felt really nervous before the exam."],
["fight","fought","fought","luchar, pelear","They fought for better working conditions."],
["find","found","found","encontrar","I found a cheap flat near the university."],
["fly","flew","flown","volar","We flew to Rome for the weekend."],
["forget","forgot","forgotten","olvidar","I've forgotten my password again."],
["forgive","forgave","forgiven","perdonar","She never forgave him."],
["freeze","froze","frozen","congelar(se)","My laptop froze in the middle of the exam."],
["get","got","got (US gotten)","conseguir, llegar, ponerse","I got the job!"],
["give","gave","given","dar","My tutor gave me some great advice."],
["go","went","gone / been","ir","I went to Paris last year. / He's gone to the shop."],
["grow","grew","grown","crecer, cultivar","I grew up in a small town near Barcelona."],
["have","had","had","tener, tomar","I had a great time at the party."],
["hear","heard","heard","oír","Have you heard the news?"],
["hide","hid","hidden","esconder","He hid the present under the bed."],
["hit","hit","hit","golpear, afectar","The crisis hit young people hardest."],
["hold","held","held","sostener, celebrar","The conference was held in Madrid."],
["hurt","hurt","hurt","hacer daño, doler","I hurt my back at the gym."],
["keep","kept","kept","mantener, guardar","I've kept all my notes from first year."],
["know","knew","known","saber, conocer","I've known her since primary school."],
["lead","led","led","llevar a, liderar","The discovery led to a new treatment."],
["learn","learnt / learned","learnt / learned","aprender","I learnt a lot during my internship."],
["leave","left","left","irse, dejar","I left home at seven this morning."],
["lend","lent","lent","prestar","Could you lend me your notes?"],
["let","let","let","dejar, permitir","My parents let me travel alone at sixteen."],
["lie","lay","lain","estar tumbado","She lay on the beach all afternoon."],
["lose","lost","lost","perder","I lost my keys on the train."],
["make","made","made","hacer, fabricar","I made a big mistake in the exam."],
["mean","meant","meant","significar, querer decir","Sorry, I didn't mean that."],
["meet","met","met","conocer (a alguien), quedar","I met my best friend at university."],
["pay","paid","paid","pagar","I paid for the tickets online."],
["put","put","put","poner","I've put the samples in the fridge."],
["quit","quit","quit","dejar (un hábito, trabajo)","My dad quit smoking years ago."],
["read","read (red)","read (red)","leer","I read an interesting article yesterday."],
["ride","rode","ridden","montar (bici, moto)","I rode my bike to the beach."],
["ring","rang","rung","sonar, llamar","My phone rang in the middle of the lecture."],
["rise","rose","risen","subir, aumentar","Rents have risen by 50% in ten years."],
["run","ran","run","correr, dirigir","I ran my first half marathon last year."],
["say","said","said","decir","He said it was easy."],
["see","saw","seen","ver","I've never seen such a beautiful place."],
["seek","sought","sought","buscar (formal)","Many graduates have sought work abroad."],
["sell","sold","sold","vender","They sold their house last year."],
["send","sent","sent","enviar","I've sent you the report."],
["set","set","set","fijar, establecer","I've set myself a goal of a 7.5."],
["shake","shook","shaken","agitar, temblar","Shake the bottle before using it."],
["shine","shone","shone","brillar","The sun shone all day."],
["shoot","shot","shot","disparar, rodar (película)","The film was shot in Girona."],
["show","showed","shown","mostrar","The graph shows a clear increase."],
["shut","shut","shut","cerrar","The shop shut early on Sunday."],
["sing","sang","sung","cantar","We sang all the way home."],
["sit","sat","sat","sentarse","I sat next to an interesting guy on the plane."],
["sleep","slept","slept","dormir","I slept badly before the exam."],
["speak","spoke","spoken","hablar","I spoke to my supervisor about it."],
["spend","spent","spent","gastar, pasar (tiempo)","I spent the summer working in a lab."],
["split","split","split","dividir","We split the bill."],
["spread","spread","spread","extender(se), propagar(se)","The news spread quickly."],
["stand","stood","stood","estar de pie, aguantar","I can't stand waiting in queues."],
["steal","stole","stolen","robar","Someone stole my bike."],
["stick","stuck","stuck","pegar, quedarse atascado","I got stuck on the last question."],
["strike","struck","struck","golpear, llamar la atención","What struck me most was the silence."],
["swim","swam","swum","nadar","We swam in the sea every day."],
["take","took","taken","coger, tomar, tardar","It took me two hours to get home."],
["teach","taught","taught","enseñar","My grandmother taught me to cook."],
["tear","tore","torn","romper, rasgar","I tore my jeans."],
["tell","told","told","decir (a alguien), contar","She told me the truth."],
["think","thought","thought","pensar, creer","I thought it would be easier."],
["throw","threw","thrown","tirar, lanzar","Don't throw plastic in the sea."],
["understand","understood","understood","entender","I finally understood the problem."],
["wake (up)","woke","woken","despertar(se)","I woke up at six this morning."],
["wear","wore","worn","llevar puesto","I wore a suit to the interview."],
["win","won","won","ganar","Our team won the match."],
["withdraw","withdrew","withdrawn","retirar(se), sacar dinero","I withdrew some cash."],
["write","wrote","written","escribir","I've written two reports this week."]
];

/* Tiempos verbales */
const TENSES = [
{t:"Present simple",form:"I work · she works · do you work?",use:"Rutinas, hábitos, hechos y gustos. Es el tiempo de la mayoría de respuestas de Part 1.",ex:["I usually take the train to uni.","I don't really like cooking.","Chemistry explains how everything around us works."],sig:"usually · often · every day · normally",err:"Olvidar la -s: «she work» → she works. «Do you like?» y no «You like?»."},
{t:"Present continuous",form:"I am working · are you working?",use:"Lo que pasa ahora o en esta época, cosas temporales y planes ya organizados.",ex:["At the moment I'm doing my final-year project.","I'm living with my parents this year.","I'm meeting my tutor on Friday."],sig:"at the moment · currently · this year · these days",err:"No con verbos de estado: «I'm knowing» → I know · «I'm needing» → I need."},
{t:"Past simple",form:"I worked · I went · did you go?",use:"Acciones terminadas en un momento concreto del pasado. Es la base de la Part 2.",ex:["I started university in 2022.","Last summer I went to Italy with some friends.","I didn't enjoy maths at school."],sig:"yesterday · last year · in 2020 · ago · when I was a child",err:"«Yesterday I have gone» → Yesterday I went. Si dices cuándo, past simple."},
{t:"Past continuous",form:"I was working · were you working?",use:"El fondo de una historia: lo que estaba pasando cuando ocurrió otra cosa.",ex:["I was studying when my phone rang.","It was raining and everyone was rushing to the station.","While I was living in Girona, I learnt to cook."],sig:"while · when · at that moment",err:"La acción corta va en past simple: «When I was arriving…» → When I arrived."},
{t:"Present perfect",form:"I have worked · I've been · have you seen?",use:"Experiencias de tu vida (sin decir cuándo), cosas que empezaron en el pasado y siguen, y resultados que importan ahora.",ex:["I've been to London twice.","I've known my best friend since primary school.","I've just finished my exams."],sig:"ever · never · already · yet · just · since · for · so far",err:"«I know him since 2015» → I've known him since 2015. Con «since/for» + algo que sigue: present perfect."},
{t:"Present perfect continuous",form:"I have been working",use:"Algo que empezó en el pasado y sigue ahora, poniendo énfasis en la duración.",ex:["I've been studying English for about ten years.","I've been commuting to uni by train since first year.","I've been feeling a bit tired lately."],sig:"for · since · how long · lately · recently",err:"«I'm studying chemistry since 4 years» → I've been studying chemistry for four years."},
{t:"Past perfect",form:"I had worked",use:"Algo que pasó ANTES de otro momento del pasado. Da nivel en la Part 2.",ex:["When I got to the station, the train had already left.","I had never seen the sea before I was ten.","I realised I had forgotten my keys."],sig:"already · before · by the time · never… before",err:"No lo uses para cualquier pasado: solo cuando hay dos momentos y uno es anterior."},
{t:"Used to / would",form:"I used to play · I would play",use:"Hábitos del pasado que ya no haces. Perfecto para comparar pasado y presente.",ex:["I used to play football every weekend.","When I was a kid, we would spend summers at my grandparents'.","I didn't use to like vegetables, but now I love them."],sig:"when I was a child · in the past · back then",err:"«I use to» para el presente es incorrecto: para hábitos actuales usa usually. «Be used to + -ing» = estar acostumbrado (otra cosa)."},
{t:"Futuro: will / going to / present continuous",form:"I'll go · I'm going to go · I'm going",use:"Will: decisiones del momento y predicciones. Going to: planes e intenciones. Present continuous: planes ya fijados con fecha.",ex:["I think AI will change most jobs.","I'm going to do a master's after I graduate.","I'm flying to London next Friday."],sig:"tomorrow · next year · in the future · soon",err:"Después de when / once / as soon as no va will: «When I will finish» → When I finish."},
{t:"Future continuous / future perfect",form:"I'll be working · I'll have finished",use:"Lo que estarás haciendo en un momento del futuro / lo que ya habrás terminado.",ex:["This time next year I'll be working in a lab, hopefully.","By June I'll have finished my degree.","In ten years, cars will have changed completely."],sig:"this time next year · by + fecha",err:"«By June I will finish» → By June I'll have finished."},
{t:"Condicionales",form:"If + present, will · If + past, would · If + past perfect, would have",use:"1º: lo probable. 2º: lo imaginario o poco probable (muy útil en Part 3). 3º: arrepentimientos sobre el pasado.",ex:["If I get a 7.5, I'll apply for a master's in the UK.","If I had more time, I'd travel more.","If I had studied harder, I would have passed."],sig:"if · unless · as long as",err:"Nunca would en la parte del if: «If I would have time» → If I had time."},
{t:"Verbos de estado",form:"know · like · want · need · believe · own · seem",use:"Expresan estados, no acciones: casi nunca van en continuo.",ex:["I know what you mean.","I need more practice.","This book belongs to my sister."],sig:"",err:"«I'm liking it» → I like it. «I'm wanting» → I want."}
];
const TENSE_PARTS = [
 ["Speaking Part 1","Presente simple y present perfect: «I usually…», «I've always enjoyed…», «I've been living here for…». Usa used to para comparar con el pasado."],
 ["Speaking Part 2","Pasado: past simple para la historia, past continuous para el fondo, past perfect para lo anterior. Cierra con presente: «Looking back, I think…»."],
 ["Speaking Part 3","Presente para generalizar, will / going to para el futuro, y segundo condicional para hipótesis: «If governments invested more…, people would…»."],
 ["Writing Task 1","Past simple si hay años pasados; is expected / projected to para previsiones; presente si no hay tiempo; pasiva en procesos."],
 ["Writing Task 2","Presente simple casi siempre, present perfect para cambios recientes («has become»), condicionales para consecuencias."]
];


/* ================= PRÁCTICA DE READING (textos originales) ================= */
/* bloques: tfng / ynng (botones), head (elegir heading), para (elegir párrafo), gap (escribir), mc (opciones) */
const READ_TESTS = [
{id:"r1",t:"Urban heat islands",lvl:"Texto 1 · fácil",min:17,
paras:[
["A","On a summer evening, a walk from a city centre to the surrounding countryside can feel like moving between two different climates. Researchers have recorded temperature differences of several degrees between dense urban areas and nearby rural land, a phenomenon known as the urban heat island. Although the effect was first described in the early nineteenth century by the amateur meteorologist Luke Howard, who compared readings taken in London with those from outside the city, it has only become a major concern for planners in recent decades."],
["B","The main cause lies in the materials that cities are built from. Asphalt, concrete and brick absorb a large proportion of the sunlight that falls on them and release this energy slowly as heat. Dark roads and roofs are particularly effective at storing heat, which is why the difference between city and countryside is usually greatest not in the afternoon but several hours after sunset, when rural areas cool quickly while urban surfaces continue to give off warmth."],
["C","The shape of the city also matters. Tall buildings standing close together trap heat and reduce the wind that would otherwise carry it away. In addition, cities produce their own heat: vehicles, factories and air-conditioning units all release warm air into the streets. Ironically, the more people rely on air conditioning to escape the heat, the more they contribute to it."],
["D","Vegetation works in the opposite direction. Trees provide shade, but they also cool the air through a process called evapotranspiration, in which water taken up by the roots evaporates from the leaves. Areas with few parks and trees therefore tend to be hotter, and studies in several cities have found that these are often poorer neighbourhoods, where residents may also be less able to afford cooling."],
["E","The consequences go beyond discomfort. During heatwaves, high night-time temperatures prevent the body from recovering, which increases the risk of heat-related illness, particularly among elderly people. Higher temperatures also raise demand for electricity and can worsen air quality, since some pollutants form more quickly in hot weather."],
["F","Fortunately, several solutions are relatively simple. 'Cool roofs', painted white or covered with reflective materials, can considerably reduce the temperature of a building's top floor. Planting trees along streets and creating green roofs both add shade and moisture, and some cities have experimented with lighter-coloured paving. However, experts warn that no single measure is enough on its own: the most effective strategies combine several approaches and are planned at the scale of whole neighbourhoods rather than individual buildings."]],
blocks:[
{type:"head",ins:"Questions 1–5 · Choose the correct heading for paragraphs B–F.",opts:["i  The health and economic costs of urban heat","ii  How building materials store and release heat","iii  A recent discovery by a London scientist","iv  Combining measures to cool cities","v  The influence of city layout and human activity","vi  The cooling role of plants and its uneven distribution","vii  The advantages of air conditioning","viii  Comparing rainfall in cities and the countryside"],
 qs:[{q:"Paragraph B",a:"ii",why:"Habla de asfalto, hormigón y ladrillo que absorben y liberan calor."},{q:"Paragraph C",a:"v",why:"«The shape of the city» (layout) + calor de coches y aire acondicionado (human activity)."},{q:"Paragraph D",a:"vi",why:"Árboles que enfrían + barrios pobres con menos árboles = uneven distribution."},{q:"Paragraph E",a:"i",why:"Salud (heat-related illness) y electricidad (coste)."},{q:"Paragraph F",a:"iv",why:"«no single measure is enough… combine several approaches»."}]},
{type:"tfng",ins:"Questions 6–9 · Do the statements agree with the information in the passage? TRUE / FALSE / NOT GIVEN",
 qs:[{q:"Luke Howard was a professional scientist.",a:"FALSE",why:"Párrafo A: «the amateur meteorologist Luke Howard». Amateur contradice professional."},{q:"The urban heat island effect is usually strongest in the afternoon.",a:"FALSE",why:"Párrafo B: «greatest not in the afternoon but several hours after sunset»."},{q:"Air conditioning can make the urban heat island effect worse.",a:"TRUE",why:"Párrafo C: «the more people rely on air conditioning…, the more they contribute to it»."},{q:"Green roofs are more expensive to install than cool roofs.",a:"NOT GIVEN",why:"El párrafo F menciona los dos, pero nunca compara precios."}]},
{type:"gap",ins:"Questions 10–12 · Complete the sentences. Write NO MORE THAN TWO WORDS from the passage.",
 qs:[{q:"Trees cool the air through ___ as well as by providing shade.",a:"evapotranspiration",why:"Párrafo D."},{q:"High temperatures at night stop the body from ___.",a:"recovering",why:"Párrafo E: «prevent the body from recovering»."},{q:"Experts recommend planning for whole ___ rather than single buildings.",a:"neighbourhoods|neighborhoods",why:"Párrafo F: «at the scale of whole neighbourhoods»."}]},
{type:"mc",ins:"Question 13 · Choose the correct letter.",
 qs:[{q:"According to paragraph E, hot weather can affect air quality because",opts:["traffic increases in summer.","some pollutants form more quickly.","wind speeds fall.","more plants die."],a:1,why:"«some pollutants form more quickly in hot weather». Las demás no aparecen."}]}
]},
{id:"r2",t:"The story of the pencil",lvl:"Texto 2 · medio",min:20,
paras:[
["A","Few objects are as ordinary as the pencil, yet its history involves geology, war and chemistry. The story begins in the sixteenth century, when an unusually pure deposit of graphite was found in Borrowdale, in the north-west of England. Local people reportedly used the soft black material to mark their sheep, and it was soon being cut into sticks for writing and drawing."],
["B","At the time, graphite was poorly understood. Because it left a grey mark similar to that of lead, it was widely believed to be a form of that metal and was often called 'plumbago' or 'black lead'. This confusion explains why we still talk about pencil 'leads', even though pencils have never contained lead. It was not until the late eighteenth century that chemists showed graphite to be a form of carbon."],
["C","The Borrowdale graphite was so valuable that the mine was guarded, and at times it was reportedly opened for only a few weeks a year to keep prices high. Other deposits existed in Europe, but their graphite was less pure and crumbled easily, so it could not simply be cut into sticks. For a long time, therefore, England enjoyed an advantage in pencil production."],
["D","That advantage ended because of war. In the 1790s, France was at war with Britain and could no longer import English graphite. The French government asked Nicolas-Jacques Conté, an engineer, to find an alternative. His solution, patented in 1795, was to grind lower-quality graphite into a powder, mix it with clay and water, shape the mixture into rods and fire them in a kiln. The method had an important additional benefit: by changing the proportion of clay, manufacturers could make leads that were harder or softer."],
["E","Conté's process remains the basis of pencil making today. More clay produces a harder lead that leaves a lighter line, while more graphite gives a softer, darker mark. This is the origin of the grades printed on pencils, such as H for hard and B for black. Artists may own a dozen different grades, whereas most office workers never use anything other than the standard HB."],
["F","Despite the arrival of the ballpoint pen and, later, digital devices, the pencil has not disappeared. It works upside down and in extreme temperatures, it can be erased, and it does not dry out. Some designers argue that its survival shows that the most successful technologies are not necessarily the newest, but those that are cheap, reliable and simple to use."]],
blocks:[
{type:"para",ins:"Questions 1–4 · Which paragraph contains the following information? Write the correct letter, A–F.",
 qs:[{q:"an explanation of a misleading name",a:"B",why:"Párrafo B: por qué decimos «leads» si no hay plomo."},{q:"a reason why graphite from other countries could not be used in the same way",a:"C",why:"Párrafo C: «less pure and crumbled easily»."},{q:"a description of a manufacturing process",a:"D",why:"Párrafo D: moler, mezclar con arcilla, dar forma, cocer en horno."},{q:"examples of the practical advantages of pencils",a:"F",why:"Párrafo F: funciona boca abajo, se borra, no se seca."}]},
{type:"tfng",ins:"Questions 5–7 · TRUE / FALSE / NOT GIVEN",
 qs:[{q:"Graphite was first used to mark animals before it was used for writing.",a:"NOT GIVEN",why:"El texto dice que la gente lo usaba para marcar ovejas, pero no dice que fuera su PRIMER uso. Trampa típica."},{q:"Pencils have never contained any lead.",a:"TRUE",why:"Párrafo B: «even though pencils have never contained lead»."},{q:"Conté was a chemist.",a:"FALSE",why:"Párrafo D: «Nicolas-Jacques Conté, an engineer»."}]},
{type:"gap",ins:"Questions 8–11 · Complete the summary. Write ONE WORD ONLY from the passage.",
 qs:[{q:"Conté ground low-quality graphite into a ___ .",a:"powder",why:"Párrafo D."},{q:"The rods were then fired in a ___ .",a:"kiln",why:"Párrafo D."},{q:"Adding more clay makes the lead ___ .",a:"harder",why:"Párrafo E: «More clay produces a harder lead»."},{q:"Most office workers only use the ___ grade.",a:"HB",why:"Párrafo E: «the standard HB»."}]},
{type:"mc",ins:"Question 12 · Choose the correct letter.",
 qs:[{q:"The writer mentions designers in paragraph F to suggest that",opts:["pencils will soon be replaced.","new technology is always better.","simple, cheap tools can last a long time.","pencils are mainly used by artists."],a:2,why:"«the most successful technologies are… cheap, reliable and simple to use»."}]}
]},
{id:"r3",t:"The limits of recycling",lvl:"Texto 3 · difícil (opinión del autor)",min:23,
paras:[
["A","Recycling is often presented as the obvious answer to the problem of plastic waste. Collect it, clean it, melt it down and turn it into something new: in theory, the loop is closed. In practice, however, only a small fraction of all the plastic ever produced has been recycled, and the reasons for this tell us a great deal about the limits of individual action."],
["B","The first problem is that 'plastic' is not a single material. The term covers dozens of polymers with different chemical structures and melting points. The number printed inside the small triangle on packaging identifies the type of resin, not whether the item can be recycled, a distinction that many consumers misunderstand. Bottles made from PET (number 1) and containers made from HDPE (number 2) are widely accepted, while many other types are rarely collected because there is no profitable market for them."],
["C","Even when a plastic is accepted, recycling it usually lowers its quality. Each time a polymer is melted and reprocessed, its long molecular chains tend to break, and the material picks up contaminants from food, labels and other plastics. As a result, a drinks bottle is more likely to become a fleece jacket or a park bench than another bottle, a process sometimes called downcycling. Eventually, the material can no longer be reused and ends up in landfill or an incinerator."],
["D","Chemical recycling has been promoted as a way around these limits. Instead of melting plastic, techniques such as pyrolysis break it down into smaller molecules that can be used to make new polymers or fuels. Supporters argue that this could deal with mixed and dirty waste that mechanical recycling cannot handle. Critics point out that the processes require large amounts of energy and that, in some plants, much of the output is burned as fuel rather than turned back into plastic."],
["E","In my view, the debate about recycling technology risks distracting attention from a simpler point: the most effective way to reduce plastic waste is to produce less of it in the first place. Refillable containers, deposit-return schemes and rules that limit unnecessary packaging all reduce the amount of material entering the system. Deposit schemes in particular have achieved high return rates in the countries that have introduced them, largely because they give consumers a direct financial reason to bring bottles back."],
["F","None of this means that sorting our rubbish at home is pointless. Recycling remains better than burning or burying plastic, and clean, well-sorted waste is far easier to process. But it would be a mistake to treat the recycling bin as a complete solution. Responsibility lies at least as much with manufacturers and governments, who decide which materials are used and how products are designed, as with the individuals who throw them away."]],
blocks:[
{type:"ynng",ins:"Questions 1–4 · Do the statements agree with the views of the writer? YES / NO / NOT GIVEN",
 qs:[{q:"Most consumers understand what the number on plastic packaging means.",a:"NO",why:"Párrafo B: «a distinction that many consumers misunderstand»."},{q:"Chemical recycling will eventually replace mechanical recycling.",a:"NOT GIVEN",why:"Se presentan argumentos a favor y en contra, pero el autor no predice nada."},{q:"Producing less plastic is more effective than improving recycling technology.",a:"YES",why:"Párrafo E: «the most effective way… is to produce less of it in the first place»."},{q:"Sorting waste at home is a waste of time.",a:"NO",why:"Párrafo F: «None of this means that sorting our rubbish at home is pointless»."}]},
{type:"gap",ins:"Questions 5–7 · Complete the sentences. Write NO MORE THAN TWO WORDS from the passage.",
 qs:[{q:"The number in the triangle shows the type of ___ .",a:"resin",why:"Párrafo B."},{q:"Turning a bottle into a lower-quality product is called ___ .",a:"downcycling",why:"Párrafo C."},{q:"Pyrolysis breaks plastic down into ___ .",a:"smaller molecules",why:"Párrafo D."}]},
{type:"mc",ins:"Questions 8–10 · Choose the correct letter.",
 qs:[{q:"Why are many types of plastic rarely collected?",opts:["They cannot be melted.","There is no profitable market for them.","They are dangerous to handle.","Consumers do not sort them."],a:1,why:"Párrafo B: «because there is no profitable market for them»."},{q:"Critics of chemical recycling say that it",opts:["cannot process dirty waste.","uses a lot of energy.","produces poor-quality plastic.","is banned in some countries."],a:1,why:"Párrafo D: «require large amounts of energy». La A es lo que dicen sus defensores, al revés."},{q:"According to the writer, deposit schemes work mainly because",opts:["they are cheap to run.","governments force people to use them.","consumers get money back.","the bottles are easier to clean."],a:2,why:"Párrafo E: «a direct financial reason to bring bottles back»."}]},
{type:"para",ins:"Questions 11–12 · Which paragraph contains the following information?",
 qs:[{q:"a reference to physical damage caused to polymers by reprocessing",a:"C",why:"Párrafo C: «its long molecular chains tend to break»."},{q:"a statement about who should share responsibility for plastic waste",a:"F",why:"Párrafo F: «Responsibility lies at least as much with manufacturers and governments»."}]}
]}
];

/* ================= PRÁCTICA DE LISTENING (guiones originales, audio con varias voces) ================= */
/* voces: bf_emma (mujer, UK) · bm_george (hombre, UK) · af_heart (mujer, US) · bm_lewis (hombre, UK) */
const LIS_TESTS = [
{id:"l1",t:"Booking a cookery course",part:"Part 1",desc:"Una llamada para reservar un curso. Formulario.",
 lines:[["bf_emma","Good morning, Riverside Cookery School. How can I help?"],["bm_george","Hi. I'd like to book a place on one of your evening courses."],["bf_emma","Of course. Can I take your name first?"],["bm_george","Yes, it's Daniel Fenwick. That's F, E, N, W, I, C, K."],["bf_emma","Thank you. And a contact number?"],["bm_george","It's oh seven seven one two, double four, nine, three oh six."],["bf_emma","Lovely. Which course were you interested in?"],["bm_george","I was thinking about the Italian course, but a friend told me it's full, so I'd like to do the Thai cooking one."],["bf_emma","Yes, Italian is fully booked until the spring. Thai still has a few places. It runs on Tuesdays. Oh, sorry, no, it's moved to Wednesdays this term."],["bm_george","Wednesday's fine. When does it start?"],["bf_emma","The first session is on the fourteenth of January, and it runs for six weeks."],["bm_george","Great. And how much is it?"],["bf_emma","The full price is a hundred and twenty pounds, but if you book before the end of December, it's ninety-five."],["bm_george","I'll book now, then. Can I pay by card?"],["bf_emma","Yes, card is fine. Now, all the ingredients are provided, but you'll need to bring an apron, and a container if you want to take any food home."],["bm_george","No problem. Do I need to bring any knives?"],["bf_emma","No, we provide all the equipment. And just one last question: how did you hear about us?"],["bm_george","A colleague recommended you, actually."],["bf_emma","That's great. I'll make a note of that. You'll get an email with all the details this afternoon."]],
 ins:"Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.",
 qs:[{type:"gap",q:"Name: Daniel ___",a:"Fenwick"},{type:"gap",q:"Phone number: ___",a:"07712449306|07712 449306|07712 449 306"},{type:"gap",q:"Course: ___ cooking",a:"Thai"},{type:"gap",q:"Day: ___",a:"Wednesday|Wednesdays"},{type:"gap",q:"Start date: ___ January",a:"14|14th"},{type:"gap",q:"Length of course: ___ weeks",a:"6|six"},{type:"gap",q:"Price if booked before the end of December: £___",a:"95"},{type:"gap",q:"Bring: an apron and a ___",a:"container"},{type:"gap",q:"Heard about the school from a ___",a:"colleague"}]},
{id:"l2",t:"Welcome to Hillside Leisure Centre",part:"Part 2",desc:"Una persona presenta un polideportivo. Opción múltiple y notas.",
 lines:[["bf_emma","Good morning, everyone, and welcome to Hillside Leisure Centre. My name's Claire, and I'm the centre manager. I'm going to tell you a bit about what we offer and about some changes we've made this year."],["bf_emma","First of all, opening times. During the week we open at half past six in the morning and close at ten at night. At weekends we open a little later, at eight, and close at six."],["bf_emma","The biggest change this year is the swimming pool. It was closed for most of the summer while we replaced the heating system, and it's now heated using solar panels on the roof, which has cut our energy bills considerably. Lane swimming is available every morning until nine, and after that the pool is open for families."],["bf_emma","Next, the gym. We've added twenty new machines, and every new member gets a free session with a personal trainer, who'll design a programme for you. You'll need to book that session at reception rather than online, I'm afraid, because our booking system is being updated."],["bf_emma","We also run a wide range of classes. The most popular is yoga, which is so busy that we've added a second class on Thursday evenings. If you're looking for something more energetic, our cycling classes are on Mondays and Fridays. Please note that all classes must be booked at least twenty-four hours in advance."],["bf_emma","As for membership, there are three options. Standard membership costs thirty-two pounds a month. Students and people over sixty-five can get a discount of twenty per cent, but you'll need to show some form of ID. And if you only want to use the pool, there's a swim-only membership for eighteen pounds."],["bf_emma","Finally, parking. The car park is free for members for up to three hours, but please remember to enter your car registration on the screen in the entrance hall, otherwise you may receive a fine. Right, are there any questions?"]],
 ins:"Questions 1–3: choose A, B or C. Questions 4–10: write ONE WORD AND/OR A NUMBER.",
 qs:[{type:"mc",q:"At weekends, the centre opens at",opts:["6.30 a.m.","8 a.m.","10 a.m."],a:1},{type:"mc",q:"Why was the pool closed in the summer?",opts:["It was being made bigger.","The heating system was being replaced.","Solar panels were being installed."],a:1},{type:"mc",q:"New gym members must book their free session",opts:["online.","at reception.","with the trainer."],a:1},{type:"gap",q:"A second ___ class has been added on Thursdays.",a:"yoga"},{type:"gap",q:"Cycling classes: Mondays and ___",a:"Fridays|Friday"},{type:"gap",q:"Classes must be booked ___ hours in advance.",a:"24|twenty-four"},{type:"gap",q:"Standard membership: £___ a month",a:"32"},{type:"gap",q:"Discount for students and over-65s: ___ %",a:"20|twenty"},{type:"gap",q:"Free parking for up to ___ hours",a:"3|three"},{type:"gap",q:"Drivers must enter their car ___ on a screen.",a:"registration"}]},
{id:"l3",t:"A project on food waste",part:"Part 3",desc:"Dos estudiantes y su tutora comentan un trabajo. Opción múltiple.",
 lines:[["af_heart","So, Maya, Tom, how's the project on food waste going?"],["bf_emma","Pretty well, I think. We decided to focus on student halls rather than restaurants, because it was much easier to get access."],["bm_george","And we know the people there, so they were happy to fill in our questionnaire."],["af_heart","How many responses did you get?"],["bm_george","We were hoping for about two hundred, but in the end we got a hundred and forty."],["af_heart","That's still a reasonable sample. What were the main findings?"],["bf_emma","The most surprising thing was that the biggest cause of waste wasn't cooking too much. It was food going off before people used it, mainly fruit and vegetables."],["bm_george","Yeah, people buy fresh stuff with good intentions, and then they just eat pasta all week."],["af_heart","Did you test any solutions?"],["bf_emma","We tried a shared shelf in the kitchen, where students could leave food they didn't need. I thought it would be really popular, but actually only a few people used it."],["bm_george","I think the problem was where we put it. It was in the corner, and most people didn't even notice it. I'd move it next to the door."],["af_heart","That's a good point to include in your discussion. What about the presentation? Have you divided up the work?"],["bf_emma","Tom's doing the background and the method, and I'm going to present the results."],["bm_george","We weren't sure about the conclusion, though."],["af_heart","I'd suggest you do that part together. It shows the examiners that it's a shared project. And keep the charts simple. Last year, several groups put far too much data on each slide."],["bf_emma","OK. Should we include recommendations?"],["af_heart","Definitely, but make them realistic. Telling the university to build new kitchens isn't going to happen. Small changes, like the position of the shelf, are much more convincing."]],
 ins:"Choose the correct letter, A, B or C.",
 qs:[{type:"mc",q:"Why did the students choose student halls?",opts:["It was cheaper.","It was easier to get access.","Their tutor suggested it."],a:1},{type:"mc",q:"How many people answered the questionnaire?",opts:["200","140","114"],a:1},{type:"mc",q:"The main cause of food waste was",opts:["cooking too much.","food going off.","eating out."],a:1},{type:"mc",q:"What does Maya say about the shared shelf?",opts:["It was more popular than expected.","Fewer people used it than she expected.","It was too small."],a:1},{type:"mc",q:"Tom thinks the shelf should be moved",opts:["next to the door.","into the corner.","near the fridge."],a:0},{type:"mc",q:"Who will present the conclusion?",opts:["Maya","Tom","Both students"],a:2},{type:"mc",q:"The tutor says the charts should be",opts:["colourful.","simple.","detailed."],a:1},{type:"mc",q:"The tutor thinks the recommendations should be",opts:["ambitious.","realistic.","optional."],a:1}]},
{id:"l4",t:"The chemistry of coffee roasting",part:"Part 4",desc:"Una clase académica sin pausas. Completar notas.",
 lines:[["bm_lewis","Good afternoon. Today I'm going to talk about something many of you probably drink every day: coffee, and in particular what happens to the bean during roasting."],["bm_lewis","Before roasting, coffee beans are green, quite hard, and have very little smell. If you brewed them at this stage, the drink would taste grassy and unpleasant. Almost everything we associate with coffee, the colour, the aroma and much of the flavour, is created in the roaster."],["bm_lewis","Roasting usually takes between ten and twenty minutes, at temperatures of around two hundred degrees Celsius. As the beans heat up, a number of chemical reactions take place. The most important is the Maillard reaction, a reaction between sugars and amino acids, which is also responsible for the crust on bread. It produces the brown colour and hundreds of aroma compounds. At slightly higher temperatures, sugars also begin to break down on their own, a process known as caramelisation, which adds sweetness and, later, bitterness."],["bm_lewis","Roasters pay close attention to a moment called the first crack. This is a popping sound, a bit like popcorn, which happens when the water inside the bean turns into steam and breaks the cell structure. Many light roasts are finished shortly after this point."],["bm_lewis","So how does the length of roasting affect the taste? Light roasts tend to keep more of the bean's natural acidity and fruity flavours, which is why they're popular with specialty cafés. Dark roasts, on the other hand, taste more bitter and smoky. A common belief is that dark roasts contain much more caffeine. In fact, the amount of caffeine changes very little during roasting."],["bm_lewis","Finally, roasting doesn't completely end when the beans cool down. For several days, they continue to release carbon dioxide. That's why coffee bags often have a small one-way valve: it lets the gas out without letting oxygen in, which would make the coffee go stale."]],
 ins:"Complete the notes. Write ONE WORD ONLY for each answer.",
 qs:[{type:"gap",q:"Before roasting, beans are ___ and have little smell.",a:"green"},{type:"gap",q:"The brown colour comes mainly from the ___ reaction.",a:"Maillard"},{type:"gap",q:"Sugars breaking down on their own: ___",a:"caramelisation|caramelization"},{type:"gap",q:"First crack: water in the bean turns into ___.",a:"steam"},{type:"gap",q:"Light roasts keep more of the bean's ___.",a:"acidity"},{type:"gap",q:"Dark roasts taste more ___ and smoky.",a:"bitter"},{type:"gap",q:"The amount of ___ changes very little.",a:"caffeine"},{type:"gap",q:"Coffee bags have a one-way ___.",a:"valve"}]}
];

/* ================= RESPUESTAS MODELO NUEVAS (Speaking) ================= */
SPEAKING.models.push(
 {part:"Part 1",q:"Where are you from?",a:"I'm from a small town on the coast, about thirty kilometres north of Barcelona. It's quite a quiet place, especially in winter, but it gets really lively in summer when people come for the beaches. What I like most is that you've got the sea on one side and the hills on the other.",notes:"Respuesta + detalle concreto + «What I like most is…» (cleft)."},
 {part:"Part 1",q:"Do you live in a house or a flat?",a:"I live in a house with my family. It's not huge, but we've got a small garden, which is great in summer. To be honest, I spend most of my time in my bedroom, because that's where I study, so I've tried to make it as comfortable as possible.",notes:"Respuesta + razón + «To be honest» para añadir algo personal."},
 {part:"Part 1",q:"What do you do in your free time?",a:"Honestly, I don't have much free time at the moment because of my degree, but when I do, I usually go to the gym or meet up with friends. I used to play football a lot when I was younger, but these days I prefer working out on my own, because it fits around my timetable more easily.",notes:"Contraste pasado/presente con used to: muestra rango gramatical."},
 {part:"Part 1",q:"Do you do any sport?",a:"Yes, I go to the gym about three or four times a week. I started a couple of years ago, mainly to stay in shape, but now it's become a way to switch off from studying. If I skip it for a few days, I really notice that I'm more stressed.",notes:"Present perfect (it's become), phrasal verbs naturales (switch off) y condicional 1."},
 {part:"Part 1",q:"How often do you use your phone?",a:"Probably far too often, if I'm honest. I use it for almost everything: checking emails, reading the news and listening to podcasts on the train. I've actually started leaving it in another room when I study, because otherwise I keep picking it up without even thinking.",notes:"Hedging + «keep + -ing» para hábitos que molestan."},
 {part:"Part 1",q:"Do you enjoy reading?",a:"I do, although I don't read as much as I used to. These days most of what I read is scientific articles for my degree, which isn't exactly relaxing. When I'm on holiday, though, I try to read novels, especially thrillers, because they're easy to get into.",notes:"«not as much as I used to», «though» al final: muy natural."},
 {part:"Part 1",q:"What's your favourite food?",a:"That's a hard one, but I'd probably say paella, because it reminds me of Sunday lunches with my family. My grandmother makes the best one I've ever tried, so I'm a bit biased. I've tried cooking it myself a few times, but it's never quite as good.",notes:"Superlativo + present perfect (the best one I've ever tried)."},
 {part:"Part 1",q:"Which season do you like best?",a:"Definitely spring. It's warm enough to be outside, but it isn't as hot and crowded as summer. Also, the days get longer, so after a long day at university I still have time to go for a walk or have a drink outside with friends.",notes:"Comparativos (warm enough, not as hot as) y razones claras."},
 {part:"Part 1",q:"What kind of music do you like?",a:"I'm quite open-minded, to be honest, but I mostly listen to pop and a bit of electronic music. I usually have something on in the background when I'm working out or travelling. I'm not really into classical music, although I can see why people find it relaxing.",notes:"Contraste con although; «I'm not really into» es más natural que «I don't like»."},
 {part:"Part 1",q:"Do you prefer having a few close friends or many friends?",a:"I'd say a few close friends. I get on well with lots of people, but there are only three or four I'd call if I had a problem. I've known most of them since school, so they know me really well, and I think that kind of trust takes years to build.",notes:"Condicional 2 (I'd call if I had) y present perfect con since."},
 {part:"Part 1",q:"Are you a morning person?",a:"Not naturally, but I've had to become one. My commute is quite long, so on most days I'm up before seven. I've noticed that I concentrate much better in the morning, so I try to do the hardest things first, before I get tired.",notes:"«I've had to become one»: present perfect de cambio. Muy buena respuesta corta."},
 {part:"Part 1",q:"Why are you learning English?",a:"Mainly for my career. In science, almost everything is published in English, and I'd like to do a master's abroad, so I need a good IELTS score. But apart from that, I just enjoy being able to watch series and talk to people from other countries without any problems.",notes:"Razón principal + «apart from that» para añadir otra."},
 {part:"Part 1",q:"Do you like travelling?",a:"Yes, a lot. I don't get to travel as often as I'd like, but whenever I can, I try to go somewhere I've never been before. Last summer I went to Portugal with some friends, and it was one of the best trips I've done: great food, and much cheaper than I expected.",notes:"Pasado concreto (last summer I went) + superlativo con present perfect."},
 {part:"Part 3",q:"Should university education be free?",a:"I think it should be, at least for public universities. The main argument is fairness: if tuition fees are high, talented students from poorer families may not apply at all, which is a waste of potential. Countries like Germany show that a free system can work. That said, it isn't really free, because taxpayers cover the cost, so I'd say governments need to make sure the money is spent efficiently, for example by funding degrees that lead to jobs.",notes:"O·R·E·C: opinión + razón (fairness) + ejemplo de país + contraste con That said."},
 {part:"Part 3",q:"Who is more responsible for protecting the environment: individuals or governments?",a:"I'd argue that governments have the bigger responsibility, simply because they have far more power. An individual can recycle or take the train, but a government can change energy policy for a whole country. Take the shift to renewable energy in Spain: that happened because of public policy, not because people changed their habits. Having said that, individual choices still matter, because governments tend to follow what voters care about.",notes:"Comparación (far more power) + ejemplo concreto + «Having said that»."},
 {part:"Part 3",q:"Why is housing so expensive in big cities?",a:"It mainly comes down to supply and demand. More and more people want to live in cities because that's where the jobs are, but the number of homes isn't growing at the same rate. In Barcelona, for example, a lot of flats have been turned into holiday rentals, which reduces the supply even further. Unless more affordable housing is built, I can't see prices coming down any time soon.",notes:"«comes down to», ejemplo local, pasiva (have been turned into) y unless."},
 {part:"Part 3",q:"Why are more people becoming overweight?",a:"I think there are two main reasons. The first is that our lifestyles are much more sedentary than they used to be: many people sit at a desk all day and drive everywhere. The second is that processed food is cheap, tasty and available everywhere, whereas cooking from scratch takes time. If governments made healthy food cheaper, I suspect we'd see a real difference.",notes:"Organización con «The first… The second…» + condicional 2 para especular."},
 {part:"Part 3",q:"How has social media changed relationships?",a:"In some ways it's made them easier to maintain. I can keep in touch with friends who live abroad, which would have been much harder twenty years ago. On the other hand, I think it's made some relationships more superficial: people have hundreds of online friends but fewer deep conversations. So overall, I'd say it's a useful tool, but it can't replace meeting people face to face.",notes:"Present perfect (it's made) + tercer condicional + conclusión equilibrada."},
 {part:"Part 3",q:"Do young people today have more choices than in the past?",a:"In terms of education and travel, definitely. My grandparents, for instance, had to start working as teenagers, whereas I've been able to go to university. However, I'd say young people today have fewer choices in other areas, like housing. Many people my age can't afford to leave home until their thirties, which limits their independence quite a lot.",notes:"Contraste generacional (whereas), matiz con However y consecuencia (which limits…)."}
);

/* ================= ENSAYOS MODELO (Writing) ================= */
WRITING.models = [
 {task:"Task 2",type:"Opinion",q:WRITING.model.q,a:WRITING.model.a,notes:WRITING.model.notes},
 {task:"Task 2",type:"Discussion",q:"Some people believe that individuals can do little to improve the environment and that only governments and large companies can make a difference. Discuss both views and give your opinion.",
 a:["Some people believe that only governments and large companies can protect the environment, while others argue that individuals also have an important role to play. This essay will discuss both views, but I believe that real change requires action at every level, although governments carry the greatest responsibility.",
 "On the one hand, those who focus on governments and corporations argue that the scale of the problem is simply too large for individuals. This is because a small number of industries, such as energy production and transport, are responsible for a large share of greenhouse gas emissions. For instance, a single coal power station produces more pollution in a day than most people do in their entire lives. From this point of view, recycling a few bottles makes very little difference.",
 "On the other hand, I agree with those who believe that individual choices still matter. The main reason is that consumer behaviour shapes what companies produce and what politicians support. For example, the growing demand for electric cars and plant-based food has encouraged many companies to invest in these products. In addition, governments are more likely to introduce environmental laws when voters show that they care about the issue.",
 "In conclusion, although governments and large companies have far more power to reduce pollution, I believe that individuals also make a difference, both through their own habits and through the pressure they put on decision-makers."],
 notes:"≈ 290 palabras. Estructura Discuss: cada body explica UNA postura con razón + ejemplo. Tu opinión va en la intro y en la conclusión."},
 {task:"Task 2",type:"Adv/Disadv",q:"More and more people are working from home instead of in an office. Do the advantages of this trend outweigh the disadvantages?",
 a:["Nowadays, a growing number of employees work from home rather than travelling to an office every day. Although this trend has some drawbacks, I believe that its advantages are more significant.",
 "Admittedly, working from home has some disadvantages. The main one is that it can make people feel isolated. Without daily contact with colleagues, employees may lose the sense of being part of a team, and it can be harder for younger workers to learn from more experienced staff. In addition, some people find it difficult to separate their work from their private life when their office is in their living room.",
 "However, the benefits are far greater. Firstly, working from home saves a considerable amount of time and money. An employee who spends two hours a day commuting gains ten hours a week, which can be used for rest, exercise or family. Moreover, remote work reduces traffic and pollution in large cities. Finally, many companies have found that their staff are just as productive at home, and they can save money on office space. Most of the disadvantages, such as isolation, can also be reduced by meeting in the office once or twice a week.",
 "In conclusion, although working from home can lead to isolation and a poor work-life balance, I believe that the time saved, the environmental benefits and the flexibility it offers clearly outweigh these drawbacks."],
 notes:"≈ 280 palabras. Body 1 = lo que pesa menos (Admittedly…), Body 2 = lo que pesa más (However, the benefits are far greater). El último detalle del Body 2 rebate el Body 1: muy eficaz."},
 {task:"Task 2",type:"Problem/Solution",q:"In many cities, housing has become unaffordable for young people. What are the causes of this problem and what can be done to solve it?",
 a:["In recent years, the cost of housing has become a serious problem for young people in many cities. This essay will examine the main causes of this situation and suggest some possible solutions.",
 "There are two main causes of this problem. The first is that the demand for housing in big cities has grown much faster than the supply. Most well-paid jobs are concentrated in cities, so more and more people want to live there, but building new homes takes many years. Another cause is the growth of short-term holiday rentals. In popular destinations such as Barcelona, many flats that used to be rented to local residents are now rented to tourists, which reduces the number of homes available and pushes up prices.",
 "However, there are several ways to tackle this issue. Firstly, governments could invest in affordable public housing for young people, as cities like Vienna have done for decades. This would increase supply without relying only on private developers. In addition, local authorities could limit the number of holiday rentals in areas where housing is scarce. Finally, better public transport would allow young people to live in cheaper towns outside the city while still being able to commute to work.",
 "In conclusion, the high cost of housing is mainly caused by a lack of supply and the growth of tourist rentals, but it can be reduced if governments build more affordable homes and regulate the rental market."],
 notes:"≈ 290 palabras. Las soluciones responden a las causas (oferta → construir; alquiler turístico → limitar). Eso es lo que da coherencia."},
 {task:"Task 2",type:"Two-part",q:"People today spend more time on social media than ever before. Why is this? Is it a positive or negative development?",
 a:["Nowadays, people spend more time on social media than at any time in the past. I believe this is mainly because these platforms are designed to be addictive and because smartphones make them available everywhere, and I think it is largely a negative development.",
 "There are several reasons for this trend. The main one is that social media apps are deliberately designed to keep users scrolling. Features such as endless feeds, notifications and 'likes' give people small rewards that encourage them to check their phones again and again. Another reason is that smartphones allow people to use these apps at any moment, whether they are on the bus, at work or in bed.",
 "In my opinion, this is a negative development, for two reasons. Firstly, the time spent on social media often replaces more valuable activities, such as reading, exercising or talking to people face to face. Secondly, there is growing evidence that heavy use is linked to anxiety and low self-esteem, particularly among teenagers who constantly compare themselves with others. Although social media can help people keep in touch with friends who live far away, I believe that these benefits do not justify the number of hours many people spend on it.",
 "In conclusion, people spend more time on social media because the apps are designed to be addictive and are always within reach, and I believe this is a negative trend that has harmful effects on both our time and our mental health."],
 notes:"≈ 290 palabras. Two-part: Body 1 responde SOLO a la pregunta 1 (why), Body 2 SOLO a la pregunta 2 (positive or negative). Sin mezclar."},
 {task:"Task 1",type:"Tabla con años",q:"The table shows the percentage of journeys to work made by four types of transport in a European city in 2000, 2010 and 2020.",
 table:[["","2000","2010","2020"],["Car","58%","49%","38%"],["Bus","18%","20%","21%"],["Bicycle","4%","9%","19%"],["Walking","20%","22%","22%"]],
 a:["The table compares the proportion of journeys to work made by car, bus, bicycle and on foot in a European city in 2000, 2010 and 2020.",
 "Overall, the car remained the most common way of travelling to work throughout the period, but its share fell considerably. By contrast, cycling became much more popular, while the figures for buses and walking changed very little.",
 "In 2000, 58% of journeys to work were made by car, more than all the other methods combined. This figure fell steadily over the next two decades, reaching 38% in 2020, a drop of 20 percentage points. Cycling, on the other hand, saw the most dramatic change. It accounted for only 4% of journeys in 2000, but this proportion more than doubled to 9% in 2010 and reached 19% by the end of the period.",
 "The share of people taking the bus rose slightly, from 18% to 21%. Walking followed a similar pattern, increasing from 20% to 22% in 2010 and then remaining stable."],
 notes:"≈ 170 palabras. Overview sin cifras. Body 1 = los grandes cambios (coche baja, bici sube). Body 2 = los pequeños (bus y andar). Past simple porque son años pasados."}
];

/* ================= audio: mismo cálculo en la app y en el generador ================= */
function cleanTTS(s){return String(s==null?"":s)
  .replace(/\s*\+.*$/,"").replace(/\([^)]*\)/g,"").replace(/\[[^\]]*\]/g,"")
  .replace(/\s-ing\b/g,"").replace(/…|\.\.\./g,"").replace(/\s*[\/·]\s*/g,", ")
  .replace(/\s+/g," ").replace(/\s+([,.?!])/g,"$1").replace(/,{2,}/g,",").replace(/^[\s,]+|[\s,]+$/g,"").trim()}
function akey(s){s=cleanTTS(s);let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(36)}
const irrTTS=v=>[v[0],v[1],v[2]].map(x=>x.replace(/\(.*?\)/g,"").replace(/\s*\/\s*/g," or ").trim()).join(", ");
/* Todo lo que tiene botón de audio en la app: [texto, voz] */
function audioTexts(){const L=[];const A=(t,v)=>{if(t&&/[a-z]/i.test(cleanTTS(t)))L.push([t,v||"bf_emma"])};
  RAW_VOCAB.split("\n").forEach(l=>{if(l.startsWith("##"))return;const [w,,ex]=l.split("|");A(w);A(ex)});
  CONNECTORS.forEach(g=>g.items.forEach(i=>{A(i[0]);A(i[2])}));
  IRREG.forEach(v=>{A(irrTTS(v));A(v[4])});
  TENSES.forEach(t=>t.ex.forEach(e=>A(e)));
  READING.para.forEach(p=>A(p[0]+": "+p[1]));
  LISTENING.mapw.forEach(m=>A(m[0]));LISTENING.spelling.forEach(w=>A(w));
  const DV=["bf_emma","bm_george","af_heart"];LISTENING.dict.forEach((d,i)=>A(d.tts,DV[i%3]));
  WRITING.banks.forEach(b=>b.items.forEach(i=>{A(i[1].includes("[")?"":i[1]);A(i[2])}));
  (WRITING.models||[WRITING.model]).forEach(m=>m.a.forEach(p=>A(p)));
  SPEAKING.banks.forEach(b=>b.items.forEach(i=>A(i[1])));
  SPEAKING.upgrade.forEach(u=>A(u[1]));
  SPEAKING.frameworks.forEach(f=>f.steps.forEach(s=>A(s[2])));
  SPEAKING.models.forEach(m=>A(m.a,"bf_emma"));
  return L}
if(typeof module!=="undefined")module.exports={audioTexts,akey,cleanTTS};
