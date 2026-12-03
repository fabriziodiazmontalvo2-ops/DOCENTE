@leccion f2-circuitos
titulo: Circuitos eléctricos y potencia eléctrica
resumen: Aprenderás a resolver circuitos con una o varias fuentes usando las leyes de Kirchhoff, a leer amperímetros y voltímetros, y a calcular la potencia, el calor y la energía que se paga en el recibo de luz.
prerrequisitos: f2-corriente, f2-potencial, al-sistemas

@examen
Las preguntas de la UNCP sobre circuitos siguen pocos modelos:

- **Una malla con varias fuentes:** se halla la corriente con $\sum \varepsilon = I\sum R$, mirando qué fuentes empujan a favor y cuáles en contra. Luego piden una potencia o un voltaje.
- **Una fuente y una red de resistencias:** se reduce la red, se halla la corriente total y después la corriente o la potencia de una resistencia ($P = I^2R = \frac{V^2}{R}$). Antes de reducir, ponle nombre a los nudos: a veces hay resistencias que no llevan corriente.
- **Problema al revés:** te dan la corriente de una resistencia y piden la fem de la fuente.
- **Fuentes en ramas distintas:** leyes de Kirchhoff (nudos y mallas); piden una corriente o la potencia que entrega una batería.
- **Potencia y energía:** $E = Pt = VIt$, consumo en kWh y su costo en soles, y comparaciones (con el mismo voltaje, si la corriente sube 20 %, la energía también).
- **Amperímetros y voltímetros ideales**, y circuitos con un interruptor que se abre o se cierra.

La regla de oro: **dibuja el sentido de la corriente y mira la placa larga de cada fuente** antes de escribir una sola ecuación.

@teoria Fuerza electromotriz y diferencia de potencial
Una **fuente** (pila, batería o generador) funciona como una bomba de cargas: les da energía para que recorran el circuito. Su **fuerza electromotriz** (fem) $\varepsilon$ es la energía que entrega a cada coulomb que la atraviesa:

$$\varepsilon = \frac{W}{q} \qquad 1\ \text{V} = 1\ \text{J/C}$$

En el dibujo de una fuente, la placa larga es el borne $+$.

> **Ejemplo:** una batería de $12\ \text{V}$ entrega $12\ \text{J}$ a cada coulomb; si por ella pasan $5\ \text{C}$, entrega $W = q\varepsilon = 60\ \text{J}$.

Para hallar la diferencia de potencial entre dos puntos, **recorre** un camino de uno al otro y suma los cambios:

| Al cruzar… | el potencial cambia en |
|---|---|
| una fuente del borne $-$ al $+$ | $+\varepsilon$ |
| una fuente del borne $+$ al $-$ | $-\varepsilon$ |
| una resistencia a favor de la corriente | $-IR$ |
| una resistencia en contra de la corriente | $+IR$ |

@fig {"t":"geo","pts":{"_A":[0,0],"_p":[2.2,0],"_q":[3.8,0],"_B":[6,0],"_i1":[0.5,0.75],"_i2":[1.7,0.75]},"el":[["_A","_p","R","3 Ω"],["_p","_q","bat","12 V"],["_q","_B","R","2 Ω"]],"seg":[["_i1","_i2","arrow"]],"dots":["_A","_B"],"txt":[{"at":[-0.4,0],"t":"A"},{"at":[6.4,0],"t":"B"},{"at":[1.1,1.15],"t":"I = 2 A"},{"at":[2.72,0.6],"t":"−"},{"at":[3.28,0.6],"t":"+"}],"w":320}

> **Ejemplo:** en la figura, la corriente de $2\ \text{A}$ va de $A$ a $B$. Partiendo de $A$: $V_B = V_A - 2(3) + 12 - 2(2) = V_A + 2$. Entonces $V_A - V_B = -2\ \text{V}$: el punto $B$ está $2\ \text{V}$ más arriba que $A$.

> **Ojo:** una fuente **real** tiene una resistencia interna $r$, y entre sus bornes hay $V = \varepsilon - Ir$. Con $\varepsilon = 12\ \text{V}$, $r = 0{,}5\ \Omega$ e $I = 4\ \text{A}$, el voltaje útil es $12 - 2 = 10\ \text{V}$. Si el problema no dice nada, la fuente es **ideal**: $V = \varepsilon$.

@teoria Circuito de una sola malla
Si el circuito es un solo lazo, sin nudos, por todos sus elementos pasa la **misma corriente** $I$. La **segunda ley de Kirchhoff** dice que, al dar la vuelta completa, lo que suben las fuentes es igual a lo que bajan las resistencias:

$$\sum \varepsilon = I\sum R \quad\Rightarrow\quad I = \frac{\sum \varepsilon_{\text{a favor}} - \sum \varepsilon_{\text{en contra}}}{\sum R}$$

Una fuente empuja la corriente **saliendo por su borne $+$**. Si la corriente supuesta sale por el $+$ de una fuente, esa fuente va **a favor**; si entra por su $+$, va **en contra**.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[4,2.4],"_d":[4,0],"_i1":[1.4,1.85],"_i2":[2.6,1.85]},"el":[["_a","_b","bat","9 V"],["_b","_c","R","2 Ω"],["_d","_c","bat","3 V"],["_d","_a","R","1 Ω"]],"seg":[["_i1","_i2","arrow"]],"txt":[{"at":[2,1.45],"t":"I"}],"w":260}

> **Ejemplo:** en la figura, la fuente de $9\ \text{V}$ empuja en sentido horario (su $+$ está arriba). En ese sentido la corriente baja por la derecha y entra por el $+$ de la fuente de $3\ \text{V}$: esa va en contra. Entonces $I = \dfrac{9 - 3}{2 + 1} = 2\ \text{A}$, en sentido horario.

> **Recuerda:** si supones el sentido equivocado, la corriente sale negativa. No pasa nada: el valor es el mismo y el sentido real es el contrario.

@teoria Primera ley de Kirchhoff: ley de nudos
Un **nudo** es un punto donde se unen tres o más cables. Como la carga no se acumula ni desaparece, en cada nudo **la corriente que entra es igual a la que sale**:

$$\sum I_{\text{entran}} = \sum I_{\text{salen}}$$

@fig {"t":"geo","pts":{"_N":[0,0],"_w":[-2.2,0],"_e":[2.2,0],"_n":[0,1.9],"_s":[0,-1.9],"_a1":[-1.8,0.35],"_a2":[-0.7,0.35],"_b1":[0.4,1.7],"_b2":[0.4,0.75],"_c1":[0.7,-0.35],"_c2":[1.8,-0.35],"_d1":[-0.4,-0.75],"_d2":[-0.4,-1.7]},"el":[["_w","_N","w"],["_N","_e","w"],["_n","_N","w"],["_N","_s","w"]],"seg":[["_a1","_a2","arrow"],["_b1","_b2","arrow"],["_c1","_c2","arrow"],["_d1","_d2","arrow"]],"dots":["_N"],"txt":[{"at":[-1.25,0.75],"t":"5 A"},{"at":[0.95,1.22],"t":"1 A"},{"at":[1.25,-0.75],"t":"2 A"},{"at":[-0.85,-1.22],"t":"x"},{"at":[0.5,0.28],"t":"N"}],"w":220}

> **Ejemplo:** al nudo $N$ de la figura entran $5\ \text{A}$ y $1\ \text{A}$, y salen $2\ \text{A}$ y $x$. Entonces $5 + 1 = 2 + x$, de donde $x = 4\ \text{A}$.

> **Recuerda:** en resistencias en paralelo, la ley de nudos es la que dice que la corriente total es la suma de las corrientes de las ramas.

@teoria Segunda ley de Kirchhoff: circuitos de dos mallas
Cuando hay fuentes en ramas distintas, el circuito no se reduce con serie y paralelo. Se resuelve con las dos leyes de Kirchhoff:

1. Ponle nombre a los nudos y asigna una corriente a cada rama, con un sentido cualquiera.
2. Escribe la **ley de nudos** en un nudo.
3. Escribe la **ley de mallas** en cada lazo, $\sum \varepsilon = \sum IR$, recorriéndolo en un sentido: una fuente suma si la cruzas de $-$ a $+$ y un producto $IR$ suma si cruzas la resistencia a favor de su corriente (en el caso contrario, restan).
4. Resuelve el sistema. Una corriente negativa solo indica que su sentido real es el contrario.

@fig {"t":"geo","pts":{"_q1":[0,0],"_y":[0,1.5],"_p1":[0,3],"_p2":[3,3],"_q2":[3,0],"_p3":[6,3],"_x":[6,1.5],"_q3":[6,0],"_u1":[0.55,1.9],"_u2":[0.55,2.7],"_v1":[2.45,2.1],"_v2":[2.45,0.9],"_w1":[5.45,1.9],"_w2":[5.45,2.7]},"el":[["_q1","_y","bat","14 V"],["_y","_p1","R","4 Ω"],["_q2","_p2","R","2 Ω"],["_q3","_x","bat","8 V"],["_x","_p3","R","2 Ω"],["_p1","_p2","w"],["_p2","_p3","w"],["_q1","_q2","w"],["_q2","_q3","w"]],"seg":[["_u1","_u2","arrow"],["_v1","_v2","arrow"],["_w1","_w2","arrow"]],"dots":["_p2","_q2"],"txt":[{"at":[0.95,2.3],"t":"I₁"},{"at":[2.05,1.5],"t":"I₂"},{"at":[5.05,2.3],"t":"I₃"},{"at":[3,3.4],"t":"P"},{"at":[3,-0.4],"t":"Q"}],"w":320}

> **Ejemplo:** en la figura, con $I_1$ e $I_3$ hacia arriba e $I_2$ hacia abajo. Nudo $P$: $I_2 = I_1 + I_3$. Malla izquierda: $14 = 4I_1 + 2I_2$. Malla derecha: $8 = 2I_3 + 2I_2$. Al reemplazar $I_2$ quedan $14 = 6I_1 + 2I_3$ y $8 = 2I_1 + 4I_3$; de la segunda, $I_1 = 4 - 2I_3$, y en la primera, $14 = 24 - 10I_3$. Así, $I_3 = 1\ \text{A}$, $I_1 = 2\ \text{A}$ e $I_2 = 3\ \text{A}$.

> **Truco (potencial del nudo):** si todas las ramas unen los mismos dos nudos $P$ y $Q$, toma $V_Q = 0$ y llama $V$ al potencial de $P$. Cada corriente se escribe con $V$ y la ley de nudos da **una sola ecuación**. En la figura: $\dfrac{14 - V}{4} + \dfrac{8 - V}{2} = \dfrac{V}{2}$, de donde $V = 6\ \text{V}$ e $I_2 = \dfrac{6}{2} = 3\ \text{A}$.

> **Ojo:** una fuente **ideal** conectada directamente entre dos nudos les impone su voltaje. Si una batería ideal de $9\ \text{V}$ está en paralelo con una resistencia de $3\ \Omega$, por esa resistencia pasan $\frac{9}{3} = 3\ \text{A}$, pase lo que pase en el resto del circuito.

@teoria Amperímetros y voltímetros
- El **amperímetro** mide la corriente que lo atraviesa: se conecta **en serie**. El ideal no tiene resistencia ($R_A = 0$): es como un cable.
- El **voltímetro** mide la diferencia de potencial entre dos puntos: se conecta **en paralelo**. El ideal tiene resistencia infinita: no deja pasar corriente, es como un tramo abierto.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_m":[2,2.4],"_c":[4,2.4],"_d":[4,0],"_e":[5.6,2.4],"_f":[5.6,0]},"el":[["_a","_b","bat","12 V"],["_b","_m","A"],["_m","_c","R","1 Ω"],["_c","_d","R","3 Ω"],["_c","_e","w"],["_e","_f","V"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d"],"w":280}

> **Ejemplo:** en la figura, el voltímetro no lleva corriente, así que las resistencias de $1\ \Omega$ y $3\ \Omega$ están en serie. El amperímetro marca $I = \frac{12}{1 + 3} = 3\ \text{A}$ y el voltímetro marca el voltaje de la de $3\ \Omega$: $V = 3 \cdot 3 = 9\ \text{V}$.

> **Ojo:** un amperímetro ideal conectado en paralelo con una resistencia la pone en **cortocircuito**. Un voltímetro ideal conectado en serie corta la corriente: en un lazo con una sola fuente, marca la fem.

**Interruptores.** Un interruptor abierto deja su rama sin corriente (bórrala); uno cerrado es un cable. Cada vez que cambia un interruptor, vuelve a dibujar el circuito y recalcula.

> **Recuerda:** un condensador ya cargado se comporta como un voltímetro ideal: por su rama no pasa corriente y su voltaje es la diferencia de potencial entre sus extremos ($Q = CV$).

@teoria Potencia eléctrica y efecto Joule
La **potencia** es la energía que se transforma en cada segundo. En un elemento con voltaje $V$ y corriente $I$:

$$P = VI \qquad \text{y en una resistencia:} \qquad P = I^2R = \frac{V^2}{R}$$

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.2],"_c":[3.2,2.2],"_d":[3.2,0],"_i1":[1,2.65],"_i2":[2.2,2.65]},"el":[["_a","_b","bat","220 V"],["_b","_c","w"],["_c","_d","R","44 Ω"],["_d","_a","w"]],"seg":[["_i1","_i2","arrow"]],"txt":[{"at":[1.6,3.05],"t":"I = 5 A"}],"w":240,"cap":"P = VI = 220 V × 5 A = 1 100 W"}

> **Ejemplo:** una plancha conectada a $220\ \text{V}$ que consume $5\ \text{A}$ tiene $P = 220 \cdot 5 = 1\,100\ \text{W}$ y resistencia $R = \frac{220}{5} = 44\ \Omega$. Con la otra fórmula: $P = I^2R = 25 \cdot 44 = 1\,100\ \text{W}$.

**Valores nominales.** Un aparato que dice «$4\,400\ \text{W}$ – $220\ \text{V}$» entrega esa potencia **solo** con $220\ \text{V}$. Su resistencia es $R = \frac{V^2}{P}$ y no cambia si cambia el voltaje.

> **Ejemplo:** una ducha eléctrica de $4\,400\ \text{W}$ – $220\ \text{V}$ tiene $R = \frac{220^2}{4\,400} = 11\ \Omega$. Conectada a $110\ \text{V}$, su potencia es $\frac{110^2}{11} = 1\,100\ \text{W}$: con la mitad del voltaje, la cuarta parte de la potencia.

**Efecto Joule.** La energía que disipa una resistencia se convierte en calor. En $t$ segundos:

$$Q = I^2Rt\ \ (\text{J}) \qquad Q = 0{,}24\,I^2Rt\ \ (\text{cal})$$

> **Ejemplo:** por una resistencia de $10\ \Omega$ pasan $2\ \text{A}$ durante $5\ \text{min}$: $Q = (2)^2(10)(300) = 12\,000\ \text{J}$, es decir, $0{,}24 \times 12\,000 = 2\,880\ \text{cal}$.

> **Ojo:** una fuente **entrega** la potencia $P = \varepsilon I$ cuando la corriente sale por su borne $+$. Si la corriente entra por su $+$, la fuente **recibe** esa potencia: se está cargando.

@teoria Energía eléctrica y consumo en kWh
La energía que consume un aparato es su potencia por el tiempo de uso:

$$E = Pt = VIt$$

En joules ($\text{W} \cdot \text{s}$) los números salen enormes; por eso la empresa eléctrica cobra en **kilovatios-hora**:

$$1\ \text{kWh} = 1\,000\ \text{W} \times 3\,600\ \text{s} = 3{,}6 \times 10^{6}\ \text{J}$$

> **Ejemplo:** un foco de $100\ \text{W}$ encendido $5\ \text{h}$ consume $E = (0{,}1\ \text{kW})(5\ \text{h}) = 0{,}5\ \text{kWh}$, que son $0{,}5 \times 3{,}6 \times 10^{6} = 1{,}8 \times 10^{6}\ \text{J}$.

Para el recibo de luz: potencia en kW, tiempo en horas, y el costo es la energía en kWh por el precio de cada kWh.

| Aparato | Potencia | Uso diario | Energía diaria |
|---|---|---|---|
| Foco | $100\ \text{W}$ | $5\ \text{h}$ | $0{,}5\ \text{kWh}$ |
| Televisor | $150\ \text{W}$ | $4\ \text{h}$ | $0{,}6\ \text{kWh}$ |
| Terma | $1\,500\ \text{W}$ | $1\ \text{h}$ | $1{,}5\ \text{kWh}$ |

> **Ejemplo:** la casa de la tabla consume $0{,}5 + 0{,}6 + 1{,}5 = 2{,}6\ \text{kWh}$ al día, es decir, $78\ \text{kWh}$ en 30 días. Si el kWh cuesta S/ 0,75, paga $78 \times 0{,}75 = 58{,}50$ soles.

> **Truco:** con el mismo voltaje y el mismo tiempo, $E = VIt$ es proporcional a la corriente: si la corriente sube 20 %, la energía también sube 20 %.

@formulas
- Fem: $\varepsilon = \dfrac{W}{q}$; fuente real: $V = \varepsilon - Ir$
- Recorrido: $+\varepsilon$ al cruzar una fuente de $-$ a $+$; $-IR$ al cruzar una resistencia a favor de la corriente
- Una malla: $I = \dfrac{\sum \varepsilon_{\text{a favor}} - \sum \varepsilon_{\text{en contra}}}{\sum R}$
- Nudos: $\sum I_{\text{entran}} = \sum I_{\text{salen}}$; mallas: $\sum \varepsilon = \sum IR$
- Amperímetro ideal: en serie, $R = 0$; voltímetro ideal: en paralelo, sin corriente
- Potencia: $P = VI = I^2R = \dfrac{V^2}{R}$; de una fuente: $P = \varepsilon I$
- Valores nominales: $R = \dfrac{V_{\text{nom}}^2}{P_{\text{nom}}}$ (la resistencia no cambia)
- Efecto Joule: $Q = I^2Rt$ en joules; $Q = 0{,}24\,I^2Rt$ en calorías
- Energía: $E = Pt$; $1\ \text{kWh} = 3{,}6 \times 10^{6}\ \text{J}$; costo = kWh × precio del kWh

@errores
- Sumar todas las fem sin mirar hacia dónde empuja cada una.
- Tomar la placa corta como borne positivo: el $+$ es la placa larga.
- Usar $P = \frac{V^2}{R}$ con el voltaje de la fuente en lugar del voltaje de esa resistencia.
- Creer que la potencia de un foco es proporcional al voltaje: es proporcional a $V^2$, porque su resistencia no cambia.
- Pensar que un voltímetro ideal lleva corriente, o conectar el amperímetro en paralelo.
- Confundir kW (potencia) con kWh (energía), o calcular el recibo con watts y segundos.
- Descartar una corriente que salió negativa: solo indica que su sentido es el contrario.

@ejemplo De la teoría al ejercicio: una malla con dos fuentes
@q
En el circuito de la figura, calcula la intensidad de corriente y la diferencia de potencial $V_A - V_C$.

@fig {"t":"geo","pts":{"_D":[0,0],"_A":[0,2.4],"_B":[4,2.4],"_C":[4,0]},"el":[["_D","_A","bat","20 V"],["_A","_B","R","3 Ω"],["_C","_B","bat","4 V"],["_C","_D","R","5 Ω"]],"dots":["_A","_C"],"txt":[{"at":[-0.35,2.8],"t":"A"},{"at":[4.35,-0.4],"t":"C"}],"w":260}
@idea
Se aplica **Circuito de una sola malla**: no hay nudos, así que una sola corriente recorre todo. Para la diferencia de potencial se usa el recorrido de **Fuerza electromotriz y diferencia de potencial**. Lo que hay que mirar primero es la placa larga de cada fuente.
@trad
**Esquema.** La fuente de $20\ \text{V}$ tiene el $+$ arriba: empuja en sentido horario. En ese sentido la corriente baja por la derecha y entra por el $+$ de la fuente de $4\ \text{V}$: esa va en contra.

**Segunda ley de Kirchhoff:** $I = \dfrac{20 - 4}{3 + 5} = \dfrac{16\ \text{V}}{8\ \Omega} = 2\ \text{A}$, en sentido horario.

**Recorrido de $A$ a $C$ por la derecha:** la de $3\ \Omega$ a favor de la corriente ($-2 \cdot 3 = -6\ \text{V}$) y la fuente de $4\ \text{V}$ del $+$ al $-$ ($-4\ \text{V}$). Entonces $V_C = V_A - 6 - 4 = V_A - 10$.

**Comprobación por la izquierda:** de $A$ se baja por la fuente de $20\ \text{V}$ del $+$ al $-$ ($-20\ \text{V}$) y se sigue por la de $5\ \Omega$ en contra de la corriente ($+2 \cdot 5 = +10\ \text{V}$): $V_C = V_A - 20 + 10 = V_A - 10$.

**Respuesta: $I = 2\ \text{A}$ y $V_A - V_C = 10\ \text{V}$.**

@ejemplo De la teoría al ejercicio: amperímetro y voltímetro en una red
@q
En el circuito, el amperímetro y el voltímetro son ideales. ¿Qué marca cada uno?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,3],"_v1":[0.45,3],"_v2":[2.15,3],"_c":[2.6,3],"_d":[2.6,0],"_e":[4.6,3],"_g":[4.6,1.5],"_f":[4.6,0],"_v3":[0.45,4.1],"_v4":[2.15,4.1]},"el":[["_a","_b","bat","36 V"],["_b","_c","R","2 Ω"],["_v1","_v3","w"],["_v3","_v4","V"],["_v4","_v2","w"],["_c","_d","R","6 Ω"],["_c","_e","w"],["_e","_g","R","12 Ω"],["_g","_f","A"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d","_v1","_v2"],"w":280}
@idea
Se aplica **Amperímetros y voltímetros**: el voltímetro ideal no lleva corriente y el amperímetro ideal es un cable, así que queda una red mixta que se resuelve con serie, paralelo y la ley de Ohm. Lo que decide cada lectura es **dónde** está conectado cada instrumento.
@trad
**Esquema.** Sin los instrumentos: la de $2\ \Omega$ en serie con el paralelo de $6\ \Omega$ y $12\ \Omega$. El amperímetro está en la rama de $12\ \Omega$; el voltímetro, entre los extremos de la de $2\ \Omega$.

**Resistencia equivalente:** $R_p = \dfrac{6 \cdot 12}{6 + 12} = 4\ \Omega$ y $R_{eq} = 2 + 4 = 6\ \Omega$.

**Corriente total (ley de Ohm):** $I = \dfrac{36\ \text{V}}{6\ \Omega} = 6\ \text{A}$.

**Voltímetro (en la de $2\ \Omega$):** $V = IR = (6\ \text{A})(2\ \Omega) = 12\ \text{V}$.

**Amperímetro (rama de $12\ \Omega$):** el paralelo tiene $36 - 12 = 24\ \text{V}$, así que $I_{12} = \dfrac{24\ \text{V}}{12\ \Omega} = 2\ \text{A}$. Por la de $6\ \Omega$ pasan $4\ \text{A}$, y $2 + 4 = 6$.

**Respuesta: el amperímetro marca $2\ \text{A}$ y el voltímetro, $12\ \text{V}$.**
@fast
Divisor de voltaje: la de $2\ \Omega$ y el paralelo de $4\ \Omega$ se reparten los $36\ \text{V}$ en razón $2 : 4$. Al voltímetro le tocan $\frac{2}{6}(36) = 12\ \text{V}$ y al paralelo $24\ \text{V}$, así que la rama de $12\ \Omega$ lleva $\frac{24}{12} = 2\ \text{A}$.

@ejemplo De la teoría al ejercicio: dos mallas con dos fuentes
@q
Calcula la intensidad de corriente que pasa por la resistencia de $4\ \Omega$.

@fig {"t":"geo","pts":{"_q1":[0,0],"_y":[0,1.5],"_p1":[0,3],"_p2":[3,3],"_q2":[3,0],"_p3":[6,3],"_x":[6,1.5],"_q3":[6,0]},"el":[["_q1","_y","bat","18 V"],["_y","_p1","R","1 Ω"],["_q2","_p2","R","4 Ω"],["_p3","_x","R","6 Ω"],["_x","_q3","bat","6 V"],["_p1","_p2","w"],["_p2","_p3","w"],["_q1","_q2","w"],["_q2","_q3","w"]],"dots":["_p2","_q2"],"txt":[{"at":[3,3.4],"t":"P"},{"at":[3,-0.4],"t":"Q"}],"w":300}
@idea
Se aplica **Segunda ley de Kirchhoff: circuitos de dos mallas**: hay fuentes en dos ramas distintas, así que no se puede reducir con serie y paralelo. Se plantean la ley de nudos y la ley de mallas; como las tres ramas unen los mismos nudos $P$ y $Q$, también sirve el truco del potencial del nudo.
@trad
**Esquema.** Corrientes: $I_1$ sube por la izquierda, $I_2$ baja por la de $4\ \Omega$ e $I_3$ baja por la derecha. La fuente de $18\ \text{V}$ tiene el $+$ arriba y la de $6\ \text{V}$, abajo: las dos empujan en sentido horario.

**Ley de nudos en $P$:** $I_1 = I_2 + I_3$.

**Malla izquierda** (sube por la fuente de $18\ \text{V}$ y baja por la de $4\ \Omega$): $18 = 1 \cdot I_1 + 4I_2$.

**Malla derecha** (baja por la derecha y sube por la de $4\ \Omega$): la fuente de $6\ \text{V}$ se cruza de $-$ a $+$ y la de $4\ \Omega$ en contra de $I_2$: $6 = 6I_3 - 4I_2$.

**Sistema:** de la malla derecha, $I_3 = 1 + \frac{2}{3}I_2$; con el nudo, $I_1 = 1 + \frac{5}{3}I_2$. En la malla izquierda: $18 = 1 + \frac{5}{3}I_2 + 4I_2 = 1 + \frac{17}{3}I_2$, de donde $I_2 = 3\ \text{A}$. Además, $I_3 = 3\ \text{A}$ e $I_1 = 6\ \text{A}$.

**Respuesta: $3\ \text{A}$.**
@fast
Potencial del nudo: toma $V_Q = 0$ y $V_P = V$. En la rama derecha, el $+$ de la fuente toca $Q$, así que su otro borne está a $-6\ \text{V}$. Las corrientes que salen de $P$ suman cero: $\dfrac{V - 18}{1} + \dfrac{V}{4} + \dfrac{V + 6}{6} = 0$. Por 12: $12V - 216 + 3V + 2V + 12 = 0$, así que $V = 12\ \text{V}$ e $I_2 = \dfrac{12}{4} = 3\ \text{A}$.

@ejercicio
id: f2-circuitos-e01
nivel: 1
diag: si
@q
Una terma eléctrica de $2\,000\ \text{W}$ funciona $1\ \text{h}$ $30\ \text{min}$ cada día. Si el kWh cuesta S/ 0,60, ¿cuánto se paga por su consumo en 30 días?
@opts
A) S/ 1,80
B) S/ 90
C) S/ 54
D) S/ 36
E) S/ 54 000
@ans C
@idea
Tarjeta **Energía eléctrica y consumo en kWh**: piden un costo, así que la energía va en kWh, con la potencia en kW y el tiempo en horas.
@pista
Pasa $2\,000\ \text{W}$ a kW y $1\ \text{h}$ $30\ \text{min}$ a horas.
@trad
**Esquema.** $P = 2\,000\ \text{W} = 2\ \text{kW}$; cada día, $t = 1{,}5\ \text{h}$; en total, 30 días.

**Energía diaria:** $E = Pt = (2\ \text{kW})(1{,}5\ \text{h}) = 3\ \text{kWh}$.

**Energía en 30 días:** $3 \times 30 = 90\ \text{kWh}$.

**Costo:** $90 \times 0{,}60 = 54$ soles.

**Respuesta: S/ 54 (C).** S/ 1,80 (A) es el costo de un solo día, S/ 90 (B) confunde los kWh con soles y S/ 54 000 (E) usa watts en lugar de kilowatts.
@fast
Por día: $2 \times 1{,}5 \times 0{,}60 = 1{,}80$ soles; en 30 días, $1{,}80 \times 30 = 54$ soles.

@ejercicio
id: f2-circuitos-e02
nivel: 1
@q
En el circuito, el amperímetro y el voltímetro son ideales. ¿Qué marcan?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_m":[2,2.4],"_c":[4,2.4],"_d":[4,0],"_e":[5.6,2.4],"_f":[5.6,0]},"el":[["_a","_b","bat","20 V"],["_b","_m","A"],["_m","_c","R","2 Ω"],["_c","_d","R","3 Ω"],["_c","_e","w"],["_e","_f","V"],["_f","_d","w"],["_d","_a","w"]],"dots":["_c","_d"],"w":280}
@opts
A) $4\ \text{A}$ y $12\ \text{V}$
B) $4\ \text{A}$ y $8\ \text{V}$
C) $4\ \text{A}$ y $20\ \text{V}$
D) $10\ \text{A}$ y $20\ \text{V}$
E) $\frac{20}{3}\ \text{A}$ y $20\ \text{V}$
@ans A
@idea
Tarjeta **Amperímetros y voltímetros**: el voltímetro ideal no lleva corriente, así que las dos resistencias quedan en serie. El amperímetro marca esa corriente y el voltímetro, el voltaje de la resistencia a la que está conectado.
@pista
¿Entre qué puntos está conectado el voltímetro?
@trad
**Esquema.** Por el voltímetro no pasa corriente: $2\ \Omega$ y $3\ \Omega$ están en serie, $R_{eq} = 5\ \Omega$. El amperímetro mide la corriente del lazo y el voltímetro, el voltaje de la de $3\ \Omega$.

**Ley de Ohm:** $I = \dfrac{20\ \text{V}}{5\ \Omega} = 4\ \text{A}$.

**Voltímetro:** $V = IR = (4\ \text{A})(3\ \Omega) = 12\ \text{V}$.

**Respuesta: $4\ \text{A}$ y $12\ \text{V}$ (A).** $8\ \text{V}$ (B) es el voltaje de la otra resistencia y $20\ \text{V}$ (C) es la fem de la fuente.
@fast
Divisor de voltaje: la de $3\ \Omega$ es $\frac{3}{5}$ de la resistencia total, así que el voltímetro marca $\frac{3}{5}(20) = 12\ \text{V}$.

@ejercicio
id: f2-circuitos-e03
nivel: 2
diag: si
@q
¿Qué intensidad de corriente circula por el circuito de la figura?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_c":[4,2.4],"_d":[4,0]},"el":[["_a","_b","bat","12 V"],["_b","_c","R","2 Ω"],["_c","_d","bat","6 V"],["_d","_a","R","4 Ω"]],"w":260}
@opts
A) $1\ \text{A}$
B) $9\ \text{A}$
C) $2\ \text{A}$
D) $3\ \text{A}$
E) $4{,}5\ \text{A}$
@ans D
@idea
Tarjeta **Circuito de una sola malla**: no hay nudos, así que hay una sola corriente. La clave es la polaridad: en la fuente de la derecha, la placa larga está abajo.
@pista
Supón la corriente en sentido horario y mira por qué borne sale de cada fuente.
@trad
**Esquema.** Sentido horario. La fuente de $12\ \text{V}$ ($+$ arriba) empuja hacia arriba: va a favor. En la derecha, la corriente baja y sale por la placa larga de la fuente de $6\ \text{V}$, que está abajo: también va a favor.

**Segunda ley de Kirchhoff:** $I = \dfrac{12 + 6}{2 + 4} = \dfrac{18\ \text{V}}{6\ \Omega} = 3\ \text{A}$.

**Respuesta: $3\ \text{A}$ (D).** Si restas las fem obtienes $1\ \text{A}$ (A), y con una sola fuente, $2\ \text{A}$ (C).

@ejercicio
id: f2-circuitos-e04
nivel: 2
@q
Un foco tiene las especificaciones «$100\ \text{W}$ – $220\ \text{V}$». Si se conecta a una fuente de $110\ \text{V}$, como en la figura, ¿qué potencia disipa? (Considera que su resistencia no cambia.)

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.2],"_c":[3.6,2.2],"_d":[3.6,0]},"el":[["_a","_b","bat","110 V"],["_b","_c","L","100 W – 220 V"],["_c","_d","w"],["_d","_a","w"]],"w":240}
@opts
A) $50\ \text{W}$
B) $25\ \text{W}$
C) $100\ \text{W}$
D) $200\ \text{W}$
E) $12{,}5\ \text{W}$
@ans B
@idea
Tarjeta **Potencia eléctrica y efecto Joule**, en la parte de valores nominales: «$100\ \text{W}$ – $220\ \text{V}$» sirve para hallar la resistencia del foco, que no cambia. Luego se usa $P = \frac{V^2}{R}$ con el nuevo voltaje.
@pista
Halla primero la resistencia del foco con sus valores nominales.
@trad
**Esquema.** Valores nominales: $P_0 = 100\ \text{W}$ con $V_0 = 220\ \text{V}$. Nuevo voltaje: $V = 110\ \text{V}$.

**Resistencia del foco:** $R = \dfrac{V_0^2}{P_0} = \dfrac{220^2}{100} = 484\ \Omega$.

**Nueva potencia:** $P = \dfrac{V^2}{R} = \dfrac{110^2}{484} = \dfrac{12\,100}{484} = 25\ \text{W}$.

**Respuesta: $25\ \text{W}$ (B).** Si crees que la potencia es proporcional al voltaje, sale $50\ \text{W}$ (A).
@fast
Con $R$ fija, $P$ es proporcional a $V^2$: el voltaje se reduce a la mitad y la potencia, a la cuarta parte: $\frac{100}{4} = 25\ \text{W}$.

@ejercicio
id: f2-circuitos-e05
nivel: 2
@q
En el circuito de la figura, ¿qué potencia disipa la resistencia de $12\ \Omega$?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.4],"_n1":[1,2.4],"_u1":[1,3.4],"_u2":[3.4,3.4],"_n2":[3.4,2.4],"_c":[4.4,2.4],"_d":[4.4,0]},"el":[["_a","_b","bat","32 V"],["_b","_n1","w"],["_n1","_u1","w"],["_u1","_u2","R","4 Ω"],["_u2","_n2","w"],["_n1","_n2","R"],["_n2","_c","w"],["_c","_d","R","1 Ω"],["_d","_a","w"]],"dots":["_n1","_n2"],"txt":[{"at":[2.2,1.95],"t":"12 Ω"}],"w":260}
@opts
A) $144\ \text{W}$
B) $64\ \text{W}$
C) $768\ \text{W}$
D) $85{,}3\ \text{W}$
E) $48\ \text{W}$
@ans E
@idea
Tarjeta **Potencia eléctrica y efecto Joule**: en una resistencia, $P = \frac{V^2}{R}$ con **su** voltaje. Antes se reduce la red: las de $4\ \Omega$ y $12\ \Omega$ unen los mismos dos nudos (paralelo) y ese bloque está en serie con la de $1\ \Omega$.
@pista
Las de $4\ \Omega$ y $12\ \Omega$ tienen el mismo voltaje. Hállalo.
@trad
**Esquema.** Paralelo: $R_p = \dfrac{4 \cdot 12}{4 + 12} = 3\ \Omega$. En serie con la de $1\ \Omega$: $R_{eq} = 4\ \Omega$.

**Corriente total:** $I = \dfrac{32\ \text{V}}{4\ \Omega} = 8\ \text{A}$.

**Voltaje del paralelo:** $V_p = (8\ \text{A})(3\ \Omega) = 24\ \text{V}$.

**Potencia en la de $12\ \Omega$:** $P = \dfrac{V_p^2}{R} = \dfrac{(24\ \text{V})^2}{12\ \Omega} = 48\ \text{W}$.

**Respuesta: $48\ \text{W}$ (E).** $144\ \text{W}$ (A) es la potencia de la de $4\ \Omega$; $768\ \text{W}$ (C) usa la corriente total con $12\ \Omega$; y $85{,}3\ \text{W}$ (D) usa los $32\ \text{V}$ de la fuente.
@fast
Divisor de voltaje: el paralelo ($3\ \Omega$) y la de $1\ \Omega$ se reparten los $32\ \text{V}$ en razón $3 : 1$. Al paralelo le tocan $24\ \text{V}$ y $P = \frac{24^2}{12} = 48\ \text{W}$.

@ejercicio
id: f2-circuitos-e06
nivel: 2
@q
En el circuito, la fuente y el amperímetro son ideales. ¿En cuánto aumenta la lectura del amperímetro al cerrar el interruptor $S$?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,2.6],"_c":[2.6,2.6],"_d":[2.6,0],"_e":[4.8,2.6],"_f":[4.8,0]},"el":[["_a","_b","bat","24 V"],["_b","_c","R","4 Ω"],["_c","_d","R","8 Ω"],["_c","_e","S","S"],["_e","_f","R","8 Ω"],["_f","_d","w"],["_d","_a","A"]],"dots":["_c","_d"],"w":280}
@opts
A) $3\ \text{A}$
B) $4\ \text{A}$
C) $1\ \text{A}$
D) $2\ \text{A}$
E) $1{,}5\ \text{A}$
@ans C
@idea
Tarjeta **Amperímetros y voltímetros**, con la regla de los interruptores: abierto, su rama no lleva corriente; cerrado, es un cable y la otra resistencia de $8\ \Omega$ queda en paralelo. El amperímetro está en serie con la fuente: marca la corriente total en los dos casos.
@pista
Calcula la lectura antes y después de cerrar $S$, y resta.
@trad
**S abierto.** La rama del interruptor no lleva corriente: $4\ \Omega$ y $8\ \Omega$ en serie, $R = 12\ \Omega$ e $I_1 = \dfrac{24\ \text{V}}{12\ \Omega} = 2\ \text{A}$.

**S cerrado.** Las dos de $8\ \Omega$ quedan en paralelo: $\frac{8}{2} = 4\ \Omega$. Con la de $4\ \Omega$: $R = 8\ \Omega$ e $I_2 = \dfrac{24\ \text{V}}{8\ \Omega} = 3\ \text{A}$.

**Aumento:** $I_2 - I_1 = 3 - 2 = 1\ \text{A}$.

**Respuesta: $1\ \text{A}$ (C).** $3\ \text{A}$ (A) es la nueva lectura, no el aumento; $4\ \text{A}$ (B) sale si crees que $S$ pone en cortocircuito a la de $8\ \Omega$.

@ejercicio
id: f2-circuitos-e07
nivel: 3
@q
En el circuito, por la resistencia de $3\ \Omega$ circula una corriente de $2\ \text{A}$. ¿Cuál es la fem $\varepsilon$ de la fuente ideal?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,3],"_c":[2.6,3],"_d":[2.6,0],"_e":[4.6,3],"_m":[4.6,1.5],"_f":[4.6,0]},"el":[["_a","_b","bat","ε"],["_b","_c","R","1 Ω"],["_c","_d","R","3 Ω"],["_c","_e","w"],["_e","_m","R","2 Ω"],["_m","_f","R","4 Ω"],["_f","_d","w"],["_d","_a","R","2 Ω"]],"dots":["_c","_d"],"w":280}
@opts
A) $15\ \text{V}$
B) $12\ \text{V}$
C) $6\ \text{V}$
D) $10\ \text{V}$
E) $18\ \text{V}$
@ans A
@idea
Tarjetas **Primera ley de Kirchhoff: ley de nudos** y **Circuito de una sola malla**, recorriendo el circuito al revés: del dato de una rama se pasa al voltaje del paralelo, luego a la otra rama, a la corriente total y, al final, a la fem.
@pista
Las dos ramas verticales tienen el mismo voltaje. ¿Cuánto vale, con el dato de la de $3\ \Omega$?
@trad
**Esquema.** La rama de $3\ \Omega$ y la de $2 + 4 = 6\ \Omega$ unen los mismos nudos (paralelo). Ese bloque está en serie con la de $1\ \Omega$ (arriba) y la de $2\ \Omega$ (abajo).

**Voltaje del paralelo:** $V_p = (2\ \text{A})(3\ \Omega) = 6\ \text{V}$.

**Otra rama:** $I_b = \dfrac{6\ \text{V}}{6\ \Omega} = 1\ \text{A}$.

**Ley de nudos:** la corriente total es $I = 2 + 1 = 3\ \text{A}$, la misma que pasa por la fuente y por las resistencias de afuera.

**Ley de mallas:** $\varepsilon = I(1) + V_p + I(2) = 3 + 6 + 6 = 15\ \text{V}$.

**Respuesta: $15\ \text{V}$ (A).** Si tomas los $2\ \text{A}$ como corriente total, obtienes $12\ \text{V}$ (B).
@fast
El paralelo de $3\ \Omega$ y $6\ \Omega$ es $2\ \Omega$, así que $R_{eq} = 1 + 2 + 2 = 5\ \Omega$. Con $I = 2 + 1 = 3\ \text{A}$: $\varepsilon = IR_{eq} = 3 \times 5 = 15\ \text{V}$.

@ejercicio
id: f2-circuitos-e08
nivel: 3
@q
En el circuito, ¿qué marca el voltímetro ideal conectado entre los puntos $C$ y $D$?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0,3],"_t1":[2.4,3],"_t2":[5,3],"_C":[2.4,1.5],"_D":[5,1.5],"_g1":[2.4,0],"_g2":[5,0]},"el":[["_a","_b","bat","24 V"],["_b","_t1","w"],["_t1","_t2","w"],["_t1","_C","R","2 Ω"],["_C","_g1","R","4 Ω"],["_t2","_D","R","3 Ω"],["_D","_g2","R","3 Ω"],["_g2","_g1","w"],["_g1","_a","w"],["_C","_D","V"]],"dots":["_C","_D"],"txt":[{"at":[2.05,1.5],"t":"C"},{"at":[5.4,1.5],"t":"D"}],"w":280}
@opts
A) $0\ \text{V}$
B) $8\ \text{V}$
C) $12\ \text{V}$
D) $4\ \text{V}$
E) $28\ \text{V}$
@ans D
@idea
Tarjetas **Amperímetros y voltímetros** (el voltímetro ideal no lleva corriente, así que no altera las ramas) y **Fuerza electromotriz y diferencia de potencial** (se halla el potencial de $C$ y el de $D$ recorriendo cada rama).
@pista
Toma $0\ \text{V}$ en el cable de abajo y halla el potencial de $C$ y el de $D$.
@trad
**Esquema.** Como el voltímetro no lleva corriente, cada rama recibe los $24\ \text{V}$ de la fuente. Toma $V = 0$ en el cable de abajo; el de arriba está a $24\ \text{V}$.

**Rama de $C$:** $I_1 = \dfrac{24\ \text{V}}{(2 + 4)\ \Omega} = 4\ \text{A}$. Bajando por la de $2\ \Omega$: $V_C = 24 - 4(2) = 16\ \text{V}$.

**Rama de $D$:** $I_2 = \dfrac{24\ \text{V}}{(3 + 3)\ \Omega} = 4\ \text{A}$. Bajando por la primera de $3\ \Omega$: $V_D = 24 - 4(3) = 12\ \text{V}$.

**Lectura:** $V_C - V_D = 16 - 12 = 4\ \text{V}$.

**Respuesta: $4\ \text{V}$ (D).** $0\ \text{V}$ (A) supone un puente equilibrado, pero $2 \cdot 3 \neq 4 \cdot 3$; $8\ \text{V}$ (B) es el voltaje de la de $2\ \Omega$.
@fast
Divisor de voltaje en cada rama: $C$ está a $\frac{4}{6}$ de $24$, es decir, a $16\ \text{V}$, y $D$ a la mitad, $12\ \text{V}$. Diferencia: $4\ \text{V}$.
