@ejercicio
id: rm-conteo-figuras-r01
tema: rm-conteo-figuras
nivel: 3
@q
El piso de un patio de la UNCP está formado por 3 filas y 5 columnas de losetas cuadradas iguales, como muestra la figura. ¿Cuántos cuadrados de cualquier tamaño se pueden contar?

@fig {"t":"geo","pts":{"_h0a":[0,3],"_h0b":[5,3],"_h1a":[0,2],"_h1b":[5,2],"_h2a":[0,1],"_h2b":[5,1],"_h3a":[0,0],"_h3b":[5,0],"_v0a":[0,0],"_v0b":[0,3],"_v1a":[1,0],"_v1b":[1,3],"_v2a":[2,0],"_v2b":[2,3],"_v3a":[3,0],"_v3b":[3,3],"_v4a":[4,0],"_v4b":[4,3],"_v5a":[5,0],"_v5b":[5,3]},"seg":[["_h0a","_h0b"],["_h1a","_h1b"],["_h2a","_h2b"],["_h3a","_h3b"],["_v0a","_v0b"],["_v1a","_v1b"],["_v2a","_v2b"],["_v3a","_v3b"],["_v4a","_v4b"],["_v5a","_v5b"]],"w":300}
@opts
A) 15
B) 23
C) 26
D) 30
E) 90
@ans C
@idea
Se aplica **Cuadrículas: cuadriláteros y cuadrados**: los cuadrados se cuentan por tamaños (lado 1, lado 2, lado 3), con la regla $mn + (m-1)(n-1) + (m-2)(n-2) + \cdots$. Lo delata la pregunta «cuadrados de cualquier tamaño» en una cuadrícula $3\times 5$.
@pista
No confundas cuadrados con cuadriláteros: 90 es el número de cuadriláteros (rectángulos incluidos).
@trad
Cuadrados de lado 1: $3\cdot 5 = 15$.

Cuadrados de lado 2: caben $(3-1)(5-1) = 2\cdot 4 = 8$.

Cuadrados de lado 3: caben $(3-2)(5-2) = 1\cdot 3 = 3$.

No hay cuadrados de lado 4, porque la cuadrícula solo tiene 3 filas.

Total: $15 + 8 + 3 = 26$.

**Respuesta: 26 (C).**
@fast
$mn + (m-1)(n-1) + (m-2)(n-2) = 15 + 8 + 3 = 26$. Comprobación con otro camino: el cuadrado de lado $k$ puede ubicarse en $(4-k)$ posiciones verticales y $(6-k)$ horizontales: $3\cdot 5 + 2\cdot 4 + 1\cdot 3 = 26$.

@ejercicio
id: rm-conteo-figuras-r02
tema: rm-conteo-figuras
nivel: 5
@q
En el triángulo ABC se trazan desde A tres rectas hasta la base BC (puntos D, E y F) y desde B una recta hasta el lado AC (punto G), como muestra la figura. ¿Cuántos triángulos hay en total?

@fig {"t":"geo","pts":{"A":[4,7],"B":[0,0],"C":[10,0],"D":[2.5,0],"E":[5,0],"F":[7.5,0],"G":[7,3.5]},"seg":[["A","B"],["B","C"],["C","A"],["A","D"],["A","E"],["A","F"],["B","G"]],"w":320}
@opts
A) 20
B) 22
C) 28
D) 24
E) 26
@ans D
@idea
Hay rectas que parten de **dos vértices distintos** (A y B), así que la fórmula $\frac{n(n+1)}{2}$ no basta (**Triángulos con rectas desde un vértice**, el «Ojo» de la tarjeta). Se aplica **Método de numerar regiones**, pero ordenando por familias: los triángulos con vértice A (que usan dos rectas desde A) y los que usan la recta BG.
@pista
Las rectas que salen de A son cinco (AB, AD, AE, AF, AC). Cada triángulo se forma con tres rectas: cuenta primero los que usan dos de esas cinco.
@trad
Las rectas que salen de A son AB, AD, AE, AF y AC (5 rectas). Se cuentan los triángulos por la recta que hace de «base».

**Con dos rectas de A y la base BC.** Cada par de las 5 rectas determina un triángulo con BC: $\dfrac{5\cdot 4}{2} = 10$ triángulos.

**Con dos rectas de A y la recta BG.** BG corta a las 5 rectas de A (en B, en los tres cruces con AD, AE y AF, y en G), así que cada par vuelve a formar un triángulo: $\dfrac{5\cdot 4}{2} = 10$ triángulos.

**Con una recta de A, la base BC y la recta BG.** BC y BG se cortan en B; la tercera recta, que no pasa por B, puede ser AD, AE, AF o AC: **4 triángulos** (por ejemplo BDX, BEY, BFZ y BCG).

Total: $10 + 10 + 4 = 24$.

Comprobación sin la fórmula: contando por separado la figura sin BG (10 triángulos) y los que aparecen al trazar BG (14), se obtiene también 24.

**Respuesta: 24 (D).**
@fast
Sin la recta BG hay $\dfrac{4\cdot 5}{2} = 10$ triángulos (3 rectas $\to$ 4 espacios en la base). La recta BG añade los triángulos que la usan como lado: $10$ con dos rectas de A y $4$ con BC. $10 + 10 + 4 = 24$.

@ejercicio
id: rm-conteo-figuras-r03
tema: rm-conteo-figuras
nivel: 6
@q
En la cuadrícula de 4 filas y 5 columnas de la figura se han marcado dos casillas, una con ★ y otra con ●. ¿Cuántos cuadriláteros (de cualquier tamaño, formados por casillas) contienen **exactamente una** de las dos marcas?

@fig {"t":"geo","pts":{"_h0a":[0,4],"_h0b":[5,4],"_h1a":[0,3],"_h1b":[5,3],"_h2a":[0,2],"_h2b":[5,2],"_h3a":[0,1],"_h3b":[5,1],"_h4a":[0,0],"_h4b":[5,0],"_v0a":[0,0],"_v0b":[0,4],"_v1a":[1,0],"_v1b":[1,4],"_v2a":[2,0],"_v2b":[2,4],"_v3a":[3,0],"_v3b":[3,4],"_v4a":[4,0],"_v4b":[4,4],"_v5a":[5,0],"_v5b":[5,4]},"seg":[["_h0a","_h0b"],["_h1a","_h1b"],["_h2a","_h2b"],["_h3a","_h3b"],["_h4a","_h4b"],["_v0a","_v0b"],["_v1a","_v1b"],["_v2a","_v2b"],["_v3a","_v3b"],["_v4a","_v4b"],["_v5a","_v5b"]],"txt":[{"at":[1.5,2.5],"t":"★"},{"at":[3.5,1.5],"t":"●"}],"w":300}
@opts
A) 80
B) 64
C) 48
D) 96
E) 32
@ans B
@idea
Se combinan **Cuadriláteros que contienen una casilla marcada** y el conteo por complementos: se cuentan los que contienen cada marca por separado (producto de opciones de cada lado), los que contienen ambas, y «exactamente una» es $N_{\star} + N_{\bullet} - 2N_{\text{ambas}}$.
@pista
Numera las líneas horizontales de 0 (arriba) a 4 (abajo) y las verticales de 0 (izquierda) a 5 (derecha).
@trad
La ★ está entre las líneas horizontales 1 y 2 y entre las verticales 1 y 2. El cuadrilátero que la contiene tiene su lado superior en la línea 0 o 1 (2 opciones), el inferior en la 2, 3 o 4 (3 opciones), el izquierdo en la 0 o 1 (2) y el derecho en la 2, 3, 4 o 5 (4):

$$N_{\star} = 2\cdot 3\cdot 2\cdot 4 = 48.$$

La ● está entre las horizontales 2 y 3 y entre las verticales 3 y 4: superior en 0, 1 o 2 (3), inferior en 3 o 4 (2), izquierdo en 0, 1, 2 o 3 (4), derecho en 4 o 5 (2):

$$N_{\bullet} = 3\cdot 2\cdot 4\cdot 2 = 48.$$

Para contener **ambas**, el lado superior debe estar a la altura de la ★ o más arriba (0 o 1: 2 opciones), el inferior a la altura de la ● o más abajo (3 o 4: 2), el izquierdo de la ★ o más a la izquierda (0 o 1: 2) y el derecho de la ● o más a la derecha (4 o 5: 2):

$$N_{\text{ambas}} = 2\cdot 2\cdot 2\cdot 2 = 16.$$

«Exactamente una»: $48 + 48 - 2\cdot 16 = 64$. (Los que contienen alguna de las dos son $48 + 48 - 16 = 80$; de ellos se quitan los 16 que tienen las dos.)

**Respuesta: 64 (B).**
@fast
Los que contienen cada marca son 48 y 48; los que contienen las dos, 16. Quienes tienen **solo una** son $(48 - 16) + (48 - 16) = 32 + 32 = 64$. La alternativa A, 80, cuenta «al menos una», y la C, 48, olvida la segunda marca.

@ejercicio
id: rm-conteo-figuras-r04
tema: rm-conteo-figuras
nivel: 6
@q
Una hormiga debe recorrer todas las líneas de la figura (un rectángulo de 8 cm por 6 cm con sus dos diagonales). Puede empezar y terminar en puntos distintos y puede pasar más de una vez por una misma línea. ¿Cuál es la menor distancia, en centímetros, que debe caminar?

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,6],"D":[0,6],"O":[4,3]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C"],["B","D"]],"len":[["A","B","8 cm"],["B","C","6 cm"]],"dots":["A","B","C","D","O"],"w":320}
@opts
A) 48
B) 60
C) 56
D) 52
E) 54
@ans E
@idea
Se aplica **Trazo sin levantar el lápiz**: los 4 vértices del rectángulo son impares (de cada uno salen 3 líneas), de modo que no se puede de un solo trazo sin repetir. Se repiten tramos para dejar solo 2 vértices impares (inicio y fin), y conviene repetir el tramo más corto posible entre dos vértices impares.
@pista
La diagonal mide $\sqrt{8^2 + 6^2} = 10$ cm. Calcula la longitud total de las líneas de la figura.
@trad
**Longitud total de las líneas.** Perímetro: $2(8 + 6) = 28$ cm. Diagonales: $2\cdot 10 = 20$ cm. Total: 48 cm.

**Vértices impares.** A, B, C y D tienen 3 líneas cada uno (impares); el centro O tiene 4 (par). Hay 4 impares y para un recorrido abierto solo pueden quedar 2: hay que «emparejar» los otros 2 repitiendo el camino más corto entre ellos.

Caminos más cortos entre vértices impares: AD y BC miden 6 cm; AB y CD miden 8 cm; las diagonales AC y BD, 10 cm. El menor es 6 cm.

Se repite, por ejemplo, el lado BC (6 cm): empezando en A y terminando en D (que quedan impares), se puede recorrer todo.

Distancia mínima: $48 + 6 = 54$ cm.

Comprobación: si la hormiga debiera volver al punto de partida habría que repetir dos lados cortos, $6 + 6 = 12$, y serían 60 cm (alternativa B).

**Respuesta: 54 (E).**
@fast
Longitud total $48$ cm. Con 4 vértices impares se debe repetir lo mínimo para dejar 2: el lado más corto, 6 cm. $48 + 6 = 54$ cm.
