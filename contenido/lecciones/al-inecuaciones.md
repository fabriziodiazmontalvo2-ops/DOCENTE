@leccion al-inecuaciones
titulo: Inecuaciones e intervalos
resumen: Aprenderás a resolver inecuaciones lineales, cuadráticas, racionales, con raíces y con valor absoluto, y a expresar la solución como intervalo para responder preguntas como «halla a² + b²».
prerrequisitos: al-ecuaciones, al-factorizacion

@examen
Casi todos los exámenes de la UNCP traen una inecuación. Los modelos que más se repiten:

- **Inecuación racional** cuyo conjunto solución es un intervalo $\langle a;\ b]$: piden $a + b$, $b - a$ o $a^2 + b^2$.
- **Inecuación cuadrática** (a veces con valor absoluto): piden el menor entero positivo que la cumple o la cantidad de enteros.
- **Intervalo de una expresión:** si $x \in [m;\ n]$, ¿en qué intervalo está $\dfrac{1}{2x+1}$ o $2x - 3$?
- **Problema de contexto** (terreno, perímetro, pulseras) que se traduce a una desigualdad.

La pista clave: «conjunto solución» y «halla $a^2 + b^2$» significan que debes terminar con un intervalo $[a;\ b]$ bien escrito, con los extremos abiertos o cerrados correctos.

@teoria Intervalos y recta numérica
Un **intervalo** es un conjunto de números entre dos extremos. En la UNCP los abiertos se escriben con $\langle\ \rangle$ y los cerrados con $[\ ]$.

| Desigualdad | Intervalo | Se incluyen los extremos |
|---|---|---|
| $a < x < b$ | $\langle a;\ b\rangle$ | no |
| $a \le x \le b$ | $[a;\ b]$ | ambos |
| $a \le x < b$ | $[a;\ b\rangle$ | solo $a$ |
| $x \ge a$ | $[a;\ +\infty\rangle$ | $a$ |
| $x < a$ | $\langle -\infty;\ a\rangle$ | no |

En la recta numérica, el **círculo vacío** es extremo abierto (no se incluye) y el **círculo lleno** es extremo cerrado. El infinito siempre va abierto.

@fig {"t":"numline","min":-3,"max":6,"marks":[{"x":-1,"open":true},{"x":4,"open":false}],"ints":[{"a":-1,"b":4}]}

> **Ejemplo:** el intervalo de la figura es $\langle -1;\ 4]$: es decir, $-1 < x \le 4$.

Con intervalos se opera como con conjuntos. La **unión** $\cup$ junta todo; la **intersección** $\cap$ deja lo común.

> **Ejemplo:** $\langle -1;\ 4] \cap [2;\ 7\rangle = [2;\ 4]$. Lo común empieza en el 2 (que sí entra por el segundo) y termina en el 4 (que sí entra por el primero).

@teoria Inecuaciones lineales
Se resuelven como una ecuación, con **una regla extra**:

> **Ojo:** si multiplicas o divides por un número **negativo**, el sentido de la desigualdad se **invierte**.

> **Ejemplo:** $-3x + 5 > 11$. Resta 5: $-3x > 6$. Divide entre $-3$ (se invierte): $x < -2$. Solución: $\langle -\infty;\ -2\rangle$.

**Inecuación compuesta** $m < f(x) \le n$: se opera en las tres partes a la vez.

> **Ejemplo:** $-3 < 2x - 1 \le 7$. Suma 1 en las tres partes: $-2 < 2x \le 8$. Divide entre 2: $-1 < x \le 4$. Solución: $\langle -1;\ 4]$.

@teoria Inecuaciones cuadráticas y puntos críticos
Para $ax^2 + bx + c \gtrless 0$ se usa el **método de los puntos críticos**:

1. Pasa todo a un lado y deja el otro lado en 0. Que el coeficiente de $x^2$ sea positivo (si no, multiplica por $-1$ e invierte el signo).
2. Factoriza y halla las raíces: son los **puntos críticos**.
3. Ubica los puntos en la recta y marca los signos **$+\ -\ +$** de derecha a izquierda (empiezas con $+$ a la derecha y alternas).
4. Elige las zonas que pide el signo: $>0$ pide las $+$; $<0$ pide las $-$.

@fig {"t":"numline","min":-5,"max":6,"marks":[{"x":-3,"open":true},{"x":4,"open":true}],"ints":[{"a":-3,"b":4}]}

> **Ejemplo:** $x^2 - x - 12 < 0 \Rightarrow (x - 4)(x + 3) < 0$. Puntos críticos $-3$ y $4$. Signos: $+$ a la izquierda de $-3$, $-$ entre ambos, $+$ a la derecha de 4. Como pide $< 0$, la solución es la zona negativa: $\langle -3;\ 4\rangle$.

Si el signo es $\le$ o $\ge$, los puntos críticos entran (círculo lleno): $x^2 - x - 12 \ge 0$ da $\langle -\infty;\ -3] \cup [4;\ +\infty\rangle$.

> **Truco:** si la cuadrática no tiene raíces reales ($\Delta < 0$), siempre tiene el mismo signo que $a$. Por ejemplo $x^2 + 1 > 0$ se cumple para todo $x$.

@teoria Inecuaciones racionales
Una fracción $\dfrac{P(x)}{Q(x)}$ tiene el mismo signo que el producto $P(x) \cdot Q(x)$, y se resuelve igual con puntos críticos. La diferencia:

> **Ojo:** los ceros del **denominador** nunca entran en la solución (siempre círculo vacío), aunque la inecuación sea $\le$ o $\ge$.

**Nunca multipliques en cruz** una inecuación con $x$ en el denominador: no sabes si $Q(x)$ es positivo o negativo. Pasa todo a un lado, deja un cero al otro lado y combina en una sola fracción.

> **Ejemplo:** $\dfrac{x + 1}{x - 3} \le 0$. Puntos críticos: $-1$ (del numerador, entra) y $3$ (del denominador, no entra). Signos: $+$ a la derecha de 3, $-$ entre $-1$ y 3, $+$ a la izquierda de $-1$. Pide $\le 0$: zona $-$. Solución: $[-1;\ 3\rangle$.

@fig {"t":"numline","min":-4,"max":6,"marks":[{"x":-1,"open":false},{"x":3,"open":true}],"ints":[{"a":-1,"b":3}]}

@teoria Valor absoluto
$\lvert x \rvert$ es la distancia de $x$ al 0. Si $a > 0$:

| Planteo | Equivale a | Idea |
|---|---|---|
| $\lvert x \rvert = a$ | $x = a$ o $x = -a$ | dos puntos |
| $\lvert x \rvert < a$ | $-a < x < a$ | «dentro» (una sola zona) |
| $\lvert x \rvert > a$ | $x < -a$ o $x > a$ | «fuera» (dos zonas, unión) |

Con $\le$ y $\ge$ se incluyen los extremos. Lo mismo vale si en lugar de $x$ hay una expresión: $\lvert 2x - 3 \rvert \le 7$ equivale a $-7 \le 2x - 3 \le 7$.

> **Ejemplo:** $\lvert x - 3 \rvert = 5 \Rightarrow x - 3 = 5$ o $x - 3 = -5$, es decir, $x = 8$ o $x = -2$.

> **Ejemplo:** $\lvert x - 3 \rvert < 5 \Rightarrow -5 < x - 3 < 5 \Rightarrow -2 < x < 8$. Solución: $\langle -2;\ 8\rangle$.

**Ecuación con $\lvert\ \rvert$ a ambos lados o con $x$ afuera**, como $\lvert E \rvert = F$: exige $F \ge 0$ y se plantea $E = F$ o $E = -F$. Siempre **comprueba** las soluciones.

@teoria Inecuaciones con radicales sencillas
Para $\sqrt{E(x)}$ hay que cuidar dos cosas: lo de adentro no puede ser negativo y la raíz nunca es negativa.

- $\sqrt{E} \le k$ (con $k \ge 0$): $\quad E \ge 0$ **y** $E \le k^2$.
- $\sqrt{E} \ge k$ (con $k \ge 0$): $\quad E \ge k^2$ (ya incluye $E \ge 0$).

> **Ejemplo:** $\sqrt{x - 2} \le 3$. Dominio: $x - 2 \ge 0 \Rightarrow x \ge 2$. Elevando al cuadrado: $x - 2 \le 9 \Rightarrow x \le 11$. Solución: $[2;\ 11]$.

> **Ojo:** primero el **dominio**, después elevar al cuadrado. Quien olvida el dominio responde $\langle -\infty;\ 11]$.

@formulas
- Al multiplicar o dividir por negativo, se invierte la desigualdad.
- $\lvert x \rvert < a \iff -a < x < a$; $\quad \lvert x \rvert > a \iff x < -a$ o $x > a$.
- Puntos críticos: raíces del numerador (entran si hay $=$) y del denominador (nunca entran).
- $\sqrt{E} \le k \iff 0 \le E \le k^2$.
- $[a;\ b]$ con $a^2 + b^2$: primero escribe bien el intervalo, luego eleva al cuadrado cada extremo con su signo.
- Si $\Delta < 0$: $ax^2 + bx + c$ tiene siempre el signo de $a$.

@errores
- No invertir la desigualdad al dividir entre un número negativo.
- Multiplicar en cruz en una inecuación racional.
- Incluir en la solución un cero del denominador.
- En $\lvert x \rvert > a$ dar un solo intervalo $\langle -a;\ a\rangle$ (es la respuesta de $<$, no de $>$).
- Al hallar $a^2 + b^2$, olvidar que $(-3)^2 = 9$ y no $-9$.
- En $\sqrt{E} \le k$, resolver solo $E \le k^2$ y olvidar $E \ge 0$.

@ejemplo De la teoría al ejercicio: inecuación compuesta
@q
Si $-3 < 2x - 1 \le 7$, el conjunto solución es $\langle a;\ b]$. Calcula $a + b$.

@fig {"t":"numline","min":-3,"max":6,"marks":[{"x":-1,"open":true},{"x":4,"open":false}],"ints":[{"a":-1,"b":4}]}
@idea
Es una **inecuación lineal compuesta** (tarjeta de inecuaciones lineales): la variable aparece en el medio y se opera en las tres partes a la vez. La forma $\langle a;\ b]$ confirma que el extremo izquierdo es abierto y el derecho cerrado.
@trad
Suma 1 en las tres partes: $-3 + 1 < 2x \le 7 + 1$, es decir, $-2 < 2x \le 8$.

Divide entre 2 (positivo, no se invierte): $-1 < x \le 4$.

Entonces $a = -1$ y $b = 4$.

$a + b = -1 + 4 = 3$.

**Respuesta: 3.**
@fast
Despeja $x$ en cada extremo como si fuera una ecuación: de $2x - 1 = -3$ sale $x = -1$; de $2x - 1 = 7$ sale $x = 4$. Como el coeficiente de $x$ es positivo, el orden se mantiene y los extremos conservan su círculo (abierto/cerrado).

@ejemplo Cuadrática con puntos críticos
@q
El conjunto solución de $x^2 - x - 12 < 0$ es $\langle a;\ b\rangle$. Halla $a^2 + b^2$.
@idea
Es una **inecuación cuadrática**: se factoriza, se ubican los puntos críticos y se elige la zona del signo $<0$. La pregunta final «$a^2 + b^2$» exige tener los dos extremos bien.
@trad
Factoriza: $x^2 - x - 12 = (x - 4)(x + 3)$.

Puntos críticos: $x = 4$ y $x = -3$.

Signos de derecha a izquierda: $+$ (después de 4), $-$ (entre $-3$ y 4), $+$ (antes de $-3$).

Se pide $< 0$: zona negativa, $\langle -3;\ 4\rangle$. Entonces $a = -3$, $b = 4$.

$a^2 + b^2 = 9 + 16 = 25$.

**Respuesta: 25.**
@fast
Con $a > 0$ y desigualdad $<$, la solución siempre es el tramo **entre** las raíces. Las raíces se ven rápido: suman 1 y su producto es $-12$, luego son $4$ y $-3$.

@ejemplo Inecuación racional
@q
El conjunto solución de $\dfrac{x + 1}{x - 3} \le 0$ es $[a;\ b\rangle$. Calcula $a^2 + b^2$.
@idea
Es una **inecuación racional**: ya tiene el cero a un lado, así que se aplican directamente los puntos críticos. La forma $[a;\ b\rangle$ avisa que el extremo del denominador queda abierto.
@trad
Puntos críticos: $x = -1$ (anula el numerador) y $x = 3$ (anula el denominador).

Signos de derecha a izquierda: $+$ (después de 3), $-$ (entre $-1$ y 3), $+$ (antes de $-1$).

Se pide $\le 0$: zona negativa. El $-1$ entra (hace cero la fracción); el 3 **no** entra (haría dividir entre 0).

Solución: $[-1;\ 3\rangle$. Entonces $a = -1$, $b = 3$ y $a^2 + b^2 = 1 + 9 = 10$.

**Respuesta: 10.**
@fast
Pruébalo con un valor: $x = 0$ da $\dfrac{1}{-3} < 0$, y 0 está entre $-1$ y 3. Con $x = 5$ da $\dfrac{6}{2} > 0$ (fuera). Con un solo valor de prueba confirmas la zona.

@ejercicio
id: al-inecuaciones-e01
nivel: 1
diag: si
@q
¿Cuál es el mayor número entero que verifica la inecuación $3(x - 2) < 2x + 1$?
@opts
A) 7
B) 5
C) 6
D) 8
E) 4
@ans C
@idea
Inecuación lineal (tarjeta **Inecuaciones lineales**): se resuelve como ecuación, y la solución es una semirrecta $x < k$. El «mayor entero» es el que queda justo antes de $k$.
@pista
Desarrolla el paréntesis y junta las $x$ a un lado.
@trad
Desarrolla: $3x - 6 < 2x + 1$.

Pasa $2x$ a la izquierda y $-6$ a la derecha: $x < 7$.

El 7 **no** cumple (la desigualdad es estricta). El mayor entero que sí cumple es 6.

**Respuesta: 6 (C).** La A es la trampa de incluir el extremo.

@ejercicio
id: al-inecuaciones-e02
nivel: 1
@q
Sean $A = [-2;\ 5\rangle$ y $B = \langle 1;\ 8]$. Halla $A \cap B$.

@fig {"t":"numline","min":-3,"max":9,"marks":[{"x":-2,"open":false},{"x":5,"open":true},{"x":1,"open":true},{"x":8,"open":false}],"ints":[{"a":-2,"b":5},{"a":1,"b":8}]}
@opts
A) $[1;\ 5]$
B) $[-2;\ 8]$
C) $\langle -2;\ 1]$
D) $\langle 1;\ 5\rangle$
E) $[-2;\ 5\rangle$
@ans D
@idea
La intersección es lo **común** a los dos intervalos (tarjeta **Intervalos y recta numérica**). Se toma el extremo izquierdo más grande y el derecho más pequeño, cuidando si cada uno es abierto o cerrado.
@trad
Extremo izquierdo: el mayor entre $-2$ y $1$ es $1$. En $B$ es abierto, así que no entra.

Extremo derecho: el menor entre 5 y 8 es 5. En $A$ es abierto, así que no entra.

$A \cap B = \langle 1;\ 5\rangle$.

**Respuesta: $\langle 1;\ 5\rangle$ (D).** La B es la unión; la A cierra los extremos por error.

@ejercicio
id: al-inecuaciones-e03
nivel: 2
diag: si
@q
Si el conjunto solución de $x^2 - 5x - 14 \le 0$ es $[a;\ b]$, calcula $a^2 + b^2$.
@opts
A) 45
B) 53
C) 29
D) 65
E) 49
@ans B
@idea
Inecuación cuadrática: se factoriza y se eligen las zonas con los puntos críticos (tarjeta **Inecuaciones cuadráticas**). Como es $\le 0$ y el coeficiente de $x^2$ es positivo, la solución es el tramo entre las raíces, con extremos cerrados.
@pista
Busca dos números que multiplicados den $-14$ y sumados $-5$.
@trad
Factoriza: $x^2 - 5x - 14 = (x - 7)(x + 2)$.

Puntos críticos: $-2$ y $7$.

Se pide $\le 0$: tramo entre ellos, con extremos incluidos: $[-2;\ 7]$.

$a^2 + b^2 = (-2)^2 + 7^2 = 4 + 49 = 53$.

**Respuesta: 53 (B).**
@fast
Las raíces suman 5 y multiplican $-14$: son $7$ y $-2$. Con coeficiente de $x^2$ positivo y signo $\le$, la solución es siempre el intervalo entre raíces. El 49 sale de olvidar el $-2$ y quedarse solo con $7^2$.

@ejercicio
id: al-inecuaciones-e04
nivel: 2
@q
El conjunto solución de $\dfrac{2x - 1}{x + 1} \le 1$ es $\langle a;\ b]$. Calcula $a^2 + b^2$.
@opts
A) 3
B) 10
C) 4
D) 8
E) 5
@ans E
@idea
Inecuación racional con un número al otro lado: **nunca multipliques en cruz**. Pasa el 1 a la izquierda, combina en una fracción y deja el cero a la derecha; luego puntos críticos.
@pista
Resta 1 a ambos lados y escribe una sola fracción.
@trad
Pasa el 1: $\dfrac{2x - 1}{x + 1} - 1 \le 0$.

Una sola fracción: $\dfrac{2x - 1 - (x + 1)}{x + 1} \le 0 \Rightarrow \dfrac{x - 2}{x + 1} \le 0$.

Puntos críticos: $2$ (entra) y $-1$ (denominador, no entra).

Signos de derecha a izquierda: $+$, $-$, $+$. Se pide $\le 0$: zona entre $-1$ y 2.

Solución: $\langle -1;\ 2]$. Entonces $a = -1$, $b = 2$ y $a^2 + b^2 = 1 + 4 = 5$.

**Respuesta: 5 (E).**
@fast
Comprueba con $x = 0$ (que cae en $\langle -1;\ 2]$): $\dfrac{-1}{1} = -1 \le 1$. Con $x = 3$ (fuera): $\dfrac{5}{4} > 1$. Los extremos se confirman: en $x = 2$, $\dfrac{3}{3} = 1$ cumple la igualdad; en $x = -1$ no existe.

@ejercicio
id: al-inecuaciones-e05
nivel: 2
@q
Halla el producto de las soluciones de la ecuación $\lvert 3x - 2 \rvert = x + 6$.
@opts
A) $-4$
B) 4
C) 3
D) $-1$
E) 8
@ans A
@idea
Ecuación con valor absoluto de la forma $\lvert E \rvert = F$ (tarjeta **Valor absoluto**): se plantea $E = F$ o $E = -F$ y se comprueba que $F \ge 0$.
@pista
Resuelve dos ecuaciones: $3x - 2 = x + 6$ y $3x - 2 = -(x + 6)$.
@trad
Caso 1: $3x - 2 = x + 6 \Rightarrow 2x = 8 \Rightarrow x = 4$.

Caso 2: $3x - 2 = -x - 6 \Rightarrow 4x = -4 \Rightarrow x = -1$.

Comprobación: $x = 4$ da $\lvert 10 \rvert = 10$ ✓. $x = -1$ da $\lvert -5 \rvert = 5 = -1 + 6$ ✓. Ambas valen.

Producto: $4 \cdot (-1) = -4$.

**Respuesta: $-4$ (A).** La C es la suma de las soluciones.

@ejercicio
id: al-inecuaciones-e06
nivel: 2
@q
¿Cuántos números enteros cumplen $\sqrt{2x + 1} \le 3$?
@opts
A) 4
B) 6
C) 5
D) 3
E) 7
@ans C
@idea
Inecuación con radical (tarjeta **Radicales sencillas**): primero el dominio (el interior $\ge 0$) y después elevar al cuadrado.
@pista
Resuelve por separado $2x + 1 \ge 0$ y $2x + 1 \le 9$.
@trad
Dominio: $2x + 1 \ge 0 \Rightarrow x \ge -\dfrac{1}{2}$.

Elevar al cuadrado: $2x + 1 \le 9 \Rightarrow x \le 4$.

Solución: $\left[-\dfrac{1}{2};\ 4\right]$. Los enteros son $0, 1, 2, 3, 4$: son 5.

**Respuesta: 5 (C).** Si se olvida el dominio salen enteros negativos que no existen en $\mathbb{R}$.

@ejercicio
id: al-inecuaciones-e07
nivel: 3
@q
Un terreno rectangular de Chupaca tiene 40 m de perímetro. Si uno de sus lados mide $x$ metros (número entero) y el área debe ser mayor que 96 m², ¿cuál es la suma de todos los valores posibles de $x$?
@opts
A) 38
B) 30
C) 42
D) 20
E) 60
@ans B
@idea
Problema de contexto que se traduce a una **inecuación cuadrática**. Con perímetro 40, el otro lado mide $20 - x$; el área $x(20 - x)$ debe superar 96.
@pista
Si un lado es $x$, el semiperímetro es 20, así que el otro lado es $20 - x$.
@trad
Plantea: $x(20 - x) > 96 \Rightarrow 20x - x^2 - 96 > 0 \Rightarrow x^2 - 20x + 96 < 0$.

Factoriza: $(x - 8)(x - 12) < 0$. Puntos críticos 8 y 12; la zona negativa es $\langle 8;\ 12\rangle$.

Enteros: $9,\ 10,\ 11$.

Suma: $9 + 10 + 11 = 30$.

**Respuesta: 30 (B).** La A incluye el 8 (con $x = 8$ el área es exactamente 96, no mayor).
@fast
El área de un rectángulo con perímetro fijo es máxima cuando es cuadrado ($x = 10$, área 100). Con $x = 9$ o $11$ el área es 99. Con $x = 8$ o $12$ es 96, que no es mayor. Entonces solo valen 9, 10 y 11.

@ejercicio
id: al-inecuaciones-e08
nivel: 3
@q
¿Cuántos números enteros del intervalo $[-5;\ 5]$ verifican $\dfrac{x^2 - 4}{x - 3} \ge 0$?
@opts
A) 5
B) 6
C) 8
D) 7
E) 9
@ans D
@idea
Inecuación racional con tres puntos críticos (tarjeta **Inecuaciones racionales**): $-2$, $2$ y $3$. El 3 viene del denominador y no entra nunca; $-2$ y $2$ sí entran por el signo $\ge$.
@pista
Factoriza el numerador: $x^2 - 4 = (x - 2)(x + 2)$.
@trad
Escribe $\dfrac{(x - 2)(x + 2)}{x - 3} \ge 0$. Puntos críticos: $-2,\ 2,\ 3$.

Signos de derecha a izquierda: $+$ (después de 3), $-$ (entre 2 y 3), $+$ (entre $-2$ y 2), $-$ (antes de $-2$).

Se pide $\ge 0$: zonas $+$. Solución: $[-2;\ 2] \cup \langle 3;\ +\infty\rangle$.

Enteros en $[-5;\ 5]$: de la primera parte $-2, -1, 0, 1, 2$ (5 números); de la segunda $4, 5$ (2 números). Total: 7.

**Respuesta: 7 (D).** La C cuenta el 3, que anula el denominador.
