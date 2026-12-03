@ejercicio
id: ar-numeracion-p01
tema: ar-numeracion
nivel: 4
pred: 2027-I
@q
Raúl, Sofía y Tomás aportaron la misma cantidad de soles para abrir una juguería en Huancayo, y entre los tres juntaron 921 soles. Si Raúl aportó $\overline{616}_{(m)}$ soles y Sofía aportó $\overline{n\,(n+2)\,(n-1)}_{(8)}$ soles, halla $m + n$.
@opts
A) 10
B) 11
C) 12
D) 13
E) 9
@ans B
@idea
Cada numeral se **descompone polinómicamente** y se iguala al aporte de cada uno, que es la tercera parte del total. Además, **toda cifra es menor que la base**: la cifra 6 obliga a que $m \ge 7$.
@pista
Cada uno aportó $921 \div 3$ soles. En $\overline{616}_{(m)}$, ¿cuál es la menor base posible?
@trad
Cada socio aportó lo mismo: $921 \div 3 = 307$ soles.

Raúl: descompón en base $m$ e iguala a 307:

$$6m^2 + m + 6 = 307 \;\Rightarrow\; 6m^2 + m - 301 = 0$$

Como aparece la cifra 6, $m \ge 7$. Con $m = 7$: $6(49) + 7 + 6 = 294 + 13 = 307$. Cumple, así que $m = 7$ (para $m \ge 8$ el valor ya pasa de 307).

Sofía: descompón en base 8:

$$64n + 8(n+2) + (n-1) = 73n + 15$$

Iguala: $73n + 15 = 307 \Rightarrow 73n = 292 \Rightarrow n = 4$. Las cifras son 4, 6 y 3, todas menores que 8: es válido.

Por lo tanto, $m + n = 7 + 4 = 11$.

**Respuesta: 11 (B).**
@fast
Cada uno tiene 307. La cifra 6 exige $m \ge 7$: prueba $m = 7$ y sale $294 + 7 + 6 = 307$. Para Sofía, $73n + 15 = 307$ da $n = 4$ (comprueba: $\overline{463}_{(8)} = 256 + 48 + 3 = 307$). Suma: 11.

@ejercicio
id: ar-numeracion-p02
tema: ar-numeracion
nivel: 4
pred: 2027-I
@q
Al corregir el siguiente numeral:

$$\overline{(a-2)\,(2a+1)\,(a+3)\,(2a+4)}_{(a)}\ ;\ a > 5$$

¿cuál es la suma de las cifras del numeral corregido?
@opts
A) 11
B) 13
C) 14
D) 12
E) 10
@ans D
@idea
Una cifra no puede ser mayor o igual que la base. **Corregir** el numeral es escribir cada cifra «grande» como $q \cdot a + r$: se deja $r$ y se **lleva** $q$ a la cifra de la izquierda, de derecha a izquierda, como en una suma. Ojo: el último «llevo» puede crear una cifra nueva.
@pista
$2a + 4 = 2 \cdot a + 4$: se escribe 4 y se lleva 2. Sigue así hasta la primera cifra.
@trad
Cifra de las unidades: $2a + 4 = 2 \cdot a + 4$. Se escribe 4 y se lleva 2.

Siguiente cifra: $(a + 3) + 2 = a + 5 = 1 \cdot a + 5$. Se escribe 5 (válido porque $a > 5$) y se lleva 1.

Siguiente: $(2a + 1) + 1 = 2a + 2 = 2 \cdot a + 2$. Se escribe 2 y se lleva 2.

Primera cifra: $(a - 2) + 2 = a = 1 \cdot a + 0$. Se escribe 0 y se lleva 1, que pasa a ser una cifra nueva a la izquierda.

El numeral corregido es $\overline{10254}_{(a)}$. Suma de cifras: $1 + 0 + 2 + 5 + 4 = 12$.

**Respuesta: 12 (D).**
@fast
Comprueba con un valor de la base, por ejemplo $a = 6$: el numeral vale $4 \cdot 216 + 13 \cdot 36 + 9 \cdot 6 + 16 = 1\,402$, y $1\,402 = \overline{10254}_{(6)}$ porque $1\,296 + 0 + 72 + 30 + 4 = 1\,402$. Suma de cifras: 12. (Quien olvida la cifra nueva de la izquierda obtiene 11.)

@ejercicio
id: ar-numeracion-p03
tema: ar-numeracion
nivel: 4
pred: 2027-I
@q
El mayor número de tres cifras diferentes de la base $k$ se escribe en base 10 como $\overline{3ab}$. Calcula $a + b + k$.
@opts
A) 13
B) 12
C) 14
D) 15
E) 11
@ans A
@idea
En base $k$ la mayor cifra es $k - 1$. El mayor numeral de tres cifras **diferentes** usa las tres cifras más grandes en orden decreciente: $\overline{(k-1)(k-2)(k-3)}_{(k)}$. Se pasa a base 10 por **descomposición polinómica** y se acota con el dato «empieza en 3».
@pista
No es $\overline{(k-1)(k-1)(k-1)}_{(k)}$: las cifras deben ser distintas.
@trad
El mayor numeral de tres cifras diferentes en base $k$ es $\overline{(k-1)(k-2)(k-3)}_{(k)}$. Descompón:

$$(k-1)k^2 + (k-2)k + (k-3) = k^3 - k^2 + k^2 - 2k + k - 3 = k^3 - k - 3$$

Ese valor está entre 300 y 399. Prueba bases: con $k = 6$ resulta $216 - 9 = 207$ (muy poco); con $k = 7$, $343 - 10 = 333$; con $k = 8$, $512 - 11 = 501$ (demasiado). Solo sirve $k = 7$.

Entonces $\overline{3ab} = 333$, de donde $a = 3$ y $b = 3$. Comprueba: $\overline{654}_{(7)} = 294 + 35 + 4 = 333$.

Calcula: $a + b + k = 3 + 3 + 7 = 13$.

**Respuesta: 13 (A).**
@fast
Como $k^3 - k - 3$ debe empezar en 3, $k^3$ está cerca de 340: $k = 7$ ($7^3 = 343$). El número es $343 - 10 = 333$ y $a + b + k = 3 + 3 + 7 = 13$.

@ejercicio
id: ar-numeracion-p04
tema: ar-numeracion
nivel: 4
pred: 2027-I
@q
Si se cumple que

$$\overline{aaa}_{(n)} = \overline{b0bb0bb0b}_{(2)}$$

(0 = cero), calcula $a + b + n$.
@opts
A) 12
B) 13
C) 15
D) 16
E) 14
@ans E
@idea
Para pasar de **base 2 a base 8** se agrupan las cifras de **tres en tres** desde la derecha, porque $8 = 2^3$. En base 2 la única cifra distinta de cero es 1, así que $b = 1$. El resultado tiene tres cifras iguales, igual que $\overline{aaa}_{(n)}$.
@pista
¿Qué cifra puede ser $b$ en base 2? Luego agrupa $\overline{101101101}_{(2)}$ de tres en tres.
@trad
En base 2 las cifras son 0 y 1; como $b \ne 0$, $b = 1$. El numeral es $\overline{101101101}_{(2)}$.

Agrupa de tres en tres desde la derecha: $\overline{101}\ \overline{101}\ \overline{101}$. Cada grupo vale $\overline{101}_{(2)} = 4 + 0 + 1 = 5$, así que el numeral en base 8 es $\overline{555}_{(8)}$.

Compara con $\overline{aaa}_{(n)}$: con $n = 8$ y $a = 5$ se cumple la igualdad.

Comprueba que no hay otra opción: $\overline{555}_{(8)} = 5 \cdot 73 = 365$ y $\overline{aaa}_{(n)} = a(n^2 + n + 1)$. Como $365 = 5 \cdot 73$, el factor $n^2 + n + 1$ solo puede ser 73 (con $n = 8$); 365 no es de la forma $n^2 + n + 1$.

Calcula: $a + b + n = 5 + 1 + 8 = 14$.

**Respuesta: 14 (E).**
@fast
$b = 1$ y $\overline{101\,101\,101}_{(2)} = \overline{555}_{(8)}$: tres cifras iguales en base 8, luego $n = 8$ y $a = 5$. Suma: $5 + 1 + 8 = 14$.

@ejercicio
id: ar-numeracion-p05
tema: ar-numeracion
nivel: 5
pred: 2027-I
@q
Al convertir el número 5 083 a la base $\overline{bc}$ (un numeral de dos cifras del sistema decimal) se obtiene el numeral $\overline{2ab0}$. Calcula $a + b + c$.
@opts
A) 7
B) 9
C) 8
D) 10
E) 6
@ans C
@idea
Si un número escrito en base $B$ **termina en cero**, es múltiplo de $B$. Si tiene **cuatro cifras y empieza en 2**, está entre $2B^3$ y $3B^3$. Con esas dos condiciones se encuentra la base $B = \overline{bc}$ y luego se hace el cambio de base por **divisiones sucesivas**.
@pista
Acota la base: $2B^3 \le 5\,083 < 3B^3$. ¿Qué valores de $B$ quedan? ¿Cuál de ellos divide a 5 083?
@trad
Sea $B = \overline{bc}$ la base. El numeral $\overline{2ab0}_{(B)}$ empieza en 2 y tiene cuatro cifras, así que $2B^3 \le 5\,083 < 3B^3$, es decir $1\,694 < B^3 \le 2\,541$.

Como $11^3 = 1\,331$, $12^3 = 1\,728$, $13^3 = 2\,197$ y $14^3 = 2\,744$, la base solo puede ser 12 o 13.

La última cifra es 0, así que $B$ divide a 5 083. Como 5 083 es impar, no es múltiplo de 12; en cambio $5\,083 = 13 \times 391$. Entonces $B = 13$, es decir $b = 1$ y $c = 3$.

Convierte por divisiones sucesivas: $5\,083 = 13 \cdot 391 + 0$; $391 = 13 \cdot 30 + 1$; $30 = 13 \cdot 2 + 4$. Leyendo desde el último cociente: $5\,083 = \overline{2410}_{(13)}$.

Compara con $\overline{2ab0}$: $a = 4$ y $b = 1$ (coincide con la cifra $b$ de la base, como debía).

Calcula: $a + b + c = 4 + 1 + 3 = 8$.

**Respuesta: 8 (C).**
@fast
Una base de dos cifras con $B^3$ entre 1 694 y 2 541 solo puede ser 12 o 13; como 5 083 es impar, $B = 13$. Entonces $5\,083 - 2 \cdot 2\,197 - 13 = 676 = 4 \cdot 169$, así que $a = 4$, $b = 1$, $c = 3$ y la suma es 8.

@ejercicio
id: ar-numeracion-p06
tema: ar-numeracion
nivel: 3
pred: 2027-I
@q
Si $\overline{abcabc}_{(5)} = 9\,198$, calcula $a \times b \times c$.
@opts
A) 18
B) 30
C) 24
D) 12
E) 36
@ans C
@idea
Un numeral que **repite un bloque** se factoriza: $\overline{abcabc}_{(5)} = \overline{abc}_{(5)} \cdot 5^3 + \overline{abc}_{(5)} = 126 \cdot \overline{abc}_{(5)}$. Así se obtiene $\overline{abc}_{(5)}$ en base 10 y luego se lo pasa a base 5.
@pista
El bloque $\overline{abc}$ de la izquierda está «corrido» tres lugares: vale $\overline{abc}_{(5)} \cdot 5^3$.
@trad
Separa los dos bloques:

$$\overline{abcabc}_{(5)} = \overline{abc}_{(5)} \cdot 5^3 + \overline{abc}_{(5)} = \overline{abc}_{(5)} \cdot 126$$

Iguala: $126 \cdot \overline{abc}_{(5)} = 9\,198$, así que $\overline{abc}_{(5)} = 9\,198 \div 126 = 73$.

Pasa 73 a base 5 por divisiones sucesivas: $73 = 5 \cdot 14 + 3$ y $14 = 5 \cdot 2 + 4$. Entonces $73 = \overline{243}_{(5)}$.

Así, $a = 2$, $b = 4$, $c = 3$ y $a \times b \times c = 24$.

**Respuesta: 24 (C).**
@fast
$5^3 + 1 = 126$ y $9\,198 \div 126 = 73 = \overline{243}_{(5)}$. Producto: $2 \cdot 4 \cdot 3 = 24$.
