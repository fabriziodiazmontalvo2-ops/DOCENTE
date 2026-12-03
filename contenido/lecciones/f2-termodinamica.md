@leccion f2-termodinamica
titulo: Gases ideales y termodinámica
resumen: Aprenderás a usar la ecuación de los gases ideales, a calcular el trabajo de un gas en el diagrama P–V, a aplicar la primera ley en cada proceso y a analizar máquinas térmicas, temas que la UNCP pregunta casi siempre con una gráfica.
prerrequisitos: f2-calor, f2-hidrostatica, f1-trabajo

@examen
La termodinámica salió en varios exámenes de la UNCP entre 2018 y 2026, casi siempre con una **gráfica P–V** o como **proposiciones V/F**. Los modelos que se repiten son:

- **Gráfica P–V.** El trabajo como área bajo la curva, la temperatura de un estado con $\frac{PV}{T}$ constante y el calor en un proceso. En gases monoatómicos: $Q = \frac{5}{2}P\,\Delta V$ a presión constante, o hallar la presión a partir de $\Delta U$.
- **Ecuación de estado con cambios.** Parte del gas se escapa de un tanque y además se enfría; un émbolo o una tapa que se desplaza cuando cambia la presión a temperatura constante.
- **Proposiciones V/F.** Primera ley y sus signos; ciclos ($\Delta U = 0$ y el signo del trabajo según el sentido); isotérmico ($\Delta U = 0$); adiabático ($Q = 0$); $\gamma = \frac{C_p}{C_v} = \frac{5}{3}$ en los gases monoatómicos.
- **Máquinas térmicas y Carnot.** Eficiencia, calor desechado y trabajo, con las temperaturas en kelvin.

Antes de reemplazar, pon toda temperatura en **kelvin** y fíjate en el **sentido** del proceso en la gráfica: de él dependen los signos de $W$ y de $Q$.

@teoria El gas ideal y su ecuación de estado
Un **gas ideal** es un modelo: moléculas muy pequeñas que no se atraen y solo chocan. Los gases reales a presión baja se comportan casi así. Su estado se describe con la presión $P$, el volumen $V$, la temperatura absoluta $T$ y la cantidad de moles $n$:

$$PV = nRT$$

$R = 8{,}31\ \text{J/mol}\cdot\text{K}$ si usas pascales y metros cúbicos, o $R = 0{,}082\ \text{atm}\cdot\text{L/mol}\cdot\text{K}$ si usas atmósferas y litros. Además, $1\ \text{atm} \approx 1{,}01 \times 10^5\ \text{Pa} \approx 10^5\ \text{Pa}$ y $1\ \text{m}^3 = 1\,000\ \text{L}$.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"_c":[3,4],"_d":[0,4],"_g1":[0,0],"_g2":[3,0],"_g3":[3,2.6],"_g4":[0,2.6],"_e1":[0,2.6],"_e2":[3,2.6],"_e3":[3,3.0],"_e4":[0,3.0],"_r1":[1.5,3.0],"_r2":[1.5,4.4]},"fill":[["_g1","_g2","_g3","_g4"]],"shade":[["_e1","_e2","_e3","_e4"]],"seg":[["_a","_d"],["_a","_b"],["_b","_c"],["_r1","_r2","bold"]],"txt":[{"at":[1.5,1.6],"t":"gas ideal"},{"at":[1.5,0.9],"t":"P, V, T, n"},{"at":[4.0,2.8],"t":"émbolo"}],"w":220,"cap":"Gas encerrado en un cilindro con émbolo móvil"}

> **Ejemplo:** $2\ \text{mol}$ de gas a $300\ \text{K}$ en $0{,}05\ \text{m}^3$: $P = \dfrac{nRT}{V} = \dfrac{2 \times 8{,}31 \times 300}{0{,}05} = 99\,720\ \text{Pa} \approx 1\ \text{atm}$.

Si la cantidad de gas no cambia, $\dfrac{PV}{T}$ se mantiene: es la **ley general de los gases**.

$$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$$

> **Ejemplo:** un gas a $3\ \text{atm}$ ocupa $8\ \text{L}$ a $27\ {}^\circ\text{C}$ ($300\ \text{K}$). A $2\ \text{atm}$ y $77\ {}^\circ\text{C}$ ($350\ \text{K}$): $V_2 = \dfrac{3 \times 8 \times 350}{300 \times 2} = 14\ \text{L}$.

Si se escapa o se agrega gas, compara también la cantidad: $\dfrac{P_1 V_1}{n_1 T_1} = \dfrac{P_2 V_2}{n_2 T_2}$ (con masas en vez de moles da lo mismo).

> **Ejemplo:** un tanque rígido tiene gas a $6\ \text{atm}$ y $300\ \text{K}$. Se escapa la mitad del gas y lo que queda se calienta a $400\ \text{K}$: $P_2 = 6 \times \dfrac{1}{2} \times \dfrac{400}{300} = 4\ \text{atm}$.

> **Ojo:** en todas estas fórmulas la temperatura va en **kelvin**. Con grados Celsius la proporción sale mal (y a $0\ {}^\circ\text{C}$ dividirías entre cero).

@teoria Procesos: isobárico, isocórico, isotérmico y adiabático
Un **proceso** es el camino que sigue el gas de un estado a otro. Los cuatro básicos:

| Proceso | Qué se mantiene | Ley | En el diagrama P–V |
|---|---|---|---|
| Isobárico | La presión | $\dfrac{V}{T}$ constante (Charles) | Recta horizontal |
| Isocórico o isométrico | El volumen | $\dfrac{P}{T}$ constante (Gay-Lussac) | Recta vertical |
| Isotérmico | La temperatura | $PV$ constante (Boyle) | Hipérbola |
| Adiabático | No entra ni sale calor: $Q = 0$ | $PV^{\gamma}$ constante | Curva más empinada que la isoterma |

En un gas monoatómico, $\gamma = \dfrac{5}{3}$.

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[6.3,0],"_y":[0,5.2],"A":[2,3],"_b":[5,3],"_c":[2,4.5]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","_b","arrow"],["A","_c","arrow"]],"fn":[{"f":"6/x","dom":[2,5.6]},{"f":"3*Math.pow(2/x,5/3)","dom":[2,5.4]}],"txt":[{"at":[6.2,-0.35],"t":"V"},{"at":[-0.3,5.1],"t":"P"},{"at":[3.6,3.3],"t":"isobárico"},{"at":[1.1,3.9],"t":"isocórico"},{"at":[4.9,1.6],"t":"isotérmico"},{"at":[3.0,0.95],"t":"adiabático"}],"w":300,"cap":"Cuatro procesos que salen del mismo estado A"}

> **Ejemplo:** a temperatura constante, $10\ \text{L}$ de gas a $1\ \text{atm}$ se comprimen hasta $5\ \text{L}$: $P_2 = \dfrac{1 \times 10}{5} = 2\ \text{atm}$. A presión constante, si $6\ \text{L}$ pasan de $300\ \text{K}$ a $450\ \text{K}$: $V_2 = 6 \times \dfrac{450}{300} = 9\ \text{L}$.

> **Recuerda:** como $PV = nRT$, en un diagrama P–V la temperatura es proporcional al producto $PV$: el estado con mayor $PV$ es el más caliente.

@teoria Trabajo de un gas: área bajo la curva P–V
Cuando el gas se **expande**, empuja el émbolo y hace trabajo **positivo**; cuando lo **comprimen**, su trabajo es **negativo**; si el volumen no cambia, $W = 0$.

A presión constante:

$$W = P\,\Delta V = P\,(V_f - V_i)$$

En general, el trabajo es el **área bajo la curva** del diagrama P–V, entre el volumen inicial y el final.

> **Ejemplo:** un gas a $2 \times 10^5\ \text{Pa}$ constante pasa de $0{,}01\ \text{m}^3$ a $0{,}03\ \text{m}^3$: $W = 2 \times 10^5\ \text{Pa} \times 0{,}02\ \text{m}^3 = 4\,000\ \text{J}$.

@fig {"t":"geo","labpos":{"A":"SE"},"pts":{"_o":[0,0],"_x":[4,0],"_y":[0,3.7],"A":[1,1],"B":[3,3],"_a0":[1,0],"_b0":[3,0],"_ya":[0,1],"_yb":[0,3]},"shade":[["_a0","_b0","B","A"]],"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["_a0","A","dash"],["_b0","B","dash"],["_ya","A","dash"],["_yb","B","dash"]],"txt":[{"at":[1,-0.3],"t":"0,1"},{"at":[3,-0.3],"t":"0,3"},{"at":[-0.4,1],"t":"100"},{"at":[-0.4,3],"t":"300"},{"at":[3.9,0.3],"t":"V (m³)"},{"at":[0.75,3.75],"t":"P (kPa)"},{"at":[2.2,0.75],"t":"W"}],"w":260,"cap":"El trabajo de A a B es el área del trapecio sombreado"}

> **Ejemplo:** en la gráfica, de $A$ a $B$ el área es un trapecio: $W = \dfrac{100 + 300}{2} \times (0{,}3 - 0{,}1) = 200 \times 0{,}2 = 40\ \text{kJ}$. Si el gas fuera de $B$ a $A$, el trabajo sería $-40\ \text{kJ}$.

> **Truco:** $\text{kPa} \times \text{m}^3 = \text{kJ}$. Si la gráfica está en kilopascales, el área sale directamente en kilojoules.

@teoria Energía interna y primera ley
La **energía interna** $U$ de un gas ideal es la energía cinética de sus moléculas y depende **solo de la temperatura**. En un gas monoatómico:

$$U = \frac{3}{2}\,nRT = \frac{3}{2}\,PV \qquad\qquad \Delta U = \frac{3}{2}\,nR\,\Delta T = \frac{3}{2}\,\Delta(PV)$$

En un gas diatómico (como el aire) se cambia $\tfrac{3}{2}$ por $\tfrac{5}{2}$.

La **primera ley de la termodinámica** es la conservación de la energía: el calor que recibe el gas se reparte entre aumentar su energía interna y hacer trabajo.

$$Q = \Delta U + W$$

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"_c":[3,4],"_d":[0,4],"_g1":[0,0],"_g2":[3,0],"_g3":[3,2.6],"_g4":[0,2.6],"_e1":[0,2.6],"_e2":[3,2.6],"_e3":[3,3.0],"_e4":[0,3.0],"_r1":[1.5,3.0],"_r2":[1.5,4.2],"_q1":[1.5,-1.3],"_q2":[1.5,-0.1],"_w1":[2.3,3.3],"_w2":[2.3,4.5]},"fill":[["_g1","_g2","_g3","_g4"]],"shade":[["_e1","_e2","_e3","_e4"]],"seg":[["_a","_d"],["_a","_b"],["_b","_c"],["_r1","_r2","bold"],["_q1","_q2","force","Q"],["_w1","_w2","force","W"]],"txt":[{"at":[1.5,1.3],"t":"ΔU"}],"w":200,"cap":"El gas recibe Q, sube su energía interna y empuja el émbolo"}

| Signo | $Q$ | $W$ | $\Delta U$ |
|---|---|---|---|
| Positivo | El gas **recibe** calor | El gas **se expande** | La temperatura sube |
| Negativo | El gas **cede** calor | El gas **es comprimido** | La temperatura baja |

> **Ejemplo:** un gas recibe $500\ \text{J}$ de calor y hace $200\ \text{J}$ de trabajo: $\Delta U = 500 - 200 = 300\ \text{J}$. Si en cambio lo comprimen con $400\ \text{J}$ de trabajo ($W = -400\ \text{J}$) mientras libera $150\ \text{J}$ ($Q = -150\ \text{J}$): $\Delta U = Q - W = -150 - (-400) = +250\ \text{J}$.

> **Recuerda:** $\gamma = \dfrac{C_p}{C_v}$ vale $\dfrac{5}{3}$ en los gases monoatómicos (helio, neón, argón) y $\dfrac{7}{5}$ en los diatómicos (aire, oxígeno, nitrógeno). Siempre $C_p > C_v$: a presión constante, parte del calor se va en trabajo.

@teoria La primera ley en cada proceso
Con $Q = \Delta U + W$ y $\Delta U = \tfrac{3}{2}\Delta(PV)$, cada proceso tiene su receta (gas monoatómico):

| Proceso | $W$ | $\Delta U$ | $Q$ |
|---|---|---|---|
| Isobárico | $P\,\Delta V$ | $\tfrac{3}{2}\,P\,\Delta V$ | $\tfrac{5}{2}\,P\,\Delta V$ |
| Isocórico | $0$ | $\tfrac{3}{2}\,V\,\Delta P$ | $Q = \Delta U$ |
| Isotérmico | Área bajo la curva | $0$ | $Q = W$ |
| Adiabático | Área bajo la curva | $-W$ | $0$ |

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[4,0],"_y":[0,2.8],"A":[1,2],"B":[3,2],"C":[3,0.8],"_a0":[1,0],"_b0":[3,0],"_ya":[0,2]},"shade":[["_a0","_b0","B","A"]],"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["B","C","arrow"],["_a0","A","dash"],["_ya","A","dash"]],"txt":[{"at":[1,-0.3],"t":"0,1"},{"at":[3,-0.3],"t":"0,3"},{"at":[-0.4,2],"t":"200"},{"at":[3.9,0.3],"t":"V (m³)"},{"at":[0.75,2.85],"t":"P (kPa)"},{"at":[2,1],"t":"W = 40 kJ"},{"at":[3.65,1.4],"t":"W = 0"}],"w":260,"cap":"Expansión isobárica A→B (el área es el trabajo) y enfriamiento isocórico B→C (sin trabajo)"}

> **Ejemplo:** un gas monoatómico se expande a $2 \times 10^5\ \text{Pa}$ constante de $0{,}1$ a $0{,}3\ \text{m}^3$. Entonces $W = 200\ \text{kPa} \times 0{,}2\ \text{m}^3 = 40\ \text{kJ}$, $\Delta U = \tfrac{3}{2}(40) = 60\ \text{kJ}$ y $Q = 40 + 60 = 100\ \text{kJ}$.

> **Truco:** en una expansión isobárica de un gas monoatómico, $Q : W : \Delta U = 5 : 2 : 3$. Si conoces uno, tienes los tres.

> **Ojo:** en un proceso adiabático la temperatura **sí** cambia aunque no haya calor: en una expansión adiabática el gas se enfría porque hace trabajo con su propia energía interna, no porque «libere calor». Y en un isotérmico todo el calor recibido sale como trabajo, porque $\Delta U = 0$.

@teoria Ciclos termodinámicos
Un **ciclo** es una serie de procesos que devuelve el gas a su estado inicial. Como vuelve a la misma temperatura:

$$\Delta U_{\text{ciclo}} = 0 \qquad\Longrightarrow\qquad Q_{\text{neto}} = W_{\text{neto}}$$

El **trabajo neto** es el **área encerrada** por el ciclo en el diagrama P–V. Si el ciclo se recorre en **sentido horario**, el trabajo neto es positivo (el gas funciona como motor); en sentido **antihorario**, es negativo (como un refrigerador).

@fig {"t":"geo","labpos":{"A":"SW"},"pts":{"_o":[0,0],"_x":[6,0],"_y":[0,5],"A":[2,2],"B":[2,4],"C":[5,4],"D":[5,2],"_a0":[2,0],"_d0":[5,0],"_ya":[0,2],"_yb":[0,4]},"fill":[["A","B","C","D"]],"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["B","C","arrow"],["C","D","arrow"],["D","A","arrow"],["_a0","A","dash"],["_d0","D","dash"],["_ya","A","dash"],["_yb","B","dash"]],"txt":[{"at":[2,-0.35],"t":"0,2"},{"at":[5,-0.35],"t":"0,5"},{"at":[-0.4,2],"t":"100"},{"at":[-0.4,4],"t":"200"},{"at":[5.9,0.35],"t":"V (m³)"},{"at":[0.75,5.05],"t":"P (kPa)"},{"at":[3.5,3],"t":"W neto"}],"w":280,"cap":"Ciclo recorrido en sentido horario: el área encerrada es el trabajo neto"}

> **Ejemplo:** en el ciclo de la figura, $W_{\text{neto}} = (0{,}5 - 0{,}2)\ \text{m}^3 \times (200 - 100)\ \text{kPa} = 30\ \text{kJ}$, positivo porque se recorre en sentido horario. En todo el ciclo el gas recibe $30\ \text{kJ}$ de calor neto.

> **Ojo:** el área encerrada es el trabajo neto, **no** el calor absorbido. Para el calor que entra hay que sumar solo los $Q$ positivos, tramo por tramo.

@teoria Máquinas térmicas, segunda ley y Carnot
Una **máquina térmica** trabaja en ciclos: recibe calor $Q_A$ de un foco caliente (a $T_A$), convierte una parte en trabajo $W$ y desecha el resto, $Q_B$, en un foco frío (a $T_B$).

$$W = Q_A - Q_B \qquad\qquad \eta = \frac{W}{Q_A} = 1 - \frac{Q_B}{Q_A}$$

@fig {"t":"geo","pts":{"_h1":[0,4],"_h2":[3.6,4],"_h3":[3.6,5],"_h4":[0,5],"_c1":[0,0],"_c2":[3.6,0],"_c3":[3.6,1],"_c4":[0,1],"_m":[1.8,2.5],"_a1":[1.8,4],"_a2":[1.8,3.15],"_b1":[1.8,1.85],"_b2":[1.8,1],"_w1":[2.45,2.5],"_w2":[4.1,2.5]},"fill":[["_h1","_h2","_h3","_h4"]],"shade":[["_c1","_c2","_c3","_c4"]],"seg":[["_h1","_h2"],["_h2","_h3"],["_h3","_h4"],["_h4","_h1"],["_c1","_c2"],["_c2","_c3"],["_c3","_c4"],["_c4","_c1"],["_a1","_a2","arrow"],["_b1","_b2","arrow"],["_w1","_w2","arrow"]],"circ":[{"c":"_m","r":0.65}],"txt":[{"at":[1.8,4.5],"t":"foco caliente, TA"},{"at":[1.8,0.5],"t":"foco frío, TB"},{"at":[1.8,2.5],"t":"motor"},{"at":[2.25,3.55],"t":"QA"},{"at":[2.25,1.45],"t":"QB"},{"at":[3.75,2.85],"t":"W"}],"w":240,"cap":"Esquema de una máquina térmica"}

**Segunda ley** (enunciado de Kelvin–Planck): ninguna máquina que trabaja en ciclos convierte en trabajo **todo** el calor que recibe. Siempre se desecha algo: $Q_B > 0$ y $\eta < 1$.

La máquina ideal de **Carnot** es la más eficiente posible entre dos focos. Su eficiencia depende solo de las temperaturas absolutas:

$$\eta_{\text{Carnot}} = 1 - \frac{T_B}{T_A} \qquad\qquad \frac{Q_B}{Q_A} = \frac{T_B}{T_A}$$

> **Ejemplo:** entre $800\ \text{K}$ y $300\ \text{K}$, $\eta = 1 - \dfrac{300}{800} = 0{,}625 = 62{,}5\,\%$. Si recibe $Q_A = 1\,600\ \text{J}$, hace $W = 0{,}625 \times 1\,600 = 1\,000\ \text{J}$ y desecha $Q_B = 600\ \text{J}$.

> **Ojo:** una máquina real entre esos mismos focos rinde **menos** que la de Carnot; si alguien dice que rinde más, es imposible. Y las temperaturas van siempre en kelvin. La $A$ es de alta y la $B$, de baja.

@formulas
- Estado: $PV = nRT$, con $R = 8{,}31\ \text{J/mol}\cdot\text{K} = 0{,}082\ \text{atm}\cdot\text{L/mol}\cdot\text{K}$ y $T$ en kelvin
- Ley general: $\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}$; si cambia la cantidad de gas: $\dfrac{P_1V_1}{n_1T_1} = \dfrac{P_2V_2}{n_2T_2}$
- Trabajo: $W = P\,\Delta V$ a presión constante; en general, área bajo la curva P–V ($\text{kPa} \cdot \text{m}^3 = \text{kJ}$)
- Energía interna (monoatómico): $\Delta U = \tfrac{3}{2}\,nR\,\Delta T = \tfrac{3}{2}\,\Delta(PV)$
- Primera ley: $Q = \Delta U + W$
- Monoatómico isobárico: $Q = \tfrac{5}{2}\,P\,\Delta V$; isocórico: $Q = \Delta U$; isotérmico: $Q = W$; adiabático: $Q = 0$ y $\Delta U = -W$
- Ciclo: $\Delta U = 0$; $W_{\text{neto}}$ = área encerrada (positiva en sentido horario)
- Máquina: $W = Q_A - Q_B$, $\ \eta = \dfrac{W}{Q_A}$; Carnot: $\eta = 1 - \dfrac{T_B}{T_A}$

@errores
- Usar grados Celsius en las leyes de los gases o en la eficiencia de Carnot.
- Olvidar que en un proceso isocórico el trabajo es cero.
- Equivocar el signo del trabajo: en una compresión $W$ es negativo.
- Usar $\Delta U = \tfrac{3}{2}P\,\Delta V$ en un proceso que no es isobárico: en general es $\tfrac{3}{2}\Delta(PV)$.
- Creer que en un proceso adiabático la temperatura no cambia, o que el gas se enfría porque «cede calor».
- Tomar el área encerrada por el ciclo como el calor absorbido.
- Pensar que una máquina puede rendir más que la de Carnot entre los mismos focos.
- Mezclar unidades: atmósferas con metros cúbicos o litros con pascales sin convertir.

@ejemplo De la teoría al ejercicio: el balón de gas al sol
@q
Un balón de gas, rígido, marca $2{,}8\ \text{atm}$ en una mañana fría a $7\ {}^\circ\text{C}$. Al mediodía queda al sol y el gas llega a $47\ {}^\circ\text{C}$. ¿Qué presión tiene ahora?
@idea
El balón es rígido: el volumen no cambia, así que es un proceso **isocórico** (tarjeta **Procesos: isobárico, isocórico, isotérmico y adiabático**) y se aplica la ley general de **El gas ideal y su ecuación de estado** con $V_1 = V_2$. Las temperaturas hay que pasarlas a kelvin.
@trad
Esquema: estado 1: $P_1 = 2{,}8\ \text{atm}$, $T_1 = 7 + 273 = 280\ \text{K}$. Estado 2: $P_2 = ?$, $T_2 = 47 + 273 = 320\ \text{K}$. Mismo volumen y misma cantidad de gas.

Ley: $\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}$.

Reemplaza: $P_2 = 2{,}8\ \text{atm} \times \dfrac{320\ \text{K}}{280\ \text{K}} = 2{,}8 \times \dfrac{8}{7} = 3{,}2\ \text{atm}$.

**Respuesta: $3{,}2\ \text{atm}$.** Con grados Celsius saldría $2{,}8 \times \frac{47}{7} = 18{,}8\ \text{atm}$, un disparate.
@fast
$\dfrac{320}{280} = \dfrac{8}{7}$: la presión crece en la misma proporción que la temperatura absoluta. $2{,}8 \div 7 = 0{,}4$ y $0{,}4 \times 8 = 3{,}2\ \text{atm}$.

@ejemplo De la teoría al ejercicio: calor en un proceso de la gráfica
@q
Un gas ideal monoatómico pasa del estado $A$ ($0{,}1\ \text{m}^3$; $100\ \text{kPa}$) al estado $B$ ($0{,}3\ \text{m}^3$; $300\ \text{kPa}$) siguiendo la recta de la gráfica. Halla el trabajo del gas, la variación de su energía interna y el calor que recibe.

@fig {"t":"geo","labpos":{"A":"SE"},"pts":{"_o":[0,0],"_x":[4,0],"_y":[0,3.7],"A":[1,1],"B":[3,3],"_a0":[1,0],"_b0":[3,0],"_ya":[0,1],"_yb":[0,3]},"shade":[["_a0","_b0","B","A"]],"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["_a0","A","dash"],["_b0","B","dash"],["_ya","A","dash"],["_yb","B","dash"]],"txt":[{"at":[1,-0.3],"t":"0,1"},{"at":[3,-0.3],"t":"0,3"},{"at":[-0.4,1],"t":"100"},{"at":[-0.4,3],"t":"300"},{"at":[3.9,0.3],"t":"V (m³)"},{"at":[0.75,3.75],"t":"P (kPa)"}],"w":260}
@idea
Tres tarjetas en cadena: el trabajo es el área (**Trabajo de un gas: área bajo la curva P–V**); como el proceso **no** es isobárico, la energía interna se calcula con $\tfrac{3}{2}\Delta(PV)$ (**Energía interna y primera ley**); y el calor sale de $Q = \Delta U + W$.
@trad
Esquema: expansión de $A$ a $B$ por una recta; la presión sube de $100$ a $300\ \text{kPa}$ y el volumen de $0{,}1$ a $0{,}3\ \text{m}^3$. Gas monoatómico.

Trabajo (área del trapecio): $W = \dfrac{100 + 300}{2}\ \text{kPa} \times 0{,}2\ \text{m}^3 = 40\ \text{kJ}$.

Energía interna: $P_AV_A = 100 \times 0{,}1 = 10\ \text{kJ}$ y $P_BV_B = 300 \times 0{,}3 = 90\ \text{kJ}$, así que $\Delta U = \tfrac{3}{2}(90 - 10) = 120\ \text{kJ}$.

Primera ley: $Q = \Delta U + W = 120 + 40 = 160\ \text{kJ}$.

**Respuesta: $W = 40\ \text{kJ}$, $\Delta U = 120\ \text{kJ}$ y $Q = 160\ \text{kJ}$.**
@fast
Trabajo: presión media por cambio de volumen, $200 \times 0{,}2 = 40$. Energía interna: $1{,}5 \times (90 - 10) = 120$. Calor: la suma, $160\ \text{kJ}$. Todo en kJ porque la gráfica está en kPa.

@ejemplo De la teoría al ejercicio: ¿es posible ese motor?
@q
Un inventor afirma que su motor trabaja entre un foco a $127\ {}^\circ\text{C}$ y otro a $27\ {}^\circ\text{C}$, y que por cada $1\,000\ \text{J}$ de calor que absorbe entrega $300\ \text{J}$ de trabajo. ¿Es posible?
@idea
Se compara la eficiencia que dice tener con la máxima posible entre esos focos, la de Carnot (**Máquinas térmicas, segunda ley y Carnot**). El dato de las dos temperaturas es el que permite calcular ese máximo.
@trad
Esquema: foco caliente $T_A = 127 + 273 = 400\ \text{K}$; foco frío $T_B = 27 + 273 = 300\ \text{K}$; $Q_A = 1\,000\ \text{J}$ y $W = 300\ \text{J}$ (según el inventor).

Eficiencia que dice tener: $\eta = \dfrac{W}{Q_A} = \dfrac{300}{1\,000} = 30\,\%$.

Máximo posible (Carnot): $\eta_C = 1 - \dfrac{T_B}{T_A} = 1 - \dfrac{300}{400} = 25\,\%$.

Como $30\,\% > 25\,\%$, el motor rendiría más que una máquina de Carnot entre los mismos focos.

**Respuesta: no es posible.** Con grados Celsius saldría $1 - \frac{27}{127} \approx 79\,\%$ y parecería posible: ese es justamente el error que hay que evitar.
@fast
Entre $400\ \text{K}$ y $300\ \text{K}$, de cada $1\,000\ \text{J}$ como mucho $250\ \text{J}$ pueden salir como trabajo. Prometer $300\ \text{J}$ viola la segunda ley.

@ejercicio
id: f2-termodinamica-e01
nivel: 1
diag: si
@q
Un gas ocupa $6\ \text{L}$ a $27\ {}^\circ\text{C}$. Si se calienta a presión constante hasta $127\ {}^\circ\text{C}$, ¿qué volumen ocupará?
@opts
A) $4{,}5\ \text{L}$
B) $6\ \text{L}$
C) $8\ \text{L}$
D) $10\ \text{L}$
E) $28{,}2\ \text{L}$
@ans C
@idea
A presión constante es un proceso **isobárico**: $\dfrac{V}{T}$ se mantiene (tarjeta **Procesos: isobárico, isocórico, isotérmico y adiabático**). La trampa está en las temperaturas: van en kelvin.
@pista
Pasa $27\ {}^\circ\text{C}$ y $127\ {}^\circ\text{C}$ a kelvin sumando $273$.
@trad
Esquema: $V_1 = 6\ \text{L}$, $T_1 = 300\ \text{K}$; $T_2 = 400\ \text{K}$; presión constante.

Ley: $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.

Reemplaza: $V_2 = 6\ \text{L} \times \dfrac{400\ \text{K}}{300\ \text{K}} = 8\ \text{L}$.

**Respuesta: $8\ \text{L}$ (C).** La E usa grados Celsius ($6 \times \frac{127}{27}$); la A invierte la razón de temperaturas.
@fast
De $300\ \text{K}$ a $400\ \text{K}$ la temperatura absoluta crece en $\frac{4}{3}$; el volumen también: $6 \times \frac{4}{3} = 8\ \text{L}$.

@ejercicio
id: f2-termodinamica-e02
nivel: 1
@q
Un gas se expande a la presión constante de $3 \times 10^5\ \text{Pa}$ desde $0{,}2\ \text{m}^3$ hasta $0{,}5\ \text{m}^3$. ¿Qué trabajo realiza el gas?
@opts
A) $60\ \text{kJ}$
B) $90\ \text{kJ}$
C) $150\ \text{kJ}$
D) $210\ \text{kJ}$
E) $-90\ \text{kJ}$
@ans B
@idea
A presión constante el trabajo es $W = P\,\Delta V$, el área del rectángulo bajo la recta horizontal (tarjeta **Trabajo de un gas: área bajo la curva P–V**). Es una expansión, así que el trabajo es positivo.
@trad
Esquema: expansión isobárica; $P = 3 \times 10^5\ \text{Pa}$; $\Delta V = 0{,}5 - 0{,}2 = 0{,}3\ \text{m}^3$.

Ley: $W = P\,\Delta V$.

Reemplaza: $W = 3 \times 10^5\ \text{Pa} \times 0{,}3\ \text{m}^3 = 9 \times 10^4\ \text{J} = 90\ \text{kJ}$.

**Respuesta: $90\ \text{kJ}$ (B).** La A usa el volumen inicial y la C el final en lugar de $\Delta V$; la D suma los volúmenes; la E pone signo negativo a una expansión.
@fast
$300\ \text{kPa} \times 0{,}3\ \text{m}^3 = 90\ \text{kJ}$: kilopascales por metro cúbico dan kilojoules.

@ejercicio
id: f2-termodinamica-e03
nivel: 2
diag: si
@q
Para comprimir un gas se realiza sobre él un trabajo de $300\ \text{J}$ y, mientras tanto, el gas libera $100\ \text{J}$ de calor al ambiente. ¿Cuál es la variación de su energía interna?
@opts
A) $+400\ \text{J}$
B) $-400\ \text{J}$
C) $-200\ \text{J}$
D) $0$
E) $+200\ \text{J}$
@ans E
@idea
Es la **primera ley** con signos (tarjeta **Energía interna y primera ley**): el gas **libera** calor, así que $Q < 0$; el gas **es comprimido**, así que su trabajo $W < 0$.
@pista
Escribe $Q = -100\ \text{J}$ y $W = -300\ \text{J}$, y despeja $\Delta U$ de $Q = \Delta U + W$.
@trad
Esquema: compresión con $300\ \text{J}$ de trabajo externo, entonces $W_{\text{gas}} = -300\ \text{J}$; el gas cede calor, entonces $Q = -100\ \text{J}$.

Ley: $Q = \Delta U + W \Rightarrow \Delta U = Q - W$.

Reemplaza: $\Delta U = -100\ \text{J} - (-300\ \text{J}) = +200\ \text{J}$.

**Respuesta: $+200\ \text{J}$ (E).** La energía interna sube: entra más energía como trabajo de la que sale como calor. La B pone bien los signos pero usa $\Delta U = Q + W$; la A trata el calor como recibido; la C se equivoca en los dos signos ($100 - 300$).
@fast
Balance de energía: entran $300\ \text{J}$ (trabajo que le hacen) y salen $100\ \text{J}$ (calor): se queda con $200\ \text{J}$ más.

@ejercicio
id: f2-termodinamica-e04
nivel: 2
@q
Un gas ideal pasa del estado $A$ al $B$ y luego al $C$, como muestra la gráfica. Si en el estado $A$ la temperatura es $300\ \text{K}$, ¿cuál es la temperatura en el estado $C$?

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[4,0],"_y":[0,4.8],"A":[1,4],"B":[3,4],"C":[3,1],"_a0":[1,0],"_c0":[3,0],"_ya":[0,4],"_yc":[0,1]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["B","C","arrow"],["_a0","A","dash"],["_c0","C","dash"],["_ya","A","dash"],["_yc","C","dash"]],"txt":[{"at":[1,-0.3],"t":"1"},{"at":[3,-0.3],"t":"3"},{"at":[-0.4,4],"t":"400"},{"at":[-0.4,1],"t":"100"},{"at":[3.9,0.3],"t":"V (m³)"},{"at":[0.75,4.85],"t":"P (kPa)"}],"w":240}
@opts
A) $75\ \text{K}$
B) $900\ \text{K}$
C) $400\ \text{K}$
D) $225\ \text{K}$
E) $300\ \text{K}$
@ans D
@idea
La cantidad de gas no cambia: $\dfrac{PV}{T}$ es la misma en $A$ y en $C$ (**El gas ideal y su ecuación de estado**). No hace falta pasar por $B$: basta leer $P$ y $V$ de cada estado en la gráfica.
@pista
Lee $P_A$, $V_A$, $P_C$ y $V_C$ en la gráfica y usa la ley general entre $A$ y $C$.
@trad
Esquema: $A$: $P_A = 400\ \text{kPa}$, $V_A = 1\ \text{m}^3$, $T_A = 300\ \text{K}$. $C$: $P_C = 100\ \text{kPa}$, $V_C = 3\ \text{m}^3$.

Ley: $\dfrac{P_AV_A}{T_A} = \dfrac{P_CV_C}{T_C}$.

Reemplaza: $\dfrac{400 \times 1}{300} = \dfrac{100 \times 3}{T_C} \Rightarrow T_C = \dfrac{300 \times 300}{400} = 225\ \text{K}$.

**Respuesta: $225\ \text{K}$ (D).** La B es la temperatura de $B$ ($900\ \text{K}$); la A solo compara presiones y olvida el volumen; la E supone que la temperatura no cambia.
@fast
$T \propto PV$: en $A$, $PV = 400$; en $C$, $PV = 300$. Entonces $T_C = 300 \times \dfrac{300}{400} = 225\ \text{K}$.

@ejercicio
id: f2-termodinamica-e05
nivel: 2
@q
Un gas ideal pasa del estado $A$ ($0{,}1\ \text{m}^3$; $300\ \text{kPa}$) al estado $B$ ($0{,}4\ \text{m}^3$; $100\ \text{kPa}$) siguiendo la recta de la gráfica. Si su energía interna aumenta en $15\ \text{kJ}$, ¿cuánto calor recibió el gas?

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[5,0],"_y":[0,3.7],"A":[1,3],"B":[4,1],"_a0":[1,0],"_b0":[4,0],"_ya":[0,3],"_yb":[0,1]},"shade":[["_a0","_b0","B","A"]],"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["_a0","A","dash"],["_b0","B","dash"],["_ya","A","dash"],["_yb","B","dash"]],"txt":[{"at":[1,-0.3],"t":"0,1"},{"at":[4,-0.3],"t":"0,4"},{"at":[-0.4,3],"t":"300"},{"at":[-0.4,1],"t":"100"},{"at":[4.9,0.3],"t":"V (m³)"},{"at":[0.75,3.75],"t":"P (kPa)"}],"w":280}
@opts
A) $75\ \text{kJ}$
B) $45\ \text{kJ}$
C) $105\ \text{kJ}$
D) $60\ \text{kJ}$
E) $-45\ \text{kJ}$
@ans A
@idea
El trabajo es el área del trapecio bajo la recta (**Trabajo de un gas: área bajo la curva P–V**) y el calor sale de la primera ley, $Q = \Delta U + W$ (**Energía interna y primera ley**). El volumen aumenta: el trabajo es positivo aunque la presión baje.
@pista
El área bajo la recta es un trapecio de bases $300$ y $100\ \text{kPa}$ y altura $0{,}3\ \text{m}^3$.
@trad
Esquema: expansión de $0{,}1$ a $0{,}4\ \text{m}^3$ con la presión bajando de $300$ a $100\ \text{kPa}$; $\Delta U = +15\ \text{kJ}$.

Trabajo (área del trapecio): $W = \dfrac{300 + 100}{2}\ \text{kPa} \times 0{,}3\ \text{m}^3 = 60\ \text{kJ}$.

Primera ley: $Q = \Delta U + W = 15 + 60 = 75\ \text{kJ}$.

**Respuesta: $75\ \text{kJ}$ (A).** La D es solo el trabajo; la C toma un rectángulo con la presión mayor ($300 \times 0{,}3$); la B y la E restan en vez de sumar.
@fast
Presión media por cambio de volumen: $200 \times 0{,}3 = 60\ \text{kJ}$; más $15$ de energía interna: $75\ \text{kJ}$.

@ejercicio
id: f2-termodinamica-e06
nivel: 2
@q
Una máquina de Carnot trabaja entre un foco a $227\ {}^\circ\text{C}$ y otro a $27\ {}^\circ\text{C}$. Si en cada ciclo absorbe $1\,000\ \text{J}$ del foco caliente, ¿cuánto trabajo realiza por ciclo?
@opts
A) $600\ \text{J}$
B) $881\ \text{J}$
C) $119\ \text{J}$
D) $1\,000\ \text{J}$
E) $400\ \text{J}$
@ans E
@idea
Es la eficiencia de Carnot, $\eta = 1 - \dfrac{T_B}{T_A}$ con temperaturas en kelvin (tarjeta **Máquinas térmicas, segunda ley y Carnot**), y luego $W = \eta\,Q_A$.
@trad
Esquema: $T_A = 227 + 273 = 500\ \text{K}$; $T_B = 27 + 273 = 300\ \text{K}$; $Q_A = 1\,000\ \text{J}$.

Ley: $\eta = 1 - \dfrac{T_B}{T_A}$ y $W = \eta\,Q_A$.

Reemplaza: $\eta = 1 - \dfrac{300}{500} = 0{,}4$; $W = 0{,}4 \times 1\,000\ \text{J} = 400\ \text{J}$.

**Respuesta: $400\ \text{J}$ (E).** La A es el calor desechado $Q_B$; la B usa grados Celsius ($1 - \frac{27}{227}$); la D supone que todo el calor se vuelve trabajo, lo que prohíbe la segunda ley.
@fast
$\dfrac{Q_B}{Q_A} = \dfrac{T_B}{T_A} = \dfrac{3}{5}$: se desechan $600\ \text{J}$ y quedan $1\,000 - 600 = 400\ \text{J}$ de trabajo.

@ejercicio
id: f2-termodinamica-e07
nivel: 3
@q
Un gas ideal recorre el ciclo $A \to B \to C \to A$ de la gráfica. Indica si cada proposición es verdadera (V) o falsa (F):

I. En el tramo $B \to C$ el gas realiza un trabajo de $80\ \text{kJ}$.
II. El trabajo neto en el ciclo es $80\ \text{kJ}$.
III. En el tramo $C \to A$ el gas absorbe calor.

@fig {"t":"geo","labpos":{"A":"SW"},"pts":{"_o":[0,0],"_x":[7,0],"_y":[0,3.8],"A":[2,1],"B":[2,3],"C":[6,1],"_a0":[2,0],"_c0":[6,0],"_ya":[0,1],"_yb":[0,3]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["A","B","arrow"],["B","C","arrow"],["C","A","arrow"],["_a0","A","dash"],["_c0","C","dash"],["_ya","A","dash"],["_yb","B","dash"]],"txt":[{"at":[2,-0.3],"t":"0,2"},{"at":[6,-0.3],"t":"0,6"},{"at":[-0.4,1],"t":"100"},{"at":[-0.4,3],"t":"300"},{"at":[6.9,0.3],"t":"V (m³)"},{"at":[0.75,3.85],"t":"P (kPa)"}],"w":300}
@opts
A) VVF
B) VFF
C) FFF
D) VFV
E) FVF
@ans B
@idea
Se usan **Trabajo de un gas: área bajo la curva P–V** (trabajo de cada tramo), **Ciclos termodinámicos** (el trabajo neto es el área encerrada, positiva en sentido horario) y **La primera ley en cada proceso** (signo del calor en una compresión a presión constante).
@pista
El trabajo de $B \to C$ es el área bajo ese tramo; el trabajo neto es solo el área del triángulo. En $C \to A$, ¿qué le pasa a $PV$?
@trad
Esquema: $A$ ($0{,}2$; $100$), $B$ ($0{,}2$; $300$), $C$ ($0{,}6$; $100$), en $\text{m}^3$ y $\text{kPa}$. El ciclo se recorre en sentido horario.

I. Bajo $B \to C$ hay un trapecio: $W_{BC} = \dfrac{300 + 100}{2} \times 0{,}4 = 80\ \text{kJ}$, positivo porque el gas se expande. **Verdadera.**

II. El trabajo neto es el área del triángulo: $\tfrac{1}{2} \times 0{,}4 \times 200 = 40\ \text{kJ}$, no $80$. **Falsa.**

III. En $C \to A$ el gas se comprime a presión constante: $W < 0$ y $PV$ baja de $60$ a $20\ \text{kJ}$, así que $T$ baja y $\Delta U < 0$. Entonces $Q = \Delta U + W < 0$: el gas **cede** calor. **Falsa.**

**Respuesta: VFF (B).**
@fast
I: trapecio, $200 \times 0{,}4 = 80$. II: el neto es el triángulo, la mitad del rectángulo $0{,}4 \times 200$: $40$. III: compresión isobárica, el gas se enfría y además recibe trabajo, así que tiene que soltar calor.

@ejercicio
id: f2-termodinamica-e08
nivel: 3
@q
Un cilindro vertical con un émbolo móvil encierra un gas ideal; el émbolo está a $40\ \text{cm}$ del fondo cuando el gas está a $27\ {}^\circ\text{C}$. Se calienta el gas hasta $177\ {}^\circ\text{C}$ y, a la vez, se agregan pesas sobre el émbolo, de modo que la presión del gas aumenta en $25\,\%$. ¿Cuánto se desplaza el émbolo?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"_c":[3,5.4],"_d":[0,5.4],"_g1":[0,0],"_g2":[3,0],"_g3":[3,4],"_g4":[0,4],"_e1":[0,4],"_e2":[3,4],"_e3":[3,4.4],"_e4":[0,4.4],"_m1":[-0.6,0],"_m2":[-0.6,4]},"fill":[["_g1","_g2","_g3","_g4"]],"shade":[["_e1","_e2","_e3","_e4"]],"seg":[["_a","_d"],["_a","_b"],["_b","_c"],["_m1","_m2","dash"]],"len":[["_m1","_m2","40 cm"]],"txt":[{"at":[1.5,2],"t":"gas a 27 °C"}],"w":180}
@opts
A) Sube $8\ \text{cm}$
B) Sube $20\ \text{cm}$
C) Baja $8\ \text{cm}$
D) Sube $35\ \text{cm}$
E) Baja $6{,}7\ \text{cm}$
@ans A
@idea
La cantidad de gas no cambia: se aplica la ley general $\dfrac{PV}{T}$ constante (**El gas ideal y su ecuación de estado**), con $V = A\,h$. Cambian a la vez la presión y la temperatura: el calentamiento lo estira y la presión lo comprime.
@pista
Como el área del émbolo no cambia, $V \propto h$: $\dfrac{P_1 h_1}{T_1} = \dfrac{P_2 h_2}{T_2}$ con $P_2 = 1{,}25\,P_1$.
@trad
Esquema: $h_1 = 40\ \text{cm}$, $T_1 = 300\ \text{K}$, presión $P_1$. Luego $T_2 = 177 + 273 = 450\ \text{K}$ y $P_2 = 1{,}25\,P_1$. El área $A$ del émbolo es la misma.

Ley: $\dfrac{P_1 (A h_1)}{T_1} = \dfrac{P_2 (A h_2)}{T_2} \Rightarrow h_2 = h_1 \cdot \dfrac{T_2}{T_1} \cdot \dfrac{P_1}{P_2}$.

Reemplaza: $h_2 = 40\ \text{cm} \times \dfrac{450}{300} \times \dfrac{1}{1{,}25} = 40 \times 1{,}5 \times 0{,}8 = 48\ \text{cm}$.

El émbolo pasa de $40$ a $48\ \text{cm}$: sube $8\ \text{cm}$.

**Respuesta: sube $8\ \text{cm}$ (A).** La B solo considera el calentamiento; la D multiplica por $1{,}25$ en vez de dividir (como si más presión estirara el gas); la E invierte las dos razones.
@fast
La temperatura absoluta multiplica el volumen por $1{,}5$ y la presión lo divide entre $1{,}25$: $1{,}5 \div 1{,}25 = 1{,}2$. La altura crece $20\,\%$: de $40$ a $48\ \text{cm}$.
