@leccion f1-dinamica
titulo: Dinámica lineal y rozamiento
resumen: Aprenderás a aplicar la segunda ley de Newton a bloques con rozamiento, planos inclinados, sistemas unidos por cuerdas y ascensores, uno de los temas de mecánica que más se repite en el examen de la UNCP.
prerrequisitos: f1-estatica, f1-mru, tr-agudos

@examen
En el bloque de ciencias de las Áreas I y II la dinámica casi siempre llega con figura: un bloque, una cuerda, una polea o un plano inclinado. Los modelos que se repiten son:

- **Bloque en un plano inclinado con rozamiento.** Piden la aceleración con la que baja (o frena al subir) una caja. Sale con $a = g(\operatorname{sen}\theta - \mu\cos\theta)$ y el triángulo de $37^\circ$ y $53^\circ$.
- **Bloques unidos o en contacto** jalados por una fuerza $F$: primero la aceleración del sistema y luego la tensión o la fuerza entre bloques.
- **Bloque en la mesa y bloque colgante** (con polea) o **máquina de Atwood**: aceleración y tensión.
- **«A punto de resbalar».** Un bloque sobre otro o sobre una pared: piden el coeficiente de rozamiento estático o la fuerza máxima.
- **Gráfica $v$–$t$ y fuerzas.** La pendiente da la aceleración y la segunda ley da la masa, la fuerza o el coeficiente de rozamiento.
- **Ascensores** (lo que marca una balanza) y **cuerpos que aceleran en horizontal**: un péndulo que se inclina dentro de un carro o una esferita quieta sobre la cara curva y lisa de un bloque empujado ($\tan\theta = a/g$).

La técnica que gana puntos: **DCL primero**, un eje en la dirección de la aceleración y $F_R = ma$.

@teoria La segunda ley de Newton
Si las fuerzas sobre un cuerpo no se anulan, el cuerpo **acelera**. La aceleración tiene la dirección de la fuerza resultante, es directamente proporcional a ella e inversamente proporcional a la masa:

$$\vec{F}_R = m\,\vec{a} \qquad\Longleftrightarrow\qquad a = \frac{F_R}{m}$$

- $F_R$: fuerza resultante (suma vectorial de **todas** las fuerzas), en newtons (N).
- $m$: masa en kilogramos (kg). Además, $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$.
- $a$: aceleración en $\text{m/s}^2$.

En la práctica se escribe así: **lo que va a favor de la aceleración menos lo que va en contra**.

$$\sum F_{\text{a favor}} - \sum F_{\text{en contra}} = m\,a$$

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[9,0],"_m1":[3.8,0],"_m2":[5.2,0],"_m3":[5.2,1.4],"_m4":[3.8,1.4],"_g":[4.5,0.7],"_a":[8,0.7],"_b":[3.1,0.7],"_n":[4.5,2.4],"_w":[4.5,-1]},"seg":[["_p","_q","ground"],["_g","_a","force","50 N"],["_g","_b","force","20 N"],["_g","_n","force","N"],["_g","_w","force","mg"]],"fill":[["_m1","_m2","_m3","_m4"]],"txt":[{"at":[5.9,1.75],"t":"6 kg"}],"w":320,"cap":"Piso liso: F_R = 50 − 20 = 30 N hacia la derecha"}

> **Ejemplo:** sobre un bloque de $6\ \text{kg}$ en un piso liso actúan $50\ \text{N}$ hacia la derecha y $20\ \text{N}$ hacia la izquierda. Entonces $50 - 20 = 6a$ y $a = 5\ \text{m/s}^2$ hacia la derecha. El peso y la normal se anulan porque no hay movimiento vertical.

**Método en cuatro pasos** (sirve para todo el tema):

1. Haz el DCL: peso, normal, tensiones, rozamiento y fuerzas aplicadas.
2. Ubica la dirección de la aceleración.
3. Perpendicular a la aceleración, las fuerzas se equilibran: de ahí sale la normal.
4. A lo largo de la aceleración: a favor $-$ en contra $= ma$.

> **Recuerda:** si $F_R = 0$, entonces $a = 0$: el cuerpo está en reposo o en MRU (primera ley). «Velocidad constante» en un enunciado significa **equilibrio**.

@teoria Rozamiento estático y cinético
Cuando dos superficies ásperas se tocan aparece la fuerza de **rozamiento** $f$: es paralela a la superficie y se opone al deslizamiento (o a la tendencia a deslizar). Depende de la normal $N$ y del coeficiente de rozamiento $\mu$, un número sin unidades.

| Situación | Rozamiento | Cuánto vale |
|---|---|---|
| El bloque no se mueve | estático $f_s$ | lo necesario para equilibrar, $0 \le f_s \le \mu_s N$ |
| A punto de resbalar | estático máximo | $f_{s,\text{máx}} = \mu_s N$ |
| El bloque desliza | cinético $f_k$ | $f_k = \mu_k N$ (constante) |

Siempre $\mu_k < \mu_s$: cuesta más **arrancar** un bloque que mantenerlo deslizando.

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[7.6,0],"_y":[0,5.2],"_s1":[4,4],"_s2":[4,3],"_s3":[7.2,3],"_h1":[0,4],"_h2":[0,3],"_v":[4,0]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_o","_s1","accent"],["_s1","_s2","dash"],["_s2","_s3","accent"],["_h1","_s1","dash"],["_h2","_s2","dash"],["_v","_s2","dash"]],"txt":[{"at":[-0.75,4],"t":"μs N"},{"at":[-0.75,3],"t":"μk N"},{"at":[-0.35,5.45],"t":"f"},{"at":[7.2,-0.45],"t":"F aplicada"},{"at":[2,0.75],"t":"reposo"},{"at":[5.9,3.45],"t":"desliza"},{"at":[2.45,2],"t":"f = F"}],"w":300,"cap":"El rozamiento estático crece con F hasta μs N; luego el bloque desliza con f = μk N"}

> **Ejemplo:** un bloque de $10\ \text{kg}$ descansa en un piso con $\mu_s = 0{,}5$ y $\mu_k = 0{,}4$. Aquí $N = 100\ \text{N}$, $f_{s,\text{máx}} = 50\ \text{N}$ y $f_k = 40\ \text{N}$. Si lo empujas con $30\ \text{N}$, no se mueve y el rozamiento vale $30\ \text{N}$ (no 50). Si lo empujas con $60\ \text{N}$, desliza: $60 - 40 = 10a$ y $a = 2\ \text{m/s}^2$.

> **Ojo:** el rozamiento estático **no** vale siempre $\mu_s N$. Primero compara la fuerza aplicada con $\mu_s N$: si es menor, el bloque sigue quieto y $f_s$ es igual a la fuerza aplicada.

@teoria Fuerza oblicua: la normal ya no es el peso
Si la fuerza $F$ forma un ángulo $\theta$ con el piso, se descompone en $F\cos\theta$ (horizontal, mueve al bloque) y $F\operatorname{sen}\theta$ (vertical, cambia la normal).

- **Jalando hacia arriba:** la componente vertical «levanta» al bloque, $N = mg - F\operatorname{sen}\theta$.
- **Empujando hacia abajo:** la componente vertical lo aprieta contra el piso, $N = mg + F\operatorname{sen}\theta$.

Como el rozamiento es $f_k = \mu_k N$, también cambia: jalar hacia arriba **reduce** el rozamiento y empujar hacia abajo lo **aumenta**.

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[8.5,0],"_m1":[3,0],"_m2":[5,0],"_m3":[5,1.4],"_m4":[3,1.4],"_g":[4,0.7],"_F":[6.08,2.26],"_h":[6.6,0.7],"_n":[4,2.2],"_w":[4,-1],"_f":[2.2,0.7]},"seg":[["_p","_q","ground"],["_g","_h","dash"],["_g","_F","force","F"],["_g","_n","force","N"],["_g","_w","force","mg"],["_g","_f","force","f"]],"fill":[["_m1","_m2","_m3","_m4"]],"ang":[{"v":"_g","a":"_h","b":"_F","t":"θ"}],"w":320,"cap":"Jalando hacia arriba: N + F sen θ = mg"}

> **Ejemplo:** jalas un bloque de $5\ \text{kg}$ con $F = 50\ \text{N}$ a $37^\circ$ sobre la horizontal, en un piso con $\mu_k = 0{,}5$. Vertical: $N = 50 - 50(0{,}6) = 20\ \text{N}$, luego $f_k = 0{,}5(20) = 10\ \text{N}$. Horizontal: $50(0{,}8) - 10 = 5a$, así que $a = 6\ \text{m/s}^2$.

> **Ojo:** el error más común del tema es escribir $N = mg$ por costumbre. Antes de calcular el rozamiento, haz siempre el equilibrio vertical.

@teoria Plano inclinado
En un plano inclinado conviene usar un eje **paralelo** al plano y otro **perpendicular**. El peso se descompone en:

- $mg\operatorname{sen}\theta$: paralela al plano, jala al bloque **hacia abajo del plano**;
- $mg\cos\theta$: perpendicular, aprieta al bloque contra el plano. Por eso $N = mg\cos\theta$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,6],"_c1":[3.36,2.52],"_c2":[4.64,3.48],"_c3":[4.04,4.28],"_c4":[2.76,3.32],"_g":[3.7,3.4],"_w":[3.7,1.2],"_n":[2.56,4.92],"_f":[4.82,4.24]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_g","_w","force","mg"],["_g","_n","force","N"],["_g","_f","force","f"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"θ"}],"nolab":true,"w":320,"cap":"Bloque que baja: el rozamiento apunta hacia arriba del plano"}

Con la segunda ley a lo largo del plano (la masa se simplifica):

| Caso | Aceleración |
|---|---|
| Plano liso, el bloque baja | $a = g\operatorname{sen}\theta$ |
| Con rozamiento, el bloque baja | $a = g(\operatorname{sen}\theta - \mu_k\cos\theta)$ |
| Con rozamiento, el bloque sube por inercia (frena) | $a = g(\operatorname{sen}\theta + \mu_k\cos\theta)$ |
| A punto de resbalar | $\mu_s = \tan\theta$ |

> **Ejemplo:** en un plano de $53^\circ$ con $\mu_k = 0{,}5$, un bloque baja con $a = 10(0{,}8 - 0{,}5 \cdot 0{,}6) = 10(0{,}5) = 5\ \text{m/s}^2$. Y si un bloque está a punto de resbalar en un plano de $37^\circ$, entonces $\mu_s = \tan 37^\circ = 0{,}75$.

> **Truco:** cuando el bloque **sube** frenando, el peso y el rozamiento apuntan hacia abajo del plano: se **suman**. Cuando **baja**, el rozamiento apunta hacia arriba: se **restan**.

@teoria Sistemas de bloques: una sola aceleración
Si varios bloques se mueven juntos (en contacto o unidos por cuerdas tensas), todos tienen **la misma aceleración**. Se resuelve en dos pasos:

1. **Todo el sistema.** Las fuerzas internas (tensiones entre bloques, fuerzas de contacto) se cancelan de a pares; solo cuentan las externas:

$$a = \frac{\sum F_{\text{externas a favor}} - \sum F_{\text{externas en contra}}}{m_1 + m_2 + \cdots}$$

2. **Un solo bloque** para la fuerza interna: aísla el bloque más sencillo y aplícale $F_R = ma$.

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[10.4,0],"_a1":[0.5,0],"_a2":[1.9,0],"_a3":[1.9,1.2],"_a4":[0.5,1.2],"_b1":[2.9,0],"_b2":[4.5,0],"_b3":[4.5,1.2],"_b4":[2.9,1.2],"_c1":[5.5,0],"_c2":[7.5,0],"_c3":[7.5,1.2],"_c4":[5.5,1.2],"_s1":[1.9,0.6],"_s2":[2.9,0.6],"_s3":[4.5,0.6],"_s4":[5.5,0.6],"_F":[9.6,0.9],"_fF":[7.5,0.9]},"seg":[["_p","_q","ground"],["_s1","_s2"],["_s3","_s4"],["_fF","_F","force","F"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"],["_c1","_c2","_c3","_c4"]],"txt":[{"at":[1.2,0.6],"t":"2 kg"},{"at":[3.7,0.6],"t":"3 kg"},{"at":[6.5,0.6],"t":"5 kg"},{"at":[2.4,0.95],"t":"T₁"},{"at":[5,0.95],"t":"T₂"}],"w":340,"cap":"F = 40 N sobre un piso liso"}

> **Ejemplo:** en la figura, $a = \dfrac{40}{2 + 3 + 5} = 4\ \text{m/s}^2$. La cuerda 1 arrastra solo al bloque de $2\ \text{kg}$: $T_1 = 2(4) = 8\ \text{N}$. La cuerda 2 arrastra a los bloques de 2 y $3\ \text{kg}$: $T_2 = 5(4) = 20\ \text{N}$.

> **Truco:** en un piso liso, la tensión de una cuerda (o la fuerza de contacto) es igual a **la masa que arrastra (o empuja) por la aceleración**. Si dos bloques en contacto se empujan con $F$, el de atrás recibe $F \cdot \dfrac{m_{\text{empujado}}}{m_{\text{total}}}$.

@teoria Poleas: bloque colgante y máquina de Atwood
Una polea ideal (sin masa ni fricción) solo cambia la dirección de la cuerda: la **tensión es la misma** a ambos lados y los bloques tienen la misma aceleración en módulo.

**Máquina de Atwood.** Dos bloques cuelgan de una cuerda que pasa por una polea. El más pesado ($m_1$) baja y el otro sube:

$$a = \frac{(m_1 - m_2)\,g}{m_1 + m_2} \qquad\qquad T = \frac{2\,m_1 m_2\, g}{m_1 + m_2}$$

@fig {"t":"geo","pts":{"_t1":[-0.6,4.8],"_t2":[2.6,4.8],"_ax":[1,4.8],"_P":[1,3.8],"_l1":[0.3,3.8],"_l2":[0.3,1.4],"_r1":[1.7,3.8],"_r2":[1.7,2.4],"_a1":[-0.2,0.4],"_a2":[0.8,0.4],"_a3":[0.8,1.4],"_a4":[-0.2,1.4],"_b1":[1.25,1.6],"_b2":[2.15,1.6],"_b3":[2.15,2.4],"_b4":[1.25,2.4],"_v1":[-0.7,1.4],"_v2":[-0.7,0.4],"_u1":[2.6,1.6],"_u2":[2.6,2.6]},"seg":[["_t2","_t1","ground"],["_ax","_P"],["_l1","_l2"],["_r1","_r2"],["_v1","_v2","arrow"],["_u1","_u2","arrow"]],"circ":[{"c":"_P","r":0.7,"fill":true}],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[0.3,0.9],"t":"m₁"},{"at":[1.7,2],"t":"m₂"},{"at":[-1.05,0.9],"t":"a"},{"at":[2.95,2.1],"t":"a"},{"at":[0,2.6],"t":"T"},{"at":[2,3.1],"t":"T"}],"w":200,"cap":"m₁ > m₂: m₁ baja y m₂ sube con la misma a"}

> **Ejemplo:** con $m_1 = 3\ \text{kg}$ y $m_2 = 2\ \text{kg}$: $a = \dfrac{(3 - 2)(10)}{5} = 2\ \text{m/s}^2$ y $T = \dfrac{2(3)(2)(10)}{5} = 24\ \text{N}$. Comprueba con el bloque que sube: $T - 20 = 2(2)$, de donde $T = 24\ \text{N}$.

**Bloque en la mesa y bloque colgante.** El peso del bloque que cuelga ($m_B g$) mueve al sistema y el rozamiento sobre el bloque de la mesa ($\mu m_A g$) lo frena:

$$a = \frac{m_B\, g - \mu\, m_A\, g}{m_A + m_B}$$

> **Ojo:** la tensión **no** es el peso del bloque colgante. Si ese bloque baja acelerando, $m_B g - T = m_B a$, o sea $T < m_B g$.

@teoria Ascensores y aceleración horizontal
**Ascensor.** Una balanza marca la **normal** $N$ que ejerce sobre la persona, no su peso. Con la segunda ley:

| Movimiento del ascensor | Sentido de $a$ | La balanza marca |
|---|---|---|
| Sube acelerando o baja frenando | hacia arriba | $N = m(g + a)$, más que el peso |
| Sube frenando o baja acelerando | hacia abajo | $N = m(g - a)$, menos que el peso |
| Velocidad constante | $a = 0$ | $N = mg$ |
| Cable roto (caída libre) | $a = g$ | $N = 0$ |

@fig {"t":"geo","pts":{"_e1":[0,0],"_e2":[3,0],"_e3":[3,4],"_e4":[0,4],"_cb":[1.5,4],"_cc":[1.5,5],"_s1":[0.8,0],"_s2":[2.2,0],"_s3":[2.2,0.25],"_s4":[0.8,0.25],"_m1":[0.95,0.25],"_m2":[2.05,0.25],"_m3":[2.05,1.55],"_m4":[0.95,1.55],"_g":[1.5,0.9],"_n":[1.5,2.6],"_w":[1.5,-0.7],"_a1":[3.6,1.2],"_a2":[3.6,3]},"seg":[["_e1","_e2"],["_e2","_e3"],["_e3","_e4"],["_e4","_e1"],["_cb","_cc"],["_g","_n","force","N"],["_g","_w","force","mg"],["_a1","_a2","arrow"]],"fill":[["_s1","_s2","_s3","_s4"],["_m1","_m2","_m3","_m4"]],"txt":[{"at":[3.95,2.1],"t":"a"}],"w":170,"cap":"La balanza marca N"}

> **Ejemplo:** una persona de $60\ \text{kg}$ en un ascensor que sube acelerando a $2\ \text{m/s}^2$: $N = 60(10 + 2) = 720\ \text{N}$. Una balanza graduada en kilogramos marcaría $72\ \text{kg}$.

**Carro que acelera.** Un péndulo colgado del techo de un carro que acelera horizontalmente se inclina hacia **atrás**. La tensión tiene una componente vertical que equilibra el peso y una horizontal que acelera a la esfera:

$$T\cos\theta = mg, \qquad T\operatorname{sen}\theta = ma \qquad\Rightarrow\qquad \tan\theta = \frac{a}{g}$$

@fig {"t":"geo","pts":{"_k1":[0,0.7],"_k2":[5,0.7],"_k3":[5,2.7],"_k4":[0,2.7],"_w1":[1,0.45],"_w2":[4,0.45],"_Q":[3.2,2.5],"_b":[2.3,1.3],"_d":[3.2,0.95],"_p1":[-0.5,0],"_p2":[5.8,0],"_a1":[1.4,3.3],"_a2":[3.6,3.3]},"seg":[["_k1","_k2"],["_k2","_k3"],["_k3","_k4"],["_k4","_k1"],["_Q","_b"],["_Q","_d","dash"],["_p1","_p2","ground"],["_a1","_a2","arrow"]],"circ":[{"c":"_w1","r":0.45},{"c":"_w2","r":0.45},{"c":"_b","r":0.16,"fill":true}],"ang":[{"v":"_Q","a":"_b","b":"_d","t":"θ"}],"txt":[{"at":[2.5,3.65],"t":"a"}],"w":280,"cap":"La cuerda se inclina hacia atrás: tan θ = a/g"}

> **Ejemplo:** si el carro acelera a $7{,}5\ \text{m/s}^2$, entonces $\tan\theta = \dfrac{7{,}5}{10} = \dfrac{3}{4}$ y la cuerda forma $37^\circ$ con la vertical.

**Esferita sobre la cara curva de un bloque.** Si una esferita no se mueve respecto de la superficie curva y lisa de un bloque que acelera, la normal (dirigida al centro O de la curva) hace el papel de la tensión: forma con la vertical un ángulo $\theta$ con $\tan\theta = \dfrac{a}{g}$. La esferita y el bloque tienen la misma aceleración, así que, en un piso liso, la fuerza que empuja al conjunto es $F = (M + m)\,a$.

@fig {"t":"geo","pts":{"O":[4,5.2],"_f1":[-3.2,0],"_f2":[6.4,0],"_b1":[-1.2,0],"_b2":[4,0],"_k0":[4,1.2],"_k1":[3.305,1.261],"_k2":[2.632,1.441],"_k3":[2,1.736],"_k4":[1.429,2.136],"_k5":[0.936,2.629],"_k6":[0.536,3.2],"_k7":[0.241,3.832],"_k8":[0.061,4.505],"_k9":[0,5.2],"_b4":[-1.2,5.2],"_s":[1.78,2.24],"_n":[2.68,3.44],"_w":[1.78,1.04],"_v":[4,1.2],"_F0":[-2.9,2.6],"_F1":[-1.2,2.6],"_a1":[0.4,6],"_a2":[2.6,6]},"seg":[["_f1","_f2","ground"],["_b2","_k0"],["_k9","_b4"],["_b4","_b1"],["O","_n","dash"],["O","_v","dash"],["_s","_n","force","N"],["_s","_w","force","mg"],["_F0","_F1","force"],["_a1","_a2","arrow"]],"fill":[["_b1","_b2","_k0","_k1","_k2","_k3","_k4","_k5","_k6","_k7","_k8","_k9","_b4"]],"arc":[{"c":"O","r":4,"a0":180,"a1":270}],"circ":[{"c":"_s","r":0.3,"fill":true}],"ang":[{"v":"O","a":"_n","b":"_v","t":"θ","r":1.3}],"txt":[{"at":[1.5,6.35],"t":"a"},{"at":[-2.1,3],"t":"F"},{"at":[-0.55,4.1],"t":"M"}],"labpos":{"O":"NE"},"w":300,"cap":"La normal apunta al centro O y forma θ con la vertical: tan θ = a/g"}

> **Ejemplo:** si el radio que va de la esferita al centro O forma $37^\circ$ con la vertical, $a = 10\tan 37^\circ = 10\left(\dfrac{3}{4}\right) = 7{,}5\ \text{m/s}^2$. Con $M + m = 4\ \text{kg}$, hay que empujar con $F = 4(7{,}5) = 30\ \text{N}$.

@formulas
- Segunda ley: $F_R = ma$; en la práctica, a favor $-$ en contra $= ma$
- Rozamiento: $f_k = \mu_k N$; $\ f_{s,\text{máx}} = \mu_s N$; $\ \mu_k < \mu_s$
- Fuerza oblicua: $N = mg - F\operatorname{sen}\theta$ (jalando hacia arriba); $\ N = mg + F\operatorname{sen}\theta$ (empujando hacia abajo)
- Plano inclinado: $N = mg\cos\theta$; $\ a = g(\operatorname{sen}\theta - \mu_k\cos\theta)$ bajando; $\ a = g(\operatorname{sen}\theta + \mu_k\cos\theta)$ frenando al subir; $\ \mu_s = \tan\theta$ a punto de resbalar
- Sistema: $a = \dfrac{F_{\text{a favor}} - F_{\text{en contra}}}{m_{\text{total}}}$; $\ T = (\text{masa arrastrada})\cdot a$ en piso liso
- Atwood: $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$; $\ T = \dfrac{2m_1m_2\,g}{m_1 + m_2}$
- Ascensor: $N = m(g \pm a)$; $\ $ péndulo en un carro o esferita en una superficie curva lisa: $\tan\theta = \dfrac{a}{g}$

@errores
- Olvidar una fuerza en el DCL, sobre todo el rozamiento o la componente del peso a lo largo del plano.
- Usar $f = \mu_s N$ cuando el bloque está quieto y la fuerza aplicada es menor que $\mu_s N$: el rozamiento estático solo vale lo necesario.
- Escribir $N = mg$ cuando la fuerza es oblicua o el bloque está en un plano inclinado (ahí $N = mg\cos\theta$).
- Cambiar seno por coseno en el plano: la componente que jala **hacia abajo del plano** es $mg\operatorname{sen}\theta$.
- Creer que la tensión es igual al peso del bloque colgante cuando el sistema acelera.
- Dividir entre la masa de un solo bloque cuando se pide la aceleración de todo el sistema.
- Poner el peso en lugar de la masa en $F_R = ma$ (un bloque de $50\ \text{N}$ tiene $5\ \text{kg}$).

@ejemplo De la teoría al ejercicio: caja que baja por una rampa
@q
Una caja de $4\ \text{kg}$ se suelta sobre una rampa inclinada $37^\circ$ y baja deslizando. Si el coeficiente de rozamiento cinético es $0{,}25$, ¿cuál es su aceleración y qué distancia recorre en los dos primeros segundos? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,6],"_c1":[3.36,2.52],"_c2":[4.64,3.48],"_c3":[4.04,4.28],"_c4":[2.76,3.32],"_g":[3.7,3.4],"_w":[3.7,1.2],"_n":[2.56,4.92],"_f":[4.82,4.24]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_g","_w","force","40 N"],["_g","_n","force","N"],["_g","_f","force","f"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"37°"}],"nolab":true,"w":300}
@idea
Se aplica la tarjeta **Plano inclinado**: la caja baja por un plano con rozamiento cinético, así que $a = g(\operatorname{sen}\theta - \mu_k\cos\theta)$. La palabra «se suelta» indica que parte del reposo: luego se usa MRUV.
@trad
DCL de la caja: peso $mg = 40\ \text{N}$ (vertical), normal $N$ (perpendicular al plano) y rozamiento $f$ hacia arriba del plano, porque la caja baja.

Descompón el peso. Paralela al plano: $40\operatorname{sen}37^\circ = 40(0{,}6) = 24\ \text{N}$. Perpendicular: $40\cos 37^\circ = 40(0{,}8) = 32\ \text{N}$.

Perpendicular al plano hay equilibrio: $N = 32\ \text{N}$. Entonces $f_k = 0{,}25(32) = 8\ \text{N}$.

A lo largo del plano: $24 - 8 = 4a$, de donde $a = 4\ \text{m/s}^2$.

Con MRUV desde el reposo: $d = \dfrac{1}{2}at^2 = \dfrac{1}{2}(4)(2)^2 = 8\ \text{m}$.

**Respuesta: $a = 4\ \text{m/s}^2$ y recorre $8\ \text{m}$.**
@fast
La masa se simplifica: $a = g(\operatorname{sen}37^\circ - \mu_k\cos 37^\circ) = 10(0{,}6 - 0{,}25 \cdot 0{,}8) = 10(0{,}4) = 4\ \text{m/s}^2$.

Distancia desde el reposo: $d = \dfrac{1}{2}(4)(4) = 8\ \text{m}$.

@ejemplo De la teoría al ejercicio: bloque en la mesa y bloque colgante
@q
El bloque A de $6\ \text{kg}$ está sobre una mesa horizontal ($\mu_k = 0{,}5$) y se une mediante una cuerda que pasa por una polea ideal al bloque B de $4\ \text{kg}$, que cuelga. Calcula la aceleración del sistema y la tensión de la cuerda. ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_t1":[-0.6,0],"_t2":[5,0],"_e2":[5,-3.2],"_m1":[1,0],"_m2":[3,0],"_m3":[3,1.2],"_m4":[1,1.2],"_P":[5.35,0.25],"_s1":[3,0.6],"_s2":[5.35,0.6],"_h1":[5.7,0.25],"_h2":[5.7,-1.4],"_b1":[5.25,-2.4],"_b2":[6.15,-2.4],"_b3":[6.15,-1.4],"_b4":[5.25,-1.4]},"seg":[["_t1","_t2","ground"],["_t2","_e2","ground"],["_s1","_s2"],["_h1","_h2"]],"circ":[{"c":"_P","r":0.35,"fill":true}],"fill":[["_m1","_m2","_m3","_m4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[2,0.6],"t":"A"},{"at":[5.7,-1.9],"t":"B"},{"at":[2,-0.5],"t":"μk = 0,5"}],"w":280}
@idea
Se aplica la tarjeta **Poleas: bloque colgante y máquina de Atwood**, junto con **Sistemas de bloques: una sola aceleración**. Los dos bloques tienen la misma aceleración; el rozamiento solo actúa sobre A, que está apoyado en la mesa.
@trad
DCL de A: peso $60\ \text{N}$, normal $N_A = 60\ \text{N}$, tensión $T$ hacia la polea y rozamiento $f = 0{,}5(60) = 30\ \text{N}$ en contra. DCL de B: peso $40\ \text{N}$ hacia abajo y tensión $T$ hacia arriba.

Bloque B (baja): $40 - T = 4a$.

Bloque A (avanza hacia la polea): $T - 30 = 6a$.

Suma las dos ecuaciones para eliminar $T$: $40 - 30 = 10a$, así que $a = 1\ \text{m/s}^2$.

Reemplaza en la ecuación de B: $T = 40 - 4(1) = 36\ \text{N}$.

**Respuesta: $a = 1\ \text{m/s}^2$ y $T = 36\ \text{N}$.**
@fast
Mira todo el sistema: lo que lo mueve es el peso de B ($40\ \text{N}$) y lo que lo frena es el rozamiento sobre A ($30\ \text{N}$). La masa total es $10\ \text{kg}$:

$$a = \frac{40 - 30}{10} = 1\ \text{m/s}^2$$

La cuerda arrastra a A venciendo su rozamiento: $T = 6(1) + 30 = 36\ \text{N}$.

@ejemplo De la teoría al ejercicio: un bloque encima de otro
@q
El bloque B de $2\ \text{kg}$ descansa sobre el bloque A de $3\ \text{kg}$, que está sobre un piso liso. El coeficiente de rozamiento estático entre A y B es $0{,}4$. ¿Cuál es la máxima fuerza horizontal $F$ que se puede aplicar al bloque A para que B no resbale sobre él? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_p":[-0.3,0],"_q":[9,0],"_a1":[1.5,0],"_a2":[5.5,0],"_a3":[5.5,1],"_a4":[1.5,1],"_b1":[2.6,1],"_b2":[4.2,1],"_b3":[4.2,2],"_b4":[2.6,2],"_f1":[5.5,0.8],"_f2":[7.7,0.8]},"seg":[["_p","_q","ground"],["_f1","_f2","force","F"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[3.4,1.5],"t":"B"},{"at":[2.3,0.5],"t":"A"},{"at":[0.6,-0.45],"t":"piso liso"}],"w":300}
@idea
Es el modelo **«a punto de resbalar»** de la tarjeta **Rozamiento estático y cinético**. La única fuerza horizontal sobre B es el rozamiento estático que le hace A; su valor máximo, $\mu_s N$, fija la máxima aceleración que B puede tener sin resbalar. Luego se usa **Sistemas de bloques: una sola aceleración**.
@trad
DCL de B: peso $20\ \text{N}$, normal $N_B = 20\ \text{N}$ y rozamiento estático $f_s$ hacia adelante (es lo que lo arrastra).

Para B: $f_s = 2a$. A punto de resbalar, $f_s = \mu_s N_B = 0{,}4(20) = 8\ \text{N}$, así que la aceleración máxima es $a = \dfrac{8}{2} = 4\ \text{m/s}^2$.

Con esa aceleración, los dos bloques se mueven juntos. Para todo el sistema (piso liso): $F = (3 + 2)(4) = 20\ \text{N}$.

**Respuesta: $F_{\text{máx}} = 20\ \text{N}$.**
@fast
El bloque de arriba puede acelerar como máximo $a = \mu_s g = 0{,}4(10) = 4\ \text{m/s}^2$ (su masa se simplifica). La fuerza máxima es la masa total por esa aceleración: $F = 5(4) = 20\ \text{N}$.

@ejercicio
id: f1-dinamica-e01
nivel: 1
diag: si
@q
Un bloque de $5\ \text{kg}$ es jalado sobre un piso horizontal por una fuerza horizontal de $40\ \text{N}$. Si el coeficiente de rozamiento cinético entre el bloque y el piso es $0{,}4$, determina el módulo de la aceleración del bloque. ($g = 10\ \text{m/s}^2$)
@opts
A) $0{,}4\ \text{m/s}^2$
B) $4\ \text{m/s}^2$
C) $7{,}6\ \text{m/s}^2$
D) $8\ \text{m/s}^2$
E) $12\ \text{m/s}^2$
@ans B
@idea
Tarjeta **Rozamiento estático y cinético**: el bloque desliza, así que el rozamiento es cinético, $f_k = \mu_k N$, y se opone a la fuerza. Luego, **segunda ley**: a favor menos en contra igual a $ma$.
@pista
Primero calcula la normal y el rozamiento; después resta.
@trad
DCL: fuerza $40\ \text{N}$ hacia adelante, rozamiento hacia atrás, peso $50\ \text{N}$ hacia abajo y normal hacia arriba.

Vertical: $N = mg = 50\ \text{N}$. Rozamiento: $f_k = 0{,}4(50) = 20\ \text{N}$.

Horizontal: $40 - 20 = 5a$, de donde $a = 4\ \text{m/s}^2$.

**Respuesta: $4\ \text{m/s}^2$ (B).** Si olvidas el rozamiento obtienes $8$ (D); si lo sumas, $12$ (E).
@fast
Divide todo entre la masa: $a = \dfrac{F}{m} - \mu_k g = \dfrac{40}{5} - 0{,}4(10) = 8 - 4 = 4\ \text{m/s}^2$.

@ejercicio
id: f1-dinamica-e02
nivel: 1
@q
Un ropero de $40\ \text{kg}$ descansa sobre un piso horizontal. Los coeficientes de rozamiento entre el ropero y el piso son $\mu_s = 0{,}5$ y $\mu_k = 0{,}3$. Si lo empujas horizontalmente con una fuerza de $150\ \text{N}$, ¿cuánto vale la fuerza de rozamiento sobre el ropero? ($g = 10\ \text{m/s}^2$)
@opts
A) $0$
B) $50\ \text{N}$
C) $120\ \text{N}$
D) $150\ \text{N}$
E) $200\ \text{N}$
@ans D
@idea
Tarjeta **Rozamiento estático y cinético**: antes de usar una fórmula hay que saber si el ropero se mueve. Se compara la fuerza aplicada con el rozamiento estático máximo $\mu_s N$.
@pista
¿Alcanzan $150\ \text{N}$ para vencer al rozamiento estático máximo?
@trad
La normal es el peso: $N = 40(10) = 400\ \text{N}$.

Rozamiento estático máximo: $f_{s,\text{máx}} = 0{,}5(400) = 200\ \text{N}$.

Como $150\ \text{N} < 200\ \text{N}$, el ropero **no se mueve**. Está en equilibrio y el rozamiento estático equilibra a tu empujón: $f_s = 150\ \text{N}$.

**Respuesta: $150\ \text{N}$ (D).** $200\ \text{N}$ (E) es solo el valor máximo posible y $120\ \text{N}$ (C) sería el rozamiento cinético si deslizara.
@fast
Regla: si $F < \mu_s N$, el rozamiento es igual a la fuerza aplicada. Aquí $150 < 200$, entonces $f = 150\ \text{N}$.

@ejercicio
id: f1-dinamica-e03
nivel: 2
diag: si
@q
Los bloques A, de $6\ \text{kg}$, y B, de $4\ \text{kg}$, están en contacto sobre un piso horizontal liso. Una fuerza horizontal $F = 50\ \text{N}$ empuja al bloque A como se muestra. ¿Con qué fuerza empuja A al bloque B?

@fig {"t":"geo","pts":{"_p":[-0.3,0],"_q":[8,0],"_a1":[2.2,0],"_a2":[4.2,0],"_a3":[4.2,1.5],"_a4":[2.2,1.5],"_b1":[4.2,0],"_b2":[5.7,0],"_b3":[5.7,1.1],"_b4":[4.2,1.1],"_f1":[0.2,0.75],"_f2":[2.2,0.75]},"seg":[["_p","_q","ground"],["_f1","_f2","force"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[3.2,0.75],"t":"A"},{"at":[4.95,0.55],"t":"B"},{"at":[1.2,1.15],"t":"F"}],"w":280}
@opts
A) $20\ \text{N}$
B) $30\ \text{N}$
C) $25\ \text{N}$
D) $50\ \text{N}$
E) $10\ \text{N}$
@ans A
@idea
Tarjeta **Sistemas de bloques: una sola aceleración**. Los bloques se mueven juntos: primero la aceleración de todo el sistema y luego la fuerza de contacto aislando a B, que es el bloque más simple (solo lo empuja A).
@trad
Todo el sistema (la fuerza de contacto es interna y se cancela): $a = \dfrac{50}{6 + 4} = 5\ \text{m/s}^2$.

DCL de B en la horizontal: solo actúa la fuerza de contacto $R$ que le hace A.

Segunda ley en B: $R = 4(5) = 20\ \text{N}$.

**Respuesta: $20\ \text{N}$ (A).** $30\ \text{N}$ (B) es la fuerza neta sobre A, no la de contacto.
@fast
El bloque de adelante recibe la parte de $F$ proporcional a su masa: $R = 50 \cdot \dfrac{4}{10} = 20\ \text{N}$.

@ejercicio
id: f1-dinamica-e04
nivel: 2
@q
Un bloque se lanza hacia arriba por un plano inclinado $37^\circ$ con una rapidez de $12\ \text{m/s}$. Si el coeficiente de rozamiento cinético entre el bloque y el plano es $0{,}5$, ¿qué distancia recorre sobre el plano hasta detenerse? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,6],"_c1":[1.84,1.38],"_c2":[2.96,2.22],"_c3":[2.42,2.94],"_c4":[1.3,2.1],"_v1":[2.69,2.58],"_v2":[4.29,3.78]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_v1","_v2","arrow"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"37°"}],"txt":[{"at":[3.07,3.74],"t":"v₀"}],"nolab":true,"w":280}
@opts
A) $36\ \text{m}$
B) $12\ \text{m}$
C) $7{,}2\ \text{m}$
D) $14{,}4\ \text{m}$
E) $8\ \text{m}$
@ans C
@idea
Tarjeta **Plano inclinado**, caso «sube por inercia y frena»: el peso (su componente paralela) y el rozamiento apuntan hacia abajo del plano y **se suman**: $a = g(\operatorname{sen}\theta + \mu_k\cos\theta)$. Luego, MRUV hasta $v = 0$.
@pista
Mientras sube, ¿hacia dónde apunta el rozamiento?
@trad
DCL mientras sube: componente del peso $mg\operatorname{sen}37^\circ$ hacia abajo del plano, rozamiento $\mu_k mg\cos 37^\circ$ también hacia abajo del plano (se opone a la subida) y la normal $mg\cos 37^\circ$.

Segunda ley a lo largo del plano: $mg\operatorname{sen}37^\circ + \mu_k mg\cos 37^\circ = ma$, de donde

$$a = 10(0{,}6 + 0{,}5 \cdot 0{,}8) = 10(1) = 10\ \text{m/s}^2 \quad \text{(desaceleración)}$$

MRUV hasta detenerse: $0 = 12^2 - 2(10)d$, así que $d = \dfrac{144}{20} = 7{,}2\ \text{m}$.

**Respuesta: $7{,}2\ \text{m}$ (C).** Si restas el rozamiento ($a = 2$) sale $36\ \text{m}$ (A); sin rozamiento ($a = 6$), $12\ \text{m}$ (B).
@fast
Distancia de frenado: $d = \dfrac{v_0^2}{2g(\operatorname{sen}\theta + \mu_k\cos\theta)} = \dfrac{144}{2(10)(1)} = 7{,}2\ \text{m}$.

@ejercicio
id: f1-dinamica-e05
nivel: 2
@q
En la máquina de Atwood de la figura cuelgan bloques de $7\ \text{kg}$ y $3\ \text{kg}$ de una cuerda ideal que pasa por una polea sin fricción. Determina la tensión de la cuerda cuando el sistema se mueve. ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_t1":[-0.6,4.8],"_t2":[2.6,4.8],"_ax":[1,4.8],"_P":[1,3.8],"_l1":[0.3,3.8],"_l2":[0.3,1.6],"_r1":[1.7,3.8],"_r2":[1.7,1.6],"_a1":[-0.25,0.4],"_a2":[0.85,0.4],"_a3":[0.85,1.6],"_a4":[-0.25,1.6],"_b1":[1.3,0.8],"_b2":[2.1,0.8],"_b3":[2.1,1.6],"_b4":[1.3,1.6]},"seg":[["_t2","_t1","ground"],["_ax","_P"],["_l1","_l2"],["_r1","_r2"]],"circ":[{"c":"_P","r":0.7,"fill":true}],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[0.3,1],"t":"7 kg"},{"at":[1.7,1.2],"t":"3 kg"}],"w":170}
@opts
A) $28\ \text{N}$
B) $30\ \text{N}$
C) $50\ \text{N}$
D) $70\ \text{N}$
E) $42\ \text{N}$
@ans E
@idea
Tarjeta **Poleas: bloque colgante y máquina de Atwood**. El bloque de $7\ \text{kg}$ baja y el de $3\ \text{kg}$ sube con la misma aceleración; la tensión queda entre los dos pesos.
@trad
DCL: sobre cada bloque actúan su peso y la tensión $T$ hacia arriba.

Bloque de $7\ \text{kg}$ (baja): $70 - T = 7a$. Bloque de $3\ \text{kg}$ (sube): $T - 30 = 3a$.

Suma las ecuaciones: $40 = 10a$, entonces $a = 4\ \text{m/s}^2$.

Reemplaza en la segunda: $T = 30 + 3(4) = 42\ \text{N}$.

**Respuesta: $42\ \text{N}$ (E).** La tensión no es ninguno de los pesos ($70$ ni $30\ \text{N}$): está entre ellos.
@fast
$T = \dfrac{2m_1m_2\,g}{m_1 + m_2} = \dfrac{2(7)(3)(10)}{10} = 42\ \text{N}$. Descarte rápido: la tensión debe estar entre $30$ y $70\ \text{N}$ y no ser su promedio, porque el bloque pesado está acelerando.

@ejercicio
id: f1-dinamica-e06
nivel: 2
@q
Un bloque de $5\ \text{kg}$ cuelga de un dinamómetro sujeto al techo de un ascensor. El ascensor **baja frenando** con una desaceleración de $3\ \text{m/s}^2$. ¿Qué valor marca el dinamómetro? ($g = 10\ \text{m/s}^2$)
@opts
A) $35\ \text{N}$
B) $65\ \text{N}$
C) $50\ \text{N}$
D) $15\ \text{N}$
E) $13\ \text{N}$
@ans B
@idea
Tarjeta **Ascensores y aceleración horizontal**. El dinamómetro marca la tensión, no el peso. Lo que decide es el **sentido de la aceleración**: si baja frenando, la aceleración apunta hacia arriba.
@pista
Si el ascensor baja cada vez más lento, ¿hacia dónde apunta la aceleración?
@trad
El ascensor se mueve hacia abajo pero frena: la velocidad apunta hacia abajo y la aceleración hacia **arriba**, con $a = 3\ \text{m/s}^2$.

DCL del bloque: tensión $T$ hacia arriba y peso $50\ \text{N}$ hacia abajo.

Segunda ley (a favor de la aceleración, hacia arriba): $T - 50 = 5(3)$, así que $T = 65\ \text{N}$.

**Respuesta: $65\ \text{N}$ (B).** Si tomas la aceleración hacia abajo porque «baja», obtienes $35\ \text{N}$ (A), la trampa.
@fast
«Baja frenando» equivale a «sube acelerando»: $T = m(g + a) = 5(13) = 65\ \text{N}$.

@ejercicio
id: f1-dinamica-e07
nivel: 3
@q
Un bloque de $2\ \text{kg}$ descansa en un piso horizontal áspero. Una fuerza horizontal constante $F$ lo empuja durante $4\ \text{s}$ y luego deja de actuar. La gráfica muestra cómo cambia la rapidez del bloque. Determina el valor de $F$. ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[6.8,0],"_y":[0,4.4],"_p":[2.4,3.6],"_q":[6,0],"_px":[2.4,0],"_py":[0,3.6]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_o","_p","accent"],["_p","_q","accent"],["_p","_px","dash"],["_p","_py","dash"]],"txt":[{"at":[-0.4,3.6],"t":"12"},{"at":[2.4,-0.4],"t":"4"},{"at":[6,-0.4],"t":"10"},{"at":[-0.25,-0.35],"t":"0"},{"at":[0.75,4.55],"t":"v (m/s)"},{"at":[6.85,-0.4],"t":"t (s)"}],"w":280}
@opts
A) $2\ \text{N}$
B) $4\ \text{N}$
C) $6\ \text{N}$
D) $10\ \text{N}$
E) $5\ \text{N}$
@ans D
@idea
**Segunda ley** con una gráfica $v$–$t$: la pendiente de cada tramo es la aceleración. En el segundo tramo solo actúa el rozamiento (tarjeta **Rozamiento estático y cinético**), y de ahí sale su valor; con el primer tramo se halla $F$.
@pista
Empieza por el tramo de 4 s a 10 s: ¿qué fuerza frena al bloque?
@trad
Pendientes de la gráfica. Primer tramo: $a_1 = \dfrac{12 - 0}{4} = 3\ \text{m/s}^2$. Segundo tramo: $a_2 = \dfrac{12 - 0}{10 - 4} = 2\ \text{m/s}^2$ (frenado).

Segundo tramo, DCL: solo el rozamiento actúa en la horizontal. Segunda ley: $f_k = 2(2) = 4\ \text{N}$.

Primer tramo, DCL: $F$ hacia adelante y el mismo rozamiento hacia atrás. Segunda ley: $F - 4 = 2(3)$, entonces $F = 10\ \text{N}$.

**Respuesta: $10\ \text{N}$ (D).** Con solo $ma_1$ saldría $6\ \text{N}$ (C), olvidando el rozamiento.
@fast
El rozamiento es $m a_2$, así que $F = m(a_1 + a_2) = 2(3 + 2) = 10\ \text{N}$. No hace falta calcular $\mu_k$.

@ejercicio
id: f1-dinamica-e08
nivel: 3
@q
Un carrito acelera sobre una pista horizontal y lleva un pequeño bloque de masa $m$ apoyado en su cara delantera vertical, sin otro sostén, como muestra la figura. Si el coeficiente de rozamiento estático entre el bloque y el carrito es $0{,}4$, ¿cuál es la **mínima** aceleración del carrito para que el bloque no caiga? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_k1":[0,0.7],"_k2":[4.5,0.7],"_k3":[4.5,2.7],"_k4":[0,2.7],"_w1":[0.9,0.45],"_w2":[3.6,0.45],"_b1":[4.5,1.4],"_b2":[5.5,1.4],"_b3":[5.5,2.4],"_b4":[4.5,2.4],"_p1":[-0.5,0],"_p2":[6.5,0],"_a1":[1.2,3.3],"_a2":[3.4,3.3]},"seg":[["_k1","_k2"],["_k2","_k3"],["_k3","_k4"],["_k4","_k1"],["_p1","_p2","ground"],["_a1","_a2","arrow"]],"circ":[{"c":"_w1","r":0.45},{"c":"_w2","r":0.45}],"fill":[["_b1","_b2","_b3","_b4"]],"txt":[{"at":[2.3,3.65],"t":"a"},{"at":[5,1.9],"t":"m"}],"w":260}
@opts
A) $25\ \text{m/s}^2$
B) $4\ \text{m/s}^2$
C) $10\ \text{m/s}^2$
D) $14\ \text{m/s}^2$
E) $16{,}7\ \text{m/s}^2$
@ans A
@idea
Combina **Ascensores y aceleración horizontal** con **Rozamiento estático y cinético**. La cara del carrito empuja al bloque hacia adelante (esa normal le da la aceleración) y el rozamiento estático, que es vertical, sostiene su peso. «Mínima aceleración» es el caso «a punto de resbalar».
@pista
La normal aquí es horizontal y vale $ma$. ¿Qué fuerza vertical impide que el bloque caiga?
@trad
DCL del bloque: normal $N$ horizontal hacia adelante (la ejerce el carrito), peso $mg$ hacia abajo y rozamiento estático $f_s$ hacia arriba.

Horizontal (dirección de la aceleración): $N = ma$.

Vertical (equilibrio): $f_s = mg$. Para que no caiga se necesita $f_s \le \mu_s N$, es decir, $mg \le \mu_s\, ma$.

Despeja: $a \ge \dfrac{g}{\mu_s} = \dfrac{10}{0{,}4} = 25\ \text{m/s}^2$. La mínima es $25\ \text{m/s}^2$.

**Respuesta: $25\ \text{m/s}^2$ (A).** Multiplicar en lugar de dividir da $4\ \text{m/s}^2$ (B).
@fast
En una pared que acelera, la normal hace el papel del peso y el peso el de la fuerza a vencer: $a_{\text{mín}} = \dfrac{g}{\mu_s} = 25\ \text{m/s}^2$. Control: con $\mu_s < 1$ la respuesta debe ser **mayor** que $g$, lo que descarta B y C.
