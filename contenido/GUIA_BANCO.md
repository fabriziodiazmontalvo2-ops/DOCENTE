# Guía para pasar un examen de admisión UNCP al banco de preguntas

Objetivo: que el postulante practique con preguntas REALES de la UNCP y que cada una tenga su botón
«Resolver» con la solución explicada paso a paso (método tradicional y método rápido).

De cada examen solo interesan estos bloques (ignora Biología, Química, Sociales, Psicología, etc.):

| Bloque | Qué incluye |
|---|---|
| MAT | Matemática de conocimientos: aritmética, álgebra, geometría, trigonometría, estadística, probabilidad |
| RM | Razonamiento matemático |
| COM | Comunicación / lenguaje: comunicación, gramática, ortografía, semántica, texto |
| LIT | Literatura |
| RV | Razonamiento verbal y comprensión de textos |
| FIS | Física (temas `f1-` y `f2-`). Va en su propio archivo `contenido/banco/<slug>-fis.md`. |

## Antes de empezar

1. Lee `contenido/FORMATO.md` (formato de los ejercicios y de las figuras), `contenido/temario.json`
   (ids de tema válidos) y `contenido/EJEMPLO_BANCO.md` (una pregunta ya hecha: imita su nivel de detalle).
2. Lee el texto del examen en orden de lectura (`.../scratchpad/raw/<archivo>.txt`). Si las columnas se
   mezclan, consulta la versión con columnas (`.../scratchpad/txt/<archivo>.txt`). El PDF original sirve
   para VER figuras: ábrelo con la herramienta Read indicando `pages` (ej. "3-4"), solo las páginas que
   necesites.
3. El archivo trae primero las preguntas y luego el solucionario oficial («Clave: x»).

## Salida 1: clasificación de TODAS las preguntas de esos bloques

Archivo `analisis/t1-<slug>.jsonl`, una línea JSON por pregunta y por área:

```
{"archivo":"4100fdce","examen":"UNCP 2027 Primera Selección","area":"I","n":1,"bloque":"MAT","tema":"ar-conjuntos","patron":"tres conjuntos con Venn, piden el total mínimo","clave":"b","id":"uncp-2027-1s-a1-p01"}
```

- `patron`: 6 a 14 palabras que digan qué se pide y con qué técnica. Sin comillas dobles dentro.
- `id`: el id del ejercicio en el banco; si la pregunta NO entra al banco pon `"id":""` y agrega
  `"motivo":"depende de una imagen"` (o «clave dudosa», «enunciado ilegible», etc.).
- Notas de clasificación: combinatoria → `es-conteo`; probabilidad → `es-probabilidad`; tablas, gráficos
  estadísticos, media/mediana/moda → `es-estadistica`; promedios → `ar-razones`; funciones del lenguaje →
  `co-comunicacion`; denotación/connotación → `co-semantica`; figuras y géneros literarios → `li-teoria`.

## Salida 2: banco de preguntas con solución

Archivos `contenido/banco/<slug>-mat.md`, `<slug>-rm.md`, `<slug>-com.md` (COM y LIT juntos) y
`<slug>-rv.md`. Cada pregunta es un bloque `@ejercicio` según `FORMATO.md`.

Reglas de transcripción:

- **Fidelidad.** Copia el enunciado y las 5 alternativas tal como vinieron, en su orden original
  (a→A … e→E). Corrige solo lo que la extracción de texto dañó: exponentes, fracciones, raíces, símbolos
  y tildes. La matemática va en LaTeX. Apóyate en el solucionario y en la imagen de la página para
  reconstruir expresiones (ej. «2ax2a+b y3» es $2ax^{2a+b}y^3$).
- **Verifica cada pregunta resolviéndola tú.** Entra al banco solo si tu resultado coincide con la clave
  oficial y el enunciado quedó completo e inequívoco. Si la clave oficial parece errada, la pregunta fue
  anulada o no logras reconstruirla: no la incluyas (anótalo en el `.jsonl`).
- **Figuras.** Si la pregunta depende de una figura, mira la página del PDF y reprodúcela con `@fig`
  (geo, venn, bar, pie, hist, numline, seq, clock) o con una tabla Markdown, con los mismos datos. Si es
  una foto, caricatura, infografía o imagen que no se puede reproducir con esas herramientas, no la incluyas.
- **Lecturas.** Para comprensión de textos transcribe el texto completo en un bloque `@lectura` y enlaza
  sus preguntas con `lectura: <id>`.
- **Preguntas repetidas en dos áreas.** Inclúyela una sola vez, con el id del Área I y
  `src: UNCP 2027 · Primera Selección · Áreas I y II · P51` (indica ambos números si difieren).
- `id`: `uncp-<slug>-a<área en número>-p<NN>` (ej. `uncp-2027-1s-a2-p07`). `nivel`: 1 base, 2 examen,
  3 difícil.

Reglas de la solución (es lo que verá el alumno al tocar «Resolver»):

- Español del Perú, tuteando, como un buen profesor de academia: claro, ordenado, sin saltarse pasos.
  Cada párrafo de `@trad` es un paso con UNA idea; muestra las operaciones intermedias.
- `@idea`: qué teoría se usa y qué palabra o dato del enunciado lo delata. Es el puente teoría → ejercicio.
- `@trad`: método tradicional completo (normalmente 3 a 6 pasos). El último paso termina con
  `**Respuesta: … (LETRA).**`
- `@fast`: el atajo real de examen (propiedad, constante, descarte de alternativas, truco de cálculo).
  Si no hay un atajo genuino, omítelo.
- En COM, LIT y RV: `@trad` analiza el enunciado y explica por qué la correcta es correcta y por qué
  fallan las demás; `@fast` da la regla o el criterio de descarte para recordar. Los datos de literatura
  y gramática deben ser exactos.
- `@pista` (opcional): una ayuda corta que no revela la respuesta.

## Validación obligatoria

```
cd /home/user/DOCENTE && node herramientas/compilar.mjs --validar contenido/banco/<archivo>.md
```

Corrige hasta que diga `0 error(es)`. Valida también que cada línea del `.jsonl` sea JSON válido.
Escribe solo tus propios archivos; no modifiques nada más del repositorio.

## Exámenes 2018–2023 (ya clasificados)

Estos exámenes ya tienen su clasificación por tema en `analisis/t2-*.jsonl`, que el programa usa para
medir la frecuencia de cada tema. Para no contarlos dos veces:

- **No** escribas `analisis/t1-<slug>.jsonl`. En su lugar escribe `analisis/banco/<slug>.jsonl` con el
  mismo formato de líneas (una por pregunta de los bloques MAT, RM, COM, LIT y RV, con `id` o `motivo`).
- Usa la clasificación de `analisis/t2-*.jsonl` (filtra por el campo `archivo`) como punto de partida
  para los rangos de cada bloque y el tema de cada pregunta. Si al resolver ves que el tema está mal,
  usa el correcto en el banco.
- Algunos de estos PDF traen el cuadro de claves de varias versiones del examen (distinto orden de
  alternativas). Usa la versión que coincide con las alternativas impresas y confírmala resolviendo.
  Si el solucionario no trae clave, la pregunta entra solo si tu resultado es inequívoco y coincide con
  una única alternativa; anótalo en la solución («clave verificada por cálculo»).
- `src` sigue la misma forma: `UNCP 2023-I · Área II · P07` (o `UNCP 2022 · Primera Selección · Área III · P12`).
