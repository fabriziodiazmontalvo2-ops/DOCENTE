@ejercicio
id: f1-impulso-r01
tema: f1-impulso
nivel: 3
@q
Sobre una mesa horizontal lisa, dos bloques de $2\ \text{kg}$ y $3\ \text{kg}$ están atados con un hilo y comprimen un resorte ligero colocado entre ellos. Se quema el hilo y el resorte los separa: el bloque de $3\ \text{kg}$ sale con $4\ \text{m/s}$. ¿Cuánta energía estaba almacenada en el resorte?

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[7,0],"_a1":[1,0],"_a2":[2.2,0],"_a3":[2.2,1.1],"_a4":[1,1.1],"_s1":[2.2,0.45],"_s2":[3.6,0.45],"_b1":[3.6,0],"_b2":[5.2,0],"_b3":[5.2,1.4],"_b4":[3.6,1.4],"_h1":[2.2,0.95],"_h2":[3.6,0.95]},"seg":[["_p","_q","ground"],["_s1","_s2","spring"],["_h1","_h2","dash"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[1.6,0.55],"t":"2 kg"},{"at":[4.4,0.7],"t":"3 kg"},{"at":[2.9,1.35],"t":"hilo"}],"w":300}
@opts
A) $24\ \text{J}$
B) $36\ \text{J}$
C) $60\ \text{J}$
D) $40\ \text{J}$
E) $120\ \text{J}$
@ans C
@idea
Tarjeta «Conservación de la cantidad de movimiento»: los bloques parten del reposo, así que $p_{\text{total}} = 0$ antes y después, y salen con $m_1 v_1 = m_2 v_2$. Como no hay rozamiento, toda la energía del resorte se convierte en la energía cinética de los dos bloques.
@pista
Antes de quemar el hilo, $p = 0$. ¿Con qué rapidez sale el bloque de $2\ \text{kg}$?
@trad
**Esquema.** Antes: los dos bloques en reposo, $p = 0$. Después: el de $3\ \text{kg}$ va hacia la derecha a $4\ \text{m/s}$ y el de $2\ \text{kg}$ hacia la izquierda con rapidez $v$.

**Conservación de $p$.** $0 = 3(4) - 2\,v$, así que $v = 6\ \text{m/s}$.

**Conservación de la energía.** La energía del resorte pasa a energía cinética:

$$E = \frac{1}{2}(2)(6^2) + \frac{1}{2}(3)(4^2) = 36\ \text{J} + 24\ \text{J} = 60\ \text{J}$$

**Respuesta: $60\ \text{J}$ (C).** La D sale de suponer que los dos bloques salen a $4\ \text{m/s}$, y la E, de olvidar el $\frac{1}{2}$.
@fast
Los dos bloques salen con el mismo momento, $p = 3 \cdot 4 = 12\ \text{kg}\cdot\text{m/s}$. Usa $E_c = \dfrac{p^2}{2m}$ para cada uno: $\dfrac{144}{4} + \dfrac{144}{6} = 36 + 24 = 60\ \text{J}$. **Respuesta: $60\ \text{J}$ (C).**

@ejercicio
id: f1-impulso-r02
tema: f1-impulso
nivel: 5
@q
Una pelota de $0{,}5\ \text{kg}$ se suelta desde $5\ \text{m}$ de altura. Rebota en el piso y sube hasta $1{,}8\ \text{m}$. Si el contacto con el piso dura $0{,}04\ \text{s}$, ¿cuál es la fuerza media que ejerce el piso sobre la pelota? ($g = 10\ \text{m/s}^2$)
@opts
A) $200\ \text{N}$
B) $195\ \text{N}$
C) $50\ \text{N}$
D) $205\ \text{N}$
E) $55\ \text{N}$
@ans D
@idea
Combina la tarjeta «Rebote en el piso y péndulo balístico» (las velocidades salen de las alturas con $v = \sqrt{2gh}$) con la tarjeta «Impulso y fuerza media». La trampa: el teorema del impulso usa la fuerza **resultante**, y durante el contacto también actúa el peso.
@pista
Durante el contacto actúan dos fuerzas: la normal del piso y el peso. ¿Cuál de ellas te piden?
@trad
**Velocidades.** Llega al piso con $v_0 = \sqrt{2(10)(5)} = 10\ \text{m/s}$ hacia abajo y sale con $v_f = \sqrt{2(10)(1{,}8)} = 6\ \text{m/s}$ hacia arriba.

**DCL durante el contacto.** Normal $N$ hacia arriba y peso $mg = 0{,}5 \cdot 10 = 5\ \text{N}$ hacia abajo. Toma (+) hacia arriba: $v_0 = -10\ \text{m/s}$ y $v_f = +6\ \text{m/s}$.

**Teorema del impulso.** $(N - mg)\,\Delta t = m\,(v_f - v_0) = 0{,}5\,[6 - (-10)] = 8\ \text{N}\cdot\text{s}$.

**Reemplazo.**

$$N - 5 = \frac{8\ \text{N}\cdot\text{s}}{0{,}04\ \text{s}} = 200\ \text{N} \quad\Longrightarrow\quad N = 205\ \text{N}$$

**Respuesta: $205\ \text{N}$ (D).** La A es la fuerza resultante (olvida el peso) y la C sale de restar las rapideces ($10 - 6$).
@fast
La fuerza resultante media es $\dfrac{m\,(v + v')}{\Delta t} = \dfrac{0{,}5 \cdot 16}{0{,}04} = 200\ \text{N}$ hacia arriba. Además de dar ese impulso, el piso tiene que sostener el peso: $N = 200 + 5 = 205\ \text{N}$. **Respuesta: $205\ \text{N}$ (D).**

@ejercicio
id: f1-impulso-r03
tema: f1-impulso
nivel: 6
@q
Una esfera de $4\ \text{kg}$ que se mueve a $10\ \text{m/s}$ choca de frente con otra esfera de $1\ \text{kg}$ que está en reposo. Si el coeficiente de restitución es $0{,}5$, ¿qué porcentaje de la energía cinética inicial se pierde en el choque?
@opts
A) $20\,\%$
B) $75\,\%$
C) $25\,\%$
D) $15\,\%$
E) $50\,\%$
@ans D
@idea
Combina dos tarjetas: «Choques y coeficiente de restitución» (las velocidades finales salen de conservar $p$ y de la definición de $e$) y «Choque plástico y choque elástico» (si $e \ne 1$, la energía cinética no se conserva y hay que compararla antes y después).
@pista
Primero halla las dos velocidades finales; recién después compara las energías.
@trad
**Esquema.** (+) en el sentido inicial de la esfera de $4\ \text{kg}$. Antes: $v_1 = 10\ \text{m/s}$, $v_2 = 0$. Después: $v_1'$ y $v_2'$.

**Conservación de $p$.** $4(10) = 4v_1' + v_2'$, es decir, $4v_1' + v_2' = 40$.

**Restitución.** $v_2' - v_1' = 0{,}5(10 - 0) = 5$, así que $v_2' = v_1' + 5$.

**Resuelve.** $4v_1' + v_1' + 5 = 40$, de donde $v_1' = 7\ \text{m/s}$ y $v_2' = 12\ \text{m/s}$.

**Energías.** Antes: $\frac{1}{2}(4)(10^2) = 200\ \text{J}$. Después: $\frac{1}{2}(4)(7^2) + \frac{1}{2}(1)(12^2) = 98 + 72 = 170\ \text{J}$. Se pierden $30\ \text{J}$:

$$\frac{30\ \text{J}}{200\ \text{J}} \times 100\,\% = 15\,\%$$

**Respuesta: $15\,\%$ (D).** La A sería la pérdida si quedaran unidas ($e = 0$); la B y la C salen de usar $1 - e^2$ o $e^2$ como si fueran la respuesta.
@fast
En un choque frontal la energía perdida es $\Delta E = (1 - e^2)\cdot\dfrac{1}{2}\,\mu\,v_{\text{rel}}^2$, con $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$. Si el cuerpo 2 está en reposo, la **fracción** perdida queda

$$\frac{\Delta E}{E} = (1 - e^2)\,\frac{m_2}{m_1 + m_2} = (1 - 0{,}25)\cdot\frac{1}{5} = 0{,}15$$

Es decir, el $20\,\%$ que se perdería en un choque plástico, multiplicado por $0{,}75$. **Respuesta: $15\,\%$ (D).**

@ejercicio
id: f1-impulso-r04
tema: f1-impulso
nivel: 6
@q
Un bloque pequeño de $2\ \text{kg}$ se suelta desde una altura de $1{,}8\ \text{m}$ sobre una rampa curva lisa. Al llegar al piso horizontal, también liso, choca con otro bloque de $2\ \text{kg}$ que está en reposo y quedan pegados. Luego el conjunto comprime un resorte de constante $k = 900\ \text{N/m}$ fijo a una pared. ¿Cuál es la máxima compresión del resorte? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_t0":[-1,3.6],"_t1":[0,3.6],"_r1":[0.5,2.76],"_r2":[1,2.03],"_r3":[1.5,1.41],"_r4":[2,0.9],"_r5":[2.5,0.51],"_r6":[3,0.23],"_r7":[3.5,0.06],"_r8":[4,0],"_bl":[-1,0],"_g2":[10.4,0],"_w2":[10.4,1.8],"_s1":[8.2,0.45],"_s2":[10.4,0.45],"_a1":[-0.95,3.6],"_a2":[-0.05,3.6],"_a3":[-0.05,4.5],"_a4":[-0.95,4.5],"_b1":[5.5,0],"_b2":[6.4,0],"_b3":[6.4,0.9],"_b4":[5.5,0.9],"_d1":[-1.5,0],"_d2":[-1.5,3.6]},"seg":[["_r8","_g2","ground"],["_g2","_w2","ground"],["_t0","_t1"],["_s1","_s2","spring"],["_d1","_d2","arrow"],["_d2","_d1","arrow"],["_a1","_a2"],["_a2","_a3"],["_a3","_a4"],["_a4","_a1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"]],"fn":[{"f":"3.6*(1-x/4)*(1-x/4)","dom":[0,4]}],"fill":[["_bl","_t0","_t1","_r1","_r2","_r3","_r4","_r5","_r6","_r7","_r8"],["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[-2.35,1.8],"t":"1,8 m"},{"at":[9.3,1],"t":"k"},{"at":[-0.5,4.9],"t":"2 kg"},{"at":[5.95,1.3],"t":"2 kg"}],"w":340}
@opts
A) $10\ \text{cm}$
B) $10\sqrt{2}\ \text{cm}$
C) $20\sqrt{2}\ \text{cm}$
D) $40\ \text{cm}$
E) $20\ \text{cm}$
@ans E
@idea
Combina la conservación de la energía (Física I, tema de energía mecánica) con la tarjeta «Choque plástico y choque elástico». La frase «quedan pegados» avisa que en el choque se pierde energía: ahí solo se conserva $p$.
@pista
Divide el problema en tres etapas: bajada, choque y compresión. ¿En cuál de ellas **no** se conserva la energía?
@trad
**Etapa 1: bajada (energía).** $\frac{1}{2}mv^2 = mgh$, así que $v = \sqrt{2(10)(1{,}8)} = 6\ \text{m/s}$.

**Etapa 2: choque plástico (cantidad de movimiento).** $2(6) = (2 + 2)\,V$, así que $V = 3\ \text{m/s}$.

**Etapa 3: compresión (energía).** La energía cinética del conjunto se guarda en el resorte:

$$\frac{1}{2}(4)(3^2) = \frac{1}{2}(900)\,x^2 \quad\Longrightarrow\quad 18 = 450\,x^2 \quad\Longrightarrow\quad x^2 = 0{,}04$$

Entonces $x = 0{,}2\ \text{m} = 20\ \text{cm}$.

**Respuesta: $20\ \text{cm}$ (E).** La C sale de conservar la energía también en el choque ($36\ \text{J}$ en el resorte), y la B, de usar solo la masa del primer bloque después del choque.
@fast
En un choque plástico entre masas iguales, con una en reposo, se pierde la mitad de la energía cinética. De los $mgh = 2 \cdot 10 \cdot 1{,}8 = 36\ \text{J}$ quedan $18\ \text{J}$ para el resorte: $\frac{1}{2}(900)\,x^2 = 18$, de donde $x = 0{,}2\ \text{m}$. **Respuesta: $20\ \text{cm}$ (E).**
