@leccion f1-mas
titulo: Movimiento armónico simple y péndulo
resumen: Aprenderás a leer la ecuación del MAS, a calcular velocidad, aceleración y energía de un oscilador, y a usar los periodos del sistema masa–resorte y del péndulo simple, que son las fórmulas que más se preguntan del tema.
prerrequisitos: f1-circular, f1-dinamica, f1-energia

@examen
El MAS se pregunta seguido en la UNCP, siempre con fórmulas directas de uno o dos pasos. Los modelos que ya salieron en sus exámenes:

- **Leer la ecuación** $x = A\operatorname{sen}(\omega t)$: rapidez y aceleración máximas ($A\omega$ y $A\omega^2$), o el periodo a partir de $A$ y $v_{\text{máx}}$.
- **Ecuación a partir de la condición inicial**: con la frecuencia (o el periodo) y dónde está el cuerpo en $t = 0$ (en un extremo, en $-\frac{A}{2}$ yendo hacia la P.E.), eliges la ecuación de posición o de velocidad, con seno o con coseno.
- **Rapidez en una posición**: con $v = \omega\sqrt{A^2 - x^2}$ se halla $\omega$, la rapidez o la aceleración máxima.
- **Energía del oscilador**: dónde está el cuerpo cuando su energía cinética es una fracción de la total, o cuánta energía cinética tiene en un instante dado (a un cuarto de periodo de un extremo pasa por la P.E.).
- **Sistema masa–resorte**: periodo con uno o dos resortes, o cómo cambia el periodo al agregar masa.
- **Péndulo simple**: la razón entre los periodos de dos péndulos de distinta longitud.

También pueden pedirte la distancia recorrida en un tiempo dado (en cada periodo recorre $4A$) o proposiciones V/F del péndulo. Suelen darte $\pi^2 = 10$ o $g = \pi^2$ para que las raíces salgan exactas, y casi todo se resuelve con ==proporciones==: el periodo va con la **raíz** de la masa o de la longitud.

@teoria Elementos del movimiento armónico simple
Un cuerpo tiene **movimiento oscilatorio** cuando va y viene alrededor de una **posición de equilibrio** (P.E.). Si la fuerza que lo regresa es proporcional a cuánto se aleja, el movimiento es **armónico simple** (MAS). El ejemplo típico es un bloque unido a un resorte sobre un piso liso.

@fig {"t":"geo","pts":{"_w1":[0,2],"_w2":[0,0],"_f2":[8,0],"_s2":[4,0.6],"_m1":[4,0],"_m2":[5.2,0],"_m3":[5.2,1.2],"_m4":[4,1.2],"_l1":[2.6,-0.1],"_l2":[2.6,1.9],"_c1":[4.6,-0.1],"_c2":[4.6,1.9],"_r1":[6.6,-0.1],"_r2":[6.6,1.9],"_s1":[0,0.6]},"seg":[["_w1","_w2","ground"],["_w2","_f2","ground"],["_s1","_s2","spring"],["_l1","_l2","dash"],["_c1","_c2","dash"],["_r1","_r2","dash"],["_m1","_m2"],["_m2","_m3"],["_m3","_m4"],["_m4","_m1"]],"fill":[["_m1","_m2","_m3","_m4"]],"txt":[{"at":[2.6,2.25],"t":"−A"},{"at":[4.6,2.25],"t":"P.E."},{"at":[6.6,2.25],"t":"+A"},{"at":[4.6,0.6],"t":"m"}],"w":320,"cap":"El bloque oscila entre −A y +A alrededor de la posición de equilibrio."}

- **Elongación** $x$: posición del cuerpo medida desde la P.E., con signo.
- **Amplitud** $A$: la elongación máxima. El cuerpo oscila entre $-A$ y $+A$.
- **Oscilación completa**: ida y vuelta (de $+A$ a $-A$ y de regreso a $+A$). En una oscilación recorre $4A$.
- **Periodo** $T$: tiempo de una oscilación completa, en segundos.
- **Frecuencia** $f$: oscilaciones por segundo, en hertz (Hz): $f = \dfrac{1}{T}$.
- **Frecuencia angular** $\omega$, en rad/s: $\omega = \dfrac{2\pi}{T} = 2\pi f$.

> **Ejemplo:** un bloque hace $20$ oscilaciones en $10\ \text{s}$. Entonces $T = \dfrac{10}{20} = 0{,}5\ \text{s}$, $f = \dfrac{1}{0{,}5} = 2\ \text{Hz}$ y $\omega = 2\pi(2) = 4\pi\ \text{rad/s}$.

> **Ojo:** de un extremo al otro es solo **media** oscilación ($T/2$), y de la P.E. a un extremo es un cuarto ($T/4$).

@teoria Fuerza recuperadora y frecuencia angular
El resorte siempre empuja o jala al bloque hacia la P.E. Es la **fuerza recuperadora** (ley de Hooke):

$$F = -k\,x$$

El signo menos dice que la fuerza apunta **al revés** de la elongación; $k$ es la constante del resorte, en N/m.

@fig {"t":"geo","pts":{"_w1":[0,2],"_w2":[0,0],"_f2":[8,0],"_s1":[0,0.6],"_s2":[5.5,0.6],"_m1":[5.5,0],"_m2":[6.7,0],"_m3":[6.7,1.2],"_m4":[5.5,1.2],"_e1":[4,-0.1],"_e2":[4,2],"_x1":[4,1.7],"_x2":[5.5,1.7],"_k1":[5.5,0.95],"_k2":[4.2,0.95]},"seg":[["_w1","_w2","ground"],["_w2","_f2","ground"],["_s1","_s2","spring"],["_e1","_e2","dash"],["_x1","_x2","arrow"],["_k1","_k2","force"],["_m1","_m2"],["_m2","_m3"],["_m3","_m4"],["_m4","_m1"]],"fill":[["_m1","_m2","_m3","_m4"]],"txt":[{"at":[4,2.3],"t":"P.E."},{"at":[4.75,2.05],"t":"x"},{"at":[4.85,1.32],"t":"F = kx"},{"at":[6.1,0.6],"t":"m"}],"w":320,"cap":"Si el bloque se aleja x de la P.E., el resorte lo jala de vuelta con F = kx."}

Con la segunda ley de Newton, $-kx = ma$. La aceleración también apunta hacia la P.E. y es proporcional a $x$:

$$a = -\frac{k}{m}\,x = -\omega^2 x \qquad\qquad \omega = \sqrt{\frac{k}{m}}$$

> **Ejemplo:** un bloque de $2\ \text{kg}$ unido a un resorte de $k = 200\ \text{N/m}$ tiene $\omega = \sqrt{\dfrac{200}{2}} = 10\ \text{rad/s}$. Cuando está a $0{,}05\ \text{m}$ de la P.E., el resorte lo jala con $F = 200(0{,}05) = 10\ \text{N}$ y su aceleración es $a = \dfrac{10}{2} = 5\ \text{m/s}^2$, dirigida hacia la P.E.

> **Recuerda:** $a = -\omega^2 x$ es la «huella digital» del MAS: la aceleración es proporcional a la elongación y opuesta a ella.

@teoria Ecuación del MAS y su relación con el MCU
Imagina un punto $P$ que gira con MCU en una circunferencia de radio $A$, con velocidad angular $\omega$. Su ==proyección== sobre un diámetro realiza un MAS de amplitud $A$ y frecuencia angular $\omega$. Por eso $\omega$ se mide en rad/s.

@fig {"t":"geo","pts":{"O":[0,0],"P":[1.732,1],"_x":[2,0],"_q":[3.6,1],"_a1":[3.6,-2],"_a2":[3.6,2],"_z":[3.6,0],"_h1":[-2.4,0],"_h2":[2.4,0]},"seg":[["O","P"],["P","_q","dash"],["_a1","_a2"],["_z","_q","accent"],["_h1","_h2","dash"]],"circ":[{"c":"O","r":2}],"ang":[{"v":"O","a":"_x","b":"P","t":"ωt + φ"}],"dots":["P","_q"],"txt":[{"at":[4.1,2],"t":"+A"},{"at":[4,0],"t":"0"},{"at":[4.1,-2],"t":"−A"},{"at":[3.95,0.5],"t":"x"}],"w":300,"cap":"P gira con MCU; su proyección sobre el eje vertical oscila con MAS."}

Si el ángulo de $P$ en el instante $t$ es $\omega t + \varphi$, la elongación es:

$$x = A\,\operatorname{sen}(\omega t + \varphi)$$

$\varphi$ es la **fase inicial**: indica dónde estaba el cuerpo en $t = 0$.

| En $t = 0$ el cuerpo está… | $\varphi$ |
|---|---|
| en la P.E., yendo hacia $+A$ | $0$ |
| en $+A$ | $\dfrac{\pi}{2}$ |
| en la P.E., yendo hacia $-A$ | $\pi$ |
| en $-A$ | $\dfrac{3\pi}{2}$ |

> **Ejemplo:** en $x = 0{,}2\,\operatorname{sen}\!\left(4\pi t + \dfrac{\pi}{2}\right)$ (SI) se lee $A = 0{,}2\ \text{m}$ y $\omega = 4\pi\ \text{rad/s}$, así que $T = \dfrac{2\pi}{4\pi} = 0{,}5\ \text{s}$ y $f = 2\ \text{Hz}$. En $t = 0$: $x = 0{,}2\,\operatorname{sen}\dfrac{\pi}{2} = 0{,}2\ \text{m}$; empieza en el extremo.

**Con coseno.** Si el cuerpo **parte de un extremo**, lo más cómodo es el coseno, porque $\cos 0 = 1$:

$$x = A\cos(\omega t) \qquad (\text{en } t = 0 \text{ está en } +A)$$

Si parte de $-A$, es $x = -A\cos(\omega t)$. Seno y coseno describen el mismo movimiento: $A\operatorname{sen}\!\left(\omega t + \dfrac{\pi}{2}\right) = A\cos(\omega t)$.

> **Ejemplo:** un cuerpo oscila con $f = 2\ \text{Hz}$ y amplitud $0{,}1\ \text{m}$, y en $t = 0$ está en reposo en $+A$. Como $\omega = 2\pi(2) = 4\pi\ \text{rad/s}$, su ecuación es $x = 0{,}1\cos(4\pi t)$. En $t = 0{,}125\ \text{s}$ (un cuarto de periodo) da $x = 0{,}1\cos\dfrac{\pi}{2} = 0$: pasa por la P.E.

> **Truco:** para elegir la ecuación entre alternativas, reemplaza $t = 0$ en cada una y quédate con la que da la posición inicial; si quedan dos, decide por el sentido en que se mueve el cuerpo.

@teoria Velocidad y aceleración en el MAS
La rapidez es **máxima en la P.E.** y **cero en los extremos**. La aceleración es al revés: **cero en la P.E.** y **máxima en los extremos**.

| | En la P.E. ($x = 0$) | En un extremo ($x = \pm A$) | En una posición $x$ |
|---|---|---|---|
| Rapidez | $v_{\text{máx}} = A\,\omega$ | $0$ | $v = \omega\sqrt{A^2 - x^2}$ |
| Aceleración | $0$ | $a_{\text{máx}} = A\,\omega^2$ | $\lvert a\rvert = \omega^2\lvert x\rvert$ |

@fig {"t":"geo","pts":{"_o":[0,0],"_t":[8.8,0],"_y1":[0,-2],"_y2":[0,2.2],"_p1":[0,1.5],"_p2":[8,1.5],"_n1":[0,-1.5],"_n2":[8,-1.5],"_c":[4,0],"_k":[2,1.5]},"seg":[["_y1","_y2","arrow"],["_o","_t","arrow"],["_p1","_p2","dash"],["_n1","_n2","dash"]],"fn":[{"f":"1.5*sin(PI*x/4)","dom":[0,8]}],"dots":["_c","_k"],"txt":[{"at":[-0.35,1.5],"t":"A"},{"at":[-0.45,-1.5],"t":"−A"},{"at":[0.35,2.2],"t":"x"},{"at":[8.85,0.35],"t":"t"},{"at":[8,-0.35],"t":"T"},{"at":[2,1.95],"t":"v = 0; a máx"},{"at":[5.4,0.45],"t":"v máx; a = 0"}],"w":330,"cap":"Gráfica x–t: en los extremos v = 0 y la aceleración es máxima; en la P.E. es al revés."}

> **Ejemplo:** con $A = 0{,}1\ \text{m}$ y $\omega = 10\ \text{rad/s}$: $v_{\text{máx}} = 0{,}1(10) = 1\ \text{m/s}$ y $a_{\text{máx}} = 0{,}1(10^2) = 10\ \text{m/s}^2$. En $x = 0{,}06\ \text{m}$: $v = 10\sqrt{0{,}1^2 - 0{,}06^2} = 10(0{,}08) = 0{,}8\ \text{m/s}$ y $\lvert a\rvert = 100(0{,}06) = 6\ \text{m/s}^2$.

> **Truco:** $\sqrt{A^2 - x^2}$ es el cateto de un triángulo rectángulo de hipotenusa $A$. Con $A = 10$ y $x = 6$ sale $8$ (terna $6$-$8$-$10$) sin calcular. Y si te dan $v_{\text{máx}}$ y $a_{\text{máx}}$: $\omega = \dfrac{a_{\text{máx}}}{v_{\text{máx}}}$ y $A = \dfrac{v_{\text{máx}}^2}{a_{\text{máx}}}$.

@teoria Sistema masa–resorte
El periodo de un bloque de masa $m$ unido a un resorte de constante $k$ es:

$$T = 2\pi\sqrt{\frac{m}{k}} \qquad\qquad f = \frac{1}{2\pi}\sqrt{\frac{k}{m}}$$

No depende de la amplitud: aunque lo estires más, cada oscilación dura lo mismo.

> **Ejemplo:** con $m = 0{,}5\ \text{kg}$ y $k = 50\ \text{N/m}$: $T = 2\pi\sqrt{0{,}01} = 0{,}2\pi \approx 0{,}63\ \text{s}$. Si la masa se cuadruplica, $T$ se duplica, porque $\sqrt{4} = 2$.

**Resorte vertical.** Al colgar el bloque, el resorte se estira $\Delta = \dfrac{mg}{k}$ hasta la nueva P.E. El bloque oscila alrededor de esa posición con el **mismo** periodo, que también se puede escribir $T = 2\pi\sqrt{\dfrac{\Delta}{g}}$.

@fig {"t":"geo","pts":{"_t1":[3.4,5],"_t2":[0,5],"_s1":[0.8,5],"_s2":[0.8,3],"_r1":[2.3,5],"_r2":[2.3,2.2],"_b1":[1.9,1.4],"_b2":[2.7,1.4],"_b3":[2.7,2.2],"_b4":[1.9,2.2],"_d1":[0.4,3],"_d2":[3.3,3],"_e1":[1.6,2.2],"_e2":[3.3,2.2],"_g1":[2.3,1.4],"_g2":[2.3,0.4],"_m1":[3.1,3],"_m2":[3.1,2.2],"_mm":[3.1,2.6]},"seg":[["_t1","_t2","ground"],["_s1","_s2","spring"],["_r1","_r2","spring"],["_d1","_d2","dash"],["_e1","_e2","dash"],["_g1","_g2","force","mg"],["_mm","_m1","arrow"],["_mm","_m2","arrow"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"]],"fill":[["_b1","_b2","_b3","_b4"]],"txt":[{"at":[3.45,2.6],"t":"Δ"},{"at":[0.8,2.6],"t":"sin peso"},{"at":[2.3,1.8],"t":"m"}],"w":240,"cap":"Al colgar el bloque, el resorte se estira Δ = mg/k."}

**Resortes asociados.**

- En **paralelo** (lado a lado): $k_e = k_1 + k_2$. El conjunto es más duro.
- En **serie** (uno a continuación del otro): $\dfrac{1}{k_e} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$, es decir, $k_e = \dfrac{k_1 k_2}{k_1 + k_2}$. El conjunto es más blando.

> **Ejemplo:** dos resortes de $100\ \text{N/m}$ equivalen a uno de $200\ \text{N/m}$ si están en paralelo, y a uno de $50\ \text{N/m}$ si están en serie.

@teoria Energía en el MAS
Sin rozamiento, la energía mecánica del oscilador se conserva. En los extremos es toda potencial elástica y en la P.E. es toda cinética:

$$E = \frac{1}{2}kA^2 = \frac{1}{2}m\,v_{\text{máx}}^2$$

En una posición cualquiera $x$:

$$E_P = \frac{1}{2}k\,x^2 \qquad\qquad E_C = E - E_P = \frac{1}{2}k\,(A^2 - x^2)$$

@fig {"t":"geo","pts":{"_o":[0,0],"_x1":[-2.6,0],"_x2":[2.8,0],"_y2":[0,2.7],"_e1":[-2,2],"_e2":[2,2],"_q0":[1.2,0],"_q1":[1.2,0.72],"_q2":[1.2,2],"_l1":[-2,0],"_l2":[2,0]},"seg":[["_x1","_x2","arrow"],["_o","_y2","arrow"],["_e1","_e2","accent"],["_q0","_q1","bold"],["_q1","_q2","dash"]],"fn":[{"f":"0.5*x*x","dom":[-2,2]}],"dots":["_l1","_l2"],"txt":[{"at":[-2,-0.3],"t":"−A"},{"at":[2,-0.3],"t":"A"},{"at":[1.2,-0.3],"t":"x"},{"at":[1.6,0.3],"t":"Ep"},{"at":[0.8,1.4],"t":"Ec"},{"at":[-1.2,2.3],"t":"E = ½kA²"},{"at":[0.3,2.75],"t":"E"}],"w":300,"cap":"La parábola es Ep = ½kx²; lo que falta para llegar a E es la energía cinética Ec."}

> **Ejemplo:** con $k = 200\ \text{N/m}$ y $A = 0{,}1\ \text{m}$: $E = \frac{1}{2}(200)(0{,}1^2) = 1\ \text{J}$. En $x = 0{,}05\ \text{m}$ (la mitad de $A$): $E_P = \frac{1}{2}(200)(0{,}05^2) = 0{,}25\ \text{J}$ y $E_C = 1 - 0{,}25 = 0{,}75\ \text{J}$.

> **Truco:** en $x = \dfrac{A}{2}$ la energía potencial es solo $\dfrac{1}{4}$ de $E$ (no la mitad), porque depende de $x^2$. La cinética y la potencial son iguales en $x = \dfrac{A}{\sqrt{2}} \approx 0{,}71A$.

En general, como $E_P$ depende de $x^2$:

$$\frac{E_P}{E} = \frac{x^2}{A^2}$$

> **Ejemplo:** si la energía cinética es el $36\,\%$ de la total, la potencial es el $64\,\%$. Entonces $\dfrac{x^2}{A^2} = 0{,}64$ y $x = 0{,}8A$.

@teoria Péndulo simple
Un **péndulo simple** es una esfera pequeña colgada de un hilo de longitud $L$ y masa despreciable. Si se separa un ángulo pequeño (menos de unos $10^\circ$) y se suelta, oscila con MAS de periodo:

$$T = 2\pi\sqrt{\frac{L}{g}}$$

@fig {"t":"geo","pts":{"O":[0,0],"_c1":[2.2,0],"_c2":[-1.6,0],"_d":[0,-4],"_b":[1.69,-3.625],"_w":[1.69,-4.825],"_t":[1.29,-2.767]},"seg":[["_c1","_c2","ground"],["O","_b"],["O","_d","dash"],["_b","_w","force"],["_b","_t","force"]],"fn":[{"f":"-sqrt(16-x*x)","dom":[-1.69,1.69],"dash":true}],"circ":[{"c":"_b","r":0.25,"fill":true}],"ang":[{"v":"O","a":"_d","b":"_b","t":"θ"}],"txt":[{"at":[1.3,-1.5],"t":"L"},{"at":[0.85,-3.0],"t":"T"},{"at":[2.25,-4.6],"t":"mg"}],"w":260,"cap":"Péndulo simple: el hilo de longitud L forma un ángulo θ pequeño con la vertical."}

- **No depende de la masa** de la esfera ni de la amplitud (si es pequeña).
- Depende de $L$ y de $g$: $T$ crece con $\sqrt{L}$ y disminuye cuando $g$ aumenta.

> **Ejemplo:** un péndulo de $2{,}5\ \text{m}$ con $g = 10\ \text{m/s}^2$ tiene $T = 2\pi\sqrt{0{,}25} = \pi \approx 3{,}14\ \text{s}$.

> **Truco:** muchos problemas usan $g = \pi^2\ \text{m/s}^2$ ($\approx 9{,}87$) para que todo se simplifique: con $L = 1\ \text{m}$, $T = 2\pi\sqrt{\dfrac{1}{\pi^2}} = 2\ \text{s}$. Es el **péndulo que bate segundos**: cada ida (medio periodo) dura $1\ \text{s}$.

> **Ojo:** si llevas el péndulo a un lugar con menor gravedad, como la Luna, su periodo **aumenta**: oscila más lento.

@formulas
- $f = \dfrac{1}{T}$, $\quad \omega = \dfrac{2\pi}{T} = 2\pi f$
- Fuerza recuperadora: $F = -kx$; $\quad a = -\omega^2 x$, $\quad \omega = \sqrt{\dfrac{k}{m}}$
- Ecuación: $x = A\operatorname{sen}(\omega t + \varphi)$; si parte de $+A$: $x = A\cos(\omega t)$
- $v_{\text{máx}} = A\omega$, $\quad a_{\text{máx}} = A\omega^2$, $\quad v = \omega\sqrt{A^2 - x^2}$
- Masa–resorte: $T = 2\pi\sqrt{\dfrac{m}{k}}$; $\quad$ resorte vertical: $T = 2\pi\sqrt{\dfrac{\Delta}{g}}$
- Paralelo: $k_e = k_1 + k_2$; $\quad$ serie: $k_e = \dfrac{k_1k_2}{k_1 + k_2}$
- Energía: $E = \frac{1}{2}kA^2$, $\ E_P = \frac{1}{2}kx^2$, $\ E_C = \frac{1}{2}k(A^2 - x^2)$, $\ \dfrac{E_P}{E} = \dfrac{x^2}{A^2}$
- Péndulo simple: $T = 2\pi\sqrt{\dfrac{L}{g}}$ (no depende de la masa)

@errores
- Confundir periodo y frecuencia. De $\omega = 4\pi\ \text{rad/s}$ sale $f = 2\ \text{Hz}$ y $T = 0{,}5\ \text{s}$, no $f = 4\ \text{Hz}$.
- Olvidar el $2\pi$: $\omega = 2\pi f$, no $\omega = f$.
- Invertir la fracción del periodo: es $T = 2\pi\sqrt{m/k}$ (más masa, oscila más lento).
- Creer que en $x = A/2$ la energía cinética es la mitad de la total: es $\frac{3}{4}$.
- Pensar que el periodo del péndulo depende de la masa o de la amplitud.
- Olvidar la raíz al comparar periodos: si $L$ se cuadruplica, $T$ se **duplica**, no se cuadruplica.
- Creer que en la P.E. la aceleración es máxima: ahí es cero; es máxima en los extremos.

@ejemplo De la teoría al ejercicio: leer la ecuación del MAS
@q
Un cuerpo oscila según la ecuación $x = 0{,}2\,\operatorname{sen}\!\left(5t + \dfrac{\pi}{3}\right)$, con $x$ en metros y $t$ en segundos. Halla la amplitud, el periodo, la rapidez máxima y la aceleración máxima.
@idea
La ecuación trae todo: se compara con $x = A\operatorname{sen}(\omega t + \varphi)$ (tarjeta **Ecuación del MAS y su relación con el MCU**) y luego se usan $v_{\text{máx}} = A\omega$ y $a_{\text{máx}} = A\omega^2$ (tarjeta **Velocidad y aceleración en el MAS**).
@trad
**Compara con la ecuación general.** $A = 0{,}2\ \text{m}$, $\omega = 5\ \text{rad/s}$ y $\varphi = \dfrac{\pi}{3}$.

**Periodo.** $T = \dfrac{2\pi}{\omega} = \dfrac{2\pi}{5}\ \text{s} \approx 1{,}26\ \text{s}$.

**Rapidez máxima.** $v_{\text{máx}} = A\omega = (0{,}2\ \text{m})(5\ \text{rad/s}) = 1\ \text{m/s}$.

**Aceleración máxima.** $a_{\text{máx}} = A\omega^2 = (0{,}2\ \text{m})(25\ \text{rad}^2/\text{s}^2) = 5\ \text{m/s}^2$.

**Respuesta: $A = 0{,}2\ \text{m}$; $T = \frac{2\pi}{5}\ \text{s} \approx 1{,}26\ \text{s}$; $v_{\text{máx}} = 1\ \text{m/s}$; $a_{\text{máx}} = 5\ \text{m/s}^2$.**
@fast
Cuando ya tienes $v_{\text{máx}} = 1\ \text{m/s}$, la aceleración máxima sale multiplicando otra vez por $\omega$: $a_{\text{máx}} = v_{\text{máx}}\cdot\omega = 1 \cdot 5 = 5\ \text{m/s}^2$. La fase $\frac{\pi}{3}$ no cambia ningún valor máximo.

@ejemplo De la teoría al ejercicio: masa–resorte y energía
@q
Un bloque de $2\ \text{kg}$ unido a un resorte de constante $800\ \text{N/m}$ oscila sobre un piso liso con una amplitud de $10\ \text{cm}$. Halla el periodo, la energía del oscilador y la rapidez del bloque cuando está a $6\ \text{cm}$ de la posición de equilibrio.
@idea
Se usan dos tarjetas: **Sistema masa–resorte** para el periodo, y **Energía en el MAS** para la rapidez en una posición (la energía total se reparte entre cinética y potencial).
@trad
**Periodo.** $T = 2\pi\sqrt{\dfrac{m}{k}} = 2\pi\sqrt{\dfrac{2}{800}} = 2\pi\cdot\dfrac{1}{20} = \dfrac{\pi}{10}\ \text{s} \approx 0{,}31\ \text{s}$.

**Energía total.** $E = \frac{1}{2}kA^2 = \frac{1}{2}(800)(0{,}1^2) = 4\ \text{J}$.

**En $x = 0{,}06\ \text{m}$.** $E_P = \frac{1}{2}(800)(0{,}06^2) = 1{,}44\ \text{J}$, así que $E_C = 4 - 1{,}44 = 2{,}56\ \text{J}$.

**Rapidez.** $\frac{1}{2}(2)\,v^2 = 2{,}56$, de donde $v^2 = 2{,}56$ y $v = 1{,}6\ \text{m/s}$.

**Respuesta: $T = \frac{\pi}{10}\ \text{s}$, $E = 4\ \text{J}$ y $v = 1{,}6\ \text{m/s}$.**
@fast
$\omega = \sqrt{\dfrac{800}{2}} = 20\ \text{rad/s}$ y $v = \omega\sqrt{A^2 - x^2}$. Con $A = 10$ y $x = 6$ (en cm), la terna $6$-$8$-$10$ da $\sqrt{A^2 - x^2} = 8\ \text{cm}$ al instante: $v = 20 \cdot 0{,}08 = 1{,}6\ \text{m/s}$.

@ejemplo De la teoría al ejercicio: cambio de longitud del péndulo
@q
Si la longitud de un péndulo simple aumenta en $44\,\%$, ¿en qué porcentaje aumenta su periodo?
@idea
Se aplica la tarjeta **Péndulo simple**: como $T = 2\pi\sqrt{L/g}$, el periodo es proporcional a $\sqrt{L}$. El dato en porcentaje se convierte en un factor.
@trad
**Esquema.** Longitud inicial $L$; longitud final $L' = L + 0{,}44L = 1{,}44L$. La gravedad no cambia.

**Ley.** $\dfrac{T'}{T} = \dfrac{2\pi\sqrt{L'/g}}{2\pi\sqrt{L/g}} = \sqrt{\dfrac{L'}{L}}$.

**Reemplazo.** $\dfrac{T'}{T} = \sqrt{1{,}44} = 1{,}2$, es decir, $T' = 1{,}2\,T$.

**Respuesta: el periodo aumenta en $20\,\%$.**
@fast
Trabaja con «100»: la longitud pasa de $100$ a $144$; el periodo, de $\sqrt{100} = 10$ a $\sqrt{144} = 12$. De $10$ a $12$ hay un aumento del $20\,\%$. La trampa es responder $44\,\%$, olvidando la raíz.

@ejercicio
id: f1-mas-e01
nivel: 1
diag: si
@q
Un cuerpo oscila con MAS según la ecuación $x = 0{,}3\,\operatorname{sen}(4\pi t)$, con $x$ en metros y $t$ en segundos. ¿Cuál es su frecuencia?
@opts
A) $0{,}5\ \text{Hz}$
B) $2\ \text{Hz}$
C) $4\ \text{Hz}$
D) $4\pi\ \text{Hz}$
E) $0{,}3\ \text{Hz}$
@ans B
@idea
Se compara con $x = A\operatorname{sen}(\omega t + \varphi)$ (tarjeta **Ecuación del MAS y su relación con el MCU**): el número que multiplica a $t$ es $\omega$, y la frecuencia sale de $\omega = 2\pi f$.
@trad
**Lee la ecuación.** $A = 0{,}3\ \text{m}$ y $\omega = 4\pi\ \text{rad/s}$.

**Ley.** $\omega = 2\pi f$, así que $f = \dfrac{\omega}{2\pi}$.

**Reemplazo.**

$$f = \frac{4\pi\ \text{rad/s}}{2\pi} = 2\ \text{Hz}$$

**Respuesta: $2\ \text{Hz}$ (B).** La A es el periodo ($T = 0{,}5\ \text{s}$), la D es $\omega$ y la C sale de dividir $\omega$ solo entre $\pi$.

@ejercicio
id: f1-mas-e02
nivel: 1
@q
Un bloque de $4\ \text{kg}$ unido a un resorte de constante $100\ \text{N/m}$ oscila sobre un piso horizontal liso. ¿Cuál es su periodo?
@opts
A) $0{,}2\pi\ \text{s}$
B) $10\pi\ \text{s}$
C) $0{,}08\pi\ \text{s}$
D) $0{,}4\pi\ \text{s}$
E) $4\pi\ \text{s}$
@ans D
@idea
Bloque unido a un resorte: tarjeta **Sistema masa–resorte**, con $T = 2\pi\sqrt{m/k}$.
@trad
**Ley.** $T = 2\pi\sqrt{\dfrac{m}{k}}$.

**Reemplazo.**

$$T = 2\pi\sqrt{\frac{4\ \text{kg}}{100\ \text{N/m}}} = 2\pi\sqrt{0{,}04}\ \text{s} = 2\pi(0{,}2)\ \text{s} = 0{,}4\pi\ \text{s}$$

**Respuesta: $0{,}4\pi\ \text{s}$ (D).** La B sale de invertir la fracción ($\sqrt{k/m}$), la C de olvidar la raíz y la A de olvidar el 2 de $2\pi$.

@ejercicio
id: f1-mas-e03
nivel: 2
diag: si
@q
Un bloque unido a un resorte oscila con MAS de amplitud $0{,}5\ \text{m}$ y frecuencia angular $4\ \text{rad/s}$. ¿Cuál es su rapidez cuando pasa a $0{,}3\ \text{m}$ de la posición de equilibrio?
@opts
A) $1{,}6\ \text{m/s}$
B) $2\ \text{m/s}$
C) $1{,}2\ \text{m/s}$
D) $0{,}8\ \text{m/s}$
E) $0{,}4\ \text{m/s}$
@ans A
@idea
Piden la rapidez en una posición que no es la P.E. ni un extremo: tarjeta **Velocidad y aceleración en el MAS**, con $v = \omega\sqrt{A^2 - x^2}$.
@pista
La rapidez máxima es $A\omega$, pero el bloque no está en la posición de equilibrio.
@trad
**Ley.** $v = \omega\sqrt{A^2 - x^2}$.

**Reemplazo.** $v = 4\sqrt{0{,}5^2 - 0{,}3^2} = 4\sqrt{0{,}25 - 0{,}09} = 4\sqrt{0{,}16}$.

$$v = 4\ \text{rad/s} \cdot 0{,}4\ \text{m} = 1{,}6\ \text{m/s}$$

**Respuesta: $1{,}6\ \text{m/s}$ (A).** La B es la rapidez máxima ($A\omega$) y la C sale de calcular $\omega x$.
@fast
$0{,}3$ y $0{,}5$ son parte de la terna $3$-$4$-$5$: $\sqrt{0{,}5^2 - 0{,}3^2} = 0{,}4$ sin hacer cuentas. Luego $v = 4 \cdot 0{,}4 = 1{,}6\ \text{m/s}$.

@ejercicio
id: f1-mas-e04
nivel: 2
@q
Respecto de un péndulo simple que oscila con amplitud pequeña, indica el valor de verdad de las proposiciones:

I. Su periodo no depende de la masa de la esfera.

II. Si su longitud se cuadruplica, su periodo se duplica.

III. Si se lleva a la Luna, donde la gravedad es menor, oscila más rápido.
@opts
A) VVV
B) VFV
C) VVF
D) FVF
E) FFV
@ans C
@idea
Proposiciones sobre la fórmula del **Péndulo simple**: en $T = 2\pi\sqrt{L/g}$ aparecen $L$ y $g$, pero no la masa.
@trad
**I.** En $T = 2\pi\sqrt{L/g}$ no aparece la masa. **Verdadera.**

**II.** $T$ es proporcional a $\sqrt{L}$: si $L$ se multiplica por 4, $T$ se multiplica por $\sqrt{4} = 2$. **Verdadera.**

**III.** $g$ está en el denominador: si $g$ disminuye, $T$ **aumenta**. El péndulo tarda más en cada oscilación, es decir, oscila más lento. **Falsa.**

**Respuesta: VVF (C).**
@fast
Con I verdadera quedan A, B y C. III es falsa (menos gravedad, periodo mayor), y entre esas tres solo C termina en F.

@ejercicio
id: f1-mas-e05
nivel: 2
@q
Un oscilador masa–resorte tiene una constante elástica de $400\ \text{N/m}$ y una amplitud de $0{,}2\ \text{m}$. ¿Cuál es su energía cinética cuando su elongación es $0{,}1\ \text{m}$?
@opts
A) $2\ \text{J}$
B) $4\ \text{J}$
C) $8\ \text{J}$
D) $10\ \text{J}$
E) $6\ \text{J}$
@ans E
@idea
Reparto de la energía del oscilador: tarjeta **Energía en el MAS**. La energía total es $\frac{1}{2}kA^2$ y en cada posición se resta la potencial $\frac{1}{2}kx^2$.
@trad
**Energía total.** $E = \frac{1}{2}kA^2 = \frac{1}{2}(400)(0{,}2^2) = 8\ \text{J}$.

**Energía potencial en $x = 0{,}1\ \text{m}$.** $E_P = \frac{1}{2}(400)(0{,}1^2) = 2\ \text{J}$.

**Energía cinética.**

$$E_C = E - E_P = 8\ \text{J} - 2\ \text{J} = 6\ \text{J}$$

**Respuesta: $6\ \text{J}$ (E).** La B ($4\ \text{J}$) es la trampa de creer que en la mitad de la amplitud la energía se reparte por mitades.
@fast
$0{,}1\ \text{m}$ es la mitad de la amplitud, así que $E_P = \frac{1}{4}E$ y $E_C = \frac{3}{4}E = \frac{3}{4}(8) = 6\ \text{J}$.

@ejercicio
id: f1-mas-e06
nivel: 2
@q
Con dos resortes idénticos y un mismo bloque se arman dos osciladores: en el primero los resortes están en paralelo y en el segundo, en serie. Si el periodo del primero es $0{,}5\ \text{s}$, ¿cuál es el periodo del segundo?

@fig {"t":"geo","pts":{"_c1":[2.2,5],"_c2":[-0.2,5],"_p1":[0.5,5],"_p2":[0.5,3.8],"_p3":[1.5,5],"_p4":[1.5,3.8],"_a1":[0.1,3],"_a2":[1.9,3],"_a3":[1.9,3.8],"_a4":[0.1,3.8],"_d1":[5.4,5],"_d2":[3,5],"_s1":[4.2,5],"_s2":[4.2,3.8],"_s3":[4.2,2.6],"_j1":[3.95,3.8],"_j2":[4.45,3.8],"_b1":[3.3,1.8],"_b2":[5.1,1.8],"_b3":[5.1,2.6],"_b4":[3.3,2.6]},"seg":[["_c1","_c2","ground"],["_d1","_d2","ground"],["_p1","_p2","spring"],["_p3","_p4","spring"],["_s1","_s2","spring"],["_s2","_s3","spring"],["_j1","_j2","bold"],["_a1","_a2"],["_a2","_a3"],["_a3","_a4"],["_a4","_a1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[1,3.4],"t":"m"},{"at":[4.2,2.2],"t":"m"},{"at":[1,2.5],"t":"en paralelo"},{"at":[4.2,1.3],"t":"en serie"}],"w":260}
@opts
A) $0{,}25\ \text{s}$
B) $1\ \text{s}$
C) $2\ \text{s}$
D) $0{,}125\ \text{s}$
E) $0{,}5\ \text{s}$
@ans B
@idea
Se aplica la tarjeta **Sistema masa–resorte**: primero la constante equivalente de cada asociación y luego $T = 2\pi\sqrt{m/k_e}$. Como la masa es la misma, basta comparar con una proporción.
@trad
**Constantes equivalentes.** Si cada resorte tiene constante $k$: en paralelo $k_p = k + k = 2k$; en serie $k_s = \dfrac{k \cdot k}{k + k} = \dfrac{k}{2}$.

**Ley.** Con la misma masa, $T$ es proporcional a $\dfrac{1}{\sqrt{k_e}}$:

$$\frac{T_s}{T_p} = \sqrt{\frac{k_p}{k_s}} = \sqrt{\frac{2k}{k/2}} = \sqrt{4} = 2$$

**Reemplazo.** $T_s = 2(0{,}5\ \text{s}) = 1\ \text{s}$.

**Respuesta: $1\ \text{s}$ (B).** La C sale de olvidar la raíz, y la A, de invertir la razón.
@fast
En serie el resorte equivalente es 4 veces más blando que en paralelo ($\frac{k}{2}$ contra $2k$). Más blando, más lento: el periodo se multiplica por $\sqrt{4} = 2$. Entonces $0{,}5 \cdot 2 = 1\ \text{s}$.

@ejercicio
id: f1-mas-e07
nivel: 3
@q
Un cuerpo realiza un MAS de amplitud $0{,}2\ \text{m}$ y periodo $0{,}5\ \text{s}$. En $t = 0$ pasa por $x = +0{,}1\ \text{m}$ alejándose de la posición de equilibrio. ¿Cuál es su ecuación de movimiento en el SI?
@opts
A) $x = 0{,}2\,\operatorname{sen}\!\left(\pi t + \dfrac{\pi}{6}\right)$
B) $x = 0{,}2\,\operatorname{sen}\!\left(4\pi t + \dfrac{5\pi}{6}\right)$
C) $x = 0{,}1\,\operatorname{sen}\!\left(4\pi t + \dfrac{\pi}{6}\right)$
D) $x = 0{,}2\,\operatorname{sen}\!\left(4\pi t + \dfrac{\pi}{6}\right)$
E) $x = 0{,}2\,\operatorname{sen}\!\left(4\pi t + \dfrac{\pi}{3}\right)$
@ans D
@idea
Hay que armar $x = A\operatorname{sen}(\omega t + \varphi)$ (tarjeta **Ecuación del MAS y su relación con el MCU**). $A$ y $\omega$ salen directo; la fase inicial sale de la posición en $t = 0$ y del **sentido** del movimiento, que es el dato que elimina la trampa.
@pista
Hay dos ángulos cuyo seno es $\frac{1}{2}$. ¿En cuál de ellos el cuerpo se aleja de la P.E.?
@trad
**Amplitud y frecuencia angular.** $A = 0{,}2\ \text{m}$ y $\omega = \dfrac{2\pi}{T} = \dfrac{2\pi}{0{,}5} = 4\pi\ \text{rad/s}$. Esto descarta A y C.

**Posición inicial.** En $t = 0$: $0{,}1 = 0{,}2\operatorname{sen}\varphi$, así que $\operatorname{sen}\varphi = \dfrac{1}{2}$: $\varphi = \dfrac{\pi}{6}$ o $\varphi = \dfrac{5\pi}{6}$. Esto descarta E.

**Sentido del movimiento.** La velocidad es $v = A\omega\cos(\omega t + \varphi)$. Si en $x = +0{,}1\ \text{m}$ se aleja de la P.E., va hacia $+A$ y $v > 0$, así que $\cos\varphi > 0$. Eso ocurre con $\varphi = \dfrac{\pi}{6}$; con $\dfrac{5\pi}{6}$ el coseno es negativo y el cuerpo estaría regresando a la P.E.

**Respuesta: $x = 0{,}2\operatorname{sen}\!\left(4\pi t + \dfrac{\pi}{6}\right)$ (D).** La A sale de confundir el periodo con la frecuencia ($\omega = 2\pi \cdot 0{,}5$), la C de usar $0{,}1$ como amplitud y la E de igualar el coseno a $\frac{1}{2}$.
@fast
En la circunferencia de referencia, $x = \frac{A}{2}$ corresponde a un punto a $30^\circ$ o a $150^\circ$. Girando en sentido antihorario, el de $30^\circ$ sube hacia $+A$ (se aleja de la P.E.) y el de $150^\circ$ baja hacia la P.E. Entonces $\varphi = 30^\circ = \frac{\pi}{6}$, y con $\omega = 4\pi$ solo queda D.

@ejercicio
id: f1-mas-e08
nivel: 3
@q
Un oscilador armónico tiene una rapidez de $0{,}8\ \text{m/s}$ cuando su elongación es $3\ \text{cm}$, y una rapidez de $0{,}6\ \text{m/s}$ cuando su elongación es $4\ \text{cm}$. ¿Cuál es su amplitud?
@opts
A) $7\ \text{cm}$
B) $4\ \text{cm}$
C) $5\ \text{cm}$
D) $10\ \text{cm}$
E) $2{,}5\ \text{cm}$
@ans C
@idea
Se usa $v = \omega\sqrt{A^2 - x^2}$ (tarjeta **Velocidad y aceleración en el MAS**) en dos posiciones. Son dos ecuaciones con dos incógnitas, $\omega$ y $A$.
@pista
Eleva al cuadrado: $v^2 = \omega^2(A^2 - x^2)$. Si restas las dos ecuaciones, $A$ desaparece.
@trad
**Ecuaciones.** Con $x$ en metros: $0{,}8^2 = \omega^2(A^2 - 0{,}03^2)$ y $0{,}6^2 = \omega^2(A^2 - 0{,}04^2)$.

**Resta.** $0{,}64 - 0{,}36 = \omega^2(0{,}04^2 - 0{,}03^2)$, es decir, $0{,}28 = \omega^2(0{,}0007)$, así que $\omega^2 = 400$ y $\omega = 20\ \text{rad/s}$.

**Amplitud.** En la primera: $0{,}64 = 400(A^2 - 0{,}0009)$, entonces $A^2 = 0{,}0016 + 0{,}0009 = 0{,}0025$:

$$A = 0{,}05\ \text{m} = 5\ \text{cm}$$

**Respuesta: $5\ \text{cm}$ (C).** La A sale de trabajar sin elevar al cuadrado ($3 + 4 = 7$).
@fast
Prueba las alternativas: la amplitud correcta debe dar el mismo $\omega = \dfrac{v}{\sqrt{A^2 - x^2}}$ en las dos posiciones. Con $A = 5\ \text{cm}$: $\sqrt{25 - 9} = 4\ \text{cm}$ da $\omega = \dfrac{0{,}8}{0{,}04} = 20\ \text{rad/s}$, y $\sqrt{25 - 16} = 3\ \text{cm}$ da $\omega = \dfrac{0{,}6}{0{,}03} = 20\ \text{rad/s}$. Coinciden, así que es C. (Con $7\ \text{cm}$ o $10\ \text{cm}$ los dos valores de $\omega$ no coinciden.)
