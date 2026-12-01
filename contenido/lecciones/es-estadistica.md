@leccion es-estadistica
titulo: Estadística: tablas, gráficos y medidas
resumen: Aprenderás a leer tablas de frecuencias y gráficos, y a calcular media, mediana y moda. Es el tema de Matemática que más se repite en el examen de la UNCP.
prerrequisitos: nv-fracciones, nv-proporcion

@examen
En casi todos los exámenes de la UNCP hay entre una y tres preguntas de estadística. Se repiten cuatro modelos:

- **Tabla de frecuencias incompleta.** Te dan algunos valores de $f_i$, $h_i$ o $F_i$ y debes completar la tabla para hallar la media, la mediana o un dato faltante.
- **Gráfico circular.** Mezclan porcentajes con ángulos y piden pasar de uno a otro o contar personas.
- **Gráfico de barras o de líneas.** Hay que leer los datos y decidir si varias proposiciones son verdaderas (V) o falsas (F).
- **Media, mediana y moda** de una lista corta de datos, a veces con un dato desconocido.

Casi nunca piden fórmulas raras: piden **leer bien** y **operar ordenado**. Por eso este tema da puntos seguros.

@teoria Población, muestra y variable
La **población** es todo el grupo que quieres estudiar (por ejemplo, todos los postulantes a la UNCP). La **muestra** es una parte de esa población que realmente observas (por ejemplo, 80 postulantes encuestados).

La **variable** es la característica que mides en cada persona u objeto:

| Tipo de variable | Qué responde | Ejemplos |
|---|---|---|
| Cualitativa | Una cualidad, una palabra | carrera, color, distrito |
| Cuantitativa discreta | Un número que se **cuenta** | número de hermanos, goles |
| Cuantitativa continua | Un número que se **mide** | estatura, peso, edad exacta |

> **Ejemplo:** «número de cursos aprobados» es cuantitativa discreta (se cuenta: 0, 1, 2…). «Tiempo que tardas en llegar a la academia» es cuantitativa continua (se mide).

@teoria La tabla de frecuencias
Una tabla de frecuencias ordena los datos y dice cuántas veces aparece cada valor.

- **Frecuencia absoluta** $f_i$: cuántas veces aparece el dato.
- **Frecuencia absoluta acumulada** $F_i$: la suma de las $f_i$ desde el inicio hasta esa fila.
- **Frecuencia relativa** $h_i = \dfrac{f_i}{n}$: qué parte del total representa. Multiplicada por 100 es el porcentaje.
- **Frecuencia relativa acumulada** $H_i$: la suma de las $h_i$ hasta esa fila.

Aquí $n$ es el total de datos. Mira cómo se llena con las edades de 20 alumnos:

| Edad $x_i$ | $f_i$ | $F_i$ | $h_i$ | $H_i$ |
|---|---|---|---|---|
| 16 | 4 | 4 | 0,20 | 0,20 |
| 17 | 10 | 14 | 0,50 | 0,70 |
| 18 | 6 | 20 | 0,30 | 1,00 |
| Total | 20 | | 1,00 | |

Tres propiedades que resuelven casi todas las tablas incompletas:

$$\sum f_i = n \qquad\qquad \sum h_i = 1 \qquad\qquad f_i = h_i \cdot n$$

> **Truco:** la última $F_i$ siempre vale $n$ y la última $H_i$ siempre vale 1. Si en el examen te dan una frecuencia acumulada, resta la anterior para recuperar la frecuencia simple: $f_i = F_i - F_{i-1}$.

@teoria Datos agrupados en intervalos
Cuando hay muchos valores distintos (edades, pesos, notas), se agrupan en **intervalos de clase**. El intervalo $[14;\ 16\rangle$ incluye al 14 pero no al 16.

- **Ancho de clase** $w$: límite superior menos límite inferior. En $[14;\ 16\rangle$ es $16 - 14 = 2$.
- **Marca de clase** $x_i$: el punto medio del intervalo. Es el número que representa a todo el intervalo.

$$x_i = \frac{L_{\text{inf}} + L_{\text{sup}}}{2}$$

> **Ejemplo:** la marca de clase de $[14;\ 16\rangle$ es $\dfrac{14 + 16}{2} = 15$.

El **histograma** es el gráfico de barras pegadas de una tabla con intervalos: la base de cada barra es el intervalo y la altura es su frecuencia.

@fig {"t":"hist","bins":[[14,16],[16,18],[18,20],[20,22]],"vals":[6,10,8,4],"xlabel":"Edad (años)","ylabel":"N.º de alumnos"}

@teoria Media, mediana y moda
Son las tres **medidas de tendencia central**: un solo número que resume a todos los datos.

**Media o promedio** ($\bar{x}$): suma todos los datos y divide entre la cantidad de datos.

$$\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}$$

**Mediana** (Me): el dato que queda al centro cuando ==ordenas== los datos de menor a mayor. Si la cantidad de datos es par, es el promedio de los dos centrales.

**Moda** (Mo): el dato que más se repite. Puede haber una, dos (bimodal) o ninguna.

> **Ejemplo:** para 4, 7, 7, 9, 13 la media es $\dfrac{4+7+7+9+13}{5} = \dfrac{40}{5} = 8$; la mediana es 7 (el del centro) y la moda es 7 (el que se repite).

> **Ojo:** para la mediana primero se ordena. Es el error más común del tema.

@teoria Media con tabla de frecuencias
Si los datos vienen en tabla, no los sumes uno por uno: multiplica cada valor (o cada marca de clase) por su frecuencia.

$$\bar{x} = \frac{\sum x_i \cdot f_i}{n}$$

Como $h_i = \dfrac{f_i}{n}$, la misma fórmula se puede escribir con frecuencias relativas, y así ni siquiera necesitas las $f_i$:

$$\bar{x} = \sum x_i \cdot h_i$$

> **Ejemplo:** con la tabla de edades anterior, $\bar{x} = 16(0{,}20) + 17(0{,}50) + 18(0{,}30) = 3{,}2 + 8{,}5 + 5{,}4 = 17{,}1$ años.

@teoria Mediana y moda con intervalos
Para datos agrupados se ubica primero la clase y luego se aplica la fórmula.

**Mediana.** La clase mediana es la primera cuya $F_i$ alcanza o supera a $\dfrac{n}{2}$.

$$\text{Me} = L_i + w \cdot \frac{\dfrac{n}{2} - F_{i-1}}{f_i}$$

**Moda.** La clase modal es la de mayor $f_i$. Con $d_1 = f_i - f_{i-1}$ y $d_2 = f_i - f_{i+1}$:

$$\text{Mo} = L_i + w \cdot \frac{d_1}{d_1 + d_2}$$

En ambas, $L_i$ es el límite inferior de la clase elegida, $w$ su ancho, $F_{i-1}$ la acumulada de la clase anterior, y $f_{i-1}$, $f_{i+1}$ las frecuencias de las clases vecinas.

@teoria Gráficos: barras, líneas y circular
- **Barras:** la altura de cada barra es la frecuencia (o la cantidad) de esa categoría.
- **Líneas:** igual que el de barras, pero muestra cómo cambia algo con el tiempo.
- **Circular (torta):** el círculo completo es el 100 % y mide 360°. Cada sector es proporcional a su frecuencia.

La relación que usarás siempre en el gráfico circular:

$$\text{ángulo} = h_i \cdot 360^\circ \qquad\Longleftrightarrow\qquad 1\,\% = 3{,}6^\circ$$

@fig {"t":"pie","cats":["Álgebra","Aritmética","Geometría","Física"],"vals":[40,30,20,10],"unit":"%"}

> **Ejemplo:** el sector de Geometría (20 %) mide $20 \times 3{,}6^\circ = 72^\circ$. Al revés: un sector de $90^\circ$ es $\dfrac{90}{360} = 25\,\%$ del total.

@formulas
- $\sum f_i = n$, $\quad \sum h_i = 1$, $\quad h_i = \dfrac{f_i}{n}$, $\quad f_i = F_i - F_{i-1}$
- Marca de clase: $x_i = \dfrac{L_{\text{inf}} + L_{\text{sup}}}{2}$
- Media: $\bar{x} = \dfrac{\sum x_i f_i}{n} = \sum x_i h_i$
- Mediana (intervalos): $\text{Me} = L_i + w \cdot \dfrac{\frac{n}{2} - F_{i-1}}{f_i}$
- Moda (intervalos): $\text{Mo} = L_i + w \cdot \dfrac{d_1}{d_1 + d_2}$
- Gráfico circular: $1\,\% = 3{,}6^\circ$; $\quad$ ángulo $= h_i \cdot 360^\circ$
- Suma de datos $= \bar{x} \cdot n$ (sirve para hallar un dato que falta)

@errores
- Calcular la mediana sin ordenar los datos.
- Usar los límites del intervalo en lugar de la **marca de clase** al hallar la media.
- Confundir $f_i$ (simple) con $F_i$ (acumulada). Si la columna siempre crece y termina en $n$, es acumulada.
- En el gráfico circular, sumar porcentajes con grados. Primero pasa todo a la misma unidad.
- Dividir entre el número de filas de la tabla y no entre $n$ (el total de datos).

@ejemplo Media, mediana y moda de una lista
@q
Las notas de 8 estudiantes en un simulacro fueron: 16, 11, 14, 20, 16, 13, 14, 16. Halla la media, la mediana y la moda.
@idea
Se aplica la tarjeta **Media, mediana y moda**. Son datos sueltos (no hay tabla), así que se trabaja directo con la lista. La palabra clave es *ordenar* antes de buscar la mediana.
@trad
**Media.** Suma los 8 datos: $16+11+14+20+16+13+14+16 = 120$. Divide entre 8:

$$\bar{x} = \frac{120}{8} = 15$$

**Mediana.** Ordena de menor a mayor: 11, 13, 14, **14, 16**, 16, 16, 20. Como hay 8 datos (par), se promedian los dos centrales, el 4.º y el 5.º:

$$\text{Me} = \frac{14 + 16}{2} = 15$$

**Moda.** El dato que más se repite es 16 (aparece 3 veces). Entonces $\text{Mo} = 16$.

**Respuesta: media 15, mediana 15 y moda 16.**
@fast
Para la media, supón un promedio «a ojo», por ejemplo 15, y suma solo las diferencias de cada dato con 15:

$$(+1) + (-4) + (-1) + (+5) + (+1) + (-2) + (-1) + (+1) = 0$$

Como las diferencias suman 0, la media es exactamente 15. Si hubieran sumado $+8$, la media sería $15 + \dfrac{8}{8} = 16$. Con números grandes este truco ahorra mucho tiempo.

@ejemplo Tabla con intervalos incompleta
@q
La tabla muestra las edades de 50 participantes de un taller. Calcula la edad media.

| Edad | $f_i$ | $h_i$ |
|---|---|---|
| $[10;\ 14\rangle$ | | 0,20 |
| $[14;\ 18\rangle$ | 15 | |
| $[18;\ 22\rangle$ | | 0,40 |
| $[22;\ 26\rangle$ | | |
@idea
Es el modelo «tabla incompleta» de la UNCP. Se usan dos tarjetas: **La tabla de frecuencias** (para completar con $\sum h_i = 1$ y $h_i = f_i / n$) y **Media con tabla de frecuencias** (con las marcas de clase).
@trad
Completa las frecuencias relativas. La segunda fila tiene $f_2 = 15$, entonces $h_2 = \dfrac{15}{50} = 0{,}30$.

Como todas las $h_i$ suman 1, la que falta es $h_4 = 1 - (0{,}20 + 0{,}30 + 0{,}40) = 0{,}10$.

Halla las marcas de clase (punto medio de cada intervalo): $x_1 = 12$, $x_2 = 16$, $x_3 = 20$, $x_4 = 24$.

Multiplica cada marca por su frecuencia relativa y suma:

$$\bar{x} = 12(0{,}20) + 16(0{,}30) + 20(0{,}40) + 24(0{,}10) = 2{,}4 + 4{,}8 + 8 + 2{,}4 = 17{,}6$$

**Respuesta: la edad media es 17,6 años.**
@fast
Cambio de variable: toma como origen la marca $16$ y mide en «saltos» del ancho de clase ($w = 4$). Las marcas 12, 16, 20, 24 se vuelven $-1,\ 0,\ 1,\ 2$.

$$\bar{d} = (-1)(0{,}2) + 0(0{,}3) + 1(0{,}4) + 2(0{,}1) = 0{,}4$$

Regresa a la escala original: $\bar{x} = 16 + 4(0{,}4) = 17{,}6$. Solo multiplicaste números de una cifra.

@ejemplo Gráfico circular con porcentajes y ángulos
@q
En una encuesta a 200 postulantes sobre su curso preferido se obtuvo: Aritmética 25 %, Álgebra 30 %, el sector de Geometría mide 72°, el de Trigonometría mide 43,2° y el resto prefiere Física. Indica el valor de verdad de las proposiciones:

I. El sector de Aritmética mide 90°.

II. Álgebra y Física juntas reúnen al 43 % de los encuestados.

III. Trigonometría y Geometría juntas reúnen al 30 %.
@idea
Se aplica la tarjeta **Gráficos: barras, líneas y circular**. El enunciado mezcla porcentajes y grados a propósito: lo primero es pasar todo a porcentaje con $1\,\% = 3{,}6^\circ$.
@trad
Convierte los ángulos a porcentaje dividiendo entre 3,6. Geometría: $\dfrac{72}{3{,}6} = 20\,\%$. Trigonometría: $\dfrac{43{,}2}{3{,}6} = 12\,\%$.

Halla Física con lo que falta para 100 %: $100 - (25 + 30 + 20 + 12) = 13\,\%$.

Evalúa I: Aritmética es 25 %, y $25 \times 3{,}6^\circ = 90^\circ$. **Verdadera.**

Evalúa II: Álgebra + Física $= 30 + 13 = 43\,\%$. **Verdadera.**

Evalúa III: Trigonometría + Geometría $= 12 + 20 = 32\,\%$, no 30 %. **Falsa.**

**Respuesta: VVF.**
@fast
Memoriza los sectores «amigos»: $90^\circ = 25\,\%$, $72^\circ = 20\,\%$, $36^\circ = 10\,\%$, $18^\circ = 5\,\%$. Entonces $43{,}2^\circ = 36^\circ + 7{,}2^\circ = 10\,\% + 2\,\% = 12\,\%$ sin dividir. El dato «200 postulantes» no se usa: las tres proposiciones hablan de porcentajes y ángulos.

@ejercicio
id: es-estadistica-e01
nivel: 1
diag: si
@q
Halla la mediana de los datos: 8, 3, 5, 10, 8, 5, 7, 8.
@opts
A) 7
B) 7,5
C) 8
D) 6,75
E) 6,5
@ans B
@idea
Mediana de datos sueltos: se **ordenan** y se toma el centro. Como son 8 datos (cantidad par), se promedian los dos centrales.
@pista
Antes de buscar el centro, escribe los datos de menor a mayor.
@trad
Ordena los datos: 3, 5, 5, **7, 8**, 8, 8, 10.

Hay 8 datos, así que los centrales son el 4.º y el 5.º: 7 y 8.

$$\text{Me} = \frac{7 + 8}{2} = 7{,}5$$

**Respuesta: 7,5 (B).** Cuidado con las trampas: 8 es la moda y 6,75 es la media.

@ejercicio
id: es-estadistica-e02
nivel: 1
@q
El promedio de cinco números es 12. Si cuatro de ellos son 10, 15, 9 y 14, ¿cuál es el quinto número?
@opts
A) 10
B) 11
C) 12
D) 13
E) 14
@ans C
@idea
Se usa la propiedad **suma de datos = media × cantidad**. Cuando falta un dato y conoces el promedio, primero halla la suma total.
@trad
La suma de los cinco números es $12 \times 5 = 60$.

Los cuatro conocidos suman $10 + 15 + 9 + 14 = 48$.

El quinto es lo que falta: $60 - 48 = 12$.

**Respuesta: 12 (C).**
@fast
Compara cada dato con el promedio 12: $-2,\ +3,\ -3,\ +2$. Esas diferencias ya suman 0, así que el quinto número no debe mover nada: es exactamente 12.

@ejercicio
id: es-estadistica-e03
nivel: 2
diag: si
@q
Se preguntó a 40 familias cuántos hijos tienen y se obtuvo la tabla. Calcula el número medio de hijos por familia.

| N.º de hijos | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| N.º de familias | 5 | 12 | $a$ | 8 | 3 |
@opts
A) 1,5
B) 1,6
C) 1,8
D) 2
E) 2,1
@ans C
@idea
Tabla incompleta: primero se halla el dato que falta con $\sum f_i = n$ y luego la media con $\bar{x} = \dfrac{\sum x_i f_i}{n}$.
@pista
Todas las familias suman 40. ¿Cuánto vale $a$?
@trad
Las frecuencias suman 40: $5 + 12 + a + 8 + 3 = 40$, entonces $a = 12$.

Multiplica cada valor por su frecuencia: $0(5) + 1(12) + 2(12) + 3(8) + 4(3) = 0 + 12 + 24 + 24 + 12 = 72$.

Divide entre el total de familias:

$$\bar{x} = \frac{72}{40} = 1{,}8$$

**Respuesta: 1,8 hijos por familia (C).**

@ejercicio
id: es-estadistica-e04
nivel: 2
@q
En un gráfico circular, el sector que corresponde a los estudiantes que prefieren Biología mide 54° y representa a 30 estudiantes. ¿Cuántos estudiantes fueron encuestados en total?
@opts
A) 200
B) 180
C) 150
D) 240
E) 300
@ans A
@idea
Gráfico circular: el ángulo es proporcional a la cantidad de personas, y el círculo completo (360°) es el total.
@trad
Plantea la proporción entre grados y estudiantes:

$$\frac{54^\circ}{30} = \frac{360^\circ}{T}$$

Despeja el total: $T = \dfrac{360 \times 30}{54} = \dfrac{10\,800}{54} = 200$.

**Respuesta: 200 estudiantes (A).**
@fast
Pasa el ángulo a porcentaje: $54 \div 3{,}6 = 15\,\%$. Si 30 estudiantes son el 15 %, el 5 % son 10 y el 100 % son 200.

@ejercicio
id: es-estadistica-e05
nivel: 2
@q
Calcula la media de la siguiente distribución:

| Intervalo | $f_i$ |
|---|---|
| $[0;\ 10\rangle$ | 4 |
| $[10;\ 20\rangle$ | 6 |
| $[20;\ 30\rangle$ | 10 |
@opts
A) 15
B) 16
C) 17
D) 18
E) 20
@ans D
@idea
Datos agrupados: cada intervalo se reemplaza por su **marca de clase** y se aplica $\bar{x} = \dfrac{\sum x_i f_i}{n}$.
@trad
Marcas de clase: $x_1 = 5$, $x_2 = 15$, $x_3 = 25$.

Total de datos: $n = 4 + 6 + 10 = 20$.

Suma de productos: $5(4) + 15(6) + 25(10) = 20 + 90 + 250 = 360$.

$$\bar{x} = \frac{360}{20} = 18$$

**Respuesta: 18 (D).**
@fast
Toma como origen la marca 15 y mide en saltos de 10: las marcas son $-1,\ 0,\ 1$. La suma de saltos es $(-1)(4) + 0(6) + 1(10) = 6$, y $\dfrac{6}{20} = 0{,}3$ salto. Media $= 15 + 10(0{,}3) = 18$.

@ejercicio
id: es-estadistica-e06
nivel: 2
@q
El gráfico muestra las ventas mensuales de una librería de Huancayo, en miles de soles. Indica el valor de verdad de las proposiciones:

@fig {"t":"bar","cats":["Ene","Feb","Mar","Abr","May"],"vals":[40,50,30,60,70],"ylabel":"Ventas (miles de S/)"}

I. El promedio mensual de ventas es 50 mil soles.

II. Las ventas de febrero superan en 25 % a las de enero.

III. De marzo a abril las ventas aumentaron en 50 %.
@opts
A) VVV
B) VFV
C) VVF
D) FVF
E) FVV
@ans C
@idea
Lectura de gráfico de barras con proposiciones V/F. Cada proposición se verifica por separado; para el aumento porcentual se divide el aumento entre el valor **inicial**.
@trad
I. Promedio: $\dfrac{40 + 50 + 30 + 60 + 70}{5} = \dfrac{250}{5} = 50$. **Verdadera.**

II. De enero (40) a febrero (50) el aumento es 10. Respecto de enero: $\dfrac{10}{40} = 25\,\%$. **Verdadera.**

III. De marzo (30) a abril (60) el aumento es 30. Respecto de marzo: $\dfrac{30}{30} = 100\,\%$, no 50 %. **Falsa.**

**Respuesta: VVF (C).**
@fast
En las preguntas V/F descarta alternativas apenas tengas una proposición segura. Si I es V, quedan A, B y C. III es claramente falsa (el valor se duplicó: eso es +100 %), y la única de esas tres que termina en F es C. No hizo falta revisar II.

@ejercicio
id: es-estadistica-e07
nivel: 3
@q
Las edades de 40 trabajadores están en la tabla. Calcula la mediana.

| Edad | $f_i$ |
|---|---|
| $[20;\ 30\rangle$ | 6 |
| $[30;\ 40\rangle$ | 10 |
| $[40;\ 50\rangle$ | 16 |
| $[50;\ 60\rangle$ | 8 |
@opts
A) 41,25
B) 42,5
C) 43,75
D) 45
E) 40
@ans B
@idea
Mediana con intervalos: se ubica la clase donde la frecuencia acumulada alcanza $\dfrac{n}{2}$ y se aplica $\text{Me} = L_i + w \cdot \dfrac{\frac{n}{2} - F_{i-1}}{f_i}$.
@pista
Calcula las frecuencias acumuladas: ¿en qué intervalo cae el trabajador número 20?
@trad
La mitad de los datos es $\dfrac{n}{2} = \dfrac{40}{2} = 20$.

Frecuencias acumuladas: $F_1 = 6$, $F_2 = 16$, $F_3 = 32$, $F_4 = 40$. La primera que alcanza 20 es $F_3$: la clase mediana es $[40;\ 50\rangle$.

Datos de la fórmula: $L_i = 40$, $w = 10$, $F_{i-1} = 16$, $f_i = 16$.

$$\text{Me} = 40 + 10 \cdot \frac{20 - 16}{16} = 40 + 10 \cdot \frac{4}{16} = 40 + 2{,}5 = 42{,}5$$

**Respuesta: 42,5 años (B).**
@fast
Piensa en personas en fila: hasta los 40 años ya pasaron 16 y necesitas llegar a la número 20. Faltan 4 de las 16 personas del intervalo siguiente, es decir, la cuarta parte del intervalo: $\dfrac{1}{4}$ de 10 años son 2,5. Mediana $= 40 + 2{,}5 = 42{,}5$.

@ejercicio
id: es-estadistica-e08
nivel: 3
@q
En la tabla, $H_i$ es la frecuencia relativa acumulada de las notas de un grupo de estudiantes. Calcula la nota promedio.

| Nota $x_i$ | 10 | 12 | 14 | 16 |
|---|---|---|---|---|
| $H_i$ | 0,10 | 0,35 | 0,75 | 1,00 |
@opts
A) 12,8
B) 13
C) 13,2
D) 13,4
E) 13,6
@ans E
@idea
La tabla da frecuencias **acumuladas**: primero se recuperan las simples restando, $h_i = H_i - H_{i-1}$, y después se usa $\bar{x} = \sum x_i h_i$.
@trad
Recupera las frecuencias relativas simples: $h_1 = 0{,}10$; $h_2 = 0{,}35 - 0{,}10 = 0{,}25$; $h_3 = 0{,}75 - 0{,}35 = 0{,}40$; $h_4 = 1 - 0{,}75 = 0{,}25$.

Comprueba que suman 1: $0{,}10 + 0{,}25 + 0{,}40 + 0{,}25 = 1$.

Calcula la media:

$$\bar{x} = 10(0{,}10) + 12(0{,}25) + 14(0{,}40) + 16(0{,}25) = 1 + 3 + 5{,}6 + 4 = 13{,}6$$

**Respuesta: 13,6 (E).**
@fast
Toma origen en 14 y saltos de 2: las notas son $-2,\ -1,\ 0,\ 1$. Media de saltos: $(-2)(0{,}10) + (-1)(0{,}25) + 0 + 1(0{,}25) = -0{,}2$. Nota media $= 14 + 2(-0{,}2) = 13{,}6$.
