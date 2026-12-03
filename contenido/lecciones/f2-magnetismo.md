@leccion f2-magnetismo
titulo: Magnetismo y fuerza magnética
resumen: Aprenderás qué es el campo magnético, cómo lo crean los imanes y las corrientes (conductor recto, espira y solenoide) y cómo calcular la fuerza magnética sobre cargas y conductores, con la regla de la mano derecha que decide siempre la dirección.
prerrequisitos: f2-electrostatica, f2-corriente, f1-vectores, f1-din-circular

@examen
Las preguntas de magnetismo son cortas: un cálculo directo con una fórmula o un grupo de proposiciones V/F. Los modelos que se repiten son:

- **Fuerza sobre una carga en movimiento.** Te dan $q$, $v$, $B$ y el ángulo entre $\vec{v}$ y $\vec{B}$; piden $F = |q|vB\operatorname{sen}\theta$ o su dirección con la regla de la mano derecha (ojo con las cargas negativas).
- **Trayectoria circular.** Una partícula «ingresa perpendicularmente» a un campo uniforme: piden el radio $r = \dfrac{mv}{|q|B}$, el periodo o el tiempo que pasa dentro del campo.
- **Campo de corrientes.** Conductor rectilíneo, espira o solenoide; a veces hay dos conductores y piden el campo resultante en un punto (se suman o se restan según los sentidos).
- **Fuerza sobre un conductor** con corriente y entre dos conductores paralelos (¿se atraen o se repelen?).
- **Proposiciones V/F** sobre imanes, líneas de campo y el experimento de Oersted.

La clave del tema es **dibujar los vectores** ($\vec{v}$, $\vec{B}$, $\vec{F}$) antes de operar: la dirección decide si los campos se suman o se restan.

@teoria Imanes y campo magnético
Un **imán** atrae al hierro y tiene dos **polos**: norte (N) y sur (S). Polos iguales se repelen y polos distintos se atraen.

- No existen polos aislados: si partes un imán por la mitad, obtienes **dos imanes completos**, cada uno con su N y su S.
- La Tierra se comporta como un gran imán. El polo N de una brújula apunta al norte geográfico porque allí está un polo **sur** magnético.

El **campo magnético** $\vec{B}$ es la región donde un imán o una corriente ejercen fuerzas magnéticas. Se dibuja con **líneas de campo**:

- fuera del imán salen del polo N y entran al polo S; dentro del imán van de S a N, así que son líneas **cerradas**;
- nunca se cruzan, y donde están más juntas el campo es más intenso;
- en cada punto, $\vec{B}$ es tangente a la línea.

@fig {"t":"geo","pts":{"_a":[-1.5,-0.3],"_b":[0,-0.3],"_c":[0,0.3],"_d":[-1.5,0.3],"_e":[1.5,-0.3],"_f":[1.5,0.3],"_p0":[0.12,0.75],"_q0":[-0.12,0.75],"_r0":[0.12,-0.75],"_s0":[-0.12,-0.75],"_p1":[0.12,1.1],"_q1":[-0.12,1.1],"_r1":[0.12,-1.1],"_s1":[-0.12,-1.1],"_p2":[0.12,1.45],"_q2":[-0.12,1.45],"_r2":[0.12,-1.45],"_s2":[-0.12,-1.45],"_x1":[1.5,0],"_x2":[2.3,0],"_x3":[-2.3,0],"_x4":[-1.5,0]},"fill":[["_b","_e","_f","_c"]],"shade":[["_a","_b","_c","_d"]],"seg":[["_a","_e"],["_e","_f"],["_f","_d"],["_d","_a"],["_b","_c"],["_p0","_q0","arrow"],["_r0","_s0","arrow"],["_p1","_q1","arrow"],["_r1","_s1","arrow"],["_p2","_q2","arrow"],["_r2","_s2","arrow"],["_x1","_x2","arrow"],["_x3","_x4","arrow"]],"fn":[{"f":"0.3+0.45*sqrt(max(0,1-x*x/1))","dom":[-1,1]},{"f":"-0.3-0.45*sqrt(max(0,1-x*x/1))","dom":[-1,1]},{"f":"0.3+0.8*sqrt(max(0,1-x*x/1.563))","dom":[-1.25,1.25]},{"f":"-0.3-0.8*sqrt(max(0,1-x*x/1.563))","dom":[-1.25,1.25]},{"f":"0.3+1.15*sqrt(max(0,1-x*x/2.25))","dom":[-1.5,1.5]},{"f":"-0.3-1.15*sqrt(max(0,1-x*x/2.25))","dom":[-1.5,1.5]}],"txt":[{"at":[-0.75,0],"t":"S"},{"at":[0.75,0],"t":"N"}],"w":320,"cap":"Fuera del imán, las líneas salen del polo N y entran al polo S"}

La unidad de $B$ en el SI es el **tesla** (T). También se usa el gauss: $1\ \text{G} = 10^{-4}\ \text{T}$.

> **Ejemplo:** un campo de $300\ \text{G}$ equivale a $300 \times 10^{-4} = 0{,}03\ \text{T}$. Al revés, $0{,}2\ \text{T} = 2\,000\ \text{G}$.

**Experimento de Oersted (1820).** Una corriente eléctrica desvía la aguja de una brújula cercana. Conclusión: **las cargas en movimiento (corrientes) crean campo magnético**. Todo el magnetismo nace de cargas en movimiento.

Para dibujar vectores perpendiculares al papel se usan dos símbolos: $\otimes$ (o ×) si el vector **entra** al papel y $\odot$ (o •) si **sale** del papel.

> **Recuerda:** las proposiciones V/F de este tema casi siempre giran alrededor de tres ideas: los polos no se separan, las líneas son cerradas y salen del N, y las corrientes crean campo magnético (Oersted).

@teoria Campo de un conductor rectilíneo
Un conductor rectilíneo muy largo con corriente $I$ crea un campo cuyas líneas son **circunferencias concéntricas** alrededor del cable. A una distancia $d$ del conductor:

$$B = \frac{\mu_0 I}{2\pi d} = 2 \times 10^{-7}\,\frac{I}{d}$$

donde $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$ es la permeabilidad del vacío. Usa $I$ en amperios y $d$ en metros para obtener $B$ en teslas.

**Dirección: regla de la mano derecha.** El pulgar apunta en el sentido de la corriente; los dedos, al cerrarse, dan el sentido de las líneas. El vector $\vec{B}$ en un punto es tangente a la circunferencia que pasa por él.

@fig {"t":"geo","pts":{"O":[0,0],"P":[1.8,0],"_t1":[0.15,1],"_u1":[-0.15,1],"_t2":[0.15,1.8],"_u2":[-0.15,1.8],"_t3":[0.15,2.6],"_u3":[-0.15,2.6],"_b1":[-0.15,-1.8],"_c1":[0.15,-1.8],"_bp":[1.8,0.9]},"circ":[{"c":"O","r":0.2},{"c":"O","r":1,"dash":true},{"c":"O","r":1.8,"dash":true},{"c":"O","r":2.6,"dash":true}],"seg":[["O","P"],["_t1","_u1","arrow"],["_t2","_u2","arrow"],["_t3","_u3","arrow"],["_b1","_c1","arrow"],["P","_bp","force","B"]],"dots":["O","P"],"len":[["O","P","d"]],"lab":{"O":"I"},"labpos":{"O":"SW"},"w":260,"cap":"Corriente I saliendo del papel (⊙): las líneas de B giran en sentido antihorario"}

> **Ejemplo:** un cable lleva $10\ \text{A}$. A $5\ \text{cm} = 0{,}05\ \text{m}$ de él: $B = 2 \times 10^{-7} \cdot \dfrac{10}{0{,}05} = 4 \times 10^{-5}\ \text{T}$.

**Varios conductores: se suman los vectores.** Halla el $\vec{B}$ de cada cable en el punto (módulo y sentido) y súmalos. Entre dos cables paralelos:

- si las corrientes van en **sentidos opuestos**, sus campos entre ellos tienen el mismo sentido y se **suman**;
- si van en el **mismo sentido**, entre ellos se oponen y se **restan**.

> **Truco:** $B$ es proporcional a $\dfrac{I}{d}$. Si la distancia se duplica, el campo se reduce a la mitad; si la corriente se triplica, el campo se triplica.

@teoria Campo de una espira y de un solenoide
**Espira circular.** En el **centro** de una espira de radio $R$ con corriente $I$:

$$B = \frac{\mu_0 I}{2R}$$

Si es una bobina plana de $N$ espiras juntas, el campo se multiplica por $N$: $B = \dfrac{\mu_0 N I}{2R}$.

**Dirección:** cierra los dedos de la mano derecha en el sentido de la corriente; el pulgar indica $\vec{B}$ en el centro. Una corriente antihoraria (vista de frente) da un $\vec{B}$ que **sale** del papel.

@fig {"t":"geo","pts":{"O":[0,0],"_r":[1.414,-1.414],"_a1":[0.2,2],"_a2":[-0.2,2],"_a3":[-0.2,-2],"_a4":[0.2,-2]},"circ":[{"c":"O","r":2},{"c":"O","r":0.18}],"seg":[["O","_r"],["_a1","_a2","arrow"],["_a3","_a4","arrow"]],"len":[["O","_r","R"]],"dots":["O"],"txt":[{"at":[0,2.45],"t":"I"},{"at":[0.55,0.3],"t":"B"}],"nolab":true,"w":220,"cap":"Corriente antihoraria: en el centro, B sale del papel (⊙)"}

> **Ejemplo:** una espira de radio $R = 2\pi\ \text{cm} = 0{,}02\pi\ \text{m}$ lleva $I = 5\ \text{A}$: $B = \dfrac{4\pi \times 10^{-7} \cdot 5}{2 \cdot 0{,}02\pi} = 5 \times 10^{-5}\ \text{T}$.

**Solenoide.** Es un alambre enrollado en forma de hélice (una bobina larga). En su interior el campo es **uniforme** y paralelo al eje:

$$B = \frac{\mu_0 N I}{L}$$

donde $N$ es el número de vueltas y $L$ la longitud del solenoide. Por fuera el campo es casi nulo. Un solenoide se comporta como un imán de barra: el extremo por donde salen las líneas es su polo N.

@fig {"t":"geo","pts":{"_s0":[0,-1],"_s1":[0.25,1],"_s2":[0.5,-1],"_s3":[0.75,1],"_s4":[1,-1],"_s5":[1.25,1],"_s6":[1.5,-1],"_s7":[1.75,1],"_s8":[2,-1],"_s9":[2.25,1],"_s10":[2.5,-1],"_s11":[2.75,1],"_s12":[3,-1],"_s13":[3.25,1],"_s14":[3.5,-1],"_s15":[3.75,1],"_s16":[4,-1],"_b0":[-0.5,0],"_b1":[4.6,0],"_l0":[2,-1.5],"_l1":[0,-1.5],"_l2":[4,-1.5]},"seg":[["_s0","_s1"],["_s1","_s2","dash"],["_s2","_s3"],["_s3","_s4","dash"],["_s4","_s5"],["_s5","_s6","dash"],["_s6","_s7"],["_s7","_s8","dash"],["_s8","_s9"],["_s9","_s10","dash"],["_s10","_s11"],["_s11","_s12","dash"],["_s12","_s13"],["_s13","_s14","dash"],["_s14","_s15"],["_s15","_s16","dash"],["_b0","_b1","force","B"],["_l0","_l1","arrow"],["_l0","_l2","arrow"]],"txt":[{"at":[2,-1.9],"t":"L"}],"w":300,"cap":"Solenoide de N vueltas y longitud L: adentro, B es uniforme y paralelo al eje"}

> **Ejemplo:** un solenoide de $500$ vueltas y $20\pi\ \text{cm}$ de largo lleva $2\ \text{A}$: $B = \dfrac{4\pi \times 10^{-7} \cdot 500 \cdot 2}{0{,}2\pi} = 2 \times 10^{-3}\ \text{T}$.

> **Ojo:** en la espira **no** aparece el $\pi$ del denominador del conductor recto: es $\dfrac{\mu_0 I}{2R}$, no $\dfrac{\mu_0 I}{2\pi R}$. Confundirlas es la trampa más usada.

@teoria Fuerza magnética sobre una carga en movimiento
Un campo magnético **solo** actúa sobre cargas **en movimiento**. Si una carga $q$ se mueve con velocidad $\vec{v}$ que forma un ángulo $\theta$ con $\vec{B}$, recibe la **fuerza magnética** (fuerza de Lorentz):

$$F = |q|\, v\, B \operatorname{sen}\theta$$

- Si $\vec{v}$ es paralela a $\vec{B}$ ($\theta = 0^\circ$ o $180^\circ$): $F = 0$.
- Si $\vec{v}$ es perpendicular a $\vec{B}$ ($\theta = 90^\circ$): la fuerza es máxima, $F = |q|vB$.
- Una carga en reposo no siente fuerza magnética.

> **Ejemplo:** $q = 2\ \mu\text{C}$, $v = 5 \times 10^{4}\ \text{m/s}$, $B = 0{,}3\ \text{T}$ y $\theta = 30^\circ$: $F = (2 \times 10^{-6})(5 \times 10^{4})(0{,}3)(0{,}5) = 1{,}5 \times 10^{-2}\ \text{N}$.

**Dirección: regla de la mano derecha.** $\vec{F}$ es perpendicular a $\vec{v}$ y a $\vec{B}$ a la vez. Extiende la mano derecha con el pulgar en el sentido de $\vec{v}$ y los otros dedos en el sentido de $\vec{B}$: la fuerza sobre una carga **positiva** sale de la **palma**. Sobre una carga **negativa** (un electrón), la fuerza va al **revés**.

@fig {"t":"geo","pts":{"_q":[1.5,1.5],"_v":[3.5,1.5],"_f":[1.5,3.2]},"seg":[["_q","_v","force","v"],["_q","_f","force","F"]],"dots":["_q"],"txt":[{"at":[0,0],"t":"×"},{"at":[0,1],"t":"×"},{"at":[0,2],"t":"×"},{"at":[0,3],"t":"×"},{"at":[0,4],"t":"×"},{"at":[1,0],"t":"×"},{"at":[1,2],"t":"×"},{"at":[1,3],"t":"×"},{"at":[1,4],"t":"×"},{"at":[2,0],"t":"×"},{"at":[2,1],"t":"×"},{"at":[2,2],"t":"×"},{"at":[2,4],"t":"×"},{"at":[3,0],"t":"×"},{"at":[3,1],"t":"×"},{"at":[3,2],"t":"×"},{"at":[3,3],"t":"×"},{"at":[3,4],"t":"×"},{"at":[4,0],"t":"×"},{"at":[4,3],"t":"×"},{"at":[4,4],"t":"×"},{"at":[5,0],"t":"×"},{"at":[5,1],"t":"×"},{"at":[5,2],"t":"×"},{"at":[5,3],"t":"×"},{"at":[6,0],"t":"×"},{"at":[6,1],"t":"×"},{"at":[6,2],"t":"×"},{"at":[6,3],"t":"×"},{"at":[1.05,1.05],"t":"+q"},{"at":[5.3,4.1],"t":"B (entra)"}],"w":300,"cap":"Carga positiva, v hacia la derecha y B entrando al papel: la fuerza apunta hacia arriba"}

> **Ojo:** como $\vec{F}$ siempre es perpendicular a $\vec{v}$, la fuerza magnética **no hace trabajo**: cambia la dirección de la velocidad, pero no su rapidez ni su energía cinética.

@teoria Carga en un campo uniforme: movimiento circular
Si una partícula entra **perpendicularmente** a un campo magnético uniforme, la fuerza magnética es perpendicular a la velocidad y de módulo constante: hace de **fuerza centrípeta** y la partícula describe un **MCU**.

$$|q|vB = \frac{mv^2}{r} \quad\Rightarrow\quad r = \frac{mv}{|q|B}$$

El periodo no depende de la rapidez:

$$T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}$$

@fig {"t":"geo","pts":{"_c":[0,0],"P":[0,-2],"_v":[1.7,-2],"_f":[0,-1.1],"_rr":[1.414,1.414]},"circ":[{"c":"_c","r":2,"dash":true}],"seg":[["P","_v","force","v"],["P","_f","force","F"],["_c","_rr"]],"dots":["_c","P"],"len":[["_c","_rr","r"]],"txt":[{"at":[-3,-3],"t":"×"},{"at":[-3,-2],"t":"×"},{"at":[-3,-1],"t":"×"},{"at":[-3,0],"t":"×"},{"at":[-3,1],"t":"×"},{"at":[-3,2],"t":"×"},{"at":[-3,3],"t":"×"},{"at":[-2,-3],"t":"×"},{"at":[-2,-2],"t":"×"},{"at":[-2,2],"t":"×"},{"at":[-2,3],"t":"×"},{"at":[-1,-3],"t":"×"},{"at":[-1,-1],"t":"×"},{"at":[-1,0],"t":"×"},{"at":[-1,1],"t":"×"},{"at":[-1,3],"t":"×"},{"at":[0,-3],"t":"×"},{"at":[0,1],"t":"×"},{"at":[0,3],"t":"×"},{"at":[1,-3],"t":"×"},{"at":[1,-1],"t":"×"},{"at":[1,0],"t":"×"},{"at":[1,3],"t":"×"},{"at":[2,-3],"t":"×"},{"at":[2,2],"t":"×"},{"at":[3,-3],"t":"×"},{"at":[3,-2],"t":"×"},{"at":[3,-1],"t":"×"},{"at":[3,0],"t":"×"},{"at":[3,1],"t":"×"},{"at":[3,2],"t":"×"},{"at":[2.4,3.3],"t":"B (entra)"}],"w":280,"cap":"La fuerza magnética apunta al centro: la carga positiva gira en sentido antihorario"}

> **Ejemplo:** una partícula de $m = 2 \times 10^{-10}\ \text{kg}$ y $q = 4\ \mu\text{C}$ entra con $v = 2 \times 10^{4}\ \text{m/s}$, perpendicular a $B = 0{,}5\ \text{T}$. Su radio es $r = \dfrac{(2 \times 10^{-10})(2 \times 10^{4})}{(4 \times 10^{-6})(0{,}5)} = \dfrac{4 \times 10^{-6}}{2 \times 10^{-6}} = 2\ \text{m}$.

- Más rápida o más pesada, radio **mayor**; más carga o más campo, radio **menor**.
- Si la velocidad es paralela a $\vec{B}$, sigue en línea recta; si forma otro ángulo, describe una hélice.

**Selector de velocidades.** Si además hay un campo eléctrico $\vec{E}$ perpendicular a $\vec{B}$, la partícula pasa **sin desviarse** cuando la fuerza eléctrica y la magnética se anulan:

$$|q|E = |q|vB \quad\Rightarrow\quad v = \frac{E}{B}$$

> **Ejemplo:** con $E = 6 \times 10^{4}\ \text{V/m}$ y $B = 0{,}3\ \text{T}$, solo pasan en línea recta las partículas con $v = \dfrac{6 \times 10^{4}}{0{,}3} = 2 \times 10^{5}\ \text{m/s}$, sin importar su carga ni su masa.

@teoria Fuerza sobre un conductor con corriente
Un conductor de longitud $L$ con corriente $I$ dentro de un campo $\vec{B}$ recibe una fuerza (es la suma de las fuerzas sobre sus cargas en movimiento):

$$F = B\,I\,L \operatorname{sen}\theta$$

donde $\theta$ es el ángulo entre el conductor (sentido de $I$) y $\vec{B}$. La dirección sale con la misma regla de la mano derecha, poniendo el pulgar en el sentido de la corriente.

@fig {"t":"geo","pts":{"_a":[0,1],"_b":[6,1],"_i1":[0.8,1],"_i2":[1.8,1],"_m":[3,1],"_f":[3,2.7]},"seg":[["_a","_b","bold"],["_i1","_i2","arrow"],["_m","_f","force","F"]],"txt":[{"at":[0.5,0],"t":"×"},{"at":[0.5,2],"t":"×"},{"at":[0.5,3],"t":"×"},{"at":[1.5,0],"t":"×"},{"at":[1.5,2],"t":"×"},{"at":[1.5,3],"t":"×"},{"at":[2.5,0],"t":"×"},{"at":[2.5,2],"t":"×"},{"at":[2.5,3],"t":"×"},{"at":[3.5,0],"t":"×"},{"at":[3.5,2],"t":"×"},{"at":[4.5,0],"t":"×"},{"at":[4.5,2],"t":"×"},{"at":[5.5,0],"t":"×"},{"at":[5.5,2],"t":"×"},{"at":[1.3,0.55],"t":"I"},{"at":[5.1,3.1],"t":"B (entra)"}],"w":300,"cap":"Corriente hacia la derecha y B entrando: la fuerza sobre el cable apunta hacia arriba"}

> **Ejemplo:** un cable de $0{,}5\ \text{m}$ con $4\ \text{A}$, perpendicular a $B = 0{,}2\ \text{T}$: $F = (0{,}2)(4)(0{,}5) = 0{,}4\ \text{N}$.

**Dos conductores paralelos.** Cada uno está en el campo del otro, así que se ejercen fuerzas iguales y opuestas (acción y reacción). Para un tramo de longitud $L$:

$$\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} = 2 \times 10^{-7}\,\frac{I_1 I_2}{d}$$

- Corrientes en el **mismo sentido**: se **atraen**.
- Corrientes en **sentidos opuestos**: se **repelen**.

@fig {"t":"geo","pts":{"_a1":[0,0],"_a2":[0,4],"_b1":[4,0],"_b2":[4,4],"_i1":[0,1.2],"_i2":[0,2.4],"_j1":[4,1.2],"_j2":[4,2.4],"_f1":[0,3.2],"_g1":[1.1,3.2],"_f2":[4,3.2],"_g2":[2.9,3.2],"_d1":[0,0.4],"_d2":[4,0.4]},"seg":[["_a1","_a2","bold"],["_b1","_b2","bold"],["_i1","_i2","arrow"],["_j1","_j2","arrow"],["_f1","_g1","force","F"],["_f2","_g2","force","F"],["_d1","_d2","dash"]],"len":[["_d1","_d2","d"]],"txt":[{"at":[-0.45,1.8],"t":"I₁"},{"at":[4.45,1.8],"t":"I₂"}],"w":220,"cap":"Corrientes en el mismo sentido: los conductores se atraen"}

> **Ejemplo:** dos cables paralelos separados $10\ \text{cm}$ llevan $10\ \text{A}$ cada uno en el mismo sentido. En $2\ \text{m}$ de cable: $F = 2 \times 10^{-7} \cdot \dfrac{10 \cdot 10}{0{,}1} \cdot 2 = 4 \times 10^{-4}\ \text{N}$, de atracción.

> **Truco:** «corrientes amigas se atraen». Es al revés que con las cargas eléctricas, donde las iguales se repelen.

@formulas
- Unidades: $1\ \text{G} = 10^{-4}\ \text{T}$; $\ \mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$
- Conductor rectilíneo: $B = \dfrac{\mu_0 I}{2\pi d} = 2 \times 10^{-7}\,\dfrac{I}{d}$
- Centro de una espira: $B = \dfrac{\mu_0 I}{2R}$; $\ $ bobina plana de $N$ espiras: $B = \dfrac{\mu_0 N I}{2R}$
- Solenoide: $B = \dfrac{\mu_0 N I}{L}$
- Fuerza sobre una carga: $F = |q|vB\operatorname{sen}\theta$ (regla de la mano derecha; al revés si $q < 0$)
- Movimiento circular: $r = \dfrac{mv}{|q|B}$, $\ T = \dfrac{2\pi m}{|q|B}$; $\ $ selector de velocidades: $v = \dfrac{E}{B}$
- Fuerza sobre un conductor: $F = BIL\operatorname{sen}\theta$
- Dos conductores paralelos: $\dfrac{F}{L} = 2 \times 10^{-7}\,\dfrac{I_1 I_2}{d}$ (mismo sentido: atracción)

@errores
- Usar $\cos\theta$ en lugar de $\operatorname{sen}\theta$ en $F = |q|vB\operatorname{sen}\theta$: el ángulo es entre $\vec{v}$ y $\vec{B}$, y si son perpendiculares la fuerza es **máxima**, no nula.
- Olvidar que para una carga negativa (electrón) la fuerza va al revés de la regla de la mano derecha.
- No pasar a unidades del SI: centímetros a metros y microcoulombs a coulombs ($1\ \mu\text{C} = 10^{-6}\ \text{C}$).
- Confundir $B = \dfrac{\mu_0 I}{2\pi d}$ (conductor recto) con $B = \dfrac{\mu_0 I}{2R}$ (espira).
- Sumar siempre los campos de dos conductores: primero mira el sentido de cada $\vec{B}$ en el punto.
- Creer que la fuerza magnética cambia la rapidez de una partícula: no hace trabajo.
- Pensar que dos corrientes en el mismo sentido se repelen: se atraen.

@ejemplo De la teoría al ejercicio: fuerza sobre una carga
@q
Una partícula con carga $q = +4\ \mu\text{C}$ se mueve con rapidez $5 \times 10^{5}\ \text{m/s}$ dentro de un campo magnético uniforme de $0{,}2\ \text{T}$. Su velocidad forma $37^\circ$ con las líneas del campo. Calcula el módulo de la fuerza magnética. ¿Cuánto valdría si la partícula se moviera perpendicular al campo?
@idea
Se aplica **Fuerza magnética sobre una carga en movimiento**: hay una carga, su velocidad y un campo. El dato que decide el cálculo es el ángulo entre $\vec{v}$ y $\vec{B}$ ($37^\circ$), que va con **seno**.
@trad
**Esquema.** $\vec{B}$ horizontal y $\vec{v}$ inclinada $37^\circ$ respecto de $\vec{B}$. La fuerza es perpendicular al plano que forman $\vec{v}$ y $\vec{B}$: sale o entra del papel.

**Ley.** $F = |q|vB\operatorname{sen}\theta$.

**Reemplazo.** $F = (4 \times 10^{-6}\ \text{C})(5 \times 10^{5}\ \text{m/s})(0{,}2\ \text{T})(0{,}6) = 0{,}24\ \text{N}$.

**Caso perpendicular.** Con $\operatorname{sen} 90^\circ = 1$: $F = (4 \times 10^{-6})(5 \times 10^{5})(0{,}2) = 0{,}4\ \text{N}$, la fuerza máxima.

**Respuesta: $0{,}24\ \text{N}$; si fuera perpendicular, $0{,}4\ \text{N}$.**
@fast
Calcula primero la fuerza máxima $|q|vB = (4 \times 10^{-6})(5 \times 10^{5})(0{,}2) = 0{,}4\ \text{N}$ y luego multiplica por $\operatorname{sen} 37^\circ = 0{,}6$: $0{,}24\ \text{N}$. Si hubieras usado $\cos 37^\circ = 0{,}8$ te saldría $0{,}32\ \text{N}$, la trampa de siempre.

@ejemplo De la teoría al ejercicio: dos conductores paralelos
@q
Dos conductores rectilíneos, muy largos y paralelos, están separados $20\ \text{cm}$ y llevan corrientes de $8\ \text{A}$ y $4\ \text{A}$. Calcula el campo magnético en el punto medio entre ellos si las corrientes tienen (a) sentidos opuestos y (b) el mismo sentido.
@idea
Se aplica **Campo de un conductor rectilíneo** con suma de vectores: hay dos cables, así que se calcula el campo de cada uno con $2 \times 10^{-7}\,\dfrac{I}{d}$ y se decide con la mano derecha si se suman o se restan.
@trad
**Esquema.** El punto medio $P$ está a $10\ \text{cm} = 0{,}1\ \text{m}$ de cada cable. Cada campo en $P$ es perpendicular a la recta que une los cables.

**Campo de cada cable.** $B_1 = 2 \times 10^{-7} \cdot \dfrac{8}{0{,}1} = 1{,}6 \times 10^{-5}\ \text{T}$ y $B_2 = 2 \times 10^{-7} \cdot \dfrac{4}{0{,}1} = 0{,}8 \times 10^{-5}\ \text{T}$.

**(a) Sentidos opuestos.** Entre los cables los dos campos apuntan igual y se suman: $B = (1{,}6 + 0{,}8) \times 10^{-5} = 2{,}4 \times 10^{-5}\ \text{T}$.

**(b) Mismo sentido.** Entre los cables los campos se oponen y se restan: $B = (1{,}6 - 0{,}8) \times 10^{-5} = 8 \times 10^{-6}\ \text{T}$, en el sentido del campo del cable de $8\ \text{A}$.

**Respuesta: (a) $2{,}4 \times 10^{-5}\ \text{T}$; (b) $8 \times 10^{-6}\ \text{T}$.**
@fast
Como $P$ está a la misma distancia de los dos cables, los campos están en la razón de las corrientes: $8 : 4 = 2 : 1$. Toma como unidad $k = 2 \times 10^{-7} \cdot \dfrac{4}{0{,}1} = 8 \times 10^{-6}\ \text{T}$. Entonces $B_1 = 2k$ y $B_2 = k$: la suma es $3k = 2{,}4 \times 10^{-5}\ \text{T}$ y la resta es $k = 8 \times 10^{-6}\ \text{T}$.

@ejemplo De la teoría al ejercicio: partícula alfa en un campo uniforme
@q
Una partícula alfa ($m = 6{,}4 \times 10^{-27}\ \text{kg}$, $q = 3{,}2 \times 10^{-19}\ \text{C}$) ingresa con rapidez $10^{6}\ \text{m/s}$, perpendicularmente a un campo magnético uniforme de $0{,}2\ \text{T}$. Halla el radio de su trayectoria y su periodo.
@idea
Se aplica **Carga en un campo uniforme: movimiento circular**. La frase «ingresa perpendicularmente a un campo uniforme» indica un MCU en el que la fuerza magnética es la fuerza centrípeta.
@trad
**Esquema.** La partícula describe una circunferencia; en cada punto $\vec{v}$ es tangente y $\vec{F}$ apunta al centro.

**Ley.** $|q|vB = \dfrac{mv^2}{r} \Rightarrow r = \dfrac{mv}{|q|B}$.

**Reemplazo.** $r = \dfrac{(6{,}4 \times 10^{-27})(10^{6})}{(3{,}2 \times 10^{-19})(0{,}2)} = \dfrac{6{,}4 \times 10^{-21}}{6{,}4 \times 10^{-20}} = 0{,}1\ \text{m}$.

**Periodo.** $T = \dfrac{2\pi m}{|q|B} = \dfrac{2\pi (6{,}4 \times 10^{-27})}{6{,}4 \times 10^{-20}} = 2\pi \times 10^{-7}\ \text{s} \approx 6{,}3 \times 10^{-7}\ \text{s}$.

**Respuesta: $r = 0{,}1\ \text{m} = 10\ \text{cm}$ y $T = 2\pi \times 10^{-7}\ \text{s}$.**
@fast
Con el radio ya hallado, el periodo sale de la cinemática del MCU sin volver a usar $m$ ni $q$: $T = \dfrac{2\pi r}{v} = \dfrac{2\pi (0{,}1)}{10^{6}} = 2\pi \times 10^{-7}\ \text{s}$.

@ejercicio
id: f2-magnetismo-e01
nivel: 1
diag: si
@q
Una carga de $5\ \mu\text{C}$ ingresa con una rapidez de $4 \times 10^{3}\ \text{m/s}$ perpendicularmente a un campo magnético uniforme de $0{,}5\ \text{T}$. Determina el módulo de la fuerza magnética sobre la carga.
@opts
A) $0$
B) $2 \times 10^{-2}\ \text{N}$
C) $1 \times 10^{-2}\ \text{N}$
D) $4 \times 10^{-2}\ \text{N}$
E) $10\ \text{N}$
@ans C
@idea
Se aplica **Fuerza magnética sobre una carga en movimiento**. «Ingresa perpendicularmente» significa $\theta = 90^\circ$, así que $\operatorname{sen}\theta = 1$ y la fuerza es la máxima: $F = |q|vB$.
@pista
Pasa los microcoulombs a coulombs y recuerda cuánto vale $\operatorname{sen} 90^\circ$.
@trad
**Esquema.** $\vec{v}$ perpendicular a $\vec{B}$: $\theta = 90^\circ$.

**Datos en el SI.** $q = 5\ \mu\text{C} = 5 \times 10^{-6}\ \text{C}$.

**Ley y reemplazo.** $F = |q|vB\operatorname{sen}\theta = (5 \times 10^{-6}\ \text{C})(4 \times 10^{3}\ \text{m/s})(0{,}5\ \text{T})(1) = 1 \times 10^{-2}\ \text{N}$.

**Respuesta: $1 \times 10^{-2}\ \text{N}$ (C).** La alternativa A confunde «perpendicular» con «paralela», y la E toma los microcoulombs como milicoulombs.
@fast
Multiplica las mantisas y suma los exponentes por separado: $5 \cdot 4 \cdot 0{,}5 = 10$ y $10^{-6} \cdot 10^{3} = 10^{-3}$. Entonces $F = 10 \times 10^{-3} = 10^{-2}\ \text{N}$.

@ejercicio
id: f2-magnetismo-e02
nivel: 1
@q
Indica la verdad (V) o falsedad (F) de las siguientes proposiciones:

I. Si un imán se parte por la mitad, se obtienen un polo norte aislado y un polo sur aislado.

II. Fuera de un imán, las líneas de campo magnético salen del polo norte y entran al polo sur.

III. Una carga eléctrica en reposo dentro de un campo magnético no experimenta fuerza magnética.
@opts
A) VVV
B) FVF
C) FFV
D) VVF
E) FVV
@ans E
@idea
Se usan **Imanes y campo magnético** (los polos no se separan y las líneas salen del N) y **Fuerza magnética sobre una carga en movimiento** (el campo magnético solo actúa sobre cargas que se mueven).
@trad
**Esquema.** Un imán de barra con sus líneas cerradas: por fuera van de N a S y por dentro de S a N.

I. **Falsa.** Al partir un imán se obtienen dos imanes completos, cada uno con N y S. No existen polos aislados.

II. **Verdadera.** Por fuera del imán, las líneas salen del N y entran al S.

III. **Verdadera.** Con $v = 0$, $F = |q|vB\operatorname{sen}\theta = 0$.

**Respuesta: FVV (E).**
@fast
La proposición I es la falsa clásica (no hay monopolos): descarta A y D. La III es verdadera ($v = 0 \Rightarrow F = 0$): descarta B. Entre C y E decide la II, que es verdadera: queda E.

@ejercicio
id: f2-magnetismo-e03
nivel: 2
diag: si
@q
Por un conductor rectilíneo muy largo circula una corriente de $15\ \text{A}$. Calcula el módulo del campo magnético a $6\ \text{cm}$ del conductor. ($\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$)
@opts
A) $5 \times 10^{-7}\ \text{T}$
B) $5 \times 10^{-5}\ \text{T}$
C) $5\pi \times 10^{-5}\ \text{T}$
D) $2{,}5 \times 10^{-5}\ \text{T}$
E) $1 \times 10^{-4}\ \text{T}$
@ans B
@idea
Se aplica **Campo de un conductor rectilíneo**: «conductor rectilíneo muy largo» y «a cierta distancia» llevan a $B = \dfrac{\mu_0 I}{2\pi d}$.
@pista
Convierte $6\ \text{cm}$ a metros y usa la forma corta $B = 2 \times 10^{-7}\,\dfrac{I}{d}$.
@trad
**Esquema.** Las líneas de campo son circunferencias alrededor del cable; el punto está sobre la de radio $d = 6\ \text{cm} = 0{,}06\ \text{m}$.

**Ley.** $B = \dfrac{\mu_0 I}{2\pi d}$.

**Reemplazo.** $B = \dfrac{(4\pi \times 10^{-7})(15)}{2\pi (0{,}06)} = 2 \times 10^{-7} \cdot \dfrac{15}{0{,}06} = 5 \times 10^{-5}\ \text{T}$.

**Respuesta: $5 \times 10^{-5}\ \text{T}$ (B).** La C sale de usar la fórmula de la espira, $\dfrac{\mu_0 I}{2d}$, y la A de no pasar los centímetros a metros.
@fast
Con $2 \times 10^{-7}$: $\dfrac{2 \cdot 15}{6} = 5$ y $\dfrac{10^{-7}}{10^{-2}} = 10^{-5}$. Resultado: $5 \times 10^{-5}\ \text{T}$.

@ejercicio
id: f2-magnetismo-e04
nivel: 2
@q
Una bobina plana circular tiene $50$ espiras de $10\ \text{cm}$ de radio y por ella circula una corriente de $2\ \text{A}$. Calcula el módulo del campo magnético en su centro. ($\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$)
@opts
A) $2 \times 10^{-4}\ \text{T}$
B) $4\pi \times 10^{-6}\ \text{T}$
C) $\pi \times 10^{-4}\ \text{T}$
D) $2\pi \times 10^{-4}\ \text{T}$
E) $4\pi \times 10^{-4}\ \text{T}$
@ans D
@idea
Se aplica **Campo de una espira y de un solenoide**: «bobina plana de $N$ espiras» y «en su centro» llevan a $B = \dfrac{\mu_0 N I}{2R}$.
@trad
**Esquema.** Las $50$ espiras están juntas; cada una aporta $\dfrac{\mu_0 I}{2R}$ en el centro y todas en el mismo sentido. El radio es $R = 0{,}1\ \text{m}$.

**Ley.** $B = \dfrac{\mu_0 N I}{2R}$.

**Reemplazo.** $B = \dfrac{(4\pi \times 10^{-7})(50)(2)}{2(0{,}1)} = \dfrac{4\pi \times 10^{-5}}{0{,}2} = 2\pi \times 10^{-4}\ \text{T} \approx 6{,}3 \times 10^{-4}\ \text{T}$.

**Respuesta: $2\pi \times 10^{-4}\ \text{T}$ (D).** La B olvida multiplicar por $N$; la A usa la fórmula del conductor recto; la E olvida el 2 del denominador.
@fast
$\dfrac{\mu_0}{2} = 2\pi \times 10^{-7}$. Luego $B = 2\pi \times 10^{-7} \cdot \dfrac{NI}{R} = 2\pi \times 10^{-7} \cdot \dfrac{100}{0{,}1} = 2\pi \times 10^{-4}\ \text{T}$.

@ejercicio
id: f2-magnetismo-e05
nivel: 2
@q
Un alambre recto y horizontal de $50\ \text{cm}$ de longitud y $20\ \text{g}$ de masa se encuentra en un campo magnético uniforme y horizontal de $0{,}4\ \text{T}$, perpendicular al alambre, como se ve en la figura. ¿Qué corriente debe circular por el alambre para que la fuerza magnética equilibre su peso? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_o":[0,0],"_u":[0,1.4],"_d":[0,-1.4],"_b1":[-2.6,2.6],"_b2":[2.6,2.6],"_b3":[-2.6,-2.6],"_b4":[2.6,-2.6]},"circ":[{"c":"_o","r":0.22}],"dots":["_o"],"seg":[["_o","_u","force","F"],["_o","_d","force","mg"],["_b1","_b2","arrow"],["_b3","_b4","arrow"]],"txt":[{"at":[2.95,2.6],"t":"B"},{"at":[2.95,-2.6],"t":"B"},{"at":[0.95,0.3],"t":"I (sale)"}],"w":220,"cap":"El alambre visto de punta: la corriente sale del papel"}
@opts
A) $1\ \text{A}$
B) $0{,}5\ \text{A}$
C) $0{,}1\ \text{A}$
D) $10\ \text{A}$
E) $0{,}01\ \text{A}$
@ans A
@idea
Se aplica **Fuerza sobre un conductor con corriente** junto con el equilibrio: «la fuerza magnética equilibre su peso» significa $BIL = mg$, con $\theta = 90^\circ$ porque el campo es perpendicular al alambre.
@trad
**DCL del alambre.** Peso $mg$ hacia abajo y fuerza magnética $F = BIL$ hacia arriba. Con la corriente saliendo del papel y $\vec{B}$ hacia la derecha, la mano derecha da una fuerza hacia arriba, como se necesita.

**Equilibrio.** $BIL = mg \Rightarrow I = \dfrac{mg}{BL}$.

**Reemplazo.** $I = \dfrac{(0{,}02\ \text{kg})(10\ \text{m/s}^2)}{(0{,}4\ \text{T})(0{,}5\ \text{m})} = \dfrac{0{,}2\ \text{N}}{0{,}2\ \text{T}\cdot\text{m}} = 1\ \text{A}$.

**Respuesta: $1\ \text{A}$ (A).** La C olvida la gravedad ($m$ en lugar de $mg$) y la E deja la longitud en centímetros.
@fast
El peso es $0{,}02 \cdot 10 = 0{,}2\ \text{N}$ y el producto $BL = 0{,}4 \cdot 0{,}5 = 0{,}2\ \text{T}\cdot\text{m}$. Como son iguales, $I = 1\ \text{A}$.

@ejercicio
id: f2-magnetismo-e06
nivel: 2
@q
Una partícula con carga $q = -2\ \mu\text{C}$ ingresa con una rapidez de $3 \times 10^{5}\ \text{m/s}$, hacia la derecha, a una región donde hay un campo magnético uniforme de $0{,}2\ \text{T}$ que entra perpendicularmente al papel. Determina el módulo y la dirección de la fuerza magnética en el instante en que ingresa.

@fig {"t":"geo","pts":{"_q":[0,1.5],"_v":[1.6,1.5],"_e":[0.8,-0.2],"_e2":[0.8,3.2]},"seg":[["_q","_v","force","v"],["_e","_e2","dash"]],"dots":["_q"],"txt":[{"at":[1.5,0],"t":"×"},{"at":[1.5,1],"t":"×"},{"at":[1.5,2],"t":"×"},{"at":[1.5,3],"t":"×"},{"at":[2.5,0],"t":"×"},{"at":[2.5,1],"t":"×"},{"at":[2.5,2],"t":"×"},{"at":[2.5,3],"t":"×"},{"at":[3.5,0],"t":"×"},{"at":[3.5,1],"t":"×"},{"at":[3.5,2],"t":"×"},{"at":[3.5,3],"t":"×"},{"at":[4.5,0],"t":"×"},{"at":[4.5,1],"t":"×"},{"at":[4.5,2],"t":"×"},{"at":[5.5,0],"t":"×"},{"at":[5.5,1],"t":"×"},{"at":[5.5,2],"t":"×"},{"at":[-0.2,1.05],"t":"−q"},{"at":[5,3.5],"t":"B (entra)"}],"w":280}
@opts
A) $0{,}12\ \text{N}$, hacia arriba
B) $0{,}6\ \text{N}$, hacia abajo
C) $0{,}12\ \text{N}$, entrando al papel
D) $0{,}12\ \text{N}$, hacia abajo
E) $1{,}2\ \text{N}$, hacia arriba
@ans D
@idea
Se aplica **Fuerza magnética sobre una carga en movimiento**: el módulo con $F = |q|vB$ (porque $\vec{v}$ es perpendicular a $\vec{B}$) y la dirección con la regla de la mano derecha **invertida**, porque la carga es negativa.
@trad
**Esquema.** $\vec{v}$ hacia la derecha, $\vec{B}$ entrando al papel ($\otimes$) y carga negativa.

**Módulo.** $F = |q|vB = (2 \times 10^{-6}\ \text{C})(3 \times 10^{5}\ \text{m/s})(0{,}2\ \text{T}) = 0{,}12\ \text{N}$.

**Dirección.** Para una carga positiva: pulgar hacia la derecha ($\vec{v}$), dedos hacia el papel ($\vec{B}$): la palma empuja hacia arriba. Como la carga es negativa, la fuerza va al revés: hacia abajo.

**Respuesta: $0{,}12\ \text{N}$, hacia abajo (D).** La A es la respuesta para una carga positiva.
@fast
La fuerza es perpendicular a $\vec{v}$ y a $\vec{B}$, así que solo puede apuntar hacia arriba o hacia abajo: descarta C. El módulo es $2 \cdot 3 \cdot 0{,}2 \times 10^{-1} = 0{,}12\ \text{N}$: descarta B y E. Positiva iría hacia arriba; negativa, hacia abajo: D.

@ejercicio
id: f2-magnetismo-e07
nivel: 3
@q
Dos conductores rectilíneos muy largos, perpendiculares al plano del papel, pasan por los puntos $A$ y $B$, separados $10\ \text{cm}$, y llevan corrientes de $9\ \text{A}$ y $16\ \text{A}$, respectivamente. El punto $P$ está a $6\ \text{cm}$ de $A$ y a $8\ \text{cm}$ de $B$. Calcula el módulo del campo magnético resultante en $P$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"P":[3.6,4.8]},"seg":[["A","B","dash"],["A","P","dash"],["P","B","dash"]],"circ":[{"c":"A","r":0.3},{"c":"B","r":0.3}],"dots":["A","B","P"],"ang":[{"v":"P","a":"A","b":"B","right":true}],"len":[["A","P","6 cm"],["P","B","8 cm"],["A","B","10 cm"]],"w":300}
@opts
A) $7 \times 10^{-5}\ \text{T}$
B) $1 \times 10^{-5}\ \text{T}$
C) $5 \times 10^{-7}\ \text{T}$
D) $2{,}5 \times 10^{-5}\ \text{T}$
E) $5 \times 10^{-5}\ \text{T}$
@ans E
@idea
Se aplica **Campo de un conductor rectilíneo** con suma de vectores. El dato que lo delata es el triángulo de lados $6$, $8$ y $10$: es rectángulo en $P$, así que los dos campos (cada uno perpendicular a su radio) son perpendiculares entre sí y se suman con Pitágoras.
@pista
Comprueba que $6^2 + 8^2 = 10^2$. Si $PA$ y $PB$ son perpendiculares, ¿qué ángulo forman los campos de $A$ y de $B$ en $P$?
@trad
**Esquema.** En $P$, $\vec{B}_A$ es perpendicular a $PA$ y $\vec{B}_B$ es perpendicular a $PB$. Como $PA \perp PB$ (triángulo $6$-$8$-$10$), también $\vec{B}_A \perp \vec{B}_B$, sean cuales sean los sentidos de las corrientes.

**Campo de cada conductor.** $B_A = 2 \times 10^{-7} \cdot \dfrac{9}{0{,}06} = 3 \times 10^{-5}\ \text{T}$ y $B_B = 2 \times 10^{-7} \cdot \dfrac{16}{0{,}08} = 4 \times 10^{-5}\ \text{T}$.

**Resultante.** $B = \sqrt{B_A^2 + B_B^2} = \sqrt{3^2 + 4^2} \times 10^{-5} = 5 \times 10^{-5}\ \text{T}$.

**Respuesta: $5 \times 10^{-5}\ \text{T}$ (E).** La A suma los módulos como si fueran paralelos y la B los resta.
@fast
Una vez que tienes $B_A : B_B = 3 : 4$, la resultante de dos vectores perpendiculares es el «$5$» del triángulo notable: $5 \times 10^{-5}\ \text{T}$.

@ejercicio
id: f2-magnetismo-e08
nivel: 3
@q
Un ion de masa $3{,}2 \times 10^{-26}\ \text{kg}$ y carga $+1{,}6 \times 10^{-19}\ \text{C}$ ingresa con rapidez $5 \times 10^{5}\ \text{m/s}$ por el punto $E$, perpendicularmente al borde de una región con campo magnético uniforme de $0{,}5\ \text{T}$. Describe media circunferencia y sale por el punto $S$ del mismo borde. Calcula la distancia $ES$ y el tiempo que el ion permanece dentro del campo.

@fig {"t":"geo","pts":{"E":[0,0],"S":[0,4],"_c":[0,2],"_a":[-1.3,0],"_t1":[0,-1],"_t2":[0,5.2]},"seg":[["_a","E","force","v"],["_t2","_t1","dash"]],"arc":[{"c":"_c","r":2,"a0":-90,"a1":90}],"dots":["E","S"],"labpos":{"E":"SW","S":"NW"},"txt":[{"at":[0.5,-1],"t":"×"},{"at":[0.5,1],"t":"×"},{"at":[0.5,2],"t":"×"},{"at":[0.5,3],"t":"×"},{"at":[0.5,5],"t":"×"},{"at":[1.5,-1],"t":"×"},{"at":[1.5,0],"t":"×"},{"at":[1.5,2],"t":"×"},{"at":[1.5,4],"t":"×"},{"at":[1.5,5],"t":"×"},{"at":[2.5,-1],"t":"×"},{"at":[2.5,0],"t":"×"},{"at":[2.5,1],"t":"×"},{"at":[2.5,2],"t":"×"},{"at":[2.5,3],"t":"×"},{"at":[2.5,4],"t":"×"},{"at":[2.5,5],"t":"×"},{"at":[3.5,-1],"t":"×"},{"at":[3.5,0],"t":"×"},{"at":[3.5,1],"t":"×"},{"at":[3.5,2],"t":"×"},{"at":[3.5,3],"t":"×"},{"at":[3.5,4],"t":"×"},{"at":[4.5,-1],"t":"×"},{"at":[4.5,0],"t":"×"},{"at":[4.5,1],"t":"×"},{"at":[4.5,2],"t":"×"},{"at":[4.5,3],"t":"×"},{"at":[4.5,4],"t":"×"},{"at":[3.6,5.4],"t":"B (entra)"}],"w":240}
@opts
A) $20\ \text{cm}$ y $4\pi \times 10^{-7}\ \text{s}$
B) $40\ \text{cm}$ y $4\pi \times 10^{-7}\ \text{s}$
C) $40\ \text{cm}$ y $8\pi \times 10^{-7}\ \text{s}$
D) $20\ \text{cm}$ y $2\pi \times 10^{-7}\ \text{s}$
E) $80\ \text{cm}$ y $4\pi \times 10^{-7}\ \text{s}$
@ans B
@idea
Se aplica **Carga en un campo uniforme: movimiento circular**. «Ingresa perpendicularmente» indica un MCU, y «sale por el mismo borde después de media circunferencia» dice que $ES$ es un **diámetro** ($2r$) y que el tiempo es **medio periodo**.
@pista
Primero halla el radio $r = \dfrac{mv}{|q|B}$. ¿Qué parte de la circunferencia recorre el ion?
@trad
**Esquema.** El ion entra en $E$, la fuerza magnética apunta al centro y recorre una semicircunferencia hasta $S$. Entonces $ES = 2r$ y el tiempo es $\dfrac{T}{2}$.

**Radio.** $r = \dfrac{mv}{|q|B} = \dfrac{(3{,}2 \times 10^{-26})(5 \times 10^{5})}{(1{,}6 \times 10^{-19})(0{,}5)} = \dfrac{1{,}6 \times 10^{-20}}{8 \times 10^{-20}} = 0{,}2\ \text{m}$. Luego $ES = 2r = 0{,}4\ \text{m} = 40\ \text{cm}$.

**Tiempo.** $t = \dfrac{T}{2} = \dfrac{\pi m}{|q|B} = \dfrac{\pi (3{,}2 \times 10^{-26})}{8 \times 10^{-20}} = 4\pi \times 10^{-7}\ \text{s} \approx 1{,}3 \times 10^{-6}\ \text{s}$.

**Respuesta: $40\ \text{cm}$ y $4\pi \times 10^{-7}\ \text{s}$ (B).** La A da solo el radio y la C toma el periodo completo.
@fast
El tiempo también es la longitud de la semicircunferencia entre la rapidez: $t = \dfrac{\pi r}{v} = \dfrac{\pi (0{,}2)}{5 \times 10^{5}} = 4\pi \times 10^{-7}\ \text{s}$. No hace falta volver a usar $m$ ni $q$.
