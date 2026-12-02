@ejercicio
id: ar-razones-r01
tema: ar-razones
nivel: 3
@q
En una reunión de la academia, la razón entre varones y mujeres es de 4 a 5. Si ingresan 12 varones, la razón pasa a ser de 8 a 5. ¿Cuántas personas había inicialmente?
@opts
A) 18
B) 27
C) 36
D) 45
E) 54
@ans B
@idea
Se aplica **Razón y proporción**: la razón 4 a 5 se escribe como $4k$ y $5k$. Solo cambian los varones, así que las mujeres ($5k$) sirven de referencia para la nueva razón.
@pista
Después del ingreso: $\dfrac{4k + 12}{5k} = \dfrac{8}{5}$.
@trad
Varones $4k$ y mujeres $5k$. Tras el ingreso: $\dfrac{4k + 12}{5k} = \dfrac{8}{5}$.

$5(4k + 12) = 8 \cdot 5k \Rightarrow 20k + 60 = 40k \Rightarrow k = 3$.

Inicialmente: $4\cdot 3 = 12$ varones y $5\cdot 3 = 15$ mujeres, total 27.

Comprobación: $\dfrac{12 + 12}{15} = \dfrac{24}{15} = \dfrac{8}{5}$ ✓.

**Respuesta: 27 (B).**
@fast
Las mujeres no cambian: en la nueva razón valen 5 partes y los varones 8 partes. Los varones pasaron de 4 a 8 partes, o sea que 12 personas son 4 partes: cada parte vale 3. Total inicial: $9 \cdot 3 = 27$.

@ejercicio
id: ar-razones-r02
tema: ar-razones
nivel: 5
@q
Los números positivos $a$, $b$, $c$ y $d$ cumplen $\dfrac{a}{b} = \dfrac{b}{c} = \dfrac{c}{d}$. Si $a \cdot d = 216$ y $a + d = 35$, halla $b + c$.
@opts
A) 24
B) 28
C) 30
D) 32
E) 36
@ans C
@idea
Se aplica **Serie de razones geométricas iguales** (serie continua) y **Cuarta, tercera y media proporcional**: en una serie continua de razón $k$ los términos son $a, ak, ak^2, ak^3$ (o, con otra letra, cubos y productos de dos números).
@pista
Escribe los cuatro términos como $x^3,\ x^2y,\ xy^2,\ y^3$.
@trad
En una serie continua de tres razones los términos se pueden escribir $a = x^3$, $b = x^2 y$, $c = x y^2$, $d = y^3$ (razón $\dfrac{x}{y}$).

$a \cdot d = (xy)^3 = 216 \Rightarrow xy = 6$.

$a + d = x^3 + y^3 = 35$. Los números con producto 6 y suma de cubos 35 son $x = 2$, $y = 3$ (o al revés): $8 + 27 = 35$ ✓.

Entonces $b + c = x^2 y + x y^2 = xy(x + y) = 6 \cdot 5 = 30$.

Comprobación: $8, 12, 18, 27$ tienen razón constante $\dfrac{2}{3}$ ✓.

**Respuesta: 30 (C).**
@fast
Los términos son $8, 12, 18, 27$ porque $8 \cdot 27 = 216$ y $8 + 27 = 35$, y cada uno se obtiene del anterior multiplicando por $\dfrac{3}{2}$. Los centrales suman $12 + 18 = 30$.

@ejercicio
id: ar-razones-r03
tema: ar-razones
nivel: 6
@q
Un ciclista recorre un camino dividido en 4 tramos de igual longitud. En los tres primeros va a 30, 45 y 60 km/h y en el cuarto a una velocidad desconocida. Si su velocidad media en todo el recorrido fue de 40 km/h, ¿a qué velocidad recorrió el cuarto tramo?
@opts
A) 36 km/h
B) 40 km/h
C) 45 km/h
D) 48 km/h
E) 54 km/h
@ans A
@idea
Se aplica **Media geométrica y media armónica**: cuando las distancias son iguales, la velocidad media es la media armónica de las velocidades de los tramos.
@pista
Con distancias iguales no se promedian las velocidades, sino sus inversos.
@trad
Para 4 tramos iguales:

$$v_m = \frac{4}{\dfrac{1}{30} + \dfrac{1}{45} + \dfrac{1}{60} + \dfrac{1}{v}} = 40$$

Entonces $\dfrac{1}{30} + \dfrac{1}{45} + \dfrac{1}{60} + \dfrac{1}{v} = \dfrac{4}{40} = \dfrac{1}{10}$.

Con denominador 180: $\dfrac{6}{180} + \dfrac{4}{180} + \dfrac{3}{180} = \dfrac{13}{180}$, y $\dfrac{1}{10} = \dfrac{18}{180}$.

$\dfrac{1}{v} = \dfrac{18 - 13}{180} = \dfrac{5}{180} = \dfrac{1}{36}$, así que $v = 36$.

**Respuesta: 36 km/h (A).** La trampa 45 sale de usar la media aritmética.
@fast
Toma cada tramo de 180 km (MCM de las velocidades): demora $6$, $4$, $3$ horas y $\dfrac{180}{v}$ horas. Recorre $720$ km a 40 km/h, es decir $18$ horas. Entonces $6 + 4 + 3 + \dfrac{180}{v} = 18$ y $\dfrac{180}{v} = 5$, de donde $v = 36$.

@ejercicio
id: ar-razones-r04
tema: ar-razones
nivel: 6
@q
La razón entre los numerales de dos cifras $\overline{ab}$ y $\overline{ba}$ es $\dfrac{4}{7}$ y su media aritmética es 33. Halla $a + b$.
@opts
A) 3
B) 4
C) 5
D) 6
E) 9
@ans D
@idea
Se combinan **Razón y proporción** y **Promedio aritmético y ponderado** con la descomposición polinómica de un numeral. La razón da una relación entre las cifras y el promedio elige cuál de las soluciones es.
@pista
Escribe $7(10a + b) = 4(10b + a)$.
@trad
$\dfrac{10a + b}{10b + a} = \dfrac{4}{7} \Rightarrow 70a + 7b = 40b + 4a \Rightarrow 66a = 33b \Rightarrow b = 2a$.

Los numerales posibles son $12$ y $21$, $24$ y $42$, $36$ y $63$, $48$ y $84$.

Medias aritméticas: $16{,}5$; $33$; $49{,}5$; $66$. Solo la segunda es 33, así que son 24 y 42.

$a = 2$, $b = 4$, y $a + b = 6$.

Comprobación: $\dfrac{24}{42} = \dfrac{4}{7}$ y $\dfrac{24 + 42}{2} = 33$ ✓.

**Respuesta: 6 (D).**
@fast
Si la razón es $\dfrac{4}{7}$ los números son $4k$ y $7k$ con media $\dfrac{11k}{2} = 33$, luego $k = 6$: 24 y 42. Entonces $a + b = 2 + 4 = 6$.
