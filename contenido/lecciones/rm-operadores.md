@leccion rm-operadores
titulo: Operadores matemáticos
resumen: Aprenderás a evaluar operaciones inventadas (con símbolos como *, Δ o ⊕), a resolver ecuaciones con ellas y a leer tablas de doble entrada con elemento neutro e inverso. Es un tema de puntos casi seguros en la UNCP.
prerrequisitos: nv-enteros, rm-sucesiones

@examen
Casi todos los exámenes de la UNCP traen una o dos preguntas de operadores. Los modelos son:

- **Operación definida por fórmula.** «Se define $a * b = 2a + b$. Calcula $(3 * 2) * 5$». Solo hay que reemplazar con cuidado.
- **Ecuación con operador.** «Si $x * 3 = 17$, halla $x$». Se sustituye y se resuelve una ecuación común.
- **Regla escondida o compuesta.** La regla no se da, se deduce de ejemplos; o se define con un argumento que no es una letra sola, como $f(2x - 1) = 4x + 3$.
- **Tabla de doble entrada.** Piden el elemento neutro, el inverso de un elemento o resolver una ecuación usando la tabla.
- **Operación recursiva.** «$f(x + 1) = f(x) + 2x$, halla $f(30)$»: se reduce a una suma.

Este tema no requiere teoría difícil: pide **orden** y **sustituir sin saltarse pasos**.

@teoria Operación definida por una fórmula
Un **operador matemático** es un símbolo (como $*$, $\Delta$, $\oplus$, $\#$) al que el problema le da una regla. No significa suma ni producto: significa **lo que el enunciado diga**.

Para usarlo: pon el número de la **izquierda** donde está la primera letra y el de la **derecha** donde está la segunda. El orden importa.

> **Ejemplo:** si $a * b = 2a + b$, entonces $3 * 4 = 2(3) + 4 = 10$. En cambio, $4 * 3 = 2(4) + 3 = 11$. Las dos operaciones **no** dan lo mismo.

Cuando el operador tiene una sola letra, por ejemplo $\boxed{x} = x^2 - 1$ o $x^\star = 3x + 2$, se hace lo mismo: se reemplaza cada $x$ por el número.

> **Truco:** escribe la regla con «huecos»: $(\ \ ) * (\ \ ) = 2(\ \ ) + (\ \ )$. Rellena los huecos con los números y calcula. Así no confundes el orden.

@teoria Operaciones combinadas y ecuaciones
Si hay **paréntesis**, se resuelve primero lo de adentro y el resultado se usa como un número más.

> **Ejemplo:** con $a \oplus b = a^2 - 3b$ calcula $(4 \oplus 2) \oplus 1$. Primero $4 \oplus 2 = 16 - 6 = 10$. Luego $10 \oplus 1 = 100 - 3 = 97$.

Cuando aparece una incógnita, **se aplica la regla igual** y queda una ecuación de las de siempre.

> **Ejemplo:** con $a * b = 3a - b$, resuelve $x * 4 = 11$. Se sustituye: $3x - 4 = 11$, entonces $3x = 15$ y $x = 5$.

Si el operador aparece **anidado** con la incógnita adentro, se resuelve de adentro hacia afuera dejando $x$ en una expresión.

> **Ejemplo:** con $a \Delta b = 2a - b$, resuelve $(x \Delta 3) \Delta 4 = 10$. Primero $x \Delta 3 = 2x - 3$. Luego $(2x - 3) \Delta 4 = 2(2x - 3) - 4 = 4x - 10$. Entonces $4x - 10 = 10$ y $x = 5$.

@teoria Operador compuesto y por casos
**Argumento que no es una letra sola.** A veces la regla se da así: $f(2x - 1) = 4x + 3$. La regla no dice qué hacer con $f(9)$ directamente. Se **iguala el argumento** al número pedido y se halla $x$:

$$2x - 1 = 9 \Rightarrow x = 5 \Rightarrow f(9) = 4(5) + 3 = 23$$

> **Ojo:** no reemplaces $x = 9$ en la parte derecha ($4\cdot 9 + 3 = 39$ es trampa frecuente). El número pedido va en el argumento, no en la $x$.

Otra forma de resolverlo es **reescribir la regla**: si $2x - 1 = t$, entonces $x = \dfrac{t + 1}{2}$ y $f(t) = 4\cdot\dfrac{t + 1}{2} + 3 = 2t + 5$. Verifica: $f(9) = 2(9) + 5 = 23$.

**Operadores definidos con otros operadores.** Se va resolviendo en cadena: primero se evalúa el operador interno y luego el externo.

> **Ejemplo:** si $a \star b = a + 2b$ y $a \bullet b = (a \star b)\cdot b$, entonces $3 \bullet 2 = (3 + 4)\cdot 2 = 14$.

**Operadores por casos.** La regla depende de una condición: se revisa **cuál se cumple** antes de calcular.

> **Ejemplo:** $a \# b = a^2 - b^2$ si $a \ge b$, y $a \# b = 2a + b$ si $a < b$. Entonces $5 \# 3 = 25 - 9 = 16$ (porque $5 \ge 3$) y $2 \# 6 = 4 + 6 = 10$ (porque $2 < 6$).

@teoria Regla implícita: deducir la regla de ejemplos
A veces el problema no te dice la regla: te da dos o tres ejemplos y pide uno nuevo. El método es probar operaciones con los datos de la **primera fila** y **verificar con las demás**. Prueba en este orden: suma, resta, producto, cuadrados, suma o diferencia de cuadrados, y combinaciones de dos operaciones.

> **Ejemplo:** $3 \diamond 2 = 13$, $\ 4 \diamond 1 = 17$ y $\ 2 \diamond 5 = 29$. Se prueba con la primera: $3^2 + 2^2 = 13$. Se verifica: $4^2 + 1^2 = 17$ y $2^2 + 5^2 = 29$. La regla es $a \diamond b = a^2 + b^2$. Entonces $6 \diamond 3 = 36 + 9 = 45$.

> **Recuerda:** una regla solo vale si funciona con **todos** los ejemplos. Si falla uno, se descarta.

@teoria Operaciones definidas por tablas
En una **tabla de doble entrada** el resultado de $a * b$ se lee así: se busca $a$ en la **columna de la izquierda**, $b$ en la **fila de arriba**, y el resultado está en el cruce.

| $*$ | 0 | 1 | 2 |
|---|---|---|---|
| **0** | 0 | 1 | 2 |
| **1** | 1 | 2 | 0 |
| **2** | 2 | 0 | 1 |

> **Ejemplo:** $2 * 1$: fila 2, columna 1, el cruce es $0$. Entonces $2 * 1 = 0$.

Tres conceptos que casi siempre se piden:

- **Conmutativa:** $a * b = b * a$ para todos. En la tabla, ocurre cuando es **simétrica** respecto a la diagonal principal (de arriba-izquierda a abajo-derecha).
- **Elemento neutro** $e$: es el que no cambia a nadie: $a * e = e * a = a$. En la tabla, su **fila** es igual a la fila de encabezado y su **columna** es igual a la columna de encabezado. En la tabla de arriba, $e = 0$.
- **Inverso** de $a$: es el elemento $a^{-1}$ tal que $a * a^{-1} = e$. Se busca en la fila de $a$ dónde aparece el neutro; la columna de ese lugar es el inverso.

> **Ejemplo:** con la tabla anterior, ¿cuál es el inverso de 2? En la fila de 2 el neutro $0$ aparece en la columna de 1. Entonces $2^{-1} = 1$ (porque $2 * 1 = 0$).

> **Truco:** para resolver una ecuación como $x * 2 = 1$ con tabla, busca en la columna de 2 en qué fila aparece el 1.

@teoria Operaciones recursivas
Una **regla recursiva** dice cómo pasar de un término al siguiente, por ejemplo $f(x + 1) = f(x) + 3x$ con $f(1) = 2$. No se calcula con una sola sustitución: se **acumulan** los pasos.

$$f(n) = f(1) + [\,3\cdot 1 + 3\cdot 2 + \cdots + 3(n-1)\,]$$

La suma de los primeros $k$ naturales es $\dfrac{k(k+1)}{2}$.

> **Ejemplo:** con $f(x+1) = f(x) + 2x$ y $f(1) = 3$: $f(4) = 3 + 2(1) + 2(2) + 2(3) = 3 + 12 = 15$. Con la fórmula: $f(4) = 3 + 2\cdot\dfrac{3\cdot 4}{2} = 3 + 12 = 15$.

> **Ojo:** para pasar de $f(1)$ a $f(n)$ se dan **$n - 1$** pasos, con $x = 1,\ 2,\ \dots,\ n - 1$.

@formulas
- Reglas: sustituir izquierda en la primera letra y derecha en la segunda. $a * b \ne b * a$ en general.
- Paréntesis primero; anidados de adentro hacia afuera.
- $f(g(x)) = \dots$: iguala el argumento al número pedido y despeja $x$.
- Tabla: neutro $e$ = elemento cuya fila y columna repiten los encabezados; inverso de $a$: $a * a^{-1} = e$.
- Conmutativa $\Leftrightarrow$ tabla simétrica respecto de la diagonal.
- Recursiva: $f(n) = f(1) + \sum_{x=1}^{n-1} (\text{incremento})$; $\ 1 + 2 + \cdots + k = \dfrac{k(k+1)}{2}$.

@errores
- Intercambiar el orden: $a * b$ con la regla $a$ primero; reemplazar mal $a$ y $b$.
- Reemplazar la incógnita directamente en la parte derecha de $f(2x - 1) = 4x + 3$ en lugar de igualar el argumento.
- No resolver primero los paréntesis internos.
- Dar por buena una regla que funciona en un ejemplo pero no en los otros.
- En tablas, leer la columna antes que la fila (el primer elemento es el de la izquierda).
- Confundir elemento neutro con inverso. El neutro es único; el inverso depende de cada elemento.
- En recursivas, sumar $n$ pasos en vez de $n - 1$.

@ejemplo De la teoría al ejercicio: ecuación con operador
@q
Se define $a \circledast b = 2a^2 - b$. Si $x \circledast 7 = 25$ y $x > 0$, halla $x$.
@idea
Es la tarjeta **Operaciones combinadas y ecuaciones**: se sustituye en la regla, la incógnita queda en la primera posición y se resuelve la ecuación.
@trad
Reemplaza $a = x$ y $b = 7$ en la regla:

$$2x^2 - 7 = 25$$

Despeja: $2x^2 = 32$, entonces $x^2 = 16$. Como $x > 0$, $x = 4$.

**Respuesta: $x = 4$.**
@fast
Pon la regla al revés: $2a^2 = 25 + 7 = 32$, así que $a^2 = 16$. El dato $x > 0$ sirve solo para quedarte con la raíz positiva.

@ejemplo De la teoría al ejercicio: operador por casos y anidado
@q
Se define $a \# b = a^2 - b^2$ si $a \ge b$, y $a \# b = 2a + b$ si $a < b$. Calcula $(5 \# 3) \# (2 \# 6)$.
@idea
Se aplica la tarjeta **Operador compuesto y por casos**. Hay que resolver primero cada paréntesis y, en cada uno, decidir qué caso corresponde comparando $a$ con $b$.
@trad
Primer paréntesis: $5 \# 3$. Como $5 \ge 3$, se usa $a^2 - b^2$: $25 - 9 = 16$.

Segundo paréntesis: $2 \# 6$. Como $2 < 6$, se usa $2a + b$: $4 + 6 = 10$.

Ahora queda $16 \# 10$. Como $16 \ge 10$, $16^2 - 10^2 = 256 - 100 = 156$.

**Respuesta: 156.**
@fast
Para $a \ge b$ conviene usar $a^2 - b^2 = (a - b)(a + b)$. En $16 \# 10$: $(6)(26) = 156$ sin elevar al cuadrado.

@ejemplo De la teoría al ejercicio: tabla con neutro e inverso
@q
La operación $\diamond$ está definida en $\{0,\ 1,\ 2\}$ por la tabla:

| $\diamond$ | 0 | 1 | 2 |
|---|---|---|---|
| **0** | 0 | 1 | 2 |
| **1** | 1 | 2 | 0 |
| **2** | 2 | 0 | 1 |

Halla el elemento neutro, el inverso de 2 y el valor de $x$ en $(x \diamond 2) \diamond 1 = 2$.
@idea
Se aplica la tarjeta **Operaciones definidas por tablas**: el neutro es el elemento cuya fila y columna repiten los encabezados, y el inverso es el que da el neutro.
@trad
**Neutro.** La fila de 0 es $0,\ 1,\ 2$, igual al encabezado, y su columna también. Entonces $e = 0$.

**Inverso de 2.** Se busca en la fila de 2 dónde está el 0: en la columna 1 ($2 \diamond 1 = 0$). Entonces $2^{-1} = 1$.

**Ecuación.** Primero calcula $2 \diamond 1 = 0$. Como la operación es asociativa (se puede comprobar con la tabla), $(x \diamond 2) \diamond 1 = x \diamond (2 \diamond 1) = x \diamond 0 = x$. Entonces $x = 2$.

Comprobación: $2 \diamond 2 = 1$ y $1 \diamond 1 = 2$. ✓

**Respuesta: neutro 0, inverso de 2 es 1 y $x = 2$.**
@fast
Esta tabla es la suma «módulo 3»: se suma y se resta 3 si pasa de 2. El neutro es 0 (sumar 0 no cambia nada), el inverso de 2 es 1 (porque $2 + 1 = 3 \to 0$), y $x + 2 + 1 = x + 3 \to x$. Por eso $x = 2$.

@ejercicio
id: rm-operadores-e01
nivel: 1
diag: si
@q
Se define la operación $a \oplus b = 2a + 3b$. Calcula $4 \oplus 5$.
@opts
A) 22
B) 20
C) 23
D) 29
E) 40
@ans C
@idea
Es una operación definida por fórmula: se reemplaza $a = 4$ (izquierda) y $b = 5$ (derecha) en la regla (tarjeta **Operación definida por una fórmula**).
@trad
Reemplaza en $2a + 3b$:

$$4 \oplus 5 = 2(4) + 3(5) = 8 + 15 = 23$$

**Respuesta: 23 (C).** La alternativa 22 sale de intercambiar el orden: $5 \oplus 4 = 10 + 12 = 22$.
@fast
Escribe la regla con huecos: $2(\ \ ) + 3(\ \ )$. El primer hueco es 4 y el segundo es 5: $8 + 15 = 23$.

@ejercicio
id: rm-operadores-e02
nivel: 1
@q
Se define $x * y = x^2 - y$. Calcula $(3 * 2) * 1$.
@opts
A) 7
B) 49
C) 35
D) 36
E) 48
@ans E
@idea
Hay paréntesis, así que se resuelve primero $3 * 2$ y su resultado se usa como primer número de la segunda operación (tarjeta **Operaciones combinadas y ecuaciones**).
@trad
Primero el paréntesis: $3 * 2 = 3^2 - 2 = 9 - 2 = 7$.

Ahora queda $7 * 1 = 7^2 - 1 = 49 - 1 = 48$.

**Respuesta: 48 (E).** La alternativa 7 es solo el resultado del paréntesis y 49 olvida restar $y$ al final.
@fast
Después de calcular $3 * 2 = 7$, usa $x^2 - 1 = (x - 1)(x + 1)$: $(6)(8) = 48$.

@ejercicio
id: rm-operadores-e03
nivel: 2
@q
En una academia de Huancayo se inventa un operador $\diamond$ con estos resultados:

$$3 \diamond 2 = 13 \qquad 4 \diamond 1 = 17 \qquad 2 \diamond 5 = 29$$

Con la misma regla, ¿cuánto vale $6 \diamond 3$?
@opts
A) 81
B) 27
C) 54
D) 45
E) 39
@ans D
@idea
No dan la regla: hay que deducirla de los ejemplos y verificarla en todos (tarjeta **Regla implícita: deducir la regla de ejemplos**).
@trad
Con la primera fila: $3$ y $2$ dan $13$. Prueba la suma de cuadrados: $3^2 + 2^2 = 9 + 4 = 13$.

Verifica con la segunda: $4^2 + 1^2 = 17$ ✓. Con la tercera: $2^2 + 5^2 = 4 + 25 = 29$ ✓.

La regla es $a \diamond b = a^2 + b^2$. Entonces

$$6 \diamond 3 = 36 + 9 = 45$$

**Respuesta: 45 (D).** La alternativa 81 sale de usar $(a + b)^2$ y 54 de hacer $6\cdot 3\cdot 3$.
@fast
Los resultados 13, 17 y 29 son todos suma de dos cuadrados perfectos ($4 + 9$, $16 + 1$, $4 + 25$), que son los números de los ejemplos. Con eso ya intuyes $a^2 + b^2$; verifica y aplica.

@ejercicio
id: rm-operadores-e04
nivel: 2
diag: si
@q
Se define $a \Delta b = 2a - b$. Halla $x$ si $(x \Delta 3) \Delta 4 = 10$.
@opts
A) 5
B) 4
C) 6
D) 7
E) 8
@ans A
@idea
Operador anidado con una incógnita: se resuelve de adentro hacia afuera dejando $x$ en una expresión y luego se plantea la ecuación (tarjeta **Operaciones combinadas y ecuaciones**).
@trad
Primero el paréntesis interior: $x \Delta 3 = 2x - 3$.

Luego, con ese resultado como primer número: $(2x - 3) \Delta 4 = 2(2x - 3) - 4 = 4x - 6 - 4 = 4x - 10$.

La ecuación es $4x - 10 = 10$, entonces $4x = 20$ y $x = 5$.

**Respuesta: 5 (A).**
@fast
Pruébalo desde afuera: $(\ \ ) \Delta 4 = 10$ obliga a que $2(\ \ ) - 4 = 10$, o sea el paréntesis vale $7$. Luego $x \Delta 3 = 7$ da $2x - 3 = 7$ y $x = 5$.

@ejercicio
id: rm-operadores-e05
nivel: 2
@q
Se sabe que $m(2x - 1) = 4x + 3$. Calcula $m(9)$.
@opts
A) 21
B) 19
C) 27
D) 39
E) 23
@ans E
@idea
El argumento del operador no es $x$ sino $2x - 1$: hay que igualar el argumento al número pedido y despejar $x$ (tarjeta **Operador compuesto y por casos**).
@trad
Para $m(9)$ se necesita $2x - 1 = 9$, así que $x = 5$.

Se sustituye ese valor en la parte derecha:

$$m(9) = 4(5) + 3 = 23$$

**Respuesta: 23 (E).** La alternativa 39 sale de reemplazar $x = 9$ en $4x + 3$.
@fast
Reescribe la regla en función del argumento $t = 2x - 1$: como $4x = 2t + 2$, queda $m(t) = 2t + 5$. Entonces $m(9) = 2(9) + 5 = 23$.

@ejercicio
id: rm-operadores-e06
nivel: 2
@q
La operación $\star$ está definida en $\{1,\ 2,\ 3,\ 4\}$ por la tabla. Si $e$ es el elemento neutro, calcula $e + 1^{-1} + 2^{-1}$, donde $a^{-1}$ es el inverso de $a$.

| $\star$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| **1** | 2 | 3 | 4 | 1 |
| **2** | 3 | 4 | 1 | 2 |
| **3** | 4 | 1 | 2 | 3 |
| **4** | 1 | 2 | 3 | 4 |
@opts
A) 8
B) 9
C) 10
D) 7
E) 11
@ans B
@idea
Piden el neutro y dos inversos: se aplica la tarjeta **Operaciones definidas por tablas**. El neutro es el elemento cuya fila y columna repiten los encabezados.
@trad
**Neutro.** La fila del 4 es $1,\ 2,\ 3,\ 4$, igual al encabezado, y la columna del 4 también. Entonces $e = 4$.

**Inverso de 1.** En la fila de 1 el neutro (4) está en la columna 3: $1 \star 3 = 4$. Entonces $1^{-1} = 3$.

**Inverso de 2.** En la fila de 2 el neutro (4) está en la columna 2: $2 \star 2 = 4$. Entonces $2^{-1} = 2$.

$$e + 1^{-1} + 2^{-1} = 4 + 3 + 2 = 9$$

**Respuesta: 9 (B).**
@fast
La tabla es una suma «en reloj de 4»: $a \star b$ es $a + b$ y, si pasa de 4, se resta 4. El neutro es 4, y para cada inverso solo mira la fila del elemento y ubica el 4: en la fila de 1 está en la columna 3, y en la fila de 2 en la columna 2.

@ejercicio
id: rm-operadores-e07
nivel: 3
@q
En el conjunto $\{a,\ b,\ c,\ d\}$ se define $\otimes$ mediante la tabla:

| $\otimes$ | a | b | c | d |
|---|---|---|---|---|
| **a** | c | d | a | b |
| **b** | d | a | b | c |
| **c** | a | b | c | d |
| **d** | b | c | d | a |

Si $(x \otimes b) \otimes a = c$, ¿cuál es el valor de $x$?
@opts
A) c
B) d
C) b
D) a
E) No existe tal $x$
@ans C
@idea
Se necesita el neutro y el inverso de un elemento. Se resuelve por etapas de afuera hacia adentro leyendo la tabla (tarjeta **Operaciones definidas por tablas**).
@trad
**Neutro.** La fila de c es $a,\ b,\ c,\ d$ y su columna también: $e = c$.

La ecuación es $(x \otimes b) \otimes a = c$. Sea $y = x \otimes b$. Entonces $y \otimes a = c$: se busca en la columna de a (segundo número) cuál fila da c. Es la fila de a: $a \otimes a = c$. Entonces $y = a$.

Ahora $x \otimes b = a$. Se busca en la columna de b qué fila da a: $b \otimes b = a$. Entonces $x = b$.

Comprobación: $(b \otimes b) \otimes a = a \otimes a = c$ ✓.

**Respuesta: $x = b$ (C).**
@fast
Cada fila de la tabla tiene el resultado c solo una vez. Resuelve de afuera hacia adentro: «algo $\otimes\ a = c$» solo se cumple con a; luego «algo $\otimes\ b = a$» solo se cumple con b. No hace falta calcular más.

@ejercicio
id: rm-operadores-e08
nivel: 3
@q
Una función cumple $f(x + 1) = f(x) + 3x$ para todo entero $x \ge 1$, y además $f(1) = 2$. Calcula $f(21)$.
@opts
A) 630
B) 695
C) 635
D) 632
E) 633
@ans D
@idea
Es una **regla recursiva**: cada valor se obtiene del anterior sumando $3x$. Para llegar de $f(1)$ a $f(21)$ hay que acumular 20 incrementos (tarjeta **Operaciones recursivas**).
@trad
Escribe los pasos:

$$f(21) = f(1) + 3(1) + 3(2) + 3(3) + \cdots + 3(20)$$

Saca el 3 como factor común: $f(21) = 2 + 3(1 + 2 + 3 + \cdots + 20)$.

Suma de los 20 primeros naturales: $\dfrac{20\cdot 21}{2} = 210$.

$$f(21) = 2 + 3(210) = 2 + 630 = 632$$

**Respuesta: 632 (D).** La alternativa 630 olvida el $f(1) = 2$ y 695 usa 21 incrementos en lugar de 20.
@fast
De $f(1)$ a $f(21)$ hay 20 saltos. Cada salto es $3x$ con $x$ de 1 a 20, cuyo total es $3\cdot 210 = 630$. Súmale el valor inicial: $2 + 630 = 632$.
