@ejercicio
id: f1-dinamica-r01
tema: f1-dinamica
nivel: 3
@q
Un bloque de $10\ \text{kg}$ se empuja sobre un piso horizontal con una fuerza $F$ dirigida hacia abajo, que forma $37^\circ$ con la horizontal, como muestra la figura. Si el coeficiente de rozamiento cinético entre el bloque y el piso es $0{,}5$, ¿qué valor debe tener $F$ para que el bloque avance con velocidad constante? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_p":[-0.3,0],"_q":[7.5,0],"_m1":[3,0],"_m2":[5,0],"_m3":[5,1.4],"_m4":[3,1.4],"_S":[1.08,2.14],"_G":[3,0.7],"_H":[2.68,2.14]},"seg":[["_p","_q","ground"],["_S","_G","force"],["_S","_H","dash"]],"fill":[["_m1","_m2","_m3","_m4"]],"ang":[{"v":"_S","a":"_G","b":"_H","t":"37°"}],"txt":[{"at":[4,0.7],"t":"10 kg"},{"at":[1.77,1.06],"t":"F"}],"w":280}
@opts
A) $50\ \text{N}$
B) $62{,}5\ \text{N}$
C) $80\ \text{N}$
D) $100\ \text{N}$
E) $250\ \text{N}$
@ans D
@idea
Tarjeta «Fuerza oblicua: la normal ya no es el peso»: como $F$ empuja **hacia abajo**, su componente vertical aprieta el bloque contra el piso y la normal crece a $N = mg + F\operatorname{sen}37^\circ$. La frase «velocidad constante» indica equilibrio (tarjeta «La segunda ley de Newton» con $a = 0$).
@pista
Escribe la normal en función de $F$ antes de calcular el rozamiento.
@trad
DCL: $F$ inclinada hacia abajo, peso $100\ \text{N}$, normal $N$ y rozamiento $f_k$ hacia atrás. Componentes de $F$: horizontal $0{,}8F$ y vertical $0{,}6F$ (hacia abajo).

Vertical (equilibrio): $N = 100 + 0{,}6F$. Rozamiento: $f_k = 0{,}5(100 + 0{,}6F) = 50 + 0{,}3F$.

Horizontal (velocidad constante, $a = 0$): $0{,}8F = 50 + 0{,}3F$.

Despeja: $0{,}5F = 50$, de donde $F = 100\ \text{N}$.

Comprobación: $N = 160\ \text{N}$, $f_k = 80\ \text{N}$ y la componente horizontal es $0{,}8(100) = 80\ \text{N}$. **Respuesta: $100\ \text{N}$ (D).**
@fast
Ecuación directa del equilibrio horizontal: $F\cos 37^\circ = \mu(mg + F\operatorname{sen}37^\circ)$, o sea $F(0{,}8 - 0{,}5 \cdot 0{,}6) = 0{,}5(100)$, es decir $0{,}5F = 50$ y $F = 100\ \text{N}$.

Descarte: si tomas $N = mg$ sale $62{,}5\ \text{N}$ (B); $80\ \text{N}$ (C) es solo la componente horizontal de la respuesta. **Respuesta: $100\ \text{N}$ (D).**

@ejercicio
id: f1-dinamica-r02
tema: f1-dinamica
nivel: 5
@q
El bloque A, de $2\ \text{kg}$, está sobre un plano inclinado $37^\circ$ cuyo coeficiente de rozamiento cinético es $0{,}5$. Una cuerda paralela al plano lo une, a través de una polea ideal colocada en lo alto, con el bloque B de $3\ \text{kg}$, que cuelga. Si B desciende, determina la tensión de la cuerda. ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,6],"_c1":[3.36,2.52],"_c2":[4.64,3.48],"_c3":[4.04,4.28],"_c4":[2.76,3.32],"_s1":[4.34,3.88],"_t1":[7.78,6.46],"_P":[8.02,6.14],"_h1":[8.42,6.14],"_h2":[8.42,3.4],"_k1":[8.07,2.4],"_k2":[8.77,2.4],"_k3":[8.77,3.4],"_k4":[8.07,3.4]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_s1","_t1"],["_h1","_h2"]],"circ":[{"c":"_P","r":0.4,"fill":true}],"fill":[["_c1","_c2","_c3","_c4"],["_k1","_k2","_k3","_k4"]],"ang":[{"v":"A","a":"B","b":"C","t":"37°"}],"txt":[{"at":[3.7,3.4],"t":"A"},{"at":[8.42,2.9],"t":"B"}],"nolab":true,"w":280}
@opts
A) $14{,}4\ \text{N}$
B) $19{,}2\ \text{N}$
C) $24\ \text{N}$
D) $25{,}2\ \text{N}$
E) $30\ \text{N}$
@ans C
@idea
Combina «Plano inclinado» (A tiene la componente $mg\operatorname{sen}37^\circ$ y el rozamiento $\mu_k mg\cos 37^\circ$) con «Poleas: bloque colgante y máquina de Atwood» (misma aceleración y misma tensión a ambos lados). El dato «B desciende» fija el sentido: A **sube** por el plano, así que su rozamiento apunta hacia abajo del plano.
@pista
Si A sube, tanto la componente de su peso como su rozamiento se oponen al movimiento.
@trad
DCL de A (sube por el plano): tensión $T$ hacia arriba del plano; hacia abajo del plano, $2(10)(0{,}6) = 12\ \text{N}$ y el rozamiento $0{,}5 \cdot 2(10)(0{,}8) = 8\ \text{N}$.

DCL de B (baja): peso $30\ \text{N}$ hacia abajo y tensión $T$ hacia arriba.

Ecuaciones: para A, $T - 12 - 8 = 2a$; para B, $30 - T = 3a$.

Suma: $30 - 20 = 5a$, así que $a = 2\ \text{m/s}^2$. Reemplaza en B: $T = 30 - 3(2) = 24\ \text{N}$.

**Respuesta: $24\ \text{N}$ (C).**
@fast
Sistema completo: mueve el peso de B ($30\ \text{N}$) y frenan $12 + 8 = 20\ \text{N}$; la masa total es $5\ \text{kg}$, así que $a = \dfrac{10}{5} = 2\ \text{m/s}^2$.

Para B: $T = m_B(g - a) = 3(8) = 24\ \text{N}$. Control: la tensión debe quedar entre $20\ \text{N}$ (lo que frena a A) y $30\ \text{N}$ (el peso de B), lo que descarta A, B y E. **Respuesta: $24\ \text{N}$ (C).**

@ejercicio
id: f1-dinamica-r03
tema: f1-dinamica
nivel: 6
@q
Una tabla de $4\ \text{kg}$ y $2\ \text{m}$ de longitud descansa sobre un piso liso. En su extremo derecho hay un bloque pequeño de $2\ \text{kg}$; entre el bloque y la tabla, $\mu_s = 0{,}4$ y $\mu_k = 0{,}3$. Desde el reposo, se jala la tabla hacia la derecha con una fuerza horizontal constante de $34\ \text{N}$. ¿Después de cuánto tiempo el bloque cae por el extremo izquierdo de la tabla? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_p":[-0.4,0],"_q":[9.2,0],"_t1":[0,0],"_t2":[6,0],"_t3":[6,0.6],"_t4":[0,0.6],"_b1":[5.4,0.6],"_b2":[6,0.6],"_b3":[6,1.2],"_b4":[5.4,1.2],"_f1":[6,0.3],"_f2":[8.2,0.3],"_l1":[0,1.7],"_l2":[6,1.7]},"seg":[["_p","_q","ground"],["_f1","_f2","force"],["_l1","_l2","dash"]],"fill":[["_t1","_t2","_t3","_t4"],["_b1","_b2","_b3","_b4"]],"len":[["_l1","_l2","2 m"]],"txt":[{"at":[2.6,0.3],"t":"tabla"},{"at":[7.1,0.75],"t":"F"}],"w":300}
@opts
A) $\dfrac{\sqrt{2}}{2}\ \text{s}$
B) $1\ \text{s}$
C) $\dfrac{2\sqrt{3}}{3}\ \text{s}$
D) $2\ \text{s}$
E) El bloque no cae: se mueve junto con la tabla.
@ans B
@idea
Combina dos ideas de la tarjeta «Rozamiento estático y cinético»: primero el caso «a punto de resbalar» para saber si el bloque resbala (la fuerza máxima con la que ambos se mueven juntos) y luego el rozamiento cinético para la aceleración de cada cuerpo. Con «Sistemas de bloques: una sola aceleración» se ve que aquí **no** hay una sola aceleración: el bloque se queda atrás respecto de la tabla.
@pista
Juntos, el bloque podría acelerar como máximo $\mu_s g$. ¿Qué fuerza haría falta para eso? Compárala con $34\ \text{N}$.
@trad
**¿Resbala?** Para moverse juntos, el bloque necesitaría una aceleración común de a lo más $\mu_s g = 4\ \text{m/s}^2$, lo que exige $F = (4 + 2)(4) = 24\ \text{N}$. Como $34\ \text{N} > 24\ \text{N}$, el bloque **resbala**.

**Bloque.** Solo lo arrastra el rozamiento cinético: $f_k = 0{,}3(20) = 6\ \text{N}$. Su aceleración es $a_1 = \dfrac{6}{2} = 3\ \text{m/s}^2$ hacia la derecha.

**Tabla.** Hacia la derecha actúa $F = 34\ \text{N}$ y hacia la izquierda la reacción del rozamiento, $6\ \text{N}$ (el piso es liso). Su aceleración es $a_2 = \dfrac{34 - 6}{4} = 7\ \text{m/s}^2$.

**Movimiento relativo.** La tabla le gana al bloque con $a_{\text{rel}} = 7 - 3 = 4\ \text{m/s}^2$, partiendo ambos del reposo. El bloque cae cuando la tabla le saca $2\ \text{m}$: $2 = \dfrac{1}{2}(4)t^2$, así que $t = 1\ \text{s}$.

**Respuesta: $1\ \text{s}$ (B).**
@fast
Trabaja desde la tabla: el bloque «retrocede» con $a_{\text{rel}} = a_2 - a_1 = \dfrac{F - \mu_k mg}{M} - \mu_k g = 7 - 3 = 4\ \text{m/s}^2$. Entonces $t = \sqrt{\dfrac{2L}{a_{\text{rel}}}} = \sqrt{\dfrac{4}{4}} = 1\ \text{s}$.

La alternativa E atrapa a quien no compara $34\ \text{N}$ con los $24\ \text{N}$ del caso límite, y D a quien pone el peso de los dos cuerpos en el rozamiento de la tabla. **Respuesta: $1\ \text{s}$ (B).**

@ejercicio
id: f1-dinamica-r04
tema: f1-dinamica
nivel: 6
@q
Un bloque se lanza hacia arriba por un plano inclinado $37^\circ$ con una rapidez de $8\ \text{m/s}$. El coeficiente de rozamiento cinético entre el bloque y el plano es $0{,}25$. El bloque sube, se detiene y regresa. ¿Con qué rapidez vuelve a pasar por el punto de lanzamiento? ($g = 10\ \text{m/s}^2$)
@opts
A) $8\ \text{m/s}$
B) $4\sqrt{3}\ \text{m/s}$
C) $4\ \text{m/s}$
D) $\dfrac{8\sqrt{6}}{3}\ \text{m/s}$
E) $4\sqrt{2}\ \text{m/s}$
@ans E
@idea
Tarjeta «Plano inclinado» combinada con MRUV: el rozamiento **cambia de sentido** cuando el bloque cambia de sentido. Al subir frena con $g(\operatorname{sen}\theta + \mu_k\cos\theta)$ y al bajar acelera con $g(\operatorname{sen}\theta - \mu_k\cos\theta)$; la distancia de subida y bajada es la misma.
@pista
Halla la distancia que sube con la primera aceleración y luego bájala con la segunda.
@trad
**Subida.** El peso y el rozamiento apuntan hacia abajo del plano: $a_s = 10(0{,}6 + 0{,}25 \cdot 0{,}8) = 8\ \text{m/s}^2$. Distancia hasta detenerse: $d = \dfrac{8^2}{2(8)} = 4\ \text{m}$.

**Bajada.** Ahora el rozamiento apunta hacia arriba del plano: $a_b = 10(0{,}6 - 0{,}25 \cdot 0{,}8) = 4\ \text{m/s}^2$.

Recorre los mismos $4\ \text{m}$ desde el reposo: $v^2 = 2(4)(4) = 32$, así que $v = \sqrt{32} = 4\sqrt{2}\ \text{m/s} \approx 5{,}7\ \text{m/s}$.

**Respuesta: $4\sqrt{2}\ \text{m/s}$ (E).**
@fast
Con la misma distancia, $v^2 = 2a_b d$ y $v_0^2 = 2a_s d$, así que

$$\frac{v}{v_0} = \sqrt{\frac{a_b}{a_s}} = \sqrt{\frac{4}{8}} = \frac{1}{\sqrt{2}} \quad\Rightarrow\quad v = \frac{8}{\sqrt{2}} = 4\sqrt{2}\ \text{m/s}$$

Descarte: sin rozamiento volvería con $8\ \text{m/s}$ (A); $4\ \text{m/s}$ (C) sale de dividir entre 2 en vez de entre $\sqrt{2}$; $4\sqrt{3}$ (B) olvida el rozamiento en la bajada. **Respuesta: $4\sqrt{2}\ \text{m/s}$ (E).**
