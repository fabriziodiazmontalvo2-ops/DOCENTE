@leccion ge-analitica
titulo: Geometría analítica: punto, recta, circunferencia y parábola
resumen: Aprenderás a trabajar en el plano cartesiano: distancia y punto medio, pendiente, ecuación de la recta, paralelas y perpendiculares, distancia de un punto a una recta, área por coordenadas, circunferencia y parábola.
prerrequisitos: al-ecuaciones, ge-metricas

@examen
En la UNCP este tema aparece poco pero con preguntas directas (por ejemplo, rectas perpendiculares para hallar un coeficiente, 2018-II). Los modelos probables son:

- **Rectas paralelas o perpendiculares.** Se igualan o se multiplican pendientes para hallar un coeficiente o una ecuación.
- **Distancia y punto medio** entre puntos dados, o para hallar un extremo.
- **Ecuación de una recta** por dos puntos o por punto y pendiente.
- **Circunferencia y parábola** dadas por su ecuación: centro, radio, vértice, cortes con los ejes.

Todo se reduce a **traducir la figura a números** con unas pocas fórmulas.

@teoria Distancia entre dos puntos y punto medio
En el plano cada punto es una pareja $(x;\ y)$. Para $A(x_1;\ y_1)$ y $B(x_2;\ y_2)$:

$$d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} \qquad M = \left(\frac{x_1 + x_2}{2};\ \frac{y_1 + y_2}{2}\right)$$

La distancia es Pitágoras: la diferencia de $x$ y la de $y$ son los catetos.

@fig {"t":"geo","pts":{"A":[1,2],"B":[7,10],"M":[4,6],"E":[7,2]},"seg":[["A","B"],["A","E","dash"],["E","B","dash"]],"dots":["A","B","M"],"lab":{"A":"A(1; 2)","B":"B(7; 10)","M":"M(4; 6)","E":""},"len":[["A","E","6"],["E","B","8"]],"axes":{"x":[-1,9],"y":[-1,12],"grid":true,"step":1},"w":340,"cap":"AB = √(6² + 8²) = 10 y M = (4; 6)"}

> **Ejemplo:** $A(1;\ 2)$ y $B(7;\ 10)$. Catetos $6$ y $8$, entonces $d = \sqrt{36 + 64} = 10$. El punto medio es $\left(\dfrac{1 + 7}{2};\ \dfrac{2 + 10}{2}\right) = (4;\ 6)$.

> **Truco:** para hallar un extremo $B$ conociendo $A$ y el punto medio $M$: $B = 2M - A$ en cada coordenada.

@teoria Pendiente de una recta
La **pendiente** mide la inclinación: cuánto sube la recta por cada unidad que avanza.

$$m = \frac{y_2 - y_1}{x_2 - x_1} = \tan\theta$$

donde $\theta$ es el ángulo con el eje $X$ positivo.

@fig {"t":"geo","pts":{"P":[1,1],"Q":[5,4],"R":[5,1]},"seg":[["P","Q","bold"],["P","R","dash"],["R","Q","dash"]],"dots":["P","Q"],"lab":{"P":"P(1; 1)","Q":"Q(5; 4)","R":""},"len":[["P","R","4"],["R","Q","3"]],"axes":{"x":[-1,7],"y":[-1,6],"grid":true,"step":1},"w":320,"cap":"m = 3/4: sube 3 por cada 4 que avanza"}

> **Ejemplo:** por $(1;\ 1)$ y $(5;\ 4)$: $m = \dfrac{4 - 1}{5 - 1} = \dfrac{3}{4}$.

- Recta que sube hacia la derecha: $m > 0$. Que baja: $m < 0$. Horizontal: $m = 0$. Vertical: no tiene pendiente.
- **Paralelas:** $m_1 = m_2$.
- **Perpendiculares:** $m_1 \cdot m_2 = -1$ (la pendiente de una es el **inverso con signo cambiado** de la otra).

> **Ejemplo:** la perpendicular a una recta de pendiente $\dfrac{3}{4}$ tiene pendiente $-\dfrac{4}{3}$.

@teoria Ecuación de la recta
Hay tres formas útiles:

| Forma | Ecuación | Cuándo usarla |
|---|---|---|
| Punto-pendiente | $y - y_1 = m(x - x_1)$ | conoces un punto y $m$ |
| Pendiente-ordenada | $y = mx + b$ | $b$ es donde corta al eje $Y$ |
| General | $Ax + By + C = 0$ | $m = -\dfrac{A}{B}$ |

@fig {"t":"geo","pts":{"P":[0,-1],"Q":[2,3],"R":[0.5,0]},"dots":["P","Q","R"],"lab":{"P":"(0; −1)","Q":"(2; 3)","R":"(0,5; 0)"},"fn":[{"f":"2*x-1","dom":[-1,3.5]}],"axes":{"x":[-2,4],"y":[-3,6],"grid":true,"step":1},"w":320,"cap":"y = 2x − 1: pendiente 2, corta al eje Y en −1"}

> **Ejemplo:** la recta por $(0;\ -1)$ y $(2;\ 3)$ tiene $m = \dfrac{3 - (-1)}{2 - 0} = 2$ y $b = -1$: $y = 2x - 1$, o sea $2x - y - 1 = 0$.

Para hallar dónde corta a los ejes: haz $x = 0$ (eje $Y$) o $y = 0$ (eje $X$). En la recta anterior corta al eje $X$ en $x = \dfrac{1}{2}$.

> **Ojo:** una recta **paralela** a $Ax + By + C = 0$ tiene la misma parte $Ax + By$ y solo cambia $C$. Una **perpendicular** intercambia $A$ y $B$ con un signo: $Bx - Ay + k = 0$.

@teoria Distancia de un punto a una recta y área de un polígono
**Distancia de $P(x_0;\ y_0)$ a la recta $Ax + By + C = 0$:**

$$d = \frac{|A x_0 + B y_0 + C|}{\sqrt{A^2 + B^2}}$$

@fig {"t":"geo","pts":{"P":[3,4],"H":[0.6,0.8],"L1":[-3,3.5],"L2":[5,-2.5]},"seg":[["L1","L2","bold"],["P","H","dash"]],"dots":["P","H"],"lab":{"P":"P(3; 4)","H":"","L1":"","L2":""},"ang":[{"v":"H","a":"L2","b":"P","right":true}],"len":[["P","H","d = 4"]],"axes":{"x":[-4,6],"y":[-3,6],"grid":true,"step":1},"w":340,"cap":"Recta 3x + 4y − 5 = 0 y el punto P(3; 4)"}

> **Ejemplo:** $P(3;\ 4)$ y la recta $3x + 4y - 5 = 0$: $d = \dfrac{|9 + 16 - 5|}{\sqrt{9 + 16}} = \dfrac{20}{5} = 4$.

**Área de un polígono por coordenadas** (fórmula del zapatero): anota los vértices en orden y repite el primero al final. Suma los productos «$x$ por la $y$ siguiente» y resta los productos «$y$ por la $x$ siguiente».

$$A = \frac{1}{2}\left|\sum \left(x_i\, y_{i+1} - x_{i+1}\, y_i\right)\right|$$

> **Ejemplo:** triángulo $(0;\ 0)$, $(6;\ 0)$, $(2;\ 5)$: $A = \dfrac{1}{2}|(0 - 0) + (30 - 0) + (0 - 0)| = 15$.

@teoria La circunferencia
La circunferencia de **centro** $C(h;\ k)$ y **radio** $r$ tiene ecuación

$$(x - h)^2 + (y - k)^2 = r^2$$

@fig {"t":"geo","pts":{"C":[2,1],"A":[5,1],"B":[2,4]},"seg":[["C","A","dash"]],"circ":[{"c":"C","r":3}],"dots":["C"],"lab":{"C":"C(2; 1)","A":"","B":""},"len":[["C","A","r = 3"]],"axes":{"x":[-2,7],"y":[-3,6],"grid":true,"step":1},"w":340,"cap":"(x − 2)² + (y − 1)² = 9"}

> **Ejemplo:** centro $(2;\ 1)$ y radio $3$: $(x - 2)^2 + (y - 1)^2 = 9$.

Desarrollada se ve como $x^2 + y^2 + Dx + Ey + F = 0$. Para volver a la forma con centro, **completa cuadrados**: el centro es $\left(-\dfrac{D}{2};\ -\dfrac{E}{2}\right)$ y $r^2 = h^2 + k^2 - F$.

> **Ejemplo:** $x^2 + y^2 - 4x + 2y - 4 = 0$ da $(x - 2)^2 + (y + 1)^2 = 4 + 4 + 1 = 9$: centro $(2;\ -1)$, radio 3.

@teoria La parábola
La parábola $y = a(x - h)^2 + k$ tiene **vértice** $(h;\ k)$ y su eje es la recta $x = h$. Si $a > 0$ abre hacia arriba (el vértice es el mínimo); si $a < 0$, hacia abajo.

Para $y = ax^2 + bx + c$ el vértice está en $x = -\dfrac{b}{2a}$. Los cortes con el eje $X$ salen de resolver $ax^2 + bx + c = 0$.

@fig {"t":"geo","pts":{"V":[0,-4],"X1":[-2,0],"X2":[2,0]},"dots":["V","X1","X2"],"lab":{"V":"V(0; −4)","X1":"(−2; 0)","X2":"(2; 0)"},"fn":[{"f":"x*x-4","dom":[-3,3]}],"axes":{"x":[-4,4],"y":[-5,6],"grid":true,"step":1},"w":320,"cap":"y = x² − 4: vértice (0; −4) y raíces ±2"}

> **Ejemplo:** $y = x^2 - 4$: vértice $(0;\ -4)$, corta al eje $X$ en $x = \pm 2$ y al eje $Y$ en $y = -4$.

La parábola $x^2 = 4py$ tiene vértice en el origen, **foco** $(0;\ p)$ y **directriz** $y = -p$.

> **Ejemplo:** $x^2 = 8y$ tiene $4p = 8$, $p = 2$: foco $(0;\ 2)$ y directriz $y = -2$.

@formulas
- $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$; $\quad M = \left(\dfrac{x_1 + x_2}{2};\ \dfrac{y_1 + y_2}{2}\right)$.
- $m = \dfrac{y_2 - y_1}{x_2 - x_1}$; paralelas $m_1 = m_2$; perpendiculares $m_1 m_2 = -1$.
- $y - y_1 = m(x - x_1)$; $\quad Ax + By + C = 0 \Rightarrow m = -\dfrac{A}{B}$.
- Distancia punto-recta: $\dfrac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$.
- Área: $\dfrac{1}{2}\left|\sum (x_i y_{i+1} - x_{i+1} y_i)\right|$.
- Circunferencia: $(x - h)^2 + (y - k)^2 = r^2$.
- Parábola: vértice en $x = -\dfrac{b}{2a}$; $x^2 = 4py$: foco $(0;\ p)$.

@errores
- Olvidar la raíz cuadrada en la distancia.
- Restar las coordenadas en distinto orden: $(x_2 - x_1)$ con $(y_1 - y_2)$ cambia el signo de $m$.
- Para perpendiculares, usar el inverso sin cambiar el signo.
- En la distancia punto-recta, olvidar el valor absoluto o pasar los términos sin dejar la ecuación igualada a 0.
- Leer mal el centro: $(x + 3)^2$ significa $h = -3$.
- En el área por coordenadas, no ordenar los vértices (en orden de recorrido).

@ejemplo De la teoría al ejercicio: distancia y punto medio
@q
Los extremos de un puente colgante, en un plano con la unidad en decámetros, son $A(-1;\ 2)$ y $B(7;\ 8)$. Halla la longitud de $\overline{AB}$ y el punto medio M.

@fig {"t":"geo","pts":{"A":[-1,2],"B":[7,8],"M":[3,5],"E":[7,2]},"seg":[["A","B"],["A","E","dash"],["E","B","dash"]],"dots":["A","B","M"],"lab":{"A":"A(−1; 2)","B":"B(7; 8)","M":"M","E":""},"axes":{"x":[-2,9],"y":[-1,10],"grid":true,"step":1},"w":340}
@idea
Se aplican las fórmulas de la tarjeta **Distancia entre dos puntos y punto medio**: las diferencias de coordenadas son los catetos de un triángulo rectángulo.
@trad
Diferencias: $7 - (-1) = 8$ y $8 - 2 = 6$.

$d = \sqrt{8^2 + 6^2} = \sqrt{100} = 10$ decámetros.

$M = \left(\dfrac{-1 + 7}{2};\ \dfrac{2 + 8}{2}\right) = (3;\ 5)$.

**Respuesta: $AB = 10$ y $M(3;\ 5)$.**
@fast
Catetos 6 y 8: terna 3-4-5 por 2, hipotenusa 10.

@ejemplo De la teoría al ejercicio: recta paralela
@q
Halla la ecuación de la recta que pasa por $(3;\ 1)$ y es paralela a $2x - y + 4 = 0$.
@idea
Paralelas tienen igual pendiente (tarjeta **Pendiente de una recta**) y se usa la forma punto-pendiente (tarjeta **Ecuación de la recta**).
@trad
Pendiente de $2x - y + 4 = 0$: $m = -\dfrac{A}{B} = -\dfrac{2}{-1} = 2$.

Punto-pendiente: $y - 1 = 2(x - 3)$, entonces $y = 2x - 5$.

En forma general: $2x - y - 5 = 0$.

**Respuesta: $2x - y - 5 = 0$.**
@fast
Una paralela conserva $2x - y$ y cambia el término libre: $2x - y + C = 0$. Con $(3;\ 1)$: $6 - 1 + C = 0$, $C = -5$.

@ejemplo De la teoría al ejercicio: área por coordenadas
@q
Halla el área del cuadrilátero de vértices $A(0;\ 0)$, $B(6;\ 0)$, $C(8;\ 4)$ y $D(2;\ 6)$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[8,4],"D":[2,6]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"fill":[["A","B","C","D"]],"lab":{"A":"A(0; 0)","B":"B(6; 0)","C":"C(8; 4)","D":"D(2; 6)"},"axes":{"x":[-1,9],"y":[-1,7],"grid":true,"step":1},"w":340}
@idea
Un polígono dado por sus vértices: se aplica la fórmula del zapatero de la tarjeta **Distancia de un punto a una recta y área de un polígono**.
@trad
Tabla de productos (se repite $A$ al final):

| Par | $x_i y_{i+1}$ | $x_{i+1} y_i$ |
|---|---|---|
| A, B | $0 \cdot 0 = 0$ | $6 \cdot 0 = 0$ |
| B, C | $6 \cdot 4 = 24$ | $8 \cdot 0 = 0$ |
| C, D | $8 \cdot 6 = 48$ | $2 \cdot 4 = 8$ |
| D, A | $2 \cdot 0 = 0$ | $0 \cdot 6 = 0$ |

Suma: $72$ y $8$. Diferencia: $64$.

$A = \dfrac{64}{2} = 32$.

**Respuesta: 32 unidades cuadradas.**
@fast
Usa el rectángulo envolvente $8 \times 6 = 48$ y resta los tres triángulos de las esquinas, de áreas 4, 6 y 6: $48 - 16 = 32$.

@ejercicio
id: ge-analitica-e01
nivel: 1
diag: si
@q
Halla la distancia entre los puntos $A(-2;\ 1)$ y $B(4;\ 9)$.

@fig {"t":"geo","pts":{"A":[-2,1],"B":[4,9]},"seg":[["A","B"]],"dots":["A","B"],"lab":{"A":"A(−2; 1)","B":"B(4; 9)"},"axes":{"x":[-3,6],"y":[-1,10],"grid":true,"step":1},"w":320}
@opts
A) 8
B) 10
C) 12
D) 14
E) 100
@ans B
@idea
Distancia entre dos puntos: se usa $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ (tarjeta **Distancia entre dos puntos y punto medio**).
@trad
Diferencias: $4 - (-2) = 6$ y $9 - 1 = 8$.

$d = \sqrt{36 + 64} = \sqrt{100} = 10$.

**Respuesta: 10 (B).** La alternativa 100 olvida la raíz y 14 suma los catetos.
@fast
Catetos 6 y 8: terna $(3, 4, 5) \times 2$, hipotenusa 10.

@ejercicio
id: ge-analitica-e02
nivel: 1
@q
El punto $M(1;\ 2)$ es el punto medio del segmento $\overline{AB}$. Si $A(-3;\ 5)$, ¿cuáles son las coordenadas de $B$?
@opts
A) $(-1;\ 3{,}5)$
B) $(4;\ -3)$
C) $(-7;\ 8)$
D) $(5;\ -1)$
E) $(5;\ 1)$
@ans D
@idea
Se conoce un extremo y el punto medio: $B = 2M - A$ en cada coordenada (tarjeta **Distancia entre dos puntos y punto medio**).
@trad
$x_B = 2(1) - (-3) = 5$ y $y_B = 2(2) - 5 = -1$.

Comprobación: el punto medio de $(-3;\ 5)$ y $(5;\ -1)$ es $\left(\dfrac{2}{2};\ \dfrac{4}{2}\right) = (1;\ 2)$.

**Respuesta: $(5;\ -1)$ (D).** La alternativa A es el punto medio de $A$ y $M$.

@ejercicio
id: ge-analitica-e03
nivel: 2
diag: si
@q
¿Cuál es la ecuación de la recta que pasa por los puntos $P(2;\ 3)$ y $Q(6;\ 11)$?

@fig {"t":"geo","pts":{"P":[2,3],"Q":[6,11]},"seg":[["P","Q"]],"dots":["P","Q"],"lab":{"P":"P(2; 3)","Q":"Q(6; 11)"},"fn":[{"f":"2*x-1","dom":[0,6.5],"dash":true}],"axes":{"x":[-1,8],"y":[-2,12],"grid":true,"step":1},"w":320}
@opts
A) $2x - y + 1 = 0$
B) $2x - y - 1 = 0$
C) $x - 2y + 4 = 0$
D) $2x + y - 7 = 0$
E) $x + 2y - 8 = 0$
@ans B
@idea
Recta por dos puntos: primero la pendiente y luego punto-pendiente (tarjetas **Pendiente de una recta** y **Ecuación de la recta**).
@trad
$m = \dfrac{11 - 3}{6 - 2} = 2$.

$y - 3 = 2(x - 2)$, entonces $y = 2x - 1$, o sea $2x - y - 1 = 0$.

Comprobación con $Q$: $12 - 11 - 1 = 0$.

**Respuesta: $2x - y - 1 = 0$ (B).** La alternativa E pasa por $P$ pero no por $Q$.
@fast
Prueba los puntos en las alternativas: $Q(6;\ 11)$ en B da $12 - 11 - 1 = 0$; en A da $12 - 11 + 1 = 2$ y en D da $12 + 11 - 7 = 16$.

@ejercicio
id: ge-analitica-e04
nivel: 2
@q
Halla la ecuación de la recta L que pasa por $(1;\ 2)$ y es perpendicular a la recta $3x - y + 5 = 0$.

@fig {"t":"geo","pts":{"A1":[-2,-1],"A2":[1,8],"B1":[-2,3],"B2":[4,1],"Q":[1,2]},"seg":[["A1","A2"],["B1","B2","dash"]],"dots":["Q"],"lab":{"Q":"(1; 2)","A1":"","A2":"","B1":"","B2":""},"txt":[{"at":[1.3,7],"t":"3x − y + 5 = 0"},{"at":[3,0.3],"t":"L"}],"axes":{"x":[-3,5],"y":[-2,9],"grid":true,"step":1},"w":340}
@opts
A) $3x + y - 5 = 0$
B) $x - 3y + 5 = 0$
C) $3x - y - 1 = 0$
D) $x + 3y + 7 = 0$
E) $x + 3y - 7 = 0$
@ans E
@idea
Perpendiculares: $m_1 \cdot m_2 = -1$ (tarjeta **Pendiente de una recta**). Se halla la pendiente de la dada y se usa punto-pendiente.
@trad
La recta dada tiene $m_1 = -\dfrac{3}{-1} = 3$. La perpendicular tiene $m_2 = -\dfrac{1}{3}$.

$y - 2 = -\dfrac{1}{3}(x - 1)$, entonces $3y - 6 = -x + 1$ y $x + 3y - 7 = 0$.

**Respuesta: $x + 3y - 7 = 0$ (E).** La alternativa C es la paralela por $(1;\ 2)$ y la A pasa por el punto pero con pendiente $-3$.

@ejercicio
id: ge-analitica-e05
nivel: 2
@q
¿Cuál es la distancia del punto $P(3;\ 4)$ a la recta $3x + 4y - 5 = 0$?

@fig {"t":"geo","pts":{"P":[3,4],"H":[0.6,0.8],"L1":[-3,3.5],"L2":[5,-2.5]},"seg":[["L1","L2","bold"],["P","H","dash"]],"dots":["P","H"],"lab":{"P":"P(3; 4)","H":"","L1":"","L2":""},"ang":[{"v":"H","a":"L2","b":"P","right":true}],"len":[["P","H","d = 4"]],"axes":{"x":[-4,6],"y":[-3,6],"grid":true,"step":1},"w":340,"cap":"Recta 3x + 4y − 5 = 0 y el punto P(3; 4)"}
@opts
A) 20
B) 5
C) 4
D) 3
E) $\dfrac{22}{5}$
@ans C
@idea
Distancia de un punto a una recta: se aplica $d = \dfrac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$ (tarjeta **Distancia de un punto a una recta y área de un polígono**).
@trad
Numerador: $|3 \cdot 3 + 4 \cdot 4 - 5| = |20| = 20$.

Denominador: $\sqrt{3^2 + 4^2} = 5$.

$d = \dfrac{20}{5} = 4$.

**Respuesta: 4 (C).** La alternativa 20 olvida dividir entre $\sqrt{A^2 + B^2}$.

@ejercicio
id: ge-analitica-e06
nivel: 2
@q
Halla el área del triángulo de vértices $A(1;\ 1)$, $B(7;\ 3)$ y $C(4;\ 8)$.

@fig {"t":"geo","pts":{"A":[1,1],"B":[7,3],"C":[4,8]},"seg":[["A","B"],["B","C"],["C","A"]],"fill":[["A","B","C"]],"lab":{"A":"A(1; 1)","B":"B(7; 3)","C":"C(4; 8)"},"axes":{"x":[-1,9],"y":[-1,10],"grid":true,"step":1},"w":340}
@opts
A) 36
B) 18
C) 9
D) 27
E) 24
@ans B
@idea
Triángulo dado por coordenadas: fórmula del zapatero (tarjeta **Distancia de un punto a una recta y área de un polígono**).
@trad
Productos $x_i y_{i+1}$: $1\cdot 3 + 7 \cdot 8 + 4 \cdot 1 = 3 + 56 + 4 = 63$.

Productos $x_{i+1} y_i$: $7 \cdot 1 + 4 \cdot 3 + 1 \cdot 8 = 7 + 12 + 8 = 27$.

$A = \dfrac{|63 - 27|}{2} = 18$.

**Respuesta: 18 (B).** La alternativa 36 olvida dividir entre 2.
@fast
Rectángulo envolvente: $6 \times 7 = 42$. Esquinas: $\tfrac{6\cdot 2}{2} = 6$, $\tfrac{3 \cdot 5}{2} = 7{,}5$, $\tfrac{3 \cdot 7}{2} = 10{,}5$. Área: $42 - 24 = 18$.

@ejercicio
id: ge-analitica-e07
nivel: 3
@q
La circunferencia $x^2 + y^2 - 6x + 4y - 12 = 0$ corta al eje $Y$ en dos puntos. ¿Cuál es la longitud de la cuerda que determinan?

@fig {"t":"geo","pts":{"C":[3,-2],"U":[0,2],"D":[0,-6]},"circ":[{"c":"C","r":5}],"dots":["C","U","D"],"lab":{"C":"C(3; −2)","U":"(0; 2)","D":"(0; −6)"},"seg":[["U","D","bold"]],"axes":{"x":[-3,9],"y":[-8,4],"grid":true,"step":1},"w":340}
@opts
A) 6
B) 10
C) 8
D) 5
E) 12
@ans C
@idea
Los puntos del eje $Y$ tienen $x = 0$: se sustituye en la ecuación y se resuelve la cuadrática en $y$ (tarjeta **La circunferencia**).
@trad
Con $x = 0$: $y^2 + 4y - 12 = 0$, es decir, $(y + 6)(y - 2) = 0$. Entonces $y = -6$ o $y = 2$.

Los puntos son $(0;\ 2)$ y $(0;\ -6)$, y la cuerda mide $2 - (-6) = 8$.

Comprobación con el centro $(3;\ -2)$ y $r = 5$: la distancia del centro al eje $Y$ es 3 y la cuerda es $2\sqrt{25 - 9} = 8$.

**Respuesta: 8 (C).** La alternativa 10 es el diámetro.

@ejercicio
id: ge-analitica-e08
nivel: 3
@q
La parábola $y = x^2 - 6x + 5$ corta al eje $X$ en dos puntos. ¿Cuál es el área del triángulo cuyos vértices son esos dos puntos y el vértice de la parábola?

@fig {"t":"geo","pts":{"V":[3,-4],"X1":[1,0],"X2":[5,0]},"seg":[["X1","V","dash"],["V","X2","dash"],["X1","X2","dash"]],"dots":["V","X1","X2"],"lab":{"V":"V","X1":"(1; 0)","X2":"(5; 0)"},"fn":[{"f":"x*x-6*x+5","dom":[-0.5,6.5]}],"axes":{"x":[-1,7],"y":[-5,6],"grid":true,"step":1},"w":340}
@opts
A) 16
B) 12
C) 4
D) 8
E) 10
@ans D
@idea
Se necesitan los cortes con el eje $X$ (raíces) y el vértice $x = -\dfrac{b}{2a}$ (tarjeta **La parábola**); luego el área es $\dfrac{\text{base}\cdot\text{altura}}{2}$.
@trad
Raíces: $x^2 - 6x + 5 = (x - 1)(x - 5) = 0$, entonces $x = 1$ y $x = 5$. La base mide $5 - 1 = 4$.

Vértice: $x = -\dfrac{-6}{2} = 3$ e $y = 9 - 18 + 5 = -4$. La altura es $4$.

$A = \dfrac{4 \cdot 4}{2} = 8$.

**Respuesta: 8 (D).**
