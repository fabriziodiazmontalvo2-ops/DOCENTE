@leccion f2-ondas
titulo: Ondas mecánicas y sonido
resumen: Aprenderás a usar v = λf, la rapidez de una onda en una cuerda, las ondas estacionarias y los tubos sonoros, el eco, los decibeles y el efecto Doppler, que son los modelos de ondas que más se preguntan.
prerrequisitos: f1-mas, f1-dinamica, f1-mru

@examen
La UNCP pregunta ondas con fórmulas cortas: casi siempre basta $v = \lambda f$ y una relación más. En sus exámenes ya salió una **cuerda fija en sus extremos que vibra con ondas estacionarias**: con $v = \lambda f$ se halla $\lambda$ y se cuenta cuántos husos (medias longitudes de onda) caben en la cuerda.

Otros modelos típicos del examen de admisión:

- **Elementos de la onda**: leer $\lambda$, $A$ y $T$ en un dibujo o en una gráfica, y usar $v = \lambda f$.
- **Ondas en cuerdas**: $v = \sqrt{T/\mu}$ y qué pasa si cambias la tensión o la cuerda.
- **Sonido**: eco ($d = \frac{vt}{2}$) y tubos abiertos o cerrados.
- **Intensidad y decibeles**: $\beta = 10\log\frac{I}{I_0}$; multiplicar la intensidad por 10 suma 10 dB.
- **Efecto Doppler**: una fuente o un observador que se acercan o se alejan.

También aparecen proposiciones V/F de conceptos: ondas transversales y longitudinales, que el sonido no viaja en el vacío, que la frecuencia no cambia al pasar de un medio a otro.

@teoria Ondas mecánicas y sus tipos
Una **onda** es una perturbación que viaja y transporta **energía**, pero no materia: cuando pasa una ola, un corcho sube y baja, pero no avanza con ella. Las **ondas mecánicas** (en una cuerda, en el agua, el sonido) necesitan un medio material para propagarse; por eso el sonido no viaja en el vacío.

**Onda transversal**: las partículas del medio vibran **perpendicularmente** a la dirección en que avanza la onda. Ejemplo: una cuerda tensa.

@fig {"t":"geo","pts":{"_e1":[0,0],"_e2":[8.4,0],"_p":[4,0],"_u":[4,0.95],"_d":[4,-0.95],"_v1":[5.6,1.5],"_v2":[7.8,1.5]},"seg":[["_e1","_e2","dash"],["_p","_u","arrow"],["_p","_d","arrow"],["_v1","_v2","force"]],"fn":[{"f":"0.8*sin(PI*x/2)","dom":[0,8]}],"dots":["_p"],"txt":[{"at":[6.7,1.9],"t":"propagación"},{"at":[4,-1.35],"t":"vibración"}],"w":320,"cap":"Onda transversal: cada punto sube y baja mientras la onda avanza."}

**Onda longitudinal**: las partículas vibran **en la misma dirección** en que avanza la onda y forman compresiones y enrarecimientos. Ejemplos: el sonido, un resorte que se empuja de un extremo.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[0.5,0],"_c":[2.1,0],"_d":[2.6,0],"_e":[4.2,0],"_f":[4.7,0],"_g":[6.3,0],"_h":[6.8,0],"_v1":[5.3,0.8],"_v2":[7.3,0.8]},"seg":[["_a","_b","spring"],["_b","_c","spring"],["_c","_d","spring"],["_d","_e","spring"],["_e","_f","spring"],["_f","_g","spring"],["_g","_h","spring"],["_v1","_v2","force"]],"txt":[{"at":[0.25,-0.6],"t":"C"},{"at":[1.3,-0.6],"t":"R"},{"at":[2.35,-0.6],"t":"C"},{"at":[3.4,-0.6],"t":"R"},{"at":[4.45,-0.6],"t":"C"},{"at":[5.5,-0.6],"t":"R"},{"at":[6.55,-0.6],"t":"C"},{"at":[6.3,1.15],"t":"propagación"}],"w":320,"cap":"Onda longitudinal en un resorte: compresiones (C) y enrarecimientos (R)."}

> **Ojo:** lo que avanza es la forma de la onda y su energía. Cada partícula solo oscila alrededor de su posición, con un MAS: por eso la onda tiene el mismo periodo y la misma frecuencia que la fuente que la produce.

@teoria Elementos de una onda y rapidez de propagación
- **Amplitud** $A$: el mayor alejamiento de un punto respecto de su posición de equilibrio.
- **Longitud de onda** $\lambda$: distancia entre dos crestas (o dos valles) consecutivas. Es lo que avanza la onda en un periodo.
- **Periodo** $T$ y **frecuencia** $f = \dfrac{1}{T}$: los de la vibración de cada punto, que son los de la fuente.

@fig {"t":"geo","pts":{"_e1":[0,0],"_e2":[8.9,0],"_l1":[1,1.6],"_l2":[5,1.6],"_k1":[1,1.1],"_k2":[1,1.8],"_k3":[5,1.1],"_k4":[5,1.8],"_g1":[7,-1],"_g2":[8.9,-1],"_a0":[8.7,0],"_a1":[8.7,-1],"_am":[8.7,-0.5]},"seg":[["_e1","_e2","dash"],["_l1","_l2","arrow"],["_l2","_l1","arrow"],["_k1","_k2","dash"],["_k3","_k4","dash"],["_g1","_g2","dash"],["_am","_a0","arrow"],["_am","_a1","arrow"]],"fn":[{"f":"sin(PI*x/2)","dom":[0,8]}],"txt":[{"at":[3,1.9],"t":"λ"},{"at":[6.3,1.05],"t":"cresta"},{"at":[3,-1.4],"t":"valle"},{"at":[9.1,-0.5],"t":"A"}],"w":330,"cap":"La longitud de onda λ va de cresta a cresta; la amplitud A, del eje a una cresta o a un valle."}

En un periodo la onda avanza una longitud de onda, así que su rapidez es:

$$v = \frac{\lambda}{T} = \lambda f$$

> **Ejemplo:** un sonido de $170\ \text{Hz}$ tiene en el aire una longitud de onda de $2\ \text{m}$. Su rapidez es $v = (2\ \text{m})(170\ \text{Hz}) = 340\ \text{m/s}$.

> **Ojo:** la frecuencia la impone la fuente y la rapidez, el medio. Si la onda pasa a otro medio, $f$ **no cambia**; cambian $v$ y $\lambda$. Un sonido de $500\ \text{Hz}$ tiene $\lambda = \frac{340}{500} = 0{,}68\ \text{m}$ en el aire y $\lambda = \frac{1500}{500} = 3\ \text{m}$ en el agua, donde viaja a $1500\ \text{m/s}$.

@teoria Rapidez de una onda en una cuerda
En una cuerda tensa, la rapidez de la onda depende de la **tensión** $T$ (en N; no la confundas con el periodo) y de la **densidad lineal** $\mu$, que es la masa por cada metro de cuerda:

$$v = \sqrt{\frac{T}{\mu}} \qquad\qquad \mu = \frac{m}{L}\ \ (\text{kg/m})$$

@fig {"t":"geo","pts":{"_w1":[0,3.4],"_w2":[0,1.8],"_m1":[0,1.8],"_m2":[6,1.8],"_s1":[0,2.6],"_s2":[6,2.6],"_p":[6,2.2],"_v1":[6.4,2.2],"_v2":[6.4,1.0],"_b1":[6,0.2],"_b2":[6.8,0.2],"_b3":[6.8,1.0],"_b4":[6,1.0],"_q1":[6,2.2],"_q2":[5.6,1.8]},"seg":[["_w1","_w2","ground"],["_m1","_m2","ground"],["_s1","_s2"],["_v1","_v2"],["_q1","_q2"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"]],"circ":[{"c":"_p","r":0.4}],"fill":[["_b1","_b2","_b3","_b4"]],"txt":[{"at":[3,3],"t":"cuerda: μ = m/L"},{"at":[7.6,1.6],"t":"T = mg"},{"at":[6.4,0.6],"t":"m"}],"w":320,"cap":"El bloque colgante tensa la cuerda: la tensión es igual a su peso."}

> **Ejemplo:** una cuerda de $2\ \text{m}$ y $40\ \text{g}$ tiene $\mu = \dfrac{0{,}04\ \text{kg}}{2\ \text{m}} = 0{,}02\ \text{kg/m}$. Si se tensa con $50\ \text{N}$: $v = \sqrt{\dfrac{50}{0{,}02}} = \sqrt{2500} = 50\ \text{m/s}$.

> **Truco:** $v$ va con la **raíz** de la tensión: si la tensión se multiplica por 4, la rapidez se duplica. Una cuerda más gruesa (mayor $\mu$) transmite las ondas más despacio.

@teoria Ondas estacionarias en una cuerda
Si una cuerda **fija en sus dos extremos** vibra, las ondas se reflejan en los extremos y se superponen. Se forma una **onda estacionaria**: hay puntos que no vibran (**nodos**, N) y puntos que vibran con la máxima amplitud (**vientres**, V). La cuerda queda dividida en **husos**, y cada huso mide media longitud de onda.

@fig {"t":"geo","pts":{"_l1":[0,1.2],"_l2":[0,-1.2],"_r1":[6,-1.2],"_r2":[6,1.2],"_n0":[0,0],"_n1":[2,0],"_n2":[4,0],"_n3":[6,0],"_d1":[0,-1.5],"_d2":[2,-1.5]},"seg":[["_l1","_l2","ground"],["_r1","_r2","ground"],["_n0","_n3","dash"],["_d1","_d2","arrow"],["_d2","_d1","arrow"]],"fn":[{"f":"0.8*sin(PI*x/2)","dom":[0,6]},{"f":"-0.8*sin(PI*x/2)","dom":[0,6]}],"dots":["_n0","_n1","_n2","_n3"],"txt":[{"at":[2,0.35],"t":"N"},{"at":[4,0.35],"t":"N"},{"at":[1,1.1],"t":"V"},{"at":[3,1.1],"t":"V"},{"at":[5,1.1],"t":"V"},{"at":[1,-1.85],"t":"λ/2"}],"w":320,"cap":"Tercer armónico: 3 husos, 3 vientres (V) y 4 nodos (N, contando los extremos)."}

Con $n$ husos en una cuerda de longitud $L$:

$$L = n\,\frac{\lambda}{2} \qquad\qquad f_n = \frac{n\,v}{2L} = n\,f_1$$

Con $n = 1$ se tiene el **modo fundamental** (primer armónico); con $n = 2$, el segundo armónico, y así sucesivamente.

> **Ejemplo:** en una cuerda de $1{,}5\ \text{m}$ las ondas viajan a $120\ \text{m/s}$. Su frecuencia fundamental es $f_1 = \dfrac{120}{2(1{,}5)} = 40\ \text{Hz}$, y si vibra con 3 husos, $f_3 = 3(40) = 120\ \text{Hz}$.

> **Truco:** con $n$ husos hay $n$ vientres y $n + 1$ nodos. Para contar husos: $n = \dfrac{L}{\lambda/2} = \dfrac{2Lf}{v}$.

@teoria El sonido: eco y tubos sonoros
El **sonido** es una onda mecánica longitudinal. En el aire viaja a unos $340\ \text{m/s}$; en los líquidos y en los sólidos, más rápido. El oído humano capta de $20\ \text{Hz}$ a $20\,000\ \text{Hz}$: por debajo están los infrasonidos y por encima, los ultrasonidos.

**Eco.** El sonido va hasta el obstáculo y regresa: recorre $2d$ en el tiempo $t$.

$$2d = v\,t \qquad\Longrightarrow\qquad d = \frac{v\,t}{2}$$

@fig {"t":"geo","pts":{"_f1":[0,0],"_f2":[9,0],"_w1":[9,0],"_w2":[9,3.6],"_y":[0.6,1.6],"_i1":[1.1,2.2],"_i2":[8.6,2.2],"_o1":[8.6,1.3],"_o2":[1.1,1.3],"_d1":[0.6,-0.5],"_d2":[9,-0.5]},"seg":[["_f1","_f2","ground"],["_w1","_w2","ground"],["_i1","_i2","force"],["_o1","_o2","force"],["_d1","_d2","arrow"],["_d2","_d1","arrow"]],"dots":["_y"],"txt":[{"at":[0.6,2.1],"t":"tú"},{"at":[4.8,2.6],"t":"ida"},{"at":[4.8,0.9],"t":"vuelta (eco)"},{"at":[4.8,-0.85],"t":"d"}],"w":320,"cap":"Para el eco, el sonido recorre la distancia d dos veces."}

> **Ejemplo:** si escuchas el eco $1{,}5\ \text{s}$ después de gritar, la pared está a $d = \dfrac{340(1{,}5)}{2} = 255\ \text{m}$. El oído distingue el eco si llega al menos $0{,}1\ \text{s}$ después, así que la pared debe estar a $\frac{340(0{,}1)}{2} = 17\ \text{m}$ o más.

**Tubos sonoros.** En un tubo el aire forma ondas estacionarias: en un extremo **abierto** hay un vientre y en un extremo **cerrado**, un nodo.

- Tubo **abierto** en los dos extremos: $f_n = \dfrac{n\,v}{2L}$, con $n = 1, 2, 3, \ldots$
- Tubo **cerrado** en un extremo: $f_n = \dfrac{n\,v}{4L}$, solo con $n$ **impar**: $1, 3, 5, \ldots$

@fig {"t":"geo","pts":{"_a1":[0,0.7],"_a2":[5,0.7],"_b1":[0,-0.7],"_b2":[5,-0.7]},"seg":[["_a1","_a2"],["_b1","_b2"],["_b2","_a2","bold"]],"fn":[{"f":"0.5*cos(PI*x/10)","dom":[0,5],"dash":true},{"f":"-0.5*cos(PI*x/10)","dom":[0,5],"dash":true}],"txt":[{"at":[0,1.1],"t":"abierto (V)"},{"at":[5,1.1],"t":"cerrado (N)"},{"at":[2.5,-1.1],"t":"L = λ/4"}],"w":300,"cap":"Modo fundamental de un tubo cerrado: el tubo mide un cuarto de longitud de onda."}

> **Ejemplo:** un tubo cerrado de $0{,}85\ \text{m}$ tiene $f_1 = \dfrac{340}{4(0{,}85)} = 100\ \text{Hz}$, y los siguientes armónicos son $300\ \text{Hz}$ y $500\ \text{Hz}$ (no hay $200\ \text{Hz}$). Si el mismo tubo estuviera abierto, $f_1 = \dfrac{340}{2(0{,}85)} = 200\ \text{Hz}$.

@teoria Intensidad y nivel de intensidad
La **intensidad** $I$ es la potencia que atraviesa cada metro cuadrado, en $\text{W/m}^2$. Si una fuente de potencia $P$ emite igual en todas las direcciones, a la distancia $r$ la energía se reparte sobre una esfera:

$$I = \frac{P}{4\pi r^2}$$

@fig {"t":"geo","pts":{"S":[0,0],"_r1":[1.5,0],"_r2":[2.121,2.121]},"seg":[["S","_r1"],["S","_r2"]],"circ":[{"c":"S","r":1.5},{"c":"S","r":3,"dash":true}],"dots":["S"],"txt":[{"at":[0.75,-0.3],"t":"r"},{"at":[1.05,2.2],"t":"2r"},{"at":[1.42,-1.19],"t":"I"},{"at":[2.62,-2.2],"t":"I/4"}],"w":240,"cap":"A doble distancia, la misma energía se reparte en una esfera de área 4 veces mayor."}

> **Ejemplo:** una sirena de $400\pi\ \text{W}$ produce a $10\ \text{m}$ una intensidad $I = \dfrac{400\pi}{4\pi(10^2)} = 1\ \text{W/m}^2$. A $20\ \text{m}$ la intensidad es la cuarta parte: $0{,}25\ \text{W/m}^2$.

El oído percibe la intensidad en escala logarítmica. El **nivel de intensidad** se mide en decibeles (dB):

$$\beta = 10\log\frac{I}{I_0} \qquad\qquad I_0 = 10^{-12}\ \text{W/m}^2\ \ (\text{umbral de audición})$$

> **Ejemplo:** con $I = 10^{-5}\ \text{W/m}^2$: $\beta = 10\log\dfrac{10^{-5}}{10^{-12}} = 10\log 10^{7} = 70\ \text{dB}$.

| Si la intensidad… | el nivel… |
|---|---|
| se multiplica por 10 | sube $10\ \text{dB}$ |
| se multiplica por 100 | sube $20\ \text{dB}$ |
| se duplica | sube $3\ \text{dB}$ |
| se divide entre 4 (distancia doble) | baja $6\ \text{dB}$ |

> **Truco:** $n$ fuentes iguales juntas multiplican la intensidad por $n$: $\beta_n = \beta_1 + 10\log n$. Diez parlantes de $60\ \text{dB}$ dan $70\ \text{dB}$, no $600\ \text{dB}$.

@teoria Efecto Doppler
Cuando la fuente o el observador se mueven, el observador percibe una frecuencia distinta de la que emite la fuente: **mayor si se acercan** y **menor si se alejan**. Es lo que oyes cuando pasa una ambulancia: la sirena suena más aguda al acercarse y más grave al alejarse.

@fig {"t":"geo","pts":{"_c0":[0,0],"_c1":[0.5,0],"_c2":[1,0],"_c3":[1.5,0],"S":[2,0],"_v2":[3.1,0],"_A":[-5.6,0],"_B":[5.8,0]},"seg":[["S","_v2","force"]],"circ":[{"c":"_c0","r":4},{"c":"_c1","r":3},{"c":"_c2","r":2},{"c":"_c3","r":1}],"dots":["S","_A","_B"],"txt":[{"at":[5.8,0.6],"t":"B: f mayor"},{"at":[-5.6,0.6],"t":"A: f menor"},{"at":[2.75,0.4],"t":"v"}],"w":340,"cap":"La fuente S avanza hacia B: delante de ella los frentes de onda se juntan y detrás se separan."}

$$f_O = f_F\,\frac{v \pm v_O}{v \mp v_F}$$

$v$ es la rapidez del sonido, $v_O$ la del observador y $v_F$ la de la fuente. Se usan los signos de **arriba** cuando el movimiento los **acerca** ($+v_O$ si el observador va hacia la fuente; $-v_F$ si la fuente va hacia el observador) y los de **abajo** cuando los aleja.

> **Ejemplo:** una ambulancia con sirena de $600\ \text{Hz}$ va a $40\ \text{m/s}$ hacia un peatón detenido. Él oye $f_O = 600\cdot\dfrac{340}{340 - 40} = 680\ \text{Hz}$. Cuando la ambulancia ya se aleja, oye $600\cdot\dfrac{340}{340 + 40} \approx 537\ \text{Hz}$.

> **Truco:** antes de reemplazar, decide si se acercan o se alejan. Si se acercan, la frecuencia percibida **tiene que salir mayor**; si no sale así, invertiste un signo.

@formulas
- Rapidez de una onda: $v = \lambda f = \dfrac{\lambda}{T}$
- Cuerda: $v = \sqrt{\dfrac{T}{\mu}}$, $\quad \mu = \dfrac{m}{L}$
- Ondas estacionarias en una cuerda: $L = n\dfrac{\lambda}{2}$, $\quad f_n = \dfrac{nv}{2L}$
- Tubo abierto: $f_n = \dfrac{nv}{2L}$; $\quad$ tubo cerrado: $f_n = \dfrac{nv}{4L}$ ($n$ impar)
- Eco: $d = \dfrac{vt}{2}$
- Intensidad: $I = \dfrac{P}{4\pi r^2}$; $\quad$ nivel: $\beta = 10\log\dfrac{I}{I_0}$, $\ I_0 = 10^{-12}\ \text{W/m}^2$
- Doppler: $f_O = f_F\dfrac{v \pm v_O}{v \mp v_F}$ (arriba si se acercan)

@errores
- Medir $\lambda$ de una cresta a un valle: eso es $\frac{\lambda}{2}$.
- No pasar a metros los centímetros, o a kilogramos los gramos, antes de usar las fórmulas.
- Usar la masa de la cuerda en lugar de $\mu = \frac{m}{L}$ en $v = \sqrt{T/\mu}$.
- En el eco, olvidar que el sonido hace ida y vuelta: $d = \frac{vt}{2}$, no $vt$.
- En un tubo cerrado, usar armónicos pares: solo existen los impares.
- Creer que el doble de intensidad da el doble de decibeles: solo suma $3\ \text{dB}$.
- Invertir los signos del Doppler: si se acercan, la frecuencia percibida debe salir mayor.
- Pensar que la frecuencia cambia cuando la onda pasa a otro medio: cambian $v$ y $\lambda$.

@ejemplo De la teoría al ejercicio: elementos de una onda
@q
La figura muestra una onda que viaja por una cuerda. Cada punto de la cuerda hace $30$ oscilaciones en $6\ \text{s}$. Halla la longitud de onda, la frecuencia, el periodo y la rapidez de la onda.

@fig {"t":"geo","pts":{"_e1":[0,0],"_e2":[6.4,0],"_m1":[0,-1.4],"_m2":[6,-1.4],"_mm":[3,-1.4],"_t1":[0,-1.1],"_t2":[0,-1.7],"_t3":[6,-1.1],"_t4":[6,-1.7]},"seg":[["_e1","_e2","dash"],["_mm","_m1","arrow"],["_mm","_m2","arrow"],["_t1","_t2"],["_t3","_t4"]],"fn":[{"f":"0.8*sin(PI*x/2)","dom":[0,6]}],"txt":[{"at":[3,-1.75],"t":"6 m"}],"w":300}
@idea
Se aplica la tarjeta **Elementos de una onda y rapidez de propagación**: la longitud de onda sale de la figura (cuántas ondas caben en 6 m), la frecuencia del conteo de oscilaciones y la rapidez de $v = \lambda f$.
@trad
**Esquema.** En los $6\ \text{m}$ hay dos crestas y un valle: una onda completa y media onda más. Entonces $1{,}5\,\lambda = 6\ \text{m}$ y $\lambda = 4\ \text{m}$.

**Frecuencia y periodo.** $f = \dfrac{30}{6\ \text{s}} = 5\ \text{Hz}$ y $T = \dfrac{1}{f} = 0{,}2\ \text{s}$.

**Rapidez.**

$$v = \lambda f = (4\ \text{m})(5\ \text{Hz}) = 20\ \text{m/s}$$

**Respuesta: $\lambda = 4\ \text{m}$; $f = 5\ \text{Hz}$; $T = 0{,}2\ \text{s}$; $v = 20\ \text{m/s}$.**
@fast
La onda avanza un $\lambda$ en cada periodo: $v = \dfrac{\lambda}{T} = \dfrac{4\ \text{m}}{0{,}2\ \text{s}} = 20\ \text{m/s}$. Sirve para comprobar el resultado.

@ejemplo De la teoría al ejercicio: cuerda con ondas estacionarias
@q
Una cuerda de $2\ \text{m}$ y $20\ \text{g}$ está fija en sus dos extremos y tensada con $100\ \text{N}$. Si vibra formando $4$ husos, ¿cuál es su frecuencia?
@idea
Se usan dos tarjetas: **Rapidez de una onda en una cuerda** (la tensión y la masa dan $v$) y **Ondas estacionarias en una cuerda** (los 4 husos dan $\lambda$).
@trad
**Densidad lineal.** $\mu = \dfrac{0{,}02\ \text{kg}}{2\ \text{m}} = 0{,}01\ \text{kg/m}$.

**Rapidez.** $v = \sqrt{\dfrac{100\ \text{N}}{0{,}01\ \text{kg/m}}} = \sqrt{10\,000} = 100\ \text{m/s}$.

**Longitud de onda.** Con 4 husos: $L = 4\cdot\dfrac{\lambda}{2}$, así que $2\ \text{m} = 2\lambda$ y $\lambda = 1\ \text{m}$.

**Frecuencia.**

$$f = \frac{v}{\lambda} = \frac{100\ \text{m/s}}{1\ \text{m}} = 100\ \text{Hz}$$

**Respuesta: $100\ \text{Hz}$.**
@fast
Directo con la fórmula de los armónicos: $f_n = \dfrac{n\,v}{2L} = \dfrac{4(100)}{2(2)} = 100\ \text{Hz}$.

@ejemplo De la teoría al ejercicio: decibeles y distancia
@q
A $5\ \text{m}$ de un parlante, que emite igual en todas las direcciones, el nivel de intensidad es $80\ \text{dB}$. ¿Qué nivel de intensidad percibes a $50\ \text{m}$ del parlante?
@idea
Se aplica la tarjeta **Intensidad y nivel de intensidad**: la intensidad disminuye con el cuadrado de la distancia, y luego se pasa a decibeles.
@trad
**Intensidad a 5 m.** $80 = 10\log\dfrac{I_1}{10^{-12}}$, así que $\dfrac{I_1}{10^{-12}} = 10^8$ e $I_1 = 10^{-4}\ \text{W/m}^2$.

**Intensidad a 50 m.** Como $I = \dfrac{P}{4\pi r^2}$, si la distancia se multiplica por 10 la intensidad se divide entre $10^2 = 100$: $I_2 = 10^{-6}\ \text{W/m}^2$.

**Nivel.**

$$\beta_2 = 10\log\frac{10^{-6}}{10^{-12}} = 10\log 10^{6} = 60\ \text{dB}$$

**Respuesta: $60\ \text{dB}$.**
@fast
Distancia por 10 significa intensidad entre 100, y dividir la intensidad entre 100 resta $20\ \text{dB}$: $80 - 20 = 60\ \text{dB}$. La trampa es dividir los decibeles entre 10 u 100.

@ejercicio
id: f2-ondas-e01
nivel: 1
diag: si
@q
Un sonido se propaga en el aire a $340\ \text{m/s}$ y su longitud de onda es $85\ \text{cm}$. ¿Cuál es su frecuencia?
@opts
A) $289\ \text{Hz}$
B) $400\ \text{Hz}$
C) $4\ \text{Hz}$
D) $200\ \text{Hz}$
E) $0{,}0025\ \text{Hz}$
@ans B
@idea
Rapidez y longitud de onda dan la frecuencia: tarjeta **Elementos de una onda y rapidez de propagación**, con $v = \lambda f$.
@trad
**Datos en el SI.** $v = 340\ \text{m/s}$ y $\lambda = 85\ \text{cm} = 0{,}85\ \text{m}$.

**Ley.** $v = \lambda f$, así que $f = \dfrac{v}{\lambda}$.

**Reemplazo.**

$$f = \frac{340\ \text{m/s}}{0{,}85\ \text{m}} = 400\ \text{Hz}$$

**Respuesta: $400\ \text{Hz}$ (B).** La C sale de no pasar los centímetros a metros, la A de multiplicar y la E de dividir al revés.

@ejercicio
id: f2-ondas-e02
nivel: 1
@q
Una persona grita frente a un cerro y escucha el eco $1{,}2\ \text{s}$ después. Si el sonido viaja a $340\ \text{m/s}$, ¿a qué distancia está el cerro?
@opts
A) $408\ \text{m}$
B) $102\ \text{m}$
C) $283\ \text{m}$
D) $204\ \text{m}$
E) $170\ \text{m}$
@ans D
@idea
Es un eco: tarjeta **El sonido: eco y tubos sonoros**. En $1{,}2\ \text{s}$ el sonido va hasta el cerro y vuelve.
@trad
**Esquema.** El sonido recorre la distancia $d$ dos veces: ida y vuelta.

**Ley.** $2d = v\,t$.

**Reemplazo.**

$$d = \frac{(340\ \text{m/s})(1{,}2\ \text{s})}{2} = 204\ \text{m}$$

**Respuesta: $204\ \text{m}$ (D).** La A olvida dividir entre 2 y la B divide dos veces.

@ejercicio
id: f2-ondas-e03
nivel: 2
diag: si
@q
Una cuerda de $4\ \text{m}$ de longitud y $200\ \text{g}$ de masa se tensa con una fuerza de $80\ \text{N}$. ¿Con qué rapidez viaja una onda por ella?
@opts
A) $40\ \text{m/s}$
B) $20\ \text{m/s}$
C) $10\ \text{m/s}$
D) $1600\ \text{m/s}$
E) $2\ \text{m/s}$
@ans A
@idea
Onda en una cuerda tensa: tarjeta **Rapidez de una onda en una cuerda**, con $v = \sqrt{T/\mu}$. Primero hay que hallar la densidad lineal.
@pista
En la fórmula no va la masa de la cuerda, sino su masa por metro.
@trad
**Densidad lineal.** $\mu = \dfrac{m}{L} = \dfrac{0{,}2\ \text{kg}}{4\ \text{m}} = 0{,}05\ \text{kg/m}$.

**Ley.** $v = \sqrt{\dfrac{T}{\mu}}$.

**Reemplazo.**

$$v = \sqrt{\frac{80\ \text{N}}{0{,}05\ \text{kg/m}}} = \sqrt{1600}\ \text{m/s} = 40\ \text{m/s}$$

**Respuesta: $40\ \text{m/s}$ (A).** La B usa la masa en lugar de $\mu$, la D olvida la raíz y la E multiplica $T\mu$.

@ejercicio
id: f2-ondas-e04
nivel: 2
@q
Respecto del sonido, indica el valor de verdad de las proposiciones:

I. Es una onda longitudinal.

II. Puede propagarse en el vacío.

III. Cuando pasa del aire al agua, su frecuencia no cambia.
@opts
A) VVV
B) FFV
C) VFV
D) VFF
E) FVF
@ans C
@idea
Proposiciones de concepto: tarjetas **Ondas mecánicas y sus tipos** (qué es una onda mecánica) y **Elementos de una onda y rapidez de propagación** (qué cambia al pasar a otro medio).
@trad
**I.** En el sonido, el aire vibra en la misma dirección en que avanza la onda: es longitudinal. **Verdadera.**

**II.** El sonido es una onda mecánica: necesita un medio material. En el vacío no hay nada que vibre. **Falsa.**

**III.** La frecuencia la impone la fuente; al cambiar de medio cambian la rapidez y la longitud de onda, pero no la frecuencia. **Verdadera.**

**Respuesta: VFV (C).**
@fast
II es la clave: el sonido no viaja en el vacío (por eso en el espacio no se oyen las explosiones). Las únicas alternativas con F en el segundo lugar y V en el primero son C y D; como III es verdadera, queda C.

@ejercicio
id: f2-ondas-e05
nivel: 2
@q
Una cuerda de $1{,}2\ \text{m}$, fija en sus extremos, vibra con una frecuencia de $150\ \text{Hz}$ en la forma que muestra la figura. ¿Con qué rapidez viajan las ondas en la cuerda?

@fig {"t":"geo","pts":{"_l1":[0,1.1],"_l2":[0,-1.1],"_r1":[6,-1.1],"_r2":[6,1.1],"_n0":[0,0],"_n3":[6,0],"_m1":[0,-1.5],"_m2":[6,-1.5],"_mm":[3,-1.5]},"seg":[["_l1","_l2","ground"],["_r1","_r2","ground"],["_n0","_n3","dash"],["_mm","_m1","arrow"],["_mm","_m2","arrow"]],"fn":[{"f":"0.7*sin(PI*x/2)","dom":[0,6]},{"f":"-0.7*sin(PI*x/2)","dom":[0,6]}],"txt":[{"at":[3,-1.85],"t":"1,2 m"}],"w":300}
@opts
A) $60\ \text{m/s}$
B) $90\ \text{m/s}$
C) $180\ \text{m/s}$
D) $360\ \text{m/s}$
E) $120\ \text{m/s}$
@ans E
@idea
Cuerda fija con husos: tarjeta **Ondas estacionarias en una cuerda**. Se cuentan los husos para hallar $\lambda$ y luego se usa $v = \lambda f$.
@trad
**Esquema.** La figura muestra 3 husos, y cada huso mide $\frac{\lambda}{2}$: $L = 3\cdot\dfrac{\lambda}{2}$.

**Longitud de onda.** $1{,}2\ \text{m} = \dfrac{3\lambda}{2}$, así que $\lambda = 0{,}8\ \text{m}$.

**Rapidez.**

$$v = \lambda f = (0{,}8\ \text{m})(150\ \text{Hz}) = 120\ \text{m/s}$$

**Respuesta: $120\ \text{m/s}$ (E).** La A toma un huso como si fuera una longitud de onda ($\lambda = \frac{L}{3}$), la B usa $\lambda = \frac{L}{2}$, la C usa $\lambda = L$ y la D, $\lambda = 2L$.
@fast
$f_n = \dfrac{n\,v}{2L}$ con $n = 3$: $v = \dfrac{2Lf}{n} = \dfrac{2(1{,}2)(150)}{3} = 120\ \text{m/s}$.

@ejercicio
id: f2-ondas-e06
nivel: 2
@q
Una máquina produce un nivel de intensidad de $70\ \text{dB}$ en cierto punto. Si se encienden $10$ máquinas iguales a la misma distancia de ese punto, ¿cuál es el nivel de intensidad que se mide allí?
@opts
A) $700\ \text{dB}$
B) $80\ \text{dB}$
C) $71\ \text{dB}$
D) $90\ \text{dB}$
E) $140\ \text{dB}$
@ans B
@idea
Varias fuentes iguales: tarjeta **Intensidad y nivel de intensidad**. Lo que se suma son las intensidades, no los decibeles.
@pista
Diez máquinas iguales producen diez veces la intensidad de una.
@trad
**Intensidad de una máquina.** $70 = 10\log\dfrac{I_1}{10^{-12}}$, así que $I_1 = 10^{-5}\ \text{W/m}^2$.

**Diez máquinas.** Las intensidades se suman: $I = 10\,I_1 = 10^{-4}\ \text{W/m}^2$.

**Nivel.**

$$\beta = 10\log\frac{10^{-4}}{10^{-12}} = 10\log 10^{8} = 80\ \text{dB}$$

**Respuesta: $80\ \text{dB}$ (B).** La A suma los decibeles y la C suma solo $\log 10 = 1$, olvidando el factor 10 de la fórmula.
@fast
Multiplicar la intensidad por 10 suma $10\ \text{dB}$: $70 + 10 = 80\ \text{dB}$.

@ejercicio
id: f2-ondas-e07
nivel: 3
@q
La bocina de un auto suena con frecuencia constante. Un peatón detenido escucha $612\ \text{Hz}$ cuando el auto se le acerca y $544\ \text{Hz}$ cuando se aleja. Si el sonido viaja a $340\ \text{m/s}$, determina la rapidez del auto y la frecuencia de la bocina.
@opts
A) $20\ \text{m/s}$ y $578\ \text{Hz}$
B) $40\ \text{m/s}$ y $578\ \text{Hz}$
C) $20\ \text{m/s}$ y $576\ \text{Hz}$
D) $10\ \text{m/s}$ y $576\ \text{Hz}$
E) $34\ \text{m/s}$ y $612\ \text{Hz}$
@ans C
@idea
Fuente que se acerca y luego se aleja de un observador quieto: tarjeta **Efecto Doppler**. Se escriben dos ecuaciones (acercamiento y alejamiento) con dos incógnitas: la rapidez del auto y la frecuencia de la bocina.
@pista
Divide las dos ecuaciones del Doppler: la frecuencia de la bocina se simplifica y queda solo la rapidez del auto.
@trad
**Esquema.** Observador quieto ($v_O = 0$); la fuente se mueve con rapidez $u$. Al acercarse, el denominador lleva $-u$; al alejarse, $+u$.

**Leyes.** $612 = f\,\dfrac{340}{340 - u}$ y $544 = f\,\dfrac{340}{340 + u}$.

**Divide.** $\dfrac{612}{544} = \dfrac{340 + u}{340 - u}$. Como $\dfrac{612}{544} = \dfrac{9}{8}$: $9(340 - u) = 8(340 + u)$, de donde $340 = 17u$ y $u = 20\ \text{m/s}$.

**Frecuencia de la bocina.**

$$f = 612\cdot\frac{340 - 20}{340} = 612\cdot\frac{320}{340} = 576\ \text{Hz}$$

Comprobación: $544\cdot\dfrac{340 + 20}{340} = 576\ \text{Hz}$.

**Respuesta: $20\ \text{m/s}$ y $576\ \text{Hz}$ (C).** La A usa el promedio de las dos frecuencias, que no es la frecuencia de la bocina.
@fast
De $\dfrac{f_{\text{acerca}}}{f_{\text{aleja}}} = \dfrac{v + u}{v - u} = \dfrac{9}{8}$ sale $u = v\cdot\dfrac{9 - 8}{9 + 8} = \dfrac{340}{17} = 20\ \text{m/s}$. Eso deja A y C; el promedio $578\ \text{Hz}$ es la trampa, porque el Doppler no sube y baja la frecuencia en la misma cantidad.

@ejercicio
id: f2-ondas-e08
nivel: 3
@q
A $10\ \text{m}$ de una fuente sonora que emite igual en todas las direcciones, el nivel de intensidad es $100\ \text{dB}$. ¿Cuál es la potencia de la fuente?
@opts
A) $0{,}4\pi\ \text{W}$
B) $\pi\ \text{W}$
C) $2\pi\ \text{W}$
D) $4\pi\ \text{W}$
E) $40\pi\ \text{W}$
@ans D
@idea
Se combinan las dos fórmulas de la tarjeta **Intensidad y nivel de intensidad**: con los decibeles se halla $I$, y con $I = \dfrac{P}{4\pi r^2}$ se despeja la potencia.
@pista
Primero pasa $100\ \text{dB}$ a intensidad en $\text{W/m}^2$.
@trad
**Intensidad.** $100 = 10\log\dfrac{I}{10^{-12}}$, así que $\dfrac{I}{10^{-12}} = 10^{10}$ e $I = 10^{-2}\ \text{W/m}^2$.

**Esquema.** La energía se reparte sobre una esfera de radio $r = 10\ \text{m}$, de área $4\pi r^2$.

**Potencia.**

$$P = I\cdot 4\pi r^2 = (10^{-2}\ \text{W/m}^2)(4\pi)(10\ \text{m})^2 = 4\pi\ \text{W} \approx 12{,}6\ \text{W}$$

**Respuesta: $4\pi\ \text{W}$ (D).** La A usa $r$ en lugar de $r^2$, la B olvida el 4 del área de la esfera y la C usa media esfera.
