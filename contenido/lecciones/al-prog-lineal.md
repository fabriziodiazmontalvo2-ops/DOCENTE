@leccion al-prog-lineal
titulo: Programación lineal
resumen: Aprenderás a dibujar la región que cumple un sistema de inecuaciones lineales, a hallar sus vértices y a elegir el vértice que da el máximo o el mínimo de una función objetivo, con problemas de producción.
prerrequisitos: al-inecuaciones, al-sistemas

@examen
La programación lineal aparece en la UNCP con un modelo muy estable:

- Te dan un **sistema de inecuaciones lineales** (a veces en un enunciado de producción) y una **función objetivo** $Z = ax + by$.
- Piden el **valor máximo o mínimo** de $Z$ en la región que cumple todas las restricciones.
- Se resuelve hallando los **vértices** de la región y evaluando $Z$ en cada uno.

La región se llama **región factible**. El truco del tema: el óptimo siempre está en un **vértice**, así que basta evaluar $Z$ en pocos puntos.

@teoria Una inecuación lineal con dos variables es un semiplano
La recta $ax + by = c$ divide el plano en **dos semiplanos**. La inecuación $ax + by \le c$ (o $\ge$) pide uno de ellos.

**Cómo saber cuál:** toma un **punto de prueba** que no esté en la recta (el origen $(0;0)$ si la recta no pasa por él) y reemplázalo. Si cumple la desigualdad, el semiplano es el que contiene a ese punto.

> **Ejemplo:** $x + y \le 6$. Con $(0;0)$: $0 \le 6$ es verdadero, entonces la región es el lado de la recta donde está el origen (la parte «de abajo» de la recta).

Puntos a recordar:

- La recta se dibuja con los **puntos de corte**: con $y = 0$ obtienes el corte con el eje $x$ y con $x = 0$ el corte con el eje $y$. Para $x + y = 6$: $(6;0)$ y $(0;6)$.
- Las condiciones $x \ge 0$ y $y \ge 0$ (muy comunes en producción) limitan la región al **primer cuadrante**.

@fig {"t":"geo","pts":{"O":[0,0],"A":[6,0],"B":[0,6]},"axes":{"x":[-1,8],"y":[-1,8],"grid":true,"step":1},"seg":[["O","A"],["A","B"],["B","O"]],"shade":[["O","A","B"]],"lab":{"A":"(6; 0)","B":"(0; 6)"},"cap":"Región de x + y ≤ 6, x ≥ 0, y ≥ 0"}

@teoria Sistema de inecuaciones y región factible
Un sistema de inecuaciones es un conjunto de condiciones **que deben cumplirse a la vez**. Su gráfica es la **intersección** de los semiplanos: la región factible.

Pasos:

1. Dibuja cada recta (con sus dos cortes) y elige el lado con el punto de prueba.
2. Sombrea solo la parte que cumple **todas** las inecuaciones.
3. Marca los **vértices**: son los puntos donde se cruzan dos rectas **frontera** de la región.

Un punto cumple el sistema si cumple **todas** las inecuaciones a la vez. Si falla una sola, no pertenece a la región.

> **Ejemplo:** ¿$(3;4)$ pertenece a $2x + y \le 10,\ x \ge 0,\ y \ge 0$? Prueba: $2\cdot 3 + 4 = 10 \le 10$ cumple, $3 \ge 0$ y $4 \ge 0$ cumplen. Sí pertenece (está justo sobre la recta).

@teoria Vértices de la región
Cada vértice es la solución de un sistema de **dos ecuaciones** (las dos rectas que se cruzan allí). Se resuelve por sustitución o eliminación.

> **Ejemplo:** $x + 2y = 10$ y $3x + y = 15$. De la segunda, $y = 15 - 3x$. En la primera: $x + 30 - 6x = 10 \Rightarrow x = 4$, $y = 3$. El vértice es $(4;\ 3)$.

Los demás vértices se obtienen cruzando cada recta con los ejes.

> **Ojo:** un cruce de dos rectas solo es vértice si **cumple todas las demás restricciones**. Si no las cumple, queda fuera de la región.

@teoria Función objetivo: máximo y mínimo
La **función objetivo** es la cantidad que quieres maximizar (ganancia) o minimizar (costo): $Z = ax + by$.

**Teorema.** Si la región factible es un polígono (acotada), el máximo y el mínimo de $Z$ están en **vértices**.

Método:

1. Halla todos los vértices de la región.
2. Calcula $Z$ en cada uno.
3. El **mayor** valor es el máximo; el **menor**, el mínimo.

> **Ejemplo:** región de la figura con $Z = 4x + 5y$ y vértices $(0;0),\ (5;0),\ (4;3),\ (0;5)$.

| Vértice | $Z = 4x + 5y$ |
|---|---|
| $(0;0)$ | 0 |
| $(5;0)$ | 20 |
| $(4;3)$ | 31 |
| $(0;5)$ | 25 |

El máximo es $31$ y se alcanza en $(4;3)$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[5,0],"B":[4,3],"C":[0,5]},"axes":{"x":[-1,7],"y":[-1,7],"grid":true,"step":1},"seg":[["O","A"],["A","B"],["B","C"],["C","O"]],"shade":[["O","A","B","C"]],"dots":["B"],"lab":{"A":"A(5; 0)","B":"B(4; 3)","C":"C(0; 5)"},"cap":"Región: x + 2y ≤ 10, 3x + y ≤ 15, x ≥ 0, y ≥ 0"}

@teoria Problemas de producción: del texto al sistema
Se leen en este orden:

1. **Variables:** lo que se decide («$x$ = número de mesas, $y$ = número de sillas»).
2. **Restricciones:** cada recurso limitado da una inecuación. «Se dispone de a lo más 60 horas» es $\le 60$. «Se necesita al menos» es $\ge$.
3. **No negatividad:** $x \ge 0$ y $y \ge 0$.
4. **Función objetivo:** la ganancia ($\max$) o el costo ($\min$).

> **Ejemplo:** un taller fabrica pantalones ($x$) y camisas ($y$). Cada pantalón usa 2 h de costura y cada camisa 1 h; hay 40 h de costura: $2x + y \le 40$. En corte, el pantalón usa 1 h y la camisa 2 h; hay 50 h: $x + 2y \le 50$. Ganancia: $Z = 12x + 9y$.

Vértices: $(0;0)$, $(20;0)$, $(0;25)$ y el cruce $2x + y = 40,\ x + 2y = 50 \Rightarrow (10;20)$.

$$Z(20;0) = 240 \qquad Z(0;25) = 225 \qquad Z(10;20) = 120 + 180 = 300$$

Ganancia máxima: S/ 300 con 10 pantalones y 20 camisas.

> **Truco:** en un problema de **mínimo** (dietas, costos) las restricciones suelen ser $\ge$ y la región no es cerrada (se extiende hacia arriba y a la derecha). Aun así el mínimo está en un vértice.

@formulas
- Semiplano: punto de prueba $(0;0)$ en $ax + by \le c$ (o $\ge$)
- Cortes de $ax + by = c$: $\left(\dfrac{c}{a};\,0\right)$ y $\left(0;\,\dfrac{c}{b}\right)$
- Vértice = solución del sistema de las dos rectas que lo forman
- El óptimo de $Z = ax + by$ se alcanza en un **vértice** de la región factible
- Máximo: mayor valor de $Z$ en los vértices. Mínimo: menor valor.
- «A lo más» $\to \le$; «al menos» $\to \ge$

@errores
- Evaluar $Z$ en un punto interior o en cruces que **no pertenecen** a la región.
- No verificar que el cruce de dos rectas cumple las **otras** restricciones.
- Olvidar $x \ge 0$ y $y \ge 0$ y dejar un vértice con coordenada negativa.
- Invertir la desigualdad al interpretar «a lo más» o «al menos».
- Calcular mal un vértice por no resolver el sistema completo (reemplazar solo una ecuación).
- Responder con las coordenadas del vértice cuando piden el **valor** de $Z$ (o al revés).

@ejemplo De la teoría al ejercicio: máximo con cuatro vértices
@q
Halla el valor máximo de $Z = 4x + 5y$ sujeto a $x + 2y \le 10$, $3x + y \le 15$, $x \ge 0$, $y \ge 0$.
@idea
Es un problema de **función objetivo** sobre una región factible acotada: se hallan los vértices (**Vértices de la región**) y se evalúa $Z$ en cada uno.
@trad
Cortes de las rectas con los ejes: $x + 2y = 10$ da $(10;0)$ y $(0;5)$; $3x + y = 15$ da $(5;0)$ y $(0;15)$.

Cruce de ambas rectas: $y = 15 - 3x$ en la primera: $x + 30 - 6x = 10 \Rightarrow x = 4,\ y = 3$.

Vértices de la región (los que cumplen todo): $(0;0)$, $(5;0)$, $(4;3)$, $(0;5)$. Los cortes $(10;0)$ y $(0;15)$ no sirven: $3(10) + 0 = 30 > 15$ y $0 + 2(15) = 30 > 10$.

$Z$ en cada vértice: $0,\ 20,\ 31,\ 25$.

**Respuesta: el máximo es 31, en $(4;3)$.**
@fast
Cuando $Z = 4x + 5y$, el vértice que más pesa es el que combina valores altos de ambas variables: el cruce $(4;3)$. Evalúa solo los dos o tres vértices «lejanos» del origen. Comprueba: $16 + 15 = 31$.

@ejemplo Problema de producción
@q
Un taller de Huancayo fabrica pantalones ($x$) y camisas ($y$). Cada pantalón necesita 2 h de costura y 1 h de corte; cada camisa, 1 h de costura y 2 h de corte. Hay 40 h de costura y 50 h de corte. Si la ganancia es S/ 12 por pantalón y S/ 9 por camisa, ¿cuál es la ganancia máxima?
@idea
Se aplica **Problemas de producción**: variables, restricciones por recurso, $x, y \ge 0$ y $Z = 12x + 9y$.
@trad
Restricciones: $2x + y \le 40$ (costura), $x + 2y \le 50$ (corte), $x \ge 0$, $y \ge 0$.

Vértices: $(0;0)$; $(20;0)$ (de $2x + y = 40$ con $y = 0$); $(0;25)$ (de $x + 2y = 50$ con $x = 0$); y el cruce de las dos rectas: $(10;20)$.

$Z$: $0,\ 12\cdot 20 = 240,\ 9\cdot 25 = 225,\ 120 + 180 = 300$.

**Respuesta: S/ 300, con 10 pantalones y 20 camisas.**
@fast
El óptimo suele estar en el cruce de las dos restricciones principales cuando ambos recursos se agotan. Sumando las dos restricciones: $3x + 3y \le 90 \Rightarrow x + y \le 30$, y en $(10;20)$ se cumple $x + y = 30$ con ambos recursos agotados.

@ejemplo Problema de mínimo
@q
Halla el mínimo de $C = 3x + 2y$ sujeto a $x + y \ge 5$, $x + 3y \ge 9$, $x \ge 0$, $y \ge 0$.
@idea
Restricciones $\ge$: la región no es cerrada, pero el mínimo de $C$ sigue estando en un **vértice** (**Función objetivo: máximo y mínimo**).
@trad
Vértices sobre los ejes: $x + y = 5$ y $x + 3y = 9$ con $x = 0$ dan $y = 5$ y $y = 3$; el que cumple ambas es $(0;5)$. Con $y = 0$ dan $x = 5$ y $x = 9$; el que cumple ambas es $(9;0)$.

Cruce de las rectas: restando, $2y = 4 \Rightarrow y = 2$ y $x = 3$, o sea $(3;2)$.

$C$: $(0;5) \to 10$; $(3;2) \to 9 + 4 = 13$; $(9;0) \to 27$.

**Respuesta: el mínimo es 10, en $(0;5)$.**
@fast
Como $C$ pesa más en $x$ que en $y$, el mínimo está donde $x$ es lo más chico posible: $x = 0$, $y = 5$. Comprueba que $(0;5)$ cumple $x + 3y = 15 \ge 9$.

@ejercicio
id: al-prog-lineal-e01
nivel: 1
diag: si
@q
¿Cuál de los siguientes puntos pertenece a la región definida por $2x + y \le 10$, $x \ge 0$, $y \ge 0$?
@opts
A) $(5;\ 1)$
B) $(6;\ 0)$
C) $(4;\ 3)$
D) $(3;\ 4)$
E) $(1;\ 9)$
@ans D
@idea
Un punto pertenece al sistema si cumple **todas** las inecuaciones (**Sistema de inecuaciones y región factible**): se reemplaza en cada una.
@trad
$(5;1)$: $2\cdot 5 + 1 = 11 > 10$. No.

$(6;0)$: $12 > 10$. No.

$(4;3)$: $8 + 3 = 11 > 10$. No.

$(3;4)$: $6 + 4 = 10 \le 10$, y $3 \ge 0$, $4 \ge 0$. Sí.

$(1;9)$: $2 + 9 = 11 > 10$. No.

**Respuesta: $(3;4)$ (D).**

@ejercicio
id: al-prog-lineal-e02
nivel: 1
@q
La región factible del sistema $x + y \le 6$, $x \ge 0$, $y \ge 0$ es el triángulo de la figura. Halla el valor máximo de $Z = 3x + 2y$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[6,0],"B":[0,6]},"axes":{"x":[-1,8],"y":[-1,8],"grid":true,"step":1},"seg":[["O","A"],["A","B"],["B","O"]],"shade":[["O","A","B"]],"cap":"Región factible"}
@opts
A) 12
B) 20
C) 6
D) 18
E) 36
@ans D
@idea
Región factible acotada: el máximo de **la función objetivo** está en un vértice. Los vértices son $O(0;0)$, $A(6;0)$ y $B(0;6)$.
@trad
$Z(O) = 0$.

$Z(A) = 3\cdot 6 + 2\cdot 0 = 18$.

$Z(B) = 3\cdot 0 + 2\cdot 6 = 12$.

El mayor valor es 18.

**Respuesta: 18 (D).** El 36 sale de calcular $Z(6;6)$, punto que no está en la región.

@ejercicio
id: al-prog-lineal-e03
nivel: 2
diag: si
@q
En la región sombreada, limitada por $x + y \le 8$, $x \le 6$, $y \le 5$, $x \ge 0$, $y \ge 0$, halla el valor máximo de $Z = 3x + 4y$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[6,0],"B":[6,2],"C":[3,5],"D":[0,5]},"axes":{"x":[-1,8],"y":[-1,7],"grid":true,"step":1},"seg":[["O","A"],["A","B"],["B","C"],["C","D"],["D","O"]],"shade":[["O","A","B","C","D"]],"cap":"Región factible"}
@opts
A) 26
B) 32
C) 20
D) 38
E) 29
@ans E
@idea
**Función objetivo** sobre región acotada con cinco vértices: se halla cada vértice y se evalúa $Z$ en todos.
@trad
Vértices: $O(0;0)$, $A(6;0)$, $B(6;2)$ (de $x = 6$ con $x + y = 8$), $C(3;5)$ (de $y = 5$ con $x + y = 8$) y $D(0;5)$.

$Z$ en cada uno:

| Vértice | $Z = 3x + 4y$ |
|---|---|
| $O(0;0)$ | 0 |
| $A(6;0)$ | 18 |
| $B(6;2)$ | 26 |
| $C(3;5)$ | $9 + 20 = 29$ |
| $D(0;5)$ | 20 |

El máximo es 29.

**Respuesta: 29 (E).** El 38 es $Z(6;5)$, pero $(6;5)$ cumple $x \le 6$ y $y \le 5$ y **no** cumple $x + y \le 8$.
@fast
Como $y$ tiene el coeficiente mayor, conviene tomar $y = 5$ (máximo posible) y luego el mayor $x$ que cumpla $x + y \le 8$, o sea $x = 3$. Ese es el vértice $C$: $Z = 29$.

@ejercicio
id: al-prog-lineal-e04
nivel: 2
@q
Una carpintería de Huancayo fabrica mesas ($x$) y sillas ($y$). Cada mesa necesita 3 h de corte y 1 h de ensamble; cada silla, 2 h de corte y 2 h de ensamble. Se dispone de 60 h de corte y 40 h de ensamble. Si la utilidad es S/ 50 por mesa y S/ 40 por silla, ¿cuál es la utilidad máxima?
@opts
A) S/ 1 000
B) S/ 800
C) S/ 1 300
D) S/ 1 100
E) S/ 1 500
@ans D
@idea
**Problemas de producción**: variables $x, y$, una restricción por recurso, $x, y \ge 0$ y $Z = 50x + 40y$.
@trad
Restricciones: $3x + 2y \le 60$ (corte), $x + 2y \le 40$ (ensamble), $x \ge 0$, $y \ge 0$.

Vértices: $(0;0)$; $(20;0)$ (de $3x = 60$); $(0;20)$ (de $2y = 40$); y el cruce: restando ambas rectas, $2x = 20 \Rightarrow x = 10$ y $y = 15$, o sea $(10;15)$.

$Z = 50x + 40y$:

- $(0;0)$: 0
- $(20;0)$: 1 000
- $(0;20)$: 800
- $(10;15)$: $500 + 600 = 1\,100$

**Respuesta: S/ 1 100 (D).** El 1 000 sale de producir solo mesas.
@fast
Cuando los dos recursos se agotan a la vez, el óptimo suele estar en el cruce. Calcula $Z$ solo en $(10;15)$ y en el vértice que produce solo lo más rentable ($(20;0)$): $1\,100$ contra $1\,000$.

@ejercicio
id: al-prog-lineal-e05
nivel: 2
@q
Halla el valor mínimo de $C = 2x + 3y$ sujeto a $x + 2y \ge 8$, $3x + y \ge 9$, $x \ge 0$, $y \ge 0$.
@opts
A) 16
B) 27
C) 9
D) 10
E) 13
@ans E
@idea
Restricciones $\ge$ y se pide un **mínimo**: **función objetivo**. La región no es cerrada, pero el mínimo está en un vértice.
@trad
Vértices sobre el eje $y$ ($x = 0$): de $3x + y = 9$ sale $(0;9)$, que cumple $x + 2y = 18 \ge 8$.

Vértices sobre el eje $x$ ($y = 0$): de $x + 2y = 8$ sale $(8;0)$, que cumple $3x + y = 24 \ge 9$.

Cruce de las rectas: $y = 9 - 3x$ en la primera: $x + 18 - 6x = 8 \Rightarrow x = 2,\ y = 3$, o sea $(2;3)$.

$C = 2x + 3y$: $(0;9) \to 27$; $(8;0) \to 16$; $(2;3) \to 4 + 9 = 13$.

**Respuesta: 13 (E).**
@fast
El mínimo está en el cruce $(2;3)$ porque los vértices de los ejes quedan lejos del origen en el eje que más pesa. Comprueba que $(2;3)$ cumple $x + 2y = 8$ y $3x + y = 9$ con igualdad.

@ejercicio
id: al-prog-lineal-e06
nivel: 3
@q
Una panadería de Jauja prepara panes tipo A ($x$) y tipo B ($y$). Cada pan A usa 2 kg de harina y cada pan B usa 1 kg; hay 100 kg de harina. Entre ambos tipos no se pueden hornear más de 80 panes, y de tipo A se hacen a lo más 40. La ganancia es S/ 30 por pan A y S/ 20 por pan B. ¿Cuál es la ganancia máxima?

@fig {"t":"geo","pts":{"O":[0,0],"A":[40,0],"B":[40,20],"C":[20,60],"D":[0,80]},"axes":{"x":[-5,50],"y":[-5,90],"grid":false,"step":10},"seg":[["O","A"],["A","B"],["B","C"],["C","D"],["D","O"]],"shade":[["O","A","B","C","D"]],"cap":"Región factible"}
@opts
A) S/ 1 600
B) S/ 2 400
C) S/ 1 800
D) S/ 1 200
E) S/ 2 000
@ans C
@idea
Tres restricciones y $Z = 30x + 20y$: **problema de producción**. Hay que traducir cada frase a una inecuación y probar solo los vértices que cumplen **todas**.
@trad
Restricciones: $2x + y \le 100$ (harina), $x + y \le 80$ (hornos), $x \le 40$ (tipo A), $x \ge 0$, $y \ge 0$.

Vértices de la región: $O(0;0)$; $A(40;0)$; $B(40;20)$ (de $x = 40$ con $2x + y = 100$); $C(20;60)$ (cruce de $2x + y = 100$ con $x + y = 80$); $D(0;80)$ (de $x + y = 80$ con $x = 0$).

Verifica $C$: $2\cdot 20 + 60 = 100$ y $20 + 60 = 80$, y $20 \le 40$. Cumple todo.

$Z = 30x + 20y$:

| Vértice | $Z$ |
|---|---|
| $O$ | 0 |
| $A(40;0)$ | 1 200 |
| $B(40;20)$ | 1 600 |
| $C(20;60)$ | $600 + 1\,200 = 1\,800$ |
| $D(0;80)$ | 1 600 |

**Respuesta: S/ 1 800 (C).** El 2 400 sale de usar $(40;60)$, que no cumple $2x + y \le 100$.
@fast
Sobre la recta de la harina, $y = 100 - 2x$ y $Z = 30x + 20(100 - 2x) = 2\,000 - 10x$: baja al crecer $x$, así que conviene el menor $x$ posible. Pero los hornos exigen $x + y \le 80$, o sea $x + 100 - 2x \le 80$ y $x \ge 20$. Con $x = 20$: $Z = 2\,000 - 200 = 1\,800$.
