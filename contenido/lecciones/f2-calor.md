@leccion f2-calor
titulo: Calor, calorimetría y cambios de fase
resumen: Aprenderás a calcular el calor que gana o pierde un cuerpo, a hallar la temperatura de equilibrio de una mezcla y a resolver mezclas con hielo y vapor, uno de los modelos de Física que más se repite en la UNCP.
prerrequisitos: f2-temperatura, nv-ecuaciones

@examen
La calorimetría es de lo más preguntado de Física II en la UNCP: salió varias veces entre 2023 y 2026, y casi siempre con hielo o vapor de por medio. Los modelos que se repiten son:

- **Hielo bajo cero + agua tibia.** Hallar la temperatura de equilibrio o cuánta agua líquida (o cuánto hielo) queda al final. Es el modelo estrella.
- **Hielo + vapor.** Hallar la temperatura final o cuánto vapor se condensa; a veces el vapor está por encima de $100\ {}^\circ\text{C}$.
- **Agua necesaria para fundir justo todo el hielo**, o la masa mínima de agua que lo logra.
- **Mezcla de agua a dos temperaturas** para obtener cierta cantidad a una temperatura dada (la terma, la tina).
- **Proposiciones V/F** sobre calor, temperatura, calor específico y capacidad calorífica.

Cuando hay hielo, antes de plantear ecuaciones decide ==si se funde todo o no==: compara el calor que puede dar el agua al bajar hasta $0\ {}^\circ\text{C}$ con el que pide el hielo para fundirse. Ese paso evita la respuesta equivocada más común.

@teoria El calor: energía en tránsito
El **calor** $Q$ es la energía que pasa de un cuerpo a otro **solo** por su diferencia de temperatura, siempre del más caliente al más frío. Un cuerpo no «tiene» calor: tiene energía interna; el calor es la energía mientras viaja.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[2,0],"_c":[2,1.5],"_d":[0,1.5],"_e":[4.6,0],"_f":[6.6,0],"_g":[6.6,1.5],"_h":[4.6,1.5],"_p":[-1.6,0.75],"_q":[0,0.75],"_r":[6.6,0.75],"_s":[8.2,0.75]},"fill":[["_a","_b","_c","_d"],["_e","_f","_g","_h"]],"seg":[["_a","_b"],["_b","_c"],["_c","_d"],["_d","_a"],["_e","_f"],["_f","_g"],["_g","_h"],["_h","_e"],["_p","_q","arrow"],["_r","_s","arrow"]],"txt":[{"at":[1,0.75],"t":"cuerpo"},{"at":[5.6,0.75],"t":"cuerpo"},{"at":[-0.8,1.1],"t":"Q"},{"at":[7.4,1.1],"t":"Q"},{"at":[1,-0.45],"t":"gana calor: Q > 0"},{"at":[5.6,-0.45],"t":"pierde calor: Q < 0"}],"w":320,"cap":"Convención de signos para el calor"}

La unidad práctica es la **caloría** (cal): el calor que sube en $1\ {}^\circ\text{C}$ la temperatura de $1\ \text{g}$ de agua. Además, $1\ \text{kcal} = 1\,000\ \text{cal}$. Como el calor es energía, también se mide en joules (equivalente mecánico del calor, de Joule):

$$1\ \text{cal} \approx 4{,}18\ \text{J} \approx 4{,}2\ \text{J}$$

| Forma | Cómo viaja el calor | Ejemplo |
|---|---|---|
| Conducción | Por contacto, de molécula a molécula; sobre todo en sólidos | El mango de una olla que se calienta |
| Convección | Con el movimiento del propio fluido | El agua que circula al hervir, las brisas |
| Radiación | Como ondas electromagnéticas, incluso en el vacío | El sol que te calienta en la puna |

> **Ejemplo:** la cocina le entrega $3\ \text{kcal}$ a una taza de mate de coca: son $3\,000\ \text{cal} \approx 3\,000 \times 4{,}2 = 12\,600\ \text{J}$.

@teoria Calor sensible y calor específico
Si un cuerpo gana o pierde calor **sin cambiar de fase**, cambia su temperatura. Ese calor se llama **sensible**:

$$Q = m\,c_e\,\Delta T$$

$m$ es la masa, $\Delta T = T_f - T_i$ y $c_e$ es el **calor específico**: las calorías que necesita $1\ \text{g}$ de esa sustancia para subir $1\ {}^\circ\text{C}$. Depende solo del material.

| Sustancia | $c_e$ (en $\text{cal/g}\,{}^\circ\text{C}$) |
|---|---|
| Agua líquida | $1$ |
| Hielo | $0{,}5$ |
| Vapor de agua | $0{,}5$ |
| Aluminio | $0{,}22$ |
| Hierro | $0{,}11$ |
| Cobre | $0{,}09$ |
| Plomo | $0{,}03$ |

> **Ejemplo:** calentar $200\ \text{g}$ de agua de $20\ {}^\circ\text{C}$ a $70\ {}^\circ\text{C}$ cuesta $Q = 200 \times 1 \times 50 = 10\,000\ \text{cal} = 10\ \text{kcal}$. La misma masa de cobre necesita solo $200 \times 0{,}09 \times 50 = 900\ \text{cal}$.

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[6,0],"_y":[0,4.9],"_w":[5,4],"_c":[0.45,4],"_k":[0,4],"_w0":[5,0],"_c0":[0.45,0]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_o","_w","bold"],["_o","_c","bold"],["_k","_w","dash"],["_w","_w0","dash"],["_c","_c0","dash"]],"txt":[{"at":[-0.4,4],"t":"70"},{"at":[-0.4,0],"t":"20"},{"at":[5,-0.35],"t":"10"},{"at":[0.45,-0.35],"t":"0,9"},{"at":[5.6,0.35],"t":"Q (kcal)"},{"at":[0.8,5.0],"t":"T (°C)"},{"at":[0.95,2.6],"t":"cobre"},{"at":[3.4,1.9],"t":"agua"}],"w":300,"cap":"200 g de cobre y 200 g de agua calentados de 20 °C a 70 °C"}

> **Recuerda:** el agua tiene un calor específico muy alto: se calienta y se enfría despacio. Por eso el mar suaviza el clima de la costa y por eso se usa agua para enfriar los motores.

@teoria Capacidad calorífica y calorímetro
La **capacidad calorífica** $C$ de un cuerpo es el calor que necesita **todo el cuerpo** para subir $1\ {}^\circ\text{C}$:

$$C = \frac{Q}{\Delta T} = m\,c_e \qquad (\text{en cal/}{}^\circ\text{C})$$

El calor específico es del **material**; la capacidad calorífica es del **cuerpo**, porque depende también de su masa. Dos bloques de hierro de distinto tamaño tienen el mismo $c_e$ pero distinta $C$: es una proposición V/F muy común.

Un **calorímetro** es un recipiente aislado, con tapa, termómetro y agitador, donde se mezclan sustancias sin que el calor escape. El propio vaso también gana o pierde calor. Su **equivalente en agua** es la masa de agua que tendría la misma capacidad calorífica: $m_{\text{eq}} = \dfrac{C}{1\ \text{cal/g}\,{}^\circ\text{C}}$.

@fig {"t":"geo","pts":{"_a1":[0,0],"_a2":[4,0],"_a3":[4,3.4],"_a4":[0,3.4],"_i1":[0.5,0.4],"_i2":[3.5,0.4],"_i3":[3.5,3.4],"_i4":[0.5,3.4],"_l1":[0.5,0],"_l2":[3.5,0],"_m1":[0,3.4],"_m2":[0.5,3.4],"_n1":[3.5,3.4],"_n2":[4,3.4],"_w1":[0.5,0.4],"_w2":[3.5,0.4],"_w3":[3.5,2.2],"_w4":[0.5,2.2],"_t1":[-0.2,3.4],"_t2":[4.2,3.4],"_r1":[2.55,0.95],"_r2":[2.75,0.95],"_r3":[2.75,4.4],"_r4":[2.55,4.4],"_rb":[2.65,0.85],"_s1":[1.3,0.7],"_s2":[1.3,4.2],"_s3":[0.9,0.7],"_s4":[1.7,0.7],"_s5":[1.05,4.2],"_s6":[1.55,4.2]},"shade":[["_a1","_l1","_m2","_m1"],["_l2","_a2","_n2","_n1"],["_l1","_l2","_i2","_i1"]],"fill":[["_w1","_w2","_w3","_w4"]],"seg":[["_a1","_a2"],["_a2","_a3"],["_a4","_a1"],["_i1","_i2"],["_i2","_i3"],["_i4","_i1"],["_t1","_t2","bold"],["_r1","_r4"],["_r2","_r3"],["_r3","_r4"],["_s1","_s2"],["_s3","_s4","bold"],["_s5","_s6","bold"]],"circ":[{"c":"_rb","r":0.16,"fill":true}],"txt":[{"at":[3.85,4.45],"t":"termómetro"},{"at":[0.15,4.45],"t":"agitador"},{"at":[2,1.45],"t":"agua"},{"at":[5.0,1.7],"t":"aislante"},{"at":[4.85,3.4],"t":"tapa"}],"w":280,"cap":"Esquema de un calorímetro"}

> **Ejemplo:** un vaso de aluminio de $300\ \text{g}$ tiene $C = 300 \times 0{,}22 = 66\ \text{cal/}{}^\circ\text{C}$: para el cálculo, es como si hubiera $66\ \text{g}$ más de agua.

@teoria Equilibrio térmico: calor ganado igual a calor perdido
En un recipiente aislado no se pierde energía: todo el calor que ceden los cuerpos calientes lo reciben los fríos, hasta que todos quedan a la misma temperatura $T_e$.

$$Q_{\text{ganado}} = Q_{\text{perdido}} \qquad\text{o bien}\qquad \sum Q = 0$$

Escribe cada calor como número positivo: para el que gana, $m\,c_e\,(T_e - T_i)$; para el que pierde, $m\,c_e\,(T_i - T_e)$. Si no hay cambios de fase, $T_e$ es un **promedio ponderado** por las capacidades caloríficas:

$$T_e = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}$$

> **Ejemplo:** mezclas $100\ \text{g}$ de agua a $80\ {}^\circ\text{C}$ con $300\ \text{g}$ a $20\ {}^\circ\text{C}$: $T_e = \dfrac{100(80) + 300(20)}{400} = \dfrac{14\,000}{400} = 35\ {}^\circ\text{C}$. Comprueba: el agua caliente pierde $100 \times 45 = 4\,500\ \text{cal}$ y la fría gana $300 \times 15 = 4\,500\ \text{cal}$.

@fig {"t":"numline","min":10,"max":90,"step":10,"marks":[{"x":20,"lab":"agua fría"},{"x":35,"lab":"Tₑ"},{"x":80,"lab":"agua caliente"}],"ints":[{"a":20,"b":80}],"cap":"Tₑ queda a 15 °C del agua fría y a 45 °C de la caliente: 1 a 3, al revés que las masas"}

> **Truco:** las distancias de $T_e$ a cada temperatura inicial son **inversamente** proporcionales a las capacidades caloríficas. Con $300\ \text{g}$ contra $100\ \text{g}$ (3 a 1), los $60\ {}^\circ\text{C}$ de diferencia se reparten 1 a 3: $15$ y $45$.

@teoria Cambios de fase y calor latente
Mientras una sustancia **cambia de fase** (se funde, se solidifica, hierve o se condensa), recibe o cede calor ==sin cambiar su temperatura==: toda la energía se usa en separar o juntar sus moléculas.

$$Q = m\,L$$

$L$ es el **calor latente**: las calorías que necesita $1\ \text{g}$ para cambiar de fase.

| Cambio de fase del agua | Temperatura | Calor latente |
|---|---|---|
| Fusión (hielo → agua) o solidificación | $0\ {}^\circ\text{C}$ | $L_f = 80\ \text{cal/g}$ |
| Vaporización (agua → vapor) o condensación | $100\ {}^\circ\text{C}$ | $L_v = 540\ \text{cal/g}$ |

Al fundirse o vaporizarse, el cuerpo **absorbe** ese calor; al solidificarse o condensarse, lo **libera**.

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[8.4,0],"_y":[0,7.7],"_p1":[0.1,1],"_p2":[0.9,1],"_p3":[1.9,6],"_p4":[7.3,6],"_p5":[7.4,7],"_k0":[0,1],"_k1":[0,6],"_k2":[0,7],"_q2":[0.9,0],"_q3":[1.9,0],"_q4":[7.3,0]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_o","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p4","bold"],["_p4","_p5","bold"],["_k1","_p3","dash"],["_k2","_p5","dash"],["_p2","_q2","dash"],["_p3","_q3","dash"],["_p4","_q4","dash"]],"txt":[{"at":[-0.5,0],"t":"−20"},{"at":[-0.35,1],"t":"0"},{"at":[-0.55,6],"t":"100"},{"at":[-0.55,7],"t":"120"},{"at":[0.9,-0.4],"t":"0,9"},{"at":[1.9,-0.4],"t":"1,9"},{"at":[7.3,-0.4],"t":"7,3"},{"at":[8.1,0.4],"t":"Q (kcal)"},{"at":[0.85,7.75],"t":"T (°C)"},{"at":[0.55,1.4],"t":"fusión"},{"at":[0.75,3.6],"t":"agua"},{"at":[4.6,6.4],"t":"ebullición"},{"at":[8.0,6.5],"t":"vapor"}],"w":320,"cap":"Calentamiento de 10 g de hielo desde −20 °C hasta vapor a 120 °C"}

> **Ejemplo:** llevar $10\ \text{g}$ de hielo a $-20\ {}^\circ\text{C}$ hasta vapor a $120\ {}^\circ\text{C}$ (la gráfica de arriba) cuesta, por tramos: calentar el hielo $10(0{,}5)(20) = 100$; fundirlo $10(80) = 800$; calentar el agua $10(1)(100) = 1\,000$; vaporizarla $10(540) = 5\,400$; calentar el vapor $10(0{,}5)(20) = 100$. En total, $7\,400\ \text{cal}$.

> **Ojo:** en Huancayo, a unos $3\,250\ \text{m}$ de altura, la presión atmosférica es menor y el agua hierve cerca de $90\ {}^\circ\text{C}$. En los problemas, salvo que digan otra cosa, se usa $100\ {}^\circ\text{C}$.

@teoria Mezclas con hielo: ¿se funde todo?
Cuando mezclas hielo con agua tibia no sabes de antemano si el hielo se fundirá entero. Si supones que sí y no es cierto, te sale una temperatura negativa o absurda. Por eso, **primero compara**:

1. $Q_{\text{disp}}$: el calor que el agua (y el recipiente) pueden ceder al bajar hasta $0\ {}^\circ\text{C}$.
2. $Q_{\text{nec}}$: el calor que pide el hielo para llegar a $0\ {}^\circ\text{C}$ y fundirse por completo.

| Si… | Entonces… |
|---|---|
| $Q_{\text{disp}} > Q_{\text{nec}}$ | Se funde todo y $T_e > 0\ {}^\circ\text{C}$: plantea $Q_{\text{ganado}} = Q_{\text{perdido}}$, incluyendo el agua del hielo, que se calienta de $0\ {}^\circ\text{C}$ a $T_e$. |
| $Q_{\text{disp}} = Q_{\text{nec}}$ | Se funde justo todo y $T_e = 0\ {}^\circ\text{C}$. |
| $Q_{\text{disp}} < Q_{\text{nec}}$ | No se funde todo y $T_e = 0\ {}^\circ\text{C}$. Lo que sobra de $Q_{\text{disp}}$, después de llevar el hielo a $0\ {}^\circ\text{C}$, funde $\dfrac{\text{sobra}}{80}$ gramos. |

> **Ejemplo:** $100\ \text{g}$ de hielo a $-20\ {}^\circ\text{C}$ con $180\ \text{g}$ de agua a $30\ {}^\circ\text{C}$. El agua puede ceder $Q_{\text{disp}} = 180 \times 30 = 5\,400\ \text{cal}$. El hielo pide $Q_{\text{nec}} = 100(0{,}5)(20) + 100(80) = 1\,000 + 8\,000 = 9\,000\ \text{cal}$. Como $5\,400 < 9\,000$, $T_e = 0\ {}^\circ\text{C}$. Después de calentar el hielo sobran $5\,400 - 1\,000 = 4\,400\ \text{cal}$, que funden $\dfrac{4\,400}{80} = 55\ \text{g}$. Quedan $45\ \text{g}$ de hielo y $180 + 55 = 235\ \text{g}$ de agua líquida.

@fig {"t":"bar","cats":["cede el agua","pide el hielo"],"vals":[5400,9000],"ylabel":"cal","cap":"El agua no alcanza a fundir todo el hielo"}

> **Ojo:** la masa de agua líquida al final es el agua inicial **más** el hielo que se fundió. No la confundas con el hielo que queda.

@teoria Mezclas con vapor y el método del agua a 0 °C
El vapor a $100\ {}^\circ\text{C}$ cede muchísimo calor al condensarse: $540\ \text{cal}$ por gramo, y luego el agua que resulta todavía se enfría. Se resuelve igual que con hielo: primero se ve si todo el vapor se condensa.

Hay un método de academia que resuelve **cualquier** mezcla de agua, hielo y vapor de una sola vez. Toma como referencia el agua **líquida a $0\ {}^\circ\text{C}$** y anota cuánto «aporta» cada sustancia respecto de ese estado:

| Sustancia (masa $m$) | Aporte (en cal) |
|---|---|
| Agua líquida a $T$ | $+m\,T$ |
| Hielo a $T \le 0\ {}^\circ\text{C}$ | $-m\,(80 + 0{,}5\,\lvert T \rvert)$ |
| Vapor a $100\ {}^\circ\text{C}$ | $+640\,m$ |
| Vapor a $T > 100\ {}^\circ\text{C}$ | $+m\,[640 + 0{,}5\,(T - 100)]$ |

Suma los aportes ($S$) y las masas ($M$, incluido el equivalente en agua del calorímetro). Luego:

| Si $S$ cumple… | Estado final |
|---|---|
| $0 \le S \le 100\,M$ | Todo es agua líquida y $T_e = \dfrac{S}{M}$. |
| $-80\,M \le S < 0$ | $T_e = 0\ {}^\circ\text{C}$ y quedan $\dfrac{-S}{80}$ gramos de hielo. |
| $100\,M < S \le 640\,M$ | $T_e = 100\ {}^\circ\text{C}$ y quedan $\dfrac{S - 100\,M}{540}$ gramos de vapor. |

> **Ejemplo:** $10\ \text{g}$ de vapor a $100\ {}^\circ\text{C}$ con $90\ \text{g}$ de agua a $10\ {}^\circ\text{C}$: $S = 640(10) + 90(10) = 7\,300$ y $M = 100$. Como $7\,300$ está entre $0$ y $10\,000$, todo queda líquido y $T_e = \dfrac{7\,300}{100} = 73\ {}^\circ\text{C}$. Comprueba: el vapor cede $10(540) + 10(100 - 73) = 5\,670\ \text{cal}$ y el agua gana $90(73 - 10) = 5\,670\ \text{cal}$.

> **Recuerda:** el método no reemplaza entender las etapas; úsalo para ir rápido y para comprobar. El aporte del calorímetro es su equivalente en agua por su temperatura.

@formulas
- Equivalencia: $1\ \text{cal} \approx 4{,}2\ \text{J}$; $\quad 1\ \text{kcal} = 1\,000\ \text{cal}$
- Calor sensible: $Q = m\,c_e\,\Delta T$
- Capacidad calorífica: $C = m\,c_e = \dfrac{Q}{\Delta T}$; equivalente en agua: $m_{\text{eq}} = \dfrac{C}{1\ \text{cal/g}\,{}^\circ\text{C}}$
- Equilibrio: $Q_{\text{ganado}} = Q_{\text{perdido}}$; sin cambios de fase, $T_e = \dfrac{\sum m\,c_e\,T}{\sum m\,c_e}$
- Calor latente: $Q = m\,L$, con $L_f = 80\ \text{cal/g}$ (a $0\ {}^\circ\text{C}$) y $L_v = 540\ \text{cal/g}$ (a $100\ {}^\circ\text{C}$)
- Calores específicos: $c_{\text{agua}} = 1$, $\ c_{\text{hielo}} = c_{\text{vapor}} = 0{,}5\ \text{cal/g}\,{}^\circ\text{C}$
- Método del agua a $0\ {}^\circ\text{C}$: aportes $+mT$ (agua), $-m(80 + 0{,}5\lvert T\rvert)$ (hielo), $+640\,m$ (vapor a $100\ {}^\circ\text{C}$); si $0 \le S \le 100M$, $T_e = \dfrac{S}{M}$

@errores
- Suponer que todo el hielo se funde sin comprobarlo, y obtener una temperatura final negativa o absurda.
- Olvidar calentar el hielo hasta $0\ {}^\circ\text{C}$ antes de fundirlo, o no calentar después el agua que resulta del hielo.
- Usar $c_e = 1$ para el hielo o el vapor: es $0{,}5$.
- Olvidar el calor latente de condensación del vapor ($540\ \text{cal/g}$), que es el término más grande.
- Contar como agua líquida final solo el agua inicial y no sumarle el hielo fundido.
- Restar al revés y obtener calores negativos en $Q_{\text{ganado}} = Q_{\text{perdido}}$.
- Olvidar el calorímetro cuando el problema da su masa o su capacidad calorífica.
- Mezclar calorías con joules: $1\ \text{cal} \approx 4{,}2\ \text{J}$.

@ejemplo De la teoría al ejercicio: calor específico de un metal
@q
Un calorímetro de equivalente en agua $40\ \text{g}$ contiene $160\ \text{g}$ de agua a $20\ {}^\circ\text{C}$. Se introduce un bloque metálico de $500\ \text{g}$ a $100\ {}^\circ\text{C}$ y la temperatura de equilibrio resulta $36\ {}^\circ\text{C}$. ¿Cuál es el calor específico del metal?
@idea
Es un problema de **Equilibrio térmico: calor ganado igual a calor perdido** con calorímetro. El dato «equivalente en agua $40\ \text{g}$» (tarjeta **Capacidad calorífica y calorímetro**) dice que el vaso cuenta como $40\ \text{g}$ más de agua.
@trad
Esquema: ganan calor el agua y el calorímetro, $160 + 40 = 200\ \text{g}$ de agua equivalente, de $20\ {}^\circ\text{C}$ a $36\ {}^\circ\text{C}$. Pierde calor el metal, $500\ \text{g}$, de $100\ {}^\circ\text{C}$ a $36\ {}^\circ\text{C}$.

Ley: $Q_{\text{ganado}} = Q_{\text{perdido}}$.

Reemplaza: $200\ \text{g} \times 1\ \tfrac{\text{cal}}{\text{g}\,{}^\circ\text{C}} \times 16\ {}^\circ\text{C} = 500\ \text{g} \times c_e \times 64\ {}^\circ\text{C}$, o sea, $3\,200 = 32\,000\,c_e$.

**Respuesta: $c_e = 0{,}1\ \text{cal/g}\,{}^\circ\text{C}$.**
@fast
Iguala «capacidad por variación» de cada lado: $200 \times 16 = (500\,c_e) \times 64$. Simplifica antes de multiplicar: $200 \times 16 = 3\,200$ y $500 \times 64 = 32\,000$, así que $c_e = \dfrac{1}{10}$.

@ejemplo De la teoría al ejercicio: hielo bajo cero con agua tibia
@q
En un recipiente de capacidad calorífica despreciable hay $180\ \text{g}$ de agua a $40\ {}^\circ\text{C}$. Se agregan $20\ \text{g}$ de hielo a $-10\ {}^\circ\text{C}$. ¿Cuál es la temperatura de equilibrio? ($c_{\text{hielo}} = 0{,}5\ \text{cal/g}\,{}^\circ\text{C}$; $L_f = 80\ \text{cal/g}$)
@idea
Hay hielo: lo primero es la pregunta de **Mezclas con hielo: ¿se funde todo?** Después, si se funde todo, se plantea **Equilibrio térmico: calor ganado igual a calor perdido** con las tres etapas del hielo (**Cambios de fase y calor latente**).
@trad
Esquema: el hielo ($20\ \text{g}$) gana calor en tres etapas: de $-10$ a $0\ {}^\circ\text{C}$, fusión, y de $0\ {}^\circ\text{C}$ a $T_e$. El agua ($180\ \text{g}$) pierde calor de $40\ {}^\circ\text{C}$ a $T_e$.

¿Se funde todo? El agua puede ceder hasta $180 \times 40 = 7\,200\ \text{cal}$; el hielo pide $20(0{,}5)(10) + 20(80) = 100 + 1\,600 = 1\,700\ \text{cal}$. Como $7\,200 > 1\,700$, se funde todo y $T_e > 0$.

Ley: $Q_{\text{ganado}} = Q_{\text{perdido}}$, es decir, $100 + 1\,600 + 20(1)(T_e - 0) = 180(1)(40 - T_e)$.

Reemplaza y despeja: $1\,700 + 20\,T_e = 7\,200 - 180\,T_e \Rightarrow 200\,T_e = 5\,500 \Rightarrow T_e = 27{,}5\ {}^\circ\text{C}$. Comprueba: el hielo gana $1\,700 + 550 = 2\,250\ \text{cal}$ y el agua pierde $180 \times 12{,}5 = 2\,250\ \text{cal}$.

**Respuesta: $T_e = 27{,}5\ {}^\circ\text{C}$.**
@fast
Método del agua a $0\ {}^\circ\text{C}$: $S = 180(40) - 20(80 + 5) = 7\,200 - 1\,700 = 5\,500$ y $M = 200$. Como $S$ está entre $0$ y $100M$, $T_e = \dfrac{5\,500}{200} = 27{,}5\ {}^\circ\text{C}$.

@ejemplo De la teoría al ejercicio: vapor que funde hielo
@q
Se hacen pasar $20\ \text{g}$ de vapor de agua a $100\ {}^\circ\text{C}$ por un recipiente aislado que contiene $100\ \text{g}$ de hielo a $0\ {}^\circ\text{C}$. ¿Cuál es la temperatura final? ($L_f = 80\ \text{cal/g}$; $L_v = 540\ \text{cal/g}$)
@idea
Es **Mezclas con vapor y el método del agua a 0 °C**: hay que ver si el vapor alcanza para fundir todo el hielo y luego aplicar **Equilibrio térmico: calor ganado igual a calor perdido** con cambios de fase de los dos lados.
@trad
Esquema: el vapor ($20\ \text{g}$) cede calor al condensarse y luego al enfriarse de $100\ {}^\circ\text{C}$ a $T_e$. El hielo ($100\ \text{g}$, ya a $0\ {}^\circ\text{C}$) gana calor al fundirse y luego al calentarse de $0$ a $T_e$.

¿Se funde todo? El vapor, hasta quedar como agua a $0\ {}^\circ\text{C}$, puede ceder $20(540) + 20(100) = 12\,800\ \text{cal}$; fundir el hielo pide $100(80) = 8\,000\ \text{cal}$. Alcanza: todo queda líquido.

Ley: $20(540) + 20(100 - T_e) = 100(80) + 100\,T_e$.

Despeja: $10\,800 + 2\,000 - 20\,T_e = 8\,000 + 100\,T_e \Rightarrow 4\,800 = 120\,T_e \Rightarrow T_e = 40\ {}^\circ\text{C}$. Comprueba: el vapor cede $10\,800 + 20(60) = 12\,000\ \text{cal}$ y el hielo gana $8\,000 + 100(40) = 12\,000\ \text{cal}$.

**Respuesta: $T_e = 40\ {}^\circ\text{C}$.**
@fast
$S = 640(20) - 80(100) = 12\,800 - 8\,000 = 4\,800$ y $M = 120$: $T_e = \dfrac{4\,800}{120} = 40\ {}^\circ\text{C}$. Fíjate en que $20\ \text{g}$ de vapor bastan para fundir $100\ \text{g}$ de hielo y aún calentarlo: el $540$ pesa mucho.

@ejercicio
id: f2-calor-e01
nivel: 1
diag: si
@q
¿Cuánto calor se necesita para calentar $500\ \text{g}$ de agua desde $15\ {}^\circ\text{C}$ hasta $75\ {}^\circ\text{C}$?
@opts
A) $37{,}5\ \text{kcal}$
B) $7{,}5\ \text{kcal}$
C) $30\ \text{kcal}$
D) $45\ \text{kcal}$
E) $300\ \text{kcal}$
@ans C
@idea
Es **Calor sensible y calor específico**: el agua solo cambia de temperatura, sin cambiar de fase. Se usa $Q = m\,c_e\,\Delta T$ con $c_e = 1\ \text{cal/g}\,{}^\circ\text{C}$.
@pista
$\Delta T$ es la diferencia entre la temperatura final y la inicial.
@trad
Esquema: $m = 500\ \text{g}$ de agua; $\Delta T = 75 - 15 = 60\ {}^\circ\text{C}$; $c_e = 1\ \text{cal/g}\,{}^\circ\text{C}$.

Ley: $Q = m\,c_e\,\Delta T$.

Reemplaza: $Q = 500\ \text{g} \times 1\ \tfrac{\text{cal}}{\text{g}\,{}^\circ\text{C}} \times 60\ {}^\circ\text{C} = 30\,000\ \text{cal} = 30\ \text{kcal}$.

**Respuesta: $30\ \text{kcal}$ (C).** La A usa la temperatura final ($75$) en vez de $\Delta T$; la B usa la inicial; la D suma las temperaturas en vez de restarlas ($500 \times 90$); la E se equivoca al pasar de cal a kcal.
@fast
Con agua, $Q$ en calorías es masa por grados: $500 \times 60 = 30\,000\ \text{cal}$. Divide entre $1\,000$ para tener kcal.

@ejercicio
id: f2-calor-e02
nivel: 1
@q
Indica si cada proposición es verdadera (V) o falsa (F):

I. La capacidad calorífica de un cuerpo depende de su masa.
II. Dos bloques de hierro de distinta masa tienen el mismo calor específico.
III. Mientras el hielo se funde a $0\ {}^\circ\text{C}$, su temperatura aumenta porque recibe calor.
@opts
A) VVV
B) VFV
C) FVF
D) VVF
E) FFF
@ans D
@idea
Se usan dos tarjetas: **Capacidad calorífica y calorímetro** (el calor específico es del material; la capacidad calorífica, del cuerpo) y **Cambios de fase y calor latente** (durante un cambio de fase la temperatura no cambia).
@pista
Recuerda $C = m\,c_e$. ¿Qué pasa con la temperatura mientras dura un cambio de fase?
@trad
Esquema: compara las definiciones: $c_e$ (de la sustancia) y $C = m\,c_e$ (del cuerpo).

I. $C = m\,c_e$: si la masa cambia, cambia $C$. **Verdadera.**

II. El calor específico depende solo del material, no de la cantidad: los dos bloques tienen $c_e = 0{,}11\ \text{cal/g}\,{}^\circ\text{C}$. **Verdadera.**

III. Durante la fusión, el calor que recibe el hielo se usa en cambiar de fase y la temperatura se queda en $0\ {}^\circ\text{C}$. **Falsa.**

**Respuesta: VVF (D).**
@fast
I y II son las dos caras de la misma idea: $c_e$ es del material, $C$ es del cuerpo. La III es el error clásico: en los tramos horizontales de la gráfica $T$–$Q$ la temperatura no cambia.

@ejercicio
id: f2-calor-e03
nivel: 2
diag: si
@q
Un bloque metálico de $400\ \text{g}$ ($c_e = 0{,}1\ \text{cal/g}\,{}^\circ\text{C}$) a $200\ {}^\circ\text{C}$ se sumerge en $360\ \text{g}$ de agua a $20\ {}^\circ\text{C}$, dentro de un recipiente aislado de capacidad calorífica despreciable. ¿Cuál es la temperatura de equilibrio?
@opts
A) $38\ {}^\circ\text{C}$
B) $114{,}7\ {}^\circ\text{C}$
C) $42{,}2\ {}^\circ\text{C}$
D) $110\ {}^\circ\text{C}$
E) $185{,}1\ {}^\circ\text{C}$
@ans A
@idea
Es **Equilibrio térmico: calor ganado igual a calor perdido**. Las masas y los calores específicos son distintos, así que $T_e$ no es el promedio simple: pesa más el que tiene más capacidad calorífica ($m\,c_e$).
@pista
Calcula la capacidad calorífica de cada cuerpo: metal $400 \times 0{,}1$ y agua $360 \times 1$.
@trad
Esquema: pierde calor el metal, de $200\ {}^\circ\text{C}$ a $T_e$, con $C_1 = 400 \times 0{,}1 = 40\ \text{cal/}{}^\circ\text{C}$. Gana calor el agua, de $20\ {}^\circ\text{C}$ a $T_e$, con $C_2 = 360 \times 1 = 360\ \text{cal/}{}^\circ\text{C}$.

Ley: $Q_{\text{perdido}} = Q_{\text{ganado}}$: $40\,(200 - T_e) = 360\,(T_e - 20)$.

Reemplaza y despeja: $8\,000 - 40\,T_e = 360\,T_e - 7\,200 \Rightarrow 400\,T_e = 15\,200 \Rightarrow T_e = 38\ {}^\circ\text{C}$.

**Respuesta: $38\ {}^\circ\text{C}$ (A).** La D es el promedio simple; la B ignora los calores específicos y promedia solo con las masas; la E intercambia los $c_e$; la C supone que el metal entrega todo su calor hasta $0\ {}^\circ\text{C}$.
@fast
Promedio ponderado por capacidades: $T_e = \dfrac{40(200) + 360(20)}{40 + 360} = \dfrac{8\,000 + 7\,200}{400} = 38\ {}^\circ\text{C}$. El agua tiene 9 veces más capacidad, así que $T_e$ queda muy cerca de $20$.

@ejercicio
id: f2-calor-e04
nivel: 2
@q
Para bañarse, Luis quiere $14\ \text{L}$ de agua a $40\ {}^\circ\text{C}$. Mezcla agua caliente de la terma, a $80\ {}^\circ\text{C}$, con agua fría del caño, a $10\ {}^\circ\text{C}$. ¿Cuántos litros de agua caliente necesita? Desprecia las pérdidas de calor.
@opts
A) $8\ \text{L}$
B) $7\ \text{L}$
C) $5\ \text{L}$
D) $4\ \text{L}$
E) $6\ \text{L}$
@ans E
@idea
Es **Equilibrio térmico: calor ganado igual a calor perdido** al revés: se conoce $T_e$ y se busca una masa. Cada litro de agua tiene $1\ \text{kg} = 1\,000\ \text{g}$, así que se puede trabajar directamente en litros.
@pista
Si usa $x$ litros de agua caliente, usa $14 - x$ de agua fría.
@trad
Esquema: $x$ litros de agua caliente bajan de $80$ a $40\ {}^\circ\text{C}$ ($\Delta T = 40$); $14 - x$ litros de agua fría suben de $10$ a $40\ {}^\circ\text{C}$ ($\Delta T = 30$).

Ley: $Q_{\text{perdido}} = Q_{\text{ganado}}$: $x \cdot 40 = (14 - x) \cdot 30$ (las masas en litros, porque $c_e$ y el factor $1\,000$ se cancelan).

Despeja: $40x = 420 - 30x \Rightarrow 70x = 420 \Rightarrow x = 6\ \text{L}$. Comprueba: $6 \times 40 = 240$ y $8 \times 30 = 240$.

**Respuesta: $6\ \text{L}$ (E).** La A es el agua **fría** ($8\ \text{L}$): sale si repartes las masas en la misma proporción que las diferencias de temperatura, cuando va al revés. La B reparte en partes iguales.
@fast
Las masas son inversamente proporcionales a los saltos de temperatura: caliente : fría $= 30 : 40 = 3 : 4$. Los $14\ \text{L}$ se reparten en $7$ partes de $2\ \text{L}$: $6\ \text{L}$ de caliente y $8\ \text{L}$ de fría.

@ejercicio
id: f2-calor-e05
nivel: 2
@q
En un recipiente de capacidad calorífica despreciable se mezclan $50\ \text{g}$ de hielo a $0\ {}^\circ\text{C}$ con $200\ \text{g}$ de agua a $60\ {}^\circ\text{C}$. ¿Cuál es la temperatura de equilibrio? ($L_f = 80\ \text{cal/g}$)
@opts
A) $48\ {}^\circ\text{C}$
B) $32\ {}^\circ\text{C}$
C) $40\ {}^\circ\text{C}$
D) $0\ {}^\circ\text{C}$
E) $30\ {}^\circ\text{C}$
@ans B
@idea
Primero, **Mezclas con hielo: ¿se funde todo?** Después, **Equilibrio térmico: calor ganado igual a calor perdido**, sin olvidar que el agua que sale del hielo también se calienta.
@pista
El agua puede ceder hasta $200 \times 60$ calorías; el hielo necesita $50 \times 80$ para fundirse.
@trad
Esquema: el hielo ($50\ \text{g}$ a $0\ {}^\circ\text{C}$) se funde y luego, ya como agua, sube de $0$ a $T_e$. El agua ($200\ \text{g}$) baja de $60\ {}^\circ\text{C}$ a $T_e$.

¿Se funde todo? $Q_{\text{disp}} = 200 \times 60 = 12\,000\ \text{cal}$ y $Q_{\text{nec}} = 50 \times 80 = 4\,000\ \text{cal}$. Sí: se funde todo.

Ley: $50(80) + 50(1)(T_e - 0) = 200(1)(60 - T_e)$.

Despeja: $4\,000 + 50\,T_e = 12\,000 - 200\,T_e \Rightarrow 250\,T_e = 8\,000 \Rightarrow T_e = 32\ {}^\circ\text{C}$.

**Respuesta: $32\ {}^\circ\text{C}$ (B).** La A olvida el calor latente (mezcla como si fuera agua a $0\ {}^\circ\text{C}$); la C funde el hielo pero no calienta el agua que resulta; la E es el promedio simple de $0$ y $60$.
@fast
$S = 200(60) - 50(80) = 12\,000 - 4\,000 = 8\,000$ y $M = 250$: $T_e = \dfrac{8\,000}{250} = 32\ {}^\circ\text{C}$.

@ejercicio
id: f2-calor-e06
nivel: 2
@q
En un recipiente de capacidad calorífica despreciable hay $120\ \text{g}$ de agua a $30\ {}^\circ\text{C}$. Se agregan $80\ \text{g}$ de hielo a $-10\ {}^\circ\text{C}$. Cuando se alcanza el equilibrio, ¿qué masa de agua líquida hay en el recipiente? ($c_{\text{hielo}} = 0{,}5\ \text{cal/g}\,{}^\circ\text{C}$; $L_f = 80\ \text{cal/g}$)
@opts
A) $40\ \text{g}$
B) $200\ \text{g}$
C) $160\ \text{g}$
D) $165\ \text{g}$
E) $155\ \text{g}$
@ans C
@idea
Es el modelo de **Mezclas con hielo: ¿se funde todo?** La comparación entre el calor que puede dar el agua y el que pide el hielo decide todo; si no alcanza, $T_e = 0\ {}^\circ\text{C}$ y hay que ver cuánto hielo se fundió.
@pista
Compara $120 \times 30$ con $80(0{,}5)(10) + 80(80)$. Si el agua no alcanza, ¿cuántos gramos funde lo que sobra después de calentar el hielo hasta $0\ {}^\circ\text{C}$?
@trad
Esquema: el agua ($120\ \text{g}$) baja de $30\ {}^\circ\text{C}$ hacia $0\ {}^\circ\text{C}$; el hielo ($80\ \text{g}$) sube de $-10\ {}^\circ\text{C}$ a $0\ {}^\circ\text{C}$ y empieza a fundirse.

¿Se funde todo? $Q_{\text{disp}} = 120 \times 30 = 3\,600\ \text{cal}$ y $Q_{\text{nec}} = 80(0{,}5)(10) + 80(80) = 400 + 6\,400 = 6\,800\ \text{cal}$. Como $3\,600 < 6\,800$, no se funde todo y $T_e = 0\ {}^\circ\text{C}$.

Ley: el calor que sobra después de calentar el hielo funde $m = \dfrac{Q}{L_f}$: sobran $3\,600 - 400 = 3\,200\ \text{cal}$, que funden $\dfrac{3\,200}{80} = 40\ \text{g}$.

Agua líquida final: $120 + 40 = 160\ \text{g}$ (y quedan $40\ \text{g}$ de hielo).

**Respuesta: $160\ \text{g}$ (C).** La B supone que se funde todo; la D olvida calentar el hielo de $-10$ a $0\ {}^\circ\text{C}$ (funde $45\ \text{g}$); la E usa $c_e = 1$ para el hielo; la A es solo la masa fundida.
@fast
$S = 120(30) - 80(80 + 5) = 3\,600 - 6\,800 = -3\,200$. Es negativo: $T_e = 0\ {}^\circ\text{C}$ y quedan $\dfrac{3\,200}{80} = 40\ \text{g}$ de hielo. Líquida: $200 - 40 = 160\ \text{g}$.

@ejercicio
id: f2-calor-e07
nivel: 3
@q
Se hacen pasar $10\ \text{g}$ de vapor de agua a $120\ {}^\circ\text{C}$ por $140\ \text{g}$ de agua a $20\ {}^\circ\text{C}$, en un recipiente aislado de capacidad calorífica despreciable. Todo el vapor se condensa. ¿Cuál es la temperatura final? ($c_{\text{vapor}} = 0{,}5\ \text{cal/g}\,{}^\circ\text{C}$; $L_v = 540\ \text{cal/g}$)
@opts
A) $26\ {}^\circ\text{C}$
B) $59{,}3\ {}^\circ\text{C}$
C) $100\ {}^\circ\text{C}$
D) $61{,}3\ {}^\circ\text{C}$
E) $62\ {}^\circ\text{C}$
@ans E
@idea
Es **Mezclas con vapor y el método del agua a 0 °C**: el vapor cede calor en **tres** etapas (se enfría como vapor de $120$ a $100\ {}^\circ\text{C}$, se condensa y el agua que resulta se enfría hasta $T_e$). El dato «a $120\ {}^\circ\text{C}$» es el que agrega la primera etapa.
@pista
El vapor cede $10(0{,}5)(20) + 10(540) + 10(1)(100 - T_e)$.
@trad
Esquema: el vapor ($10\ \text{g}$) pierde calor de $120$ a $100\ {}^\circ\text{C}$ como vapor, luego al condensarse y luego como agua de $100\ {}^\circ\text{C}$ a $T_e$. El agua ($140\ \text{g}$) gana calor de $20\ {}^\circ\text{C}$ a $T_e$.

Ley: $Q_{\text{perdido}} = Q_{\text{ganado}}$: $10(0{,}5)(20) + 10(540) + 10(100 - T_e) = 140(T_e - 20)$.

Reemplaza: $100 + 5\,400 + 1\,000 - 10\,T_e = 140\,T_e - 2\,800 \Rightarrow 9\,300 = 150\,T_e \Rightarrow T_e = 62\ {}^\circ\text{C}$.

Comprueba: el vapor cede $100 + 5\,400 + 10(38) = 5\,880\ \text{cal}$ y el agua gana $140 \times 42 = 5\,880\ \text{cal}$.

**Respuesta: $62\ {}^\circ\text{C}$ (E).** La D trata el vapor como si estuviera a $100\ {}^\circ\text{C}$; la B olvida enfriar el agua condensada; la A olvida el calor latente.
@fast
$S = 140(20) + 10\,[640 + 0{,}5(20)] = 2\,800 + 6\,500 = 9\,300$ y $M = 150$: $T_e = \dfrac{9\,300}{150} = 62\ {}^\circ\text{C}$.

@ejercicio
id: f2-calor-e08
nivel: 3
@q
La gráfica muestra cómo cambia la temperatura de $50\ \text{g}$ de una sustancia, inicialmente sólida, según el calor que recibe. ¿Cuál es su calor latente de fusión y cuál es su calor específico en estado líquido?

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[8.6,0],"_y":[0,6.8],"_p0":[0,1],"_p1":[3,4],"_p2":[5,4],"_p3":[7.4,6],"_k1":[0,4],"_k2":[0,6],"_q1":[3,0],"_q2":[5,0],"_q3":[7.4,0]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_k1","_p1","dash"],["_k2","_p3","dash"],["_p1","_q1","dash"],["_p2","_q2","dash"],["_p3","_q3","dash"]],"txt":[{"at":[-0.45,1],"t":"20"},{"at":[-0.45,4],"t":"80"},{"at":[-0.55,6],"t":"120"},{"at":[3,-0.4],"t":"1500"},{"at":[5,-0.4],"t":"2500"},{"at":[7.4,-0.4],"t":"3700"},{"at":[8.3,0.4],"t":"Q (cal)"},{"at":[0.85,6.85],"t":"T (°C)"}],"w":320}
@opts
A) $20\ \text{cal/g}$ y $0{,}6\ \text{cal/g}\,{}^\circ\text{C}$
B) $50\ \text{cal/g}$ y $0{,}6\ \text{cal/g}\,{}^\circ\text{C}$
C) $20\ \text{cal/g}$ y $0{,}2\ \text{cal/g}\,{}^\circ\text{C}$
D) $50\ \text{cal/g}$ y $1{,}85\ \text{cal/g}\,{}^\circ\text{C}$
E) $20\ \text{cal/g}$ y $0{,}5\ \text{cal/g}\,{}^\circ\text{C}$
@ans A
@idea
En una gráfica $T$–$Q$ (tarjeta **Cambios de fase y calor latente**), el tramo **horizontal** es el cambio de fase: su ancho es $m\,L$. Los tramos inclinados son calor sensible (**Calor sensible y calor específico**): su ancho es $m\,c_e\,\Delta T$.
@pista
Lee en el eje $Q$ cuánto calor corresponde a cada tramo: no uses el valor acumulado, usa la diferencia.
@trad
Esquema: tramo sólido de $0$ a $1\,500\ \text{cal}$ (sube de $20$ a $80\ {}^\circ\text{C}$); tramo horizontal (fusión a $80\ {}^\circ\text{C}$) de $1\,500$ a $2\,500\ \text{cal}$; tramo líquido de $2\,500$ a $3\,700\ \text{cal}$ (sube de $80$ a $120\ {}^\circ\text{C}$).

Fusión: $Q = m\,L$, con $Q = 2\,500 - 1\,500 = 1\,000\ \text{cal}$: $L = \dfrac{1\,000\ \text{cal}}{50\ \text{g}} = 20\ \text{cal/g}$.

Líquido: $Q = m\,c_e\,\Delta T$, con $Q = 3\,700 - 2\,500 = 1\,200\ \text{cal}$ y $\Delta T = 120 - 80 = 40\ {}^\circ\text{C}$: $c_e = \dfrac{1\,200}{50 \times 40} = 0{,}6\ \text{cal/g}\,{}^\circ\text{C}$.

**Respuesta: $20\ \text{cal/g}$ y $0{,}6\ \text{cal/g}\,{}^\circ\text{C}$ (A).** La B usa $2\,500$ (el valor acumulado) en vez de $1\,000$; la C usa $120$ en vez de $\Delta T = 40$; la E es el calor específico del **sólido**: $\dfrac{1\,500}{50 \times 60} = 0{,}5$.
@fast
Cada tramo se lee por su **ancho** en el eje $Q$: fusión $1\,000\ \text{cal}$ entre $50\ \text{g}$ da $20$; líquido $1\,200\ \text{cal}$ entre $50 \times 40 = 2\,000$ da $0{,}6$.
