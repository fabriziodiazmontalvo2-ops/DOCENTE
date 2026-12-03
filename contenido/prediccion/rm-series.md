@ejercicio
id: rm-series-p01
tema: rm-series
nivel: 3
pred: 2027-I
@q
A una fiesta de promoción en Huancayo asistieron 61 personas. La primera dama bailó con 4 varones, la segunda con 5, la tercera con 6, y así sucesivamente, hasta que la última dama bailó con todos los varones. Si cada dama bailó una sola pieza con cada uno de esos varones, ¿cuántas piezas se bailaron en total?
@opts
A) 528
B) 435
C) 928
D) 522
E) 551
@ans D
@idea
Se aplica **Series aritméticas**: la cantidad de parejas de cada dama crece de 1 en 1, y el último término (todos los varones) amarra el número de damas con el de varones. El total pedido es la suma de una progresión aritmética.
@pista
Si hay $n$ damas, la dama número $k$ bailó con $k+3$ varones. ¿Con cuántos bailó la última?
@trad
Sea $n$ el número de damas. La dama $k$ bailó con $k+3$ varones, así que la última (la $n$) bailó con $n+3$ varones, que son **todos** los varones.

Total de personas: $n+(n+3)=61\Rightarrow n=29$ damas y $32$ varones.

Piezas bailadas: $4+5+6+\dots+32$, una progresión de 29 términos:

$$S=\frac{(4+32)\cdot 29}{2}=18\cdot 29=522$$

Comprobación: $1+2+\dots+32=528$ y le quitamos $1+2+3=6$: $528-6=522$.

Las trampas: 528 suma desde 1; 435 es $1+2+\dots+29$ (olvida el $+3$); 928 supone que cada dama bailó con los 32 varones.

**Respuesta: 522 (D).**
@fast
$2n+3=61\Rightarrow n=29$. Suma de 4 a 32: $\dfrac{32\cdot 33}{2}-6=522$.

@ejercicio
id: rm-series-p02
tema: rm-series
nivel: 4
pred: 2027-I
@q
Calcula el valor de

$$S=\underbrace{3\times 30+5\times 28+7\times 26+9\times 24+\cdots}_{15\ \text{sumandos}}$$
@opts
A) 2 960
B) 2 898
C) 3 060
D) 2 450
E) 2 860
@ans A
@idea
Se aplica **Sumatorias notables**: cada sumando es el producto de dos progresiones aritméticas, así que su término general es cuadrático. Se desarrolla y se usan $\sum k$ y $\sum k^2$.
@pista
El primer factor es $2k+1$ y el segundo, $32-2k$. Multiplícalos y separa la suma.
@trad
Término general: primer factor $3,\,5,\,7,\dots\Rightarrow 2k+1$; segundo factor $30,\,28,\,26,\dots\Rightarrow 32-2k$. El sumando 15 es $31\times 2$.

$$(2k+1)(32-2k)=-4k^2+62k+32$$

Comprobación: $k=1$ da $-4+62+32=90=3\times 30$ y $k=2$ da $-16+124+32=140=5\times 28$.

Con $\sum_{k=1}^{15}k=120$ y $\sum_{k=1}^{15}k^2=\dfrac{15\cdot 16\cdot 31}{6}=1\,240$:

$$S=-4(1\,240)+62(120)+32(15)=-4\,960+7\,440+480=2\,960$$

Las trampas: 2 898 suma solo 14 sumandos; 2 450 usa $30-2k$ como segundo factor (corre un lugar la sucesión).

**Respuesta: 2 960 (A).**

@ejercicio
id: rm-series-p03
tema: rm-series
nivel: 4
pred: 2027-I
@q
Si $S_n=1+3+5+\cdots$ ($n$ sumandos) y

$$S_1+S_2+S_3+\cdots+S_{15}=\overline{abcd}$$

calcula $a+b+c+d$.
@opts
A) 9
B) 14
C) 7
D) 20
E) 13
@ans C
@idea
Se aplica **Series notables**: la suma de los $n$ primeros impares es $n^2$, así que la suma pedida es la suma de los cuadrados de 1 a 15, con la fórmula $\dfrac{n(n+1)(2n+1)}{6}$.
@pista
Calcula $S_1$, $S_2$ y $S_3$: $1$, $1+3$, $1+3+5$. ¿Qué números son?
@trad
$S_1=1$, $S_2=4$, $S_3=9$: en general, $S_n=n^2$ (suma de los $n$ primeros impares).

$$S_1+S_2+\cdots+S_{15}=1^2+2^2+\cdots+15^2=\frac{15\cdot 16\cdot 31}{6}=1\,240$$

Entonces $\overline{abcd}=1\,240$: $a=1$, $b=2$, $c=4$, $d=0$, y $a+b+c+d=7$.

Las trampas: 14 sale si se toma $S_n$ como suma de naturales ($1+2+\dots+n$), lo que da 680; 9 es la suma de cifras de 225, la suma de los 15 primeros impares; 20 corresponde a sumar hasta $S_{16}$ (1 496).

**Respuesta: 7 (C).**

@ejercicio
id: rm-series-p04
tema: rm-series
nivel: 4
pred: 2027-I
@q
Con todos los alumnos de un colegio de Chupaca se forma un triángulo compacto: 1 alumno en la primera fila, 2 en la segunda, 3 en la tercera, y así sucesivamente. Si con el mismo número de filas se quisiera formar un cuadrado compacto, harían falta 66 alumnos. ¿Cuántos alumnos tiene el colegio?
@opts
A) 66
B) 91
C) 144
D) 156
E) 78
@ans E
@idea
Se aplica **Series aritméticas en arreglos**: un triángulo compacto de $n$ filas tiene $1+2+\dots+n=\dfrac{n(n+1)}{2}$ personas, y un cuadrado de $n$ filas tiene $n^2$. «Harían falta» es la diferencia entre ambos.
@pista
Plantea $n^2-\dfrac{n(n+1)}{2}=66$ y simplifica antes de resolver.
@trad
Sea $n$ el número de filas. Alumnos: $\dfrac{n(n+1)}{2}$. Cuadrado de $n$ filas: $n^2$.

$$n^2-\frac{n(n+1)}{2}=66\;\Rightarrow\;\frac{n(n-1)}{2}=66\;\Rightarrow\;n(n-1)=132=12\cdot 11$$

Luego $n=12$ filas y los alumnos son $\dfrac{12\cdot 13}{2}=78$.

Comprobación: el cuadrado necesita $12^2=144$ alumnos y faltan $144-78=66$.

Las trampas: 144 es el cuadrado, no el colegio; 91 usa 13 filas.

**Respuesta: 78 (E).**
@fast
Lo que le falta al triángulo para ser cuadrado es otro triángulo de $n-1$ filas: $\dfrac{(n-1)n}{2}=66\Rightarrow n=12$. Alumnos: $66+12=78$ (el triángulo de 12 filas tiene 12 alumnos más que el de 11).

@ejercicio
id: rm-series-p05
tema: rm-series
nivel: 4
pred: 2027-I
@q
Una panadería de Huancayo premia a sus clientes. La primera vez que Lucía compra, lleva 2 panes y le regalan 1; la segunda vez compra 6 y le regalan 2; la tercera vez compra 12 y le regalan 3; y así sucesivamente. ¿Cuántos panes habrá recibido en total cuando haya comprado por vigésima vez?
@opts
A) 3 080
B) 3 290
C) 2 870
D) 3 500
E) 3 311
@ans B
@idea
Se aplica **Sumatorias con término general cuadrático**: en la compra $k$ lleva $k(k+1)$ panes y le regalan $k$. Lo que recibe en cada visita es $k^2+2k$, y se suman 20 visitas con $\sum k^2$ y $\sum k$.
@pista
Las compras son $1\cdot 2$, $2\cdot 3$, $3\cdot 4$, … ¿Cuántos panes recibe en total en la visita $k$?
@trad
En la visita $k$ compra $k(k+1)$ panes (2, 6, 12, …) y le regalan $k$: recibe $k(k+1)+k=k^2+2k$.

Total de 20 visitas:

$$\sum_{k=1}^{20}(k^2+2k)=\frac{20\cdot 21\cdot 41}{6}+2\cdot\frac{20\cdot 21}{2}=2\,870+420=3\,290$$

Comprobación: $k^2+2k=(k+1)^2-1$, así que el total es $(2^2+3^2+\dots+21^2)-20=(3\,311-1)-20=3\,290$.

Las trampas: 3 080 cuenta solo los panes comprados; 2 870 es $\sum k^2$; 3 311 es $1^2+2^2+\dots+21^2$.

**Respuesta: 3 290 (B).**
@fast
En la visita $k$ recibe $(k+1)^2-1$: total $=\left(\sum_{j=1}^{21}j^2-1\right)-20=\dfrac{21\cdot 22\cdot 43}{6}-21=3\,311-21=3\,290$.

@ejercicio
id: rm-series-p06
tema: rm-series
nivel: 5
pred: 2027-I
@q
Si $f\!\left(\dfrac{6}{x}-1\right)=x$ para todo $x\ne 0$, calcula

$$S=f(1)+f(5)+f(17)+f(53)+\cdots\qquad(8\ \text{sumandos})$$
@opts
A) $\dfrac{3^8-1}{2\cdot 3^6}$
B) $\dfrac{3^9-1}{2\cdot 3^7}$
C) $\dfrac{3^7-1}{2\cdot 3^5}$
D) $\dfrac{3^8-1}{3^7}$
E) $\dfrac{3^8+1}{2\cdot 3^6}$
@ans A
@idea
Se combinan **cambio de variable** y **serie geométrica**: primero se despeja la regla de $f$ y después se nota que los argumentos $1;\,5;\,17;\,53$ siguen la ley «triplicar y sumar 2», lo que vuelve los valores de $f$ una progresión geométrica de razón $\dfrac13$.
@pista
Llama $m=\dfrac{6}{x}-1$ y despeja $x$ en función de $m$. Luego mira qué valen $m+1$ en los argumentos dados.
@trad
Si $m=\dfrac{6}{x}-1$, entonces $m+1=\dfrac{6}{x}$ y $x=\dfrac{6}{m+1}$. Así, $f(m)=\dfrac{6}{m+1}$.

Los argumentos cumplen $m_{k+1}=3m_k+2$: $1,\ 5,\ 17,\ 53,\ 161,\ 485,\ 1\,457,\ 4\,373$. Por eso $m_k+1=2\cdot 3^{\,k-1}$: $2,\ 6,\ 18,\ 54,\dots$

Los sumandos son $f(m_k)=\dfrac{6}{2\cdot 3^{\,k-1}}$: $3,\ 1,\ \dfrac13,\ \dfrac19,\dots$, una progresión geométrica de primer término 3 y razón $\dfrac13$, con 8 términos:

$$S=3\cdot\frac{1-\left(\frac13\right)^8}{1-\frac13}=\frac92\left(1-\frac{1}{3^8}\right)=\frac{3^2\,(3^8-1)}{2\cdot 3^8}=\frac{3^8-1}{2\cdot 3^6}$$

Comprobación numérica: $\dfrac{6\,560}{1\,458}=\dfrac{3\,280}{729}\approx 4{,}499$, y sumando directamente $3+1+\dfrac13+\dots+\dfrac{1}{729}$ se obtiene lo mismo.

Las trampas: B y C corresponden a 9 y 7 sumandos; E cambia el signo del 1.

**Respuesta: $\dfrac{3^8-1}{2\cdot 3^6}$ (A).**
