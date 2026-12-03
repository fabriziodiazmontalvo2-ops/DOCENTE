@ejercicio
id: al-sistemas-p01
tema: al-sistemas
nivel: 4
pred: 2027-I
@q
Las matrices $X$ e $Y$ cumplen:

$$2X + Y = \begin{pmatrix} 4 & 3 \\ 1 & 1 \end{pmatrix};\qquad X - 2Y = \begin{pmatrix} -3 & 4 \\ -2 & -7 \end{pmatrix}$$

Determina el determinante de la matriz $X \cdot Y$.
@opts
A) 7
B) $-1$
C) 1
D) $-7$
E) 6
@ans D
@idea
Es un **sistema de ecuaciones con matrices**: se resuelve igual que un sistema $2\times 2$ común, por **reducción**. Multiplicar la primera ecuación por 2 y sumarle la segunda elimina $Y$. Después se multiplica $X\cdot Y$ y se calcula su determinante.
@pista
Multiplica la primera ecuación por 2 y súmale la segunda: desaparece $Y$.
@trad
Multiplica la primera ecuación por 2 y suma la segunda (se elimina $Y$):

$$5X = \begin{pmatrix} 8 & 6 \\ 2 & 2 \end{pmatrix} + \begin{pmatrix} -3 & 4 \\ -2 & -7 \end{pmatrix} = \begin{pmatrix} 5 & 10 \\ 0 & -5 \end{pmatrix} \;\Rightarrow\; X = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$$

Despeja $Y$ de la primera ecuación:

$$Y = \begin{pmatrix} 4 & 3 \\ 1 & 1 \end{pmatrix} - 2X = \begin{pmatrix} 4 - 2 & 3 - 4 \\ 1 - 0 & 1 + 2 \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ 1 & 3 \end{pmatrix}$$

Multiplica (fila por columna):

$$X\cdot Y = \begin{pmatrix} 1\cdot 2 + 2\cdot 1 & 1(-1) + 2\cdot 3 \\ 0\cdot 2 + (-1)\cdot 1 & 0(-1) + (-1)\cdot 3 \end{pmatrix} = \begin{pmatrix} 4 & 5 \\ -1 & -3 \end{pmatrix}$$

Su determinante:

$$|X\cdot Y| = 4(-3) - 5(-1) = -12 + 5 = -7$$

**Respuesta: $-7$ (D).**
@fast
No hace falta multiplicar: el determinante de un producto es el producto de los determinantes. $|X| = 1(-1) - 2\cdot 0 = -1$ y $|Y| = 2\cdot 3 - (-1)\cdot 1 = 7$, luego $|XY| = (-1)(7) = -7$. Quien pierde el signo de $|X|$ marca 7.

@ejercicio
id: al-sistemas-p02
tema: al-sistemas
nivel: 3
pred: 2027-I
@q
Dadas las matrices

$$A = \begin{pmatrix} a & 3 \\ b & 2 \end{pmatrix};\qquad B = \begin{pmatrix} 1 & a + b \\ 4 & c \end{pmatrix}$$

se cumple que $2A - B^{T} = \begin{pmatrix} 5 & 2 \\ -1 & 1 \end{pmatrix}$, donde $B^{T}$ es la transpuesta de $B$. Determina el valor de $a + b + c$.
@opts
A) 8
B) 7
C) 9
D) 6
E) 10
@ans A
@idea
Dos matrices son **iguales** cuando sus elementos de la misma posición (fila y columna) son iguales. Antes hay que **transponer** $B$ (las filas pasan a ser columnas) y operar $2A - B^{T}$; luego se iguala elemento a elemento.
@pista
Al transponer, el elemento $a + b$ pasa de la fila 1, columna 2, a la fila 2, columna 1.
@trad
Transpón $B$ (filas ↔ columnas):

$$B^{T} = \begin{pmatrix} 1 & 4 \\ a + b & c \end{pmatrix}$$

Opera:

$$2A - B^{T} = \begin{pmatrix} 2a - 1 & 6 - 4 \\ 2b - (a + b) & 4 - c \end{pmatrix} = \begin{pmatrix} 2a - 1 & 2 \\ b - a & 4 - c \end{pmatrix}$$

Iguala elemento a elemento con $\begin{pmatrix} 5 & 2 \\ -1 & 1 \end{pmatrix}$:

$$2a - 1 = 5 \Rightarrow a = 3;\qquad b - a = -1 \Rightarrow b = 2;\qquad 4 - c = 1 \Rightarrow c = 3$$

(El elemento de la fila 1, columna 2 da $2 = 2$: se cumple.)

$$a + b + c = 3 + 2 + 3 = 8$$

**Respuesta: 8 (A).**

@ejercicio
id: al-sistemas-p03
tema: al-sistemas
nivel: 4
pred: 2027-I
@q
Sean las matrices triangulares superiores

$$A = \begin{pmatrix} 2 & 5 & -1 \\ 0 & 1 & 3 \\ 0 & 0 & 4 \end{pmatrix};\qquad B = \begin{pmatrix} 3 & 0 & 2 \\ 0 & 2 & -7 \\ 0 & 0 & 1 \end{pmatrix}$$

Determina la traza de la matriz $12\,(A\cdot B)^{-1}$.
@opts
A) 21
B) 43
C) 1
D) 22
E) 11
@ans E
@idea
El producto de dos matrices **triangulares superiores** es triangular superior, y su diagonal es el **producto de las diagonales**. La inversa de una matriz triangular también es triangular y su diagonal está formada por los **inversos** de la diagonal original. La traza solo usa la diagonal.
@pista
No multipliques las matrices completas: solo te interesa la diagonal de $A\cdot B$.
@trad
Como $A$ y $B$ son triangulares superiores, $A\cdot B$ también lo es, y cada elemento de su diagonal es el producto de los elementos diagonales correspondientes:

$$2\cdot 3 = 6,\qquad 1\cdot 2 = 2,\qquad 4\cdot 1 = 4$$

(En efecto, $A\cdot B = \begin{pmatrix} 6 & 10 & -32 \\ 0 & 2 & -4 \\ 0 & 0 & 4 \end{pmatrix}$.)

La inversa de una matriz triangular tiene en su diagonal los inversos de la diagonal original. La diagonal de $(AB)^{-1}$ es $\dfrac16,\ \dfrac12,\ \dfrac14$.

La traza es la suma de la diagonal:

$$\operatorname{tr}\left[12\,(AB)^{-1}\right] = 12\left(\frac16 + \frac12 + \frac14\right) = 2 + 6 + 3 = 11$$

**Respuesta: 11 (E).**
@fast
Diagonal de $AB$: $(6;\ 2;\ 4)$. Traza pedida: $\dfrac{12}{6} + \dfrac{12}{2} + \dfrac{12}{4} = 11$. Ojo: $(AB)^{-1}$ no es $A^{-1} + B^{-1}$; sumar las trazas de $12A^{-1}$ (21) y $12B^{-1}$ (22) lleva al distractor 43.

@ejercicio
id: al-sistemas-p04
tema: al-sistemas
nivel: 5
pred: 2027-I
@q
En el sistema de ecuaciones:

$$\begin{cases} x + y + z = 1 \\ x + 2y + 3z = 2 \\ 2x + 3y + kz = m \end{cases}$$

determina el valor de verdad de las siguientes proposiciones:

I. Si $k = 4$ y $m = 3$, el sistema tiene infinitas soluciones.

II. Si $k = 4$ y $m = 1$, el sistema tiene solución única.

III. Si $k = 6$ y $m = 5$, la solución cumple $x\cdot y\cdot z = -1$.
@opts
A) VVF
B) VFV
C) FFV
D) VVV
E) FVF
@ans B
@idea
Se **eliminan variables** hasta llegar a una ecuación con una sola incógnita: $(k - 4)z = m - 3$. Si el coeficiente de $z$ no es cero, hay **solución única**; si es cero, el sistema tiene **infinitas soluciones** ($0 = 0$) o es **incompatible** ($0 =$ número distinto de cero).
@pista
Resta la primera ecuación a la segunda, y el doble de la primera a la tercera.
@trad
Segunda menos primera: $y + 2z = 1$. Tercera menos el doble de la primera: $y + (k - 2)z = m - 2$.

Resta estas dos ecuaciones:

$$(k - 4)\,z = m - 3$$

**I.** Con $k = 4$ y $m = 3$ queda $0\cdot z = 0$, que se cumple para todo $z$: hay infinitas soluciones. **Verdadera.**

**II.** Con $k = 4$ y $m = 1$ queda $0\cdot z = -2$, que es imposible: el sistema es incompatible (no tiene solución). **Falsa.**

**III.** Con $k = 6$ y $m = 5$: $2z = 2$, así que $z = 1$. De $y + 2z = 1$ sale $y = -1$, y de la primera ecuación $x = 1 - y - z = 1$. Entonces $x\cdot y\cdot z = (1)(-1)(1) = -1$. **Verdadera.**

**Respuesta: VFV (B).**
@fast
El determinante de los coeficientes es $\begin{vmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 2 & 3 & k \end{vmatrix} = k - 4$: con $k = 4$ nunca hay solución única, así que II es falsa y quedan B o C. Con $k = 4$ y $m = 3$, la tercera ecuación $2x + 3y + 4z = 3$ es la suma de las dos primeras: sobra, y hay infinitas soluciones. I es verdadera: B.

@ejercicio
id: al-sistemas-p05
tema: al-sistemas
nivel: 4
pred: 2027-I
@q
Dadas las matrices

$$A = \begin{pmatrix} 2 & -1 & 3 \\ 1 & 4 & 0 \end{pmatrix};\qquad B = \begin{pmatrix} 1 & 2 \\ 3 & -1 \\ 2 & 5 \end{pmatrix}$$

si $C = B\cdot A + 2I$, donde $I$ es la matriz identidad, determina la traza de $C$.
@opts
A) 7
B) 3
C) 9
D) 5
E) 11
@ans C
@idea
$B$ es de orden $3\times 2$ y $A$ de orden $2\times 3$, así que $B\cdot A$ es de orden $3\times 3$ y la identidad que se le suma también es de **orden 3**. La **traza** es la suma de la diagonal: solo se calculan los elementos diagonales de $B\cdot A$ (fila $i$ de $B$ por columna $i$ de $A$).
@pista
El elemento de la fila $i$, columna $i$ de $B\cdot A$ es la fila $i$ de $B$ por la columna $i$ de $A$.
@trad
Orden del producto: $(3\times 2)\cdot(2\times 3) = 3\times 3$. Por eso $I$ es la identidad de orden 3.

Diagonal de $B\cdot A$ (fila $i$ de $B$ por columna $i$ de $A$):

$$c_{11} = 1\cdot 2 + 2\cdot 1 = 4,\qquad c_{22} = 3(-1) + (-1)\cdot 4 = -7,\qquad c_{33} = 2\cdot 3 + 5\cdot 0 = 6$$

Así $\operatorname{tr}(BA) = 4 - 7 + 6 = 3$.

La identidad de orden 3 tiene traza 3, luego $\operatorname{tr}(2I) = 6$. Como la traza de una suma es la suma de las trazas:

$$\operatorname{tr}(C) = 3 + 6 = 9$$

**Respuesta: 9 (C).**
@fast
La traza no cambia al invertir el orden del producto: $\operatorname{tr}(BA) = \operatorname{tr}(AB)$, y $AB$ es solo $2\times 2$. Su diagonal: $2\cdot 1 + (-1)\cdot 3 + 3\cdot 2 = 5$ y $1\cdot 2 + 4(-1) + 0\cdot 5 = -2$; traza 3. Suma $\operatorname{tr}(2I_3) = 6$: total 9. Con la identidad de orden 2 saldría el distractor 7.

@ejercicio
id: al-sistemas-p06
tema: al-sistemas
nivel: 4
pred: 2027-I
@q
Calcula el determinante de la matriz:

$$M = \begin{pmatrix} 3 & 1 & 1 & 1 \\ 1 & 3 & 1 & 1 \\ 1 & 1 & 3 & 1 \\ 1 & 1 & 1 & 3 \end{pmatrix}$$
@opts
A) 81
B) 16
C) 24
D) 96
E) 48
@ans E
@idea
Un determinante **no cambia** si a una columna se le suman las demás. Como cada fila suma 6, al sumar todas las columnas a la primera aparece una columna de seises: se **factoriza el 6** y, restando filas, la matriz queda **triangular** (su determinante es el producto de la diagonal).
@pista
Suma las columnas 2, 3 y 4 a la columna 1.
@trad
Suma las columnas 2, 3 y 4 a la primera (el determinante no cambia) y factoriza el 6 de esa columna:

$$|M| = \begin{vmatrix} 6 & 1 & 1 & 1 \\ 6 & 3 & 1 & 1 \\ 6 & 1 & 3 & 1 \\ 6 & 1 & 1 & 3 \end{vmatrix} = 6\begin{vmatrix} 1 & 1 & 1 & 1 \\ 1 & 3 & 1 & 1 \\ 1 & 1 & 3 & 1 \\ 1 & 1 & 1 & 3 \end{vmatrix}$$

Resta la fila 1 a cada una de las otras filas (tampoco cambia el determinante):

$$|M| = 6\begin{vmatrix} 1 & 1 & 1 & 1 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2 \end{vmatrix}$$

La matriz es triangular: su determinante es el producto de la diagonal, $1\cdot 2\cdot 2\cdot 2 = 8$.

$$|M| = 6\cdot 8 = 48$$

**Respuesta: 48 (E).**
@fast
En una matriz de orden $n$ con $a$ en la diagonal y $b$ en todo lo demás: $|M| = (a - b)^{n-1}\,\big[a + (n-1)\,b\big]$. Aquí $(3 - 1)^{3}(3 + 3) = 8\cdot 6 = 48$. El error típico es multiplicar solo la diagonal: $3^{4} = 81$.
