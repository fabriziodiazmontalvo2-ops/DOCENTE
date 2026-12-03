@leccion f2-optica
titulo: Óptica: reflexión, refracción, espejos y lentes
resumen: Aprenderás las leyes de la reflexión y de la refracción (Snell), el ángulo límite y la reflexión total, cómo forman imágenes los espejos y las lentes, y a calcular la iluminación de una superficie: el tema de Física II que más se repite en la UNCP.
prerrequisitos: f2-ondas, tr-agudos, ge-triangulos

@examen
Óptica es el tema de Física II con más preguntas en los exámenes recientes de la UNCP. Lo que más se repite:

- **Refracción y ángulo límite.** Ley de Snell con ángulos notables, rapidez de la luz en un medio ($v = c/n$), rayos que salen rasantes o que se reflejan totalmente, y el círculo luminoso que se ve sobre una fuente sumergida.
- **Espejos planos.** Trayectoria de un rayo que se refleja en dos o tres espejos (piden un ángulo) y número de imágenes entre dos espejos.
- **Lentes.** Posición de la imagen con la ecuación de las lentes, convergentes o divergentes.
- **Iluminación.** Ley de Lambert con un foco y un triángulo notable.
- **Proposiciones V/F** sobre la naturaleza de la luz (onda, interferencia) y sobre la ley de Snell.

Dibuja siempre la **normal**: todos los ángulos de la óptica se miden desde ella.

@teoria La luz y la reflexión
La **luz** es una onda electromagnética: no necesita un medio para propagarse y en el vacío viaja a $c = 3 \times 10^{8}\ \text{m/s}$. En un medio homogéneo se propaga en línea recta (por eso hay sombras y eclipses) y la representamos con **rayos**.

**Naturaleza de la luz.** Newton la imaginó formada por partículas y Huygens, como una onda. Young demostró su carácter ondulatorio con la **interferencia**: luz de un solo color (monocromática) que pasa por dos rendijas forma franjas claras y oscuras. Maxwell probó que es una onda electromagnética, y Einstein explicó el efecto fotoeléctrico con partículas de luz, los **fotones**. Hoy se acepta que la luz tiene **naturaleza dual**: se comporta como onda y como partícula.

**Leyes de la reflexión.** Cuando la luz rebota en una superficie:

- el rayo incidente, la **normal** y el rayo reflejado están en un mismo plano;
- el ángulo de incidencia es igual al ángulo de reflexión: $i = r$.

@fig {"t":"geo","pts":{"O":[0,0],"_g1":[-3,0],"_g2":[3,0],"_n":[0,2.7],"S":[-1.8,2.4],"_m1":[-0.9,1.2],"R":[1.8,2.4],"_m2":[0.9,1.2]},"seg":[["_g1","_g2","ground"],["O","_n","dash"],["S","_m1","arrow"],["_m1","O"],["O","_m2","arrow"],["_m2","R"]],"ang":[{"v":"O","a":"_n","b":"S","t":"i"},{"v":"O","a":"R","b":"_n","t":"r"}],"txt":[{"at":[0,3],"t":"normal"},{"at":[-2.4,1.75],"t":"incidente"},{"at":[2.4,1.75],"t":"reflejado"}],"nolab":true,"w":280,"cap":"Ley de la reflexión: el ángulo de incidencia i es igual al de reflexión r, ambos medidos desde la normal"}

> **Ejemplo:** un rayo forma $25^\circ$ con la superficie de un espejo. Su ángulo de incidencia es $90^\circ - 25^\circ = 65^\circ$, el de reflexión también, y el rayo incidente y el reflejado forman $2 \cdot 65^\circ = 130^\circ$.

> **Ojo:** los ángulos de incidencia y de reflexión se miden desde la **normal**, no desde la superficie.

@teoria Espejos planos
Un espejo plano forma una imagen **virtual** (detrás del espejo: se ve, pero no se puede proyectar en una pantalla), **derecha**, del **mismo tamaño** que el objeto y **simétrica**: está tan atrás del espejo como el objeto está delante.

@fig {"t":"geo","pts":{"_w1":[0,-0.3],"_w2":[0,3],"_o0":[-2,0],"_o1":[-2,1.5],"_i0":[2,0],"_i1":[2,1.5],"_m":[0,1.9],"_e":[-3.5,2.6],"_a1":[-1,1.7],"_a2":[-1.75,2.25],"_b0":[0,0]},"seg":[["_w1","_w2","ground"],["_o0","_o1","arrow"],["_i0","_i1","dash"],["_o1","_a1","arrow"],["_a1","_m"],["_m","_a2","arrow"],["_a2","_e"],["_m","_i1","dash"],["_o0","_b0","dash"],["_b0","_i0","dash"]],"dots":["_e"],"len":[["_o0","_b0","d"],["_b0","_i0","d"]],"txt":[{"at":[-2,1.95],"t":"objeto"},{"at":[2,1.95],"t":"imagen"},{"at":[-3.5,3],"t":"ojo"}],"w":280,"cap":"La imagen es virtual, derecha, del mismo tamaño y está tan atrás del espejo como el objeto está delante"}

> **Ejemplo:** si estás a $1{,}5\ \text{m}$ de un espejo, tu imagen está $1{,}5\ \text{m}$ detrás de él y te separan $3\ \text{m}$ de ella. Si te acercas $0{,}5\ \text{m}$, la distancia a tu imagen disminuye $1\ \text{m}$ y queda en $2\ \text{m}$.

- Si el espejo gira un ángulo $\alpha$, el rayo reflejado gira $2\alpha$.
- Para verte de cuerpo entero, el espejo debe medir al menos **la mitad de tu estatura**, con su borde inferior a la mitad de la altura de tus ojos.

**Dos espejos.** Si dos espejos planos forman un ángulo $\alpha$, el número de imágenes de un objeto colocado entre ellos es:

$$n = \frac{360^\circ}{\alpha} - 1$$

(cuando $\dfrac{360^\circ}{\alpha}$ es un número par, como en los problemas de examen). Con espejos perpendiculares se forman $3$ imágenes; con $60^\circ$, $5$.

Para seguir un rayo que se refleja en varios espejos, aplica $i = r$ en cada espejo y usa la suma de los ángulos de los triángulos que se forman.

> **Truco:** con dos espejos que forman un ángulo $\alpha$, el rayo final sale girado $2\alpha$ respecto del inicial. Con espejos perpendiculares regresa paralelo al rayo incidente y en sentido contrario: así funcionan los reflectores de las bicicletas.

@teoria Espejos esféricos
Un espejo esférico es un casquete de esfera espejado. Si refleja por dentro es **cóncavo** (convergente); si refleja por fuera, **convexo** (divergente). Sus elementos son el vértice $V$, el centro de curvatura $C$, el radio $R$ y el **foco** $F$, a la mitad del radio:

$$f = \frac{R}{2}$$

**Rayos notables** del espejo cóncavo:

- un rayo paralelo al eje se refleja pasando por el foco;
- un rayo que pasa por el foco se refleja paralelo al eje;
- un rayo que pasa por el centro de curvatura regresa por el mismo camino.

@fig {"t":"geo","pts":{"V":[0,0],"F":[-2,0],"C":[-4,0],"_x0":[-7,0],"_x1":[0.6,0],"_o0":[-6,0],"_o1":[-6,1.2],"_i0":[-2.888,0],"_i1":[-2.888,-0.587],"_p":[-0.184,1.2],"_q":[-0.043,-0.587],"_a1":[-3,1.2],"_a2":[-1.092,0.6],"_a3":[-4,0.6],"_a4":[-1.466,-0.587]},"arc":[{"c":"C","r":4,"a0":-25,"a1":25}],"seg":[["_x0","_x1"],["_o0","_o1","arrow"],["_i0","_i1","arrow"],["_o1","_a1","arrow"],["_a1","_p"],["_p","_a2","arrow"],["_a2","_i1"],["_o1","_a3","arrow"],["_a3","_q"],["_q","_a4","arrow"],["_a4","_i1"]],"dots":["F","C"],"labpos":{"V":"SE","F":"S","C":"S"},"txt":[{"at":[-6,1.6],"t":"objeto"},{"at":[-2.888,-1.1],"t":"imagen"}],"w":320,"cap":"Espejo cóncavo con el objeto más allá de C: la imagen es real, invertida y más pequeña"}

La posición de la imagen sale de la **ecuación de Descartes**, y su tamaño, del **aumento**:

$$\frac{1}{f} = \frac{1}{o} + \frac{1}{i}, \qquad A = -\frac{i}{o} = \frac{\text{tamaño de la imagen}}{\text{tamaño del objeto}}$$

Signos: $f > 0$ en el cóncavo y $f < 0$ en el convexo; $i > 0$ es imagen **real** (delante del espejo) e $i < 0$, **virtual** (detrás); $A > 0$ indica imagen **derecha** y $A < 0$, **invertida**.

> **Ejemplo:** un objeto está a $30\ \text{cm}$ de un espejo cóncavo de $f = 10\ \text{cm}$: $\dfrac{1}{i} = \dfrac{1}{10} - \dfrac{1}{30} = \dfrac{2}{30} \Rightarrow i = 15\ \text{cm}$, y $A = -\dfrac{15}{30} = -0{,}5$. La imagen es real, invertida y de la mitad del tamaño.

> **Truco:** el espejo convexo siempre da una imagen virtual, derecha y más pequeña, con un campo de visión amplio: por eso se usa en los retrovisores y en las esquinas de las tiendas.

@teoria Refracción y ley de Snell
La **refracción** es el cambio de dirección de la luz al pasar de un medio a otro, porque cambia su rapidez. Cada medio tiene un **índice de refracción**:

$$n = \frac{c}{v}$$

Como $v \le c$, siempre $n \ge 1$. Valores usuales: aire $1$, agua $\tfrac{4}{3}$, vidrio $1{,}5$ y diamante $2{,}4$.

> **Ejemplo:** en un vidrio de $n = 1{,}5$, la luz viaja a $v = \dfrac{3 \times 10^{8}}{1{,}5} = 2 \times 10^{8}\ \text{m/s}$.

**Ley de Snell.** Con los ángulos medidos desde la normal:

$$n_1 \operatorname{sen}\theta_1 = n_2 \operatorname{sen}\theta_2$$

@fig {"t":"geo","pts":{"O":[0,0],"_l":[-3,0],"_r":[3,0],"_l2":[-3,-3],"_r2":[3,-3],"_nu":[0,2.7],"_nd":[0,-2.9],"S":[-2.4,1.8],"_m1":[-1.2,0.9],"T":[1.8,-2.4],"_m2":[0.9,-1.2]},"shade":[["_l","_r","_r2","_l2"]],"seg":[["_l","_r"],["_nu","_nd","dash"],["S","_m1","arrow"],["_m1","O"],["O","_m2","arrow"],["_m2","T"]],"ang":[{"v":"O","a":"_nu","b":"S","t":"53°"},{"v":"O","a":"_nd","b":"T","t":"37°"}],"txt":[{"at":[1.9,1],"t":"aire (n = 1)"},{"at":[-1.75,-1.4],"t":"agua (n = 4/3)"}],"nolab":true,"w":260,"cap":"Al pasar a un medio de mayor índice, el rayo se acerca a la normal"}

- Al pasar a un medio de **mayor** índice, el rayo se **acerca** a la normal; al pasar a uno de menor índice, se aleja.
- La **frecuencia** (el color) no cambia; la rapidez y la longitud de onda sí: $\lambda = \dfrac{\lambda_0}{n}$.

> **Ejemplo:** un rayo pasa del aire al agua con $53^\circ$ de incidencia: $(1)\operatorname{sen} 53^\circ = \tfrac{4}{3}\operatorname{sen}\theta_2 \Rightarrow \operatorname{sen}\theta_2 = 0{,}8 \cdot \tfrac{3}{4} = 0{,}6$, así que $\theta_2 = 37^\circ$.

> **Ojo:** si la figura da los ángulos que los rayos forman con la **superficie**, usa sus complementos o escribe la ley con cosenos: $n_1\cos\alpha = n_2\cos\beta$.

@teoria Ángulo límite, reflexión total y profundidad aparente
Cuando la luz pasa de un medio de **mayor** índice a uno de **menor** índice (del agua o del vidrio al aire), se aleja de la normal. Hay un ángulo de incidencia, el **ángulo límite** $L$, con el que el rayo sale rasante (a $90^\circ$):

$$\operatorname{sen} L = \frac{n_2}{n_1} \qquad (n_1 > n_2)$$

Si el ángulo de incidencia es **mayor** que $L$, la luz no sale: se produce la **reflexión total interna**. Así viaja la luz por la fibra óptica, y por eso brilla tanto el diamante.

@fig {"t":"geo","pts":{"S":[0,-3],"_p1":[-1.092,0],"_q1":[-2.004,1.315],"_p2":[2.25,0],"_q2":[3.7,0],"_p3":[4,0],"_q3":[6,-1.5],"_l":[-2.6,0],"_r":[6.8,0],"_l2":[-2.6,-3.5],"_r2":[6.8,-3.5],"_n1u":[-1.092,1.3],"_n1d":[-1.092,-1.1],"_n2u":[2.25,1.1],"_n2d":[2.25,-1.3],"_n3u":[4,1.1],"_n3d":[4,-1.3],"_h1":[-0.546,-1.5],"_h2":[1.125,-1.5],"_h3":[2,-1.5],"_h4":[5,-0.75]},"shade":[["_l","_r","_r2","_l2"]],"seg":[["_l","_r"],["_n1u","_n1d","dash"],["_n2u","_n2d","dash"],["_n3u","_n3d","dash"],["S","_h1","arrow"],["_h1","_p1"],["_p1","_q1","arrow"],["S","_h2","arrow"],["_h2","_p2"],["_p2","_q2","arrow"],["S","_h3","arrow"],["_h3","_p3"],["_p3","_h4","arrow"],["_h4","_q3"]],"dots":["S"],"ang":[{"v":"_p2","a":"S","b":"_n2d","t":"L"}],"labpos":{"S":"S"},"txt":[{"at":[-1.8,-2.9],"t":"vidrio (n = 5/3)"},{"at":[5.6,1],"t":"aire"}],"w":330,"cap":"Con ángulo de incidencia menor que L la luz sale; igual a L sale rasante; mayor que L se refleja totalmente"}

> **Ejemplo:** para un vidrio de $n = \tfrac{5}{3}$ rodeado de aire, $\operatorname{sen} L = \tfrac{3}{5}$, así que $L = 37^\circ$. Un rayo que llega desde el vidrio con $45^\circ$ se refleja totalmente; uno que llega con $30^\circ$ sale al aire.

**Círculo luminoso.** Una fuente a una profundidad $h$ solo deja salir luz por un círculo de la superficie de radio $R = h\tan L$; fuera de él, los rayos se reflejan totalmente.

**Profundidad aparente.** Un objeto sumergido, visto casi en vertical desde otro medio, parece estar a la profundidad:

$$h' = h\,\frac{n_{\text{observador}}}{n_{\text{objeto}}}$$

> **Ejemplo:** una moneda en el fondo de una piscina de $2\ \text{m}$ de agua ($n = \tfrac{4}{3}$), vista desde el aire: $h' = 2 \cdot \dfrac{1}{4/3} = 1{,}5\ \text{m}$. La piscina parece menos profunda.

@teoria Lentes delgadas
Una **lente** es un cuerpo transparente limitado por dos superficies curvas que refractan la luz. Las **convergentes** (más gruesas en el centro) juntan los rayos paralelos en el foco; las **divergentes** (más delgadas en el centro) los separan como si salieran del foco.

**Rayos notables** de la lente convergente:

- un rayo paralelo al eje sale pasando por el foco del otro lado;
- un rayo que pasa por el centro óptico no se desvía;
- un rayo que pasa por el foco del lado del objeto sale paralelo al eje.

@fig {"t":"geo","pts":{"_c":[0,0],"_lt":[0,2.3],"_lb":[0,-2.3],"_x0":[-4.5,0],"_x1":[7.5,0],"F":[-2,0],"_F2":[2,0],"_o0":[-3,0],"_o1":[-3,1],"_i0":[6,0],"_i1":[6,-2],"_p":[0,1],"_q":[0,-2],"_a1":[-1.5,1],"_a2":[3,-0.5],"_a3":[-1.5,0.5],"_a4":[3,-1],"_a5":[-2.5,0.5],"_a6":[3,-2]},"seg":[["_c","_lt","arrow"],["_c","_lb","arrow"],["_x0","_x1"],["_o0","_o1","arrow"],["_i0","_i1","arrow"],["_o1","_a1","arrow"],["_a1","_p"],["_p","_a2","arrow"],["_a2","_i1"],["_o1","_a3","arrow"],["_a3","_c"],["_c","_a4","arrow"],["_a4","_i1"],["_o1","_a5","arrow"],["_a5","_q"],["_q","_a6","arrow"],["_a6","_i1"]],"dots":["F","_F2"],"labpos":{"F":"S"},"txt":[{"at":[2,-0.4],"t":"F"},{"at":[-3,1.4],"t":"objeto"},{"at":[6,-2.45],"t":"imagen"}],"w":330,"cap":"Lente convergente con el objeto entre F y 2F: la imagen es real, invertida y más grande"}

Se usan las mismas ecuaciones que en los espejos:

$$\frac{1}{f} = \frac{1}{o} + \frac{1}{i}, \qquad A = -\frac{i}{o}$$

con $f > 0$ en la lente convergente y $f < 0$ en la divergente; $i > 0$ es imagen real (al otro lado de la lente) e $i < 0$, virtual (del mismo lado que el objeto).

> **Ejemplo:** convergente de $f = 20\ \text{cm}$ y objeto a $30\ \text{cm}$: $\dfrac{1}{i} = \dfrac{1}{20} - \dfrac{1}{30} = \dfrac{1}{60} \Rightarrow i = 60\ \text{cm}$ y $A = -2$. Imagen real, invertida y del doble de tamaño.

> **Ejemplo:** divergente de $f = -15\ \text{cm}$ y objeto a $30\ \text{cm}$: $\dfrac{1}{i} = -\dfrac{1}{15} - \dfrac{1}{30} = -\dfrac{1}{10} \Rightarrow i = -10\ \text{cm}$ y $A = \tfrac{1}{3}$. Imagen virtual, derecha y de la tercera parte; la lente divergente siempre da imágenes así.

**Potencia de una lente.** $P = \dfrac{1}{f}$, con $f$ en metros; se mide en **dioptrías** (D). Una lente de $f = 0{,}25\ \text{m}$ tiene $P = 4\ \text{D}$; una de $-2\ \text{D}$ es divergente, con $f = -0{,}5\ \text{m}$, y sirve para corregir la miopía.

@teoria Fotometría: iluminación
La **fotometría** mide la luz tal como la percibe el ojo:

- **intensidad luminosa** $I$ de un foco, en candelas (cd);
- **flujo luminoso**, la energía luminosa que sale del foco por segundo, en lúmenes (lm);
- **iluminación** $E$ de una superficie, en lux: $1\ \text{lx} = 1\ \text{lm/m}^2$.

Si los rayos llegan **perpendiculares** a la superficie, la iluminación disminuye con el cuadrado de la distancia:

$$E = \frac{I}{d^2}$$

> **Ejemplo:** un foco de $40\ \text{cd}$ está a $2\ \text{m}$ sobre una mesa. Justo debajo, $E = \dfrac{40}{2^2} = 10\ \text{lx}$. Al doble de distancia, la iluminación sería $4$ veces menor.

**Ley de Lambert.** Si los rayos llegan inclinados un ángulo $\theta$ respecto de la **normal** a la superficie:

$$E = \frac{I\cos\theta}{d^2}$$

@fig {"t":"geo","pts":{"L":[0,3],"_f":[0,0],"P":[4,0],"_g1":[-1.2,0],"_g2":[5.2,0],"_np":[4,2.2],"_m":[2,1.5]},"circ":[{"c":"L","r":0.22,"fill":true}],"seg":[["_g1","_g2","ground"],["L","_f","dash"],["L","_m","arrow"],["_m","P"],["P","_np","dash"]],"ang":[{"v":"P","a":"_np","b":"L","t":"θ"},{"v":"_f","a":"P","b":"L","right":true}],"len":[["L","_f","h"],["L","P","d"]],"labpos":{"L":"N","P":"SE"},"w":260,"cap":"Ley de Lambert: si los rayos llegan inclinados un ángulo θ respecto de la normal, E = I cos θ / d²"}

> **Ejemplo:** un foco de $100\ \text{cd}$ está a $h = 3\ \text{m}$ de altura. En un punto del piso a $4\ \text{m}$ del pie de la vertical, $d = 5\ \text{m}$ (triángulo $3$-$4$-$5$) y $\cos\theta = \tfrac{3}{5}$, así que $E = \dfrac{100 \cdot 0{,}6}{5^2} = 2{,}4\ \text{lx}$.

> **Ojo:** $\theta$ es el ángulo con la **normal** a la superficie iluminada (la vertical, si es el piso), no el ángulo con el piso.

@formulas
- Reflexión: $i = r$ (desde la normal); espejos planos que forman $\alpha$: $n = \dfrac{360^\circ}{\alpha} - 1$ imágenes
- Espejos esféricos y lentes: $\dfrac{1}{f} = \dfrac{1}{o} + \dfrac{1}{i}$; $\ A = -\dfrac{i}{o}$; $\ f = \dfrac{R}{2}$ (espejos); $\ P = \dfrac{1}{f}$ (lentes, en dioptrías)
- Índice de refracción: $n = \dfrac{c}{v}$; $\ \lambda = \dfrac{\lambda_0}{n}$
- Ley de Snell: $n_1\operatorname{sen}\theta_1 = n_2\operatorname{sen}\theta_2$
- Ángulo límite: $\operatorname{sen} L = \dfrac{n_2}{n_1}$; círculo luminoso: $R = h\tan L$
- Profundidad aparente: $h' = h\,\dfrac{n_{\text{obs}}}{n_{\text{obj}}}$
- Iluminación: $E = \dfrac{I}{d^2}$; ley de Lambert: $E = \dfrac{I\cos\theta}{d^2}$

@errores
- Medir los ángulos desde la superficie en lugar de desde la normal (en la reflexión, en Snell y en Lambert).
- Creer que en la refracción cambia la frecuencia: cambian la rapidez y la longitud de onda.
- Buscar un ángulo límite cuando la luz pasa del aire al agua: solo existe al pasar a un medio de **menor** índice.
- Olvidar los signos: imagen virtual con $i$ negativo; espejo o lente divergente con $f$ negativo.
- Usar $R$ en lugar de $f = \dfrac{R}{2}$ en los espejos esféricos.
- En el espejo plano, creer que el rayo reflejado gira lo mismo que el espejo: gira el doble.
- En la iluminación, dividir entre $d$ en vez de entre $d^2$, u olvidar el $\cos\theta$ cuando los rayos llegan inclinados.

@ejemplo De la teoría al ejercicio: índice y rapidez con Snell
@q
Un rayo de luz pasa del aire a un bloque de vidrio. El ángulo de incidencia es $60^\circ$ y el de refracción, $30^\circ$. Determina el índice de refracción del vidrio y la rapidez de la luz en él. ($c = 3 \times 10^{8}\ \text{m/s}$)
@idea
Se aplica **Refracción y ley de Snell**: conocidos los dos ángulos, Snell da el índice del vidrio, y $n = \dfrac{c}{v}$ da la rapidez.
@trad
**Esquema.** Interfaz aire–vidrio con su normal; el rayo incide con $60^\circ$ y se refracta con $30^\circ$, más cerca de la normal, porque el vidrio tiene mayor índice.

**Ley de Snell.** $n_1\operatorname{sen}\theta_1 = n_2\operatorname{sen}\theta_2 \Rightarrow (1)\operatorname{sen} 60^\circ = n\operatorname{sen} 30^\circ$.

**Índice.** $n = \dfrac{\sqrt{3}/2}{1/2} = \sqrt{3} \approx 1{,}73$.

**Rapidez.** $v = \dfrac{c}{n} = \dfrac{3 \times 10^{8}\ \text{m/s}}{\sqrt{3}} = \sqrt{3} \times 10^{8}\ \text{m/s} \approx 1{,}73 \times 10^{8}\ \text{m/s}$.

**Respuesta: $n = \sqrt{3}$ y $v = \sqrt{3} \times 10^{8}\ \text{m/s}$.**
@fast
Junta las dos fórmulas: $\dfrac{v_2}{v_1} = \dfrac{\operatorname{sen}\theta_2}{\operatorname{sen}\theta_1}$. Entonces $v = c\,\dfrac{\operatorname{sen} 30^\circ}{\operatorname{sen} 60^\circ} = 3 \times 10^{8} \cdot \dfrac{1}{\sqrt{3}} = \sqrt{3} \times 10^{8}\ \text{m/s}$, sin pasar por $n$.

@ejemplo De la teoría al ejercicio: espejo de aumento
@q
Un objeto de $4\ \text{cm}$ de altura está a $10\ \text{cm}$ de un espejo cóncavo de $30\ \text{cm}$ de radio de curvatura. Determina la posición, el tamaño y las características de la imagen.
@idea
Se aplica **Espejos esféricos**: «espejo cóncavo» y «radio de curvatura» llevan a $f = \dfrac{R}{2}$ y a la ecuación $\dfrac{1}{f} = \dfrac{1}{o} + \dfrac{1}{i}$. El objeto está entre el foco y el espejo, así que espera una imagen virtual.
@trad
**Esquema.** Espejo cóncavo con $f = \dfrac{30}{2} = 15\ \text{cm}$; el objeto, a $o = 10\ \text{cm}$, queda entre $F$ y el vértice.

**Ecuación.** $\dfrac{1}{i} = \dfrac{1}{f} - \dfrac{1}{o} = \dfrac{1}{15} - \dfrac{1}{10} = \dfrac{2 - 3}{30} = -\dfrac{1}{30} \Rightarrow i = -30\ \text{cm}$.

**Aumento.** $A = -\dfrac{i}{o} = -\dfrac{-30}{10} = 3$; tamaño de la imagen: $3 \cdot 4\ \text{cm} = 12\ \text{cm}$.

**Características.** $i < 0$: virtual (detrás del espejo); $A > 0$: derecha; $|A| > 1$: más grande.

**Respuesta: a $30\ \text{cm}$ detrás del espejo; virtual, derecha y de $12\ \text{cm}$.** Es el espejo que se usa para maquillarse o afeitarse.
@fast
Despeja de una vez: $i = \dfrac{of}{o - f} = \dfrac{(10)(15)}{10 - 15} = -30\ \text{cm}$. El signo negativo ya te dice que la imagen es virtual.

@ejemplo De la teoría al ejercicio: círculo luminoso
@q
En el fondo de un estanque de $3\ \text{m}$ de profundidad, lleno de un líquido de índice de refracción $1{,}25$, hay un foco pequeño. Vista desde arriba, la luz solo sale por un círculo de la superficie. Determina el radio de ese círculo.
@idea
Se aplica **Ángulo límite, reflexión total y profundidad aparente**: la luz va de un medio de mayor índice al aire, y en el borde del círculo el rayo incide justo con el ángulo límite; más afuera se refleja totalmente.
@trad
**Esquema.** Desde el foco, a $3\ \text{m}$ de profundidad, sale un cono de rayos. El rayo del borde llega a la superficie con el ángulo límite $L$ y forma un triángulo rectángulo de cateto vertical $3\ \text{m}$ y cateto horizontal $R$.

**Ángulo límite.** $\operatorname{sen} L = \dfrac{n_{\text{aire}}}{n} = \dfrac{1}{1{,}25} = \dfrac{4}{5} \Rightarrow L = 53^\circ$.

**Radio.** $\tan L = \dfrac{R}{h} \Rightarrow R = h\tan 53^\circ = (3\ \text{m})\left(\dfrac{4}{3}\right) = 4\ \text{m}$.

**Respuesta: $4\ \text{m}$.**
@fast
$\operatorname{sen} L = \tfrac{4}{5}$ es el triángulo $3$-$4$-$5$: el cateto opuesto a $L$ mide $4$ cuando el adyacente mide $3$. Con $h = 3\ \text{m}$, el radio es $4\ \text{m}$ directamente.

@ejercicio
id: f2-optica-e01
nivel: 1
diag: si
@q
Un rayo de luz incide sobre un espejo plano formando $30^\circ$ con su superficie. Determina el ángulo que forman el rayo incidente y el rayo reflejado.
@opts
A) $60^\circ$
B) $30^\circ$
C) $90^\circ$
D) $120^\circ$
E) $150^\circ$
@ans D
@idea
Se aplica **La luz y la reflexión**: el dato «$30^\circ$ con su superficie» no es el ángulo de incidencia; primero hay que pasarlo a la normal y luego usar $i = r$.
@pista
El ángulo de incidencia se mide desde la normal. ¿Cuánto vale si el rayo forma $30^\circ$ con la superficie?
@trad
**Esquema.** Dibuja la normal en el punto de incidencia. El rayo incidente forma $30^\circ$ con el espejo, así que forma $90^\circ - 30^\circ = 60^\circ$ con la normal.

**Ley de la reflexión.** $i = r = 60^\circ$.

**Ángulo entre los rayos.** $i + r = 60^\circ + 60^\circ = 120^\circ$.

**Respuesta: $120^\circ$ (D).** La A da solo el ángulo de incidencia y la E resta $30^\circ$ de $180^\circ$ una sola vez.
@fast
Cada rayo forma $30^\circ$ con el espejo, uno a cada lado de la normal; lo que queda entre ellos es $180^\circ - 2(30^\circ) = 120^\circ$.

@ejercicio
id: f2-optica-e02
nivel: 1
@q
Dos espejos planos forman un ángulo de $45^\circ$. ¿Cuántas imágenes de un objeto colocado entre ellos se forman?
@opts
A) $8$
B) $3$
C) $9$
D) $4$
E) $7$
@ans E
@idea
Se aplica **Espejos planos**: con dos espejos que forman un ángulo $\alpha$, el número de imágenes es $n = \dfrac{360^\circ}{\alpha} - 1$.
@trad
**Esquema.** Dos espejos con un ángulo $\alpha = 45^\circ$ entre ellos y el objeto en medio; cada imagen vuelve a reflejarse en el otro espejo.

**Fórmula.** $n = \dfrac{360^\circ}{\alpha} - 1$.

**Reemplazo.** $n = \dfrac{360^\circ}{45^\circ} - 1 = 8 - 1 = 7$.

**Respuesta: $7$ imágenes (E).** La A olvida restar $1$, la B usa $180^\circ$ en lugar de $360^\circ$ y la C suma $1$ en lugar de restarlo.
@fast
Con $90^\circ$ se forman $3$ imágenes ($4 - 1$). Al reducir el ángulo a la mitad, $\dfrac{360^\circ}{\alpha}$ se duplica: $8 - 1 = 7$.

@ejercicio
id: f2-optica-e03
nivel: 2
diag: si
@q
Un rayo de luz pasa del aire a un líquido de índice de refracción $1{,}2$, con un ángulo de incidencia de $37^\circ$. Determina el ángulo de refracción.
@opts
A) $30^\circ$
B) $46^\circ$
C) $53^\circ$
D) $60^\circ$
E) $37^\circ$
@ans A
@idea
Se aplica **Refracción y ley de Snell**: conocidos los índices y el ángulo de incidencia, $n_1\operatorname{sen}\theta_1 = n_2\operatorname{sen}\theta_2$ da el ángulo de refracción.
@pista
$\operatorname{sen} 37^\circ = 0{,}6$. ¿Qué ángulo notable tiene seno $0{,}5$?
@trad
**Esquema.** Interfaz aire–líquido con su normal. Como el líquido tiene mayor índice, el rayo refractado se acerca a la normal ($\theta_2 < 37^\circ$).

**Ley de Snell.** $n_1\operatorname{sen}\theta_1 = n_2\operatorname{sen}\theta_2 \Rightarrow (1)(0{,}6) = (1{,}2)\operatorname{sen}\theta_2$.

**Despeje.** $\operatorname{sen}\theta_2 = \dfrac{0{,}6}{1{,}2} = 0{,}5 \Rightarrow \theta_2 = 30^\circ$.

**Respuesta: $30^\circ$ (A).** La B multiplica por el índice en lugar de dividir (el rayo se alejaría de la normal), la D da el ángulo con la superficie y la E supone que la luz no se desvía.
@fast
Al entrar a un medio de mayor índice el ángulo debe bajar de $37^\circ$, y la única alternativa menor es la A. Compruébalo: $\dfrac{0{,}6}{1{,}2} = 0{,}5 = \operatorname{sen} 30^\circ$.

@ejercicio
id: f2-optica-e04
nivel: 2
@q
Un objeto se coloca a $60\ \text{cm}$ de un espejo cóncavo de $20\ \text{cm}$ de distancia focal. Determina la posición de la imagen y sus características.
@opts
A) A $30\ \text{cm}$ del espejo; virtual y derecha
B) A $15\ \text{cm}$ del espejo; real e invertida
C) A $30\ \text{cm}$ del espejo; real e invertida
D) A $40\ \text{cm}$ del espejo; real e invertida
E) A $60\ \text{cm}$ del espejo; real y del mismo tamaño
@ans C
@idea
Se aplica **Espejos esféricos**: «espejo cóncavo» con $f$ y $o$ conocidos lleva a la ecuación $\dfrac{1}{f} = \dfrac{1}{o} + \dfrac{1}{i}$; los signos de $i$ y de $A$ dan las características.
@trad
**Esquema.** Espejo cóncavo con $f = 20\ \text{cm}$, así que $C$ está a $40\ \text{cm}$; el objeto, a $60\ \text{cm}$, está más allá de $C$.

**Ecuación.** $\dfrac{1}{i} = \dfrac{1}{f} - \dfrac{1}{o} = \dfrac{1}{20} - \dfrac{1}{60} = \dfrac{3 - 1}{60} = \dfrac{1}{30} \Rightarrow i = 30\ \text{cm}$.

**Aumento.** $A = -\dfrac{i}{o} = -\dfrac{30}{60} = -0{,}5$.

**Características.** $i > 0$: real (delante del espejo); $A < 0$: invertida; $|A| = 0{,}5$: de la mitad del tamaño.

**Respuesta: a $30\ \text{cm}$ del espejo; real e invertida (C).** La B suma los inversos en lugar de restarlos, la D resta las distancias y la A equivoca el signo.
@fast
$i = \dfrac{of}{o - f} = \dfrac{(60)(20)}{60 - 20} = 30\ \text{cm}$, positivo: real. Además, todo objeto más allá de $C$ da una imagen real e invertida entre $F$ y $C$ (entre $20$ y $40\ \text{cm}$).

@ejercicio
id: f2-optica-e05
nivel: 2
@q
Un foco $L$ está a $4\ \text{m}$ de altura sobre el piso. En un punto $P$ del piso, a $3\ \text{m}$ del pie de la vertical que pasa por el foco, la iluminación es de $4\ \text{lx}$. Determina la intensidad luminosa del foco.

@fig {"t":"geo","pts":{"L":[0,4],"_f":[0,0],"P":[3,0],"_g1":[-1.2,0],"_g2":[4.4,0]},"circ":[{"c":"L","r":0.22,"fill":true}],"seg":[["_g1","_g2","ground"],["L","_f","dash"],["L","P"]],"ang":[{"v":"_f","a":"P","b":"L","right":true}],"len":[["L","_f","4 m"]],"txt":[{"at":[1.5,0.35],"t":"3 m"}],"labpos":{"L":"N","P":"SE"},"w":200}
@opts
A) $100\ \text{cd}$
B) $125\ \text{cd}$
C) $80\ \text{cd}$
D) $25\ \text{cd}$
E) $64\ \text{cd}$
@ans B
@idea
Se aplica **Fotometría: iluminación**: los rayos llegan inclinados al punto $P$, así que vale la ley de Lambert, $E = \dfrac{I\cos\theta}{d^2}$. La distancia y el coseno salen del triángulo $3$-$4$-$5$.
@pista
La distancia del foco a $P$ es la hipotenusa. El ángulo $\theta$ es el que forma el rayo con la vertical, que es la normal al piso.
@trad
**Esquema.** Triángulo rectángulo de altura $4\ \text{m}$ y base $3\ \text{m}$: la distancia del foco $L$ al punto $P$ es la hipotenusa, $d = 5\ \text{m}$. El rayo $LP$ forma $\theta$ con la vertical, con $\cos\theta = \dfrac{4}{5}$.

**Ley de Lambert.** $E = \dfrac{I\cos\theta}{d^2} \Rightarrow I = \dfrac{E\,d^2}{\cos\theta}$.

**Reemplazo.** $I = \dfrac{(4\ \text{lx})(5\ \text{m})^2}{0{,}8} = \dfrac{100}{0{,}8} = 125\ \text{cd}$.

**Respuesta: $125\ \text{cd}$ (B).** La A olvida el coseno, la C multiplica por él en lugar de dividir, la D usa $d$ en lugar de $d^2$ y la E toma la altura como si fuera la distancia.
@fast
$E\,d^2 = 4 \cdot 25 = 100$, y dividir entre $\cos\theta = 0{,}8 = \tfrac{4}{5}$ es multiplicar por $\tfrac{5}{4}$: $100 \cdot \tfrac{5}{4} = 125\ \text{cd}$.

@ejercicio
id: f2-optica-e06
nivel: 2
@q
El ángulo límite de un material transparente respecto del aire es $37^\circ$. Determina su índice de refracción y la rapidez de la luz en él. ($c = 3 \times 10^{8}\ \text{m/s}$)
@opts
A) $\tfrac{5}{4}$ y $2{,}4 \times 10^{8}\ \text{m/s}$
B) $\tfrac{3}{5}$ y $5 \times 10^{8}\ \text{m/s}$
C) $\tfrac{5}{3}$ y $5 \times 10^{8}\ \text{m/s}$
D) $\tfrac{4}{3}$ y $2{,}25 \times 10^{8}\ \text{m/s}$
E) $\tfrac{5}{3}$ y $1{,}8 \times 10^{8}\ \text{m/s}$
@ans E
@idea
Se aplican **Ángulo límite, reflexión total y profundidad aparente** ($\operatorname{sen} L = \dfrac{n_{\text{aire}}}{n}$) y **Refracción y ley de Snell** ($n = \dfrac{c}{v}$).
@trad
**Esquema.** La luz va del material al aire; con incidencia $L = 37^\circ$ sale rasante, a $90^\circ$.

**Ángulo límite.** $\operatorname{sen} L = \dfrac{1}{n} \Rightarrow n = \dfrac{1}{\operatorname{sen} 37^\circ} = \dfrac{1}{0{,}6} = \dfrac{5}{3}$.

**Rapidez.** $v = \dfrac{c}{n} = \dfrac{3 \times 10^{8}\ \text{m/s}}{5/3} = 1{,}8 \times 10^{8}\ \text{m/s}$.

**Respuesta: $\tfrac{5}{3}$ y $1{,}8 \times 10^{8}\ \text{m/s}$ (E).** La A usa el coseno, la B invierte la fórmula (un índice menor que $1$ es imposible) y la C multiplica $c$ por $n$ (nada viaja más rápido que la luz en el vacío).
@fast
Como $n = \dfrac{1}{\operatorname{sen} L}$ y $v = \dfrac{c}{n}$, resulta $v = c\operatorname{sen} L = (3 \times 10^{8})(0{,}6) = 1{,}8 \times 10^{8}\ \text{m/s}$. Descarta B y C de entrada: $n < 1$ o $v > c$ son imposibles.

@ejercicio
id: f2-optica-e07
nivel: 3
@q
Dos espejos planos, (1) y (2), forman un ángulo de $70^\circ$. Un rayo de luz incide sobre el espejo (1) formando $50^\circ$ con su superficie, se refleja y luego incide sobre el espejo (2), como se muestra. Determina el ángulo de incidencia $\theta$ sobre el espejo (2).

@fig {"t":"geo","pts":{"O":[0,0],"_m1":[7.6,0],"_m2":[2.599,7.142],"_p1":[5,0],"_s":[6.928,2.298],"_p2":[1.513,4.156],"_e":[5.649,4.885],"_n2":[3.016,3.609],"_h1":[5.964,1.149],"_h2":[3.256,2.078],"_h3":[3.581,4.521]},"seg":[["O","_m1","ground"],["_m2","O","ground"],["_s","_h1","arrow"],["_h1","_p1"],["_p1","_h2","arrow"],["_h2","_p2"],["_p2","_h3","arrow"],["_h3","_e"],["_p2","_n2","dash"]],"ang":[{"v":"O","a":"_m1","b":"_m2","t":"70°"},{"v":"_p1","a":"_m1","b":"_s","t":"50°"},{"v":"_p2","a":"_n2","b":"_p1","t":"θ"}],"txt":[{"at":[6.9,-0.55],"t":"(1)"},{"at":[2.049,6.842],"t":"(2)"}],"nolab":true,"w":300}
@opts
A) $60^\circ$
B) $30^\circ$
C) $20^\circ$
D) $40^\circ$
E) $70^\circ$
@ans B
@idea
Se aplica **La luz y la reflexión** ($i = r$) en el espejo (1) y luego la geometría de **Espejos planos**: el rayo reflejado, los dos espejos y el vértice forman un triángulo cuyos ángulos suman $180^\circ$.
@pista
Tras reflejarse, el rayo también forma $50^\circ$ con el espejo (1). En el triángulo que forman el vértice y los dos puntos de incidencia, ¿cuánto mide el tercer ángulo?
@trad
**Esquema.** Llama $O$ al vértice, $P$ al punto de incidencia en (1) y $Q$ al punto de incidencia en (2). El triángulo $OPQ$ tiene $70^\circ$ en $O$.

**Reflexión en (1).** El rayo reflejado forma con el espejo (1) el mismo ángulo que el incidente, $50^\circ$: ese es el ángulo del triángulo en $P$.

**Triángulo $OPQ$.** El ángulo en $Q$, entre el rayo y el espejo (2), es $180^\circ - 70^\circ - 50^\circ = 60^\circ$.

**Ángulo de incidencia.** Se mide desde la normal: $\theta = 90^\circ - 60^\circ = 30^\circ$.

**Respuesta: $30^\circ$ (B).** La A da el ángulo con la superficie (falta pasar a la normal), la C toma los $50^\circ$ como si fueran con la normal y la D es el ángulo de incidencia en el espejo (1).
@fast
En el triángulo $OPQ$, el ángulo con la superficie en $Q$ es $180^\circ - 70^\circ - 50^\circ = 60^\circ$; su complemento es la incidencia: $\theta = 30^\circ$.

@ejercicio
id: f2-optica-e08
nivel: 3
@q
Con una lente convergente de $15\ \text{cm}$ de distancia focal se quiere proyectar sobre una pantalla la imagen de un objeto, aumentada $3$ veces. ¿A qué distancias de la lente deben colocarse el objeto y la pantalla, respectivamente?
@opts
A) $20\ \text{cm}$ y $60\ \text{cm}$
B) $10\ \text{cm}$ y $30\ \text{cm}$
C) $15\ \text{cm}$ y $45\ \text{cm}$
D) $60\ \text{cm}$ y $20\ \text{cm}$
E) $5\ \text{cm}$ y $15\ \text{cm}$
@ans A
@idea
Se aplica **Lentes delgadas**. La palabra «pantalla» indica que la imagen es **real** (se puede proyectar) y, por tanto, invertida: $A = -3$, es decir, $i = 3o$. Luego basta la ecuación de las lentes.
@pista
Si la imagen es real y $3$ veces mayor, $i = 3o$. Reemplaza en $\dfrac{1}{f} = \dfrac{1}{o} + \dfrac{1}{i}$.
@trad
**Esquema.** Objeto a una distancia $o$ de la lente; imagen real e invertida en la pantalla, al otro lado, a $i = 3o$.

**Ecuación de las lentes.** $\dfrac{1}{15} = \dfrac{1}{o} + \dfrac{1}{3o} = \dfrac{4}{3o}$.

**Despeje.** $3o = 60 \Rightarrow o = 20\ \text{cm}$, y la pantalla va a $i = 3(20) = 60\ \text{cm}$.

**Comprobación.** $\dfrac{1}{20} + \dfrac{1}{60} = \dfrac{4}{60} = \dfrac{1}{15}$, como debe ser.

**Respuesta: $20\ \text{cm}$ y $60\ \text{cm}$ (A).** La B corresponde a una imagen virtual (como la de una lupa), que no se puede proyectar; la C pone el objeto en el foco, donde no se forma imagen; y la D intercambia las distancias.
@fast
Para una imagen real de aumento $m$: $o = \dfrac{f(m + 1)}{m}$ e $i = f(m + 1)$. Con $f = 15\ \text{cm}$ y $m = 3$: $o = 20\ \text{cm}$ e $i = 60\ \text{cm}$.
