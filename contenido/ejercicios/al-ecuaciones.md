@ejercicio
id: al-ecuaciones-r01
tema: al-ecuaciones
nivel: 3
@q
Si $x_1$ y $x_2$ son las raíces de $x^{2} - 6x + 4 = 0$, calcula
$$E = \frac{x_1}{x_2} + \frac{x_2}{x_1}$$
@opts
A) 5
B) 7
C) 9
D) 28
E) 14
@ans B
@idea
Tarjeta «Propiedades de las raíces (Cardano)»: para $x^{2} - 6x + 4 = 0$ la suma de raíces es $6$ y el producto es $4$. La expresión pedida es simétrica en $x_1$ y $x_2$, así que se escribe con suma y producto sin resolver la ecuación.
@pista
Suma las fracciones: $\dfrac{x_1}{x_2} + \dfrac{x_2}{x_1} = \dfrac{x_1^{2} + x_2^{2}}{x_1x_2}$.
@trad
Cardano: $x_1 + x_2 = 6$ y $x_1x_2 = 4$.

Suma de cuadrados: $x_1^{2} + x_2^{2} = (x_1 + x_2)^{2} - 2x_1x_2 = 36 - 8 = 28$.

Entonces $E = \dfrac{x_1^{2} + x_2^{2}}{x_1x_2} = \dfrac{28}{4} = 7$.

**Respuesta: 7 (B).**
@fast
$E = \dfrac{S^{2} - 2P}{P} = \dfrac{S^{2}}{P} - 2 = \dfrac{36}{4} - 2 = 7$. El distractor 28 es olvidar dividir entre el producto. **Respuesta: 7 (B).**

@ejercicio
id: al-ecuaciones-r02
tema: al-ecuaciones
nivel: 5
@q
En la ecuación $x^{2} - (m + 2)x + 2m = 0$ una de las raíces es el doble de la otra. Halla la suma de todos los valores posibles de $m$.
@opts
A) 5
B) 4
C) 3
D) 6
E) 10
@ans A
@idea
Tarjeta «Propiedades de las raíces (Cardano)»: el dato «una raíz es el doble de la otra» permite llamar a las raíces $r$ y $2r$, y Cardano relaciona suma y producto con $m$. Después aparece una cuadrática en $m$ y se vuelve a usar Cardano para sumar sus soluciones.
@pista
Con raíces $r$ y $2r$: suma $= 3r = m + 2$ y producto $= 2r^{2} = 2m$.
@trad
Sean las raíces $r$ y $2r$. Por Cardano: $r + 2r = m + 2$ y $r\cdot 2r = 2m$.

De la primera, $r = \dfrac{m + 2}{3}$. De la segunda, $r^{2} = m$.

Sustituye: $\dfrac{(m + 2)^{2}}{9} = m$, es decir $m^{2} + 4m + 4 = 9m$, o $m^{2} - 5m + 4 = 0$.

Esa ecuación factoriza como $(m - 1)(m - 4) = 0$, luego $m = 1$ o $m = 4$.

Comprobación: con $m = 1$ la ecuación es $x^{2} - 3x + 2 = 0$ y sus raíces son $1$ y $2$; con $m = 4$ es $x^{2} - 6x + 8 = 0$ y sus raíces son $2$ y $4$. En ambos casos una raíz es el doble de la otra.

Suma de los valores de $m$: $1 + 4 = 5$.

**Respuesta: 5 (A).**
@fast
Después de plantear $\dfrac{(m+2)^{2}}{9} = m$ se llega a $m^{2} - 5m + 4 = 0$, cuya suma de raíces es $5$ por Cardano. No hace falta resolverla. **Respuesta: 5 (A).**

@ejercicio
id: al-ecuaciones-r03
tema: al-ecuaciones
nivel: 6
@q
Las raíces $x_1$ y $x_2$ de la ecuación $x^{2} - 2(m + 1)x + m^{2} + 5 = 0$ son reales. Halla el valor mínimo de $x_1^{2} + x_2^{2}$.
@opts
A) -14
B) 6
C) 10
D) 26
E) 18
@ans E
@idea
Tarjetas «Propiedades de las raíces (Cardano)» y «El discriminante»: $x_1^{2} + x_2^{2}$ se escribe con suma y producto en función de $m$, y la condición «raíces reales» ($\Delta \ge 0$) restringe los valores de $m$. El mínimo debe buscarse solo dentro de ese conjunto permitido.
@pista
Halla primero los valores de $m$ que hacen $\Delta \ge 0$; el mínimo de la expresión puede caer en el borde de ese conjunto.
@trad
Cardano: $x_1 + x_2 = 2(m + 1)$ y $x_1x_2 = m^{2} + 5$.

Entonces $x_1^{2} + x_2^{2} = 4(m + 1)^{2} - 2(m^{2} + 5) = 2m^{2} + 8m - 6 = f(m)$.

Discriminante: $\Delta = 4(m + 1)^{2} - 4(m^{2} + 5) = 8m - 16 \ge 0$, luego $m \ge 2$.

La parábola $f(m) = 2m^{2} + 8m - 6$ tiene vértice en $m = -2$, que no está permitido ($-2 < 2$). En $m \ge 2$ la función es creciente, así que el mínimo se da en $m = 2$: $f(2) = 8 + 16 - 6 = 18$.

Comprobación: con $m = 2$ la ecuación es $x^{2} - 6x + 9 = 0$, con raíces $3$ y $3$, y $9 + 9 = 18$.

**Respuesta: 18 (E).**
@fast
La trampa es el vértice: $f(-2) = -14$ sería el mínimo de la parábola, pero con $m = -2$ el discriminante es negativo y las raíces no son reales. Como $\Delta \ge 0$ da $m \ge 2$ y $f$ crece ahí, el mínimo es $f(2) = 18$. **Respuesta: 18 (E).**

@ejercicio
id: al-ecuaciones-r04
tema: al-ecuaciones
nivel: 6
@q
Sean $a$, $b$ y $c$ las raíces de $x^{3} - 3x^{2} + x + 1 = 0$. Calcula $a^{4} + b^{4} + c^{4}$.
@opts
A) 29
B) 31
C) 35
D) 37
E) 33
@ans C
@idea
Tarjetas «División de polinomios: Ruffini y teorema del resto» y «Propiedades de las raíces (Cardano)»: una raíz entera ($x = 1$) se encuentra probando divisores del término independiente, y Ruffini deja una cuadrática que da las otras dos raíces. Con las tres raíces a la vista, la potencia cuarta se calcula directamente.
@pista
Prueba $x = 1$ en el polinomio y divide por Ruffini para obtener una ecuación cuadrática.
@trad
Prueba $x = 1$: $1 - 3 + 1 + 1 = 0$, así que $x - 1$ es factor. Ruffini con $x = 1$ sobre $1,\ -3,\ 1,\ 1$:

| | 1 | -3 | 1 | 1 |
|---|---|---|---|---|
| 1 | | 1 | -2 | -1 |
| | 1 | -2 | -1 | 0 |

El cociente es $x^{2} - 2x - 1$, cuyas raíces son $x = 1 \pm \sqrt{2}$.

Las raíces son $1,\ 1 + \sqrt{2},\ 1 - \sqrt{2}$.

Calcula: $(1 \pm \sqrt{2})^{2} = 3 \pm 2\sqrt{2}$ y $(3 \pm 2\sqrt{2})^{2} = 17 \pm 12\sqrt{2}$.

Suma de cuartas potencias: $1 + (17 + 12\sqrt{2}) + (17 - 12\sqrt{2}) = 35$.

**Respuesta: 35 (C).**
@fast
Segundo camino, sin hallar raíces: por Cardano $e_1 = 3$, $e_2 = 1$, $e_3 = -1$. Con $p_k = a^{k} + b^{k} + c^{k}$: $p_1 = 3$, $p_2 = 9 - 2 = 7$, $p_3 = e_1p_2 - e_2p_1 + 3e_3 = 21 - 3 - 3 = 15$ y $p_4 = e_1p_3 - e_2p_2 + e_3p_1 = 45 - 7 - 3 = 35$. **Respuesta: 35 (C).**
