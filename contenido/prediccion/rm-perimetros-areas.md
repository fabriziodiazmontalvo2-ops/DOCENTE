@ejercicio
id: rm-perimetros-areas-p01
tema: rm-perimetros-areas
nivel: 3
pred: 2027-I
@q
La figura es un cuadrado dividido en 16 cuadraditos iguales. Se ha sombreado el cuadrilátero cuyos vértices están sobre los lados del cuadrado, en los puntos que muestra la cuadrícula. ¿Qué porcentaje del área total representa la región sombreada?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[4,0],"_c":[4,4],"_d":[0,4],"_v1b":[1,0],"_v1t":[1,4],"_v2b":[2,0],"_v2t":[2,4],"_v3b":[3,0],"_v3t":[3,4],"_h1l":[0,1],"_h1r":[4,1],"_h2l":[0,2],"_h2r":[4,2],"_h3l":[0,3],"_h3r":[4,3]},"seg":[["_a","_b"],["_b","_c"],["_c","_d"],["_d","_a"],["_v1b","_v1t"],["_v2b","_v2t"],["_v3b","_v3t"],["_h1l","_h1r"],["_h2l","_h2r"],["_h3l","_h3r"],["_v1b","_h1r","bold"],["_h1r","_v3t","bold"],["_v3t","_h3l","bold"],["_h3l","_v1b","bold"]],"shade":[["_v1b","_h1r","_v3t","_h3l"]],"w":220}
@opts
A) 37,5 %
B) 40 %
C) 50 %
D) 56,25 %
E) 62,5 %
@ans E
@idea
Es un **área por diferencia**: la región sombreada es el cuadrado grande menos cuatro triángulos rectángulos blancos, cuyos catetos se leen en la cuadrícula. Luego se compara con el total de 16 cuadraditos.
@pista
Toma el lado de cada cuadradito como 1. Cada triángulo blanco de las esquinas tiene catetos 1 y 3.
@trad
Toma el lado de cada cuadradito como 1: el cuadrado grande mide $4\times4=16$.

Las cuatro esquinas blancas son triángulos rectángulos iguales, de catetos 1 y 3:

$$4\cdot\frac{1\cdot3}{2}=6$$

Área sombreada: $16-6=10$.

Comprobación por otro camino: la región sombreada es un cuadrado inclinado cuyo lado es la hipotenusa de esos triángulos, $\ell^2=1^2+3^2=10$.

Porcentaje:

$$\frac{10}{16}\cdot100\,\%=62{,}5\,\%$$

Las trampas: 37,5 % es la parte blanca ($\frac{6}{16}$); 50 % supone que los vértices están en los puntos medios de los lados; 56,25 % toma como lado 3 ($\frac{9}{16}$); 40 % divide entre los 25 puntos de la cuadrícula en vez de entre los 16 cuadraditos.

**Respuesta: 62,5 % (E).**
@fast
Lado del cuadrado inclinado: $\ell^2=1^2+3^2=10$. Porcentaje: $\frac{10}{16}=\frac58=62{,}5\,\%$.

@ejercicio
id: rm-perimetros-areas-p02
tema: rm-perimetros-areas
nivel: 4
pred: 2027-I
@q
Don Teodoro quiere cercar el jardín de su casa, en Concepción, con 60 m de malla. La casa ocupa la esquina superior derecha y sus paredes no necesitan malla, de modo que la malla solo va por los lados marcados con trazo grueso. ¿Cuál es el área máxima que puede tener el jardín (región sombreada)?

@fig {"t":"geo","pts":{"_P0":[0,0],"_P1":[6,0],"_P2":[6,3],"_H1":[3,3],"_P4":[3,4.5],"_P3":[0,4.5],"_H2":[6,4.5]},"seg":[["_P0","_P1","bold"],["_P1","_P2","bold"],["_P0","_P3","bold"],["_P3","_P4","bold"],["_H1","_P2"],["_P2","_H2"],["_H2","_P4"],["_P4","_H1"]],"fill":[["_P0","_P1","_P2","_H1","_P4","_P3"]],"len":[["_P0","_P1","2a"],["_P1","_P2","2b"],["_P0","_P3","3b"],["_P3","_P4","a"]],"txt":[{"at":[4.5,3.75],"t":"CASA"},{"at":[2.2,1.6],"t":"Jardín"}],"w":320}
@opts
A) 300 m²
B) 360 m²
C) 240 m²
D) 281,25 m²
E) 187,5 m²
@ans A
@idea
Es un **máximo con cerca fija**: la malla da una relación entre $a$ y $b$ (una suma fija) y el área del jardín es un producto de $a$ y $b$. Un producto de dos cantidades cuya suma es fija es máximo cuando esas cantidades son iguales.
@pista
De la figura: la casa mide $2a-a=a$ de ancho y $3b-2b=b$ de alto. Suma los cuatro lados con malla y calcula el área del jardín como el rectángulo grande menos la casa.
@trad
**Malla.** Recorre los lados gruesos: $2a$ (abajo), $2b$ (derecha), $3b$ (izquierda) y $a$ (arriba):

$$2a+2b+3b+a=3a+5b=60$$

**Área del jardín.** El rectángulo grande mide $2a\times3b$ y la casa, $a\times b$:

$$S=2a\cdot3b-a\cdot b=5ab$$

**Máximo.** Las cantidades $3a$ y $5b$ suman 60, así que su producto es máximo cuando son iguales: $3a=5b=30$, es decir, $a=10$ y $b=6$.

$$S_{\max}=5\cdot10\cdot6=300\ \text{m}^2$$

Comprobación por la parábola: de la malla, $5b=60-3a$, así que $S=a(60-3a)=60a-3a^2$, cuyo vértice está en $a=\frac{60}{6}=10$, con $S=600-300=300$.

Las trampas: 360 es el área de todo el rectángulo, con la casa incluida ($6ab$); 240 olvida el rectángulo de arriba a la izquierda ($4ab$); 281,25 supone que el máximo se da con $a=b$ ($8a=60$); 187,5 pone malla en todo el contorno del rectángulo, como si la casa no estuviera ($2(2a+3b)=60$).

**Respuesta: 300 m² (A).**
@fast
$S=5ab=\dfrac{(3a)(5b)}{3}$ y $(3a)(5b)$ es máximo con $30\cdot30=900$. Entonces $S_{\max}=\dfrac{900}{3}=300$.

@ejercicio
id: rm-perimetros-areas-p03
tema: rm-perimetros-areas
nivel: 4
pred: 2027-I
@q
Un alambre de 34 cm se corta en dos trozos. Con el trozo de longitud $x$ se forma un cuadrado y con el otro, un rectángulo cuyo largo es el doble de su ancho.

@fig {"t":"geo","pts":{"_A":[0,4],"_M":[7,4],"_B":[17,4],"_s1":[1.5,0],"_s2":[3.25,0],"_s3":[3.25,1.75],"_s4":[1.5,1.75],"_r1":[8,0],"_r2":[11.333,0],"_r3":[11.333,1.667],"_r4":[8,1.667]},"seg":[["_A","_M","bold"],["_M","_B","bold"],["_s1","_s2"],["_s2","_s3"],["_s3","_s4"],["_s4","_s1"],["_r1","_r2"],["_r2","_r3"],["_r3","_r4"],["_r4","_r1"]],"dots":["_A","_M","_B"],"len":[["_A","_M","x"],["_M","_B","34 − x"],["_r1","_r2","2k"],["_r2","_r3","k"]],"w":340}

Determina $x$, en cm, para que la suma de las áreas del cuadrado y del rectángulo sea mínima.
@opts
A) 17
B) 16
C) 18
D) 12
E) 20
@ans B
@idea
Cada trozo es el **perímetro** de su figura. El área total queda como una **función cuadrática** de $x$ que abre hacia arriba: su mínimo está en el vértice. Ojo: como las figuras no son iguales, el mínimo **no** está en la mitad del alambre.
@pista
Si el rectángulo tiene ancho $k$ y largo $2k$, su perímetro es $6k=34-x$. ¿Cuál es su área en función de $x$?
@trad
**Cuadrado:** lado $\dfrac{x}{4}$, área $\dfrac{x^2}{16}$.

**Rectángulo:** $6k=34-x$, así que $k=\dfrac{34-x}{6}$ y su área es $k\cdot2k=2k^2=\dfrac{(34-x)^2}{18}$.

**Área total:**

$$S(x)=\frac{x^2}{16}+\frac{(34-x)^2}{18}$$

Multiplica por 144 para quitar denominadores:

$$144\,S=9x^2+8(34-x)^2=17x^2-544x+9\,248$$

Vértice de la parábola: $x=\dfrac{544}{2\cdot17}=16$.

Comprobación: $S(16)=16+18=34$ (cuadrado de 4 cm de lado y rectángulo de 3 cm por 6 cm), mientras que $S(17)\approx34{,}12$ y $S(18)\approx34{,}47$. Además $S(12)=S(20)\approx35{,}89$: valores simétricos alrededor del vértice 16.

Las trampas: 17 corta el alambre por la mitad, lo que solo funciona con dos figuras iguales; 18 es el trozo del rectángulo (se intercambiaron los trozos); 12 y 20 dan la misma área, así que ninguno puede ser el mínimo.

**Respuesta: 16 (B).**
@fast
Para $S=\dfrac{x^2}{m}+\dfrac{(L-x)^2}{n}$ el mínimo reparte el alambre en la razón de los denominadores: $x:(34-x)=16:18$. Entonces $x=34\cdot\dfrac{16}{34}=16$.

@ejercicio
id: rm-perimetros-areas-p04
tema: rm-perimetros-areas
nivel: 4
pred: 2027-I
@q
En el triángulo rectángulo $ABC$, recto en $B$, el ángulo $BAC$ mide 60° y la hipotenusa $AC$ mide 12 cm. Se inscribe el rectángulo $BNPM$ (región sombreada), con $M$ en $AB$, $N$ en $BC$ y $P$ en $AC$, como muestra la figura. ¿Cuál es el área máxima que puede tener la región sombreada?

@fig {"t":"geo","pts":{"A":[0,6],"B":[0,0],"C":[10.392,0],"M":[0,3.691],"N":[4,0],"P":[4,3.691]},"seg":[["A","B"],["B","C"],["C","A"],["M","P"],["P","N"]],"shade":[["B","N","P","M"]],"ang":[{"v":"A","a":"B","b":"C","t":"60°"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","C","12 cm"]],"w":320}
@opts
A) $5\sqrt3\ \text{cm}^2$
B) $8\sqrt3\ \text{cm}^2$
C) $9\sqrt3\ \text{cm}^2$
D) $18\sqrt3\ \text{cm}^2$
E) $27\sqrt3\ \text{cm}^2$
@ans C
@idea
Es un **triángulo notable de 30° y 60°**: con la hipotenusa salen los catetos. El rectángulo tiene un vértice libre $P$ sobre la hipotenusa, y el triángulo pequeño $PNC$ es **semejante** al grande. Así el área queda en función de una sola variable y su máximo sale con la regla de la suma fija.
@pista
$AB=AC\cos60°$ y $BC=AC\sin60°$. Si $BN=x$, el triángulo $PNC$ tiene un ángulo de 30° en $C$: ¿cuánto mide $NP$?
@trad
**Catetos.** $AB=12\cos60°=6$ y $BC=12\sin60°=6\sqrt3$.

**Lados del rectángulo.** Sea $BN=x$, de modo que $NC=6\sqrt3-x$. En el triángulo rectángulo $PNC$ el ángulo en $C$ mide 30°:

$$NP=NC\cdot\tan30°=\frac{6\sqrt3-x}{\sqrt3}$$

**Área:**

$$S=x\cdot\frac{6\sqrt3-x}{\sqrt3}$$

Los factores $x$ y $6\sqrt3-x$ suman $6\sqrt3$ (fijo), así que su producto es máximo cuando son iguales: $x=3\sqrt3$. Entonces $NP=3$ y

$$S_{\max}=3\sqrt3\cdot3=9\sqrt3\ \text{cm}^2$$

Comprobación: $P$ queda en el punto medio de $AC$ y el rectángulo ocupa exactamente la mitad del triángulo, cuya área es $\frac{6\cdot6\sqrt3}{2}=18\sqrt3$.

Las trampas: $5\sqrt3$ y $8\sqrt3$ son las áreas cuando $AP=2$ y $AP=4$ (posiciones posibles, pero no la mejor); $18\sqrt3$ es el área de todo el triángulo; $27\sqrt3$ sale de usar $\tan60°$ en vez de $\tan30°$ en el vértice $C$, y es mayor que el propio triángulo.

**Respuesta: $9\sqrt3$ cm² (C).**
@fast
El mayor rectángulo con un ángulo en el vértice recto tiene su vértice libre en el punto medio de la hipotenusa: lados $\frac{AB}{2}=3$ y $\frac{BC}{2}=3\sqrt3$. Área: $9\sqrt3$.

@ejercicio
id: rm-perimetros-areas-p05
tema: rm-perimetros-areas
nivel: 5
pred: 2027-I
@q
La figura está formada por un rectángulo de 8 cm por 6 cm dividido en cuatro rectángulos iguales, y por las dos diagonales del rectángulo mayor. Una hormiga debe recorrer todas las líneas de la figura, caminando siempre sobre ellas a razón de 2 cm/s. ¿Cuál es el menor tiempo que necesita para hacerlo?

@fig {"t":"geo","pts":{"_n0_0":[0,0],"_n4_0":[4,0],"_n8_0":[8,0],"_n0_3":[0,3],"_n4_3":[4,3],"_n8_3":[8,3],"_n0_6":[0,6],"_n4_6":[4,6],"_n8_6":[8,6]},"seg":[["_n0_0","_n8_0"],["_n0_3","_n8_3"],["_n0_6","_n8_6"],["_n0_0","_n0_6"],["_n4_0","_n4_6"],["_n8_0","_n8_6"],["_n0_0","_n8_6"],["_n0_6","_n8_0"]],"txt":[{"at":[2,-0.7],"t":"4 cm"},{"at":[6,-0.7],"t":"4 cm"},{"at":[-1.1,1.5],"t":"3 cm"},{"at":[-1.1,4.5],"t":"3 cm"}],"w":300}
@opts
A) 31 s
B) 34 s
C) 35 s
D) 36 s
E) 38 s
@ans D
@idea
Es un **recorrido mínimo** (trazo de un solo recorrido, Euler). Una figura se recorre sin repetir líneas solo si tiene 0 o 2 puntos **impares**. Con más puntos impares, la hormiga debe repetir tramos: dos impares pueden ser el inicio y el final, y los demás se unen de dos en dos por los caminos **más cortos**. Recorrido mínimo $=$ longitud total $+$ tramos repetidos; el tiempo sale de dividir entre la rapidez.
@pista
Cada diagonal mide 10 cm (triángulo 6-8-10). Cuenta las líneas que llegan a las esquinas, a los puntos medios de los lados y al centro.
@trad
**Longitud total.** Hay 3 líneas horizontales de 8 cm, 3 verticales de 6 cm y 2 diagonales de 10 cm:

$$3\cdot8+3\cdot6+2\cdot10=24+18+20=62\ \text{cm}$$

**Puntos impares.**

- A cada esquina llegan 2 lados y 1 diagonal: 3 líneas, impar.
- A cada punto medio de un lado llegan 3 líneas, impar.
- Al centro llegan 8 líneas (4 de la cuadrícula y 4 mitades de diagonal), par.

Hay **8 puntos impares**. Dos de ellos serán el inicio y el final; los otros 6 forman 3 parejas que se unen repitiendo tramos.

**Tramos repetidos.** Los únicos impares a 3 cm entre sí son una esquina y el punto medio del lado vertical vecino, y como solo hay dos de esos puntos medios, se pueden aprovechar a lo más dos tramos de 3 cm. La tercera pareja necesita al menos 4 cm (una esquina y el punto medio del lado horizontal vecino). Por ejemplo, se repiten la mitad inferior del lado izquierdo, la mitad superior del lado derecho y la mitad derecha del lado inferior; la hormiga empieza en la esquina superior izquierda y termina en el punto medio del lado superior.

$$\text{Repetido: }3+3+4=10\ \text{cm}\qquad\text{Recorrido mínimo: }62+10=72\ \text{cm}$$

**Tiempo:** $\dfrac{72}{2}=36$ s.

Las trampas: 31 s no repite nada ($62\div2$); 38 s obliga a volver al punto de partida ($3+3+4+4=14$ cm repetidos); 34 s y 35 s repiten solo dos tramos y dejan sin unir una pareja de puntos impares.

**Respuesta: 36 s (D).**
@fast
$8$ impares $\Rightarrow$ $\frac{8-2}{2}=3$ tramos repetidos, los más cortos posibles: $3+3+4=10$. Recorrido: $62+10=72$ cm; tiempo: $72\div2=36$ s.
