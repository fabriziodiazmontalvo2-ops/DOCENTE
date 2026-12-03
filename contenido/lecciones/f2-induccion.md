@leccion f2-induccion
titulo: Inducción electromagnética
resumen: Aprenderás a calcular el flujo magnético y la fem inducida con las leyes de Faraday y de Lenz (espiras, bobinas y barras en movimiento), y cómo funcionan el generador de corriente alterna y el transformador, temas que la UNCP pregunta casi todos los años.
prerrequisitos: f2-magnetismo, f2-corriente, f2-circuitos, f1-circular

@examen
Es de los temas de Física II que más se repiten en la UNCP. Los modelos frecuentes son:

- **Barra conductora sobre rieles.** Una barra de longitud $L$ se desliza con rapidez $v$ dentro de un campo $B$: piden la fem ($\varepsilon = BLv$), la corriente o la potencia que se disipa en la resistencia ($P = \varepsilon^2/R$). Cuidado con los militeslas y los centímetros.
- **Gráfica flujo–tiempo.** La fem es la pendiente de la gráfica $\Phi$–$t$; a veces la pendiente se da con un ángulo notable y el tiempo viene en milisegundos.
- **Espira que gira o campo que cambia.** Fem media $\varepsilon = N\dfrac{|\Delta\Phi|}{\Delta t}$, incluso con el campo dado como vector ($\vec{B} = B_x\hat{i} + B_y\hat{j}$): solo cuenta la componente perpendicular a la espira.
- **Flujo y su unidad.** Calcular $\Phi = BA\cos\theta$, despejar el área o reconocer que el weber es la unidad de flujo.
- **Transformador y generador.** Razón de espiras y voltajes, corrientes del primario y del secundario, fem máxima de una bobina que gira.
- **Ley de Lenz** en proposiciones V/F: sentido de la corriente inducida al acercar o alejar un imán.

La pregunta clave siempre es la misma: **¿qué está cambiando el flujo?** ($B$, el área o el ángulo).

@teoria Flujo magnético
El **flujo magnético** $\Phi$ mide cuántas líneas de campo atraviesan una superficie. Para una espira plana de área $A$ en un campo uniforme $B$:

$$\Phi = B\,A\cos\theta$$

donde $\theta$ es el ángulo entre $\vec{B}$ y la **normal** (la recta perpendicular a la espira). Su unidad es el **weber**: $1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2$.

@fig {"t":"geo","pts":{"O":[0,0],"_s1":[0,-1.8],"_s2":[0,1.8],"_n":[2,0],"_b1":[-1.6,-2.4],"_b2":[1.6,0],"_b3":[-1.6,-1.2],"_b4":[1.6,1.2],"_b5":[-1.6,0],"_b6":[1.6,2.4]},"seg":[["_s1","_s2","bold"],["O","_n","force","n"],["_b1","_b2","arrow"],["_b3","_b4","arrow"],["_b5","_b6","arrow"]],"ang":[{"v":"O","a":"_n","b":"_b4","t":"θ"}],"txt":[{"at":[1.95,2.55],"t":"B"},{"at":[-0.75,1.75],"t":"A"}],"nolab":true,"w":230,"cap":"Espira vista de canto: θ es el ángulo entre B y la normal n"}

- Si $\vec{B}$ es perpendicular a la espira ($\theta = 0^\circ$), el flujo es máximo: $\Phi = BA$.
- Si $\vec{B}$ es paralelo al plano de la espira ($\theta = 90^\circ$), no la atraviesa: $\Phi = 0$.

> **Ejemplo:** una espira de $0{,}2\ \text{m}^2$ está en un campo de $0{,}5\ \text{T}$ que forma $60^\circ$ con su normal: $\Phi = (0{,}5)(0{,}2)\cos 60^\circ = 0{,}05\ \text{Wb}$.

> **Ojo:** si el problema da el ángulo $\alpha$ que forma $\vec{B}$ con el **plano** de la espira, usa el seno: $\Phi = BA\operatorname{sen}\alpha$.

**Campo dado como vector.** Si $\vec{B} = B_x\hat{i} + B_y\hat{j} + B_z\hat{k}$ y la espira está en el plano $xy$, su normal es el eje $z$ y solo la componente $B_z$ la atraviesa: $\Phi = B_z A$.

> **Ejemplo:** con $\vec{B} = (2\hat{i} + 3\hat{k})\ \text{T}$ y una espira cuadrada de $0{,}5\ \text{m}$ de lado en el plano $xy$: $\Phi = (3)(0{,}25) = 0{,}75\ \text{Wb}$. La componente $2\hat{i}$ es paralela a la espira y no aporta.

@teoria Ley de Faraday
Faraday descubrió que **cuando cambia el flujo a través de un circuito, se induce una fuerza electromotriz (fem)** y aparece una corriente. No importa cómo cambie el flujo: variando $B$, el área $A$ o el ángulo $\theta$ (girando la espira).

Para una bobina de $N$ espiras, la fem media es:

$$\varepsilon = N\,\frac{|\Delta\Phi|}{\Delta t} \qquad\text{y la corriente es}\qquad I = \frac{\varepsilon}{R}$$

> **Ejemplo:** el flujo en cada espira de una bobina de $200$ espiras pasa de $0{,}02\ \text{Wb}$ a $0{,}05\ \text{Wb}$ en $0{,}1\ \text{s}$: $\varepsilon = 200 \cdot \dfrac{0{,}03}{0{,}1} = 60\ \text{V}$. Si la bobina tiene $20\ \Omega$, $I = \dfrac{60}{20} = 3\ \text{A}$.

**Gráfica $\Phi$–$t$.** La fem (por cada espira) es la **pendiente** de la gráfica. Un tramo horizontal, aunque el flujo sea grande, no induce nada.

@fig {"t":"geo","pts":{"_o":[0,0],"_xb":[6.4,0],"_yb":[0,4],"_p1":[2,3],"_p2":[4,3],"_p3":[5,0],"_q1":[2,0],"_q2":[4,0],"_q0":[0,3]},"seg":[["_o","_xb","arrow"],["_o","_yb","arrow"],["_o","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p1","_q1","dash"],["_p2","_q2","dash"],["_q0","_p1","dash"]],"txt":[{"at":[2,-0.45],"t":"0,2"},{"at":[4,-0.45],"t":"0,4"},{"at":[5,-0.45],"t":"0,5"},{"at":[-0.3,-0.35],"t":"0"},{"at":[-0.65,3],"t":"0,06"},{"at":[6.3,-0.5],"t":"t (s)"},{"at":[0.85,4.05],"t":"Φ (Wb)"}],"w":300,"cap":"La fem es la pendiente de la gráfica Φ–t: 0,3 V; luego 0; luego 0,6 V"}

En la gráfica: de $0$ a $0{,}2\ \text{s}$, $\varepsilon = \dfrac{0{,}06}{0{,}2} = 0{,}3\ \text{V}$; de $0{,}2$ a $0{,}4\ \text{s}$, $\varepsilon = 0$; de $0{,}4$ a $0{,}5\ \text{s}$, $\varepsilon = \dfrac{0{,}06}{0{,}1} = 0{,}6\ \text{V}$.

> **Ojo:** si el eje del tiempo está en milisegundos, pasa a segundos antes de dividir: una pendiente de $1\ \text{Wb/ms}$ equivale a $1\,000\ \text{V}$.

> **Recuerda:** lo que induce la fem es el **cambio** de flujo, no el flujo. Un imán quieto junto a una espira no produce corriente.

@teoria Ley de Lenz
La **ley de Lenz** da el sentido de la corriente inducida: **se opone a la causa que la produce**. La corriente inducida crea su propio campo, que trata de mantener el flujo como estaba:

- si el flujo **aumenta**, el campo inducido apunta **en contra** del campo externo;
- si el flujo **disminuye**, el campo inducido apunta **en el mismo sentido** que el externo.

Después, con la regla de la mano derecha (como en una espira), el campo inducido te da el sentido de la corriente.

@fig {"t":"geo","pts":{"O":[0,0],"_a1":[0.25,1.6],"_a2":[-0.25,1.6],"_a3":[-0.25,-1.6],"_a4":[0.25,-1.6]},"circ":[{"c":"O","r":1.6},{"c":"O","r":0.17}],"dots":["O"],"seg":[["_a1","_a2","arrow"],["_a3","_a4","arrow"]],"txt":[{"at":[-2.8,-2.8],"t":"×"},{"at":[-2.8,-2],"t":"×"},{"at":[-2.8,-1.2],"t":"×"},{"at":[-2.8,-0.4],"t":"×"},{"at":[-2.8,0.4],"t":"×"},{"at":[-2.8,1.2],"t":"×"},{"at":[-2.8,2],"t":"×"},{"at":[-2.8,2.8],"t":"×"},{"at":[-2,-2.8],"t":"×"},{"at":[-2,-2],"t":"×"},{"at":[-2,-1.2],"t":"×"},{"at":[-2,-0.4],"t":"×"},{"at":[-2,0.4],"t":"×"},{"at":[-2,1.2],"t":"×"},{"at":[-2,2],"t":"×"},{"at":[-1.2,-2.8],"t":"×"},{"at":[-1.2,-2],"t":"×"},{"at":[-1.2,-0.4],"t":"×"},{"at":[-1.2,0.4],"t":"×"},{"at":[-1.2,2],"t":"×"},{"at":[-0.4,-2.8],"t":"×"},{"at":[-0.4,-2],"t":"×"},{"at":[-0.4,-1.2],"t":"×"},{"at":[-0.4,1.2],"t":"×"},{"at":[-0.4,2.8],"t":"×"},{"at":[0.4,-2.8],"t":"×"},{"at":[0.4,-2],"t":"×"},{"at":[0.4,-1.2],"t":"×"},{"at":[0.4,1.2],"t":"×"},{"at":[0.4,2.8],"t":"×"},{"at":[1.2,-2.8],"t":"×"},{"at":[1.2,-2],"t":"×"},{"at":[1.2,0.4],"t":"×"},{"at":[1.2,2],"t":"×"},{"at":[1.2,2.8],"t":"×"},{"at":[2,-2.8],"t":"×"},{"at":[2,-2],"t":"×"},{"at":[2,-1.2],"t":"×"},{"at":[2,-0.4],"t":"×"},{"at":[2,0.4],"t":"×"},{"at":[2,1.2],"t":"×"},{"at":[2,2],"t":"×"},{"at":[2,2.8],"t":"×"},{"at":[2.8,-2.8],"t":"×"},{"at":[2.8,-2],"t":"×"},{"at":[2.8,-1.2],"t":"×"},{"at":[2.8,-0.4],"t":"×"},{"at":[2.8,0.4],"t":"×"},{"at":[2.8,1.2],"t":"×"},{"at":[2.8,2],"t":"×"},{"at":[2.8,2.8],"t":"×"},{"at":[0,1.98],"t":"I"},{"at":[0.62,-0.32],"t":"B ind"},{"at":[-2.1,3.25],"t":"B aumenta"}],"nolab":true,"w":260,"cap":"El campo que entra (×) aumenta: la corriente inducida es antihoraria y su campo sale (⊙), oponiéndose al aumento"}

> **Ejemplo:** dentro de una espira aumenta un campo que entra al papel. El campo inducido debe salir del papel, así que la corriente inducida es antihoraria. Si ese campo disminuyera, la corriente sería horaria.

**Imán y espira.** Si acercas el polo N de un imán a una espira, en la cara que mira al imán se induce un polo N y la espira **repele** al imán. Si lo alejas, se induce un polo S y lo **atrae**. La espira siempre frena el movimiento.

> **Recuerda:** la ley de Lenz es la conservación de la energía. Si la corriente inducida ayudara al cambio, obtendrías energía de la nada.

@teoria Fem inducida en una barra que se desliza
Una barra conductora de longitud $L$ que se mueve con velocidad $v$ perpendicular a un campo $B$ (y perpendicular a la propia barra) tiene una fem entre sus extremos:

$$\varepsilon = B\,L\,v$$

Sale de Faraday: en cada segundo, el área del circuito cambia en $Lv$, y el flujo, en $BLv$.

@fig {"t":"geo","pts":{"_r1":[0,0],"_r2":[6,0],"_r3":[0,2],"_r4":[6,2],"_b1":[4,-0.3],"_b2":[4,2.3],"_v1":[4,0.6],"_v2":[5.3,0.6],"_f1":[4,1.4],"_f2":[2.9,1.4],"_i1":[2.6,2],"_i2":[1.4,2],"_l0":[6.6,1],"_l1":[6.6,0],"_l2":[6.6,2]},"el":[["_r1","_r3","R","R"]],"seg":[["_r1","_r2"],["_r3","_r4"],["_b1","_b2","bold"],["_v1","_v2","force","v"],["_f1","_f2","force","F"],["_i1","_i2","arrow"],["_l0","_l1","arrow"],["_l0","_l2","arrow"]],"txt":[{"at":[0.8,-0.6],"t":"×"},{"at":[0.8,2.6],"t":"×"},{"at":[1.6,-0.6],"t":"×"},{"at":[1.6,1],"t":"×"},{"at":[2.4,-0.6],"t":"×"},{"at":[2.4,1],"t":"×"},{"at":[2.4,2.6],"t":"×"},{"at":[3.2,-0.6],"t":"×"},{"at":[3.2,1],"t":"×"},{"at":[3.2,2.6],"t":"×"},{"at":[4,-0.6],"t":"×"},{"at":[4,2.6],"t":"×"},{"at":[4.8,-0.6],"t":"×"},{"at":[4.8,1],"t":"×"},{"at":[5.6,-0.6],"t":"×"},{"at":[5.6,1],"t":"×"},{"at":[2,2.4],"t":"I"},{"at":[6.95,1],"t":"L"},{"at":[5.7,2.95],"t":"B (entra)"}],"w":320,"cap":"La barra se mueve con v: se induce ε = BLv, la corriente sube por la barra y la fuerza magnética F la frena"}

Si la barra se apoya en rieles cerrados por una resistencia $R$:

- la corriente es $I = \dfrac{BLv}{R}$;
- la barra con corriente recibe una fuerza magnética que la **frena** (Lenz): $F = BIL$;
- para mantener $v$ constante hay que empujarla con una fuerza igual, y la potencia que se disipa en la resistencia es $P = Fv = \varepsilon I = \dfrac{\varepsilon^2}{R}$.

> **Ejemplo:** con $B = 0{,}5\ \text{T}$, $L = 0{,}4\ \text{m}$, $v = 5\ \text{m/s}$ y $R = 2\ \Omega$: $\varepsilon = (0{,}5)(0{,}4)(5) = 1\ \text{V}$; $I = \dfrac{1}{2} = 0{,}5\ \text{A}$; $F = (0{,}5)(0{,}5)(0{,}4) = 0{,}1\ \text{N}$; $P = \dfrac{1^2}{2} = 0{,}5\ \text{W}$, igual a $Fv = (0{,}1)(5)$.

> **Ojo:** pasa los datos al SI antes de reemplazar: $300\ \text{mT} = 0{,}3\ \text{T}$ y $25\ \text{cm} = 0{,}25\ \text{m}$.

@teoria Generador de corriente alterna
Un **generador** (alternador) hace girar una bobina de $N$ espiras y área $A$ con velocidad angular $\omega$ dentro de un campo $B$. El ángulo cambia todo el tiempo, el flujo también, y se induce una fem **alterna** (senoidal):

$$\varepsilon = \varepsilon_{\text{máx}}\operatorname{sen}(\omega t), \qquad \varepsilon_{\text{máx}} = N B A\,\omega$$

@fig {"t":"geo","pts":{"_o":[0,0],"_xb":[7.2,0],"_ya":[0,-1.7],"_yb":[0,2.3],"_pk":[1.571,1.5],"_pk0":[0,1.5],"_tm":[3.142,-2],"_t0":[0,-2],"_t1":[6.283,-2],"_e1":[6.283,-1.8],"_e2":[6.283,0]},"seg":[["_o","_xb","arrow"],["_ya","_yb","arrow"],["_pk0","_pk","dash"],["_e2","_e1","dash"],["_tm","_t0","arrow"],["_tm","_t1","arrow"]],"fn":[{"f":"1.5*sin(x)","dom":[0,6.283]}],"txt":[{"at":[-0.65,1.5],"t":"εmáx"},{"at":[0.35,2.45],"t":"ε"},{"at":[7.2,-0.35],"t":"t"},{"at":[3.142,-2.4],"t":"T"}],"w":300,"cap":"La fem de un generador es alterna: oscila entre +εmáx y −εmáx con periodo T"}

> **Ejemplo:** con $N = 100$, $B = 0{,}5\ \text{T}$, $A = 0{,}02\ \text{m}^2$ y $\omega = 100\ \text{rad/s}$: $\varepsilon_{\text{máx}} = (100)(0{,}5)(0{,}02)(100) = 100\ \text{V}$.

- Si te dan la frecuencia: $\omega = 2\pi f$. Si te dan revoluciones por minuto: $\omega = \dfrac{2\pi \cdot \text{rpm}}{60}$. Por ejemplo, $600\ \text{rpm}$ equivalen a $\omega = 20\pi\ \text{rad/s}$.
- Los voltímetros miden el **valor eficaz**: $V_{\text{ef}} = \dfrac{V_{\text{máx}}}{\sqrt{2}}$.

> **Ejemplo:** en el Perú la red doméstica es de $220\ \text{V}$ eficaces y $60\ \text{Hz}$, así que el voltaje máximo es $220\sqrt{2} \approx 311\ \text{V}$.

> **Recuerda:** el generador convierte energía mecánica en eléctrica (así funcionan las centrales hidroeléctricas, como las del río Mantaro); el motor eléctrico hace lo contrario.

@teoria Transformador
Un **transformador** cambia el voltaje de una corriente **alterna**. Tiene dos bobinas en un mismo núcleo de hierro: el **primario** ($N_1$ espiras, conectado a la fuente) y el **secundario** ($N_2$ espiras, conectado a la carga). La corriente alterna del primario crea un flujo variable que induce una fem en el secundario.

@fig {"t":"geo","pts":{"_c1":[0,0],"_c2":[5,0],"_c3":[5,5],"_c4":[0,5],"_d1":[1,1],"_d2":[4,1],"_d3":[4,4],"_d4":[1,4],"_e1":[1,0],"_e2":[1,5],"_e3":[4,0],"_e4":[4,5],"_p0":[-0.3,1.3],"_p1":[1.3,1.55],"_p2":[-0.3,1.8],"_p3":[1.3,2.05],"_p4":[-0.3,2.3],"_p5":[1.3,2.55],"_p6":[-0.3,2.8],"_p7":[1.3,3.05],"_p8":[-0.3,3.3],"_p9":[1.3,3.55],"_p10":[-0.3,3.8],"_s0":[5.3,1.8],"_s1":[3.7,2.05],"_s2":[5.3,2.3],"_s3":[3.7,2.55],"_s4":[5.3,2.8],"_s5":[3.7,3.05],"_s6":[5.3,3.3],"_pl1":[-1.4,1.3],"_pl2":[-1.4,3.8],"_sl1":[6.4,1.8],"_sl2":[6.4,3.3]},"shade":[["_c1","_e1","_e2","_c4"],["_e3","_c2","_c3","_e4"],["_e1","_e3","_d2","_d1"],["_d4","_d3","_e4","_e2"]],"seg":[["_c1","_c2"],["_c2","_c3"],["_c3","_c4"],["_c4","_c1"],["_d1","_d2"],["_d2","_d3"],["_d3","_d4"],["_d4","_d1"],["_p0","_p1"],["_p1","_p2","dash"],["_p2","_p3"],["_p3","_p4","dash"],["_p4","_p5"],["_p5","_p6","dash"],["_p6","_p7"],["_p7","_p8","dash"],["_p8","_p9"],["_p9","_p10","dash"],["_s0","_s1"],["_s1","_s2","dash"],["_s2","_s3"],["_s3","_s4","dash"],["_s4","_s5"],["_s5","_s6","dash"],["_p0","_pl1"],["_p10","_pl2"],["_s0","_sl1"],["_s6","_sl2"]],"txt":[{"at":[-1.85,2.55],"t":"V₁"},{"at":[6.85,2.55],"t":"V₂"},{"at":[0.5,0.45],"t":"N₁"},{"at":[4.5,0.45],"t":"N₂"}],"nolab":true,"w":300,"cap":"Transformador: el primario (N₁ vueltas) y el secundario (N₂ vueltas) comparten el núcleo de hierro"}

$$\frac{V_1}{V_2} = \frac{N_1}{N_2}$$

En un transformador **ideal** no se pierde energía: $P_1 = P_2$, es decir, $V_1 I_1 = V_2 I_2$; por eso $\dfrac{I_1}{I_2} = \dfrac{N_2}{N_1}$.

- **Elevador** ($N_2 > N_1$): sube el voltaje y baja la corriente.
- **Reductor** ($N_2 < N_1$): baja el voltaje y sube la corriente (por ejemplo, los cargadores de celular).

> **Ejemplo:** un elevador tiene $200$ espiras en el primario y $1\,000$ en el secundario, y se conecta a $120\ \text{V}$: $V_2 = 120 \cdot \dfrac{1\,000}{200} = 600\ \text{V}$. Si el secundario entrega $0{,}5\ \text{A}$, la potencia es $P = (600)(0{,}5) = 300\ \text{W}$, y en el primario $I_1 = \dfrac{300}{120} = 2{,}5\ \text{A}$.

En un transformador real hay pérdidas; su eficiencia es $\eta = \dfrac{P_2}{P_1} \times 100\%$.

> **Ojo:** un transformador **no funciona con corriente continua** (una batería): el flujo sería constante y no se induciría nada en el secundario.

@formulas
- Flujo: $\Phi = BA\cos\theta$ ($\theta$ entre $\vec{B}$ y la normal); $\ 1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2$
- Ley de Faraday: $\varepsilon = N\dfrac{|\Delta\Phi|}{\Delta t}$; $\ I = \dfrac{\varepsilon}{R}$; en la gráfica $\Phi$–$t$, la fem es la pendiente
- Ley de Lenz: la corriente inducida se opone al cambio de flujo que la produce
- Barra en movimiento: $\varepsilon = BLv$; $\ F = BIL$; $\ P = Fv = \dfrac{\varepsilon^2}{R}$
- Generador: $\varepsilon_{\text{máx}} = NBA\omega$; $\ \omega = 2\pi f = \dfrac{2\pi \cdot \text{rpm}}{60}$; $\ V_{\text{ef}} = \dfrac{V_{\text{máx}}}{\sqrt{2}}$
- Transformador ideal: $\dfrac{V_1}{V_2} = \dfrac{N_1}{N_2} = \dfrac{I_2}{I_1}$; $\ P_1 = P_2$

@errores
- Tomar el ángulo con el plano de la espira como si fuera el ángulo con la normal (seno y coseno cambiados).
- Olvidar multiplicar por el número de espiras $N$ en la ley de Faraday.
- Creer que un flujo grande induce una fem grande: lo que importa es qué tan rápido **cambia**.
- Al girar una espira $180^\circ$, tomar $\Delta\Phi = 0$: el flujo pasa de $+BA$ a $-BA$, así que $|\Delta\Phi| = 2BA$.
- No convertir unidades: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$, mT a T, ms a s, rpm a rad/s.
- Invertir la razón del transformador o creer que funciona con corriente continua.
- Confundir la fem máxima con la eficaz ($V_{\text{ef}} = V_{\text{máx}}/\sqrt{2}$).

@ejemplo De la teoría al ejercicio: bobina que gira
@q
Una bobina de $50$ espiras cuadradas de $20\ \text{cm}$ de lado está en un campo magnético uniforme de $0{,}5\ \text{T}$, perpendicular a su plano. En $0{,}1\ \text{s}$ se la gira hasta que su plano queda paralelo al campo. Calcula la fem media inducida y la corriente media si la bobina tiene $5\ \Omega$ de resistencia.
@idea
Se aplica **Ley de Faraday** junto con **Flujo magnético**: el flujo cambia porque cambia el ángulo. «Perpendicular a su plano» significa flujo máximo ($\theta = 0^\circ$) y «paralelo al campo» significa flujo nulo ($\theta = 90^\circ$).
@trad
**Esquema.** Al inicio $\vec{B}$ atraviesa de lleno cada espira; al final la roza (líneas paralelas al plano). Área de cada espira: $A = (0{,}2\ \text{m})^2 = 0{,}04\ \text{m}^2$.

**Flujos.** $\Phi_i = BA\cos 0^\circ = (0{,}5)(0{,}04) = 0{,}02\ \text{Wb}$ y $\Phi_f = BA\cos 90^\circ = 0$. Luego $|\Delta\Phi| = 0{,}02\ \text{Wb}$.

**Ley de Faraday.** $\varepsilon = N\dfrac{|\Delta\Phi|}{\Delta t} = 50 \cdot \dfrac{0{,}02\ \text{Wb}}{0{,}1\ \text{s}} = 10\ \text{V}$.

**Corriente.** $I = \dfrac{\varepsilon}{R} = \dfrac{10\ \text{V}}{5\ \Omega} = 2\ \text{A}$.

**Respuesta: $\varepsilon = 10\ \text{V}$ e $I = 2\ \text{A}$.**
@fast
De perpendicular a paralela, el flujo de cada espira cae de $BA$ a $0$. En un solo paso: $\varepsilon = \dfrac{NBA}{\Delta t} = \dfrac{(50)(0{,}5)(0{,}04)}{0{,}1} = 10\ \text{V}$.

@ejemplo De la teoría al ejercicio: barra sobre rieles
@q
Una barra conductora de $50\ \text{cm}$ se desliza con rapidez constante de $4\ \text{m/s}$ sobre dos rieles unidos por una resistencia de $2\ \Omega$, dentro de un campo magnético uniforme de $0{,}6\ \text{T}$ perpendicular al plano de los rieles. Calcula la fem inducida, la corriente, la fuerza necesaria para mantener la rapidez y la potencia disipada en la resistencia.
@idea
Se aplica **Fem inducida en una barra que se desliza**: «barra que se desliza sobre rieles» en un campo perpendicular lleva a $\varepsilon = BLv$. La fuerza que frena la barra es $BIL$ (Lenz) y la potencia es $Fv$.
@trad
**Esquema.** Rieles, barra y resistencia forman un circuito cuya área crece. La fuerza magnética sobre la barra se opone a su movimiento; para que $v$ sea constante, la fuerza externa debe igualarla.

**Fem.** $\varepsilon = BLv = (0{,}6\ \text{T})(0{,}5\ \text{m})(4\ \text{m/s}) = 1{,}2\ \text{V}$.

**Corriente.** $I = \dfrac{\varepsilon}{R} = \dfrac{1{,}2\ \text{V}}{2\ \Omega} = 0{,}6\ \text{A}$.

**Fuerza.** $F = BIL = (0{,}6\ \text{T})(0{,}6\ \text{A})(0{,}5\ \text{m}) = 0{,}18\ \text{N}$.

**Potencia.** $P = Fv = (0{,}18\ \text{N})(4\ \text{m/s}) = 0{,}72\ \text{W}$.

**Respuesta: $1{,}2\ \text{V}$; $0{,}6\ \text{A}$; $0{,}18\ \text{N}$ y $0{,}72\ \text{W}$.**
@fast
La potencia sale más rápido por el lado eléctrico: $P = \dfrac{\varepsilon^2}{R} = \dfrac{1{,}2^2}{2} = 0{,}72\ \text{W}$. La potencia mecánica que entregas al empujar la barra es la que se disipa en la resistencia.

@ejemplo De la teoría al ejercicio: transformador reductor
@q
Un foco de $11\ \text{V}$ y $22\ \text{W}$ debe funcionar con la red de $220\ \text{V}$ usando un transformador ideal cuyo primario tiene $1\,100$ espiras. ¿Cuántas espiras debe tener el secundario? ¿Qué corriente circula por el primario cuando el foco funciona normalmente?
@idea
Se aplica **Transformador**: la razón de voltajes es la razón de espiras, $\dfrac{V_1}{V_2} = \dfrac{N_1}{N_2}$, y «transformador ideal» significa que la potencia del primario es igual a la del secundario.
@trad
**Esquema.** Primario: $V_1 = 220\ \text{V}$ y $N_1 = 1\,100$. Secundario: $V_2 = 11\ \text{V}$, conectado al foco de $22\ \text{W}$.

**Espiras.** $N_2 = N_1\dfrac{V_2}{V_1} = 1\,100 \cdot \dfrac{11}{220} = 55$ espiras.

**Corriente en el secundario.** $I_2 = \dfrac{P}{V_2} = \dfrac{22\ \text{W}}{11\ \text{V}} = 2\ \text{A}$.

**Corriente en el primario.** Como $P_1 = P_2$: $I_1 = \dfrac{22\ \text{W}}{220\ \text{V}} = 0{,}1\ \text{A}$.

**Respuesta: $55$ espiras y $0{,}1\ \text{A}$.**
@fast
El voltaje se reduce $20$ veces ($220 \to 11$), así que las espiras también: $1\,100 \div 20 = 55$. La corriente hace lo contrario: la del primario es $20$ veces menor que la del secundario, $2\ \text{A} \div 20 = 0{,}1\ \text{A}$.

@ejercicio
id: f2-induccion-e01
nivel: 1
diag: si
@q
Una espira de $50\ \text{cm}^2$ de área se encuentra en un campo magnético uniforme de $0{,}4\ \text{T}$. Si las líneas del campo forman $60^\circ$ con la normal a la espira, determina el flujo magnético que la atraviesa.
@opts
A) $2 \times 10^{-3}\ \text{Wb}$
B) $1 \times 10^{-3}\ \text{Wb}$
C) $1{,}73 \times 10^{-3}\ \text{Wb}$
D) $10\ \text{Wb}$
E) $0{,}1\ \text{Wb}$
@ans B
@idea
Se aplica **Flujo magnético**: $\Phi = BA\cos\theta$. El enunciado da el ángulo con la **normal**, así que va con coseno.
@pista
Convierte el área a metros cuadrados: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$.
@trad
**Esquema.** $\vec{B}$ forma $\theta = 60^\circ$ con la normal de la espira.

**Datos en el SI.** $A = 50\ \text{cm}^2 = 50 \times 10^{-4}\ \text{m}^2 = 5 \times 10^{-3}\ \text{m}^2$.

**Ley y reemplazo.** $\Phi = BA\cos\theta = (0{,}4\ \text{T})(5 \times 10^{-3}\ \text{m}^2)(0{,}5) = 1 \times 10^{-3}\ \text{Wb}$.

**Respuesta: $1 \times 10^{-3}\ \text{Wb}$ (B).** La A olvida el coseno, la C usa el seno y la D deja el área en $\text{cm}^2$.
@fast
$BA = (0{,}4)(5 \times 10^{-3}) = 2 \times 10^{-3}\ \text{Wb}$ es el flujo máximo; con $\cos 60^\circ = \tfrac{1}{2}$ queda la mitad: $1 \times 10^{-3}\ \text{Wb}$.

@ejercicio
id: f2-induccion-e02
nivel: 1
@q
El primario de un transformador ideal tiene $600$ espiras y el secundario, $1\,800$. Si el primario se conecta a una fuente alterna de $220\ \text{V}$, ¿qué voltaje se obtiene en el secundario?
@opts
A) $73{,}3\ \text{V}$
B) $220\ \text{V}$
C) $660\ \text{V}$
D) $1\,980\ \text{V}$
E) $3\ \text{V}$
@ans C
@idea
Se aplica **Transformador**: los voltajes están en la misma razón que las espiras, $\dfrac{V_1}{V_2} = \dfrac{N_1}{N_2}$.
@trad
**Esquema.** Primario: $N_1 = 600$ y $V_1 = 220\ \text{V}$. Secundario: $N_2 = 1\,800$. Como $N_2 > N_1$, es un elevador.

**Ley.** $V_2 = V_1\dfrac{N_2}{N_1}$.

**Reemplazo.** $V_2 = 220\ \text{V} \cdot \dfrac{1\,800}{600} = 220 \cdot 3 = 660\ \text{V}$.

**Respuesta: $660\ \text{V}$ (C).** La A invierte la razón (sería un reductor), la B supone que el transformador no cambia el voltaje y la E da solo la razón de espiras.
@fast
El secundario tiene el triple de espiras, así que el voltaje se triplica: $3 \cdot 220 = 660\ \text{V}$.

@ejercicio
id: f2-induccion-e03
nivel: 2
diag: si
@q
Una bobina de $100$ espiras tiene una resistencia de $3\ \Omega$. El flujo magnético a través de cada espira disminuye de $4 \times 10^{-3}\ \text{Wb}$ a $1 \times 10^{-3}\ \text{Wb}$ en $0{,}05\ \text{s}$. Calcula la intensidad de la corriente media inducida.
@opts
A) $2\ \text{A}$
B) $6\ \text{A}$
C) $0{,}02\ \text{A}$
D) $3{,}33\ \text{A}$
E) $0{,}67\ \text{A}$
@ans A
@idea
Se aplica **Ley de Faraday**: el flujo «disminuye de… a…» en un tiempo dado, así que $\varepsilon = N\dfrac{|\Delta\Phi|}{\Delta t}$; luego la ley de Ohm da la corriente.
@pista
Primero halla la variación de flujo de una espira; después multiplica por las $100$ espiras y divide entre el tiempo.
@trad
**Esquema.** Bobina de $N = 100$ espiras cerrada sobre su propia resistencia, $R = 3\ \Omega$.

**Variación de flujo.** $|\Delta\Phi| = 4 \times 10^{-3} - 1 \times 10^{-3} = 3 \times 10^{-3}\ \text{Wb}$.

**Ley de Faraday.** $\varepsilon = N\dfrac{|\Delta\Phi|}{\Delta t} = 100 \cdot \dfrac{3 \times 10^{-3}\ \text{Wb}}{0{,}05\ \text{s}} = 6\ \text{V}$.

**Ley de Ohm.** $I = \dfrac{\varepsilon}{R} = \dfrac{6\ \text{V}}{3\ \Omega} = 2\ \text{A}$.

**Respuesta: $2\ \text{A}$ (A).** La B da la fem como si fuera la corriente, la C olvida las $100$ espiras y la D suma los flujos en lugar de restarlos.
@fast
$N|\Delta\Phi| = 100 \cdot 3 \times 10^{-3} = 0{,}3\ \text{Wb}$; entre $0{,}05\ \text{s}$ da $6\ \text{V}$, y entre $3\ \Omega$, $2\ \text{A}$.

@ejercicio
id: f2-induccion-e04
nivel: 2
@q
La gráfica muestra cómo varía el flujo magnético a través de cada espira de una bobina de $20$ espiras. ¿En qué intervalo la fem inducida es mayor y cuánto vale?

@fig {"t":"geo","pts":{"_o":[0,0],"_xb":[7.2,0],"_yb":[0,4],"_p1":[2,3],"_p2":[5,3],"_p3":[6,0],"_q1":[2,0],"_q2":[5,0],"_q0":[0,3]},"seg":[["_o","_xb","arrow"],["_o","_yb","arrow"],["_o","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p1","_q1","dash"],["_p2","_q2","dash"],["_q0","_p1","dash"]],"txt":[{"at":[2,-0.45],"t":"0,2"},{"at":[5,-0.45],"t":"0,5"},{"at":[6,-0.45],"t":"0,6"},{"at":[-0.3,-0.35],"t":"0"},{"at":[-0.65,3],"t":"0,03"},{"at":[7.1,-0.5],"t":"t (s)"},{"at":[0.85,4.05],"t":"Φ (Wb)"}],"w":300}
@opts
A) De $0$ a $0{,}2\ \text{s}$; $3\ \text{V}$
B) De $0{,}2$ a $0{,}5\ \text{s}$; $2\ \text{V}$
C) De $0{,}5$ a $0{,}6\ \text{s}$; $0{,}3\ \text{V}$
D) De $0{,}2$ a $0{,}5\ \text{s}$; $0{,}6\ \text{V}$
E) De $0{,}5$ a $0{,}6\ \text{s}$; $6\ \text{V}$
@ans E
@idea
Se aplica **Ley de Faraday** leída en una gráfica: la fem de cada espira es la **pendiente** de la gráfica $\Phi$–$t$. La fem mayor está en el tramo más inclinado, no donde el flujo es mayor.
@pista
Compara las pendientes de los tres tramos. ¿Cuánto vale la pendiente de un tramo horizontal?
@trad
**Esquema.** Tres tramos: el flujo sube $0{,}03\ \text{Wb}$ en $0{,}2\ \text{s}$, se mantiene constante $0{,}3\ \text{s}$ y baja $0{,}03\ \text{Wb}$ en $0{,}1\ \text{s}$.

**Ley.** $\varepsilon = N\dfrac{|\Delta\Phi|}{\Delta t}$ en cada tramo.

**De $0$ a $0{,}2\ \text{s}$.** $\varepsilon = 20 \cdot \dfrac{0{,}03\ \text{Wb}}{0{,}2\ \text{s}} = 3\ \text{V}$.

**De $0{,}2$ a $0{,}5\ \text{s}$.** El flujo no cambia: $\varepsilon = 0$.

**De $0{,}5$ a $0{,}6\ \text{s}$.** $\varepsilon = 20 \cdot \dfrac{0{,}03\ \text{Wb}}{0{,}1\ \text{s}} = 6\ \text{V}$.

**Respuesta: de $0{,}5$ a $0{,}6\ \text{s}$; $6\ \text{V}$ (E).** La B y la D creen que la fem es mayor donde el flujo es máximo, y la C olvida las $20$ espiras.
@fast
El mismo cambio de flujo ($0{,}03\ \text{Wb}$) ocurre en $0{,}2\ \text{s}$ y en $0{,}1\ \text{s}$: el tramo más corto es el más empinado y da el doble de fem, $2 \cdot 3 = 6\ \text{V}$.

@ejercicio
id: f2-induccion-e05
nivel: 2
@q
Una varilla conductora de $40\ \text{cm}$ se desliza sobre dos rieles conectados a una resistencia de $4\ \Omega$, dentro de un campo magnético uniforme de $0{,}5\ \text{T}$ perpendicular al plano de los rieles. Si por la resistencia circula una corriente de $0{,}5\ \text{A}$, ¿con qué rapidez se mueve la varilla? (Desprecia la resistencia de la varilla y de los rieles.)

@fig {"t":"geo","pts":{"_r1":[0,0],"_r2":[6,0],"_r3":[0,2],"_r4":[6,2],"_b1":[4,-0.3],"_b2":[4,2.3],"_v1":[4,1],"_v2":[5.3,1],"_l0":[6.6,1],"_l1":[6.6,0],"_l2":[6.6,2]},"el":[["_r1","_r3","R","4 Ω"]],"seg":[["_r1","_r2"],["_r3","_r4"],["_b1","_b2","bold"],["_v1","_v2","force","v"],["_l0","_l1","arrow"],["_l0","_l2","arrow"]],"txt":[{"at":[0.8,-0.6],"t":"×"},{"at":[0.8,2.6],"t":"×"},{"at":[1.6,-0.6],"t":"×"},{"at":[1.6,1],"t":"×"},{"at":[1.6,2.6],"t":"×"},{"at":[2.4,-0.6],"t":"×"},{"at":[2.4,1],"t":"×"},{"at":[2.4,2.6],"t":"×"},{"at":[3.2,-0.6],"t":"×"},{"at":[3.2,1],"t":"×"},{"at":[3.2,2.6],"t":"×"},{"at":[4,2.6],"t":"×"},{"at":[5.6,-0.6],"t":"×"},{"at":[7.2,1],"t":"40 cm"},{"at":[5.7,2.95],"t":"B (entra)"}],"w":320}
@opts
A) $2{,}5\ \text{m/s}$
B) $4\ \text{m/s}$
C) $0{,}1\ \text{m/s}$
D) $10\ \text{m/s}$
E) $5\ \text{m/s}$
@ans D
@idea
Se aplica **Fem inducida en una barra que se desliza**: la fem $\varepsilon = BLv$ es la que hace circular la corriente por la resistencia, así que $BLv = IR$.
@pista
Con la ley de Ohm halla primero la fem; después despeja $v$ de $\varepsilon = BLv$.
@trad
**Esquema.** Circuito: la varilla (fuente de fem), los rieles y la resistencia de $4\ \Omega$.

**Fem necesaria.** $\varepsilon = IR = (0{,}5\ \text{A})(4\ \Omega) = 2\ \text{V}$.

**Ley.** $\varepsilon = BLv \Rightarrow v = \dfrac{\varepsilon}{BL}$.

**Reemplazo.** $v = \dfrac{2\ \text{V}}{(0{,}5\ \text{T})(0{,}4\ \text{m})} = \dfrac{2}{0{,}2} = 10\ \text{m/s}$.

**Respuesta: $10\ \text{m/s}$ (D).** La A olvida la resistencia, la B olvida la longitud y la C deja la longitud en centímetros.
@fast
Iguala directamente $BLv = IR$: $0{,}2\,v = 2 \Rightarrow v = 10\ \text{m/s}$.

@ejercicio
id: f2-induccion-e06
nivel: 2
@q
Se acerca el polo norte de un imán a una espira conductora, como se muestra. Indica la verdad (V) o falsedad (F) de las siguientes proposiciones:

I. En la cara de la espira que mira al imán se forma un polo norte.

II. Vista desde el imán, la corriente inducida circula en sentido antihorario.

III. La espira atrae al imán.

@fig {"t":"geo","pts":{"_m1":[-3.2,-0.4],"_m2":[0,-0.4],"_m3":[0,0.4],"_m4":[-3.2,0.4],"_n1":[-1.6,-0.4],"_n2":[-1.6,0.4],"_v1":[-2.3,0.95],"_v2":[-0.9,0.95],"_ax1":[0.2,0],"_ax2":[3.2,0]},"shade":[["_m1","_n1","_n2","_m4"]],"fill":[["_n1","_m2","_m3","_n2"]],"seg":[["_m1","_m2"],["_m2","_m3"],["_m3","_m4"],["_m4","_m1"],["_n1","_n2"],["_v1","_v2","force","v"],["_ax1","_ax2","dash"]],"fn":[{"f":"1.5*sqrt(max(0,1-(x-2)*(x-2)/0.1225))","dom":[1.65,2.35]},{"f":"-1.5*sqrt(max(0,1-(x-2)*(x-2)/0.1225))","dom":[1.65,2.35]}],"txt":[{"at":[-2.4,0],"t":"S"},{"at":[-0.8,0],"t":"N"},{"at":[2,1.95],"t":"espira"}],"w":280}
@opts
A) VFV
B) VVF
C) VVV
D) FFV
E) FVF
@ans B
@idea
Se aplica **Ley de Lenz**: el imán «se acerca», así que el flujo a través de la espira aumenta y la corriente inducida debe oponerse a ese acercamiento.
@pista
¿Qué polo tiene que formarse en la cara de la espira para frenar al imán que se acerca?
@trad
**Esquema.** El polo N se acerca: el campo del imán que atraviesa la espira (de izquierda a derecha) aumenta.

I. **Verdadera.** Para oponerse al acercamiento, la espira debe repeler al imán: en la cara que mira al imán se forma un polo N.

II. **Verdadera.** El campo inducido apunta hacia el imán. Con la mano derecha, un campo que sale hacia el observador corresponde a una corriente antihoraria vista desde el imán.

III. **Falsa.** Quedan enfrentados dos polos norte: la espira **repele** al imán.

**Respuesta: VVF (B).**
@fast
Lenz siempre frena el movimiento: si el imán se acerca, la espira lo repele (III es F) con un polo igual al suyo (I es V). La única alternativa con I verdadera y III falsa es la B.

@ejercicio
id: f2-induccion-e07
nivel: 3
@q
Un generador tiene una bobina de $40$ espiras de $0{,}05\ \text{m}^2$ de área que gira a $1\,800\ \text{rpm}$ dentro de un campo magnético uniforme de $0{,}25\ \text{T}$. Determina la fem máxima inducida.
@opts
A) $900\ \text{V}$
B) $15\ \text{V}$
C) $30\pi\ \text{V}$
D) $15\sqrt{2}\,\pi\ \text{V}$
E) $60\pi\ \text{V}$
@ans C
@idea
Se aplica **Generador de corriente alterna**: una «bobina que gira» en un campo uniforme tiene $\varepsilon_{\text{máx}} = NBA\omega$, pero $\omega$ debe ir en rad/s, así que hay que convertir las rpm.
@pista
Una revolución son $2\pi$ rad y un minuto son $60$ s.
@trad
**Esquema.** Bobina de $N = 40$ espiras y $A = 0{,}05\ \text{m}^2$ que gira en $B = 0{,}25\ \text{T}$.

**Velocidad angular.** $\omega = \dfrac{1\,800 \cdot 2\pi\ \text{rad}}{60\ \text{s}} = 60\pi\ \text{rad/s}$.

**Ley.** $\varepsilon_{\text{máx}} = NBA\omega$.

**Reemplazo.** $\varepsilon_{\text{máx}} = (40)(0{,}25\ \text{T})(0{,}05\ \text{m}^2)(60\pi\ \text{rad/s}) = (0{,}5)(60\pi) = 30\pi\ \text{V} \approx 94\ \text{V}$.

**Respuesta: $30\pi\ \text{V}$ (C).** La A usa las rpm como si fueran rad/s, la B usa la frecuencia ($30\ \text{Hz}$) en lugar de $\omega$, la D da el valor eficaz y la E usa los $60\ \text{Hz}$ de la red.
@fast
$NBA = (40)(0{,}25)(0{,}05) = 0{,}5\ \text{Wb}$ y $1\,800\ \text{rpm} = 30\ \text{rev/s}$, es decir, $\omega = 2\pi \cdot 30 = 60\pi\ \text{rad/s}$. Entonces $\varepsilon_{\text{máx}} = 0{,}5 \cdot 60\pi = 30\pi\ \text{V}$.

@ejercicio
id: f2-induccion-e08
nivel: 3
@q
Una espira cuadrada de $20\ \text{cm}$ de lado y $0{,}4\ \Omega$ de resistencia ingresa con rapidez constante de $5\ \text{m/s}$ a una región donde hay un campo magnético uniforme de $0{,}4\ \text{T}$ que sale del papel, como se muestra. Mientras la espira va entrando, determina la intensidad y el sentido de la corriente inducida, vista como en la figura.

@fig {"t":"geo","pts":{"_a":[1.8,0.5],"_b":[3.8,0.5],"_c":[3.8,2.5],"_d":[1.8,2.5],"_t1":[3,-0.6],"_t2":[3,3.6],"_v1":[2.1,1.5],"_v2":[3.3,1.5]},"seg":[["_a","_b","bold"],["_b","_c","bold"],["_c","_d","bold"],["_d","_a","bold"],["_t1","_t2","dash"],["_v1","_v2","force","v"]],"len":[["_d","_a","20 cm"]],"txt":[{"at":[3.4,-0.4],"t":"⊙"},{"at":[3.4,2],"t":"⊙"},{"at":[3.4,3.6],"t":"⊙"},{"at":[4.2,-0.4],"t":"⊙"},{"at":[4.2,0.4],"t":"⊙"},{"at":[4.2,1.2],"t":"⊙"},{"at":[4.2,2],"t":"⊙"},{"at":[4.2,2.8],"t":"⊙"},{"at":[4.2,3.6],"t":"⊙"},{"at":[5,-0.4],"t":"⊙"},{"at":[5,0.4],"t":"⊙"},{"at":[5,1.2],"t":"⊙"},{"at":[5,2],"t":"⊙"},{"at":[5,2.8],"t":"⊙"},{"at":[5.8,-0.4],"t":"⊙"},{"at":[5.8,0.4],"t":"⊙"},{"at":[5.8,1.2],"t":"⊙"},{"at":[5.8,2],"t":"⊙"},{"at":[5.8,2.8],"t":"⊙"},{"at":[6.6,-0.4],"t":"⊙"},{"at":[6.6,0.4],"t":"⊙"},{"at":[6.6,1.2],"t":"⊙"},{"at":[6.6,2],"t":"⊙"},{"at":[6.6,2.8],"t":"⊙"},{"at":[5.9,4],"t":"B (sale)"}],"w":300}
@opts
A) $1\ \text{A}$, horario
B) $1\ \text{A}$, antihorario
C) $0{,}4\ \text{A}$, horario
D) $0{,}2\ \text{A}$, horario
E) Cero, porque el campo es uniforme
@ans A
@idea
Se combinan **Fem inducida en una barra que se desliza** (solo el lado que ya está dentro del campo actúa como una barra: $\varepsilon = BLv$) y **Ley de Lenz** (mientras la espira entra, aumenta el flujo que sale del papel).
@pista
El área de la espira que está dentro del campo crece $Lv$ cada segundo. ¿Hacia dónde debe apuntar el campo inducido para oponerse a ese aumento?
@trad
**Esquema.** Mientras entra, el lado derecho ($L = 0{,}2\ \text{m}$) está dentro del campo y el área atravesada por $\vec{B}$ aumenta a razón de $Lv$.

**Fem.** $\varepsilon = BLv = (0{,}4\ \text{T})(0{,}2\ \text{m})(5\ \text{m/s}) = 0{,}4\ \text{V}$.

**Corriente.** $I = \dfrac{\varepsilon}{R} = \dfrac{0{,}4\ \text{V}}{0{,}4\ \Omega} = 1\ \text{A}$.

**Sentido (Lenz).** Aumenta el flujo que sale del papel, así que el campo inducido debe entrar al papel ($\otimes$). Con la mano derecha, eso corresponde a una corriente en sentido horario.

**Respuesta: $1\ \text{A}$, horario (A).** La B se equivoca en el sentido, la C confunde la fem con la corriente, la D usa el área en lugar del lado y la E olvida que el área dentro del campo está cambiando.
@fast
Solo el lado que está dentro corta líneas, como una barra: $\varepsilon = BLv = 0{,}4\ \text{V}$ e $I = 1\ \text{A}$. Por Lenz: entra cada vez más campo «saliente», así que la espira responde con campo «entrante», es decir, con corriente horaria.
