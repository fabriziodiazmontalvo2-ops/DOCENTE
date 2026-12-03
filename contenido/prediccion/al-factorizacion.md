@ejercicio
id: al-factorizacion-p01
tema: al-factorizacion
nivel: 4
pred: 2027-I
@q
Luego de factorizar:

$$P(x) = (x+1)(x+2)(x+3)(x+4) - 24$$

determina el valor de verdad de las siguientes proposiciones:

I. Tiene dos factores primos lineales.

II. Tiene 6 factores algebraicos.

III. La suma de sus factores primos es $x^{2} + 7x + 15$.
@opts
A) VFV
B) VVV
C) FFV
D) VFF
E) FVV
@ans A
@idea
Es un producto de **cuatro factores lineales consecutivos**. Si se multiplican los extremos y los centrales, $(x+1)(x+4) = x^{2} + 5x + 4$ y $(x+2)(x+3) = x^{2} + 5x + 6$, aparece la misma expresión $x^{2} + 5x$: es un **cambio de variable**. Luego se cuentan los **factores algebraicos** con la fórmula (exponentes $+1$, multiplicados, menos 1).
@pista
Haz $t = x^{2} + 5x$ después de agrupar $(x+1)(x+4)$ y $(x+2)(x+3)$.
@trad
Agrupa los factores de modo que aparezca la misma expresión:

$$P(x) = \big[(x+1)(x+4)\big]\big[(x+2)(x+3)\big] - 24 = (x^{2} + 5x + 4)(x^{2} + 5x + 6) - 24$$

Con $t = x^{2} + 5x$:

$$P = (t + 4)(t + 6) - 24 = t^{2} + 10t = t(t + 10)$$

Regresa a $x$:

$$P(x) = (x^{2} + 5x)(x^{2} + 5x + 10) = x(x + 5)(x^{2} + 5x + 10)$$

El trinomio $x^{2} + 5x + 10$ es primo: su discriminante es $25 - 40 < 0$. Los factores primos son $x$, $x + 5$ y $x^{2} + 5x + 10$.

**I.** Los lineales son $x$ y $x + 5$: **verdadera**.

**II.** Con tres factores primos de exponente 1: $(1+1)(1+1)(1+1) - 1 = 7$ factores algebraicos, no 6: **falsa**.

**III.** $x + (x + 5) + (x^{2} + 5x + 10) = x^{2} + 7x + 15$: **verdadera**.

**Respuesta: VFV (A).**
@fast
En $(x+a)(x+a+1)(x+a+2)(x+a+3)$ siempre se agrupan extremos con extremos y centrales con centrales. Con 3 factores primos distintos hay $2^{3} - 1 = 7$ factores algebraicos, así que II es falsa: solo quedan A, C y D, y I es claramente verdadera.

@ejercicio
id: al-factorizacion-p02
tema: al-factorizacion
nivel: 3
pred: 2027-I
@q
Luego de factorizar el polinomio:

$$P(x) = x^{3} + 2x^{2} - 2x - 12$$

determina el valor de verdad de las siguientes proposiciones:

I. Tiene 2 factores primos.

II. La suma de coeficientes de un factor primo es 11.

III. Tiene 4 factores algebraicos.
@opts
A) VVV
B) VVF
C) VFV
D) FVF
E) FFV
@ans B
@idea
Un polinomio cúbico sin agrupación evidente se factoriza por **divisores binómicos (Ruffini)**: se prueban los divisores del término independiente $-12$. Luego se revisa si el cociente cuadrático todavía se factoriza (discriminante) y se cuentan los factores algebraicos.
@pista
Prueba $x = 2$.
@trad
Prueba $x = 2$: $8 + 8 - 4 - 12 = 0$. Entonces $(x - 2)$ es un factor. Por Ruffini (coeficientes $1;\ 2;\ -2;\ -12$ y raíz 2) el cociente es $x^{2} + 4x + 6$:

$$P(x) = (x - 2)(x^{2} + 4x + 6)$$

El trinomio no se factoriza en los reales porque su discriminante es $16 - 24 < 0$.

**I.** Los factores primos son $(x - 2)$ y $(x^{2} + 4x + 6)$: son 2, **verdadera**.

**II.** En $x^{2} + 4x + 6$ la suma de coeficientes es $1 + 4 + 6 = 11$: **verdadera**.

**III.** Factores algebraicos: $(1+1)(1+1) - 1 = 3$ (los dos primos y su producto), no 4: **falsa**.

**Respuesta: VVF (B).**
@fast
La suma de coeficientes de un factor es su valor en $x = 1$: para $x^{2} + 4x + 6$ da 11. Con 2 factores primos siempre hay $2^{2} - 1 = 3$ factores algebraicos.

@ejercicio
id: al-factorizacion-p03
tema: al-factorizacion
nivel: 5
pred: 2027-I
@q
Luego de factorizar el polinomio:

$$P(x) = x^{5} + x^{4} + 1$$

determina el valor de verdad de las siguientes proposiciones:

I. Tiene 3 factores primos.

II. Un factor primo es $x^{2} + x + 1$.

III. La suma de coeficientes del factor primo cúbico es 1.
@opts
A) VVV
B) VFV
C) FVF
D) FVV
E) FFV
@ans D
@idea
$x^{5} + x^{4} + 1$ no tiene raíces racionales, así que no sirve Ruffini. Se usa **sumar y restar términos** (quita y pon) para que aparezca $x^{2} + x + 1$ como factor común: $x^{3} - 1 = (x - 1)(x^{2} + x + 1)$ y bloques como $x^{3}(x^{2} + x + 1)$.
@pista
Suma y resta $x^{3}$, $x^{2}$ y $x$ para formar tres bloques con el factor $x^{2} + x + 1$.
@trad
Suma y resta $x^{3}$, $x^{2}$ y $x$:

$$P(x) = (x^{5} + x^{4} + x^{3}) - (x^{3} + x^{2} + x) + (x^{2} + x + 1)$$

Saca factor común en cada bloque:

$$P(x) = x^{3}(x^{2} + x + 1) - x(x^{2} + x + 1) + (x^{2} + x + 1) = (x^{2} + x + 1)(x^{3} - x + 1)$$

Los dos factores son primos: $x^{2} + x + 1$ tiene discriminante $1 - 4 < 0$, y $x^{3} - x + 1$ no tiene raíces racionales (sus únicos candidatos son $\pm1$, y al evaluarlo en $1$ y en $-1$ se obtiene $1 \neq 0$), así que no se puede partir en factores con coeficientes enteros.

**I.** Hay solo 2 factores primos: **falsa**.

**II.** $x^{2} + x + 1$ es uno de ellos: **verdadera**.

**III.** En $x^{3} - x + 1$ la suma de coeficientes es $1 - 1 + 1 = 1$: **verdadera**.

**Respuesta: FVV (D).**
@fast
Truco: si $\omega$ es raíz de $x^{2} + x + 1$, entonces $\omega^{3} = 1$ y $\omega^{5} + \omega^{4} + 1 = \omega^{2} + \omega + 1 = 0$. Por eso $x^{2} + x + 1$ divide a $P(x)$; el otro factor sale por división: $x^{3} - x + 1$.

@ejercicio
id: al-factorizacion-p04
tema: al-factorizacion
nivel: 4
pred: 2027-I
@q
Dada la suma de las fracciones:

$$E = \frac{1}{x^{2} + 2x} + \frac{1}{x^{2} + 6x + 8} + \frac{1}{x^{2} + 10x + 24} + \cdots + \frac{1}{x^{2} + 38x + 360}$$

donde $E = \dfrac{a}{x(x + b)}$, determina el valor de «$a + b$».
@opts
A) 40
B) 20
C) 30
D) 15
E) 25
@ans C
@idea
Cada denominador se **factoriza por aspa simple** en dos factores que se diferencian en 2: $(x + m)(x + m + 2)$. Entonces cada fracción se separa en una resta, $\dfrac{1}{(x+m)(x+m+2)} = \dfrac12\left(\dfrac{1}{x+m} - \dfrac{1}{x+m+2}\right)$, y la suma es **telescópica**. Ojo con el factor $\frac12$.
@pista
$x^{2} + 2x = x(x + 2)$, $x^{2} + 6x + 8 = (x + 2)(x + 4)$ y $x^{2} + 38x + 360 = (x + 18)(x + 20)$.
@trad
Factoriza los denominadores:

$$x(x+2),\quad (x+2)(x+4),\quad (x+4)(x+6),\ \ldots,\ (x+18)(x+20)$$

Como los factores se diferencian en 2, cada fracción se separa así:

$$\frac{1}{(x+m)(x+m+2)} = \frac{1}{2}\left(\frac{1}{x+m} - \frac{1}{x+m+2}\right)$$

Suma: se cancelan todos los términos intermedios.

$$E = \frac{1}{2}\left(\frac{1}{x} - \frac{1}{x+2} + \frac{1}{x+2} - \cdots - \frac{1}{x+20}\right) = \frac{1}{2}\left(\frac{1}{x} - \frac{1}{x+20}\right)$$

Opera:

$$E = \frac{1}{2}\cdot\frac{20}{x(x+20)} = \frac{10}{x(x+20)}$$

Comparando con $\dfrac{a}{x(x+b)}$: $a = 10$ y $b = 20$, así que $a + b = 30$.

**Respuesta: 30 (C).**
@fast
Una suma telescópica que va de $\dfrac{1}{x}$ a $\dfrac{1}{x+20}$ con saltos de 2 vale $\dfrac{1}{2}\cdot\dfrac{20}{x(x+20)}$. Si olvidas el $\frac12$ obtienes $a = 20$ y el distractor 40.

@ejercicio
id: al-factorizacion-p05
tema: al-factorizacion
nivel: 4
pred: 2027-I
@q
Al simplificar la expresión:

$$M = \frac{2}{x-1} - \frac{x+5}{x^{2} + x - 2} + \frac{3}{x+2}$$

se obtiene $M = \dfrac{a}{x + b}$. Determina el valor de «$a\cdot b$».
@opts
A) 6
B) 2
C) 4
D) $-8$
E) 8
@ans E
@idea
Para sumar fracciones algebraicas primero se **factorizan los denominadores**: $x^{2} + x - 2 = (x+2)(x-1)$ ya contiene a los otros dos, así que es el denominador común (MCM). Al final se factoriza el numerador para **simplificar**.
@pista
Factoriza $x^{2} + x - 2$ por aspa simple.
@trad
Factoriza: $x^{2} + x - 2 = (x+2)(x-1)$. Es el denominador común.

Lleva cada fracción a ese denominador:

$$M = \frac{2(x+2) - (x+5) + 3(x-1)}{(x+2)(x-1)}$$

Desarrolla el numerador (cuidado con el signo menos delante de $x + 5$):

$$2x + 4 - x - 5 + 3x - 3 = 4x - 4 = 4(x - 1)$$

Simplifica el factor $(x - 1)$:

$$M = \frac{4(x-1)}{(x+2)(x-1)} = \frac{4}{x+2}$$

Así $a = 4$, $b = 2$ y $a\cdot b = 8$.

**Respuesta: 8 (E).**
@fast
Como $M = \dfrac{a}{x+b}$ para todo $x$ permitido, evalúa en $x = 0$: $M = -2 - \dfrac{5}{-2} + \dfrac32 = 2$, y en $x = 2$: $M = 2 - \dfrac74 + \dfrac34 = 1$. De $\dfrac{a}{b} = 2$ y $\dfrac{a}{2+b} = 1$ sale $b = 2$, $a = 4$.

@ejercicio
id: al-factorizacion-p06
tema: al-factorizacion
nivel: 4
pred: 2027-I
@q
Los trinomios:

$$x^{2} + x - 12 \qquad\text{y}\qquad x^{2} - 7x + m$$

tienen un factor primo común. Halla la suma de todos los valores posibles de «$m$».
@opts
A) 12
B) $-44$
C) 56
D) $-32$
E) 32
@ans D
@idea
El primer trinomio se **factoriza por aspa simple** y sus factores primos son los únicos candidatos a factor común. Si $(x - r)$ es factor del segundo trinomio, por el **teorema del factor** $x = r$ lo anula. Hay que revisar **los dos** factores, porque cada uno da un valor de $m$.
@pista
$x^{2} + x - 12 = (x + 4)(x - 3)$.
@trad
Factoriza: $x^{2} + x - 12 = (x + 4)(x - 3)$. El factor común debe ser $(x - 3)$ o $(x + 4)$.

**Caso $(x - 3)$:** $x = 3$ anula el segundo trinomio: $9 - 21 + m = 0$, de donde $m = 12$. Comprueba: $x^{2} - 7x + 12 = (x - 3)(x - 4)$.

**Caso $(x + 4)$:** $x = -4$ lo anula: $16 + 28 + m = 0$, de donde $m = -44$. Comprueba: $x^{2} - 7x - 44 = (x + 4)(x - 11)$.

Los dos valores sirven. Su suma es $12 + (-44) = -32$.

**Respuesta: $-32$ (D).**
@fast
Si $r$ es raíz común, $r^{2} - 7r + m = 0$, o sea $m = 7r - r^{2}$. Con $r = 3$: $m = 12$; con $r = -4$: $m = -44$. Suma: $-32$.
