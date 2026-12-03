@ejercicio
id: f2-corriente-r01
tema: f2-corriente
nivel: 3
@q
Dos resistencias, $R_1$ y $R_2$, se conectan a una misma fuente ideal de $50\ \text{V}$, primero en serie y luego en paralelo, como muestra la figura. En serie la fuente entrega $2\ \text{A}$ y en paralelo, $12{,}5\ \text{A}$. ¿Cuánto vale la mayor de las dos resistencias?

@fig {"t":"geo","pts":{"_a1":[0,0],"_b1":[0,2.2],"_c1":[2.6,2.2],"_d1":[2.6,0],"_a2":[5,0],"_b2":[5,2.2],"_c2":[6.6,2.2],"_d2":[6.6,0],"_e2":[8.2,2.2],"_f2":[8.2,0]},"el":[["_a1","_b1","bat"],["_b1","_c1","R"],["_c1","_d1","R"],["_d1","_a1","w"],["_a2","_b2","bat"],["_b2","_c2","w"],["_c2","_d2","R"],["_c2","_e2","w"],["_e2","_f2","R"],["_f2","_d2","w"],["_d2","_a2","w"]],"dots":["_c2","_d2"],"txt":[{"at":[-0.8,1.1],"t":"50 V"},{"at":[1.3,2.65],"t":"R₁"},{"at":[3.05,1.1],"t":"R₂"},{"at":[4.2,1.1],"t":"50 V"},{"at":[7.05,1.1],"t":"R₁"},{"at":[8.65,1.1],"t":"R₂"},{"at":[1.3,-0.55],"t":"serie: 2 A"},{"at":[6.6,-0.55],"t":"paralelo: 12,5 A"}],"w":340}
@opts
A) $5\ \Omega$
B) $21\ \Omega$
C) $20\ \Omega$
D) $12{,}5\ \Omega$
E) $8\ \Omega$
@ans C
@idea
Tarjetas «Resistencias en serie» y «Resistencias en paralelo», con la «Ley de Ohm» para pasar de corrientes a resistencias. El dato *primero en serie y luego en paralelo* da dos ecuaciones: la suma $R_1 + R_2$ y el «producto entre suma».
@pista
Con la ley de Ohm halla la resistencia equivalente en cada caso. En paralelo, $\dfrac{R_1R_2}{R_1 + R_2}$ ya tiene la suma en el denominador.
@trad
**Esquema.** Misma fuente de $50\ \text{V}$ en los dos circuitos. Serie: $I = 2\ \text{A}$. Paralelo: $I = 12{,}5\ \text{A}$.

**Ley de Ohm en serie:** $R_1 + R_2 = \dfrac{50\ \text{V}}{2\ \text{A}} = 25\ \Omega$.

**Ley de Ohm en paralelo:** $R_p = \dfrac{50\ \text{V}}{12{,}5\ \text{A}} = 4\ \Omega$.

**Producto entre suma:** $\dfrac{R_1R_2}{R_1 + R_2} = 4 \Rightarrow R_1R_2 = 4 \cdot 25 = 100$.

**Dos números que suman 25 y multiplican 100:** son las raíces de $x^2 - 25x + 100 = 0$, es decir, $(x - 20)(x - 5) = 0$. Las resistencias son $20\ \Omega$ y $5\ \Omega$.

**Comprobación:** en paralelo, $\dfrac{50}{20} + \dfrac{50}{5} = 2{,}5 + 10 = 12{,}5\ \text{A}$.

**Respuesta: $20\ \Omega$ (C).** $5\ \Omega$ (A) es la menor, $21\ \Omega$ (B) resta $25 - 4$ y $8\ \Omega$ (E) supone que las dos son iguales.
@fast
Prueba la alternativa: si la mayor es $20\ \Omega$, la otra es $25 - 20 = 5\ \Omega$ y su paralelo es $\dfrac{20 \cdot 5}{25} = 4\ \Omega$, justo $\dfrac{50}{12{,}5}$. **Respuesta: $20\ \Omega$ (C).**

@ejercicio
id: f2-corriente-r02
tema: f2-corriente
nivel: 5
@q
Un alambre homogéneo de resistencia $R$ se estira uniformemente, sin cambiar su volumen, hasta que su longitud se duplica. Luego se corta en cuatro trozos de igual longitud, que se conectan en paralelo entre los puntos $A$ y $B$, como en la figura. ¿Cuál es la resistencia equivalente entre $A$ y $B$?

@fig {"t":"geo","pts":{"_l0":[0,0],"_l1":[0,1],"_l2":[0,2],"_l3":[0,3],"_r0":[3,0],"_r1":[3,1],"_r2":[3,2],"_r3":[3,3],"_lm":[0,1.5],"_rm":[3,1.5],"_A":[-0.9,1.5],"_B":[3.9,1.5]},"el":[["_l0","_r0","R"],["_l1","_r1","R"],["_l2","_r2","R"],["_l3","_r3","R"],["_l0","_l3","w"],["_r0","_r3","w"],["_A","_lm","w"],["_rm","_B","w"]],"dots":["_A","_B"],"txt":[{"at":[-1.25,1.5],"t":"A"},{"at":[4.25,1.5],"t":"B"}],"w":220}
@opts
A) $\dfrac{R}{4}$
B) $\dfrac{R}{8}$
C) $\dfrac{R}{16}$
D) $R$
E) $4R$
@ans A
@idea
Tarjeta «Ley de Pouillet: resistencia de un conductor» dos veces: al estirar (el volumen se conserva, así que la sección se reduce) y al cortar (cada trozo tiene la cuarta parte de la longitud). Al final, «Resistencias en paralelo» con cuatro iguales.
@pista
Halla primero la resistencia del alambre estirado y luego la de cada trozo. Recuerda que $n$ resistencias iguales en paralelo equivalen a $\frac{R}{n}$.
@trad
**Esquema.** Alambre original: longitud $L$, sección $A$, resistencia $R = \rho\frac{L}{A}$. Estirado: longitud $2L$ y, como $LA$ no cambia, sección $\frac{A}{2}$.

**Ley de Pouillet al estirar:** $R' = \rho\dfrac{2L}{A/2} = 4\,\rho\dfrac{L}{A} = 4R$.

**Al cortar en 4 trozos iguales:** cada trozo tiene longitud $\frac{2L}{4}$ y la misma sección, así que su resistencia es la cuarta parte: $R_t = \dfrac{4R}{4} = R$.

**Cuatro iguales en paralelo:** $R_{eq} = \dfrac{R_t}{4} = \dfrac{R}{4}$.

**Respuesta: $\dfrac{R}{4}$ (A).** Si no consideras que el alambre se adelgaza sale $\frac{R}{8}$ (B); si ignoras el estiramiento, $\frac{R}{16}$ (C); y si olvidas que cada trozo es más corto, $R$ (D).
@fast
Cortar un alambre en $n$ trozos iguales y unirlos en paralelo divide su resistencia entre $n^2$: $\dfrac{4R}{4^2} = \dfrac{R}{4}$.

@ejercicio
id: f2-corriente-r03
tema: f2-corriente
nivel: 6
@q
La red de la figura se repite indefinidamente hacia la derecha y todas sus resistencias son de $2\ \Omega$. ¿Cuál es la resistencia equivalente entre $A$ y $B$?

@fig {"t":"geo","pts":{"_A":[0,2],"_B":[0,0],"_n1":[2,2],"_m1":[2,0],"_n2":[4,2],"_m2":[4,0],"_n3":[6,2],"_m3":[6,0],"_te":[7.6,2],"_be":[7.6,0]},"el":[["_A","_n1","R","2 Ω"],["_n1","_m1","R","2 Ω"],["_n1","_n2","R","2 Ω"],["_n2","_m2","R","2 Ω"],["_n2","_n3","R","2 Ω"],["_n3","_m3","R","2 Ω"],["_n3","_te","R","2 Ω"],["_B","_m1","w"],["_m1","_m2","w"],["_m2","_m3","w"],["_m3","_be","w"]],"dots":["_A","_B","_n1","_m1","_n2","_m2","_n3","_m3"],"txt":[{"at":[-0.4,2],"t":"A"},{"at":[-0.4,0],"t":"B"},{"at":[8.2,1],"t":"…"}],"w":340}
@opts
A) $(\sqrt{5} - 1)\ \Omega$
B) $4\ \Omega$
C) $2\ \Omega$
D) $\dfrac{1 + \sqrt{5}}{2}\ \Omega$
E) $(1 + \sqrt{5})\ \Omega$
@ans E
@idea
Tarjeta «Puente de Wheatstone y simetría», en su truco de la red que se repite sin fin, junto con «Resistencias en serie» y «Resistencias en paralelo». El dato *se repite indefinidamente* delata que, al quitar la primera celda, queda la misma red.
@pista
Llama $x$ a la resistencia buscada. Lo que hay a la derecha del primer escalón también vale $x$.
@trad
**Esquema.** Primera celda: una de $2\ \Omega$ en serie (arriba) y un escalón de $2\ \Omega$. A la derecha del escalón queda una red idéntica a la original, de resistencia $x$, conectada entre los mismos puntos que el escalón.

**Serie y paralelo:** el escalón y la red $x$ están en paralelo, y ese bloque, en serie con la primera de $2\ \Omega$:

$$x = 2 + \frac{2x}{2 + x}$$

**Ecuación:** $x(2 + x) = 2(2 + x) + 2x \Rightarrow x^2 + 2x = 4 + 4x \Rightarrow x^2 - 2x - 4 = 0$.

**Solución positiva:** $x = \dfrac{2 + \sqrt{4 + 16}}{2} = 1 + \sqrt{5} \approx 3{,}24\ \Omega$.

**Respuesta: $(1 + \sqrt{5})\ \Omega$ (E).** $\frac{1 + \sqrt{5}}{2}$ (D) es la respuesta para resistencias de $1\ \Omega$, y $\sqrt{5} - 1$ (A) sale si pones el escalón antes que la resistencia en serie.
@fast
Acota: por la resistencia en serie, $x > 2$; y como el paralelo del escalón con el resto es menor que $2$, $x < 2 + 2 = 4$. Entre las alternativas, solo $1 + \sqrt{5} \approx 3{,}24$ está entre $2$ y $4$. **Respuesta: $(1 + \sqrt{5})\ \Omega$ (E).**

@ejercicio
id: f2-corriente-r04
tema: f2-corriente
nivel: 6
@q
Un alambre homogéneo, cuya resistencia total es $64\ \Omega$, se dobla en forma de circunferencia de centro $O$. Entre dos de sus puntos, $A$ y $B$, la resistencia equivalente es $15\ \Omega$. ¿Cuánto mide el menor ángulo central $\theta = \angle AOB$?

@fig {"t":"geo","pts":{"O":[0,0],"A":[-1.848,0.765],"B":[1.848,0.765],"_A0":[-3.2,0.765],"_B0":[3.2,0.765]},"circ":[{"c":"O","r":2}],"seg":[["O","A","dash"],["O","B","dash"],["_A0","A"],["B","_B0"]],"ang":[{"v":"O","a":"B","b":"A","t":"θ"}],"dots":["O","A","B","_A0","_B0"],"w":240}
@opts
A) $90^\circ$
B) $135^\circ$
C) $120^\circ$
D) $225^\circ$
E) $150^\circ$
@ans B
@idea
Tarjeta «Ley de Pouillet: resistencia de un conductor»: en un alambre homogéneo la resistencia es proporcional a la longitud, y en una circunferencia la longitud de un arco es proporcional a su ángulo central. Luego, «Resistencias en paralelo»: los dos arcos unen los mismos puntos $A$ y $B$.
@pista
Si el arco menor tiene $x$ ohmios, el mayor tiene $64 - x$, y los dos están en paralelo.
@trad
**Esquema.** Entre $A$ y $B$ hay dos caminos: el arco menor, de resistencia $x$, y el arco mayor, de $64 - x$. Los dos unen los mismos puntos: están en paralelo.

**Paralelo:** $\dfrac{x(64 - x)}{x + (64 - x)} = 15 \Rightarrow x(64 - x) = 15 \cdot 64 = 960$.

**Ecuación:** $x^2 - 64x + 960 = 0 \Rightarrow (x - 24)(x - 40) = 0$. El arco menor tiene $x = 24\ \Omega$ y el mayor, $40\ \Omega$.

**Ángulo (Pouillet: $R$ proporcional a la longitud):** el arco menor es $\dfrac{24}{64} = \dfrac{3}{8}$ de la circunferencia, así que $\theta = \dfrac{3}{8} \cdot 360^\circ = 135^\circ$.

**Respuesta: $135^\circ$ (B).** $225^\circ$ (D) corresponde al arco mayor, no al menor ángulo central.
@fast
Prueba las alternativas: con $135^\circ$ los arcos son $\frac{3}{8}$ y $\frac{5}{8}$ de $64$, es decir, $24\ \Omega$ y $40\ \Omega$, y su paralelo es $\dfrac{24 \cdot 40}{64} = 15\ \Omega$. Con $90^\circ$ saldría $\frac{16 \cdot 48}{64} = 12\ \Omega$. **Respuesta: $135^\circ$ (B).**
