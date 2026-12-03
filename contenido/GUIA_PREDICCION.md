# Guía de ejercicios predictivos (Ordinario UNCP 2027-I)

El próximo examen es el **Ordinario UNCP 2027-I** (marzo de 2027, si sigue el calendario de 2025-I y
2026-I). Estos ejercicios anticipan lo que más probablemente vendrá: los temas que más se repiten en los
exámenes recientes, con los modelos de pregunta que la UNCP viene usando. Se guardan aparte para que el
alumno los practique como «Predicción 2027-I» y para armar el simulacro predictivo.

## Antes de escribir

1. Lee `contenido/FORMATO.md` y `contenido/EJEMPLO_BANCO.md` (nivel de detalle de una solución).
2. `node herramientas/prediccion.mjs <curso>` muestra la probabilidad de cada tema en las Áreas I y II
   (presencia en los 12 exámenes más recientes de cada área, pesando más los últimos) y cuántas preguntas
   trae cuando viene.
3. `node herramientas/prediccion.mjs <tema>` lista cómo vino el tema desde 2023 (patrón de cada pregunta).
   `node herramientas/patrones.mjs <tema>` da la historia completa.
4. `node herramientas/enunciados.mjs <tema>` muestra los enunciados que ya existen en el programa: no
   repitas modelos ni datos.
5. Lee algunas preguntas reales recientes del tema en `contenido/banco/` (`grep -l "tema: <tema>"`) para
   calibrar el estilo, la longitud del enunciado y el tipo de distractores.

## Cuántos ejercicios por tema

Usa la mayor probabilidad entre las Áreas I y II:

| Probabilidad | Ejercicios |
|---|---|
| 60 % o más | 6 |
| 40 % a 59 % | 5 |
| 20 % a 39 % | 4 |
| 5 % a 19 % | 2 |
| menos de 5 % | ninguno |

## Cómo deben ser

- Archivo `contenido/prediccion/<tema>.md`, solo bloques `@ejercicio` con ids `<tema>-p01`, `<tema>-p02`, …
  y en la cabecera `tema: <tema>`, `nivel:` y `pred: 2027-I`. **Nunca** `src` (no son preguntas reales).
- Niveles de la escala de 6: casi todos de nivel **4** (nivel examen); alrededor de uno de cada cinco de
  nivel 3 y otro de nivel 5 (las difíciles del examen).
- Cada ejercicio sigue un **modelo de pregunta que la UNCP repite** (míralo en la lista de patrones): lo
  que se pide, la técnica y la forma del enunciado. Cambia el contexto, los números y, en uno o dos por
  tema, agrega la variante que es natural que aparezca después (la evolución del modelo). Prioriza los
  modelos de los exámenes más recientes (2025-II, 2026-I, 2026-II, Primera Selección 2027).
- No copies preguntas reales ni cambies solo los números de una pregunta del banco.
- Contexto peruano cuando sea natural (Huancayo, Junín, el valle del Mantaro, soles).
- Cinco alternativas con distractores creíbles (los resultados de los errores típicos); varía la letra
  correcta y reparte las claves entre A y E.
- Solución completa: `@idea` (qué teoría y qué dato del enunciado la delata), `@pista`, `@trad` paso a paso
  (último paso: `**Respuesta: … (LETRA).**`) y `@fast` si existe un atajo genuino.
- En Comunicación, Literatura y Razonamiento Verbal: datos exactos (autores, obras, normas de la RAE
  vigentes). Para comprensión de lectura y textos discontinuos escribe lecturas propias en bloques
  `@lectura lec-pred-<tema>-01` (120 a 220 palabras) con dos o tres preguntas cada una, enlazadas con
  `lectura:`.

## Verificación (lo más importante)

- Resuelve cada ejercicio por dos caminos y comprueba las cuentas con `node -e`. Una sola alternativa
  correcta. Si no logras verificarlo, cámbialo por otro.
- Figuras `@fig` a escala con los datos.
- Valida cada archivo hasta `0 error(es)`:
  `cd /home/user/DOCENTE && node herramientas/compilar.mjs --validar contenido/prediccion/<tema>.md`

Escribe solo tus propios archivos; no modifiques nada más del repositorio.
