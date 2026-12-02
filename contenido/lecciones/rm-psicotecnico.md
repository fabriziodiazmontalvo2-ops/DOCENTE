@leccion rm-psicotecnico
titulo: Psicotécnico y razonamiento abstracto
resumen: Aprenderás a resolver series y analogías gráficas, diferencia gráfica, desarrollos del cubo, vistas de sólidos, test de dominó y sistemas de engranajes y poleas, con una regla clara para cada modelo.
prerrequisitos: nv-enteros, rm-sucesiones

@examen
El temario de la UNCP incluye el **psicotécnico y razonamiento abstracto**: preguntas con figuras donde no hay que saber fórmulas, sino **encontrar la regla**. Los modelos que se repiten son:

- **Analogías y series gráficas:** una figura cambia paso a paso (giros, reflejos, elementos que aparecen o desaparecen) y piden la que sigue.
- **Diferencia gráfica:** cinco figuras; cuatro cumplen una regla y una no. Hay que decir cuál.
- **Analogías numéricas en figuras:** números alrededor o dentro de figuras iguales; una operación fija da el número que falta.
- **Envolvimientos geométricos:** un desarrollo plano que se dobla para formar un cubo; piden las caras opuestas o si el desarrollo sirve.
- **Vistas de sólidos:** dadas las vistas frontal, lateral o superior, piden contar cubitos (visibles u ocultos).
- **Test de dominó:** fichas con puntos; piden contar, sumar o continuar una secuencia. En la UNCP ya salió invertir fichas para cambiar una suma.
- **Engranajes y poleas:** ruedas conectadas; piden el sentido de giro o el número de vueltas.

Aquí **no se adivina**: se anota la regla de cada característica por separado y se verifica con todas las figuras dadas.

@teoria Analogías y series gráficas
Una figura cambia según una **regla**. Los cambios más comunes son:

| Tipo de cambio | Cómo se describe |
|---|---|
| Giro | ángulo y sentido: $90^\circ$ horario, $45^\circ$ antihorario... |
| Reflexión (espejo) | respecto de una recta vertical u horizontal |
| Traslación | el elemento salta de una casilla o esquina a la siguiente |
| Adición o sustracción | aparece o desaparece un elemento en cada paso |
| Alternancia | el color o el estado cambia cada dos figuras |

El método: **separa la figura en características** (posición del punto, orientación del segmento, cantidad, color), halla la regla de cada una y su **periodo** (cada cuántas figuras se repite). Luego combina las reglas.

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[2,0],"_p2":[2,2],"_p3":[0,2],"_p4":[0.25,1],"_p5":[1.75,1],"_p6":[3.2,0],"_p7":[5.2,0],"_p8":[5.2,2],"_p9":[3.2,2],"_p10":[3.67,0.47],"_p11":[4.73,1.53],"_p12":[6.4,0],"_p13":[8.4,0],"_p14":[8.4,2],"_p15":[6.4,2],"_p16":[7.4,0.25],"_p17":[7.4,1.75],"_p18":[9.6,0],"_p19":[11.6,0],"_p20":[11.6,2],"_p21":[9.6,2],"_p22":[11.13,0.47],"_p23":[10.07,1.53]},"seg":[["_p0","_p1"],["_p1","_p2"],["_p2","_p3"],["_p3","_p0"],["_p4","_p5","bold"],["_p6","_p7"],["_p7","_p8"],["_p8","_p9"],["_p9","_p6"],["_p10","_p11","bold"],["_p12","_p13"],["_p13","_p14"],["_p14","_p15"],["_p15","_p12"],["_p16","_p17","bold"],["_p18","_p19"],["_p19","_p20"],["_p20","_p21"],["_p21","_p18"],["_p22","_p23","bold"]],"txt":[{"at":[1,-0.45],"t":"1"},{"at":[4.2,-0.45],"t":"2"},{"at":[7.4,-0.45],"t":"3"},{"at":[10.6,-0.45],"t":"4"}],"w":420}

> **Ejemplo:** el segmento gira $45^\circ$ en sentido antihorario en cada figura. Como medio giro ($180^\circ$) devuelve la misma posición del segmento, la figura se repite cada $\dfrac{180}{45} = 4$ pasos. La figura 5 es igual a la 1 y la 6 es igual a la 2.

> **Truco:** para la figura número $n$ muy lejana, divide $n$ entre el periodo y mira el **residuo**. Si el residuo es 0, es la última figura del periodo. Si hay dos reglas con periodos distintos, usa el MCM de los periodos.

**Analogía gráfica** («A es a B como C es a ?»): halla qué cambio lleva de A a B y aplícalo a C. Revisa cada característica por separado.

@teoria Diferencia gráfica y analogías numéricas
**Figura que no guarda relación.** Entre cinco figuras, cuatro comparten una propiedad y una no. Revisa por turnos las posibles propiedades:

- número de lados o de vértices;
- número de elementos interiores (puntos, rayas);
- ejes de simetría;
- número de trazos (si se puede dibujar sin levantar el lápiz, ver Conteo de figuras);
- relación entre dos cantidades de la misma figura (por ejemplo, puntos = lados $- 2$).

> **Ejemplo:** cuatro figuras cumplen «el número de puntos es 2 menos que el número de lados»: triángulo con 1 punto, cuadrado con 2, pentágono con 3, hexágono con 4. Un cuadrado con 3 puntos no lo cumple y es la figura distinta.

**Analogías numéricas en figuras.** Los números de cada figura se combinan con **la misma operación** para dar el número central (o el que falta). Prueba suma, resta, producto, cociente o una combinación, y comprueba la misma regla en **todas** las figuras dadas antes de usarla en la que falta.

> **Ejemplo:** en dos figuras los números $(3,\,4,\,2)$ dan $10$ y $(5,\,2,\,4)$ dan $6$. La regla «primero por segundo menos tercero» funciona en ambas: $3\cdot4-2=10$ y $5\cdot2-4=6$. «Sumar los tres» no funciona (da 9).

@teoria Envolvimientos: desarrollo del cubo
Un **desarrollo** es la figura plana que, al doblarse, forma el cubo: 6 cuadrados unidos por sus lados. Hay **11 desarrollos distintos**. Para que doble bien no puede haber dos cuadrados que caigan sobre la misma cara.

La clave es saber qué caras quedan **opuestas**:

- En una **fila de 3 o de 4 cuadrados**, los cuadrados separados por **uno** son opuestos (1.º y 3.º, 2.º y 4.º).
- En un desarrollo «1-4-1» (una fila de 4 con un cuadrado suelto a **cada lado** de la fila), los dos cuadrados sueltos son opuestos entre sí: son la tapa y el fondo, estén donde estén.
- En la escalera de 2-2-2, los cuadrados a **distancia 3 siguiendo el camino** son opuestos.

La **cruz** de 6 cuadrados (una fila de 4 con un cuadrado arriba y otro abajo):

@fig {"t":"geo","pts":{"_p0":[1,-1],"_p1":[2,-1],"_p2":[2,0],"_p3":[1,0],"_p4":[0,-2],"_p5":[1,-2],"_p6":[1,-1],"_p7":[0,-1],"_p8":[1,-2],"_p9":[2,-2],"_p10":[2,-1],"_p11":[1,-1],"_p12":[2,-2],"_p13":[3,-2],"_p14":[3,-1],"_p15":[2,-1],"_p16":[3,-2],"_p17":[4,-2],"_p18":[4,-1],"_p19":[3,-1],"_p20":[1,-3],"_p21":[2,-3],"_p22":[2,-2],"_p23":[1,-2]},"seg":[["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p0","bold"],["_p4","_p5","bold"],["_p5","_p6","bold"],["_p6","_p7","bold"],["_p7","_p4","bold"],["_p8","_p9","bold"],["_p9","_p10","bold"],["_p10","_p11","bold"],["_p11","_p8","bold"],["_p12","_p13","bold"],["_p13","_p14","bold"],["_p14","_p15","bold"],["_p15","_p12","bold"],["_p16","_p17","bold"],["_p17","_p18","bold"],["_p18","_p19","bold"],["_p19","_p16","bold"],["_p20","_p21","bold"],["_p21","_p22","bold"],["_p22","_p23","bold"],["_p23","_p20","bold"]],"txt":[{"at":[1.5,-0.5],"t":"A"},{"at":[0.5,-1.5],"t":"B"},{"at":[1.5,-1.5],"t":"C"},{"at":[2.5,-1.5],"t":"D"},{"at":[3.5,-1.5],"t":"E"},{"at":[1.5,-2.5],"t":"F"}],"w":240}

Aquí las parejas opuestas son A–F, B–D y C–E. La **escalera**:

@fig {"t":"geo","pts":{"_p0":[0,-1],"_p1":[1,-1],"_p2":[1,0],"_p3":[0,0],"_p4":[1,-1],"_p5":[2,-1],"_p6":[2,0],"_p7":[1,0],"_p8":[1,-2],"_p9":[2,-2],"_p10":[2,-1],"_p11":[1,-1],"_p12":[2,-2],"_p13":[3,-2],"_p14":[3,-1],"_p15":[2,-1],"_p16":[2,-3],"_p17":[3,-3],"_p18":[3,-2],"_p19":[2,-2],"_p20":[3,-3],"_p21":[4,-3],"_p22":[4,-2],"_p23":[3,-2]},"seg":[["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p0","bold"],["_p4","_p5","bold"],["_p5","_p6","bold"],["_p6","_p7","bold"],["_p7","_p4","bold"],["_p8","_p9","bold"],["_p9","_p10","bold"],["_p10","_p11","bold"],["_p11","_p8","bold"],["_p12","_p13","bold"],["_p13","_p14","bold"],["_p14","_p15","bold"],["_p15","_p12","bold"],["_p16","_p17","bold"],["_p17","_p18","bold"],["_p18","_p19","bold"],["_p19","_p16","bold"],["_p20","_p21","bold"],["_p21","_p22","bold"],["_p22","_p23","bold"],["_p23","_p20","bold"]],"txt":[{"at":[0.5,-0.5],"t":"A"},{"at":[1.5,-0.5],"t":"B"},{"at":[1.5,-1.5],"t":"C"},{"at":[2.5,-1.5],"t":"D"},{"at":[2.5,-2.5],"t":"E"},{"at":[3.5,-2.5],"t":"F"}],"w":240}

Aquí las parejas opuestas son A–D, B–E y C–F.

> **Ejemplo:** en un dado común las caras opuestas suman 7. Si en el desarrollo en cruz anterior A es 1, entonces F es 6; si B es 2, D es 5 y C–E son 3 y 4.

> **Ojo:** una fila de 4 cuadrados con **dos** cuadrados al mismo lado **no** forma cubo (los dos caerían sobre la misma cara). Un bloque de $2\times 2$ cuadrados tampoco. Si dudas, imagina que doblas la fila de 4 como un cinturón: las dos caras que faltan son la tapa y el fondo, **una a cada lado**.

@teoria Vistas de sólidos y cubitos
Un sólido de cubitos se describe con su **vista superior** (la altura de cada columna) y sus vistas **frontal** y **lateral** (la altura máxima por columna o por fila, vista de frente o de costado).

Sea este sólido sobre una base de $3\times 3$ casillas (el número es la altura en cubitos; las filas van de adelante hacia atrás):

| | Col. 1 | Col. 2 | Col. 3 |
|---|---|---|---|
| Fila 1 | 2 | 1 | 3 |
| Fila 2 | 1 | 2 | 1 |
| Fila 3 | 1 | 1 | 1 |

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[1,0],"_p2":[1,1],"_p3":[0,1],"_p4":[0,1],"_p5":[1,1],"_p6":[1,2],"_p7":[0,2],"_p8":[1,0],"_p9":[2,0],"_p10":[2,1],"_p11":[1,1],"_p12":[1,1],"_p13":[2,1],"_p14":[2,2],"_p15":[1,2],"_p16":[2,0],"_p17":[3,0],"_p18":[3,1],"_p19":[2,1],"_p20":[2,1],"_p21":[3,1],"_p22":[3,2],"_p23":[2,2],"_p24":[2,2],"_p25":[3,2],"_p26":[3,3],"_p27":[2,3],"_p28":[4.4,0],"_p29":[5.4,0],"_p30":[5.4,1],"_p31":[4.4,1],"_p32":[4.4,1],"_p33":[5.4,1],"_p34":[5.4,2],"_p35":[4.4,2],"_p36":[4.4,2],"_p37":[5.4,2],"_p38":[5.4,3],"_p39":[4.4,3],"_p40":[5.4,0],"_p41":[6.4,0],"_p42":[6.4,1],"_p43":[5.4,1],"_p44":[5.4,1],"_p45":[6.4,1],"_p46":[6.4,2],"_p47":[5.4,2],"_p48":[6.4,0],"_p49":[7.4,0],"_p50":[7.4,1],"_p51":[6.4,1]},"seg":[["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p0","bold"],["_p4","_p5","bold"],["_p5","_p6","bold"],["_p6","_p7","bold"],["_p7","_p4","bold"],["_p8","_p9","bold"],["_p9","_p10","bold"],["_p10","_p11","bold"],["_p11","_p8","bold"],["_p12","_p13","bold"],["_p13","_p14","bold"],["_p14","_p15","bold"],["_p15","_p12","bold"],["_p16","_p17","bold"],["_p17","_p18","bold"],["_p18","_p19","bold"],["_p19","_p16","bold"],["_p20","_p21","bold"],["_p21","_p22","bold"],["_p22","_p23","bold"],["_p23","_p20","bold"],["_p24","_p25","bold"],["_p25","_p26","bold"],["_p26","_p27","bold"],["_p27","_p24","bold"],["_p28","_p29","bold"],["_p29","_p30","bold"],["_p30","_p31","bold"],["_p31","_p28","bold"],["_p32","_p33","bold"],["_p33","_p34","bold"],["_p34","_p35","bold"],["_p35","_p32","bold"],["_p36","_p37","bold"],["_p37","_p38","bold"],["_p38","_p39","bold"],["_p39","_p36","bold"],["_p40","_p41","bold"],["_p41","_p42","bold"],["_p42","_p43","bold"],["_p43","_p40","bold"],["_p44","_p45","bold"],["_p45","_p46","bold"],["_p46","_p47","bold"],["_p47","_p44","bold"],["_p48","_p49","bold"],["_p49","_p50","bold"],["_p50","_p51","bold"],["_p51","_p48","bold"]],"txt":[{"at":[1.5,-0.6],"t":"Vista frontal"},{"at":[5.9,-0.6],"t":"Vista lateral"}],"w":360}

- **Vista frontal:** el máximo de cada **columna**: 2, 2, 3.
- **Vista lateral:** el máximo de cada **fila**: 3, 2, 1.
- **Total de cubitos:** se suman las alturas: $2+1+3+1+2+1+1+1+1 = 13$.
- **Cubitos que no se ven desde arriba:** el total menos el número de columnas con cubitos: $13 - 9 = 4$.

Dadas **solo** la vista frontal (alturas $c_j$) y la lateral (alturas $r_i$), el número **máximo** de cubitos se obtiene llenando cada casilla hasta el menor de los dos topes:

$$\text{máximo} = \sum_{i,j} \min(c_j,\, r_i)$$

> **Ejemplo:** con las vistas anteriores, el máximo es $\min(2,3)+\min(2,3)+\min(3,3) + \min(2,2)+\min(2,2)+\min(3,2)+\min(2,1)+\min(2,1)+\min(3,1) = 2+2+3+2+2+2+1+1+1 = 16$. El mínimo es 8 (se comprueba probando todos los casos).

**Cubo grande pintado.** Un cubo de arista $n$ (formado por $n^3$ cubitos) se pinta por fuera y se separa en cubitos. Según las caras pintadas:

| Caras pintadas | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| Cubitos | 8 | $12(n-2)$ | $6(n-2)^2$ | $(n-2)^3$ |

Los de 0 caras son los cubitos **ocultos** del interior.

> **Ejemplo:** para $n = 4$: $8 + 24 + 24 + 8 = 64 = 4^3$.

@teoria Test de dominó
El dominó doble seis tiene **28 fichas**: todas las parejas de números de 0 a 6, incluidas las dobles (0-0, 1-1, …, 6-6). Datos que conviene saber:

- Cada número aparece en **7 fichas** (con los otros seis y consigo mismo) y se ve **8 veces** en total (la doble lo muestra dos veces).
- Los puntos de todo el juego suman $21 \cdot 8 = 168$ ($0+1+\cdots+6 = 21$).
- Número de fichas por suma de sus puntos:

| Suma | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Fichas | 1 | 1 | 2 | 2 | 3 | 3 | 4 | 3 | 3 | 2 | 2 | 1 | 1 |

> **Ejemplo:** las fichas con suma 6 son 0-6, 1-5, 2-4 y 3-3: son 4.

**Invertir una ficha** (girarla $180^\circ$) intercambia sus dos mitades: el **total de puntos** de las fichas no cambia, solo cambia cuántos hay arriba y cuántos abajo.

**Cadenas.** Dos fichas se unen si los números que se tocan son iguales.

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[2,0],"_p2":[2,1],"_p3":[0,1],"_p4":[1,0],"_p5":[1,1],"_p6":[2,0],"_p7":[4,0],"_p8":[4,1],"_p9":[2,1],"_p10":[3,0],"_p11":[3,1],"_p12":[4,0],"_p13":[6,0],"_p14":[6,1],"_p15":[4,1],"_p16":[5,0],"_p17":[5,1]},"seg":[["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p0","bold"],["_p4","_p5"],["_p6","_p7","bold"],["_p7","_p8","bold"],["_p8","_p9","bold"],["_p9","_p6","bold"],["_p10","_p11"],["_p12","_p13","bold"],["_p13","_p14","bold"],["_p14","_p15","bold"],["_p15","_p12","bold"],["_p16","_p17"]],"txt":[{"at":[0.5,0.5],"t":"2"},{"at":[1.5,0.5],"t":"5"},{"at":[2.5,0.5],"t":"5"},{"at":[3.5,0.5],"t":"3"},{"at":[4.5,0.5],"t":"3"},{"at":[5.5,0.5],"t":"3"}],"w":300}

Si cada **número es un punto** y cada **ficha es una línea** que une dos números (la doble es un lazo), una cadena es un trazo sin levantar el lápiz (tarjeta «Trazo sin levantar el lápiz» de Conteo de figuras). Un número es **impar** si aparece un número impar de veces (contando 2 por cada doble) en las fichas que se usan.

- Si todos los números son pares, **todas** las fichas forman una sola cadena **cerrada**.
- Si hay $2k$ números impares, se necesitan al menos $k$ cadenas.

> **Ejemplo:** con las 28 fichas, cada número aparece 8 veces (par): todas las fichas forman una cadena cerrada. Si se quitan dos fichas que no comparten números, por ejemplo 0-1 y 2-3, los cuatro números 0, 1, 2 y 3 quedan impares: se necesitan $\dfrac{4}{2} = 2$ cadenas.

@teoria Engranajes y poleas
**Sentido de giro.**

| Conexión | Sentido de la 2.ª rueda |
|---|---|
| Engranajes en **contacto** | contrario |
| Ruedas en el **mismo eje** | el mismo |
| Poleas con faja **abierta** | el mismo |
| Poleas con faja **cruzada** | contrario |

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[2.5,0],"_p2":[4.75,0]},"seg":[],"circ":[{"c":"_p0","r":1.5},{"c":"_p1","r":1},{"c":"_p2","r":1.25}],"txt":[{"at":[0,0],"t":"A ↻"},{"at":[2.5,0],"t":"B ↺"},{"at":[4.75,0],"t":"C ↻"}],"w":330,"cap":"Engranajes en contacto: giran en sentidos opuestos"}

En una fila de $n$ engranajes en contacto el sentido **alterna**: el 1.º y el último giran en el mismo sentido si $n$ es **impar**, y en sentidos contrarios si $n$ es **par**.

**Vueltas.** En el punto de contacto (o en la faja) la rapidez es igual. Por eso el número de vueltas es **inversamente proporcional** al número de dientes (engranajes) o al radio (poleas):

$$N_A \cdot n_A = N_B \cdot n_B \qquad\qquad r_A\, n_A = r_B\, n_B$$

Aquí $N$ es el número de dientes, $r$ el radio y $n$ las vueltas. La rueda más pequeña da **más vueltas**.

> **Ejemplo:** un engranaje de 40 dientes engrana con otro de 10 dientes. Por cada vuelta del grande, el pequeño da $\dfrac{40}{10} = 4$ vueltas y en sentido contrario.

Dos ruedas en el **mismo eje** dan **las mismas vueltas** (y en el mismo sentido), aunque sean de distinto tamaño. En un sistema largo, se **multiplican** las razones eslabón por eslabón:

$$n_{\text{final}} = n_{\text{inicial}} \cdot \frac{N_1}{N_2}\cdot\frac{N_3}{N_4}\cdots$$

@formulas
- Serie gráfica: separa características, halla el periodo de cada una; figura $n$: residuo de $n$ entre el periodo.
- Desarrollo del cubo: en una fila, los separados por uno son opuestos; en cruz, A–F, B–D, C–E; en escalera, a distancia 3.
- Máximo de cubitos con dos vistas: $\sum \min(c_j,r_i)$.
- Cubo $n\times n\times n$ pintado: 3 caras: 8; 2 caras: $12(n-2)$; 1 cara: $6(n-2)^2$; 0 caras: $(n-2)^3$.
- Dominó doble 6: 28 fichas, 7 por número, 168 puntos; con $2k$ números impares, $k$ cadenas.
- Sentido: contacto y faja cruzada invierten; mismo eje y faja abierta conservan. Vueltas: $N_A n_A = N_B n_B$.

@errores
- Mirar solo una característica de la figura y no comprobar las demás.
- En una serie, contar mal el **periodo** o usar el número de figura sin el residuo.
- En el desarrollo del cubo, creer que las caras **vecinas en el papel** son vecinas en el cubo (la tapa puede quedar lejos).
- En vistas, sumar las alturas de las vistas frontal y lateral en lugar de buscar la altura de cada casilla.
- En cubos pintados, olvidar que las aristas tienen $n-2$ cubitos (no $n$) y que cada esquina pertenece a 3 aristas.
- En dominó, contar 27 o 29 fichas, o contar la doble solo una vez en los puntos de un número.
- En engranajes, creer que más dientes significa más vueltas (es al revés), o que dos ruedas en el mismo eje giran en sentidos contrarios.

@ejemplo De la teoría al ejercicio: serie con giro
@q
En cada figura de la serie hay un segmento dentro de un cuadrado. En la figura 1 es horizontal y en cada figura siguiente gira $45^\circ$ en sentido antihorario. ¿Cómo es el segmento en la figura 7?

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[2,0],"_p2":[2,2],"_p3":[0,2],"_p4":[0.25,1],"_p5":[1.75,1],"_p6":[3.2,0],"_p7":[5.2,0],"_p8":[5.2,2],"_p9":[3.2,2],"_p10":[3.67,0.47],"_p11":[4.73,1.53],"_p12":[6.4,0],"_p13":[8.4,0],"_p14":[8.4,2],"_p15":[6.4,2],"_p16":[7.4,0.25],"_p17":[7.4,1.75],"_p18":[9.6,0],"_p19":[11.6,0],"_p20":[11.6,2],"_p21":[9.6,2],"_p22":[11.13,0.47],"_p23":[10.07,1.53]},"seg":[["_p0","_p1"],["_p1","_p2"],["_p2","_p3"],["_p3","_p0"],["_p4","_p5","bold"],["_p6","_p7"],["_p7","_p8"],["_p8","_p9"],["_p9","_p6"],["_p10","_p11","bold"],["_p12","_p13"],["_p13","_p14"],["_p14","_p15"],["_p15","_p12"],["_p16","_p17","bold"],["_p18","_p19"],["_p19","_p20"],["_p20","_p21"],["_p21","_p18"],["_p22","_p23","bold"]],"txt":[{"at":[1,-0.45],"t":"1"},{"at":[4.2,-0.45],"t":"2"},{"at":[7.4,-0.45],"t":"3"},{"at":[10.6,-0.45],"t":"4"}],"w":420}
@idea
Es la tarjeta **Analogías y series gráficas**: una sola característica (la orientación del segmento) y un giro constante. Hay que hallar el periodo y usar el residuo.
@trad
De la figura 1 a la 7 hay 6 giros de $45^\circ$: $6 \cdot 45^\circ = 270^\circ$.

Un segmento vuelve a verse igual cada $180^\circ$, así que $270^\circ - 180^\circ = 90^\circ$: el segmento queda **vertical**.

**Respuesta: vertical.**
@fast
Periodo $= \dfrac{180}{45} = 4$ figuras. La figura 7 es como la $7 - 4 = 3$: la 3.ª está girada $90^\circ$ (vertical).

@ejemplo De la teoría al ejercicio: cubo pintado
@q
Un cubo de madera de $4\times 4\times 4$ cubitos se pinta de rojo por fuera y se separa en cubitos. ¿Cuántos cubitos tienen exactamente dos caras pintadas?
@idea
Es la tarjeta **Vistas de sólidos y cubitos**, parte «cubo grande pintado». Los cubitos con dos caras pintadas están **en las aristas**, sin contar las esquinas.
@trad
El cubo tiene 12 aristas. En cada arista hay 4 cubitos; los 2 de los extremos son esquinas (3 caras pintadas). Quedan $4 - 2 = 2$ cubitos por arista.

$$12 \cdot 2 = 24$$

**Respuesta: 24 cubitos.**
@fast
$12(n-2) = 12\cdot 2 = 24$.

@ejemplo De la teoría al ejercicio: vueltas de un engranaje
@q
Un engranaje A de 30 dientes engrana con otro B de 12 dientes. Si A da 20 vueltas en sentido horario, ¿cuántas vueltas da B y en qué sentido?
@idea
Es la tarjeta **Engranajes y poleas**: engranajes en contacto giran en sentido contrario y el número de dientes por vueltas es constante.
@trad
Se cumple $N_A\, n_A = N_B\, n_B$:

$$30 \cdot 20 = 12\cdot n_B \;\Rightarrow\; n_B = \frac{600}{12} = 50$$

Por estar en contacto, B gira en sentido contrario a A, es decir, **antihorario**.

**Respuesta: 50 vueltas en sentido antihorario.**
@fast
La razón es $\dfrac{30}{12} = 2{,}5$: B da 2,5 vueltas por cada una de A. $20\cdot 2{,}5 = 50$.

@ejercicio
id: rm-psicotecnico-e01
tema: rm-psicotecnico
nivel: 1
diag: si
@q
Cuatro engranajes A, B, C y D están en fila, cada uno en contacto con el siguiente. Si A gira en sentido horario, ¿cuáles giran en sentido antihorario?

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[2,0],"_p2":[4,0],"_p3":[6,0]},"seg":[],"circ":[{"c":"_p0","r":1},{"c":"_p1","r":1},{"c":"_p2","r":1},{"c":"_p3","r":1}],"txt":[{"at":[0,0],"t":"A ↻"},{"at":[2,0],"t":"B"},{"at":[4,0],"t":"C"},{"at":[6,0],"t":"D"}],"w":330}
@opts
A) Solo B
B) Solo D
C) A y C
D) B y D
E) B, C y D
@ans D
@idea
Es la tarjeta **Engranajes y poleas**: dos engranajes en contacto giran en sentido contrario, así que el sentido **alterna** a lo largo de la fila.
@pista
Si A es horario, B es lo contrario; C es lo contrario de B.
@trad
A: horario. B toca a A, entonces es antihorario. C toca a B, entonces es horario. D toca a C, entonces es antihorario.

Giran en sentido antihorario B y D.

**Respuesta: B y D (D).**
@fast
En la fila los lugares pares (2.º y 4.º) giran al revés que el 1.º: B y D.

@ejercicio
id: rm-psicotecnico-e02
tema: rm-psicotecnico
nivel: 1
@q
En un juego de dominó doble seis (28 fichas), ¿cuántas fichas tienen una suma de puntos exactamente igual a 6 (sumando las dos mitades)?
@opts
A) 3
B) 4
C) 5
D) 6
E) 7
@ans B
@idea
Es la tarjeta **Test de dominó**: la ficha es una pareja $(a,b)$ con $0\le a\le b\le 6$ y cada pareja se cuenta **una sola vez** (la ficha 1-5 y la 5-1 son la misma).
@pista
Escribe las parejas empezando por 0-6.
@trad
Parejas con $a + b = 6$ y $a \le b$: 0-6, 1-5, 2-4 y 3-3.

Son 4 fichas. (Las parejas 6-0, 5-1 y 4-2 son las mismas fichas dadas vueltas.)

**Respuesta: 4 (B).**
@fast
Mira la tabla de la tarjeta: para suma 6 hay 4 fichas.

@ejercicio
id: rm-psicotecnico-e03
tema: rm-psicotecnico
nivel: 2
@q
Un sólido está hecho con cubitos iguales sobre una base de $3\times 3$ casillas. Su vista frontal muestra columnas de 3, 1 y 2 cubitos y su vista lateral muestra filas de 2, 3 y 1 cubitos (alturas máximas, de izquierda a derecha y de adelante hacia atrás). ¿Cuál es el máximo número de cubitos que puede tener el sólido?

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[1,0],"_p2":[1,1],"_p3":[0,1],"_p4":[0,1],"_p5":[1,1],"_p6":[1,2],"_p7":[0,2],"_p8":[0,2],"_p9":[1,2],"_p10":[1,3],"_p11":[0,3],"_p12":[1,0],"_p13":[2,0],"_p14":[2,1],"_p15":[1,1],"_p16":[2,0],"_p17":[3,0],"_p18":[3,1],"_p19":[2,1],"_p20":[2,1],"_p21":[3,1],"_p22":[3,2],"_p23":[2,2],"_p24":[4.4,0],"_p25":[5.4,0],"_p26":[5.4,1],"_p27":[4.4,1],"_p28":[4.4,1],"_p29":[5.4,1],"_p30":[5.4,2],"_p31":[4.4,2],"_p32":[5.4,0],"_p33":[6.4,0],"_p34":[6.4,1],"_p35":[5.4,1],"_p36":[5.4,1],"_p37":[6.4,1],"_p38":[6.4,2],"_p39":[5.4,2],"_p40":[5.4,2],"_p41":[6.4,2],"_p42":[6.4,3],"_p43":[5.4,3],"_p44":[6.4,0],"_p45":[7.4,0],"_p46":[7.4,1],"_p47":[6.4,1]},"seg":[["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p0","bold"],["_p4","_p5","bold"],["_p5","_p6","bold"],["_p6","_p7","bold"],["_p7","_p4","bold"],["_p8","_p9","bold"],["_p9","_p10","bold"],["_p10","_p11","bold"],["_p11","_p8","bold"],["_p12","_p13","bold"],["_p13","_p14","bold"],["_p14","_p15","bold"],["_p15","_p12","bold"],["_p16","_p17","bold"],["_p17","_p18","bold"],["_p18","_p19","bold"],["_p19","_p16","bold"],["_p20","_p21","bold"],["_p21","_p22","bold"],["_p22","_p23","bold"],["_p23","_p20","bold"],["_p24","_p25","bold"],["_p25","_p26","bold"],["_p26","_p27","bold"],["_p27","_p24","bold"],["_p28","_p29","bold"],["_p29","_p30","bold"],["_p30","_p31","bold"],["_p31","_p28","bold"],["_p32","_p33","bold"],["_p33","_p34","bold"],["_p34","_p35","bold"],["_p35","_p32","bold"],["_p36","_p37","bold"],["_p37","_p38","bold"],["_p38","_p39","bold"],["_p39","_p36","bold"],["_p40","_p41","bold"],["_p41","_p42","bold"],["_p42","_p43","bold"],["_p43","_p40","bold"],["_p44","_p45","bold"],["_p45","_p46","bold"],["_p46","_p47","bold"],["_p47","_p44","bold"]],"txt":[{"at":[1.5,-0.6],"t":"Vista frontal"},{"at":[5.9,-0.6],"t":"Vista lateral"}],"w":360}
@opts
A) 14
B) 16
C) 18
D) 11
E) 6
@ans A
@idea
Es la tarjeta **Vistas de sólidos y cubitos**, caso «máximo con dos vistas»: cada casilla puede llegar hasta el menor entre el tope de su columna y el tope de su fila.
@pista
Para cada casilla toma el menor de los dos números que la limitan.
@trad
Columnas: 3, 1, 2. Filas: 2, 3, 1. En cada casilla se coloca el menor de los dos topes.

| | Col. de 3 | Col. de 1 | Col. de 2 |
|---|---|---|---|
| Fila de 2 | 2 | 1 | 2 |
| Fila de 3 | 3 | 1 | 2 |
| Fila de 1 | 1 | 1 | 1 |

Las filas suman $5$, $6$ y $3$. Total: $5 + 6 + 3 = 14$.

Se comprobó que ese sólido tiene las dos vistas dadas y que ninguno puede tener más cubitos.

**Respuesta: 14 (A).**
@fast
Suma de filas: $(2+1+2) + (3+1+2) + (1+1+1) = 14$. El error típico es sumar $3+1+2 = 6$ (el mínimo) o multiplicar $3\cdot 3\cdot 2$.

@ejercicio
id: rm-psicotecnico-e04
tema: rm-psicotecnico
nivel: 2
diag: si
@q
El desarrollo de la figura se dobla para formar un cubo. ¿Cuáles de las siguientes parejas de caras son **opuestas**?

@fig {"t":"geo","pts":{"_p0":[0,-2],"_p1":[1,-2],"_p2":[1,-1],"_p3":[0,-1],"_p4":[1,-2],"_p5":[2,-2],"_p6":[2,-1],"_p7":[1,-1],"_p8":[2,-2],"_p9":[3,-2],"_p10":[3,-1],"_p11":[2,-1],"_p12":[3,-2],"_p13":[4,-2],"_p14":[4,-1],"_p15":[3,-1],"_p16":[1,-1],"_p17":[2,-1],"_p18":[2,0],"_p19":[1,0],"_p20":[2,-3],"_p21":[3,-3],"_p22":[3,-2],"_p23":[2,-2]},"seg":[["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p0","bold"],["_p4","_p5","bold"],["_p5","_p6","bold"],["_p6","_p7","bold"],["_p7","_p4","bold"],["_p8","_p9","bold"],["_p9","_p10","bold"],["_p10","_p11","bold"],["_p11","_p8","bold"],["_p12","_p13","bold"],["_p13","_p14","bold"],["_p14","_p15","bold"],["_p15","_p12","bold"],["_p16","_p17","bold"],["_p17","_p18","bold"],["_p18","_p19","bold"],["_p19","_p16","bold"],["_p20","_p21","bold"],["_p21","_p22","bold"],["_p22","_p23","bold"],["_p23","_p20","bold"]],"txt":[{"at":[0.5,-1.5],"t":"M"},{"at":[1.5,-1.5],"t":"N"},{"at":[2.5,-1.5],"t":"P"},{"at":[3.5,-1.5],"t":"Q"},{"at":[1.5,-0.5],"t":"R"},{"at":[2.5,-2.5],"t":"S"}],"w":260}
@opts
A) M y N
B) N y R
C) Q y S
D) P y R
E) R y S
@ans E
@idea
Es la tarjeta **Envolvimientos: desarrollo del cubo**. En la fila M–N–P–Q los separados por uno son opuestos (M y P, N y Q). Los dos cuadrados sueltos R y S salen de lados contrarios de la fila y, al doblar, quedan en caras opuestas.
@pista
Dobla la fila M–N–P–Q como un cinturón: sobran dos caras, la tapa y el fondo.
@trad
La fila M, N, P, Q forma las cuatro caras laterales: M opuesta a P y N opuesta a Q.

Las caras que faltan son la tapa y el fondo: R (arriba de la fila) y S (abajo de la fila). Una está en cada extremo del «cinturón», así que son opuestas.

Pares opuestos: M–P, N–Q, R–S.

Revisa las alternativas: M y N, N y R, Q y S, P y R son pares de caras **vecinas** (comparten una arista).

**Respuesta: R y S (E).**
@fast
En el desarrollo de «1-4-1» con los cuadrados sueltos a lados contrarios de la fila, los dos sueltos son opuestos. Lo mismo pasa con M–P y N–Q.

@ejercicio
id: rm-psicotecnico-e05
tema: rm-psicotecnico
nivel: 2
@q
En una serie de figuras cada cuadrado tiene un punto negro en una esquina y un segmento en el centro. Se muestran las cinco primeras. ¿Cómo es la figura 10?

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[2,0],"_p2":[2,2],"_p3":[0,2],"_p4":[1,0.25],"_p5":[1,1.75],"_p6":[0.4,1.6],"_p7":[3.2,0],"_p8":[5.2,0],"_p9":[5.2,2],"_p10":[3.2,2],"_p11":[3.67,0.47],"_p12":[4.73,1.53],"_p13":[4.8,1.6],"_p14":[6.4,0],"_p15":[8.4,0],"_p16":[8.4,2],"_p17":[6.4,2],"_p18":[6.65,1],"_p19":[8.15,1],"_p20":[8,0.4],"_p21":[9.6,0],"_p22":[11.6,0],"_p23":[11.6,2],"_p24":[9.6,2],"_p25":[10.07,1.53],"_p26":[11.13,0.47],"_p27":[10,0.4],"_p28":[12.8,0],"_p29":[14.8,0],"_p30":[14.8,2],"_p31":[12.8,2],"_p32":[13.8,1.75],"_p33":[13.8,0.25],"_p34":[13.2,1.6]},"seg":[["_p0","_p1"],["_p1","_p2"],["_p2","_p3"],["_p3","_p0"],["_p4","_p5","bold"],["_p7","_p8"],["_p8","_p9"],["_p9","_p10"],["_p10","_p7"],["_p11","_p12","bold"],["_p14","_p15"],["_p15","_p16"],["_p16","_p17"],["_p17","_p14"],["_p18","_p19","bold"],["_p21","_p22"],["_p22","_p23"],["_p23","_p24"],["_p24","_p21"],["_p25","_p26","bold"],["_p28","_p29"],["_p29","_p30"],["_p30","_p31"],["_p31","_p28"],["_p32","_p33","bold"]],"circ":[{"c":"_p6","r":0.17,"fill":true},{"c":"_p13","r":0.17,"fill":true},{"c":"_p20","r":0.17,"fill":true},{"c":"_p27","r":0.17,"fill":true},{"c":"_p34","r":0.17,"fill":true}],"txt":[{"at":[1,-0.45],"t":"1"},{"at":[4.2,-0.45],"t":"2"},{"at":[7.4,-0.45],"t":"3"},{"at":[10.6,-0.45],"t":"4"},{"at":[13.8,-0.45],"t":"5"}],"w":480}
@opts
A) Punto arriba a la izquierda y segmento vertical
B) Punto arriba a la derecha y segmento inclinado «/»
C) Punto abajo a la derecha y segmento horizontal
D) Punto arriba a la derecha y segmento inclinado «\»
E) Punto abajo a la izquierda y segmento inclinado «/»
@ans B
@idea
Es la tarjeta **Analogías y series gráficas**. Hay dos características: la posición del punto (salta de esquina a esquina en sentido horario) y la orientación del segmento (gira $45^\circ$ en sentido horario). Cada una tiene su periodo.
@pista
¿Después de cuántas figuras se repite la serie? La figura 5 es igual a la 1.
@trad
**Punto:** recorre TL, TR, BR, BL (arriba izquierda, arriba derecha, abajo derecha, abajo izquierda) y vuelve a TL: periodo 4.

**Segmento:** pasa de vertical a «/», a horizontal, a «\», a vertical: gira $45^\circ$ en sentido horario y se repite cada $\dfrac{180}{45} = 4$ figuras.

Los dos periodos son 4: la figura 5 es igual a la 1, la 6 a la 2, y así. La figura 10 es como la $10 - 8 = 2$ (residuo 2 al dividir entre 4).

La figura 2 tiene el punto arriba a la derecha y el segmento «/».

**Respuesta: punto arriba a la derecha y segmento «/» (B).**
@fast
$10 \div 4$ deja residuo 2: la figura 10 es igual a la figura 2.

@ejercicio
id: rm-psicotecnico-e06
tema: rm-psicotecnico
nivel: 2
@q
¿Cuál de las cinco figuras no guarda relación con las demás? (Cada figura es un polígono con puntos negros en su interior.)

@fig {"t":"geo","pts":{"_p0":[0,1.05],"_p1":[-0.909,-0.525],"_p2":[0.909,-0.525],"_p3":[0,0],"_p4":[2.158,0.742],"_p5":[2.158,-0.742],"_p6":[3.642,-0.742],"_p7":[3.642,0.742],"_p8":[2.71,0],"_p9":[3.09,0],"_p10":[5.8,1.05],"_p11":[4.801,0.324],"_p12":[5.183,-0.849],"_p13":[6.417,-0.849],"_p14":[6.799,0.324],"_p15":[5.42,0],"_p16":[5.8,0],"_p17":[6.18,0],"_p18":[8.7,1.05],"_p19":[7.791,0.525],"_p20":[7.791,-0.525],"_p21":[8.7,-1.05],"_p22":[9.609,-0.525],"_p23":[9.609,0.525],"_p24":[8.32,0],"_p25":[8.7,0],"_p26":[9.08,0],"_p27":[11.6,1.05],"_p28":[10.779,0.655],"_p29":[10.576,-0.234],"_p30":[11.144,-0.946],"_p31":[12.056,-0.946],"_p32":[12.624,-0.234],"_p33":[12.421,0.655],"_p34":[10.84,0],"_p35":[11.22,0],"_p36":[11.6,0],"_p37":[11.98,0],"_p38":[12.36,0]},"seg":[["_p0","_p1"],["_p1","_p2"],["_p2","_p0"],["_p4","_p5"],["_p5","_p6"],["_p6","_p7"],["_p7","_p4"],["_p10","_p11"],["_p11","_p12"],["_p12","_p13"],["_p13","_p14"],["_p14","_p10"],["_p18","_p19"],["_p19","_p20"],["_p20","_p21"],["_p21","_p22"],["_p22","_p23"],["_p23","_p18"],["_p27","_p28"],["_p28","_p29"],["_p29","_p30"],["_p30","_p31"],["_p31","_p32"],["_p32","_p33"],["_p33","_p27"]],"circ":[{"c":"_p3","r":0.11,"fill":true},{"c":"_p8","r":0.11,"fill":true},{"c":"_p9","r":0.11,"fill":true},{"c":"_p15","r":0.11,"fill":true},{"c":"_p16","r":0.11,"fill":true},{"c":"_p17","r":0.11,"fill":true},{"c":"_p24","r":0.11,"fill":true},{"c":"_p25","r":0.11,"fill":true},{"c":"_p26","r":0.11,"fill":true},{"c":"_p34","r":0.11,"fill":true},{"c":"_p35","r":0.11,"fill":true},{"c":"_p36","r":0.11,"fill":true},{"c":"_p37","r":0.11,"fill":true},{"c":"_p38","r":0.11,"fill":true}],"txt":[{"at":[0,-1.55],"t":"A"},{"at":[2.9,-1.55],"t":"B"},{"at":[5.8,-1.55],"t":"C"},{"at":[8.7,-1.55],"t":"D"},{"at":[11.6,-1.55],"t":"E"}],"w":480}
@opts
A) A
B) B
C) C
D) D
E) E
@ans D
@idea
Es la tarjeta **Diferencia gráfica y analogías numéricas**. Se compara el número de lados con el número de puntos de cada figura y se busca la relación que cumplen cuatro de ellas.
@pista
Anota para cada figura: lados y puntos. ¿Qué relación hay entre los dos números?
@trad
| Figura | Lados | Puntos |
|---|---|---|
| A | 3 | 1 |
| B | 4 | 2 |
| C | 5 | 3 |
| D | 6 | 3 |
| E | 7 | 5 |

En A, B, C y E el número de puntos es el número de lados menos 2: $3-2=1$, $4-2=2$, $5-2=3$, $7-2=5$.

En D, $6 - 2 = 4$, pero tiene 3 puntos: no cumple la relación.

**Respuesta: D (D).**
@fast
Los lados son 3, 4, 5, 6, 7 y los puntos deberían ser 1, 2, 3, 4, 5. Solo D rompe el patrón: tiene 3 puntos cuando le tocaban 4.

@ejercicio
id: rm-psicotecnico-e07
tema: rm-psicotecnico
nivel: 3
@q
Un sistema de ruedas está formado por cuatro piezas:

| Pieza | Dientes | Se une con |
|---|---|---|
| A | 20 | engrana con B |
| B | 30 | engrana con A; está en el mismo eje que C |
| C | 15 | está en el mismo eje que B; engrana con D |
| D | 45 | engrana con C |

Si A da 36 vueltas en sentido horario, ¿cuántas vueltas da D y en qué sentido?
@opts
A) 8 vueltas, antihorario
B) 18 vueltas, horario
C) 8 vueltas, horario
D) 72 vueltas, horario
E) 24 vueltas, antihorario
@ans C
@idea
Es la tarjeta **Engranajes y poleas**. Hay dos clases de unión: **contacto** (A–B y C–D), que invierte el sentido y usa $N\cdot n$ constante; y **mismo eje** (B y C), que mantiene el sentido y las mismas vueltas.
@pista
Sigue la cadena A → B → C → D. B y C dan las mismas vueltas.
@trad
**Vueltas.**

A y B: $20 \cdot 36 = 30\cdot n_B$, entonces $n_B = 24$.

C está en el mismo eje que B: $n_C = 24$.

C y D: $15\cdot 24 = 45\cdot n_D$, entonces $n_D = 8$.

**Sentido.** A horario; B (contacto) antihorario; C (mismo eje que B) antihorario; D (contacto con C) horario.

**Respuesta: 8 vueltas, horario (C).**
@fast
Multiplica las razones: $36\cdot\dfrac{20}{30}\cdot\dfrac{15}{45} = 36\cdot\dfrac{2}{3}\cdot\dfrac{1}{3} = 8$. Hay dos contactos (cada uno invierte el sentido) y un mismo eje (no cambia): dos inversiones dejan a D en el mismo sentido que A.

@ejercicio
id: rm-psicotecnico-e08
tema: rm-psicotecnico
nivel: 3
@q
En cada triángulo, el número del centro se obtiene con los tres números de los vértices mediante una misma regla. ¿Qué número va en lugar del signo de interrogación?

@fig {"t":"geo","pts":{"_p0":[1.3,2.2],"_p1":[0.0,0],"_p2":[2.6,0],"_p3":[6.2,2.2],"_p4":[4.9,0],"_p5":[7.5,0],"_p6":[11.1,2.2],"_p7":[9.8,0],"_p8":[12.4,0],"_p9":[16.0,2.2],"_p10":[14.7,0],"_p11":[17.3,0]},"seg":[["_p0","_p1"],["_p1","_p2"],["_p2","_p0"],["_p3","_p4"],["_p4","_p5"],["_p5","_p3"],["_p6","_p7"],["_p7","_p8"],["_p8","_p6"],["_p9","_p10"],["_p10","_p11"],["_p11","_p9"]],"txt":[{"at":[1.3,2.65],"t":"3"},{"at":[-0.4,-0.3],"t":"4"},{"at":[3.0,-0.3],"t":"2"},{"at":[1.3,0.85],"t":"10"},{"at":[1.3,-1],"t":"Fig. 1"},{"at":[6.2,2.65],"t":"5"},{"at":[4.5,-0.3],"t":"2"},{"at":[7.9,-0.3],"t":"4"},{"at":[6.2,0.85],"t":"6"},{"at":[6.2,-1],"t":"Fig. 2"},{"at":[11.1,2.65],"t":"6"},{"at":[9.4,-0.3],"t":"3"},{"at":[12.8,-0.3],"t":"7"},{"at":[11.1,0.85],"t":"11"},{"at":[11.1,-1],"t":"Fig. 3"},{"at":[16.0,2.65],"t":"4"},{"at":[14.3,-0.3],"t":"5"},{"at":[17.7,-0.3],"t":"3"},{"at":[16.0,0.85],"t":"?"},{"at":[16.0,-1],"t":"Fig. 4"}],"w":440}
@opts
A) 23
B) 20
C) 15
D) 12
E) 17
@ans E
@idea
Es la tarjeta **Diferencia gráfica y analogías numéricas**, parte «analogías numéricas»: se prueba una operación entre los números de los vértices y se comprueba que funcione en las **tres** figuras completas.
@pista
Prueba con el producto de dos vértices y luego ajusta con el tercero.
@trad
Figura 1: vértices (arriba, izquierda, derecha) $= (3,\,4,\,2)$ y centro $10$.

Probemos «arriba por izquierda menos derecha»:

- Figura 1: $3\cdot 4 - 2 = 10$ ✓
- Figura 2: $5\cdot 2 - 4 = 6$ ✓
- Figura 3: $6\cdot 3 - 7 = 11$ ✓

La regla sirve en las tres. En la figura 4: $4\cdot 5 - 3 = 17$.

Se probaron todas las combinaciones de dos operaciones con los tres números y esta es la única que funciona en las tres figuras.

**Respuesta: 17 (E).**
@fast
Mira la figura 2: el centro (6) es menor que el producto (10): hay que **restar** el número que falta, $10 - 4$. Comprueba en la figura 1 ($12 - 2$) y aplica a la 4: $20 - 3 = 17$.
