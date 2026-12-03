@ejercicio
id: al-funciones-p01
tema: al-funciones
nivel: 4
pred: 2027-I
@q
En la figura, la recta $L$ tiene pendiente $\dfrac12$ y corta a la gráfica de $f(x) = |x - 2| + 1$ en los puntos $P$, ubicado sobre el eje $y$, y $Q$. Determina el área de la región sombreada (en u²).

@fig {"t":"geo","pts":{"P":[0,3],"Q":[8,7],"_V":[2,1]},"labpos":{"P":"E","Q":"SE"},"axes":{"x":[-3,9],"y":[-1,9],"step":1},"fn":[{"f":"abs(x-2)+1","dom":[-2.5,9]},{"f":"x/2+3","dom":[-3,9.4]}],"fill":[["P","Q","_V"]],"dots":["P","Q"],"txt":[{"at":[-1.5,5.7],"t":"f"},{"at":[9.2,6.8],"t":"L"}],"w":340}
@opts
A) 24
B) 12
C) 16
D) 8
E) 6
@ans B
@idea
$P$ es el punto de la gráfica de $f$ que está sobre el eje $y$: $P = (0;\ f(0))$. Con ese punto y la pendiente se escribe la **ecuación de la recta** $L$; al igualarla con la rama derecha de la «V» se obtiene $Q$. La región sombreada es un **triángulo** cuyos vértices son $P$, $Q$ y el vértice de la «V», $V(2;\ 1)$.
@pista
$f(0) = |0 - 2| + 1 = 3$, así que $L$ pasa por $(0;\ 3)$.
@trad
$P$ está sobre el eje $y$: $P = (0;\ f(0)) = (0;\ 3)$. La recta de pendiente $\frac12$ que pasa por $P$ es:

$$L:\ y = \frac{x}{2} + 3$$

$Q$ está en la rama derecha de la «V» ($x \ge 2$), donde $f(x) = x - 2 + 1 = x - 1$:

$$x - 1 = \frac{x}{2} + 3 \;\Rightarrow\; \frac{x}{2} = 4 \;\Rightarrow\; x = 8$$

Entonces $Q = (8;\ 7)$.

El vértice de la «V» es $V(2;\ 1)$, y la región es el triángulo $PQV$. Con la fórmula del área por coordenadas:

$$S = \frac12\,\big|\,x_P(y_Q - y_V) + x_Q(y_V - y_P) + x_V(y_P - y_Q)\,\big| = \frac12\,\big|\,0 + 8(1 - 3) + 2(3 - 7)\,\big| = \frac12\,|-24| = 12$$

**Respuesta: 12 u² (B).**
@fast
Corta el triángulo con la vertical $x = 2$, que pasa por el vértice $V$: allí $L$ vale $\frac22 + 3 = 4$, así que ese segmento mide $4 - 1 = 3$. El área es $\frac12\cdot 3\cdot(\text{distancia horizontal de } P \text{ a } Q) = \frac12\cdot 3\cdot 8 = 12$. Quien olvida el $\frac12$ marca 24.

@ejercicio
id: al-funciones-p02
tema: al-funciones
nivel: 4
pred: 2027-I
@q
«$S$» es el área (en u²) de la región limitada por las gráficas de las funciones:

$$f(x) = 2|x - 2| - 1\qquad\qquad g(x) = 8 - |x - 2|$$

Determina el valor de «$S$».
@opts
A) 54
B) 18
C) 36
D) 27
E) 45
@ans D
@idea
Las dos gráficas son «V» con vértice sobre la recta $x = 2$: la de $f$ se abre hacia arriba y la de $g$ hacia abajo. Se cortan en dos puntos simétricos respecto de $x = 2$ y encierran un **cuadrilátero de diagonales perpendiculares** (un deltoide), cuya área es $\dfrac{D\cdot d}{2}$.
@pista
Haz $t = |x - 2|$ e iguala: $2t - 1 = 8 - t$.
@trad
Vértices: $f(2) = -1$, así que el de $f$ es $(2;\ -1)$; $g(2) = 8$, así que el de $g$ es $(2;\ 8)$.

Intersecciones: con $t = |x - 2|$,

$$2t - 1 = 8 - t \;\Rightarrow\; 3t = 9 \;\Rightarrow\; t = 3$$

$|x - 2| = 3$ da $x = -1$ o $x = 5$, y en ambos $y = 8 - 3 = 5$. Los puntos son $(-1;\ 5)$ y $(5;\ 5)$.

@fig {"t":"geo","pts":{"A":[-1,5],"B":[2,-1],"C":[5,5],"D":[2,8]},"lab":{"A":"(−1; 5)","B":"(2; −1)","C":"(5; 5)","D":"(2; 8)"},"axes":{"x":[-3,7],"y":[-2,9],"step":1},"fn":[{"f":"2*abs(x-2)-1","dom":[-2,6]},{"f":"8-abs(x-2)","dom":[-3,7]}],"fill":[["A","B","C","D"]],"seg":[["A","C","dash"],["B","D","dash"]],"dots":["A","B","C","D"],"txt":[{"at":[6.4,6.2],"t":"f"},{"at":[6.6,3.9],"t":"g"}],"w":320}

La región es un cuadrilátero de diagonales perpendiculares: la vertical, de $(2;\ -1)$ a $(2;\ 8)$, mide 9; la horizontal, de $(-1;\ 5)$ a $(5;\ 5)$, mide 6.

$$S = \frac{9\cdot 6}{2} = 27$$

**Respuesta: 27 (D).**
@fast
Diagonal vertical: distancia entre los vértices, $8 - (-1) = 9$. Diagonal horizontal: $2t = 6$. Área: $\dfrac{9\cdot 6}{2} = 27$. Si olvidas dividir entre 2 obtienes el distractor 54.

@ejercicio
id: al-funciones-p03
tema: al-funciones
nivel: 5
pred: 2027-I
@q
Si el rango de la función

$$f(x) = \frac{2x^{2} + 5}{x^{2} + 1},\qquad x \in [-1;\ 2]$$

es $[a;\ b]$, determina el valor de $5a + b$.
@opts
A) 18
B) $\dfrac{33}{2}$
C) 15
D) 20
E) 13
@ans A
@idea
Se separa la **parte entera**, $f(x) = 2 + \dfrac{3}{x^{2} + 1}$, para que $x$ aparezca una sola vez, y el rango se arma desde el intervalo de $x$. La trampa: $[-1;\ 2]$ **contiene al 0**, así que $x^{2}$ va de 0 a 4 (no de 1 a 4).
@pista
Si $x \in [-1;\ 2]$, entonces $x^{2} \in [0;\ 4]$. Evaluar solo en los extremos $-1$ y $2$ no basta.
@trad
Separa la parte entera:

$$f(x) = \frac{2(x^{2} + 1) + 3}{x^{2} + 1} = 2 + \frac{3}{x^{2} + 1}$$

Como $-1 \le x \le 2$ y el intervalo contiene al 0, el menor valor de $x^{2}$ es 0 (en $x = 0$) y el mayor es 4 (en $x = 2$):

$$0 \le x^{2} \le 4 \;\Rightarrow\; 1 \le x^{2} + 1 \le 5$$

Invierte (cambia el sentido) y multiplica por 3:

$$\frac15 \le \frac{1}{x^{2} + 1} \le 1 \;\Rightarrow\; \frac35 \le \frac{3}{x^{2} + 1} \le 3$$

Suma 2:

$$\frac{13}{5} \le f(x) \le 5$$

@fig {"t":"geo","pts":{"M":[0,5],"N":[2,2.6],"K":[-1,3.5]},"lab":{"M":"(0; 5)","N":"(2; 13/5)","K":"(−1; 7/2)"},"labpos":{"M":"NE","K":"NO"},"axes":{"x":[-2,3],"y":[0,6],"step":1},"fn":[{"f":"(2*x*x+5)/(x*x+1)","dom":[-1,2]},{"f":"(2*x*x+5)/(x*x+1)","dom":[-2,-1],"dash":true},{"f":"(2*x*x+5)/(x*x+1)","dom":[2,3],"dash":true}],"dots":["M","N","K"],"w":300}

El rango es $\left[\dfrac{13}{5};\ 5\right]$: $a = \dfrac{13}{5}$ y $b = 5$. Entonces

$$5a + b = 13 + 5 = 18$$

**Respuesta: 18 (A).**
@fast
$2 + \dfrac{3}{x^{2} + 1}$ es máxima donde $x^{2}$ es mínimo ($x = 0$: vale 5) y mínima donde $x^{2}$ es máximo ($x = 2$: vale $\frac{13}{5}$). $5\cdot\frac{13}{5} + 5 = 18$. Evaluar solo en los extremos da $\left[\frac{13}{5};\ \frac72\right]$ y el distractor $\frac{33}{2}$.

@ejercicio
id: al-funciones-p04
tema: al-funciones
nivel: 3
pred: 2027-I
@q
La figura muestra la gráfica completa de una función $f$: un arco de parábola con vértice en $V(1;\ 4)$.

@fig {"t":"geo","pts":{"A":[-2,-5],"V":[1,4],"B":[4,-5]},"lab":{"A":"(−2; −5)","V":"V(1; 4)","B":"(4; −5)"},"axes":{"x":[-3,5],"y":[-6,5],"grid":true,"step":1},"fn":[{"f":"-x*x+2*x+3","dom":[-2,3.9703]}],"dots":["A","V"],"circ":[{"c":"B","r":0.18}],"w":340}

Determina el valor de verdad de las siguientes proposiciones:

I. $\text{Dom}(f) = [-2;\ 4\rangle$

II. $\text{Ran}(f) = \langle -5;\ 4]$

III. La ecuación $f(x) = 3$ tiene dos soluciones.
@opts
A) VVV
B) VFF
C) VFV
D) FFV
E) VVF
@ans C
@idea
En una gráfica, el **dominio** se lee en el eje $x$ (proyección horizontal) y el **rango** en el eje $y$ (proyección vertical). Un punto abierto quita su valor solo si ningún otro punto de la gráfica lo alcanza. Las soluciones de $f(x) = k$ son los cortes con la recta horizontal $y = k$.
@pista
El valor $y = -5$ se alcanza en $x = -2$, donde el punto es cerrado, aunque en $x = 4$ el punto sea abierto.
@trad
**I.** Proyecta la gráfica sobre el eje $x$: va desde $x = -2$ (punto cerrado) hasta $x = 4$ (punto abierto). $\text{Dom}(f) = [-2;\ 4\rangle$. **Verdadera.**

**II.** Proyecta sobre el eje $y$: el valor más alto es 4 (el vértice, incluido) y el más bajo es $-5$. Ese valor se alcanza en $x = -2$, donde el punto es cerrado; el punto abierto $(4;\ -5)$ no lo quita. $\text{Ran}(f) = [-5;\ 4]$. **Falsa.**

**III.** Traza la recta $y = 3$: corta al arco en $x = 0$ y en $x = 2$, ambos dentro del dominio (se leen en la cuadrícula). Hay dos soluciones. **Verdadera.**

Comprobación: la parábola de vértice $(1;\ 4)$ que pasa por $(-2;\ -5)$ es $f(x) = 4 - (x - 1)^{2}$, y $f(0) = f(2) = 3$.

**Respuesta: VFV (C).**

@ejercicio
id: al-funciones-p05
tema: al-funciones
nivel: 4
pred: 2027-I
@q
Determina la suma de los valores enteros que pertenecen al dominio de la función:

$$f(x) = \sqrt{12 + x - x^{2}}\cdot \ln\left(x^{2} - 2x - 3\right)$$
@opts
A) 1
B) 4
C) $-5$
D) 2
E) $-1$
@ans E
@idea
El **dominio** es la intersección de las condiciones de cada parte: la raíz cuadrada exige radicando **mayor o igual que cero**, y el logaritmo exige argumento **estrictamente positivo**.
@pista
Resuelve $12 + x - x^{2} \ge 0$ y $x^{2} - 2x - 3 > 0$, y luego interseca.
@trad
Raíz:

$$12 + x - x^{2} \ge 0 \;\Rightarrow\; x^{2} - x - 12 \le 0 \;\Rightarrow\; (x - 4)(x + 3) \le 0 \;\Rightarrow\; -3 \le x \le 4$$

Logaritmo:

$$x^{2} - 2x - 3 > 0 \;\Rightarrow\; (x - 3)(x + 1) > 0 \;\Rightarrow\; x < -1\ \text{ o }\ x > 3$$

Interseca las dos condiciones:

$$\text{Dom}(f) = [-3;\ -1\rangle \cup \langle 3;\ 4]$$

Enteros del dominio: $-3$, $-2$ y $4$. Suma: $-3 - 2 + 4 = -1$.

**Respuesta: $-1$ (E).**
@fast
La raíz deja los enteros de $-3$ a $4$. De ellos quita los que hacen $x^{2} - 2x - 3 \le 0$, que son los de $-1$ a $3$. Quedan $-3$, $-2$ y $4$: suma $-1$. Si pones «$\ge 0$» en el logaritmo, entran $-1$ y $3$ y sale el distractor 1.

@ejercicio
id: al-funciones-p06
tema: al-funciones
nivel: 4
pred: 2027-I
@q
Identifica la gráfica que corresponde a la función:

$$y = \frac{e^{x} - e^{-x}}{2}\,;\ \ \forall\, x \in \mathbb{R}$$

@fig {"t":"geo","pts":{"_a1":[-2.3,0],"_a2":[2.3,0],"_a3":[0,-2.3],"_a4":[0,2.3],"_b1":[3.7,0],"_b2":[8.3,0],"_b3":[6,-2.3],"_b4":[6,2.3],"_c1":[9.7,0],"_c2":[14.3,0],"_c3":[12,-2.3],"_c4":[12,2.3],"_d1":[0.7,-6],"_d2":[5.3,-6],"_d3":[3,-8.3],"_d4":[3,-3.7],"_e1":[6.7,-6],"_e2":[11.3,-6],"_e3":[9,-8.3],"_e4":[9,-3.7]},"seg":[["_a1","_a2","arrow"],["_a3","_a4","arrow"],["_b1","_b2","arrow"],["_b3","_b4","arrow"],["_c1","_c2","arrow"],["_c3","_c4","arrow"],["_d1","_d2","arrow"],["_d3","_d4","arrow"],["_e1","_e2","arrow"],["_e3","_e4","arrow"]],"fn":[{"f":"cosh(x)","dom":[-1.4,1.4]},{"f":"sinh(x-6)","dom":[4.5,7.5]},{"f":"-sinh(x-12)","dom":[10.5,13.5]},{"f":"exp(x-3)-7","dom":[0.8,4.1]},{"f":"-7","dom":[0.7,5.3],"dash":true},{"f":"tanh(x-9)-6","dom":[6.8,11.2]},{"f":"-5","dom":[6.7,11.3],"dash":true},{"f":"-7","dom":[6.7,11.3],"dash":true}],"txt":[{"at":[-2,2],"t":"a)"},{"at":[4,2],"t":"b)"},{"at":[10,2],"t":"c)"},{"at":[1,-4],"t":"d)"},{"at":[7,-4],"t":"e)"},{"at":[-0.4,0.75],"t":"1"},{"at":[2.55,-7.45],"t":"−1"},{"at":[8.6,-4.65],"t":"1"},{"at":[8.55,-7.45],"t":"−1"}],"w":480}
@opts
A) Gráfica a)
B) Gráfica b)
C) Gráfica c)
D) Gráfica d)
E) Gráfica e)
@ans B
@idea
Antes de graficar, **analiza la función**: ¿es par o impar?, ¿cuánto vale en $x = 0$?, ¿crece o decrece?, ¿qué pasa cuando $x$ crece mucho? Esta función es el **seno hiperbólico**: impar, pasa por el origen, es creciente y no tiene asíntotas horizontales.
@pista
Calcula $y(-x)$ y compárala con $y(x)$. Luego mira qué pasa con $y$ cuando $x$ es grande.
@trad
**Simetría.** Cambia $x$ por $-x$:

$$y(-x) = \frac{e^{-x} - e^{x}}{2} = -\,y(x)$$

La función es **impar**: su gráfica es simétrica respecto del origen. Esto descarta a), que es simétrica respecto del eje $y$, y d), que no tiene simetría (a la izquierda se pega a $y = -1$ y a la derecha sube sin límite).

**Valor en $x = 0$:** $y(0) = \dfrac{1 - 1}{2} = 0$. La gráfica pasa por el origen.

**Crecimiento.** Si $x > 0$, entonces $e^{x} > 1 > e^{-x}$ y $y > 0$: a la derecha del origen la gráfica está **sobre** el eje $x$. Esto descarta c), que es decreciente.

**Sin asíntotas.** Cuando $x$ crece, $e^{x}$ crece sin límite y $e^{-x}$ se acerca a 0, así que $y$ crece sin límite (por ejemplo, $y(3) \approx 10$). Esto descarta e), que queda atrapada entre $y = -1$ e $y = 1$.

La única gráfica impar, creciente y sin asíntotas es b).

**Respuesta: Gráfica b) (B).**
@fast
Dos pruebas: es impar (fuera a y d) y es positiva para $x > 0$ (fuera c). Entre b) y e), la e) nunca pasa de 1, pero $y(2) = \dfrac{e^{2} - e^{-2}}{2} \approx 3{,}6$. Queda b).
