@leccion rm-conteo-figuras
titulo: Conteo de figuras
resumen: Aprenderás a contar segmentos, triángulos, cuadriláteros y cuadrados sin perderte, con la fórmula n(n+1)/2, el método de numerar regiones y la regla de los puntos pares e impares para dibujar de un solo trazo.
prerrequisitos: nv-enteros, rm-sucesiones

@examen
En la UNCP casi todos los años aparecen una o dos preguntas de conteo de figuras. Los modelos que más se repiten son:

- **¿Cuántos triángulos hay en la figura?** (la más frecuente). Un triángulo con líneas que salen de un vértice, o con líneas en dos direcciones.
- **¿Cuántos cuadriláteros hay?** en una cuadrícula o en una figura con rectas cruzadas. A veces con un asterisco: «cuadriláteros que contienen al menos un asterisco».
- **¿Cuántos segmentos hay?** en una recta con varios puntos o en una figura con varios tramos.
- **Trazo sin levantar el lápiz.** Piden en qué vértice empezar, qué figura se puede dibujar de un solo trazo o el menor número de trazos.

Se resuelven con **dos herramientas**: la fórmula $\dfrac{n(n+1)}{2}$ y el **método de numerar regiones**. Cuenta siempre con orden: nunca a ojo.

@teoria Segmentos: la fórmula n(n+1)/2
Si en una recta hay $n$ **espacios** (tramos pequeños) entre los puntos, el número total de segmentos (pequeños, medianos y el grande) es

$$\text{Segmentos} = \frac{n(n+1)}{2}$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[2,0],"C":[4,0],"D":[6,0],"E":[8,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","E"]],"dots":["A","B","C","D","E"],"w":340,"cap":"4 tramos pequeños"}

> **Ejemplo:** la figura tiene 5 puntos y $n = 4$ tramos. Los segmentos son $\dfrac{4\cdot 5}{2} = 10$: 4 de un tramo (AB, BC, CD, DE), 3 de dos tramos (AC, BD, CE), 2 de tres tramos (AD, BE) y 1 de cuatro tramos (AE). Comprobación: $4 + 3 + 2 + 1 = 10$.

> **Truco:** el número de **puntos** es $n + 1$. Si cuentas puntos, también sirve «elige 2 puntos»: con 5 puntos hay $\dfrac{5\cdot 4}{2} = 10$ parejas.

Cuando el enunciado ya trae una lista (por ejemplo 12 segmentos pequeños en total), la misma fórmula sirve al revés: se busca $n$ tal que $\dfrac{n(n+1)}{2}$ sea el total dado.

@teoria Triángulos con rectas desde un vértice
Si desde un vértice salen varias rectas que cortan a la base, **cada triángulo se define por dos rectas** de ese vértice. Si en la base hay $n$ espacios entre puntos, el número de triángulos es de nuevo

$$\text{Triángulos} = \frac{n(n+1)}{2}$$

@fig {"t":"geo","pts":{"A":[4,6],"B":[0,0],"C":[8,0],"D":[2.6,0],"E":[5.4,0]},"seg":[["A","B"],["B","C"],["C","A"],["A","D"],["A","E"]],"w":300,"cap":"3 espacios en la base"}

> **Ejemplo:** la figura tiene base BC con 3 espacios (BD, DE, EC). Los triángulos son $\dfrac{3\cdot 4}{2} = 6$: ABD, ADE, AEC (1 espacio cada uno), ABE, ADC (2 espacios) y ABC (3 espacios).

Si además hay una recta horizontal que cruza las rectas del vértice, **cada piso** se cuenta con la misma fórmula y los pisos se suman. Si el triángulo grande está dividido en 2 pisos con 3 espacios en cada piso, hay $6 + 6 = 12$ triángulos.

> **Ojo:** esta fórmula solo vale cuando todas las rectas parten **del mismo vértice**. Si hay rectas que parten de dos vértices distintos, hay que usar el método de numerar regiones.

@teoria Método de numerar regiones
Es el método general. Se numeran las regiones más pequeñas de la figura, se cuenta cuántas son figuras (triángulos o cuadriláteros) por sí solas y luego **se agrupan regiones vecinas** para formar figuras más grandes. Se buscan combinaciones de 1, 2, 3 regiones, etc., que formen la figura pedida.

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,4],"D":[0,4],"O":[2,2]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C"],["B","D"]],"txt":[{"at":[2,0.7],"t":"1"},{"at":[3.3,2],"t":"2"},{"at":[2,3.3],"t":"3"},{"at":[0.7,2],"t":"4"}],"w":260}

> **Ejemplo:** en el cuadrado con diagonales hay 4 regiones triangulares. Triángulos de 1 región: 1, 2, 3 y 4 (**4 triángulos**). Triángulos de 2 regiones: 1+2, 2+3, 3+4 y 4+1 (**4 triángulos**; son las mitades del cuadrado). Con 3 regiones no se forma ningún triángulo. En total hay $4 + 4 = 8$ triángulos. Cuadriláteros: solo los 4 regiones juntas, o sea 1.

> **Truco:** escribe las combinaciones en orden (1 región, 2 regiones, 3 regiones…) y marca con una palomita solo las que forman la figura. Así no se repite ni se olvida ninguna.

@teoria Cuadrículas: cuadriláteros y cuadrados
En una cuadrícula de $m$ filas y $n$ columnas (cuadraditos iguales) cada rectángulo se determina eligiendo **2 líneas horizontales y 2 verticales** de entre las $m+1$ y $n+1$ que hay. Por eso

$$\text{Cuadriláteros} = \frac{m(m+1)}{2}\cdot\frac{n(n+1)}{2}$$

Para los **cuadrados** se cuentan por tamaños: los de lado 1, los de lado 2, etc.

$$\text{Cuadrados} = m\cdot n + (m-1)(n-1) + (m-2)(n-2) + \cdots \quad(\text{hasta que un factor sea } 0)$$

@fig {"t":"geo","pts":{"_a":[0,0],"_d":[9,0],"_e":[0,3],"_h":[9,3],"_i":[0,6],"_l":[9,6],"_b":[3,0],"_j":[3,6],"_c":[6,0],"_k":[6,6]},"seg":[["_a","_d"],["_e","_h"],["_i","_l"],["_a","_i"],["_b","_j"],["_c","_k"],["_d","_l"]],"w":300,"cap":"2 filas y 3 columnas"}

> **Ejemplo:** en la cuadrícula de 2 filas y 3 columnas: cuadriláteros $\dfrac{2\cdot 3}{2}\cdot\dfrac{3\cdot 4}{2} = 3\cdot 6 = 18$. Cuadrados: de lado 1, $2\cdot 3 = 6$; de lado 2, $1\cdot 2 = 2$. Total $6 + 2 = 8$ cuadrados.

> **Ojo:** «cuadriláteros» incluye a los cuadrados y a los rectángulos que no son cuadrados. «Rectángulos que no son cuadrados» sería $18 - 8 = 10$.

Para una cuadrícula cuadrada $n\times n$, los cuadrados son $1^2 + 2^2 + \cdots + n^2 = \dfrac{n(n+1)(2n+1)}{6}$. Con $n = 4$ da $30$.

@teoria Cuadriláteros que contienen una casilla marcada
Cuando piden los cuadriláteros que contienen un asterisco (una casilla marcada) se cuentan por separado las opciones para cada lado:

$$\text{Cuadriláteros con la casilla} = (\text{líneas superiores posibles})\cdot(\text{inferiores})\cdot(\text{izquierdas})\cdot(\text{derechas})$$

La casilla ocupa un lugar entre dos líneas horizontales y dos verticales. El lado superior del cuadrilátero puede estar en **cualquiera de las líneas desde el borde de arriba hasta la que toca la casilla por arriba**; el inferior, desde la que la toca por abajo hasta el borde de abajo. Igual con izquierda y derecha.

> **Ejemplo:** en una fila de 5 casillas, la marcada es la 2.ª. Entre las 6 líneas verticales (numeradas de 0 a 5), la casilla está entre la 1 y la 2. El lado izquierdo puede ser la línea 0 o la 1 (2 opciones) y el derecho la 2, 3, 4 o 5 (4 opciones). Hay $2\cdot 4 = 8$ segmentos que la contienen. En una cuadrícula se multiplica además por las opciones de arriba y de abajo.

@teoria Trazo sin levantar el lápiz
Dibujar una figura **de un solo trazo** significa recorrer todas sus líneas exactamente una vez, sin levantar el lápiz. Todo depende de cuántos vértices (puntos de unión) son **impares**, es decir, de ellos salen un número impar de líneas.

| Vértices impares | ¿Se puede? | Cómo |
|---|---|---|
| 0 | Sí | Empiezas en **cualquier** vértice y terminas en el mismo |
| 2 | Sí | Empiezas en un vértice impar y terminas en el otro impar |
| 4, 6, 8, … | No | Se necesitan varios trazos |

Número mínimo de trazos cuando hay $2k$ vértices impares ($k \ge 1$):

$$\text{Trazos mínimos} = \frac{\text{vértices impares}}{2}$$

El número mínimo de veces que se levanta el lápiz es una unidad menos que el de trazos.

> **Ejemplo:** un rectángulo con sus dos diagonales tiene los 4 vértices con 3 líneas (impares) y el centro con 4 (par). Hay 4 vértices impares: se necesitan $\dfrac{4}{2} = 2$ trazos y el lápiz se levanta 1 vez.

> **Ojo:** no es cuestión de intentar al azar. Cuenta los vértices impares: si hay más de 2, es **imposible** hacerlo de un solo trazo.

@formulas
- Segmentos en una recta con $n$ tramos: $\dfrac{n(n+1)}{2}$ (con $n + 1$ puntos).
- Triángulos con rectas desde un vértice y $n$ espacios en la base: $\dfrac{n(n+1)}{2}$.
- Cuadrícula $m\times n$: cuadriláteros $= \dfrac{m(m+1)}{2}\cdot\dfrac{n(n+1)}{2}$; cuadrados $= mn + (m-1)(n-1) + \cdots$
- Cuadrícula $n\times n$: cuadrados $= \dfrac{n(n+1)(2n+1)}{6}$.
- Cuadriláteros que contienen una casilla: (opciones arriba)(abajo)(izquierda)(derecha).
- Trazo único: 0 impares (empezar en cualquiera) o 2 impares (empezar en un impar). Con $2k$ impares, $k$ trazos mínimos.

@errores
- Contar solo los segmentos o triángulos «pequeños» y olvidar los formados por varias regiones.
- Contar dos veces la misma figura al recorrer la figura en distintos órdenes.
- Confundir $n$ (tramos) con el número de puntos ($n + 1$) en la fórmula de segmentos.
- Usar $\dfrac{n(n+1)}{2}$ cuando las rectas no salen del mismo vértice.
- En cuadrículas, no contar los cuadrados de lado mayor (2, 3, …).
- Creer que cualquier figura se puede trazar de un solo trazo.
- En «cuadriláteros que contienen un asterisco», contar todos los de la cuadrícula.

@ejemplo De la teoría al ejercicio: segmentos y triángulos con la misma fórmula
@q
Una antena de Huancayo tiene una torre con la forma de la figura: un triángulo ABC con 4 rectas que parten del vértice A hacia la base, que queda dividida en 5 espacios iguales. ¿Cuántos triángulos hay en total?

@fig {"t":"geo","pts":{"A":[5,6],"B":[0,0],"C":[10,0],"P":[2,0],"Q":[4,0],"R":[6,0],"S":[8,0]},"seg":[["A","B"],["B","C"],["C","A"],["A","P"],["A","Q"],["A","R"],["A","S"]],"w":320}
@idea
Todas las rectas salen del mismo vértice A: se aplica la tarjeta **Triángulos con rectas desde un vértice**. El dato clave es el número de espacios en la base: 5.
@trad
Cada triángulo queda determinado por dos de las 6 rectas que salen de A (AB, AP, AQ, AR, AS, AC); equivalente, por dos puntos de la base.

En la base hay 5 espacios, entonces

$$\frac{5\cdot 6}{2} = 15$$

**Respuesta: 15 triángulos.**
@fast
Cuenta por tamaño: 5 triángulos de 1 espacio, 4 de 2 espacios, 3 de 3, 2 de 4 y 1 de 5. Suma: $5 + 4 + 3 + 2 + 1 = 15$.

@ejemplo De la teoría al ejercicio: cuadrículas
@q
Un terreno rectangular de Concepción se divide en 3 filas y 5 columnas de lotes cuadrados iguales. ¿Cuántos lotes rectangulares (de cualquier tamaño) se pueden formar juntando lotes contiguos y cuántos de ellos son cuadrados?
@idea
Es la tarjeta **Cuadrículas: cuadriláteros y cuadrados**: se aplica el producto de dos números triangulares para los rectángulos y la suma por tamaños para los cuadrados.
@trad
Rectángulos (cuadriláteros):

$$\frac{3\cdot 4}{2}\cdot\frac{5\cdot 6}{2} = 6\cdot 15 = 90$$

Cuadrados: de lado 1, $3\cdot 5 = 15$; de lado 2, $2\cdot 4 = 8$; de lado 3, $1\cdot 3 = 3$. Total $15 + 8 + 3 = 26$.

**Respuesta: 90 rectángulos, de los cuales 26 son cuadrados.**
@fast
Para los rectángulos elige 2 líneas horizontales de 4 ($\binom{4}{2} = 6$) y 2 verticales de 6 ($\binom{6}{2} = 15$): $6\cdot 15 = 90$. Para los cuadrados, los lados posibles son 1, 2, 3 y el tamaño $k$ cabe en $(4 - k)(6 - k)$ posiciones: $3\cdot 5,\ 2\cdot 4,\ 1\cdot 3$.

@ejemplo De la teoría al ejercicio: trazos
@q
Una cancha de vóley de la UNCP se dibuja con la figura: un rectángulo dividido por una recta que une los puntos medios de los lados mayores. ¿Se puede dibujar de un solo trazo? En caso afirmativo, ¿desde dónde se puede empezar?

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,4],"D":[0,4],"M":[4,0],"N":[4,4]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["M","N"]],"dots":["M","N"],"w":300}
@idea
Se aplica la tarjeta **Trazo sin levantar el lápiz**: hay que contar cuántas líneas salen de cada vértice y ver cuántos son impares.
@trad
Líneas que salen de cada punto: A: 2 (AB, AD). B: 2. C: 2. D: 2. M: 3 (MA, MB, MN). N: 3 (NC, ND, NM).

Hay exactamente 2 vértices impares: M y N. Entonces **sí se puede** dibujar de un solo trazo, empezando en M y terminando en N (o al revés).

**Respuesta: sí, empezando en M o en N.**
@fast
Cuenta solo los puntos donde se cruzan o se encuentran tres o más líneas: M y N. Como son 2, es posible, y los dos extremos del trazo son justamente esos dos puntos.

@ejercicio
id: rm-conteo-figuras-e01
nivel: 1
diag: si
@q
En un tramo recto de la carretera Huancayo–Jauja hay 6 hitos kilométricos A, B, C, D, E y F, como muestra la figura. ¿Cuántos segmentos distintos se pueden contar?

@fig {"t":"geo","pts":{"A":[0,0],"B":[1.6,0],"C":[3.2,0],"D":[4.8,0],"E":[6.4,0],"F":[8,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","E"],["E","F"]],"dots":["A","B","C","D","E","F"],"w":340}
@opts
A) 10
B) 12
C) 15
D) 21
E) 30
@ans C
@idea
Los puntos están en una sola recta y piden segmentos: se aplica $\dfrac{n(n+1)}{2}$ de la tarjeta **Segmentos: la fórmula n(n+1)/2**, con $n$ = número de tramos pequeños.
@trad
Entre 6 puntos hay $n = 5$ tramos pequeños.

$$\frac{5\cdot 6}{2} = 15$$

Por tamaños: 5 de un tramo, 4 de dos, 3 de tres, 2 de cuatro y 1 de cinco: $5 + 4 + 3 + 2 + 1 = 15$.

**Respuesta: 15 (C).** La alternativa 21 sale de usar 6 puntos como si fueran 6 tramos.
@fast
Elige 2 puntos de los 6 para formar un segmento: $\dfrac{6\cdot 5}{2} = 15$.

@ejercicio
id: rm-conteo-figuras-e02
nivel: 1
@q
En un mosaico cuadrado del patio de la UNCP, formado por $4\times 4$ cuadraditos iguales, ¿cuántos cuadrados de cualquier tamaño se pueden contar?

@fig {"t":"geo","pts":{"_h0a":[0,0],"_h0b":[4,0],"_h1a":[0,1],"_h1b":[4,1],"_h2a":[0,2],"_h2b":[4,2],"_h3a":[0,3],"_h3b":[4,3],"_h4a":[0,4],"_h4b":[4,4],"_v0a":[0,0],"_v0b":[0,4],"_v1a":[1,0],"_v1b":[1,4],"_v2a":[2,0],"_v2b":[2,4],"_v3a":[3,0],"_v3b":[3,4],"_v4a":[4,0],"_v4b":[4,4]},"seg":[["_h0a","_h0b"],["_h1a","_h1b"],["_h2a","_h2b"],["_h3a","_h3b"],["_h4a","_h4b"],["_v0a","_v0b"],["_v1a","_v1b"],["_v2a","_v2b"],["_v3a","_v3b"],["_v4a","_v4b"]],"w":260}
@opts
A) 30
B) 16
C) 20
D) 25
E) 29
@ans A
@idea
Se cuentan los cuadrados **por tamaños** (tarjeta **Cuadrículas: cuadriláteros y cuadrados**): primero los de lado 1, luego los de lado 2, 3 y 4.
@trad
Lado 1: $4\cdot 4 = 16$. Lado 2: $3\cdot 3 = 9$. Lado 3: $2\cdot 2 = 4$. Lado 4: $1\cdot 1 = 1$.

$$16 + 9 + 4 + 1 = 30$$

**Respuesta: 30 (A).** La alternativa 16 cuenta solo los cuadraditos y 25 sale de sumar solo $16 + 9$.
@fast
Para una cuadrícula $n\times n$: $\dfrac{n(n+1)(2n+1)}{6} = \dfrac{4\cdot 5\cdot 9}{6} = 30$.

@ejercicio
id: rm-conteo-figuras-e03
nivel: 2
@q
La figura muestra el marco de un tijeral de un coliseo: un triángulo ABC con dos rectas desde A hasta la base y una cuerda horizontal MN que cruza a las rectas. ¿Cuántos triángulos hay en la figura?

@fig {"t":"geo","pts":{"A":[4,6],"B":[0,0],"C":[8,0],"D":[3,0],"E":[5,0],"M":[2,3],"N":[6,3]},"seg":[["A","B"],["B","C"],["C","A"],["A","D"],["A","E"],["M","N"]],"w":320}
@opts
A) 9
B) 10
C) 8
D) 6
E) 12
@ans E
@idea
Todas las rectas parten del vértice A, así que se usa $\dfrac{n(n+1)}{2}$ **por pisos**: un piso entre A y MN y otro entre A y BC (tarjeta **Triángulos con rectas desde un vértice**).
@trad
Las rectas que parten de A son AB, AD, AE y AC, y cortan a la base BC en 3 espacios (BD, DE, EC).

Triángulos con base en BC: $\dfrac{3\cdot 4}{2} = 6$.

La cuerda MN también cruza las 4 rectas y deja 3 espacios, entonces los triángulos con base en MN (la punta de arriba) son $\dfrac{3\cdot 4}{2} = 6$.

Total: $6 + 6 = 12$.

**Respuesta: 12 (E).** Fuera de A no se forma ningún triángulo: MN y BC son paralelas.
@fast
«Piso» por cada recta que atraviesa todas las líneas desde A: 2 pisos (MN y BC). Cada piso da 6 triángulos con 3 espacios: $2\cdot 6 = 12$.

@ejercicio
id: rm-conteo-figuras-e04
nivel: 2
diag: si
@q
Un cartel de bienvenida de Huancayo está dividido en 3 filas y 4 columnas de casillas rectangulares iguales, como muestra la figura. ¿Cuántos cuadriláteros de cualquier tamaño se pueden contar?

@fig {"t":"geo","pts":{"_h0a":[0,0],"_h0b":[4,0],"_h1a":[0,1],"_h1b":[4,1],"_h2a":[0,2],"_h2b":[4,2],"_h3a":[0,3],"_h3b":[4,3],"_v0a":[0,0],"_v0b":[0,3],"_v1a":[1,0],"_v1b":[1,3],"_v2a":[2,0],"_v2b":[2,3],"_v3a":[3,0],"_v3b":[3,3],"_v4a":[4,0],"_v4b":[4,3]},"seg":[["_h0a","_h0b"],["_h1a","_h1b"],["_h2a","_h2b"],["_h3a","_h3b"],["_v0a","_v0b"],["_v1a","_v1b"],["_v2a","_v2b"],["_v3a","_v3b"],["_v4a","_v4b"]],"w":260}
@opts
A) 72
B) 60
C) 36
D) 20
E) 12
@ans B
@idea
Cada cuadrilátero se forma eligiendo 2 líneas horizontales y 2 verticales: se aplica la fórmula de la tarjeta **Cuadrículas: cuadriláteros y cuadrados** con $m = 3$ y $n = 4$.
@trad
Filas: $\dfrac{3\cdot 4}{2} = 6$ formas de elegir el alto. Columnas: $\dfrac{4\cdot 5}{2} = 10$ formas de elegir el ancho.

$$6\cdot 10 = 60$$

**Respuesta: 60 (B).** La alternativa 20 es solo el número de cuadrados ($12 + 6 + 2$) y 12 es el de casillas.
@fast
Las 4 líneas horizontales dan $\binom{4}{2} = 6$ parejas y las 5 verticales dan $\binom{5}{2} = 10$. Producto: $60$.

@ejercicio
id: rm-conteo-figuras-e05
nivel: 2
@q
Un artesano de Huancayo quiere dibujar la figura sin levantar el lápiz ni repetir ninguna línea, pero no lo logra de un solo trazo. ¿Cuántos trazos (sin levantar el lápiz en cada uno) necesita como mínimo?

@fig {"t":"geo","pts":{"_r0a":[0,0],"_r0b":[9,0],"_r3a":[0,3],"_r3b":[9,3],"_r6a":[0,6],"_r6b":[9,6],"_c0a":[0,0],"_c0b":[0,6],"_c3a":[3,0],"_c3b":[3,6],"_c6a":[6,0],"_c6b":[6,6],"_c9a":[9,0],"_c9b":[9,6]},"seg":[["_r0a","_r0b"],["_r3a","_r3b"],["_r6a","_r6b"],["_c0a","_c0b"],["_c3a","_c3b"],["_c6a","_c6b"],["_c9a","_c9b"]],"w":300}
@opts
A) 2
B) 4
C) 6
D) 3
E) 1
@ans D
@idea
Se cuentan los vértices impares (de donde salen 3 o 5 líneas) y se aplica trazos mínimos $= \dfrac{\text{impares}}{2}$ de la tarjeta **Trazo sin levantar el lápiz**.
@trad
Cuenta las líneas en cada punto de unión:

- Las 4 esquinas: 2 líneas (par).
- Los 4 puntos de las líneas superior e inferior que no son esquinas: 3 líneas (impar).
- Los 2 puntos a los costados que no son esquinas: 3 líneas (impar).
- Los 2 puntos del centro: 4 líneas (par).

Vértices impares: $4 + 2 = 6$.

$$\frac{6}{2} = 3$$

**Respuesta: 3 trazos (D).** La alternativa 6 es el número de vértices impares sin dividir entre 2.
@fast
Solo importan los vértices impares: los de los bordes que no son esquinas. En el rectángulo largo de 3 columnas hay 2 arriba, 2 abajo y 1 a cada lado: $2 + 2 + 1 + 1 = 6$. Trazos $= 6 \div 2 = 3$.

@ejercicio
id: rm-conteo-figuras-e06
nivel: 2
@q
En el triángulo ABC se traza AD hasta la base y BE hasta el lado AC, que se cortan en el interior. ¿Cuántos triángulos hay en la figura?

@fig {"t":"geo","pts":{"B":[0,0],"A":[2,6],"C":[8,0],"D":[5,0],"E":[5,3]},"seg":[["B","A"],["A","C"],["B","C"],["A","D"],["B","E"]],"w":320}
@opts
A) 6
B) 7
C) 8
D) 9
E) 10
@ans C
@idea
Las rectas parten de dos vértices distintos (A y B), por lo que no vale la fórmula $\frac{n(n+1)}{2}$ directa: se usa el **método de numerar regiones**.
@trad
Las rectas AD y BE se cortan en un punto P y dividen al triángulo en 4 regiones. Numera: 1 = triángulo ABP, 2 = triángulo AEP, 3 = triángulo BPD, 4 = cuadrilátero PDCE.

Triángulos de 1 región: 1, 2 y 3 (la región 4 no es triángulo). Son 3.

Triángulos de 2 regiones: 1+2 (ABE), 1+3 (ABD), 2+4 (ADC) y 3+4 (BEC). Son 4.

Triángulos de 3 regiones: ninguno.

Triángulos de 4 regiones: ABC. Es 1.

Total: $3 + 4 + 1 = 8$.

**Respuesta: 8 (C).**
@fast
Cuenta por lados: el triángulo grande (1); con vértice A y con vértice B se forman ABD, ADC, ABE, BEC (4); y los 3 pequeños ABP, AEP, BPD. Total $1 + 4 + 3 = 8$.

@ejercicio
id: rm-conteo-figuras-e07
nivel: 3
@q
En la cuadrícula de 4 filas y 5 columnas de la figura, ¿cuántos cuadriláteros (de cualquier tamaño) contienen la casilla marcada con ★?

@fig {"t":"geo","pts":{"_h0a":[0,0],"_h0b":[5,0],"_h1a":[0,1],"_h1b":[5,1],"_h2a":[0,2],"_h2b":[5,2],"_h3a":[0,3],"_h3b":[5,3],"_h4a":[0,4],"_h4b":[5,4],"_v0a":[0,0],"_v0b":[0,4],"_v1a":[1,0],"_v1b":[1,4],"_v2a":[2,0],"_v2b":[2,4],"_v3a":[3,0],"_v3b":[3,4],"_v4a":[4,0],"_v4b":[4,4],"_v5a":[5,0],"_v5b":[5,4]},"seg":[["_h0a","_h0b"],["_h1a","_h1b"],["_h2a","_h2b"],["_h3a","_h3b"],["_h4a","_h4b"],["_v0a","_v0b"],["_v1a","_v1b"],["_v2a","_v2b"],["_v3a","_v3b"],["_v4a","_v4b"],["_v5a","_v5b"]],"w":260,"txt":[{"at":[2.5,2.5],"t":"★"}]}
@opts
A) 54
B) 60
C) 36
D) 45
E) 150
@ans A
@idea
Se aplica la tarjeta **Cuadriláteros que contienen una casilla marcada**: el cuadrilátero queda determinado por su lado superior, inferior, izquierdo y derecho, y cada uno tiene pocas opciones.
@trad
La casilla está en la 2.ª fila (desde arriba) y en la 3.ª columna (desde la izquierda).

Líneas horizontales numeradas de 0 a 4 (de arriba abajo): la casilla está entre la 1 y la 2. Lado superior: 0 o 1 (2 opciones). Lado inferior: 2, 3 o 4 (3 opciones).

Líneas verticales numeradas de 0 a 5 (de izquierda a derecha): la casilla está entre la 2 y la 3. Lado izquierdo: 0, 1 o 2 (3 opciones). Lado derecho: 3, 4 o 5 (3 opciones).

$$2\cdot 3\cdot 3\cdot 3 = 54$$

**Respuesta: 54 (A).** La alternativa 150 es el total de cuadriláteros de toda la cuadrícula ($10\cdot 15$), no solo los que contienen la ★.
@fast
Cuenta las posiciones posibles de la casilla: arriba hay 2 filas (contando la suya) y abajo 3, a la izquierda 3 columnas y a la derecha 3. Producto: $2\cdot 3\cdot 3\cdot 3 = 54$.

@ejercicio
id: rm-conteo-figuras-e08
nivel: 3
@q
En el triángulo ABC se trazan 2 rectas desde A hasta la base BC y 2 rectas desde B hasta el lado AC, como muestra la figura. ¿Cuántos triángulos hay en total?

@fig {"t":"geo","pts":{"B":[0,0],"A":[3,6],"C":[9,0],"P":[3,0],"Q":[6,0],"R":[5,4],"S":[7,2]},"seg":[["B","A"],["A","C"],["B","C"],["A","P"],["A","Q"],["B","R"],["B","S"]],"w":340}
@opts
A) 21
B) 24
C) 25
D) 30
E) 27
@ans E
@idea
Hay rectas desde dos vértices (A y B). Se cuentan por separado los triángulos con vértice A, los que tienen vértice B y se restan los que tienen **ambos** vértices (tarjetas **Triángulos con rectas desde un vértice** y **Método de numerar regiones**).
@trad
Desde A salen 4 rectas (AB, AP, AQ, AC). Desde B salen 4 rectas (BA, BR, BS, BC).

**Triángulos con vértice A.** Cada uno se forma con 2 de las 4 rectas de A y una recta que las corte. La tercera recta puede ser BC, BR o BS, y cada una corta a las 4 rectas de A en 4 puntos: $\dfrac{4\cdot 3}{2} = 6$ triángulos por cada una. Total: $3\cdot 6 = 18$.

**Triángulos con vértice B.** Igual: la tercera recta puede ser AC, AP o AQ y cada una da 6. Total: $3\cdot 6 = 18$.

**Triángulos con vértice A y vértice B a la vez** (los contamos dos veces): ABC, ABP, ABQ, ABR, ABS y los 4 triángulos ABX con X el cruce de una recta de A con una recta de B. Son $1 + 2 + 2 + 4 = 9$.

Todo triángulo de la figura tiene a A o a B como vértice, así que ya están todos contados.

$$18 + 18 - 9 = 27$$

**Respuesta: 27 (E).**
@fast
Con 7 rectas (AB, AC, BC y 4 cevianas) se arman $\binom{7}{3} = 35$ ternas. Hay que descartar las ternas concurrentes: las que pasan por A ($\binom{4}{3} = 4$) y las que pasan por B ($\binom{4}{3} = 4$). Resultado: $35 - 4 - 4 = 27$.
