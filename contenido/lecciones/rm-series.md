@leccion rm-series
titulo: Series y sumatorias
resumen: Aprenderás las sumas notables (naturales, pares, impares, cuadrados y cubos), la suma de series aritméticas y geométricas, las sumas telescópicas y la notación sigma. En la UNCP sirve para sumar filas de arreglos triangulares y recorridos largos sin sumar uno por uno.
prerrequisitos: rm-sucesiones

@examen
Cada examen de la UNCP trae una o dos preguntas de series. Los modelos que más se repiten son:

- **Suma de los $n$ primeros números** (naturales, pares o impares). A veces la suma da un cuadrado perfecto y piden $n$.
- **Suma de una fila de un arreglo triangular** (de naturales, pares o impares). «Suma de los números de la fila 20». Es el modelo más frecuente.
- **Serie con fracciones tipo $\dfrac{1}{n(n+1)}$** (telescópica): cien términos que se cancelan casi todos.
- **Recorridos y duplicaciones.** Un obrero va y viene entre hitos, o se plantan árboles que se duplican cada día: se reduce a una serie aritmética o geométrica.
- **Última cifra** de una suma muy larga.

La idea es siempre la misma: **no sumes término por término**; identifica la serie y aplica su fórmula.

@teoria Qué es una serie y la notación sigma
Una **serie** es la suma de los términos de una sucesión: $a_1 + a_2 + \cdots + a_n$. Se escribe con la letra griega sigma:

$$\sum_{k=1}^{n} a_k = a_1 + a_2 + \cdots + a_n$$

Se lee «suma de $a_k$ desde $k = 1$ hasta $k = n$». $k$ es el **índice** y va tomando los valores enteros del 1 al $n$.

> **Ejemplo:** $\displaystyle\sum_{k=1}^{4} (2k + 1) = 3 + 5 + 7 + 9 = 24$.

Propiedades útiles:

- $\displaystyle\sum_{k=1}^{n} c = n\cdot c$ (sumar una constante $n$ veces).
- $\displaystyle\sum_{k=1}^{n} c\cdot a_k = c\sum_{k=1}^{n} a_k$ (la constante sale de la suma).
- $\displaystyle\sum_{k=1}^{n} (a_k + b_k) = \sum_{k=1}^{n} a_k + \sum_{k=1}^{n} b_k$ (se reparte).

> **Ejemplo:** $\displaystyle\sum_{k=1}^{5} (3k + 2) = 3\sum_{k=1}^{5} k + \sum_{k=1}^{5} 2 = 3(15) + 5(2) = 45 + 10 = 55$.

@teoria Sumas notables
Son cinco fórmulas que se memorizan, porque aparecen en casi todas las series:

| Suma | Fórmula | Con $n = 10$ |
|---|---|---|
| $1 + 2 + 3 + \cdots + n$ | $\dfrac{n(n+1)}{2}$ | 55 |
| $2 + 4 + 6 + \cdots + 2n$ | $n(n+1)$ | 110 |
| $1 + 3 + 5 + \cdots + (2n-1)$ | $n^2$ | 100 |
| $1^2 + 2^2 + \cdots + n^2$ | $\dfrac{n(n+1)(2n+1)}{6}$ | 385 |
| $1^3 + 2^3 + \cdots + n^3$ | $\left[\dfrac{n(n+1)}{2}\right]^2$ | 3 025 |

> **Ejemplo:** $2 + 4 + 6 + \cdots + 100$ tiene $n = 50$ pares, entonces suma $50\cdot 51 = 2\,550$.

> **Truco:** el último número de la suma de $n$ pares es $2n$ y el de $n$ impares es $2n - 1$. Antes de aplicar la fórmula, **averigua $n$**: es la cantidad de términos.

> **Ojo:** la suma de los primeros $n$ impares es $n^2$ solo si empieza en 1. Si empieza en otro impar, resta la suma de los impares anteriores.

@teoria Serie aritmética
Cuando los términos van aumentando siempre en la misma razón $r$, la suma de $n$ términos es

$$S = \frac{a_1 + a_n}{2}\cdot n$$

Es el promedio entre el primero y el último, multiplicado por la cantidad de términos. Primero se halla $n$ con $n = \dfrac{a_n - a_1}{r} + 1$.

> **Ejemplo:** $7 + 10 + 13 + \cdots + 52$. La razón es 3, entonces $n = \dfrac{52 - 7}{3} + 1 = 16$. La suma es $S = \dfrac{7 + 52}{2}\cdot 16 = 59\cdot 8 = 472$.

> **Truco:** esto sale de agrupar el primero con el último, el segundo con el penúltimo, etc.: todas las parejas suman lo mismo ($a_1 + a_n$) y hay $\frac{n}{2}$ parejas.

@teoria Serie geométrica
Cuando cada término es el anterior multiplicado por la misma razón $q$ ($q \ne 1$), la suma de los $n$ primeros términos es

$$S_n = a_1\cdot\frac{q^n - 1}{q - 1}$$

Si $|q| < 1$ y la serie no termina (suma infinita), el valor se acerca a

$$S_\infty = \frac{a_1}{1 - q}$$

> **Ejemplo:** $2 + 6 + 18 + 54 + 162$ tiene $a_1 = 2$, $q = 3$, $n = 5$: $S = 2\cdot\dfrac{3^5 - 1}{3 - 1} = 2\cdot 121 = 242$.

> **Ejemplo:** $8 + 4 + 2 + 1 + \cdots$ (infinita) tiene $a_1 = 8$ y $q = \frac{1}{2}$: $S_\infty = \dfrac{8}{1 - \frac{1}{2}} = 16$.

En problemas de duplicación (árboles o bacterias que se duplican cada día) se usa $q = 2$: el total acumulado de $n$ días, empezando con $a_1$, es $a_1(2^n - 1)$.

@teoria Sumas telescópicas
Una suma es **telescópica** cuando casi todos los términos se **cancelan** unos con otros, como un telescopio que se pliega. La clave es descomponer cada fracción en una resta:

$$\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1} \qquad\qquad \frac{1}{n(n+k)} = \frac{1}{k}\left(\frac{1}{n} - \frac{1}{n+k}\right)$$

Entonces

$$\frac{1}{1\cdot 2} + \frac{1}{2\cdot 3} + \cdots + \frac{1}{n(n+1)} = \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \cdots + \left(\frac1n - \frac1{n+1}\right) = 1 - \frac{1}{n+1} = \frac{n}{n+1}$$

> **Ejemplo:** $\dfrac{1}{1\cdot 2} + \dfrac{1}{2\cdot 3} + \cdots + \dfrac{1}{9\cdot 10} = 1 - \dfrac{1}{10} = \dfrac{9}{10}$.

Con saltos de 2, los términos son $\dfrac{1}{1\cdot 3} + \dfrac{1}{3\cdot 5} + \dfrac{1}{5\cdot 7} + \cdots$ y cada uno es $\dfrac{1}{2}\left(\dfrac{1}{a} - \dfrac{1}{a+2}\right)$.

> **Ojo:** la forma $\dfrac{1}{n(n+k)}$ solo se cancela bien si los factores **van aumentando de $k$ en $k$**. Si no, no es telescópica.

@teoria Arreglos triangulares y recorridos
Los arreglos triangulares aparecen con frecuencia: en cada fila hay un número más que en la anterior.

| Fila | Elementos |
|---|---|
| 1 | 1 |
| 2 | 2, 3 |
| 3 | 4, 5, 6 |
| 4 | 7, 8, 9, 10 |

Datos que se usan:

- El **último número de la fila $n$** es $\dfrac{n(n+1)}{2}$ (es el total de números usados hasta esa fila).
- El **primer número de la fila $n$** es $\dfrac{n(n-1)}{2} + 1$.
- La **suma de la fila $n$** es $\dfrac{n\,(n^2 + 1)}{2}$.

> **Ejemplo:** la fila 4 termina en $\dfrac{4\cdot 5}{2} = 10$ y empieza en $\dfrac{4\cdot 3}{2} + 1 = 7$. Su suma es $\dfrac{4(16 + 1)}{2} = 34$. Comprueba: $7 + 8 + 9 + 10 = 34$.

Si el arreglo es de **pares** (2; 4, 6; 8, 10, 12; …), cada número es el doble y la suma de la fila $n$ es $n(n^2 + 1)$. Si es de **impares** (1; 3, 5; 7, 9, 11; …), la suma de la fila $n$ es $n^3$.

> **Ejemplo:** en el arreglo de impares, la fila 4 es $13 + 15 + 17 + 19 = 64 = 4^3$.

En **recorridos de ida y vuelta** (por ejemplo, un jardinero que riega $n$ árboles regresando a la fuente cada vez), la distancia total es una serie aritmética: cada viaje es $2\cdot d_k$ con $d_k$ creciente.

@formulas
- $\displaystyle\sum_{k=1}^{n} k = \dfrac{n(n+1)}{2}$, $\quad\sum (2k) = n(n+1)$, $\quad\sum (2k-1) = n^2$.
- $\displaystyle\sum_{k=1}^{n} k^2 = \dfrac{n(n+1)(2n+1)}{6}$, $\quad\sum_{k=1}^{n} k^3 = \left[\dfrac{n(n+1)}{2}\right]^2$.
- Aritmética: $S = \dfrac{a_1 + a_n}{2}\cdot n$, con $n = \dfrac{a_n - a_1}{r} + 1$.
- Geométrica: $S_n = a_1\dfrac{q^n - 1}{q - 1}$; infinita ($|q| < 1$): $S_\infty = \dfrac{a_1}{1 - q}$.
- Telescópica: $\dfrac{1}{n(n+1)} = \dfrac1n - \dfrac1{n+1}$; suma $= 1 - \dfrac{1}{n+1}$.
- Arreglo triangular (naturales): fila $n$ termina en $\dfrac{n(n+1)}{2}$ y suma $\dfrac{n(n^2 + 1)}{2}$; pares: $n(n^2 + 1)$; impares: $n^3$.
- Sigma: $\sum c = nc$; $\ \sum (a_k + b_k) = \sum a_k + \sum b_k$.

@errores
- No averiguar cuántos términos hay ($n$) antes de aplicar la fórmula.
- Usar $n^2$ para impares que no empiezan en 1.
- En serie aritmética, olvidar dividir entre 2 en $\dfrac{a_1 + a_n}{2}$.
- En geométrica, usar $q^{n-1}$ en lugar de $q^n$ en la suma.
- En telescópicas, restar mal: el resultado es $1 - \dfrac{1}{n+1}$, no $1 - \dfrac{1}{n}$.
- En $\sum (3k + 2)$, olvidar que la constante se multiplica por $n$: $\sum 2 = 2n$, no 2.
- En arreglos triangulares, creer que la fila $n$ termina en $n^2$: termina en $\dfrac{n(n+1)}{2}$.

@ejemplo De la teoría al ejercicio: serie aritmética
@q
En una academia de Huancayo, en el aula 1 hay 11 sillas, en el aula 2 hay 15, en el aula 3 hay 19, y así sucesivamente hasta el aula 20. ¿Cuántas sillas hay en total?
@idea
Los datos suben de 4 en 4: **serie aritmética** (tarjeta **Serie aritmética**). Se halla el último término y se aplica $S = \frac{a_1 + a_n}{2}\cdot n$.
@trad
La razón es 4 y $n = 20$ aulas. El último término es $a_{20} = 11 + 19(4) = 87$.

$$S = \frac{11 + 87}{2}\cdot 20 = 49\cdot 20 = 980$$

**Respuesta: 980 sillas.**
@fast
El promedio de sillas por aula es el promedio del primero y el último: $\dfrac{11 + 87}{2} = 49$. Por 20 aulas: $980$.

@ejemplo De la teoría al ejercicio: telescópica con saltos de 3
@q
Calcula $\dfrac{1}{1\cdot 4} + \dfrac{1}{4\cdot 7} + \dfrac{1}{7\cdot 10} + \cdots + \dfrac{1}{28\cdot 31}$.
@idea
Cada denominador es el producto de dos números que se diferencian en 3: se aplica $\dfrac{1}{n(n+k)} = \dfrac{1}{k}\left(\dfrac1n - \dfrac1{n+k}\right)$ con $k = 3$ (tarjeta **Sumas telescópicas**).
@trad
Cada fracción se convierte así:

$$\frac{1}{1\cdot 4} = \frac13\left(1 - \frac14\right),\quad \frac{1}{4\cdot 7} = \frac13\left(\frac14 - \frac17\right),\quad \dots,\quad \frac{1}{28\cdot 31} = \frac13\left(\frac1{28} - \frac1{31}\right)$$

Al sumar, todos los términos del medio se cancelan:

$$\frac13\left(1 - \frac{1}{31}\right) = \frac13\cdot\frac{30}{31} = \frac{10}{31}$$

**Respuesta: $\dfrac{10}{31}$.**
@fast
Fórmula directa: la suma es $\dfrac{1}{k}\left(\dfrac{1}{\text{primer factor}} - \dfrac{1}{\text{último factor}}\right)$ con $k$ el salto. Aquí $\dfrac13\left(1 - \dfrac{1}{31}\right) = \dfrac{10}{31}$.

@ejemplo De la teoría al ejercicio: fila de un arreglo triangular
@q
Con los números naturales se forma el arreglo triangular: 1; 2, 3; 4, 5, 6; 7, 8, 9, 10; … ¿Cuánto suman los números de la fila 10?
@idea
Es un arreglo triangular de naturales (tarjeta **Arreglos triangulares y recorridos**). Se aplica la fórmula de la suma de la fila $n$, o se halla el primer y último número de la fila y se usa la serie aritmética.
@trad
El último número de la fila 10 es $\dfrac{10\cdot 11}{2} = 55$. La fila tiene 10 números, entonces el primero es $55 - 9 = 46$.

Los números son $46,\ 47,\ \dots,\ 55$ (aritmética con $n = 10$):

$$S = \frac{46 + 55}{2}\cdot 10 = 101\cdot 5 = 505$$

**Respuesta: 505.**
@fast
Suma de la fila $n$: $\dfrac{n(n^2 + 1)}{2} = \dfrac{10\cdot 101}{2} = 505$.

@ejercicio
id: rm-series-e01
nivel: 1
diag: si
@q
Una estudiante de la UNCP decide ahorrar S/ 1 el primer día, S/ 2 el segundo día, S/ 3 el tercero y así sucesivamente, hasta ahorrar S/ 60 el día 60. ¿Cuántos soles habrá ahorrado en total?
@opts
A) S/ 1 800
B) S/ 1 830
C) S/ 1 860
D) S/ 3 660
E) S/ 1 770
@ans B
@idea
Se suman los primeros 60 números naturales: se usa $\dfrac{n(n+1)}{2}$ de la tarjeta **Sumas notables**.
@trad
$$1 + 2 + 3 + \cdots + 60 = \frac{60\cdot 61}{2} = 30\cdot 61 = 1\,830$$

**Respuesta: S/ 1 830 (B).** La alternativa 3 660 olvida dividir entre 2.
@fast
Junta primero con último: $1 + 60 = 61$, $2 + 59 = 61$, etc. Hay 30 parejas, así que $30\cdot 61 = 1\,830$.

@ejercicio
id: rm-series-e02
nivel: 1
@q
Calcula $S = 2 + 4 + 6 + 8 + \cdots + 80$.
@opts
A) 1 600
B) 3 280
C) 1 680
D) 1 640
E) 820
@ans D
@idea
Son los números pares consecutivos desde 2: se cuenta cuántos hay y se aplica $n(n+1)$ (tarjeta **Sumas notables**).
@trad
El último par es $2n = 80$, entonces hay $n = 40$ términos.

$$S = n(n+1) = 40\cdot 41 = 1\,640$$

**Respuesta: 1 640 (D).** La alternativa 820 es la suma $1 + 2 + \cdots + 40$ (suma de naturales).
@fast
Saca el factor 2: $2(1 + 2 + \cdots + 40) = 2\cdot\dfrac{40\cdot 41}{2} = 40\cdot 41 = 1\,640$.

@ejercicio
id: rm-series-e03
nivel: 2
diag: si
@q
Un comerciante de Huancayo vende 5 sacos de papa el primer día y cada día vende 4 sacos más que el día anterior. El último día vendió 101 sacos. ¿Cuántos sacos vendió en total?
@opts
A) 1 325
B) 1 300
C) 1 350
D) 2 650
E) 1 272
@ans A
@idea
Las ventas suben siempre en 4: es una **serie aritmética**. Se halla el número de días y se aplica $S = \dfrac{a_1 + a_n}{2}\cdot n$.
@trad
Número de días: $n = \dfrac{101 - 5}{4} + 1 = 24 + 1 = 25$.

$$S = \frac{5 + 101}{2}\cdot 25 = 53\cdot 25 = 1\,325$$

**Respuesta: 1 325 (A).** La alternativa 1 272 sale de usar $n = 24$ (olvidar el $+1$) y 2 650 de olvidar dividir entre 2.
@fast
El promedio de ventas diarias es $\dfrac{5 + 101}{2} = 53$. Por 25 días: $53\cdot 25 = 1\,325$.

@ejercicio
id: rm-series-e04
nivel: 2
@q
La suma de los primeros $n$ números impares es 1 225. ¿Cuál es el último número impar que se sumó?
@opts
A) 67
B) 71
C) 69
D) 70
E) 35
@ans C
@idea
La suma de los $n$ primeros impares es $n^2$ (tarjeta **Sumas notables**). Con eso se halla $n$ y luego el último impar, que es $2n - 1$.
@trad
$$n^2 = 1\,225 \Rightarrow n = 35$$

El último impar es $2n - 1 = 2(35) - 1 = 69$.

**Respuesta: 69 (C).** La alternativa 35 es el valor de $n$, no el último sumando.
@fast
$1\,225$ termina en 25, así que $n$ termina en 5: $35^2 = 1\,225$. El impar buscado es el doble menos 1: $70 - 1 = 69$.

@ejercicio
id: rm-series-e05
nivel: 2
@q
Calcula el valor de
$$S = \frac{1}{1\cdot 2} + \frac{1}{2\cdot 3} + \frac{1}{3\cdot 4} + \cdots + \frac{1}{49\cdot 50}$$
@opts
A) $\dfrac{48}{49}$
B) $\dfrac{1}{50}$
C) $\dfrac{50}{51}$
D) $\dfrac{99}{100}$
E) $\dfrac{49}{50}$
@ans E
@idea
Cada término es $\dfrac{1}{n(n+1)}$: es una suma telescópica y se descompone en $\dfrac1n - \dfrac1{n+1}$ (tarjeta **Sumas telescópicas**).
@trad
Cada fracción es una resta: $\dfrac{1}{1\cdot 2} = 1 - \dfrac12$, $\dfrac{1}{2\cdot 3} = \dfrac12 - \dfrac13$, …, $\dfrac{1}{49\cdot 50} = \dfrac{1}{49} - \dfrac{1}{50}$.

Al sumar, se cancelan todos los términos del medio y queda

$$S = 1 - \frac{1}{50} = \frac{49}{50}$$

**Respuesta: $\dfrac{49}{50}$ (E).**
@fast
El resultado es $\dfrac{n}{n+1}$, donde $n$ es el último primer factor (el 49 de $49\cdot 50$): $\dfrac{49}{50}$.

@ejercicio
id: rm-series-e06
nivel: 2
@q
En una campaña de reforestación en Junín se plantan 3 árboles el primer día y cada día se planta el doble que el día anterior. Durante 10 días, ¿cuántos árboles se plantaron en total?
@opts
A) 3 072
B) 3 069
C) 1 023
D) 6 138
E) 3 066
@ans B
@idea
Cada día es el doble del anterior: **serie geométrica** con $a_1 = 3$, $q = 2$, $n = 10$ (tarjeta **Serie geométrica**).
@trad
$$S_{10} = 3\cdot\frac{2^{10} - 1}{2 - 1} = 3\cdot(1\,024 - 1) = 3\cdot 1\,023 = 3\,069$$

**Respuesta: 3 069 (B).** La alternativa 3 072 es lo que se planta el día 11 ($3\cdot 2^{10}$) y 1 023 olvida el factor 3.
@fast
En la duplicación, el total de $n$ días siempre es el siguiente día menos el primero: $3\cdot 2^{10} - 3 = 3\,072 - 3 = 3\,069$.

@ejercicio
id: rm-series-e07
nivel: 3
@q
Con los números pares se forma el siguiente arreglo triangular:

| Fila | Elementos |
|---|---|
| 1 | 2 |
| 2 | 4, 6 |
| 3 | 8, 10, 12 |
| 4 | 14, 16, 18, 20 |
| $\vdots$ | $\vdots$ |

¿Cuánto suman los números de la fila 20?
@opts
A) 8 020
B) 4 010
C) 8 000
D) 8 400
E) 7 980
@ans A
@idea
Es un arreglo triangular de pares (tarjeta **Arreglos triangulares y recorridos**). La fila $n$ tiene $n$ números; se puede usar la fórmula de la suma de la fila o hallar el primer y el último número.
@trad
Hasta la fila 20 se han usado $\dfrac{20\cdot 21}{2} = 210$ números pares, así que el último de la fila es el par número 210: $2\cdot 210 = 420$.

La fila 20 tiene 20 números, así que el primero es el par número $210 - 19 = 191$: $2\cdot 191 = 382$.

La fila es $382,\ 384,\ \dots,\ 420$, aritmética con $n = 20$:

$$S = \frac{382 + 420}{2}\cdot 20 = 401\cdot 20 = 8\,020$$

**Respuesta: 8 020 (A).** La alternativa 4 010 es la suma de la fila 20 del arreglo de naturales (la mitad).
@fast
En el arreglo de pares la suma de la fila $n$ es $n(n^2 + 1)$: $20\cdot 401 = 8\,020$. Es el doble de la de naturales ($\frac{n(n^2+1)}{2} = 4\,010$).

@ejercicio
id: rm-series-e08
nivel: 3
@q
Calcula el valor de $\displaystyle\sum_{k=1}^{10} \left(3k^2 - 2k + 1\right)$.
@opts
A) 1 045
B) 1 155
C) 1 055
D) 1 210
E) 1 065
@ans C
@idea
Se usan las propiedades de la sigma: se reparte la suma en tres, se saca cada constante y se aplican las sumas notables (tarjeta **Qué es una serie y la notación sigma**).
@trad
Reparte la suma:

$$\sum_{k=1}^{10}(3k^2 - 2k + 1) = 3\sum k^2 - 2\sum k + \sum 1$$

Valores con $n = 10$: $\sum k^2 = \dfrac{10\cdot 11\cdot 21}{6} = 385$, $\ \sum k = \dfrac{10\cdot 11}{2} = 55$, $\ \sum 1 = 10$.

$$3(385) - 2(55) + 10 = 1\,155 - 110 + 10 = 1\,055$$

**Respuesta: 1 055 (C).** La alternativa 1 155 solo calcula $3\sum k^2$.
@fast
Comprueba con los primeros términos: $k = 1$ da $2$; $k = 2$ da $9$; $k = 3$ da $22$. La suma total de $\sum k^2$ y $\sum k$ ya la memorizas con $n = 10$ (385 y 55). Solo queda combinar: $1\,155 - 110 + 10$.
