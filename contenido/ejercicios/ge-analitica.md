@ejercicio
id: ge-analitica-r01
tema: ge-analitica
nivel: 3
@q
La recta $L_1$ tiene ecuación $3x - 4y + 5 = 0$. Una recta $L_2$ es paralela a $L_1$ y pasa por el punto $P(4;\ 5)$. ¿En qué punto corta $L_2$ al eje $Y$?

@fig {"t":"geo","pts":{"_a1":[-3,-1],"_a2":[5,5],"_b1":[-3,-0.25],"_b2":[5,5.75],"P":[4,5],"Y":[0,2]},"seg":[["_a1","_a2"],["_b1","_b2","bold"]],"axes":{"x":[-4,7],"y":[-2,7],"grid":true,"step":1},"dots":["P"],"lab":{"P":"P(4; 5)","Y":"Y"},"txt":[{"at":[-2.6,-1.6],"t":"3x − 4y + 5 = 0"}],"w":340}
@opts
A) $(0;\ 2)$
B) $(0;\ 1)$
C) $(0;\ 5/2)$
D) $(0;\ 3)$
E) $(0;\ -2)$
@ans A
@idea
Tarjetas «Pendiente de una recta» y «Ecuación de la recta»: las rectas paralelas tienen la misma pendiente. De $3x - 4y + 5 = 0$ se despeja $m = \dfrac{3}{4}$, y con el punto $P$ se escribe la ecuación punto-pendiente.
@pista
Despeja $y$ en $L_1$ para ver su pendiente y escribe $y - 5 = m(x - 4)$.
@trad
En $L_1$: $4y = 3x + 5$, es decir $y = \dfrac{3}{4}x + \dfrac{5}{4}$; su pendiente es $m = \dfrac{3}{4}$.

$L_2$ tiene la misma pendiente y pasa por $(4;\ 5)$: $y - 5 = \dfrac{3}{4}(x - 4)$, luego $y = \dfrac{3}{4}x + 2$.

Con $x = 0$ se obtiene $y = 2$: el punto es $(0;\ 2)$.

**Respuesta: $(0;\ 2)$ (A).**
@fast
Una paralela a $3x - 4y + 5 = 0$ tiene la forma $3x - 4y + c = 0$. Con $P(4;\ 5)$: $12 - 20 + c = 0$, $c = 8$. Al cortar con el eje Y ($x = 0$): $-4y + 8 = 0$, $y = 2$. **Respuesta: $(0;\ 2)$ (A).**

@ejercicio
id: ge-analitica-r02
tema: ge-analitica
nivel: 5
@q
Dos circunferencias, ambas tangentes a los dos ejes coordenados y con centros en el primer cuadrante, pasan por el punto $P(1;\ 2)$. ¿Cuál es la distancia entre sus centros?

@fig {"t":"geo","pts":{"C1":[1,1],"C2":[5,5],"P":[1,2]},"seg":[["C1","C2","dash"]],"circ":[{"c":"C1","r":1},{"c":"C2","r":5}],"axes":{"x":[-1,11],"y":[-1,11],"grid":true,"step":1},"dots":["C1","C2","P"],"lab":{"C1":"C₁","C2":"C₂","P":"P(1; 2)"},"w":340}
@opts
A) 4
B) $4\sqrt{2}$
C) 6
D) $4\sqrt{3}$
E) 8
@ans B
@idea
Tarjeta «La circunferencia»: una circunferencia tangente a los dos ejes, en el primer cuadrante, tiene centro $(r;\ r)$ y radio $r$. Que pase por $P$ significa que la distancia del centro a P es $r$ (tarjeta «Distancia entre dos puntos y punto medio»).
@pista
Escribe $(1 - r)^2 + (2 - r)^2 = r^2$ y resuelve para $r$.
@trad
El centro es $(r;\ r)$ y la distancia al punto $P(1;\ 2)$ es el radio: $(1 - r)^2 + (2 - r)^2 = r^2$.

Desarrollando: $1 - 2r + r^2 + 4 - 4r + r^2 = r^2$, o sea $r^2 - 6r + 5 = 0$, con soluciones $r = 1$ y $r = 5$.

Los centros son $(1;\ 1)$ y $(5;\ 5)$. Su distancia: $\sqrt{(5-1)^2 + (5-1)^2} = 4\sqrt{2}$.

**Respuesta: $4\sqrt{2}$ (B).**
@fast
Los dos centros están en la recta $y = x$, así que la distancia es $\sqrt{2}\,(r_2 - r_1) = \sqrt{2}\,(5 - 1) = 4\sqrt{2}$. Comprobación: $(1;\ 1)$ y $r = 1$ dan $\sqrt{0 + 1} = 1$; $(5;\ 5)$ y $r = 5$ dan $\sqrt{16 + 9} = 5$. **Respuesta: $4\sqrt{2}$ (B).**

@ejercicio
id: ge-analitica-r03
tema: ge-analitica
nivel: 6
@q
Una recta paralela a $y = 2x$ toca a la parábola $y = x^2 - 6x + 5$ en un solo punto. ¿Cuál es el área del triángulo que forma esa recta con los ejes coordenados?

@fig {"t":"geo","pts":{"T":[4,-3],"X":[5.5,0],"Y":[0,-11],"_l1":[-0.5,-12],"_l2":[6.5,2]},"seg":[["_l1","_l2","bold"]],"fn":[{"f":"x*x-6*x+5","dom":[-0.8,6.8]}],"axes":{"x":[-1,7],"y":[-13,11],"grid":false,"step":2},"dots":["T","X","Y"],"lab":{"T":"T","X":"X(11/2; 0)","Y":"Y(0; −11)"},"w":340,"cap":"parábola y = x² − 6x + 5 y la recta paralela a y = 2x que la toca en un solo punto"}
@opts
A) 11
B) 22
C) 30
D) $\dfrac{121}{4}$
E) $\dfrac{121}{2}$
@ans D
@idea
Tarjetas «La parábola» y «Ecuación de la recta»: una recta paralela a $y = 2x$ es $y = 2x + k$, y «toca en un solo punto» significa que al igualar con la parábola queda una ecuación cuadrática con discriminante cero. Luego los cortes con los ejes dan los catetos del triángulo (tarjeta «Distancia de un punto a una recta y área de un polígono»).
@pista
Iguala $x^2 - 6x + 5 = 2x + k$ y exige $\Delta = 0$ para hallar $k$.
@trad
Con $y = 2x + k$: $x^2 - 6x + 5 = 2x + k$, es decir $x^2 - 8x + (5 - k) = 0$.

Un solo punto común: $\Delta = 64 - 4(5 - k) = 0$, luego $5 - k = 16$ y $k = -11$. La recta es $y = 2x - 11$ (toca en $x = 4$, $T(4;\ -3)$).

Cortes con los ejes: con $x = 0$, $y = -11$; con $y = 0$, $x = \dfrac{11}{2}$.

Área del triángulo rectángulo: $\dfrac{1}{2}\cdot\dfrac{11}{2}\cdot 11 = \dfrac{121}{4}$.

**Respuesta: $\dfrac{121}{4}$ (D).**
@fast
$\Delta = 0$ en $x^2 - 8x + (5 - k) = 0$ da $x = 4$ (doble); como $y = 4^2 - 24 + 5 = -3$, la recta pasa por $(4;\ -3)$ con pendiente $2$: $y = 2x - 11$. Los cortes $\left(\dfrac{11}{2};\ 0\right)$ y $(0;\ -11)$ dan área $\dfrac{11 \cdot 11}{2 \cdot 2} = \dfrac{121}{4}$ (aprox. $30{,}25$, por eso 30 es trampa). **Respuesta: $\dfrac{121}{4}$ (D).**

@ejercicio
id: ge-analitica-r04
tema: ge-analitica
nivel: 6
@q
Un rayo de luz parte de $A(1;\ 4)$, se refleja en el eje $X$ (un espejo) y llega a $B(7;\ 2)$. ¿Cuál es la longitud del recorrido de la luz de A a B?

@fig {"t":"geo","pts":{"A":[1,4],"B":[7,2],"Bp":[7,-2],"P":[5,0]},"seg":[["A","P","bold"],["P","B","bold"],["P","Bp","dash"]],"axes":{"x":[-1,9],"y":[-3,6],"grid":true,"step":1},"dots":["A","B","P"],"lab":{"A":"A(1; 4)","B":"B(7; 2)","P":"P","Bp":"B'"},"w":340}
@opts
A) 6
B) 8
C) $6\sqrt{2}$
D) $4\sqrt{5}$
E) 10
@ans C
@idea
Tarjeta «Distancia entre dos puntos y punto medio» y «Ecuación de la recta»: la luz sigue el camino más corto A → espejo → B. Reflejando B respecto del eje $X$ (que cambia el signo de su ordenada) el camino quebrado se convierte en el segmento recto $\overline{AB'}$, con $B'(7;\ -2)$. Lo delata «se refleja en el eje».
@pista
Refleja B respecto del eje X y mide la distancia desde A hasta el punto reflejado.
@trad
El reflejo de $B(7;\ 2)$ respecto del eje $X$ es $B'(7;\ -2)$. El recorrido $AP + PB$ es igual a $AP + PB'$, que es mínimo cuando A, P y $B'$ están alineados.

$AB' = \sqrt{(7 - 1)^2 + (-2 - 4)^2} = \sqrt{36 + 36} = 6\sqrt{2}$.

El punto de reflexión: la recta $AB'$ tiene pendiente $\dfrac{-6}{6} = -1$, es $y = 5 - x$, y corta al eje $X$ en $P(5;\ 0)$. Comprobación por la suma de tramos: $AP = \sqrt{16 + 16} = 4\sqrt{2}$ y $PB = \sqrt{4 + 4} = 2\sqrt{2}$, con suma $6\sqrt{2}$.

**Respuesta: $6\sqrt{2}$ (C).**
@fast
Método del reflejo: la longitud es $|AB'|$ con $B'(7;\ -2)$, es decir $\sqrt{6^2 + 6^2} = 6\sqrt{2}$. Como control, el camino directo $AB = \sqrt{36 + 4} = 2\sqrt{10} \approx 6{,}3$ es más corto que el recorrido con espejo ($\approx 8{,}5$), como debe ser. **Respuesta: $6\sqrt{2}$ (C).**
