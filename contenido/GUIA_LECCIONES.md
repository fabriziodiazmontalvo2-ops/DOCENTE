# Guía para escribir una lección

El alumno es un postulante a la UNCP que quiere el mejor puntaje pero puede haber olvidado lo básico.
La lección debe llevarlo **desde cero hasta el nivel del examen** y, sobre todo, enseñarle a
**conectar la teoría con el ejercicio**: que al leer un enunciado sepa qué tarjeta de teoría usar.

## Antes de escribir

1. Lee `contenido/FORMATO.md` y la lección modelo `contenido/lecciones/es-estadistica.md`.
   Imita su estructura, su tono y su nivel de detalle.
2. Mira cómo pregunta la UNCP cada tema: `node herramientas/patrones.mjs <tema> [<tema> ...]`.
   Los modelos que más se repiten deben aparecer en `@examen`, en los ejemplos y en los ejercicios.
3. Si ya existen preguntas reales del tema en el banco (`grep -l "tema: <tema>" contenido/banco/*.md`),
   léelas para calibrar el estilo y, en Comunicación, el criterio de las claves oficiales. No las
   copies como ejercicios propios: ya están en el programa.

## Estructura de cada lección (`contenido/lecciones/<tema>.md`)

- Cabecera `@leccion` con `titulo`, `resumen` (una oración) y `prerrequisitos` (ids de temario, si hay).
- `@examen`: qué modelos de pregunta trae la UNCP y cómo reconocerlos (3 a 6 líneas o una lista).
- 4 a 7 tarjetas `@teoria`, de lo más básico a lo más avanzado. Cada definición o fórmula va seguida
  de un mini ejemplo numérico (`> **Ejemplo:** …`). Usa tablas, `@fig` y recuadros `> **Truco:**`,
  `> **Ojo:**`, `> **Recuerda:**`. En Geometría y Trigonometría casi toda tarjeta lleva figura.
- `@formulas`: el formulario mínimo que debe memorizar.
- `@errores`: errores típicos (los que el examen usa como alternativas trampa).
- 3 `@ejemplo` resueltos, de base a nivel examen. `@idea` nombra la tarjeta de teoría que se aplica y
  qué dato del enunciado lo delata. `@trad` es el método tradicional paso a paso. `@fast` es el método
  rápido de academia (propiedad, constante, descarte de alternativas, valores convenientes). Si no hay
  un atajo genuino, omite `@fast`.
- Los `@ejercicio` que se indiquen para el tema, con ids `<tema>-e01`, `<tema>-e02`, … ordenados de
  fácil a difícil. Aproximadamente 25 % nivel 1, 50 % nivel 2 y 25 % nivel 3.
  - Exactamente dos llevan `diag: si`: uno de nivel 1 y uno de nivel 2. Deben ser cortos y
    representativos del tema (se usan en la prueba de diagnóstico).
  - Problemas originales, estilo UNCP, con contexto peruano cuando sea natural (Huancayo, Junín, soles).
  - Cinco alternativas con distractores creíbles (el resultado de los errores típicos). Varía la
    posición de la respuesta correcta.
  - Cada uno con `@idea`, `@trad` (último paso: `**Respuesta: … (LETRA).**`) y `@fast` si existe.

## Calidad (lo más importante)

- **Todo número debe estar verificado.** Resuelve cada ejercicio por dos caminos (el tradicional y el
  rápido, o reemplazando la respuesta). Para cuentas largas usa `node -e`. Una sola alternativa correcta.
- Las figuras deben estar a escala con los datos (un triángulo 3-4-5 se dibuja con esas medidas).
- Español del Perú, tuteando. Oraciones cortas. Un paso = una idea. Nada de relleno ni de «es obvio».
- En Comunicación, Literatura y Razonamiento Verbal: datos exactos (autores, obras, reglas de la RAE
  vigentes). `@trad` explica por qué la correcta lo es y por qué fallan las otras; `@fast` da la regla
  o el criterio de descarte. Las lecturas son textos originales breves (120 a 220 palabras) en bloques
  `@lectura` con ids `lec-<tema>-01`, …

## Validación obligatoria

```
cd /home/user/DOCENTE && node herramientas/compilar.mjs --validar contenido/lecciones/<tema>.md
```

Corrige hasta obtener `0 error(es), 0 aviso(s)`. Escribe cada lección en su propio archivo, por partes
si es larga. No modifiques ningún otro archivo del repositorio.
