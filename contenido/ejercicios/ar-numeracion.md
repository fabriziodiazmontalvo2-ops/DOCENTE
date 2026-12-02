@ejercicio
id: ar-numeracion-r01
tema: ar-numeracion
nivel: 3
@q
El año 2 025 se escribe en base 5. ¿Cuál es la suma de las cifras de ese numeral?
@opts
A) 5
B) 6
C) 7
D) 8
E) 9
@ans A
@idea
Se aplica **Cambio de base**: de base 10 a base 5 se divide sucesivamente entre 5 y se leen los residuos de abajo hacia arriba.
@pista
Divide 2 025 entre 5 una y otra vez hasta que el cociente sea menor que 5.
@trad
$2\,025 \div 5 = 405$ resto 0. $405 \div 5 = 81$ resto 0. $81 \div 5 = 16$ resto 1. $16 \div 5 = 3$ resto 1. El último cociente es 3.

Leyendo de abajo hacia arriba: $2\,025 = \overline{31100}_{(5)}$.

Comprobación: $3\cdot625 + 1\cdot125 + 1\cdot25 = 1\,875 + 125 + 25 = 2\,025$ ✓.

Suma de cifras: $3+1+1+0+0 = 5$.

**Respuesta: 5 (A).**
@fast
Descompón con potencias de 5: $2\,025 = 3(625) + 150$; $150 = 1(125) + 25$; $25 = 1(25)$. Cifras 3, 1, 1, 0, 0: suma 5.

@ejercicio
id: ar-numeracion-r02
tema: ar-numeracion
nivel: 5
@q
¿Cuántos numerales de tres cifras de la base 7, $\overline{abc}_{(7)}$, cumplen que la cifra central es mayor que cada una de las otras dos?
@opts
A) 56
B) 60
C) 64
D) 70
E) 72
@ans D
@idea
Se aplica **Cantidad de cifras y de numerales**: las cifras en base 7 van de 0 a 6 y la primera no puede ser 0. Se cuenta fijando la cifra central $b$ y viendo cuántas opciones quedan para $a$ y $c$.
@pista
Fija $b$ y pregúntate cuántos valores puede tomar $a$ (distinto de 0) y cuántos $c$.
@trad
Para un valor $b$: $a$ puede ser $1, 2, \ldots, b-1$, es decir $(b-1)$ opciones; $c$ puede ser $0, 1, \ldots, b-1$, es decir $b$ opciones.

Cantidad para cada $b$: $(b-1)\cdot b$.

| $b$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $(b-1)b$ | 0 | 2 | 6 | 12 | 20 | 30 |

Total: $0+2+6+12+20+30 = 70$.

**Respuesta: 70 (D).**
@fast
La suma es $\sum_{b=1}^{6} b(b-1) = 2\sum \binom{b}{2} = 2\binom{7}{3} = 2\cdot 35 = 70$.

@ejercicio
id: ar-numeracion-r03
tema: ar-numeracion
nivel: 6
@q
El complemento aritmético del numeral $\overline{abc}_{(6)}$ es $\overline{cab}_{(6)}$. Halla $a + b + c$.
@opts
A) 6
B) 7
C) 8
D) 9
E) 10
@ans C
@idea
Se aplica **Complemento aritmético** en una base distinta de 10: $\text{CA}(N) = 6^3 - N$ para un numeral de tres cifras. Luego se usa **Valor posicional y descomposición polinómica** para escribir ambos lados con $a$, $b$ y $c$.
@pista
Escribe $216 - \overline{abc}_{(6)} = \overline{cab}_{(6)}$ y descompón ambos.
@trad
$6^3 = 216$. La igualdad es $216 - (36a + 6b + c) = 36c + 6a + b$, es decir:

$$216 = 42a + 7b + 37c$$

El número $42a + 7b$ es múltiplo de 7, así que $216 - 37c$ debe serlo. Como $216 \equiv 6$ y $37 \equiv 2 \pmod 7$: $2c \equiv 6$, luego $c = 3$ (única cifra posible: $c \equiv 3 \pmod 7$ con $c \le 5$).

Entonces $42a + 7b = 216 - 111 = 105$, es decir $6a + b = 15$. Con $b \le 5$: $a = 2$, $b = 3$.

Comprobación: $\overline{233}_{(6)} = 93$; $216 - 93 = 123 = \overline{323}_{(6)}$ ✓.

$a+b+c = 2+3+3 = 8$.

**Respuesta: 8 (C).**
@fast
En base 6 el complemento aritmético se obtiene cifra a cifra: la última cifra significativa se complementa a 6 y las anteriores a 5. Entonces, con $\text{CA} = \overline{cab}$: unidades $b = 6 - c$, decenas $a = 5 - b$, centenas $c = 5 - a$.

De $c = 5 - a$ y $b = 6 - c = 1 + a$ sale $a = 5 - b = 4 - a$, es decir $a = 2$, $b = 3$, $c = 3$. Suma 8.

@ejercicio
id: ar-numeracion-r04
tema: ar-numeracion
nivel: 6
@q
Sea $A$ el conjunto de los enteros positivos que se escriben con exactamente 3 cifras en base 5 y $B$ el conjunto de los que se escriben con exactamente 4 cifras en base 3. ¿Cuántos elementos tiene $A - B$?
@opts
A) 36
B) 40
C) 44
D) 46
E) 54
@ans D
@idea
Se combinan **Cantidad de cifras y de numerales** y las **Operaciones entre conjuntos**: un numeral de $k$ cifras en base $b$ va de $b^{k-1}$ a $b^k - 1$. Se hallan los dos intervalos y se resta.
@pista
En base 5, tres cifras van de $5^2$ a $5^3 - 1$.
@trad
$A$: de $5^2 = 25$ a $5^3 - 1 = 124$. Tiene $124 - 25 + 1 = 100$ elementos.

$B$: de $3^3 = 27$ a $3^4 - 1 = 80$. Tiene $80 - 27 + 1 = 54$ elementos.

Como $27 \ge 25$ y $80 \le 124$, $B \subset A$. Entonces $n(A - B) = 100 - 54 = 46$.

Comprobación: quedan $25, 26$ (2 números) y $81$ a $124$ (44 números): $2 + 44 = 46$ ✓.

**Respuesta: 46 (D).**
@fast
Observa solo los extremos: $B \subset A$ porque $[27; 80] \subset [25; 124]$. Entonces $n(A-B) = n(A) - n(B) = 100 - 54 = 46$.
