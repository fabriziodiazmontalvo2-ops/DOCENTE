@ejercicio
id: rm-operadores-r01
tema: rm-operadores
nivel: 3
@q
Se define la operación $a \ast b = a^2 - 2ab$. Si $x$ es un número natural y se cumple que $x \ast 3 = 16$, halla $x$.
@opts
A) 6
B) 8
C) 9
D) 10
E) 12
@ans B
@idea
Se aplica **Operaciones combinadas y ecuaciones**: se reemplaza $a = x$ y $b = 3$ en la fórmula, con lo que la operación se convierte en una ecuación de segundo grado en $x$.
@pista
El primer número de la operación sustituye a $a$ y el segundo a $b$.
@trad
$x \ast 3 = x^2 - 2\cdot x\cdot 3 = x^2 - 6x$.

La ecuación es $x^2 - 6x = 16$, es decir, $x^2 - 6x - 16 = 0$, que se factoriza como $(x - 8)(x + 2) = 0$.

Las soluciones son $x = 8$ y $x = -2$. Como $x$ es natural, $x = 8$.

Comprobación: $8 \ast 3 = 64 - 48 = 16$.

**Respuesta: 8 (B).**
@fast
Prueba las alternativas en $x^2 - 6x$: con 8, $64 - 48 = 16$. Con 6 da 0, con 9 da 27, con 10 da 40 y con 12 da 72.

@ejercicio
id: rm-operadores-r02
tema: rm-operadores
nivel: 5
@q
Se define $f(x) = 2x - 3$ y una función $g$ tal que $g\big(f(x)\big) = 4x^2 - 2x + 1$ para todo $x$. Calcula $g\big(g(1)\big)$.
@opts
A) 57
B) 13
C) 3 541
D) 121
E) 241
@ans E
@idea
Se aplica **Operador compuesto y por casos**: $g$ está definida solo a través de $f$. Para hallar $g(1)$ se busca el $x$ que hace $f(x) = 1$, y se repite el proceso con el resultado.
@pista
Para evaluar $g$ en un número $t$, resuelve $2x - 3 = t$ y reemplaza ese $x$ en $4x^2 - 2x + 1$.
@trad
**Hallar $g(1)$.** $f(x) = 1$ da $2x - 3 = 1$, entonces $x = 2$. Luego $g(1) = 4(2)^2 - 2(2) + 1 = 16 - 4 + 1 = 13$.

**Hallar $g(13)$.** $f(x) = 13$ da $2x - 3 = 13$, entonces $x = 8$. Luego $g(13) = 4(8)^2 - 2(8) + 1 = 256 - 16 + 1 = 241$.

Así $g(g(1)) = g(13) = 241$.

Segundo camino: con $x = \dfrac{t+3}{2}$ se obtiene $g(t) = (t+3)^2 - (t+3) + 1 = t^2 + 5t + 7$. Entonces $g(1) = 13$ y $g(13) = 169 + 65 + 7 = 241$.

**Respuesta: 241 (E).**
@fast
Sin hallar la fórmula general: dos veces el paso «resolver $2x-3=t$». $1 \to x=2 \to 13$ y $13 \to x=8 \to 241$. (La alternativa B, 13, es solo $g(1)$.)

@ejercicio
id: rm-operadores-r03
tema: rm-operadores
nivel: 6
@q
En el conjunto $\{0,\ 1,\ 2,\ 3,\ 4\}$ se define la operación $\star$ mediante la tabla. Se sabe que la operación es asociativa. Si $a^{-1}$ denota el inverso de $a$ respecto del elemento neutro, halla $x$ en:
$$(x \star 2^{-1}) \star 3 = 0^{-1}$$

| $\star$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| **0** | 1 | 2 | 3 | 4 | 0 |
| **1** | 2 | 3 | 4 | 0 | 1 |
| **2** | 3 | 4 | 0 | 1 | 2 |
| **3** | 4 | 0 | 1 | 2 | 3 |
| **4** | 0 | 1 | 2 | 3 | 4 |
@opts
A) 0
B) 1
C) 2
D) 3
E) 4
@ans C
@idea
Se aplica **Operaciones definidas por tablas**: se busca el elemento neutro (la fila que repite la cabecera) y los inversos (los lugares donde aparece el neutro), y luego se resuelve la ecuación cancelando con inversos, usando la asociatividad.
@pista
La fila del 4 es igual a la fila de encabezado, así que el neutro es el 4.
@trad
**Neutro.** La fila del 4 es $0\ 1\ 2\ 3\ 4$, igual al encabezado (y la columna del 4 también): $e = 4$.

**Inversos.** Se busca el 4 dentro de la tabla: $0 \star 3 = 4$, entonces $0^{-1} = 3$. Y $2 \star 1 = 4$, entonces $2^{-1} = 1$.

La ecuación queda $(x \star 1) \star 3 = 3$.

Como $4 \star 3 = 3$ (el 4 es el neutro) y la operación es asociativa, el elemento $y = x \star 1$ debe cumplir $y \star 3 = 3$; en la columna del 3, el valor 3 solo aparece en la fila del 4, así que $x \star 1 = 4$.

Entonces $x$ es el inverso de 1. En la tabla, $2 \star 1 = 4$, luego $x = 2$.

Comprobación con la tabla: $2 \star 1 = 4$ y $4 \star 3 = 3 = 0^{-1}$.

**Respuesta: 2 (C).**
@fast
La tabla sigue la regla $a \star b = (a + b + 1)$ módulo 5 (por ejemplo, $2 \star 3 = 6 \to 1$). Entonces $(x \star 1) \star 3 = x + 1 + 1 + 3 + 1 = x + 6 \equiv x + 1 \pmod 5$, y debe ser 3: $x = 2$.

@ejercicio
id: rm-operadores-r04
tema: rm-operadores
nivel: 6
@q
Se define la operación $a \star b = a + b + ab$, que es asociativa. Calcula:
$$1 \star 2 \star 3 \star 4 \star 5 \star 6$$
@opts
A) 5 039
B) 5 040
C) 719
D) 5 041
E) 4 319
@ans A
@idea
Se aplica **Operación definida por una fórmula**, con una factorización que evita calcular cinco operaciones seguidas: $a + b + ab = (a+1)(b+1) - 1$, así que al sumar 1 al resultado cada operación se vuelve un producto.
@pista
Suma 1 a $a + b + ab$ y factoriza.
@trad
$a \star b + 1 = a + b + ab + 1 = (a+1)(b+1)$.

Por tanto, al encadenar, el resultado más 1 es el producto de los $(a+1)$:

$$(1 \star 2 \star 3 \star 4 \star 5 \star 6) + 1 = 2\cdot 3\cdot 4\cdot 5\cdot 6\cdot 7 = 5\,040.$$

El resultado es $5\,040 - 1 = 5\,039$.

Comprobación paso a paso: $1\star 2 = 5$; $5 \star 3 = 23$; $23 \star 4 = 119$; $119 \star 5 = 719$; $719 \star 6 = 5\,039$.

**Respuesta: 5 039 (A).**
@fast
$a \star b = (a+1)(b+1) - 1$: multiplica $2\cdot3\cdot4\cdot5\cdot6\cdot7 = 5\,040$ y resta 1. Cuidado con la alternativa C (719), que es lo que sale al detenerse en el 5.
