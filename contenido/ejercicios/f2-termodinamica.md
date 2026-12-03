@ejercicio
id: f2-termodinamica-r01
tema: f2-termodinamica
nivel: 3
@q
Un balón $A$ de $2\ \text{L}$ contiene un gas a $4\ \text{atm}$ y un balón $B$ de $3\ \text{L}$ contiene el mismo gas a $1\ \text{atm}$; ambos están a $27\ {}^\circ\text{C}$. Se abre la llave que los une y se espera hasta que el gas vuelva a $27\ {}^\circ\text{C}$. ¿Cuál es la presión final? (Desprecia el volumen del tubo.)

@fig {"t":"geo","pts":{"_a1":[0,0],"_a2":[2,0],"_a3":[2,2],"_a4":[0,2],"_b1":[3,0],"_b2":[6,0],"_b3":[6,2],"_b4":[3,2],"_t1":[2,1],"_t2":[3,1],"_v":[2.5,1]},"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"seg":[["_a1","_a2"],["_a2","_a3"],["_a3","_a4"],["_a4","_a1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"],["_t1","_t2","bold"]],"circ":[{"c":"_v","r":0.16,"fill":true}],"txt":[{"at":[1,1.3],"t":"A: 2 L"},{"at":[1,0.7],"t":"4 atm"},{"at":[4.5,1.3],"t":"B: 3 L"},{"at":[4.5,0.7],"t":"1 atm"},{"at":[2.5,1.5],"t":"llave"}],"w":300}
@opts
A) $2{,}5\ \text{atm}$
B) $2{,}8\ \text{atm}$
C) $5\ \text{atm}$
D) $2{,}2\ \text{atm}$
E) $1{,}6\ \text{atm}$
@ans D
@idea
Tarjeta **El gas ideal y su ecuación de estado**: al abrir la llave no se crea ni se pierde gas, así que el número total de moles se conserva, $n_A + n_B = n_f$, y cada $n$ es $\dfrac{PV}{RT}$. El dato «vuelve a $27\ {}^\circ\text{C}$» dice que $RT$ es el mismo en todos los estados y se cancela.
@pista
Con la misma temperatura, la cantidad de gas es proporcional a $PV$. Al final el gas ocupa $2 + 3 = 5\ \text{L}$.
@trad
Esquema: antes, $A$: $4\ \text{atm}$ en $2\ \text{L}$; $B$: $1\ \text{atm}$ en $3\ \text{L}$. Después, todo el gas ocupa $5\ \text{L}$ a la presión $P_f$. Temperatura igual en todos los estados.

Ley: $n_A + n_B = n_f \Rightarrow \dfrac{P_AV_A}{RT} + \dfrac{P_BV_B}{RT} = \dfrac{P_f(V_A + V_B)}{RT}$.

Reemplaza: $4\ \text{atm} \times 2\ \text{L} + 1\ \text{atm} \times 3\ \text{L} = P_f \times 5\ \text{L} \Rightarrow 11 = 5\,P_f \Rightarrow P_f = 2{,}2\ \text{atm}$.

**Respuesta: $2{,}2\ \text{atm}$ (D).** La A es el promedio simple de las presiones; la B cruza los volúmenes ($4 \times 3 + 1 \times 2$); la C suma las presiones; la E olvida el gas que ya había en $B$.
@fast
A temperatura constante, $PV$ mide la cantidad de gas: $8 + 3 = 11\ \text{atm}\cdot\text{L}$ repartidos en $5\ \text{L}$ dan $2{,}2\ \text{atm}$. Es un promedio de presiones ponderado por los volúmenes.

@ejercicio
id: f2-termodinamica-r02
tema: f2-termodinamica
nivel: 5
@q
Un gas ideal monoatómico pasa del estado $A$ al $B$ a presión constante y luego del $B$ al $C$ a volumen constante, como muestra la gráfica. ¿Cuánto calor neto recibió el gas en todo el proceso $A \to B \to C$?

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[4,0],"_y":[0,4.8],"A":[1,4],"B":[3,4],"C":[3,1],"_a0":[1,0],"_b0":[3,0],"_ya":[0,4],"_yc":[0,1]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["B","C","arrow"],["_ya","A","dash"],["_a0","A","dash"],["_b0","C","dash"],["_yc","C","dash"]],"txt":[{"at":[1,-0.3],"t":"0,1"},{"at":[3,-0.3],"t":"0,3"},{"at":[-0.3,4],"t":"4"},{"at":[-0.3,1],"t":"1"},{"at":[3.9,0.3],"t":"V (m³)"},{"at":[0.95,4.85],"t":"P (10⁵ Pa)"}],"w":240}
@opts
A) $80\ \text{kJ}$
B) $200\ \text{kJ}$
C) $65\ \text{kJ}$
D) $95\ \text{kJ}$
E) $15\ \text{kJ}$
@ans C
@idea
Se aplica **La primera ley en cada proceso** a un camino de dos tramos: el trabajo es el área bajo $A \to B$ (en $B \to C$ es cero) y, por **Energía interna y primera ley**, $\Delta U$ depende solo de los estados inicial y final: $\Delta U_{AC} = \tfrac{3}{2}(P_CV_C - P_AV_A)$. El dato «monoatómico» permite usar el $\tfrac{3}{2}$.
@pista
Calcula $W_{AB}$, luego $P_AV_A$ y $P_CV_C$. Fíjate en que $C$ está «más frío» que $A$.
@trad
Esquema: $A$ ($0{,}1\ \text{m}^3$; $4 \times 10^5\ \text{Pa}$) $\to$ $B$ ($0{,}3\ \text{m}^3$; $4 \times 10^5\ \text{Pa}$), expansión isobárica; $B \to C$ ($0{,}3\ \text{m}^3$; $1 \times 10^5\ \text{Pa}$), enfriamiento isocórico.

Trabajo: $W_{AB} = 4 \times 10^5\ \text{Pa} \times 0{,}2\ \text{m}^3 = 80\ \text{kJ}$ y $W_{BC} = 0$, así que $W = 80\ \text{kJ}$.

Energía interna: $P_AV_A = 40\ \text{kJ}$ y $P_CV_C = 30\ \text{kJ}$, así que $\Delta U = \tfrac{3}{2}(30 - 40) = -15\ \text{kJ}$.

Primera ley: $Q = \Delta U + W = -15 + 80 = 65\ \text{kJ}$.

Comprueba por tramos: $Q_{AB} = \tfrac{5}{2}(80) = 200\ \text{kJ}$ y $Q_{BC} = \Delta U_{BC} = \tfrac{3}{2}(30 - 120) = -135\ \text{kJ}$; en total, $200 - 135 = 65\ \text{kJ}$.

**Respuesta: $65\ \text{kJ}$ (C).** La A supone $\Delta U = 0$; la B es solo el calor del tramo $A \to B$; la D suma $15$ en vez de restarlo; la E confunde el calor con la variación de energía interna.
@fast
$Q = W + \Delta U$ con $\Delta U$ de $A$ a $C$ directo: $80 + 1{,}5(30 - 40) = 80 - 15 = 65\ \text{kJ}$. No hace falta calcular cada tramo.

@ejercicio
id: f2-termodinamica-r03
tema: f2-termodinamica
nivel: 6
@q
Un gas ideal monoatómico recorre en sentido horario el ciclo rectangular de la gráfica: $A$ ($0{,}1\ \text{m}^3$; $1 \times 10^5\ \text{Pa}$) $\to$ $B$ ($0{,}1\ \text{m}^3$; $3 \times 10^5\ \text{Pa}$) $\to$ $C$ ($0{,}3\ \text{m}^3$; $3 \times 10^5\ \text{Pa}$) $\to$ $D$ ($0{,}3\ \text{m}^3$; $1 \times 10^5\ \text{Pa}$) $\to$ $A$. La eficiencia de este ciclo, ¿qué porcentaje es de la eficiencia de una máquina de Carnot que trabajara entre la temperatura máxima y la mínima del ciclo?

@fig {"t":"geo","labpos":{"A":"SW"},"pts":{"_o":[0,0],"_x":[4,0],"_y":[0,3.8],"A":[1,1],"B":[1,3],"C":[3,3],"D":[3,1],"_a0":[1,0],"_d0":[3,0],"_ya":[0,1],"_yb":[0,3]},"fill":[["A","B","C","D"]],"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["B","C","arrow"],["C","D","arrow"],["D","A","arrow"],["_a0","A","dash"],["_d0","D","dash"],["_ya","A","dash"],["_yb","B","dash"]],"txt":[{"at":[1,-0.3],"t":"0,1"},{"at":[3,-0.3],"t":"0,3"},{"at":[-0.3,1],"t":"1"},{"at":[-0.3,3],"t":"3"},{"at":[3.9,0.3],"t":"V (m³)"},{"at":[0.95,3.85],"t":"P (10⁵ Pa)"}],"w":240}
@opts
A) $25\,\%$
B) $22{,}2\,\%$
C) $88{,}9\,\%$
D) $33{,}3\,\%$
E) $30\,\%$
@ans A
@idea
Se juntan dos ideas: la eficiencia de un ciclo real, $\eta = \dfrac{W_{\text{neto}}}{Q_{\text{absorbido}}}$, con el trabajo como área encerrada (**Ciclos termodinámicos**) y el calor de cada tramo (**La primera ley en cada proceso**); y la de Carnot (**Máquinas térmicas, segunda ley y Carnot**), cuyas temperaturas extremas se leen en la gráfica porque $T \propto PV$.
@pista
El gas absorbe calor solo en $A \to B$ (se calienta a volumen constante) y en $B \to C$ (se expande a presión constante). Para Carnot, compara el producto $PV$ en el vértice más caliente y en el más frío.
@trad
Esquema: productos $PV$ en kJ: $A$: $10$; $B$: $30$; $C$: $90$; $D$: $30$. Como $T \propto PV$, la temperatura mínima está en $A$ y la máxima en $C$, con $\dfrac{T_C}{T_A} = 9$.

Trabajo neto (área del rectángulo): $W = 0{,}2\ \text{m}^3 \times 2 \times 10^5\ \text{Pa} = 40\ \text{kJ}$.

Calor absorbido: $Q_{AB} = \tfrac{3}{2}V\,\Delta P = 1{,}5 \times 0{,}1 \times 2 \times 10^5 = 30\ \text{kJ}$ y $Q_{BC} = \tfrac{5}{2}P\,\Delta V = 2{,}5 \times 3 \times 10^5 \times 0{,}2 = 150\ \text{kJ}$. Total: $Q_A = 180\ \text{kJ}$. (En $C \to D$ y $D \to A$ el gas cede calor.)

Eficiencias: $\eta = \dfrac{40}{180} = \dfrac{2}{9} \approx 22{,}2\,\%$ y $\eta_{\text{Carnot}} = 1 - \dfrac{T_A}{T_C} = 1 - \dfrac{1}{9} = \dfrac{8}{9} \approx 88{,}9\,\%$.

Razón: $\dfrac{2/9}{8/9} = \dfrac{1}{4} = 25\,\%$.

**Respuesta: $25\,\%$ (A).** La B es la eficiencia del ciclo y la C la de Carnot, no su razón. La D toma $\frac{T_{\text{máx}}}{T_{\text{mín}}} = 3$ mirando solo las presiones. La E usa como calor absorbido solo los $150\ \text{kJ}$ del tramo isobárico.
@fast
$\eta = \dfrac{40}{30 + 150} = \dfrac{2}{9}$ y, con $\frac{T_{\text{máx}}}{T_{\text{mín}}} = \frac{90}{10} = 9$, $\eta_{\text{Carnot}} = \dfrac{8}{9}$. La razón es $\dfrac{2}{8} = 25\,\%$: los novenos se cancelan.

@ejercicio
id: f2-termodinamica-r04
tema: f2-termodinamica
nivel: 6
@q
Un cilindro vertical está cerrado por un émbolo de $20\ \text{kg}$ y $0{,}01\ \text{m}^2$ de área, que se desliza sin rozamiento y encierra un gas ideal monoatómico. Sobre el émbolo actúa la presión atmosférica, $10^5\ \text{Pa}$. Se calienta lentamente el gas y el émbolo sube $10\ \text{cm}$. ¿Cuánto calor recibió el gas? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"_c":[3,5],"_d":[0,5],"_g1":[0,0],"_g2":[3,0],"_g3":[3,2.8],"_g4":[0,2.8],"_e1":[0,2.8],"_e2":[3,2.8],"_e3":[3,3.3],"_e4":[0,3.3],"_n1":[0,3.8],"_n2":[3,3.8],"_n3":[3,4.3],"_n4":[0,4.3],"_m1":[3.5,2.8],"_m2":[3.5,3.8]},"fill":[["_g1","_g2","_g3","_g4"]],"shade":[["_e1","_e2","_e3","_e4"]],"seg":[["_a","_d"],["_a","_b"],["_b","_c"],["_n1","_n2","dash"],["_n2","_n3","dash"],["_n3","_n4","dash"],["_n4","_n1","dash"],["_m1","_m2","dash"]],"len":[["_m1","_m2","10 cm"]],"txt":[{"at":[1.5,1.4],"t":"gas"},{"at":[-1.3,3.05],"t":"émbolo, 20 kg"},{"at":[1.5,5.4],"t":"aire a 10⁵ Pa"}],"w":220,"cap":"La línea punteada marca la posición final del émbolo"}
@opts
A) $250\ \text{J}$
B) $300\ \text{J}$
C) $120\ \text{J}$
D) $180\ \text{J}$
E) $50\ \text{J}$
@ans B
@idea
Se combina el equilibrio del émbolo (fuerzas y presión, de estática y de hidrostática) con **La primera ley en cada proceso**. El dato «se calienta lentamente» dice que el émbolo está siempre en equilibrio: la presión del gas no cambia y el proceso es **isobárico**, con $Q = \tfrac{5}{2}P\,\Delta V$ por ser monoatómico.
@pista
La presión del gas no es $10^5\ \text{Pa}$: además del aire, el gas sostiene el peso del émbolo. Haz su DCL.
@trad
DCL del émbolo: hacia abajo, su peso $mg = 200\ \text{N}$ y la fuerza del aire $P_0A = 10^5 \times 0{,}01 = 1\,000\ \text{N}$; hacia arriba, la fuerza del gas $PA$.

Equilibrio: $PA = P_0A + mg \Rightarrow P = 10^5\ \text{Pa} + \dfrac{200\ \text{N}}{0{,}01\ \text{m}^2} = 1{,}2 \times 10^5\ \text{Pa}$, constante durante el calentamiento lento.

Trabajo: $\Delta V = A\,\Delta h = 0{,}01\ \text{m}^2 \times 0{,}1\ \text{m} = 10^{-3}\ \text{m}^3$, así que $W = P\,\Delta V = 1{,}2 \times 10^5 \times 10^{-3} = 120\ \text{J}$.

Calor (monoatómico, isobárico): $Q = \tfrac{5}{2}P\,\Delta V = 2{,}5 \times 120 = 300\ \text{J}$; de ellos, $\Delta U = 180\ \text{J}$.

**Respuesta: $300\ \text{J}$ (B).** La A olvida el peso del émbolo ($P = 10^5\ \text{Pa}$); la C es solo el trabajo y la D solo $\Delta U$; la E usa solo la presión que aporta el peso del émbolo.
@fast
$P = 10^5 + \dfrac{200}{0{,}01} = 1{,}2 \times 10^5\ \text{Pa}$; $W = P\,A\,\Delta h = 120\ \text{J}$; en un monoatómico isobárico $Q = 2{,}5\,W = 300\ \text{J}$.
