@ejercicio
id: ar-cuatro-op-p01
tema: ar-cuatro-op
nivel: 4
pred: 2027-I
@q
Halla un número de la forma $\overline{abc}$ que, multiplicado por 67, dé como producto un número que termina en $\overline{bc1}$. Da como respuesta $a + b + c$.
@opts
A) 12
B) 14
C) 11
D) 13
E) 15
@ans D
@idea
Es un problema de **cifras terminales**: solo importan las últimas cifras del producto. Se escribe $67 = 60 + 7$ y se reconstruye el producto de derecha a izquierda, exigiendo que sus últimas cifras sean $1$, $c$ y $b$, sin olvidar lo que se **lleva** en cada paso.
@pista
Empieza por las unidades: $7 \cdot c$ debe terminar en 1.
@trad
Las tres últimas cifras del producto, de derecha a izquierda, son $1$, $c$ y $b$. Al multiplicar por $67 = 60 + 7$, cada cifra del producto sale de $7 \times (\text{cifra}) + 6 \times (\text{cifra de la derecha}) + \text{lo que se lleva}$.

Unidades: $7c$ termina en 1, entonces $c = 3$ ($7 \cdot 3 = 21$: se escribe 1 y se lleva 2).

Decenas: $7b + 6c + 2 = 7b + 20$ debe terminar en $c = 3$, o sea $7b$ termina en 3, luego $b = 9$ ($63 + 20 = 83$: se escribe 3 y se lleva 8).

Centenas: $7a + 6b + 8 = 7a + 62$ debe terminar en $b = 9$, o sea $7a$ termina en 7, luego $a = 1$ ($7 + 62 = 69$: se escribe 9).

El número es $\overline{abc} = 193$. Comprueba: $193 \times 67 = 12\,931$, que termina en $931 = \overline{bc1}$.

Piden $a + b + c = 1 + 9 + 3 = 13$.

**Respuesta: 13 (D).**
@fast
Solo la tabla del 7 decide cada cifra: $7c \to 1$ da $c = 3$; luego $7b + 20 \to 3$ da $b = 9$; luego $7a + 62 \to 9$ da $a = 1$. Suma: 13.

@ejercicio
id: ar-cuatro-op-p02
tema: ar-cuatro-op
nivel: 3
pred: 2027-I
@q
En una bodega de Huancayo, una caja de yogur cuesta $\overline{mn}$ soles y una caja de leche cuesta $\overline{nm}$ soles. Por las dos cajas se pagan 154 soles, y la de yogur cuesta 18 soles más que la de leche. Calcula $m^2 + n^2$.
@opts
A) 196
B) 48
C) 116
D) 52
E) 100
@ans E
@idea
Al **descomponer** un numeral de dos cifras y su invertido: $\overline{mn} + \overline{nm} = 11(m + n)$ y $\overline{mn} - \overline{nm} = 9(m - n)$. La suma da $m + n$ y la diferencia da $m - n$.
@pista
Escribe $\overline{mn} = 10m + n$ y $\overline{nm} = 10n + m$, y suma y resta.
@trad
Plantea la suma: $\overline{mn} + \overline{nm} = (10m + n) + (10n + m) = 11(m + n) = 154$, luego $m + n = 14$.

Plantea la diferencia: $\overline{mn} - \overline{nm} = (10m + n) - (10n + m) = 9(m - n) = 18$, luego $m - n = 2$.

Resuelve el sistema: $m = \dfrac{14 + 2}{2} = 8$ y $n = \dfrac{14 - 2}{2} = 6$. Los precios son 86 y 68 soles (suman 154 y difieren en 18).

Calcula: $m^2 + n^2 = 64 + 36 = 100$.

**Respuesta: 100 (E).**
@fast
$154 \div 11 = 14$ y $18 \div 9 = 2$: las cifras son 8 y 6. Entonces $m^2 + n^2 = (m+n)^2 - 2mn = 196 - 96 = 100$.

@ejercicio
id: ar-cuatro-op-p03
tema: ar-cuatro-op
nivel: 5
pred: 2027-I
@q
Al extraer la raíz cuadrada de un número de cuatro cifras que empieza en 6 se obtiene una raíz de dos cifras. En el procedimiento (cada asterisco representa una cifra):

- El primer número que se resta es de la forma $\ast 9$.
- El segundo número que se resta es de la forma $11\ast 4$.
- El residuo es 47.

Halla la suma de las cifras del radicando.
@opts
A) 18
B) 11
C) 13
D) 15
E) 9
@ans B
@idea
Se reconstruye la raíz con el **algoritmo de la raíz cuadrada**: el primer sustraendo es el cuadrado de la primera cifra $x$, y el segundo es $(20x + y) \cdot y$, donde $y$ es la segunda cifra. Al final, **radicando = raíz² + residuo**.
@pista
¿Qué cuadrado de una cifra tiene dos cifras y termina en 9? Luego, ¿qué cifra $y$ hace que $y \cdot y$ termine en 4?
@trad
Sea la raíz $\overline{xy}$. El primer sustraendo es $x^2$, de dos cifras y terminado en 9. Los cuadrados que terminan en 9 son $9$ ($3^2$) y $49$ ($7^2$); el único de dos cifras es 49, así que $x = 7$.

El segundo sustraendo es $(20 \cdot 7 + y) \cdot y = (140 + y) \cdot y$ y termina en 4, por lo que $y^2$ termina en 4: $y = 2$ o $y = 8$.

Con $y = 2$: $142 \cdot 2 = 284$ (no es de la forma $11\ast4$). Con $y = 8$: $148 \cdot 8 = 1\,184$ (sí). Entonces $y = 8$ y la raíz es 78.

El radicando es raíz al cuadrado más residuo:

$$78^2 + 47 = 6\,084 + 47 = 6\,131$$

Empieza en 6, como dice el enunciado. Suma de sus cifras: $6 + 1 + 3 + 1 = 11$.

**Respuesta: 11 (B).**
@fast
$\ast9$ de dos cifras solo puede ser $49$: $x = 7$. Para que $(140 + y)y$ termine en 4 y empiece en 11, $y = 8$ ($148 \cdot 8 = 1\,184$). Radicando: $78^2 + 47 = 6\,131$, suma 11. (Si olvidas el residuo, obtienes $6\,084$ y sumas 18.)

@ejercicio
id: ar-cuatro-op-p04
tema: ar-cuatro-op
nivel: 4
pred: 2027-I
@q
Al multiplicar el número $\overline{abc}$ por 999 se obtiene un número que termina en 327. Calcula $a + b + c$.
@opts
A) 12
B) 15
C) 16
D) 17
E) 14
@ans C
@idea
Multiplicar por 999 es multiplicar por $1\,000 - 1$: $\overline{abc} \times 999 = \overline{abc} \times 1\,000 - \overline{abc}$. Las tres últimas cifras de esa resta son el **complemento aritmético** de $\overline{abc}$, es decir, $1\,000 - \overline{abc}$.
@pista
$\overline{abc} \times 999 = \overline{abc000} - \overline{abc}$. ¿Qué queda en las tres últimas cifras?
@trad
Escribe el producto como una resta: $\overline{abc} \times 999 = \overline{abc} \times 1\,000 - \overline{abc}$.

El número $\overline{abc} \times 1\,000$ termina en 000. Al restarle $\overline{abc}$, las tres últimas cifras quedan como $1\,000 - \overline{abc}$ (y se «presta» 1 a las cifras de la izquierda).

Iguala con el dato: $1\,000 - \overline{abc} = 327$, así que $\overline{abc} = 673$.

Comprueba: $673 \times 999 = 673\,000 - 673 = 672\,327$, que termina en 327.

Piden $a + b + c = 6 + 7 + 3 = 16$.

**Respuesta: 16 (C).**
@fast
Las tres últimas cifras de $\overline{abc} \times 999$ son el complemento aritmético de $\overline{abc}$: $CA(\overline{abc}) = 327$, luego $\overline{abc} = CA(327) = 673$ y la suma de cifras es 16. (Para el CA de 327, la cifra de las unidades se resta de 10 y las demás de 9: $9 - 3 = 6$, $9 - 2 = 7$, $10 - 7 = 3$.)
