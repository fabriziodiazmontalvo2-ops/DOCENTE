@ejercicio
id: f1-mas-r01
tema: f1-mas
nivel: 3
@q
Un bloque de $2\ \text{kg}$ unido a un resorte oscila sobre un piso liso con MAS de periodo $0{,}6\ \text{s}$ y amplitud $0{,}3\ \text{m}$. En $t = 0$ se suelta desde un extremo. Determina su energía cinética en $t = 0{,}1\ \text{s}$. (Considera $\pi^2 = 10$.)
@opts
A) $2{,}5\ \text{J}$
B) $5\ \text{J}$
C) $10\ \text{J}$
D) $7{,}5\ \text{J}$
E) $15\ \text{J}$
@ans D
@idea
Tarjeta «Energía en el MAS», junto con la ecuación de la tarjeta «Ecuación del MAS y su relación con el MCU». Lo delata que te dan un instante: primero ubica al bloque con $x = A\cos(\omega t)$, porque parte de un extremo, y luego reparte la energía entre cinética y potencial.
@pista
$0{,}1\ \text{s}$ es la sexta parte del periodo. ¿Cuánto vale $\omega t$ y dónde está el bloque en ese instante?
@trad
**Esquema.** Parte de un extremo: $x = A\cos(\omega t)$, con $\omega = \dfrac{2\pi}{T} = \dfrac{2\pi}{0{,}6} = \dfrac{10\pi}{3}\ \text{rad/s}$.

**Posición en $t = 0{,}1\ \text{s}$.** $\omega t = \dfrac{10\pi}{3}(0{,}1) = \dfrac{\pi}{3}$, así que $x = 0{,}3\cos 60^\circ = 0{,}15\ \text{m}$, la mitad de la amplitud.

**Energía total.**

$$E = \frac{1}{2}m\,\omega^2A^2 = \frac{1}{2}(2\ \text{kg})\left(\frac{100\pi^2}{9}\ \text{s}^{-2}\right)(0{,}09\ \text{m}^2) = \pi^2\ \text{J} = 10\ \text{J}$$

**Reparto.** En $x = \frac{A}{2}$: $E_P = \dfrac{x^2}{A^2}\,E = \dfrac{1}{4}(10\ \text{J}) = 2{,}5\ \text{J}$, entonces

$$E_C = 10\ \text{J} - 2{,}5\ \text{J} = 7{,}5\ \text{J}$$

**Respuesta: $7{,}5\ \text{J}$ (D).** La A es la energía potencial, la B supone que en $\frac{A}{2}$ la energía se reparte por mitades, la C supone que el bloque ya pasa por la P.E. y la E olvida el $\frac{1}{2}$.
@fast
$t = \dfrac{T}{6}$: el punto de la circunferencia de referencia giró $60^\circ$ desde el extremo. Como $v = A\omega\operatorname{sen}(\omega t)$, la energía cinética es $E_C = E\operatorname{sen}^2 60^\circ = \dfrac{3}{4}E$. Con $E = \frac{1}{2}m\omega^2A^2 = 10\ \text{J}$: $E_C = 7{,}5\ \text{J}$.

@ejercicio
id: f1-mas-r02
tema: f1-mas
nivel: 5
@q
Un péndulo de $1{,}6\ \text{m}$ de longitud cuelga del punto $O$. En la misma vertical, $1{,}2\ \text{m}$ debajo de $O$, hay un clavo: cada vez que el hilo pasa por la vertical, el clavo lo engancha y la esfera sigue oscilando con un hilo más corto al otro lado. Si las oscilaciones son de ángulo pequeño, ¿cuál es el periodo de este péndulo? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_o":[0,0],"_c1":[0.6,0],"_c2":[-0.6,0],"_n":[0,-1.2],"_b":[0,-1.6],"_bt":[0,-1.54],"_bl":[-0.441,-1.538],"_br":[0.214,-1.538]},"seg":[["_c1","_c2","ground"],["_o","_bt"],["_o","_bl","dash"],["_n","_br","dash"]],"fn":[{"f":"-sqrt(2.56-x*x)","dom":[-0.441,0],"dash":true},{"f":"-1.2-sqrt(0.16-x*x)","dom":[0,0.214],"dash":true}],"circ":[{"c":"_b","r":0.06,"fill":true}],"dots":["_n"],"txt":[{"at":[0.12,0.12],"t":"O"},{"at":[0.4,-1.2],"t":"clavo"},{"at":[0.3,-0.6],"t":"1,2 m"},{"at":[-0.55,-0.8],"t":"1,6 m"}],"w":240}
@opts
A) $0{,}8\pi\ \text{s}$
B) $0{,}6\pi\ \text{s}$
C) $1{,}2\pi\ \text{s}$
D) $0{,}4\pi\ \text{s}$
E) $0{,}3\pi\ \text{s}$
@ans B
@idea
Tarjeta «Péndulo simple». Lo delata el clavo: la oscilación tiene dos mitades distintas. A un lado de la vertical oscila un péndulo de $1{,}6\ \text{m}$ y al otro, uno de $1{,}6 - 1{,}2 = 0{,}4\ \text{m}$; cada mitad dura medio periodo de su propio péndulo.
@pista
Ir y volver por el lado izquierdo es media oscilación de un péndulo de $1{,}6\ \text{m}$. ¿Qué pasa por el lado derecho?
@trad
**Esquema.** De un lado de la vertical, el hilo gira alrededor de $O$ con $L_1 = 1{,}6\ \text{m}$. Del otro, gira alrededor del clavo con $L_2 = 1{,}6\ \text{m} - 1{,}2\ \text{m} = 0{,}4\ \text{m}$.

**Ley.** Cada lado dura medio periodo de su péndulo:

$$T = \frac{T_1}{2} + \frac{T_2}{2} = \pi\sqrt{\frac{L_1}{g}} + \pi\sqrt{\frac{L_2}{g}}$$

**Reemplazo.**

$$T = \pi\sqrt{\frac{1{,}6\ \text{m}}{10\ \text{m/s}^2}} + \pi\sqrt{\frac{0{,}4\ \text{m}}{10\ \text{m/s}^2}} = 0{,}4\pi\ \text{s} + 0{,}2\pi\ \text{s} = 0{,}6\pi\ \text{s} \approx 1{,}88\ \text{s}$$

**Respuesta: $0{,}6\pi\ \text{s}$ (B).** La A es el periodo sin clavo, la D es el periodo del hilo corto y la C suma los dos periodos completos.
@fast
El periodo es el promedio de los dos periodos completos: $T_1 = 2\pi(0{,}4) = 0{,}8\pi\ \text{s}$ y $T_2 = 2\pi(0{,}2) = 0{,}4\pi\ \text{s}$, así que $T = \dfrac{0{,}8\pi + 0{,}4\pi}{2} = 0{,}6\pi\ \text{s}$. Tiene que estar entre $0{,}4\pi$ y $0{,}8\pi$: solo la B cumple.

@ejercicio
id: f1-mas-r03
tema: f1-mas
nivel: 6
@q
Un bloque cuelga en reposo de un resorte vertical, que queda estirado $10\ \text{cm}$. Se jala el bloque $5\ \text{cm}$ más hacia abajo y se suelta. ¿Cuánto tiempo después de soltarlo el resorte está estirado $7{,}5\ \text{cm}$ por primera vez? ($g = 10\ \text{m/s}^2$)
@opts
A) $\dfrac{\pi}{30}\ \text{s}$
B) $\dfrac{\pi}{20}\ \text{s}$
C) $\dfrac{\pi}{10}\ \text{s}$
D) $\dfrac{7\pi}{60}\ \text{s}$
E) $\dfrac{\pi}{15}\ \text{s}$
@ans E
@idea
Combina dos tarjetas. «Sistema masa–resorte»: en un resorte vertical $\omega = \sqrt{g/\Delta}$, así que no necesitas ni la masa ni $k$ (lo delata que solo te dan estiramientos). «Ecuación del MAS y su relación con el MCU»: el tiempo sale del ángulo que gira el punto de la circunferencia de referencia.
@pista
La P.E. está donde el resorte se estira $10\ \text{cm}$. Estirado $7{,}5\ \text{cm}$, ¿el bloque está arriba o abajo de la P.E., y a qué fracción de la amplitud?
@trad
**Esquema.** Mide $x$ desde la P.E. (resorte estirado $10\ \text{cm}$), positivo hacia abajo. Se suelta en $x = +5\ \text{cm}$: la amplitud es $A = 5\ \text{cm}$ y parte de un extremo. Estirado $7{,}5\ \text{cm}$ significa $x = 7{,}5 - 10 = -2{,}5\ \text{cm} = -\dfrac{A}{2}$, arriba de la P.E.

**Frecuencia angular.** En el equilibrio $k\Delta = mg$, así que

$$\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{g}{\Delta}} = \sqrt{\frac{10\ \text{m/s}^2}{0{,}1\ \text{m}}} = 10\ \text{rad/s}$$

**Ecuación.** Parte de $+A$: $x = A\cos(10t)$. Para $x = -\dfrac{A}{2}$: $\cos(10t) = -\dfrac{1}{2}$, y la primera vez es $10t = \dfrac{2\pi}{3}$:

$$t = \frac{2\pi}{30}\ \text{s} = \frac{\pi}{15}\ \text{s} \approx 0{,}21\ \text{s}$$

**Respuesta: $\frac{\pi}{15}\ \text{s}$ (E).** La A sale de ubicar esa posición debajo de la P.E. ($\cos = +\frac{1}{2}$), la B es el tiempo hasta la P.E. ($\frac{T}{4}$), la C es medio periodo y la D sale de usar seno cuando el bloque parte de un extremo.
@fast
En la circunferencia de referencia el punto empieza en $+A$. Para que su proyección llegue a $-\frac{A}{2}$ debe girar $90^\circ + 30^\circ = 120^\circ$: un tercio de vuelta. Con $T = 2\pi\sqrt{\dfrac{\Delta}{g}} = 2\pi\sqrt{0{,}01} = \dfrac{\pi}{5}\ \text{s}$, el tiempo es $\dfrac{T}{3} = \dfrac{\pi}{15}\ \text{s}$.

@ejercicio
id: f1-mas-r04
tema: f1-mas
nivel: 6
@q
Un bloque de $1{,}99\ \text{kg}$ unido a un resorte de constante $200\ \text{N/m}$ oscila sobre un piso liso con una amplitud de $15\ \text{cm}$. Justo cuando el bloque está en el extremo más alejado de la pared, una bala de $10\ \text{g}$ que viaja a $400\ \text{m/s}$ a lo largo del eje del resorte se incrusta en él. ¿Cuál es la nueva amplitud del movimiento?

@fig {"t":"geo","pts":{"_w1":[0,2.2],"_w2":[0,0],"_f2":[8,0],"_s1":[0,0.6],"_s2":[4.2,0.6],"_m1":[4.2,0],"_m2":[5.8,0],"_m3":[5.8,1.2],"_m4":[4.2,1.2],"_e1":[3,-0.1],"_e2":[3,2.2],"_d1":[3,1.5],"_d2":[4.2,1.5],"_dm":[3.6,1.5],"_b1":[6.8,0.5],"_b2":[7.3,0.5],"_b3":[7.3,0.7],"_b4":[6.8,0.7],"_v1":[7.5,1.35],"_v2":[6.6,1.35]},"seg":[["_w1","_w2","ground"],["_w2","_f2","ground"],["_s1","_s2","spring"],["_e1","_e2","dash"],["_dm","_d1","arrow"],["_dm","_d2","arrow"],["_m1","_m2"],["_m2","_m3"],["_m3","_m4"],["_m4","_m1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"],["_v1","_v2","arrow"]],"fill":[["_m1","_m2","_m3","_m4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[3,2.5],"t":"P.E."},{"at":[3.6,1.85],"t":"15 cm"},{"at":[5,0.6],"t":"1,99 kg"},{"at":[7.05,0.95],"t":"10 g"},{"at":[7.05,1.7],"t":"400 m/s"}],"w":340}
@opts
A) $20\ \text{cm}$
B) $35\ \text{cm}$
C) $25\ \text{cm}$
D) $15\ \text{cm}$
E) $5\ \text{cm}$
@ans C
@idea
Combina la tarjeta «Conservación de la cantidad de movimiento» de la lección de impulso con la tarjeta «Energía en el MAS». El choque es instantáneo: la bala se incrusta sin que el bloque cambie de posición, pero el bloque, que estaba en reposo en el extremo, sale con rapidez. Desde ese instante el oscilador tiene energía potencial **y** cinética.
@pista
Justo después del choque el bloque sigue a $15\ \text{cm}$ de la P.E., pero ya no está en reposo. ¿Cuánta energía tiene el oscilador en ese instante?
@trad
**Esquema.** Antes del choque: bloque en reposo en $x = 0{,}15\ \text{m}$ (extremo) y bala a $400\ \text{m/s}$. Después: bloque con bala ($2\ \text{kg}$) en $x = 0{,}15\ \text{m}$ con rapidez $V$.

**Choque (conservación de $p$).** $(0{,}01\ \text{kg})(400\ \text{m/s}) = (2\ \text{kg})\,V$, así que $V = 2\ \text{m/s}$.

**Energía después del choque.**

$$E = \frac{1}{2}kx^2 + \frac{1}{2}(m+M)V^2 = \frac{1}{2}(200)(0{,}15^2) + \frac{1}{2}(2)(2^2) = 2{,}25\ \text{J} + 4\ \text{J} = 6{,}25\ \text{J}$$

**Nueva amplitud.** En el nuevo extremo toda la energía es potencial: $\frac{1}{2}(200)\,A_2^2 = 6{,}25$, así que $A_2^2 = 0{,}0625\ \text{m}^2$ y

$$A_2 = 0{,}25\ \text{m} = 25\ \text{cm}$$

**Respuesta: $25\ \text{cm}$ (C).** La A olvida que el bloque ya estaba a $15\ \text{cm}$ de la P.E., la B suma las dos distancias y la D supone que el choque no cambia la amplitud.
@fast
Después del choque $\omega_2 = \sqrt{\dfrac{200}{2}} = 10\ \text{rad/s}$, y de $v = \omega\sqrt{A^2 - x^2}$ se tiene $A_2^2 = x^2 + \left(\dfrac{V}{\omega_2}\right)^2$: la nueva amplitud es la hipotenusa de un triángulo de catetos $x = 15\ \text{cm}$ y $\dfrac{V}{\omega_2} = 0{,}2\ \text{m} = 20\ \text{cm}$. Terna $15$-$20$-$25$: $A_2 = 25\ \text{cm}$.
