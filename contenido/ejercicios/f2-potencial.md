@ejercicio
id: f2-potencial-r01
tema: f2-potencial
nivel: 3
@q
Dos cargas puntuales, $q_1 = +2\ \mu\text{C}$ y $q_2 = -6\ \mu\text{C}$, están fijas en los vértices $A$ y $B$ de un triángulo equilátero de $30\ \text{cm}$ de lado. ¿Qué trabajo debe realizar un agente externo para traer lentamente, desde el infinito hasta el vértice $C$, una carga $q_0 = +3\ \mu\text{C}$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[3,0],"C":[1.5,2.598],"_i":[-0.6,4]},"seg":[["A","B"],["B","C","dash"],["C","A","dash"],["_i","C","arrow"]],"circ":[{"c":"A","r":0.12,"fill":true},{"c":"B","r":0.12,"fill":true}],"len":[["A","B","30 cm"]],"dots":["C"],"txt":[{"at":[0,-0.5],"t":"+2 μC"},{"at":[3,-0.5],"t":"−6 μC"},{"at":[-0.6,4.35],"t":"q₀ desde ∞"}],"w":260}
@opts
A) $+0{,}36\ \text{J}$
B) $-0{,}36\ \text{J}$
C) $+0{,}72\ \text{J}$
D) $-1{,}2\ \text{J}$
E) $-0{,}72\ \text{J}$
@ans B
@idea
Tarjeta «Trabajo eléctrico y energía potencial»: desde el infinito, $W^{\text{ext}}_{\infty\to C} = q_0V_C$. El potencial $V_C$ sale de «Potencial de varias cargas: suma con signo», y el dato *triángulo equilátero* dice que las dos cargas están a la misma distancia de $C$.
@pista
Como las dos distancias son iguales, suma primero las cargas con su signo.
@trad
**Esquema.** $C$ está a $d = 0{,}3\ \text{m}$ de $q_1$ y de $q_2$. En el infinito, $V_\infty = 0$.

**Potencial en $C$:** $V_C = \dfrac{k(q_1 + q_2)}{d} = \dfrac{(9 \times 10^{9})(2 - 6)(10^{-6})}{0{,}3} = -120\,000\ \text{V}$.

**Trabajo externo:** $W_{\infty\to C}^{\text{ext}} = q_0(V_C - V_\infty) = (3 \times 10^{-6})(-120\,000 - 0) = -0{,}36\ \text{J}$.

El signo negativo indica que $q_0$ es atraída hacia $C$ (domina $q_2$), y el agente debe frenarla para que llegue lentamente.

**Respuesta: $-0{,}36\ \text{J}$ (B).**
@fast
$W = q_0 \cdot 9\,000 \cdot \dfrac{q_1 + q_2}{d} = (3 \times 10^{-6}) \cdot 9\,000 \cdot \dfrac{-4}{0{,}3} = -0{,}36\ \text{J}$. Si tomas las cargas sin signo ($2 + 6 = 8$) sale $+0{,}72\ \text{J}$, la trampa C. **Respuesta: $-0{,}36\ \text{J}$ (B).**

@ejercicio
id: f2-potencial-r02
tema: f2-potencial
nivel: 5
@q
Un condensador de $3\ \mu\text{F}$ se carga con una batería de $12\ \text{V}$ y luego se desconecta de ella. Después, al cerrar el interruptor $S$, se une con un condensador de $6\ \mu\text{F}$ que estaba descargado, como muestra la figura. ¿Cuánta energía se disipa en el proceso?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[3.6,2.4],"_d":[3.6,0]},"el":[["_a","_b","C","3 μF"],["_b","_c","S","S"],["_c","_d","C","6 μF"],["_d","_a","w"]],"txt":[{"at":[0.45,1.43],"t":"+"},{"at":[0.45,0.97],"t":"−"}],"w":260}
@opts
A) $0$
B) $72\ \mu\text{J}$
C) $216\ \mu\text{J}$
D) $144\ \mu\text{J}$
E) $192\ \mu\text{J}$
@ans D
@idea
Tarjetas «El condensador: capacidad, carga y energía» y «Asociación de condensadores en serie y en paralelo». Al cerrar $S$ los dos quedan entre los mismos nudos (paralelo) y, como no hay batería, la **carga total se conserva**. La energía final resulta menor que la inicial.
@pista
La carga del de $3\ \mu\text{F}$ se reparte entre los dos hasta que ambos tienen el mismo voltaje.
@trad
**Esquema.** Antes: solo el de $3\ \mu\text{F}$, con $12\ \text{V}$. Después: $3\ \mu\text{F}$ y $6\ \mu\text{F}$ en paralelo, sin batería.

**Carga y energía iniciales:** $Q = C_1V_0 = (3\ \mu\text{F})(12\ \text{V}) = 36\ \mu\text{C}$ y $U_0 = \frac{1}{2}(3 \times 10^{-6})(12)^2 = 216 \times 10^{-6}\ \text{J}$.

**Conservación de la carga:** los $36\ \mu\text{C}$ quedan en $C_p = 3 + 6 = 9\ \mu\text{F}$ con un voltaje común $V = \dfrac{36\ \mu\text{C}}{9\ \mu\text{F}} = 4\ \text{V}$.

**Energía final:** $U = \frac{1}{2}(9 \times 10^{-6})(4)^2 = 72 \times 10^{-6}\ \text{J}$.

**Energía disipada** (calor en los cables y radiación): $216 - 72 = 144\ \mu\text{J}$.

**Respuesta: $144\ \mu\text{J}$ (D).**
@fast
Con la carga fija conviene $U = \dfrac{Q^2}{2C}$: al pasar la capacidad de $3$ a $9\ \mu\text{F}$, la energía queda en $\frac{3}{9} = \frac{1}{3}$ de la inicial. Se pierde $\frac{2}{3}$ de $216\ \mu\text{J}$, o sea $144\ \mu\text{J}$. **Respuesta: $144\ \mu\text{J}$ (D).**

@ejercicio
id: f2-potencial-r03
tema: f2-potencial
nivel: 6
@q
Un condensador plano de aire de $5\ \mu\text{F}$ está conectado a una batería de $20\ \text{V}$. Sin desconectarlo, se introduce entre las placas una lámina dieléctrica de constante $\kappa = 4$ que cubre toda el área de las placas y cuyo espesor es la mitad de la separación entre ellas. ¿En cuánto aumenta la carga del condensador?

@fig {"t":"geo","pts":{"_l1":[0,0],"_l2":[0,3],"_r1":[1.6,0],"_r2":[1.6,3],"_s1":[0.8,0],"_s2":[0.8,3],"_lm":[0,1.5],"_rm":[1.6,1.5],"_w1":[-1.4,1.5],"_w2":[-1.4,-1.2],"_w3":[3,-1.2],"_w4":[3,1.5],"_dm":[0.8,3.45],"_d1":[0,3.45],"_d2":[1.6,3.45]},"seg":[["_l1","_l2","bold"],["_r1","_r2","bold"],["_dm","_d1","arrow"],["_dm","_d2","arrow"]],"fill":[["_l1","_s1","_s2","_l2"]],"el":[["_lm","_w1","w"],["_w1","_w2","w"],["_w2","_w3","bat","20 V"],["_w3","_w4","w"],["_w4","_rm","w"]],"txt":[{"at":[0.4,2.2],"t":"κ"},{"at":[0.8,3.85],"t":"d"}],"w":240}
@opts
A) $20\ \mu\text{C}$
B) $150\ \mu\text{C}$
C) $160\ \mu\text{C}$
D) $300\ \mu\text{C}$
E) $60\ \mu\text{C}$
@ans E
@idea
Tarjeta «Condensador de placas paralelas y dieléctricos»: la lámina llena toda el área pero solo la mitad del espesor, así que el condensador se parte en dos **en serie** (aire de espesor $\frac{d}{2}$ y dieléctrico de espesor $\frac{d}{2}$). Como sigue *conectado*, $V$ es fijo y $\Delta Q = \Delta C \cdot V$.
@pista
Un condensador de espesor $\frac{d}{2}$ tiene el doble de capacidad que el mismo condensador de espesor $d$.
@trad
**Esquema.** Con $C_0 = \dfrac{\varepsilon_0 A}{d} = 5\ \mu\text{F}$: la parte de aire (espesor $\frac{d}{2}$) tiene $C_a = 2C_0 = 10\ \mu\text{F}$ y la parte con dieléctrico (espesor $\frac{d}{2}$ y $\kappa = 4$) tiene $C_d = \kappa \cdot 2C_0 = 40\ \mu\text{F}$.

**En serie:** $C = \dfrac{10 \cdot 40}{10 + 40} = 8\ \mu\text{F}$.

**Cargas con $V = 20\ \text{V}$ fijo:** antes $Q_0 = (5\ \mu\text{F})(20\ \text{V}) = 100\ \mu\text{C}$; después $Q = (8\ \mu\text{F})(20\ \text{V}) = 160\ \mu\text{C}$.

**Aumento:** $160 - 100 = 60\ \mu\text{C}$.

**Respuesta: $60\ \mu\text{C}$ (E).** Si la lámina llenara todo el espacio, el aumento sería $300\ \mu\text{C}$ (D); con la lámina en la mitad del área (paralelo), $150\ \mu\text{C}$ (B); y $160\ \mu\text{C}$ (C) es la carga final, no el aumento.
@fast
Truco de academia: una lámina de espesor $t$ y constante $\kappa$ «se ve» como aire de espesor $\frac{t}{\kappa}$. El espesor efectivo es $\frac{d}{2} + \frac{d/2}{4} = \frac{5d}{8}$, así que $C = 5 \cdot \frac{8}{5} = 8\ \mu\text{F}$. El aumento de capacidad es $3\ \mu\text{F}$ y, con $20\ \text{V}$, el de carga es $60\ \mu\text{C}$. **Respuesta: $60\ \mu\text{C}$ (E).**

@ejercicio
id: f2-potencial-r04
tema: f2-potencial
nivel: 6
@q
Sobre una mesa horizontal, lisa y aislante hay dos cargas fijas de $+5\ \mu\text{C}$ separadas $60\ \text{cm}$. Una esferita de $2\ \text{g}$ con carga $+5\ \mu\text{C}$ se suelta desde el reposo en el punto $A$, que está sobre la mediatriz del segmento que une las cargas fijas y a $40\ \text{cm}$ de él. ¿Con qué rapidez se moverá la esferita cuando esté muy lejos de las cargas fijas?

@fig {"t":"geo","pts":{"_q1":[-3,0],"_q2":[3,0],"_m":[0,0],"A":[0,4],"_v":[0,5.8]},"seg":[["_q1","_q2","dash"],["_q1","A","dash"],["_q2","A","dash"],["_m","A","dash"],["A","_v","force","v"]],"circ":[{"c":"_q1","r":0.15,"fill":true},{"c":"_q2","r":0.15,"fill":true},{"c":"A","r":0.12,"fill":true}],"len":[["_q2","A","50 cm"],["_m","A","40 cm"],["_q1","_m","30 cm"]],"labpos":{"A":"W"},"txt":[{"at":[-3,-0.55],"t":"+5 μC"},{"at":[3,-0.55],"t":"+5 μC"}],"w":280}
@opts
A) $15\ \text{m/s}$
B) $15\sqrt{2}\ \text{m/s}$
C) $30\ \text{m/s}$
D) $30\sqrt{2}\ \text{m/s}$
E) $10\sqrt{15}\ \text{m/s}$
@ans C
@idea
Tarjeta «Trabajo eléctrico y energía potencial» junto con la conservación de la energía de Física I: la energía potencial eléctrica que la esferita tiene en $A$, $U_A = qV_A$, se convierte toda en cinética cuando se aleja al infinito, donde $V = 0$. El potencial $V_A$ sale de «Potencial de varias cargas: suma con signo».
@pista
$A$ está a $50\ \text{cm}$ de cada carga fija: triángulo $30$-$40$-$50$.
@trad
**Esquema.** La mitad de la separación es $30\ \text{cm}$ y la altura es $40\ \text{cm}$: cada carga fija está a $d = \sqrt{0{,}3^2 + 0{,}4^2} = 0{,}5\ \text{m}$ de $A$. La mesa es lisa y horizontal, así que el peso y la normal no hacen trabajo. Por simetría, la esferita se aleja por la mediatriz.

**Potencial en $A$:** $V_A = 2 \cdot \dfrac{kQ}{d} = 2 \cdot \dfrac{(9 \times 10^{9})(5 \times 10^{-6})}{0{,}5} = 180\,000\ \text{V}$.

**Energía potencial en $A$:** $U_A = qV_A = (5 \times 10^{-6})(180\,000) = 0{,}9\ \text{J}$. Muy lejos, $U_\infty = 0$.

**Conservación de la energía:** $U_A + 0 = 0 + \frac{1}{2}mv^2 \Rightarrow 0{,}9 = \frac{1}{2}(0{,}002)\,v^2 \Rightarrow v^2 = 900$.

**Respuesta: $v = 30\ \text{m/s}$ (C).** Con una sola carga fija saldría $15\sqrt{2}\ \text{m/s}$ (B); usando $30\ \text{cm}$ como distancia, $10\sqrt{15}\ \text{m/s}$ (E).
@fast
El campo hace sobre la esferita, desde $A$ hasta el infinito, el trabajo $W = q(V_A - 0)$, y todo ese trabajo es energía cinética. Con $V_A = 9\,000 \cdot \frac{5 + 5}{0{,}5} = 180\,000\ \text{V}$: $\frac{1}{2}(0{,}002)v^2 = (5 \times 10^{-6})(180\,000) = 0{,}9 \Rightarrow v = 30\ \text{m/s}$. **Respuesta: $30\ \text{m/s}$ (C).**
