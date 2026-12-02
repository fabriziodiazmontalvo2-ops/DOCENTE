@leccion rm-recreativo
titulo: Lógica recreativa: traslados, trasvases, cerillos, monedas y dados
resumen: Aprenderás a resolver los acertijos clásicos del examen (cruzar el río, medir con jarras, mover cerillos y monedas, dados y cuadrados mágicos) con un método ordenado y fórmulas cortas, sin adivinar.
prerrequisitos: nv-enteros

@examen
El temario de la UNCP incluye el **razonamiento lógico recreativo** y el **razonamiento lógico formal**: acertijos con una regla fija y una sola respuesta. Los modelos que se repiten son:

- **Traslados:** una canoa o balsa cruza el río con pocos pasajeros y piden el **número mínimo de viajes**.
- **Trasvases:** dos o tres jarras de capacidades dadas; hay que medir una cantidad exacta de litros con el **menor número de operaciones**.
- **Cerillos (palitos de fósforo):** contar palitos de una figura, **quitar o mover el mínimo** para dejar cierto número de cuadrados o triángulos, o corregir una igualdad.
- **Monedas:** mover el mínimo de monedas para cambiar una figura; monedas tangentes que ruedan o se rodean unas a otras.
- **Dados:** las caras opuestas suman 7; piden los puntos de las caras visibles u ocultas, sobre todo en torres de dados.
- **Cuadrados mágicos:** completar casillas, hallar la constante mágica o la casilla central.

No hay fórmulas largas: hay **un método por modelo**. Si lo sigues en orden, la respuesta sale sin probar al azar.

@teoria Traslados: cruzar el río
Una canoa cruza el río. Cada vez que va de una orilla a la otra es **un viaje** (de ida o de vuelta). Lo que hace difícil el problema es que la canoa **no puede cruzar vacía**: alguien debe volver a traerla.

Si la canoa lleva como máximo $k$ personas y deben cruzar $n$ personas ($n > k$), el primer viaje lleva $k$ personas y, después, cada **vuelta + ida** solo logra pasar $k-1$ personas más (porque una persona regresa con la canoa). Entonces

$$\text{viajes} = 2\left\lceil \frac{n-k}{k-1}\right\rceil + 1$$

> **Ejemplo:** $n = 5$ personas, canoa para $k = 2$. Tras el primer viaje faltan 3 personas y cada vuelta+ida pasa 1: $2\cdot 3 + 1 = 7$ viajes. Con $n = 7$ y $k = 3$: $2\cdot\lceil 4/2\rceil + 1 = 5$ viajes.

Si $n \le k$, basta **1 viaje**. Los viajes de ida son siempre uno más que los de vuelta.

**Canoa con restricción.** Un caso clásico: la canoa lleva **un adulto o dos niños** (nunca un adulto con un niño). Con dos niños y $a$ adultos:

| Pasos para pasar a un adulto | Viajes |
|---|---|
| Los dos niños cruzan | 1 |
| Un niño regresa | 1 |
| El adulto cruza | 1 |
| El niño que está al otro lado regresa | 1 |

Cada adulto cuesta **4 viajes** y, al final, los dos niños cruzan juntos (1 viaje más): $4a + 1$.

> **Ejemplo:** con 1 adulto y 2 niños son $4\cdot 1 + 1 = 5$ viajes.

> **Ojo:** el clásico «lobo, oveja y col» (el barquero lleva una sola cosa; el lobo no puede quedarse solo con la oveja ni la oveja sola con la col) se resuelve en **7 viajes**: pasa la oveja; vuelve solo; pasa el lobo; **regresa con la oveja**; pasa la col; vuelve solo; pasa la oveja. Cuando hay incompatibilidades no hay fórmula: se hace una tabla de lo que queda en cada orilla.

@teoria Trasvases: jarras y estados
Tienes jarras sin marcas, de capacidades conocidas, y una fuente de agua. Solo puedes hacer tres operaciones, y **cada una cuenta como un movimiento**:

1. **Llenar** una jarra por completo.
2. **Vaciar** una jarra por completo.
3. **Trasvasar** de una jarra a otra hasta que la que recibe se llene o la que da quede vacía.

Para no perderte, anota los **estados** $(A, B)$ en una tabla: los litros que hay en cada jarra después de cada operación.

> **Ejemplo:** con jarras de 5 L y 3 L, medir 4 L en la de 5 L:

| Operación | Jarra de 5 L | Jarra de 3 L |
|---|---|---|
| Inicio | 0 | 0 |
| Llenar la de 5 | 5 | 0 |
| Trasvasar a la de 3 | 2 | 3 |
| Vaciar la de 3 | 2 | 0 |
| Trasvasar a la de 3 | 0 | 2 |
| Llenar la de 5 | 5 | 2 |
| Trasvasar a la de 3 | 4 | 3 |

Son **6 operaciones**. Siempre hay **dos caminos**: empezar llenando la jarra grande o la pequeña. Uno es más corto; calcula ambos si te piden el mínimo (empezando por la de 3 se necesitan 8).

> **Truco:** solo se puede medir una cantidad que sea múltiplo del $\text{MCD}$ de las capacidades (con 4 y 6 litros nunca sale un número impar). Cuando las capacidades son coprimas, se puede medir cualquier cantidad desde 1 hasta la capacidad mayor.

Con **tres jarras** (una llena al inicio) ya no se llena ni se vacía: solo se **trasvasa** entre ellas, y el estado es $(A, B, C)$.

@teoria Cerillos o palitos de fósforo
Los palitos forman figuras (cuadrados, triángulos) o los dígitos de una igualdad. El método es: **primero cuenta**, luego **identifica los palitos compartidos** (los que pertenecen a dos figuras a la vez), porque quitar uno compartido destruye dos figuras.

Cuántos palitos tiene una figura repetida:

| Figura | Palitos |
|---|---|
| Fila de $n$ cuadrados | $3n + 1$ |
| Fila de $n$ triángulos (en zigzag) | $2n + 1$ |
| Cuadrícula $n\times n$ | $2n(n+1)$ |

> **Ejemplo:** una fila de 5 cuadrados usa $3\cdot 5+1 = 16$ palitos. Una cuadrícula de $2\times 2$ usa $2\cdot2\cdot3 = 12$.

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[1,0],"_p2":[1,0],"_p3":[2,0],"_p4":[0,-1],"_p5":[1,-1],"_p6":[1,-1],"_p7":[2,-1],"_p8":[0,-2],"_p9":[1,-2],"_p10":[1,-2],"_p11":[2,-2],"_p12":[0,0],"_p13":[0,-1],"_p14":[1,0],"_p15":[1,-1],"_p16":[2,0],"_p17":[2,-1],"_p18":[0,-1],"_p19":[0,-2],"_p20":[1,-1],"_p21":[1,-2],"_p22":[2,-1],"_p23":[2,-2]},"seg":[["_p0","_p1","bold"],["_p2","_p3","bold"],["_p4","_p5","bold"],["_p6","_p7","bold"],["_p8","_p9","bold"],["_p10","_p11","bold"],["_p12","_p13","bold"],["_p14","_p15","bold"],["_p16","_p17","bold"],["_p18","_p19","bold"],["_p20","_p21","bold"],["_p22","_p23","bold"]],"w":200,"cap":"12 palitos"}

La cuadrícula de $2\times 2$ tiene **5 cuadrados** (4 pequeños y 1 grande). Cada palito del centro pertenece a 2 cuadrados pequeños; cada palito del borde, a 1 pequeño y al grande.

**Igualdades con dígitos.** Los números se forman como en una calculadora (7 posibles palitos). Estos son los palitos de cada dígito:

| Dígito | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Palitos | 6 | 2 | 5 | 5 | 4 | 5 | 6 | 3 | 7 | 6 |

El signo $+$ usa 2 palitos, el signo $-$ usa 1 y el signo $=$ usa 2. Con **un solo palito** se puede cambiar un dígito así:

| Cambio | Transformaciones |
|---|---|
| Añadir un palito | 0→8, 1→7, 3→9, 5→6, 5→9, 6→8, 9→8 |
| Quitar un palito | 6→5, 7→1, 8→0, 8→6, 8→9, 9→3, 9→5 |
| Mover uno dentro del mismo dígito | 0→6, 0→9, 2→3, 3→2, 3→5, 5→3, 6→9, 9→6, 6→0, 9→0 |

Además, un $+$ se vuelve $-$ quitándole el palito vertical (y al revés).

> **Ejemplo:** $2 + 3 = 4$ es falsa. Moviendo un palito **dentro del 3** (3→2) queda $2 + 2 = 4$, que es correcta. Mirar la tabla evita probar al azar.

> **Truco:** haz tres listas: dígitos a los que se **puede añadir**, a los que se **puede quitar** y que **cambian sin sumar ni restar palitos**. Un palito movido es siempre «quitar en un lugar + añadir en otro».

@teoria Monedas: mover, rodar y pesar
**Mover monedas.** Se pide el **mínimo** de monedas que hay que cambiar de lugar para transformar una figura. El método es al revés de lo que parece: busca la **figura final colocada de modo que comparta el mayor número de monedas con la inicial**. Esas no se mueven. El resto se mueve:

$$\text{movimientos mínimos} = \text{total de monedas} - \text{monedas que se quedan}$$

Para un triángulo de monedas que debe quedar apuntando hacia el lado contrario, el mínimo es $\left\lfloor \dfrac{T}{3} \right\rfloor$, donde $T$ es el número de monedas:

| Filas | 3 | 4 | 5 | 6 |
|---|---|---|---|---|
| Monedas $T$ | 6 | 10 | 15 | 21 |
| Movimientos | 2 | 3 | 5 | 7 |

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[-1,-1.732],"_p2":[1,-1.732],"_p3":[-2,-3.464],"_p4":[0,-3.464],"_p5":[2,-3.464],"_p6":[-3,-5.196],"_p7":[-1,-5.196],"_p8":[1,-5.196],"_p9":[3,-5.196]},"seg":[],"circ":[{"c":"_p0","r":0.93},{"c":"_p1","r":0.93},{"c":"_p2","r":0.93},{"c":"_p3","r":0.93},{"c":"_p4","r":0.93},{"c":"_p5","r":0.93},{"c":"_p6","r":0.93},{"c":"_p7","r":0.93},{"c":"_p8","r":0.93},{"c":"_p9","r":0.93}],"w":260}

> **Ejemplo:** el triángulo de 10 monedas se invierte moviendo solo **3**: se mueven las 3 monedas de los vértices y quedan en su sitio las 7 del centro.

**Monedas tangentes.** Monedas iguales de radio $r$ que se tocan en un solo punto. Alrededor de una moneda caben **seis** iguales, tangentes entre sí y a la central: los centros forman un hexágono de lado $2r$.

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[2,0],"_p2":[1,1.732],"_p3":[-1,1.732],"_p4":[-2,0],"_p5":[-1,-1.732],"_p6":[1,-1.732]},"seg":[],"circ":[{"c":"_p0","r":1},{"c":"_p1","r":1},{"c":"_p2","r":1},{"c":"_p3","r":1},{"c":"_p4","r":1},{"c":"_p5","r":1},{"c":"_p6","r":1}],"w":240,"cap":"Seis monedas iguales rodean a una séptima"}

Si una moneda de radio $r$ **rueda sin resbalar** por el borde de una moneda fija de radio $R$ (tangente por fuera) hasta volver al punto de partida, da

$$\text{vueltas sobre sí misma} = \frac{R + r}{r}$$

> **Ejemplo:** con $R = r$ da $\dfrac{2r}{r} = 2$ vueltas, no 1: una vuelta por rodar y otra por girar alrededor.

**Moneda falsa con balanza de dos platos.** Cada pesada tiene 3 resultados (izquierda pesa más, derecha pesa más, equilibrio). Con $k$ pesadas se encuentra la moneda distinta (más liviana o más pesada, si se sabe cuál) entre hasta $3^k$ monedas. Con 9 monedas bastan 2 pesadas; con 27, 3 pesadas.

@teoria Dados
En un dado común las caras opuestas suman **7**: $1\leftrightarrow 6$, $2\leftrightarrow 5$, $3\leftrightarrow 4$. Un dado tiene 6 caras y la suma de todas es $1+2+3+4+5+6 = 21$.

> **Ejemplo:** si la cara de arriba muestra 2, la de abajo muestra 5. Las 4 caras laterales suman $21 - 7 = 14$.

Para una **torre de $n$ dados** apilados sobre una mesa, con la cara superior del dado de arriba mostrando $t$ puntos:

- Cada dado deja ver **4 caras laterales**, que suman 14 (la pareja arriba–abajo suma 7). Entre todos: $14n$.
- Puntos **visibles** (laterales + cara superior): $14n + t$.
- Puntos **ocultos** (mesa y contactos): $7n - t$. Los dos suman $21n$.

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[1,0],"_p2":[1,1],"_p3":[0,1],"_p4":[0,1],"_p5":[1,1],"_p6":[1,2],"_p7":[0,2],"_p8":[0,2],"_p9":[1,2],"_p10":[1,3],"_p11":[0,3],"_p12":[-0.6,0],"_p13":[1.6,0]},"seg":[["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p0","bold"],["_p4","_p5","bold"],["_p5","_p6","bold"],["_p6","_p7","bold"],["_p7","_p4","bold"],["_p8","_p9","bold"],["_p9","_p10","bold"],["_p10","_p11","bold"],["_p11","_p8","bold"],["_p12","_p13"]],"txt":[{"at":[0.5,0.5],"t":"dado 1"},{"at":[0.5,1.5],"t":"dado 2"},{"at":[0.5,2.5],"t":"dado 3"},{"at":[0.5,3.4],"t":"cara superior: 4"}],"w":170}

> **Ejemplo:** torre de 3 dados con $t = 4$. Visibles: $14\cdot 3 + 4 = 46$. Ocultos: $7\cdot3 - 4 = 17$. Comprobación: $46 + 17 = 63 = 21\cdot 3$.

> **Ojo:** en un dado que descansa en la mesa **no ves la cara de abajo**, y esa cara siempre suma 7 con la de arriba. Si un dado queda tapado por arriba, también oculta su cara superior.

@teoria Cuadrados mágicos
Un **cuadrado mágico** es una cuadrícula de números donde **cada fila, cada columna y las dos diagonales suman lo mismo**. Esa suma es la **constante mágica** $M$.

Si el cuadrado de $n\times n$ usa los números de $1$ a $n^2$:

$$M = \frac{n(n^2 + 1)}{2}$$

| Tamaño | $3\times 3$ | $4\times 4$ | $5\times 5$ |
|---|---|---|---|
| Constante mágica | 15 | 34 | 65 |

> **Ejemplo:** para $n=3$: $M = \dfrac{3\cdot 10}{2} = 15$.

Propiedades del $3\times 3$ (valen para **cualquier** cuadrado mágico de $3\times 3$):

- La suma de las 9 casillas es $3M$.
- La casilla **central** vale $\dfrac{M}{3}$, es decir, el **promedio** de los 9 números.
- Cada pareja de casillas opuestas respecto al centro suma $2\cdot(\text{centro})$. En particular, las esquinas opuestas.

Con los números del 1 al 9 la casilla central es 5 y un cuadrado posible es:

| 2 | 7 | 6 |
|---|---|---|
| 9 | 5 | 1 |
| 4 | 3 | 8 |

Aquí las esquinas son pares (2, 6, 4, 8) y los bordes son impares.

> **Truco:** para completar, busca una fila, columna o diagonal con **dos casillas conocidas** y halla la tercera con $M - (\text{suma})$. Empieza siempre por la línea que pasa por el centro.

Si los 9 números son consecutivos desde $a$ ($a, a+1, \dots, a+8$), el centro es $a+4$ y $M = 3(a+4)$.

@formulas
- Traslados: viajes $= 2\left\lceil \dfrac{n-k}{k-1}\right\rceil + 1$ ($n>k$); con 2 niños y $a$ adultos: $4a+1$.
- Trasvases: tabla de estados; operaciones: llenar, vaciar, trasvasar. Se mide solo lo que es múltiplo del MCD.
- Cerillos: fila de $n$ cuadrados $3n+1$; fila de $n$ triángulos $2n+1$; cuadrícula $n\times n$: $2n(n+1)$.
- Monedas: mínimo $=$ total $-$ monedas que se quedan; triángulo invertido: $\lfloor T/3\rfloor$; seis monedas rodean a una; rodando: $\dfrac{R+r}{r}$ vueltas; con $k$ pesadas hasta $3^k$ monedas.
- Dados: opuestas suman 7; dado: 21; torre de $n$ dados con cara superior $t$: visibles $14n+t$, ocultos $7n-t$.
- Cuadrado mágico: $M = \dfrac{n(n^2+1)}{2}$; en $3\times3$: centro $= M/3$, suma total $= 3M$.

@errores
- Contar como viaje solo las idas e **ignorar** que la canoa debe volver.
- Olvidar la **vuelta** que sobra: el último viaje es de ida, así que los viajes son un número impar.
- En trasvases, **saltarse un estado** en la tabla y perder la cuenta; o creer que el primer camino que sale es el más corto.
- En cerillos, quitar palitos **de los bordes** cuando conviene quitar los compartidos (o al revés), sin comprobar cuántas figuras quedan.
- Contar los **cuadrados grandes** como si no existieran (en una cuadrícula $2\times 2$ hay 5, no 4).
- En dados, sumar la cara de abajo como si se viera, o usar 6 en lugar de 7 para la suma de caras opuestas.
- En cuadrados mágicos, suponer que el centro es siempre 5: eso solo ocurre con los números del 1 al 9.

@ejemplo De la teoría al ejercicio: canoa con niños
@q
En el río Cunas, una canoa solo puede llevar **un soldado o dos niños**, y no puede cruzar vacía. Tres soldados y dos niños están en la orilla izquierda. ¿Cuál es el mínimo número de viajes para que los cinco pasen a la orilla derecha?
@idea
Es la tarjeta **Traslados: cruzar el río**, caso «canoa con restricción»: la canoa lleva un adulto o dos niños. Los niños sirven de «remeros» para devolver la canoa. El dato clave es 2 niños y 3 soldados.
@trad
Para pasar a **un soldado**:

1. Cruzan los dos niños (1 viaje).
2. Un niño regresa (2.º viaje).
3. El soldado cruza (3.er viaje).
4. El niño que quedó en la otra orilla regresa (4.º viaje).

Entonces cada soldado cuesta 4 viajes y los dos niños vuelven a estar en la orilla izquierda. Para 3 soldados: $3\cdot 4 = 12$ viajes. Al final, los dos niños cruzan juntos: 1 viaje más.

$$4\cdot 3 + 1 = 13$$

**Respuesta: 13 viajes.**
@fast
Fórmula: $4a + 1$ con $a = 3$ soldados: $4\cdot 3 + 1 = 13$.

@ejemplo De la teoría al ejercicio: trasvases con una tabla
@q
Con una jarra de 7 L y otra de 4 L, sin marcas, ¿cuál es el mínimo número de operaciones (llenar, vaciar o trasvasar) para obtener exactamente 5 L en la jarra de 7 L?
@idea
Es la tarjeta **Trasvases: jarras y estados**. Se pide el mínimo, así que se prueba empezar por la jarra de 4 L (la de 7 L llena y vaciada sale más larga) y se anota cada estado en una tabla.
@trad
Como $5 = 4 + 1$, necesitamos dejar **1 litro** en la jarra de 7 L y luego sumarle los 4 de la otra. Tabla de estados $(7\text{ L}, 4\text{ L})$:

| N.º | Operación | Jarra de 7 L | Jarra de 4 L |
|---|---|---|---|
| 0 | Inicio | 0 | 0 |
| 1 | Llenar la de 4 | 0 | 4 |
| 2 | Trasvasar a la de 7 | 4 | 0 |
| 3 | Llenar la de 4 | 4 | 4 |
| 4 | Trasvasar a la de 7 (se llena) | 7 | 1 |
| 5 | Vaciar la de 7 | 0 | 1 |
| 6 | Trasvasar a la de 7 | 1 | 0 |
| 7 | Llenar la de 4 | 1 | 4 |
| 8 | Trasvasar a la de 7 | 5 | 0 |

Se llega a 5 L en la jarra de 7 L con **8 operaciones**. Ninguna secuencia con menos operaciones lo logra: se revisó todo el árbol de estados.

**Respuesta: 8 operaciones.**
@fast
Piensa al revés: $5 = 4 + 1$ y $1 = 4 + 4 - 7$. Obtener ese 1 cuesta 4 operaciones (pasos 1 a 4: llenar, pasar, llenar, pasar). Guardarlo en la jarra de 7 cuesta 2 (vaciar y pasar). Sumarle otro 4 cuesta 2 (llenar y pasar). Total: $4 + 2 + 2 = 8$.

@ejemplo De la teoría al ejercicio: completar un cuadrado mágico
@q
En el cuadrado mágico de $3\times 3$ con los números del 1 al 9 hay cuatro casillas conocidas. ¿Qué número va en la casilla inferior central (con $\star$)?

| 6 | 1 |   |
|---|---|---|
|   | 5 |   |
|   | $\star$ | 4 |
@idea
Es la tarjeta **Cuadrados mágicos**: con los números del 1 al 9 la constante es $M = 15$ y el centro es 5. Hay que buscar primero una línea con dos casillas conocidas.
@trad
La constante es $M = \dfrac{3(9+1)}{2} = 15$.

**Fila superior:** $6 + 1 + x = 15$, entonces la casilla superior derecha es $x = 8$.

**Diagonal** $8,\,5,\,?$ (de arriba a la derecha a abajo a la izquierda): $8 + 5 + y = 15$, entonces la esquina inferior izquierda es $y = 2$.

**Fila inferior:** $2 + \star + 4 = 15$, entonces $\star = 9$.

Comprobación con la columna central: $1 + 5 + 9 = 15$.

**Respuesta: 9.**
@fast
La columna central ya tiene $1$ y $5$: falta $15 - 1 - 5 = 9$. No hace falta completar nada más.

@ejercicio
id: rm-recreativo-e01
tema: rm-recreativo
nivel: 1
diag: si
@q
En el río Mantaro, una canoa lleva como máximo 2 personas y no puede cruzar vacía. Cinco turistas están en la orilla izquierda y deben pasar a la derecha. ¿Cuál es el mínimo número de viajes (de ida o de vuelta) de la canoa?
@opts
A) 5
B) 6
C) 7
D) 8
E) 9
@ans C
@idea
Es la tarjeta **Traslados: cruzar el río**. La canoa no puede cruzar vacía, así que alguien debe regresar; por eso no basta contar las idas. Datos: $n = 5$ personas y $k = 2$ por viaje.
@pista
El primer viaje pasa 2 personas. Después, cada vuelta + ida pasa a una persona más.
@trad
Primer viaje: pasan 2 y faltan 3.

Cada vez que la canoa regresa (1 viaje) y vuelve a cruzar (1 viaje), pasa **1** persona más (porque una debe quedarse a remar de regreso). Para pasar las 3 que faltan: $3\cdot 2 = 6$ viajes.

Total: $1 + 6 = 7$.

**Respuesta: 7 (C).**
@fast
$$2\left\lceil \frac{n-k}{k-1}\right\rceil + 1 = 2\left\lceil \frac{3}{1}\right\rceil + 1 = 7$$

@ejercicio
id: rm-recreativo-e02
tema: rm-recreativo
nivel: 1
@q
Dos dados comunes están apilados sobre una mesa. El dado de arriba muestra 6 puntos en su cara superior. ¿Cuántos puntos suman las tres caras que nadie puede ver: la que toca la mesa, la que toca al otro dado en el dado de abajo y la que toca al otro dado en el dado de arriba?
@opts
A) 6
B) 7
C) 9
D) 8
E) 14
@ans D
@idea
Es la tarjeta **Dados**: las caras opuestas suman 7. Las dos caras ocultas del dado de abajo (mesa y contacto) son opuestas entre sí. La cara oculta del dado de arriba es opuesta a su cara superior.
@pista
Mesa y contacto del dado de abajo son caras opuestas del mismo dado.
@trad
En el dado de abajo, la cara de la mesa y la cara de arriba son opuestas: suman 7.

En el dado de arriba, la cara de abajo es opuesta a la superior (6): vale $7 - 6 = 1$.

Total oculto: $7 + 1 = 8$.

**Respuesta: 8 (D).**
@fast
Ocultos $= 7n - t = 7\cdot 2 - 6 = 8$.

@ejercicio
id: rm-recreativo-e03
tema: rm-recreativo
nivel: 2
diag: si
@q
Con una jarra de 5 litros y otra de 3 litros, sin marcas, se quiere medir exactamente 4 litros. ¿Cuál es el mínimo número de operaciones (llenar, vaciar o trasvasar) necesarias?
@opts
A) 8
B) 6
C) 5
D) 7
E) 4
@ans B
@idea
Es la tarjeta **Trasvases: jarras y estados**. Se pide el mínimo, así que se comparan los dos caminos (empezar llenando la jarra de 5 o la de 3) con una tabla de estados.
@pista
Prueba primero llenando la jarra de 5 L.
@trad
**Camino 1 (empezando por la de 5).** Estados $(5\text{ L}, 3\text{ L})$:

| N.º | Operación | Jarra de 5 L | Jarra de 3 L |
|---|---|---|---|
| 0 | Inicio | 0 | 0 |
| 1 | Llenar la de 5 | 5 | 0 |
| 2 | Trasvasar a la de 3 | 2 | 3 |
| 3 | Vaciar la de 3 | 2 | 0 |
| 4 | Trasvasar a la de 3 | 0 | 2 |
| 5 | Llenar la de 5 | 5 | 2 |
| 6 | Trasvasar a la de 3 | 4 | 3 |

Se logran 4 L en 6 operaciones.

**Camino 2 (empezando por la de 3).** Llenar, trasvasar, llenar, trasvasar... se llega a $(4, 0)$ recién en la operación 8.

El mínimo es 6.

**Respuesta: 6 (B).**
@fast
Como $4 = 5 - 1$ y $1 = 3 + 3 - 5$, hay que llenar la de 3 **dos veces** y vaciar la de 5 una vez. Una forma ordenada: «llenar 5, pasar a 3, vaciar 3, pasar el resto a 3, llenar 5, pasar a 3» queda en 6 operaciones.

@ejercicio
id: rm-recreativo-e04
tema: rm-recreativo
nivel: 2
@q
La figura está hecha con 12 palitos de fósforo y forma 5 cuadrados (4 pequeños y 1 grande). ¿Cuál es el mínimo número de palitos que se deben quitar para que **no quede ningún cuadrado** de ningún tamaño?

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[1,0],"_p2":[1,0],"_p3":[2,0],"_p4":[0,-1],"_p5":[1,-1],"_p6":[1,-1],"_p7":[2,-1],"_p8":[0,-2],"_p9":[1,-2],"_p10":[1,-2],"_p11":[2,-2],"_p12":[0,0],"_p13":[0,-1],"_p14":[1,0],"_p15":[1,-1],"_p16":[2,0],"_p17":[2,-1],"_p18":[0,-1],"_p19":[0,-2],"_p20":[1,-1],"_p21":[1,-2],"_p22":[2,-1],"_p23":[2,-2]},"seg":[["_p0","_p1","bold"],["_p2","_p3","bold"],["_p4","_p5","bold"],["_p6","_p7","bold"],["_p8","_p9","bold"],["_p10","_p11","bold"],["_p12","_p13","bold"],["_p14","_p15","bold"],["_p16","_p17","bold"],["_p18","_p19","bold"],["_p20","_p21","bold"],["_p22","_p23","bold"]],"w":200,"cap":"12 palitos"}
@opts
A) 2
B) 4
C) 3
D) 5
E) 6
@ans C
@idea
Es la tarjeta **Cerillos o palitos de fósforo**. Hay que destruir los 4 cuadrados pequeños y el grande. Los palitos **compartidos** (los del centro) destruyen dos cuadrados pequeños a la vez, pero solo un palito del **borde** destruye el cuadrado grande.
@pista
Con 2 palitos nunca se logra: pruébalo con las dos mejores opciones.
@trad
**Con 2 palitos no alcanza.** Si ninguno es del borde, el cuadrado grande queda intacto (sus 8 palitos del borde siguen allí). Si uno es del borde, destruye al grande pero solo a 1 cuadrado pequeño: quedan 3 pequeños y el otro palito destruye como máximo 2. Siempre queda algún cuadrado.

**Con 3 palitos sí:** se quita toda la línea horizontal del centro (2 palitos), que destruye los 4 pequeños, y un palito del borde (por ejemplo el vertical de arriba a la izquierda), que destruye al grande.

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[1,0],"_p2":[1,0],"_p3":[2,0],"_p4":[0,-1],"_p5":[1,-1],"_p6":[1,-1],"_p7":[2,-1],"_p8":[0,-2],"_p9":[1,-2],"_p10":[1,-2],"_p11":[2,-2],"_p12":[0,0],"_p13":[0,-1],"_p14":[1,0],"_p15":[1,-1],"_p16":[2,0],"_p17":[2,-1],"_p18":[0,-1],"_p19":[0,-2],"_p20":[1,-1],"_p21":[1,-2],"_p22":[2,-1],"_p23":[2,-2]},"seg":[["_p0","_p1","bold"],["_p2","_p3","bold"],["_p4","_p5","dash"],["_p6","_p7","dash"],["_p8","_p9","bold"],["_p10","_p11","bold"],["_p12","_p13","dash"],["_p14","_p15","bold"],["_p16","_p17","bold"],["_p18","_p19","bold"],["_p20","_p21","bold"],["_p22","_p23","bold"]],"w":200,"cap":"Quedan 9 palitos (los punteados se quitan)"}

Se comprobó que ninguna elección de 2 palitos lo logra.

**Respuesta: 3 (C).**
@fast
Cuenta las figuras que debes destruir: el grande **solo** se destruye quitando un palito del borde, y ese palito destruye a lo más 1 pequeño. Quedan al menos 3 pequeños y un palito del centro destruye 2: hacen falta 2 palitos más. Total mínimo: $1 + 2 = 3$.

@ejercicio
id: rm-recreativo-e05
tema: rm-recreativo
nivel: 2
@q
Diez monedas iguales están acomodadas en un triángulo con la punta hacia arriba (1, 2, 3 y 4 monedas por fila, de arriba a abajo). ¿Cuál es el mínimo número de monedas que se deben mover para que el triángulo quede con la punta hacia abajo?

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[-1,-1.732],"_p2":[1,-1.732],"_p3":[-2,-3.464],"_p4":[0,-3.464],"_p5":[2,-3.464],"_p6":[-3,-5.196],"_p7":[-1,-5.196],"_p8":[1,-5.196],"_p9":[3,-5.196]},"seg":[],"circ":[{"c":"_p0","r":0.93},{"c":"_p1","r":0.93},{"c":"_p2","r":0.93},{"c":"_p3","r":0.93},{"c":"_p4","r":0.93},{"c":"_p5","r":0.93},{"c":"_p6","r":0.93},{"c":"_p7","r":0.93},{"c":"_p8","r":0.93},{"c":"_p9","r":0.93}],"w":260}
@opts
A) 2
B) 4
C) 5
D) 3
E) 6
@ans D
@idea
Es la tarjeta **Monedas: mover, rodar y pesar**. Se busca la posición del triángulo invertido que **conserve el mayor número de monedas** de la figura inicial; las demás se mueven.
@pista
¿Cuántas monedas se pueden dejar en su sitio? Mira las 7 monedas del centro.
@trad
El triángulo invertido de 10 monedas tiene filas de 4, 3, 2 y 1 monedas. Se coloca de modo que su fila de 4 quede en la **segunda fila** del triángulo original: así comparte con él las 7 monedas de las filas 2, 3 y 4 que no son vértices.

Se quedan quietas 7 monedas y se mueven las 3 de los vértices:

- la punta de arriba baja y va a la nueva punta de abajo;
- las dos esquinas de la base suben a los extremos de la segunda fila.

@fig {"t":"geo","pts":{"_p0":[-1,-1.732],"_p1":[1,-1.732],"_p2":[-2,-3.464],"_p3":[0,-3.464],"_p4":[2,-3.464],"_p5":[-1,-5.196],"_p6":[1,-5.196],"_p7":[0,0],"_p8":[-3,-5.196],"_p9":[3,-5.196],"_p10":[-3,-1.732],"_p11":[3,-1.732],"_p12":[0,-6.928]},"seg":[],"circ":[{"c":"_p0","r":0.93},{"c":"_p1","r":0.93},{"c":"_p2","r":0.93},{"c":"_p3","r":0.93},{"c":"_p4","r":0.93},{"c":"_p5","r":0.93},{"c":"_p6","r":0.93},{"c":"_p7","r":0.93,"dash":true},{"c":"_p8","r":0.93,"dash":true},{"c":"_p9","r":0.93,"dash":true},{"c":"_p10","r":0.93,"fill":true},{"c":"_p11","r":0.93,"fill":true},{"c":"_p12","r":0.93,"fill":true}],"w":260}

Con 7 monedas quietas, no se puede lograr con menos de $10 - 7 = 3$ movimientos (ninguna colocación del triángulo invertido comparte más de 7).

**Respuesta: 3 (D).**
@fast
$\left\lfloor \dfrac{T}{3} \right\rfloor = \left\lfloor \dfrac{10}{3}\right\rfloor = 3$.

@ejercicio
id: rm-recreativo-e06
tema: rm-recreativo
nivel: 2
@q
Tres dados comunes están apilados sobre una mesa. La cara superior del dado de arriba muestra 4 puntos. Si se camina alrededor de la torre se pueden ver las 4 caras laterales de cada dado y la cara superior del de arriba. ¿Cuántos puntos suman todas las caras visibles?
@opts
A) 42
B) 46
C) 49
D) 50
E) 52
@ans B
@idea
Es la tarjeta **Dados**, caso «torre de $n$ dados». En cada dado, las 4 caras laterales suman $21 - 7 = 14$ porque la pareja arriba–abajo siempre suma 7.
@pista
No importa cómo estén girados los dados: cada uno aporta lo mismo en sus lados.
@trad
Cada dado tiene todas sus caras sumando 21. De ellas, la pareja arriba–abajo suma 7, entonces las cuatro laterales suman $21 - 7 = 14$.

Tres dados: $3\cdot 14 = 42$ puntos laterales.

Se suma la cara superior del dado de arriba: $42 + 4 = 46$.

Comprobación con lo oculto: $21\cdot 3 - 46 = 17$ y $7\cdot 3 - 4 = 17$.

**Respuesta: 46 (B).**
@fast
Visibles $= 14n + t = 14\cdot 3 + 4 = 46$.

@ejercicio
id: rm-recreativo-e07
tema: rm-recreativo
nivel: 3
@q
Con los nueve impares consecutivos $3, 5, 7, \dots, 19$ se forma un cuadrado mágico de $3\times 3$. ¿Cuánto suman, en total, las casillas de las cuatro esquinas?
@opts
A) 44
B) 33
C) 40
D) 48
E) 55
@ans A
@idea
Es la tarjeta **Cuadrados mágicos**, propiedades del $3\times 3$: el centro es el promedio de los nueve números y las esquinas opuestas suman el doble del centro (porque forman una diagonal con él).
@pista
Halla primero el promedio de los nueve números: es la casilla central.
@trad
La suma de los nueve números es $3 + 5 + \cdots + 19 = 9\cdot 11 = 99$ (el promedio de los extremos es $\frac{3+19}{2} = 11$).

La constante mágica es $M = \dfrac{99}{3} = 33$ y el centro es $\dfrac{M}{3} = 11$.

Cada diagonal suma 33 y contiene al centro, así que sus dos esquinas suman $33 - 11 = 22$. Hay dos diagonales:

$$22 + 22 = 44$$

Se comprobó con todos los cuadrados mágicos posibles con esos números (hay 8): en todos las esquinas suman 44.

**Respuesta: 44 (A).**
@fast
Centro $= 11$. Cuatro esquinas $= 4\cdot(\text{centro}) = 4\cdot 11 = 44$.

@ejercicio
id: rm-recreativo-e08
tema: rm-recreativo
nivel: 3
@q
La igualdad $4 + 6 = 5$ está escrita con cerillos, con los dígitos formados como en una calculadora (el 6 tiene su palito superior y el 9 su palito inferior). Si se **mueve un solo cerillo** (se quita de un sitio y se coloca en otro, sin agregar ni quitar cifras), la igualdad puede quedar correcta. ¿Cuál es esa igualdad?
@opts
A) $4 + 1 = 5$
B) $9 - 4 = 5$
C) $5 + 4 = 9$
D) $6 - 1 = 5$
E) $4 + 5 = 9$
@ans E
@idea
Es la tarjeta **Cerillos o palitos de fósforo**, parte «igualdades con dígitos». Se usa la tabla de cambios con un palito: un cerillo movido es «quitar de un dígito» y «añadir a otro» (o al mismo).
@pista
Mira qué dígitos pueden **perder** un cerillo (6→5) y cuáles pueden **ganar** uno (5→9).
@trad
La igualdad $4 + 6 = 5$ es falsa. Un cerillo movido se quita de un lugar y se añade en otro.

Cambios que **quitan** un cerillo: el 6 pasa a 5 (6→5).

Cambios que **añaden** un cerillo: el 5 pasa a 9 (5→9).

Si el cerillo que sale del 6 se pone en el 5 del resultado: $4 + 5 = 9$. Y es verdadera: $4 + 5 = 9$.

Se revisaron todas las demás formas de mover un cerillo y ninguna da una igualdad correcta, así que es la única. Las otras alternativas son igualdades verdaderas, pero no se alcanzan moviendo un solo cerillo (por ejemplo, $9 - 4 = 5$ exigiría cambiar el signo y mover cifras de lugar).

**Respuesta: $4 + 5 = 9$ (E).**
@fast
Mira la suma $4 + 6 = 10$ y el resultado $5$: la diferencia es grande. Busca el único par «quitar–añadir» entre dígitos vecinos: $6\to5$ (quitar) y $5\to9$ (añadir). Resulta $4 + 5 = 9$.
