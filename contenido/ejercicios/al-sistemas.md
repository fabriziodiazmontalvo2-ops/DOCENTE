@ejercicio
id: al-sistemas-r01
tema: al-sistemas
nivel: 3
@q
Sea $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Calcula la suma de todos los elementos de $A^{10}$.
@opts
A) 12
B) 20
C) 21
D) 22
E) 24
@ans D
@idea
Tarjeta «Producto de matrices»: elevar una matriz a una potencia grande es multiplicarla por sí misma muchas veces, pero $A$ es triangular con unos en la diagonal, y al calcular $A^{2}$ y $A^{3}$ aparece un patrón que se generaliza.
@pista
Calcula $A^{2}$ y $A^{3}$ y mira cómo cambia el elemento de la esquina superior derecha.
@trad
$A^{2} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$.

$A^{3} = A^{2}A = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$.

Patrón: $A^{n} = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$ (cada multiplicación por $A$ suma 2 al elemento superior derecho).

Entonces $A^{10} = \begin{pmatrix} 1 & 20 \\ 0 & 1 \end{pmatrix}$ y la suma de sus elementos es $1 + 20 + 0 + 1 = 22$.

**Respuesta: 22 (D).**
@fast
Basta el patrón: la diagonal se queda en 1 y la esquina superior derecha vale $2n = 20$. Suma: $1 + 20 + 1 = 22$. **Respuesta: 22 (D).**

@ejercicio
id: al-sistemas-r02
tema: al-sistemas
nivel: 5
@q
Se tiene el sistema
$$\begin{cases} kx + 4y = 2 \\ 9x + ky = 3 \end{cases}$$
Sea $a$ el valor de $k$ para el cual el sistema tiene infinitas soluciones y $b$ el valor de $k$ para el cual no tiene solución. Calcula $a - b$.
@opts
A) 0
B) 6
C) -12
D) 36
E) 12
@ans E
@idea
Tarjetas «Determinante $2 \times 2$ y regla de Cramer» y «Clasificación de un sistema con parámetros»: un sistema $2 \times 2$ no tiene solución única cuando el determinante de los coeficientes es cero; entonces hay que comparar las razones $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2}$ con $\dfrac{c_1}{c_2}$ para separar infinitas soluciones de ninguna.
@pista
Iguala a cero el determinante $\begin{vmatrix} k & 4 \\ 9 & k \end{vmatrix}$ y luego prueba cada valor de $k$ en el sistema.
@trad
Determinante: $k\cdot k - 4\cdot 9 = k^{2} - 36 = 0$, luego $k = 6$ o $k = -6$. Para cualquier otro $k$ hay solución única.

Caso $k = 6$: $6x + 4y = 2$ y $9x + 6y = 3$. Las razones son $\dfrac{6}{9} = \dfrac{4}{6} = \dfrac{2}{3}$ y $\dfrac{2}{3}$ de los términos independientes: coinciden. La segunda ecuación es $\tfrac{3}{2}$ de la primera, así que hay infinitas soluciones: $a = 6$.

Caso $k = -6$: $-6x + 4y = 2$ y $9x - 6y = 3$. Las razones de coeficientes son $\dfrac{-6}{9} = \dfrac{4}{-6} = -\dfrac{2}{3}$, pero $\dfrac{2}{3}$ en los términos independientes: no coinciden. Multiplicando la primera por $-\tfrac{3}{2}$ se obtiene $9x - 6y = -3$, que contradice $9x - 6y = 3$. No hay solución: $b = -6$.

$a - b = 6 - (-6) = 12$.

**Respuesta: 12 (E).**
@fast
Los dos valores críticos son $k = \pm 6$. Para decidir cuál es cuál, mira el signo: con $k = 6$ las razones son todas $+\tfrac{2}{3}$ (infinitas), con $k = -6$ las razones de coeficientes son $-\tfrac{2}{3}$ y la de términos independientes $+\tfrac{2}{3}$ (ninguna). $a - b = 12$; el distractor $-12$ resulta de intercambiar los papeles. **Respuesta: 12 (E).**

@ejercicio
id: al-sistemas-r03
tema: al-sistemas
nivel: 6
@q
Sea $A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. Calcula la suma de todos los elementos de $A^{10}$.
@opts
A) 144
B) 233
C) 377
D) 89
E) 610
@ans B
@idea
Tarjeta «Producto de matrices»: $A^{2}$, $A^{4}$ y $A^{8}$ se obtienen elevando al cuadrado cada vez, sin multiplicar diez veces; al hacerlo se ve que los elementos son números de Fibonacci, lo que da un segundo camino de comprobación.
@pista
Calcula $A^{2}$, luego $A^{4} = (A^{2})^{2}$ y $A^{8} = (A^{4})^{2}$; después $A^{10} = A^{8}A^{2}$.
@trad
$A^{2} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$.

$A^{4} = (A^{2})^{2} = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$.

$A^{8} = (A^{4})^{2} = \begin{pmatrix} 34 & 21 \\ 21 & 13 \end{pmatrix}$.

$A^{10} = A^{8}A^{2} = \begin{pmatrix} 34\cdot 2 + 21 & 34 + 21 \\ 21\cdot 2 + 13 & 21 + 13 \end{pmatrix} = \begin{pmatrix} 89 & 55 \\ 55 & 34 \end{pmatrix}$.

Suma de elementos: $89 + 55 + 55 + 34 = 233$.

**Respuesta: 233 (B).**
@fast
Segundo camino: $A^{n} = \begin{pmatrix} F_{n+1} & F_{n} \\ F_{n} & F_{n-1} \end{pmatrix}$ con $F$ la sucesión de Fibonacci ($1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89$). Para $n = 10$: $F_{11} = 89$, $F_{10} = 55$, $F_{9} = 34$, y la suma es $89 + 2\cdot 55 + 34 = 233$. **Respuesta: 233 (B).**

@ejercicio
id: al-sistemas-r04
tema: al-sistemas
nivel: 6
@q
Se sabe que
$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = 5$$
Calcula el determinante de la matriz
$$2\begin{pmatrix} a + 2d & b + 2e & c + 2f \\ g & h & i \\ 3d & 3e & 3f \end{pmatrix}$$
@opts
A) -120
B) -60
C) -15
D) 120
E) -30
@ans A
@idea
Tarjeta «Determinante $3 \times 3$ (Sarrus) y propiedades»: no se calcula con Sarrus (no hay valores), sino con las propiedades: sumar a una fila un múltiplo de otra no cambia el determinante, un factor común de una fila sale multiplicando, intercambiar dos filas cambia el signo y multiplicar toda la matriz $3 \times 3$ por 2 multiplica el determinante por $2^{3}$.
@pista
Trabaja en este orden: quita $2\times$(fila 3 dividida entre 3) a la fila 1, saca el 3 de la fila 3, ordena las filas como en el dato y recién al final aplica el 2 exterior.
@trad
Sea $M$ la matriz de adentro (sin el 2 exterior).

En la fila 1 resta $\tfrac{2}{3}$ de la fila 3 (que es $3d, 3e, 3f$): queda $(a, b, c)$. Esta operación no cambia el determinante.

Entonces $|M| = \begin{vmatrix} a & b & c \\ g & h & i \\ 3d & 3e & 3f \end{vmatrix}$. Saca el 3 de la fila 3: $|M| = 3\begin{vmatrix} a & b & c \\ g & h & i \\ d & e & f \end{vmatrix}$.

Intercambia las filas 2 y 3 para volver al orden del dato: eso cambia el signo. $|M| = 3\cdot(-5) = -15$.

Multiplicar toda una matriz de orden 3 por 2 multiplica el determinante por $2^{3} = 8$: $|2M| = 8\cdot(-15) = -120$.

**Respuesta: -120 (A).**
@fast
Cuenta los efectos: el $3$ de la fila 3 da factor $3$; el intercambio de filas da factor $-1$; el $2$ exterior en las tres filas da factor $2^{3} = 8$; sumar filas no cuenta. Total: $5\cdot 3\cdot(-1)\cdot 8 = -120$. Los distractores $-30$ y $-15$ salen de aplicar el $2$ exterior una sola vez o de olvidarlo, y $-60$ de usar $2^{2}$. **Respuesta: -120 (A).**
