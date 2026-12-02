@ejercicio
id: al-prog-lineal-r01
tema: al-prog-lineal
nivel: 3
@q
La región factible del sistema
$$2x + 3y \le 18,\quad 4x + y \le 16,\quad x \ge 0,\quad y \ge 0$$
es el cuadrilátero $OABC$ de la figura. Halla el valor máximo de $Z = 5x + 4y$ en esa región.
@fig {"t":"geo","pts":{"O":[0,0],"A":[4,0],"B":[3,4],"C":[0,6]},"axes":{"x":[-1,7],"y":[-1,8],"grid":true,"step":1},"seg":[["O","A"],["A","B"],["B","C"],["C","O"]],"shade":[["O","A","B","C"]],"lab":{"A":"A(4; 0)","C":"C(0; 6)","B":"B"},"cap":"Región factible OABC"}
@opts
A) 24
B) 28
C) 31
D) 34
E) 36
@ans C
@idea
Tarjetas «Vértices de la región» y «Función objetivo: máximo y mínimo»: el máximo de $Z$ se alcanza en un vértice. Faltan las coordenadas de $B$, que es la intersección de las dos rectas $2x + 3y = 18$ y $4x + y = 16$ (el punto donde se cruzan los bordes superiores); luego se evalúa $Z$ en cada vértice.
@pista
Halla $B$ resolviendo el sistema formado por las dos rectas, y evalúa $Z$ en $O$, $A$, $B$ y $C$.
@trad
Intersección de las rectas: de $4x + y = 16$ se tiene $y = 16 - 4x$. Sustituye en $2x + 3y = 18$: $2x + 48 - 12x = 18$, luego $-10x = -30$ y $x = 3$, $y = 4$. Entonces $B(3;\ 4)$.

Valores de $Z = 5x + 4y$:

| Vértice | $Z = 5x + 4y$ |
|---|---|
| $O(0;\ 0)$ | $0$ |
| $A(4;\ 0)$ | $20$ |
| $B(3;\ 4)$ | $15 + 16 = 31$ |
| $C(0;\ 6)$ | $24$ |

El máximo es $31$.

**Respuesta: 31 (C).**
@fast
Solo dudan los dos vértices cercanos a la diagonal. Con $A$ y $C$ se obtienen $20$ y $24$, así que el óptimo está en el vértice que cae entre ambos: $B$. Para hallarlo rápido: $2x + 3y = 18$ y $4x + y = 16$ se cumplen con $(3;\ 4)$ ($6 + 12 = 18$ y $12 + 4 = 16$). $Z = 31$. **Respuesta: 31 (C).**

@ejercicio
id: al-prog-lineal-r02
tema: al-prog-lineal
nivel: 5
@q
Un taller de Huancayo teje chompas ($x$) y chalinas ($y$). Cada chompa necesita 4 horas de tejido y 1 hora de acabado; cada chalina necesita 2 horas de tejido y 2 horas de acabado. El taller dispone de 160 horas de tejido y 100 horas de acabado, y por un pedido debe hacer al menos 10 chompas. Si gana S/ 30 por cada chompa y S/ 20 por cada chalina, ¿cuál es la mayor ganancia posible, en soles?
@opts
A) 1 200
B) 1 400
C) 1 300
D) 1 500
E) 1 100
@ans B
@idea
Tarjeta «Problemas de producción: del texto al sistema»: las horas disponibles son restricciones $\le$, el pedido mínimo es $x \ge 10$ y la ganancia es la función objetivo $G = 30x + 20y$. Luego se halla la región, sus vértices y se evalúa $G$ en cada uno.
@pista
Escribe el sistema: $4x + 2y \le 160$, $x + 2y \le 100$, $x \ge 10$, $y \ge 0$. Después busca los cuatro vértices.
@trad
Sistema: $4x + 2y \le 160$ (tejido), $x + 2y \le 100$ (acabado), $x \ge 10$, $y \ge 0$.

Vértices:

- $x = 10$ con $y = 0$: $(10;\ 0)$.
- $y = 0$ con $4x + 2y = 160$: $(40;\ 0)$.
- Las dos rectas: restando, $3x = 60$, luego $x = 20$ y $y = 40$: $(20;\ 40)$.
- $x = 10$ con $x + 2y = 100$: $y = 45$, el punto $(10;\ 45)$.

Ganancia $G = 30x + 20y$:

| Vértice | $G$ |
|---|---|
| $(10;\ 0)$ | $300$ |
| $(40;\ 0)$ | $1\,200$ |
| $(20;\ 40)$ | $600 + 800 = 1\,400$ |
| $(10;\ 45)$ | $300 + 900 = 1\,200$ |

La mayor ganancia es S/ 1 400.

**Respuesta: 1 400 (B).**
@fast
La restricción $x \ge 10$ no toca el vértice donde se cruzan tejido y acabado, $(20;\ 40)$, que es el que comparan casi todos los problemas de este tipo: $30\cdot 20 + 20\cdot 40 = 1\,400$. Los vértices de los extremos dan $1\,200$ ambos, menos. **Respuesta: 1 400 (B).**

@ejercicio
id: al-prog-lineal-r03
tema: al-prog-lineal
nivel: 6
@q
La región factible de $2x + y \le 12$, $x + 2y \le 12$, $x \ge 0$, $y \ge 0$ es el cuadrilátero de la figura. Se maximiza $Z = x + ky$, con $k > 0$. Para dos valores de $k$ el máximo se alcanza en todos los puntos de un lado de la región (infinitas soluciones óptimas). Halla la suma de esos dos valores de $k$.
@fig {"t":"geo","pts":{"O":[0,0],"A":[6,0],"B":[4,4],"C":[0,6]},"axes":{"x":[-1,8],"y":[-1,8],"grid":true,"step":1},"seg":[["O","A"],["A","B"],["B","C"],["C","O"]],"shade":[["O","A","B","C"]],"lab":{"A":"A(6; 0)","B":"B(4; 4)","C":"C(0; 6)"},"cap":"Región factible OABC"}
@opts
A) 2
B) $\dfrac{5}{2}$
C) 3
D) $\dfrac{1}{2}$
E) 5
@ans B
@idea
Tarjeta «Función objetivo: máximo y mínimo»: el óptimo está en un vértice, y hay infinitas soluciones óptimas cuando dos vértices consecutivos dan el mismo valor de $Z$, porque entonces toda la arista entre ellos es óptima (las rectas $Z = \text{cte}$ son paralelas a ese lado). Se iguala $Z$ en los vértices de cada lado inclinado.
@pista
Los lados inclinados son $AB$ y $BC$. Imponer que $Z(A) = Z(B)$ y, aparte, $Z(B) = Z(C)$, y revisar que en cada caso ese valor sea el máximo.
@trad
Valores de $Z = x + ky$ en los vértices: $Z(O) = 0$, $Z(A) = 6$, $Z(B) = 4 + 4k$ y $Z(C) = 6k$.

Lado $AB$ óptimo: $Z(A) = Z(B)$, es decir $6 = 4 + 4k$, luego $k = \dfrac{1}{2}$. Entonces $Z(A) = Z(B) = 6$, $Z(C) = 3$ y $Z(O) = 0$: el máximo es $6$ y se alcanza en todo el lado $AB$.

Lado $BC$ óptimo: $Z(B) = Z(C)$, es decir $4 + 4k = 6k$, luego $k = 2$. Entonces $Z(B) = Z(C) = 12$, $Z(A) = 6$ y $Z(O) = 0$: el máximo es $12$ y se alcanza en todo el lado $BC$.

Los lados $OA$ y $OC$ no sirven: $Z(O) = 0$ es menor que $Z(A) = 6$ y que $Z(C) = 6k > 0$. Para $k = 1$ (que iguala $A$ y $C$) el máximo está solo en $B$ ($Z = 8$).

Suma: $\dfrac{1}{2} + 2 = \dfrac{5}{2}$.

**Respuesta: $\dfrac{5}{2}$ (B).**
@fast
La recta de nivel $x + ky = c$ tiene pendiente $-\dfrac{1}{k}$. Para que sea paralela al lado $AB$ (pendiente $-2$, de la recta $2x + y = 12$) se necesita $-\dfrac{1}{k} = -2$, es decir $k = \dfrac{1}{2}$. Para que sea paralela a $BC$ (pendiente $-\dfrac{1}{2}$, de $x + 2y = 12$) se necesita $k = 2$. Suma: $\dfrac{5}{2}$. **Respuesta: $\dfrac{5}{2}$ (B).**

@ejercicio
id: al-prog-lineal-r04
tema: al-prog-lineal
nivel: 6
@q
Un artesano de Huancayo hace $x$ mantas y $y$ ponchos (cantidades enteras no negativas) con las restricciones
$$2x + 3y \le 14,\qquad 5x + 2y \le 17$$
Si cada manta le deja una ganancia de $3$ unidades y cada poncho $2$ unidades, ¿cuál es la mayor ganancia $Z = 3x + 2y$ que puede obtener?
@opts
A) 12
B) 13
C) 14
D) 11
E) 10
@ans A
@idea
Tarjetas «Vértices de la región» y «Función objetivo: máximo y mínimo»: el vértice de la región está en $x = \dfrac{23}{11}$, $y = \dfrac{36}{11}$, que no es entero. Entonces el máximo con números reales (aprox. $12{,}8$) es solo una cota: como las cantidades son enteras, $Z$ debe ser un entero menor o igual que esa cota y hay que comprobar si se alcanza.
@pista
Halla el vértice donde se cortan las dos rectas, calcula $Z$ allí y usa ese valor como cota superior para $Z$ entero.
@trad
Vértice: $2x + 3y = 14$ y $5x + 2y = 17$. Multiplica la primera por 2 y la segunda por 3: $4x + 6y = 28$ y $15x + 6y = 51$. Resta: $11x = 23$, luego $x = \dfrac{23}{11}$ y $y = \dfrac{36}{11}$.

En ese vértice, $Z = 3\cdot\dfrac{23}{11} + 2\cdot\dfrac{36}{11} = \dfrac{141}{11} \approx 12{,}8$. Los otros vértices ($x = 3{,}4$, $y = 0$ y $x = 0$, $y = 4{,}67$) dan $10{,}2$ y $9{,}3$, menores. Por tanto, para cualquier punto de la región $Z \le 12{,}8$.

Como $x$ e $y$ son enteros, $Z = 3x + 2y$ también es entero y $Z \le 12$.

¿Se alcanza 12? Prueba $(2;\ 3)$: $2\cdot 2 + 3\cdot 3 = 13 \le 14$ y $5\cdot 2 + 2\cdot 3 = 16 \le 17$, se cumple. $Z = 6 + 6 = 12$.

La mayor ganancia es $12$.

**Respuesta: 12 (A).**
@fast
Cota: $\dfrac{141}{11} < 13$, así que $13$ es imposible aunque aparezca como «redondeo» del óptimo real ($12{,}8$). Basta mostrar un punto entero con $Z = 12$: $(2;\ 3)$. Otros candidatos cercanos dan menos: $(1;\ 4)$ y $(3;\ 1)$ dan $11$ cada uno, y $(3;\ 2)$ ni siquiera es factible ($5\cdot 3 + 2\cdot 2 = 19 > 17$). **Respuesta: 12 (A).**
