@ejercicio
id: tr-cualquier-p01
tema: tr-cualquier
nivel: 4
pred: 2027-I
@q
En el plano cartesiano, G es el baricentro del triángulo de vértices A(−7; 2), B(−1; 6) y C(−4; −2). Si el lado final del ángulo $\theta$, en posición normal, pasa por G, calcula

$$E = 2\sqrt5\,(\operatorname{sen}\theta - \cos\theta) - 4\tan\theta$$

@fig {"t":"geo","pts":{"O":[0,0],"A":[-7,2],"B":[-1,6],"C":[-4,-2],"G":[-4,2],"_X":[1.5,0],"_R":[-7.6,3.8]},"lab":{"A":"A(−7; 2)","B":"B(−1; 6)","C":"C(−4; −2)"},"seg":[["A","B"],["B","C"],["C","A"],["O","_R","accent"]],"ang":[{"v":"O","a":"_X","b":"_R","t":"θ"}],"dots":["A","B","C","G"],"labpos":{"B":"NO"},"axes":{"x":[-8,2],"y":[-3,7],"grid":true,"step":1},"w":340}
@opts
A) 4
B) −4
C) 6
D) 10
E) 8
@ans E
@idea
Las razones de un ángulo en **posición normal** se calculan con cualquier punto $(x;\,y)$ de su lado final y su radio vector $r = \sqrt{x^2 + y^2}$. El punto es el **baricentro**, cuyas coordenadas son el promedio de las de los tres vértices.
@pista
$G = \left(\dfrac{x_A + x_B + x_C}{3};\ \dfrac{y_A + y_B + y_C}{3}\right)$.
@trad
Coordenadas del baricentro:

$$G = \left(\frac{-7 - 1 - 4}{3};\ \frac{2 + 6 - 2}{3}\right) = (-4;\ 2)$$

Con $x = -4$, $y = 2$: $r = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt5$ ($\theta$ está en el segundo cuadrante).

$$\operatorname{sen}\theta = \frac{2}{2\sqrt5} = \frac{1}{\sqrt5},\qquad \cos\theta = \frac{-4}{2\sqrt5} = -\frac{2}{\sqrt5},\qquad \tan\theta = \frac{2}{-4} = -\frac12$$

Reemplaza:

$$E = 2\sqrt5\left(\frac{1}{\sqrt5} + \frac{2}{\sqrt5}\right) - 4\left(-\frac12\right) = 2\cdot 3 + 2 = 8$$

**Respuesta: 8 (E).**
@fast
Cualquier punto del lado final sirve: $(-2;\,1)$ está en el rayo OG (es la mitad de G) y su radio vector es $\sqrt5$, que simplifica el $2\sqrt5$: $E = 2\sqrt5\cdot\dfrac{1 + 2}{\sqrt5} - 4\cdot\dfrac{1}{-2} = 6 + 2 = 8$.

@ejercicio
id: tr-cualquier-p02
tema: tr-cualquier
nivel: 5
pred: 2027-I
@q
En la circunferencia trigonométrica de la figura, $\theta$ es un ángulo del tercer cuadrante y P es el extremo de su arco. La prolongación de $\overline{PO}$ corta a la recta tangente a la circunferencia en A(1; 0) en el punto T. Calcula el área de la región triangular PAT.

@fig {"t":"geo","pts":{"O":[0,0],"A":[1,0],"P":[-0.6,-0.8],"T":[1,1.333],"_t1":[1,-1.3],"_t2":[1,1.7]},"seg":[["_t1","_t2"],["T","P"]],"circ":[{"c":"O","r":1}],"shade":[["P","A","T"]],"ang":[{"v":"O","a":"A","b":"P","t":"θ","reflex":true,"r":30}],"dots":["P","T"],"axes":{"x":[-1.4,1.6],"y":[-1.4,1.8],"step":1},"w":300}
@opts
A) $\dfrac12\tan\theta\,(1 - \cos\theta)$
B) $\dfrac12\tan\theta\,(1 + \cos\theta)$
C) $-\dfrac12\tan\theta\,(1 - \cos\theta)$
D) $\dfrac12\cot\theta\,(1 - \cos\theta)$
E) $-\dfrac12\operatorname{sen}\theta\,(1 - \cos\theta)$
@ans A
@idea
En la circunferencia trigonométrica, el extremo del arco es $P(\cos\theta;\ \operatorname{sen}\theta)$ y la recta OP corta a la **tangente en A** en el punto de ordenada $\tan\theta$ (la línea tangente). Las longitudes se toman con signo cuidando el cuadrante: en el tercer cuadrante, $\cos\theta < 0$ y $\tan\theta > 0$.
@pista
Toma $\overline{AT}$ como base (vertical, sobre la recta $x = 1$). La altura es la distancia horizontal de P a esa recta.
@trad
El punto P es $(\cos\theta;\ \operatorname{sen}\theta)$. La recta OP es $y = (\tan\theta)\,x$; en la recta tangente $x = 1$ se obtiene $T(1;\ \tan\theta)$.

En el tercer cuadrante $\tan\theta > 0$, así que T queda por encima del eje $X$ y la base mide $AT = \tan\theta$.

La altura relativa a $\overline{AT}$ es la distancia de P a la recta $x = 1$: $h = 1 - \cos\theta$ (mayor que 1, porque $\cos\theta < 0$).

$$S_{PAT} = \frac{AT\cdot h}{2} = \frac12\tan\theta\,(1 - \cos\theta)$$

Las dos longitudes son positivas, así que la expresión es positiva, como debe ser un área.

**Respuesta: $\dfrac12\tan\theta\,(1 - \cos\theta)$ (A).**
@fast
Prueba con un valor: si $\cos\theta = -\frac35$ y $\operatorname{sen}\theta = -\frac45$, entonces $P(-0{,}6;\ -0{,}8)$, $T\left(1;\ \frac43\right)$ y el área es $\frac12\cdot\frac43\cdot 1{,}6 = \frac{16}{15}$. Con $\tan\theta = \frac43$: A da $\frac{16}{15}$, B da $\frac{4}{15}$, C es negativa, D da $\frac35$ y E da $\frac{16}{25}$. Solo queda A.

@ejercicio
id: tr-cualquier-p03
tema: tr-cualquier
nivel: 4
pred: 2027-I
@q
En la circunferencia trigonométrica de la figura, la recta que pasa por B(0; 1) y por el extremo P del arco $\theta$ corta al eje de abscisas en Q. Si OQ = 1,5, calcula $\cos\theta$.

@fig {"t":"geo","pts":{"O":[0,0],"B":[0,1],"P":[0.923,0.385],"Q":[1.5,0],"_A":[1,0]},"seg":[["B","Q"],["O","P","accent"]],"circ":[{"c":"O","r":1}],"ang":[{"v":"O","a":"_A","b":"P","t":"θ"}],"dots":["B","P","Q"],"axes":{"x":[-1.3,1.8],"y":[-1.3,1.4],"step":1},"w":300}
@opts
A) $\dfrac{5}{13}$
B) $\dfrac{12}{13}$
C) $\dfrac23$
D) $\dfrac35$
E) $\dfrac45$
@ans B
@idea
El extremo del arco es $P(\cos\theta;\ \operatorname{sen}\theta)$. Los triángulos que forma la recta BQ con los ejes son **semejantes**, y la condición se convierte en $\sec\theta + \tan\theta = 1{,}5$; con la identidad $\sec^2\theta - \tan^2\theta = 1$ sale el otro factor.
@pista
Baja desde P la perpendicular al eje $X$. Compara el triángulo BOQ con el triángulo que queda entre P y Q.
@trad
El punto P es $(\cos\theta;\ \operatorname{sen}\theta)$, con $\theta$ en el primer cuadrante. Baja la perpendicular desde P al eje $X$, de pie H.

Los triángulos BOQ y PHQ son semejantes: $\dfrac{OQ}{OB} = \dfrac{HQ}{PH}$. Con $OB = 1$, $PH = \operatorname{sen}\theta$ y $HQ = OQ - \cos\theta$:

$$OQ = \frac{OQ - \cos\theta}{\operatorname{sen}\theta} \;\Rightarrow\; OQ\,(1 - \operatorname{sen}\theta) = \cos\theta \;\Rightarrow\; OQ = \frac{\cos\theta}{1 - \operatorname{sen}\theta}$$

Multiplica arriba y abajo por $1 + \operatorname{sen}\theta$:

$$OQ = \frac{\cos\theta\,(1 + \operatorname{sen}\theta)}{\cos^2\theta} = \sec\theta + \tan\theta = \frac32$$

Como $(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1$: $\sec\theta - \tan\theta = \dfrac23$.

Sumando: $2\sec\theta = \dfrac32 + \dfrac23 = \dfrac{13}{6}$, así que $\sec\theta = \dfrac{13}{12}$ y $\cos\theta = \dfrac{12}{13}$.

**Respuesta: $\dfrac{12}{13}$ (B).**
@fast
La recta BQ es $y = 1 - \dfrac{2}{3}x$. Corta a la circunferencia $x^2 + y^2 = 1$ en B y en P:

$$x^2 + 1 - \frac43x + \frac49x^2 = 1 \;\Rightarrow\; \frac{13}{9}x^2 = \frac43x \;\Rightarrow\; x = \frac{12}{13}$$

La abscisa de P es $\cos\theta = \dfrac{12}{13}$.

@ejercicio
id: tr-cualquier-p04
tema: tr-cualquier
nivel: 4
pred: 2027-I
@q
Las medidas de los ángulos internos A, B y C de un triángulo están en progresión aritmética, con A < B < C. Calcula

$$E = \frac{\operatorname{sen}(2A + 4B + 3C)}{\operatorname{sen}(C - B)} + \frac{\cos(3A + 4B + 2C)}{\cos(B - A)}$$
@opts
A) 2
B) 0
C) −1
D) −2
E) 1
@ans D
@idea
Tres ángulos en **progresión aritmética** que suman $180^\circ$ tienen el del medio igual a $60^\circ$: $A = 60^\circ - r$, $B = 60^\circ$, $C = 60^\circ + r$. Los argumentos se vuelven $540^\circ \pm r$ y se **reducen al primer cuadrante**.
@pista
Si la razón es $r$, entonces $C - B = B - A = r$. Escribe $2A + 4B + 3C$ en función de $B$ y $r$.
@trad
Como $A + C = 2B$ y $A + B + C = 180^\circ$: $3B = 180^\circ$, $B = 60^\circ$. Con razón $r > 0$: $A = 60^\circ - r$, $C = 60^\circ + r$, y $C - B = B - A = r$.

Primer argumento:

$$2A + 4B + 3C = 2(60^\circ - r) + 240^\circ + 3(60^\circ + r) = 540^\circ + r$$

$\operatorname{sen}(540^\circ + r) = \operatorname{sen}(180^\circ + r) = -\operatorname{sen} r$, así que el primer cociente es $\dfrac{-\operatorname{sen} r}{\operatorname{sen} r} = -1$.

Segundo argumento:

$$3A + 4B + 2C = 3(60^\circ - r) + 240^\circ + 2(60^\circ + r) = 540^\circ - r$$

$\cos(540^\circ - r) = \cos(180^\circ - r) = -\cos r$, así que el segundo cociente es $\dfrac{-\cos r}{\cos r} = -1$.

$$E = -1 + (-1) = -2$$

**Respuesta: −2 (D).**
@fast
Toma un caso particular: $A = 40^\circ$, $B = 60^\circ$, $C = 80^\circ$. Entonces $2A + 4B + 3C = 560^\circ$ y $\operatorname{sen}560^\circ = \operatorname{sen}200^\circ = -\operatorname{sen}20^\circ$, con $\operatorname{sen}(C - B) = \operatorname{sen}20^\circ$: cociente $-1$. Y $3A + 4B + 2C = 520^\circ$, $\cos520^\circ = \cos160^\circ = -\cos20^\circ$, con $\cos(B - A) = \cos20^\circ$: cociente $-1$. Total $-2$.

@ejercicio
id: tr-cualquier-p05
tema: tr-cualquier
nivel: 4
pred: 2027-I
@q
Si $\theta$ es un ángulo del tercer cuadrante tal que $3\sec^2\theta + 8\sec\theta - 3 = 0$, calcula $E = \tan^2\theta + 2\sqrt2\,\csc\theta$.
@opts
A) 11
B) 8
C) 5
D) −5
E) 3
@ans C
@idea
Es una **ecuación cuadrática en** $\sec\theta$: se factoriza y se descarta la raíz imposible ($|\sec\theta| \ge 1$) o la que no corresponde al cuadrante. Luego se ubica el punto del lado final con los **signos del tercer cuadrante** ($x < 0$, $y < 0$).
@pista
$3\sec^2\theta + 8\sec\theta - 3 = (3\sec\theta - 1)(\sec\theta + 3)$.
@trad
Factoriza:

$$(3\sec\theta - 1)(\sec\theta + 3) = 0 \;\Rightarrow\; \sec\theta = \frac13 \ \text{ o } \ \sec\theta = -3$$

$\sec\theta = \frac13$ es imposible (la secante nunca está entre $-1$ y $1$). Queda $\sec\theta = -3$, que es negativa, como corresponde al tercer cuadrante.

$\sec\theta = \dfrac{r}{x} = \dfrac{3}{-1}$: toma $x = -1$, $r = 3$, y en el tercer cuadrante $y = -\sqrt{9 - 1} = -2\sqrt2$.

$$\tan^2\theta = \left(\frac{-2\sqrt2}{-1}\right)^2 = 8,\qquad \csc\theta = \frac{r}{y} = \frac{3}{-2\sqrt2}$$

$$E = 8 + 2\sqrt2\cdot\frac{3}{-2\sqrt2} = 8 - 3 = 5$$

**Respuesta: 5 (C).**

@ejercicio
id: tr-cualquier-p06
tema: tr-cualquier
nivel: 3
pred: 2027-I
@q
Si $\operatorname{sen}(180^\circ + x) = \dfrac13$ y $x$ es un ángulo del cuarto cuadrante, calcula

$$E = \sqrt2\,\tan(360^\circ - x) + \cos(90^\circ + x)$$
@opts
A) $\dfrac56$
B) $\dfrac16$
C) $-\dfrac16$
D) $-\dfrac56$
E) $\dfrac76$
@ans A
@idea
Se aplican las fórmulas de **reducción al primer cuadrante**: $\operatorname{sen}(180^\circ + x) = -\operatorname{sen}x$, $\tan(360^\circ - x) = -\tan x$ y $\cos(90^\circ + x) = -\operatorname{sen}x$. El cuadrante de $x$ fija el signo del coseno.
@pista
Del dato, $\operatorname{sen}x = -\dfrac13$. ¿Qué signo tiene $\cos x$ en el cuarto cuadrante?
@trad
$\operatorname{sen}(180^\circ + x) = -\operatorname{sen}x = \dfrac13$, así que $\operatorname{sen}x = -\dfrac13$.

En el cuarto cuadrante $\cos x > 0$: $\cos x = \sqrt{1 - \frac19} = \dfrac{2\sqrt2}{3}$, y $\tan x = \dfrac{-1/3}{2\sqrt2/3} = -\dfrac{1}{2\sqrt2}$.

Reduce cada término:

$$\tan(360^\circ - x) = -\tan x = \frac{1}{2\sqrt2},\qquad \cos(90^\circ + x) = -\operatorname{sen}x = \frac13$$

$$E = \sqrt2\cdot\frac{1}{2\sqrt2} + \frac13 = \frac12 + \frac13 = \frac56$$

**Respuesta: $\dfrac56$ (A).**
