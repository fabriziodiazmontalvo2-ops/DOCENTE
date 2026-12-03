@ejercicio
id: f1-estatica-r01
tema: f1-estatica
nivel: 3
@q
El bloque $A$, de $10\ \text{kg}$, descansa sobre un plano inclinado liso de $30^\circ$. Una cuerda paralela al plano lo une, pasando por una polea ideal, con el bloque $B$, que cuelga. ¿Qué masa debe tener $B$ para que el sistema esté en equilibrio? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_o":[0,0],"_top":[7.794,4.5],"_base":[7.794,0],"_q0":[2.598,1.5],"_q1":[3.984,2.3],"_q2":[3.384,3.339],"_q3":[1.998,2.539],"_P":[8.127,4.923],"_tg":[7.927,5.269],"_at":[3.684,2.82],"_vt":[8.527,4.923],"_vb":[8.527,2.4],"_h":[2,0],"_b0":[7.977,1.3],"_b1":[9.077,1.3],"_b2":[9.077,2.4],"_b3":[7.977,2.4]},"fill":[["_q0","_q1","_q2","_q3"],["_b0","_b1","_b2","_b3"]],"circ":[{"c":"_P","r":0.4}],"seg":[["_o","_top","ground"],["_top","_base"],["_o","_base"],["_q0","_q1"],["_q1","_q2"],["_q2","_q3"],["_q3","_q0"],["_at","_tg"],["_top","_P","bold"],["_vt","_vb"],["_b0","_b1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b0"]],"dots":["_P"],"ang":[{"v":"_o","a":"_h","b":"_top","t":"30°"}],"txt":[{"at":[2.991,2.42],"t":"A"},{"at":[8.527,1.85],"t":"B"}],"w":320}
@opts
A) $10\ \text{kg}$
B) $5\sqrt{3}\ \text{kg}$
C) $5\ \text{kg}$
D) $20\ \text{kg}$
E) $50\ \text{kg}$
@ans C
@idea
Tarjetas «Plano inclinado: descomponer el peso» y «Poleas». La polea ideal transmite la misma tensión a los dos bloques, y en $A$ esa tensión es **paralela al plano**: solo compite con la componente $W_A\operatorname{sen}30^\circ$ del peso.
@pista
Haz el DCL de $B$ y el de $A$ por separado. ¿Qué componente del peso de $A$ equilibra la tensión?
@trad
DCL de $B$: su peso $m_B g$ (abajo) y la tensión $T$ (arriba). Equilibrio: $T = m_B g$.

DCL de $A$: su peso $W_A = 100\ \text{N}$, la normal (perpendicular al plano) y la tensión $T$ (paralela al plano, hacia la polea).

Eje paralelo al plano: $T = W_A\operatorname{sen}30^\circ = 100 \cdot \dfrac{1}{2} = 50\ \text{N}$.

Entonces $m_B \cdot 10\ \text{m/s}^2 = 50\ \text{N} \Rightarrow m_B = 5\ \text{kg}$.

**Respuesta: $5\ \text{kg}$ (C).** Con coseno sale $5\sqrt{3}\ \text{kg}$ (B); $50\ \text{kg}$ (E) es confundir la tensión, en newtons, con la masa.
@fast
El peso de $B$ iguala a la componente del peso de $A$ a lo largo del plano: $m_B = m_A\operatorname{sen}30^\circ = 10 \cdot \dfrac{1}{2} = 5\ \text{kg}$. **Respuesta: $5\ \text{kg}$ (C).**

@ejercicio
id: f1-estatica-r02
tema: f1-estatica
nivel: 5
@q
En el sistema de la figura, la carga pesa $300\ \text{N}$ y cada una de las dos poleas móviles pesa $20\ \text{N}$. ¿Qué fuerza vertical $F$ hay que aplicar al extremo libre de la cuerda para mantener el sistema en equilibrio?

@fig {"t":"geo","pts":{"_ce0":[4.1,8],"_ce1":[1.9,8],"_Ac":[4,5.2],"_Bc":[3.4,2.2],"_c1a":[3.4,8],"_c1b":[3.4,5.2],"_c1c":[4.6,5.2],"_c1d":[4.6,6.6],"_F":[4.6,8.4],"_c2a":[2.8,8],"_c2b":[2.8,2.2],"_c2c":[4,2.2],"_c2d":[4,5.2],"_l0":[3.4,2.2],"_l1":[3.4,1],"_k0":[2.7,-0.3],"_k1":[4.1,-0.3],"_k2":[4.1,1],"_k3":[2.7,1]},"circ":[{"c":"_Ac","r":0.6},{"c":"_Bc","r":0.6}],"fill":[["_k0","_k1","_k2","_k3"]],"seg":[["_ce0","_ce1","ground"],["_c1a","_c1b"],["_c1c","_c1d"],["_c1d","_F","force","F"],["_c2a","_c2b"],["_c2c","_c2d"],["_l0","_l1"],["_k0","_k1"],["_k1","_k2"],["_k2","_k3"],["_k3","_k0"]],"dots":["_Ac","_Bc"],"txt":[{"at":[3.4,0.35],"t":"300 N"}],"w":200}
@opts
A) $75\ \text{N}$
B) $80\ \text{N}$
C) $160\ \text{N}$
D) $85\ \text{N}$
E) $90\ \text{N}$
@ans E
@idea
Tarjeta «Poleas»: dos poleas móviles en cascada. Cada una cuelga de dos tramos de una misma cuerda y sostiene **lo que cuelga de ella más su propio peso**: $2T = (\text{lo que cuelga}) + P$. Se resuelve de abajo hacia arriba.
@pista
Empieza por la polea de abajo: ¿qué tensión tiene la cuerda que la rodea? Esa tensión es la que jala hacia abajo a la polea de arriba.
@trad
Esquema: la cuerda 2 rodea la polea de abajo (un extremo al techo y el otro al eje de la polea de arriba); la cuerda 1 rodea la polea de arriba (un extremo al techo y el otro es el que se jala con $F$).

DCL de la polea de abajo (con la carga): arriba, los dos tramos de la cuerda 2, $2T_2$; abajo, $300 + 20 = 320\ \text{N}$. Equilibrio: $2T_2 = 320\ \text{N} \Rightarrow T_2 = 160\ \text{N}$.

DCL de la polea de arriba: arriba, los dos tramos de la cuerda 1, $2T_1$; abajo, la cuerda 2 que cuelga de su eje ($160\ \text{N}$) y su peso ($20\ \text{N}$). Equilibrio: $2T_1 = 160 + 20 = 180\ \text{N} \Rightarrow T_1 = 90\ \text{N}$.

La fuerza $F$ es la tensión de la cuerda 1: $F = 90\ \text{N}$.

**Respuesta: $90\ \text{N}$ (E).** Sin los pesos de las poleas saldría $75\ \text{N}$ (A); sumar los dos pesos a la carga y dividir entre $4$ da $85\ \text{N}$ (D), pero el peso de la polea de arriba solo se reparte entre dos tramos.
@fast
En cada polea móvil, suma su peso a lo que cuelga y divide entre dos: $\dfrac{300 + 20}{2} = 160$ y $\dfrac{160 + 20}{2} = 90\ \text{N}$. **Respuesta: $90\ \text{N}$ (E).**

@ejercicio
id: f1-estatica-r03
tema: f1-estatica
nivel: 6
@q
Una esfera lisa y homogénea de $100\ \text{N}$ y $30\ \text{cm}$ de radio está en equilibrio apoyada en una pared vertical lisa y sostenida por una cuerda de $20\ \text{cm}$ atada a la pared, como muestra la figura. ¿Cuál es la tensión de la cuerda?

@fig {"t":"geo","pts":{"_w0":[0,8],"_w1":[0,-0.5],"_C":[3,3],"_A":[0,7],"_S":[1.2,5.4],"_R":[6,3]},"circ":[{"c":"_C","r":3,"fill":true},{"c":"_C","r":3}],"seg":[["_w0","_w1","ground"],["_A","_S"],["_C","_R","dash"]],"len":[["_C","_R","30 cm"]],"txt":[{"at":[1.75,6.75],"t":"20 cm"}],"dots":["_C"],"w":200}
@opts
A) $75\ \text{N}$
B) $\dfrac{500}{3}\ \text{N}$
C) $100\ \text{N}$
D) $125\ \text{N}$
E) $80\ \text{N}$
@ans D
@idea
Tarjetas «Diagrama de cuerpo libre (DCL)» y «Teorema de Lami y triángulo de fuerzas». El dato clave es «pared lisa»: la normal es horizontal y **pasa por el centro**, igual que el peso. Entonces la tensión también apunta al centro: la cuerda prolongada llega al centro y el ángulo sale de las longitudes, $20 + 30 = 50\ \text{cm}$ frente a un radio de $30\ \text{cm}$.
@pista
Prolonga la cuerda hasta el centro de la esfera. ¿Cuánto mide ese segmento y a qué distancia horizontal de la pared está el centro?
@trad
DCL de la esfera: el peso $W = 100\ \text{N}$ (abajo), la normal $N$ (horizontal) y la tensión $T$ (a lo largo de la cuerda). El peso y la normal pasan por el centro $C$; para que la esfera no gire, la tensión también debe apuntar a $C$.

Geometría: desde el punto $A$ de la pared hasta el centro hay $20 + 30 = 50\ \text{cm}$, y el centro está a un radio de la pared, $30\ \text{cm}$. El triángulo $APC$ es el 3-4-5:

@fig {"t":"geo","pts":{"A":[0,7],"P":[0,3],"C":[3,3]},"seg":[["A","P"],["A","C","bold"],["P","C","dash"]],"len":[["A","P","40 cm"],["P","C","30 cm"]],"txt":[{"at":[2.3,5.6],"t":"50 cm"}],"ang":[{"v":"A","a":"P","b":"C","t":"37°"},{"v":"P","a":"C","b":"A","right":true}],"dots":["C"],"labpos":{"A":"O","P":"O","C":"SE"},"w":200}

$\operatorname{sen}\theta = \dfrac{30}{50} = 0{,}6 \Rightarrow \theta = 37^\circ$ entre la cuerda y la pared.

$\sum F_y = 0$: $T\cos 37^\circ = 100\ \text{N} \Rightarrow T = \dfrac{100}{0{,}8} = 125\ \text{N}$.

$\sum F_x = 0$: $N = T\operatorname{sen}37^\circ = 125 \cdot 0{,}6 = 75\ \text{N}$.

**Respuesta: $125\ \text{N}$ (D).** $75\ \text{N}$ (A) es la reacción de la pared; si tomas $53^\circ$ con la pared sale $\dfrac{500}{3}\ \text{N}$ (B).
@fast
El triángulo de fuerzas es semejante al triángulo $APC$: el peso va con el lado vertical ($40$), la normal con el horizontal ($30$) y la tensión con la cuerda ($50$). Entonces $T = 100 \cdot \dfrac{50}{40} = 125\ \text{N}$. **Respuesta: $125\ \text{N}$ (D).**

@ejercicio
id: f1-estatica-r04
tema: f1-estatica
nivel: 6
@q
Una esfera de $50\ \text{N}$ cuelga de un hilo. Una fuerza $F$, cuya dirección se puede elegir, la mantiene en equilibrio con el hilo desviado $37^\circ$ de la vertical, como muestra la figura. ¿Cuál es el menor valor posible de $F$?

@fig {"t":"geo","pts":{"_ce0":[1.6,6],"_ce1":[-1.6,6],"_O":[0,6],"_B":[3,2],"_v":[0,1.2],"_vs":[0,3],"_Bt":[2.76,2.32]},"circ":[{"c":"_B","r":0.4,"fill":true},{"c":"_B","r":0.4}],"seg":[["_ce0","_ce1","ground"],["_O","_Bt"],["_O","_v","dash"]],"ang":[{"v":"_O","a":"_vs","b":"_B","t":"37°"}],"w":170}
@opts
A) $37{,}5\ \text{N}$
B) $30\ \text{N}$
C) $40\ \text{N}$
D) $24\ \text{N}$
E) $50\ \text{N}$
@ans B
@idea
Tarjeta «Teorema de Lami y triángulo de fuerzas», con un razonamiento poco usual. Peso, tensión y $F$ forman un triángulo cerrado: el peso es un lado fijo y la tensión tiene una dirección fija, la del hilo. $F$ es el lado que cierra el triángulo, y es **mínima cuando es perpendicular al hilo** (la distancia más corta de un punto a una recta).
@pista
Dibuja el peso como una flecha vertical y, por su inicio, una recta con la dirección del hilo. ¿Cuál es el segmento más corto que une la punta del peso con esa recta?
@trad
DCL de la esfera: el peso $W = 50\ \text{N}$ (abajo), la tensión $T$ (a lo largo del hilo, a $37^\circ$ de la vertical) y la fuerza $F$.

Triángulo de fuerzas: dibuja $W$ vertical y, por su inicio, una recta punteada con la dirección del hilo; la tensión debe estar sobre ella. $F$ va desde la punta de $W$ hasta esa recta, y el segmento más corto es el perpendicular:

@fig {"t":"geo","pts":{"_A0":[0,5],"_A1":[0,0],"_A2":[2.4,1.8],"_Lx":[3.75,0],"_Le":[3.96,-0.28]},"seg":[["_A0","_Le","dash"],["_A1","_Lx","dash"],["_A0","_A1","force"],["_A1","_A2","force"],["_A2","_A0","force"]],"ang":[{"v":"_A2","a":"_A0","b":"_A1","right":true}],"txt":[{"at":[-1.1,2.5],"t":"W = 50"},{"at":[1.6,3.9],"t":"T = 40"},{"at":[1.9,0.65],"t":"F = 30"},{"at":[2.3,-0.5],"t":"37,5"}],"w":220}

Con $F$ perpendicular al hilo, el triángulo es rectángulo, con hipotenusa $W$ y un ángulo de $37^\circ$ entre $W$ y $T$:

$F_{\min} = W\operatorname{sen}37^\circ = 50 \cdot 0{,}6 = 30\ \text{N}$; en ese caso, $T = W\cos 37^\circ = 40\ \text{N}$.

**Respuesta: $30\ \text{N}$ (B).** Una fuerza horizontal tendría que valer $W\tan 37^\circ = 37{,}5\ \text{N}$ (A), que es más; $40\ \text{N}$ (C) es la tensión en el caso mínimo.
@fast
La fuerza mínima es perpendicular al hilo: $F = W\operatorname{sen}37^\circ = 50 \cdot 0{,}6 = 30\ \text{N}$. **Respuesta: $30\ \text{N}$ (B).**
