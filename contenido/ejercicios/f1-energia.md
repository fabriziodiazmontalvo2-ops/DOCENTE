@ejercicio
id: f1-energia-r01
tema: f1-energia
nivel: 3
@q
La energía cinética de un cuerpo aumenta en $125\,\%$. ¿En qué porcentaje aumentó su rapidez?
@opts
A) $125\,\%$
B) $50\,\%$
C) $62{,}5\,\%$
D) $150\,\%$
E) $225\,\%$
@ans B
@idea
Tarjeta «Energía cinética»: $E_c = \frac{1}{2}mv^2$ es proporcional al **cuadrado** de la rapidez. El dato «aumenta en $125\,\%$» delata un factor $2{,}25 = 1{,}5^2$.
@pista
Aumentar en $125\,\%$ significa que la nueva energía es $100\,\% + 125\,\% = 225\,\%$ de la inicial.
@trad
Esquema: al inicio $E_c = \frac{1}{2}mv^2$; al final $E_c' = 2{,}25\,E_c$ y la masa no cambia.

Ley: $\dfrac{E_c'}{E_c} = \left(\dfrac{v'}{v}\right)^2 = 2{,}25$.

Saca raíz: $\dfrac{v'}{v} = 1{,}5$, o sea, la nueva rapidez es el $150\,\%$ de la inicial.

Resultado: la rapidez aumentó en $150\,\% - 100\,\% = 50\,\%$.

**Respuesta: $50\,\%$ (B).** $150\,\%$ (D) es el factor $1{,}5$, no el aumento; $62{,}5\,\%$ (C) sale de dividir $125$ entre $2$ en lugar de sacar raíz.
@fast
Factor de energía $2{,}25 \Rightarrow$ factor de rapidez $\sqrt{2{,}25} = 1{,}5 \Rightarrow$ aumento del $50\,\%$.

@ejercicio
id: f1-energia-r02
tema: f1-energia
nivel: 5
@q
Un resorte de constante $800\ \text{N/m}$, comprimido $0{,}25\ \text{m}$, dispara un bloque de $2\ \text{kg}$ sobre un piso liso. Después el bloque atraviesa el tramo áspero AB, de $2\ \text{m}$ ($\mu_k = 0{,}5$), y sube por una rampa lisa. ¿Qué altura máxima alcanza en la rampa? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[4,0],"B":[12,0],"_w1":[0,2.4],"_w2":[0,0],"_s1":[0,0.6],"_s2":[2.2,0],"_s3":[2.2,0.6],"_k1":[2.2,0],"_k2":[3.4,0],"_k3":[3.4,1.2],"_k4":[2.2,1.2],"_r2":[16,3],"_r3":[16,0]},"seg":[["_w1","_w2","ground"],["_w2","B","ground"],["B","_r2","ground"],["_r2","_r3"],["B","_r3"],["_s1","_s3","spring"],["A","B","accent"]],"fill":[["_k1","_k2","_k3","_k4"]],"len":[["A","B","2 m"]],"txt":[{"at":[8,0.55],"t":"μk = 0,5"},{"at":[2.8,0.6],"t":"m"},{"at":[14.4,0.4],"t":"liso"}],"dots":["A","B"],"labpos":{"A":"S","B":"S"},"w":330}
@opts
A) $1{,}25\ \text{m}$
B) $1{,}5\ \text{m}$
C) $0{,}25\ \text{m}$
D) $2{,}25\ \text{m}$
E) $2{,}5\ \text{m}$
@ans C
@idea
Tarjeta «Fuerzas no conservativas: el rozamiento», con la energía inicial de la tarjeta «Energía con resortes». Lo delata la mezcla de tramos: liso (la energía se conserva) y áspero AB (se pierde $fd$).
@pista
Haz un balance de energía: lo que guarda el resorte, menos lo que se pierde en AB, es lo que llega a convertirse en altura.
@trad
Esquema: estado inicial, resorte comprimido y bloque en reposo; estado final, el bloque quieto en su altura máxima en la rampa. Solo hay rozamiento en AB.

Energía inicial: $E_{pe} = \dfrac{1}{2}(800)(0{,}25)^2 = 25\ \text{J}$.

Rozamiento en AB: $N = 20\ \text{N}$, $f = 0{,}5(20) = 10\ \text{N}$ y $W_f = -10(2) = -20\ \text{J}$.

Balance: $25 - 20 = mgh = 2(10)h$, así que $h = \dfrac{5}{20} = 0{,}25\ \text{m}$.

**Respuesta: $0{,}25\ \text{m}$ (C).** Sin rozamiento saldría $1{,}25\ \text{m}$ (A); sin el $\frac{1}{2}$ del resorte, $1{,}5\ \text{m}$ (B); si sumas el trabajo del rozamiento, $2{,}25\ \text{m}$ (D); si divides entre la masa y no entre el peso, $2{,}5\ \text{m}$ (E).

@ejercicio
id: f1-energia-r03
tema: f1-energia
nivel: 6
@q
Un cuerpo pequeño parte casi del reposo desde la cima de una superficie semiesférica lisa de $1{,}5\ \text{m}$ de radio y resbala por ella. ¿A qué altura sobre la base se separa de la superficie y con qué rapidez? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"O":[0,0],"_T":[0,1.5],"_c":[0,1.62],"_q":[1.06,1.06],"_g1":[-2.1,0],"_g2":[2.3,0]},"arc":[{"c":"O","r":1.5,"a0":0,"a1":180}],"seg":[["_g1","_g2","ground"],["O","_q","dash"]],"circ":[{"c":"_c","r":0.12,"fill":true}],"len":[["O","_q","1,5 m"]],"dots":["O"],"labpos":{"O":"S"},"w":230}
@opts
A) $1\ \text{m}$ y $\sqrt{10}\ \text{m/s}$
B) $0{,}5\ \text{m}$ y $\sqrt{10}\ \text{m/s}$
C) $1\ \text{m}$ y $2\sqrt{5}\ \text{m/s}$
D) $0$ y $\sqrt{30}\ \text{m/s}$
E) $0{,}75\ \text{m}$ y $\sqrt{15}\ \text{m/s}$
@ans A
@idea
Tarjeta «Energía y movimiento circular», caso de la semiesfera: la conservación de la energía da $v^2$ y la ecuación radial dice cuándo la normal se anula. El dato «casi del reposo desde la cima» es el que permite usar $v_0 = 0$.
@pista
En el punto de separación $N = 0$: la componente radial del peso sola es la fuerza centrípeta.
@trad
Esquema: el cuerpo está en un punto cuyo radio forma $\theta$ con la vertical, a una altura $R\cos\theta$ sobre la base; bajó $R(1 - \cos\theta)$ desde la cima.

Energía: $v^2 = 2gR(1 - \cos\theta)$.

Ecuación radial (DCL: peso y normal): $mg\cos\theta - N = m\dfrac{v^2}{R}$. Al separarse, $N = 0$: $g\cos\theta = 2g(1 - \cos\theta)$, de donde $\cos\theta = \dfrac{2}{3}$.

Altura sobre la base: $R\cos\theta = 1{,}5\left(\dfrac{2}{3}\right) = 1\ \text{m}$. Bajó $0{,}5\ \text{m}$, así que $v^2 = 2(10)(0{,}5) = 10$ y $v = \sqrt{10}\ \text{m/s}$.

**Respuesta: $1\ \text{m}$ y $\sqrt{10}\ \text{m/s}$ (A).** $0{,}5\ \text{m}$ (B) es lo que baja, no la altura sobre la base; si usas $1\ \text{m}$ como caída, sale $2\sqrt{5}\ \text{m/s}$ (C); si crees que no se separa y llega a la base, $\sqrt{30}\ \text{m/s}$ (D).
@fast
Siempre se separa a $\frac{2}{3}R$ sobre la base, después de bajar $\frac{R}{3}$: aquí $1\ \text{m}$ de altura y $0{,}5\ \text{m}$ de caída, $v = \sqrt{2(10)(0{,}5)} = \sqrt{10}\ \text{m/s}$.

@ejercicio
id: f1-energia-r04
tema: f1-energia
nivel: 6
@q
Un bloque de $2\ \text{kg}$ se suelta sobre un plano inclinado $53^\circ$ ($\mu_k = 0{,}5$), a $0{,}6\ \text{m}$, medidos sobre el plano, del extremo libre de un resorte de constante $200\ \text{N/m}$ que está fijo al pie del plano. ¿Cuál es la máxima compresión del resorte? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[4.5,0],"C":[4.5,6],"_p1":[0,0],"_p2":[-0.8,0.6],"_s1":[-0.32,0.24],"_s2":[0.58,1.44],"_c1":[2.7,3.6],"_c2":[3.3,4.4],"_c3":[2.66,4.88],"_c4":[2.06,4.08],"_d1":[-0.14,1.98],"_d2":[1.66,4.38],"_e1":[0.82,1.26],"_e2":[-0.3,2.1]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_p1","_p2","bold"],["_s1","_s2","spring"],["_d1","_d2","dash"],["_e1","_e2","dash"]],"fill":[["_c1","_c2","_c3","_c4"]],"len":[["_d1","_d2","0,6 m"]],"ang":[{"v":"A","a":"B","b":"C","t":"53°"}],"nolab":true,"w":230}
@opts
A) $20\ \text{cm}$
B) $40\ \text{cm}$
C) $10\sqrt{6}\ \text{cm}$
D) $30\ \text{cm}$
E) $5\ \text{cm}$
@ans D
@idea
Combina las tarjetas «Energía con resortes» y «Fuerzas no conservativas: el rozamiento». La clave: mientras comprime el resorte el bloque **sigue bajando** y sigue rozando, así que el peso y el rozamiento actúan a lo largo de $0{,}6 + x$, no solo de $0{,}6\ \text{m}$.
@pista
Escribe el balance para todo el recorrido $0{,}6 + x$: trabajo del peso menos trabajo del rozamiento igual a la energía elástica final.
@trad
DCL del bloque mientras baja: peso $20\ \text{N}$, normal $N = 20\cos 53^\circ = 12\ \text{N}$ y rozamiento $f = 0{,}5(12) = 6\ \text{N}$ hacia arriba del plano. La componente del peso a lo largo del plano vale $20\operatorname{sen}53^\circ = 16\ \text{N}$.

Balance desde que se suelta hasta la máxima compresión (en los dos estados está quieto): $(16 - 6)(0{,}6 + x) = \dfrac{1}{2}(200)x^2$.

Ordena: $100x^2 - 10x - 6 = 0$, o sea, $50x^2 - 5x - 3 = 0$. Fórmula general: $x = \dfrac{5 + \sqrt{25 + 600}}{100} = \dfrac{5 + 25}{100} = 0{,}3\ \text{m}$.

Comprueba: $10(0{,}9) = 9\ \text{J}$ y $\dfrac{1}{2}(200)(0{,}3)^2 = 9\ \text{J}$.

**Respuesta: $30\ \text{cm}$ (D).** Sin rozamiento sale $40\ \text{cm}$ (B); sin el $\frac{1}{2}$ del resorte, $20\ \text{cm}$ (A); si el recorrido es solo $0{,}6\ \text{m}$, $10\sqrt{6}\ \text{cm}$ (C); $5\ \text{cm}$ (E) es la compresión de equilibrio, no la máxima.
@fast
Fuerza neta a favor del movimiento antes de tocar el resorte: $16 - 6 = 10\ \text{N}$. Prueba las alternativas en $10(0{,}6 + x) = 100x^2$: solo $x = 0{,}3$ cumple ($9 = 9$).
