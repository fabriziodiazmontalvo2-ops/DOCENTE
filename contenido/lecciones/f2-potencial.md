@leccion f2-potencial
titulo: Potencial eléctrico y condensadores
resumen: Aprenderás a calcular el potencial y la energía potencial de cargas puntuales, el trabajo para mover una carga y la capacidad, la carga y la energía de condensadores solos o asociados, tal como lo pregunta la UNCP.
prerrequisitos: f2-electrostatica, f1-trabajo, f1-energia

@examen
En la UNCP esta parte de la electricidad llega como una pregunta de cálculo directo, casi siempre con figura. Los modelos que se repiten son:

- **Potencial en un punto** debido a una o varias cargas puntuales colocadas en los vértices de un triángulo o de un cuadrado. Se suma con signo.
- **Trabajo para trasladar una carga** de un punto a otro, o desde el infinito: $W = q\,\Delta V$.
- **Campo uniforme entre placas:** $V = Ed$, con la distancia medida a lo largo del campo.
- **Asociación de condensadores:** capacidad equivalente de una figura y la carga, el voltaje o la energía de uno de ellos.
- **Condensador de placas paralelas:** qué pasa con $C$, $Q$, $V$ y $U$ si cambias la separación o pones un dieléctrico, en formato de proposiciones V/F.

La clave del tema: el potencial es un **escalar**. Nada de vectores ni descomposiciones: solo sumas con signo.

@teoria Potencial eléctrico de una carga puntual
Una carga $Q$ modifica el espacio que la rodea. El **potencial eléctrico** $V$ de un punto dice cuánta energía tendría cada coulomb de carga colocado allí. Es una magnitud **escalar** (no tiene dirección) y se mide en voltios: $1\ \text{V} = 1\ \text{J/C}$.

Una carga puntual $Q$ crea, a una distancia $d$, el potencial

$$V = \frac{kQ}{d} \qquad k = 9 \times 10^{9}\ \text{N}\cdot\text{m}^2/\text{C}^2$$

- $Q$ se reemplaza **con su signo**: una carga positiva da potencial positivo y una negativa, potencial negativo.
- El potencial baja con la distancia como $\frac{1}{d}$: a doble distancia, la mitad de potencial.
- Todos los puntos a la misma distancia de $Q$ tienen el mismo potencial. Forman una **superficie equipotencial**: una esfera, que en el dibujo se ve como circunferencia.

@fig {"t":"geo","pts":{"Q":[0,0],"_1":[1,0],"_2":[2,0],"_3":[3,0]},"circ":[{"c":"Q","r":0.22,"fill":true},{"c":"Q","r":1,"dash":true},{"c":"Q","r":2,"dash":true},{"c":"Q","r":3,"dash":true}],"seg":[["Q","_3"]],"dots":["_1","_2","_3"],"len":[["Q","_1","1 m"],["_1","_2","1 m"],["_2","_3","1 m"]],"txt":[{"at":[0,0],"t":"+"},{"at":[0,1],"t":"18 kV"},{"at":[0,2],"t":"9 kV"},{"at":[0,3],"t":"6 kV"}],"lab":{"Q":""},"w":300,"cap":"Equipotenciales de Q = +2 μC a 1 m, 2 m y 3 m"}

> **Ejemplo:** a $3\ \text{m}$ de $Q = +2\ \mu\text{C}$: $V = \dfrac{(9 \times 10^{9})(2 \times 10^{-6})}{3} = 6\,000\ \text{V}$. Si la carga fuera $-2\ \mu\text{C}$, el potencial sería $-6\,000\ \text{V}$.

> **Truco:** con la carga en microcoulombs y la distancia en metros, $\dfrac{kq}{d} = 9\,000 \cdot \dfrac{q}{d}$ voltios. Así te ahorras las potencias de 10.

> **Ojo:** no confundas potencial con campo. El campo $E = \dfrac{kQ}{d^2}$ es un vector y lleva $d^2$; el potencial $V = \dfrac{kQ}{d}$ es un escalar y lleva $d$.

@teoria Potencial de varias cargas: suma con signo
El potencial que crean varias cargas en un punto $P$ es la **suma algebraica** de los potenciales de cada una. Como es escalar, no se dibujan vectores ni se descompone nada: solo se suma respetando los signos.

$$V_P = \frac{kq_1}{d_1} + \frac{kq_2}{d_2} + \frac{kq_3}{d_3} + \dots$$

@fig {"t":"geo","pts":{"P":[0,0],"_q1":[3,0],"_q2":[0,4],"_e":[3.7,0]},"seg":[["P","_q1","dash"],["P","_q2","dash"]],"circ":[{"c":"_q1","r":0.12,"fill":true},{"c":"_q2","r":0.12,"fill":true}],"ang":[{"v":"P","a":"_q1","b":"_q2","right":true}],"len":[["P","_q1","3 m"],["P","_q2","4 m"]],"dots":["P"],"txt":[{"at":[3,0.45],"t":"q₁ = +6 μC"},{"at":[1.3,4],"t":"q₂ = −4 μC"}],"w":280}

> **Ejemplo:** en la figura, $V_P = 9\,000\left(\dfrac{+6}{3} + \dfrac{-4}{4}\right) = 9\,000\,(2 - 1) = 9\,000\ \text{V}$.

**Punto de potencial cero.** Entre dos cargas de signos opuestos hay un punto de la recta que las une donde $V = 0$. Ahí se cumple $\dfrac{q_1}{d_1} = \dfrac{|q_2|}{d_2}$, y el punto queda **más cerca de la carga de menor valor**.

> **Ejemplo:** $+3\ \mu\text{C}$ y $-1\ \mu\text{C}$ están a $0{,}8\ \text{m}$. Si el punto está a $x$ de la carga positiva: $\dfrac{3}{x} = \dfrac{1}{0{,}8 - x}$, de donde $3(0{,}8 - x) = x$ y $x = 0{,}6\ \text{m}$ (a $0{,}2\ \text{m}$ de la negativa).

> **Ojo:** hay otro punto con $V = 0$ fuera del segmento, del lado de la carga menor. Y ninguno de los dos es el punto donde se anula el **campo**, que se halla con $d^2$.

@teoria Trabajo eléctrico y energía potencial
Cuando una carga $q$ va de $A$ a $B$, el trabajo que hace la **fuerza eléctrica** depende solo de los potenciales de los extremos, no del camino:

$$W_{A \to B}^{\text{campo}} = q\,(V_A - V_B)$$

Para llevarla **lentamente** (sin que gane rapidez), un **agente externo** hace el trabajo contrario:

$$W_{A \to B}^{\text{ext}} = q\,(V_B - V_A)$$

- Desde el infinito, donde $V_\infty = 0$, hasta $B$: $W_{\infty \to B}^{\text{ext}} = qV_B$.
- Si $A$ y $B$ están en la misma equipotencial, el trabajo es **cero**.
- La carga $q$ entra **con su signo**.

@fig {"t":"geo","pts":{"Q":[0,0],"A":[2,0],"B":[4.8,3.6]},"seg":[["Q","A","dash"],["Q","B","dash"],["A","B","arrow"]],"fn":[{"f":"sqrt(4-x*x)","dom":[0.7,2],"dash":true},{"f":"sqrt(36-x*x)","dom":[3.4,6],"dash":true}],"circ":[{"c":"Q","r":0.2,"fill":true}],"txt":[{"at":[0,0],"t":"+"}],"len":[["Q","A","2 m"],["Q","B","6 m"]],"dots":["A","B"],"lab":{"Q":""},"w":300,"cap":"Q = +4 μC; A y B están en equipotenciales distintas"}

> **Ejemplo:** $Q = +4\ \mu\text{C}$ crea $V_A = 9\,000 \cdot \frac{4}{2} = 18\,000\ \text{V}$ a $2\ \text{m}$ y $V_B = 9\,000 \cdot \frac{4}{6} = 6\,000\ \text{V}$ a $6\ \text{m}$. Para $q = +2\ \mu\text{C}$: $W_{A \to B}^{\text{campo}} = (2 \times 10^{-6})(18\,000 - 6\,000) = 0{,}024\ \text{J}$, y el agente externo haría $-0{,}024\ \text{J}$.

**Energía potencial eléctrica.** Una carga $q$ en un punto de potencial $V$ tiene energía $U = qV$. Para dos cargas puntuales separadas una distancia $d$:

$$U = \frac{k\,q_1 q_2}{d}$$

Con signos iguales $U > 0$ (se repelen); con signos opuestos $U < 0$ (se atraen). Para tres cargas se suma la energía de **cada pareja**: son tres parejas.

> **Ejemplo:** $q_1 = +2\ \mu\text{C}$ y $q_2 = -3\ \mu\text{C}$ a $0{,}3\ \text{m}$: $U = \dfrac{(9 \times 10^{9})(2 \times 10^{-6})(-3 \times 10^{-6})}{0{,}3} = -0{,}18\ \text{J}$.

> **Ojo:** si el campo hace trabajo positivo, la energía potencial baja: $W^{\text{campo}} = U_A - U_B$.

@teoria Campo eléctrico uniforme y diferencia de potencial
Entre dos placas paralelas con cargas opuestas el campo $\vec{E}$ es **uniforme**: igual en todos los puntos, con líneas paralelas que van de la placa $+$ a la placa $-$. Allí:

$$V_A - V_B = E\,d$$

donde $d$ es la distancia entre $A$ y $B$ medida **a lo largo de las líneas de campo**, es decir, la proyección de $AB$ sobre el campo.

- El potencial **disminuye** en el sentido del campo.
- Si te mueves perpendicular al campo, el potencial no cambia.
- Entre las placas, $V = E\,d$ con $d$ la separación. Por eso $E$ también se mide en V/m ($1\ \text{V/m} = 1\ \text{N/C}$).

@fig {"t":"geo","pts":{"_p1":[0,0],"_p2":[0,5.4],"_n1":[7,0],"_n2":[7,5.4],"_e1":[0.4,0.3],"_e2":[6.6,0.3],"_f1":[0.4,5.1],"_f2":[6.6,5.1],"A":[1.5,1.2],"B":[5.5,4.2],"H":[5.5,1.2]},"seg":[["_p1","_p2","bold"],["_n1","_n2","bold"],["_e1","_e2","arrow"],["_f1","_f2","arrow"],["A","B"],["A","H","dash"],["H","B","dash"]],"ang":[{"v":"A","a":"H","b":"B","t":"37°"}],"len":[["A","H","d"],["A","B","0,25 m"]],"dots":["A","B"],"lab":{"H":""},"txt":[{"at":[-0.4,4.2],"t":"+"},{"at":[-0.4,2.7],"t":"+"},{"at":[-0.4,1.2],"t":"+"},{"at":[7.4,4.2],"t":"−"},{"at":[7.4,2.7],"t":"−"},{"at":[7.4,1.2],"t":"−"},{"at":[6.2,5.55],"t":"E"}],"w":320}

> **Ejemplo:** con $E = 500\ \text{N/C}$, si $AB = 0{,}25\ \text{m}$ forma $37^\circ$ con el campo, entonces $d = 0{,}25 \cos 37^\circ = 0{,}2\ \text{m}$ y $V_A - V_B = 500 \times 0{,}2 = 100\ \text{V}$.

> **Ejemplo:** dos placas separadas $2\ \text{cm}$ y conectadas a $120\ \text{V}$ tienen entre ellas $E = \dfrac{120}{0{,}02} = 6\,000\ \text{V/m}$.

@teoria El condensador: capacidad, carga y energía
Un **condensador** (o capacitor) son dos conductores, las placas, separados por un aislante. Conectado a una fuente de voltaje $V$, guarda $+Q$ en una placa y $-Q$ en la otra. Su **capacidad** es la carga que guarda por cada voltio:

$$C = \frac{Q}{V} \qquad 1\ \text{F} = 1\ \text{C/V} \qquad 1\ \mu\text{F} = 10^{-6}\ \text{F}$$

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[3,2.4],"_d":[3,0]},"el":[["_a","_b","bat","12 V"],["_b","_c","w"],["_c","_d","C","4 μF"],["_d","_a","w"]],"txt":[{"at":[2.55,1.43],"t":"+Q"},{"at":[2.55,0.97],"t":"−Q"}],"w":260}

La energía que guarda (en el campo entre sus placas) se calcula con cualquiera de estas tres formas:

$$U = \frac{1}{2}QV = \frac{1}{2}CV^2 = \frac{Q^2}{2C}$$

> **Ejemplo:** un condensador de $4\ \mu\text{F}$ conectado a $12\ \text{V}$ guarda $Q = CV = 4 \times 12 = 48\ \mu\text{C}$ y $U = \frac{1}{2}(4 \times 10^{-6})(12)^2 = 2{,}88 \times 10^{-4}\ \text{J}$.

> **Recuerda:** la capacidad depende solo de la forma del condensador y de su aislante, no de $Q$ ni de $V$. Si duplicas el voltaje, se duplica la carga y $C$ sigue igual.

> **Truco:** con $C$ en μF y $V$ en voltios, $Q = CV$ sale en μC y $U = \frac{1}{2}QV$ sale en μJ.

@teoria Condensador de placas paralelas y dieléctricos
Para dos placas de área $A$ separadas una distancia $d$:

$$C = \frac{\kappa\,\varepsilon_0 A}{d} \qquad \varepsilon_0 = 8{,}85 \times 10^{-12}\ \text{F/m}$$

$\kappa$ es la **constante dieléctrica** del aislante ($\kappa = 1$ para el vacío o el aire). Más área o menos separación dan más capacidad, y un dieléctrico la multiplica por $\kappa$.

@fig {"t":"geo","pts":{"_l1":[0,0],"_l2":[0,3],"_r1":[1.2,0],"_r2":[1.2,3],"_lm":[0,1.5],"_rm":[1.2,1.5],"_w1":[-1.5,1.5],"_w2":[-1.5,-1.2],"_w3":[2.7,-1.2],"_w4":[2.7,1.5],"_dm":[0.6,3.45],"_d1":[0,3.45],"_d2":[1.2,3.45]},"seg":[["_l1","_l2","bold"],["_r1","_r2","bold"],["_dm","_d1","arrow"],["_dm","_d2","arrow"]],"fill":[["_l1","_r1","_r2","_l2"]],"el":[["_lm","_w1","w"],["_w1","_w2","w"],["_w2","_w3","bat","V"],["_w3","_w4","w"],["_w4","_rm","w"]],"txt":[{"at":[0.6,2.1],"t":"κ"},{"at":[0.6,3.85],"t":"d"},{"at":[-0.8,2.6],"t":"área A"}],"w":240,"cap":"Placas de área A separadas d, con dieléctrico κ"}

> **Ejemplo:** placas de $0{,}2\ \text{m}^2$ separadas $1\ \text{mm}$ en aire: $C = \dfrac{(8{,}85 \times 10^{-12})(0{,}2)}{0{,}001} = 1{,}77 \times 10^{-9}\ \text{F}$. Si la separación se duplica, $C$ se reduce a la mitad.

Lo que más pregunta el examen es qué pasa al cambiar algo. Depende de si el condensador **sigue conectado** a la batería ($V$ fijo) o **se desconectó** ($Q$ fija):

| Se introduce un dieléctrico $\kappa$ | Conectado: $V$ fijo | Desconectado: $Q$ fija |
|---|---|---|
| Capacidad | $\kappa C$ | $\kappa C$ |
| Voltaje | igual | $V/\kappa$ |
| Carga | $\kappa Q$ | igual |
| Energía | $\kappa U$ | $U/\kappa$ |

> **Truco:** si el dieléctrico llena solo una parte, divide el condensador en dos. Si ocupa toda el área pero solo parte del espesor, quedan **en serie**; si ocupa todo el espesor pero solo parte del área, quedan **en paralelo**. Por ejemplo, en un condensador de $2\ \mu\text{F}$, una lámina de $\kappa = 3$ con la mitad del espesor deja aire de espesor $\frac{d}{2}$ ($4\ \mu\text{F}$) en serie con dieléctrico de espesor $\frac{d}{2}$ ($12\ \mu\text{F}$): $C = \frac{4 \cdot 12}{4 + 12} = 3\ \mu\text{F}$.

@teoria Asociación de condensadores en serie y en paralelo
**En serie** (uno tras otro, en una sola línea): todos tienen la **misma carga** y los voltajes se suman.

$$Q_1 = Q_2 = Q \qquad V = V_1 + V_2 \qquad \frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots$$

Para dos en serie: $C_{eq} = \dfrac{C_1 C_2}{C_1 + C_2}$. El equivalente es **menor** que el menor de ellos.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_m":[2,2.4],"_c":[4,2.4],"_d":[4,0]},"el":[["_a","_b","bat","18 V"],["_b","_m","C","3 μF"],["_m","_c","C","6 μF"],["_c","_d","w"],["_d","_a","w"]],"w":280,"cap":"En serie: la misma carga en los dos"}

**En paralelo** (entre los mismos dos nudos): todos tienen el **mismo voltaje** y las cargas se suman.

$$V_1 = V_2 = V \qquad Q = Q_1 + Q_2 \qquad C_{eq} = C_1 + C_2 + \dots$$

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[2.4,2.4],"_d":[2.4,0],"_e":[4.4,2.4],"_f":[4.4,0]},"el":[["_a","_b","bat","18 V"],["_b","_c","w"],["_c","_e","w"],["_c","_d","C","3 μF"],["_e","_f","C","6 μF"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d"],"w":280,"cap":"En paralelo: el mismo voltaje en los dos"}

> **Ejemplo:** $3\ \mu\text{F}$ y $6\ \mu\text{F}$ en serie con $18\ \text{V}$: $C_{eq} = \frac{3 \cdot 6}{3 + 6} = 2\ \mu\text{F}$ y $Q = 2 \times 18 = 36\ \mu\text{C}$ en cada uno; sus voltajes son $\frac{36}{3} = 12\ \text{V}$ y $\frac{36}{6} = 6\ \text{V}$. En paralelo: $C_{eq} = 9\ \mu\text{F}$, cada uno con $18\ \text{V}$, y guardan $54\ \mu\text{C}$ y $108\ \mu\text{C}$.

> **Ojo:** los condensadores se asocian **al revés que las resistencias**: en serie se suman las inversas y en paralelo se suman directo.

> **Truco:** en serie, el voltaje se reparte en proporción **inversa** a la capacidad: el condensador más chico se lleva el mayor voltaje.

@formulas
- Una carga: $V = \dfrac{kQ}{d}$, con $k = 9 \times 10^{9}\ \text{N}\cdot\text{m}^2/\text{C}^2$ y $Q$ con su signo
- Varias cargas: $V_P = \dfrac{kq_1}{d_1} + \dfrac{kq_2}{d_2} + \dots$ (suma algebraica)
- Trabajo: $W_{A\to B}^{\text{campo}} = q(V_A - V_B)$; $\quad W_{A\to B}^{\text{ext}} = q(V_B - V_A)$; $\quad W_{\infty\to B}^{\text{ext}} = qV_B$
- Energía potencial: $U = qV$; $\quad U = \dfrac{kq_1q_2}{d}$
- Campo uniforme: $V_A - V_B = Ed$ ($d$ a lo largo del campo)
- Condensador: $C = \dfrac{Q}{V}$; $\quad C = \dfrac{\kappa\varepsilon_0 A}{d}$; $\quad U = \dfrac{1}{2}QV = \dfrac{1}{2}CV^2 = \dfrac{Q^2}{2C}$
- Serie: $Q$ igual, $\dfrac{1}{C_{eq}} = \sum \dfrac{1}{C_i}$; dos: $\dfrac{C_1C_2}{C_1 + C_2}$
- Paralelo: $V$ igual, $C_{eq} = \sum C_i$
- Conectado a la batería: $V$ fijo; desconectado: $Q$ fija

@errores
- Olvidar el signo de la carga en $V = \frac{kQ}{d}$: una carga negativa da potencial negativo.
- Usar $d^2$ (la fórmula del campo) para el potencial.
- Descomponer potenciales como si fueran vectores: se suman con signo y nada más.
- Confundir el trabajo del campo con el del agente externo: tienen signos opuestos.
- No convertir μC, μF o cm al SI antes de reemplazar.
- En un campo uniforme, usar la longitud de $AB$ en vez de su proyección sobre el campo.
- Asociar los condensadores con las reglas de las resistencias: es al revés.
- En placas paralelas, no distinguir «sigue conectado» ($V$ fijo) de «se desconectó» ($Q$ fija).

@ejemplo De la teoría al ejercicio: potencial de dos cargas
@q
Las cargas $q_1 = +12\ \mu\text{C}$ y $q_2 = -5\ \mu\text{C}$ están fijas en los vértices $A$ y $B$ del triángulo rectángulo $APB$, recto en $P$. Si $AB = 50\ \text{cm}$ y el ángulo en $A$ mide $37^\circ$, calcula el potencial eléctrico en el vértice $P$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"P":[3.2,2.4]},"seg":[["A","B","dash"],["A","P"],["B","P"]],"circ":[{"c":"A","r":0.12,"fill":true},{"c":"B","r":0.12,"fill":true}],"ang":[{"v":"A","a":"B","b":"P","t":"37°"},{"v":"P","a":"A","b":"B","right":true}],"len":[["A","B","50 cm"]],"dots":["P"],"labpos":{"A":"W","B":"E"},"txt":[{"at":[0,-0.6],"t":"q₁ = +12 μC"},{"at":[5,-0.6],"t":"q₂ = −5 μC"}],"w":300}
@idea
Se aplica la tarjeta **Potencial de varias cargas: suma con signo**. Piden un potencial (un escalar) en un punto donde actúan dos cargas: se halla el de cada una con su signo y se suman. El ángulo de $37^\circ$ delata el triángulo $3$-$4$-$5$, que da las distancias.
@trad
**Esquema.** El triángulo es de $37^\circ$ y $53^\circ$ con hipotenusa $AB = 5k = 50\ \text{cm}$, así que $k = 10\ \text{cm}$. El cateto opuesto a $37^\circ$ es $BP = 3k = 30\ \text{cm}$ y el adyacente es $AP = 4k = 40\ \text{cm}$.

**Potencial de $q_1$**, a $0{,}4\ \text{m}$:

$$V_1 = \frac{kq_1}{d_1} = \frac{(9 \times 10^{9})(12 \times 10^{-6})}{0{,}4} = 270\,000\ \text{V}$$

**Potencial de $q_2$**, a $0{,}3\ \text{m}$ y con su signo:

$$V_2 = \frac{(9 \times 10^{9})(-5 \times 10^{-6})}{0{,}3} = -150\,000\ \text{V}$$

**Suma algebraica:** $V_P = 270\,000 - 150\,000 = 120\,000\ \text{V}$.

**Respuesta: $V_P = 1{,}2 \times 10^{5}\ \text{V} = 120\ \text{kV}$.**
@fast
Con $q$ en μC y $d$ en metros usa $V = 9\,000\,\dfrac{q}{d}$: $V_1 = 9\,000 \cdot \dfrac{12}{0{,}4} = 9\,000 \cdot 30 = 270\,000\ \text{V}$ y $V_2 = -9\,000 \cdot \dfrac{5}{0{,}3} = -150\,000\ \text{V}$. Suma: $120\ \text{kV}$.

@ejemplo De la teoría al ejercicio: trabajo para trasladar una carga
@q
Las cargas $q_1 = +3\ \mu\text{C}$ y $q_2 = -2\ \mu\text{C}$ están fijas en dos vértices de un rectángulo de $40\ \text{cm} \times 30\ \text{cm}$, como muestra la figura. ¿Qué trabajo debe hacer un agente externo para llevar lentamente una carga $q_0 = +2\ \mu\text{C}$ desde el vértice $A$ hasta el vértice $B$?

@fig {"t":"geo","pts":{"_q1":[0,0],"_q2":[4,0],"A":[4,3],"B":[0,3]},"seg":[["_q1","_q2","dash"],["_q2","A","dash"],["B","_q1","dash"],["A","B","arrow"]],"circ":[{"c":"_q1","r":0.1,"fill":true},{"c":"_q2","r":0.1,"fill":true}],"len":[["_q1","_q2","40 cm"],["_q2","A","30 cm"]],"dots":["A","B"],"txt":[{"at":[0,-0.5],"t":"q₁ = +3 μC"},{"at":[4,-0.5],"t":"q₂ = −2 μC"}],"w":280}
@idea
Se aplica **Trabajo eléctrico y energía potencial**: el trabajo del agente externo es $W_{A\to B}^{\text{ext}} = q_0(V_B - V_A)$. Antes se hallan $V_A$ y $V_B$ con **Potencial de varias cargas: suma con signo**. Las diagonales del rectángulo miden $50\ \text{cm}$ (terna $3$-$4$-$5$).
@trad
**Esquema.** $A$ está a $50\ \text{cm}$ de $q_1$ (diagonal) y a $30\ \text{cm}$ de $q_2$. $B$ está a $30\ \text{cm}$ de $q_1$ y a $50\ \text{cm}$ de $q_2$.

**Potencial en $A$:** $V_A = 9 \times 10^{9}\left(\dfrac{3 \times 10^{-6}}{0{,}5} + \dfrac{-2 \times 10^{-6}}{0{,}3}\right) = 54\,000 - 60\,000 = -6\,000\ \text{V}$.

**Potencial en $B$:** $V_B = 9 \times 10^{9}\left(\dfrac{3 \times 10^{-6}}{0{,}3} + \dfrac{-2 \times 10^{-6}}{0{,}5}\right) = 90\,000 - 36\,000 = 54\,000\ \text{V}$.

**Trabajo del agente externo:**

$$W_{A\to B}^{\text{ext}} = q_0\,(V_B - V_A) = (2 \times 10^{-6})\,[54\,000 - (-6\,000)] = (2 \times 10^{-6})(60\,000) = 0{,}12\ \text{J}$$

**Respuesta: $0{,}12\ \text{J}$.** Sale positivo: hay que empujar la carga hacia la zona de mayor potencial, cerca de $q_1$.
@fast
$A$ y $B$ intercambian las distancias, así que $V_B - V_A = 9\,000\,(q_1 - q_2)\left(\dfrac{1}{0{,}3} - \dfrac{1}{0{,}5}\right) = 9\,000 \cdot 5 \cdot \dfrac{4}{3} = 60\,000\ \text{V}$. Luego $W = (2 \times 10^{-6})(60\,000) = 0{,}12\ \text{J}$.

@ejemplo De la teoría al ejercicio: asociación de condensadores
@q
En el circuito, la batería es de $24\ \text{V}$. Calcula la carga del condensador de $4\ \mu\text{F}$ y la energía total almacenada.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,3],"_c":[3,3],"_d":[3,0],"_e":[5,3],"_f":[5,0]},"el":[["_a","_b","bat","24 V"],["_b","_c","C","6 μF"],["_c","_e","w"],["_c","_d","C","4 μF"],["_e","_f","C","8 μF"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d"],"w":300}
@idea
Se aplica **Asociación de condensadores en serie y en paralelo**. Los de $4\ \mu\text{F}$ y $8\ \mu\text{F}$ están entre los mismos dos nudos (paralelo) y ese bloque está en una sola línea con el de $6\ \mu\text{F}$ (serie). Se reduce, se halla la carga total y luego se «desarma» el circuito.
@trad
**Esquema.** Paralelo: $C_{23} = 4 + 8 = 12\ \mu\text{F}$. En serie con el de $6\ \mu\text{F}$: $C_{eq} = \dfrac{6 \cdot 12}{6 + 12} = 4\ \mu\text{F}$.

**Carga total**, que es la misma en el de $6\ \mu\text{F}$ y en el bloque porque están en serie: $Q = C_{eq}V = (4\ \mu\text{F})(24\ \text{V}) = 96\ \mu\text{C}$.

**Voltaje del bloque paralelo:** $V_{23} = \dfrac{Q}{C_{23}} = \dfrac{96\ \mu\text{C}}{12\ \mu\text{F}} = 8\ \text{V}$. El de $6\ \mu\text{F}$ se lleva $\frac{96}{6} = 16\ \text{V}$, y $16 + 8 = 24$.

**Carga del de $4\ \mu\text{F}$:** $Q_2 = C_2V_{23} = (4\ \mu\text{F})(8\ \text{V}) = 32\ \mu\text{C}$.

**Energía total:** $U = \frac{1}{2}C_{eq}V^2 = \frac{1}{2}(4 \times 10^{-6})(24)^2 = 1{,}152 \times 10^{-3}\ \text{J}$.

**Respuesta: $32\ \mu\text{C}$ y $1{,}152\ \text{mJ}$.**
@fast
En serie el voltaje se reparte al revés de las capacidades. El de $6\ \mu\text{F}$ y el bloque de $12\ \mu\text{F}$ están en razón $1 : 2$, así que sus voltajes están en razón $2 : 1$: de $24\ \text{V}$ salen $16\ \text{V}$ y $8\ \text{V}$. Entonces $Q_2 = 4 \times 8 = 32\ \mu\text{C}$ sin pasar por $C_{eq}$.

@ejercicio
id: f2-potencial-e01
nivel: 1
diag: si
@q
Calcula el potencial eléctrico en un punto situado a $30\ \text{cm}$ de una carga puntual $Q = -4\ \mu\text{C}$.
@opts
A) $-400\ \text{kV}$
B) $+120\ \text{kV}$
C) $-120\ \text{kV}$
D) $-12\ \text{kV}$
E) $-1{,}2\ \text{kV}$
@ans C
@idea
Tarjeta **Potencial eléctrico de una carga puntual**: hay una sola carga y una distancia. Se usa $V = \frac{kQ}{d}$ con la carga **con su signo** y la distancia en metros.
@pista
Pasa los $30\ \text{cm}$ a metros y no pierdas el signo de $Q$.
@trad
**Esquema.** Carga $Q = -4 \times 10^{-6}\ \text{C}$ y punto a $d = 30\ \text{cm} = 0{,}3\ \text{m}$.

**Ley:** $V = \dfrac{kQ}{d}$.

**Reemplazo:** $V = \dfrac{(9 \times 10^{9})(-4 \times 10^{-6})}{0{,}3} = \dfrac{-36\,000}{0{,}3} = -120\,000\ \text{V}$.

**Respuesta: $-120\ \text{kV}$ (C).** La alternativa A usa $d^2$ (la fórmula del campo) y la B olvida el signo.
@fast
$V = 9\,000 \cdot \dfrac{-4}{0{,}3} = -120\,000\ \text{V}$.

@ejercicio
id: f2-potencial-e02
nivel: 1
@q
Un condensador de $5\ \mu\text{F}$ se conecta a una batería de $12\ \text{V}$, como en la figura. Calcula la carga que almacena y la energía que guarda.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[3,2.4],"_d":[3,0]},"el":[["_a","_b","bat","12 V"],["_b","_c","w"],["_c","_d","C","5 μF"],["_d","_a","w"]],"w":240}
@opts
A) $60\ \mu\text{C}$ y $720\ \mu\text{J}$
B) $2{,}4\ \mu\text{C}$ y $360\ \mu\text{J}$
C) $60\ \mu\text{C}$ y $30\ \mu\text{J}$
D) $30\ \mu\text{C}$ y $180\ \mu\text{J}$
E) $60\ \mu\text{C}$ y $360\ \mu\text{J}$
@ans E
@idea
Tarjeta **El condensador: capacidad, carga y energía**. Con $C$ y $V$ conocidos: $Q = CV$ y $U = \frac{1}{2}CV^2$.
@trad
**Esquema.** El condensador queda con el voltaje de la batería: $V = 12\ \text{V}$.

**Carga:** $Q = CV = (5\ \mu\text{F})(12\ \text{V}) = 60\ \mu\text{C}$.

**Energía:** $U = \dfrac{1}{2}CV^2 = \dfrac{1}{2}(5 \times 10^{-6})(12)^2 = 3{,}6 \times 10^{-4}\ \text{J} = 360\ \mu\text{J}$.

**Respuesta: $60\ \mu\text{C}$ y $360\ \mu\text{J}$ (E).** La alternativa A olvida el $\frac{1}{2}$ y la C no eleva el voltaje al cuadrado.
@fast
Con la carga ya hallada, $U = \frac{1}{2}QV = \frac{1}{2}(60)(12) = 360\ \mu\text{J}$: microcoulombs por voltios dan microjoules.

@ejercicio
id: f2-potencial-e03
nivel: 2
diag: si
@q
Determina la capacidad equivalente entre los bornes $A$ y $B$ de la asociación de condensadores.

@fig {"t":"geo","pts":{"_A":[0,1],"_n":[2,1],"_t1":[2,2],"_t2":[5,2],"_b1":[2,0],"_b2":[5,0],"_m":[5,1],"_B":[7,1]},"el":[["_A","_n","C","3 μF"],["_n","_t1","w"],["_t1","_t2","C","2 μF"],["_t2","_m","w"],["_n","_b1","w"],["_b1","_b2","C","4 μF"],["_b2","_m","w"],["_m","_B","w"]],"dots":["_A","_B","_n","_m"],"txt":[{"at":[-0.4,1],"t":"A"},{"at":[7.4,1],"t":"B"}],"w":300}
@opts
A) $2\ \mu\text{F}$
B) $9\ \mu\text{F}$
C) $4{,}33\ \mu\text{F}$
D) $0{,}92\ \mu\text{F}$
E) $6\ \mu\text{F}$
@ans A
@idea
Tarjeta **Asociación de condensadores en serie y en paralelo**. Los de $2\ \mu\text{F}$ y $4\ \mu\text{F}$ están entre los mismos dos nudos (paralelo); ese bloque queda en una sola línea con el de $3\ \mu\text{F}$ (serie).
@pista
En paralelo las capacidades se suman directo.
@trad
**Esquema.** Reduce primero el paralelo: $C_p = 2 + 4 = 6\ \mu\text{F}$.

**Serie con el de $3\ \mu\text{F}$:** $C_{eq} = \dfrac{3 \cdot 6}{3 + 6} = \dfrac{18}{9} = 2\ \mu\text{F}$.

**Respuesta: $2\ \mu\text{F}$ (A).** La alternativa C aplica las reglas de las resistencias ($3 + \frac{2 \cdot 4}{2 + 4}$), justo al revés; la B suma los tres y la E es solo el bloque paralelo.

@ejercicio
id: f2-potencial-e04
nivel: 2
@q
En los vértices de un cuadrado de lado $6\sqrt{2}\ \text{cm}$ se fijan las cargas $+3\ \mu\text{C}$, $-5\ \mu\text{C}$, $+4\ \mu\text{C}$ y $+2\ \mu\text{C}$, como muestra la figura. Calcula el potencial eléctrico en el centro $O$ del cuadrado.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[6,6],"D":[0,6],"O":[3,3]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"circ":[{"c":"A","r":0.15,"fill":true},{"c":"B","r":0.15,"fill":true},{"c":"C","r":0.15,"fill":true},{"c":"D","r":0.15,"fill":true}],"dots":["O"],"lab":{"A":"+3 μC","B":"−5 μC","C":"+4 μC","D":"+2 μC"},"labpos":{"O":"E"},"w":240}
@opts
A) $0$
B) $300\ \text{kV}$
C) $2\,100\ \text{kV}$
D) $600\ \text{kV}$
E) $1\,200\ \text{kV}$
@ans D
@idea
Tarjeta **Potencial de varias cargas: suma con signo**. El centro está a la misma distancia (media diagonal) de los cuatro vértices, así que conviene sumar primero las cargas.
@pista
La diagonal de un cuadrado de lado $\ell$ mide $\ell\sqrt{2}$.
@trad
**Esquema.** Diagonal: $6\sqrt{2} \cdot \sqrt{2} = 12\ \text{cm}$. El centro está a media diagonal de cada vértice: $d = 6\ \text{cm} = 0{,}06\ \text{m}$.

**Ley:** $V_O = \dfrac{kq_1}{d} + \dfrac{kq_2}{d} + \dfrac{kq_3}{d} + \dfrac{kq_4}{d} = \dfrac{k\,(q_1 + q_2 + q_3 + q_4)}{d}$.

**Suma de cargas con signo:** $3 - 5 + 4 + 2 = +4\ \mu\text{C}$.

**Reemplazo:** $V_O = \dfrac{(9 \times 10^{9})(4 \times 10^{-6})}{0{,}06} = 600\,000\ \text{V}$.

**Respuesta: $600\ \text{kV}$ (D).** Con la diagonal completa saldría $300\ \text{kV}$ (B) y sumando las cargas sin signo, $2\,100\ \text{kV}$ (C).
@fast
Todas a la misma distancia: suma las cargas ($+4\ \mu\text{C}$) y usa $9\,000 \cdot \dfrac{4}{0{,}06} = 600\,000\ \text{V}$.

@ejercicio
id: f2-potencial-e05
nivel: 2
@q
En una región hay un campo eléctrico uniforme de $4 \times 10^{4}\ \text{N/C}$ dirigido hacia la derecha. Una carga $q = +5\ \mu\text{C}$ se lleva desde $A$ hasta $B$; el segmento $AB$ mide $50\ \text{cm}$ y forma $37^\circ$ con las líneas de campo. Calcula el trabajo que realiza el campo eléctrico.

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,3],"H":[4,0],"_e1":[-1,-0.8],"_e2":[5.6,-0.8],"_g1":[-1,3.8],"_g2":[5.6,3.8]},"seg":[["_e1","_e2","arrow"],["_g1","_g2","arrow"],["A","B","bold"],["A","H","dash"],["H","B","dash"]],"ang":[{"v":"A","a":"H","b":"B","t":"37°"}],"len":[["A","B","50 cm"]],"dots":["A","B"],"lab":{"H":""},"txt":[{"at":[5.9,4.2],"t":"E"}],"w":300}
@opts
A) $0{,}06\ \text{J}$
B) $0{,}08\ \text{J}$
C) $-0{,}08\ \text{J}$
D) $0{,}10\ \text{J}$
E) $8\ \text{J}$
@ans B
@idea
Tarjeta **Campo eléctrico uniforme y diferencia de potencial**: $V_A - V_B = Ed$ con $d$ medido **a lo largo del campo**, es decir, la proyección de $AB$. Luego, con **Trabajo eléctrico y energía potencial**: $W^{\text{campo}} = q(V_A - V_B)$.
@pista
Proyecta $AB$ sobre la dirección del campo: es el cateto adyacente a $37^\circ$.
@trad
**Esquema.** El desplazamiento $AB = 0{,}5\ \text{m}$ forma $37^\circ$ con $\vec{E}$. Su proyección sobre el campo es $d = 0{,}5\cos 37^\circ = 0{,}5 \times 0{,}8 = 0{,}4\ \text{m}$; la parte perpendicular no cambia el potencial.

**Diferencia de potencial:** $V_A - V_B = Ed = (4 \times 10^{4})(0{,}4) = 16\,000\ \text{V}$. Es positiva porque $B$ está más adelante en el sentido del campo.

**Trabajo del campo:** $W_{A\to B} = q(V_A - V_B) = (5 \times 10^{-6})(16\,000) = 0{,}08\ \text{J}$.

**Respuesta: $0{,}08\ \text{J}$ (B).** Con $\operatorname{sen} 37^\circ$ saldría $0{,}06\ \text{J}$ (A) y sin proyectar, $0{,}10\ \text{J}$ (D).
@fast
Trabajo de una fuerza constante: $F = qE = (5 \times 10^{-6})(4 \times 10^{4}) = 0{,}2\ \text{N}$, y $W = F \cdot AB \cdot \cos 37^\circ = 0{,}2 \times 0{,}5 \times 0{,}8 = 0{,}08\ \text{J}$.

@ejercicio
id: f2-potencial-e06
nivel: 2
@q
Un condensador de placas paralelas se carga con una batería y luego se **desconecta** de ella. Después se llena todo el espacio entre sus placas con un dieléctrico de constante $\kappa = 2$. Indica el valor de verdad de las proposiciones:

I. Su capacidad se duplica.

II. La carga de sus placas se duplica.

III. La energía que almacena se reduce a la mitad.
@opts
A) VVF
B) VVV
C) VFV
D) FFV
E) VFF
@ans C
@idea
Tarjeta **Condensador de placas paralelas y dieléctricos**. La palabra clave es *desconecta*: sin batería, la carga no tiene por dónde entrar ni salir, así que $Q$ queda fija.
@pista
Con $Q$ fija, usa la forma de la energía que solo tiene $Q$ y $C$.
@trad
**Esquema.** Condensador aislado: $Q$ constante. El dieléctrico cambia $C = \dfrac{\kappa\varepsilon_0 A}{d}$.

I. Con $\kappa = 2$: $C' = 2C$. **Verdadera.**

II. El condensador está desconectado, así que la carga no cambia: $Q' = Q$. **Falsa.**

III. $U = \dfrac{Q^2}{2C}$ con $Q$ fija y $C$ doble: $U' = \dfrac{Q^2}{2(2C)} = \dfrac{U}{2}$. **Verdadera.** El voltaje también baja a la mitad: $V' = \frac{Q}{2C}$.

**Respuesta: VFV (C).**
@fast
Columna «desconectado» de la tabla: $C \to \kappa C$, $Q$ igual, $U \to U/\kappa$. Con $\kappa = 2$: V, F, V.

@ejercicio
id: f2-potencial-e07
nivel: 3
@q
En el circuito, la batería es de $30\ \text{V}$. Determina la carga que almacena el condensador de $2\ \mu\text{F}$.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,4],"_c":[3,4],"_m":[3,2],"_d":[3,0],"_e":[5.5,4],"_f":[5.5,0]},"el":[["_a","_b","bat","30 V"],["_b","_c","C","9 μF"],["_c","_e","w"],["_c","_m","C","2 μF"],["_m","_d","C","6 μF"],["_e","_f","C","3 μF"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d"],"w":300}
@opts
A) $30\ \mu\text{C}$
B) $60\ \mu\text{C}$
C) $90\ \mu\text{C}$
D) $40\ \mu\text{C}$
E) $15\ \mu\text{C}$
@ans A
@idea
Tarjeta **Asociación de condensadores en serie y en paralelo**, reduciendo desde la rama más interna: $2\ \mu\text{F}$ y $6\ \mu\text{F}$ están en una sola línea (serie); esa rama está en paralelo con la de $3\ \mu\text{F}$, y todo el bloque, en serie con el de $9\ \mu\text{F}$.
@pista
Halla primero el voltaje del bloque formado por las dos ramas verticales.
@trad
**Esquema.** Rama izquierda: $2$ y $6\ \mu\text{F}$ en serie: $C_{12} = \dfrac{2 \cdot 6}{2 + 6} = 1{,}5\ \mu\text{F}$. Con la rama de $3\ \mu\text{F}$ en paralelo: $C_{123} = 1{,}5 + 3 = 4{,}5\ \mu\text{F}$. En serie con el de $9\ \mu\text{F}$: $C_{eq} = \dfrac{4{,}5 \cdot 9}{4{,}5 + 9} = 3\ \mu\text{F}$.

**Carga total:** $Q = C_{eq}V = (3\ \mu\text{F})(30\ \text{V}) = 90\ \mu\text{C}$, la misma en el de $9\ \mu\text{F}$ y en el bloque.

**Voltaje del bloque:** $V_{123} = \dfrac{90\ \mu\text{C}}{4{,}5\ \mu\text{F}} = 20\ \text{V}$; el de $9\ \mu\text{F}$ tiene los otros $10\ \text{V}$.

**Rama de $2$ y $6\ \mu\text{F}$:** tiene $20\ \text{V}$ y capacidad $1{,}5\ \mu\text{F}$, así que su carga es $(1{,}5)(20) = 30\ \mu\text{C}$. Por estar en serie, el de $2\ \mu\text{F}$ tiene esa misma carga.

**Respuesta: $30\ \mu\text{C}$ (A).** $60\ \mu\text{C}$ es la carga del de $3\ \mu\text{F}$, $90\ \mu\text{C}$ es la total y $40\ \mu\text{C}$ sale de darle los $20\ \text{V}$ completos al de $2\ \mu\text{F}$.
@fast
Reparte voltajes en serie al revés de las capacidades. El bloque ($4{,}5\ \mu\text{F}$) y el de $9\ \mu\text{F}$ están en razón $1 : 2$: se llevan $20\ \text{V}$ y $10\ \text{V}$. En la rama, $2$ y $6\ \mu\text{F}$ ($1 : 3$) se reparten los $20\ \text{V}$ como $3 : 1$: $15\ \text{V}$ y $5\ \text{V}$. Carga: $2 \times 15 = 30\ \mu\text{C}$.

@ejercicio
id: f2-potencial-e08
nivel: 3
@q
Dos cargas puntuales $q_1 = +9\ \mu\text{C}$ y $q_2 = -4\ \mu\text{C}$ están separadas $50\ \text{cm}$. Sobre la recta que las une, pero **fuera** del segmento, hay un punto $P$ donde el potencial eléctrico es nulo. ¿A qué distancia de $q_2$ está $P$?

@fig {"t":"geo","pts":{"q1":[0,0],"q2":[5,0],"P":[9,0]},"seg":[["q1","q2"],["q2","P","dash"]],"circ":[{"c":"q1","r":0.2,"fill":true},{"c":"q2","r":0.2,"fill":true}],"len":[["q1","q2","50 cm"],["q2","P","x"]],"dots":["P"],"lab":{"q1":"+9 μC","q2":"−4 μC"},"w":300}
@opts
A) $20\ \text{cm}$
B) $90\ \text{cm}$
C) $100\ \text{cm}$
D) $40\ \text{cm}$
E) $150\ \text{cm}$
@ans D
@idea
Tarjeta **Potencial de varias cargas: suma con signo**: $V_P = 0$ exige $\dfrac{q_1}{d_1} = \dfrac{|q_2|}{d_2}$. Fuera del segmento, el punto queda del lado de la carga de **menor valor**, que es $q_2$.
@pista
Si $x$ es la distancia de $P$ a $q_2$, la distancia de $P$ a $q_1$ es $x + 50\ \text{cm}$.
@trad
**Esquema.** $P$ está a la derecha de $q_2$: $d_2 = x$ y $d_1 = x + 0{,}5$, en metros.

**Condición:** $V_P = \dfrac{kq_1}{d_1} + \dfrac{kq_2}{d_2} = 0 \Rightarrow \dfrac{9}{x + 0{,}5} = \dfrac{4}{x}$.

**Despeja:** $9x = 4x + 2 \Rightarrow 5x = 2 \Rightarrow x = 0{,}4\ \text{m}$.

**Comprueba:** $\dfrac{9}{0{,}9} = 10$ y $\dfrac{4}{0{,}4} = 10$: los dos potenciales se anulan.

**Respuesta: $40\ \text{cm}$ (D).** $90\ \text{cm}$ es la distancia a $q_1$; $100\ \text{cm}$ es donde se anula el **campo** (con $d^2$), no el potencial.
@fast
Las distancias van en la razón de las cargas: $d_1 : d_2 = 9 : 4$. Fuera del segmento, su diferencia es la separación: $9u - 4u = 5u = 50\ \text{cm}$, así que $u = 10\ \text{cm}$ y $d_2 = 4u = 40\ \text{cm}$.
