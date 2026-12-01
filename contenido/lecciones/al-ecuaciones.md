@leccion al-ecuaciones
titulo: Ecuaciones, raíces, división y factorización
resumen: Aprenderás a resolver ecuaciones de primer y segundo grado, a usar la suma y el producto de raíces, a reconstruir ecuaciones y a dividir y factorizar polinomios con Ruffini, resto y aspa simple.
prerrequisitos: al-productos

@examen
La UNCP casi siempre incluye una ecuación cuadrática. Los modelos más repetidos:

- **Propiedades de las raíces:** dada una ecuación, piden $x_1 + x_2$, $x_1 \cdot x_2$, $x_1^2 + x_2^2$ o $\dfrac{1}{x_1} + \dfrac{1}{x_2}$ **sin resolverla**.
- **Reconstruir la ecuación** a partir de sus raíces, o a partir de los errores de dos estudiantes que se equivocan en distintos coeficientes.
- **Discriminante con parámetro:** «raíces iguales», «raíces reales», «raíces que difieren en 2».
- **Raíces irracionales** $m \pm \sqrt{n}$ y piden $m + n$.
- **Teorema del resto** y divisibilidad: hallar un parámetro para que un polinomio sea divisible por $(x - a)$.

Si en el enunciado dicen «raíces» y piden una suma o producto, la herramienta es $-\dfrac{b}{a}$ y $\dfrac{c}{a}$: casi nunca hace falta resolver.

@teoria Ecuación de primer grado
Una ecuación de primer grado tiene la forma $ax + b = 0$. Se resuelve juntando las $x$ de un lado y los números del otro. Si hay fracciones, multiplica todo por el mínimo común múltiplo de los denominadores.

> **Ejemplo:** $\dfrac{x + 1}{2} + \dfrac{x - 2}{3} = 4$. Multiplica por 6: $3(x + 1) + 2(x - 2) = 24 \Rightarrow 5x - 1 = 24 \Rightarrow x = 5$.

Si la ecuación se deja en la forma $ax = b$ con un parámetro:

| Caso | Resultado |
|---|---|
| $a \ne 0$ | una sola solución, $x = \dfrac{b}{a}$ |
| $a = 0$ y $b = 0$ | infinitas soluciones |
| $a = 0$ y $b \ne 0$ | no tiene solución |

> **Ejemplo:** $(k - 2)x = 6$ no tiene solución si $k - 2 = 0$ y $6 \ne 0$, o sea $k = 2$.

@teoria Ecuación cuadrática: factorización y fórmula general
Una ecuación cuadrática es $ax^2 + bx + c = 0$ con $a \ne 0$. Hay dos caminos:

**Factorización.** Si encuentras dos números cuyo producto es $c$ y cuya suma es $b$ (con $a = 1$), la ecuación se factoriza y cada factor se iguala a cero.

> **Ejemplo:** $x^2 - 7x + 10 = 0$. Buscas dos números que multiplicados den 10 y sumados $-7$: son $-2$ y $-5$. Entonces $(x - 2)(x - 5) = 0$ y las raíces son $x = 2$ y $x = 5$.

**Fórmula general.** Siempre funciona:

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

> **Ejemplo:** $x^2 - 6x + 4 = 0$ ($a = 1,\ b = -6,\ c = 4$). Aquí $b^2 - 4ac = 36 - 16 = 20$ y $\sqrt{20} = 2\sqrt{5}$. Entonces $x = \dfrac{6 \pm 2\sqrt{5}}{2} = 3 \pm \sqrt{5}$.

> **Ojo:** antes de aplicar cualquier método, la ecuación debe estar igualada a **cero**.

@teoria El discriminante
El número $\Delta = b^2 - 4ac$ (la expresión bajo la raíz) dice cómo son las raíces sin calcularlas:

| Discriminante | Raíces |
|---|---|
| $\Delta > 0$ | dos reales y distintas |
| $\Delta = 0$ | dos reales e **iguales** (raíz doble) |
| $\Delta < 0$ | no son reales (son complejas) |

> **Ejemplo:** $x^2 - 6x + k = 0$ tiene raíces iguales cuando $\Delta = 36 - 4k = 0$, es decir, $k = 9$. En efecto, $x^2 - 6x + 9 = (x - 3)^2$.

> **Truco:** en los problemas con parámetro («raíces iguales», «una sola raíz real»), lo único que debes escribir es $\Delta = 0$.

@teoria Propiedades de las raíces (Cardano)
Si $x_1$ y $x_2$ son las raíces de $ax^2 + bx + c = 0$, **sin resolver** la ecuación:

$$x_1 + x_2 = -\frac{b}{a} \qquad\qquad x_1 \cdot x_2 = \frac{c}{a}$$

> **Ejemplo:** en $2x^2 - 7x + 3 = 0$: $x_1 + x_2 = \dfrac{7}{2}$ y $x_1 x_2 = \dfrac{3}{2}$. (Las raíces reales son 3 y $\dfrac{1}{2}$: suman 3,5 y multiplican 1,5.)

A partir de $S = x_1 + x_2$ y $P = x_1 x_2$ se calculan las expresiones simétricas con productos notables:

| Se pide | Se calcula |
|---|---|
| $x_1^2 + x_2^2$ | $S^2 - 2P$ |
| $\dfrac{1}{x_1} + \dfrac{1}{x_2}$ | $\dfrac{S}{P}$ |
| $(x_1 - x_2)^2$ | $S^2 - 4P$ |
| $x_1^3 + x_2^3$ | $S^3 - 3PS$ |

> **Ejemplo:** en $x^2 - 5x + 3 = 0$, $S = 5$ y $P = 3$. Entonces $x_1^2 + x_2^2 = 25 - 6 = 19$ y $\dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{5}{3}$.

@teoria Reconstrucción de la ecuación
Si conoces las raíces $x_1$ y $x_2$, la ecuación con $a = 1$ es:

$$x^2 - S\,x + P = 0 \qquad (S = x_1 + x_2,\ P = x_1 x_2)$$

> **Ejemplo:** raíces 3 y $-4$: $S = -1$, $P = -12$. La ecuación es $x^2 + x - 12 = 0$.

**Raíces conjugadas.** Si una ecuación de coeficientes racionales tiene la raíz $m + \sqrt{n}$, también tiene $m - \sqrt{n}$. Suman $2m$ y multiplican $m^2 - n$.

> **Ejemplo:** raíces $3 \pm \sqrt{2}$: $S = 6$ y $P = 9 - 2 = 7$. Ecuación: $x^2 - 6x + 7 = 0$.

**Dos estudiantes que se equivocan.** Si uno se equivoca solo en el término independiente, su **suma** de raíces es la correcta (el coeficiente de $x$ está bien). Si el otro se equivoca solo en el coeficiente de $x$, su **producto** es el correcto.

@teoria División de polinomios: Ruffini y teorema del resto
Al dividir $P(x)$ entre $D(x)$ se obtiene un cociente $Q(x)$ y un resto $R(x)$, tal que $P(x) = D(x) \cdot Q(x) + R(x)$.

**Regla de Ruffini** (divisor de la forma $x - a$): escribe los coeficientes de $P$ (con ceros donde falte una potencia), baja el primero, multiplícalo por $a$, súmalo al siguiente, y así sucesivamente. El último número es el **resto**; los anteriores son los coeficientes del cociente (un grado menos).

> **Ejemplo:** $\dfrac{x^3 - 4x^2 + 5x - 2}{x - 2}$. Con $a = 2$ y coeficientes $1,\ -4,\ 5,\ -2$:

| | 1 | −4 | 5 | −2 |
|---|---|---|---|---|
| $a = 2$ | | 2 | −4 | 2 |
| | 1 | −2 | 1 | 0 |

El cociente es $x^2 - 2x + 1$ y el resto es 0.

**Teorema del resto.** El resto de dividir $P(x)$ entre $(x - a)$ es $P(a)$. Si $P(a) = 0$, entonces $P$ es **divisible** por $(x - a)$.

> **Ejemplo:** el resto de dividir $x^3 - 4x^2 + 5x - 2$ entre $(x - 2)$ es $P(2) = 8 - 16 + 10 - 2 = 0$. Coincide con Ruffini.

> **Truco:** para divisores como $(2x - 1)$, iguala el divisor a cero: $x = \dfrac{1}{2}$, y el resto es $P\!\left(\dfrac{1}{2}\right)$.

@teoria Factorización por aspa simple
El **aspa simple** factoriza trinomios $ax^2 + bx + c$ en dos binomios.

1. Descompón $ax^2$ en dos factores y $c$ en dos factores.
2. Multiplica en aspa (en cruz) y suma los dos productos: debe dar el término $bx$.
3. Los factores se leen en horizontal.

> **Ejemplo:** $6x^2 + 7x - 3$. Descompón $6x^2 = (3x)(2x)$ y $-3 = (-1)(3)$. En cruz: $3x \cdot 3 = 9x$ y $2x \cdot (-1) = -2x$; suma: $9x - 2x = 7x$ ✓. Entonces $6x^2 + 7x - 3 = (3x - 1)(2x + 3)$.

Con $a = 1$ es lo mismo que buscar dos números que multipliquen $c$ y sumen $b$: $x^2 + 5x - 14 = (x + 7)(x - 2)$.

> **Recuerda:** primero saca el factor común, si lo hay. Después prueba diferencia de cuadrados, cubos o aspa.

@formulas
- $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, $\quad \Delta = b^2 - 4ac$.
- $\Delta > 0$: dos reales distintas; $\Delta = 0$: raíz doble; $\Delta < 0$: no reales.
- $x_1 + x_2 = -\dfrac{b}{a}$, $\quad x_1 x_2 = \dfrac{c}{a}$.
- $x_1^2 + x_2^2 = S^2 - 2P$; $\ (x_1 - x_2)^2 = S^2 - 4P$; $\ \dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{S}{P}$.
- Ecuación desde las raíces: $x^2 - Sx + P = 0$.
- Teorema del resto: resto de $\dfrac{P(x)}{x - a}$ es $P(a)$.
- Si $P(a) = 0$, $P$ es divisible por $(x - a)$.

@errores
- Aplicar la fórmula general sin igualar a cero.
- Usar $x_1 + x_2 = \dfrac{b}{a}$ (se olvida el signo menos).
- En el aspa, comprobar los productos en cruz con el signo equivocado.
- En Ruffini con $(x + 3)$, usar $a = 3$ en lugar de $a = -3$.
- Olvidar el cero para la potencia que falta ($x^3 + 1$ se escribe $1,\ 0,\ 0,\ 1$).
- Con $\Delta = b^2 - 4ac$, olvidar que $b$ lleva su signo y se eleva al cuadrado.
- Dividir entre $x$ y perder la raíz $x = 0$.

@ejemplo De la teoría al ejercicio: raíces irracionales
@q
Las raíces de $x^2 - 6x + 4 = 0$ son $m + \sqrt{n}$ y $m - \sqrt{n}$ ($m,\ n$ enteros positivos). Calcula $m + n$.
@idea
Se usa la **fórmula general** (tarjeta Ecuación cuadrática). Las raíces tienen la forma $m \pm \sqrt{n}$ porque $\Delta$ no es un cuadrado perfecto.
@trad
Con $a = 1,\ b = -6,\ c = 4$: $\Delta = (-6)^2 - 4(1)(4) = 36 - 16 = 20$.

Raíces: $x = \dfrac{6 \pm \sqrt{20}}{2} = \dfrac{6 \pm 2\sqrt{5}}{2} = 3 \pm \sqrt{5}$.

Entonces $m = 3$ y $n = 5$.

$m + n = 8$.

**Respuesta: 8.**
@fast
Como las raíces son $m \pm \sqrt{n}$, la suma de raíces es $2m = 6$, así que $m = 3$. El producto es $m^2 - n = 4$, entonces $9 - n = 4$ y $n = 5$. No hubo que resolver la ecuación.

@ejemplo Dos estudiantes se equivocan
@q
Dos estudiantes resuelven la misma ecuación $x^2 + bx + c = 0$. Uno se equivoca solo en el término independiente y obtiene las raíces 2 y 6. El otro se equivoca solo en el coeficiente de $x$ y obtiene las raíces 1 y 5. Calcula la suma de los cuadrados de las raíces correctas.
@idea
Es el modelo «reconstrucción con errores» (tarjeta **Reconstrucción de la ecuación**). Quien se equivoca en $c$ tiene bien $b$ (la suma de raíces); quien se equivoca en $b$ tiene bien $c$ (el producto).
@trad
El primero tiene bien $b$: la suma de sus raíces es $2 + 6 = 8 = -b$, así que $b = -8$.

El segundo tiene bien $c$: el producto de sus raíces es $1 \cdot 5 = 5 = c$.

La ecuación correcta es $x^2 - 8x + 5 = 0$, con $S = 8$ y $P = 5$.

$x_1^2 + x_2^2 = S^2 - 2P = 64 - 10 = 54$.

**Respuesta: 54.**
@fast
Basta saber $S$ y $P$ de las raíces correctas: $S = 2 + 6 = 8$ y $P = 1 \cdot 5 = 5$. Entonces $S^2 - 2P = 64 - 10 = 54$. No hace falta resolver $x^2 - 8x + 5 = 0$.

@ejemplo Ruffini y resto
@q
Divide $P(x) = x^3 - 4x^2 + 5x - 2$ entre $(x - 2)$ y da el cociente y el resto.
@idea
El divisor es de la forma $x - a$ con $a = 2$: se aplica la **regla de Ruffini** (tarjeta de división de polinomios). El teorema del resto permite verificar el resultado.
@trad
Coeficientes: $1,\ -4,\ 5,\ -2$. Baja el 1. Multiplica por 2: $2$, súmalo a $-4$: $-2$. Multiplica $-2$ por 2: $-4$, súmalo a 5: $1$. Multiplica $1$ por 2: $2$, súmalo a $-2$: $0$.

Cociente: $x^2 - 2x + 1$. Resto: $0$.

Verificación por el teorema del resto: $P(2) = 8 - 16 + 10 - 2 = 0$ ✓.

**Respuesta: cociente $x^2 - 2x + 1$ y resto 0.**
@fast
Si solo piden el resto, no hagas Ruffini: calcula $P(2) = 0$ y listo. Ruffini solo se necesita cuando piden el cociente.
@ejercicio
id: al-ecuaciones-e01
nivel: 1
diag: si
@q
Resuelve $3(x - 2) + 5 = 2x + 7$.
@opts
A) 6
B) 10
C) 8
D) 4
E) 12
@ans C
@idea
Ecuación de primer grado: se quitan paréntesis y se juntan las $x$ de un lado (tarjeta **Ecuación de primer grado**).
@trad
Quita el paréntesis: $3x - 6 + 5 = 2x + 7 \Rightarrow 3x - 1 = 2x + 7$.

Pasa $2x$ a la izquierda y $-1$ a la derecha: $3x - 2x = 7 + 1$.

$x = 8$.

**Respuesta: 8 (C).** Verificación: $3(6) + 5 = 23$ y $2(8) + 7 = 23$ ✓.

@ejercicio
id: al-ecuaciones-e02
nivel: 1
@q
Al factorizar $x^2 + 5x - 14$ se obtienen dos factores de primer grado. ¿Cuál es la suma de estos dos factores?
@opts
A) $2x + 5$
B) $2x - 5$
C) $2x + 9$
D) $x + 5$
E) $2x - 9$
@ans A
@idea
Factorización con $a = 1$ (tarjeta **Factorización por aspa simple**): se buscan dos números que multipliquen $-14$ y sumen $+5$.
@pista
Prueba con los pares de factores de 14: $1 \cdot 14$ y $2 \cdot 7$.
@trad
Dos números con producto $-14$ y suma $5$: son $7$ y $-2$.

Factorización: $x^2 + 5x - 14 = (x + 7)(x - 2)$.

Suma de factores: $(x + 7) + (x - 2) = 2x + 5$.

**Respuesta: $2x + 5$ (A).**

@ejercicio
id: al-ecuaciones-e03
nivel: 2
diag: si
@q
Si $x_1$ y $x_2$ son las raíces de $2x^2 - 7x + 3 = 0$, calcula $x_1 + x_2 + x_1 x_2$.
@opts
A) $\dfrac{7}{2}$
B) $\dfrac{3}{2}$
C) 6
D) 5
E) 2
@ans D
@idea
Piden suma y producto de raíces: se usan las **propiedades de las raíces** $-\dfrac{b}{a}$ y $\dfrac{c}{a}$ sin resolver la ecuación.
@pista
Identifica $a = 2$, $b = -7$, $c = 3$.
@trad
Suma: $x_1 + x_2 = -\dfrac{-7}{2} = \dfrac{7}{2}$.

Producto: $x_1 x_2 = \dfrac{3}{2}$.

Total: $\dfrac{7}{2} + \dfrac{3}{2} = \dfrac{10}{2} = 5$.

**Respuesta: 5 (D).** La A y la B son solo la suma o solo el producto.
@fast
Comprobación rápida: la ecuación se factoriza como $(2x - 1)(x - 3) = 0$, con raíces $\dfrac{1}{2}$ y $3$. Suma $3{,}5$ más producto $1{,}5$ da $5$.

@ejercicio
id: al-ecuaciones-e04
nivel: 2
@q
Si $x_1$ y $x_2$ son las raíces de $x^2 - 5x + 3 = 0$, calcula $x_1^2 + x_2^2$.
@opts
A) 25
B) 19
C) 31
D) 11
E) 5
@ans B
@idea
Expresión simétrica de las raíces: $x_1^2 + x_2^2 = S^2 - 2P$, con $S$ y $P$ sacados de los coeficientes (tarjeta **Propiedades de las raíces**).
@trad
$S = x_1 + x_2 = 5$ y $P = x_1 x_2 = 3$.

$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 25 - 6 = 19$.

**Respuesta: 19 (B).** La A olvida restar $2P$; la C suma en vez de restar.

@ejercicio
id: al-ecuaciones-e05
nivel: 2
@q
La ecuación $x^2 + bx + c = 0$, con $b$ y $c$ enteros, tiene como una de sus raíces a $3 + \sqrt{2}$. Calcula $b + c$.
@opts
A) $-13$
B) 13
C) 7
D) $-1$
E) 1
@ans E
@idea
Raíz irracional con coeficientes enteros: la otra raíz es la **conjugada** $3 - \sqrt{2}$. Luego se reconstruye la ecuación con $x^2 - Sx + P = 0$.
@trad
Las raíces son $3 + \sqrt{2}$ y $3 - \sqrt{2}$.

Suma: $S = 6$. Producto: $P = 3^2 - (\sqrt{2})^2 = 9 - 2 = 7$.

Ecuación: $x^2 - 6x + 7 = 0$, así que $b = -6$ y $c = 7$.

$b + c = -6 + 7 = 1$.

**Respuesta: 1 (E).** La B suma $6 + 7$ sin cambiar el signo de $b$.

@ejercicio
id: al-ecuaciones-e06
nivel: 2
@q
La ecuación $x^2 + (k - 1)x + 4 = 0$ tiene raíces reales e iguales. Calcula la suma de todos los valores posibles de $k$.
@opts
A) 5
B) $-3$
C) 2
D) 8
E) 10
@ans C
@idea
«Raíces iguales» es $\Delta = 0$ (tarjeta **El discriminante**). Aquí $a = 1$, $b = k - 1$, $c = 4$.
@pista
Escribe $(k - 1)^2 - 4(1)(4) = 0$.
@trad
$\Delta = (k - 1)^2 - 16 = 0 \Rightarrow (k - 1)^2 = 16$.

Entonces $k - 1 = 4$ o $k - 1 = -4$, es decir, $k = 5$ o $k = -3$.

Suma de valores: $5 + (-3) = 2$.

**Respuesta: 2 (C).** Las alternativas A y B son cada valor por separado.

@ejercicio
id: al-ecuaciones-e07
nivel: 3
@q
Las raíces de $x^2 - 7x + m = 0$ se diferencian en 3 unidades. Halla el valor de $m$.
@opts
A) 10
B) 12
C) 9
D) 8
E) 14
@ans A
@idea
Se usan la suma y el producto de raíces junto con $(x_1 - x_2)^2 = S^2 - 4P$ (tarjeta **Propiedades de las raíces**). Aquí $S = 7$ y $P = m$.
@pista
Eleva al cuadrado «las raíces se diferencian en 3»: $(x_1 - x_2)^2 = 9$.
@trad
$(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = 49 - 4m$.

Como la diferencia es 3: $49 - 4m = 9 \Rightarrow 4m = 40 \Rightarrow m = 10$.

**Respuesta: 10 (A).** Comprobación: $x^2 - 7x + 10 = (x - 2)(x - 5)$, con raíces 2 y 5 que se diferencian en 3 ✓.
@fast
Si suman 7 y difieren en 3, las raíces son $\dfrac{7 + 3}{2} = 5$ y $\dfrac{7 - 3}{2} = 2$. Entonces $m = 5 \cdot 2 = 10$.

@ejercicio
id: al-ecuaciones-e08
nivel: 3
@q
El polinomio $P(x) = x^3 + ax^2 + bx - 6$ es divisible por $(x - 1)$ y por $(x + 2)$. Calcula $a^2 + b^2$.
@opts
A) 5
B) 13
C) 25
D) 17
E) 20
@ans D
@idea
Divisible por $(x - a)$ significa resto cero, es decir, $P(a) = 0$ (tarjeta **Teorema del resto**). Con dos divisores salen dos ecuaciones para $a$ y $b$.
@pista
Calcula $P(1) = 0$ y $P(-2) = 0$.
@trad
$P(1) = 1 + a + b - 6 = 0 \Rightarrow a + b = 5$.

$P(-2) = -8 + 4a - 2b - 6 = 0 \Rightarrow 4a - 2b = 14 \Rightarrow 2a - b = 7$.

Suma las dos ecuaciones: $3a = 12 \Rightarrow a = 4$, y entonces $b = 1$.

$a^2 + b^2 = 16 + 1 = 17$.

**Respuesta: 17 (D).** La A es $a + b$.
@fast
Comprueba con $P(x) = x^3 + 4x^2 + x - 6$: $P(1) = 1 + 4 + 1 - 6 = 0$ y $P(-2) = -8 + 16 - 2 - 6 = 0$ ✓.
