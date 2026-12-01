@leccion ar-numeracion
titulo: Sistemas de numeración
resumen: Aprenderás a leer numerales en cualquier base, a descomponerlos, a cambiar de base y a resolver igualdades entre numerales. Es un tema de 8 de los 27 exámenes revisados de la UNCP.
prerrequisitos: nv-enteros

@examen
Las preguntas de numeración de la UNCP se repiten en estos modelos:

- **Igualdad de numerales en bases distintas**: $\overline{567}_{(m)} = \overline{375}_{(n)}$ y se pide $m + n$ o $m \cdot n$.
- **Numeral con la misma cifra repetida en base desconocida**: $\overline{111}_{(n)} = 57$, hallar $n$.
- **Cambio de base** y operaciones en una base distinta de la decimal.
- **Conteo de numerales** de cierta forma (capicúas, de tres cifras en base $b$).
- **Complemento aritmético** de un numeral y suma de cifras.
- **Numerales con cifras desconocidas** que cumplen una condición al invertir o sumar.

Casi todo se resuelve con la **descomposición polinómica** y con la regla «la cifra es menor que la base».

@teoria Numeral, cifra y base
Un **sistema de numeración** es una forma de escribir números con un grupo de símbolos. La **base** $b$ dice cuántas unidades de un orden forman una unidad del orden siguiente. Con base $b$ se usan las cifras $0, 1, 2, \dots, b-1$.

- En base 10 (decimal): cifras de 0 a 9.
- En base 2 (binario): cifras 0 y 1.
- En base 5: cifras de 0 a 4.

El numeral $\overline{abc}_{(n)}$ tiene tres cifras $a$, $b$, $c$ y está escrito en base $n$. Se cumple:

$$0 \le \text{cifra} < n \qquad \text{y la primera cifra no es cero}$$

> **Ejemplo:** $\overline{2413}_{(5)}$ es válido (todas las cifras son menores que 5). $\overline{2513}_{(5)}$ **no** es válido porque tiene un 5.

> **Ojo:** la base de un numeral siempre es **mayor que su cifra más grande**. Si ves un 7 en un numeral, la base es al menos 8.

Cuando no se escribe la base, es decimal: el numeral $\overline{ab}$ de dos cifras vale $10a + b$.

@teoria Valor posicional y descomposición polinómica
Cada cifra vale según el lugar que ocupa. De derecha a izquierda, los lugares valen $1, b, b^2, b^3, \dots$ La **descomposición polinómica** escribe el número como suma de cifra por potencia de la base:

$$\overline{abcd}_{(n)} = a \cdot n^3 + b \cdot n^2 + c \cdot n + d$$

> **Ejemplo:** $\overline{2413}_{(5)} = 2 \cdot 5^3 + 4 \cdot 5^2 + 1 \cdot 5 + 3 = 250 + 100 + 5 + 3 = 358$.

Al pasar a base 10, esa suma da directamente el **valor decimal** del número.

Reglas que ahorran cuentas con numerales repetidos:

$$\overline{aa}_{(n)} = a(n + 1) \qquad \overline{aaa}_{(n)} = a(n^2 + n + 1) \qquad \overline{ab}_{(n)} + \overline{ba}_{(n)} = (a + b)(n + 1)$$

> **Ejemplo:** $\overline{44}_{(7)} = 4 \cdot 8 = 32$; $\overline{111}_{(5)} = 25 + 5 + 1 = 31$.

@teoria Cambio de base
**De base $n$ a base 10:** descomposición polinómica (ver tarjeta anterior).

**De base 10 a base $n$:** divisiones sucesivas entre $n$. Los residuos, leídos **de abajo hacia arriba**, son las cifras.

> **Ejemplo:** pasar 245 a base 6.
> $245 \div 6 = 40$, residuo 5. $\quad 40 \div 6 = 6$, residuo 4. $\quad 6 \div 6 = 1$, residuo 0. $\quad 1 \div 6 = 0$, residuo 1.
> Leyendo los residuos de abajo hacia arriba: $245 = \overline{1045}_{(6)}$.
> Comprobación: $1 \cdot 216 + 0 \cdot 36 + 4 \cdot 6 + 5 = 245$.

**De una base $m$ a otra base $n$** (ninguna decimal): primero a base 10 y luego a la base final.

> **Ejemplo:** $\overline{213}_{(4)} = 2 \cdot 16 + 4 + 3 = 39$. Pasar a base 5: $39 \div 5 = 7$ (resto 4); $7 \div 5 = 1$ (resto 2); $1 \div 5 = 0$ (resto 1). Entonces $39 = \overline{124}_{(5)}$.

**Caso especial base 2 y base 8.** Cada cifra en base 8 equivale a tres cifras en base 2 (porque $8 = 2^3$), así que se agrupan de 3 en 3.

> **Ejemplo:** $\overline{101\,110}_{(2)}$: grupos $101 = 5$ y $110 = 6$, entonces es $\overline{56}_{(8)}$.

@teoria Cantidad de cifras y de numerales
Si $N$ tiene $k$ cifras en base $b$, entonces:

$$b^{k-1} \le N < b^{k}$$

Los numerales de $k$ cifras en base $b$ son $(b - 1) \cdot b^{k-1}$: la primera cifra tiene $b - 1$ opciones (no puede ser 0) y las demás $b$ opciones.

> **Ejemplo:** en base 8 hay $7 \cdot 8 \cdot 8 = 448$ numerales de tres cifras. El mayor es $\overline{777}_{(8)} = 511$ y el menor es $\overline{100}_{(8)} = 64$.

**Capicúa**: numeral que se lee igual al derecho que al revés. Un capicúa de tres cifras $\overline{aba}_{(b)}$ queda determinado por $a$ y $b$: hay $(b - 1) \cdot b$.

> **Ejemplo:** en base 7 hay $6 \cdot 7 = 42$ capicúas de tres cifras.

> **Truco:** al escribir el **mismo número** en dos bases, la base **menor** necesita **más cifras**. En base 2 un número es mucho más largo que en base 10.

@teoria Igualdad de numerales en bases distintas
Cuando dos numerales en distintas bases son iguales, se pasa cada uno a base 10 y se **igualan** las descomposiciones polinómicas.

> **Ejemplo:** $\overline{23}_{(n)} = \overline{32}_{(7)}$. Lado derecho: $3 \cdot 7 + 2 = 23$. Lado izquierdo: $2n + 3$. Entonces $2n + 3 = 23$ y $n = 10$.

Pasos para resolver:
1. Escribe las cifras y anota que **cada cifra es menor que su base**.
2. Aplica la descomposición polinómica a cada lado.
3. Resuelve la ecuación. Descarta las soluciones que no cumplan «cifra menor que base».

> **Ejemplo (cifras desconocidas):** si $\overline{ab}_{(8)} = 2 \cdot \overline{ba}_{(5)}$, se arma $8a + b = 2(5b + a)$ y queda $6a = 9b$, o sea $2a = 3b$. Como $a$ y $b$ aparecen en base 5, son menores que 5 y no nulos: $(a, b) = (3, 2)$. Comprobación: $\overline{32}_{(8)} = 26$ y $2 \cdot \overline{23}_{(5)} = 2 \cdot 13 = 26$.

@teoria Complemento aritmético
El **complemento aritmético** (CA) de un numeral de $k$ cifras es lo que le falta para llegar a la siguiente potencia de la base:

$$\text{CA}(N) = b^{k} - N$$

En base 10 se obtiene a mano: **9 menos cada cifra, y 10 menos la última cifra no nula**; los ceros finales se mantienen.

> **Ejemplo:** $\text{CA}(4\,725) = 10\,000 - 4\,725 = 5\,275$. A mano: $9 - 4 = 5$, $9 - 7 = 2$, $9 - 2 = 7$ y $10 - 5 = 5$.

@formulas
- $\overline{abcd}_{(n)} = a n^3 + b n^2 + c n + d$, con $0 \le \text{cifra} < n$ y $a \ne 0$
- $\overline{aa}_{(n)} = a(n+1)$; $\ \overline{aaa}_{(n)} = a(n^2 + n + 1)$; $\ \overline{ab}_{(n)} + \overline{ba}_{(n)} = (a+b)(n+1)$
- Base 10 $\to$ base $n$: divisiones sucesivas; se leen los residuos de abajo hacia arriba
- $N$ de $k$ cifras en base $b$: $b^{k-1} \le N < b^k$
- Cantidad de numerales de $k$ cifras en base $b$: $(b-1) \cdot b^{k-1}$
- Capicúas de 3 cifras en base $b$: $(b-1) \cdot b$
- $\text{CA}(N) = b^k - N$

@errores
- Usar una cifra igual o mayor que la base (por ejemplo, un 5 en base 5).
- Leer los residuos de las divisiones en el orden en que salen (hay que leerlos **de abajo hacia arriba**).
- Olvidar que a mayor base, el numeral tiene menos cifras (y a menor base, más cifras).
- En una igualdad de bases, no descartar las soluciones que rompen «cifra menor que base».
- Pasar de una base no decimal a otra directamente sin pasar por la base 10.
- Contar la primera cifra con $b$ opciones en lugar de $b - 1$ (no puede ser 0).

@ejemplo De la teoría al ejercicio: cambio de base
@q
Expresa en base 7 el número $\overline{3\,0\,2}_{(5)}$ y da la cifra del medio del resultado (la del segundo orden).
@idea
Tarjeta **Cambio de base**: de una base no decimal a otra se pasa primero a base 10 con la **descomposición polinómica** y luego se divide sucesivamente entre la base final.
@trad
A base 10: $\overline{302}_{(5)} = 3 \cdot 25 + 0 \cdot 5 + 2 = 77$.

A base 7: $77 \div 7 = 11$, residuo 0; $11 \div 7 = 1$, residuo 4; $1 \div 7 = 0$, residuo 1.

Residuos de abajo hacia arriba: $\overline{140}_{(7)}$.

La cifra del segundo orden (la del medio) es 4.

**Respuesta: 4** (el numeral es $\overline{140}_{(7)}$).
@fast
Como $77 = 7 \cdot 11$, termina en 0 en base 7. Luego $11 = 1 \cdot 7 + 4$, así que las cifras son $1, 4, 0$.

@ejemplo Base desconocida con numeral repetido
@q
Si $\overline{567}_{(m)} = 375$, halla $m$.
@idea
Tarjeta **Valor posicional y descomposición polinómica**. El lado izquierdo está en base $m$: se descompone y se iguala a 375. Además, como aparece la cifra 7, $m \ge 8$.
@trad
$5m^2 + 6m + 7 = 375$, entonces $5m^2 + 6m - 368 = 0$.

Factoriza: $(5m + 46)(m - 8) = 0$. La raíz positiva es $m = 8$.

Comprobación: $5 \cdot 64 + 6 \cdot 8 + 7 = 320 + 48 + 7 = 375$. Además $m = 8 > 7$, así que la cifra 7 es válida.

**Respuesta: $m = 8$.**
@fast
Como $m \ge 8$, prueba $m = 8$: $5 \cdot 64 = 320$ y $320 + 48 + 7 = 375$. Coincide al primer intento.

@ejemplo Cantidad de numerales
@q
¿Cuántos numerales de tres cifras hay en base 8 y cuántos de ellos son capicúas?
@idea
Tarjeta **Cantidad de cifras y de numerales**. En base 8 las cifras son 0 a 7. La primera cifra no puede ser 0. En un capicúa de tres cifras la última es igual a la primera.
@trad
Primera cifra: 7 opciones (de 1 a 7). Segunda: 8 opciones. Tercera: 8 opciones.

Total: $7 \cdot 8 \cdot 8 = 448$.

Capicúas $\overline{aba}_{(8)}$: elige $a$ (7 opciones) y $b$ (8 opciones); la tercera cifra queda fija. Son $7 \cdot 8 = 56$.

**Respuesta: 448 numerales y 56 capicúas.**
@fast
Comprueba con valores: el menor es $\overline{100}_{(8)} = 64$ y el mayor $\overline{777}_{(8)} = 511$. Hay $511 - 64 + 1 = 448$ números. Coincide.

@ejercicio
id: ar-numeracion-e01
nivel: 1
diag: si
@q
Convierte $\overline{213}_{(4)}$ a base 10.
@opts
A) 33
B) 36
C) 39
D) 45
E) 27
@ans C
@idea
De una base cualquiera a base 10 se usa la **descomposición polinómica**: cada cifra por la potencia de la base de su lugar.
@pista
Los lugares valen $4^2$, $4^1$ y $4^0$.
@trad
$\overline{213}_{(4)} = 2 \cdot 4^2 + 1 \cdot 4 + 3 = 32 + 4 + 3 = 39$.

**Respuesta: 39 (C).**

@ejercicio
id: ar-numeracion-e02
nivel: 1
@q
Expresa el número 77 en base 8.
@opts
A) 151
B) 115
C) 511
D) 133
E) 107
@ans B
@idea
De base 10 a otra base: divisiones sucesivas entre la base y lectura de los residuos **de abajo hacia arriba**.
@trad
$77 \div 8 = 9$, residuo 5.

$9 \div 8 = 1$, residuo 1.

$1 \div 8 = 0$, residuo 1.

Residuos de abajo hacia arriba: 1, 1, 5. Entonces $77 = \overline{115}_{(8)}$.

Comprobación: $64 + 8 + 5 = 77$.

**Respuesta: 115 (B).** El 511 es el error de leer los residuos en el orden en que salen.

@ejercicio
id: ar-numeracion-e03
nivel: 2
diag: si
@q
Si $\overline{23}_{(n)} = \overline{32}_{(7)}$, halla $n$.
@opts
A) 11
B) 9
C) 12
D) 10
E) 8
@ans D
@idea
Igualdad de numerales en bases distintas: se pasa cada lado a base 10 con la descomposición polinómica y se igualan.
@trad
Lado derecho: $\overline{32}_{(7)} = 3 \cdot 7 + 2 = 23$.

Lado izquierdo: $\overline{23}_{(n)} = 2n + 3$.

Igualando: $2n + 3 = 23$, entonces $n = 10$.

Comprobación: la cifra más grande del primer numeral es 3 y $10 > 3$.

**Respuesta: 10 (D).**

@ejercicio
id: ar-numeracion-e04
nivel: 2
@q
¿Cuántos numerales capicúas de tres cifras hay en base 7?
@opts
A) 36
B) 49
C) 294
D) 48
E) 42
@ans E
@idea
Cantidad de numerales: cada cifra elegible cuenta. Un capicúa $\overline{aba}_{(7)}$ queda fijado por $a$ y $b$; $a$ no puede ser 0.
@trad
En base 7 las cifras son 0 a 6.

$a$: 6 opciones (de 1 a 6). $b$: 7 opciones (de 0 a 6). La tercera cifra es igual a la primera.

Total: $6 \cdot 7 = 42$.

**Respuesta: 42 (E).** El 294 es la cantidad de **todos** los numerales de tres cifras ($6 \cdot 7 \cdot 7$).

@ejercicio
id: ar-numeracion-e05
nivel: 2
@q
Si $\overline{111}_{(n)} = 57$, halla el valor de $n$.
@opts
A) 7
B) 6
C) 8
D) 9
E) 5
@ans A
@idea
Descomposición polinómica de un numeral repetido: $\overline{111}_{(n)} = n^2 + n + 1$. Se iguala a 57 y se resuelve la ecuación.
@trad
$n^2 + n + 1 = 57$, entonces $n^2 + n - 56 = 0$.

Factoriza: $(n + 8)(n - 7) = 0$. La raíz positiva es $n = 7$.

Comprobación: $49 + 7 + 1 = 57$.

**Respuesta: 7 (A).**
@fast
Prueba con las alternativas: $n = 6$ da $36 + 6 + 1 = 43$; $n = 7$ da $49 + 7 + 1 = 57$. Coincide.

@ejercicio
id: ar-numeracion-e06
nivel: 2
@q
Efectúa en base 8: $\overline{345}_{(8)} + \overline{276}_{(8)}$.
@opts
A) 621
B) 643
C) 653
D) 633
E) 543
@ans B
@idea
Para sumar en base $n$, se suma columna por columna y cada vez que se llega a $n$ o más, se «lleva» una unidad al siguiente orden. Aquí $n = 8$.
@trad
Unidades: $5 + 6 = 11 = 1 \cdot 8 + 3$. Se escribe 3 y se lleva 1.

Segundo orden: $4 + 7 + 1 = 12 = 1 \cdot 8 + 4$. Se escribe 4 y se lleva 1.

Tercer orden: $3 + 2 + 1 = 6$. Se escribe 6.

Resultado: $\overline{643}_{(8)}$.

Comprobación en base 10: $\overline{345}_{(8)} = 229$ y $\overline{276}_{(8)} = 190$; suma 419 y $\overline{643}_{(8)} = 384 + 32 + 3 = 419$.

**Respuesta: 643 (B).** El 621 es la suma «como si fuera base 10».

@ejercicio
id: ar-numeracion-e07
nivel: 3
@q
Si $\overline{abc}_{(5)} = \overline{cba}_{(8)}$, halla $a + b + c$.
@opts
A) 5
B) 6
C) 7
D) 8
E) 9
@ans C
@idea
Igualdad de numerales en bases distintas. Como aparecen en base 5, las cifras son menores que 5; y $c \ne 0$ porque es la primera cifra en base 8.
@trad
Igualando las descomposiciones: $25a + 5b + c = 64c + 8b + a$.

Agrupa: $24a = 3b + 63c$, y dividiendo entre 3: $8a = b + 21c$.

Como $c \ge 1$ y $c \le 4$: si $c = 1$, $8a = b + 21$ y $b = 8a - 21$. Con $a \le 4$: $a = 3$ da $b = 3$ (válido) y $a = 4$ da $b = 11$ (no válido).

Si $c \ge 2$, $b + 21c \ge 42$ exigiría $a \ge 6$, que no es cifra de base 5.

Entonces $a = 3$, $b = 3$, $c = 1$.

Comprobación: $\overline{331}_{(5)} = 75 + 15 + 1 = 91$ y $\overline{133}_{(8)} = 64 + 24 + 3 = 91$.

$a + b + c = 7$.

**Respuesta: 7 (C).**
@fast
De $8a = b + 21c$ nota que el segundo miembro debe ser múltiplo de 8. Prueba $c = 1$: $b + 21$ debe ser múltiplo de 8 con $b \le 4$; $b = 3$ da 24 y $a = 3$. Los otros valores de $b$ no sirven.

@ejercicio
id: ar-numeracion-e08
nivel: 3
@q
Dos bases consecutivas pares $m$ y $n = m + 2$ cumplen $\overline{567}_{(m)} = \overline{375}_{(n)}$. Halla $m \cdot n$.
@opts
A) 72
B) 90
C) 64
D) 80
E) 100
@ans D
@idea
Igualdad de numerales en bases distintas, con una relación entre las bases ($n = m + 2$). Se descomponen ambos lados y se reemplaza $n$ para obtener una ecuación en $m$. Además $m \ge 8$ por la cifra 7.
@trad
Lado izquierdo: $5m^2 + 6m + 7$. Lado derecho: $3n^2 + 7n + 5$ con $n = m + 2$.

$3(m + 2)^2 + 7(m + 2) + 5 = 3m^2 + 12m + 12 + 7m + 14 + 5 = 3m^2 + 19m + 31$.

Igualando: $5m^2 + 6m + 7 = 3m^2 + 19m + 31$, entonces $2m^2 - 13m - 24 = 0$.

Factoriza: $(2m + 3)(m - 8) = 0$. La raíz válida es $m = 8$ y $n = 10$.

Comprobación: $\overline{567}_{(8)} = 375$ y $\overline{375}_{(10)} = 375$.

$m \cdot n = 8 \cdot 10 = 80$.

**Respuesta: 80 (D).**
@fast
Las bases deben ser mayores que 7. Prueba $m = 8$ y $n = 10$ (consecutivas pares): $320 + 48 + 7 = 375$ y $375$ en base 10 es 375. Coincide y $8 \cdot 10 = 80$.
