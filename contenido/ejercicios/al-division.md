@ejercicio
id: al-division-r01
tema: al-division
nivel: 3
@q
Al dividir $P(x) = 2x^{3} + ax^{2} - 5x + 6$ entre $x - 2$ el resto es $20$. Halla la suma de los coeficientes del cociente.
@opts
A) 15
B) 13
C) 20
D) 17
E) 11
@ans A
@idea
Tarjetas «Teorema del resto y teorema del factor» y «Método de Ruffini (divisor $x \pm a$)»: el divisor $x - 2$ delata que el resto es $P(2)$, con lo que se halla $a$; después, con $a$ conocido, Ruffini entrega los coeficientes del cociente.
@pista
Primero usa $P(2) = 20$ para hallar $a$; recién después aplica Ruffini.
@trad
Teorema del resto: $P(2) = 2\cdot 8 + 4a - 10 + 6 = 12 + 4a = 20$, luego $a = 2$.

Entonces $P(x) = 2x^{3} + 2x^{2} - 5x + 6$. Ruffini con $x = 2$:

| | 2 | 2 | -5 | 6 |
|---|---|---|---|---|
| 2 | | 4 | 12 | 14 |
| | 2 | 6 | 7 | 20 |

El cociente es $2x^{2} + 6x + 7$ y el resto es $20$ (coincide con el dato).

Suma de coeficientes del cociente: $2 + 6 + 7 = 15$.

**Respuesta: 15 (A).**
@fast
Con $a = 2$, el cociente $Q(x)$ cumple $P(x) = (x - 2)Q(x) + 20$. Evaluando en $x = 1$: $P(1) = 2 + 2 - 5 + 6 = 5 = (1 - 2)Q(1) + 20$, así que $Q(1) = 15$. **Respuesta: 15 (A).**

@ejercicio
id: al-division-r02
tema: al-division
nivel: 5
@q
Un polinomio $P(x)$ deja resto $5$ al dividirlo entre $x - 1$ y deja resto $-1$ al dividirlo entre $x + 2$. Sea $R(x)$ el resto de dividir $P(x)$ entre $x^{2} + x - 2$. Calcula $R(4)$.
@opts
A) 9
B) 13
C) 11
D) 8
E) 19
@ans C
@idea
Tarjetas «La división de polinomios y su identidad» y «Teorema del resto y teorema del factor»: como el divisor $x^{2} + x - 2 = (x - 1)(x + 2)$ es de segundo grado, el resto tiene la forma $R(x) = ax + b$; y los datos son valores de $P$ en $x = 1$ y $x = -2$, que anulan al divisor.
@pista
Escribe la identidad $P(x) = (x - 1)(x + 2)\,Q(x) + ax + b$ y reemplaza $x = 1$ y $x = -2$.
@trad
Identidad: $P(x) = (x - 1)(x + 2)Q(x) + ax + b$, con $x^{2} + x - 2 = (x - 1)(x + 2)$.

Teorema del resto: $P(1) = 5$ y $P(-2) = -1$.

Con $x = 1$ el término con $Q$ se anula: $P(1) = a + b = 5$.

Con $x = -2$ también se anula: $P(-2) = -2a + b = -1$.

Resta: $(a + b) - (-2a + b) = 3a = 6$, luego $a = 2$ y $b = 3$. Entonces $R(x) = 2x + 3$.

$R(4) = 8 + 3 = 11$.

**Respuesta: 11 (C).**
@fast
El resto es la recta que pasa por $(1;\ 5)$ y $(-2;\ -1)$. Pendiente: $\dfrac{5 - (-1)}{1 - (-2)} = 2$. Entonces $R(x) = 5 + 2(x - 1)$ y $R(4) = 5 + 6 = 11$. **Respuesta: 11 (C).**

@ejercicio
id: al-division-r03
tema: al-division
nivel: 6
@q
Se sabe que $\dfrac{x^{4n+2} - y^{6n+3}}{x^{2} - y^{3}}$ es un cociente notable y que su término de lugar 4 contado desde el final tiene grado absoluto 39. Halla el grado absoluto del término central.
@opts
A) 30
B) 33
C) 39
D) 35
E) 42
@ans D
@idea
Tarjetas «Cocientes notables: qué son y cuántos términos tienen» y «Término de lugar $k$ y término central»: el número de términos es el exponente de $x$ del dividendo entre el de $x$ del divisor; el dato del término contado desde el final se traduce al término de lugar $k$ y fija $n$.
@pista
El número de términos es $\dfrac{4n+2}{2} = 2n + 1$. Escribe el término de lugar $k$ desde el final como $x^{2(k-1)}\,y^{3(N-k)}$, con $N$ el número de términos.
@trad
Número de términos: $N = \dfrac{4n+2}{2} = 2n + 1$ (y también $\dfrac{6n+3}{3} = 2n + 1$).

El término de lugar $k$ desde el final tiene la forma $x^{2(k-1)}\,y^{3(N-k)}$. Con $k = 4$: $x^{6}\,y^{3N-12}$.

Su grado absoluto es $6 + 3N - 12 = 3N - 6 = 39$, luego $N = 15$ (es decir, $n = 7$).

Con $N = 15$ (impar) hay un único término central: el de lugar $\dfrac{15 + 1}{2} = 8$. Desde el inicio el término de lugar $k$ es $x^{2(N-k)}\,y^{3(k-1)}$, así que
$$t_{8} = x^{2\cdot 7}\,y^{3\cdot 7} = x^{14}\,y^{21}$$

Grado absoluto: $14 + 21 = 35$.

**Respuesta: 35 (D).**
@fast
Cada paso hacia la derecha cambia el grado absoluto en $+1$ (baja 2 en $x$, sube 3 en $y$). El primer término ($x^{28}$) tiene grado 28 y el término de lugar $k$ tiene $28 + (k - 1)$. Con $N = 15$ el central es el de lugar 8: $28 + 7 = 35$. **Respuesta: 35 (D).**

@ejercicio
id: al-division-r04
tema: al-division
nivel: 6
@q
¿Para cuántos valores enteros de $n$, con $1 \le n \le 100$, es exacta la división de $x^{n} - 1$ entre $x^{2} + x + 1$?
@opts
A) 34
B) 33
C) 32
D) 66
E) 100
@ans B
@idea
Tarjetas «Teorema del resto y teorema del factor» y «La división de polinomios y su identidad»: la división es exacta si el resto es cero. Con divisor $x^{2} + x + 1$, el resto se obtiene reemplazando $x^{2} = -x - 1$, y eso lleva a $x^{3} = 1$ (la clave es esa potencia que se repite).
@pista
Multiplica $x^{2} + x + 1 = 0$ por $(x - 1)$ para ver qué vale $x^{3}$.
@trad
De $x^{2} + x + 1 = 0$ se tiene $(x - 1)(x^{2} + x + 1) = x^{3} - 1 = 0$, luego $x^{3} \equiv 1$ para el resto.

Escribe $n = 3q + r$ con $r \in \{0,\ 1,\ 2\}$. Entonces $x^{n} = (x^{3})^{q}x^{r} \equiv x^{r}$.

- $r = 0$: resto de $x^{n} - 1$ es $1 - 1 = 0$. Exacta.
- $r = 1$: resto $x - 1$, distinto de 0. No exacta.
- $r = 2$: resto $x^{2} - 1 = -x - 2$, distinto de 0. No exacta.

La división es exacta solo cuando $n$ es múltiplo de 3. Entre 1 y 100 hay $\left\lfloor \dfrac{100}{3} \right\rfloor = 33$ múltiplos de 3.

**Respuesta: 33 (B).**
@fast
Como $x^{3} - 1 = (x - 1)(x^{2} + x + 1)$, todo $x^{3q} - 1$ es divisible entre $x^{2} + x + 1$ (cociente notable de $q$ términos). Para $n$ no múltiplo de 3 queda resto no nulo. Cuenta los múltiplos de 3 hasta 100: $99 / 3 = 33$. El distractor 34 sale de contar mal desde 0. **Respuesta: 33 (B).**
