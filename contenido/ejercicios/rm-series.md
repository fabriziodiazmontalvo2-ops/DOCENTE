@ejercicio
id: rm-series-r01
tema: rm-series
nivel: 3
@q
Calcula la suma de todos los números impares comprendidos entre 50 y 100.
@opts
A) 1 750
B) 1 800
C) 1 850
D) 1 924
E) 1 875
@ans E
@idea
Se aplica **Sumas notables**: la suma de los primeros $n$ impares es $n^2$, pero solo vale si se empieza en 1. Como aquí se empieza en 51, hay que restar los impares anteriores (el «Ojo» de la tarjeta).
@pista
Calcula la suma de los impares desde 1 hasta 99 y réstale la de los impares desde 1 hasta 49.
@trad
Los impares de 1 a 99 son $n$ términos con $2n-1 = 99$, entonces $n = 50$ y su suma es $50^2 = 2\,500$.

Los impares de 1 a 49: $2n - 1 = 49$, entonces $n = 25$ y su suma es $25^2 = 625$.

Los impares entre 50 y 100 son $51, 53, \dots, 99$: $2\,500 - 625 = 1\,875$.

**Respuesta: 1 875 (E).**
@fast
Es una serie aritmética con $a_1 = 51$, $a_n = 99$ y $n = \dfrac{99-51}{2}+1 = 25$ términos: promedio de los extremos $\dfrac{51+99}{2} = 75$ por 25 términos: $75\cdot 25 = 1\,875$.

@ejercicio
id: rm-series-r02
tema: rm-series
nivel: 5
@q
Calcula el valor de la suma de 30 términos:
$$S = \frac{1}{2\cdot 5} + \frac{1}{5\cdot 8} + \frac{1}{8\cdot 11} + \frac{1}{11\cdot 14} + \cdots$$
@opts
A) $\dfrac{45}{92}$
B) $\dfrac{15}{92}$
C) $\dfrac{1}{6}$
D) $\dfrac{30}{181}$
E) $\dfrac{14}{89}$
@ans B
@idea
Se aplica **Sumas telescópicas**: los factores de cada denominador aumentan de 3 en 3, así que $\dfrac{1}{a(a+3)} = \dfrac{1}{3}\left(\dfrac1a - \dfrac1{a+3}\right)$ y casi todo se cancela. Lo delata que el segundo factor de un término es el primero del siguiente.
@pista
Averigua cuál es el último término: los primeros factores son $2, 5, 8, \dots$ (es decir, $3k-1$).
@trad
El término de lugar $k$ es $\dfrac{1}{(3k-1)(3k+2)}$. El último ($k=30$) es $\dfrac{1}{89\cdot 92}$.

Cada término se descompone: $\dfrac{1}{a(a+3)} = \dfrac13\left(\dfrac1a - \dfrac1{a+3}\right)$. Entonces

$$S = \frac13\left[\left(\frac12 - \frac15\right) + \left(\frac15 - \frac18\right) + \cdots + \left(\frac1{89} - \frac1{92}\right)\right] = \frac13\left(\frac12 - \frac1{92}\right)$$

$\dfrac12 - \dfrac1{92} = \dfrac{46 - 1}{92} = \dfrac{45}{92}$, y $S = \dfrac13\cdot\dfrac{45}{92} = \dfrac{15}{92}$.

**Respuesta: $\dfrac{15}{92}$ (B).**
@fast
Fórmula directa: primero $\dfrac{1}{3}$ (salto), luego (primer inverso) menos (inverso del último segundo factor): $\dfrac13\left(\dfrac12 - \dfrac1{92}\right) = \dfrac{15}{92}$. Si olvidas el $\dfrac13$ obtienes $\dfrac{45}{92}$ (alternativa A).

@ejercicio
id: rm-series-r03
tema: rm-series
nivel: 6
@q
Con los números impares se forma el arreglo triangular:

| Fila | Elementos |
|---|---|
| 1 | 1 |
| 2 | 3, 5 |
| 3 | 7, 9, 11 |
| 4 | 13, 15, 17, 19 |
| $\vdots$ | $\vdots$ |

Si la suma de todos los números de las primeras $n$ filas es 14 400, ¿cuánto suma la fila $n+1$?
@opts
A) 4 096
B) 3 375
C) 14 400
D) 3 600
E) 4 913
@ans A
@idea
Se combinan **Arreglos triangulares y recorridos** y **Sumas notables**: la fila $k$ suma $k^3$, así que las $n$ primeras filas suman $1^3 + 2^3 + \cdots + n^3 = \left[\frac{n(n+1)}{2}\right]^2$. Esa suma conocida (14 400) permite hallar $n$.
@pista
Mira de otra forma las $n$ filas: usan los primeros $\frac{n(n+1)}{2}$ impares, y esos suman un cuadrado perfecto.
@trad
En el arreglo de impares, la fila $k$ suma $k^3$ (por ejemplo, $13+15+17+19 = 64 = 4^3$). Las primeras $n$ filas suman

$$1^3 + 2^3 + \cdots + n^3 = \left[\frac{n(n+1)}{2}\right]^2 = 14\,400 \;\Rightarrow\; \frac{n(n+1)}{2} = 120.$$

$n(n+1) = 240$ se cumple con $n = 15$ ($15\cdot 16 = 240$).

La fila siguiente es la fila 16 y suma $16^3 = 4\,096$.

**Respuesta: 4 096 (A).**
@fast
Las $n$ filas usan $\frac{n(n+1)}{2}$ impares, que suman ese número al cuadrado: $120^2 = 14\,400$, luego hay 120 impares y $n = 15$. La fila 16 suma $16^3 = 4\,096$. Cuidado: 3 375 es $15^3$, la fila de $n$ y no la siguiente.

@ejercicio
id: rm-series-r04
tema: rm-series
nivel: 6
@q
Una pelota se deja caer desde 18 m de altura. Después de cada choque con el piso rebota hasta los $\frac{2}{3}$ de la altura de la que cayó, y así continúa hasta detenerse. ¿Qué distancia total, en metros, recorre la pelota (subidas y bajadas)?
@opts
A) 54
B) 72
C) 108
D) 90
E) 36
@ans D
@idea
Se aplica **Serie geométrica** (suma infinita con $|q|<1$): las alturas de rebote $12,\ 8,\ \frac{16}{3},\dots$ forman una serie geométrica de razón $\frac23$, y cada altura de rebote se recorre dos veces (subiendo y bajando).
@pista
La caída inicial de 18 m se cuenta una sola vez; todo lo demás se recorre de ida y vuelta.
@trad
Primera caída: 18 m.

Alturas de rebote: $12,\ 8,\ \dfrac{16}{3},\dots$ con $a_1 = 12$ y $q = \dfrac23$. Su suma infinita es

$$S_\infty = \frac{12}{1 - \frac23} = \frac{12}{\frac13} = 36 \text{ m.}$$

Cada altura de rebote se recorre subiendo y bajando: $2\cdot 36 = 72$ m.

Distancia total: $18 + 72 = 90$ m.

**Respuesta: 90 (D).**
@fast
Cada nivel de altura $h$ se recorre dos veces, salvo el de 18 m, que solo se baja. Total $= 2\cdot\dfrac{18}{1-\frac23} - 18 = 2\cdot 54 - 18 = 90$. (Si cuentas solo bajadas, 54, tienes la alternativa A.)
