@ejercicio
id: al-inecuaciones-p01
tema: al-inecuaciones
nivel: 4
pred: 2027-I
@q
Si el conjunto solución de la inecuación

$$\sqrt{x + 6} > x$$

es de la forma $[a;\ b\rangle$, determina el valor de $a^{2} + b^{2}$.
@opts
A) 13
B) 9
C) 45
D) 36
E) 27
@ans C
@idea
En $\sqrt{A} > B$ se separan **dos casos según el signo de $B$**, sin olvidar el **dominio** $A \ge 0$. Si $B < 0$, la desigualdad se cumple sola (una raíz nunca es negativa); si $B \ge 0$, se pueden elevar ambos lados al cuadrado.
@pista
Primero el dominio: $x + 6 \ge 0$. Luego separa los casos $x < 0$ y $x \ge 0$.
@trad
Dominio: $x + 6 \ge 0 \Rightarrow x \ge -6$.

**Caso 1:** $x < 0$. El lado izquierdo es mayor o igual que 0 y el derecho es negativo: la desigualdad se cumple siempre. Con el dominio queda $[-6;\ 0\rangle$.

**Caso 2:** $x \ge 0$. Ambos lados son no negativos; eleva al cuadrado:

$$x + 6 > x^{2} \;\Rightarrow\; x^{2} - x - 6 < 0 \;\Rightarrow\; (x - 3)(x + 2) < 0 \;\Rightarrow\; -2 < x < 3$$

Con $x \ge 0$ queda $[0;\ 3\rangle$.

Une los dos casos:

$$\text{CS} = [-6;\ 0\rangle \cup [0;\ 3\rangle = [-6;\ 3\rangle$$

Así $a = -6$, $b = 3$ y $a^{2} + b^{2} = 36 + 9 = 45$.

**Respuesta: 45 (C).**
@fast
Piensa en las gráficas: $y = \sqrt{x + 6}$ nace en $(-6;\ 0)$ y va por encima de la recta $y = x$ hasta que se cortan, donde $\sqrt{x + 6} = x$ con $x \ge 0$, es decir, en $x = 3$. CS $= [-6;\ 3\rangle$ y $36 + 9 = 45$. Quien solo eleva al cuadrado obtiene $\langle -2;\ 3\rangle$ y marca 13.

@ejercicio
id: al-inecuaciones-p02
tema: al-inecuaciones
nivel: 4
pred: 2027-I
@q
Determina el conjunto solución de la inecuación:

$$\frac{|2x - 1| - |x + 4|}{x^{2} - 9} \le 0$$
@opts
A) $\langle -3;\ -1] \cup \langle 3;\ 5]$
B) $[-3;\ -1] \cup [3;\ 5]$
C) $\langle -\infty;\ -3\rangle \cup [-1;\ 3\rangle \cup [5;\ +\infty\rangle$
D) $\langle -3;\ -1\rangle \cup \langle 3;\ 5\rangle$
E) $[-1;\ 3\rangle \cup [5;\ +\infty\rangle$
@ans A
@idea
Una **diferencia de valores absolutos** $|A| - |B|$ tiene el **mismo signo** que $A^{2} - B^{2} = (A - B)(A + B)$, porque $|A| - |B| = \dfrac{A^{2} - B^{2}}{|A| + |B|}$ y ese denominador es positivo. Así la inecuación se vuelve **racional** y se resuelve por **puntos críticos**.
@pista
Cambia $|2x - 1| - |x + 4|$ por $(2x - 1)^{2} - (x + 4)^{2}$, que tiene el mismo signo, y factoriza.
@trad
Como $|A| - |B|$ y $A^{2} - B^{2}$ tienen el mismo signo, la inecuación equivale a:

$$\frac{(2x - 1)^{2} - (x + 4)^{2}}{x^{2} - 9} \le 0$$

Factoriza el numerador como diferencia de cuadrados:

$$(2x - 1 - x - 4)(2x - 1 + x + 4) = (x - 5)(3x + 3) = 3(x - 5)(x + 1)$$

El denominador es $(x - 3)(x + 3)$. Queda:

$$\frac{(x - 5)(x + 1)}{(x - 3)(x + 3)} \le 0$$

Puntos críticos: $-3,\ -1,\ 3,\ 5$. Los del denominador ($\pm 3$) van abiertos; los del numerador ($-1$ y $5$), cerrados.

Signos por tramos (empezando por la derecha con $+$):

- $x > 5$: positivo
- $3 < x < 5$: negativo
- $-1 < x < 3$: positivo
- $-3 < x < -1$: negativo
- $x < -3$: positivo

Se toman los tramos negativos y los ceros del numerador:

$$\text{CS} = \langle -3;\ -1] \cup \langle 3;\ 5]$$

**Respuesta: $\langle -3;\ -1] \cup \langle 3;\ 5]$ (A).**
@fast
Descarta con valores: $x = 0$ da $\dfrac{1 - 4}{-9} > 0$, no es solución (fuera C y E). $x = \pm 3$ anulan el denominador (fuera B). $x = 5$ da $\dfrac{9 - 9}{16} = 0$, que sí cumple $\le 0$ (fuera D). Queda A.

@ejercicio
id: al-inecuaciones-p03
tema: al-inecuaciones
nivel: 5
pred: 2027-I
@q
¿Cuántos números enteros verifican la inecuación?

$$\frac{\sqrt{9 - x^{2}}\,(x + 5)}{x - 1} \le 0$$
@opts
A) 4
B) 5
C) 3
D) 6
E) 7
@ans B
@idea
El radical exige $9 - x^{2} \ge 0$ y el denominador, $x \ne 1$. Donde la raíz **vale cero** ($x = \pm 3$) toda la expresión vale 0 y **sí cumple** «$\le 0$». En el resto del dominio la raíz es positiva y solo importa el signo de $\dfrac{x + 5}{x - 1}$.
@pista
Separa los puntos donde $\sqrt{9 - x^{2}} = 0$ del resto del dominio, donde la raíz es positiva.
@trad
Dominio: $9 - x^{2} \ge 0 \Rightarrow -3 \le x \le 3$, y además $x \ne 1$.

**Caso 1:** la raíz vale cero, $x = -3$ o $x = 3$. La expresión vale 0 y cumple $\le 0$: ambos son solución.

**Caso 2:** $-3 < x < 3$, con $x \ne 1$. La raíz es positiva, así que basta $\dfrac{x + 5}{x - 1} \le 0$. En este tramo $x + 5 > 0$, entonces hace falta $x - 1 < 0$, es decir, $x < 1$. Queda $\langle -3;\ 1\rangle$.

Conjunto solución:

$$\text{CS} = [-3;\ 1\rangle \cup \{3\}$$

Enteros: $-3,\ -2,\ -1,\ 0$ y $3$. Son 5.

**Respuesta: 5 (B).**
@fast
Dentro de $[-3;\ 3]$ el factor $x + 5$ siempre es positivo, así que el signo lo decide $x - 1$: negativo si $x < 1$. Cuenta $-3, -2, -1, 0$ y agrega $x = 3$, que anula la raíz: 5. Olvidar el 3 aislado da el distractor 4.

@ejercicio
id: al-inecuaciones-p04
tema: al-inecuaciones
nivel: 4
pred: 2027-I
@q
Si el conjunto solución de la inecuación

$$|2x - 3| + |x + 1| \le 7$$

es $[a;\ b]$, determina el valor de $a\cdot b$.
@opts
A) $-3$
B) $-9$
C) 5
D) $-5$
E) $-4$
@ans D
@idea
Con dos valores absolutos se trabaja **por zonas**: los puntos críticos $x = \frac32$ (donde $2x - 3 = 0$) y $x = -1$ (donde $x + 1 = 0$) dividen la recta en tres tramos. En cada tramo se quitan las barras con el signo que corresponde y se resuelve una inecuación lineal.
@pista
Zonas: $x < -1$, $-1 \le x < \frac32$ y $x \ge \frac32$.
@trad
**Zona 1:** $x < -1$. Las dos expresiones son negativas:

$$-(2x - 3) - (x + 1) = -3x + 2 \le 7 \;\Rightarrow\; x \ge -\frac53$$

Queda $\left[-\dfrac53;\ -1\right\rangle$.

**Zona 2:** $-1 \le x < \frac32$. Solo $2x - 3$ es negativa:

$$-(2x - 3) + (x + 1) = -x + 4 \le 7 \;\Rightarrow\; x \ge -3$$

Toda la zona cumple: $\left[-1;\ \dfrac32\right\rangle$.

**Zona 3:** $x \ge \frac32$. Las dos son no negativas:

$$(2x - 3) + (x + 1) = 3x - 2 \le 7 \;\Rightarrow\; x \le 3$$

Queda $\left[\dfrac32;\ 3\right]$.

Une las zonas: $\text{CS} = \left[-\dfrac53;\ 3\right]$. Así $a = -\dfrac53$, $b = 3$ y

$$a\cdot b = -\frac53\cdot 3 = -5$$

**Respuesta: $-5$ (D).**
@fast
$|2x - 3| + |x + 1|$ baja hasta $x = \frac32$ y luego sube; en $x = -1$ vale $5 \le 7$, así que los extremos salen de las zonas de los costados: $3x - 2 = 7 \Rightarrow x = 3$ y $-3x + 2 = 7 \Rightarrow x = -\frac53$. Producto: $-5$. Juntar las barras como $|3x - 2| \le 7$ es un error: da $[-1;\ 3]$ y el distractor $-3$.

@ejercicio
id: al-inecuaciones-p05
tema: al-inecuaciones
nivel: 4
pred: 2027-I
@q
Si $x \in [1;\ 4\rangle$, ¿a qué intervalo pertenece la expresión $\dfrac{x + 5}{x + 2}$?
@opts
A) $\left[\tfrac32;\ 2\right\rangle$
B) $\langle 1;\ 3\rangle$
C) $\left[\tfrac32;\ 2\right]$
D) $\left\langle \tfrac12;\ 1\right]$
E) $\left\langle \tfrac32;\ 2\right]$
@ans E
@idea
Para **acotar** una fracción que tiene $x$ arriba y abajo, primero se separa la parte entera: $\dfrac{x + 5}{x + 2} = 1 + \dfrac{3}{x + 2}$. Así $x$ aparece una sola vez y la expresión se arma paso a paso desde el intervalo de $x$. Al **invertir** cambia el sentido de la desigualdad y los extremos se intercambian, con sus corchetes.
@pista
Escribe $\dfrac{x + 5}{x + 2} = 1 + \dfrac{3}{x + 2}$.
@trad
Separa la parte entera:

$$\frac{x + 5}{x + 2} = \frac{(x + 2) + 3}{x + 2} = 1 + \frac{3}{x + 2}$$

Parte de $1 \le x < 4$ y suma 2:

$$3 \le x + 2 < 6$$

Invierte (todos son positivos): cambia el sentido y los extremos se intercambian:

$$\frac16 < \frac{1}{x + 2} \le \frac13$$

Multiplica por 3 y suma 1:

$$\frac12 < \frac{3}{x + 2} \le 1 \;\Rightarrow\; \frac32 < 1 + \frac{3}{x + 2} \le 2$$

La expresión pertenece a $\left\langle \dfrac32;\ 2\right]$.

**Respuesta: $\left\langle \frac32;\ 2\right]$ (E).**
@fast
$1 + \dfrac{3}{x + 2}$ es decreciente: en $x = 1$ (incluido) vale 2 y cuando $x$ se acerca a 4 (excluido) se acerca a $\frac32$. Por eso el corchete cerrado queda en el 2: $\left\langle \frac32;\ 2\right]$. Dividir los extremos por separado, $\frac{1 + 5}{4 + 2}$ y $\frac{4 + 5}{1 + 2}$, es el error que lleva a B.

@ejercicio
id: al-inecuaciones-p06
tema: al-inecuaciones
nivel: 3
pred: 2027-I
@q
Sea $\lfloor x \rfloor$ el máximo entero de $x$ ($\lfloor x \rfloor = n \iff n \le x < n + 1$, con $n \in \mathbb{Z}$). Si el conjunto solución de la inecuación

$$\lfloor x \rfloor^{2} - \lfloor x \rfloor - 6 < 0$$

es $[a;\ b\rangle$, determina el valor de $a^{2} + b^{2}$.
@opts
A) 10
B) 13
C) 5
D) 8
E) 18
@ans A
@idea
Se trata $\lfloor x \rfloor$ como una incógnita $n$: se resuelve la **inecuación cuadrática** en $n$, se toman solo los **enteros** que la cumplen y luego se vuelve a $x$ con la definición $n \le x < n + 1$.
@pista
Haz $n = \lfloor x \rfloor$ y factoriza $n^{2} - n - 6$.
@trad
Sea $n = \lfloor x \rfloor$, que es un número entero:

$$n^{2} - n - 6 < 0 \;\Rightarrow\; (n - 3)(n + 2) < 0 \;\Rightarrow\; -2 < n < 3$$

Como $n$ es entero: $n \in \{-1;\ 0;\ 1;\ 2\}$.

Vuelve a $x$: $\lfloor x \rfloor = -1$ da $x \in [-1;\ 0\rangle$, y así hasta $\lfloor x \rfloor = 2$, que da $x \in [2;\ 3\rangle$. Juntos:

$$-1 \le \lfloor x \rfloor \le 2 \;\Rightarrow\; -1 \le x < 3$$

Así $a = -1$, $b = 3$ y $a^{2} + b^{2} = 1 + 9 = 10$.

**Respuesta: 10 (A).**
@fast
$\lfloor x \rfloor$ entre $-1$ y $2$ equivale a $x \in [-1;\ 3\rangle$: el extremo derecho es el último entero más 1, abierto. $1 + 9 = 10$. Resolver como si no hubiera máximo entero da $\langle -2;\ 3\rangle$ y el distractor 13.
