@leccion al-funciones
titulo: Funciones: dominio, rango y gráficas
resumen: Aprenderás a calcular dominio y rango, a graficar rectas, parábolas y valores absolutos, y a hallar intersecciones y áreas entre gráficas, que es lo que más pregunta la UNCP en funciones.
prerrequisitos: al-polinomios, al-ecuaciones

@examen
En casi todos los exámenes de la UNCP hay una pregunta de funciones. Los modelos que más se repiten son:

- **Función cuadrática desde un gráfico o una tabla.** Te dan el vértice y un punto (o tres puntos) y piden $a+b$, $a+b+c$ o el valor en $x=4$.
- **Rango de una cuadrática en un intervalo cerrado** $[m;\ n]$, y luego «halla $a+b$» si el rango es $[a;\ b]$.
- **Dominio** de una función con raíz y fracción a la vez.
- **Función lineal** por dos puntos, o un costo con una parte fija y otra variable (entrada más precio por juego).
- **Evaluar o componer** funciones: $f(3x)$, $g(f(1))$.

Si el enunciado dice «gráfica», «vértice» o «parábola», piensa en la tarjeta de la función cuadrática. Si dice «dominio», piensa en qué números **no** se pueden usar.

@teoria Par ordenado y función
Un **par ordenado** $(a;\ b)$ es una pareja donde el orden importa: $a$ es la abscisa (eje $x$) y $b$ la ordenada (eje $y$). En el plano cartesiano, $(3;\ 2)$ es 3 unidades a la derecha y 2 hacia arriba; no es lo mismo que $(2;\ 3)$.

Una **función** es un conjunto de pares ordenados donde ==a cada valor de $x$ le corresponde un solo valor de $y$==. Se escribe $y = f(x)$.

> **Ejemplo:** $\{(1;\ 2),\ (2;\ 5),\ (3;\ 2)\}$ **sí** es función (el 2 se repite en $y$, y eso está permitido). En cambio $\{(1;\ 2),\ (1;\ 5)\}$ **no** lo es: el $x=1$ tiene dos imágenes.

Evaluar es reemplazar: si $f(x) = 2x^2 - 3x + 1$, entonces $f(3) = 2(9) - 9 + 1 = 10$.

@fig {"t":"geo","pts":{"A":[3,2],"B":[-2,1],"C":[2,3]},"axes":{"x":[-3,4],"y":[-1,4],"grid":true,"step":1},"dots":["A","B","C"],"lab":{"A":"A(3; 2)","B":"B(−2; 1)","C":"C(2; 3)"},"cap":"Pares ordenados en el plano cartesiano"}

> **Truco:** en una gráfica, la **prueba de la vertical**: si una recta vertical corta la curva en más de un punto, no es función.

@teoria Dominio y rango
El **dominio** (Dom) es el conjunto de valores de $x$ que se pueden usar. El **rango** (Ran) es el conjunto de valores de $y$ que se obtienen.

| Función | Dominio | Rango |
|---|---|---|
| Lineal $f(x) = ax + b$ ($a \ne 0$) | $\mathbb{R}$ | $\mathbb{R}$ |
| Cuadrática $f(x) = ax^2 + bx + c$ | $\mathbb{R}$ | $[k;\ +\infty\rangle$ si $a>0$; $\langle -\infty;\ k]$ si $a<0$ |
| Racional $\dfrac{1}{g(x)}$ | $\mathbb{R}$ menos los $x$ con $g(x)=0$ | — |
| Raíz $\sqrt{g(x)}$ | los $x$ con $g(x) \ge 0$ | $[0;\ +\infty\rangle$ (si $g$ cubre todo $\ge 0$) |
| Valor absoluto $\lvert x \rvert$ | $\mathbb{R}$ | $[0;\ +\infty\rangle$ |

Las dos «prohibiciones» de siempre: **no se divide entre 0** y **no hay raíz cuadrada de un negativo**.

> **Ejemplo:** $f(x) = \dfrac{\sqrt{x-2}}{x-5}$. La raíz pide $x - 2 \ge 0$, o sea $x \ge 2$. La fracción pide $x \ne 5$. Dominio: $[2;\ +\infty\rangle \setminus \{5\}$.

> **Ojo:** en una raíz el interior puede valer 0 (el extremo es cerrado); en un denominador, **nunca**.

@teoria Función lineal y recta por dos puntos
Una función lineal es $f(x) = mx + b$. Su gráfica es una recta: $m$ es la **pendiente** (cuánto sube $y$ cuando $x$ avanza 1) y $b$ es donde corta al eje $y$.

Si conoces dos puntos $(x_1;\ y_1)$ y $(x_2;\ y_2)$:

$$m = \frac{y_2 - y_1}{x_2 - x_1} \qquad\qquad y - y_1 = m\,(x - x_1)$$

> **Ejemplo:** la recta por $(1;\ 3)$ y $(3;\ 7)$ tiene $m = \dfrac{7-3}{3-1} = 2$. Entonces $y - 3 = 2(x - 1)$, es decir, $y = 2x + 1$.

@fig {"t":"geo","pts":{"P":[1,3],"Q":[3,7]},"axes":{"x":[-1,4],"y":[-1,8],"grid":true,"step":1},"fn":[{"f":"2*x+1","dom":[-0.5,3.4]}],"dots":["P","Q"],"lab":{"P":"(1; 3)","Q":"(3; 7)"},"cap":"y = 2x + 1"}

Los problemas de costo son rectas: «entrada fija de S/ 5 y S/ 2 por juego» es $C(n) = 5 + 2n$; la parte fija es $b$ y el precio por unidad es $m$.

@teoria Función cuadrática: vértice, máximo y mínimo
La función $f(x) = ax^2 + bx + c$ ($a \ne 0$) tiene por gráfica una **parábola**.

- Si $a > 0$ abre hacia arriba y el vértice es un **mínimo**. Si $a < 0$ abre hacia abajo y el vértice es un **máximo**.
- **Vértice** $V(h;\ k)$: $\quad h = -\dfrac{b}{2a}, \quad k = f(h)$.
- **Forma canónica:** $f(x) = a(x - h)^2 + k$. Es la mejor forma cuando te dan el vértice.
- $f(0) = c$ (corte con el eje $y$) y $f(1) = a + b + c$.

> **Ejemplo:** $f(x) = x^2 - 6x + 5$. Aquí $h = -\dfrac{-6}{2} = 3$ y $k = 9 - 18 + 5 = -4$. El vértice es $(3;\ -4)$ y el valor mínimo es $-4$. El rango es $[-4;\ +\infty\rangle$.

@fig {"t":"geo","pts":{"V":[3,-4]},"axes":{"x":[-1,7],"y":[-5,6],"grid":true,"step":1},"fn":[{"f":"x*x-6*x+5","dom":[-0.4,6.4]}],"dots":["V"],"lab":{"V":"V(3; −4)"},"cap":"f(x) = x² − 6x + 5"}

**Rango en un intervalo cerrado $[m;\ n]$.** Calcula $f$ en los dos extremos y, **si el $x$ del vértice está dentro del intervalo**, también en el vértice. El rango va del menor al mayor de esos valores.

> **Ejemplo:** $f(x) = x^2 - 6x + 5$ en $[0;\ 5]$. Valores: $f(0) = 5$, $f(5) = 0$ y el vértice $f(3) = -4$ (3 sí está en el intervalo). Rango: $[-4;\ 5]$.

@teoria Valor absoluto y su gráfica
El valor absoluto es la distancia al cero:

$$\lvert x \rvert = \begin{cases} x & \text{si } x \ge 0 \\ -x & \text{si } x < 0 \end{cases}$$

Su gráfica es una «V» con vértice en el origen. La función $f(x) = a\lvert x - h \rvert + k$ es una V con vértice en $(h;\ k)$; si $a > 0$ abre hacia arriba.

> **Ejemplo:** $f(x) = \lvert x - 1 \rvert + 2$ tiene vértice $(1;\ 2)$ y rango $[2;\ +\infty\rangle$. Para $x \ge 1$ es la recta $y = x + 1$; para $x < 1$ es $y = -x + 3$.

@fig {"t":"geo","pts":{"V":[1,2]},"axes":{"x":[-3,5],"y":[-1,6],"grid":true,"step":1},"fn":[{"f":"abs(x-1)+2","dom":[-2.5,4.5]}],"dots":["V"],"lab":{"V":"V(1; 2)"},"cap":"f(x) = |x − 1| + 2"}

@teoria Intersección de gráficas y área limitada
Dos gráficas $y = f(x)$ y $y = g(x)$ se cortan donde tienen el mismo $x$ y el mismo $y$. Se **igualan** las funciones, $f(x) = g(x)$, se resuelve para $x$ y luego se halla $y$ reemplazando.

> **Ejemplo:** $y = x^2$ y $y = x + 2$. Igualas: $x^2 = x + 2 \Rightarrow x^2 - x - 2 = 0 \Rightarrow (x-2)(x+1) = 0$. Puntos: $(2;\ 4)$ y $(-1;\ 1)$.

**Área limitada.** En los problemas de examen la región casi siempre es un **triángulo** o un trapecio formado por rectas y ejes. Halla los vértices (cortes de las rectas entre sí y con los ejes) y aplica $A = \dfrac{\text{base} \cdot \text{altura}}{2}$.

@fig {"t":"geo","pts":{"O":[0,0],"B":[4,0],"C":[0,4]},"axes":{"x":[-1,5],"y":[-1,5],"grid":true,"step":1},"fn":[{"f":"4-x","dom":[-0.5,4.5]}],"fill":[["O","B","C"]],"lab":{"O":"O","B":"(4; 0)","C":"(0; 4)"},"cap":"Región limitada por y = 4 − x y los ejes: área 8"}

> **Recuerda:** la distancia entre $(x_1;\ y_1)$ y $(x_2;\ y_2)$ es $\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$.

@formulas
- Dominio: denominador $\ne 0$; interior de raíz cuadrada $\ge 0$.
- Pendiente: $m = \dfrac{y_2 - y_1}{x_2 - x_1}$; recta: $y - y_1 = m(x - x_1)$.
- Parábola $f(x) = ax^2 + bx + c$: $V(h;\ k)$ con $h = -\dfrac{b}{2a}$, $k = f(h)$.
- Forma canónica: $f(x) = a(x - h)^2 + k$.
- $f(0) = c$, $\quad f(1) = a + b + c$.
- $a > 0$: mínimo $k$; $\quad a < 0$: máximo $k$.
- $\lvert x - h \rvert + k$ tiene vértice $(h;\ k)$.
- Intersección: $f(x) = g(x)$.

@errores
- Dar como dominio de $\sqrt{x - 3}$ el conjunto $x > 3$: el 3 sí se puede usar ($\sqrt{0} = 0$).
- Olvidar el denominador al calcular el dominio de una fracción con raíz.
- Calcular el rango de una cuadrática en $[m;\ n]$ solo con los extremos, sin mirar el vértice.
- Dar el vértice como $(h;\ k)$ con $h$ de signo contrario: en $a(x-3)^2 + 1$ el vértice es $(3;\ 1)$, no $(-3;\ 1)$.
- Al resolver $f(x) = g(x)$, dar solo los valores de $x$ cuando piden **puntos** (faltan las ordenadas).
- Confundir pendiente $m = \dfrac{\Delta y}{\Delta x}$ con $\dfrac{\Delta x}{\Delta y}$.

@ejemplo De la teoría al ejercicio: parábola desde su gráfica
@q
La gráfica de $f(x) = ax^2 + bx + c$ es la parábola de la figura, con vértice $(2;\ -1)$ y corte con el eje $y$ en $(0;\ 3)$. Halla $a + b + c$.

@fig {"t":"geo","pts":{"V":[2,-1],"P":[0,3]},"axes":{"x":[-1,5],"y":[-2,4],"grid":true,"step":1},"fn":[{"f":"x*x-4*x+3","dom":[-0.4,4.4]}],"dots":["V","P"],"lab":{"V":"V(2; −1)","P":"(0; 3)"}}
@idea
Te dan el **vértice**, así que se usa la forma canónica $f(x) = a(x-h)^2 + k$ de la tarjeta de la función cuadrática. El punto $(0;\ 3)$ sirve para hallar $a$. Y $a+b+c$ es $f(1)$.
@trad
Con vértice $(2;\ -1)$: $f(x) = a(x - 2)^2 - 1$.

Como pasa por $(0;\ 3)$: $3 = a(0 - 2)^2 - 1 \Rightarrow 4 = 4a \Rightarrow a = 1$.

Entonces $f(x) = (x-2)^2 - 1 = x^2 - 4x + 3$, con $a = 1$, $b = -4$, $c = 3$.

$a + b + c = 1 - 4 + 3 = 0$.

**Respuesta: 0.**
@fast
$a + b + c = f(1)$. Una vez hallado $a = 1$: $f(1) = (1 - 2)^2 - 1 = 1 - 1 = 0$. No hace falta desarrollar el polinomio. En la figura se ve: la parábola pasa por $(1;\ 0)$.

@ejemplo Costo como función lineal
@q
En un parque de Huancayo la entrada cuesta S/ 5 y cada juego mecánico S/ 2. Si una familia gastó S/ 37 en total, ¿cuántos juegos tomó?
@idea
Una parte fija más un precio por unidad es una **función lineal** $C(n) = b + mn$ (tarjeta de la función lineal). La entrada es $b$ y el precio de cada juego es la pendiente $m$.
@trad
Define la función de costo: $C(n) = 5 + 2n$.

Iguala al gasto: $5 + 2n = 37$.

Resta la parte fija: $2n = 32$.

Divide: $n = 16$.

**Respuesta: 16 juegos.**
@fast
Quita primero lo que no depende de los juegos: $37 - 5 = 32$. Y $32 \div 2 = 16$.

@ejemplo Dominio con raíz y fracción
@q
Halla el dominio de $f(x) = \dfrac{\sqrt{x - 1}}{x^2 - 9}$.
@idea
Se aplica la tarjeta **Dominio y rango**. Hay dos restricciones a la vez: la raíz exige $x - 1 \ge 0$ y el denominador exige $x^2 - 9 \ne 0$. El dominio es lo que cumple **las dos**.
@trad
Raíz: $x - 1 \ge 0 \Rightarrow x \ge 1$.

Denominador: $x^2 - 9 \ne 0 \Rightarrow (x - 3)(x + 3) \ne 0 \Rightarrow x \ne 3$ y $x \ne -3$.

De $x \ge 1$ ya queda fuera el $-3$, así que solo hay que quitar el 3.

**Respuesta: $\text{Dom}(f) = [1;\ +\infty\rangle \setminus \{3\}$.**
@fast
Dibuja la recta numérica con $x \ge 1$ y marca solo los números prohibidos que **caen dentro** de esa zona: el 3 sí, el $-3$ no.

@ejercicio
id: al-funciones-e01
nivel: 1
diag: si
@q
Halla el dominio de la función $f(x) = \sqrt{2x - 6}$.
@opts
A) $\langle 3;\ +\infty\rangle$
B) $[3;\ +\infty\rangle$
C) $[6;\ +\infty\rangle$
D) $\langle -\infty;\ 3]$
E) $[-3;\ +\infty\rangle$
@ans B
@idea
Dominio de una raíz cuadrada: el interior debe ser mayor o igual que 0 (tarjeta **Dominio y rango**).
@pista
Resuelve $2x - 6 \ge 0$.
@trad
Plantea la condición: $2x - 6 \ge 0$.

Suma 6 y divide entre 2: $x \ge 3$.

El 3 sí se puede usar porque $\sqrt{0} = 0$.

**Respuesta: $[3;\ +\infty\rangle$ (B).** La A olvida que el extremo es cerrado; la D invierte el sentido de la desigualdad.

@ejercicio
id: al-funciones-e02
nivel: 1
@q
Una función lineal $f$ cumple $f(2) = 5$ y $f(4) = 11$. Calcula $f(10)$.
@opts
A) 31
B) 27
C) 30
D) 29
E) 32
@ans D
@idea
Función lineal por dos puntos: primero la pendiente $m = \dfrac{\Delta y}{\Delta x}$, luego la ecuación (tarjeta **Función lineal**).
@trad
Pendiente: $m = \dfrac{11 - 5}{4 - 2} = 3$.

Ecuación: $y - 5 = 3(x - 2) \Rightarrow y = 3x - 1$.

Evalúa: $f(10) = 3(10) - 1 = 29$.

**Respuesta: 29 (D).**
@fast
Cada vez que $x$ sube 1, $f$ sube 3. De $x = 4$ a $x = 10$ hay 6 pasos: $11 + 6 \cdot 3 = 29$.

@ejercicio
id: al-funciones-e03
nivel: 2
diag: si
@q
El vértice de la parábola $f(x) = x^2 - 8x + 7$ es el punto $(h;\ k)$. Calcula $h + k$.
@opts
A) $-5$
B) 13
C) $-9$
D) 4
E) 5
@ans A
@idea
Vértice de una cuadrática: $h = -\dfrac{b}{2a}$ y $k = f(h)$ (tarjeta **Función cuadrática**). Aquí $a = 1$, $b = -8$, $c = 7$.
@pista
Primero halla $h$; luego evalúa $f$ en ese valor.
@trad
$h = -\dfrac{-8}{2(1)} = 4$.

$k = f(4) = 16 - 32 + 7 = -9$.

$h + k = 4 + (-9) = -5$.

**Respuesta: $-5$ (A).** La C es solo $k$; la B se obtiene al olvidar el signo de $k$.
@fast
Completa cuadrados: $x^2 - 8x + 7 = (x - 4)^2 - 16 + 7 = (x-4)^2 - 9$. El vértice se lee directo: $(4;\ -9)$.

@ejercicio
id: al-funciones-e04
nivel: 2
@q
El rango de $f(x) = -x^2 + 4x + 1$ en el intervalo $[0;\ 3]$ es $[a;\ b]$. Calcula $a + b$.
@opts
A) 5
B) 7
C) 6
D) 4
E) 9
@ans C
@idea
Rango de una cuadrática en un intervalo cerrado: se evalúa en los extremos **y en el vértice** si su $x$ cae dentro del intervalo.
@pista
¿El $x$ del vértice está entre 0 y 3?
@trad
Vértice: $h = -\dfrac{4}{2(-1)} = 2$, que sí está en $[0;\ 3]$. Como $a < 0$, es un máximo: $f(2) = -4 + 8 + 1 = 5$.

Extremos: $f(0) = 1$ y $f(3) = -9 + 12 + 1 = 4$.

El menor valor es 1 y el mayor es 5, así que el rango es $[1;\ 5]$.

$a + b = 1 + 5 = 6$.

**Respuesta: 6 (C).** La A sale de usar solo los extremos ($1 + 4$).
@fast
Como la parábola abre hacia abajo, el máximo está en el vértice ($5$) y el mínimo en el extremo **más lejano** de $x = 2$. El 0 está a 2 unidades y el 3 a 1, así que el mínimo es $f(0) = 1$.

@ejercicio
id: al-funciones-e05
nivel: 2
@q
¿Cuántos números enteros pertenecen al dominio de $f(x) = \dfrac{\sqrt{9 - x^2}}{x - 1}$?
@opts
A) 7
B) 5
C) 4
D) 8
E) 6
@ans E
@idea
Dos restricciones a la vez (tarjeta **Dominio y rango**): la raíz pide $9 - x^2 \ge 0$ y el denominador pide $x \ne 1$.
@pista
Resuelve $9 - x^2 \ge 0$ como $-3 \le x \le 3$.
@trad
Raíz: $9 - x^2 \ge 0 \Rightarrow x^2 \le 9 \Rightarrow -3 \le x \le 3$.

Denominador: $x - 1 \ne 0 \Rightarrow x \ne 1$.

Dominio: $[-3;\ 3] \setminus \{1\}$.

Enteros de $-3$ a $3$: $-3, -2, -1, 0, 1, 2, 3$ son 7. Se quita el 1: quedan 6.

**Respuesta: 6 (E).** La A olvida quitar el 1.

@ejercicio
id: al-funciones-e06
nivel: 2
@q
La gráfica de $f(x) = \lvert x - 2 \rvert - 3$ corta al eje $x$ en dos puntos. Calcula el área del triángulo formado por esos dos puntos y el vértice de la gráfica.

@fig {"t":"geo","pts":{"A":[-1,0],"B":[5,0],"V":[2,-3]},"axes":{"x":[-2,6],"y":[-4,3],"grid":true,"step":1},"fn":[{"f":"abs(x-2)-3","dom":[-1.5,5.5]}],"fill":[["A","B","V"]],"dots":["A","B","V"],"lab":{"A":"A","B":"B","V":"V"}}
@opts
A) 6 u²
B) 9 u²
C) 12 u²
D) 18 u²
E) 3 u²
@ans B
@idea
Valor absoluto con forma $\lvert x - h \rvert + k$: el vértice es $(h;\ k)$. Los cortes con el eje $x$ salen de igualar $f(x) = 0$. Luego área de triángulo.
@trad
Vértice: $V(2;\ -3)$.

Cortes con el eje $x$: $\lvert x - 2 \rvert - 3 = 0 \Rightarrow \lvert x - 2 \rvert = 3 \Rightarrow x = 5$ o $x = -1$. Entonces $A(-1;\ 0)$ y $B(5;\ 0)$.

Base: $AB = 5 - (-1) = 6$. Altura: la distancia de $V$ al eje $x$, que es 3.

$$A = \frac{6 \cdot 3}{2} = 9$$

**Respuesta: 9 u² (B).** La D es $6 \cdot 3$ sin dividir entre 2.
@fast
El triángulo es isósceles y el vértice está a 3 de altura; como la V tiene pendiente $\pm 1$, la base mide el doble de la altura: $6$. Área $= \dfrac{3 \cdot 6}{2} = 9$.

@ejercicio
id: al-funciones-e07
nivel: 3
@q
Las gráficas de $y = x^2 - 4$ y $y = x + 2$ se cortan en los puntos $A$ y $B$. Calcula la longitud del segmento $AB$.
@opts
A) 5
B) 10
C) $5\sqrt{3}$
D) $5\sqrt{2}$
E) 25
@ans D
@idea
Intersección de gráficas: se **igualan** las funciones (tarjeta **Intersección de gráficas**). Con los dos puntos se aplica la fórmula de distancia.
@pista
Iguala $x^2 - 4 = x + 2$ y resuelve la cuadrática.
@trad
Igualar: $x^2 - 4 = x + 2 \Rightarrow x^2 - x - 6 = 0 \Rightarrow (x - 3)(x + 2) = 0$.

Entonces $x = 3$ o $x = -2$. Con $y = x + 2$: los puntos son $A(3;\ 5)$ y $B(-2;\ 0)$.

Distancia: $AB = \sqrt{(3 + 2)^2 + (5 - 0)^2} = \sqrt{25 + 25} = \sqrt{50} = 5\sqrt{2}$.

**Respuesta: $5\sqrt{2}$ (D).** La A es solo la diferencia de abscisas.
@fast
Los dos puntos están sobre la recta $y = x + 2$, de pendiente 1: avanzan lo mismo en $x$ que en $y$. Si $\Delta x = 5$, entonces $\Delta y = 5$ y la distancia es la diagonal de un cuadrado de lado 5: $5\sqrt{2}$.

@ejercicio
id: al-funciones-e08
nivel: 3
@q
Calcula el área de la región limitada por las rectas $y = 2x$, $y = -x + 6$ y el eje $x$.

@fig {"t":"geo","pts":{"O":[0,0],"B":[6,0],"P":[2,4]},"axes":{"x":[-1,7],"y":[-1,5],"grid":true,"step":1},"fn":[{"f":"2*x","dom":[-0.3,2.4]},{"f":"6-x","dom":[1.6,6.4]}],"fill":[["O","B","P"]],"dots":["P"],"lab":{"O":"O","B":"(6; 0)","P":"P"}}
@opts
A) 12 u²
B) 24 u²
C) 6 u²
D) 8 u²
E) 16 u²
@ans A
@idea
Región limitada por rectas y un eje: es un **triángulo**. Los vértices son los cortes de las rectas entre sí y con el eje (tarjeta **Intersección de gráficas y área limitada**).
@pista
Halla dónde se cortan las dos rectas y dónde corta al eje $x$ la segunda.
@trad
Las rectas se cortan: $2x = -x + 6 \Rightarrow 3x = 6 \Rightarrow x = 2$, $y = 4$. Vértice $P(2;\ 4)$.

$y = 2x$ corta al eje $x$ en $(0;\ 0)$. $y = -x + 6$ lo corta en $(6;\ 0)$.

Base sobre el eje $x$: de 0 a 6, mide 6. Altura: la ordenada de $P$, que es 4.

$$A = \frac{6 \cdot 4}{2} = 12$$

**Respuesta: 12 u² (A).** La B olvida dividir entre 2.
@fast
La altura del triángulo es la ordenada del punto de corte ($y = 4$) y la base es la distancia entre los cortes con el eje ($6 - 0$). No necesitas la ecuación completa de cada recta.
