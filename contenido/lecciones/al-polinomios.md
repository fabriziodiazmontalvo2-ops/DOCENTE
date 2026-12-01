@leccion al-polinomios
titulo: Polinomios: grados y valor numérico
resumen: Aprenderás a reconocer términos semejantes, a calcular grados relativos y absolutos, a evaluar polinomios (incluyendo suma de coeficientes y término independiente) y a trabajar con polinomios especiales.
prerrequisitos: al-productos

@examen
La UNCP usa este tema como base de otros (división, factorización) y también lo pregunta solo, con estos modelos:

- **Términos semejantes con parámetros:** «$2ax^{2a+b}y^3 + 3bx^{11}y^3 = 17x^{11}y^3$, halla $(a-b)^{2026}$». Se igualan exponentes y coeficientes.
- **Grados:** dado el grado relativo o absoluto, hallar los parámetros de un polinomio de dos variables.
- **Valor numérico y suma de coeficientes:** $P(1)$ es la suma de coeficientes y $P(0)$ es el término independiente, también con composiciones como $P(x-1)$.
- **Polinomios especiales:** homogéneo, completo y ordenado, o idénticos (comparar coeficientes).

En todos, la regla es **traducir las palabras a igualdades de exponentes o de coeficientes**.

@teoria Término algebraico y términos semejantes
Un **término algebraico** tiene coeficiente, variables y exponentes: en $-5x^3y^2$, el coeficiente es $-5$, la parte literal es $x^3y^2$ y los exponentes son 3 y 2.

Dos términos son **semejantes** si tienen **la misma parte literal** (mismas letras con los mismos exponentes). Solo difieren en el coeficiente, y solo los semejantes se pueden sumar.

> **Ejemplo:** $7x^2y$ y $-3x^2y$ son semejantes: su suma es $4x^2y$. En cambio $5xy^2$ y $5x^2y$ no lo son.

Una **expresión algebraica** es un polinomio si los exponentes de las variables son enteros no negativos (no hay variable en el denominador ni dentro de una raíz).

> **Ejemplo:** $x^2 - 3x + \sqrt{2}$ es polinomio (el $\sqrt{2}$ es un número). $\dfrac{1}{x} + 2$ y $\sqrt{x} + 1$ no son polinomios.

@teoria Grado relativo y grado absoluto
En un **monomio**:

- **Grado relativo (GR)** respecto de una variable: el exponente de esa variable.
- **Grado absoluto (GA):** la suma de todos los exponentes.

En un **polinomio**:

- **GR(x):** el mayor exponente de $x$ entre todos los términos.
- **GA:** el mayor de los grados absolutos de los términos.

Para $P(x, y) = 3x^4y^2 - 5x^2y^5 + 2x^6y$:

| Término | Exponentes | Grado del término |
|---|---|---|
| $3x^4y^2$ | 4 y 2 | 6 |
| $-5x^2y^5$ | 2 y 5 | 7 |
| $2x^6y$ | 6 y 1 | 7 |

GR$(x) = 6$, GR$(y) = 5$ y GA $= 7$.

> **Ojo:** el GA **no** es GR(x) + GR(y). Aquí $6 + 5 = 11 \ne 7$.

@teoria Valor numérico, suma de coeficientes y término independiente
El **valor numérico** de $P(x)$ en $x = a$ es el resultado de reemplazar la $x$ por $a$ y operar.

> **Ejemplo:** si $P(x) = 2x^2 - 3x + 1$, entonces $P(-2) = 2(4) - 3(-2) + 1 = 8 + 6 + 1 = 15$.

Dos valores especiales que el examen pregunta mucho:

$$\text{Suma de coeficientes} = P(1) \qquad\qquad \text{Término independiente} = P(0)$$

> **Ejemplo:** con $P(x) = 3x^2 + 11x + 4$: suma de coeficientes $= 3 + 11 + 4 = 18 = P(1)$; término independiente $= 4 = P(0)$.

**Composición.** Si te dan $P(x - 1)$ y piden $P(1)$, **iguala lo de adentro**: $x - 1 = 1 \Rightarrow x = 2$ y $P(1) = [P(x-1)]_{x=2}$.

> **Ejemplo:** si $P(x - 1) = 3x^2 + 5x - 4$, entonces $P(1)$ se obtiene con $x = 2$: $12 + 10 - 4 = 18$.

@teoria Polinomios especiales
| Tipo | Condición | Ejemplo |
|---|---|---|
| **Ordenado** | Exponentes de una variable en orden creciente o decreciente | $x^5 - 2x^3 + x - 7$ |
| **Completo** | Aparecen todos los exponentes desde el mayor hasta el $x^0$ | $x^3 + 2x^2 - x + 5$ |
| **Homogéneo** | Todos los términos tienen **el mismo grado absoluto** | $x^3 + 2xy^2 - y^3$ (grado 3) |
| **Mónico** | El coeficiente del término de mayor grado es 1 | $x^2 - 4x + 3$ |

Propiedad del polinomio **completo y ordenado**: el número de términos es el grado más uno.

> **Ejemplo:** un polinomio completo de grado 4 tiene 5 términos.

@teoria Polinomios idénticos
Dos polinomios son **idénticos** ($\equiv$) si tienen el mismo valor para **todo** $x$. Eso ocurre cuando los coeficientes de los términos semejantes son **iguales**.

$$ax^2 + bx + c \equiv 2x^2 - 7x + 9 \;\Longleftrightarrow\; a = 2,\ b = -7,\ c = 9$$

> **Truco:** si el polinomio tiene forma desarrollada difícil, reemplaza $x$ por valores convenientes (0, 1, $-1$) para obtener ecuaciones simples, como $P(1)$ y $P(0)$.

> **Ejemplo:** si $a(x-1)^2 + b(x-1) + c \equiv 2x^2 - 7x + 9$, con $x = 1$ se cumple $c = 2 - 7 + 9 = 4$ directamente.

@formulas
- GR$(x)$ = mayor exponente de $x$; GA = mayor suma de exponentes de un término
- Suma de coeficientes: $P(1)$; término independiente: $P(0)$
- Para $P(ax + b)$: iguala $ax + b$ al valor deseado y despeja $x$
- Homogéneo: todos los términos del mismo grado
- Completo y ordenado: $\#\text{términos} = \text{grado} + 1$
- Idénticos: coeficientes semejantes iguales
- Términos semejantes: **mismos exponentes**, no necesariamente mismo coeficiente

@errores
- Sumar términos no semejantes, como $x^2y + xy^2$.
- Confundir GR con GA, o calcular el GA como $\text{GR}(x) + \text{GR}(y)$ del polinomio.
- Tomar como grado el exponente del **primer** término sin revisar que sea el mayor.
- En $P(x - 1)$, reemplazar $x = 1$ para hallar $P(1)$ (hay que hacer $x - 1 = 1$).
- Olvidar que una constante como $\sqrt{2}$ o $\pi$ no es una variable.
- Igualar solo los exponentes y olvidar los coeficientes (o al revés) en términos semejantes.

@ejemplo De la teoría al ejercicio: términos semejantes (modelo UNCP)
@q
Si $2ax^{2a+b}y^3 + 3bx^{11}y^3 = 17x^{11}y^3$, halla $(a - b)^{2026}$.
@idea
Dos términos suman otro único término: deben ser **semejantes** (mismos exponentes, **Término algebraico y términos semejantes**). Eso da una ecuación con los exponentes y otra con los coeficientes.
@trad
Exponentes de $x$ iguales: $2a + b = 11$.

Coeficientes: $2a + 3b = 17$.

Resta la primera de la segunda: $2b = 6$, entonces $b = 3$. Luego $2a = 11 - 3 = 8$ y $a = 4$.

$$(a - b)^{2026} = (4 - 3)^{2026} = 1^{2026} = 1$$

**Respuesta: 1.**
@fast
No resuelvas el valor de cada letra si basta con $a - b$: restando ambas ecuaciones se obtiene $2b = 6$. La paridad del exponente 2026 solo importaría si $a - b$ fuera $-1$; aquí $a - b = 1$ y cualquier potencia de 1 vale 1.

@ejemplo Grados con parámetros
@q
En $P(x, y) = 3x^{m+2}y^4 - 2x^my^n + x^3y^{n+1}$ se sabe que GR$(x) = 7$ y GA $= 12$. Halla $m + n$.
@idea
Se aplica **Grado relativo y grado absoluto**. GR$(x)$ es el **mayor** exponente de $x$ y GA el mayor grado de un término.
@trad
Exponentes de $x$: $m + 2$, $m$ y $3$. El mayor es $m + 2$ (porque $m + 2 > m$), así que $m + 2 = 7 \Rightarrow m = 5$.

Grados absolutos de cada término: $(m + 2) + 4 = 11$; $\ m + n = 5 + n$; $\ 3 + n + 1 = n + 4$.

El mayor es $5 + n$ (supera a $n + 4$). Como el GA es 12 y $11 < 12$, el término que lo da es el segundo: $5 + n = 12 \Rightarrow n = 7$.

Comprueba: $n + 4 = 11 < 12$. Todo es coherente.

$$m + n = 5 + 7 = 12$$

**Respuesta: 12.**
@fast
Primero el término que solo depende de un parámetro ($m + 2 = 7$). Luego el GA debe salir del único término que aún no se ha usado: $m + n = 12$. Ya tienes lo pedido sin hallar $n$ por separado.

@ejemplo Suma de coeficientes de una composición
@q
Si $P(x) = x^2 - 3x + 2$, halla la suma de coeficientes de $P(x + 1)$.
@idea
Suma de coeficientes de un polinomio $Q(x)$ es $Q(1)$ (**Valor numérico, suma de coeficientes y término independiente**). Aquí $Q(x) = P(x + 1)$, entonces $Q(1) = P(2)$.
@trad
Evalúa con $x = 1$: $Q(1) = P(1 + 1) = P(2)$.

$$P(2) = 2^2 - 3\cdot 2 + 2 = 4 - 6 + 2 = 0$$

**Respuesta: 0.**
@fast
Comprueba desarrollando: $P(x + 1) = (x+1)^2 - 3(x+1) + 2 = x^2 + 2x + 1 - 3x - 3 + 2 = x^2 - x$. Los coeficientes son $1$ y $-1$ y suman 0. Con el atajo no hacía falta desarrollar.

@ejercicio
id: al-polinomios-e01
nivel: 1
diag: si
@q
En $P(x, y) = 3x^4y^2 - 5x^2y^5 + 2x^6y$, halla GR$(x)$ + GR$(y)$.
@opts
A) 7
B) 13
C) 6
D) 11
E) 9
@ans D
@idea
Piden grados **relativos** de cada variable: **Grado relativo y grado absoluto**. GR es el mayor exponente de esa variable en todo el polinomio.
@trad
Exponentes de $x$: 4, 2 y 6, entonces GR$(x) = 6$.

Exponentes de $y$: 2, 5 y 1, entonces GR$(y) = 5$.

$$6 + 5 = 11$$

**Respuesta: 11 (D).** El 7 es el grado absoluto, que es otro concepto.

@ejercicio
id: al-polinomios-e02
nivel: 1
@q
Si $P(x) = 2x^2 - 3x + 1$, halla $P(-2)$.
@opts
A) 15
B) 3
C) $-13$
D) 1
E) 17
@ans A
@idea
Valor numérico: se reemplaza $x$ por $-2$ cuidando los signos (**valor numérico**).
@trad
$$P(-2) = 2(-2)^2 - 3(-2) + 1 = 2(4) + 6 + 1 = 15$$

**Respuesta: 15 (A).** El 3 sale de escribir $-3(-2) = -6$, un error de signo.

@ejercicio
id: al-polinomios-e03
nivel: 2
diag: si
@q
Si $2ax^{a+2b}y^4 + 3bx^{11}y^4 = 18x^{11}y^4$, halla $(a - b)^{2027}$.
@opts
A) 1
B) 0
C) 2027
D) $-2027$
E) $-1$
@ans E
@idea
Dos términos que se reducen a uno solo son **términos semejantes**: igualas exponentes de $x$ y luego coeficientes.
@trad
Exponentes de $x$: $a + 2b = 11$.

Coeficientes: $2a + 3b = 18$.

Multiplica la primera por 2: $2a + 4b = 22$. Réstale la segunda: $b = 4$. Entonces $a = 11 - 8 = 3$.

$$(a - b)^{2027} = (3 - 4)^{2027} = (-1)^{2027} = -1$$

**Respuesta: $-1$ (E).** El exponente es impar, por eso el signo se conserva.
@fast
Prueba con $a = 3$, $b = 4$: $a + 2b = 11$ y $2a + 3b = 6 + 12 = 18$. Se cumple. Luego $a - b = -1$ y una potencia impar de $-1$ es $-1$.

@ejercicio
id: al-polinomios-e04
nivel: 2
@q
En $P(x, y) = 3x^{m+2}y^4 - 2x^my^n + x^3y^{n+1}$ se sabe que GR$(x) = 7$ y GA $= 12$. Halla $m \cdot n$.
@opts
A) 12
B) 30
C) 35
D) 20
E) 42
@ans C
@idea
**Grado relativo y absoluto** con parámetros: el mayor exponente de $x$ da $m$ y el mayor grado de un término da $n$.
@trad
Exponentes de $x$: $m + 2$, $m$, 3. El mayor es $m + 2 = 7$, entonces $m = 5$.

Grados de los términos: $(m + 2) + 4 = 11$; $\ m + n = 5 + n$; $\ 3 + (n + 1) = n + 4$.

El GA es 12. El primer término da 11 y el tercero da $n + 4$, que es menor que $5 + n$. Entonces $5 + n = 12$ y $n = 7$.

$$m \cdot n = 5 \cdot 7 = 35$$

**Respuesta: 35 (C).** El 12 es $m + n$.

@ejercicio
id: al-polinomios-e05
nivel: 2
@q
Si $P(x - 1) = 3x^2 + 5x - 4$, halla la suma de coeficientes de $P(x)$ menos su término independiente.
@opts
A) 18
B) 22
C) 4
D) 10
E) 14
@ans E
@idea
Suma de coeficientes es $P(1)$ y término independiente es $P(0)$. Con la composición $P(x-1)$, se **iguala lo de adentro** al valor deseado.
@trad
Para $P(1)$: $x - 1 = 1 \Rightarrow x = 2$, entonces $P(1) = 3(4) + 5(2) - 4 = 18$.

Para $P(0)$: $x - 1 = 0 \Rightarrow x = 1$, entonces $P(0) = 3 + 5 - 4 = 4$.

$$P(1) - P(0) = 18 - 4 = 14$$

**Respuesta: 14 (E).** El 18 es solo la suma de coeficientes y el 4 solo el independiente.
@fast
Reconstruye $P$: $P(x) = 3(x+1)^2 + 5(x+1) - 4 = 3x^2 + 11x + 4$. La suma $3 + 11 + 4 = 18$ y el independiente es 4; $18 - 4 = 14$. Los dos caminos coinciden.

@ejercicio
id: al-polinomios-e06
nivel: 2
@q
El polinomio $P(x, y) = 4x^{a+1}y^3 - 5x^5y^b + x^by^{a-1}$ es homogéneo de grado 10. Halla $a \cdot b$.
@opts
A) 25
B) 36
C) 11
D) 30
E) 20
@ans D
@idea
**Polinomios especiales**: en un polinomio **homogéneo** todos los términos tienen el mismo grado absoluto. Se iguala cada término a 10.
@trad
Primer término: $(a + 1) + 3 = 10 \Rightarrow a = 6$.

Segundo término: $5 + b = 10 \Rightarrow b = 5$.

Comprueba con el tercero: $b + (a - 1) = 5 + 5 = 10$. Se cumple.

$$a\cdot b = 6 \cdot 5 = 30$$

**Respuesta: 30 (D).** El 11 es $a + b$.
@fast
Con el primer y el segundo término ya se determinan $a$ y $b$. El tercero solo sirve para confirmar.

@ejercicio
id: al-polinomios-e07
nivel: 3
@q
Si $a(x - 1)^2 + b(x - 1) + c \equiv 2x^2 - 7x + 9$, halla $a \cdot b \cdot c$.
@opts
A) $-24$
B) 24
C) $-12$
D) 12
E) $-4$
@ans A
@idea
**Polinomios idénticos**: valen lo mismo para todo $x$. Se pueden igualar coeficientes o dar valores convenientes a $x$.
@trad
Desarrolla el lado izquierdo:

$$a(x^2 - 2x + 1) + b(x - 1) + c = ax^2 + (b - 2a)x + (a - b + c)$$

Iguala coeficientes con $2x^2 - 7x + 9$:

- $a = 2$.
- $b - 2a = -7 \Rightarrow b = -7 + 4 = -3$.
- $a - b + c = 9 \Rightarrow 2 + 3 + c = 9 \Rightarrow c = 4$.

$$abc = 2\cdot(-3)\cdot 4 = -24$$

**Respuesta: $-24$ (A).**
@fast
Da a $x$ valores que anulen los paréntesis. Con $x = 1$: $c = 2 - 7 + 9 = 4$. Con $x = 2$: $a + b + c = 8 - 14 + 9 = 3$, entonces $a + b = -1$. Con $x = 0$: $a - b + c = 9$, entonces $a - b = 5$. Resolviendo, $a = 2$ y $b = -3$. Sin desarrollar nada.

@ejercicio
id: al-polinomios-e08
nivel: 3
@q
Un polinomio $P(x)$ de segundo grado cumple $P(x + 1) - P(x) = 6x + 1$ y $P(0) = 5$. Halla $P(2)$.
@opts
A) 12
B) 17
C) 11
D) 13
E) 15
@ans D
@idea
Polinomio de grado 2 con **valor numérico**: se conoce $P(0)$ y la diferencia $P(x+1) - P(x)$, que permite avanzar de valor en valor.
@trad
Sea $P(x) = ax^2 + bx + c$. Entonces:

$$P(x + 1) - P(x) = a(2x + 1) + b = 2ax + (a + b)$$

Iguala con $6x + 1$: $2a = 6 \Rightarrow a = 3$ y $a + b = 1 \Rightarrow b = -2$. Además $c = P(0) = 5$.

$$P(x) = 3x^2 - 2x + 5 \;\Rightarrow\; P(2) = 12 - 4 + 5 = 13$$

**Respuesta: 13 (D).**
@fast
Avanza con la diferencia: $x = 0$ da $P(1) = P(0) + 1 = 6$. Luego $x = 1$ da $P(2) = P(1) + 6\cdot 1 + 1 = 6 + 7 = 13$. Sin hallar el polinomio.
