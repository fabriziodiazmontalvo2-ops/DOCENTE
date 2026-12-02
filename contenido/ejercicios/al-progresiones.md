@ejercicio
id: al-progresiones-r01
tema: al-progresiones
nivel: 3
@q
En una progresión aritmética el quinto término es 17 y el término doce es 38. Calcula la suma de los 20 primeros términos.
@opts
A) 650
B) 700
C) 670
D) 610
E) 590
@ans C
@idea
Tarjetas «Progresión aritmética (PA): término $n$-ésimo» y «Suma de una PA»: los dos datos son términos ubicados en lugares conocidos, $a_{n} = a_{1} + (n - 1)r$, que forman un sistema para $a_1$ y $r$; con ellos se aplica $S_n = \dfrac{n}{2}\,(2a_1 + (n-1)r)$.
@pista
Entre el término 5 y el término 12 hay $12 - 5 = 7$ saltos de razón.
@trad
De $a_{12} - a_{5} = 7r$: $38 - 17 = 21 = 7r$, luego $r = 3$.

De $a_{5} = a_1 + 4r$: $17 = a_1 + 12$, luego $a_1 = 5$.

Suma de 20 términos: $S_{20} = \dfrac{20}{2}\,(2\cdot 5 + 19\cdot 3) = 10\,(10 + 57) = 670$.

**Respuesta: 670 (C).**
@fast
Razón: $\dfrac{38 - 17}{12 - 5} = 3$. Primer término $5$ y último $a_{20} = 5 + 19\cdot 3 = 62$. Suma $= 20\cdot\dfrac{5 + 62}{2} = 670$. **Respuesta: 670 (C).**

@ejercicio
id: al-progresiones-r02
tema: al-progresiones
nivel: 5
@q
La suma de los infinitos términos de una progresión geométrica es 12, y la suma de los cuadrados de esos términos es 48. Halla el primer término.
@opts
A) 4
B) 8
C) 3
D) 6
E) 9
@ans D
@idea
Tarjeta «Suma de una PG: finita e infinita»: la suma infinita es $\dfrac{a}{1 - r}$ con $|r| < 1$. Los cuadrados de los términos también forman una PG, de primer término $a^{2}$ y razón $r^{2}$, y su suma infinita es $\dfrac{a^{2}}{1 - r^{2}}$. Dos ecuaciones, dos incógnitas.
@pista
Eleva al cuadrado la primera ecuación y divide la segunda entre ella: $a$ desaparece.
@trad
Suma de los términos: $\dfrac{a}{1 - r} = 12$.

Suma de los cuadrados: $\dfrac{a^{2}}{1 - r^{2}} = 48$.

Eleva al cuadrado la primera: $\dfrac{a^{2}}{(1 - r)^{2}} = 144$. Divide la segunda entre esta: $\dfrac{(1 - r)^{2}}{1 - r^{2}} = \dfrac{48}{144} = \dfrac{1}{3}$.

Simplifica con $1 - r^{2} = (1 - r)(1 + r)$: $\dfrac{1 - r}{1 + r} = \dfrac{1}{3}$, luego $3 - 3r = 1 + r$ y $r = \dfrac{1}{2}$.

Entonces $a = 12\,(1 - r) = 12\cdot\dfrac{1}{2} = 6$.

Comprobación: $\dfrac{6}{1/2} = 12$ y $\dfrac{36}{1 - 1/4} = 48$.

**Respuesta: 6 (D).**
@fast
Prueba la alternativa $a = 6$: de $\dfrac{a}{1 - r} = 12$ sale $1 - r = \dfrac{1}{2}$, es decir $r = \dfrac{1}{2}$, y la suma de cuadrados es $\dfrac{36}{3/4} = 48$, que coincide con el dato. Las otras alternativas no cumplen la segunda ecuación (por ejemplo, $a = 8$ da $r = \dfrac{1}{3}$ y $\dfrac{64}{8/9} = 72$). **Respuesta: 6 (D).**

@ejercicio
id: al-progresiones-r03
tema: al-progresiones
nivel: 6
@q
Tres números positivos están en progresión aritmética y suman 21. Si a ellos se les suma 2, 5 y 14, respectivamente, los resultados forman una progresión geométrica. Halla el producto de los tres números originales.
@opts
A) 252
B) 280
C) 294
D) 210
E) 336
@ans B
@idea
Tarjetas «Progresión aritmética (PA): término $n$-ésimo» y «Progresión geométrica (PG): término $n$-ésimo»: tres términos de una PA se escriben $a - d,\ a,\ a + d$ (la suma queda en función de $a$ solamente), y tres términos de una PG cumplen que el central al cuadrado es el producto de los extremos.
@pista
Con $a - d,\ a,\ a + d$, la suma $3a = 21$ da $a$ de inmediato; luego impón la condición de la PG.
@trad
Sean los números $7 - d,\ 7,\ 7 + d$ (suma $3\cdot 7 = 21$).

Al sumar 2, 5 y 14: $9 - d,\ 12,\ 21 + d$. Están en PG, así que $12^{2} = (9 - d)(21 + d)$.

Desarrolla: $144 = 189 - 12d - d^{2}$, luego $d^{2} + 12d - 45 = 0$, es decir $(d - 3)(d + 15) = 0$. Entonces $d = 3$ o $d = -15$.

Con $d = -15$ los números serían $22,\ 7,\ -8$, y uno es negativo: no sirve. Con $d = 3$ los números son $4,\ 7,\ 10$.

Comprobación: $4 + 2,\ 7 + 5,\ 10 + 14 = 6,\ 12,\ 24$, una PG de razón 2.

Producto: $4\cdot 7\cdot 10 = 280$.

**Respuesta: 280 (B).**
@fast
La condición «positivos» elimina $d = -15$. Prueba rápida: para $d = 3$ los números son $4,\ 7,\ 10$ y los nuevos $6,\ 12,\ 24$ son una PG. Si $d = 1$ (6, 7, 8) quedarían $8,\ 12,\ 22$ que no lo es, así que 336 queda descartado. **Respuesta: 280 (B).**

@ejercicio
id: al-progresiones-r04
tema: al-progresiones
nivel: 6
@q
Calcula
$$S = 1\cdot 2 + 2\cdot 2^{2} + 3\cdot 2^{3} + 4\cdot 2^{4} + \cdots + 10\cdot 2^{10}$$
@opts
A) 20 480
B) 18 432
C) 10 240
D) 20 482
E) 18 434
@ans E
@idea
Tarjeta «Suma de una PG: finita e infinita»: la suma no es PA (los coeficientes $1, 2, 3, \dots$ crecen) ni PG (las potencias de 2 se acompañan de factores), pero es una mezcla de ambas. El recurso es multiplicar por la razón $2$ y restar: desaparecen los coeficientes y queda una PG pura que se suma con la fórmula.
@pista
Calcula $2S$ y réstale $S$ alineando potencias iguales de 2.
@trad
$S = 1\cdot 2 + 2\cdot 2^{2} + 3\cdot 2^{3} + \cdots + 10\cdot 2^{10}$.

$2S = 1\cdot 2^{2} + 2\cdot 2^{3} + \cdots + 9\cdot 2^{10} + 10\cdot 2^{11}$.

Resta $2S - S$ agrupando cada potencia: $S = -2 - 2^{2} - 2^{3} - \cdots - 2^{10} + 10\cdot 2^{11}$, pues el coeficiente de cada $2^{k}$ (para $2 \le k \le 10$) es $(k - 1) - k = -1$ y el de $2^{1}$ es $-1$.

La suma $2 + 2^{2} + \cdots + 2^{10}$ es una PG de 10 términos con razón 2: $\dfrac{2\,(2^{10} - 1)}{2 - 1} = 2046$.

Entonces $S = 10\cdot 2^{11} - 2046 = 20\,480 - 2\,046 = 18\,434$.

**Respuesta: 18 434 (E).**
@fast
Fórmula que deja este método: $\displaystyle\sum_{k=1}^{n} k\,2^{k} = (n - 1)\,2^{n+1} + 2$. Con $n = 10$: $9\cdot 2048 + 2 = 18\,432 + 2 = 18\,434$. El distractor 18 432 olvida el $+2$ y 20 480 olvida restar la PG. **Respuesta: 18 434 (E).**
