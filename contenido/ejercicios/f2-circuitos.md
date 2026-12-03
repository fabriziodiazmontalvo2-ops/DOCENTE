@ejercicio
id: f2-circuitos-r01
tema: f2-circuitos
nivel: 3
@q
Una terma eléctrica está diseñada para funcionar con $220\ \text{V}$. En las horas de mayor consumo, el voltaje de la red de un barrio de Huancayo baja un 10 %. Si la resistencia de la terma no cambia, ¿en qué porcentaje disminuye su potencia?
@opts
A) 10 %
B) 20 %
C) 81 %
D) 19 %
E) 1 %
@ans D
@idea
Tarjeta «Potencia eléctrica y efecto Joule»: con la resistencia fija, $P = \frac{V^2}{R}$ es proporcional al **cuadrado** del voltaje. El dato *la resistencia no cambia* lo delata.
@pista
Si el voltaje queda en el 90 %, ¿qué fracción de la potencia queda?
@trad
**Esquema.** Antes: voltaje $V$ y potencia $P = \frac{V^2}{R}$. Después: $V' = 0{,}9V$ con la misma $R$.

**Nueva potencia:** $P' = \dfrac{(0{,}9V)^2}{R} = 0{,}81\,\dfrac{V^2}{R} = 0{,}81P$.

**Disminución:** $P - P' = 0{,}19P$, es decir, un 19 %.

**Comprobación con números:** si $R = 22\ \Omega$, $P = \frac{220^2}{22} = 2\,200\ \text{W}$ y $P' = \frac{198^2}{22} = 1\,782\ \text{W}$. La disminución es $418\ \text{W}$, y $\frac{418}{2\,200} = 0{,}19$.

**Respuesta: 19 % (D).** 10 % (A) supone que la potencia es proporcional al voltaje y 81 % (C) es lo que queda, no lo que disminuye.
@fast
Dos descuentos sucesivos de 10 % (uno por cada $V$ de $V^2$): $10 + 10 - \frac{10 \cdot 10}{100} = 19\,\%$. **Respuesta: 19 % (D).**

@ejercicio
id: f2-circuitos-r02
tema: f2-circuitos
nivel: 5
@q
Dos focos, uno de «$100\ \text{W}$ – $220\ \text{V}$» y otro de «$25\ \text{W}$ – $220\ \text{V}$», se conectan en serie a una fuente de $220\ \text{V}$, como en la figura. Si sus resistencias no cambian, ¿qué potencia disipa el foco de $25\ \text{W}$?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[3.6,2.4],"_d":[3.6,0]},"el":[["_a","_b","bat","220 V"],["_b","_c","L","100 W"],["_c","_d","L","25 W"],["_d","_a","w"]],"w":250}
@opts
A) $25\ \text{W}$
B) $16\ \text{W}$
C) $4\ \text{W}$
D) $20\ \text{W}$
E) $12{,}5\ \text{W}$
@ans B
@idea
Tarjeta «Potencia eléctrica y efecto Joule», en la parte de valores nominales: con ellos se halla la resistencia de cada foco, $R = \frac{V^2}{P}$. En serie ya no recibe cada uno $220\ \text{V}$, así que no disipan su potencia nominal; los dos llevan la misma corriente y $P = I^2R$.
@pista
El foco de menor potencia nominal es el de mayor resistencia.
@trad
**Esquema.** Foco de $100\ \text{W}$: $R_1 = \dfrac{220^2}{100} = 484\ \Omega$. Foco de $25\ \text{W}$: $R_2 = \dfrac{220^2}{25} = 1\,936\ \Omega$.

**Serie:** $R_{eq} = 484 + 1\,936 = 2\,420\ \Omega$ e $I = \dfrac{220\ \text{V}}{2\,420\ \Omega} = \dfrac{1}{11}\ \text{A}$.

**Potencia del foco de $25\ \text{W}$:** $P_2 = I^2R_2 = \dfrac{1\,936}{121} = 16\ \text{W}$.

**Comprobación:** el otro disipa $P_1 = \frac{484}{121} = 4\ \text{W}$, y $16 + 4 = 20\ \text{W}$, que es lo que entrega la fuente: $220 \cdot \frac{1}{11} = 20\ \text{W}$.

**Respuesta: $16\ \text{W}$ (B).** En serie, el foco de $25\ \text{W}$ brilla más que el de $100\ \text{W}$, que solo disipa $4\ \text{W}$ (C); $20\ \text{W}$ (D) es la potencia de los dos juntos.
@fast
Como $R_2 = 4R_1$, en serie el foco de $25\ \text{W}$ se lleva $\frac{4}{5}$ del voltaje: $176\ \text{V}$. Su potencia es $25\left(\frac{176}{220}\right)^2 = 25 \cdot 0{,}64 = 16\ \text{W}$. **Respuesta: $16\ \text{W}$ (B).**

@ejercicio
id: f2-circuitos-r03
tema: f2-circuitos
nivel: 6
@q
En el circuito de la figura, las baterías son ideales. ¿Qué potencia recibe la batería de $4\ \text{V}$?

@fig {"t":"geo","pts":{"_q1":[0,0],"_y":[0,1.5],"_p1":[0,3],"_p2":[3,3],"_q2":[3,0],"_p3":[6,3],"_x":[6,1.5],"_q3":[6,0]},"el":[["_q1","_y","bat","12 V"],["_y","_p1","R","2 Ω"],["_q2","_p2","R","6 Ω"],["_q3","_x","bat","4 V"],["_x","_p3","R","1 Ω"],["_p1","_p2","w"],["_p2","_p3","w"],["_q1","_q2","w"],["_q2","_q3","w"]],"dots":["_p2","_q2"],"txt":[{"at":[3,3.4],"t":"P"},{"at":[3,-0.4],"t":"Q"}],"w":300}
@opts
A) $12\ \text{W}$
B) $4\ \text{W}$
C) $36\ \text{W}$
D) $28\ \text{W}$
E) $8\ \text{W}$
@ans E
@idea
Tarjetas «Segunda ley de Kirchhoff: circuitos de dos mallas» (para hallar las corrientes) y «Potencia eléctrica y efecto Joule» (una fuente **recibe** la potencia $\varepsilon I$ cuando la corriente entra por su borne $+$). El verbo *recibe* avisa que la batería pequeña se está cargando.
@pista
Las tres ramas unen los mismos nudos $P$ y $Q$: el truco del potencial del nudo da una sola ecuación.
@trad
**Esquema.** Nudos $P$ (arriba) y $Q$ (abajo); las dos baterías tienen la placa larga arriba. Corrientes: $I_1$ sube por la izquierda, $I_2$ baja por la de $6\ \Omega$ e $I_3$ baja por la derecha.

**Ley de nudos en $P$:** $I_1 = I_2 + I_3$.

**Malla izquierda** (sube por la batería de $12\ \text{V}$ y baja por la de $6\ \Omega$): $12 = 2I_1 + 6I_2$.

**Malla derecha:** la rama del medio y la de la derecha tienen el mismo voltaje entre $P$ y $Q$: $6I_2 = 4 + 1 \cdot I_3$, es decir, $I_3 = 6I_2 - 4$.

**Sistema:** $I_1 = I_2 + 6I_2 - 4 = 7I_2 - 4$. En la malla izquierda: $12 = 2(7I_2 - 4) + 6I_2 = 20I_2 - 8$, así que $I_2 = 1\ \text{A}$, $I_3 = 2\ \text{A}$ e $I_1 = 3\ \text{A}$.

**Batería de $4\ \text{V}$:** por la derecha bajan $I_3 = 2\ \text{A}$, que entran por su placa larga (borne $+$): la batería recibe energía.

**Potencia recibida:** $P = \varepsilon I_3 = (4\ \text{V})(2\ \text{A}) = 8\ \text{W}$.

**Balance:** la batería de $12\ \text{V}$ entrega $12 \cdot 3 = 36\ \text{W}$; las resistencias disipan $3^2 \cdot 2 + 1^2 \cdot 6 + 2^2 \cdot 1 = 28\ \text{W}$; y $36 = 28 + 8$.

**Respuesta: $8\ \text{W}$ (E).** $12\ \text{W}$ (A) es $V_{PQ} \cdot I_3$, que incluye el calor de la resistencia de $1\ \Omega$; $36\ \text{W}$ (C) es lo que entrega la otra batería y $28\ \text{W}$ (D), lo que disipan las resistencias.
@fast
Potencial del nudo con $V_Q = 0$ y $V_P = V$: lo que sube por la izquierda baja por las otras dos ramas, $\dfrac{12 - V}{2} = \dfrac{V}{6} + \dfrac{V - 4}{1}$. Por 6: $36 - 3V = 7V - 24$, así que $V = 6\ \text{V}$. Por la derecha bajan $\frac{6 - 4}{1} = 2\ \text{A}$ y la batería recibe $4 \cdot 2 = 8\ \text{W}$. **Respuesta: $8\ \text{W}$ (E).**

@ejercicio
id: f2-circuitos-r04
tema: f2-circuitos
nivel: 6
@q
En el circuito de la figura, la fuente es ideal y el condensador ya terminó de cargarse. ¿Qué carga almacena el condensador de $3\ \mu\text{F}$?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,3],"_c":[2.6,3],"_d":[2.6,0],"_e":[4.6,3],"_m":[4.6,1.5],"_f":[4.6,0]},"el":[["_a","_b","bat","24 V"],["_b","_c","R","2 Ω"],["_c","_d","R","6 Ω"],["_c","_e","w"],["_e","_m","R","3 Ω"],["_m","_f","C","3 μF"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d"],"w":280}
@opts
A) $54\ \mu\text{C}$
B) $36\ \mu\text{C}$
C) $72\ \mu\text{C}$
D) $18\ \mu\text{C}$
E) $0$
@ans A
@idea
Tarjeta «Amperímetros y voltímetros», en su recuadro sobre el condensador: ya cargado, no deja pasar corriente, como un voltímetro ideal. Luego, de la lección de potencial, «El condensador: capacidad, carga y energía»: $Q = CV$. El dato *ya terminó de cargarse* delata que la rama del condensador no lleva corriente.
@pista
Si por la rama del condensador no pasa corriente, ¿cuánto voltaje cae en la resistencia de $3\ \Omega$?
@trad
**Esquema.** Con el condensador cargado, su rama no lleva corriente y la de $3\ \Omega$ no tiene caída de voltaje. La corriente solo recorre la fuente, la de $2\ \Omega$ y la de $6\ \Omega$, en serie.

**Corriente:** $I = \dfrac{24\ \text{V}}{(2 + 6)\ \Omega} = 3\ \text{A}$.

**Voltaje de la de $6\ \Omega$:** $V_6 = (3\ \text{A})(6\ \Omega) = 18\ \text{V}$.

**Voltaje del condensador:** su rama une los mismos nudos que la de $6\ \Omega$, y la de $3\ \Omega$ no resta nada: $V_C = 18\ \text{V}$.

**Carga:** $Q = CV_C = (3\ \mu\text{F})(18\ \text{V}) = 54\ \mu\text{C}$.

**Respuesta: $54\ \mu\text{C}$ (A).** Si pones la de $3\ \Omega$ en paralelo con la de $6\ \Omega$, obtienes $36\ \mu\text{C}$ (B); con los $24\ \text{V}$ de la fuente, $72\ \mu\text{C}$ (C); y $0$ (E) confunde «sin corriente» con «sin carga».
@fast
Sin corriente en la rama del condensador, divisor de voltaje entre $2\ \Omega$ y $6\ \Omega$: al condensador le tocan $\frac{6}{8}(24) = 18\ \text{V}$, y $Q = 3 \times 18 = 54\ \mu\text{C}$. **Respuesta: $54\ \mu\text{C}$ (A).**
