# Formato de contenido de DOCENTE UNCP

Todo el contenido (lecciones, ejercicios, banco de exámenes reales) se escribe en archivos de texto
`.md` con directivas que empiezan con `@` al inicio de línea. `herramientas/compilar.mjs` los convierte
en los datos que usa la aplicación. Las barras invertidas de LaTeX se escriben tal cual (`\frac{a}{b}`),
sin duplicarlas.

## 1. Texto enriquecido (vale dentro de cualquier bloque de texto)

- Matemática en línea: `$x^2 + 1$`. Matemática centrada: `$$ ... $$` en su propio párrafo.
  Se renderiza con KaTeX: usa solo comandos que KaTeX soporta (`\frac`, `\dfrac`, `\sqrt`, `\cdot`, `\times`,
  `\div`, `\le`, `\ge`, `\ne`, `\in`, `\cup`, `\cap`, `\Rightarrow`, `\overline{AB}`, `\angle`, `\triangle`,
  `\text{...}`, `\begin{cases}`, `\begin{aligned}`, `\begin{array}`, `\boxed{}`, `\cancel{}` NO).
- El signo de dólar solo se usa para matemática. Dinero: `S/ 200`. Porcentaje dentro de `$`: `20\%`.
- Coma decimal como en el Perú: `$3{,}5$` dentro de matemática; `3,5` fuera.
- `**negrita**`, `*cursiva*`, `==resaltado==` (para la palabra clave que el alumno debe mirar).
- Listas: líneas que empiezan con `- ` o `1. `.
- Tablas tipo Markdown (con `|` y línea `|---|---|`).
- Recuadro: líneas que empiezan con `> `. Si empieza con `> **Truco:**`, `> **Ojo:**`, `> **Recuerda:**`
  o `> **Ejemplo:**` toma el color correspondiente.
- Párrafos separados por una línea en blanco.
- Figura: una línea que empieza con `@fig ` seguida de JSON en UNA sola línea (ver sección 4).

## 2. Ejercicio

```
@ejercicio
id: ar-conjuntos-e01
tema: ar-conjuntos
nivel: 2
src: UNCP 2027 · Primera Selección · Área I · P01
lectura: lec-2027-1          (solo si depende de un texto; ver @lectura)
@q
Enunciado completo. Puede llevar $matemática$, tablas y @fig.
@opts
A) 1 056
B) 1 128
C) 1 116
D) 960
E) 1 152
@ans B
@idea
Qué teoría se usa y cómo reconocerlo en el enunciado (1 a 3 oraciones). Es el puente teoría → ejercicio.
@pista
(opcional) Una pista corta que no revela la respuesta.
@trad
Paso 1 del método tradicional (cada párrafo es un paso; separa con línea en blanco).

Paso 2 ...

Paso final: **Respuesta: 1 128 (B)**.
@fast
(opcional pero muy recomendado) Método rápido / truco de examen, también por pasos.
Si no existe un atajo real, omite @fast: no inventes uno.
```

Reglas:
- `pred: 2027-I` (opcional): marca un ejercicio propio de `contenido/prediccion/` como **predicción** para el
  Ordinario 2027-I (ver `contenido/GUIA_PREDICCION.md`). Nunca lleva `src`.
- `id` único en todo el proyecto. Banco real: `uncp-<examen>-<area>-p<NN>` (ej. `uncp-2027-1s-a1-p01`).
- `nivel` en lecciones y en el banco: 1 = base, 2 = nivel examen, 3 = examen difícil. El compilador los
  reparte en la escalera de 6 peldaños que ve el alumno (1 fácil, 2 medio fácil, 3 medio, 4 medio fuerte,
  5 fuerte, 6 muy fuerte): los de una lección, del 1 al 5 según su orden; los del banco, en 3, 4 y 5.
- Los ejercicios de refuerzo de `contenido/ejercicios/<tema>.md` (solo bloques `@ejercicio`, con `tema:`)
  usan directamente la escala de 1 a 6. Ahí van los «muy fuertes» (nivel 6): más difíciles que el examen.
- `src`: solo para preguntas REALES de examen, copiadas fielmente. Ejercicios propios no llevan `src`.
- Siempre 5 alternativas `A)`–`E)` y una sola correcta. `@ans` es la letra.
- En Comunicación / Razonamiento Verbal: `@trad` = análisis paso a paso (incluye por qué fallan las
  otras alternativas); `@fast` = regla o descarte rápido.
- El último paso de `@trad` termina con la respuesta en negrita.

### Lectura compartida (comprensión de textos)

```
@lectura lec-2027-1
titulo: (opcional)
@texto
Texto completo, con párrafos.
```

## 3. Lección (un archivo por tema: `contenido/lecciones/<tema>.md`)

```
@leccion ar-conjuntos
titulo: Teoría de conjuntos
resumen: Una oración: qué aprenderás y por qué importa en el examen.
prerrequisitos: nv-enteros, ar-logica        (ids, opcional)

@examen
Cómo lo pregunta la UNCP: tipos de pregunta que se repiten y cómo reconocerlos.

@teoria Título de la tarjeta 1
Explicación desde cero, con ejemplo mínimo inmediato después de cada definición o fórmula.

@teoria Título de la tarjeta 2
...

@formulas
Resumen de fórmulas / reglas del tema (lista corta, lo que debe memorizar).

@errores
Errores típicos y cómo evitarlos (lista).

@ejemplo De la teoría al ejercicio: título corto
@q
Enunciado del ejemplo resuelto.
@idea
Qué tarjeta de teoría se aplica y por qué.
@trad
Pasos del método tradicional.
@fast
Pasos del método rápido.

@ejercicio
... (ver sección 2; el campo tema se puede omitir dentro de una lección)
```

Las primeras 2 preguntas con `diag: si` en la cabecera del ejercicio se usan en la prueba de diagnóstico
(una de nivel 1 y otra de nivel 2).

## 4. Figuras (`@fig {json}` en una línea)

Las etiquetas de las figuras son texto Unicode, no LaTeX: usa `α β θ φ ° √ ² ³ π ≤ ≥ ∞`.

### geo — figura geométrica / plano cartesiano
```
@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[2,4],"H":[2,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","H","dash"]],"ang":[{"v":"A","a":"B","b":"C","t":"α"},{"v":"H","a":"B","b":"C","right":true}],"len":[["A","B","6"],["C","H","h"]],"fill":[["A","B","C"]]}
```
- `pts`: coordenadas matemáticas (y hacia arriba). Se rotula cada punto con su nombre; los que empiezan
  con `_` son auxiliares y no se rotulan. `lab`: {"P":"P(3; 4)"} cambia el rótulo.
- `seg`: [desde, hasta, estilo?] con estilo `dash`, `bold`, `arrow` o `accent`.
- `fill`: lista de polígonos (listas de puntos) con relleno suave. `shade`: igual, relleno más marcado.
- `circ`: [{"c":"O","r":3}] o {"c":"O","thru":"A"}; admite "dash":true, "fill":true.
- `arc`: [{"c":"O","r":2,"a0":0,"a1":90}] en grados sexagesimales, sentido antihorario.
- `ang`: marca de ángulo en el vértice `v` entre los rayos v→a y v→b (antihorario de a hacia b); `t` es
  el rótulo; `"right":true` dibuja el cuadradito de 90°.
- `tick`: [["A","B",1],["B","C",1]] marcas de segmentos congruentes.
- `len`: [["A","B","6 cm"]] rótulo en el punto medio del segmento.
- `dots`: ["A","B"] dibuja el punto. `txt`: [{"at":[x,y],"t":"S = 24 u²"}] texto libre.
- `axes`: true o {"x":[-2,6],"y":[-2,5],"grid":true,"step":1} dibuja ejes cartesianos.
- `fn`: [{"f":"x*x-4","dom":[-3,3]}] gráfica de función; expresión JavaScript en `x`
  (`abs(x)`, `sqrt(x)`, `sin(x)`, `pow(x,3)`, `PI`). Admite "dash":true.
- `w`: ancho en px (por defecto 320). `cap`: pie de figura.
- `nolab`: `true` oculta todos los rótulos de puntos; una lista (`["A","B"]`) oculta solo esos.

**Física con `geo`.** Estilos extra de `seg` y elementos de circuito:

- `["A","B","force","F"]`: fuerza o vector (flecha roja gruesa); el cuarto valor es el rótulo junto a la punta.
- `["A","B","spring"]`: resorte en zigzag entre A y B.
- `["A","B","ground"]`: piso, pared o techo (línea gruesa con rayitas a la derecha del recorrido A → B;
  un piso se dibuja de izquierda a derecha y una pared izquierda de arriba hacia abajo).
- Bloques: un polígono en `fill`. Poleas: `circ` con `"fill":true`. Ángulos: `ang`. Textos: `txt`.
- `el`: elementos de circuito sobre tramos, `[desde, hasta, tipo, rótulo?]`. Tipos: `w` cable, `R` resistencia,
  `bat` fuente (la placa larga, positiva, queda del lado de `hasta`), `C` condensador, `A` amperímetro,
  `V` voltímetro, `L` foco, `S` interruptor abierto. El símbolo va centrado en el tramo y el resto es cable.
  Usa puntos auxiliares (`_a`, `_b`, …) para los nudos y `dots` para marcarlos.

```
@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,3],"_c":[4,3],"_d":[4,0]},"el":[["_a","_b","bat","12 V"],["_b","_c","R","4 Ω"],["_c","_d","R","2 Ω"],["_d","_a","A"]]}
@fig {"t":"geo","pts":{"_p":[0,0],"_q":[6,0],"_m1":[2,0],"_m2":[3.2,0],"_m3":[3.2,1],"_m4":[2,1],"_c":[2.6,0.5],"_f":[4.4,0.5]},"seg":[["_p","_q","ground"],["_c","_f","force","F"]],"fill":[["_m1","_m2","_m3","_m4"]]}
```

### venn — diagrama de Venn (2 o 3 conjuntos)
```
@fig {"t":"venn","sets":["A","X","G"],"vals":{"A":"276","X":"192","G":"180","AX":"a","AG":"b","XG":"c","AXG":"144","out":"0"},"shade":["AXG"],"U":"U"}
```
Las claves de `vals` son las iniciales de `sets` en orden: solo-A = "A", A∩X sin G = "AX", triple = "AXG".

### numline — recta numérica e intervalos
```
@fig {"t":"numline","min":-4,"max":8,"marks":[{"x":-2,"open":true},{"x":3,"open":false}],"ints":[{"a":-2,"b":3},{"a":5,"b":"inf"}]}
```

### bar, pie, hist, line — gráficos estadísticos
```
@fig {"t":"bar","cats":["Lun","Mar","Mié"],"vals":[5,8,6],"ylabel":"N.º de alumnos"}
@fig {"t":"pie","cats":["Álgebra","Física"],"vals":[30,12],"unit":"%"}
@fig {"t":"hist","bins":[[14,16],[16,18],[18,20]],"vals":[20,8,16],"xlabel":"Edad"}
@fig {"t":"line","xs":["2021","2022","2023"],"ys":[12,18,15],"ylabel":"Ventas"}
```

### seq — sucesión con diferencias
```
@fig {"t":"seq","items":["2","5","10","17","?"],"ops":[["+3","+5","+7","+9"],["+2","+2","+2"]]}
```

### clock — reloj
```
@fig {"t":"clock","h":3,"m":40}
```

### mapa, flujo, tiempo — esquemas para Comunicación y Literatura
```
@fig {"t":"mapa","root":"Sustantivo","kids":[{"t":"Por su extensión","kids":["Común","Propio"]},{"t":"Por su naturaleza","kids":["Concreto","Abstracto"]}]}
@fig {"t":"flujo","items":["Emisor","Mensaje","Receptor"],"notes":["codifica","canal","decodifica"]}
@fig {"t":"tiempo","items":[{"y":"s. VIII a. C.","t":"Homero: Ilíada y Odisea"},{"y":"s. XIV","t":"Dante: Divina comedia"}]}
```

### svg — último recurso
```
@svg
<svg viewBox="0 0 320 200"> ... usa class="ln" (líneas), "fl" (relleno), "tx" (texto), "ac" (acento) ... </svg>
@endsvg
```

## 5. Identificadores de tema

`nv-` nivelación · `ar-` aritmética · `es-` estadística y probabilidad · `al-` álgebra · `ge-` geometría ·
`tr-` trigonometría · `f1-` Física I (mecánica) · `f2-` Física II (ondas, fluidos, calor, electricidad,
magnetismo, óptica y física moderna) · `rm-` razonamiento matemático · `co-` comunicación (lenguaje) ·
`li-` literatura · `rv-` razonamiento verbal. La lista completa está en `contenido/temario.json`.

En Física las unidades van en el SI y en texto normal dentro de la matemática: `$v = 20\ \text{m/s}$`,
`$F = 50\ \text{N}$`, `$g = 10\ \text{m/s}^2$`. Vectores con `\vec{F}`. Notación científica con `\times`:
`$3 \times 10^{8}\ \text{m/s}$`. Coma decimal como en el resto del programa.
