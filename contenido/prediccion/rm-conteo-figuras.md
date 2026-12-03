@ejercicio
id: rm-conteo-figuras-p01
tema: rm-conteo-figuras
nivel: 3
pred: 2027-I
@q
En la figura, desde el vértice $V$ parten 8 segmentos hasta la base, y se han trazado dos segmentos paralelos a la base: el de arriba une los 4 segmentos centrales y el del medio une 6 de ellos. ¿Cuántos triángulos hay en total?

@fig {"t":"geo","pts":{"V":[0,12],"_b0":[-10.5,0],"_b1":[-7.5,0],"_b2":[-4.5,0],"_b3":[-1.5,0],"_b4":[1.5,0],"_b5":[4.5,0],"_b6":[7.5,0],"_b7":[10.5,0],"_m0":[-5,4],"_m1":[5,4],"_t0":[-1.5,8],"_t1":[1.5,8]},"seg":[["V","_b0"],["V","_b1"],["V","_b2"],["V","_b3"],["V","_b4"],["V","_b5"],["V","_b6"],["V","_b7"],["_b0","_b7"],["_m0","_m1"],["_t0","_t1"]],"w":340}
@opts
A) 42
B) 43
C) 49
D) 62
E) 84
@ans C
@idea
Los tres segmentos horizontales son **paralelos**, así que dos de ellos nunca forman triángulo: todo triángulo tiene su vértice en $V$, dos lados sobre segmentos que salen de $V$ y el tercer lado sobre **una** horizontal. Una horizontal que corta $k$ segmentos de $V$ da $\dbinom{k}{2}=\dfrac{k(k-1)}{2}$ triángulos.
@pista
Cuenta cuántos de los segmentos que salen de $V$ toca cada horizontal: la de arriba, la del medio y la base.
@trad
Cuenta, para cada horizontal, los segmentos que salen de $V$ y llegan a ella:

| Horizontal | Segmentos que toca ($k$) | Triángulos $\frac{k(k-1)}{2}$ |
|---|---|---|
| Superior | 4 | 6 |
| Media | 6 | 15 |
| Base | 8 | 28 |

Cada par de segmentos de $V$ que llegan a una misma horizontal forma con ella un triángulo distinto, y no hay triángulos sin vértice en $V$ porque las horizontales son paralelas.

Total: $6+15+28=49$.

Comprobación por espacios: la horizontal superior queda dividida en 3 partes, la media en 5 y la base en 7; con la regla $\frac{n(n+1)}{2}$ para $n$ partes: $6+15+28=49$.

Las trampas: 84 supone que las tres horizontales tocan los 8 segmentos ($3\cdot28$); 62 supone que la del medio también toca los 8; 43 olvida la horizontal superior y 42 cuenta 7 segmentos en la base.

**Respuesta: 49 (C).**
@fast
$\binom42+\binom62+\binom82=6+15+28=49$.

@ejercicio
id: rm-conteo-figuras-p02
tema: rm-conteo-figuras
nivel: 4
pred: 2027-I
@q
En el triángulo $ABC$ de la figura, desde el vértice $A$ se han trazado dos segmentos hasta el lado $BC$, y desde el vértice $B$, tres segmentos hasta el lado $AC$. ¿Cuántos triángulos hay en total?

@fig {"t":"geo","pts":{"A":[5,9],"B":[0,0],"C":[12,0],"_p1":[4,0],"_p2":[8,0],"_q1":[6.75,6.75],"_q2":[8.5,4.5],"_q3":[10.25,2.25]},"seg":[["A","B"],["B","C"],["C","A"],["A","_p1"],["A","_p2"],["B","_q1"],["B","_q2"],["B","_q3"]],"w":320}
@opts
A) 54
B) 42
C) 30
D) 36
E) 24
@ans B
@idea
Hay segmentos que salen de **dos vértices** ($A$ y $B$), así que no basta la fórmula de un solo vértice. Las rectas que pasan por $A$ solo se cortan entre sí en $A$, y las que pasan por $B$ solo en $B$: por eso **todo triángulo tiene vértice en $A$ o en $B$**. Se cuentan ambos grupos y se resta lo que se contó dos veces (los que tienen vértices en $A$ y en $B$ a la vez).
@pista
Por $A$ pasan 4 rectas ($AB$, $AC$ y los dos segmentos). Por $B$ pasan 5 ($BA$, $BC$ y los tres segmentos). ¿Qué rectas cortan a todas las de $A$?
@trad
**Triángulos con vértice en $A$.** Por $A$ pasan 4 rectas: $AB$, los dos segmentos y $AC$. Cada recta que sale de $B$ y no es $AB$ ($BC$ y los tres segmentos de $B$) corta a esas 4 rectas, y cada par de ellas forma un triángulo con vértice $A$:

$$4\cdot\binom42=4\cdot6=24$$

**Triángulos con vértice en $B$.** Por $B$ pasan 5 rectas. Cada recta que sale de $A$ y no es $AB$ ($AC$ y los dos segmentos de $A$) corta a esas 5:

$$3\cdot\binom52=3\cdot10=30$$

**Contados dos veces.** Los triángulos con vértices en $A$ y en $B$ tienen el lado $AB$, una recta más de $A$ (3 opciones) y una más de $B$ (4 opciones): $3\cdot4=12$.

Total: $24+30-12=42$.

Comprobación con la fórmula para $m$ segmentos desde un vértice y $n$ desde otro: $\dfrac{(m+1)(n+1)(m+n+2)}{2}=\dfrac{3\cdot4\cdot7}{2}=42$ (también se confirmó contando uno por uno).

Las trampas: 54 suma 24 y 30 sin restar los 12 repetidos; 30 y 24 cuentan solo los triángulos de un vértice; 36 es un conteo incompleto.

**Respuesta: 42 (B).**
@fast
Con vértice $A$: $4\binom42=24$. Con vértice $B$: $3\binom52=30$. Con ambos: $3\cdot4=12$. Total: $24+30-12=42$.

@ejercicio
id: rm-conteo-figuras-p03
tema: rm-conteo-figuras
nivel: 4
pred: 2027-I
@q
La figura está formada por $n$ filas de 3 casillas cuadradas iguales; cada fila está desplazada una casilla a la derecha respecto de la anterior. Si en total se pueden contar 195 rectángulos (de cualquier tamaño, incluidos los cuadrados), ¿cuántas casillas tiene la figura?

@fig {"t":"geo","pts":{"_r0a":[0,0],"_r0b":[3,0],"_r0c":[3,-1],"_r0d":[0,-1],"_r0v0t":[0,0],"_r0v0b":[0,-1],"_r0v1t":[1,0],"_r0v1b":[1,-1],"_r0v2t":[2,0],"_r0v2b":[2,-1],"_r0v3t":[3,0],"_r0v3b":[3,-1],"_r1a":[1,-1],"_r1b":[4,-1],"_r1c":[4,-2],"_r1d":[1,-2],"_r1v0t":[1,-1],"_r1v0b":[1,-2],"_r1v1t":[2,-1],"_r1v1b":[2,-2],"_r1v2t":[3,-1],"_r1v2b":[3,-2],"_r1v3t":[4,-1],"_r1v3b":[4,-2],"_r2a":[2,-2],"_r2b":[5,-2],"_r2c":[5,-3],"_r2d":[2,-3],"_r2v0t":[2,-2],"_r2v0b":[2,-3],"_r2v1t":[3,-2],"_r2v1b":[3,-3],"_r2v2t":[4,-2],"_r2v2b":[4,-3],"_r2v3t":[5,-2],"_r2v3b":[5,-3],"_r4a":[4,-4],"_r4b":[7,-4],"_r4c":[7,-5],"_r4d":[4,-5],"_r4v0t":[4,-4],"_r4v0b":[4,-5],"_r4v1t":[5,-4],"_r4v1b":[5,-5],"_r4v2t":[6,-4],"_r4v2b":[6,-5],"_r4v3t":[7,-4],"_r4v3b":[7,-5],"_r5a":[5,-5],"_r5b":[8,-5],"_r5c":[8,-6],"_r5d":[5,-6],"_r5v0t":[5,-5],"_r5v0b":[5,-6],"_r5v1t":[6,-5],"_r5v1b":[6,-6],"_r5v2t":[7,-5],"_r5v2b":[7,-6],"_r5v3t":[8,-5],"_r5v3b":[8,-6]},"seg":[["_r0a","_r0b"],["_r0d","_r0c"],["_r0v0t","_r0v0b"],["_r0v1t","_r0v1b"],["_r0v2t","_r0v2b"],["_r0v3t","_r0v3b"],["_r1a","_r1b"],["_r1d","_r1c"],["_r1v0t","_r1v0b"],["_r1v1t","_r1v1b"],["_r1v2t","_r1v2b"],["_r1v3t","_r1v3b"],["_r2a","_r2b"],["_r2d","_r2c"],["_r2v0t","_r2v0b"],["_r2v1t","_r2v1b"],["_r2v2t","_r2v2b"],["_r2v3t","_r2v3b"],["_r4a","_r4b"],["_r4d","_r4c"],["_r4v0t","_r4v0b"],["_r4v1t","_r4v1b"],["_r4v2t","_r4v2b"],["_r4v3t","_r4v3b"],["_r5a","_r5b"],["_r5d","_r5c"],["_r5v0t","_r5v0b"],["_r5v1t","_r5v1b"],["_r5v2t","_r5v2b"],["_r5v3t","_r5v3b"]],"txt":[{"at":[-0.6,-0.5],"t":"1"},{"at":[0.4,-1.5],"t":"2"},{"at":[1.4,-2.5],"t":"3"},{"at":[4.4,-5.5],"t":"n"},{"at":[4.2,-3.5],"t":"⋱"}],"w":280}
@opts
A) 57
B) 66
C) 54
D) 60
E) 63
@ans D
@idea
Se busca una **fórmula del número de rectángulos en función de $n$** (las filas) contando por tipos: los que caben en una fila y los que ocupan dos o tres filas, aprovechando que dos filas seguidas comparten 2 columnas y tres filas seguidas comparten 1 columna. Luego se iguala a 195.
@pista
Dentro de una fila hay 6 rectángulos (3 casillas, 2 de dos casillas y 1 de tres). Entre dos filas seguidas, ¿cuántos rectángulos nuevos aparecen?
@trad
Cuenta los rectángulos por tipo, con $n\ge2$ filas:

- **Dentro de cada fila:** $3+2+1=6$ rectángulos, en total $6n$.
- **Ocupando dos filas seguidas:** comparten 2 columnas, así que hay 2 rectángulos verticales de $1\times2$ y 1 cuadrado de $2\times2$: $3$ por cada par de filas, en total $3(n-1)$.
- **Ocupando tres filas seguidas:** comparten 1 columna: 1 rectángulo vertical de $1\times3$ por cada trío, en total $n-2$.
- Cuatro filas seguidas ya no comparten ninguna columna.

$$R(n)=6n+3(n-1)+(n-2)=10n-5$$

(Comprobación al contar figuras pequeñas una por una: con 2 filas hay 15 rectángulos; con 3, 25; con 4, 35.)

Con 195 rectángulos:

$$10n-5=195\;\Rightarrow\;n=20\ \text{filas}$$

Casillas: $3\cdot20=60$.

Las trampas: 66 sale de no contar los rectángulos de tres filas ($9n-3=195$, $n=22$), que es también lo que resulta si se generaliza el salto de 6 a 15 en lugar del de 15 a 25; 57 sale de resolver $10n+5=195$ ($n=19$).

**Respuesta: 60 casillas (D).**
@fast
Con 2, 3 y 4 filas hay 15, 25 y 35 rectángulos: cada fila nueva agrega 10. Entonces $R=10n-5$; $10n-5=195$ da $n=20$ y hay $3\cdot20=60$ casillas.

@ejercicio
id: rm-conteo-figuras-p04
tema: rm-conteo-figuras
nivel: 4
pred: 2027-I
@q
Observa las tres figuras.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[4,0],"_c":[4,4],"_d":[0,4],"_e":[2,6.5]},"seg":[["_a","_b"],["_b","_c"],["_c","_d"],["_d","_a"],["_a","_c"],["_b","_d"],["_d","_e"],["_e","_c"]],"w":150,"cap":"Figura 1"}
@fig {"t":"geo","pts":{"_a":[0,0],"_b":[6,0],"_c":[3,5.196],"_ma":[4.5,2.598],"_mb":[1.5,2.598],"_mc":[3,0]},"seg":[["_a","_b"],["_b","_c"],["_c","_a"],["_a","_ma"],["_b","_mb"],["_c","_mc"]],"w":150,"cap":"Figura 2 (triángulo con sus tres medianas)"}
@fig {"t":"geo","pts":{"_v0":[0,3],"_v1":[-2.853,0.927],"_v2":[-1.763,-2.427],"_v3":[1.763,-2.427],"_v4":[2.853,0.927]},"seg":[["_v0","_v1"],["_v0","_v2"],["_v0","_v3"],["_v0","_v4"],["_v1","_v2"],["_v1","_v3"],["_v1","_v4"],["_v2","_v3"],["_v2","_v4"],["_v3","_v4"]],"w":150,"cap":"Figura 3 (pentágono con sus diagonales)"}

Determina el valor de verdad de las siguientes proposiciones (un trazo continuo es sin levantar el lápiz ni pasar dos veces por una misma línea):

I. La figura 1 se puede dibujar de un solo trazo empezando en cualquiera de sus vértices.

II. La figura 2 tiene exactamente seis puntos impares.

III. La figura 3 se puede dibujar de un solo trazo, terminando en el mismo punto en que se empezó.
@opts
A) VVV
B) VVF
C) FFV
D) FVF
E) FVV
@ans E
@idea
Es la regla de los **trazos continuos** (Euler): un punto es **impar** si en él concurren un número impar de líneas. Una figura se dibuja de un solo trazo solo si tiene **0 o 2** puntos impares; con 2, el trazo debe **empezar en uno y terminar en el otro**; con 0, se puede empezar en cualquier punto y se termina en el mismo.
@pista
Cuenta las líneas que llegan a cada punto, incluidos los cruces interiores (en la figura 1 el cruce de las diagonales y en la figura 3 los cinco cruces de la estrella).
@trad
**Figura 1** (cuadrado con sus diagonales y un techo). A las esquinas de abajo llegan 3 líneas (impares); a las de arriba, 4; a la punta del techo, 2; al cruce de las diagonales, 4. Hay **2 puntos impares**: se puede dibujar de un solo trazo, pero **solo** empezando en una esquina de abajo y terminando en la otra. Empezando, por ejemplo, en la punta del techo no se puede. **I es falsa.**

**Figura 2** (triángulo con sus tres medianas). A cada vértice llegan 3 líneas (dos lados y una mediana) y a cada punto medio de un lado también 3 (las dos mitades del lado y la mediana). El baricentro recibe 6 líneas (par). Hay $3+3=6$ puntos impares. **II es verdadera** (por eso no se puede dibujar de un solo trazo).

**Figura 3** (pentágono con todas sus diagonales). A cada vértice llegan 4 líneas (2 lados y 2 diagonales) y a cada uno de los 5 cruces de la estrella, 4. **No hay puntos impares**: se dibuja de un solo trazo y se termina donde se empezó. **III es verdadera.**

**Respuesta: FVV (E).**
@fast
Puntos impares: figura 1, dos (se traza, pero empezando en uno de ellos); figura 2, seis (no se traza); figura 3, ninguno (se traza en circuito cerrado). Solo la secuencia F, V, V es coherente.

@ejercicio
id: rm-conteo-figuras-p05
tema: rm-conteo-figuras
nivel: 4
pred: 2027-I
@q
Con palitos de fósforo iguales se forma un triángulo dividido en triangulitos, como el de la figura, que tiene 4 palitos en la base. Si siguiendo el mismo procedimiento se construye un triángulo usando en total 630 palitos, ¿cuántos triangulitos (los más pequeños) tendrá?

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[4,0],"_p2":[0.5,0.866],"_p3":[3.5,0.866],"_p4":[1,1.732],"_p5":[3,1.732],"_p6":[1.5,2.598],"_p7":[2.5,2.598],"_p8":[0,0],"_p9":[2,3.464],"_p10":[1,0],"_p11":[2.5,2.598],"_p12":[2,0],"_p13":[3,1.732],"_p14":[3,0],"_p15":[3.5,0.866],"_p16":[1,0],"_p17":[0.5,0.866],"_p18":[2,0],"_p19":[1,1.732],"_p20":[3,0],"_p21":[1.5,2.598],"_p22":[4,0],"_p23":[2,3.464]},"seg":[["_p0","_p1"],["_p2","_p3"],["_p4","_p5"],["_p6","_p7"],["_p8","_p9"],["_p10","_p11"],["_p12","_p13"],["_p14","_p15"],["_p16","_p17"],["_p18","_p19"],["_p20","_p21"],["_p22","_p23"]],"txt":[{"at":[0.5,-0.4],"t":"1"},{"at":[1.5,-0.4],"t":"2"},{"at":[2.5,-0.4],"t":"3"},{"at":[3.5,-0.4],"t":"4"}],"w":260}
@opts
A) 400
B) 420
C) 210
D) 441
E) 380
@ans A
@idea
Se busca la **ley de formación**: con $n$ palitos en la base, los triangulitos que apuntan hacia arriba son $1+2+\cdots+n=\frac{n(n+1)}{2}$ y **cada palito pertenece a exactamente uno de ellos**. Así, los palitos son $3\cdot\frac{n(n+1)}{2}$. Con el total se despeja $n$ y luego se cuentan los triangulitos.
@pista
En la figura de 4 palitos de base, cuenta los palitos: deben ser 30. ¿Cuántos triangulitos hacia arriba hay?
@trad
**Palitos con $n$ en la base.** Los triangulitos que apuntan hacia arriba forman filas de $1, 2, 3, \ldots, n$, en total $\dfrac{n(n+1)}{2}$. Cada palito es lado de exactamente uno de ellos (los que apuntan hacia abajo no tienen palitos propios), así que:

$$P(n)=3\cdot\frac{n(n+1)}{2}$$

Comprobación con la figura: $P(4)=3\cdot10=30$ palitos (se cuentan 12 horizontales y 18 inclinados).

**Base del triángulo grande.**

$$\frac{3n(n+1)}{2}=630\;\Rightarrow\;n(n+1)=420=20\cdot21\;\Rightarrow\;n=20$$

**Triangulitos.** Las filas tienen $1, 3, 5, \ldots$ triangulitos (los impares), y con 20 filas:

$$1+3+5+\cdots+39=20^2=400$$

(Otra forma: $\frac{20\cdot21}{2}=210$ hacia arriba y $\frac{20\cdot19}{2}=190$ hacia abajo; $210+190=400$.)

Las trampas: 210 cuenta solo los que apuntan hacia arriba; 420 es el valor de $n(n+1)$, no de los triangulitos; 441 y 380 usan $(n+1)^2$ y $n(n-1)$.

**Respuesta: 400 (A).**
@fast
$630=3\cdot\frac{n(n+1)}{2}\Rightarrow n(n+1)=420\Rightarrow n=20$. Un triángulo de lado $n$ tiene $n^2$ triangulitos: $400$.

@ejercicio
id: rm-conteo-figuras-p06
tema: rm-conteo-figuras
nivel: 5
pred: 2027-I
@q
Las figuras $F_1$, $F_2$, $F_3$, … se construyen así: un triángulo con dos segmentos que parten de su vértice superior hasta la base y, en la figura $F_n$, con $n-1$ segmentos paralelos a la base que lo dividen en $n$ franjas de igual altura.

@fig {"t":"geo","pts":{"_a1":[0,6],"_l1":[-6,0],"_r1":[6,0],"_c11":[-2,0],"_c12":[2,0],"_a2":[15,6],"_l2":[9,0],"_r2":[21,0],"_c21":[13,0],"_c22":[17,0],"_h21a":[12,3],"_h21b":[18,3],"_a3":[30,6],"_l3":[24,0],"_r3":[36,0],"_c31":[28,0],"_c32":[32,0],"_h31a":[26,2],"_h31b":[34,2],"_h32a":[28,4],"_h32b":[32,4]},"seg":[["_a1","_l1"],["_a1","_r1"],["_l1","_r1"],["_a1","_c11"],["_a1","_c12"],["_a2","_l2"],["_a2","_r2"],["_l2","_r2"],["_a2","_c21"],["_a2","_c22"],["_h21a","_h21b"],["_a3","_l3"],["_a3","_r3"],["_l3","_r3"],["_a3","_c31"],["_a3","_c32"],["_h31a","_h31b"],["_h32a","_h32b"]],"txt":[{"at":[0,-1.3],"t":"F1"},{"at":[15,-1.3],"t":"F2"},{"at":[30,-1.3],"t":"F3"}],"w":440}

¿En qué figura el número de cuadriláteros es el quíntuple del número de triángulos?
@opts
A) $F_9$
B) $F_6$
C) $F_{11}$
D) $F_{12}$
E) $F_{10}$
@ans C
@idea
Se cuentan triángulos y cuadriláteros de $F_n$ **en función de $n$**. Del vértice superior salen 4 rectas (los dos lados y los dos segmentos). Cada horizontal (la base incluida) forma triángulos con pares de esas rectas, y cada **par de horizontales** forma cuadriláteros (trapecios) con pares de esas rectas.
@pista
En $F_n$ hay $n$ horizontales contando la base. ¿Cuántos pares de rectas que salen del vértice hay? ¿Y cuántos pares de horizontales?
@trad
Del vértice superior salen 4 rectas: pares posibles $\dbinom42=6$.

**Triángulos.** Cada triángulo tiene su vértice arriba, dos lados sobre un par de esas rectas y el tercer lado sobre una horizontal. Hay $n$ horizontales (con la base):

$$T(n)=6n$$

**Cuadriláteros.** Cada uno es un trapecio limitado por dos horizontales y por un par de rectas del vértice. Pares de horizontales: $\dbinom{n}{2}$.

$$C(n)=6\cdot\frac{n(n-1)}{2}=3n(n-1)$$

Comprobación con las figuras dibujadas: $F_1$: 6 triángulos y 0 cuadriláteros; $F_2$: 12 y 6; $F_3$: 18 y 18 (se confirmaron contando uno por uno).

**Condición:** $C(n)=5\,T(n)$:

$$3n(n-1)=5\cdot6n\;\Rightarrow\;n-1=10\;\Rightarrow\;n=11$$

En $F_{11}$ hay $66$ triángulos y $330=5\cdot66$ cuadriláteros.

Las trampas: $F_9$ sale de contar los pares de horizontales como $\binom{n+1}{2}$ (como si el vértice fuera otra horizontal); $F_6$ sale de no dividir entre 2 al contar los pares de horizontales.

**Respuesta: $F_{11}$ (C).**
@fast
$T=6n$ y $C=6\binom n2=3n(n-1)$. $C=5T\Rightarrow3(n-1)=30\Rightarrow n=11$.
