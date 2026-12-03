@leccion f1-estatica
titulo: Estática: fuerzas y equilibrio
resumen: Aprenderás a reconocer las fuerzas que actúan sobre un cuerpo, a dibujar su diagrama de cuerpo libre y a usar la primera condición de equilibrio, el teorema de Lami, el plano inclinado, los resortes y las poleas para hallar tensiones, normales y deformaciones.
prerrequisitos: f1-vectores, tr-agudos

@examen
En la UNCP la estática llega casi siempre con figura: cuerdas, poleas, planos inclinados, resortes o esferas apoyadas, con ángulos notables y $g = 10\ \text{m/s}^2$. Estos son los modelos que se repiten:

- **Nudo o esfera sostenidos por cuerdas**: tensiones y normales con $\sum F_x = 0$ y $\sum F_y = 0$, con el teorema de Lami o con el triángulo de fuerzas (3-4-5).
- **Esferas y cilindros apoyados** en paredes o planos lisos: cada reacción es perpendicular a la superficie y pasa por el centro.
- **Plano inclinado liso**: la fuerza que sostiene al bloque (cuerda, resorte o fuerza horizontal) y la normal; a veces con dos cuerpos que conviene tomar como uno solo.
- **Resortes**: ley de Hooke y asociación en **serie** y en **paralelo** (constante equivalente).
- **Poleas** fijas y móviles, con o sin el peso de las poleas.

A veces se suma el **rozamiento estático**, por ejemplo para hallar el peso máximo que se sostiene sin resbalar; lo verás en la lección de dinámica. La clave es **un buen DCL**: si está bien hecho, lo demás es descomponer y sumar.

@teoria Las fuerzas más comunes: peso, normal y tensión
Una **fuerza** es una interacción que puede cambiar el movimiento de un cuerpo o deformarlo. Se mide en newtons (N). En estática aparecen casi siempre tres:

- **Peso** ($W = mg$): la atracción de la Tierra. Es vertical, hacia abajo, y actúa en el centro de gravedad del cuerpo.
- **Normal** ($N$): el empuje de una superficie de apoyo. Es **perpendicular** a la superficie y apunta hacia el cuerpo.
- **Tensión** ($T$): la fuerza de una cuerda tensa. Va **a lo largo** de la cuerda y siempre **jala** al cuerpo.

@fig {"t":"geo","pts":{"_bc":[1.2,3.2],"_bw":[1.2,1.3],"_i0":[3.2,0],"_i1":[8.2,3.75],"_q0":[4.957,1.324],"_q1":[6.075,2.167],"_q2":[5.533,2.886],"_q3":[4.415,2.043],"_qc":[5.245,2.104],"_qn":[4.105,3.624],"_t0":[12.8,5],"_t1":[10,5],"_t2":[11.4,5],"_t3":[11.4,2.6],"_r0":[10.8,1.4],"_r1":[12,1.4],"_r2":[12,2.6],"_r3":[10.8,2.6],"_tt":[11.4,4.3]},"circ":[{"c":"_bc","r":0.55,"fill":true},{"c":"_bc","r":0.55}],"fill":[["_q0","_q1","_q2","_q3"],["_r0","_r1","_r2","_r3"]],"seg":[["_i0","_i1","ground"],["_q0","_q1"],["_q1","_q2"],["_q2","_q3"],["_q3","_q0"],["_t0","_t1","ground"],["_t2","_t3"],["_r0","_r1"],["_r1","_r2"],["_r2","_r3"],["_r3","_r0"],["_bc","_bw","force","W"],["_qc","_qn","force","N"],["_t3","_tt","force","T"]],"txt":[{"at":[1.2,-0.9],"t":"peso"},{"at":[5.9,-0.9],"t":"normal"},{"at":[11.4,-0.9],"t":"tensión"}],"w":420}

> **Ejemplo:** una caja de $5\ \text{kg}$ pesa $W = 5 \cdot 10 = 50\ \text{N}$. Si descansa sobre una mesa horizontal y nada más la empuja, la mesa la sostiene con $N = 50\ \text{N}$.

> **Recuerda:** en una cuerda ideal (sin masa) la tensión es la misma en todos sus puntos, también cuando pasa por una polea ideal (sin rozamiento).

> **Ojo:** la normal no siempre es igual al peso. Cambia en un plano inclinado o si otra fuerza empuja al cuerpo contra la superficie.

@teoria Fuerza elástica: ley de Hooke y asociación de resortes
Un resorte estirado o comprimido una longitud $x$ ejerce una fuerza proporcional a esa deformación (**ley de Hooke**):

$$F = k\,x$$

$k$ es la **constante elástica** (en N/m) y $x$ es la **deformación** (en m), no la longitud del resorte.

> **Ejemplo:** un resorte de $k = 200\ \text{N/m}$ estirado $10\ \text{cm}$ ejerce $F = 200 \cdot 0{,}1 = 20\ \text{N}$. Para que ejerza $40\ \text{N}$ debe estirarse $x = \dfrac{40}{200} = 0{,}2\ \text{m}$.

Varios resortes se pueden reemplazar por uno solo, de **constante equivalente** $k_e$:

| Asociación | Qué tienen igual | Constante equivalente |
|---|---|---|
| **Serie** (uno a continuación del otro) | la misma fuerza; las deformaciones se suman | $\dfrac{1}{k_e} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$; para dos: $k_e = \dfrac{k_1 k_2}{k_1 + k_2}$ |
| **Paralelo** (lado a lado, sosteniendo la misma barra) | la misma deformación; las fuerzas se suman | $k_e = k_1 + k_2$ |

@fig {"t":"geo","pts":{"_c0":[11,6],"_c1":[0,6],"_a0":[1.5,6],"_a1":[1.5,3],"_ab0":[0.9,1.8],"_ab1":[2.1,1.8],"_ab2":[2.1,3],"_ab3":[0.9,3],"_s0":[5,6],"_s1":[5,4.3],"_s2":[5,2.6],"_sb0":[4.4,1.4],"_sb1":[5.6,1.4],"_sb2":[5.6,2.6],"_sb3":[4.4,2.6],"_p0":[8.2,6],"_p1":[8.2,3.2],"_p2":[9.8,6],"_p3":[9.8,3.2],"_pl":[7.8,3.2],"_pr":[10.2,3.2],"_pb0":[8.4,2],"_pb1":[9.6,2],"_pb2":[9.6,3.2],"_pb3":[8.4,3.2]},"fill":[["_ab0","_ab1","_ab2","_ab3"],["_sb0","_sb1","_sb2","_sb3"],["_pb0","_pb1","_pb2","_pb3"]],"seg":[["_c0","_c1","ground"],["_a0","_a1","spring"],["_s0","_s1","spring"],["_s1","_s2","spring"],["_p0","_p1","spring"],["_p2","_p3","spring"],["_pl","_pr","bold"],["_ab0","_ab1"],["_ab1","_ab2"],["_ab2","_ab3"],["_ab3","_ab0"],["_sb0","_sb1"],["_sb1","_sb2"],["_sb2","_sb3"],["_sb3","_sb0"],["_pb0","_pb1"],["_pb1","_pb2"],["_pb2","_pb3"],["_pb3","_pb0"]],"dots":["_s1"],"txt":[{"at":[2.2,4.5],"t":"k"},{"at":[5.75,5.15],"t":"k₁"},{"at":[5.75,3.45],"t":"k₂"},{"at":[7.5,4.6],"t":"k₁"},{"at":[10.5,4.6],"t":"k₂"},{"at":[1.5,0.6],"t":"un resorte"},{"at":[5,0.6],"t":"serie"},{"at":[9,0.6],"t":"paralelo"}],"w":400}

> **Ejemplo:** con $k_1 = 200\ \text{N/m}$ y $k_2 = 300\ \text{N/m}$: en serie, $k_e = \dfrac{200 \cdot 300}{200 + 300} = 120\ \text{N/m}$; en paralelo, $k_e = 200 + 300 = 500\ \text{N/m}$.

> **Ojo:** en serie la constante equivalente es **menor** que la menor de las constantes (el conjunto es más blando); en paralelo es **mayor** (más duro).

> **Truco:** con $n$ resortes iguales de constante $k$: en serie, $k_e = \dfrac{k}{n}$; en paralelo, $k_e = n\,k$.

@teoria Diagrama de cuerpo libre (DCL)
El **DCL** es el dibujo del cuerpo **aislado** con todas las fuerzas que actúan **sobre él**. Es el primer paso de cualquier problema de estática:

1. Aísla el cuerpo: dibújalo solo, sin pisos, paredes ni cuerdas.
2. Dibuja el **peso**, vertical y hacia abajo.
3. Por cada **contacto** con otro cuerpo, agrega una fuerza: la **normal**, perpendicular a la superficie; la **tensión**, a lo largo de cada cuerda; la **fuerza elástica**, a lo largo de cada resorte.

@fig {"t":"geo","pts":{"_w0":[0,6],"_w1":[0,0],"_C":[1.5,2.5],"_S":[0.6,3.7],"_A":[0,4.5],"_C2":[7,2.5],"_W":[7,0.1],"_T":[5.2,4.9],"_N":[8.8,2.5]},"circ":[{"c":"_C","r":1.5,"fill":true},{"c":"_C","r":1.5},{"c":"_C2","r":1.5,"dash":true}],"seg":[["_w0","_w1","ground"],["_A","_S"],["_C2","_W","force","W"],["_C2","_T","force","T"],["_C2","_N","force","N"]],"dots":["_C2"],"txt":[{"at":[1.5,-0.7],"t":"situación"},{"at":[7,-0.7],"t":"DCL de la esfera"}],"w":380}

> **Ejemplo:** un bloque de $3\ \text{kg}$ cuelga en reposo de una cuerda. Su DCL tiene dos fuerzas: el peso $W = 30\ \text{N}$, hacia abajo, y la tensión $T$, hacia arriba. Como está en equilibrio, $T = 30\ \text{N}$.

> **Recuerda:** si una esfera o un cilindro se apoya en una superficie lisa, la normal es perpendicular a la superficie y **pasa por el centro**. En la figura, la pared empuja a la esfera horizontalmente.

> **Ojo:** en el DCL solo van las fuerzas que **otros cuerpos** ejercen sobre el cuerpo aislado. La fuerza que la esfera hace sobre la pared es su pareja de acción y reacción (igual y opuesta) y va en el DCL de la pared.

> **Truco:** si varios cuerpos están en equilibrio juntos, puedes tomarlos como **un solo cuerpo**: las fuerzas entre ellos se cancelan y quedan solo las externas.

@teoria Primera condición de equilibrio
Un cuerpo está en **equilibrio de traslación** si está en reposo o se mueve con MRU. Entonces la **fuerza resultante es cero**:

$$\sum \vec{F} = \vec{0} \quad\Longleftrightarrow\quad \sum F_x = 0 \quad\text{y}\quad \sum F_y = 0$$

En la práctica: lo que jala a la derecha iguala a lo que jala a la izquierda, y lo que va hacia arriba iguala a lo que va hacia abajo. Las fuerzas inclinadas se descomponen primero.

@fig {"t":"geo","pts":{"O":[0,0],"_F1":[3,0],"_F2":[-3,4],"_F3":[0,-4],"_x":[-3.4,0]},"seg":[["O","_x","dash"],["O","_F1","force","30 N"],["O","_F2","force","50 N"],["O","_F3","force","F₃"]],"ang":[{"v":"O","a":"_F2","b":"_x","t":"53°"}],"dots":["O"],"labpos":{"O":"SE"},"w":240}

> **Ejemplo:** sobre una argolla actúan $F_1 = 30\ \text{N}$ hacia la derecha y $F_2 = 50\ \text{N}$ hacia arriba y a la izquierda, a $53^\circ$ de la horizontal. Las componentes de $F_2$ son $50\cos 53^\circ = 30\ \text{N}$ (izquierda) y $50\operatorname{sen}53^\circ = 40\ \text{N}$ (arriba). En $x$ ya hay equilibrio ($30 = 30$); en $y$ falta una fuerza de $40\ \text{N}$ hacia abajo: $F_3 = 40\ \text{N}$.

> **Truco:** si sobre un cuerpo en equilibrio actúan solo **tres** fuerzas, al ponerlas una a continuación de otra forman un **triángulo cerrado** (triángulo de fuerzas). Con $30$, $40$ y $50$ es el triángulo 3-4-5.

@teoria Plano inclinado: descomponer el peso
En un plano inclinado conviene usar ejes **paralelo** y **perpendicular** al plano. El peso se descompone así:

- Paralela al plano, hacia abajo del plano: $W\operatorname{sen}\theta$.
- Perpendicular al plano, contra él: $W\cos\theta$.

Si el plano es liso y nada más empuja al bloque contra él, $N = W\cos\theta$. Para sostenerlo con una cuerda paralela al plano hace falta $T = W\operatorname{sen}\theta$.

@fig {"t":"geo","pts":{"_o":[0,0],"_top":[8,6],"_base":[8,0],"_q0":[2.715,2.046],"_q1":[4.153,3.129],"_q2":[3.431,4.087],"_q3":[1.993,3.004],"_c":[3.073,3.067],"_W":[3.073,0.067],"_par":[1.633,1.987],"_perp":[4.513,1.147],"_N":[1.633,4.987],"_h":[2,0]},"fill":[["_q0","_q1","_q2","_q3"]],"seg":[["_o","_top","ground"],["_top","_base"],["_o","_base"],["_q0","_q1"],["_q1","_q2"],["_q2","_q3"],["_q3","_q0"],["_c","_W","force","W"],["_c","_par","arrow"],["_c","_perp","arrow"],["_c","_N","force","N"],["_W","_par","dash"],["_W","_perp","dash"]],"ang":[{"v":"_o","a":"_h","b":"_top","t":"37°"},{"v":"_c","a":"_W","b":"_perp","t":"37°"}],"txt":[{"at":[0.333,2.187],"t":"W sen 37°"},{"at":[6.013,1.047],"t":"W cos 37°"}],"w":360}

> **Ejemplo:** un bloque de $100\ \text{N}$ en un plano liso de $37^\circ$: $W\operatorname{sen}37^\circ = 100 \cdot 0{,}6 = 60\ \text{N}$ y $W\cos 37^\circ = 100 \cdot 0{,}8 = 80\ \text{N}$. Una cuerda paralela al plano lo sostiene con $T = 60\ \text{N}$, y la normal vale $N = 80\ \text{N}$.

> **Ojo:** el ángulo entre el peso y la perpendicular al plano es igual a la inclinación $\theta$. Por eso la componente **paralela** lleva seno y la **perpendicular**, coseno.

> **Truco:** en un plano de $37^\circ$, el peso y sus componentes forman el triángulo 5-4-3: $W$, $0{,}8W$ (perpendicular) y $0{,}6W$ (paralela).

@teoria Teorema de Lami y triángulo de fuerzas
Si un cuerpo está en equilibrio bajo **tres fuerzas concurrentes**, cada fuerza es proporcional al seno del ángulo **opuesto**, es decir, del ángulo que forman las otras dos (**teorema de Lami**):

$$\frac{F_1}{\operatorname{sen}\alpha} = \frac{F_2}{\operatorname{sen}\beta} = \frac{F_3}{\operatorname{sen}\gamma}$$

@fig {"t":"geo","pts":{"_w0":[-4,4.6],"_w1":[-4,-3],"_k":[0,0],"_wa":[-4,0],"_c2":[3,4],"_ce0":[5,4],"_ce1":[1,4],"_h":[2,0],"_bl":[0,-1.4],"_b0":[-0.7,-2.6],"_b1":[0.7,-2.6],"_b2":[0.7,-1.4],"_b3":[-0.7,-1.4],"_t0":[10,2],"_t1":[10,-2],"_t2":[7,-2]},"fill":[["_b0","_b1","_b2","_b3"]],"seg":[["_w0","_w1","ground"],["_ce0","_ce1","ground"],["_wa","_k"],["_k","_c2"],["_k","_bl"],["_b0","_b1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b0"],["_k","_h","dash"],["_t0","_t1","force"],["_t1","_t2","force"],["_t2","_t0","force"]],"ang":[{"v":"_k","a":"_h","b":"_c2","t":"53°"},{"v":"_t1","a":"_t0","b":"_t2","right":true}],"txt":[{"at":[-2,0.45],"t":"T₁"},{"at":[1.1,2.4],"t":"T₂"},{"at":[0,-2],"t":"80 N"},{"at":[10.9,0],"t":"80"},{"at":[8.5,-2.6],"t":"60"},{"at":[8,0.6],"t":"100"}],"w":420}

> **Ejemplo:** un bloque de $80\ \text{N}$ cuelga de un nudo sostenido por una cuerda horizontal ($T_1$) y otra que forma $53^\circ$ con la horizontal ($T_2$). Los ángulos entre las fuerzas son: $T_1$ y $T_2$, $127^\circ$; $T_2$ y el peso, $143^\circ$; el peso y $T_1$, $90^\circ$. Por Lami, $\dfrac{T_1}{\operatorname{sen}143^\circ} = \dfrac{T_2}{\operatorname{sen}90^\circ} = \dfrac{80}{\operatorname{sen}127^\circ}$. Con $\operatorname{sen}127^\circ = 0{,}8$ y $\operatorname{sen}143^\circ = 0{,}6$: $T_2 = \dfrac{80}{0{,}8} = 100\ \text{N}$ y $T_1 = 0{,}6 \cdot 100 = 60\ \text{N}$.

> **Truco:** el **triángulo de fuerzas** lo resuelve sin Lami: el peso, $T_1$ y $T_2$ forman un triángulo rectángulo 3-4-5 con $W = 4k = 80$. Entonces $k = 20$, $T_1 = 3k = 60\ \text{N}$ y $T_2 = 5k = 100\ \text{N}$.

> **Recuerda:** $\operatorname{sen}(180^\circ - x) = \operatorname{sen}x$; por eso $\operatorname{sen}127^\circ = \operatorname{sen}53^\circ$ y $\operatorname{sen}143^\circ = \operatorname{sen}37^\circ$.

@teoria Poleas
Una **polea ideal** (sin peso ni rozamiento) solo cambia la dirección de la cuerda: la tensión es la misma a ambos lados.

- **Polea fija** (su eje no se mueve): para sostener un peso $W$ hay que jalar con $F = W$, pero en la dirección que más convenga.
- **Polea móvil** (sube y baja con la carga): la carga cuelga de **dos** tramos de cuerda. Si la polea pesa $P$: $2T = W + P$.

@fig {"t":"geo","pts":{"_ce0":[7.2,6],"_ce1":[2.2,6],"_fc":[5,5],"_fs":[5,6],"_mc":[3.8,2],"_a0":[3.2,6],"_a1":[3.2,2],"_b0":[4.4,2],"_b1":[4.4,5],"_c0":[5.6,5],"_c1":[5.6,2.8],"_F":[5.6,1.6],"_l0":[3.8,1.4],"_l1":[3.8,0.8],"_k0":[3.1,-0.4],"_k1":[4.5,-0.4],"_k2":[4.5,0.8],"_k3":[3.1,0.8]},"circ":[{"c":"_fc","r":0.6},{"c":"_mc","r":0.6}],"fill":[["_k0","_k1","_k2","_k3"]],"seg":[["_ce0","_ce1","ground"],["_fs","_fc"],["_a0","_a1"],["_b0","_b1"],["_c0","_c1"],["_c1","_F","force","F"],["_mc","_l1"],["_k0","_k1"],["_k1","_k2"],["_k2","_k3"],["_k3","_k0"]],"dots":["_fc","_mc"],"txt":[{"at":[2.75,4],"t":"T"},{"at":[4.85,3.6],"t":"T"},{"at":[3.8,0.2],"t":"W"},{"at":[6.6,5],"t":"fija"},{"at":[2.4,1.6],"t":"móvil"}],"w":260}

> **Ejemplo:** con una polea móvil de peso despreciable, una carga de $200\ \text{N}$ se sostiene con $T = \dfrac{200}{2} = 100\ \text{N}$. Si la polea pesa $20\ \text{N}$: $T = \dfrac{200 + 20}{2} = 110\ \text{N}$.

> **Truco:** haz el DCL de cada polea móvil y cuenta los tramos de cuerda que la sostienen. Con varias poleas móviles en cascada, cada una divide entre dos lo que cuelga de ella.

> **Ojo:** el peso de una polea móvil se suma a la carga que cuelga de ella; el de una polea fija no cambia la tensión de la cuerda.

@formulas
- Peso: $W = mg$; $\ $ ley de Hooke: $F = kx$ ($x$: deformación)
- Resortes en serie: $\dfrac{1}{k_e} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$ (dos: $\dfrac{k_1k_2}{k_1 + k_2}$); $\ $ en paralelo: $k_e = k_1 + k_2$
- Primera condición de equilibrio: $\sum F_x = 0$; $\ \sum F_y = 0$
- Plano inclinado liso: componentes del peso $W\operatorname{sen}\theta$ (paralela) y $W\cos\theta$ (perpendicular); $\ N = W\cos\theta$
- Lami: $\dfrac{F_1}{\operatorname{sen}\alpha} = \dfrac{F_2}{\operatorname{sen}\beta} = \dfrac{F_3}{\operatorname{sen}\gamma}$ (cada ángulo, opuesto a su fuerza)
- Polea móvil: $2T = W + P$; $\ $ polea fija ideal: la tensión no cambia

@errores
- Olvidar una fuerza en el DCL (casi siempre el peso o una normal) o agregar una que no existe, como la «fuerza del movimiento».
- Poner la normal siempre vertical: es perpendicular a la superficie de contacto.
- Cambiar seno por coseno en el plano inclinado: la componente paralela es $W\operatorname{sen}\theta$.
- Tomar como $x$ en la ley de Hooke la longitud del resorte en lugar de su deformación, o dejarla en centímetros.
- Sumar las constantes de resortes en serie: en serie se suman las **inversas**.
- Olvidar el peso de la polea móvil o dividir entre dos la tensión de una polea fija.
- En Lami, usar el ángulo **entre** la fuerza y otra en lugar del ángulo **opuesto** (el que forman las otras dos).

@ejemplo De la teoría al ejercicio: un nudo sostenido por dos cuerdas
@q
Una lámpara de $50\ \text{N}$ cuelga de un nudo del que salen dos cuerdas sujetas al techo: una forma $37^\circ$ con el techo y la otra, $53^\circ$. Calcula la tensión en cada cuerda.

@fig {"t":"geo","pts":{"_k":[0,0],"_A":[-6.4,4.8],"_B":[3.6,4.8],"_ce0":[4.8,4.8],"_ce1":[-7.6,4.8],"_l":[0,-1],"_b0":[-0.7,-2.2],"_b1":[0.7,-2.2],"_b2":[0.7,-1],"_b3":[-0.7,-1],"_a1":[-4.6,4.8],"_b1x":[2.4,4.8]},"fill":[["_b0","_b1","_b2","_b3"]],"seg":[["_ce0","_ce1","ground"],["_k","_A"],["_k","_B"],["_k","_l"],["_b0","_b1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b0"]],"ang":[{"v":"_A","a":"_k","b":"_a1","t":"37°"},{"v":"_B","a":"_b1x","b":"_k","t":"53°"},{"v":"_k","a":"_B","b":"_A","right":true}],"txt":[{"at":[0,-1.6],"t":"50 N"}],"w":340}
@idea
Tres fuerzas sobre el nudo con ángulos notables: tarjetas **Primera condición de equilibrio** y **Teorema de Lami y triángulo de fuerzas**. Como $37^\circ + 53^\circ = 90^\circ$, las dos cuerdas son perpendiculares.
@trad
DCL del nudo: el peso $W = 50\ \text{N}$ (abajo), $T_1$ por la cuerda de $37^\circ$ (arriba y a la izquierda) y $T_2$ por la de $53^\circ$ (arriba y a la derecha).

$\sum F_x = 0$: $T_1\cos 37^\circ = T_2\cos 53^\circ \Rightarrow 0{,}8\,T_1 = 0{,}6\,T_2 \Rightarrow T_2 = \dfrac{4}{3}T_1$.

$\sum F_y = 0$: $T_1\operatorname{sen}37^\circ + T_2\operatorname{sen}53^\circ = 50 \Rightarrow 0{,}6\,T_1 + 0{,}8 \cdot \dfrac{4}{3}T_1 = 50 \Rightarrow \dfrac{5}{3}T_1 = 50$.

$T_1 = 30\ \text{N}$ y $T_2 = \dfrac{4}{3} \cdot 30 = 40\ \text{N}$.

**Respuesta: $30\ \text{N}$ en la cuerda de $37^\circ$ y $40\ \text{N}$ en la de $53^\circ$.**
@fast
Las cuerdas son perpendiculares, así que el triángulo de fuerzas es rectángulo con hipotenusa $W = 50 = 5k$, $k = 10$. La cuerda más empinada ($53^\circ$) carga más: $4k = 40\ \text{N}$; la otra, $3k = 30\ \text{N}$.

@ejemplo De la teoría al ejercicio: un resorte en un plano inclinado
@q
Un bloque de $4\ \text{kg}$ está en reposo sobre un plano inclinado liso de $37^\circ$, sostenido por un resorte paralelo al plano de constante $k = 600\ \text{N/m}$. ¿Cuánto está estirado el resorte y cuánto vale la normal? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_o":[0,0],"_top":[8,6],"_base":[8,0],"_q0":[2.396,1.805],"_q1":[3.674,2.768],"_q2":[3.012,3.646],"_q3":[1.734,2.683],"_s0":[3.35,3.2],"_s1":[5.75,5],"_p0":[6.08,4.56],"_p1":[5.3,5.6],"_h":[2,0]},"fill":[["_q0","_q1","_q2","_q3"]],"seg":[["_o","_top","ground"],["_top","_base"],["_o","_base"],["_q0","_q1"],["_q1","_q2"],["_q2","_q3"],["_q3","_q0"],["_s0","_s1","spring"],["_p0","_p1","bold"]],"ang":[{"v":"_o","a":"_h","b":"_top","t":"37°"}],"txt":[{"at":[2.704,2.726],"t":"4 kg"}],"w":300}
@idea
Plano inclinado liso con una fuerza paralela al plano: tarjetas **Plano inclinado: descomponer el peso** y **Fuerza elástica: ley de Hooke y asociación de resortes**.
@trad
DCL del bloque: el peso $W = 40\ \text{N}$ (vertical), la normal $N$ (perpendicular al plano) y la fuerza del resorte $F$ (paralela al plano, hacia arriba del plano).

Eje paralelo: $F = W\operatorname{sen}37^\circ = 40 \cdot 0{,}6 = 24\ \text{N}$.

Ley de Hooke: $x = \dfrac{F}{k} = \dfrac{24\ \text{N}}{600\ \text{N/m}} = 0{,}04\ \text{m} = 4\ \text{cm}$.

Eje perpendicular: $N = W\cos 37^\circ = 40 \cdot 0{,}8 = 32\ \text{N}$.

**Respuesta: el resorte está estirado $4\ \text{cm}$ y la normal vale $32\ \text{N}$.**
@fast
Triángulo 5-4-3 con $W = 40 = 5 \cdot 8$: componentes $4 \cdot 8 = 32\ \text{N}$ (perpendicular) y $3 \cdot 8 = 24\ \text{N}$ (paralela). Luego $x = \dfrac{24}{600}\ \text{m} = 4\ \text{cm}$.

@ejemplo De la teoría al ejercicio: esfera apoyada en una pared
@q
Una esfera de $60\ \text{N}$ cuelga de una cuerda atada a una pared vertical lisa, en la que se apoya. Si la cuerda forma $37^\circ$ con la pared, calcula la tensión de la cuerda y la reacción de la pared.

@fig {"t":"geo","pts":{"_w0":[0,6],"_w1":[0,0],"_C":[1.5,2.5],"_S":[0.6,3.7],"_A":[0,4.5],"_d":[0,3]},"circ":[{"c":"_C","r":1.5,"fill":true},{"c":"_C","r":1.5}],"seg":[["_w0","_w1","ground"],["_A","_S"]],"ang":[{"v":"_A","a":"_d","b":"_S","t":"37°"}],"dots":["_C"],"w":160}
@idea
Tres fuerzas sobre la esfera (peso, tensión y normal de la pared): tarjetas **Diagrama de cuerpo libre (DCL)** y **Primera condición de equilibrio**. La normal de una pared lisa vertical es horizontal y pasa por el centro.
@trad
DCL de la esfera: el peso $W = 60\ \text{N}$ (abajo), la normal $N$ (horizontal, alejándose de la pared) y la tensión $T$ (a lo largo de la cuerda, a $37^\circ$ de la vertical).

$\sum F_y = 0$: $T\cos 37^\circ = 60 \Rightarrow T = \dfrac{60}{0{,}8} = 75\ \text{N}$.

$\sum F_x = 0$: $N = T\operatorname{sen}37^\circ = 75 \cdot 0{,}6 = 45\ \text{N}$.

**Respuesta: $T = 75\ \text{N}$ y la pared reacciona con $45\ \text{N}$.**
@fast
Triángulo de fuerzas 3-4-5: el peso es el cateto junto al ángulo de $37^\circ$, $4k = 60$, $k = 15$. Entonces $N = 3k = 45\ \text{N}$ y $T = 5k = 75\ \text{N}$.

@ejercicio
id: f1-estatica-e01
nivel: 1
diag: si
@q
Un bloque de $2\ \text{kg}$ cuelga en reposo de un resorte de constante $k = 400\ \text{N/m}$. ¿Cuánto se estira el resorte? ($g = 10\ \text{m/s}^2$)
@opts
A) $0{,}5\ \text{cm}$
B) $20\ \text{cm}$
C) $5\ \text{cm}$
D) $2\ \text{cm}$
E) $50\ \text{cm}$
@ans C
@idea
Tarjeta **Fuerza elástica: ley de Hooke y asociación de resortes**: en el equilibrio, la fuerza del resorte iguala al peso del bloque.
@pista
Primero calcula el peso en newtons.
@trad
DCL del bloque: el peso $W = 2 \cdot 10 = 20\ \text{N}$ (abajo) y la fuerza del resorte $kx$ (arriba).

Equilibrio: $kx = W \Rightarrow 400x = 20 \Rightarrow x = 0{,}05\ \text{m} = 5\ \text{cm}$.

**Respuesta: $5\ \text{cm}$ (C).** Si usas la masa en lugar del peso sale $0{,}5\ \text{cm}$ (A); si conviertes mal $0{,}05\ \text{m}$, $50\ \text{cm}$ (E).
@fast
$x = \dfrac{mg}{k} = \dfrac{20}{400} = \dfrac{1}{20}\ \text{m} = 5\ \text{cm}$.

@ejercicio
id: f1-estatica-e02
nivel: 1
@q
Sobre una mesa horizontal descansa un bloque de $6\ \text{kg}$ y, encima de él, otro de $4\ \text{kg}$. ¿Qué fuerza normal ejerce la mesa sobre el bloque de $6\ \text{kg}$? ($g = 10\ \text{m/s}^2$)
@opts
A) $100\ \text{N}$
B) $60\ \text{N}$
C) $40\ \text{N}$
D) $20\ \text{N}$
E) $10\ \text{N}$
@ans A
@idea
Tarjeta **Diagrama de cuerpo libre (DCL)**: el bloque de abajo, además de su peso, recibe el empuje hacia abajo del bloque de arriba. También sirve tomar los dos bloques como un solo cuerpo.
@trad
DCL del bloque de arriba: su peso, $40\ \text{N}$, y la normal del bloque de abajo, que por equilibrio también vale $40\ \text{N}$.

DCL del bloque de abajo: su peso, $60\ \text{N}$ (abajo); el empuje del bloque de arriba, $40\ \text{N}$ (abajo, reacción de la normal anterior); y la normal de la mesa, $N$ (arriba).

$\sum F_y = 0$: $N = 60 + 40 = 100\ \text{N}$.

**Respuesta: $100\ \text{N}$ (A).** Responder $60\ \text{N}$ (B) es olvidar al bloque de arriba.
@fast
Los dos bloques juntos son un cuerpo de $10\ \text{kg}$ que solo toca la mesa: $N = 10 \cdot 10 = 100\ \text{N}$.

@ejercicio
id: f1-estatica-e03
nivel: 2
diag: si
@q
Un bloque de $5\ \text{kg}$ está en reposo sobre un plano inclinado liso de $37^\circ$, sujeto por una cuerda paralela al plano. ¿Cuál es la tensión de la cuerda? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_o":[0,0],"_top":[8,6],"_base":[8,0],"_q0":[2.396,1.805],"_q1":[3.674,2.768],"_q2":[3.012,3.646],"_q3":[1.734,2.683],"_s0":[3.35,3.2],"_s1":[5.75,5],"_p0":[6.08,4.56],"_p1":[5.3,5.6],"_h":[2,0]},"fill":[["_q0","_q1","_q2","_q3"]],"seg":[["_o","_top","ground"],["_top","_base"],["_o","_base"],["_q0","_q1"],["_q1","_q2"],["_q2","_q3"],["_q3","_q0"],["_s0","_s1"],["_p0","_p1","bold"]],"ang":[{"v":"_o","a":"_h","b":"_top","t":"37°"}],"txt":[{"at":[2.704,2.726],"t":"5 kg"}],"w":300}
@opts
A) $40\ \text{N}$
B) $50\ \text{N}$
C) $37{,}5\ \text{N}$
D) $30\ \text{N}$
E) $62{,}5\ \text{N}$
@ans D
@idea
Tarjeta **Plano inclinado: descomponer el peso**: la cuerda es paralela al plano, así que equilibra solo a la componente paralela del peso, $W\operatorname{sen}\theta$.
@pista
¿Qué componente del peso «jala» al bloque hacia abajo del plano?
@trad
DCL del bloque: el peso $W = 50\ \text{N}$, la normal $N$ (perpendicular al plano) y la tensión $T$ (paralela al plano, hacia arriba).

Eje paralelo al plano: $T = W\operatorname{sen}37^\circ = 50 \cdot 0{,}6 = 30\ \text{N}$.

**Respuesta: $30\ \text{N}$ (D).** Con coseno sale $40\ \text{N}$ (A), que es la normal.
@fast
Triángulo 5-4-3 con $W = 50$: la componente paralela es la menor, $3 \cdot 10 = 30\ \text{N}$.

@ejercicio
id: f1-estatica-e04
nivel: 2
@q
Una carga de $120\ \text{N}$ cuelga de una polea móvil que pesa $20\ \text{N}$. Un extremo de la cuerda está fijo al techo y del otro se jala verticalmente hacia arriba con una fuerza $F$. ¿Cuánto vale $F$ si el sistema está en equilibrio?

@fig {"t":"geo","pts":{"_ce0":[2.7,6],"_ce1":[0.6,6],"_mc":[2.6,2.4],"_a0":[2,6],"_a1":[2,2.4],"_b0":[3.2,2.4],"_b1":[3.2,4.0],"_F":[3.2,5.2],"_l1":[2.6,1.2],"_k0":[1.9,0],"_k1":[3.3,0],"_k2":[3.3,1.2],"_k3":[1.9,1.2]},"circ":[{"c":"_mc","r":0.6}],"fill":[["_k0","_k1","_k2","_k3"]],"seg":[["_ce0","_ce1","ground"],["_a0","_a1"],["_b0","_b1"],["_b1","_F","force","F"],["_mc","_l1"],["_k0","_k1"],["_k1","_k2"],["_k2","_k3"],["_k3","_k0"]],"dots":["_mc"],"txt":[{"at":[2.6,0.6],"t":"120 N"},{"at":[4.3,2.4],"t":"20 N"}],"w":200}
@opts
A) $60\ \text{N}$
B) $70\ \text{N}$
C) $50\ \text{N}$
D) $140\ \text{N}$
E) $120\ \text{N}$
@ans B
@idea
Tarjeta **Poleas**: la polea móvil cuelga de dos tramos de cuerda con la misma tensión $F$, y sostiene la carga **y su propio peso**: $2F = W + P$.
@trad
DCL de la polea móvil (con la carga): hacia arriba, dos tramos de cuerda con tensión $F$ cada uno; hacia abajo, $120\ \text{N} + 20\ \text{N}$.

$\sum F_y = 0$: $2F = 120 + 20 = 140 \Rightarrow F = 70\ \text{N}$.

**Respuesta: $70\ \text{N}$ (B).** Si olvidas el peso de la polea sale $60\ \text{N}$ (A); si no divides entre dos, $140\ \text{N}$ (D).
@fast
La polea móvil reparte entre dos tramos todo lo que cuelga de ella: $\dfrac{120 + 20}{2} = 70\ \text{N}$.

@ejercicio
id: f1-estatica-e05
nivel: 2
@q
Un letrero de $60\ \text{N}$ cuelga de un nudo del que salen dos cuerdas sujetas al techo; cada cuerda forma $37^\circ$ con el techo. ¿Cuál es la tensión en cada cuerda?

@fig {"t":"geo","pts":{"_k":[0,0],"_A":[-4,3],"_B":[4,3],"_ce0":[5.4,3],"_ce1":[-5.4,3],"_l":[0,-1],"_b0":[-0.8,-2.2],"_b1":[0.8,-2.2],"_b2":[0.8,-1],"_b3":[-0.8,-1],"_a1":[-2.4,3],"_b1x":[2.4,3]},"fill":[["_b0","_b1","_b2","_b3"]],"seg":[["_ce0","_ce1","ground"],["_k","_A"],["_k","_B"],["_k","_l"],["_b0","_b1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b0"]],"ang":[{"v":"_A","a":"_k","b":"_a1","t":"37°"},{"v":"_B","a":"_b1x","b":"_k","t":"37°"}],"txt":[{"at":[0,-1.6],"t":"60 N"}],"w":300}
@opts
A) $30\ \text{N}$
B) $37{,}5\ \text{N}$
C) $60\ \text{N}$
D) $100\ \text{N}$
E) $50\ \text{N}$
@ans E
@idea
Tarjeta **Primera condición de equilibrio**: por simetría las dos tensiones son iguales y sus componentes **verticales** sostienen el peso.
@pista
Cada cuerda forma $37^\circ$ con la horizontal: su componente vertical es $T\operatorname{sen}37^\circ$.
@trad
DCL del nudo: el peso $60\ \text{N}$ (abajo) y dos tensiones $T$ iguales, cada una a $37^\circ$ sobre la horizontal.

$\sum F_x = 0$: las componentes horizontales $T\cos 37^\circ$ se anulan entre sí.

$\sum F_y = 0$: $2T\operatorname{sen}37^\circ = 60 \Rightarrow 2T \cdot 0{,}6 = 60 \Rightarrow T = 50\ \text{N}$.

**Respuesta: $50\ \text{N}$ (E).** Repartir el peso en partes iguales ($30\ \text{N}$, A) solo valdría con cuerdas verticales; con coseno sale $37{,}5\ \text{N}$ (B).
@fast
Cada cuerda sostiene $30\ \text{N}$ en vertical, que es el cateto $3k$ de su triángulo 3-4-5: $k = 10$ y $T = 5k = 50\ \text{N}$.

@ejercicio
id: f1-estatica-e06
nivel: 2
@q
Dos resortes de constantes $200\ \text{N/m}$ y $600\ \text{N/m}$ se unen uno a continuación del otro y del extremo libre se cuelga un bloque de $6\ \text{kg}$. ¿Cuánto se estira el conjunto? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_c0":[3,6],"_c1":[-1,6],"_s0":[1,6],"_s1":[1,4],"_s2":[1,2],"_b0":[0.3,0.6],"_b1":[1.7,0.6],"_b2":[1.7,2],"_b3":[0.3,2]},"fill":[["_b0","_b1","_b2","_b3"]],"seg":[["_c0","_c1","ground"],["_s0","_s1","spring"],["_s1","_s2","spring"],["_b0","_b1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b0"]],"dots":["_s1"],"txt":[{"at":[2.5,5],"t":"200 N/m"},{"at":[2.5,3],"t":"600 N/m"},{"at":[1,1.3],"t":"6 kg"}],"w":170}
@opts
A) $40\ \text{cm}$
B) $7{,}5\ \text{cm}$
C) $30\ \text{cm}$
D) $10\ \text{cm}$
E) $15\ \text{cm}$
@ans A
@idea
«Uno a continuación del otro» es una asociación en **serie**: tarjeta **Fuerza elástica: ley de Hooke y asociación de resortes**. Los dos resortes soportan la misma fuerza (el peso) y sus deformaciones se suman.
@pista
Halla la constante equivalente en serie, o el estiramiento de cada resorte por separado.
@trad
Esquema: los dos resortes en serie soportan la misma fuerza, $F = 60\ \text{N}$.

Constante equivalente: $k_e = \dfrac{200 \cdot 600}{200 + 600} = \dfrac{120\,000}{800} = 150\ \text{N/m}$.

Estiramiento total: $x = \dfrac{F}{k_e} = \dfrac{60}{150} = 0{,}4\ \text{m} = 40\ \text{cm}$.

**Respuesta: $40\ \text{cm}$ (A).** Si los tomas en paralelo ($800\ \text{N/m}$) sale $7{,}5\ \text{cm}$ (B); $30\ \text{cm}$ (C) y $10\ \text{cm}$ (D) son los estiramientos de cada resorte por separado.
@fast
Cada resorte soporta los $60\ \text{N}$: el primero se estira $\dfrac{60}{200} = 0{,}3\ \text{m}$ y el segundo, $\dfrac{60}{600} = 0{,}1\ \text{m}$. En total, $0{,}4\ \text{m} = 40\ \text{cm}$.

@ejercicio
id: f1-estatica-e07
nivel: 3
@q
Un bloque de $10\ \text{kg}$ se mantiene en reposo sobre un plano inclinado liso de $37^\circ$ mediante una fuerza horizontal $F$. ¿Cuánto vale $F$? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_o":[0,0],"_top":[8,6],"_base":[8,0],"_q0":[3.195,2.407],"_q1":[4.632,3.491],"_q2":[3.91,4.449],"_q3":[2.473,3.365],"_f0":[-0.048,3.428],"_f1":[2.402,3.428],"_h":[2,0]},"fill":[["_q0","_q1","_q2","_q3"]],"seg":[["_o","_top","ground"],["_top","_base"],["_o","_base"],["_q0","_q1"],["_q1","_q2"],["_q2","_q3"],["_q3","_q0"],["_f0","_f1","force"]],"ang":[{"v":"_o","a":"_h","b":"_top","t":"37°"}],"txt":[{"at":[3.552,3.428],"t":"10 kg"},{"at":[1.152,3.978],"t":"F"}],"w":300}
@opts
A) $60\ \text{N}$
B) $\dfrac{400}{3}\ \text{N}$
C) $75\ \text{N}$
D) $125\ \text{N}$
E) $80\ \text{N}$
@ans C
@idea
Tarjeta **Plano inclinado: descomponer el peso**, pero ahora la fuerza $F$ **no** es paralela al plano: también hay que descomponerla. Con tres fuerzas, el triángulo de fuerzas (tarjeta **Teorema de Lami y triángulo de fuerzas**) lo resuelve rápido.
@pista
Descompón el peso y la fuerza $F$ en las direcciones paralela y perpendicular al plano.
@trad
DCL del bloque: el peso $W = 100\ \text{N}$ (vertical), la normal $N$ (perpendicular al plano) y $F$ (horizontal, hacia el plano).

Eje paralelo al plano: $F\cos 37^\circ = W\operatorname{sen}37^\circ \Rightarrow 0{,}8F = 60 \Rightarrow F = 75\ \text{N}$.

Comprobación en el eje perpendicular: $N = W\cos 37^\circ + F\operatorname{sen}37^\circ = 80 + 45 = 125\ \text{N}$.

**Respuesta: $75\ \text{N}$ (C).** $60\ \text{N}$ (A) sería la fuerza si fuera paralela al plano; $125\ \text{N}$ (D) es la normal.
@fast
Triángulo de fuerzas: el peso (vertical) y $F$ (horizontal) son los catetos y $N$ (a $37^\circ$ de la vertical) es la hipotenusa. Entonces $F = W\tan 37^\circ = 100 \cdot \dfrac{3}{4} = 75\ \text{N}$.

@ejercicio
id: f1-estatica-e08
nivel: 3
@q
Por dos poleas fijas ideales, ubicadas a la misma altura, pasa una cuerda que lleva en sus extremos dos bloques de $30\ \text{N}$ y $40\ \text{N}$. Entre las poleas, de un nudo de la cuerda cuelga un bloque de $50\ \text{N}$. En el equilibrio, ¿qué ángulo $\theta$ forman entre sí los dos tramos de cuerda que salen del nudo?

@fig {"t":"geo","pts":{"_ce0":[11.5,7.4],"_ce1":[-1.5,7.4],"_p1":[0,6],"_p2":[10,6],"_s1":[0,7.4],"_s2":[10,7.4],"_k":[6.4,1.2],"_q1":[-0.4,6.3],"_q2":[10.4,6.3],"_h1":[-0.5,6],"_h1b":[-0.5,3.6],"_h2":[10.5,6],"_h2b":[10.5,3.2],"_a0":[-1.3,2.4],"_a1":[0.3,2.4],"_a2":[0.3,3.6],"_a3":[-1.3,3.6],"_c0":[9.7,2],"_c1":[11.3,2],"_c2":[11.3,3.2],"_c3":[9.7,3.2],"_kl":[6.4,0],"_m0":[5.6,-1.2],"_m1":[7.2,-1.2],"_m2":[7.2,0],"_m3":[5.6,0],"_u1":[0.4,5.7],"_u2":[9.7,5.6]},"circ":[{"c":"_p1","r":0.5},{"c":"_p2","r":0.5}],"fill":[["_a0","_a1","_a2","_a3"],["_c0","_c1","_c2","_c3"],["_m0","_m1","_m2","_m3"]],"seg":[["_ce0","_ce1","ground"],["_s1","_p1"],["_s2","_p2"],["_k","_u1"],["_k","_u2"],["_h1","_h1b"],["_h2","_h2b"],["_k","_kl"],["_a0","_a1"],["_a1","_a2"],["_a2","_a3"],["_a3","_a0"],["_c0","_c1"],["_c1","_c2"],["_c2","_c3"],["_c3","_c0"],["_m0","_m1"],["_m1","_m2"],["_m2","_m3"],["_m3","_m0"]],"ang":[{"v":"_k","a":"_u2","b":"_u1","t":"θ"}],"dots":["_p1","_p2"],"txt":[{"at":[-0.5,3],"t":"30 N"},{"at":[10.5,2.6],"t":"40 N"},{"at":[6.4,-0.6],"t":"50 N"}],"w":360}
@opts
A) $74^\circ$
B) $106^\circ$
C) $120^\circ$
D) $90^\circ$
E) $127^\circ$
@ans D
@idea
Tarjeta **Teorema de Lami y triángulo de fuerzas**. Las poleas ideales transmiten las tensiones: el nudo está en equilibrio bajo tres fuerzas de $30$, $40$ y $50\ \text{N}$, que forman el triángulo 3-4-5.
@pista
¿Qué tensión tiene cada tramo de cuerda que sale del nudo? Compara $30^2 + 40^2$ con $50^2$.
@trad
DCL del nudo: hacia la polea izquierda, $T_1 = 30\ \text{N}$ (la polea ideal transmite el peso del bloque); hacia la derecha, $T_2 = 40\ \text{N}$; hacia abajo, $50\ \text{N}$.

Triángulo de fuerzas: sus lados miden $30$, $40$ y $50$, y $30^2 + 40^2 = 900 + 1\,600 = 2\,500 = 50^2$: es rectángulo, con el ángulo recto entre los lados $T_1$ y $T_2$.

Por Lami: $\dfrac{50}{\operatorname{sen}\theta} = \dfrac{30}{\operatorname{sen}\alpha} = \dfrac{40}{\operatorname{sen}\beta}$, y el triángulo rectángulo da $\operatorname{sen}\theta = 1$: las dos cuerdas son perpendiculares.

Comprobación: la cuerda de $30\ \text{N}$ forma $53^\circ$ con la vertical y la de $40\ \text{N}$, $37^\circ$. En horizontal: $30\operatorname{sen}53^\circ = 24 = 40\operatorname{sen}37^\circ$; en vertical: $30\cos 53^\circ + 40\cos 37^\circ = 18 + 32 = 50$.

**Respuesta: $90^\circ$ (D).**
@fast
$30$, $40$ y $50$ son la terna 3-4-5: el triángulo de fuerzas es rectángulo y las dos tensiones son perpendiculares. $\theta = 90^\circ$.
