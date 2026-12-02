@ejercicio
id: ar-primos-mcd-r01
tema: ar-primos-mcd
nivel: 3
@q
¿Cuántos divisores pares tiene el número 1 800?
@opts
A) 9
B) 18
C) 24
D) 27
E) 36
@ans D
@idea
Se aplica **Descomposición canónica** y **Cantidad y suma de divisores**. Un divisor es par si lleva al menos un factor 2, así que el exponente del 2 se elige desde 1 y no desde 0.
@pista
Descompón $1\,800$ en factores primos.
@trad
$1\,800 = 2^3 \cdot 3^2 \cdot 5^2$.

Un divisor par es $2^x \cdot 3^y \cdot 5^z$ con $x \in \{1, 2, 3\}$ (3 opciones), $y \in \{0, 1, 2\}$ (3 opciones) y $z \in \{0, 1, 2\}$ (3 opciones).

Cantidad: $3 \cdot 3 \cdot 3 = 27$.

Comprobación: total de divisores $4 \cdot 3 \cdot 3 = 36$; impares $3 \cdot 3 = 9$; pares $36 - 9 = 27$ ✓.

**Respuesta: 27 (D).**
@fast
Pares $=$ total $-$ impares $= (3+1)(2+1)(2+1) - (2+1)(2+1) = 36 - 9 = 27$.

@ejercicio
id: ar-primos-mcd-r02
tema: ar-primos-mcd
nivel: 5
@q
El MCD de dos números es 12, su MCM es 840 y su suma es 204. ¿Cuál es la diferencia positiva entre los números?
@opts
A) 36
B) 48
C) 72
D) 108
E) 120
@ans A
@idea
Se aplica **Propiedades de MCD y MCM**: los números son $12p$ y $12q$ con $p$ y $q$ primos entre sí, y $\text{MCM} = 12pq$. Con la suma se determinan $p$ y $q$.
@pista
Divide el MCM entre el MCD para obtener $p \cdot q$.
@trad
$12pq = 840$, así que $pq = 70$ con $p$ y $q$ coprimos.

Suma: $12(p + q) = 204$, así que $p + q = 17$.

Dos números con producto 70 y suma 17: $7$ y $10$ (y $\text{MCD}(7,10) = 1$ ✓).

Los números son $12 \cdot 7 = 84$ y $12 \cdot 10 = 120$.

Diferencia: $120 - 84 = 36$.

Comprobación: $\text{MCD}(84, 120) = 12$ y $\text{MCM}(84, 120) = 840$ ✓.

**Respuesta: 36 (A).**
@fast
Divide todo entre el MCD: $pq = 70$, $p + q = 17$. Busca factores de 70 que sumen 17: $7 \cdot 10$. La diferencia es $12(10 - 7) = 36$.

@ejercicio
id: ar-primos-mcd-r03
tema: ar-primos-mcd
nivel: 6
@q
Sea $N = 2^a \cdot 3^b$. Se sabe que $\dfrac{N}{2}$ tiene 6 divisores menos que $N$ y que $\dfrac{N}{3}$ tiene 8 divisores menos que $N$. ¿Cuántos divisores de $N$ son cuadrados perfectos?
@opts
A) 8
B) 10
C) 12
D) 15
E) 24
@ans C
@idea
Se combinan **Cantidad y suma de divisores** y **Descomposición canónica**: $N$ tiene $(a+1)(b+1)$ divisores; dividir entre 2 baja $a$ en 1, y dividir entre 3 baja $b$ en 1. Un divisor es cuadrado perfecto si todos sus exponentes son pares.
@pista
$N/2 = 2^{a-1} \cdot 3^b$ tiene $a(b+1)$ divisores.
@trad
$(a+1)(b+1) - a(b+1) = b + 1 = 6$, así que $b = 5$.

$(a+1)(b+1) - (a+1)b = a + 1 = 8$, así que $a = 7$.

$N = 2^7 \cdot 3^5$. Un divisor $2^x 3^y$ es cuadrado perfecto si $x$ e $y$ son pares.

$x \in \{0, 2, 4, 6\}$: 4 opciones. $y \in \{0, 2, 4\}$: 3 opciones.

Cantidad: $4 \cdot 3 = 12$.

**Respuesta: 12 (C).** La trampa 48 es el total de divisores, $8 \cdot 6$.
@fast
Cada diferencia entrega el factor que no cambió: $b + 1 = 6$ y $a + 1 = 8$. Los pares de $0$ a $7$ son 4 y de $0$ a $5$ son 3: $4 \cdot 3 = 12$.

@ejercicio
id: ar-primos-mcd-r04
tema: ar-primos-mcd
nivel: 6
@q
¿Cuántos pares de números enteros positivos $(A, B)$ con $A < B$ tienen MCD igual a 12, MCM igual a 2 160 y ambos menores que 1 000?
@opts
A) 2
B) 3
C) 4
D) 6
E) 8
@ans B
@idea
Se aplica **Propiedades de MCD y MCM**: $A = 12p$, $B = 12q$ con $p$ y $q$ primos entre sí y $pq = \dfrac{\text{MCM}}{\text{MCD}}$. Se cuentan las formas de repartir los factores primos sin separar una misma potencia.
@pista
Halla $pq$ y descomponlo; los factores primos iguales deben ir juntos.
@trad
$pq = \dfrac{2\,160}{12} = 180 = 2^2 \cdot 3^2 \cdot 5$.

Como $p$ y $q$ son coprimos, cada potencia ($2^2 = 4$, $3^2 = 9$, $5$) va entera a $p$ o a $q$. Con $p < q$ los pares son:

$(1, 180)$, $(4, 45)$, $(5, 36)$, $(9, 20)$.

Los números son $(12, 2\,160)$, $(48, 540)$, $(60, 432)$ y $(108, 240)$. Se descarta el primero porque 2 160 no es menor que 1 000.

Quedan 3 pares.

**Respuesta: 3 (B).** La trampa 4 olvida la condición «menores que 1 000».
@fast
Tres bloques de primos (4, 9 y 5) dan $2^3 = 8$ repartos ordenados, es decir 4 sin orden. Solo el que lleva el 180 entero a un lado da un número mayor que 1 000: $12 \cdot 180 = 2\,160$. Quedan 3.
