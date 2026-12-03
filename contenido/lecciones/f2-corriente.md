@leccion f2-corriente
titulo: Corriente eléctrica, ley de Ohm y resistencias
resumen: Aprenderás qué es la intensidad de corriente, a usar las leyes de Ohm y de Pouillet y a reducir cualquier asociación de resistencias a una sola, el paso que exige casi todo problema de circuitos de la UNCP.
prerrequisitos: f2-electrostatica, f2-potencial, nv-fracciones

@examen
En la UNCP este tema aparece solo o como primer paso de un problema de circuitos. Los modelos que se repiten son:

- **Circuito con una fuente** y resistencias en serie y en paralelo: piden la corriente que pasa por una de ellas. Se reduce todo a una sola resistencia, se halla la corriente total con la ley de Ohm y luego se reparte.
- **Resistencia equivalente entre $A$ y $B$** de una figura, con serie, paralelo, cortocircuitos, cables que se cruzan y puentes.
- **Ley de Ohm** con la gráfica $V$–$I$ de uno o dos conductores: la pendiente de cada recta es su resistencia.
- **Un interruptor que cambia de posición:** con cada posición cambia la resistencia equivalente; con la misma fuente, las corrientes están en razón inversa a las resistencias.
- **Intensidad de corriente:** carga que pasa en un tiempo y número de electrones ($q = ne$).
- **Ley de Pouillet:** resistencia de un alambre según su longitud y su sección; qué pasa si se estira o si cambia el diámetro.

El secreto de la resistencia equivalente: **ponle nombre a los nudos** y redibuja. Así no te engaña la forma del dibujo.

@teoria Intensidad de corriente eléctrica
La **corriente eléctrica** es el movimiento ordenado de cargas. En un metal se mueven los electrones libres, empujados por una fuente (pila o batería). La **intensidad** $I$ es la carga que atraviesa una sección del conductor en cada segundo:

$$I = \frac{q}{t} \qquad 1\ \text{A} = 1\ \text{C/s}$$

La carga viene en «paquetes» de $e = 1{,}6 \times 10^{-19}\ \text{C}$: si pasan $n$ electrones, la carga es $q = n\,e$.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[4,2.4],"_d":[4,0],"_i1":[1.3,2.8],"_i2":[2.7,2.8],"_e1":[2.7,2],"_e2":[1.3,2]},"el":[["_a","_b","bat","12 V"],["_b","_c","w"],["_c","_d","R","R"],["_d","_a","w"]],"seg":[["_i1","_i2","arrow"],["_e1","_e2","arrow"]],"txt":[{"at":[2,3.15],"t":"I"},{"at":[2,1.65],"t":"e⁻"}],"w":280,"cap":"La corriente convencional va al revés que los electrones"}

- **Sentido convencional:** por el circuito exterior, la corriente va del polo $+$ al polo $-$ de la fuente, **al revés** del movimiento de los electrones.
- En el dibujo de una fuente, la placa larga es el polo $+$.

> **Ejemplo:** una corriente de $2\ \text{A}$ durante $8\ \text{s}$ transporta $q = It = 16\ \text{C}$, es decir, $n = \dfrac{16}{1{,}6 \times 10^{-19}} = 10^{20}$ electrones.

> **Truco:** $1\ \text{C}$ son $\dfrac{1}{1{,}6 \times 10^{-19}} = 6{,}25 \times 10^{18}$ electrones.

@teoria Ley de Ohm
En un conductor metálico a temperatura constante, la corriente es proporcional al voltaje aplicado. La constante de proporción es la **resistencia** $R$, que se mide en ohmios ($\Omega$):

$$V = I\,R \qquad 1\ \Omega = 1\ \text{V/A}$$

La gráfica $V$–$I$ de un conductor que cumple esta ley (conductor **óhmico**) es una recta que pasa por el origen, y su **pendiente es la resistencia**: $R = \dfrac{V}{I}$.

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[5.4,0],"_y":[0,5.4],"_p1":[2,2],"_p2":[4,4],"_q1":[2,0],"_q2":[4,0],"_r1":[0,2],"_r2":[0,4],"_f":[4.8,4.8]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_o","_f","accent"],["_q1","_p1","dash"],["_p1","_r1","dash"],["_q2","_p2","dash"],["_p2","_r2","dash"]],"dots":["_p1","_p2"],"txt":[{"at":[2,-0.4],"t":"2"},{"at":[4,-0.4],"t":"4"},{"at":[-0.45,2],"t":"10"},{"at":[-0.45,4],"t":"20"},{"at":[5.5,-0.45],"t":"I (A)"},{"at":[0,5.85],"t":"V (V)"}],"w":250,"cap":"Pendiente: R = 20 V ÷ 4 A = 5 Ω"}

> **Ejemplo:** una terma de $22\ \Omega$ conectada a $220\ \text{V}$ consume $I = \dfrac{V}{R} = \dfrac{220}{22} = 10\ \text{A}$.

> **Truco:** el triángulo con $V$ arriba e $I \cdot R$ abajo: tapa lo que buscas y lee la fórmula ($V = IR$, $I = \frac{V}{R}$, $R = \frac{V}{I}$).

@teoria Ley de Pouillet: resistencia de un conductor
La resistencia de un alambre depende de su material, de su longitud $L$ y del área $A$ de su sección:

$$R = \rho\,\frac{L}{A}$$

$\rho$ es la **resistividad** del material, en $\Omega \cdot \text{m}$ (cobre: $1{,}7 \times 10^{-8}\ \Omega \cdot \text{m}$). Más largo, más resistencia; más grueso, menos resistencia.

> **Ejemplo:** $200\ \text{m}$ de alambre de cobre de $2\ \text{mm}^2$ de sección ($2 \times 10^{-6}\ \text{m}^2$): $R = \dfrac{(1{,}7 \times 10^{-8})(200)}{2 \times 10^{-6}} = 1{,}7\ \Omega$.

**Alambre estirado.** Al estirar un alambre su **volumen no cambia**: si la longitud se multiplica por $n$, la sección se divide entre $n$. Por eso la resistencia se multiplica por $n^2$:

$$R' = \rho\,\frac{nL}{A/n} = n^2 R$$

@fig {"t":"geo","pts":{"_a1":[0,1.6],"_a2":[3,1.6],"_a3":[3,2.2],"_a4":[0,2.2],"_b1":[0,0],"_b2":[6,0],"_b3":[6,0.42],"_b4":[0,0.42]},"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"seg":[["_a1","_a2"],["_a2","_a3"],["_a3","_a4"],["_a4","_a1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"]],"txt":[{"at":[1.5,2.6],"t":"L,  A  →  R"},{"at":[3,0.85],"t":"2L,  A/2  →  4R"}],"w":300,"cap":"Estirado al doble: el doble de largo y la mitad de sección"}

> **Ejemplo:** un alambre de $3\ \Omega$ estirado hasta triplicar su longitud queda con $3^2 \times 3 = 27\ \Omega$.

> **Ojo:** si el diámetro se duplica, el área se multiplica por 4 (porque $A = \frac{\pi D^2}{4}$) y la resistencia se divide entre 4.

@teoria Resistencias en serie
Están **en serie** cuando van una tras otra, sin desvíos. Por todas pasa la **misma corriente** y los voltajes se suman:

$$I_1 = I_2 = I_3 = I \qquad V = V_1 + V_2 + V_3 \qquad R_{eq} = R_1 + R_2 + R_3$$

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_m":[2,2.4],"_c":[4,2.4],"_d":[4,0]},"el":[["_a","_b","bat","24 V"],["_b","_m","R","2 Ω"],["_m","_c","R","4 Ω"],["_c","_d","R","6 Ω"],["_d","_a","w"]],"w":280}

> **Ejemplo:** $2\ \Omega$, $4\ \Omega$ y $6\ \Omega$ en serie con $24\ \text{V}$: $R_{eq} = 12\ \Omega$ e $I = \frac{24}{12} = 2\ \text{A}$. Sus voltajes son $2 \cdot 2 = 4\ \text{V}$, $2 \cdot 4 = 8\ \text{V}$ y $2 \cdot 6 = 12\ \text{V}$, que suman $24\ \text{V}$.

> **Truco:** en serie el voltaje se reparte en proporción **directa** a las resistencias: la mayor se lleva el mayor voltaje.

@teoria Resistencias en paralelo
Están **en paralelo** cuando se conectan entre los **mismos dos nudos**. Todas tienen el **mismo voltaje** y la corriente total se reparte entre ellas:

$$V_1 = V_2 = V \qquad I = I_1 + I_2 \qquad \frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$$

Atajos: para dos, $R_{eq} = \dfrac{R_1R_2}{R_1 + R_2}$ (producto entre suma); para $n$ iguales, $R_{eq} = \dfrac{R}{n}$. El equivalente siempre es **menor** que la menor de ellas.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[2.4,2.4],"_d":[2.4,0],"_e":[4.4,2.4],"_f":[4.4,0]},"el":[["_a","_b","bat","12 V"],["_b","_c","w"],["_c","_e","w"],["_c","_d","R","3 Ω"],["_e","_f","R","6 Ω"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d"],"w":280}

> **Ejemplo:** $3\ \Omega$ y $6\ \Omega$ en paralelo: $R_{eq} = \frac{3 \cdot 6}{3 + 6} = 2\ \Omega$. Con $12\ \text{V}$: $I_1 = \frac{12}{3} = 4\ \text{A}$, $I_2 = \frac{12}{6} = 2\ \text{A}$ y la total es $6\ \text{A}$, igual a $\frac{12}{2}$.

> **Truco:** en paralelo la corriente se reparte en proporción **inversa** a las resistencias: por la menor pasa más corriente.

@teoria Reducción de redes: nudos y cortocircuitos
Cuando una red no se ve claramente en serie ni en paralelo, sigue estos pasos para hallar la resistencia equivalente entre $A$ y $B$:

1. Marca los extremos con las letras $A$ y $B$.
2. Los puntos unidos por un **cable sin resistencia** son el mismo nudo: ponles la misma letra.
3. Una resistencia con sus dos extremos en el mismo nudo está en **cortocircuito**: no lleva corriente y se elimina.
4. Ubica cada resistencia entre sus dos letras y redibuja la red de $A$ a $B$.

@fig {"t":"geo","pts":{"_A0":[-0.8,0],"_A":[0,0],"_C":[2,0],"_D":[4,0],"_B":[6,0],"_B0":[6.8,0],"_t1":[0,1.2],"_t2":[4,1.2],"_b1":[2,-1.2],"_b2":[6,-1.2]},"el":[["_A0","_A","w"],["_A","_C","R","6 Ω"],["_C","_D","R","6 Ω"],["_D","_B","R","6 Ω"],["_B","_B0","w"],["_A","_t1","w"],["_t1","_t2","w"],["_t2","_D","w"],["_C","_b1","w"],["_b1","_b2","w"],["_b2","_B","w"]],"dots":["_A0","_B0","_A","_C","_D","_B"],"txt":[{"at":[-1.15,0],"t":"A"},{"at":[7.15,0],"t":"B"},{"at":[2,0.4],"t":"C"},{"at":[4.3,0.4],"t":"D"}],"w":320}

> **Ejemplo:** en la figura, el cable de arriba une $A$ con $D$ y el de abajo une $C$ con $B$. Entonces la primera resistencia va de $A$ a $C \equiv B$, la segunda de $C \equiv B$ a $D \equiv A$ y la tercera de $D \equiv A$ a $B$: las tres están entre $A$ y $B$, en paralelo, y $R_{eq} = \frac{6}{3} = 2\ \Omega$.

> **Ojo:** una resistencia con un extremo «suelto», que no lleva a ningún lado, tampoco lleva corriente: también se elimina.

**Interruptores.** Un interruptor abierto deja su rama sin corriente: bórrala. Uno cerrado es un cable: une dos puntos en un mismo nudo. Cada posición del interruptor da otro circuito, con otra resistencia equivalente.

> **Ejemplo:** con la misma fuente, $I = \frac{V}{R_{eq}}$. Si al mover un interruptor la resistencia equivalente pasa de $6\ \Omega$ a $4\ \Omega$, la corriente se multiplica por $\frac{6}{4} = 1{,}5$.

@teoria Puente de Wheatstone y simetría
En el **puente** de la figura hay dos caminos de $A$ a $B$ ($R_1$–$R_2$ por arriba y $R_3$–$R_4$ por abajo) y una resistencia $R_5$ que une sus puntos intermedios $C$ y $D$. Si se cumple el **producto en cruz**

$$R_1 \cdot R_4 = R_2 \cdot R_3$$

el puente está **equilibrado**: $C$ y $D$ tienen el mismo potencial, por $R_5$ no pasa corriente y se puede **quitar**.

@fig {"t":"geo","pts":{"_A0":[-0.8,0],"_A":[0,0],"_C":[2.5,1.8],"_B":[5,0],"_D":[2.5,-1.8],"_B0":[5.8,0]},"el":[["_A0","_A","w"],["_A","_C","R","R₁ = 4 Ω"],["_C","_B","R","R₂ = 8 Ω"],["_A","_D","R","R₃ = 2 Ω"],["_D","_B","R","R₄ = 4 Ω"],["_C","_D","R","5 Ω"],["_B","_B0","w"]],"dots":["_A0","_B0","_A","_B","_C","_D"],"txt":[{"at":[-1.15,0],"t":"A"},{"at":[6.15,0],"t":"B"},{"at":[2.5,2.25],"t":"C"},{"at":[2.5,-2.25],"t":"D"}],"w":300}

> **Ejemplo:** en la figura, $R_1R_4 = 4 \cdot 4 = 16$ y $R_2R_3 = 8 \cdot 2 = 16$. El puente está equilibrado: se quita la de $5\ \Omega$ y quedan dos ramas en paralelo, de $4 + 8 = 12\ \Omega$ y $2 + 4 = 6\ \Omega$. Entonces $R_{eq} = \frac{12 \cdot 6}{12 + 6} = 4\ \Omega$.

> **Recuerda:** el producto en cruz equivale a que los dos caminos se repartan el voltaje en la misma proporción: $\frac{R_1}{R_2} = \frac{R_3}{R_4}$.

**Simetría.** Si la red es simétrica respecto de la recta $AB$, los puntos simétricos tienen el mismo potencial y la resistencia que los une no lleva corriente.

> **Truco:** si una red se repite sin fin, quitarle la primera celda deja **la misma red**. Llama $x$ a su resistencia equivalente y plantea una ecuación con $x$.

@formulas
- $I = \dfrac{q}{t}$; $\quad q = n\,e$, con $e = 1{,}6 \times 10^{-19}\ \text{C}$
- Ley de Ohm: $V = IR$ (pendiente de la gráfica $V$–$I$)
- Ley de Pouillet: $R = \rho\dfrac{L}{A}$; alambre estirado $n$ veces: $R' = n^2R$
- Serie: $I$ igual, $V = V_1 + V_2 + \dots$, $R_{eq} = R_1 + R_2 + \dots$
- Paralelo: $V$ igual, $I = I_1 + I_2 + \dots$, $\dfrac{1}{R_{eq}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$
- Dos en paralelo: $\dfrac{R_1R_2}{R_1 + R_2}$; $n$ iguales: $\dfrac{R}{n}$
- Puente equilibrado: $R_1R_4 = R_2R_3$ (la del medio se quita)
- Conversiones: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$; $1\ \text{A} = 1\ \text{C/s}$

@errores
- Tomar el sentido de la corriente igual al de los electrones: es al revés.
- Sumar directo resistencias en paralelo, o usar «producto entre suma» con tres resistencias a la vez.
- Olvidar invertir al final: $\frac{1}{R_{eq}} = \frac{1}{2}$ significa $R_{eq} = 2\ \Omega$.
- En Pouillet, no pasar los $\text{mm}^2$ a $\text{m}^2$.
- Creer que un alambre estirado al doble duplica su resistencia: se cuadruplica, porque también se adelgaza.
- No ver un cortocircuito: una resistencia en paralelo con un cable no lleva corriente.
- Pensar que en paralelo pasa más corriente por la resistencia mayor: pasa más por la menor.

@ejemplo De la teoría al ejercicio: corriente y electrones
@q
Una resistencia de $20\ \Omega$ se conecta a una batería de $40\ \text{V}$, como en la figura. ¿Cuántos electrones atraviesan una sección del conductor en un minuto?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[3,2.4],"_d":[3,0]},"el":[["_a","_b","bat","40 V"],["_b","_c","w"],["_c","_d","R","20 Ω"],["_d","_a","w"]],"w":240}
@idea
Se aplican **Ley de Ohm** (para hallar la corriente) e **Intensidad de corriente eléctrica** (para pasar a carga y a número de electrones). El dato «en un minuto» pide convertir corriente en carga con $q = It$.
@trad
**Esquema.** Una sola resistencia con $V = 40\ \text{V}$, durante $t = 1\ \text{min} = 60\ \text{s}$.

**Ley de Ohm:** $I = \dfrac{V}{R} = \dfrac{40\ \text{V}}{20\ \Omega} = 2\ \text{A}$.

**Carga:** $q = It = (2\ \text{A})(60\ \text{s}) = 120\ \text{C}$.

**Electrones:** $n = \dfrac{q}{e} = \dfrac{120\ \text{C}}{1{,}6 \times 10^{-19}\ \text{C}} = 7{,}5 \times 10^{20}$.

**Respuesta: $7{,}5 \times 10^{20}$ electrones.**
@fast
Cada coulomb son $6{,}25 \times 10^{18}$ electrones. Entonces $n = 120 \times 6{,}25 \times 10^{18} = 750 \times 10^{18} = 7{,}5 \times 10^{20}$.

@ejemplo De la teoría al ejercicio: red mixta y reparto de corriente
@q
Entre los puntos $A$ y $B$ de la figura se aplica una diferencia de potencial de $24\ \text{V}$. Calcula la resistencia equivalente y la corriente que pasa por la resistencia de $12\ \Omega$.

@fig {"t":"geo","pts":{"_A":[0,1],"_n":[2.5,1],"_t1":[2.5,2],"_t2":[5.5,2],"_b1":[2.5,0],"_b2":[5.5,0],"_m":[5.5,1],"_B":[7,1]},"el":[["_A","_n","R","4 Ω"],["_n","_t1","w"],["_t1","_t2","R","12 Ω"],["_t2","_m","w"],["_n","_b1","w"],["_b1","_b2","R","6 Ω"],["_b2","_m","w"],["_m","_B","w"]],"dots":["_A","_B","_n","_m"],"txt":[{"at":[-0.4,1],"t":"A"},{"at":[7.4,1],"t":"B"}],"w":300}
@idea
Se aplican **Resistencias en serie** y **Resistencias en paralelo**: las de $12\ \Omega$ y $6\ \Omega$ están entre los mismos dos nudos (paralelo) y ese bloque sigue en una sola línea a la de $4\ \Omega$ (serie). Con el voltaje total se halla la corriente y luego se reparte.
@trad
**Esquema.** Paralelo: $R_p = \dfrac{12 \cdot 6}{12 + 6} = 4\ \Omega$. En serie con la de $4\ \Omega$: $R_{eq} = 4 + 4 = 8\ \Omega$.

**Corriente total (ley de Ohm):** $I = \dfrac{V}{R_{eq}} = \dfrac{24\ \text{V}}{8\ \Omega} = 3\ \text{A}$.

**Voltaje del bloque paralelo:** $V_p = IR_p = (3\ \text{A})(4\ \Omega) = 12\ \text{V}$.

**Corriente por la de $12\ \Omega$:** $I_{12} = \dfrac{12\ \text{V}}{12\ \Omega} = 1\ \text{A}$. Por la de $6\ \Omega$ pasan $2\ \text{A}$, y $1 + 2 = 3$.

**Respuesta: $R_{eq} = 8\ \Omega$ e $I_{12} = 1\ \text{A}$.**
@fast
La corriente se reparte al revés de las resistencias: $12$ y $6$ están en razón $2 : 1$, así que las corrientes van $1 : 2$. De los $3\ \text{A}$, a la de $12\ \Omega$ le toca un tercio: $1\ \text{A}$.

@ejemplo De la teoría al ejercicio: un puente disfrazado
@q
Calcula la resistencia equivalente entre $A$ y $B$.

@fig {"t":"geo","pts":{"_A0":[-0.8,1.5],"_A":[0,1.5],"_tl":[0,3],"_C":[3,3],"_tr":[6,3],"_bl":[0,0],"_D":[3,0],"_br":[6,0],"_B":[6,1.5],"_B0":[6.8,1.5]},"el":[["_A0","_A","w"],["_A","_tl","w"],["_A","_bl","w"],["_tl","_C","R","5 Ω"],["_C","_tr","R","10 Ω"],["_bl","_D","R","10 Ω"],["_D","_br","R","20 Ω"],["_C","_D","R","8 Ω"],["_tr","_B","w"],["_br","_B","w"],["_B","_B0","w"]],"dots":["_A0","_B0","_A","_B","_C","_D"],"txt":[{"at":[-1.15,1.5],"t":"A"},{"at":[7.15,1.5],"t":"B"},{"at":[3,3.45],"t":"C"},{"at":[3,-0.45],"t":"D"}],"w":320}
@idea
Es un **Puente de Wheatstone y simetría** dibujado como rectángulo: la de $8\ \Omega$ une los puntos intermedios $C$ y $D$ de dos caminos que van de $A$ a $B$. Lo que delata el puente es una resistencia «atravesada» entre dos caminos; se prueba el producto en cruz.
@trad
**Esquema.** Camino de arriba: $A$–$5\ \Omega$–$C$–$10\ \Omega$–$B$. Camino de abajo: $A$–$10\ \Omega$–$D$–$20\ \Omega$–$B$. Puente: $C$–$8\ \Omega$–$D$.

**Producto en cruz:** $R_1R_4 = 5 \cdot 20 = 100$ y $R_2R_3 = 10 \cdot 10 = 100$. Son iguales: el puente está equilibrado y por la de $8\ \Omega$ no pasa corriente.

**Sin la de $8\ \Omega$:** quedan dos ramas en paralelo, de $5 + 10 = 15\ \Omega$ y de $10 + 20 = 30\ \Omega$.

**Equivalente:** $R_{eq} = \dfrac{15 \cdot 30}{15 + 30} = \dfrac{450}{45} = 10\ \Omega$.

**Respuesta: $10\ \Omega$.**
@fast
Compara las razones de los dos caminos: arriba $5 : 10 = 1 : 2$ y abajo $10 : 20 = 1 : 2$. Si son iguales, la del medio sobra. Luego $15 \parallel 30$: con una el doble de la otra, $R_{eq} = \frac{2}{3} \cdot 15 = 10\ \Omega$.

@ejercicio
id: f2-corriente-e01
nivel: 1
diag: si
@q
Por la sección transversal de un alambre pasan $5 \times 10^{19}$ electrones en $2\ \text{s}$. ¿Cuál es la intensidad de la corriente? ($e = 1{,}6 \times 10^{-19}\ \text{C}$)
@opts
A) $8\ \text{A}$
B) $4\ \text{A}$
C) $16\ \text{A}$
D) $2{,}5\ \text{A}$
E) $0{,}4\ \text{A}$
@ans B
@idea
Tarjeta **Intensidad de corriente eléctrica**: dan un número de electrones y un tiempo. Primero la carga con $q = ne$ y luego $I = \frac{q}{t}$.
@pista
Halla primero cuántos coulombs son esos electrones.
@trad
**Esquema.** $n = 5 \times 10^{19}$ electrones en $t = 2\ \text{s}$.

**Carga:** $q = ne = (5 \times 10^{19})(1{,}6 \times 10^{-19}\ \text{C}) = 8\ \text{C}$.

**Intensidad:** $I = \dfrac{q}{t} = \dfrac{8\ \text{C}}{2\ \text{s}} = 4\ \text{A}$.

**Respuesta: $4\ \text{A}$ (B).** La alternativa A olvida dividir entre el tiempo y la C multiplica por él.

@ejercicio
id: f2-corriente-e02
nivel: 1
@q
La gráfica muestra el voltaje $V$ aplicado a un conductor óhmico en función de la corriente $I$ que lo atraviesa. ¿Qué voltaje hay que aplicarle para que circulen $5\ \text{A}$?

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[5.6,0],"_y":[0,5.4],"_p":[2,2],"_q":[2,0],"_r":[0,2],"_f":[4.8,4.8]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_o","_f","accent"],["_q","_p","dash"],["_p","_r","dash"]],"dots":["_p"],"txt":[{"at":[2,-0.4],"t":"2"},{"at":[-0.45,2],"t":"30"},{"at":[5.6,-0.45],"t":"I (A)"},{"at":[0,5.85],"t":"V (V)"}],"w":240}
@opts
A) $15\ \text{V}$
B) $30\ \text{V}$
C) $60\ \text{V}$
D) $75\ \text{V}$
E) $150\ \text{V}$
@ans D
@idea
Tarjeta **Ley de Ohm**: la gráfica $V$–$I$ es una recta por el origen y su pendiente es la resistencia. Con $R$ se calcula el voltaje para la nueva corriente.
@trad
**Esquema.** De la gráfica: con $I = 2\ \text{A}$ el voltaje es $V = 30\ \text{V}$.

**Resistencia (pendiente):** $R = \dfrac{V}{I} = \dfrac{30\ \text{V}}{2\ \text{A}} = 15\ \Omega$.

**Ley de Ohm con $5\ \text{A}$:** $V = IR = (5\ \text{A})(15\ \Omega) = 75\ \text{V}$.

**Respuesta: $75\ \text{V}$ (D).** La alternativa A confunde la resistencia ($15\ \Omega$) con el voltaje pedido.
@fast
Recta por el origen: $V$ es proporcional a $I$. De $2\ \text{A}$ a $5\ \text{A}$ la corriente se multiplica por $2{,}5$, y el voltaje también: $30 \times 2{,}5 = 75\ \text{V}$.

@ejercicio
id: f2-corriente-e03
nivel: 2
diag: si
@q
Determina la resistencia equivalente entre $A$ y $B$.

@fig {"t":"geo","pts":{"_A0":[-0.8,2],"_A":[0,2],"_x":[2.5,2],"_y":[5,2],"_B0":[-0.8,0],"_B":[0,0],"_x0":[2.5,0],"_y0":[5,0]},"el":[["_A0","_A","w"],["_A","_x","R","2 Ω"],["_x","_y","R","1 Ω"],["_x","_x0","R","6 Ω"],["_y","_y0","R","2 Ω"],["_y0","_x0","w"],["_x0","_B","w"],["_B","_B0","w"]],"dots":["_A0","_B0","_x","_x0"],"txt":[{"at":[-1.15,2],"t":"A"},{"at":[-1.15,0],"t":"B"}],"w":280}
@opts
A) $2\ \Omega$
B) $11\ \Omega$
C) $4{,}5\ \Omega$
D) $8\ \Omega$
E) $4\ \Omega$
@ans E
@idea
Tarjetas **Resistencias en serie** y **Resistencias en paralelo**, reduciendo desde el extremo **más alejado** de $A$ y $B$. La red es una «escalera» cuyo riel de abajo es un cable que llega a $B$.
@pista
Empieza por las dos resistencias del extremo derecho: ¿están en serie o en paralelo?
@trad
**Esquema.** Llama $x$ al nudo después de la primera de $2\ \Omega$ e $y$ al nudo después de la de $1\ \Omega$. Todo el riel de abajo es el nudo $B$.

**Desde el fondo:** la de $1\ \Omega$ y la de $2\ \Omega$ (de $y$ a $B$) van una tras otra: $1 + 2 = 3\ \Omega$ entre $x$ y $B$.

**Paralelo en $x$:** ese tramo de $3\ \Omega$ y la de $6\ \Omega$ unen $x$ con $B$: $\dfrac{6 \cdot 3}{6 + 3} = 2\ \Omega$.

**Serie con la primera:** $R_{eq} = 2 + 2 = 4\ \Omega$.

**Respuesta: $4\ \Omega$ (E).** Sumar todo da $11\ \Omega$ (B) y olvidar la primera de $2\ \Omega$ da $2\ \Omega$ (A).

@ejercicio
id: f2-corriente-e04
nivel: 2
@q
Un alambre de $8\ \Omega$ se estira uniformemente hasta que su longitud se triplica, sin que cambie su volumen. ¿Cuál es su nueva resistencia?
@opts
A) $72\ \Omega$
B) $24\ \Omega$
C) $8\ \Omega$
D) $216\ \Omega$
E) $0{,}89\ \Omega$
@ans A
@idea
Tarjeta **Ley de Pouillet: resistencia de un conductor**, en el caso del alambre estirado: el volumen se conserva, así que si $L$ se triplica, $A$ se divide entre 3.
@pista
Al estirarlo, el alambre se hace más largo y también más delgado.
@trad
**Esquema.** Antes: longitud $L$ y sección $A$. Después: $L' = 3L$ y, como el volumen $LA$ no cambia, $A' = \frac{A}{3}$.

**Ley de Pouillet:** $R' = \rho\dfrac{L'}{A'} = \rho\dfrac{3L}{A/3} = 9\,\rho\dfrac{L}{A} = 9R$.

**Reemplazo:** $R' = 9 \times 8\ \Omega = 72\ \Omega$.

**Respuesta: $72\ \Omega$ (A).** Si olvidas que la sección también cambia, obtienes $24\ \Omega$ (B).
@fast
Estirar $n$ veces multiplica la resistencia por $n^2$: $8 \times 3^2 = 72\ \Omega$.

@ejercicio
id: f2-corriente-e05
nivel: 2
@q
En el circuito mostrado, la fuente ideal es de $40\ \text{V}$. ¿Qué intensidad de corriente circula por la resistencia de $15\ \Omega$?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[2.4,2.4],"_d":[2.4,0],"_e":[4.6,2.4],"_f":[4.6,0]},"el":[["_a","_b","bat","40 V"],["_b","_c","R","2 Ω"],["_c","_e","w"],["_c","_d","R","10 Ω"],["_e","_f","R","15 Ω"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d"],"w":280}
@opts
A) $5\ \text{A}$
B) $3\ \text{A}$
C) $2\ \text{A}$
D) $2{,}5\ \text{A}$
E) $4\ \text{A}$
@ans C
@idea
Tarjetas **Resistencias en paralelo** y **Resistencias en serie**: las de $10\ \Omega$ y $15\ \Omega$ unen los mismos dos nudos, y ese bloque está en serie con la de $2\ \Omega$. Se halla la corriente total con la **Ley de Ohm** y luego se reparte entre las dos ramas del paralelo, que tienen el mismo voltaje.
@pista
Halla el voltaje del bloque paralelo: es el mismo para las dos ramas.
@trad
**Esquema.** Paralelo: $R_p = \dfrac{10 \cdot 15}{10 + 15} = \dfrac{150}{25} = 6\ \Omega$. En serie con la de $2\ \Omega$: $R_{eq} = 2 + 6 = 8\ \Omega$.

**Corriente total (ley de Ohm):** $I = \dfrac{40\ \text{V}}{8\ \Omega} = 5\ \text{A}$.

**Voltaje del paralelo:** $V_p = (5\ \text{A})(6\ \Omega) = 30\ \text{V}$.

**Corriente por la de $15\ \Omega$:** $I_{15} = \dfrac{30\ \text{V}}{15\ \Omega} = 2\ \text{A}$; por la de $10\ \Omega$ pasan $3\ \text{A}$, y $2 + 3 = 5$.

**Respuesta: $2\ \text{A}$ (C).** $5\ \text{A}$ (A) es la corriente total, $3\ \text{A}$ (B) es la de la otra rama y $2{,}5\ \text{A}$ (D) supone que se reparte en partes iguales.
@fast
Divisor de corriente: $10$ y $15$ están en razón $2 : 3$, así que las corrientes van $3 : 2$. De los $5\ \text{A}$ totales, a la de $15\ \Omega$ le tocan dos quintos: $2\ \text{A}$.

@ejercicio
id: f2-corriente-e06
nivel: 2
@q
La gráfica $V$–$I$ corresponde a dos resistencias, $R_1$ y $R_2$. Si se conectan en paralelo, ¿cuál es su resistencia equivalente?

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[5.6,0],"_y":[0,5.6],"_f1":[2.5,5],"_f2":[5,5],"_p1":[2,4],"_p2":[4,4],"_q1":[2,0],"_q2":[4,0],"_r":[0,4]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_o","_f1","accent"],["_o","_f2","accent"],["_q1","_p1","dash"],["_q2","_p2","dash"],["_r","_p2","dash"]],"dots":["_p1","_p2"],"txt":[{"at":[2,-0.4],"t":"2"},{"at":[4,-0.4],"t":"4"},{"at":[-0.45,4],"t":"12"},{"at":[5.6,-0.45],"t":"I (A)"},{"at":[0,6.05],"t":"V (V)"},{"at":[2.85,5.25],"t":"R₁"},{"at":[5.35,5.25],"t":"R₂"}],"w":250}
@opts
A) $2\ \Omega$
B) $9\ \Omega$
C) $4{,}5\ \Omega$
D) $0{,}5\ \Omega$
E) $18\ \Omega$
@ans A
@idea
Tarjeta **Ley de Ohm** para leer cada resistencia como pendiente de su recta, y **Resistencias en paralelo** para combinarlas.
@pista
Las dos rectas pasan por $12\ \text{V}$: mira qué corriente corresponde a cada una.
@trad
**Esquema.** Lee un punto de cada recta: $R_1$ pasa por $(2\ \text{A};\ 12\ \text{V})$ y $R_2$ por $(4\ \text{A};\ 12\ \text{V})$.

**Ley de Ohm (pendientes):** $R_1 = \dfrac{12\ \text{V}}{2\ \text{A}} = 6\ \Omega$ y $R_2 = \dfrac{12\ \text{V}}{4\ \text{A}} = 3\ \Omega$.

**Paralelo:** $R_{eq} = \dfrac{6 \cdot 3}{6 + 3} = \dfrac{18}{9} = 2\ \Omega$.

**Respuesta: $2\ \Omega$ (A).** En serie serían $9\ \Omega$ (B) y $0{,}5$ (D) es $\frac{1}{R_{eq}}$ sin invertir.
@fast
En paralelo las dos tienen el mismo voltaje y las corrientes se suman. Con $12\ \text{V}$: $2 + 4 = 6\ \text{A}$, así que $R_{eq} = \dfrac{12\ \text{V}}{6\ \text{A}} = 2\ \Omega$ sin hallar $R_1$ ni $R_2$.

@ejercicio
id: f2-corriente-e07
nivel: 3
@q
Determina la resistencia equivalente entre $A$ y $B$.

@fig {"t":"geo","pts":{"_A0":[-0.8,0],"_A":[0,0],"_C":[2,0],"_D":[4,0],"_B":[6,0],"_B0":[6.8,0],"_t1":[0,1.3],"_t2":[4,1.3],"_b1":[2,-1.3],"_b2":[6,-1.3]},"el":[["_A0","_A","w"],["_A","_C","R","4 Ω"],["_C","_D","R","6 Ω"],["_D","_B","R","3 Ω"],["_B","_B0","w"],["_A","_t1","w"],["_t1","_t2","R","10 Ω"],["_t2","_D","w"],["_C","_b1","w"],["_b1","_b2","w"],["_b2","_B","w"]],"dots":["_A0","_B0","_A","_C","_D","_B"],"txt":[{"at":[-1.15,0],"t":"A"},{"at":[7.15,0],"t":"B"},{"at":[2,0.4],"t":"C"},{"at":[4.3,0.4],"t":"D"}],"w":320}
@opts
A) $23\ \Omega$
B) $13\ \Omega$
C) $4\ \Omega$
D) $3\ \Omega$
E) $2{,}4\ \Omega$
@ans D
@idea
Tarjeta **Reducción de redes: nudos y cortocircuitos**. El cable de abajo une $C$ con $B$: son el mismo nudo. Con las letras puestas, cada resistencia queda entre dos nudos conocidos y la red se reduce con **Resistencias en serie** y **Resistencias en paralelo**.
@pista
Como $C$ y $B$ son el mismo nudo, ¿entre qué letras queda cada resistencia?
@trad
**Esquema.** El cable de abajo hace $C \equiv B$. Las resistencias quedan: $4\ \Omega$ entre $A$ y $B$; $6\ \Omega$ entre $B$ y $D$; $3\ \Omega$ entre $D$ y $B$; $10\ \Omega$ entre $A$ y $D$.

**Entre $D$ y $B$:** las de $6\ \Omega$ y $3\ \Omega$ están en paralelo: $\dfrac{6 \cdot 3}{6 + 3} = 2\ \Omega$.

**Camino $A$–$D$–$B$:** $10 + 2 = 12\ \Omega$, en serie.

**Con la de $4\ \Omega$**, que también va de $A$ a $B$, en paralelo: $R_{eq} = \dfrac{4 \cdot 12}{4 + 12} = \dfrac{48}{16} = 3\ \Omega$.

**Respuesta: $3\ \Omega$ (D).** Sumar las cuatro da $23\ \Omega$ (A) y sumar solo las de la línea, $13\ \Omega$ (B).

@ejercicio
id: f2-corriente-e08
nivel: 3
@q
Entre $A$ y $B$ se aplica una diferencia de potencial de $18\ \text{V}$. Calcula la intensidad de corriente que circula por la resistencia de $4\ \Omega$.

@fig {"t":"geo","pts":{"_A0":[-0.8,0],"_A":[0,0],"_C":[2.5,1.8],"_B":[5,0],"_D":[2.5,-1.8],"_B0":[5.8,0]},"el":[["_A0","_A","w"],["_A","_C","R","6 Ω"],["_C","_B","R","3 Ω"],["_A","_D","R","4 Ω"],["_D","_B","R","2 Ω"],["_C","_D","R","7 Ω"],["_B","_B0","w"]],"dots":["_A0","_B0","_A","_B","_C","_D"],"txt":[{"at":[-1.15,0],"t":"A"},{"at":[6.15,0],"t":"B"},{"at":[2.5,2.25],"t":"C"},{"at":[2.5,-2.25],"t":"D"}],"w":280}
@opts
A) $5\ \text{A}$
B) $3\ \text{A}$
C) $2\ \text{A}$
D) $0$
E) $4{,}5\ \text{A}$
@ans B
@idea
Tarjeta **Puente de Wheatstone y simetría**: la de $7\ \Omega$ une los puntos intermedios de dos caminos de $A$ a $B$. Si el producto en cruz se cumple, se quita y quedan dos ramas en paralelo, cada una con los $18\ \text{V}$ completos.
@pista
Compara $6 \cdot 2$ con $3 \cdot 4$.
@trad
**Esquema.** Rama de arriba: $A$–$6\ \Omega$–$C$–$3\ \Omega$–$B$. Rama de abajo: $A$–$4\ \Omega$–$D$–$2\ \Omega$–$B$. Puente: $C$–$7\ \Omega$–$D$.

**Producto en cruz:** $6 \cdot 2 = 12$ y $3 \cdot 4 = 12$. El puente está equilibrado: por la de $7\ \Omega$ no pasa corriente.

**Rama de abajo:** sus dos resistencias quedan en serie, $4 + 2 = 6\ \Omega$, con los $18\ \text{V}$ entre sus extremos.

**Ley de Ohm:** $I = \dfrac{18\ \text{V}}{6\ \Omega} = 3\ \text{A}$, que es la corriente de la de $4\ \Omega$.

**Respuesta: $3\ \text{A}$ (B).** $5\ \text{A}$ (A) es la corriente total ($R_{eq} = 9 \parallel 6 = 3{,}6\ \Omega$), $2\ \text{A}$ (C) es la de la rama de arriba y $0$ (D) es la del puente.
@fast
Con el puente equilibrado, cada rama recibe los $18\ \text{V}$ completos: la rama de $4 + 2 = 6\ \Omega$ lleva $\frac{18}{6} = 3\ \text{A}$.
