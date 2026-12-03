@leccion f1-energia
titulo: Energía mecánica y su conservación
resumen: Aprenderás a calcular la energía cinética y la potencial, gravitatoria y elástica, a usar el teorema del trabajo y la energía y la conservación de la energía mecánica, y a tomar en cuenta el rozamiento, con los modelos de rampas, resortes y rizos que pregunta la UNCP.
prerrequisitos: f1-trabajo, f1-caida, f1-din-circular

@examen
En el bloque de ciencias de las Áreas I y II la energía es la herramienta que más ahorra tiempo: muchos problemas de cinemática y dinámica salen en dos líneas con ella. Los modelos que se repiten son:

- **Pista lisa (colina, tobogán, montaña rusa).** Rapidez en un punto más bajo, altura máxima o «¿hasta dónde llega?». Sin rozamiento solo importan las alturas: $v = \sqrt{2gh}$ no depende de la masa ni de la forma del camino.
- **Resortes.** Un bloque que cae o se desliza sobre un resorte (máxima compresión), la energía elástica en un punto, un resorte que dispara un bloque, el trabajo para bajar «lentamente» un bloque que cuelga de un resorte.
- **Teorema del trabajo y la energía.** Fuerza media para detener un cuerpo (una bala que se incrusta en la madera), distancia de frenado (si la rapidez se duplica, la distancia se cuadruplica), energía cinética que gana un bloque empujado.
- **Rozamiento.** Rampa lisa y luego un piso áspero: el coeficiente de rozamiento o la distancia hasta detenerse.
- **Energía y movimiento circular.** Rizo (altura mínima $2{,}5R$), péndulo, cuerpo que se separa de una superficie semiesférica (a veces como proposiciones V/F).

La técnica que gana puntos: **elige dos puntos**, escribe la energía en cada uno y únelos con $E_{M,\text{inicial}} + W_{\text{otras}} = E_{M,\text{final}}$.

@teoria Energía cinética
Todo cuerpo en movimiento tiene **energía cinética**, que depende de su masa y del cuadrado de su rapidez:

$$E_c = \frac{1}{2}\,m\,v^2$$

- $E_c$ en joules (J), $m$ en kg y $v$ en m/s.
- Nunca es negativa y no depende de la dirección del movimiento.

@fig {"t":"bar","cats":["v","2v","3v"],"vals":[1,4,9],"ylabel":"Ec (veces la inicial)","cap":"Si la rapidez se duplica, la energía cinética se cuadruplica"}

> **Ejemplo:** un auto de $1200\ \text{kg}$ va a $72\ \text{km/h} = 20\ \text{m/s}$: $E_c = \dfrac{1}{2}(1200)(20^2) = 240\,000\ \text{J} = 240\ \text{kJ}$. Si un cuerpo tiene $50\ \text{J}$ y su rapidez se duplica, pasa a tener $4(50) = 200\ \text{J}$; si se triplica, $9(50) = 450\ \text{J}$.

> **Ojo:** antes de reemplazar, pasa los km/h a m/s (divide entre $3{,}6$). Y no olvides elevar la rapidez al cuadrado.

@teoria Energía potencial gravitatoria y elástica
Un cuerpo tiene energía «guardada» por su posición: puede convertirla en movimiento.

**Gravitatoria.** Depende de la altura $h$ medida desde un **nivel de referencia** que tú eliges (debajo de él, $h$ es negativa):

$$E_{pg} = m\,g\,h$$

**Elástica.** La tiene un resorte estirado o comprimido una longitud $x$ respecto de su longitud natural:

$$E_{pe} = \frac{1}{2}\,k\,x^2$$

@fig {"t":"geo","pts":{"_r1":[-0.4,0],"_r2":[3.4,0],"_b1":[1,3],"_b2":[2,3],"_b3":[2,3.8],"_b4":[1,3.8],"_h1":[1.5,3],"_h2":[1.5,0],"_w1":[5,2.2],"_w2":[5,0],"_f2":[10,0],"_s1":[5,0.6],"_s2":[7.4,0.6],"_k1":[7.4,0],"_k2":[8.6,0],"_k3":[8.6,1.2],"_k4":[7.4,1.2],"_n1":[8.4,1.4],"_n2":[8.4,2.2],"_m1":[7.4,1.4],"_m2":[7.4,2.2],"_x1":[7.4,1.8],"_x2":[8.4,1.8]},"seg":[["_r1","_r2","dash"],["_h1","_h2","dash"],["_w1","_w2","ground"],["_w2","_f2","ground"],["_s1","_s2","spring"],["_n1","_n2","dash"],["_m1","_m2","dash"]],"fill":[["_b1","_b2","_b3","_b4"],["_k1","_k2","_k3","_k4"]],"len":[["_h1","_h2","h"],["_x1","_x2","x"]],"txt":[{"at":[1.5,-0.45],"t":"nivel de referencia"},{"at":[1.5,4.4],"t":"Epg = mgh"},{"at":[7.6,2.9],"t":"Epe = ½kx²"}],"w":330,"cap":"La altura se mide desde un nivel de referencia; x es la deformación del resorte"}

> **Ejemplo:** una maceta de $2\ \text{kg}$ en un estante a $1{,}5\ \text{m}$ del piso tiene $E_{pg} = 2(10)(1{,}5) = 30\ \text{J}$ respecto del piso; respecto de una mesa de $0{,}8\ \text{m}$ de altura tiene $2(10)(0{,}7) = 14\ \text{J}$. Un resorte de $k = 500\ \text{N/m}$ comprimido $20\ \text{cm}$ guarda $E_{pe} = \dfrac{1}{2}(500)(0{,}2)^2 = 10\ \text{J}$, lo mismo que si estuviera estirado $20\ \text{cm}$.

> **Ojo:** el valor de $E_{pg}$ depende del nivel de referencia, pero sus **cambios** no. Elige un nivel (casi siempre el punto más bajo) y úsalo en todo el problema.

@teoria Teorema del trabajo y la energía cinética
El trabajo neto (el de **todas** las fuerzas) sobre un cuerpo es igual al cambio de su energía cinética:

$$W_{\text{neto}} = \frac{1}{2}\,m\,v_f^2 - \frac{1}{2}\,m\,v_0^2$$

Sirve para hallar fuerzas medias y distancias sin pasar por la aceleración ni el tiempo.

@fig {"t":"geo","pts":{"_p":[-0.3,0],"_q":[10,0],"_a1":[1,0],"_a2":[2.4,0],"_a3":[2.4,1.2],"_a4":[1,1.2],"_g":[1.7,0.6],"_f":[0.2,0.6],"_v1":[1.2,1.7],"_v2":[3.2,1.7],"_c1":[7,0],"_c2":[8.4,0],"_c3":[8.4,1.2],"_c4":[7,1.2],"_d1":[1.7,2.6],"_d2":[7.7,2.6]},"seg":[["_p","_q","ground"],["_g","_f","force","f"],["_v1","_v2","arrow"],["_c1","_c4","dash"],["_c4","_c3","dash"],["_c3","_c2","dash"],["_d1","_d2","dash"]],"fill":[["_a1","_a2","_a3","_a4"]],"len":[["_d1","_d2","d"]],"txt":[{"at":[2.2,2],"t":"v₀"},{"at":[7.7,1.6],"t":"v = 0"}],"w":320,"cap":"El rozamiento hace W = −f d y quita toda la energía cinética"}

> **Ejemplo:** una bala de $20\ \text{g}$ que va a $300\ \text{m/s}$ se incrusta $15\ \text{cm}$ en un tronco. La fuerza media del tronco hace $W = -F(0{,}15)$ y la bala pierde toda su energía: $-F(0{,}15) = 0 - \dfrac{1}{2}(0{,}02)(300^2) = -900\ \text{J}$, de donde $F = 6000\ \text{N}$.

**Distancia de frenado.** Si solo el rozamiento frena a un cuerpo: $-\mu_k mg\,d = -\dfrac{1}{2}mv_0^2$, así que

$$d = \frac{v_0^2}{2\,\mu_k\,g}$$

No depende de la masa y es proporcional a $v_0^2$.

> **Ejemplo:** un auto a $20\ \text{m/s}$ que frena con $\mu_k = 0{,}5$ se detiene en $d = \dfrac{20^2}{2(0{,}5)(10)} = 40\ \text{m}$. A $10\ \text{m/s}$ (la mitad de rapidez) frena en $10\ \text{m}$ (la cuarta parte).

@teoria Conservación de la energía mecánica
La **energía mecánica** es la suma $E_M = E_c + E_{pg} + E_{pe}$. Si solo trabajan el peso y la fuerza de los resortes (no hay rozamiento; la normal no trabaja), la energía mecánica **se conserva**:

$$E_{c,A} + E_{pg,A} + E_{pe,A} = E_{c,B} + E_{pg,B} + E_{pe,B}$$

@fig {"t":"geo","pts":{"A":[0,4],"B":[7.5,0],"_g1":[6,0],"_g2":[9,0],"_h1":[-0.7,4],"_h2":[-0.7,0],"_t":[0,4]},"fn":[{"f":"4*pow(1-x/6,2)","dom":[0,6]}],"seg":[["_g1","_g2","ground"],["_h2","_g1","dash"],["_h1","_h2","dash"]],"circ":[{"c":"_t","r":0.18,"fill":true}],"len":[["_h1","_h2","h"]],"dots":["B"],"labpos":{"A":"NE","B":"N"},"w":300,"cap":"Sin rozamiento, en B: v = √(2gh) por cualquier camino"}

Sin resortes, la masa se simplifica: $v_B^2 = v_A^2 + 2g\,(h_A - h_B)$. Si el cuerpo parte del reposo y baja una altura $h$:

$$v = \sqrt{2gh}$$

> **Ejemplo:** un niño se suelta desde lo alto de un tobogán liso de $5\ \text{m}$ de altura: llega abajo con $v = \sqrt{2(10)(5)} = 10\ \text{m/s}$, sea cual sea la forma del tobogán. Un bloque que pasa por A con $6\ \text{m/s}$ y baja $3{,}2\ \text{m}$ hasta B: $v_B^2 = 36 + 2(10)(3{,}2) = 100$, o sea, $v_B = 10\ \text{m/s}$.

> **Ejemplo:** una pelota lanzada hacia arriba con $12\ \text{m/s}$ sube $h = \dfrac{v^2}{2g} = \dfrac{144}{20} = 7{,}2\ \text{m}$, el mismo resultado que da la caída libre.

> **Ojo:** se suman energías, no rapideces. Si el bloque sube, su rapidez **no** es $v_A - \sqrt{2gh}$.

@teoria Energía con resortes
El resorte transforma energía cinética en elástica y viceversa. En la máxima compresión el bloque se detiene un instante ($v = 0$).

**Bloque que choca con un resorte en un piso liso:**

$$\frac{1}{2}\,m\,v^2 = \frac{1}{2}\,k\,x^2$$

@fig {"t":"geo","pts":{"_f1":[-1,0],"_f2":[4.2,0],"_s0":[0,0],"_s1":[0,1.6],"_p1":[-0.5,1.6],"_p2":[0.5,1.6],"_b":[0,3.85],"_hb":[0,3.6],"_t0":[3,0],"_t1":[3,1],"_q1":[2.5,1],"_q2":[3.5,1],"_c":[3,1.25],"_l1":[2.4,1.6],"_l2":[3.7,1.6],"_x1":[3.9,1.6],"_x2":[3.9,1]},"seg":[["_f1","_f2","ground"],["_s0","_s1","spring"],["_p1","_p2","bold"],["_hb","_s1","dash"],["_t0","_t1","spring"],["_q1","_q2","bold"],["_l1","_l2","dash"]],"circ":[{"c":"_b","r":0.25,"fill":true},{"c":"_c","r":0.25,"fill":true}],"len":[["_hb","_s1","h"],["_x1","_x2","x"]],"w":220,"cap":"Hasta la máxima compresión la esfera baja h + x"}

> **Ejemplo:** un bloque de $2\ \text{kg}$ a $3\ \text{m/s}$ choca con un resorte de $k = 800\ \text{N/m}$: $\dfrac{1}{2}(2)(9) = \dfrac{1}{2}(800)x^2$, de donde $x^2 = 0{,}0225$ y $x = 0{,}15\ \text{m} = 15\ \text{cm}$.

**Esfera que cae sobre un resorte vertical** desde una altura $h$ sobre su extremo: mientras lo comprime sigue bajando, así que baja $h + x$ en total:

$$m\,g\,(h + x) = \frac{1}{2}\,k\,x^2$$

> **Ejemplo:** una esfera de $1\ \text{kg}$ cae desde $0{,}4\ \text{m}$ sobre un resorte de $k = 1000\ \text{N/m}$: $10(0{,}4 + x) = 500x^2$. La solución positiva es $x = 0{,}1\ \text{m}$. Comprueba: $10(0{,}5) = 5\ \text{J}$ y $\dfrac{1}{2}(1000)(0{,}1)^2 = 5\ \text{J}$.

> **Ojo:** en la máxima compresión el bloque **no** está en equilibrio: la fuerza del resorte, $kx$, es mayor que el peso; por eso no sirve $kx = mg$.

**Bloque colgado que se baja «lentamente».** «Lentamente» significa que la energía cinética no cambia: los trabajos de $F$, del peso y del resorte suman cero. Si el bloque estaba en equilibrio y $F$ lo baja una distancia $d$, el peso ya está compensado, $F$ crece desde cero hasta $kd$ y su trabajo es el área de un triángulo:

$$W_F = \frac{1}{2}\,k\,d^2$$

> **Ejemplo:** un bloque de $2\ \text{kg}$ cuelga en equilibrio de un resorte de $k = 500\ \text{N/m}$, estirado $\dfrac{20}{500} = 0{,}04\ \text{m}$. Para bajarlo lentamente $0{,}2\ \text{m}$ más: $W_F = \dfrac{1}{2}(500)(0{,}2)^2 = 10\ \text{J}$. Comprueba con energías: el resorte gana $\dfrac{1}{2}(500)(0{,}24^2 - 0{,}04^2) = 14\ \text{J}$, el peso aporta $2(10)(0{,}2) = 4\ \text{J}$ y $F$ pone el resto, $14 - 4 = 10\ \text{J}$.

@teoria Fuerzas no conservativas: el rozamiento
Si hay rozamiento, la energía mecánica **disminuye**: el rozamiento hace un trabajo negativo, $W_f = -f\,d$, que se convierte en calor. En general, el trabajo de las fuerzas distintas del peso y de los resortes cambia la energía mecánica:

$$E_{M,\text{inicial}} + W_{\text{otras}} = E_{M,\text{final}}, \qquad Q = f\,d \ \text{(calor producido)}$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[4.5,0],"C":[4.5,6],"_c1":[1.8,2.4],"_c2":[2.52,3.36],"_c3":[1.88,3.84],"_c4":[1.16,2.88],"_g":[1.84,3.12],"_f":[2.74,4.32],"_n":[0.64,4.02],"_w":[1.84,1.32]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_g","_f","force","f"],["_g","_n","force","N"],["_g","_w","force","mg"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"53°"}],"nolab":true,"w":230,"cap":"El rozamiento (hacia arriba del plano) le quita energía"}

> **Ejemplo:** un bloque de $3\ \text{kg}$ desliza a $6\ \text{m/s}$ sobre un piso con $\mu_k = 0{,}3$. El rozamiento vale $f = 9\ \text{N}$ y le quita toda su energía, $\dfrac{1}{2}(3)(36) = 54\ \text{J}$: $9d = 54$, así que se detiene en $d = 6\ \text{m}$ y produce $54\ \text{J}$ de calor.

> **Ejemplo:** un bloque parte del reposo y baja $10\ \text{m}$ por un plano de $53^\circ$ con $\mu_k = 0{,}5$. Baja una altura de $10(0{,}8) = 8\ \text{m}$ y el rozamiento vale $f = 0{,}5\,mg(0{,}6) = 0{,}3\,mg$. Por kilogramo: $10(8) - 0{,}3(10)(10) = 80 - 30 = 50 = \dfrac{1}{2}v^2$, así que $v = 10\ \text{m/s}$. Con dinámica: $a = 10(0{,}8 - 0{,}5 \cdot 0{,}6) = 5\ \text{m/s}^2$ y $v^2 = 2(5)(10) = 100$.

> **Ojo:** la normal no trabaja, pero decide cuánto vale el rozamiento: en un plano inclinado, $f = \mu_k mg\cos\theta$.

@teoria Energía y movimiento circular
En un movimiento circular vertical se combinan dos herramientas: la **conservación de la energía** da la rapidez en un punto y la **ecuación radial** (fuerzas hacia el centro $= mv^2/R$) da las fuerzas en ese punto.

**Rizo.** Para pasar por el punto más alto B sin caer, la rapidez ahí debe ser al menos $\sqrt{gR}$. Si el carrito parte del reposo a una altura $h$ en una pista lisa: $mgh = mg(2R) + \dfrac{1}{2}m(gR)$, de donde

$$h_{\text{mín}} = 2{,}5\,R$$

@fig {"t":"geo","pts":{"A":[0,5],"B":[6,4],"O":[6,2],"_g1":[6,0],"_g2":[9.2,0],"_h1":[-0.7,5],"_h2":[-0.7,0],"_r":[8,2],"_t":[0,5]},"fn":[{"f":"5*pow(1-x/6,2)","dom":[0,6]}],"seg":[["_g1","_g2","ground"],["_h2","_g1","dash"],["_h1","_h2","dash"],["O","_r","dash"]],"circ":[{"c":"O","r":2},{"c":"_t","r":0.18,"fill":true}],"len":[["_h1","_h2","h"],["O","_r","R"]],"dots":["B","O"],"labpos":{"A":"NE","B":"N","O":"W"},"w":300,"cap":"Para dar la vuelta: en B, v ≥ √(gR); por eso h ≥ 2,5R"}

> **Ejemplo:** para un rizo de $R = 2\ \text{m}$, la altura mínima de partida es $2{,}5(2) = 5\ \text{m}$, y arriba pasa con $v = \sqrt{10(2)} = \sqrt{20} \approx 4{,}5\ \text{m/s}$.

**Péndulo soltado desde la horizontal.** Abajo: $v^2 = 2gL$ y $T - mg = m\dfrac{v^2}{L} = 2mg$, así que $T = 3mg$.

> **Ejemplo:** una esfera de $0{,}5\ \text{kg}$ atada a una cuerda se suelta con la cuerda horizontal: en el punto más bajo la tensión vale $3(0{,}5)(10) = 15\ \text{N}$, sin importar la longitud de la cuerda.

**Semiesfera lisa.** Un cuerpo que parte casi del reposo desde la cima se separa cuando la normal se anula: $mg\cos\theta = m\dfrac{v^2}{R}$ con $v^2 = 2gR(1 - \cos\theta)$. Resulta $\cos\theta = \dfrac{2}{3}$: se separa a una altura de $\dfrac{2}{3}R$ sobre la base.

@fig {"t":"geo","pts":{"O":[0,0],"_T":[0,2.5],"_P":[1.86,1.67],"_v":[2.66,0.78],"_g1":[-3.4,0],"_g2":[3.8,0]},"arc":[{"c":"O","r":2.5,"a0":0,"a1":180}],"seg":[["_g1","_g2","ground"],["O","_T","dash"],["O","_P","dash"],["_P","_v","arrow"]],"circ":[{"c":"_P","r":0.14,"fill":true},{"c":"_T","r":0.14}],"ang":[{"v":"O","a":"_P","b":"_T","t":"θ"}],"txt":[{"at":[2.89,0.51],"t":"v"}],"dots":["O"],"labpos":{"O":"S"},"w":260,"cap":"Partiendo casi del reposo en la cima, se separa cuando cos θ = 2/3"}

> **Ejemplo:** en una semiesfera lisa de $3\ \text{m}$ de radio, el cuerpo se separa a $\dfrac{2}{3}(3) = 2\ \text{m}$ sobre la base, después de bajar $1\ \text{m}$ desde la cima.

@formulas
- Energía cinética: $E_c = \frac{1}{2}mv^2$
- Energía potencial: $E_{pg} = mgh$ ($h$ desde el nivel de referencia); $\ E_{pe} = \frac{1}{2}kx^2$
- Teorema del trabajo y la energía: $W_{\text{neto}} = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_0^2$; $\ $ frenado: $d = \dfrac{v_0^2}{2\mu_k g}$
- Conservación (sin rozamiento): $E_c + E_{pg} + E_{pe} = $ constante; $\ $ desde el reposo: $v = \sqrt{2gh}$
- Con rozamiento: $E_{M,\text{inicial}} + W_{\text{otras}} = E_{M,\text{final}}$; $\ W_f = -fd$; $\ Q = fd$
- Resorte: $\frac{1}{2}mv^2 = \frac{1}{2}kx^2$ (horizontal); $\ mg(h + x) = \frac{1}{2}kx^2$ (vertical); $\ $ bajar lentamente $d$ desde el equilibrio: $W_F = \frac{1}{2}kd^2$
- Circular: rizo $v_{\text{mín}} = \sqrt{gR}$ arriba y $h_{\text{mín}} = 2{,}5R$; $\ $ péndulo desde la horizontal: $T = 3mg$ abajo; $\ $ semiesfera: $\cos\theta = \frac{2}{3}$

@errores
- No pasar los km/h a m/s, u olvidar elevar la rapidez al cuadrado.
- Medir las alturas desde niveles distintos en los dos puntos: elige un nivel de referencia y mantenlo.
- Usar la distancia recorrida sobre una rampa en lugar de la altura.
- Aplicar la conservación cuando hay rozamiento: ahí la energía mecánica disminuye en $fd$.
- En un resorte vertical, olvidar que la esfera sigue bajando mientras lo comprime: la caída es $h + x$.
- Restar rapideces en lugar de energías.
- En el rizo, poner $v = 0$ en el punto más alto: el carrito caería antes; la condición es $v \ge \sqrt{gR}$.

@ejemplo De la teoría al ejercicio: montaña rusa
@q
Un carrito parte del reposo en A, a $7{,}2\ \text{m}$ de altura, en una montaña rusa sin rozamiento. ¿Con qué rapidez pasa por B, a $2{,}2\ \text{m}$ de altura, y por C, al nivel del suelo? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,7.2],"B":[7,2.2],"C":[10,0],"_g1":[-1.4,0],"_g2":[11.6,0],"_h1":[-0.8,7.2],"_h2":[-0.8,0],"_bb":[7,0],"_c1":[-0.35,7.2],"_c2":[0.35,7.2],"_c3":[0.35,7.7],"_c4":[-0.35,7.7]},"fn":[{"f":"x<4 ? 3.6*(1+cos(PI*x/4)) : 1.1*(1-cos(PI*(x-4)/3))","dom":[0,10]}],"seg":[["_g1","_g2","ground"],["_h1","_h2","dash"],["B","_bb","dash"]],"fill":[["_c1","_c2","_c3","_c4"]],"len":[["_h1","_h2","7,2 m"]],"txt":[{"at":[7.6,0.6],"t":"2,2 m"}],"dots":["B","C"],"labpos":{"A":"NE","B":"N","C":"N"},"w":320}
@idea
Se aplica la tarjeta **Conservación de la energía mecánica**: no hay rozamiento y la normal no trabaja, así que solo importan las alturas, no la forma de la pista ni la masa del carrito.
@trad
Esquema: nivel de referencia en el suelo. En A: $E_c = 0$ y $E_{pg} = mg(7{,}2)$. En B: $h = 2{,}2\ \text{m}$. En C: $h = 0$.

De A a B: $mg(7{,}2) = \dfrac{1}{2}mv_B^2 + mg(2{,}2)$. La masa se simplifica: $v_B^2 = 2(10)(7{,}2 - 2{,}2) = 100$, así que $v_B = 10\ \text{m/s}$.

De A a C: $mg(7{,}2) = \dfrac{1}{2}mv_C^2$, de donde $v_C^2 = 2(10)(7{,}2) = 144$ y $v_C = 12\ \text{m/s}$.

**Respuesta: $v_B = 10\ \text{m/s}$ y $v_C = 12\ \text{m/s}$.**
@fast
Usa $v = \sqrt{2g \cdot (\text{altura que bajó})}$: hasta B bajó $5\ \text{m}$, $v = \sqrt{100} = 10\ \text{m/s}$; hasta C bajó $7{,}2\ \text{m}$, $v = \sqrt{144} = 12\ \text{m/s}$.

@ejemplo De la teoría al ejercicio: resorte que dispara un bloque
@q
Un bloque de $0{,}5\ \text{kg}$ comprime $20\ \text{cm}$ un resorte de constante $400\ \text{N/m}$ sobre un piso liso. Al soltarlo, el bloque sale disparado y sube por una rampa lisa. ¿Qué altura máxima alcanza? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_w1":[0,2],"_w2":[0,0],"_f2":[5,0],"_s1":[0,0.5],"_s2":[1.6,0.5],"_k1":[1.6,0],"_k2":[2.6,0],"_k3":[2.6,1],"_k4":[1.6,1],"_r2":[10.33,4],"_r3":[10.33,0],"_m1":[9.27,3.2],"_m2":[11.1,3.2],"_h1":[11.1,3.2],"_h2":[11.1,0],"_rb":[10.33,0]},"seg":[["_w1","_w2","ground"],["_w2","_f2","ground"],["_f2","_r2","ground"],["_r2","_r3"],["_f2","_rb"],["_s1","_s2","spring"],["_m1","_m2","dash"],["_rb","_h2","dash"],["_h1","_h2","dash"]],"fill":[["_k1","_k2","_k3","_k4"]],"len":[["_h1","_h2","h"]],"txt":[{"at":[2.1,0.5],"t":"m"},{"at":[6.6,0.3],"t":"37°"}],"w":330}
@idea
Tarjetas **Energía con resortes** y **Conservación de la energía mecánica**: la energía elástica se convierte en cinética y luego en potencial gravitatoria; sin rozamiento no se pierde nada en el camino.
@trad
Esquema: estado inicial, resorte comprimido $x = 0{,}2\ \text{m}$ y bloque en reposo en el piso ($h = 0$); estado final, el bloque en su altura máxima ($v = 0$) y el resorte sin deformar.

Conservación: $\dfrac{1}{2}kx^2 = mgh$.

Reemplaza: $\dfrac{1}{2}(400)(0{,}2)^2 = 8\ \text{J}$ y $8 = 0{,}5(10)h$, de donde $h = 1{,}6\ \text{m}$.

**Respuesta: $h = 1{,}6\ \text{m}$.**
@fast
$h = \dfrac{kx^2}{2mg} = \dfrac{400(0{,}04)}{2(0{,}5)(10)} = \dfrac{16}{10} = 1{,}6\ \text{m}$. No hace falta calcular la rapidez con la que sale del resorte.

@ejemplo De la teoría al ejercicio: rampa lisa y piso áspero
@q
Un bloque de $2\ \text{kg}$ se suelta desde $5\ \text{m}$ de altura sobre una rampa lisa y luego recorre un piso horizontal áspero ($\mu_k = 0{,}5$) hasta detenerse. ¿Qué distancia recorre en el piso? ¿Cuánta energía se convierte en calor? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,5],"_g1":[5,0],"_g2":[16,0],"_t":[0,5],"_h1":[-0.8,5],"_h2":[-0.8,0],"_a1":[5,-0.9],"_a2":[15,-0.9],"_k1":[14.2,0],"_k2":[15.2,0],"_k3":[15.2,0.8],"_k4":[14.2,0.8]},"fn":[{"f":"5*pow(1-x/5,2)","dom":[0,5]}],"seg":[["_g1","_g2","ground"],["_h1","_h2","dash"],["_h2","_g1","dash"],["_a1","_a2","dash"]],"circ":[{"c":"_t","r":0.25,"fill":true}],"fill":[["_k1","_k2","_k3","_k4"]],"len":[["_h1","_h2","5 m"],["_a1","_a2","d"]],"txt":[{"at":[2.3,3.6],"t":"liso"},{"at":[10,0.5],"t":"áspero, μk = 0,5"}],"labpos":{"A":"NE"},"w":340}
@idea
Tarjeta **Fuerzas no conservativas: el rozamiento**. En la rampa lisa la energía se conserva; en el piso áspero el rozamiento la disipa toda. Por eso la energía inicial, $mgh$, es igual al calor $fd$.
@trad
Esquema: A (arriba, en reposo, $h = 5\ \text{m}$), B (pie de la rampa) y C (donde se detiene). Solo hay rozamiento en el tramo BC.

Energía en A (nivel de referencia en el piso): $E_M = mgh = 2(10)(5) = 100\ \text{J}$.

En el piso: $N = 20\ \text{N}$ y $f = 0{,}5(20) = 10\ \text{N}$. En C la energía es cero: $100 - 10d = 0$, así que $d = 10\ \text{m}$.

Calor: $Q = fd = 10(10) = 100\ \text{J}$, toda la energía mecánica inicial.

**Respuesta: recorre $10\ \text{m}$ y se convierten en calor $100\ \text{J}$.**
@fast
$mgh = \mu_k mg\,d$, así que $d = \dfrac{h}{\mu_k} = \dfrac{5}{0{,}5} = 10\ \text{m}$, sin importar la masa.

@ejercicio
id: f1-energia-e01
nivel: 1
diag: si
@q
Una moto de $150\ \text{kg}$, incluido su piloto, avanza a $36\ \text{km/h}$. ¿Cuál es su energía cinética?
@opts
A) $750\ \text{J}$
B) $15\,000\ \text{J}$
C) $7500\ \text{J}$
D) $97\,200\ \text{J}$
E) $1500\ \text{J}$
@ans C
@idea
Tarjeta **Energía cinética**: $E_c = \frac{1}{2}mv^2$, con la rapidez en m/s. El dato en km/h obliga a convertir primero.
@pista
$36\ \text{km/h}$ entre $3{,}6$ da la rapidez en m/s.
@trad
Esquema: $m = 150\ \text{kg}$ y $v = \dfrac{36}{3{,}6} = 10\ \text{m/s}$.

Ley: $E_c = \dfrac{1}{2}mv^2$.

Reemplaza: $E_c = \dfrac{1}{2}(150)(10^2) = 7500\ \text{J}$.

**Respuesta: $7500\ \text{J}$ (C).** Sin convertir a m/s sale $97\,200\ \text{J}$ (D); sin el $\frac{1}{2}$, $15\,000\ \text{J}$ (B); sin elevar al cuadrado, $750\ \text{J}$ (A).

@ejercicio
id: f1-energia-e02
nivel: 1
@q
Un niño en un trineo parte del reposo en lo alto de una colina helada, sin rozamiento, y baja recorriendo $10\ \text{m}$ sobre ella hasta el pie, que está $3{,}2\ \text{m}$ más abajo. ¿Con qué rapidez llega al pie de la colina? ($g = 10\ \text{m/s}^2$)
@opts
A) $8\ \text{m/s}$
B) $64\ \text{m/s}$
C) $4\sqrt{2}\ \text{m/s}$
D) $10\sqrt{2}\ \text{m/s}$
E) $32\ \text{m/s}$
@ans A
@idea
Tarjeta **Conservación de la energía mecánica**: sin rozamiento y partiendo del reposo, $v = \sqrt{2gh}$, donde $h$ es la **altura** que baja; la longitud del camino no interviene.
@pista
¿Qué dato importa para la energía potencial: los $10\ \text{m}$ del camino o los $3{,}2\ \text{m}$ de desnivel?
@trad
Esquema: arriba, $v = 0$ y altura $3{,}2\ \text{m}$ sobre el pie; abajo, altura $0$.

Conservación: $mgh = \dfrac{1}{2}mv^2$, así que $v = \sqrt{2gh}$.

Reemplaza: $v = \sqrt{2(10)(3{,}2)} = \sqrt{64} = 8\ \text{m/s}$.

**Respuesta: $8\ \text{m/s}$ (A).** Con los $10\ \text{m}$ del camino sale $10\sqrt{2}\ \text{m/s}$ (D); sin sacar la raíz, $64$ (B); sin el $2$ de la fórmula, $4\sqrt{2}\ \text{m/s}$ (C).

@ejercicio
id: f1-energia-e03
nivel: 2
diag: si
@q
Un auto de $1000\ \text{kg}$ que va a $20\ \text{m/s}$ frena y se detiene después de recorrer $25\ \text{m}$. ¿Cuál es el valor de la fuerza media de frenado?
@opts
A) $800\ \text{N}$
B) $16\,000\ \text{N}$
C) $400\ \text{N}$
D) $8000\ \text{N}$
E) $5 \times 10^6\ \text{N}$
@ans D
@idea
Tarjeta **Teorema del trabajo y la energía cinética**: la fuerza de frenado hace un trabajo negativo, $-Fd$, que se lleva toda la energía cinética. Dan distancia y rapidez, no tiempo: es la señal para usar energía.
@pista
El trabajo de la fuerza de frenado es igual a la energía cinética final menos la inicial.
@trad
Esquema: $v_0 = 20\ \text{m/s}$, $v_f = 0$ y $d = 25\ \text{m}$; la fuerza de frenado se opone al movimiento.

Teorema: $-F\,d = 0 - \dfrac{1}{2}mv_0^2$.

Reemplaza: $F(25) = \dfrac{1}{2}(1000)(20^2) = 200\,000\ \text{J}$, de donde $F = 8000\ \text{N}$.

**Respuesta: $8000\ \text{N}$ (D).** Sin el $\frac{1}{2}$ sale $16\,000\ \text{N}$ (B); con $\dfrac{mv}{d}$ en lugar de la energía, $800\ \text{N}$ (A); si multiplicas por la distancia, $5\times10^6\ \text{N}$ (E).
@fast
$F = \dfrac{E_c}{d} = \dfrac{200\,000}{25} = 8000\ \text{N}$. Con cinemática sale igual: $a = \dfrac{400}{2(25)} = 8\ \text{m/s}^2$ y $F = 1000(8) = 8000\ \text{N}$.

@ejercicio
id: f1-energia-e04
nivel: 2
@q
Un bloque de $4\ \text{kg}$ se desliza a $5\ \text{m/s}$ sobre un piso liso y choca con un resorte de constante $2500\ \text{N/m}$. ¿Cuál es la máxima compresión del resorte?

@fig {"t":"geo","pts":{"_w1":[0,2],"_w2":[0,0],"_f2":[8,0],"_s1":[0,0.6],"_s2":[2.6,0.6],"_k1":[5,0],"_k2":[6.4,0],"_k3":[6.4,1.2],"_k4":[5,1.2],"_v1":[6.4,1.7],"_v2":[4.9,1.7]},"seg":[["_w1","_w2","ground"],["_w2","_f2","ground"],["_s1","_s2","spring"],["_v1","_v2","arrow"]],"fill":[["_k1","_k2","_k3","_k4"]],"txt":[{"at":[5.65,2.15],"t":"5 m/s"},{"at":[5.7,0.6],"t":"4 kg"},{"at":[1.3,1.3],"t":"k"}],"w":280}
@opts
A) $4\ \text{cm}$
B) $20\ \text{cm}$
C) $10\sqrt{2}\ \text{cm}$
D) $20\sqrt{2}\ \text{cm}$
E) $0{,}8\ \text{cm}$
@ans B
@idea
Tarjeta **Energía con resortes**: en un piso liso toda la energía cinética del bloque se convierte en energía elástica en la máxima compresión, donde el bloque se detiene un instante.
@pista
En la máxima compresión, $v = 0$: iguala $\frac{1}{2}mv^2$ con $\frac{1}{2}kx^2$.
@trad
Esquema: antes del choque, $E_c = \dfrac{1}{2}(4)(5^2) = 50\ \text{J}$ y el resorte sin deformar; en la máxima compresión, $v = 0$ y el resorte comprimido $x$.

Conservación: $\dfrac{1}{2}mv^2 = \dfrac{1}{2}kx^2$.

Reemplaza: $50 = \dfrac{1}{2}(2500)x^2$, de donde $x^2 = 0{,}04\ \text{m}^2$ y $x = 0{,}2\ \text{m} = 20\ \text{cm}$.

**Respuesta: $20\ \text{cm}$ (B).** Sin sacar la raíz sale $4\ \text{cm}$ (A); si pones el $\frac{1}{2}$ solo de un lado, $10\sqrt{2}$ (C) o $20\sqrt{2}\ \text{cm}$ (D).
@fast
$x = v\sqrt{\dfrac{m}{k}} = 5\sqrt{\dfrac{4}{2500}} = 5(0{,}04) = 0{,}2\ \text{m}$.

@ejercicio
id: f1-energia-e05
nivel: 2
@q
Un bloque pasa por el punto A de una pista lisa con una rapidez de $10\ \text{m/s}$ y sube hasta el punto B, situado $3{,}2\ \text{m}$ más arriba. ¿Con qué rapidez pasa por B? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,3.2],"_g1":[-1.2,0],"_g2":[9,0],"_bb":[7,0],"_v1":[-0.2,0.9],"_v2":[1.5,0.9],"_c1":[-0.4,0],"_c2":[0.4,0],"_c3":[0.4,0.5],"_c4":[-0.4,0.5]},"fn":[{"f":"1.6*(1-cos(PI*x/7))","dom":[0,7]}],"seg":[["_g1","_g2","ground"],["B","_bb","dash"],["_v1","_v2","arrow"]],"fill":[["_c1","_c2","_c3","_c4"]],"len":[["B","_bb","3,2 m"]],"txt":[{"at":[0.65,1.3],"t":"10 m/s"}],"dots":["B"],"labpos":{"A":"S","B":"N"},"w":300}
@opts
A) $2\ \text{m/s}$
B) $2\sqrt{41}\ \text{m/s}$
C) $6\ \text{m/s}$
D) $2\sqrt{17}\ \text{m/s}$
E) $8\ \text{m/s}$
@ans C
@idea
Tarjeta **Conservación de la energía mecánica**: en la pista lisa, la energía cinética que pierde al subir se convierte en potencial. Se trabaja con energías (o con $v^2$), nunca restando rapideces.
@pista
Escribe $v_B^2 = v_A^2 - 2gh$.
@trad
Esquema: nivel de referencia en A. En A: $v_A = 10\ \text{m/s}$ y $h = 0$; en B: $h = 3{,}2\ \text{m}$.

Conservación: $\dfrac{1}{2}mv_A^2 = \dfrac{1}{2}mv_B^2 + mgh$, así que $v_B^2 = v_A^2 - 2gh$.

Reemplaza: $v_B^2 = 100 - 2(10)(3{,}2) = 100 - 64 = 36$, de donde $v_B = 6\ \text{m/s}$.

**Respuesta: $6\ \text{m/s}$ (C).** Si restas rapideces, $10 - 8 = 2\ \text{m/s}$ (A); si sumas la energía en lugar de restarla, $\sqrt{164} = 2\sqrt{41}\ \text{m/s}$ (B); sin el $2$ de $2gh$, $2\sqrt{17}\ \text{m/s}$ (D).
@fast
Triángulo notable de rapideces: $10^2 = 8^2 + 6^2$, donde $8 = \sqrt{2gh}$. Lo que queda es $6\ \text{m/s}$.

@ejercicio
id: f1-energia-e06
nivel: 2
@q
Un niño de $30\ \text{kg}$ parte del reposo en lo alto de un tobogán de $4\ \text{m}$ de altura y llega al pie con una rapidez de $6\ \text{m/s}$. ¿Cuánta energía mecánica se perdió por el rozamiento? ($g = 10\ \text{m/s}^2$)
@opts
A) $540\ \text{J}$
B) $1200\ \text{J}$
C) $120\ \text{J}$
D) $1740\ \text{J}$
E) $660\ \text{J}$
@ans E
@idea
Tarjeta **Fuerzas no conservativas: el rozamiento**: la energía mecánica disminuye justo en lo que el rozamiento convierte en calor. Lo perdido es la energía inicial menos la final.
@pista
Calcula la energía potencial de arriba y la cinética de abajo, y réstalas.
@trad
Esquema: nivel de referencia en el pie del tobogán. Arriba: $v = 0$ y $h = 4\ \text{m}$; abajo: $v = 6\ \text{m/s}$ y $h = 0$.

Energía inicial: $E_{M,A} = mgh = 30(10)(4) = 1200\ \text{J}$. Energía final: $E_{M,B} = \dfrac{1}{2}(30)(6^2) = 540\ \text{J}$.

Con rozamiento: $E_{M,A} + W_f = E_{M,B}$, así que $W_f = 540 - 1200 = -660\ \text{J}$. Se perdieron $660\ \text{J}$.

**Respuesta: $660\ \text{J}$ (E).** $540\ \text{J}$ (A) es la energía que le queda; $1200\ \text{J}$ (B), la que tenía; sin el $\frac{1}{2}$ de la energía cinética sale $120\ \text{J}$ (C); si sumas, $1740\ \text{J}$ (D).

@ejercicio
id: f1-energia-e07
nivel: 3
@q
Una esfera de $2\ \text{kg}$ se suelta desde una altura de $1{,}8\ \text{m}$ sobre el extremo superior de un resorte vertical de constante $2000\ \text{N/m}$, como muestra la figura. ¿Cuál es la máxima compresión del resorte? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_f1":[-1.2,0],"_f2":[1.6,0],"_s0":[0,0],"_s1":[0,1.6],"_p1":[-0.5,1.6],"_p2":[0.5,1.6],"_b":[0,5.45],"_hb":[0,5.2]},"seg":[["_f1","_f2","ground"],["_s0","_s1","spring"],["_p1","_p2","bold"],["_hb","_s1","dash"]],"circ":[{"c":"_b","r":0.25,"fill":true}],"len":[["_hb","_s1","1,8 m"]],"txt":[{"at":[0.85,0.8],"t":"k"}],"w":150}
@opts
A) $1\ \text{cm}$
B) $6\sqrt{10}\ \text{cm}$
C) $18\ \text{cm}$
D) $2\ \text{cm}$
E) $20\ \text{cm}$
@ans E
@idea
Tarjeta **Energía con resortes**, caso de la esfera que cae sobre un resorte vertical: mientras comprime el resorte la esfera sigue bajando, así que en total baja $h + x$ y $mg(h + x) = \frac{1}{2}kx^2$.
@pista
Toma como nivel de referencia el punto de máxima compresión. ¿Cuánto baja en total la esfera?
@trad
Esquema: la esfera parte del reposo; en la máxima compresión también está quieta y bajó $1{,}8 + x$.

Conservación: $mg(h + x) = \dfrac{1}{2}kx^2$, o sea, $20(1{,}8 + x) = 1000x^2$.

Ordena: $1000x^2 - 20x - 36 = 0$, es decir, $250x^2 - 5x - 9 = 0$. Con la fórmula general: $x = \dfrac{5 + \sqrt{25 + 9000}}{500} = \dfrac{5 + 95}{500} = 0{,}2\ \text{m}$.

Comprueba: $20(1{,}8 + 0{,}2) = 40\ \text{J}$ y $\dfrac{1}{2}(2000)(0{,}2)^2 = 40\ \text{J}$.

**Respuesta: $20\ \text{cm}$ (E).** Si olvidas que la esfera sigue bajando mientras comprime, $36 = 1000x^2$ y sale $6\sqrt{10} \approx 19\ \text{cm}$ (B); con $mg(h - x)$, $18\ \text{cm}$ (C); $1\ \text{cm}$ (A) es la compresión de equilibrio, $\dfrac{mg}{k}$.
@fast
Prueba las alternativas en $mg(h + x) = \frac{1}{2}kx^2$: con $x = 0{,}2$, $20(2) = 40$ y $1000(0{,}04) = 40$. Cumple.

@ejercicio
id: f1-energia-e08
nivel: 3
@q
Un carrito de $0{,}5\ \text{kg}$ se suelta desde una altura de $6\ \text{m}$ en una pista lisa que termina en un rizo circular de $2\ \text{m}$ de radio. ¿Qué fuerza ejerce la pista sobre el carrito en el punto más alto del rizo? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,6],"B":[7,4],"O":[7,2],"_g1":[7,0],"_g2":[10.2,0],"_h1":[-0.7,6],"_h2":[-0.7,0],"_r":[9,2],"_t":[0,6]},"fn":[{"f":"6*pow(1-x/7,2)","dom":[0,7]}],"seg":[["_g1","_g2","ground"],["_h2","_g1","dash"],["_h1","_h2","dash"],["O","_r","dash"]],"circ":[{"c":"O","r":2},{"c":"_t","r":0.18,"fill":true}],"len":[["_h1","_h2","6 m"],["O","_r","2 m"]],"dots":["B","O"],"labpos":{"A":"NE","B":"N","O":"W"},"w":300}
@opts
A) $10\ \text{N}$
B) $15\ \text{N}$
C) $0$
D) $5\ \text{N}$
E) $25\ \text{N}$
@ans D
@idea
Tarjeta **Energía y movimiento circular**: la conservación de la energía da la rapidez en lo alto del rizo y la ecuación radial da la normal. Arriba, la normal y el peso apuntan los dos hacia el centro.
@pista
En lo alto del rizo el carrito está a $2R = 4\ \text{m}$ del suelo. Primero halla $v^2$ ahí.
@trad
Esquema: A (reposo, $h = 6\ \text{m}$) y B (punto más alto del rizo, a $4\ \text{m}$ del suelo). En B, DCL: peso $5\ \text{N}$ y normal $N$, ambos hacia abajo (hacia el centro).

Conservación de A a B: $v_B^2 = 2g(6 - 4) = 2(10)(2) = 40\ \text{m}^2/\text{s}^2$.

Ecuación radial en B: $N + mg = m\dfrac{v_B^2}{R}$, así que $N + 5 = 0{,}5 \cdot \dfrac{40}{2} = 10$.

Resultado: $N = 5\ \text{N}$.

**Respuesta: $5\ \text{N}$ (D).** Si olvidas el peso, $10\ \text{N}$ (A); si lo sumas como en el punto más bajo, $15\ \text{N}$ (B); si usas toda la altura ($v^2 = 2g \cdot 6$), $25\ \text{N}$ (E).
@fast
Como $h = 6\ \text{m}$ supera la altura mínima $2{,}5R = 5\ \text{m}$, la normal arriba no es cero (descarta C). $N = m\left(\dfrac{v_B^2}{R} - g\right) = 0{,}5(20 - 10) = 5\ \text{N}$.
