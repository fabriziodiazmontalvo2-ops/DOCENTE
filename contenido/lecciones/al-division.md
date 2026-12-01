@leccion al-division
titulo: División algebraica y cocientes notables
resumen: Aprenderás a dividir polinomios (clásico, Horner, Ruffini), a hallar restos sin dividir con el teorema del resto y a reconocer cocientes notables; es un tema que la UNCP repite casi todos los años.
prerrequisitos: al-factorizacion

@examen
En la UNCP este tema aparece en casi todos los exámenes con estos modelos:

- **Resto sin dividir:** «halla el resto de dividir $P(x)$ entre $x - 2$» o entre un cuadrático como $x^2 + x + 1$.
- **División exacta o con resto dado:** «el resto de $(x^4 + ax^2 + b) \div (x^2 + x + 1)$ es $3x + 4$, halla $a^2 + b^2$».
- **Parámetros $m$ y $n$** para que la división sea exacta (se resuelve con Horner o con el teorema del factor).
- **Cociente notable:** número de términos, valor de un exponente para que sea notable, término central o término de lugar $k$.

La clave es no dividir cuando se puede evitar: casi siempre hay un atajo con el teorema del resto.

@teoria La división de polinomios y su identidad
Dividir $D(x)$ entre $d(x)$ es hallar un cociente $q(x)$ y un resto $r(x)$ tales que:

$$D(x) = d(x)\cdot q(x) + r(x) \qquad\text{con grado}(r) < \text{grado}(d)$$

Los grados se comportan así: $\text{grado}(q) = \text{grado}(D) - \text{grado}(d)$ y el resto tiene grado **menor** que el del divisor. Si $r(x) = 0$, la división es **exacta** y $d(x)$ es un factor de $D(x)$.

> **Ejemplo:** al dividir un polinomio de grado 5 entre uno de grado 2, el cociente tiene grado $5 - 2 = 3$ y el resto, grado máximo 1.

**Método clásico.** Se ordena y completa $D$ y $d$ en potencias decrecientes. Se divide el primer término de $D$ entre el primero de $d$, se multiplica y se resta, y se repite. Es lento, por eso se usan Horner y Ruffini.

@teoria Método de Horner
Se usa cuando el divisor tiene grado 2 o más. Se colocan los coeficientes del dividendo en una fila y los del divisor en una columna (el primero igual, los demás con signo **cambiado**). Cada coeficiente del cociente se multiplica por los del divisor y se anota en diagonal.

Para entender la mecánica sin tabla, mira una división pequeña: $(x^3 + 2x^2 + 3x + 4) \div (x^2 + x + 1)$.

- Primer coeficiente del cociente: $1$ (el de $x^3$).
- Segundo: $2 - 1\cdot 1 = 1$.
- El cociente es $x + 1$. El resto sale de restar $(x+1)(x^2+x+1) = x^3 + 2x^2 + 2x + 1$: $r = x + 3$.

El resto tiene tantos términos como el grado del divisor ($x + 3$ tiene 2 coeficientes: 1 y 3).

> **Truco:** en una división **exacta** de grado 4 entre grado 2, el cociente tiene 3 términos. Plantea $q = Ax^2 + Bx + C$, multiplica por el divisor e **iguala coeficientes**: es Horner escrito en ecuaciones.

@teoria Método de Ruffini (divisor $x \pm a$)
Es el método rápido cuando el divisor es de grado 1. Para dividir entre $x - a$ se baja el primer coeficiente y, en cada paso, se multiplica por $a$ y se suma al siguiente.

Divide $2x^3 - 3x^2 + x + 5$ entre $x - 1$ (aquí $a = 1$):

$$\begin{array}{c|cccc} & 2 & -3 & 1 & 5 \\ 1 & & 2 & -1 & 0 \\ \hline & 2 & -1 & 0 & \boxed{5} \end{array}$$

Cociente: $2x^2 - x + 0$. Resto: $5$ (el último número).

Si el divisor es $ax - b$ (con $a \neq 1$), se divide con $x - \dfrac{b}{a}$ y los coeficientes del cociente se dividen luego entre $a$.

> **Ojo:** para dividir entre $x + 3$ usa $a = -3$, porque $x + 3 = x - (-3)$.

@teoria Teorema del resto y teorema del factor
El **teorema del resto**: el resto de dividir $P(x)$ entre $(x - a)$ es $P(a)$. No hace falta dividir.

> **Ejemplo:** resto de $x^3 - 4x^2 + 5x - 7$ entre $x - 2$: $P(2) = 8 - 16 + 10 - 7 = -5$.

El **teorema del factor**: $(x - a)$ es factor de $P(x)$ si y solo si $P(a) = 0$.

**Divisor de grado 2 o más.** Se iguala el divisor a cero para despejar una potencia de $x$ y se **reemplaza en el dividendo**.

> **Ejemplo:** resto de $x^{10} + 2$ entre $x^2 - 1$. Como $x^2 = 1$, $x^{10} = (x^2)^5 = 1$ y el resto es $1 + 2 = 3$.

Con divisor $x^2 + x + 1$ sirve esta propiedad: $x^3 - 1 = (x-1)(x^2 + x + 1)$, así que en el divisor se cumple $x^3 = 1$ y $x^2 = -x - 1$.

@teoria Cocientes notables: qué son y cuántos términos tienen
Son divisiones exactas de la forma $\dfrac{x^m \pm y^n}{x^p \pm y^q}$ que se resuelven **sin dividir**. Para que sea notable, los exponentes deben ser proporcionales:

$$\frac{m}{p} = \frac{n}{q} = N \quad (\text{número de términos})$$

> **Ejemplo:** $\dfrac{x^{20} - y^{15}}{x^4 - y^3}$: $\dfrac{20}{4} = \dfrac{15}{3} = 5$. Es notable y tiene 5 términos.

El signo decide cuándo es exacta:

| Cociente | Es exacta (notable) si… |
|---|---|
| $\dfrac{x^n - y^n}{x - y}$ | $n$ cualquiera |
| $\dfrac{x^n - y^n}{x + y}$ | $n$ par |
| $\dfrac{x^n + y^n}{x + y}$ | $n$ impar |
| $\dfrac{x^n + y^n}{x - y}$ | nunca |

@teoria Término de lugar $k$ y término central
En el cociente $\dfrac{x^{pN} \mp y^{qN}}{x^p \mp y^q}$ de $N$ términos, el término de lugar $k$ (contado desde el inicio) es:

$$t_k = (\text{signo})\; x^{\,p(N-k)}\; y^{\,q(k-1)}$$

El signo es $+$ si el divisor es $x^p - y^q$ (todos positivos). Si el divisor es $x^p + y^q$, es $+$ en lugar impar y $-$ en lugar par.

> **Ejemplo:** en $\dfrac{x^{20} - y^{15}}{x^4 - y^3}$ ($N = 5$, $p = 4$, $q = 3$), el término de lugar 4 es $t_4 = x^{4(5-4)}y^{3(4-1)} = x^4y^9$.

**Término central.** Existe cuando $N$ es impar y ocupa el lugar $k = \dfrac{N+1}{2}$. Si $N$ es par hay dos términos centrales.

> **Truco:** los exponentes de $x$ **bajan** de $p$ en $p$ y los de $y$ **suben** de $q$ en $q$. Si te piden un término cerca del inicio o del final, escríbelo contando desde el extremo.

@formulas
- $D = d\cdot q + r$; grado$(q)$ = grado$(D)$ − grado$(d)$; grado$(r)$ < grado$(d)$
- Teorema del resto: resto de $P(x) \div (x - a)$ es $P(a)$
- Teorema del factor: $(x - a)$ es factor $\iff P(a) = 0$
- Divisor cuadrático: iguala a cero, despeja una potencia de $x$ y reemplaza
- $x^2 + x + 1 = 0 \Rightarrow x^3 = 1$; $\quad x^2 - x + 1 = 0 \Rightarrow x^3 = -1$
- CN: $\dfrac{m}{p} = \dfrac{n}{q} = N$ términos
- $t_k = x^{p(N-k)}\,y^{q(k-1)}$ y término central en $k = \dfrac{N+1}{2}$

@errores
- Dividir con el polinomio **sin ordenar ni completar** (faltan los términos con coeficiente 0).
- En Ruffini con $x + 3$ usar $a = +3$ en vez de $a = -3$.
- Olvidar que el resto debe tener grado menor que el divisor (por eso el resto de un cuadrático es de la forma $ax + b$).
- En cociente notable, creer que $\dfrac{x^n + y^n}{x - y}$ es notable.
- Contar mal el lugar del término: $t_k$ lleva $y^{q(k-1)}$, no $y^{qk}$.
- Aplicar el teorema del resto con $x + a$ evaluando en $+a$ en lugar de en $-a$.

@ejemplo De la teoría al ejercicio: parámetro con teorema del factor
@q
Si $P(x) = x^3 - 3x^2 + kx + 8$ es divisible por $x + 1$, halla el cociente de la división.
@idea
«Divisible» significa resto cero: se aplica **Teorema del resto y teorema del factor** con $x + 1 = x - (-1)$, y luego **Ruffini** para el cociente.
@trad
Por el teorema del factor, $P(-1) = 0$:

$$(-1)^3 - 3(-1)^2 + k(-1) + 8 = -1 - 3 - k + 8 = 4 - k = 0 \;\Rightarrow\; k = 4$$

Ruffini con $a = -1$ y coeficientes $1,\ -3,\ 4,\ 8$:

$$\begin{array}{c|cccc} & 1 & -3 & 4 & 8 \\ -1 & & -1 & 4 & -8 \\ \hline & 1 & -4 & 8 & \boxed{0} \end{array}$$

**Respuesta: el cociente es $x^2 - 4x + 8$ (con $k = 4$).**
@fast
Comprueba con el término independiente: el producto $(x+1)\cdot(x^2 - 4x + 8)$ tiene término independiente $1 \cdot 8 = 8$, igual al de $P$. Si no coincidiera, el $k$ estaría mal.

@ejemplo El modelo UNCP: resto dado con divisor cuadrático
@q
El resto de dividir $x^4 + ax^2 + b$ entre $x^2 + x + 1$ es $3x + 4$. Halla $a^2 + b^2$.
@idea
Divisor de grado 2 y dividendo en potencias pares: **Teorema del resto** con $x^2 + x + 1 = 0$. Como $x^3 = 1$, todas las potencias se reducen.
@trad
Del divisor: $x^2 = -x - 1$ y $x^3 = 1$. Entonces $x^4 = x^3\cdot x = x$.

Reemplaza en el dividendo: $x^4 + ax^2 + b = x + a(-x - 1) + b = (1 - a)x + (b - a)$.

Este resto debe ser igual a $3x + 4$:

$$1 - a = 3 \Rightarrow a = -2 \qquad b - a = 4 \Rightarrow b = 2$$

$$a^2 + b^2 = 4 + 4 = 8$$

**Respuesta: 8.**
@fast
Con $x^3 = 1$ el resto de $x^4$ es siempre $x$, sin hacer la división. Lo demás es igualar coeficientes. Comprueba con $x = 1$: el dividendo $1 - 2 + 2 = 1$; el divisor $3$; el cociente es $x^2 - x - 2$, que en 1 vale $-2$; el resto vale $7$. Entonces $3(-2) + 7 = 1$. Coincide.

@ejemplo Término de lugar $k$ en un cociente notable
@q
En el cociente $\dfrac{x^{20} - y^{15}}{x^4 - y^3}$, ¿cuál es el término de lugar 4?
@idea
Cociente notable con $p = 4$, $q = 3$. Se aplica la fórmula de **Término de lugar $k$**, tras hallar $N$ con **Cocientes notables: qué son y cuántos términos tienen**.
@trad
Número de términos: $N = \dfrac{20}{4} = \dfrac{15}{3} = 5$.

Término de lugar $k = 4$:

$$t_4 = x^{4(5 - 4)}\,y^{3(4 - 1)} = x^{4}\,y^{9}$$

El divisor es una resta, así que el signo es $+$.

**Respuesta: $x^4y^9$.**
@fast
Escribe el cociente completo: $x^{16} + x^{12}y^3 + x^8y^6 + x^4y^9 + y^{12}$. Los exponentes de $x$ bajan de 4 en 4 y los de $y$ suben de 3 en 3. El cuarto término es $x^4y^9$.

@ejercicio
id: al-division-e01
nivel: 1
diag: si
@q
Halla el resto de dividir $P(x) = x^3 - 4x^2 + 5x - 7$ entre $x - 2$.
@opts
A) 7
B) $-3$
C) $-5$
D) 5
E) $-7$
@ans C
@idea
Divisor de la forma $x - a$ y se pide solo el resto: **teorema del resto**, el resto es $P(a)$.
@trad
Como $x - 2$, entonces $a = 2$:

$$P(2) = 2^3 - 4\cdot 2^2 + 5\cdot 2 - 7 = 8 - 16 + 10 - 7 = -5$$

**Respuesta: $-5$ (C).** El $-7$ es el término independiente, que sería el resto si se dividiera entre $x$.
@fast
Ruffini con $a = 2$ y coeficientes $1,\ -4,\ 5,\ -7$: baja 1; $1\cdot2 - 4 = -2$; $-2\cdot2 + 5 = 1$; $1\cdot 2 - 7 = -5$. Mismo resultado.

@ejercicio
id: al-division-e02
nivel: 1
@q
Al dividir $2x^3 - 3x^2 + x + 5$ entre $x - 1$ por Ruffini, ¿cuánto suman los coeficientes del cociente?
@opts
A) 1
B) 5
C) 0
D) 2
E) 6
@ans A
@idea
Divisor $x - 1$: se usa **Ruffini** con $a = 1$. Se piden los coeficientes del cociente, no el resto.
@trad
Coeficientes del dividendo: $2,\ -3,\ 1,\ 5$.

Baja el 2. Luego $2\cdot 1 + (-3) = -1$. Luego $-1\cdot 1 + 1 = 0$. Luego $0\cdot 1 + 5 = 5$ (resto).

El cociente es $2x^2 - x + 0$. Suma de sus coeficientes: $2 - 1 + 0 = 1$.

**Respuesta: 1 (A).** El 5 es el resto, no parte del cociente.

@ejercicio
id: al-division-e03
nivel: 2
diag: si
@q
El resto de dividir $x^4 + ax^2 + b$ entre $x^2 - x + 1$ es $2x + 5$. Halla $a^2 + b^2$.
@opts
A) 25
B) 17
C) 58
D) 73
E) 64
@ans D
@idea
Divisor cuadrático y dividendo con potencias pares: **teorema del resto** con $x^2 - x + 1 = 0$. De ahí $x^3 = -1$ y se reducen las potencias.
@trad
Del divisor: $x^2 = x - 1$. Multiplica por $x$: $x^3 = x^2 - x = (x - 1) - x = -1$.

Entonces $x^4 = x^3\cdot x = -x$.

Reemplaza: $x^4 + ax^2 + b = -x + a(x - 1) + b = (a - 1)x + (b - a)$.

Igualando con $2x + 5$: $a - 1 = 2 \Rightarrow a = 3$ y $b - a = 5 \Rightarrow b = 8$.

$$a^2 + b^2 = 9 + 64 = 73$$

**Respuesta: 73 (D).**
@fast
La división real da cociente $x^2 + x + 3$ y resto $2x + 5$ con $a = 3$, $b = 8$. Verifica con $x = 1$: dividendo $1 + 3 + 8 = 12$; divisor $1$; cociente $5$; resto $7$; $1\cdot 5 + 7 = 12$. Coincide.

@ejercicio
id: al-division-e04
nivel: 2
@q
La división de $2x^4 - x^3 + mx^2 + nx - 3$ entre $x^2 - x + 1$ es exacta. Halla $m + n$.
@opts
A) 6
B) 2
C) $-8$
D) 1
E) $-2$
@ans B
@idea
División exacta con divisor de grado 2: se aplica **Horner** o su versión en ecuaciones: cociente $2x^2 + px + q$ multiplicado por el divisor debe igualar al dividendo.
@trad
El cociente tiene grado $4 - 2 = 2$ y su primer coeficiente es $2$: $q(x) = 2x^2 + px + q$.

$$(x^2 - x + 1)(2x^2 + px + q) = 2x^4 + (p - 2)x^3 + (q - p + 2)x^2 + (p - q)x + q$$

Iguala con el dividendo:

- $x^3$: $p - 2 = -1 \Rightarrow p = 1$.
- Término independiente: $q = -3$.
- $x^2$: $m = q - p + 2 = -3 - 1 + 2 = -2$.
- $x$: $n = p - q = 1 + 3 = 4$.

$$m + n = -2 + 4 = 2$$

**Respuesta: 2 (B).** El 6 es $n - m$ y el $-8$ es $mn$: trampas por leer mal lo pedido.
@fast
Como la división es exacta, el cociente es $2x^2 + x - 3$ y el dividendo es $(x^2 - x + 1)(2x^2 + x - 3)$. Evalúa en $x = 1$: $2 - 1 + m + n - 3 = 1\cdot(2 + 1 - 3) = 0$. Entonces $m + n - 2 = 0$ y $m + n = 2$ directamente.

@ejercicio
id: al-division-e05
nivel: 2
@q
El polinomio $P(x) = x^3 + ax + b$ es divisible entre $x - 1$ y al dividirlo entre $x + 1$ deja resto 6. Halla $a\cdot b$.
@opts
A) $-1$
B) 12
C) $-7$
D) 7
E) $-12$
@ans E
@idea
Dos divisores $x - a$ distintos con dato de resto: **teorema del resto y del factor** en cada uno. Se arma un sistema de dos ecuaciones.
@trad
Divisible entre $x - 1$ significa resto 0: $P(1) = 1 + a + b = 0$.

Resto 6 entre $x + 1$: $P(-1) = -1 - a + b = 6$.

Suma ambas ecuaciones: $2b = 6$, entonces $b = 3$. Luego $a = -1 - b = -4$.

$$a\cdot b = (-4)(3) = -12$$

**Respuesta: $-12$ (E).** El $-1$ es $a + b$ y el $-7$ es $a - b$.
@fast
Al sumar $P(1) + P(-1) = 0 + 6$, los términos con $a$ se cancelan (por ser impares) y solo queda $2b = 6$. Ese es el truco: suma o resta según qué parámetro quieras eliminar.

@ejercicio
id: al-division-e06
nivel: 2
@q
¿Cuántos términos tiene el cociente notable $\dfrac{x^{4n+2} - y^{3n+15}}{x^2 - y^3}$, si $n$ es un entero positivo para el cual la división es notable?
@opts
A) 5
B) 7
C) 9
D) 11
E) 13
@ans C
@idea
Para que la división sea un **cociente notable** los exponentes deben ser proporcionales: $\dfrac{m}{p} = \dfrac{n}{q} = N$. Eso da una ecuación en $n$.
@trad
Iguala las razones: $\dfrac{4n + 2}{2} = \dfrac{3n + 15}{3}$.

Simplifica: $2n + 1 = n + 5$, entonces $n = 4$.

Número de términos: $N = \dfrac{4n + 2}{2} = \dfrac{18}{2} = 9$. Comprueba con $y$: $\dfrac{3(4) + 15}{3} = \dfrac{27}{3} = 9$.

**Respuesta: 9 (C).**
@fast
Con $n = 4$ los exponentes son 18 y 27, que son $9\cdot 2$ y $9\cdot 3$. La proporcionalidad con $(2, 3)$ da directo $N = 9$.

@ejercicio
id: al-division-e07
nivel: 3
@q
El término central del cociente notable $\dfrac{x^{a} - y^{b}}{x^{3} - y^{2}}$ es $x^{12}y^{8}$. Halla $a + b$.
@opts
A) 45
B) 30
C) 27
D) 36
E) 50
@ans A
@idea
Se pide el término central: **término de lugar $k$ y término central**. Con $p = 3$ y $q = 2$, los exponentes del término dan $N$ y $k$.
@trad
Término de lugar $k$: $t_k = x^{3(N - k)}\,y^{2(k - 1)}$.

Iguala con $x^{12}y^8$: $3(N - k) = 12 \Rightarrow N - k = 4$ y $2(k - 1) = 8 \Rightarrow k = 5$.

Entonces $N = 9$. Es impar, y el central es $k = \dfrac{9 + 1}{2} = 5$, como debía.

Los exponentes originales: $a = pN = 3\cdot 9 = 27$ y $b = qN = 2\cdot 9 = 18$.

$$a + b = 27 + 18 = 45$$

**Respuesta: 45 (A).** El 27 es solo $a$.
@fast
En el término central los exponentes de $x$ e $y$ son $p(N-k)$ y $q(k-1)$ con $N - k = k - 1$. Entonces $\dfrac{12}{3} = \dfrac{8}{2} = 4$ y $N = 2\cdot 4 + 1 = 9$. Con $N = 9$: $a = 27$, $b = 18$.

@ejercicio
id: al-division-e08
nivel: 3
@q
El resto de dividir $P(x) = x^{51} + 3x^{20} + 2x - 4$ entre $x^2 - 1$ es $ax + b$. Halla $a^2 + b^2$.
@opts
A) 8
B) 5
C) 25
D) 10
E) 13
@ans D
@idea
Exponentes grandes y divisor $x^2 - 1$: **teorema del resto** con $x^2 = 1$. Las potencias pares valen 1 y las impares valen $x$.
@trad
Del divisor: $x^2 = 1$.

$x^{51} = x\cdot(x^2)^{25} = x$ y $x^{20} = (x^2)^{10} = 1$.

Reemplaza: $P \to x + 3\cdot 1 + 2x - 4 = 3x - 1$.

Entonces $a = 3$ y $b = -1$:

$$a^2 + b^2 = 9 + 1 = 10$$

**Respuesta: 10 (D).**
@fast
Evalúa $P(1) = 1 + 3 + 2 - 4 = 2$ y $P(-1) = -1 + 3 - 2 - 4 = -4$. El resto $ax + b$ cumple $a + b = 2$ y $-a + b = -4$. Entonces $b = -1$ y $a = 3$. Sin reducir potencias.
