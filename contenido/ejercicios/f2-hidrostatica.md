@ejercicio
id: f2-hidrostatica-r01
tema: f2-hidrostatica
nivel: 3
@q
Un recipiente abierto contiene $1\ \text{m}$ de agua y, encima, una capa de $0{,}5\ \text{m}$ de aceite de densidad $800\ \text{kg/m}^3$. ¿Cuál es la presión absoluta en el fondo del recipiente? ($P_0 = 10^5\ \text{Pa}$, $g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_w1":[0,3.6],"_w2":[0,0],"_w3":[5,0],"_w4":[5,3.6],"_i1":[0,2],"_i2":[5,2],"_o1":[0,3],"_o2":[5,3],"_m0":[5.6,0],"_m1":[5.6,2],"_m2":[5.6,3],"_ma":[5.6,1],"_mb":[5.6,2.5]},"seg":[["_w1","_w2"],["_w2","_w3"],["_w3","_w4"],["_i1","_i2"],["_o1","_o2"],["_ma","_m0","arrow"],["_ma","_m1","arrow"],["_mb","_m1","arrow"],["_mb","_m2","arrow"]],"shade":[["_w2","_w3","_i2","_i1"]],"fill":[["_i1","_i2","_o2","_o1"]],"txt":[{"at":[2.5,2.5],"t":"aceite"},{"at":[2.5,1],"t":"agua"},{"at":[6.3,2.5],"t":"0,5 m"},{"at":[6.15,1],"t":"1 m"}],"w":260}
@opts
A) $115\,000\ \text{Pa}$
B) $14\,000\ \text{Pa}$
C) $114\,000\ \text{Pa}$
D) $110\,000\ \text{Pa}$
E) $112\,000\ \text{Pa}$
@ans C
@idea
Tarjeta «Presión hidrostática y presión absoluta». Lo delata que hay dos capas: cada líquido aporta $\rho g h$ con su propia densidad y su propio espesor, y como piden la presión **absoluta**, se suma $P_0$.
@pista
La capa de aceite también pesa sobre el fondo, pero con densidad $800$, no $1000$.
@trad
**Esquema.** Desde arriba hacia el fondo: el aire ($P_0$), $0{,}5\ \text{m}$ de aceite y $1\ \text{m}$ de agua.

**Ley.** $P = P_0 + \rho_{\text{ac}}\,g\,h_{\text{ac}} + \rho_{\text{ag}}\,g\,h_{\text{ag}}$.

**Reemplazo.**

$$P = 100\,000 + (800)(10)(0{,}5) + (1000)(10)(1) = 100\,000 + 4000 + 10\,000 = 114\,000\ \text{Pa}$$

**Respuesta: $114\,000\ \text{Pa}$ (C).** La A pone agua en todo el recipiente, la E pone aceite en todo, la D olvida la capa de aceite y la B da solo la presión de los líquidos, sin $P_0$.
@fast
Convierte el aceite en «agua equivalente»: $0{,}5\ \text{m}$ de aceite presionan como $0{,}5 \cdot 0{,}8 = 0{,}4\ \text{m}$ de agua. En total son $1{,}4\ \text{m}$ de agua, $14\,000\ \text{Pa}$, más $P_0$: $114\,000\ \text{Pa}$.

@ejercicio
id: f2-hidrostatica-r02
tema: f2-hidrostatica
nivel: 5
@q
Un bloque de plástico de $10\ \text{cm}$ de altura y densidad $920\ \text{kg/m}^3$ flota en posición vertical en un recipiente con agua y, encima, aceite de densidad $800\ \text{kg/m}^3$. El aceite cubre por completo al bloque, que atraviesa la separación entre los dos líquidos. ¿Qué parte de la altura del bloque queda dentro del agua?

@fig {"t":"geo","pts":{"_c1":[0,4.6],"_c2":[0,0],"_c3":[6,0],"_c4":[6,4.6],"_i0":[0,2.4],"_i1":[2.4,2.4],"_i2":[3.6,2.4],"_i3":[6,2.4],"_b1":[2.4,1.2],"_b2":[3.6,1.2],"_b3":[3.6,3.2],"_b4":[2.4,3.2],"_s0":[0,4],"_s1":[6,4],"_d1":[1.9,1.2],"_d2":[1.9,3.2],"_dm":[1.9,2.2]},"seg":[["_c1","_c2"],["_c2","_c3"],["_c3","_c4"],["_i0","_i1"],["_i2","_i3"],["_s0","_s1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"],["_dm","_d1","arrow"],["_dm","_d2","arrow"]],"shade":[["_c2","_c3","_i3","_i2","_b2","_b1","_i1","_i0"]],"fill":[["_i0","_i1","_b4","_b3","_i2","_i3","_s1","_s0"]],"txt":[{"at":[1,1],"t":"agua"},{"at":[1,3.5],"t":"aceite"},{"at":[1.15,2.85],"t":"10 cm"}],"w":260}
@opts
A) $9{,}2\ \text{cm}$
B) $4\ \text{cm}$
C) $8\ \text{cm}$
D) $6\ \text{cm}$
E) $5\ \text{cm}$
@ans D
@idea
Tarjeta «Principio de Arquímedes: empuje y flotación», aplicada a dos líquidos a la vez: cada líquido empuja con su densidad y con el volumen del bloque que está dentro de él. Lo delata que el aceite cubre al bloque: también aporta empuje.
@pista
Llama $x$ a la parte del bloque que está en el agua; la otra parte, $10 - x$, está en el aceite.
@trad
**DCL del bloque** (área de la base $A$, altura $H = 10\ \text{cm}$). Hacia abajo, el peso $W = \rho_b\,g\,A\,H$. Hacia arriba, el empuje del agua $\rho_{\text{ag}}\,g\,A\,x$ y el del aceite $\rho_{\text{ac}}\,g\,A\,(H - x)$.

**Equilibrio.** $W = E_{\text{agua}} + E_{\text{aceite}}$. Se simplifican $g$ y $A$:

$$920(10) = 1000\,x + 800\,(10 - x)$$

**Reemplazo.** $9200 = 8000 + 200\,x$, así que $x = 6\ \text{cm}$.

**Respuesta: $6\ \text{cm}$ (D).** La A ignora el empuje del aceite, la B es la parte que queda en el aceite, la C sale de la razón entre las densidades del aceite y del agua, y la E supone que el bloque queda a la mitad.
@fast
La densidad del bloque es un promedio de las dos densidades, pesado por las alturas: $920$ está a $120$ de $800$ y a $80$ de $1000$. Las alturas van en razón inversa: (parte en agua) : (parte en aceite) $= 120 : 80 = 3 : 2$. De $10\ \text{cm}$, $6\ \text{cm}$ quedan en el agua.

@ejercicio
id: f2-hidrostatica-r03
tema: f2-hidrostatica
nivel: 6
@q
Por un tubo horizontal fluye agua. La sección ancha tiene $20\ \text{cm}^2$ y la angosta, $10\ \text{cm}^2$. Dos tubitos verticales abiertos, uno en cada sección, muestran una diferencia de $15\ \text{cm}$ entre los niveles del agua, como en la figura. ¿Cuál es el caudal? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[4,0],"_c":[5,0.5],"_d":[9,0.5],"_e":[9,1.5],"_u4":[7.4,1.5],"_u3":[7.4,7],"_m2":[7.4,3.5],"_m1":[6.6,3.5],"_u1":[6.6,1.5],"_u2":[6.6,7],"_f":[5,1.5],"_g":[4,2],"_t4":[2.4,2],"_t3":[2.4,7],"_l2":[2.4,5],"_l1":[1.6,5],"_t1":[1.6,2],"_t2":[1.6,7],"_h":[0,2],"_z2":[8.2,5],"_y2":[8.2,3.5],"_q":[7.95,4.25],"_q1":[7.95,3.5],"_q2":[7.95,5]},"seg":[["_a","_b"],["_b","_c"],["_c","_d"],["_e","_u4"],["_u4","_u3"],["_u1","_u2"],["_u1","_f"],["_f","_g"],["_g","_t4"],["_t4","_t3"],["_t1","_t2"],["_t1","_h"],["_l2","_z2","dash"],["_m2","_y2","dash"],["_q","_q1","arrow"],["_q","_q2","arrow"]],"shade":[["_a","_b","_c","_d","_e","_u4","_m2","_m1","_u1","_f","_g","_t4","_l2","_l1","_t1","_h"]],"txt":[{"at":[1,1],"t":"A₁"},{"at":[8.3,1],"t":"A₂"},{"at":[8.65,4.25],"t":"15 cm"}],"w":300}
@opts
A) $2\ \text{L/s}$
B) $1{,}73\ \text{L/s}$
C) $4\ \text{L/s}$
D) $1{,}41\ \text{L/s}$
E) $1\ \text{L/s}$
@ans A
@idea
Es un medidor de Venturi: combina «Caudal y ecuación de continuidad» con «Ecuación de Bernoulli y teorema de Torricelli», y usa la presión hidrostática (tarjeta «Presión hidrostática y presión absoluta») para leer la diferencia de presiones en los tubitos.
@pista
Los tubitos miden la presión: $P_1 - P_2 = \rho g \Delta h$. Además, como el área se reduce a la mitad, $v_2 = 2v_1$.
@trad
**Esquema.** El tubito 1 está en la sección ancha ($A_1 = 20\ \text{cm}^2$, rapidez $v_1$) y el 2 en la angosta ($A_2 = 10\ \text{cm}^2$, rapidez $v_2$). El agua sube menos en el tubito 2 porque allí la presión es menor.

**Diferencia de presiones.** $P_1 - P_2 = \rho g \Delta h = (1000)(10)(0{,}15) = 1500\ \text{Pa}$.

**Continuidad.** $v_2 = \dfrac{A_1}{A_2}\,v_1 = 2\,v_1$.

**Bernoulli** (tubo horizontal): $P_1 - P_2 = \tfrac{1}{2}\rho\,(v_2^2 - v_1^2) = \tfrac{1}{2}(1000)(4v_1^2 - v_1^2) = 1500\,v_1^2$. Entonces $1500 = 1500\,v_1^2$ y $v_1 = 1\ \text{m/s}$.

**Caudal.**

$$Q = A_1 v_1 = (20\times 10^{-4}\ \text{m}^2)(1\ \text{m/s}) = 2\times 10^{-3}\ \text{m}^3/\text{s} = 2\ \text{L/s}$$

**Respuesta: $2\ \text{L/s}$ (A).** La B ignora la rapidez en la sección ancha (toma $v_2 = \sqrt{2g\Delta h}$), la C multiplica el área ancha por la rapidez angosta, la D olvida el $\frac{1}{2}$ de Bernoulli y la E multiplica el área angosta por la rapidez ancha.
@fast
Fórmula del Venturi: $v_1 = \sqrt{\dfrac{2g\Delta h}{(A_1/A_2)^2 - 1}} = \sqrt{\dfrac{2(10)(0{,}15)}{4 - 1}} = 1\ \text{m/s}$, y $Q = A_1 v_1 = 2\ \text{L/s}$. Comprueba con la sección angosta: $A_2 v_2 = (10\times 10^{-4})(2) = 2\times 10^{-3}\ \text{m}^3/\text{s}$.

@ejercicio
id: f2-hidrostatica-r04
tema: f2-hidrostatica
nivel: 6
@q
Un cilindro de madera de $50\ \text{cm}$ de altura y densidad $800\ \text{kg/m}^3$ flota en agua en posición vertical. Si se lo hunde un poco y se lo suelta, oscila verticalmente con MAS. Despreciando el rozamiento con el agua, ¿cuál es el periodo de las oscilaciones? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_w1":[0,5.4],"_w2":[0,0],"_w3":[7,0],"_w4":[7,5.4],"_s1":[0,4.2],"_s2":[7,4.2],"_b1":[2.5,2.2],"_b2":[4.5,2.2],"_b3":[4.5,4.7],"_b4":[2.5,4.7],"_bs1":[2.5,4.2],"_bs2":[4.5,4.2],"_d1":[5.2,2.2],"_d2":[5.2,4.7],"_dm":[5.2,3.45],"_e1":[4.5,2.2],"_e2":[5.4,2.2],"_e3":[4.5,4.7],"_e4":[5.4,4.7]},"seg":[["_w1","_w2"],["_w2","_w3"],["_w3","_w4"],["_s1","_bs1"],["_bs2","_s2"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"],["_dm","_d1","arrow"],["_dm","_d2","arrow"],["_e1","_e2","dash"],["_e3","_e4","dash"]],"shade":[["_w2","_w3","_s2","_bs2","_b2","_b1","_bs1","_s1"]],"fill":[["_b1","_b2","_b3","_b4"]],"txt":[{"at":[5.95,3.45],"t":"50 cm"},{"at":[1.2,1],"t":"agua"}],"w":280}
@opts
A) $0{,}2\pi\ \text{s}$
B) $0{,}4\pi\ \text{s}$
C) $0{,}2\sqrt{5}\,\pi\ \text{s}$
D) $4\pi\ \text{s}$
E) $0{,}1\pi\ \text{s}$
@ans B
@idea
Combina la tarjeta «Principio de Arquímedes: empuje y flotación» con la tarjeta «Fuerza recuperadora y frecuencia angular» de la lección de MAS. Si el cilindro se hunde un poco más, el empuje crece en proporción a lo que se hunde: el agua actúa como un resorte.
@pista
Si el cilindro baja una distancia $y$ desde su posición de equilibrio, ¿cuánto aumenta el empuje? Compáralo con $F = ky$.
@trad
**Equilibrio (DCL).** Peso hacia abajo y empuje hacia arriba. Con área de la base $A$ y parte sumergida $h$: $\rho_a\,g\,A\,h = \rho_c\,g\,A\,H$, así que $h = \dfrac{800}{1000}(50\ \text{cm}) = 40\ \text{cm}$.

**Fuerza recuperadora.** Si se hunde $y$ más, el empuje aumenta en $\rho_a\,g\,A\,y$ y la fuerza neta es $F = -(\rho_a g A)\,y$: es un MAS con $k = \rho_a g A$.

**Periodo.** La masa del cilindro es $m = \rho_c A H = \rho_a A h$. Entonces

$$T = 2\pi\sqrt{\frac{m}{k}} = 2\pi\sqrt{\frac{\rho_a A h}{\rho_a g A}} = 2\pi\sqrt{\frac{h}{g}} = 2\pi\sqrt{\frac{0{,}4\ \text{m}}{10\ \text{m/s}^2}} = 0{,}4\pi\ \text{s} \approx 1{,}26\ \text{s}$$

**Respuesta: $0{,}4\pi\ \text{s}$ (B).** La A usa la parte que queda fuera del agua, la C usa la altura total del cilindro, la D deja $h$ en centímetros y la E es solo un cuarto del periodo.
@fast
Es igual que un resorte vertical, $T = 2\pi\sqrt{\dfrac{\Delta}{g}}$, donde el papel del estiramiento $\Delta$ lo hace la parte sumergida: $h = 0{,}8 \cdot 0{,}5 = 0{,}4\ \text{m}$. Entonces $T = 2\pi\sqrt{0{,}04} = 0{,}4\pi\ \text{s}$.
