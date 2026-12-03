@leccion f2-hidrostatica
titulo: Hidrostática e hidrodinámica
resumen: Aprenderás a calcular la presión dentro de un líquido, a usar los principios de Pascal (prensa hidráulica) y de Arquímedes (empuje y flotación), y a resolver problemas de caudal, continuidad, Bernoulli y Torricelli.
prerrequisitos: f1-estatica, f1-energia, f1-parabolico

@examen
La hidrostática se pregunta con fórmulas directas y casi siempre con figura. En los exámenes de la UNCP ya salieron:

- **Presión en el fondo con dos líquidos**: aceite sobre agua; cada capa aporta su $\rho g h$ y se suman.
- **Tubo en U con varios líquidos**: se igualan las presiones al nivel de la separación más baja; a veces los datos vienen como pesos específicos ($\text{gf/cm}^3$).

Otros modelos típicos del examen de admisión:

- **Presión absoluta**: $P_{\text{abs}} = P_0 + \rho g h$.
- **Prensa hidráulica**: $\frac{F_1}{A_1} = \frac{F_2}{A_2}$; si te dan diámetros, las áreas van con el cuadrado.
- **Empuje**: $E = \rho_L g V_s$, peso aparente, fracción sumergida de un cuerpo que flota.
- **Hidrodinámica**: caudal, continuidad ($A_1v_1 = A_2v_2$), Bernoulli y la rapidez de salida de Torricelli, $v = \sqrt{2gh}$.

También salen proposiciones V/F de conceptos: si la presión depende de la forma del recipiente, de qué depende el empuje, por qué flota un barco.

@teoria Densidad y presión
La **densidad** dice cuánta masa hay en cada unidad de volumen:

$$\rho = \frac{m}{V} \qquad (\text{kg/m}^3)$$

El agua tiene $\rho = 1000\ \text{kg/m}^3$, es decir, $1\ \text{g/cm}^3$.

> **Ejemplo:** una piedra de $5\ \text{kg}$ ocupa $0{,}002\ \text{m}^3$. Su densidad es $\rho = \dfrac{5}{0{,}002} = 2500\ \text{kg/m}^3$.

La **presión** es la fuerza perpendicular que actúa sobre cada unidad de área. Se mide en pascales: $1\ \text{Pa} = 1\ \text{N/m}^2$.

$$P = \frac{F}{A}$$

@fig {"t":"geo","pts":{"_f1":[0,0],"_f2":[8.5,0],"_a1":[0.5,0],"_a2":[4.5,0],"_a3":[4.5,1],"_a4":[0.5,1],"_b1":[6.5,0],"_b2":[7.5,0],"_b3":[7.5,4],"_b4":[6.5,4]},"seg":[["_f1","_f2","ground"],["_a1","_a2"],["_a2","_a3"],["_a3","_a4"],["_a4","_a1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[2.5,0.5],"t":"200 N"},{"at":[8.45,2],"t":"200 N"},{"at":[2.5,-0.75],"t":"A = 0,04 m²"},{"at":[7,-0.75],"t":"A = 0,01 m²"}],"w":320,"cap":"El mismo ladrillo, acostado y parado: con un área 4 veces menor, la presión es 4 veces mayor."}

> **Ejemplo:** un ladrillo de $200\ \text{N}$ acostado sobre $0{,}04\ \text{m}^2$ ejerce $P = \dfrac{200}{0{,}04} = 5000\ \text{Pa}$. Parado sobre $0{,}01\ \text{m}^2$, ejerce $\dfrac{200}{0{,}01} = 20\,000\ \text{Pa}$.

> **Ojo:** $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$ y $1\ \text{L} = 10^{-3}\ \text{m}^3$. Casi todos los errores de este tema son de unidades.

@teoria Presión hidrostática y presión absoluta
Un líquido en reposo ejerce presión por su peso. A la profundidad $h$ (medida desde la superficie):

$$P_h = \rho\,g\,h$$

Si la superficie está abierta al aire, encima actúa la presión atmosférica $P_0 \approx 10^5\ \text{Pa}$ ($1\ \text{atm}$). La presión total es la **presión absoluta**:

$$P_{\text{abs}} = P_0 + \rho\,g\,h$$

@fig {"t":"geo","pts":{"_w1":[0,4],"_w2":[0,0],"_w3":[6,0],"_w4":[6,4],"_s1":[0,3],"_s2":[6,3],"P":[3.6,1.2],"_h":[3.6,3]},"seg":[["_w1","_w2"],["_w2","_w3"],["_w3","_w4"],["_s1","_s2"],["_h","P","dash"]],"shade":[["_w2","_w3","_s2","_s1"]],"len":[["_h","P","h"]],"dots":["P"],"txt":[{"at":[3,3.5],"t":"P₀ (aire)"},{"at":[1.6,1.6],"t":"agua"}],"w":280,"cap":"En el punto P, a la profundidad h, el agua ejerce ρgh y además actúa P₀ desde la superficie."}

- Todos los puntos de un mismo líquido que están a la misma profundidad tienen la misma presión.
- La presión **no depende de la forma del recipiente** ni de la cantidad de líquido: solo de la profundidad y de la densidad.

> **Ejemplo:** a $5\ \text{m}$ bajo el agua, $P_h = (1000)(10)(5) = 50\,000\ \text{Pa}$ y $P_{\text{abs}} = 100\,000 + 50\,000 = 150\,000\ \text{Pa}$.

> **Truco:** en el agua, cada $10\ \text{m}$ de profundidad suman $10^5\ \text{Pa}$, una atmósfera más. Si hay dos líquidos uno sobre otro, suma la presión de cada capa: $P = P_0 + \rho_1 g h_1 + \rho_2 g h_2$.

> **Ojo:** algunos problemas dan el **peso específico** $\gamma = \rho g$ en lugar de la densidad. Entonces $P_h = \gamma h$. El agua tiene $\gamma = 10^4\ \text{N/m}^3$ (o $1\ \text{gf/cm}^3$): a $2\ \text{m}$ de profundidad, $P_h = 10^4 \cdot 2 = 20\,000\ \text{Pa}$.

@teoria Vasos comunicantes y tubo en U
En **vasos comunicantes** con un solo líquido, el nivel es el mismo en todas las ramas. Si en un tubo en U hay dos líquidos que no se mezclan, se igualan las presiones de dos puntos del líquido de abajo que estén a la misma altura: A y B, a la altura de la separación.

@fig {"t":"geo","pts":{"_o1":[0,6],"_o2":[0,0],"_o3":[4,0],"_o4":[4,6],"_i1":[1,6],"_i2":[1,1],"_i3":[3,1],"_i4":[3,6],"_w1":[0,3],"_w2":[1,3],"_w3":[4,5],"_w4":[3,5],"_k":[1,5.5],"_k0":[0,5.5],"A":[0.5,3],"B":[3.5,3],"_z1":[-0.4,3],"_z2":[4.4,3],"_h1":[-0.7,3],"_h2":[-0.7,5.5],"_g1":[4.7,3],"_g2":[4.7,5]},"seg":[["_o1","_o2"],["_o2","_o3"],["_o3","_o4"],["_i1","_i2"],["_i2","_i3"],["_i3","_i4"],["_z1","_z2","dash"],["_h1","_h2","arrow"],["_h2","_h1","arrow"],["_g1","_g2","arrow"],["_g2","_g1","arrow"]],"shade":[["_w1","_o2","_o3","_w3","_w4","_i3","_i2","_w2"]],"fill":[["_w1","_w2","_k","_k0"]],"dots":["A","B"],"len":[["_h1","_h2","h₁"],["_g1","_g2","h₂"]],"txt":[{"at":[0.5,6.35],"t":"aceite"},{"at":[2,0.5],"t":"agua"}],"w":260,"cap":"A y B están en el agua y a la misma altura: tienen la misma presión."}

Con $P_A = P_B$ (la presión atmosférica actúa en las dos ramas y se cancela):

$$\rho_1\,h_1 = \rho_2\,h_2$$

$h_1$ y $h_2$ se miden **desde la línea de A y B** hacia arriba. El líquido menos denso forma la columna más alta.

> **Ejemplo:** con aceite ($800\ \text{kg/m}^3$) y agua, una columna de $10\ \text{cm}$ de agua equilibra $h_1 = \dfrac{1000(10)}{800} = 12{,}5\ \text{cm}$ de aceite.

> **Truco:** con tres líquidos, traza la horizontal por la separación **más baja** y suma en cada rama las columnas que quedan encima, cada una con su densidad (o su peso específico): $\sum \rho h$ de una rama $= \sum \rho h$ de la otra. Por ejemplo, si sobre esa horizontal una rama tiene $3\ \text{cm}$ de un líquido de $2\ \text{g/cm}^3$ y encima $4\ \text{cm}$ de agua, y la otra rama tiene solo aceite de $0{,}8\ \text{g/cm}^3$, la columna de aceite mide $\dfrac{2(3) + 1(4)}{0{,}8} = 12{,}5\ \text{cm}$.

@teoria Principio de Pascal y prensa hidráulica
La presión que se aplica a un líquido encerrado se transmite íntegra a todos sus puntos (**principio de Pascal**). En la **prensa hidráulica**, una fuerza pequeña $F_1$ sobre el émbolo menor produce una fuerza grande $F_2$ en el émbolo mayor:

$$\frac{F_1}{A_1} = \frac{F_2}{A_2}$$

@fig {"t":"geo","pts":{"_o1":[0,4],"_o2":[0,0],"_o3":[7,0],"_o4":[7,4],"_i1":[1,4],"_i2":[1,1],"_i3":[3,1],"_i4":[3,4],"_p1":[0,3],"_p2":[1,3],"_q1":[3,3],"_q2":[7,3],"_f1":[0.5,4.6],"_f2":[0.5,3.05],"_g1":[5,3.05],"_g2":[5,4.6]},"seg":[["_o1","_o2"],["_o2","_o3"],["_o3","_o4"],["_i1","_i2"],["_i2","_i3"],["_i3","_i4"],["_p1","_p2","bold"],["_q1","_q2","bold"],["_f1","_f2","force"],["_g1","_g2","force"]],"shade":[["_p1","_o2","_o3","_q2","_q1","_i3","_i2","_p2"]],"txt":[{"at":[0.5,2.2],"t":"A₁"},{"at":[5,2.2],"t":"A₂"},{"at":[-0.35,4.3],"t":"F₁"},{"at":[5.45,4.3],"t":"F₂"}],"w":300,"cap":"La presión que aplica F₁ se transmite por el líquido y empuja el émbolo grande con F₂."}

> **Ejemplo:** con $A_1 = 10\ \text{cm}^2$, $A_2 = 500\ \text{cm}^2$ y $F_1 = 100\ \text{N}$: $F_2 = 100\cdot\dfrac{500}{10} = 5000\ \text{N}$. Las áreas pueden quedar en $\text{cm}^2$ porque solo importa su razón.

La prensa multiplica la fuerza, pero no la energía: el volumen que baja en un émbolo sube en el otro, $A_1d_1 = A_2d_2$. Para que el émbolo grande suba $2\ \text{cm}$, el pequeño debe bajar $2\cdot\dfrac{500}{10} = 100\ \text{cm}$.

> **Ojo:** si te dan diámetros o radios, el área va con el cuadrado: $\dfrac{F_2}{F_1} = \left(\dfrac{D_2}{D_1}\right)^2$.

@teoria Principio de Arquímedes: empuje y flotación
Todo cuerpo sumergido en un fluido recibe una fuerza vertical hacia arriba, el **empuje**, igual al peso del fluido que desaloja:

$$E = \rho_L\,g\,V_s$$

$\rho_L$ es la densidad del líquido y $V_s$, el volumen sumergido del cuerpo.

> **Ejemplo:** si un cuerpo tiene $1\ \text{L} = 0{,}001\ \text{m}^3$ sumergido en agua, recibe $E = (1000)(10)(0{,}001) = 10\ \text{N}$.

- **Peso aparente**: lo que marca un dinamómetro con el cuerpo sumergido, $W_{\text{ap}} = W - E$.
- **Flotación**: si el cuerpo flota en equilibrio, $E = W$. De ahí sale la fracción sumergida: $\dfrac{V_s}{V} = \dfrac{\rho_c}{\rho_L}$.

@fig {"t":"geo","pts":{"_w1":[0,4],"_w2":[0,0],"_w3":[7,0],"_w4":[7,4],"_s1":[0,2.6],"_s2":[7,2.6],"_b1":[2.5,1.4],"_b2":[4.5,1.4],"_b3":[4.5,3.4],"_b4":[2.5,3.4],"_bs1":[2.5,2.6],"_bs2":[4.5,2.6],"_e1":[3.85,2.4],"_e2":[3.85,3.9],"_g1":[3.15,2.4],"_g2":[3.15,0.9]},"seg":[["_w1","_w2"],["_w2","_w3"],["_w3","_w4"],["_s1","_bs1"],["_bs2","_s2"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"],["_e1","_e2","force","E"],["_g1","_g2","force","W"]],"shade":[["_w2","_w3","_s2","_bs2","_b2","_b1","_bs1","_s1"]],"fill":[["_b1","_b2","_b3","_b4"]],"txt":[{"at":[1.2,1],"t":"agua"}],"w":280,"cap":"Un bloque que flota: el empuje E equilibra al peso W."}

> **Ejemplo:** una madera de $600\ \text{kg/m}^3$ flota en agua con $\dfrac{600}{1000} = 60\,\%$ de su volumen sumergido.

> **Ojo:** el empuje depende del volumen **sumergido** y de la densidad del **líquido**, no de la profundidad ni del material del cuerpo. Un cuerpo flota si es menos denso que el líquido y se hunde si es más denso.

@teoria Caudal y ecuación de continuidad
El **caudal** $Q$ es el volumen de fluido que pasa por una sección en cada segundo. Si el fluido pasa con rapidez $v$ por una sección de área $A$:

$$Q = \frac{V}{t} = A\,v \qquad (\text{m}^3/\text{s})$$

> **Ejemplo:** por una manguera de $4\ \text{cm}^2$ el agua sale a $2\ \text{m/s}$: $Q = (4\times 10^{-4})(2) = 8\times 10^{-4}\ \text{m}^3/\text{s} = 0{,}8\ \text{L/s}$. Un balde de $20\ \text{L}$ se llena en $\dfrac{20}{0{,}8} = 25\ \text{s}$.

Un líquido no se comprime, así que por todas las secciones de un tubo pasa el mismo caudal (**ecuación de continuidad**):

$$A_1\,v_1 = A_2\,v_2$$

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[4,0],"_c":[5,0.6],"_d":[8.5,0.6],"_e":[8.5,1.4],"_f":[5,1.4],"_g":[4,2],"_h":[0,2],"_v1":[1,1],"_v2":[2.2,1],"_u1":[5.6,1],"_u2":[8,1]},"seg":[["_a","_b"],["_b","_c"],["_c","_d"],["_e","_f"],["_f","_g"],["_g","_h"],["_v1","_v2","force","v₁"],["_u1","_u2","force","v₂"]],"shade":[["_a","_b","_c","_d","_e","_f","_g","_h"]],"txt":[{"at":[2,2.4],"t":"A₁ (ancho)"},{"at":[6.8,1.8],"t":"A₂ (angosto)"}],"w":320,"cap":"Donde el tubo se angosta, el agua va más rápido."}

> **Ejemplo:** si la manguera anterior se angosta a $1\ \text{cm}^2$, el agua sale a $v_2 = \dfrac{4(2)}{1} = 8\ \text{m/s}$. Por eso, al tapar parte de la salida con el dedo, el chorro llega más lejos.

> **Truco:** en tubos circulares, $\dfrac{v_2}{v_1} = \left(\dfrac{D_1}{D_2}\right)^2$: si el diámetro se reduce a la mitad, la rapidez se cuadruplica.

@teoria Ecuación de Bernoulli y teorema de Torricelli
En un líquido ideal que fluye se conserva la energía por unidad de volumen (**ecuación de Bernoulli**):

$$P_1 + \tfrac{1}{2}\rho v_1^2 + \rho g h_1 = P_2 + \tfrac{1}{2}\rho v_2^2 + \rho g h_2$$

En un tubo horizontal ($h_1 = h_2$), donde el líquido va más rápido la presión es menor.

> **Ejemplo:** en un tubo horizontal el agua pasa de $2\ \text{m/s}$ a $6\ \text{m/s}$. La presión baja $\tfrac{1}{2}(1000)(6^2 - 2^2) = 16\,000\ \text{Pa}$.

**Teorema de Torricelli.** Por un orificio que está a la profundidad $h$ bajo la superficie de un tanque grande y abierto, el líquido sale con la misma rapidez que tendría un cuerpo que cae libremente desde la altura $h$:

$$v = \sqrt{2\,g\,h}$$

@fig {"t":"geo","pts":{"_t1":[0,5.6],"_t2":[0,0],"_t3":[3,0],"_t4":[3,5.6],"_s1":[0,5],"_s2":[3,5],"_o":[3,1],"_f1":[-0.9,0],"_f2":[8,0],"_h1":[-0.5,1],"_h2":[-0.5,5],"_v":[4.4,1],"_d1":[-0.8,1],"_d2":[0,1],"_d3":[-0.8,5],"_d4":[0,5]},"seg":[["_t1","_t2"],["_t2","_t3"],["_t3","_t4"],["_f1","_f2","ground"],["_h1","_h2","arrow"],["_h2","_h1","arrow"],["_d1","_d2","dash"],["_d3","_d4","dash"],["_o","_v","force"]],"shade":[["_t2","_t3","_s2","_s1"]],"fn":[{"f":"1-(x-3)*(x-3)/16","dom":[3,7],"dash":true}],"len":[["_h1","_h2","h"]],"txt":[{"at":[5.4,2.2],"t":"v = √(2gh)"}],"w":300,"cap":"El chorro sale horizontal con v = √(2gh) y luego cae como un proyectil."}

> **Ejemplo:** si el orificio está $5\ \text{m}$ por debajo de la superficie, el agua sale con $v = \sqrt{2(10)(5)} = 10\ \text{m/s}$.

> **Ojo:** $h$ se mide desde la **superficie del líquido** hasta el orificio, no desde el piso. La altura del orificio sobre el piso solo sirve para el tiempo de caída del chorro.

@formulas
- Densidad: $\rho = \dfrac{m}{V}$; $\quad$ presión: $P = \dfrac{F}{A}$
- Presión hidrostática: $P_h = \rho gh$; $\quad$ absoluta: $P_{\text{abs}} = P_0 + \rho gh$
- Tubo en U: $\rho_1 h_1 = \rho_2 h_2$
- Prensa hidráulica: $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$, $\quad A_1d_1 = A_2d_2$
- Empuje: $E = \rho_L g V_s$; $\quad$ peso aparente: $W_{\text{ap}} = W - E$; $\quad$ flotación: $\dfrac{V_s}{V} = \dfrac{\rho_c}{\rho_L}$
- Caudal: $Q = \dfrac{V}{t} = Av$; $\quad$ continuidad: $A_1v_1 = A_2v_2$
- Bernoulli: $P + \frac{1}{2}\rho v^2 + \rho gh = \text{constante}$; $\quad$ Torricelli: $v = \sqrt{2gh}$

@errores
- No convertir unidades: $\text{cm}^2$ a $\text{m}^2$ ($\times 10^{-4}$), litros a $\text{m}^3$ ($\times 10^{-3}$), $\text{g/cm}^3$ a $\text{kg/m}^3$ ($\times 1000$).
- Dar la presión absoluta cuando piden la hidrostática, o al revés.
- En el tubo en U, medir las alturas desde el fondo y no desde la línea de separación.
- En la prensa, usar la razón de diámetros en lugar de la de áreas: las áreas van con el cuadrado.
- Usar el volumen total del cuerpo en el empuje cuando solo una parte está sumergida.
- Creer que el empuje aumenta con la profundidad: para un cuerpo totalmente sumergido no cambia.
- En Torricelli, medir $h$ desde el piso en lugar de desde la superficie del líquido.

@ejemplo De la teoría al ejercicio: prensa hidráulica con diámetros
@q
El elevador hidráulico de un taller tiene un émbolo grande de $50\ \text{cm}$ de diámetro y uno pequeño de $5\ \text{cm}$ de diámetro. ¿Qué fuerza hay que aplicar en el émbolo pequeño para levantar un auto de $1500\ \text{kg}$? ($g = 10\ \text{m/s}^2$)
@idea
Se aplica la tarjeta **Principio de Pascal y prensa hidráulica**. El dato que hay que vigilar es que te dan **diámetros**: las áreas van con el cuadrado.
@trad
**Esquema.** Sobre el émbolo grande actúa el peso del auto: $F_2 = mg = (1500)(10) = 15\,000\ \text{N}$.

**Ley.** $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$, así que $F_1 = F_2\,\dfrac{A_1}{A_2} = F_2\left(\dfrac{D_1}{D_2}\right)^2$.

**Reemplazo.**

$$F_1 = 15\,000\ \text{N}\cdot\left(\frac{5\ \text{cm}}{50\ \text{cm}}\right)^2 = \frac{15\,000\ \text{N}}{100} = 150\ \text{N}$$

**Respuesta: $150\ \text{N}$.**
@fast
Los diámetros están en razón $10$, así que las áreas están en razón $100$: la fuerza se divide entre $100$. La trampa es dividir entre $10$ y responder $1500\ \text{N}$.

@ejemplo De la teoría al ejercicio: peso aparente y densidad
@q
Un dinamómetro marca $30\ \text{N}$ cuando sostiene una piedra en el aire, y $20\ \text{N}$ cuando la piedra está totalmente sumergida en agua. Halla el empuje, el volumen y la densidad de la piedra. ($g = 10\ \text{m/s}^2$)
@idea
Se aplica la tarjeta **Principio de Arquímedes: empuje y flotación**: la diferencia entre el peso real y el aparente es el empuje, y con el empuje se halla el volumen.
@trad
**DCL de la piedra sumergida.** Hacia arriba, la fuerza del dinamómetro ($20\ \text{N}$) y el empuje $E$; hacia abajo, el peso ($30\ \text{N}$).

**Equilibrio.** $20 + E = 30$, así que $E = 10\ \text{N}$.

**Volumen.** $E = \rho_{\text{agua}}\,g\,V$: $V = \dfrac{10\ \text{N}}{(1000\ \text{kg/m}^3)(10\ \text{m/s}^2)} = 10^{-3}\ \text{m}^3$.

**Densidad.** La masa es $m = \dfrac{30}{10} = 3\ \text{kg}$:

$$\rho = \frac{3\ \text{kg}}{10^{-3}\ \text{m}^3} = 3000\ \text{kg/m}^3$$

**Respuesta: $E = 10\ \text{N}$; $V = 10^{-3}\ \text{m}^3$ (un litro); $\rho = 3000\ \text{kg/m}^3$.**
@fast
Si el cuerpo está totalmente sumergido, $\dfrac{\rho_c}{\rho_L} = \dfrac{W}{E} = \dfrac{30}{10} = 3$: la piedra es 3 veces más densa que el agua, $3000\ \text{kg/m}^3$.

@ejemplo De la teoría al ejercicio: continuidad y Bernoulli
@q
Por un tubo horizontal fluye agua. En una sección de $6\ \text{cm}^2$ la rapidez es $2\ \text{m/s}$ y la presión, $1{,}5\times 10^5\ \text{Pa}$. ¿Cuál es la presión en una sección de $2\ \text{cm}^2$?
@idea
Se encadenan dos tarjetas: **Caudal y ecuación de continuidad** para la rapidez en la parte angosta, y **Ecuación de Bernoulli y teorema de Torricelli** para la presión.
@trad
**Esquema.** Tubo horizontal: $h_1 = h_2$, así que el término $\rho g h$ se cancela.

**Continuidad.** $A_1 v_1 = A_2 v_2$: $v_2 = \dfrac{6(2)}{2} = 6\ \text{m/s}$.

**Bernoulli.** $P_2 = P_1 - \tfrac{1}{2}\rho\,(v_2^2 - v_1^2) = 150\,000 - \tfrac{1}{2}(1000)(36 - 4)$:

$$P_2 = 150\,000\ \text{Pa} - 16\,000\ \text{Pa} = 134\,000\ \text{Pa} = 1{,}34\times 10^5\ \text{Pa}$$

**Respuesta: $1{,}34\times 10^5\ \text{Pa}$.**
@fast
Antes de calcular, descarta: en la parte angosta el agua va más rápido, así que la presión **tiene que bajar**. Cualquier valor mayor que $1{,}5\times 10^5\ \text{Pa}$ está mal.

@ejercicio
id: f2-hidrostatica-e01
nivel: 1
diag: si
@q
¿Cuál es la presión hidrostática que soporta un buzo a $3\ \text{m}$ de profundidad en el agua de una piscina? ($g = 10\ \text{m/s}^2$)
@opts
A) $3000\ \text{Pa}$
B) $30\,000\ \text{Pa}$
C) $130\,000\ \text{Pa}$
D) $300\,000\ \text{Pa}$
E) $30\ \text{Pa}$
@ans B
@idea
Presión dentro de un líquido a cierta profundidad: tarjeta **Presión hidrostática y presión absoluta**, con $P_h = \rho g h$.
@trad
**Datos.** $\rho = 1000\ \text{kg/m}^3$, $g = 10\ \text{m/s}^2$ y $h = 3\ \text{m}$.

**Ley.** $P_h = \rho\,g\,h$.

**Reemplazo.**

$$P_h = (1000\ \text{kg/m}^3)(10\ \text{m/s}^2)(3\ \text{m}) = 30\,000\ \text{Pa}$$

**Respuesta: $30\,000\ \text{Pa}$ (B).** La C es la presión absoluta (suma $P_0$), que no te piden; la A olvida $g$ y la E usa la densidad en $\text{g/cm}^3$.

@ejercicio
id: f2-hidrostatica-e02
nivel: 1
@q
En una prensa hidráulica, el émbolo menor tiene $20\ \text{cm}^2$ de área y el mayor, $500\ \text{cm}^2$. Si sobre el émbolo menor se aplica una fuerza de $80\ \text{N}$, ¿qué fuerza se obtiene en el émbolo mayor?
@opts
A) $3{,}2\ \text{N}$
B) $400\ \text{N}$
C) $2000\ \text{N}$
D) $50\,000\ \text{N}$
E) $40\,000\ \text{N}$
@ans C
@idea
Prensa hidráulica: tarjeta **Principio de Pascal y prensa hidráulica**, con la misma presión en los dos émbolos.
@trad
**Esquema.** La presión que aplica $F_1$ en el émbolo menor se transmite al mayor.

**Ley.** $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$, así que $F_2 = F_1\,\dfrac{A_2}{A_1}$.

**Reemplazo.** Las áreas pueden quedar en $\text{cm}^2$ porque solo importa su razón:

$$F_2 = 80\ \text{N}\cdot\frac{500\ \text{cm}^2}{20\ \text{cm}^2} = 80\ \text{N}\cdot 25 = 2000\ \text{N}$$

**Respuesta: $2000\ \text{N}$ (C).** La A invierte la razón, la B trata las áreas como si fueran diámetros (saca raíz), la D eleva la razón al cuadrado y la E multiplica por $A_2$ sin dividir entre $A_1$.

@ejercicio
id: f2-hidrostatica-e03
nivel: 2
diag: si
@q
Un bloque de madera flota en agua con el $60\,\%$ de su volumen sumergido. ¿Cuál es la densidad de la madera?
@opts
A) $400\ \text{kg/m}^3$
B) $1667\ \text{kg/m}^3$
C) $1000\ \text{kg/m}^3$
D) $600\ \text{kg/m}^3$
E) $60\ \text{kg/m}^3$
@ans D
@idea
Cuerpo que flota en equilibrio: tarjeta **Principio de Arquímedes: empuje y flotación**. El peso se equilibra con el empuje del volumen sumergido.
@pista
Si flota en equilibrio, ¿cómo son el empuje y el peso?
@trad
**DCL del bloque.** Peso $W = \rho_m g V$ hacia abajo y empuje $E = \rho_{\text{agua}}\,g\,(0{,}6V)$ hacia arriba.

**Equilibrio.** $E = W$: $\rho_{\text{agua}}\,g\,(0{,}6V) = \rho_m\,g\,V$.

**Reemplazo.** Se simplifican $g$ y $V$:

$$\rho_m = 0{,}6\,(1000\ \text{kg/m}^3) = 600\ \text{kg/m}^3$$

**Respuesta: $600\ \text{kg/m}^3$ (D).** La A usa la parte que queda fuera del agua y la B invierte la fracción (daría un cuerpo más denso que el agua, que se hundiría).
@fast
La fracción sumergida es la razón de densidades: $\dfrac{\rho_m}{1000} = 0{,}6$, así que $\rho_m = 600\ \text{kg/m}^3$.

@ejercicio
id: f2-hidrostatica-e04
nivel: 2
@q
En el tubo en U de la figura hay agua y un líquido que no se mezcla con ella. Con las alturas indicadas, medidas desde la línea de separación, ¿cuál es la densidad del líquido?

@fig {"t":"geo","pts":{"_o1":[0,6],"_o2":[0,0],"_o3":[4,0],"_o4":[4,6],"_i1":[1,6],"_i2":[1,1],"_i3":[3,1],"_i4":[3,6],"_w1":[0,3],"_w2":[1,3],"_w3":[4,5],"_w4":[3,5],"_k":[1,5.5],"_k0":[0,5.5],"_z1":[-0.4,3],"_z2":[4.4,3],"_h1":[-0.7,3],"_h2":[-0.7,5.5],"_g1":[4.7,3],"_g2":[4.7,5]},"seg":[["_o1","_o2"],["_o2","_o3"],["_o3","_o4"],["_i1","_i2"],["_i2","_i3"],["_i3","_i4"],["_z1","_z2","dash"],["_h1","_h2","arrow"],["_h2","_h1","arrow"],["_g1","_g2","arrow"],["_g2","_g1","arrow"]],"shade":[["_w1","_o2","_o3","_w3","_w4","_i3","_i2","_w2"]],"fill":[["_w1","_w2","_k","_k0"]],"len":[["_h1","_h2","20 cm"],["_g1","_g2","16 cm"]],"txt":[{"at":[0.5,6.35],"t":"líquido"},{"at":[2,0.5],"t":"agua"}],"w":260}
@opts
A) $1250\ \text{kg/m}^3$
B) $200\ \text{kg/m}^3$
C) $1000\ \text{kg/m}^3$
D) $4000\ \text{kg/m}^3$
E) $800\ \text{kg/m}^3$
@ans E
@idea
Dos líquidos en un tubo en U: tarjeta **Vasos comunicantes y tubo en U**. Se igualan las presiones en la línea de separación, en las dos ramas.
@trad
**Esquema.** Toma los puntos A (en la separación, rama izquierda) y B (a la misma altura, rama derecha). Los dos están en el agua y a la misma altura: $P_A = P_B$.

**Ley.** Sobre A hay $20\ \text{cm}$ del líquido y sobre B, $16\ \text{cm}$ de agua: $\rho_x\,g\,(20) = \rho_{\text{agua}}\,g\,(16)$.

**Reemplazo.**

$$\rho_x = 1000\ \text{kg/m}^3\cdot\frac{16}{20} = 800\ \text{kg/m}^3$$

**Respuesta: $800\ \text{kg/m}^3$ (E).** La A invierte la razón; la B y la D usan la diferencia de niveles ($4\ \text{cm}$) como si fuera una de las columnas.
@fast
El líquido forma la columna más alta, así que es **menos** denso que el agua: descarta A, C y D. Entre B y E, la razón de alturas es $\frac{16}{20} = 0{,}8$: $800\ \text{kg/m}^3$.

@ejercicio
id: f2-hidrostatica-e05
nivel: 2
@q
Indica el valor de verdad de las proposiciones:

I. La presión en el fondo de un recipiente con agua depende de la forma del recipiente.

II. El empuje sobre un cuerpo totalmente sumergido no cambia si se lo lleva a mayor profundidad.

III. Si un barco flota en equilibrio, el empuje que recibe es igual a su peso.
@opts
A) FVV
B) VVV
C) FVF
D) VFV
E) FFV
@ans A
@idea
Proposiciones de concepto: tarjetas **Presión hidrostática y presión absoluta** (de qué depende la presión) y **Principio de Arquímedes: empuje y flotación** (de qué depende el empuje).
@trad
**I.** $P_h = \rho g h$ solo depende de la densidad y de la profundidad: recipientes de formas distintas con la misma altura de agua tienen la misma presión en el fondo. **Falsa.**

**II.** $E = \rho_L g V_s$: si el cuerpo ya está totalmente sumergido, $V_s$ es todo su volumen y no cambia con la profundidad. **Verdadera.**

**III.** Si flota en equilibrio, las fuerzas verticales se anulan: $E = W$. **Verdadera.**

**Respuesta: FVV (A).**
@fast
I es falsa: la presión no depende de la forma del recipiente (descarta B y D). III es la condición de flotación, verdadera (descarta C). Entre A (FVV) y E (FFV) decide II: el empuje no depende de la profundidad, así que II es V. Queda A.

@ejercicio
id: f2-hidrostatica-e06
nivel: 2
@q
Por una tubería circular fluye agua a $3\ \text{m/s}$. Más adelante la tubería se angosta y su diámetro se reduce a la mitad. ¿Con qué rapidez fluye el agua en la parte angosta?
@opts
A) $6\ \text{m/s}$
B) $1{,}5\ \text{m/s}$
C) $12\ \text{m/s}$
D) $0{,}75\ \text{m/s}$
E) $3\ \text{m/s}$
@ans C
@idea
Cambio de sección en una tubería: tarjeta **Caudal y ecuación de continuidad**. El dato clave es que cambia el **diámetro**, y el área va con su cuadrado.
@trad
**Esquema.** El área de un círculo es $A = \dfrac{\pi D^2}{4}$. Si el diámetro se reduce a la mitad, el área se reduce a la cuarta parte: $A_2 = \dfrac{A_1}{4}$.

**Ley.** $A_1 v_1 = A_2 v_2$.

**Reemplazo.**

$$v_2 = v_1\,\frac{A_1}{A_2} = (3\ \text{m/s})(4) = 12\ \text{m/s}$$

**Respuesta: $12\ \text{m/s}$ (C).** La A trata el área como si fuera proporcional al diámetro, la B y la D invierten la razón y la E cree que el mismo caudal significa la misma rapidez.

@ejercicio
id: f2-hidrostatica-e07
nivel: 3
@q
Un bloque de madera de $0{,}02\ \text{m}^3$ y densidad $600\ \text{kg/m}^3$ flota en agua. ¿Cuál es la mayor masa que se le puede colocar encima sin que el bloque se hunda por completo? ($g = 10\ \text{m/s}^2$)
@opts
A) $12\ \text{kg}$
B) $8\ \text{kg}$
C) $20\ \text{kg}$
D) $32\ \text{kg}$
E) $4{,}8\ \text{kg}$
@ans B
@idea
Tarjeta **Principio de Arquímedes: empuje y flotación**. El caso límite es el bloque justo sumergido por completo: el empuje es el máximo posible y debe sostener al bloque **y** a la carga.
@pista
¿Cuánto vale el empuje cuando todo el bloque está bajo el agua? Ese empuje sostiene dos pesos.
@trad
**DCL (caso límite).** Hacia abajo, el peso del bloque y el de la carga; hacia arriba, el empuje con el bloque totalmente sumergido.

**Empuje máximo.** $E = (1000)(10)(0{,}02) = 200\ \text{N}$.

**Peso del bloque.** $W_b = (600)(0{,}02)(10) = 120\ \text{N}$.

**Equilibrio.** $W_b + m g = E$: $120 + 10\,m = 200$, así que

$$m = \frac{80\ \text{N}}{10\ \text{m/s}^2} = 8\ \text{kg}$$

**Respuesta: $8\ \text{kg}$ (B).** La A es la masa del propio bloque, la C olvida restar el peso del bloque y la E usa la densidad de la madera en lugar de la del agua.
@fast
Lo que falta sumergir es el $40\,\%$ del bloque, $0{,}008\ \text{m}^3$. Ese volumen de agua pesa lo que puede llevar la carga: $1000 \cdot 0{,}008 = 8\ \text{kg}$.

@ejercicio
id: f2-hidrostatica-e08
nivel: 3
@q
Un tanque grande y abierto tiene un orificio en su pared lateral, $5\ \text{m}$ por debajo de la superficie del agua y a $1{,}8\ \text{m}$ sobre el piso. ¿A qué distancia horizontal $x$ del tanque cae el chorro al piso? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_t1":[0,7.4],"_t2":[0,0],"_t3":[3,0],"_t4":[3,7.4],"_s1":[0,6.8],"_s2":[3,6.8],"_o":[3,1.8],"_f1":[-1.2,0],"_f2":[9.6,0],"_a0":[-0.7,0],"_a1":[-0.7,1.8],"_a2":[-0.7,6.8],"_am":[-0.7,0.9],"_an":[-0.7,4.3],"_d1":[-1,1.8],"_d2":[0,1.8],"_d3":[-1,6.8],"_d4":[0,6.8],"_x0":[3,-0.5],"_x1":[9,-0.5],"_xm":[6,-0.5],"_p":[9,0]},"seg":[["_t1","_t2"],["_t2","_t3"],["_t3","_t4"],["_f1","_f2","ground"],["_am","_a0","arrow"],["_am","_a1","arrow"],["_an","_a1","arrow"],["_an","_a2","arrow"],["_d1","_d2","dash"],["_d3","_d4","dash"],["_xm","_x0","arrow"],["_xm","_x1","arrow"]],"shade":[["_t2","_t3","_s2","_s1"]],"fn":[{"f":"1.8-0.05*(x-3)*(x-3)","dom":[3,9],"dash":true}],"dots":["_o","_p"],"txt":[{"at":[-1.5,0.9],"t":"1,8 m"},{"at":[-1.3,4.3],"t":"5 m"},{"at":[6,-0.9],"t":"x"}],"w":320}
@opts
A) $3\ \text{m}$
B) $7\ \text{m}$
C) $10\ \text{m}$
D) $3{,}6\ \text{m}$
E) $6\ \text{m}$
@ans E
@idea
Se encadenan dos temas: la rapidez de salida sale de la tarjeta **Ecuación de Bernoulli y teorema de Torricelli**, y luego el chorro es un lanzamiento horizontal (movimiento parabólico) desde $1{,}8\ \text{m}$.
@pista
Para la rapidez de salida usa la profundidad del orificio bajo la superficie; para el tiempo de vuelo, su altura sobre el piso.
@trad
**Esquema.** El agua sale horizontal por el orificio con rapidez $v$ y cae $1{,}8\ \text{m}$ como un proyectil.

**Torricelli.** $v = \sqrt{2gh} = \sqrt{2(10)(5)} = 10\ \text{m/s}$.

**Tiempo de caída.** En la vertical parte del reposo: $1{,}8 = \tfrac{1}{2}(10)\,t^2$, así que $t^2 = 0{,}36$ y $t = 0{,}6\ \text{s}$.

**Alcance.** En la horizontal, MRU:

$$x = v\,t = (10\ \text{m/s})(0{,}6\ \text{s}) = 6\ \text{m}$$

**Respuesta: $6\ \text{m}$ (E).** La B usa la altura total ($6{,}8\ \text{m}$) para la rapidez de salida, la D olvida la raíz al calcular el tiempo, la C usa la fórmula del alcance máximo $\frac{v^2}{g}$ y la A olvida el 2 del atajo.
@fast
Juntando $v = \sqrt{2gh}$ y $t = \sqrt{\dfrac{2H}{g}}$, la $g$ se cancela: $x = 2\sqrt{hH} = 2\sqrt{5 \cdot 1{,}8} = 2\sqrt{9} = 6\ \text{m}$.
