@ejercicio
id: al-ecuaciones-p01
tema: al-ecuaciones
nivel: 4
pred: 2027-I
@q
Las raíces de la ecuación $2x^{3} - 4x^{2} + 3x - 5 = 0$ son $\{a;\ b;\ c\}$. Determina el valor de:

$$E = (a+b)(b+c)(c+a)$$
@opts
A) 1
B) $\dfrac12$
C) $-\dfrac12$
D) $\dfrac{11}{2}$
E) $\dfrac52$
@ans B
@idea
$E$ es una expresión **simétrica** en las raíces, así que se calcula con las **relaciones de Cardano–Vieta** sin hallar las raíces. Se usa la identidad $(a+b)(b+c)(c+a) = (a+b+c)(ab+bc+ca) - abc$.
@pista
Para $Ax^{3} + Bx^{2} + Cx + D = 0$: suma $= -\dfrac{B}{A}$, suma de productos de dos en dos $= \dfrac{C}{A}$, producto $= -\dfrac{D}{A}$.
@trad
Por Cardano–Vieta, con $A = 2$, $B = -4$, $C = 3$, $D = -5$:

$$a + b + c = \frac{4}{2} = 2,\qquad ab + bc + ca = \frac{3}{2},\qquad abc = \frac{5}{2}$$

Usa la identidad:

$$(a+b)(b+c)(c+a) = (a+b+c)(ab+bc+ca) - abc$$

Reemplaza:

$$E = 2\cdot\frac{3}{2} - \frac{5}{2} = 3 - \frac{5}{2} = \frac{1}{2}$$

**Respuesta: $\dfrac12$ (B).**
@fast
Como $a + b + c = 2$: $a + b = 2 - c$, $b + c = 2 - a$, $c + a = 2 - b$. Entonces $E = (2-a)(2-b)(2-c)$. Si $P(x) = 2(x-a)(x-b)(x-c)$, eso es $\dfrac{P(2)}{2} = \dfrac{16 - 16 + 6 - 5}{2} = \dfrac12$.

@ejercicio
id: al-ecuaciones-p02
tema: al-ecuaciones
nivel: 5
pred: 2027-I
@q
Las raíces de la ecuación $x^{3} - 3x + 1 = 0$ son $\{a;\ b;\ c\}$. Determina el valor de:

$$E = \frac{a^{3}b^{3} + b^{3}c^{3} + c^{3}a^{3}}{abc}$$
@opts
A) $-24$
B) 27
C) $-27$
D) 24
E) 30
@ans D
@idea
El numerador es la **suma de cubos de los productos** $p = ab$, $q = bc$, $r = ca$. Con **Cardano–Vieta** se conocen $p + q + r$, $pq + qr + rp = abc(a+b+c)$ y $pqr = (abc)^{2}$, y la suma de cubos se arma con la identidad $p^{3} + q^{3} + r^{3} = (p+q+r)^{3} - 3(p+q+r)(pq+qr+rp) + 3pqr$.
@pista
Aquí no hay término en $x^{2}$: la suma de las raíces es cero.
@trad
Por Cardano–Vieta en $x^{3} + 0x^{2} - 3x + 1 = 0$:

$$a + b + c = 0,\qquad ab + bc + ca = -3,\qquad abc = -1$$

Sean $p = ab$, $q = bc$, $r = ca$. Entonces:

$$p + q + r = -3,\qquad pq + qr + rp = abc\,(a + b + c) = 0,\qquad pqr = (abc)^{2} = 1$$

Suma de cubos:

$$p^{3} + q^{3} + r^{3} = (-3)^{3} - 3(-3)(0) + 3(1) = -27 + 3 = -24$$

Divide entre $abc = -1$:

$$E = \frac{-24}{-1} = 24$$

**Respuesta: 24 (D).**
@fast
Como $pq + qr + rp = 0$, la identidad se reduce a $p^{3} + q^{3} + r^{3} = (p+q+r)^{3} + 3pqr = -27 + 3 = -24$. El signo final lo da $abc = -1$: $E = 24$.

@ejercicio
id: al-ecuaciones-p03
tema: al-ecuaciones
nivel: 4
pred: 2027-I
@q
Determina la suma de coeficientes de la ecuación polinomial mónica de menor grado, con coeficientes racionales, que tiene como una de sus raíces a $\sqrt{3} + \sqrt{5}$.
@opts
A) $-11$
B) 4
C) 34
D) $-7$
E) 11
@ans A
@idea
Para obtener coeficientes racionales hay que **eliminar los radicales** de $x = \sqrt3 + \sqrt5$ elevando al cuadrado dos veces: primero aparece $2\sqrt{15}$, se aísla y se vuelve a elevar. Así resulta una ecuación de cuarto grado (las otras raíces son $\pm\sqrt3 \pm \sqrt5$).
@pista
Eleva $x = \sqrt3 + \sqrt5$ al cuadrado y deja solo el término con radical.
@trad
Eleva al cuadrado:

$$x^{2} = 3 + 2\sqrt{15} + 5 = 8 + 2\sqrt{15} \;\Rightarrow\; x^{2} - 8 = 2\sqrt{15}$$

Eleva otra vez al cuadrado:

$$x^{4} - 16x^{2} + 64 = 4\cdot 15 = 60 \;\Rightarrow\; x^{4} - 16x^{2} + 4 = 0$$

Es mónica, de coeficientes racionales y de menor grado (con grado 2 no se puede, porque al elevar una sola vez siempre queda $\sqrt{15}$).

Suma de coeficientes:

$$1 - 16 + 4 = -11$$

**Respuesta: $-11$ (A).**
@fast
La suma de coeficientes es el valor del polinomio en $x = 1$: $1 - 16 + 4 = -11$. Ojo con el 2 de $2\sqrt{15}$: al elevar da $4\cdot15 = 60$; quien usa 15 llega a $x^{4} - 16x^{2} + 49$ y al distractor 34.

@ejercicio
id: al-ecuaciones-p04
tema: al-ecuaciones
nivel: 4
pred: 2027-I
@q
La ecuación cuadrática $x^{2} - 6x + 2m - 1 = 0$ tiene raíces reales y diferentes, mientras que $x^{2} + 2x + m - 2 = 0$ tiene raíces complejas (no reales). Si «$m$» es un número entero, determina el producto de las raíces de la primera ecuación.
@opts
A) 4
B) 9
C) 6
D) 5
E) 7
@ans E
@idea
La naturaleza de las raíces la decide el **discriminante** $\Delta = b^{2} - 4ac$: raíces reales y diferentes si $\Delta > 0$; complejas (no reales) si $\Delta < 0$. Las dos condiciones encierran a $m$ en un intervalo. Luego el producto de raíces sale de **Cardano–Vieta**: $\dfrac{c}{a}$.
@pista
Plantea $\Delta_1 > 0$ para la primera ecuación y $\Delta_2 < 0$ para la segunda.
@trad
Primera ecuación (reales y diferentes):

$$\Delta_1 = 36 - 4(2m - 1) = 40 - 8m > 0 \;\Rightarrow\; m < 5$$

Segunda ecuación (complejas):

$$\Delta_2 = 4 - 4(m - 2) = 12 - 4m < 0 \;\Rightarrow\; m > 3$$

Juntas: $3 < m < 5$. El único entero es $m = 4$.

La primera ecuación queda $x^{2} - 6x + 7 = 0$, y el producto de sus raíces es $\dfrac{7}{1} = 7$.

**Respuesta: 7 (E).**
@fast
$m < 5$ y $m > 3$ dejan solo $m = 4$. Producto de raíces $= 2m - 1 = 7$. (El 4 es $m$ y el 6 es la suma de raíces: son los distractores.)

@ejercicio
id: al-ecuaciones-p05
tema: al-ecuaciones
nivel: 3
pred: 2027-I
@q
Al resolver la ecuación:

$$x - \frac{2}{x-1} = 3$$

una de sus raíces tiene la forma $a + \sqrt{b}$, con $a$ y $b$ enteros positivos. Determina el valor de $a^{2} + b^{2}$.
@opts
A) 7
B) 29
C) 13
D) 5
E) 10
@ans C
@idea
Es una ecuación fraccionaria que, al multiplicar por el denominador $x - 1$ (con $x \neq 1$), se convierte en una **ecuación cuadrática**. Como no se factoriza con enteros, se resuelve con la **fórmula general** y aparece la raíz irracional.
@pista
Multiplica toda la ecuación por $(x - 1)$.
@trad
Con $x \neq 1$, multiplica por $(x - 1)$:

$$x(x - 1) - 2 = 3(x - 1) \;\Rightarrow\; x^{2} - x - 2 = 3x - 3 \;\Rightarrow\; x^{2} - 4x + 1 = 0$$

Fórmula general:

$$x = \frac{4 \pm \sqrt{16 - 4}}{2} = \frac{4 \pm 2\sqrt3}{2} = 2 \pm \sqrt3$$

Ninguna raíz es 1, así que ambas valen. La raíz $2 + \sqrt3$ tiene la forma $a + \sqrt{b}$ con $a = 2$ y $b = 3$:

$$a^{2} + b^{2} = 4 + 9 = 13$$

**Respuesta: 13 (C).**
@fast
Completa cuadrados en $x^{2} - 4x + 1 = 0$: $(x - 2)^{2} = 3$, luego $x = 2 \pm \sqrt3$ y $4 + 9 = 13$.
