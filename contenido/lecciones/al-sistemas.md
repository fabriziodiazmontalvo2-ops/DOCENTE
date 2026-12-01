@leccion al-sistemas
titulo: Sistemas de ecuaciones, matrices y determinantes
resumen: Aprenderás a resolver sistemas lineales (sustitución, reducción y Cramer), a clasificarlos con parámetros y a operar con matrices y determinantes, temas que la UNCP pregunta casi todos los años.
prerrequisitos: al-ecuaciones

@examen
En el examen de la UNCP este tema aparece en dos formas:

- **Sistemas de ecuaciones.** Un sistema $2 \times 2$ para resolver o con un parámetro $k$: «¿para qué valor de $k$ tiene infinitas soluciones?». También problemas de contexto (precios, edades).
- **Matrices.** Casi siempre piden la **traza** o el **determinante** después de una operación: $A + B$, $A \cdot B$, $A^2 - 2A + I$, una ecuación matricial $AX = B$.

La palabra clave de matrices es «traza» (suma de la diagonal principal). La de sistemas es «infinitas soluciones» o «no tiene solución», que se resuelve comparando razones de coeficientes.

@teoria Sistemas $2 \times 2$: sustitución y reducción
Un **sistema lineal** de dos ecuaciones con dos incógnitas pide $x$ e $y$ que cumplan ambas ecuaciones a la vez.

**Sustitución:** despejas una incógnita en una ecuación y la reemplazas en la otra.

> **Ejemplo:** $\begin{cases} y = 2x - 1 \\ 3x + y = 14 \end{cases}$. Reemplazas $y$: $3x + 2x - 1 = 14 \Rightarrow 5x = 15 \Rightarrow x = 3$ y luego $y = 5$.

**Reducción (eliminación):** multiplicas las ecuaciones para que una incógnita tenga coeficientes opuestos y sumas.

> **Ejemplo:** $\begin{cases} 2x + y = 11 \\ x - y = 1 \end{cases}$. Los coeficientes de $y$ ya son opuestos ($+1$ y $-1$). Suma: $3x = 12 \Rightarrow x = 4$. Luego $y = 11 - 8 = 3$.

> **Truco:** usa reducción cuando los coeficientes se parecen, y sustitución cuando una incógnita ya está despejada o tiene coeficiente 1.

@teoria Determinante $2 \times 2$ y regla de Cramer
El **determinante** de una matriz $2 \times 2$ es el producto de la diagonal principal menos el de la diagonal secundaria:

$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$

> **Ejemplo:** $\begin{vmatrix} 3 & 2 \\ 5 & 4 \end{vmatrix} = 3 \cdot 4 - 2 \cdot 5 = 2$.

La **regla de Cramer** resuelve el sistema $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$ con tres determinantes:

$$\Delta = \begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix}, \qquad \Delta_x = \begin{vmatrix} c_1 & b_1 \\ c_2 & b_2 \end{vmatrix}, \qquad \Delta_y = \begin{vmatrix} a_1 & c_1 \\ a_2 & c_2 \end{vmatrix}$$

$$x = \frac{\Delta_x}{\Delta}, \qquad y = \frac{\Delta_y}{\Delta} \qquad (\Delta \ne 0)$$

Para $\Delta_x$ reemplazas la columna de $x$ por los términos independientes; para $\Delta_y$, la columna de $y$.

> **Ejemplo:** $\begin{cases} 2x + y = 11 \\ x - y = 1 \end{cases}$: $\Delta = -2 - 1 = -3$, $\Delta_x = -11 - 1 = -12$, $\Delta_y = 2 - 11 = -9$. Entonces $x = \dfrac{-12}{-3} = 4$ y $y = \dfrac{-9}{-3} = 3$.

@teoria Clasificación de un sistema con parámetros
Un sistema $2 \times 2$ puede tener una solución, ninguna o infinitas. Se decide comparando las razones de coeficientes:

| Condición | Tipo | Soluciones |
|---|---|---|
| $\dfrac{a_1}{a_2} \ne \dfrac{b_1}{b_2}$ (o $\Delta \ne 0$) | Compatible determinado | una sola |
| $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$ | Compatible indeterminado | infinitas |
| $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} \ne \dfrac{c_1}{c_2}$ | Incompatible | ninguna |

Geométricamente son dos rectas: que se cruzan, que coinciden o que son paralelas.

> **Ejemplo:** $\begin{cases} x + 2y = 5 \\ 3x + ky = 15 \end{cases}$. Para infinitas soluciones: $\dfrac{1}{3} = \dfrac{2}{k} = \dfrac{5}{15}$. Como $\dfrac{1}{3} = \dfrac{5}{15}$ ya se cumple, basta $\dfrac{2}{k} = \dfrac{1}{3} \Rightarrow k = 6$.

> **Ojo:** si en el enunciado dicen «no tiene solución» (incompatible), el valor de $k$ es el mismo que da paralelismo, pero la última razón **debe ser distinta**.

@teoria Matrices: tipos y operaciones básicas
Una **matriz** es una tabla de números en filas y columnas. Una matriz de $m$ filas y $n$ columnas es de **orden** $m \times n$.

| Tipo | Qué es |
|---|---|
| Cuadrada | tiene tantas filas como columnas |
| Identidad $I$ | cuadrada con 1 en la diagonal principal y 0 fuera |
| Diagonal | cuadrada con ceros fuera de la diagonal principal |
| Nula | todos sus elementos son 0 |
| Simétrica | $A = A^t$ |

- **Suma y resta:** solo entre matrices del mismo orden, elemento a elemento.
- **Por un número $k$:** $k \cdot A$ multiplica cada elemento por $k$.
- **Transpuesta** $A^t$: cambias filas por columnas.
- **Traza** (solo de matrices cuadradas): suma de los elementos de la diagonal principal.

> **Ejemplo:** $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Entonces $A^t = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$, $\ 2A = \begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}$ y $\text{tr}(A) = 1 + 4 = 5$.

> **Truco:** la traza es **lineal**: $\text{tr}(A + B) = \text{tr}(A) + \text{tr}(B)$ y $\text{tr}(kA) = k\,\text{tr}(A)$. Para la traza de una suma no hace falta sumar las matrices completas.

@teoria Producto de matrices
Para multiplicar $A \cdot B$, el número de **columnas de $A$** debe ser igual al número de **filas de $B$**. Si $A$ es $m \times n$ y $B$ es $n \times p$, el producto es $m \times p$.

Cada elemento se obtiene multiplicando una **fila de $A$ por una columna de $B$** y sumando.

> **Ejemplo:** $\begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}$. Fila 1 por columna 1: $1\cdot 2 + 2 \cdot 1 = 4$. Fila 1 por columna 2: $1 \cdot 1 + 2 \cdot 0 = 1$. Fila 2 por columna 1: $0 \cdot 2 + 3 \cdot 1 = 3$. Fila 2 por columna 2: $0$. Resultado: $\begin{pmatrix} 4 & 1 \\ 3 & 0 \end{pmatrix}$.

> **Ojo:** el producto **no es conmutativo**: en general $AB \ne BA$. La identidad sí cumple $AI = IA = A$.

Un uso típico en problemas de compras: la matriz fila de precios por la matriz columna de cantidades da el monto total.

> **Ejemplo:** precios $(3\ \ 5)$ en S/ y cantidades $\begin{pmatrix} 10 \\ 4 \end{pmatrix}$: $3 \cdot 10 + 5 \cdot 4 = 50$ soles.

@teoria Determinante $3 \times 3$ (Sarrus) y propiedades
**Regla de Sarrus.** Repite las dos primeras columnas a la derecha. Suma los productos de las tres diagonales que bajan y resta los de las tres que suben:

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = (aei + bfg + cdh) - (ceg + afh + bdi)$$

> **Ejemplo:** $\begin{vmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{vmatrix}$. Diagonales que bajan: $2\cdot3\cdot2 + 1\cdot1\cdot0 + 0\cdot1\cdot1 = 12$. Diagonales que suben: $0\cdot3\cdot0 + 2\cdot1\cdot1 + 1\cdot1\cdot2 = 4$. Determinante: $12 - 4 = 8$.

**Propiedades** (para matrices cuadradas de orden $n$):

- $\lvert A^t \rvert = \lvert A \rvert$ y $\lvert AB \rvert = \lvert A \rvert \cdot \lvert B \rvert$.
- $\lvert kA \rvert = k^n \lvert A \rvert$ (se multiplica **cada fila** por $k$).
- Si dos filas (o columnas) son iguales o proporcionales, el determinante vale 0.

**Inversa $2 \times 2$:** si $\lvert A \rvert \ne 0$, $\ A^{-1} = \dfrac{1}{\lvert A \rvert}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Si $AB = I$, entonces $B = A^{-1}$.

> **Ejemplo:** si $A$ es $3 \times 3$ con $\lvert A \rvert = 5$, entonces $\lvert 2A \rvert = 2^3 \cdot 5 = 40$.

@teoria Problemas de contexto con sistemas
Para un problema de contexto: (1) asigna una incógnita a cada cantidad desconocida; (2) escribe **una ecuación por cada dato**; (3) resuelve y (4) responde lo que **pide** el enunciado, no solo $x$ e $y$.

> **Ejemplo:** en una bodega de Huancayo, 2 panes y 1 jugo cuestan S/ 7; 1 pan y 2 jugos cuestan S/ 8. Sean $p$ y $j$ los precios: $2p + j = 7$ y $p + 2j = 8$. Suma las dos: $3p + 3j = 15$, así que $p + j = 5$. Réstale esto a la segunda ecuación: $(p + 2j) - (p + j) = 8 - 5$, es decir, $j = 3$. Entonces $p = 2$. Un pan cuesta S/ 2 y un jugo S/ 3.

> **Truco:** si al sumar o restar las dos ecuaciones sale justo la combinación que piden, no despejes: ahorras tiempo.

@formulas
- $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$.
- Cramer: $x = \dfrac{\Delta_x}{\Delta}$, $\ y = \dfrac{\Delta_y}{\Delta}$.
- Infinitas soluciones: $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$. Sin solución: las dos primeras iguales y la tercera distinta.
- Traza = suma de la diagonal principal; $\ \text{tr}(A \pm B) = \text{tr}A \pm \text{tr}B$.
- $(m \times n)(n \times p) = m \times p$; $\ AB \ne BA$.
- Sarrus: $(aei + bfg + cdh) - (ceg + afh + bdi)$.
- $\lvert A^t \rvert = \lvert A \rvert$, $\ \lvert AB \rvert = \lvert A \rvert \lvert B \rvert$, $\ \lvert kA \rvert = k^n \lvert A \rvert$.
- $A^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.

@errores
- Sumar matrices de distinto orden, o multiplicar sin que columnas de $A$ = filas de $B$.
- Creer que $AB = BA$.
- Calcular $\Delta_x$ cambiando la columna equivocada (la de $x$ se reemplaza para $\Delta_x$).
- Olvidar que $\lvert kA \rvert = k^n \lvert A \rvert$ y no $k \lvert A \rvert$.
- En la traza, sumar toda la matriz o la diagonal secundaria.
- Dar $k$ para «infinitas soluciones» sin comprobar la razón de los términos independientes.
- En Sarrus, olvidar restar las diagonales que suben.

@ejemplo De la teoría al ejercicio: Cramer
@q
Resuelve el sistema $\begin{cases} 3x + 2y = 12 \\ 5x - 2y = 4 \end{cases}$ y calcula $x^2 + y^2$.
@idea
Es un sistema $2 \times 2$ con solución única. Se puede usar **Cramer** (tarjeta del determinante $2\times2$) o reducción. Los coeficientes de $y$ son $+2$ y $-2$: están listos para reducir.
@trad
Con Cramer: $\Delta = \begin{vmatrix} 3 & 2 \\ 5 & -2 \end{vmatrix} = -6 - 10 = -16$.

$\Delta_x = \begin{vmatrix} 12 & 2 \\ 4 & -2 \end{vmatrix} = -24 - 8 = -32$, entonces $x = \dfrac{-32}{-16} = 2$.

$\Delta_y = \begin{vmatrix} 3 & 12 \\ 5 & 4 \end{vmatrix} = 12 - 60 = -48$, entonces $y = \dfrac{-48}{-16} = 3$.

$x^2 + y^2 = 4 + 9 = 13$.

**Respuesta: 13.**
@fast
Suma las dos ecuaciones: los términos en $y$ se cancelan y queda $8x = 16$, es decir, $x = 2$. Reemplazas en la primera: $6 + 2y = 12$, entonces $y = 3$. Verificación en la segunda: $10 - 6 = 4$ ✓.

@ejemplo Sistema con parámetro
@q
Halla el valor de $k$ para que el sistema $\begin{cases} x + 2y = 5 \\ 3x + ky = 15 \end{cases}$ tenga infinitas soluciones.
@idea
«Infinitas soluciones» es el caso **compatible indeterminado** de la tarjeta de clasificación: las tres razones $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$ deben ser iguales.
@trad
Escribe las razones: $\dfrac{1}{3} = \dfrac{2}{k} = \dfrac{5}{15}$.

La primera y la tercera ya coinciden ($\dfrac{5}{15} = \dfrac{1}{3}$), así que solo falta $\dfrac{2}{k} = \dfrac{1}{3}$.

Despeja: $k = 6$.

**Respuesta: $k = 6$.**
@fast
La segunda ecuación debe ser un múltiplo de la primera. Como $3x$ es $3 \times (x)$ y $15$ es $3 \times 5$, el factor es 3, y entonces $k = 3 \times 2 = 6$.

@ejemplo Traza de una combinación de matrices
@q
Sean $A = \begin{pmatrix} 3 & 1 \\ 2 & 5 \end{pmatrix}$ y $B = \begin{pmatrix} 1 & -2 \\ 4 & 0 \end{pmatrix}$. Calcula la traza de $M = 2A - B^t$.
@idea
Se usan las tarjetas **Matrices: tipos y operaciones** (transpuesta, múltiplo, resta) y la traza como suma de la diagonal principal.
@trad
Calcula $2A = \begin{pmatrix} 6 & 2 \\ 4 & 10 \end{pmatrix}$ y $B^t = \begin{pmatrix} 1 & 4 \\ -2 & 0 \end{pmatrix}$.

Resta elemento a elemento: $M = \begin{pmatrix} 5 & -2 \\ 6 & 10 \end{pmatrix}$.

Traza: $5 + 10 = 15$.

**Respuesta: 15.**
@fast
La traza es lineal y la transpuesta no cambia la diagonal: $\text{tr}(M) = 2\,\text{tr}(A) - \text{tr}(B) = 2(8) - 1 = 15$. No hizo falta calcular ninguna matriz.

@ejercicio
id: al-sistemas-e01
nivel: 1
diag: si
@q
Si $\begin{cases} 2x + y = 11 \\ x - y = 1 \end{cases}$, calcula $x \cdot y$.
@opts
A) 10
B) 12
C) 11
D) 1
E) 24
@ans B
@idea
Sistema $2 \times 2$ con coeficientes opuestos en $y$: se resuelve por **reducción** (tarjeta **Sistemas $2 \times 2$**).
@pista
Suma las dos ecuaciones.
@trad
Suma: $(2x + y) + (x - y) = 11 + 1 \Rightarrow 3x = 12 \Rightarrow x = 4$.

De la segunda: $y = x - 1 = 3$.

$x \cdot y = 4 \cdot 3 = 12$.

**Respuesta: 12 (B).** La C es $2x + y$; la E se obtiene con $2x \cdot 3$.

@ejercicio
id: al-sistemas-e02
nivel: 1
@q
Sean $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ y $B = \begin{pmatrix} 5 & 0 \\ -1 & 2 \end{pmatrix}$. Calcula la traza de $A + B$.
@opts
A) 14
B) 10
C) 8
D) 11
E) 12
@ans E
@idea
Suma de matrices del mismo orden y traza = suma de la diagonal principal (tarjeta **Matrices**).
@trad
Suma elemento a elemento: $A + B = \begin{pmatrix} 6 & 2 \\ 2 & 6 \end{pmatrix}$.

Diagonal principal: $6$ y $6$. Traza: $6 + 6 = 12$.

**Respuesta: 12 (E).**
@fast
La traza es lineal: $\text{tr}(A) + \text{tr}(B) = (1 + 4) + (5 + 2) = 5 + 7 = 12$.

@ejercicio
id: al-sistemas-e03
nivel: 2
diag: si
@q
Calcula el determinante de $\begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$.
@opts
A) 8
B) 10
C) 12
D) 4
E) 2
@ans A
@idea
Determinante $3 \times 3$: se aplica la **regla de Sarrus** (tarjeta del determinante $3\times3$).
@pista
Primero suma las tres diagonales que bajan; luego las que suben.
@trad
Diagonales que bajan: $2 \cdot 3 \cdot 2 + 1 \cdot 1 \cdot 0 + 0 \cdot 1 \cdot 1 = 12 + 0 + 0 = 12$.

Diagonales que suben: $0 \cdot 3 \cdot 0 + 2 \cdot 1 \cdot 1 + 1 \cdot 1 \cdot 2 = 0 + 2 + 2 = 4$.

Determinante: $12 - 4 = 8$.

**Respuesta: 8 (A).** La C es el resultado de olvidar restar las diagonales que suben.

@ejercicio
id: al-sistemas-e04
nivel: 2
@q
Halla el valor de $k$ para que el sistema $\begin{cases} (k - 1)x + 4y = 8 \\ 3x + 6y = 12 \end{cases}$ tenga infinitas soluciones.
@opts
A) 2
B) 4
C) 3
D) 6
E) 1
@ans C
@idea
Infinitas soluciones: las tres razones de coeficientes son iguales (tarjeta **Clasificación con parámetros**).
@pista
Compara primero $\dfrac{4}{6}$ y $\dfrac{8}{12}$.
@trad
Plantea: $\dfrac{k - 1}{3} = \dfrac{4}{6} = \dfrac{8}{12}$.

Las dos últimas razones valen $\dfrac{2}{3}$, así que $\dfrac{k - 1}{3} = \dfrac{2}{3}$.

Entonces $k - 1 = 2$ y $k = 3$.

**Respuesta: 3 (C).** La A es el error de olvidar el $-1$.
@fast
Compara las dos ecuaciones: de la primera a la segunda, $y$ pasa de 4 a 6 y el término libre de 8 a 12. En los dos casos se multiplica por $1{,}5$. Entonces el coeficiente de $x$ también: $(k - 1) \cdot 1{,}5 = 3$, de donde $k - 1 = 2$ y $k = 3$.

@ejercicio
id: al-sistemas-e05
nivel: 2
@q
Si $A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$ y $B = \begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}$, calcula la suma de todos los elementos de $A \cdot B$.
@opts
A) 4
B) 7
C) 9
D) 6
E) 8
@ans E
@idea
Producto de matrices: cada elemento es una **fila de $A$ por una columna de $B$** (tarjeta **Producto de matrices**).
@trad
Fila 1 de $A$ por columna 1 de $B$: $1 \cdot 2 + 2 \cdot 1 = 4$. Fila 1 por columna 2: $1 \cdot 1 + 2 \cdot 0 = 1$.

Fila 2 por columna 1: $0 \cdot 2 + 3 \cdot 1 = 3$. Fila 2 por columna 2: $0 \cdot 1 + 3 \cdot 0 = 0$.

$AB = \begin{pmatrix} 4 & 1 \\ 3 & 0 \end{pmatrix}$. Suma de elementos: $4 + 1 + 3 + 0 = 8$.

**Respuesta: 8 (E).** La A es solo la traza; $BA$ no se pidió.

@ejercicio
id: al-sistemas-e06
nivel: 2
@q
En una librería de Huancayo, 3 cuadernos y 2 lapiceros cuestan S/ 12, y 5 cuadernos y 2 lapiceros cuestan S/ 16. ¿Cuánto cuestan 4 cuadernos y 5 lapiceros?
@opts
A) S/ 19
B) S/ 23
C) S/ 21
D) S/ 25
E) S/ 27
@ans B
@idea
Problema de contexto: se traduce a un sistema $2 \times 2$ (tarjeta **Problemas de contexto**). Los lapiceros tienen el mismo coeficiente en las dos ecuaciones, lo que invita a restar.
@pista
Resta la primera ecuación de la segunda.
@trad
Sea $c$ el precio de un cuaderno y $l$ el de un lapicero: $3c + 2l = 12$ y $5c + 2l = 16$.

Resta: $2c = 4$, entonces $c = 2$.

En la primera: $6 + 2l = 12$, entonces $l = 3$.

Costo pedido: $4c + 5l = 8 + 15 = 23$ soles.

**Respuesta: S/ 23 (B).**

@ejercicio
id: al-sistemas-e07
nivel: 3
@q
Sea $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ y $f(x) = x^2 - 4x + 3$. Calcula la traza de $f(A)$, donde $f(A) = A^2 - 4A + 3I$.
@opts
A) 0
B) 2
C) $-1$
D) 1
E) 3
@ans D
@idea
Función de una matriz: se reemplaza $x$ por $A$ y el término independiente por $3I$ (tarjetas **Producto de matrices** y **Matrices**). Luego la traza se lee de la diagonal.
@pista
Calcula primero $A^2 = A \cdot A$.
@trad
$A^2 = \begin{pmatrix} 2 \cdot 2 + 1 \cdot 1 & 2 \cdot 1 + 1 \cdot 1 \\ 1 \cdot 2 + 1 \cdot 1 & 1 \cdot 1 + 1 \cdot 1 \end{pmatrix} = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$.

$4A = \begin{pmatrix} 8 & 4 \\ 4 & 4 \end{pmatrix}$ y $3I = \begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix}$.

$f(A) = \begin{pmatrix} 5 - 8 + 3 & 3 - 4 + 0 \\ 3 - 4 + 0 & 2 - 4 + 3 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ -1 & 1 \end{pmatrix}$.

Traza: $0 + 1 = 1$.

**Respuesta: 1 (D).** Quien olvida que el 3 se vuelve $3I$ y suma 3 a todos los elementos se equivoca.
@fast
Solo necesitas la diagonal de $A^2$: $2^2 + 1\cdot 1 = 5$ y $1 \cdot 1 + 1^2 = 2$. Traza de $f(A)$: $\text{tr}(A^2) - 4\,\text{tr}(A) + 3 \cdot 2 = 7 - 4 \cdot 3 + 6 = 1$ (la traza de $3I$ es $3 + 3 = 6$).

@ejercicio
id: al-sistemas-e08
nivel: 3
@q
Sea $A$ una matriz de orden $3 \times 3$ con $\lvert A \rvert = 4$. Calcula $\lvert 3A^t \cdot A \rvert$.
@opts
A) 48
B) 144
C) 432
D) 108
E) 12
@ans C
@idea
Propiedades de determinantes (tarjeta **Determinante $3\times3$ y propiedades**): $\lvert kA \rvert = k^n \lvert A \rvert$ con $n = 3$, $\lvert A^t \rvert = \lvert A \rvert$ y $\lvert AB \rvert = \lvert A \rvert \lvert B \rvert$.
@trad
Sea $M = 3A^t$. Como $A$ es $3 \times 3$: $\lvert 3A^t \rvert = 3^3 \lvert A^t \rvert = 27 \cdot 4 = 108$.

Producto: $\lvert 3A^t \cdot A \rvert = \lvert 3A^t \rvert \cdot \lvert A \rvert = 108 \cdot 4 = 432$.

**Respuesta: 432 (C).** La A sale de usar $3 \cdot 4 \cdot 4$ (olvidando el exponente) y la D de olvidar el segundo factor.
@fast
Cuenta cuántas veces aparece $\lvert A \rvert$: dos (por $A^t$ y por $A$), o sea $4 \cdot 4 = 16$. El 3 pasa elevado al orden de la matriz: $3^3 = 27$. Entonces $27 \cdot 16 = 432$.
