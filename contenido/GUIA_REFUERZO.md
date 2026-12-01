# Guía para escribir ejercicios de refuerzo (niveles altos de la escalera)

En el programa cada tema tiene una **escalera de 6 niveles**: 1 fácil, 2 medio fácil, 3 medio,
4 medio fuerte, 5 fuerte y 6 muy fuerte. Las lecciones ya cubren los niveles 1 a 5 con pocos
ejercicios; el refuerzo completa la escalera para que el alumno llegue a «los más fuertes».

Por cada tema escribe el archivo `contenido/ejercicios/<tema>.md` con **4 bloques `@ejercicio`**
(sin `@leccion`), con ids `<tema>-r01` … `<tema>-r04` y cabecera `tema: <tema>`:

| id | nivel | Qué debe ser |
|---|---|---|
| r01 | 3 | Medio: una pregunta de examen accesible, de dos o tres pasos. |
| r02 | 5 | Fuerte: del nivel de las preguntas difíciles del examen UNCP. |
| r03 | 6 | Muy fuerte: más difícil que el examen; combina dos ideas del tema. |
| r04 | 6 | Muy fuerte: combina el tema con otro anterior o exige un razonamiento poco habitual. |

Reglas:

1. Lee `contenido/FORMATO.md`. Antes de escribir un tema ejecuta
   `node herramientas/enunciados.mjs <tema>`: muestra sus tarjetas de teoría y los enunciados que ya
   existen. No repitas modelos ya usados; cambia la idea, no solo los números.
2. Todo se resuelve con la teoría de la lección. En `@idea` nombra la tarjeta de teoría que se aplica,
   con su título exacto, y di qué dato del enunciado lo delata.
3. Cada ejercicio lleva `@pista`, `@trad` paso a paso (último paso: `**Respuesta: … (LETRA).**`) y
   `@fast` cuando hay un atajo genuino. En los de nivel 6 el método rápido importa más que nunca.
4. Cinco alternativas con distractores creíbles; varía la letra correcta. Figuras `@fig` a escala
   cuando el problema sea geométrico o gráfico.
5. **Verifica cada resultado por dos caminos** y las cuentas con `node -e`. Un ejercicio difícil con la
   clave equivocada hace daño: si no logras verificarlo, cámbialo por otro.
6. En Comunicación, Literatura y Razonamiento Verbal, «muy fuerte» significa distractores finos,
   casos límite de la norma o textos más densos, siempre con datos exactos.
7. Valida cada archivo hasta `0 error(es)`:
   `cd /home/user/DOCENTE && node herramientas/compilar.mjs --validar contenido/ejercicios/<tema>.md`

No modifiques ningún otro archivo del repositorio.
