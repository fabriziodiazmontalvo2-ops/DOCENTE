@leccion f1-impulso
titulo: Impulso, cantidad de movimiento y choques
resumen: Aprenderás a calcular el impulso y la cantidad de movimiento, y a usar su conservación en disparos, explosiones, rebotes y choques, que es lo que pregunta el examen de admisión en este tema.
prerrequisitos: f1-vectores, f1-dinamica, f1-energia

@examen
Es un tema corto y muy rentable: casi todo se resuelve con una o dos ecuaciones. En los exámenes de la UNCP ya salieron estos modelos:

- **Fuerza media en un rebote.** Una bola choca de frente contra una pared o una baranda y rebota; te dan el tiempo de contacto y piden la fuerza media. La clave es el ==cambio de signo== de la velocidad.
- **Fuerza a partir de la energía cinética.** Una fuerza constante actúa cierto tiempo y te dan la energía cinética final: con $p = \sqrt{2mE_C}$ sale el impulso y, con él, la fuerza.
- **Choque plástico en dos dimensiones.** La cantidad de movimiento total se suma como ==vector== (con Pitágoras si los momentos son perpendiculares).
- **Explosiones.** Un cuerpo que se parte en fragmentos: la cantidad de movimiento total se conserva, también en cada dirección por separado.
- **Bala que se incrusta en un bloque unido a un resorte.** En el choque se conserva $p$; después, la energía cinética del conjunto comprime el resorte.

Otros modelos típicos del examen de admisión: el impulso como área de una gráfica $F$–$t$, el retroceso de un arma, los choques en una recta con coeficiente de restitución $e$, el rebote en el piso ($e = \sqrt{h'/h}$) y el péndulo balístico.

Lo que más se equivoca: olvidar que la velocidad es un ==vector== (con signo) y conservar la energía cinética en un choque que no es elástico.

@teoria Cantidad de movimiento
La **cantidad de movimiento** (o momento lineal) de un cuerpo es el producto de su masa por su velocidad:

$$\vec{p} = m\,\vec{v} \qquad\qquad [p] = \text{kg}\cdot\text{m/s}$$

Es un ==vector==: tiene la dirección y el sentido de la velocidad.

> **Ejemplo:** una pelota de $0{,}5\ \text{kg}$ que va a $8\ \text{m/s}$ hacia la derecha tiene $p = 0{,}5 \cdot 8 = 4\ \text{kg}\cdot\text{m/s}$ hacia la derecha.

El **cambio de la cantidad de movimiento** es «lo de después menos lo de antes»: $\Delta\vec{p} = m\vec{v}_f - m\vec{v}_0$. En una recta, elige un sentido positivo y ponle signo a cada velocidad.

@fig {"t":"geo","pts":{"_w1":[0,3],"_w2":[0,0],"_b":[0.45,1.5],"_a1":[4.2,2.3],"_a2":[1.2,2.3],"_d1":[1.2,0.7],"_d2":[3.6,0.7],"_s1":[2.4,-0.3],"_s2":[3.4,-0.3]},"seg":[["_w1","_w2","ground"],["_a1","_a2","force"],["_d1","_d2","force"],["_s1","_s2","arrow"]],"circ":[{"c":"_b","r":0.45,"fill":true}],"txt":[{"at":[2.7,2.75],"t":"antes: 10 m/s"},{"at":[2.4,1.15],"t":"después: 8 m/s"},{"at":[3.75,-0.3],"t":"(+)"}],"w":300,"cap":"La pelota llega a la pared y rebota: su velocidad cambia de signo."}

> **Ejemplo:** una pelota de $0{,}2\ \text{kg}$ llega a una pared a $10\ \text{m/s}$ y rebota a $8\ \text{m/s}$. Con (+) en el sentido del rebote: $v_0 = -10\ \text{m/s}$ y $v_f = +8\ \text{m/s}$. Entonces $\Delta p = 0{,}2\,[8 - (-10)] = 0{,}2 \cdot 18 = 3{,}6\ \text{kg}\cdot\text{m/s}$.

> **Ojo:** cuando el cuerpo ==rebota==, las rapideces se **suman** ($10 + 8$), no se restan. Restar ($10 - 8$) es la trampa más común del tema.

**Relación con la energía cinética.** Como $E_C = \frac{1}{2}mv^2$ y $p = mv$:

$$E_C = \frac{p^2}{2m} \qquad\qquad p = \sqrt{2\,m\,E_C}$$

> **Ejemplo:** un cuerpo de $2\ \text{kg}$ con $E_C = 25\ \text{J}$ tiene $p = \sqrt{2 \cdot 2 \cdot 25} = 10\ \text{kg}\cdot\text{m/s}$, es decir, va a $5\ \text{m/s}$.

@teoria Impulso y fuerza media
Cuando una fuerza actúa durante un tiempo, le da al cuerpo un **impulso**. Si la fuerza es constante:

$$\vec{I} = \vec{F}\,\Delta t \qquad\qquad [I] = \text{N}\cdot\text{s} = \text{kg}\cdot\text{m/s}$$

> **Ejemplo:** empujas un bloque con $20\ \text{N}$ durante $3\ \text{s}$: le das un impulso $I = 20 \cdot 3 = 60\ \text{N}\cdot\text{s}$.

**Teorema del impulso.** El impulso de la fuerza **resultante** es igual al cambio de la cantidad de movimiento:

$$\vec{I}_{\text{neto}} = \Delta\vec{p} = m\vec{v}_f - m\vec{v}_0$$

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[8,0],"_m1":[1,0],"_m2":[2.4,0],"_m3":[2.4,1.2],"_m4":[1,1.2],"_f1":[2.4,0.6],"_f2":[3.9,0.6],"_g1":[5.4,0],"_g2":[6.8,0],"_g3":[6.8,1.2],"_g4":[5.4,1.2],"_v1":[1,1.6],"_v2":[1.6,1.6],"_u1":[5.4,1.6],"_u2":[7.2,1.6]},"seg":[["_p","_q","ground"],["_f1","_f2","force","F"],["_g1","_g4","dash"],["_g4","_g3","dash"],["_g3","_g2","dash"],["_v1","_v2","arrow"],["_u1","_u2","arrow"]],"fill":[["_m1","_m2","_m3","_m4"]],"txt":[{"at":[1.7,0.6],"t":"m"},{"at":[1.3,2],"t":"v₀"},{"at":[6.3,2],"t":"v"},{"at":[4.5,1.5],"t":"Δt"}],"w":320,"cap":"La fuerza F actúa durante Δt y cambia la velocidad de v₀ a v."}

> **Ejemplo:** si el bloque anterior tiene $4\ \text{kg}$, parte del reposo y el piso es liso, $60 = 4\,v_f - 0$, de donde $v_f = 15\ \text{m/s}$.

En un golpe la fuerza cambia muy rápido. Se trabaja con la **fuerza media**, la fuerza constante que daría el mismo impulso:

$$F_m = \frac{\Delta p}{\Delta t}$$

> **Ejemplo:** la pelota que rebotó en la pared ($\Delta p = 3{,}6\ \text{kg}\cdot\text{m/s}$) estuvo en contacto $0{,}02\ \text{s}$. La pared la empujó con $F_m = \dfrac{3{,}6}{0{,}02} = 180\ \text{N}$.

> **Recuerda:** el impulso tiene la dirección de la fuerza. La pared empuja hacia afuera, y por eso el cambio de $\vec{p}$ de la pelota también apunta hacia afuera.

@teoria Impulso en la gráfica F–t
Si la fuerza varía, el impulso es el ==área bajo la gráfica== fuerza–tiempo:

$$I = \text{área bajo la gráfica } F\text{–}t$$

@fig {"t":"geo","pts":{"_o":[0,0],"_t":[6.2,0],"_f":[0,3.9],"_p":[2.4,3],"_q":[4.8,0],"_h":[2.4,0],"_v":[0,3]},"seg":[["_o","_t","arrow"],["_o","_f","arrow"],["_o","_p"],["_p","_q"],["_p","_h","dash"],["_p","_v","dash"]],"fill":[["_o","_p","_q"]],"txt":[{"at":[-0.45,3],"t":"500"},{"at":[2.4,-0.4],"t":"0,02"},{"at":[4.8,-0.4],"t":"0,04"},{"at":[0.75,3.9],"t":"F (N)"},{"at":[6.2,-0.4],"t":"t (s)"},{"at":[2.4,1],"t":"I = área"}],"w":300}

> **Ejemplo:** en un golpe la fuerza sube de 0 a $500\ \text{N}$ y vuelve a 0 en $0{,}04\ \text{s}$ (figura). El impulso es el área del triángulo: $I = \dfrac{0{,}04 \cdot 500}{2} = 10\ \text{N}\cdot\text{s}$. La fuerza media es $F_m = \dfrac{10}{0{,}04} = 250\ \text{N}$. Si la pelota tiene $0{,}5\ \text{kg}$ y estaba en reposo, sale con $v = \dfrac{10}{0{,}5} = 20\ \text{m/s}$.

Áreas que debes calcular rápido: rectángulo ($b \cdot h$), triángulo ($\frac{b\,h}{2}$) y trapecio ($\frac{(B + b)\,h}{2}$).

> **Ojo:** si una parte de la gráfica está **debajo** del eje $t$, la fuerza va en sentido contrario y esa área es un impulso negativo: se resta.

@teoria Conservación de la cantidad de movimiento
Si sobre un sistema la fuerza externa resultante es cero, su cantidad de movimiento total ==no cambia==:

$$\vec{p}_{\text{antes}} = \vec{p}_{\text{después}} \qquad\Longrightarrow\qquad m_1\vec{v}_1 + m_2\vec{v}_2 = m_1\vec{v}_1' + m_2\vec{v}_2'$$

Las fuerzas entre los cuerpos del sistema (acción y reacción) son internas: se anulan de dos en dos y no cambian el $\vec{p}$ total. En choques, disparos y explosiones esas fuerzas son enormes y duran muy poco, así que el peso o el rozamiento casi no alcanzan a cambiar $\vec{p}$. Por eso **siempre** puedes conservar $\vec{p}$ entre justo antes y justo después.

**Retroceso y separación.** Si todo empieza en reposo, $\vec{p}_{\text{total}} = 0$ y los cuerpos salen en sentidos opuestos con $m_1 v_1 = m_2 v_2$.

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[8,0],"_a1":[1,0],"_a2":[2.2,0],"_a3":[2.2,1.2],"_a4":[1,1.2],"_s1":[2.2,0.6],"_s2":[4,0.6],"_b1":[4,0],"_b2":[6,0],"_b3":[6,1.6],"_b4":[4,1.6],"_v1":[1.6,1.6],"_v2":[0.2,1.6],"_u1":[5,2],"_u2":[6.2,2]},"seg":[["_p","_q","ground"],["_s1","_s2","spring"],["_v1","_v2","force","v₁"],["_u1","_u2","force","v₂"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[1.6,0.6],"t":"m₁"},{"at":[5,0.8],"t":"m₂"}],"w":320,"cap":"El resorte comprimido los separa: p = 0 antes y después, así que m₁v₁ = m₂v₂."}

> **Ejemplo:** un fusil de $4\ \text{kg}$ dispara una bala de $20\ \text{g}$ a $400\ \text{m/s}$. Al inicio todo está en reposo: $0{,}02 \cdot 400 = 4\,V$, de donde el fusil retrocede a $V = 2\ \text{m/s}$.

> **Truco:** en una separación desde el reposo las rapideces están en ==razón inversa== a las masas: el cuerpo de doble masa sale con la mitad de rapidez.

**En dos dimensiones.** $\vec{p}$ se conserva en cada dirección por separado: la suma de los $p_x$ antes es igual a la suma de los $p_x$ después, y lo mismo en $y$. Si dos momentos son perpendiculares, el total se halla con Pitágoras.

> **Ejemplo:** un cuerpo de $3\ \text{kg}$ va hacia el este a $4\ \text{m/s}$ ($p = 12\ \text{kg}\cdot\text{m/s}$) y otro de $2\ \text{kg}$, hacia el norte a $8\ \text{m/s}$ ($p = 16\ \text{kg}\cdot\text{m/s}$). El momento total es $\sqrt{12^2 + 16^2} = 20\ \text{kg}\cdot\text{m/s}$, antes y después de cualquier choque entre ellos.

@teoria Choques y coeficiente de restitución
En todo choque se conserva la cantidad de movimiento del sistema. Lo que cambia de un choque a otro es **cuánto rebotan** los cuerpos, y eso lo mide el **coeficiente de restitución**:

$$e = \frac{\text{rapidez relativa de alejamiento}}{\text{rapidez relativa de acercamiento}} = \frac{v_2' - v_1'}{v_1 - v_2}$$

Las velocidades van con signo, y el cuerpo 1 es el que va hacia el 2.

| Tipo de choque | $e$ | ¿Se conserva la energía cinética? |
|---|---|---|
| Elástico | $e = 1$ | Sí |
| Inelástico | $0 < e < 1$ | No: se pierde una parte |
| Plástico (quedan unidos) | $e = 0$ | No: se pierde la mayor cantidad posible |

@fig {"t":"geo","pts":{"_a":[1,2.6],"_b":[4.4,2.6],"_a1":[1.45,2.6],"_a2":[3.45,2.6],"_b1":[4.85,2.6],"_b2":[5.25,2.6],"_c":[2.6,0.6],"_d":[4.2,0.6],"_c1":[3.05,0.6],"_c2":[3.65,0.6],"_d1":[4.65,0.6],"_d2":[6.25,0.6]},"seg":[["_a1","_a2","force"],["_b1","_b2","force"],["_c1","_c2","force"],["_d1","_d2","force"]],"circ":[{"c":"_a","r":0.4,"fill":true},{"c":"_b","r":0.4,"fill":true},{"c":"_c","r":0.4,"fill":true},{"c":"_d","r":0.4,"fill":true}],"txt":[{"at":[-0.7,2.6],"t":"antes"},{"at":[-0.7,0.6],"t":"después"},{"at":[1,2.6],"t":"1"},{"at":[4.4,2.6],"t":"2"},{"at":[2.6,0.6],"t":"1"},{"at":[4.2,0.6],"t":"2"},{"at":[2.45,3.05],"t":"5 m/s"},{"at":[5.05,3.05],"t":"1 m/s"},{"at":[3.35,1.05],"t":"2 m/s"},{"at":[5.45,1.05],"t":"4 m/s"}],"w":320}

> **Ejemplo:** dos esferas iguales van en el mismo sentido: la 1, a $5\ \text{m/s}$, alcanza a la 2, que va a $1\ \text{m/s}$. Después del choque la 1 va a $2\ \text{m/s}$ y la 2 a $4\ \text{m/s}$ (figura). Se acercaban a $5 - 1 = 4\ \text{m/s}$ y se alejan a $4 - 2 = 2\ \text{m/s}$, así que $e = \dfrac{2}{4} = 0{,}5$. Comprueba que $p$ se conservó: $5 + 1 = 2 + 4$.

> **Recuerda:** para hallar las dos velocidades después del choque necesitas **dos ecuaciones**: la conservación de $p$ y la definición de $e$.

@teoria Choque plástico y choque elástico
**Choque plástico** ($e = 0$): los cuerpos quedan unidos y se mueven con una velocidad común:

$$v = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$$

@fig {"t":"geo","pts":{"_p":[0,3],"_q":[8,3],"_a1":[0.5,3],"_a2":[2,3],"_a3":[2,4],"_a4":[0.5,4],"_b1":[4.2,3],"_b2":[5.2,3],"_b3":[5.2,3.7],"_b4":[4.2,3.7],"_v1":[1.25,4.35],"_v2":[3.05,4.35],"_r":[0,0],"_s":[8,0],"_c1":[3,0],"_c2":[4.5,0],"_c3":[4.5,1],"_c4":[3,1],"_d1":[4.5,0],"_d2":[5.5,0],"_d3":[5.5,0.7],"_d4":[4.5,0.7],"_u1":[3.9,1.4],"_u2":[5.5,1.4]},"seg":[["_p","_q","ground"],["_r","_s","ground"],["_v1","_v2","force"],["_u1","_u2","force"],["_c2","_c3"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"],["_c1","_c2","_c3","_c4"],["_d1","_d2","_d3","_d4"]],"txt":[{"at":[1.25,3.5],"t":"2 kg"},{"at":[4.7,3.35],"t":"1 kg"},{"at":[2.15,4.75],"t":"6 m/s"},{"at":[4.7,4.1],"t":"reposo"},{"at":[3.75,0.5],"t":"2 kg"},{"at":[5,0.35],"t":"1 kg"},{"at":[4.7,1.8],"t":"4 m/s"},{"at":[-0.9,3.5],"t":"antes"},{"at":[-0.9,0.5],"t":"después"}],"w":320,"cap":"Arriba, antes del choque; abajo, después: quedan enganchados."}

> **Ejemplo:** un carrito de $2\ \text{kg}$ a $6\ \text{m/s}$ choca con otro de $1\ \text{kg}$ en reposo y quedan enganchados: $v = \dfrac{2 \cdot 6 + 0}{3} = 4\ \text{m/s}$. La energía cinética pasa de $\frac{1}{2}(2)(6^2) = 36\ \text{J}$ a $\frac{1}{2}(3)(4^2) = 24\ \text{J}$: se pierden $12\ \text{J}$ (en calor, deformación y sonido).

**Choque elástico** ($e = 1$): se conservan la cantidad de movimiento **y** la energía cinética. Si el cuerpo 2 está en reposo:

$$v_1' = \frac{m_1 - m_2}{m_1 + m_2}\,v_1 \qquad\qquad v_2' = \frac{2m_1}{m_1 + m_2}\,v_1$$

> **Ejemplo:** una esfera de $1\ \text{kg}$ a $6\ \text{m/s}$ choca elásticamente con otra de $2\ \text{kg}$ en reposo: $v_1' = \frac{1 - 2}{3}(6) = -2\ \text{m/s}$ (rebota) y $v_2' = \frac{2}{3}(6) = 4\ \text{m/s}$. Energía: $18\ \text{J}$ antes y $2 + 16 = 18\ \text{J}$ después.

> **Truco:** si dos cuerpos de ==igual masa== chocan elásticamente de frente, ==intercambian sus velocidades==. Es lo que ves en el billar cuando una bola se detiene y la otra sale.

@teoria Rebote en el piso y péndulo balístico
**Rebote en el piso.** Una pelota que se suelta desde una altura $h$ llega al piso con $v = \sqrt{2gh}$; si luego sube hasta $h'$, es porque salió con $v' = \sqrt{2gh'}$. Como el piso no se mueve:

$$e = \frac{v'}{v} = \sqrt{\frac{h'}{h}} \qquad\Longrightarrow\qquad h' = e^2\,h$$

@fig {"t":"geo","pts":{"_p":[0,0],"_q":[5,0],"_b1":[1.5,5],"_b2":[3.5,1.8],"_c1":[1.5,0],"_c2":[3.5,0],"_e1":[1.5,4.7],"_e2":[3.5,1.5]},"seg":[["_p","_q","ground"],["_e1","_c1","dash"],["_e2","_c2","dash"]],"circ":[{"c":"_b1","r":0.3,"fill":true},{"c":"_b2","r":0.3,"fill":true}],"len":[["_e1","_c1","h = 5 m"],["_e2","_c2","h' = 1,8 m"]],"w":260}

> **Ejemplo:** una pelota cae desde $5\ \text{m}$ y rebota hasta $1{,}8\ \text{m}$ (figura): $e = \sqrt{\dfrac{1{,}8}{5}} = \sqrt{0{,}36} = 0{,}6$. En cada rebote la altura se multiplica por $e^2 = 0{,}36$: después del siguiente rebote llega a $1{,}8 \cdot 0{,}36 = 0{,}648\ \text{m}$.

**Péndulo balístico.** Una bala de masa $m$ se incrusta en un bloque de masa $M$ que cuelga de un hilo, y el conjunto sube una altura $h$. Se resuelve en ==dos etapas==:

1. Choque (plástico): se conserva $p$, $\ m\,v = (m + M)\,V$.
2. Subida: se conserva la energía mecánica, $\ V = \sqrt{2gh}$.

> **Ejemplo:** bala de $10\ \text{g}$, bloque de $990\ \text{g}$, y el conjunto sube $5\ \text{cm}$: $V = \sqrt{2(10)(0{,}05)} = 1\ \text{m/s}$. Luego $0{,}01\,v = 1 \cdot 1$, así que $v = 100\ \text{m/s}$.

> **Ojo:** no iguales la energía cinética de la bala con la energía potencial final. En el choque plástico se pierde casi toda la energía; solo $p$ se conserva en esa etapa.

@formulas
- Cantidad de movimiento: $\vec{p} = m\vec{v}$; $\quad \Delta\vec{p} = m\vec{v}_f - m\vec{v}_0$ (con signos)
- Energía cinética y momento: $E_C = \dfrac{p^2}{2m}$, $\quad p = \sqrt{2mE_C}$
- Impulso: $\vec{I} = \vec{F}\,\Delta t$ $=$ área bajo la gráfica $F$–$t$
- Teorema del impulso: $\vec{I}_{\text{neto}} = \Delta\vec{p}$; $\quad F_m = \dfrac{\Delta p}{\Delta t}$
- Conservación: $m_1\vec{v}_1 + m_2\vec{v}_2 = m_1\vec{v}_1' + m_2\vec{v}_2'$
- Restitución: $e = \dfrac{v_2' - v_1'}{v_1 - v_2}$; $\quad$ elástico $e = 1$, plástico $e = 0$
- Plástico: $v = \dfrac{m_1v_1 + m_2v_2}{m_1 + m_2}$
- Rebote en el piso: $e = \sqrt{h'/h}$, $\quad h' = e^2 h$
- Péndulo balístico: $m v = (m + M)V$ y $V = \sqrt{2gh}$

@errores
- Restar las rapideces en un rebote: si la pelota llega a $10\ \text{m/s}$ y rebota a $8\ \text{m/s}$, la velocidad cambia en $18\ \text{m/s}$, no en $2\ \text{m/s}$.
- Olvidar los signos al conservar $p$: dos cuerpos que se mueven en sentidos opuestos tienen momentos de signo contrario.
- Creer que en todo choque se conserva la energía cinética. Solo en el elástico; en los demás, conserva $p$ y usa $e$.
- Conservar la energía durante el choque del péndulo balístico (la energía solo se conserva en la subida).
- Dejar las masas en gramos: pasa todo a kilogramos antes de reemplazar.
- Usar $e = h'/h$ sin la raíz cuadrada.
- En choques en dos dimensiones, sumar los momentos como números: se suman como vectores (con Pitágoras si son perpendiculares).

@ejemplo De la teoría al ejercicio: fuerza media en un rebote
@q
Una pelota de $0{,}4\ \text{kg}$ llega horizontalmente a una pared con una rapidez de $15\ \text{m/s}$ y rebota en la misma dirección con $10\ \text{m/s}$. Si el contacto dura $0{,}05\ \text{s}$, ¿qué fuerza media ejerce la pared sobre la pelota?
@idea
Te dan las velocidades antes y después de un golpe y el tiempo de contacto: es la tarjeta **Impulso y fuerza media**, con $F_m = \dfrac{\Delta p}{\Delta t}$. La palabra «rebota» avisa que la velocidad cambia de signo.
@trad
**Esquema.** Toma (+) en el sentido del rebote, alejándose de la pared. Antes: $v_0 = -15\ \text{m/s}$. Después: $v_f = +10\ \text{m/s}$. Durante el contacto, la pared empuja a la pelota hacia afuera.

**Ley.** Teorema del impulso: $F_m\,\Delta t = m\,(v_f - v_0)$.

**Reemplazo.** $\Delta p = 0{,}4\,[10 - (-15)] = 0{,}4 \cdot 25 = 10\ \text{kg}\cdot\text{m/s}$, y

$$F_m = \frac{\Delta p}{\Delta t} = \frac{10\ \text{kg}\cdot\text{m/s}}{0{,}05\ \text{s}} = 200\ \text{N}$$

**Respuesta: $200\ \text{N}$, dirigida hacia afuera de la pared.**
@fast
En un rebote las rapideces se suman: $F_m = \dfrac{m\,(v + v')}{\Delta t} = \dfrac{0{,}4 \cdot 25}{0{,}05} = 200\ \text{N}$. Si restaras ($15 - 10$) te saldría $40\ \text{N}$: es la alternativa trampa típica.

@ejemplo De la teoría al ejercicio: choque con coeficiente de restitución
@q
Una esfera $A$ de $3\ \text{kg}$ se mueve a $8\ \text{m/s}$ y choca de frente con una esfera $B$ de $1\ \text{kg}$ que está en reposo. Si el coeficiente de restitución es $0{,}5$, halla las velocidades de ambas esferas después del choque.
@idea
Choque en una recta con $e$ conocido: tarjeta **Choques y coeficiente de restitución**. Hay dos incógnitas ($v_A'$ y $v_B'$), así que se usan dos ecuaciones: conservación de $p$ y la definición de $e$.
@trad
**Esquema.** Toma (+) en el sentido inicial de $A$. Antes: $v_A = 8\ \text{m/s}$ y $v_B = 0$. Después: $v_A'$ y $v_B'$, con signo.

**Conservación de $p$:** $3(8) + 1(0) = 3v_A' + 1\,v_B'$, es decir, $3v_A' + v_B' = 24$.

**Restitución:** $0{,}5 = \dfrac{v_B' - v_A'}{8 - 0}$, es decir, $v_B' - v_A' = 4$.

**Resuelve el sistema.** De la segunda, $v_B' = v_A' + 4$. En la primera: $3v_A' + v_A' + 4 = 24$, de donde $v_A' = 5\ \text{m/s}$ y $v_B' = 9\ \text{m/s}$.

**Respuesta: $A$ sigue a $5\ \text{m/s}$ y $B$ sale a $9\ \text{m/s}$, las dos en el sentido inicial de $A$.**
@fast
Usa la velocidad del centro de masa: $v_{cm} = \dfrac{p_{\text{total}}}{m_{\text{total}}} = \dfrac{24}{4} = 6\ \text{m/s}$. En todo choque frontal, cada velocidad final es

$$v' = (1 + e)\,v_{cm} - e\,v$$

Para $A$: $1{,}5(6) - 0{,}5(8) = 5\ \text{m/s}$. Para $B$: $1{,}5(6) - 0{,}5(0) = 9\ \text{m/s}$. Con $e = 0$ (plástico) los dos salen a $v_{cm}$, y con $e = 1$ (elástico) queda $v' = 2v_{cm} - v$.

@ejemplo De la teoría al ejercicio: péndulo balístico
@q
Una bala de $20\ \text{g}$ se incrusta en un bloque de madera de $1{,}98\ \text{kg}$ que cuelga de un hilo. Después del impacto, el conjunto sube $45\ \text{cm}$ por encima de su posición inicial. ¿Con qué rapidez iba la bala? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_c1":[5.5,6],"_c2":[0.5,6],"_o":[2.5,6],"_k":[2.5,2],"_a1":[2,1],"_a2":[3,1],"_a3":[3,2],"_a4":[2,2],"_n":[4.9,2.8],"_f1":[4.4,1.8],"_f2":[5.4,1.8],"_f3":[5.4,2.8],"_f4":[4.4,2.8],"_x":[0.3,1.5],"_x2":[1.5,1.5],"_h1":[3.2,1],"_h2":[6.3,1],"_h3":[5.5,1.8],"_h4":[6.3,1.8],"_m1":[6.1,1],"_m2":[6.1,1.8]},"seg":[["_c1","_c2","ground"],["_o","_k"],["_o","_n","dash"],["_f1","_f2","dash"],["_f2","_f3","dash"],["_f3","_f4","dash"],["_f4","_f1","dash"],["_x","_x2","force","v"],["_h1","_h2","dash"],["_h3","_h4","dash"],["_m1","_m2","arrow"],["_m2","_m1","arrow"]],"fill":[["_a1","_a2","_a3","_a4"]],"circ":[{"c":"_x","r":0.1,"fill":true}],"txt":[{"at":[2.5,1.5],"t":"M"},{"at":[0.3,1.85],"t":"m"},{"at":[6.5,1.4],"t":"h"}],"w":300,"cap":"La bala se incrusta y el bloque sube una altura h."}
@idea
Es el **péndulo balístico** (tarjeta *Rebote en el piso y péndulo balístico*): hay un choque plástico (la bala se incrusta) seguido de una subida. Cada etapa tiene su propia ley de conservación.
@trad
**Esquema.** Etapa 1: la bala ($m = 0{,}02\ \text{kg}$, rapidez $v$) choca con el bloque ($M = 1{,}98\ \text{kg}$) y salen juntos con $V$. Etapa 2: el conjunto sube $h = 0{,}45\ \text{m}$ y se detiene.

**Etapa 2 (energía).** $\dfrac{1}{2}(m + M)V^2 = (m + M)\,g\,h$, así que $V = \sqrt{2gh} = \sqrt{2(10)(0{,}45)} = 3\ \text{m/s}$.

**Etapa 1 (cantidad de movimiento).** $m\,v = (m + M)\,V$, es decir, $0{,}02\,v = 2 \cdot 3$:

$$v = \frac{6\ \text{kg}\cdot\text{m/s}}{0{,}02\ \text{kg}} = 300\ \text{m/s}$$

**Respuesta: la bala iba a $300\ \text{m/s}$.**
@fast
La masa total ($2\ \text{kg}$) es $100$ veces la de la bala ($0{,}02\ \text{kg}$), así que la bala iba $100$ veces más rápido que el conjunto: $v = 100\sqrt{2gh} = 100 \cdot 3 = 300\ \text{m/s}$. Dato curioso: al bloque solo le queda $\frac{1}{100}$ de la energía de la bala; el $99\,\%$ se pierde en el choque.

@ejercicio
id: f1-impulso-e01
nivel: 1
diag: si
@q
Sobre un bloque de $4\ \text{kg}$, en reposo sobre un piso horizontal liso, actúa una fuerza horizontal constante de $40\ \text{N}$ durante $0{,}5\ \text{s}$. ¿Qué rapidez adquiere el bloque?
@opts
A) $10\ \text{m/s}$
B) $2{,}5\ \text{m/s}$
C) $20\ \text{m/s}$
D) $5\ \text{m/s}$
E) $80\ \text{m/s}$
@ans D
@idea
Una fuerza constante que actúa durante un tiempo: es la tarjeta **Impulso y fuerza media**. El impulso $F\,\Delta t$ se convierte en cantidad de movimiento.
@pista
Calcula el impulso y divídelo entre la masa.
@trad
**DCL.** Sobre el bloque actúan el peso y la normal (se anulan) y la fuerza de $40\ \text{N}$, que es la resultante.

**Ley.** Teorema del impulso: $F\,\Delta t = m\,v_f - m\,v_0$, con $v_0 = 0$.

**Reemplazo.** $40\ \text{N} \cdot 0{,}5\ \text{s} = 4\ \text{kg} \cdot v_f$, es decir, $20 = 4\,v_f$.

$$v_f = \frac{20\ \text{N}\cdot\text{s}}{4\ \text{kg}} = 5\ \text{m/s}$$

**Respuesta: $5\ \text{m/s}$ (D).** La alternativa C es el impulso ($20\ \text{N}\cdot\text{s}$) y la A es el valor de la aceleración, no la rapidez.

@ejercicio
id: f1-impulso-e02
nivel: 1
@q
La gráfica muestra cómo varía la fuerza horizontal que actúa sobre un cuerpo. ¿Qué impulso recibe el cuerpo entre $t = 0$ y $t = 0{,}8\ \text{s}$?

@fig {"t":"geo","pts":{"_o":[0,0],"_t":[9.2,0],"_f":[0,4],"_p":[2,3],"_q":[6,3],"_r":[8,0],"_h1":[2,0],"_h2":[6,0],"_v":[0,3]},"seg":[["_o","_t","arrow"],["_o","_f","arrow"],["_o","_p"],["_p","_q"],["_q","_r"],["_p","_h1","dash"],["_q","_h2","dash"],["_p","_v","dash"]],"fill":[["_o","_p","_q","_r"]],"txt":[{"at":[-0.4,3],"t":"40"},{"at":[2,-0.4],"t":"0,2"},{"at":[6,-0.4],"t":"0,6"},{"at":[8,-0.4],"t":"0,8"},{"at":[0.75,4],"t":"F (N)"},{"at":[9.2,-0.4],"t":"t (s)"}],"w":320}
@opts
A) $32\ \text{N}\cdot\text{s}$
B) $16\ \text{N}\cdot\text{s}$
C) $24\ \text{N}\cdot\text{s}$
D) $20\ \text{N}\cdot\text{s}$
E) $12\ \text{N}\cdot\text{s}$
@ans C
@idea
La fuerza no es constante: se usa la tarjeta **Impulso en la gráfica F–t**. El impulso es el área bajo la gráfica, que aquí es un trapecio.
@trad
**Esquema.** La gráfica tiene tres tramos: sube de 0 a $40\ \text{N}$ entre $0$ y $0{,}2\ \text{s}$, se mantiene en $40\ \text{N}$ hasta $0{,}6\ \text{s}$ y baja a 0 en $0{,}8\ \text{s}$.

**Ley.** $I = $ área bajo la gráfica. Súmala por partes.

**Reemplazo.** Triángulo izquierdo: $\dfrac{0{,}2 \cdot 40}{2} = 4\ \text{N}\cdot\text{s}$. Rectángulo: $0{,}4 \cdot 40 = 16\ \text{N}\cdot\text{s}$. Triángulo derecho: $\dfrac{0{,}2 \cdot 40}{2} = 4\ \text{N}\cdot\text{s}$.

$$I = 4 + 16 + 4 = 24\ \text{N}\cdot\text{s}$$

**Respuesta: $24\ \text{N}\cdot\text{s}$ (C).** La A sale de tomar todo el rectángulo ($40 \cdot 0{,}8$); la B, de olvidar los triángulos, y la D, de olvidar uno de ellos.
@fast
Es un trapecio de bases $0{,}8$ y $0{,}4$ y altura $40$: $I = \dfrac{0{,}8 + 0{,}4}{2} \cdot 40 = 0{,}6 \cdot 40 = 24\ \text{N}\cdot\text{s}$.

@ejercicio
id: f1-impulso-e03
nivel: 2
diag: si
@q
Una escopeta de $5\ \text{kg}$, inicialmente en reposo, dispara un proyectil de $25\ \text{g}$ con una rapidez de $360\ \text{m/s}$. ¿Con qué rapidez retrocede la escopeta?
@opts
A) $1{,}8\ \text{m/s}$
B) $18\ \text{m/s}$
C) $0{,}18\ \text{m/s}$
D) $180\ \text{m/s}$
E) $1\,800\ \text{m/s}$
@ans A
@idea
Disparo desde el reposo: tarjeta **Conservación de la cantidad de movimiento** (retroceso). Antes del disparo $p = 0$, así que después los momentos de la escopeta y del proyectil son iguales y opuestos.
@trad
**Esquema.** Antes: todo en reposo, $p = 0$. Después: el proyectil ($0{,}025\ \text{kg}$) va hacia adelante a $360\ \text{m/s}$ y la escopeta ($5\ \text{kg}$) hacia atrás con rapidez $V$.

**Ley.** $p_{\text{antes}} = p_{\text{después}}$: $\ 0 = 0{,}025(360) - 5\,V$.

**Reemplazo.** $5\,V = 9$, de donde

$$V = \frac{9\ \text{kg}\cdot\text{m/s}}{5\ \text{kg}} = 1{,}8\ \text{m/s}$$

**Respuesta: $1{,}8\ \text{m/s}$ (A), hacia atrás.** Las demás alternativas salen de no pasar bien los $25\ \text{g}$ a kilogramos.
@fast
En una separación desde el reposo las rapideces van en razón inversa a las masas. La escopeta tiene $\dfrac{5}{0{,}025} = 200$ veces la masa del proyectil, así que retrocede $200$ veces más lento: $\dfrac{360}{200} = 1{,}8\ \text{m/s}$.

@ejercicio
id: f1-impulso-e04
nivel: 2
@q
Dos carritos se mueven sobre una misma recta, uno hacia el otro: el de $6\ \text{kg}$ va a $5\ \text{m/s}$ y el de $4\ \text{kg}$ también va a $5\ \text{m/s}$. Chocan y quedan enganchados. ¿Cuánta energía cinética se pierde en el choque?
@opts
A) $0\ \text{J}$
B) $5\ \text{J}$
C) $75\ \text{J}$
D) $125\ \text{J}$
E) $120\ \text{J}$
@ans E
@idea
«Quedan enganchados» indica un choque plástico: tarjeta **Choque plástico y choque elástico**. Primero se halla la velocidad común con conservación de $p$ (¡con signos!) y luego se comparan las energías.
@trad
**Esquema.** Toma (+) en el sentido del carrito de $6\ \text{kg}$. Antes: $v_1 = +5\ \text{m/s}$ y $v_2 = -5\ \text{m/s}$. Después: los dos juntos con $v$.

**Conservación de $p$.** $6(5) + 4(-5) = 10\,v$, es decir, $10 = 10\,v$, así que $v = 1\ \text{m/s}$.

**Energías.** Antes: $\frac{1}{2}(6)(5^2) + \frac{1}{2}(4)(5^2) = 75 + 50 = 125\ \text{J}$. Después: $\frac{1}{2}(10)(1^2) = 5\ \text{J}$.

$$\Delta E = 125\ \text{J} - 5\ \text{J} = 120\ \text{J}$$

**Respuesta: $120\ \text{J}$ (E).** Si olvidas el signo del segundo carrito, sale $v = 5\ \text{m/s}$ y una pérdida de $0\ \text{J}$ (A), la trampa del ejercicio.
@fast
En un choque plástico la energía perdida es $\Delta E = \dfrac{1}{2}\mu\,v_{\text{rel}}^2$, donde $\mu = \dfrac{m_1 m_2}{m_1 + m_2} = \dfrac{6 \cdot 4}{10} = 2{,}4\ \text{kg}$ y $v_{\text{rel}} = 5 + 5 = 10\ \text{m/s}$ es la rapidez con que se acercan: $\Delta E = \dfrac{1}{2}(2{,}4)(100) = 120\ \text{J}$.

@ejercicio
id: f1-impulso-e05
nivel: 2
@q
Una pelota se suelta desde $3{,}2\ \text{m}$ de altura y, después del primer rebote en el piso, sube hasta $0{,}8\ \text{m}$. Si el coeficiente de restitución no cambia, ¿hasta qué altura subirá después del segundo rebote?
@opts
A) $0{,}4\ \text{m}$
B) $0{,}2\ \text{m}$
C) $0{,}1\ \text{m}$
D) $0{,}05\ \text{m}$
E) $0{,}6\ \text{m}$
@ans B
@idea
Pelota que rebota en el piso: tarjeta **Rebote en el piso y péndulo balístico**, con $e = \sqrt{h'/h}$ y $h' = e^2 h$. El dato de las dos primeras alturas da el coeficiente.
@trad
**Esquema.** Primera caída: $h_0 = 3{,}2\ \text{m}$. Primer rebote: $h_1 = 0{,}8\ \text{m}$. Segundo rebote: $h_2 = ?$

**Coeficiente.** $e = \sqrt{\dfrac{h_1}{h_0}} = \sqrt{\dfrac{0{,}8}{3{,}2}} = \sqrt{0{,}25} = 0{,}5$.

**Segundo rebote.** $h_2 = e^2\,h_1 = 0{,}25 \cdot 0{,}8\ \text{m} = 0{,}2\ \text{m}$.

**Respuesta: $0{,}2\ \text{m}$ (B).** La alternativa A sale de multiplicar por $e$ en vez de $e^2$.
@fast
Cada rebote multiplica la altura por el mismo factor: $\dfrac{0{,}8}{3{,}2} = \dfrac{1}{4}$. Entonces $3{,}2 \to 0{,}8 \to 0{,}2\ \text{m}$. Ni siquiera necesitas calcular $e$.

@ejercicio
id: f1-impulso-e06
nivel: 2
@q
Una esfera de $2\ \text{kg}$ que se mueve a $6\ \text{m/s}$ choca de frente con otra de $4\ \text{kg}$ que está en reposo. Si el coeficiente de restitución es $0{,}5$, ¿con qué rapidez sale la esfera de $4\ \text{kg}$?
@opts
A) $2\ \text{m/s}$
B) $4\ \text{m/s}$
C) $1{,}5\ \text{m/s}$
D) $3\ \text{m/s}$
E) $6\ \text{m/s}$
@ans D
@idea
Choque frontal con $e$ conocido: tarjeta **Choques y coeficiente de restitución**. Se plantean conservación de $p$ y la definición de $e$, y se resuelve el sistema.
@trad
**Esquema.** (+) en el sentido inicial de la esfera de $2\ \text{kg}$. Antes: $v_1 = 6\ \text{m/s}$, $v_2 = 0$. Después: $v_1'$ y $v_2'$.

**Conservación de $p$.** $2(6) = 2v_1' + 4v_2'$, es decir, $v_1' + 2v_2' = 6$.

**Restitución.** $0{,}5 = \dfrac{v_2' - v_1'}{6}$, es decir, $v_2' - v_1' = 3$, o sea, $v_1' = v_2' - 3$.

**Resuelve.** $v_2' - 3 + 2v_2' = 6$, de donde $v_2' = 3\ \text{m/s}$ (y $v_1' = 0$: la primera esfera queda en reposo).

**Respuesta: $3\ \text{m/s}$ (D).** La A es lo que saldría si quedaran unidas ($e = 0$) y la B, si el choque fuera elástico ($e = 1$).
@fast
Velocidad del centro de masa: $v_{cm} = \dfrac{2 \cdot 6}{6} = 2\ \text{m/s}$. Con $v' = (1 + e)\,v_{cm} - e\,v$, para la esfera en reposo: $v_2' = 1{,}5 \cdot 2 - 0 = 3\ \text{m/s}$.

@ejercicio
id: f1-impulso-e07
nivel: 3
@q
Una bala de $40\ \text{g}$ que va horizontalmente a $500\ \text{m/s}$ atraviesa un bloque de $3\ \text{kg}$ que está en reposo sobre un piso horizontal, y sale por el otro lado a $200\ \text{m/s}$. Si el coeficiente de rozamiento cinético entre el bloque y el piso es $0{,}4$, ¿qué distancia recorre el bloque hasta detenerse? ($g = 10\ \text{m/s}^2$)
@opts
A) $2\ \text{m}$
B) $4\ \text{m}$
C) $1\ \text{m}$
D) $8\ \text{m}$
E) $0{,}5\ \text{m}$
@ans A
@idea
Combina la tarjeta **Conservación de la cantidad de movimiento** (el paso de la bala dura muy poco, así que $p$ se conserva aunque haya rozamiento) con la dinámica: después del impacto, el rozamiento frena al bloque.
@pista
Primero halla la rapidez del bloque justo después de que la bala lo atraviesa; luego, cuánto lo frena el rozamiento.
@trad
**Esquema.** Bala: $m = 0{,}04\ \text{kg}$, pasa de $500$ a $200\ \text{m/s}$. Bloque: $M = 3\ \text{kg}$, pasa del reposo a $V$.

**Conservación de $p$.** $0{,}04(500) = 0{,}04(200) + 3\,V$, es decir, $20 = 8 + 3V$, así que $V = 4\ \text{m/s}$.

**DCL del bloque después del impacto.** Normal $N = Mg = 30\ \text{N}$; rozamiento $f = \mu N = 0{,}4 \cdot 30 = 12\ \text{N}$, opuesto al movimiento. Desaceleración: $a = \dfrac{12\ \text{N}}{3\ \text{kg}} = 4\ \text{m/s}^2$.

**Cinemática.** $v_f^2 = V^2 - 2ad$ con $v_f = 0$:

$$d = \frac{V^2}{2a} = \frac{(4\ \text{m/s})^2}{2 \cdot 4\ \text{m/s}^2} = 2\ \text{m}$$

**Respuesta: $2\ \text{m}$ (A).** La B sale de olvidar el 2 en $V^2 = 2ad$.
@fast
Lo que pierde la bala lo gana el bloque: $0{,}04 \cdot 300 = 12\ \text{kg}\cdot\text{m/s}$, así que $V = \dfrac{12}{3} = 4\ \text{m/s}$. Con rozamiento, la distancia de frenado es $d = \dfrac{V^2}{2\mu g} = \dfrac{16}{8} = 2\ \text{m}$.

@ejercicio
id: f1-impulso-e08
nivel: 3
@q
En un cruce de calles, un auto de $1\,200\ \text{kg}$ que va hacia el este a $9\ \text{m/s}$ choca con una camioneta de $1\,800\ \text{kg}$ que va hacia el norte a $8\ \text{m/s}$. Después del choque los dos vehículos quedan enganchados. ¿Con qué rapidez se mueven justo después del choque?

@fig {"t":"geo","pts":{"O":[0,0],"_c1":[-4.2,-0.35],"_c2":[-3,-0.35],"_c3":[-3,0.35],"_c4":[-4.2,0.35],"_a1":[-3,0],"_a2":[-1.2,0],"_k1":[-0.4,-4.4],"_k2":[0.4,-4.4],"_k3":[0.4,-2.8],"_k4":[-0.4,-2.8],"_b1":[0,-2.8],"_b2":[0,-1.2],"_n1":[2,1],"_n2":[2,2.2]},"seg":[["_a1","_a2","force"],["_b1","_b2","force"],["_n1","_n2","arrow"]],"fill":[["_c1","_c2","_c3","_c4"],["_k1","_k2","_k3","_k4"]],"dots":["O"],"txt":[{"at":[-3.6,0.85],"t":"1 200 kg"},{"at":[-2.1,0.45],"t":"9 m/s"},{"at":[1.4,-3.6],"t":"1 800 kg"},{"at":[0.8,-2],"t":"8 m/s"},{"at":[2.5,1.9],"t":"N"}],"w":280}
@opts
A) $8{,}4\ \text{m/s}$
B) $1{,}2\ \text{m/s}$
C) $6\ \text{m/s}$
D) $8{,}5\ \text{m/s}$
E) $15\ \text{m/s}$
@ans C
@idea
Choque plástico en dos dimensiones: tarjeta **Conservación de la cantidad de movimiento**, recordando que $\vec{p}$ es un ==vector==. Los momentos este y norte son perpendiculares: se suman con Pitágoras.
@pista
Calcula el momento de cada vehículo. ¿Qué triángulo notable forman?
@trad
**Esquema.** Antes: auto, $p_1 = 1\,200 \cdot 9 = 10\,800\ \text{kg}\cdot\text{m/s}$ hacia el este; camioneta, $p_2 = 1\,800 \cdot 8 = 14\,400\ \text{kg}\cdot\text{m/s}$ hacia el norte. Después: los dos juntos ($3\,000\ \text{kg}$) con velocidad $\vec{v}$.

**Ley.** $\vec{p}_{\text{antes}} = \vec{p}_{\text{después}}$. Como $\vec{p}_1 \perp \vec{p}_2$, el módulo del momento total es

$$p = \sqrt{10\,800^2 + 14\,400^2} = 18\,000\ \text{kg}\cdot\text{m/s}$$

**Reemplazo.** $3\,000\,v = 18\,000$, así que $v = 6\ \text{m/s}$, en una dirección de $53^\circ$ al norte del este ($\tan\theta = \frac{14\,400}{10\,800} = \frac{4}{3}$).

**Respuesta: $6\ \text{m/s}$ (C).** La A sale de sumar los momentos como números, $\dfrac{10\,800 + 14\,400}{3\,000} = 8{,}4$; la B, de restarlos.
@fast
Los momentos están en la razón $10\,800 : 14\,400 = 3 : 4$, así que con el triángulo $3$-$4$-$5$ el total es $5 \cdot 3\,600 = 18\,000$. Divide entre la masa total: $\dfrac{18\,000}{3\,000} = 6\ \text{m/s}$.
