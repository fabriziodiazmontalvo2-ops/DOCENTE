@ejercicio
id: ge-analitica-p01
tema: ge-analitica
nivel: 4
pred: 2027-I
@q
La parábola $\mathcal{P}: x^2 + 4x - 12y + 40 = 0$ tiene foco F(a; b). Calcula $a + b$.
@opts
A) 1
B) 8
C) 13
D) 4
E) 6
@ans D
@idea
Se **completan cuadrados** para llevar la ecuación a la forma canónica $(x - h)^2 = 4p\,(y - k)$. El vértice es $(h; k)$ y, como el eje es vertical, el foco está $p$ unidades por encima del vértice: $F(h; k + p)$.
@pista
Completa el cuadrado en $x$: $x^2 + 4x = (x + 2)^2 - 4$.
@trad
Despeja los términos en $y$ y completa el cuadrado:

$$x^2 + 4x + 40 = 12y \;\Rightarrow\; (x + 2)^2 - 4 + 40 = 12y \;\Rightarrow\; (x + 2)^2 = 12(y - 3)$$

Vértice: $V(-2; 3)$. Además $4p = 12$, así que $p = 3 > 0$ y la parábola se abre hacia arriba.

Foco: $F(-2; 3 + 3) = (-2; 6)$. Entonces $a = -2$, $b = 6$ y

$$a + b = 4$$

**Respuesta: 4 (D).**

@ejercicio
id: ge-analitica-p02
tema: ge-analitica
nivel: 4
pred: 2027-I
@q
Calcula el área de la región limitada por las gráficas de $f(x) = |x - 2| + 1$ y $g(x) = 7 - |x - 2|$.

@fig {"t":"geo","pts":{"_a":[-1,4],"_b":[2,1],"_c":[5,4],"_d":[2,7]},"shade":[["_a","_b","_c","_d"]],"fn":[{"f":"abs(x-2)+1","dom":[-2.5,6.5]},{"f":"7-abs(x-2)","dom":[-2.5,6.5]}],"axes":{"x":[-3,7],"y":[-1,8],"step":1},"w":300}
@opts
A) 9 u²
B) 36 u²
C) 12 u²
D) 24 u²
E) 18 u²
@ans E
@idea
Las dos gráficas son «uves» con vértice en $x = 2$: $f$ se abre hacia arriba desde $(2; 1)$ y $g$ hacia abajo desde $(2; 7)$. Se cortan donde $|x - 2| = 3$. La región es un **cuadrilátero de diagonales perpendiculares**, cuya área es $\dfrac{D \cdot d}{2}$.
@pista
Iguala $f(x) = g(x)$ para hallar los puntos de corte. ¿Qué figura forman con los dos vértices de las uves?
@trad
Puntos de corte:

$$|x - 2| + 1 = 7 - |x - 2| \;\Rightarrow\; |x - 2| = 3 \;\Rightarrow\; x = -1 \;\text{ o }\; x = 5$$

En ambos, $y = 4$: los puntos son $(-1; 4)$ y $(5; 4)$.

Los vértices de las uves son $(2; 1)$ y $(2; 7)$. El cuadrilátero de vértices $(-1; 4)$, $(2; 1)$, $(5; 4)$ y $(2; 7)$ tiene una diagonal horizontal de longitud 6 y otra vertical de longitud 6, perpendiculares (es un cuadrado):

$$\text{Área} = \frac{6 \cdot 6}{2} = 18 \text{ u}^2$$

**Respuesta: 18 u² (E).**

@ejercicio
id: ge-analitica-p03
tema: ge-analitica
nivel: 5
pred: 2027-I
@q
En la elipse $9x^2 + 16y^2 = 144$ se inscribe un rectángulo de lados paralelos a los ejes coordenados. Calcula el área máxima que puede tener el rectángulo.

@fig {"t":"geo","pts":{"P":[3,1.984],"_Q":[-3,1.984],"_R":[-3,-1.984],"_S":[3,-1.984]},"seg":[["P","_Q"],["_Q","_R"],["_R","_S"],["_S","P"]],"fill":[["P","_Q","_R","_S"]],"fn":[{"f":"3*sqrt(max(0,1-x*x/16))","dom":[-4,4]},{"f":"-3*sqrt(max(0,1-x*x/16))","dom":[-4,4]}],"lab":{"P":"P(x; y)"},"labpos":{"P":"NE"},"dots":["P"],"axes":{"x":[-5,5],"y":[-4,4],"step":1},"w":320}
@opts
A) 12 u²
B) 24 u²
C) 48 u²
D) $\dfrac{576}{25}$ u²
E) $12\pi$ u²
@ans B
@idea
Por simetría, si $P(x; y)$ es el vértice del primer cuadrante, el área es $4xy$. En la forma canónica $\dfrac{x^2}{16} + \dfrac{y^2}{9} = 1$ los dos sumandos suman 1, y la **desigualdad MA ≥ MG** acota su producto.
@pista
Aplica MA ≥ MG a $\dfrac{x^2}{16}$ y $\dfrac{y^2}{9}$, cuya suma es 1.
@trad
Divide entre 144: $\dfrac{x^2}{16} + \dfrac{y^2}{9} = 1$ ($a = 4$, $b = 3$).

Con el vértice $P(x; y)$ en el primer cuadrante, el rectángulo mide $2x$ por $2y$: $S = 4xy$.

Por MA ≥ MG:

$$1 = \frac{x^2}{16} + \frac{y^2}{9} \ge 2\sqrt{\frac{x^2}{16} \cdot \frac{y^2}{9}} = \frac{2xy}{12} = \frac{xy}{6} \;\Rightarrow\; xy \le 6$$

Entonces $S = 4xy \le 24$. La igualdad se da cuando $\dfrac{x^2}{16} = \dfrac{y^2}{9} = \dfrac{1}{2}$, es decir, $x = 2\sqrt{2}$ e $y = \dfrac{3\sqrt{2}}{2}$.

**Respuesta: 24 u² (B).**
@fast
Con $x = 4\cos t$, $y = 3\sin t$: $S = 4 \cdot 4\cos t \cdot 3\sin t = 24\operatorname{sen} 2t$, cuyo máximo es 24. En general, el rectángulo máximo inscrito en una elipse de semiejes $a$ y $b$ tiene área $2ab$.

@ejercicio
id: ge-analitica-p04
tema: ge-analitica
nivel: 3
pred: 2027-I
@q
En un plano cartesiano (unidades en kilómetros), dos pozos de agua de una comunidad de Jauja están en A(−1; 2) y B(5; 6). Se construirá un reservorio que equidiste de ambos pozos. ¿Qué ecuación describe todas las ubicaciones posibles del reservorio?

@fig {"t":"geo","pts":{"A":[-1,2],"B":[5,6]},"seg":[["A","B","dash"]],"dots":["A","B"],"lab":{"A":"A(−1; 2)","B":"B(5; 6)"},"labpos":{"A":"NO","B":"SE"},"axes":{"x":[-2,7],"y":[-1,8],"step":1},"w":280}
@opts
A) $3x + 2y - 14 = 0$
B) $2x - 3y + 8 = 0$
C) $3x - 2y + 2 = 0$
D) $2x + 3y - 16 = 0$
E) $3x + 2y - 10 = 0$
@ans A
@idea
Los puntos que equidistan de A y de B forman la **mediatriz** de $\overline{AB}$: la recta que pasa por el **punto medio** de $\overline{AB}$ y es **perpendicular** a AB ($m_1 \cdot m_2 = -1$).
@pista
Halla el punto medio M de $\overline{AB}$ y la pendiente de AB.
@trad
Punto medio:

$$M = \left(\frac{-1 + 5}{2};\ \frac{2 + 6}{2}\right) = (2; 4)$$

Pendiente de AB: $m_{AB} = \dfrac{6 - 2}{5 - (-1)} = \dfrac{2}{3}$. La mediatriz es perpendicular: $m = -\dfrac{3}{2}$.

Ecuación punto-pendiente por M:

$$y - 4 = -\frac{3}{2}(x - 2) \;\Rightarrow\; 2y - 8 = -3x + 6 \;\Rightarrow\; 3x + 2y - 14 = 0$$

**Respuesta: $3x + 2y - 14 = 0$ (A).**
