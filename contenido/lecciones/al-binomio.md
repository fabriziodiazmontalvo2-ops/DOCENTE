@leccion al-binomio
titulo: Factorial y binomio de Newton
resumen: Aprenderás a operar con factoriales y números combinatorios y a usar el término general del binomio de Newton para hallar un término cualquiera, el central, el independiente y las sumas de coeficientes.
prerrequisitos: al-exponentes

@examen
La UNCP trae casi cada año una pregunta de este tema. Los modelos son:

- **Factoriales:** simplificar $\dfrac{(n+2)!}{n!}$, resolver $\dfrac{8!}{n!\,m!} = 14$ o sumas con factoriales que se cancelan.
- **Término de lugar $k$:** «el coeficiente del término de lugar 14 en un binomio a la 16».
- **Término independiente o término con una potencia dada de $x$:** casi siempre con un binomio del tipo $\left(x^a + \dfrac{1}{x^b}\right)^n$.
- **Suma de coeficientes:** se reemplaza $x = 1$ (y $y = 1$) y se obtiene una potencia sencilla.
- **Término central** o términos equidistantes de los extremos.

Si ves un binomio elevado a un exponente grande y te piden «el término…», usa la fórmula del término general.

@teoria Factorial de un número
El **factorial** de $n$ es el producto de todos los enteros desde 1 hasta $n$:

$$n! = n\cdot(n-1)\cdot(n-2)\cdots 2\cdot 1 \qquad\quad 0! = 1,\quad 1! = 1$$

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $n!$ | 1 | 1 | 2 | 6 | 24 | 120 | 720 | 5 040 |

La propiedad que más se usa: $n! = n\cdot(n-1)!$. Sirve para **desarrollar el factorial mayor** hasta el menor y simplificar.

> **Ejemplo:** $\dfrac{(n+2)!}{n!} = \dfrac{(n+2)(n+1)\,n!}{n!} = (n+2)(n+1)$. Si vale 90, entonces $(n+2)(n+1) = 90 = 10\cdot 9$ y $n = 8$.

> **Ojo:** $(a + b)! \neq a! + b!$ y $(2n)! \neq 2\cdot n!$. El factorial no se distribuye.

@teoria Número combinatorio
El **número combinatorio** $\dbinom{n}{k}$ (se lee «$n$ sobre $k$» o $C_k^n$) cuenta de cuántas formas se eligen $k$ elementos de un grupo de $n$, sin importar el orden:

$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!} \qquad (0 \le k \le n)$$

> **Ejemplo:** $\dbinom{10}{2} = \dfrac{10!}{2!\,8!} = \dfrac{10\cdot 9}{2} = 45$.

Propiedades que ahorran cuentas:

$$\binom{n}{0} = \binom{n}{n} = 1 \qquad \binom{n}{1} = n \qquad \binom{n}{k} = \binom{n}{n-k} \qquad \binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$$

> **Truco:** para $\dbinom{16}{13}$ no calcules con 13: usa $\dbinom{16}{13} = \dbinom{16}{3} = \dfrac{16\cdot15\cdot14}{3\cdot2\cdot1} = 560$.

@teoria Binomio de Newton y término general
Para $n$ entero positivo:

$$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k}\, a^{\,n-k}\, b^{\,k}$$

Tiene **$n + 1$ términos**. Los exponentes de $a$ bajan de $n$ a 0 y los de $b$ suben de 0 a $n$, y en cada término suman $n$.

El **término de lugar $k + 1$** (el que lleva $b^k$) es:

$$T_{k+1} = \binom{n}{k}\, a^{\,n-k}\, b^{\,k}$$

> **Ejemplo:** el tercer término de $(2x - 3)^5$ ($k = 2$): $T_3 = \dbinom{5}{2}(2x)^3(-3)^2 = 10\cdot 8x^3\cdot 9 = 720x^3$.

> **Ojo:** el lugar es $k + 1$, no $k$. Para el término de lugar 14, $k = 13$. El **coeficiente** es todo lo que multiplica a la parte literal, con su signo: $\dbinom{n}{k}$ por los números elevados.

Si el binomio es una **resta**, los términos alternan de signo: $+,\ -,\ +,\ -\dots$ (el signo de $T_{k+1}$ es $(-1)^k$).

@teoria Término central y términos equidistantes
- Si $n$ es **par**, hay un solo término central, de lugar $\dfrac{n}{2} + 1$.
- Si $n$ es **impar**, hay dos términos centrales, de lugares $\dfrac{n+1}{2}$ y $\dfrac{n+3}{2}$.

> **Ejemplo:** $(2x + y)^6$ tiene 7 términos y el central es el cuarto: $T_4 = \dbinom{6}{3}(2x)^3y^3 = 20\cdot 8\,x^3y^3 = 160x^3y^3$.

Dos términos son **equidistantes** de los extremos si el lugar del uno desde el inicio es igual al lugar del otro desde el final. Sus coeficientes combinatorios son **iguales** ($\dbinom{n}{k} = \dbinom{n}{n-k}$). El lugar $k$ desde el inicio es el lugar $n + 2 - k$ desde el final.

@teoria Término independiente y término con una potencia dada
En binomios con $\dfrac{1}{x}$, el término general queda como una **sola potencia de $x$**. Se iguala esa potencia a lo que pide el problema.

**Paso a paso** para $\left(x^2 + \dfrac{1}{x}\right)^9$:

1. Escribe $T_{k+1} = \dbinom{9}{k}(x^2)^{9-k}\left(x^{-1}\right)^k$.
2. Junta los exponentes de $x$: $x^{18 - 2k - k} = x^{18 - 3k}$.
3. **Independiente** significa $x^0$: $18 - 3k = 0 \Rightarrow k = 6$.
4. Reemplaza: $T_7 = \dbinom{9}{6} = 84$.

> **Ejemplo:** el término independiente de $\left(x^2 + \dfrac{1}{x}\right)^9$ es $84$ y ocupa el lugar $7$.

Si piden un **término en $x^m$**, plantea $18 - 3k = m$ y despeja $k$ (debe salir un entero entre 0 y $n$).

@teoria Suma de coeficientes
La **suma de los coeficientes** del desarrollo de un polinomio se obtiene reemplazando cada variable por 1:

$$\text{suma de coeficientes de } (ax + by)^n = (a + b)^n$$

> **Ejemplo:** la suma de coeficientes de $(2x + 3y)^4$ es $(2 + 3)^4 = 625$.

Para la suma de **todos** los coeficientes combinatorios de $(1 + x)^n$ (con $x = 1$):

$$\binom{n}{0} + \binom{n}{1} + \cdots + \binom{n}{n} = 2^n$$

> **Truco:** la suma de coeficientes con signo $(a - b)^n$ vale $(a - b)^n$. Si $a = b$, la suma es **cero**.

@formulas
- $n! = n(n-1)!$; $\quad 0! = 1! = 1$
- $\dbinom{n}{k} = \dfrac{n!}{k!(n-k)!}$; $\quad \dbinom{n}{k} = \dbinom{n}{n-k}$; $\quad \dbinom{n}{k} + \dbinom{n}{k+1} = \dbinom{n+1}{k+1}$
- $(a + b)^n$ tiene $n + 1$ términos
- $T_{k+1} = \dbinom{n}{k}a^{n-k}b^k$
- Central: lugar $\dfrac{n}{2} + 1$ si $n$ es par
- Término independiente: iguala el exponente de $x$ a 0
- Suma de coeficientes: reemplaza las variables por 1; $\sum \dbinom{n}{k} = 2^n$

@errores
- Usar $T_k$ en lugar de $T_{k+1}$ al armar la fórmula.
- Olvidar el signo negativo en un binomio de resta o no elevarlo a la $k$.
- Calcular $\dbinom{n}{k}$ con $k$ grande en lugar de usar $\dbinom{n}{n-k}$.
- Olvidar que el exponente de $\dfrac{1}{x}$ es negativo ($x^{-1}$) al juntar potencias.
- Confundir el **coeficiente** con el **término** (el término incluye la parte literal).
- Pensar que $(a+b)!$ es $a! + b!$.

@ejemplo De la teoría al ejercicio: ecuación con factoriales
@q
Si $\dfrac{(n+2)!}{n!} = 90$, halla $n$.
@idea
Hay un factorial «grande» entre uno «chico»: se aplica **Factorial de un número**, desarrollando $(n+2)!$ hasta llegar a $n!$.
@trad
Desarrolla: $(n+2)! = (n+2)(n+1)\,n!$.

Reemplaza y simplifica $n!$: $(n+2)(n+1) = 90$.

Busca dos números consecutivos cuyo producto sea 90: $10\cdot 9$. Entonces $n + 2 = 10$ y $n = 8$.

**Respuesta: $n = 8$.**
@fast
Piensa en productos de consecutivos: $90 = 9\cdot 10$. El mayor de los dos es $n + 2$, entonces $n = 10 - 2 = 8$. Comprueba: $\dfrac{10!}{8!} = 10\cdot 9 = 90$.

@ejemplo Coeficiente del término de lugar $k$
@q
Halla el coeficiente del término de lugar 14 en el desarrollo de $(x + 1)^{16}$.
@idea
Se aplica el **término general** $T_{k+1}$ con $n = 16$. «Lugar 14» significa $k + 1 = 14$.
@trad
Como $k + 1 = 14$, entonces $k = 13$.

$$T_{14} = \binom{16}{13}\,x^{3}\cdot 1^{13}$$

El coeficiente es $\dbinom{16}{13} = \dbinom{16}{3} = \dfrac{16\cdot 15\cdot 14}{6} = 560$.

**Respuesta: 560.**
@fast
Cuando el binomio es $(x + 1)^n$, el término de lugar 14 tiene coeficiente $\dbinom{16}{13}$. Pasa a $\dbinom{16}{3}$ para operar con números chicos: $\dfrac{3360}{6} = 560$.

@ejemplo Término independiente
@q
Halla el término independiente de $\left(x^2 - \dfrac{1}{x}\right)^6$.
@idea
Se pide la parte sin $x$: **Término independiente**. Se escribe $T_{k+1}$ con exponentes negativos y se iguala a 0 el exponente de $x$.
@trad
$$T_{k+1} = \binom{6}{k}(x^2)^{6-k}\left(-x^{-1}\right)^k = \binom{6}{k}(-1)^k x^{12 - 2k - k} = \binom{6}{k}(-1)^k x^{12 - 3k}$$

Independiente: $12 - 3k = 0 \Rightarrow k = 4$.

$$T_5 = \binom{6}{4}(-1)^4 = 15\cdot 1 = 15$$

**Respuesta: 15.**
@fast
Como el exponente de $x$ baja de 3 en 3 desde 12, llega a 0 al cuarto salto: $k = 4$. $(-1)^4 = +1$, así que el término es $\dbinom{6}{4} = \dbinom{6}{2} = 15$.

@ejercicio
id: al-binomio-e01
nivel: 1
diag: si
@q
Calcula $\dfrac{10!}{8!\cdot 2!}$.
@opts
A) 90
B) 5
C) 45
D) 20
E) 55
@ans C
@idea
Factorial mayor entre menores: se desarrolla $10!$ hasta $8!$ (**factorial de un número**). Es el número combinatorio $\dbinom{10}{2}$.
@trad
$10! = 10\cdot 9\cdot 8!$. Simplifica $8!$:

$$\frac{10\cdot 9\cdot 8!}{8!\cdot 2!} = \frac{90}{2} = 45$$

**Respuesta: 45 (C).** El 90 olvida dividir entre $2!$.

@ejercicio
id: al-binomio-e02
nivel: 1
@q
Halla el coeficiente del tercer término en el desarrollo de $(x + 3)^5$.
@opts
A) 10
B) 30
C) 270
D) 45
E) 90
@ans E
@idea
Término de lugar $k+1 = 3$: **binomio de Newton y término general** con $n = 5$, $k = 2$.
@trad
$$T_3 = \binom{5}{2}x^{3}\cdot 3^{2} = 10\cdot 9\,x^3 = 90x^3$$

El coeficiente es 90.

**Respuesta: 90 (E).** El 10 es solo el número combinatorio; hay que multiplicar por $3^2$.

@ejercicio
id: al-binomio-e03
nivel: 2
diag: si
@q
Halla el coeficiente del término de lugar 14 en el desarrollo de $(x + 1)^{16}$.
@opts
A) 560
B) 120
C) 1 820
D) 455
E) 16
@ans A
@idea
Lugar 14 significa $k + 1 = 14$, o sea $k = 13$: **término general** del binomio de Newton con $n = 16$.
@trad
$T_{14} = \dbinom{16}{13}x^3\cdot 1^{13}$, así que el coeficiente es $\dbinom{16}{13}$.

Usa la simetría: $\dbinom{16}{13} = \dbinom{16}{3} = \dfrac{16\cdot15\cdot14}{3\cdot2\cdot1} = \dfrac{3\,360}{6} = 560$.

**Respuesta: 560 (A).** Las trampas son $\dbinom{16}{4} = 1\,820$ (usar $k=12$) y $\dbinom{15}{3} = 455$.
@fast
En $(x + 1)^n$ el coeficiente del lugar $L$ es $\dbinom{n}{L-1}$ y, por simetría, también $\dbinom{n}{n-L+1}$. Con $n = 16$ y $L = 14$: $\dbinom{16}{3} = 560$.

@ejercicio
id: al-binomio-e04
nivel: 2
@q
Halla el término independiente de $\left(x^2 + \dfrac{1}{x}\right)^9$.
@opts
A) 126
B) 36
C) 9
D) 84
E) 168
@ans D
@idea
**Término independiente**: se escribe $T_{k+1}$ con todas las potencias de $x$ juntas y se iguala el exponente a 0.
@trad
$$T_{k+1} = \binom{9}{k}(x^2)^{9-k}(x^{-1})^k = \binom{9}{k}x^{18 - 3k}$$

$18 - 3k = 0 \Rightarrow k = 6$.

$$T_7 = \binom{9}{6} = \binom{9}{3} = \frac{9\cdot 8\cdot 7}{6} = 84$$

**Respuesta: 84 (D).** El 9 sería solo el valor de $n$.
@fast
El exponente de $x$ baja de 3 en 3 desde 18: $18, 15, 12, 9, 6, 3, 0$. El 0 es el séptimo término, $k = 6$.

@ejercicio
id: al-binomio-e05
nivel: 2
@q
La suma de los coeficientes del desarrollo de $(x + 2y)^n$ es 6 561. ¿Cuántos términos tiene el desarrollo?
@opts
A) 8
B) 9
C) 10
D) 7
E) 6
@ans B
@idea
**Suma de coeficientes**: se reemplaza $x = y = 1$ y se obtiene $(1 + 2)^n = 3^n$. El número de términos es $n + 1$.
@trad
Con $x = y = 1$: $(1 + 2)^n = 3^n = 6\,561$.

Como $3^8 = 6\,561$, entonces $n = 8$.

Un binomio a la $n$ tiene $n + 1$ términos: $8 + 1 = 9$.

**Respuesta: 9 (B).** El 8 es el valor de $n$, no el número de términos.
@fast
Potencias de 3: 3, 9, 27, 81, 243, 729, 2 187, 6 561. Es la octava, así que $n = 8$ y hay 9 términos.

@ejercicio
id: al-binomio-e06
nivel: 2
@q
Halla el coeficiente del término central en el desarrollo de $(2x + y)^6$.
@opts
A) 20
B) 120
C) 160
D) 240
E) 80
@ans C
@idea
$n = 6$ es par: hay un solo término central, de lugar $\dfrac{n}{2} + 1 = 4$ (**término central**).
@trad
Lugar 4 significa $k = 3$:

$$T_4 = \binom{6}{3}(2x)^3 y^3 = 20\cdot 8x^3y^3 = 160x^3y^3$$

El coeficiente es 160.

**Respuesta: 160 (C).** El 20 omite el factor $2^3$.
@fast
Los coeficientes combinatorios de $n = 6$ son 1, 6, 15, 20, 15, 6, 1. El central es 20; multiplícalo por $2^3 = 8$ y sale 160.

@ejercicio
id: al-binomio-e07
nivel: 3
@q
Halla el coeficiente del término en $x^6$ en el desarrollo de $\left(x^3 - \dfrac{2}{x}\right)^{10}$.
@opts
A) 210
B) $-13\,440$
C) 6 720
D) 13 440
E) 1 680
@ans D
@idea
Se pide el término con una potencia dada de $x$: **término general** con exponentes negativos. Se iguala el exponente a 6 y no hay que olvidar el $(-2)^k$.
@trad
$$T_{k+1} = \binom{10}{k}(x^3)^{10-k}\left(-\frac{2}{x}\right)^k = \binom{10}{k}(-2)^k x^{30 - 3k - k} = \binom{10}{k}(-2)^k x^{30 - 4k}$$

Iguala el exponente: $30 - 4k = 6 \Rightarrow k = 6$.

Coeficiente: $\dbinom{10}{6}(-2)^6 = 210\cdot 64 = 13\,440$ (el signo es $+$ porque 6 es par).

**Respuesta: 13 440 (D).** El 210 olvida el $2^6$ y el $-13\,440$ el signo par.
@fast
Los exponentes de $x$ bajan de 4 en 4 desde 30: 30, 26, 22, 18, 14, 10, 6. El 6 es el séptimo, $k = 6$. El signo de $(-2)^k$ con $k$ par es positivo.

@ejercicio
id: al-binomio-e08
nivel: 3
@q
En el desarrollo de $(1 + x)^n$, la suma de los coeficientes de los términos de lugar 2 y 3 es 105. Halla $n$.
@opts
A) 12
B) 13
C) 15
D) 16
E) 14
@ans E
@idea
Coeficientes de $(1 + x)^n$: el término de lugar $k + 1$ tiene coeficiente $\dbinom{n}{k}$. Lugares 2 y 3 son $\dbinom{n}{1}$ y $\dbinom{n}{2}$ (**número combinatorio**).
@trad
$$\binom{n}{1} + \binom{n}{2} = n + \frac{n(n-1)}{2} = 105$$

Multiplica por 2: $2n + n^2 - n = 210$, es decir $n^2 + n - 210 = 0$.

Factoriza: $(n + 15)(n - 14) = 0$. Como $n > 0$, $n = 14$.

Comprueba: $14 + 91 = 105$.

**Respuesta: 14 (E).**
@fast
Por la propiedad de Pascal, $\dbinom{n}{1} + \dbinom{n}{2} = \dbinom{n+1}{2} = \dfrac{(n+1)n}{2} = 105$. Entonces $(n+1)n = 210 = 15\cdot 14$ y $n = 14$.
