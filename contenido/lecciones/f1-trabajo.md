@leccion f1-trabajo
titulo: Trabajo, potencia y eficiencia
resumen: Aprenderás a calcular el trabajo de una fuerza constante y el de una fuerza variable con la gráfica fuerza–posición, el trabajo neto, la potencia de motores y bombas, y su eficiencia, con los modelos que más pregunta la UNCP.
prerrequisitos: f1-dinamica, f1-vectores

@examen
En el bloque de ciencias de las Áreas I y II este tema aparece casi en cada examen, con datos directos y a veces con una gráfica. Los modelos que se repiten son:

- **Gráfica $F$–$x$.** El trabajo es el área bajo la gráfica (triángulos y trapecios). A veces piden el trabajo solo entre dos posiciones: entonces primero hallas la fuerza en esas posiciones con la ecuación de la recta. Si la fuerza forma un ángulo $\theta$ con el desplazamiento, el trabajo es el área por $\cos\theta$.
- **Resorte.** Trabajo para estirarlo o comprimirlo, $W = \frac{1}{2}kx^2$, y proporciones: si la deformación se duplica, el trabajo se cuadruplica.
- **Potencia de una bomba o de un motor.** Litros de agua elevados a cierta altura en cierto tiempo ($P = mgh/t$, a veces en HP) o una carga que sube con velocidad constante ($P = Fv$).
- **Poleas con velocidad constante.** Con o sin polea móvil, el trabajo de la fuerza que sube la carga es $mgh$: lo que se gana en fuerza se pierde en recorrido.
- **Eficiencia.** Un motor de 80 % de eficiencia: la potencia útil es $0{,}8$ por la potencia que recibe.
- **Fuerza en componentes** $(F_x\,\vec{i} + F_y\,\vec{j})$ sobre un bloque que solo puede moverse a lo largo del eje $x$: solo trabaja $F_x$.
- **Trabajo neto y rapidez**, con el teorema del trabajo y la energía (lo desarrolla la lección de energía).

La técnica que gana puntos: identifica **qué fuerza** y **qué desplazamiento**; el ángulo entre ellos decide el signo del trabajo.

@teoria Trabajo de una fuerza constante
Una fuerza realiza **trabajo** cuando desplaza el cuerpo sobre el que actúa. Si la fuerza es constante y forma un ángulo $\theta$ con el desplazamiento $d$:

$$W = F\,d\cos\theta$$

- $W$ en joules (J): $1\ \text{J} = 1\ \text{N}\cdot\text{m}$.
- Solo trabaja la componente de la fuerza paralela al desplazamiento, $F\cos\theta$; la componente perpendicular no trabaja.

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[10,0],"_i1":[0.8,0],"_i2":[2.4,0],"_i3":[2.4,1.3],"_i4":[0.8,1.3],"_m1":[5.6,0],"_m2":[7.2,0],"_m3":[7.2,1.3],"_m4":[5.6,1.3],"_g":[6.4,0.65],"_F":[8.48,2.21],"_h":[8.9,0.65],"_d1":[1.6,1.9],"_d2":[6.4,1.9]},"seg":[["_p","_q","ground"],["_i1","_i4","dash"],["_i4","_i3","dash"],["_i3","_i2","dash"],["_g","_h","dash"],["_g","_F","force","F"],["_d1","_d2","arrow"]],"fill":[["_m1","_m2","_m3","_m4"]],"ang":[{"v":"_g","a":"_h","b":"_F","t":"θ"}],"txt":[{"at":[4,2.3],"t":"d"}],"w":320,"cap":"W = F d cos θ: solo trabaja la componente F cos θ"}

| Ángulo entre $F$ y $d$ | Trabajo | Ejemplo |
|---|---|---|
| $\theta = 0^\circ$ | $W = Fd$, positivo | jalar en la dirección del movimiento |
| $0^\circ < \theta < 90^\circ$ | positivo | jalar con una cuerda inclinada |
| $\theta = 90^\circ$ | $W = 0$ | la normal en un piso horizontal |
| $\theta = 180^\circ$ | $W = -Fd$, negativo | el rozamiento |

> **Ejemplo:** jalas un carrito con una fuerza de $50\ \text{N}$ que forma $37^\circ$ con la horizontal y lo desplazas $4\ \text{m}$: $W = 50(4)(0{,}8) = 160\ \text{J}$. Si jalaras horizontalmente con la misma fuerza: $W = 50(4) = 200\ \text{J}$.

**Fuerza en componentes.** Si $\vec{F} = (F_x\,\vec{i} + F_y\,\vec{j})$ y el cuerpo se desplaza solo a lo largo del eje $x$, únicamente trabaja $F_x$: $W = F_x\,\Delta x$.

> **Ejemplo:** la fuerza $\vec{F} = (30\,\vec{i} + 40\,\vec{j})\ \text{N}$ desplaza un bloque $2\ \text{m}$ a lo largo del eje $x$: $W = 30(2) = 60\ \text{J}$. Comprueba: $F = 50\ \text{N}$ y $\cos\theta = \dfrac{30}{50} = 0{,}6$, así que $W = 50(2)(0{,}6) = 60\ \text{J}$.

> **Ojo:** el trabajo es un escalar (no tiene dirección), pero sí tiene signo. Si el cuerpo no se mueve, ninguna fuerza trabaja, aunque sea grande: sostener una mochila quieta no es trabajo mecánico.

@teoria Trabajo del peso, de la normal y del rozamiento
Estas tres fuerzas aparecen en casi todos los problemas; conviene saber de memoria cuánto trabajan:

- **Normal** (y toda fuerza perpendicular al movimiento): $W_N = 0$. Lo mismo pasa con la fuerza centrípeta en un MCU.
- **Peso:** solo importa el cambio de altura $h$, no el camino: $W_{\text{peso}} = -mgh$ si el cuerpo sube y $+mgh$ si baja.
- **Rozamiento cinético:** se opone al deslizamiento, $W_f = -f_k\,d = -\mu_k N d$.
- **Subir con velocidad constante:** la fuerza que levanta vale lo mismo que el peso, así que $W_F = +mgh$. Con poleas ideales también: si una polea móvil reduce la fuerza a la mitad, el punto donde jalas recorre el doble.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,6],"_c1":[5.04,3.78],"_c2":[6.16,4.62],"_c3":[5.62,5.34],"_c4":[4.5,4.5],"_g":[5.33,4.56],"_w":[5.33,2.66],"_n":[4.37,5.84],"_b":[5.6,4.2],"_hb":[5.6,0],"_a0":[-0.54,0.72],"_a1":[4.77,4.14]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_g","_w","force","mg"],["_g","_n","force","N"],["_b","_hb","dash"],["_a0","_a1","arrow"]],"fill":[["_c1","_c2","_c3","_c4"]],"len":[["_b","_hb","h"]],"txt":[{"at":[1.33,2.56],"t":"d"}],"nolab":true,"w":300,"cap":"Al subir, el peso hace W = −mgh; la normal no trabaja"}

> **Ejemplo:** una maleta de $2\ \text{kg}$ sube $3\ \text{m}$ de altura por una rampa: $W_{\text{peso}} = -2(10)(3) = -60\ \text{J}$, sea cual sea la longitud de la rampa. Para subir una caja de $3\ \text{kg}$ hasta $6\ \text{m}$ con velocidad constante, la fuerza hace $W_F = 3(10)(6) = 180\ \text{J}$; con una polea móvil jalas con $15\ \text{N}$ a lo largo de $12\ \text{m}$ de cuerda y $W_F = 15(12) = 180\ \text{J}$, lo mismo.

> **Ejemplo:** arrastras una caja de $5\ \text{kg}$ a lo largo de $6\ \text{m}$ sobre un piso con $\mu_k = 0{,}2$: $f_k = 0{,}2(50) = 10\ \text{N}$ y $W_f = -10(6) = -60\ \text{J}$.

> **Ojo:** en un plano inclinado, para el peso usa la altura $h = d\operatorname{sen}\theta$ (no la distancia $d$ recorrida sobre el plano) y, para el rozamiento, la normal $N = mg\cos\theta$.

@teoria Trabajo neto
El **trabajo neto** (o total) es la suma de los trabajos de todas las fuerzas. Si las fuerzas son constantes, también es el trabajo de la fuerza resultante:

$$W_{\text{neto}} = W_1 + W_2 + \cdots = F_R\,d$$

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[9,0],"_m1":[3.8,0],"_m2":[5.2,0],"_m3":[5.2,1.4],"_m4":[3.8,1.4],"_g":[4.5,0.7],"_a":[7.8,0.7],"_b":[3,0.7],"_n":[4.5,2.4],"_w":[4.5,-1],"_d1":[5.6,2.6],"_d2":[8.6,2.6]},"seg":[["_p","_q","ground"],["_g","_a","force","30 N"],["_g","_b","force","f"],["_g","_n","force","N"],["_g","_w","force","mg"],["_d1","_d2","arrow"]],"fill":[["_m1","_m2","_m3","_m4"]],"txt":[{"at":[7.1,2.95],"t":"d = 10 m"},{"at":[5.9,1.7],"t":"4 kg"}],"w":320,"cap":"W neto = W_F + W_f + W_N + W_peso"}

> **Ejemplo:** un bloque de $4\ \text{kg}$ es jalado $10\ \text{m}$ por una fuerza horizontal de $30\ \text{N}$ sobre un piso con $\mu_k = 0{,}25$. Trabajos: $W_F = 30(10) = 300\ \text{J}$; $W_f = -0{,}25(40)(10) = -100\ \text{J}$; $W_N = W_{\text{peso}} = 0$. Neto: $300 - 100 = 200\ \text{J}$. Por el otro camino: $F_R = 30 - 10 = 20\ \text{N}$ y $W_{\text{neto}} = 20(10) = 200\ \text{J}$.

| Trabajo neto | La rapidez del cuerpo |
|---|---|
| positivo | aumenta |
| cero | no cambia (reposo o MRU) |
| negativo | disminuye |

Más aún, el trabajo neto es igual al cambio de la energía cinética (teorema del trabajo y la energía, que se desarrolla en la lección de energía):

$$W_{\text{neto}} = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_0^2$$

> **Ejemplo:** si el bloque anterior partió del reposo, $\dfrac{1}{2}(4)v^2 = 200$, de donde $v = 10\ \text{m/s}$. Con cinemática sale lo mismo: $a = \dfrac{20}{4} = 5\ \text{m/s}^2$ y $v^2 = 2(5)(10) = 100$.

@teoria Trabajo en la gráfica F–x
Si la fuerza cambia con la posición, no se puede usar $W = Fd$. En una gráfica fuerza–posición, el trabajo es el **área** entre la gráfica y el eje $x$: positiva por encima del eje y negativa por debajo.

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[7.4,0],"_y0":[0,0],"_y":[0,5],"_a":[4,4],"_b":[6,4],"_c":[6,0],"_ay":[0,4],"_ax":[4,0]},"seg":[["_o","_x","arrow"],["_y0","_y","arrow"],["_o","_a","accent"],["_a","_b","accent"],["_b","_c","dash"],["_ay","_a","dash"],["_a","_ax","dash"]],"txt":[{"at":[-0.3,-0.35],"t":"0"},{"at":[7.5,-0.42],"t":"x (m)"},{"at":[0.85,5.25],"t":"F (N)"},{"at":[-0.45,4],"t":"20"},{"at":[4,-0.42],"t":"4"},{"at":[6,-0.42],"t":"6"},{"at":[2.9,1.1],"t":"W = área"}],"fill":[["_o","_a","_b","_c"]],"w":280,"cap":"W = área = 40 + 40 = 80 J"}

> **Ejemplo:** en la gráfica, la fuerza crece de $0$ a $20\ \text{N}$ en los primeros $4\ \text{m}$ y luego se mantiene en $20\ \text{N}$ hasta $x = 6\ \text{m}$: $W = \dfrac{1}{2}(4)(20) + 2(20) = 40 + 40 = 80\ \text{J}$.

> **Ojo:** si la fuerza de la gráfica forma un ángulo $\theta$ con el desplazamiento, solo trabaja su componente $F\cos\theta$ y $W = (\text{área})\cos\theta$. Si en la gráfica anterior la fuerza jalara a $37^\circ$ sobre la horizontal de un bloque que avanza por el piso: $W = 80(0{,}8) = 64\ \text{J}$.

**El resorte.** La fuerza para estirar o comprimir un resorte crece con la deformación $x$ (ley de Hooke): $F = kx$, donde $k$ es la constante del resorte (N/m). Su gráfica es una recta que pasa por el origen y el área es un triángulo:

$$W = \frac{1}{2}\,k\,x^2 \qquad\text{y, de } x_1 \text{ a } x_2:\qquad W = \frac{1}{2}\,k\,(x_2^2 - x_1^2)$$

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[6.2,0],"_y0":[0,0],"_y":[0,5.4],"_e":[5,5],"_p1":[2,2],"_p2":[4,4],"_x1":[2,0],"_x2":[4,0],"_y1":[0,2],"_y2":[0,4]},"seg":[["_o","_x","arrow"],["_y0","_y","arrow"],["_o","_e","accent"],["_p1","_x1","dash"],["_p2","_x2","dash"],["_y1","_p1","dash"],["_y2","_p2","dash"]],"txt":[{"at":[-0.3,-0.35],"t":"0"},{"at":[6.3,-0.42],"t":"x (cm)"},{"at":[0.85,5.65],"t":"F (N)"},{"at":[2,-0.42],"t":"10"},{"at":[4,-0.42],"t":"20"},{"at":[-0.45,2],"t":"20"},{"at":[-0.45,4],"t":"40"},{"at":[1.45,0.5],"t":"1 J"},{"at":[3.1,1.25],"t":"3 J"},{"at":[5.35,4.55],"t":"F = kx"}],"fill":[["_o","_p1","_x1"]],"shade":[["_x1","_p1","_p2","_x2"]],"w":260,"cap":"k = 200 N/m: de 0 a 10 cm, 1 J; de 10 a 20 cm, 3 J"}

> **Ejemplo:** con $k = 200\ \text{N/m}$, para estirar el resorte $10\ \text{cm}$ desde su longitud natural: $W = \dfrac{1}{2}(200)(0{,}1)^2 = 1\ \text{J}$. Para estirarlo de $10\ \text{cm}$ a $20\ \text{cm}$: $W = \dfrac{1}{2}(200)(0{,}2^2 - 0{,}1^2) = 3\ \text{J}$, el triple, aunque la deformación aumentó lo mismo.

> **Ojo:** la deformación va en metros y se eleva al cuadrado. Si la deformación se duplica, el trabajo se cuadruplica, pero la fuerza solo se duplica.

@teoria Potencia
La **potencia** mide la rapidez con que se realiza un trabajo:

$$P = \frac{W}{t} \qquad\text{y, si la fuerza va en la dirección de la velocidad:}\qquad P = F\,v$$

- Unidad: el watt, $1\ \text{W} = 1\ \text{J/s}$; $1\ \text{kW} = 1000\ \text{W}$; $1\ \text{HP} \approx 746\ \text{W}$.
- El kilowatt-hora es una unidad de **energía**, no de potencia: $1\ \text{kW}\cdot\text{h} = 1000\ \text{W} \cdot 3600\ \text{s} = 3{,}6\times10^6\ \text{J}$.

@fig {"t":"geo","pts":{"_t1":[2.8,5],"_t2":[-0.2,5],"_s":[1,5],"_P":[1,4.3],"_r1":[1.4,4.3],"_r2":[1.4,2],"_m1":[0.8,1],"_m2":[2,1],"_m3":[2,2],"_m4":[0.8,2],"_T":[1.4,3.3],"_g":[1.4,1.5],"_w":[1.4,0.1],"_v1":[2.7,1.1],"_v2":[2.7,2.5]},"seg":[["_t1","_t2","ground"],["_s","_P"],["_r1","_r2"],["_r2","_T","force","T"],["_g","_w","force","mg"],["_v1","_v2","arrow"]],"circ":[{"c":"_P","r":0.4,"fill":true}],"fill":[["_m1","_m2","_m3","_m4"]],"txt":[{"at":[3.05,1.8],"t":"v"}],"w":150,"cap":"Velocidad constante: T = mg y P = T v"}

> **Ejemplo:** un motor realiza $6000\ \text{J}$ de trabajo en $20\ \text{s}$: $P = \dfrac{6000}{20} = 300\ \text{W}$. Una grúa sube una carga de $500\ \text{kg}$ con velocidad constante de $0{,}4\ \text{m/s}$: $F = mg = 5000\ \text{N}$ y $P = 5000(0{,}4) = 2000\ \text{W} = 2\ \text{kW}$.

> **Ejemplo:** un litro de agua tiene $1\ \text{kg}$ de masa. Una bomba sube $600\ \text{L}$ de agua hasta un tanque a $15\ \text{m}$ de altura en $2\ \text{min}$: $W = 600(10)(15) = 90\,000\ \text{J}$ y $P = \dfrac{90\,000}{120} = 750\ \text{W}$, más o menos $1\ \text{HP}$.

> **Ejemplo:** una terma de $1{,}5\ \text{kW}$ encendida durante $4\ \text{h}$ consume $1{,}5(4) = 6\ \text{kW}\cdot\text{h}$ de energía.

> **Ojo:** $P = Fv$ da la potencia en un instante. Si la rapidez cambia, la potencia media es $W/t$; con fuerza constante, también es $F$ por la rapidez media.

@teoria Eficiencia
Ninguna máquina aprovecha toda la energía que recibe: una parte se pierde como calor, ruido o rozamiento. La **eficiencia** (o rendimiento) $\eta$ compara lo que la máquina entrega con lo que recibe:

$$\eta = \frac{P_{\text{útil}}}{P_{\text{entregada}}} \times 100\,\%, \qquad P_{\text{entregada}} = P_{\text{útil}} + P_{\text{perdida}}$$

@fig {"t":"geo","pts":{"_b1":[3,0],"_b2":[5.4,0],"_b3":[5.4,1.6],"_b4":[3,1.6],"_i1":[0,0.8],"_i2":[3,0.8],"_o1":[5.4,0.8],"_o2":[8.4,0.8],"_l1":[4.2,0],"_l2":[4.2,-1.4]},"seg":[["_i1","_i2","arrow"],["_o1","_o2","arrow"],["_l1","_l2","arrow"]],"fill":[["_b1","_b2","_b3","_b4"]],"txt":[{"at":[4.2,0.8],"t":"Motor"},{"at":[1.5,1.2],"t":"P entregada"},{"at":[6.9,1.2],"t":"P útil"},{"at":[4.2,-1.85],"t":"P perdida (calor)"}],"w":320,"cap":"η = P útil / P entregada"}

> **Ejemplo:** un motor recibe $2\ \text{kW}$ y entrega $1{,}5\ \text{kW}$: $\eta = \dfrac{1{,}5}{2} = 0{,}75 = 75\,\%$, y pierde $0{,}5\ \text{kW}$. Si un motor de $60\,\%$ debe entregar $3\ \text{kW}$ útiles, necesita recibir $\dfrac{3}{0{,}6} = 5\ \text{kW}$.

**Máquinas en serie.** Si un motor acciona otra máquina, las eficiencias se multiplican: $\eta_{\text{total}} = \eta_1\,\eta_2$.

> **Ejemplo:** un motor de $80\,\%$ acciona una bomba de $75\,\%$: $\eta_{\text{total}} = 0{,}8(0{,}75) = 0{,}6 = 60\,\%$.

> **Ojo:** la eficiencia siempre es menor que $100\,\%$. Si te sale una potencia útil mayor que la entregada, dividiste al revés: $P_{\text{entregada}} = \dfrac{P_{\text{útil}}}{\eta}$.

@formulas
- Fuerza constante: $W = Fd\cos\theta$; $\ $ en componentes, si el cuerpo se mueve a lo largo del eje $x$: $W = F_x\,\Delta x$
- Peso: $W = -mgh$ al subir y $+mgh$ al bajar; $\ $ normal: $W = 0$; $\ $ rozamiento: $W = -\mu_k N d$
- Trabajo neto: $W_{\text{neto}} = \sum W = F_R\,d = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_0^2$
- Gráfica $F$–$x$: $W = $ área (positiva sobre el eje, negativa debajo); $\ $ si $F$ forma $\theta$ con el desplazamiento: $W = (\text{área})\cos\theta$; $\ $ resorte: $W = \frac{1}{2}k(x_2^2 - x_1^2)$
- Potencia: $P = \dfrac{W}{t}$; $\ P = Fv$; $\ 1\ \text{HP} \approx 746\ \text{W}$; $\ 1\ \text{kW}\cdot\text{h} = 3{,}6\times10^6\ \text{J}$
- Eficiencia: $\eta = \dfrac{P_{\text{útil}}}{P_{\text{entregada}}}$; $\ P_{\text{entregada}} = P_{\text{útil}} + P_{\text{perdida}}$; $\ $ en serie, $\eta = \eta_1\eta_2$

@errores
- Olvidar el $\cos\theta$, o usar $\operatorname{sen}\theta$, cuando la fuerza es oblicua.
- Usar la distancia recorrida sobre el plano, en vez de la altura, para el trabajo del peso.
- Olvidar el signo negativo del trabajo del rozamiento, o del peso cuando el cuerpo sube.
- Calcular el rozamiento con $N = mg$ cuando la fuerza es oblicua o el plano está inclinado.
- En el resorte, usar $\frac{1}{2}k(x_2 - x_1)^2$ en lugar de $\frac{1}{2}k(x_2^2 - x_1^2)$, o dejar la deformación en centímetros.
- Confundir la potencia media ($W/t$) con la potencia en un instante ($Fv$).
- Multiplicar por la eficiencia cuando hay que dividir: $P_{\text{entregada}} = P_{\text{útil}}/\eta$.
- No convertir unidades: litros a kilogramos, minutos a segundos, $\text{kW}\cdot\text{h}$ a joules.

@ejemplo De la teoría al ejercicio: subir una caja por una rampa
@q
Una caja de $10\ \text{kg}$ es jalada con una fuerza $F$ paralela a un plano inclinado $37^\circ$ y sube $5\ \text{m}$ sobre él con velocidad constante. Si el coeficiente de rozamiento cinético es $0{,}25$, calcula el trabajo de cada fuerza sobre la caja y el trabajo neto. ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,6],"_c1":[3.04,2.28],"_c2":[4.16,3.12],"_c3":[3.62,3.84],"_c4":[2.5,3],"_g":[3.33,3.06],"_F":[5.17,4.44],"_f":[1.97,2.04],"_n":[2.31,4.42],"_w":[3.33,1.06]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_g","_F","force"],["_g","_f","force","f"],["_g","_n","force","N"],["_g","_w","force","mg"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"37°"}],"txt":[{"at":[4.9,4.8],"t":"F"}],"nolab":true,"w":300}
@idea
Se aplican las tarjetas **Trabajo del peso, de la normal y del rozamiento** y **Trabajo neto**. «Velocidad constante» significa que la fuerza resultante es cero: de ahí sale $F$, y el trabajo neto tiene que dar cero.
@trad
DCL de la caja: peso $100\ \text{N}$, normal $N$ perpendicular al plano, rozamiento $f$ hacia abajo del plano (la caja sube) y $F$ hacia arriba del plano.

Perpendicular al plano: $N = 100\cos 37^\circ = 80\ \text{N}$, así que $f = 0{,}25(80) = 20\ \text{N}$. A lo largo del plano, con velocidad constante: $F = 100\operatorname{sen}37^\circ + 20 = 60 + 20 = 80\ \text{N}$.

Trabajos con $d = 5\ \text{m}$; la caja sube una altura $h = 5\operatorname{sen}37^\circ = 3\ \text{m}$: $W_F = 80(5) = 400\ \text{J}$; $W_{\text{peso}} = -100(3) = -300\ \text{J}$; $W_f = -20(5) = -100\ \text{J}$; $W_N = 0$.

Trabajo neto: $400 - 300 - 100 + 0 = 0$.

**Respuesta: $W_F = 400\ \text{J}$, $W_{\text{peso}} = -300\ \text{J}$, $W_f = -100\ \text{J}$, $W_N = 0$ y $W_{\text{neto}} = 0$.**
@fast
Con velocidad constante el trabajo neto es cero, así que $W_F = -(W_{\text{peso}} + W_f) = 300 + 100 = 400\ \text{J}$: la fuerza «paga» la altura ganada y lo que se pierde por rozamiento.

@ejemplo De la teoría al ejercicio: gráfica fuerza–posición
@q
La gráfica muestra cómo varía con la posición una fuerza $F$ que actúa sobre un bloque a lo largo del eje $x$. ¿Qué trabajo realiza $F$ desde $x = 0$ hasta $x = 8\ \text{m}$?

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[9.2,0],"_y0":[0,-1.6],"_y":[0,3.8],"_a":[0,3],"_b":[4,3],"_c":[7,0],"_d":[8,-1],"_e":[8,0],"_bx":[4,0],"_dy":[0,-1]},"seg":[["_o","_x","arrow"],["_y0","_y","arrow"],["_a","_b","accent"],["_b","_d","accent"],["_b","_bx","dash"],["_dy","_d","dash"],["_d","_e","dash"]],"txt":[{"at":[-0.3,-0.35],"t":"0"},{"at":[9.299999999999999,-0.42],"t":"x (m)"},{"at":[0.85,4.05],"t":"F (N)"},{"at":[-0.45,3],"t":"30"},{"at":[-0.6,-1],"t":"−10"},{"at":[4,-0.42],"t":"4"},{"at":[8,0.38],"t":"8"}],"w":300}
@idea
Tarjeta **Trabajo en la gráfica F–x**: el trabajo es el área entre la gráfica y el eje $x$, positiva por encima y negativa por debajo. Primero hay que ubicar dónde la recta corta el eje.
@trad
Esquema: de $0$ a $4\ \text{m}$ la fuerza vale $30\ \text{N}$; de $4$ a $8\ \text{m}$ baja en línea recta de $30\ \text{N}$ a $-10\ \text{N}$.

Corte con el eje: la recta baja $40\ \text{N}$ en $4\ \text{m}$, o sea, $10\ \text{N}$ por metro; para bajar de $30$ a $0$ necesita $3\ \text{m}$, así que corta en $x = 7\ \text{m}$.

Áreas: rectángulo $4(30) = 120\ \text{J}$; triángulo sobre el eje entre $4$ y $7\ \text{m}$: $\dfrac{1}{2}(3)(30) = 45\ \text{J}$; triángulo bajo el eje entre $7$ y $8\ \text{m}$: $-\dfrac{1}{2}(1)(10) = -5\ \text{J}$.

Suma: $W = 120 + 45 - 5 = 160\ \text{J}$.

**Respuesta: $W = 160\ \text{J}$.**
@fast
Trapecio de $0$ a $7\ \text{m}$: $\dfrac{7 + 4}{2}(30) = 165\ \text{J}$; menos el triangulito de abajo, $5\ \text{J}$: $160\ \text{J}$.

@ejemplo De la teoría al ejercicio: bomba de agua
@q
Una bomba eleva $1200$ litros de agua hasta un tanque situado a $20\ \text{m}$ de altura en $5$ minutos. Si su eficiencia es de $80\,\%$, ¿qué potencia consume de la red eléctrica? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_p":[-0.6,0],"_q":[6.6,0],"_b1":[0.2,0],"_b2":[1.2,0],"_b3":[1.2,0.7],"_b4":[0.2,0.7],"_k1":[3.6,4],"_k2":[5.6,4],"_k3":[5.6,5.2],"_k4":[3.6,5.2],"_s1":[3.9,0],"_s2":[3.9,4],"_s3":[5.3,0],"_s4":[5.3,4],"_u1":[0.7,0.7],"_u2":[0.7,5.7],"_u3":[4.6,5.7],"_u4":[4.6,5.2],"_h1":[6.2,0],"_h2":[6.2,4]},"seg":[["_p","_q","ground"],["_s1","_s2"],["_s3","_s4"],["_u1","_u2","bold"],["_u2","_u3","bold"],["_u3","_u4","bold"],["_h1","_h2","dash"]],"fill":[["_b1","_b2","_b3","_b4"],["_k1","_k2","_k3","_k4"]],"len":[["_h1","_h2","20 m"]],"txt":[{"at":[2,0.4],"t":"bomba"},{"at":[4.6,4.6],"t":"tanque"}],"w":220}
@idea
Tarjetas **Potencia** y **Eficiencia**. El trabajo útil es subir el agua ($mgh$); dividido entre el tiempo da la potencia útil, y la eficiencia lleva de la potencia útil a la que consume la bomba.
@trad
Esquema: masa de agua $m = 1200\ \text{kg}$ (un litro de agua es un kilogramo), altura $h = 20\ \text{m}$, tiempo $t = 5\ \text{min} = 300\ \text{s}$ y $\eta = 0{,}8$.

Trabajo útil: $W = mgh = 1200(10)(20) = 240\,000\ \text{J}$.

Potencia útil: $P_{\text{útil}} = \dfrac{240\,000\ \text{J}}{300\ \text{s}} = 800\ \text{W}$.

Eficiencia: $P_{\text{entregada}} = \dfrac{P_{\text{útil}}}{\eta} = \dfrac{800}{0{,}8} = 1000\ \text{W}$.

**Respuesta: la bomba consume $1000\ \text{W} = 1\ \text{kW}$.**
@fast
Todo en una línea: $P = \dfrac{mgh}{\eta\,t} = \dfrac{1200(10)(20)}{0{,}8(300)} = 1000\ \text{W}$.

@ejercicio
id: f1-trabajo-e01
nivel: 1
diag: si
@q
Un bloque de $4\ \text{kg}$ es jalado sobre un piso horizontal por una fuerza de $25\ \text{N}$ que forma $53^\circ$ con la horizontal, como muestra la figura. ¿Qué trabajo realiza esta fuerza cuando el bloque se desplaza $8\ \text{m}$? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[10,0],"_i1":[0.8,0],"_i2":[2.4,0],"_i3":[2.4,1.3],"_i4":[0.8,1.3],"_m1":[5.6,0],"_m2":[7.2,0],"_m3":[7.2,1.3],"_m4":[5.6,1.3],"_g":[6.4,0.65],"_F":[7.96,2.73],"_h":[8.9,0.65],"_d1":[1.6,1.9],"_d2":[6.4,1.9]},"seg":[["_p","_q","ground"],["_i1","_i4","dash"],["_i4","_i3","dash"],["_i3","_i2","dash"],["_g","_h","dash"],["_g","_F","force","25 N"],["_d1","_d2","arrow"]],"fill":[["_m1","_m2","_m3","_m4"]],"ang":[{"v":"_g","a":"_h","b":"_F","t":"53°"}],"txt":[{"at":[4,2.3],"t":"d = 8 m"}],"w":320}
@opts
A) $200\ \text{J}$
B) $160\ \text{J}$
C) $120\ \text{J}$
D) $320\ \text{J}$
E) $-120\ \text{J}$
@ans C
@idea
Tarjeta **Trabajo de una fuerza constante**: $W = Fd\cos\theta$, con $\theta$ el ángulo entre la fuerza y el desplazamiento. Solo trabaja la componente horizontal $F\cos 53^\circ$.
@pista
El bloque se mueve en la horizontal: ¿qué componente de la fuerza va en esa dirección?
@trad
Esquema: la fuerza de $25\ \text{N}$ forma $53^\circ$ con el desplazamiento horizontal de $8\ \text{m}$.

Ley: $W = Fd\cos\theta$.

Reemplaza: $W = 25(8)\cos 53^\circ = 25(8)(0{,}6) = 120\ \text{J}$, positivo porque la fuerza tiene una componente a favor del movimiento.

**Respuesta: $120\ \text{J}$ (C).** Sin el ángulo sale $200\ \text{J}$ (A); con $\operatorname{sen}53^\circ$ en vez de $\cos 53^\circ$, $160\ \text{J}$ (B); con el peso en lugar de la fuerza, $320\ \text{J}$ (D).
@fast
Componente útil: $25\cos 53^\circ = 15\ \text{N}$; trabajo: $15(8) = 120\ \text{J}$. La masa es un dato que no se usa.

@ejercicio
id: f1-trabajo-e02
nivel: 1
@q
Una caja de $5\ \text{kg}$ sube $4\ \text{m}$ a lo largo de un plano inclinado liso de $30^\circ$, empujada por una fuerza $F$ paralela al plano. ¿Qué trabajo realiza el **peso** de la caja en ese tramo? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[6.93,0],"C":[6.93,4],"_c1":[4.24,2.45],"_c2":[5.46,3.15],"_c3":[5.01,3.93],"_c4":[3.79,3.23],"_f0":[2.64,2.04],"_f1":[4.02,2.84],"_d0":[0.64,2.1],"_d1":[4.1,4.1]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_f0","_f1","force"],["_d0","_d1","arrow"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"30°"}],"len":[["_d0","_d1","4 m"]],"txt":[{"at":[3.08,2.87],"t":"F"}],"nolab":true,"w":290}
@opts
A) $-100\ \text{J}$
B) $100\ \text{J}$
C) $-200\ \text{J}$
D) $-100\sqrt{3}\ \text{J}$
E) $0$
@ans A
@idea
Tarjeta **Trabajo del peso, de la normal y del rozamiento**: el trabajo del peso solo depende de la altura que sube la caja, $W_{\text{peso}} = -mgh$, con signo negativo porque sube.
@pista
Primero calcula cuánto sube la caja en vertical.
@trad
Esquema: la caja recorre $d = 4\ \text{m}$ sobre el plano; la altura que gana es el cateto opuesto a $30^\circ$: $h = 4\operatorname{sen}30^\circ = 2\ \text{m}$.

Ley: el peso apunta hacia abajo y la caja sube, así que $W_{\text{peso}} = -mgh$.

Reemplaza: $W_{\text{peso}} = -5(10)(2) = -100\ \text{J}$.

**Respuesta: $-100\ \text{J}$ (A).** Con la distancia $4\ \text{m}$ en vez de la altura sale $-200\ \text{J}$ (C); con $\cos 30^\circ$ en vez de $\operatorname{sen}30^\circ$, $-100\sqrt{3}\ \text{J}$ (D); sin el signo, $100\ \text{J}$ (B).
@fast
Por el plano o en vertical da igual: $W_{\text{peso}} = -mgh = -50 \cdot 2 = -100\ \text{J}$.

@ejercicio
id: f1-trabajo-e03
nivel: 2
diag: si
@q
Un bloque de $5\ \text{kg}$ es jalado $10\ \text{m}$ sobre un piso horizontal por una fuerza de $50\ \text{N}$ que forma $37^\circ$ con la horizontal. Si el coeficiente de rozamiento cinético es $0{,}4$, ¿cuál es el trabajo neto realizado sobre el bloque? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[10,0],"_i1":[0.8,0],"_i2":[2.4,0],"_i3":[2.4,1.3],"_i4":[0.8,1.3],"_m1":[5.6,0],"_m2":[7.2,0],"_m3":[7.2,1.3],"_m4":[5.6,1.3],"_g":[6.4,0.65],"_F":[8.48,2.21],"_h":[8.9,0.65],"_d1":[1.6,1.9],"_d2":[6.4,1.9]},"seg":[["_p","_q","ground"],["_i1","_i4","dash"],["_i4","_i3","dash"],["_i3","_i2","dash"],["_g","_h","dash"],["_g","_F","force","50 N"],["_d1","_d2","arrow"]],"fill":[["_m1","_m2","_m3","_m4"]],"ang":[{"v":"_g","a":"_h","b":"_F","t":"37°"}],"txt":[{"at":[4,2.3],"t":"d = 10 m"},{"at":[4,-0.6],"t":"μk = 0,4"}],"w":320}
@opts
A) $400\ \text{J}$
B) $200\ \text{J}$
C) $260\ \text{J}$
D) $320\ \text{J}$
E) $480\ \text{J}$
@ans D
@idea
Tarjeta **Trabajo neto**: se suman los trabajos de todas las fuerzas. La trampa está en el rozamiento: la fuerza oblicua levanta un poco al bloque, así que la normal ya no es el peso (tarjeta **Trabajo del peso, de la normal y del rozamiento**).
@pista
Antes del rozamiento, haz el equilibrio vertical: $N + F\operatorname{sen}37^\circ = mg$.
@trad
DCL: $F = 50\ \text{N}$ a $37^\circ$, peso $50\ \text{N}$, normal $N$ y rozamiento $f$ hacia atrás.

Vertical: $N = 50 - 50(0{,}6) = 20\ \text{N}$, así que $f = 0{,}4(20) = 8\ \text{N}$.

Trabajos: $W_F = 50(10)(0{,}8) = 400\ \text{J}$; $W_f = -8(10) = -80\ \text{J}$; el peso y la normal no trabajan.

Trabajo neto: $400 - 80 = 320\ \text{J}$.

**Respuesta: $320\ \text{J}$ (D).** Si tomas $N = mg$ el rozamiento sale $20\ \text{N}$ y obtienes $200\ \text{J}$ (B); si olvidas el rozamiento, $400\ \text{J}$ (A); si cambias seno por coseno, $260\ \text{J}$ (C).
@fast
Fuerza resultante: $F_R = 50(0{,}8) - 0{,}4(20) = 40 - 8 = 32\ \text{N}$. Trabajo neto: $32(10) = 320\ \text{J}$.

@ejercicio
id: f1-trabajo-e04
nivel: 2
@q
La gráfica muestra cómo varía con la posición la fuerza $F$ que actúa sobre un cuerpo a lo largo del eje $x$. Determina el trabajo realizado por $F$ desde $x = 0$ hasta $x = 8\ \text{m}$.

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[9.2,0],"_y0":[0,0],"_y":[0,3.9],"_a":[2,3],"_b":[6,3],"_c":[8,0],"_ay":[0,3],"_ax":[2,0],"_bx":[6,0]},"seg":[["_o","_x","arrow"],["_y0","_y","arrow"],["_o","_a","accent"],["_a","_b","accent"],["_b","_c","accent"],["_ay","_a","dash"],["_a","_ax","dash"],["_b","_bx","dash"]],"txt":[{"at":[-0.3,-0.35],"t":"0"},{"at":[9.299999999999999,-0.42],"t":"x (m)"},{"at":[0.85,4.15],"t":"F (N)"},{"at":[-0.45,3],"t":"30"},{"at":[2,-0.42],"t":"2"},{"at":[6,-0.42],"t":"6"},{"at":[8,-0.42],"t":"8"}],"w":300}
@opts
A) $240\ \text{J}$
B) $120\ \text{J}$
C) $150\ \text{J}$
D) $360\ \text{J}$
E) $180\ \text{J}$
@ans E
@idea
Tarjeta **Trabajo en la gráfica F–x**: el trabajo es el área bajo la gráfica, aquí un trapecio (o dos triángulos y un rectángulo).
@pista
Divide la figura en un triángulo, un rectángulo y otro triángulo.
@trad
Esquema: la fuerza sube de $0$ a $30\ \text{N}$ entre $0$ y $2\ \text{m}$, vale $30\ \text{N}$ entre $2$ y $6\ \text{m}$ y baja a $0$ entre $6$ y $8\ \text{m}$.

Ley: $W = $ área bajo la gráfica.

Áreas: $\dfrac{1}{2}(2)(30) + 4(30) + \dfrac{1}{2}(2)(30) = 30 + 120 + 30 = 180\ \text{J}$.

**Respuesta: $180\ \text{J}$ (E).** Si olvidas el $\frac{1}{2}$ de los triángulos sale $240\ \text{J}$ (A); solo el rectángulo da $120\ \text{J}$ (B); si te detienes en $x = 6\ \text{m}$, $150\ \text{J}$ (C).
@fast
Trapecio de bases $8$ y $4$ y altura $30$: $W = \dfrac{8 + 4}{2}(30) = 180\ \text{J}$.

@ejercicio
id: f1-trabajo-e05
nivel: 2
@q
Un resorte de constante $k = 400\ \text{N/m}$ ya está estirado $10\ \text{cm}$. ¿Qué trabajo hay que realizar para estirarlo lentamente hasta $20\ \text{cm}$?
@opts
A) $2\ \text{J}$
B) $6\ \text{J}$
C) $8\ \text{J}$
D) $12\ \text{J}$
E) $4\ \text{J}$
@ans B
@idea
Tarjeta **Trabajo en la gráfica F–x**, parte del resorte: el trabajo entre dos deformaciones es el área del trapecio bajo $F = kx$, o sea, $W = \frac{1}{2}k(x_2^2 - x_1^2)$. Lo delata «ya está estirado».
@pista
No es lo mismo estirarlo de $0$ a $10\ \text{cm}$ que de $10$ a $20\ \text{cm}$: la fuerza ya no empieza en cero.
@trad
Esquema: la deformación pasa de $x_1 = 0{,}1\ \text{m}$ a $x_2 = 0{,}2\ \text{m}$; la fuerza pasa de $40\ \text{N}$ a $80\ \text{N}$.

Ley: $W = \dfrac{1}{2}k(x_2^2 - x_1^2)$.

Reemplaza: $W = \dfrac{1}{2}(400)(0{,}04 - 0{,}01) = 200(0{,}03) = 6\ \text{J}$.

**Respuesta: $6\ \text{J}$ (B).** Con $\frac{1}{2}k(x_2 - x_1)^2$ sale $2\ \text{J}$ (A); desde la longitud natural hasta $20\ \text{cm}$, $8\ \text{J}$ (C); sin el $\frac{1}{2}$, $12\ \text{J}$ (D).
@fast
Área del trapecio bajo la recta: fuerza media $\dfrac{40 + 80}{2} = 60\ \text{N}$ por el desplazamiento $0{,}1\ \text{m}$: $6\ \text{J}$.

@ejercicio
id: f1-trabajo-e06
nivel: 2
@q
Un bloque de $50\ \text{kg}$ es jalado mediante un cable paralelo a un plano inclinado $37^\circ$ y sube con rapidez constante de $2\ \text{m/s}$. Si el coeficiente de rozamiento cinético entre el bloque y el plano es $0{,}25$, ¿qué potencia desarrolla la fuerza del cable? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,6],"_c1":[2.8,2.1],"_c2":[3.92,2.94],"_c3":[3.38,3.66],"_c4":[2.26,2.82],"_g":[3.09,2.88],"_F":[5.01,4.32],"_v0":[1.9,3.3],"_v1":[3.18,4.26]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_g","_F","force"],["_v0","_v1","arrow"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"37°"}],"txt":[{"at":[4.74,4.68],"t":"F"},{"at":[2.27,4.14],"t":"v"}],"nolab":true,"w":290}
@opts
A) $600\ \text{W}$
B) $1000\ \text{W}$
C) $800\ \text{W}$
D) $950\ \text{W}$
E) $200\ \text{W}$
@ans C
@idea
Tarjeta **Potencia**: con velocidad constante y la fuerza en la dirección del movimiento, $P = Fv$. La fuerza del cable sale del equilibrio a lo largo del plano: vence la componente del peso y el rozamiento.
@pista
Si sube con velocidad constante, la fuerza del cable equilibra a $mg\operatorname{sen}37^\circ$ y al rozamiento.
@trad
DCL: fuerza del cable $F$ hacia arriba del plano; componente del peso $500(0{,}6) = 300\ \text{N}$ y rozamiento hacia abajo del plano; normal $N = 500(0{,}8) = 400\ \text{N}$.

Rozamiento: $f = 0{,}25(400) = 100\ \text{N}$. Equilibrio a lo largo del plano: $F = 300 + 100 = 400\ \text{N}$.

Potencia: $P = Fv = 400(2) = 800\ \text{W}$.

**Respuesta: $800\ \text{W}$ (C).** Sin rozamiento sale $600\ \text{W}$ (A); con $F = mg$, $1000\ \text{W}$ (B); si cambias seno por coseno, $950\ \text{W}$ (D); si divides $F$ entre $v$, $200\ \text{W}$ (E).
@fast
$P = mg(\operatorname{sen}37^\circ + \mu_k\cos 37^\circ)\,v = 500(0{,}6 + 0{,}2)(2) = 800\ \text{W}$.

@ejercicio
id: f1-trabajo-e07
nivel: 3
@q
Un motor eléctrico de eficiencia $80\,\%$ acciona una bomba de eficiencia $75\,\%$. El conjunto eleva $90$ litros de agua por minuto hasta un tanque situado a $20\ \text{m}$ de altura. ¿Qué potencia eléctrica consume el motor? ($g = 10\ \text{m/s}^2$)

@fig {"t":"flujo","items":["Red eléctrica","Motor (80 %)","Bomba (75 %)","Agua a 20 m"],"notes":["P","","90 L/min"]}
@opts
A) $300\ \text{W}$
B) $375\ \text{W}$
C) $400\ \text{W}$
D) $180\ \text{W}$
E) $500\ \text{W}$
@ans E
@idea
Tarjetas **Potencia** (la potencia útil es subir el agua: $mgh/t$) y **Eficiencia**, caso de máquinas en serie: la eficiencia total es el producto $0{,}8 \cdot 0{,}75$.
@pista
Halla la potencia útil con los litros por minuto y luego divide entre la eficiencia total.
@trad
Esquema: red eléctrica $\to$ motor ($80\,\%$) $\to$ bomba ($75\,\%$) $\to$ agua elevada. Cada minuto se suben $90\ \text{kg}$ de agua a $20\ \text{m}$.

Potencia útil: $P_{\text{útil}} = \dfrac{mgh}{t} = \dfrac{90(10)(20)}{60} = 300\ \text{W}$.

Eficiencia total: $\eta = 0{,}8(0{,}75) = 0{,}6$.

Potencia consumida: $P = \dfrac{300}{0{,}6} = 500\ \text{W}$.

**Respuesta: $500\ \text{W}$ (E).** Sin eficiencias sale $300\ \text{W}$ (A); solo con la del motor, $375\ \text{W}$ (B); solo con la de la bomba, $400\ \text{W}$ (C); si multiplicas por $0{,}6$ en vez de dividir, $180\ \text{W}$ (D).
@fast
$P = \dfrac{300}{0{,}8 \cdot 0{,}75} = \dfrac{300}{0{,}6} = 500\ \text{W}$. Control: lo consumido debe ser mayor que lo útil, lo que descarta A y D.

@ejercicio
id: f1-trabajo-e08
nivel: 3
@q
Un bloque de $2\ \text{kg}$ se mueve en línea recta sobre un piso horizontal. La gráfica muestra cómo cambia su rapidez con el tiempo. ¿Cuál es el trabajo neto realizado sobre el bloque entre $t = 0$ y $t = 3\ \text{s}$?

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[5.8,0],"_y0":[0,0],"_y":[0,4.8],"_a":[0,1],"_b":[4.5,4],"_bx":[4.5,0],"_by":[0,4]},"seg":[["_o","_x","arrow"],["_y0","_y","arrow"],["_a","_b","accent"],["_b","_bx","dash"],["_by","_b","dash"]],"txt":[{"at":[-0.3,-0.35],"t":"0"},{"at":[5.8999999999999995,-0.42],"t":"t (s)"},{"at":[0.85,5.05],"t":"v (m/s)"},{"at":[-0.35,1],"t":"2"},{"at":[-0.35,4],"t":"8"},{"at":[4.5,-0.42],"t":"3"}],"w":240}
@opts
A) $60\ \text{J}$
B) $64\ \text{J}$
C) $36\ \text{J}$
D) $12\ \text{J}$
E) $120\ \text{J}$
@ans A
@idea
Tarjeta **Trabajo neto**: $W_{\text{neto}} = F_R\,d$. La pendiente de la gráfica da la aceleración (y con ella $F_R = ma$) y el área bajo la gráfica, la distancia. También sale con $W_{\text{neto}} = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_0^2$.
@pista
Pendiente para la aceleración, área para la distancia.
@trad
Gráfica: la rapidez pasa de $2\ \text{m/s}$ a $8\ \text{m/s}$ en $3\ \text{s}$. Aceleración: $a = \dfrac{8 - 2}{3} = 2\ \text{m/s}^2$.

Fuerza resultante: $F_R = ma = 2(2) = 4\ \text{N}$.

Distancia (área del trapecio): $d = \dfrac{2 + 8}{2}(3) = 15\ \text{m}$.

Trabajo neto: $W_{\text{neto}} = F_R\,d = 4(15) = 60\ \text{J}$.

**Respuesta: $60\ \text{J}$ (A).** Si olvidas la rapidez inicial sale $64\ \text{J}$ (B); con $\frac{1}{2}m(\Delta v)^2$, $36\ \text{J}$ (C); con $F_R\,t$, $12\ \text{J}$ (D); sin el $\frac{1}{2}$, $120\ \text{J}$ (E).
@fast
Teorema del trabajo y la energía: $W_{\text{neto}} = \dfrac{1}{2}(2)(8^2 - 2^2) = 64 - 4 = 60\ \text{J}$.
