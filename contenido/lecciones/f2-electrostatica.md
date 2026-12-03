@leccion f2-electrostatica
titulo: Carga eléctrica, ley de Coulomb y campo eléctrico
resumen: Aprenderás cómo se cargan los cuerpos, a calcular la fuerza entre cargas con la ley de Coulomb y el campo eléctrico en un punto, y a resolver equilibrios con fuerzas eléctricas, que es como la UNCP suele preguntar este tema.
prerrequisitos: f1-vectores, f1-estatica, nv-potencias

@examen
La electrostática sale casi todos los años en la UNCP, y muchas veces **combinada con estática**: esferas que cuelgan de hilos, resortes o poleas que se equilibran con la fuerza de Coulomb. Los modelos que se repiten son:

- **Coulomb + equilibrio.** Dos esferas cargadas en una misma vertical, unidas por un hilo o por un resorte; una esfera colgada que es atraída por otra; un bloque que cuelga de una polea y se equilibra con la atracción entre dos cargas. Piden la tensión, la deformación del resorte o un peso.
- **Carga en un campo uniforme.** Una esferita colgada de un hilo dentro de un campo homogéneo: con el DCL (peso, tensión y $qE$) se halla $E$, la carga o el ángulo.
- **Campo eléctrico resultante.** Dos cargas cuyos campos en un punto son perpendiculares (Pitágoras, casi siempre con 3-4-5) o están en la misma recta (por ejemplo, en el punto medio). A veces la respuesta se da con vectores unitarios, como $-120\,\vec{i}\ \text{kN/C}$.
- **Conceptos.** Cuantización ($q = ne$), conservación de la carga al tocarse dos esferas, sentido de las fuerzas y del campo.

La clave casi siempre es el **DCL**: dibuja todas las fuerzas, incluida la eléctrica con su sentido correcto (atracción o repulsión), y recién después plantea el equilibrio.

@teoria Carga eléctrica: cuantización y conservación
Hay dos clases de carga, **positiva** y **negativa**: cargas del mismo signo se repelen y de signo contrario se atraen. Un cuerpo neutro tiene tantos protones como electrones; se **carga** cuando gana electrones (queda negativo) o los pierde (queda positivo). En los sólidos solo se mueven los electrones. Se carga por **frotamiento**, por **contacto** o por **inducción** (acercando un cuerpo cargado sin tocarlo).

**Cuantización:** toda carga es un múltiplo entero de la carga elemental.

$$q = \pm\,n\,e \qquad\qquad e = 1{,}6 \times 10^{-19}\ \text{C}$$

**Conservación:** en un sistema aislado la carga total no cambia; solo pasa de un cuerpo a otro. Si dos esferas conductoras **idénticas** se tocan, terminan con la misma carga: $\dfrac{q_1 + q_2}{2}$ cada una.

> **Ejemplo:** un cuerpo neutro pierde $5 \times 10^{12}$ electrones: queda con $q = +5 \times 10^{12} \times 1{,}6 \times 10^{-19} = +8 \times 10^{-7}\ \text{C} = +0{,}8\ \mu\text{C}$.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[1.9,0],"_c":[5.6,0],"_d":[7.5,0],"_p":[2.95,0],"_q":[4.55,0]},"circ":[{"c":"_a","r":0.75,"fill":true},{"c":"_b","r":0.75,"fill":true},{"c":"_c","r":0.75,"fill":true},{"c":"_d","r":0.75,"fill":true}],"seg":[["_p","_q","arrow"]],"txt":[{"at":[0,0],"t":"+8 µC"},{"at":[1.9,0],"t":"−2 µC"},{"at":[5.6,0],"t":"+3 µC"},{"at":[7.5,0],"t":"+3 µC"},{"at":[0.95,1.15],"t":"antes"},{"at":[6.55,1.15],"t":"después"},{"at":[3.75,0.4],"t":"contacto"}],"w":330,"cap":"Dos esferas idénticas se tocan: la carga total, +6 µC, se reparte por igual"}

> **Ejemplo:** dos esferas idénticas con $+8\ \mu\text{C}$ y $-2\ \mu\text{C}$ se tocan y se separan: cada una queda con $\dfrac{8 + (-2)}{2} = +3\ \mu\text{C}$. La carga total era $+6\ \mu\text{C}$ y sigue siendo $+6\ \mu\text{C}$.

> **Recuerda:** $1\ \mu\text{C} = 10^{-6}\ \text{C}$ (microcoulomb) y $1\ \text{nC} = 10^{-9}\ \text{C}$ (nanocoulomb). Al tocarse dos esferas pasan **electrones**, no protones.

@teoria Ley de Coulomb
Dos cargas puntuales se atraen o se repelen con una fuerza dirigida a lo largo de la recta que las une. Su módulo es:

$$F = k\,\frac{\lvert q_1 \rvert\,\lvert q_2 \rvert}{d^2} \qquad\qquad k = 9 \times 10^{9}\ \text{N}\cdot\text{m}^2/\text{C}^2$$

Es una pareja de acción y reacción: cada carga recibe una fuerza del **mismo módulo**, aunque sus cargas sean distintas.

@fig {"t":"geo","pts":{"_q1":[0,0],"_q2":[4,0],"_f1":[-0.35,0],"_f2":[-1.8,0],"_g1":[4.35,0],"_g2":[5.8,0],"_d1":[0,-0.8],"_d2":[4,-0.8]},"circ":[{"c":"_q1","r":0.3,"fill":true},{"c":"_q2","r":0.3,"fill":true}],"seg":[["_f1","_f2","force","F"],["_g1","_g2","force","F"],["_d1","_d2","dash"]],"len":[["_d1","_d2","d"]],"txt":[{"at":[0,0.75],"t":"q₁"},{"at":[4,0.75],"t":"q₂"}],"w":300,"cap":"Dos cargas del mismo signo se repelen con fuerzas iguales y opuestas"}

> **Ejemplo:** $q_1 = 2\ \mu\text{C}$ y $q_2 = 3\ \mu\text{C}$ a $3\ \text{cm}$: $F = \dfrac{9 \times 10^{9} \times 2 \times 10^{-6} \times 3 \times 10^{-6}}{(0{,}03)^2} = \dfrac{5{,}4 \times 10^{-2}}{9 \times 10^{-4}} = 60\ \text{N}$, de repulsión.

> **Truco:** $F$ es proporcional al producto de las cargas e inversamente proporcional al **cuadrado** de la distancia. Si la distancia se duplica, la fuerza se divide entre 4; si una carga se triplica, la fuerza se triplica.

> **Ojo:** en la fórmula van los **valores absolutos** de las cargas, en coulombs, y la distancia en metros. El sentido de la fuerza no sale de un signo menos: lo decides tú, por atracción o repulsión.

@teoria Fuerza eléctrica resultante
Si sobre una carga actúan varias, cada una ejerce su propia fuerza de Coulomb, como si las demás no existieran. La fuerza total es la **suma vectorial**:

1. Haz el DCL de la carga: una flecha por cada otra carga, hacia ella (atracción) o alejándose (repulsión).
2. Calcula el módulo de cada fuerza con Coulomb.
3. Suma como vectores: en la misma recta, suma o resta; si son perpendiculares, Pitágoras; en otro caso, descompón.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"_c":[6,0],"_f1":[3,-0.45],"_f2":[5,-0.45],"_g1":[3,-0.95],"_g2":[4,-0.95]},"circ":[{"c":"_a","r":0.15,"fill":true},{"c":"_b","r":0.15,"fill":true},{"c":"_c","r":0.15,"fill":true}],"txt":[{"at":[0,0.5],"t":"A (+4 µC)"},{"at":[3,0.5],"t":"B (+1 µC)"},{"at":[6,0.5],"t":"C (−2 µC)"}],"seg":[["_a","_c","dash"],["_f1","_f2","force","0,4 N"],["_g1","_g2","force","0,2 N"]],"w":320,"cap":"Fuerzas sobre la carga de B (AB = BC = 30 cm): la repulsión de A (0,4 N) y la atracción de C (0,2 N) apuntan hacia C"}

> **Ejemplo:** en una recta, $q_A = +4\ \mu\text{C}$, $q_B = +1\ \mu\text{C}$ a $30\ \text{cm}$ de $A$, y $q_C = -2\ \mu\text{C}$ a $30\ \text{cm}$ de $B$, del otro lado. Sobre $q_B$: $A$ la repele con $\dfrac{9 \times 10^9 \times 4 \times 10^{-6} \times 10^{-6}}{0{,}09} = 0{,}4\ \text{N}$ (alejándola de $A$, hacia $C$) y $C$ la atrae con $\dfrac{9 \times 10^9 \times 2 \times 10^{-6} \times 10^{-6}}{0{,}09} = 0{,}2\ \text{N}$ (hacia $C$). Como apuntan igual, se suman: $0{,}6\ \text{N}$ hacia $C$.

@teoria Campo eléctrico de una carga puntual
Una carga modifica el espacio a su alrededor: crea un **campo eléctrico**. Su intensidad en un punto es la fuerza que recibiría una carga de prueba positiva $q_0$ puesta allí, por unidad de carga:

$$\vec{E} = \frac{\vec{F}}{q_0} \quad (\text{en N/C}) \qquad\qquad E = k\,\frac{\lvert Q \rvert}{d^2}$$

- El campo de una carga **positiva** apunta **alejándose** de ella; el de una **negativa**, **hacia** ella.
- Una carga $q$ puesta en un campo $\vec{E}$ recibe $\vec{F} = q\,\vec{E}$: si $q > 0$, la fuerza va en el sentido del campo; si $q < 0$, en sentido contrario.
- Las **líneas de fuerza** salen de las cargas positivas y llegan a las negativas; donde están más juntas, el campo es más intenso.

@fig {"t":"geo","pts":{"_p":[0,0],"_n":[4.6,0],"_a0":[0.55,0],"_b0":[1.6,0],"_c0":[6.2,0],"_d0":[5.15,0],"_a1":[0.389,0.389],"_b1":[1.131,1.131],"_c1":[5.731,1.131],"_d1":[4.989,0.389],"_a2":[0,0.55],"_b2":[0,1.6],"_c2":[4.6,1.6],"_d2":[4.6,0.55],"_a3":[-0.389,0.389],"_b3":[-1.131,1.131],"_c3":[3.469,1.131],"_d3":[4.211,0.389],"_a4":[-0.55,0],"_b4":[-1.6,0],"_c4":[3,0],"_d4":[4.05,0],"_a5":[-0.389,-0.389],"_b5":[-1.131,-1.131],"_c5":[3.469,-1.131],"_d5":[4.211,-0.389],"_a6":[0,-0.55],"_b6":[0,-1.6],"_c6":[4.6,-1.6],"_d6":[4.6,-0.55],"_a7":[0.389,-0.389],"_b7":[1.131,-1.131],"_c7":[5.731,-1.131],"_d7":[4.989,-0.389]},"seg":[["_a0","_b0","arrow"],["_c0","_d0","arrow"],["_a1","_b1","arrow"],["_c1","_d1","arrow"],["_a2","_b2","arrow"],["_c2","_d2","arrow"],["_a3","_b3","arrow"],["_c3","_d3","arrow"],["_a4","_b4","arrow"],["_c4","_d4","arrow"],["_a5","_b5","arrow"],["_c5","_d5","arrow"],["_a6","_b6","arrow"],["_c6","_d6","arrow"],["_a7","_b7","arrow"],["_c7","_d7","arrow"]],"circ":[{"c":"_p","r":0.35,"fill":true},{"c":"_n","r":0.35,"fill":true}],"txt":[{"at":[0,0],"t":"+"},{"at":[4.6,0],"t":"−"}],"w":300,"cap":"El campo sale de la carga positiva y entra en la negativa"}

> **Ejemplo:** una carga $Q = 4\ \mu\text{C}$ crea a $30\ \text{cm}$ un campo $E = \dfrac{9 \times 10^9 \times 4 \times 10^{-6}}{(0{,}3)^2} = 4 \times 10^5\ \text{N/C}$, alejándose de $Q$. Si allí pones $q = -2\ \mu\text{C}$, recibe $F = 2 \times 10^{-6} \times 4 \times 10^5 = 0{,}8\ \text{N}$, **hacia** $Q$ (contra el campo, porque $q$ es negativa).

@teoria Campo eléctrico resultante
Si varias cargas crean campo en un punto, el campo total es la **suma vectorial** de los campos de cada una:

1. En el punto, dibuja el vector de cada carga: alejándose si es positiva, hacia ella si es negativa.
2. Calcula cada módulo con $E = k\dfrac{\lvert Q \rvert}{d^2}$.
3. Suma como vectores: en la misma recta, suma o resta; perpendiculares, $E = \sqrt{E_1^2 + E_2^2}$.

@fig {"t":"geo","pts":{"P":[0,0],"_e1":[0,3],"_e2":[4,0],"_e":[4,3]},"labpos":{"P":"SW"},"seg":[["P","_e1","force","E₁"],["P","_e2","force","E₂"],["P","_e","force","E"],["_e1","_e","dash"],["_e2","_e","dash"]],"w":220,"cap":"Campos perpendiculares de 3 × 10⁴ y 4 × 10⁴ N/C: el resultante mide 5 × 10⁴ N/C"}

> **Ejemplo:** en un punto, una carga crea $E_1 = 3 \times 10^4\ \text{N/C}$ y otra $E_2 = 4 \times 10^4\ \text{N/C}$, perpendiculares: $E = \sqrt{(3 \times 10^4)^2 + (4 \times 10^4)^2} = 5 \times 10^4\ \text{N/C}$. Es el triángulo 3-4-5.

**Punto de campo nulo.** Entre dos cargas del **mismo signo** hay un punto donde los campos se anulan. Para $q$ y $4q$ separadas $d$, a una distancia $x$ de $q$:

$$k\frac{q}{x^2} = k\frac{4q}{(d - x)^2} \;\Rightarrow\; d - x = 2x \;\Rightarrow\; x = \frac{d}{3}$$

> **Ejemplo:** con $q$ y $4q$ a $30\ \text{cm}$, el campo es nulo a $10\ \text{cm}$ de $q$ (y a $20\ \text{cm}$ de $4q$).

> **Truco:** el punto de campo nulo siempre está **más cerca de la carga menor**. Si las cargas son del mismo signo, está entre ellas; si son de signo contrario, está fuera del segmento, del lado de la carga menor.

@teoria Campo uniforme y fuerza sobre una carga
Entre dos placas paralelas con cargas opuestas el campo es **uniforme**: tiene el mismo módulo y la misma dirección en todos los puntos, de la placa positiva a la negativa. Sus líneas son paralelas e igualmente espaciadas.

Una carga $q$ de masa $m$ dentro de ese campo recibe una fuerza constante $F = \lvert q \rvert E$, igual que el peso es constante cerca del suelo. Por eso se mueve con aceleración constante:

$$a = \frac{\lvert q \rvert\,E}{m}$$

y su movimiento se resuelve como un MRUV o como un tiro parabólico.

@fig {"t":"geo","pts":{"_t1":[0,3],"_t2":[5,3],"_b1":[0,0],"_b2":[5,0],"_l1":[0.6,2.8],"_l2":[0.6,0.2],"_m1":[1.6,2.8],"_m2":[1.6,0.2],"_n1":[3.4,2.8],"_n2":[3.4,0.2],"_o1":[4.4,2.8],"_o2":[4.4,0.2],"_g":[2.5,1.5],"_u1":[2.5,1.68],"_u2":[2.5,2.5],"_d1":[2.5,1.32],"_d2":[2.5,0.5]},"seg":[["_t1","_t2","bold"],["_b1","_b2","bold"],["_l1","_l2","arrow"],["_m1","_m2","arrow"],["_n1","_n2","arrow"],["_o1","_o2","arrow"],["_u1","_u2","force","qE"],["_d1","_d2","force","mg"]],"circ":[{"c":"_g","r":0.18,"fill":true}],"txt":[{"at":[2.5,3.3],"t":"+ + + + + + + +"},{"at":[2.5,-0.35],"t":"− − − − − − − −"},{"at":[4.75,1.5],"t":"E"}],"w":280,"cap":"Gotita negativa en reposo: la fuerza eléctrica, contra el campo, equilibra al peso"}

> **Ejemplo:** en el experimento de Millikan, una gotita de aceite de $1{,}6 \times 10^{-15}\ \text{kg}$ queda en reposo en un campo de $5 \times 10^4\ \text{N/C}$ dirigido hacia abajo. La fuerza eléctrica debe ir hacia arriba, contra el campo: la gotita es **negativa**. Además $\lvert q \rvert E = mg$, así que $\lvert q \rvert = \dfrac{1{,}6 \times 10^{-15} \times 10}{5 \times 10^4} = 3{,}2 \times 10^{-19}\ \text{C}$: tiene $2$ electrones de más.

@teoria Equilibrio con fuerzas eléctricas
La fuerza eléctrica es una fuerza más en el DCL. Para un cuerpo en equilibrio:

1. Dibuja todas las fuerzas: peso, tensión, normal o fuerza elástica y la fuerza eléctrica (de Coulomb, o $qE$ si hay un campo).
2. Aplica la primera condición: $\sum \vec{F} = 0$.
3. Con tres fuerzas, usa el triángulo de fuerzas (3-4-5, 37° y 53°) o el teorema de Lami.

Para una esferita colgada de un hilo en un campo horizontal:

$$\tan\theta = \frac{qE}{mg} \qquad\qquad T = \sqrt{(mg)^2 + (qE)^2}$$

@fig {"t":"geo","pts":{"_c1":[1.4,4],"_c2":[-1.4,4],"_o":[0,4],"_v":[0,1.8],"_s":[1.8,1.6],"_w":[1.8,0],"_e":[3.0,1.6],"_t":[0.6,3.2],"_f1":[2.6,3.5],"_f2":[3.8,3.5],"_f3":[2.6,2.9],"_f4":[3.8,2.9]},"seg":[["_c1","_c2","ground"],["_o","_s"],["_o","_v","dash"],["_s","_w","force","mg"],["_s","_e","force","qE"],["_s","_t","force","T"],["_f1","_f2","arrow"],["_f3","_f4","arrow"]],"circ":[{"c":"_s","r":0.18,"fill":true}],"ang":[{"v":"_o","a":"_v","b":"_s","t":"37°"}],"txt":[{"at":[4.15,3.2],"t":"E"}],"w":260,"cap":"DCL de la esferita a escala: mg = 0,4 N, qE = 0,3 N y T = 0,5 N"}

> **Ejemplo:** una esferita de $40\ \text{g}$ ($mg = 0{,}4\ \text{N}$) con $q = 5\ \mu\text{C}$ cuelga en un campo horizontal de $6 \times 10^4\ \text{N/C}$. La fuerza eléctrica es $qE = 5 \times 10^{-6} \times 6 \times 10^4 = 0{,}3\ \text{N}$. Entonces $\tan\theta = \dfrac{0{,}3}{0{,}4} = \dfrac{3}{4}$, o sea $\theta = 37^\circ$, y $T = \sqrt{0{,}4^2 + 0{,}3^2} = 0{,}5\ \text{N}$.

> **Ojo:** si las fuerzas eléctricas son verticales (cargas en una misma vertical), se suman o restan directamente con el peso. Si te sale una tensión negativa, el hilo no podría estar tenso: revisa el sentido de la fuerza eléctrica.

@formulas
- Carga: $q = \pm n\,e$, con $e = 1{,}6 \times 10^{-19}\ \text{C}$; esferas idénticas en contacto: $\dfrac{q_1 + q_2}{2}$ cada una
- Coulomb: $F = k\dfrac{\lvert q_1\rvert\lvert q_2\rvert}{d^2}$, con $k = 9 \times 10^{9}\ \text{N}\cdot\text{m}^2/\text{C}^2$
- Campo: $\vec{E} = \dfrac{\vec{F}}{q_0}$; de una carga puntual, $E = k\dfrac{\lvert Q\rvert}{d^2}$ (sale de $+$, entra a $-$)
- Fuerza sobre una carga: $\vec{F} = q\,\vec{E}$ (en el sentido de $\vec{E}$ si $q > 0$)
- Campos perpendiculares: $E = \sqrt{E_1^2 + E_2^2}$; campo nulo entre $q$ y $4q$: a $\tfrac{d}{3}$ de $q$
- Campo uniforme: $a = \dfrac{\lvert q\rvert E}{m}$
- Esferita colgada en un campo horizontal: $\tan\theta = \dfrac{qE}{mg}$, $\ T = \sqrt{(mg)^2 + (qE)^2}$

@errores
- No convertir $\mu\text{C}$ a coulombs o centímetros a metros (el error es de $10^{6}$ o de $10^{4}$).
- Poner el signo de las cargas en la fórmula de Coulomb y obtener «fuerzas negativas»: usa valores absolutos y decide el sentido por atracción o repulsión.
- Olvidar elevar la distancia al cuadrado.
- Dibujar saliente el campo de una carga negativa: es entrante.
- Sumar como números campos o fuerzas perpendiculares u opuestos.
- En un equilibrio, olvidar el peso o la tensión en el DCL, o poner la fuerza eléctrica en el sentido contrario.
- Creer que una carga negativa recibe fuerza en el sentido del campo.
- Al tocarse dos esferas, sumar los valores absolutos de las cargas en vez de respetar sus signos.

@ejemplo De la teoría al ejercicio: esferas que se tocan
@q
Dos esferas metálicas idénticas tienen cargas de $+7\ \mu\text{C}$ y $-3\ \mu\text{C}$. Se ponen en contacto y luego se separan hasta quedar a $30\ \text{cm}$. a) ¿Cuántos electrones pasaron de una esfera a la otra, y en qué sentido? b) ¿Con qué fuerza interactúan al final?
@idea
Primero **Carga eléctrica: cuantización y conservación** (al tocarse se reparten la carga total; lo que cambia una esfera, dividido entre $e$, da los electrones) y después la **Ley de Coulomb** con las cargas finales.
@trad
Esquema: antes, $+7\ \mu\text{C}$ y $-3\ \mu\text{C}$; carga total $+4\ \mu\text{C}$. Después, cada una tiene $\dfrac{+7 + (-3)}{2} = +2\ \mu\text{C}$.

a) La esfera negativa pasa de $-3\ \mu\text{C}$ a $+2\ \mu\text{C}$: perdió $5\ \mu\text{C}$ de carga negativa, es decir, electrones. Ley: $n = \dfrac{\lvert \Delta q \rvert}{e} = \dfrac{5 \times 10^{-6}\ \text{C}}{1{,}6 \times 10^{-19}\ \text{C}} = 3{,}125 \times 10^{13}$ electrones, que pasaron de la esfera negativa a la positiva.

b) Ley de Coulomb con $q_1 = q_2 = 2\ \mu\text{C}$ y $d = 0{,}3\ \text{m}$: $F = \dfrac{9 \times 10^9 \times 2 \times 10^{-6} \times 2 \times 10^{-6}}{0{,}09} = \dfrac{3{,}6 \times 10^{-2}}{9 \times 10^{-2}} = 0{,}4\ \text{N}$.

**Respuesta: a) $3{,}125 \times 10^{13}$ electrones, de la esfera negativa a la positiva; b) $0{,}4\ \text{N}$, de repulsión (ahora las dos son positivas).**
@fast
Cada esfera termina con el promedio, $+2\ \mu\text{C}$. Con $d = 30\ \text{cm}$ conviene recordar que $\dfrac{k}{0{,}09} = 10^{11}$: $F = 10^{11} \times q_1 q_2 = 10^{11} \times 4 \times 10^{-12} = 0{,}4\ \text{N}$.

@ejemplo De la teoría al ejercicio: campo en el vértice de un triángulo
@q
En los extremos de los catetos de un triángulo rectángulo isósceles, de catetos de $30\ \text{cm}$, hay dos cargas: $q_1 = +3\ \mu\text{C}$ y $q_2 = -4\ \mu\text{C}$, colocadas como muestra la figura. Halla el campo eléctrico resultante en el vértice $P$ del ángulo recto.

@fig {"t":"geo","pts":{"P":[0,0],"q1":[0,3],"q2":[3,0]},"lab":{"q1":"","q2":""},"labpos":{"P":"SW"},"circ":[{"c":"q1","r":0.15,"fill":true},{"c":"q2","r":0.15,"fill":true}],"seg":[["P","q1","dash"],["P","q2","dash"],["q1","q2","dash"]],"len":[["P","q1","30 cm"],["P","q2","30 cm"]],"txt":[{"at":[1.1,3.05],"t":"q₁ = +3 µC"},{"at":[3,-0.45],"t":"q₂ = −4 µC"}],"w":220}
@idea
Es **Campo eléctrico resultante**: cada carga crea su campo en $P$ (**Campo eléctrico de una carga puntual**). El de la positiva se aleja de ella y el de la negativa apunta hacia ella; como los catetos son perpendiculares, los dos campos también lo son y se suman con Pitágoras.
@trad
Esquema: en $P$, $\vec{E}_1$ se aleja de $q_1$, o sea, apunta hacia abajo; $\vec{E}_2$ apunta hacia $q_2$, o sea, hacia la derecha. Son perpendiculares.

@fig {"t":"geo","pts":{"P":[0,0],"_q1":[0,3],"_q2":[3,0],"_ea":[0,-1.5],"_eb":[2,0],"_e":[2,-1.5]},"labpos":{"P":"NW"},"circ":[{"c":"_q1","r":0.15,"fill":true},{"c":"_q2","r":0.15,"fill":true}],"seg":[["P","_q1","dash"],["P","_q2","dash"],["P","_ea","force","E₁"],["P","_eb","force","E₂"],["P","_e","force","E"],["_ea","_e","dash"],["_eb","_e","dash"]],"txt":[{"at":[-0.6,3],"t":"+3 µC"},{"at":[3,0.45],"t":"−4 µC"}],"w":220}

Ley: $E = k\dfrac{\lvert Q\rvert}{d^2}$ para cada carga, con $d = 0{,}3\ \text{m}$: $E_1 = \dfrac{9 \times 10^9 \times 3 \times 10^{-6}}{0{,}09} = 3 \times 10^5\ \text{N/C}$ y $E_2 = \dfrac{9 \times 10^9 \times 4 \times 10^{-6}}{0{,}09} = 4 \times 10^5\ \text{N/C}$.

Suma (perpendiculares): $E = \sqrt{(3 \times 10^5)^2 + (4 \times 10^5)^2} = 5 \times 10^5\ \text{N/C}$. Dirección: $\tan\alpha = \dfrac{3}{4}$, o sea, $37^\circ$ por debajo de la horizontal, hacia el lado de $q_2$.

**Respuesta: $5 \times 10^5\ \text{N/C}$, a $37^\circ$ por debajo de la horizontal, hacia $q_2$.**
@fast
A $30\ \text{cm}$, cada microcoulomb crea $10^5\ \text{N/C}$ (porque $\frac{9 \times 10^9 \times 10^{-6}}{0{,}09} = 10^5$). Los campos son $3$ y $4$ en esa unidad, perpendiculares: el resultante es $5 \times 10^5\ \text{N/C}$.

@ejemplo De la teoría al ejercicio: tensión con atracción eléctrica
@q
Una esferita $A$ de $50\ \text{g}$ y carga $+2\ \mu\text{C}$ cuelga en reposo de un hilo aislante. Debajo de ella, a $30\ \text{cm}$ y en la misma vertical, se fija otra esferita $B$ con carga $-3\ \mu\text{C}$. ¿Cuál es la tensión del hilo? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_c1":[1.2,4],"_c2":[-1.2,4],"_o":[0,4],"A":[0,2.5],"B":[0,0],"_s2":[0,-1.2],"_g1":[-0.8,-1.2],"_g2":[0.8,-1.2],"_m1":[-0.6,0],"_m2":[-0.6,2.5]},"lab":{"A":"","B":""},"circ":[{"c":"A","r":0.2,"fill":true},{"c":"B","r":0.2,"fill":true}],"seg":[["_c1","_c2","ground"],["_o","A"],["B","_s2","bold"],["_g1","_g2","ground"],["_m1","_m2","dash"]],"len":[["_m1","_m2","30 cm"]],"txt":[{"at":[1.15,2.5],"t":"A (+2 µC)"},{"at":[1.15,0],"t":"B (−3 µC)"}],"w":200}
@idea
Es **Equilibrio con fuerzas eléctricas**: en el DCL de $A$ aparece, además del peso y la tensión, la atracción de $B$ (**Ley de Coulomb**). Como $B$ está debajo y las cargas son de signo contrario, esa fuerza apunta hacia abajo y se suma al peso.
@trad
DCL de $A$: hacia arriba, la tensión $T$; hacia abajo, el peso $mg = 0{,}05 \times 10 = 0{,}5\ \text{N}$ y la atracción de $B$, $F$.

Coulomb: $F = \dfrac{9 \times 10^9 \times 2 \times 10^{-6} \times 3 \times 10^{-6}}{(0{,}3)^2} = \dfrac{5{,}4 \times 10^{-2}}{9 \times 10^{-2}} = 0{,}6\ \text{N}$.

Equilibrio: $T = mg + F = 0{,}5 + 0{,}6 = 1{,}1\ \text{N}$.

**Respuesta: $T = 1{,}1\ \text{N}$.** Si $B$ fuera positiva, la fuerza sería hacia arriba y daría $T = 0{,}5 - 0{,}6 < 0$: el hilo se aflojaría y $A$ subiría, así que no podría estar en reposo.
@fast
A $30\ \text{cm}$, $F = 10^{11} \times q_1 q_2 = 10^{11} \times 6 \times 10^{-12} = 0{,}6\ \text{N}$. Atracción hacia abajo: se suma al peso, $0{,}5 + 0{,}6 = 1{,}1\ \text{N}$.

@ejercicio
id: f2-electrostatica-e01
nivel: 1
diag: si
@q
Una esfera metálica tiene una carga de $-4{,}8\ \mu\text{C}$. ¿Cuántos electrones tiene en exceso? ($e = 1{,}6 \times 10^{-19}\ \text{C}$)
@opts
A) $3 \times 10^{13}$
B) $3 \times 10^{12}$
C) $7{,}68 \times 10^{-25}$
D) $3 \times 10^{-13}$
E) $4{,}8 \times 10^{13}$
@ans A
@idea
Es la **cuantización** de la carga (tarjeta **Carga eléctrica: cuantización y conservación**): $q = n\,e$, así que $n = \dfrac{\lvert q \rvert}{e}$. El signo menos dice que son electrones de más.
@pista
Pasa $4{,}8\ \mu\text{C}$ a coulombs y divide entre $1{,}6 \times 10^{-19}$.
@trad
Esquema: $\lvert q \rvert = 4{,}8\ \mu\text{C} = 4{,}8 \times 10^{-6}\ \text{C}$; carga negativa: exceso de electrones.

Ley: $n = \dfrac{\lvert q \rvert}{e}$.

Reemplaza: $n = \dfrac{4{,}8 \times 10^{-6}\ \text{C}}{1{,}6 \times 10^{-19}\ \text{C}} = 3 \times 10^{13}$.

**Respuesta: $3 \times 10^{13}$ electrones (A).** La C multiplica en vez de dividir; la D resta mal los exponentes ($\dfrac{10^{-6}}{10^{-19}} = 10^{-6-(-19)} = 10^{13}$, no $10^{-13}$); la E olvida dividir entre $1{,}6$; la B se equivoca en la potencia de 10.
@fast
$\dfrac{4{,}8}{1{,}6} = 3$ y $\dfrac{10^{-6}}{10^{-19}} = 10^{13}$. Un número de electrones tiene que salir grande y positivo: eso descarta C y D al toque.

@ejercicio
id: f2-electrostatica-e02
nivel: 1
@q
Dos cargas puntuales se repelen con una fuerza de $36\ \text{N}$. Si una de las cargas se duplica y la distancia entre ellas se triplica, ¿cuál será la nueva fuerza?
@opts
A) $24\ \text{N}$
B) $72\ \text{N}$
C) $4\ \text{N}$
D) $216\ \text{N}$
E) $8\ \text{N}$
@ans E
@idea
Es una proporción de la **Ley de Coulomb**: $F$ es proporcional al producto de las cargas e inversamente proporcional al **cuadrado** de la distancia.
@pista
Duplicar una carga multiplica $F$ por $2$; triplicar la distancia la divide entre $3^2$.
@trad
Esquema: $F_1 = 36\ \text{N}$; luego $q_1' = 2q_1$ y $d' = 3d$.

Ley: $F = k\dfrac{q_1 q_2}{d^2}$, así que $F_2 = k\dfrac{(2q_1)\,q_2}{(3d)^2} = \dfrac{2}{9}\,F_1$.

Reemplaza: $F_2 = \dfrac{2}{9} \times 36\ \text{N} = 8\ \text{N}$.

**Respuesta: $8\ \text{N}$ (E).** La A divide entre $3$ y no entre $9$ (olvida el cuadrado); la B solo duplica; la C solo divide entre $9$; la D multiplica por la distancia en vez de dividir.
@fast
Factor total: $\dfrac{2}{3^2} = \dfrac{2}{9}$. Y $36 \times \dfrac{2}{9} = 8$.

@ejercicio
id: f2-electrostatica-e03
nivel: 2
diag: si
@q
Una carga de $+4\ \mu\text{C}$ y otra de $-5\ \mu\text{C}$ están separadas $30\ \text{cm}$ en el aire. ¿Qué fuerza se ejercen?
@opts
A) $2\ \text{N}$, de repulsión
B) $0{,}6\ \text{N}$, de atracción
C) $2 \times 10^{-4}\ \text{N}$, de atracción
D) $2\ \text{N}$, de atracción
E) $200\ \text{N}$, de atracción
@ans D
@idea
**Ley de Coulomb** con valores absolutos y unidades del SI. El sentido lo deciden los signos: son de signo contrario, así que se atraen.
@pista
$30\ \text{cm} = 0{,}3\ \text{m}$, y en la fórmula va $d^2 = 0{,}09\ \text{m}^2$.
@trad
Esquema: $\lvert q_1 \rvert = 4 \times 10^{-6}\ \text{C}$, $\lvert q_2 \rvert = 5 \times 10^{-6}\ \text{C}$, $d = 0{,}3\ \text{m}$; signos contrarios: atracción.

Ley: $F = k\dfrac{\lvert q_1\rvert \lvert q_2\rvert}{d^2}$.

Reemplaza: $F = \dfrac{9 \times 10^9 \times 4 \times 10^{-6} \times 5 \times 10^{-6}}{(0{,}3)^2} = \dfrac{0{,}18}{0{,}09} = 2\ \text{N}$.

**Respuesta: $2\ \text{N}$, de atracción (D).** La A acierta el número pero no el sentido; la B no eleva la distancia al cuadrado; la C usa $d = 30$ (en centímetros); la E toma $30\ \text{cm}$ como $0{,}03\ \text{m}$.
@fast
A $30\ \text{cm}$, $F = 10^{11} \times q_1 q_2$ con las cargas en coulombs: $10^{11} \times 20 \times 10^{-12} = 2\ \text{N}$.

@ejercicio
id: f2-electrostatica-e04
nivel: 2
@q
Tres cargas puntuales están en una recta, como muestra la figura: $q_A = +3\ \mu\text{C}$, $q_B = -1\ \mu\text{C}$ y $q_C = +2\ \mu\text{C}$, con $AB = 30\ \text{cm}$ y $BC = 10\ \text{cm}$. ¿Cuál es la fuerza eléctrica resultante sobre $q_B$?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"_c":[4,0]},"circ":[{"c":"_a","r":0.12,"fill":true},{"c":"_b","r":0.12,"fill":true},{"c":"_c","r":0.12,"fill":true}],"seg":[["_a","_c","dash"]],"txt":[{"at":[0,0.32],"t":"A"},{"at":[3,0.32],"t":"B"},{"at":[4,0.32],"t":"C"},{"at":[0,-0.42],"t":"+3 µC"},{"at":[3,-0.42],"t":"−1 µC"},{"at":[4,-0.42],"t":"+2 µC"},{"at":[1.5,0.32],"t":"30 cm"},{"at":[3.5,0.32],"t":"10 cm"}],"w":340}
@opts
A) $2{,}1\ \text{N}$, hacia $C$
B) $1{,}5\ \text{N}$, hacia $C$
C) $1{,}5\ \text{N}$, hacia $A$
D) $1{,}8\ \text{N}$, hacia $C$
E) $0{,}3\ \text{N}$, hacia $A$
@ans B
@idea
Es **Fuerza eléctrica resultante**: $q_B$ recibe una fuerza de cada carga (**Ley de Coulomb**). Las dos son de atracción, pero hacia lados opuestos, así que se **restan**.
@pista
$A$ atrae a $q_B$ hacia la izquierda y $C$ la atrae hacia la derecha. ¿Cuál gana?
@trad
DCL de $q_B$: $A$ (positiva) la atrae hacia $A$; $C$ (positiva) la atrae hacia $C$. Las dos fuerzas están en la misma recta y en sentidos opuestos.

Ley de Coulomb: $F_A = \dfrac{9 \times 10^9 \times 3 \times 10^{-6} \times 1 \times 10^{-6}}{(0{,}3)^2} = 0{,}3\ \text{N}$ y $F_C = \dfrac{9 \times 10^9 \times 2 \times 10^{-6} \times 1 \times 10^{-6}}{(0{,}1)^2} = 1{,}8\ \text{N}$.

Resultante: $F = 1{,}8 - 0{,}3 = 1{,}5\ \text{N}$, en el sentido de la mayor, hacia $C$.

**Respuesta: $1{,}5\ \text{N}$, hacia $C$ (B).** La A suma fuerzas opuestas; la D y la E son cada fuerza por separado; la C acierta el módulo pero no el sentido.
@fast
$C$ está tres veces más cerca: aunque tiene menos carga, su fuerza es $\dfrac{2}{3} \times 9 = 6$ veces la de $A$. Con $F_A = 0{,}3\ \text{N}$, $F_C = 1{,}8\ \text{N}$ y gana $C$ por $1{,}5\ \text{N}$.

@ejercicio
id: f2-electrostatica-e05
nivel: 2
@q
Dos cargas puntuales de $+4\ \mu\text{C}$ y $-2\ \mu\text{C}$ están separadas $60\ \text{cm}$. ¿Cuál es el campo eléctrico en el punto medio $P$ entre ellas?

@fig {"t":"geo","pts":{"_q1":[0,0],"P":[3,0],"_q2":[6,0]},"labpos":{"P":"N"},"dots":["P"],"circ":[{"c":"_q1","r":0.15,"fill":true},{"c":"_q2","r":0.15,"fill":true}],"seg":[["_q1","_q2","dash"]],"txt":[{"at":[0,0.55],"t":"+4 µC"},{"at":[6,0.55],"t":"−2 µC"},{"at":[1.5,-0.4],"t":"30 cm"},{"at":[4.5,-0.4],"t":"30 cm"}],"w":280}
@opts
A) $6 \times 10^5\ \text{N/C}$, hacia la carga negativa
B) $2 \times 10^5\ \text{N/C}$, hacia la carga positiva
C) $6 \times 10^5\ \text{N/C}$, hacia la carga positiva
D) $1{,}5 \times 10^5\ \text{N/C}$, hacia la carga negativa
E) Cero
@ans A
@idea
**Campo eléctrico resultante** en la misma recta. El campo de la positiva se aleja de ella y el de la negativa apunta hacia ella (**Campo eléctrico de una carga puntual**): en el punto medio los dos apuntan hacia la carga negativa y se **suman**.
@pista
Dibuja en $P$ las dos flechas: la de $+4\ \mu\text{C}$ alejándose de ella, la de $-2\ \mu\text{C}$ acercándose a ella.
@trad
Esquema: $P$ está a $0{,}3\ \text{m}$ de cada carga. $\vec{E}_1$ (de $+4\ \mu\text{C}$) se aleja de ella: apunta hacia la carga negativa. $\vec{E}_2$ (de $-2\ \mu\text{C}$) apunta hacia ella: también hacia la carga negativa.

Ley: $E_1 = \dfrac{9 \times 10^9 \times 4 \times 10^{-6}}{0{,}09} = 4 \times 10^5\ \text{N/C}$ y $E_2 = \dfrac{9 \times 10^9 \times 2 \times 10^{-6}}{0{,}09} = 2 \times 10^5\ \text{N/C}$.

Como apuntan en el mismo sentido: $E = 4 \times 10^5 + 2 \times 10^5 = 6 \times 10^5\ \text{N/C}$, hacia la carga negativa.

**Respuesta: $6 \times 10^5\ \text{N/C}$, hacia la carga negativa (A).** La B dibuja el campo de la carga positiva apuntando hacia ella y por eso resta los campos; la C acierta el módulo pero invierte el sentido; la D usa $60\ \text{cm}$ en vez de la mitad; la E supone que en el punto medio todo se anula, lo que solo pasaría con cargas iguales del mismo signo.
@fast
A $30\ \text{cm}$, cada microcoulomb aporta $10^5\ \text{N/C}$. Los dos campos van hacia la negativa: $4 + 2 = 6$, o sea $6 \times 10^5\ \text{N/C}$.

@ejercicio
id: f2-electrostatica-e06
nivel: 2
@q
Una esferita de $30\ \text{g}$ con carga $q = -5\ \mu\text{C}$ cuelga en reposo de un resorte aislante vertical ($k = 50\ \text{N/m}$), dentro de un campo eléctrico vertical, dirigido hacia abajo, de $2 \times 10^4\ \text{N/C}$. ¿Cuánto está estirado el resorte? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_c1":[1,4],"_c2":[-1,4],"_s0":[0,4],"_s1":[0,1.7],"_b":[0,1.45],"_l1":[1.6,3.6],"_l2":[1.6,0.6],"_m1":[-1.6,3.6],"_m2":[-1.6,0.6]},"seg":[["_c1","_c2","ground"],["_s0","_s1","spring"],["_l1","_l2","arrow"],["_m1","_m2","arrow"]],"circ":[{"c":"_b","r":0.25,"fill":true}],"txt":[{"at":[1.95,2.1],"t":"E"},{"at":[0.9,1.45],"t":"−5 µC"}],"w":180}
@opts
A) $8\ \text{mm}$
B) $6\ \text{mm}$
C) $4\ \text{mm}$
D) $2\ \text{mm}$
E) $0{,}4\ \text{mm}$
@ans C
@idea
Es **Equilibrio con fuerzas eléctricas** con un campo uniforme (**Campo uniforme y fuerza sobre una carga**). La carga es **negativa**: la fuerza eléctrica va contra el campo, es decir, hacia arriba, y ayuda al resorte a sostener el peso.
@pista
Haz el DCL: peso hacia abajo; fuerza eléctrica y fuerza del resorte hacia arriba.
@trad
DCL de la esferita: hacia abajo, el peso $mg = 0{,}03 \times 10 = 0{,}3\ \text{N}$; hacia arriba, la fuerza eléctrica $\lvert q \rvert E = 5 \times 10^{-6} \times 2 \times 10^4 = 0{,}1\ \text{N}$ (contra el campo, porque $q < 0$) y la fuerza del resorte $kx$.

Equilibrio: $kx + \lvert q \rvert E = mg \Rightarrow 50\,x + 0{,}1 = 0{,}3$.

Despeja: $x = \dfrac{0{,}2\ \text{N}}{50\ \text{N/m}} = 0{,}004\ \text{m} = 4\ \text{mm}$.

**Respuesta: $4\ \text{mm}$ (C).** La A pone la fuerza eléctrica hacia abajo, como si la carga fuera positiva; la B olvida la fuerza eléctrica; la D usa solo la fuerza eléctrica; la E se equivoca al pasar a milímetros.
@fast
El resorte sostiene lo que el campo no: $0{,}3 - 0{,}1 = 0{,}2\ \text{N}$. Y $\dfrac{0{,}2}{50} = 0{,}004\ \text{m}$.

@ejercicio
id: f2-electrostatica-e07
nivel: 3
@q
Una esferita $A$ de $30\ \text{g}$ y carga $+2\ \mu\text{C}$ cuelga de un hilo aislante. Al acercarle otra esferita $B$, fija, el hilo se inclina hacia $B$ hasta formar $53^\circ$ con la vertical; en el equilibrio, $A$ y $B$ quedan a la misma altura y separadas $30\ \text{cm}$. ¿Cuál es la carga de $B$? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_c1":[1.2,4],"_c2":[-1.2,4],"_o":[0,4],"_v":[0,2.2],"A":[2,2.5],"B":[5,2.5],"_b0":[5,2.3],"_b1":[5,0.8],"_f1":[4.4,0.8],"_f2":[5.6,0.8]},"labpos":{"A":"SW","B":"NE"},"circ":[{"c":"A","r":0.15,"fill":true},{"c":"B","r":0.15,"fill":true}],"seg":[["_c1","_c2","ground"],["_o","A"],["_o","_v","dash"],["A","B","dash"],["_b0","_b1","bold"],["_f1","_f2","ground"]],"ang":[{"v":"_o","a":"_v","b":"A","t":"53°"}],"len":[["A","B","30 cm"]],"w":280}
@opts
A) $+2\ \mu\text{C}$
B) $-2\ \mu\text{C}$
C) $-1{,}125\ \mu\text{C}$
D) $-2{,}5\ \mu\text{C}$
E) $-1{,}2\ \mu\text{C}$
@ans B
@idea
**Equilibrio con fuerzas eléctricas**: sobre $A$ actúan el peso, la tensión y la fuerza de $B$, que es horizontal. Con el triángulo de 53° sale $F = mg\tan 53^\circ$; luego la **Ley de Coulomb** da el valor de $q_B$. El hilo se inclina **hacia** $B$: hay atracción, así que $q_B$ es negativa.
@pista
Descompón la tensión: su parte vertical equilibra el peso y su parte horizontal, la fuerza eléctrica.
@trad
DCL de $A$: peso $mg = 0{,}03 \times 10 = 0{,}3\ \text{N}$ hacia abajo; fuerza eléctrica $F$ horizontal, hacia $B$; tensión $T$ a lo largo del hilo, a $53^\circ$ de la vertical.

Equilibrio: $T\cos 53^\circ = mg$ y $T\sin 53^\circ = F$, así que $F = mg\tan 53^\circ = 0{,}3 \times \dfrac{4}{3} = 0{,}4\ \text{N}$.

Coulomb: $F = k\dfrac{\lvert q_A \rvert \lvert q_B \rvert}{d^2} \Rightarrow \lvert q_B \rvert = \dfrac{F\,d^2}{k\,\lvert q_A \rvert} = \dfrac{0{,}4 \times 0{,}09}{9 \times 10^9 \times 2 \times 10^{-6}} = \dfrac{0{,}036}{18\,000} = 2 \times 10^{-6}\ \text{C}$.

Sentido: $A$ es atraída hacia $B$, así que $q_B$ es negativa: $q_B = -2\ \mu\text{C}$.

**Respuesta: $-2\ \mu\text{C}$ (B).** La A acierta el valor pero no el signo; la C usa $\tan 37^\circ$; la D usa la tensión ($0{,}5\ \text{N}$) como si fuera la fuerza eléctrica; la E usa $\sin 53^\circ$ en lugar de $\tan 53^\circ$.
@fast
Triángulo de fuerzas 3-4-5: peso $0{,}3$ (cateto adyacente a $53^\circ$), fuerza eléctrica $0{,}4$. A $30\ \text{cm}$, $F = 10^{11}\,q_A q_B$: $q_B = \dfrac{0{,}4}{10^{11} \times 2 \times 10^{-6}} = 2 \times 10^{-6}\ \text{C}$, negativa porque atrae.

@ejercicio
id: f2-electrostatica-e08
nivel: 3
@q
En dos vértices de un triángulo equilátero de $30\ \text{cm}$ de lado hay cargas de $+2\ \mu\text{C}$ cada una. ¿Cuál es el módulo del campo eléctrico en el tercer vértice $P$?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"P":[1.5,2.598]},"labpos":{"P":"N"},"circ":[{"c":"_a","r":0.15,"fill":true},{"c":"_b","r":0.15,"fill":true}],"seg":[["_a","_b"],["_b","P"],["P","_a"]],"len":[["_a","_b","30 cm"]],"txt":[{"at":[-0.35,-0.4],"t":"+2 µC"},{"at":[3.35,-0.4],"t":"+2 µC"}],"w":220}
@opts
A) $4 \times 10^5\ \text{N/C}$
B) $2 \times 10^5\ \text{N/C}$
C) $2\sqrt{3} \times 10^5\ \text{N/C}$
D) Cero
E) $2\sqrt{2} \times 10^5\ \text{N/C}$
@ans C
@idea
Es **Campo eléctrico resultante** con dos campos iguales que forman $60^\circ$: cada uno se aleja de su carga a lo largo de un lado del triángulo. Sus componentes horizontales se anulan y las verticales se suman.
@pista
Cada campo forma $30^\circ$ con la vertical que pasa por $P$. Suma solo las componentes verticales.
@trad
Esquema: en $P$, el campo $\vec{E}_1$ de la carga de la izquierda se aleja de ella, a lo largo del lado que la une con $P$; el campo $\vec{E}_2$ de la carga de la derecha hace lo mismo por el otro lado. Cada uno forma $30^\circ$ con la vertical.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"P":[1.5,2.598],"_ea":[2.1,3.637],"_eb":[0.9,3.637],"_e":[1.5,4.676]},"labpos":{"P":"E"},"circ":[{"c":"_a","r":0.15,"fill":true},{"c":"_b","r":0.15,"fill":true}],"seg":[["_a","_b","dash"],["_b","P","dash"],["P","_a","dash"],["P","_ea","force","E₁"],["P","_eb","force","E₂"],["P","_e","force","E"],["_ea","_e","dash"],["_eb","_e","dash"]],"w":200}

Ley: cada carga está a $0{,}3\ \text{m}$ de $P$: $E_1 = E_2 = \dfrac{9 \times 10^9 \times 2 \times 10^{-6}}{0{,}09} = 2 \times 10^5\ \text{N/C}$.

Suma: las componentes horizontales se cancelan y las verticales se suman: $E = 2 \times (2 \times 10^5)\cos 30^\circ = 4 \times 10^5 \times \dfrac{\sqrt{3}}{2} = 2\sqrt{3} \times 10^5 \approx 3{,}46 \times 10^5\ \text{N/C}$, vertical hacia arriba.

**Respuesta: $2\sqrt{3} \times 10^5\ \text{N/C}$ (C).** La A suma los módulos como si fueran paralelos; la E los trata como perpendiculares; la D cree que se anulan, pero solo se anulan las componentes horizontales; la B toma un solo campo.
@fast
Dos vectores iguales de módulo $E$ que forman $60^\circ$ dan una resultante $E\sqrt{3}$ (la diagonal del rombo de $60^\circ$). Con $E = 2 \times 10^5$: $2\sqrt{3} \times 10^5\ \text{N/C}$.
