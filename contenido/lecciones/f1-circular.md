@leccion f1-circular
titulo: Movimiento circular
resumen: Aprenderás a describir un giro con su ángulo, su periodo, su frecuencia y su velocidad angular, a pasar de ahí a la velocidad tangencial y a la aceleración centrípeta, a resolver transmisiones por fajas, engranajes y ejes, y a trabajar el MCUV con las mismas fórmulas del MRUV.
prerrequisitos: tr-angulos, f1-mru, f1-vectores

@examen
En la UNCP el movimiento circular llega como una pregunta corta de cinemática, casi siempre con $\pi$ en las respuestas y con datos en RPM o en grados. Estos son los modelos que se repiten:

- **Periodo, frecuencia y velocidad angular** a partir de las RPM o de un ángulo barrido en cierto tiempo. Lo delatan frases como «gira uniformemente» o «da tantas vueltas por minuto».
- **Recorrido y desplazamiento** en una fracción de vuelta, un modelo que ya se repitió: el arco $s = \theta R$ es la distancia recorrida y la cuerda es el desplazamiento.
- **Velocidad tangencial y aceleración centrípeta**: $v = \omega R$ y $a_c = \omega^2 R$, con cuidado en las unidades.
- **Transmisión** por fajas, engranajes y ejes: los bordes unidos por una faja tienen igual $v$; las ruedas de un mismo eje, igual $\omega$.
- **MCUV**: una rueda que acelera o frena de manera uniforme; piden la aceleración angular, el número de vueltas o la aceleración total.

La clave es pasar todo a radianes y segundos, y reconocer qué se conserva: $\omega$ en un mismo cuerpo o eje, $v$ a lo largo de una faja.

@teoria Ángulo barrido, arco y cuerda
En el movimiento circular el cuerpo recorre una circunferencia de radio $R$. Su posición se describe con el **ángulo barrido** $\theta$ desde el centro, medido en **radianes**: una vuelta es $2\pi\ \text{rad} = 360^\circ$ y $180^\circ = \pi\ \text{rad}$.

- La **distancia recorrida** es el **arco**: $s = \theta R$ (con $\theta$ en radianes).
- El **desplazamiento** es la **cuerda**: el segmento que va de la posición inicial a la final.

@fig {"t":"geo","pts":{"O":[0,0],"A":[6,0],"B":[3,5.196]},"circ":[{"c":"O","r":6,"dash":true}],"arc":[{"c":"O","r":6,"a0":0,"a1":60}],"seg":[["O","A"],["O","B"],["A","B","force"]],"ang":[{"v":"O","a":"A","b":"B","t":"60°"}],"len":[["O","A","6 m"]],"txt":[{"at":[6.062,3.5],"t":"s"},{"at":[3.9,2.3],"t":"d"}],"w":230,"cap":"De A a B: arco s = 2π m (recorrido) y cuerda d = 6 m (desplazamiento)"}

> **Ejemplo:** en una pista de $6\ \text{m}$ de radio un corredor barre $60^\circ = \dfrac{\pi}{3}\ \text{rad}$. Recorre $s = \dfrac{\pi}{3} \cdot 6 = 2\pi \approx 6{,}28\ \text{m}$, pero su desplazamiento mide $6\ \text{m}$: los dos radios y la cuerda forman un triángulo equilátero.

| Ángulo barrido | $60^\circ$ | $90^\circ$ | $120^\circ$ | $180^\circ$ | $360^\circ$ |
|---|---|---|---|---|---|
| Arco (recorrido) | $\dfrac{\pi R}{3}$ | $\dfrac{\pi R}{2}$ | $\dfrac{2\pi R}{3}$ | $\pi R$ | $2\pi R$ |
| Cuerda (desplazamiento) | $R$ | $R\sqrt{2}$ | $R\sqrt{3}$ | $2R$ | $0$ |

> **Ojo:** en $s = \theta R$ el ángulo va en radianes. Con $60^\circ$ y $R = 6\ \text{m}$, la cuenta $60 \cdot 6 = 360$ no tiene sentido; lo correcto es $\dfrac{\pi}{3} \cdot 6 = 2\pi\ \text{m}$.

> **Recuerda:** en una vuelta completa recorres $2\pi R$, pero tu desplazamiento es cero: vuelves al punto de partida.

@teoria Periodo, frecuencia y velocidad angular
En el **movimiento circular uniforme (MCU)** el cuerpo barre ángulos iguales en tiempos iguales.

- **Periodo** $T$: tiempo que tarda en dar una vuelta (en s).
- **Frecuencia** $f$: vueltas por segundo, en hertz ($\text{Hz} = \text{s}^{-1}$); $f = \dfrac{1}{T}$. Si te dan **RPM** (revoluciones por minuto), $f = \dfrac{\text{RPM}}{60}$.
- **Velocidad angular** $\omega$: ángulo barrido en cada segundo, en rad/s.

$$\omega = \frac{\theta}{t} = \frac{2\pi}{T} = 2\pi f$$

> **Ejemplo:** a $120$ RPM, $f = \dfrac{120}{60} = 2\ \text{Hz}$, $T = \dfrac{1}{2} = 0{,}5\ \text{s}$ y $\omega = 2\pi \cdot 2 = 4\pi\ \text{rad/s}$.

@fig {"t":"geo","pts":{"O":[0,0],"_p0":[5,0],"_p1":[4.33,2.5],"_p2":[2.5,4.33],"_p3":[0,5],"_p4":[-2.5,4.33],"_p5":[-4.33,2.5],"_p6":[-5,0],"_p7":[-4.33,-2.5],"_p8":[-2.5,-4.33],"_p9":[0,-5],"_p10":[2.5,-4.33],"_p11":[4.33,-2.5]},"circ":[{"c":"O","r":5,"dash":true}],"seg":[["O","_p0"],["O","_p1"]],"ang":[{"v":"O","a":"_p0","b":"_p1","t":"30°"}],"dots":["_p0","_p1","_p2","_p3","_p4","_p5","_p6","_p7","_p8","_p9","_p10","_p11"],"txt":[{"at":[6.085,1.631],"t":"1 s"}],"w":220,"cap":"Barre 30° en cada segundo: la vuelta completa (12 × 30°) tarda T = 12 s"}

> **Truco:** si barre un ángulo $\theta$ en un tiempo $t$, haz una regla de tres con la vuelta completa. Si barre $30^\circ$ en $1\ \text{s}$, la vuelta ($12 \times 30^\circ$) tarda $T = 12\ \text{s}$ y $\omega = \dfrac{2\pi}{12} = \dfrac{\pi}{6}\ \text{rad/s}$.

> **Truco:** para pasar de RPM a rad/s multiplica por $\dfrac{\pi}{30}$: $30$ RPM $= \pi\ \text{rad/s}$, $60$ RPM $= 2\pi\ \text{rad/s}$ y $300$ RPM $= 10\pi\ \text{rad/s}$.

> **Ojo:** no confundas $f$ con $\omega$. A $2\ \text{Hz}$ la velocidad angular no es $2$, sino $2\pi \cdot 2 = 4\pi\ \text{rad/s}$.

@teoria Velocidad tangencial
La **velocidad tangencial** (o lineal) es la rapidez con que el cuerpo recorre el arco: $v = \dfrac{s}{t}$. Como $s = \theta R$:

$$v = \omega R$$

Su dirección es **tangente** a la circunferencia, perpendicular al radio. En el MCU su módulo no cambia, pero su dirección sí.

> **Ejemplo:** una piedra atada a una cuerda de $0{,}5\ \text{m}$ gira con $\omega = 4\ \text{rad/s}$: $v = 4 \cdot 0{,}5 = 2\ \text{m/s}$.

En un **mismo disco** todos los puntos tienen la misma $\omega$ (barren el mismo ángulo en el mismo tiempo), pero los más alejados del eje van más rápido: $v$ es proporcional a $R$.

@fig {"t":"geo","pts":{"O":[0,0],"P":[2,0],"Q":[5,0],"_vp":[2,2],"_vq":[5,5]},"circ":[{"c":"O","r":2,"dash":true},{"c":"O","r":5,"dash":true}],"seg":[["O","Q"],["P","_vp","force","2 m/s"],["Q","_vq","force","5 m/s"]],"dots":["O","P","Q"],"w":240,"cap":"ω = 10 rad/s: a 0,2 m del eje, v = 2 m/s; a 0,5 m, v = 5 m/s"}

> **Ejemplo:** un disco gira con $\omega = 10\ \text{rad/s}$. El punto $P$, a $0{,}2\ \text{m}$ del eje, va a $10 \cdot 0{,}2 = 2\ \text{m/s}$; el punto $Q$, a $0{,}5\ \text{m}$, va a $10 \cdot 0{,}5 = 5\ \text{m/s}$.

> **Ojo:** el radián no tiene unidades. Con $\omega$ en rad/s y $R$ en metros, $v$ sale en m/s. Si $R$ está en centímetros, pásalo antes a metros.

@teoria Aceleración centrípeta
En el MCU la rapidez es constante, pero la velocidad cambia de **dirección** en cada instante. Ese cambio lo produce la **aceleración centrípeta**, que apunta siempre hacia el **centro**:

$$a_c = \frac{v^2}{R} = \omega^2 R = \omega\, v$$

@fig {"t":"geo","pts":{"O":[0,0],"P":[3,4],"_v":[0.36,5.98],"_a":[1.5,2]},"circ":[{"c":"O","r":5,"dash":true}],"seg":[["P","_v","force","v"],["P","_a","force","ac"]],"dots":["O","P"],"w":220,"cap":"La velocidad es tangente; la aceleración centrípeta apunta al centro"}

> **Ejemplo:** un auto toma una curva de $20\ \text{m}$ de radio a $10\ \text{m/s}$: $a_c = \dfrac{10^2}{20} = 5\ \text{m/s}^2$.

> **Ojo:** si te dan RPM, pásalas a rad/s antes de usar $\omega^2 R$. A $60$ RPM y $R = 0{,}5\ \text{m}$: $\omega = 2\pi\ \text{rad/s}$ y $a_c = (2\pi)^2 \cdot 0{,}5 = 2\pi^2 \approx 19{,}7\ \text{m/s}^2$.

> **Recuerda:** «movimiento uniforme» no significa «sin aceleración». En el MCU hay aceleración centrípeta; lo que no hay es aceleración tangencial.

@teoria Transmisión de movimiento: fajas, engranajes y ejes
Las máquinas pasan el giro de una rueda a otra de dos maneras:

| Unión | Qué es igual | Relación |
|---|---|---|
| Faja, cadena o engranajes en contacto | la rapidez $v$ de los bordes | $\omega_1 R_1 = \omega_2 R_2$ |
| Mismo eje (ruedas soldadas o concéntricas) | la velocidad angular $\omega$ | $\omega_1 = \omega_2$ |

Con faja, la rueda **pequeña** gira **más rápido**. La relación también vale con RPM: $n_1 R_1 = n_2 R_2$.

@fig {"t":"geo","pts":{"_c1":[0,0],"_c2":[6,0],"_u1":[-0.333,0.943],"_u2":[5,2.828],"_l1":[-0.333,-0.943],"_l2":[5,-2.828]},"circ":[{"c":"_c1","r":1},{"c":"_c2","r":3}],"seg":[["_u1","_u2"],["_l1","_l2"]],"dots":["_c1","_c2"],"txt":[{"at":[0,-2],"t":"R = 10 cm"},{"at":[0,-2.8],"t":"90 RPM"},{"at":[6,-3.7],"t":"R = 30 cm"},{"at":[6,-4.5],"t":"30 RPM"}],"w":300,"cap":"Faja: igual rapidez en los bordes; la polea pequeña gira 3 veces más rápido"}

> **Ejemplo:** una polea de $10\ \text{cm}$ que gira a $90$ RPM mueve con una faja a otra de $30\ \text{cm}$: $90 \cdot 10 = n_2 \cdot 30$, así que $n_2 = 30$ RPM.

> **Ejemplo:** dos ruedas soldadas en el mismo eje, de $10\ \text{cm}$ y $40\ \text{cm}$, giran con $\omega = 5\ \text{rad/s}$: sus bordes van a $5 \cdot 0{,}1 = 0{,}5\ \text{m/s}$ y $5 \cdot 0{,}4 = 2\ \text{m/s}$.

> **Ojo:** dos engranajes en contacto giran en sentidos **opuestos**; con una faja abierta, en el **mismo** sentido; con una faja cruzada, en sentidos opuestos.

@teoria Encuentro de dos móviles en una circunferencia
Dos móviles con MCU sobre la misma circunferencia se tratan como el encuentro y el alcance del MRU, pero con **ángulos**. Si al inicio los separa un ángulo $\Delta\theta$:

- **Sentidos opuestos** (se acercan): $t_e = \dfrac{\Delta\theta}{\omega_1 + \omega_2}$.
- **Mismo sentido** (el rápido alcanza al lento): $t_a = \dfrac{\Delta\theta}{\omega_1 - \omega_2}$.

Si parten **juntos** del mismo punto, para volver a encontrarse deben separarse una vuelta entera: $\Delta\theta = 2\pi$.

@fig {"t":"geo","pts":{"O":[0,0],"S":[5,0],"E":[-2.5,-4.33],"_a":[5,2.6],"_b":[5,-2.6]},"circ":[{"c":"O","r":5,"dash":true}],"arc":[{"c":"O","r":5.9,"a0":0,"a1":240},{"c":"O","r":4.2,"a0":-120,"a1":0}],"seg":[["S","_a","force","A"],["S","_b","force","B"],["O","S","dash"],["O","E","dash"]],"dots":["O","S","E"],"txt":[{"at":[-3.35,5.802],"t":"A: 240°"},{"at":[1.55,-2.685],"t":"B: 120°"}],"w":250,"cap":"Parten juntos de S en sentidos opuestos y se cruzan en E: entre los dos barren 360°"}

> **Ejemplo:** $A$ y $B$ parten juntos de $S$ con $\omega_A = \dfrac{\pi}{2}\ \text{rad/s}$ y $\omega_B = \dfrac{\pi}{4}\ \text{rad/s}$. En sentidos opuestos se cruzan a los $\dfrac{2\pi}{\pi/2 + \pi/4} = \dfrac{8}{3}\ \text{s}$; en el mismo sentido, $A$ alcanza a $B$ a los $\dfrac{2\pi}{\pi/2 - \pi/4} = 8\ \text{s}$.

> **Truco:** si te resulta más fácil, trabaja en grados por segundo: $90^\circ/\text{s}$ y $45^\circ/\text{s}$ suman $135^\circ/\text{s}$, y $\dfrac{360^\circ}{135^\circ/\text{s}} = \dfrac{8}{3}\ \text{s}$. En ese tiempo $A$ barre $240^\circ$ y $B$, $120^\circ$.

@teoria MCUV: aceleración angular y aceleración total
Si la velocidad angular cambia de manera uniforme, el movimiento es **circular uniformemente variado (MCUV)**. La **aceleración angular** es el cambio de $\omega$ en cada segundo:

$$\alpha = \frac{\omega_f - \omega_0}{t} \qquad (\text{en rad/s}^2)$$

Las ecuaciones son las del MRUV, cambiando $x$ por $\theta$, $v$ por $\omega$ y $a$ por $\alpha$ (signo $+$ si acelera y $-$ si frena):

| MRUV | MCUV |
|---|---|
| $v_f = v_0 \pm a t$ | $\omega_f = \omega_0 \pm \alpha t$ |
| $x = v_0 t \pm \dfrac{a t^2}{2}$ | $\theta = \omega_0 t \pm \dfrac{\alpha t^2}{2}$ |
| $v_f^2 = v_0^2 \pm 2 a x$ | $\omega_f^2 = \omega_0^2 \pm 2\alpha\theta$ |
| $x = \dfrac{v_0 + v_f}{2}\, t$ | $\theta = \dfrac{\omega_0 + \omega_f}{2}\, t$ |

> **Ejemplo:** una rueda parte del reposo con $\alpha = 2\ \text{rad/s}^2$. A los $5\ \text{s}$: $\omega = 2 \cdot 5 = 10\ \text{rad/s}$ y $\theta = \dfrac{2 \cdot 5^2}{2} = 25\ \text{rad}$, casi $4$ vueltas ($\dfrac{25}{2\pi} \approx 3{,}98$).

Un punto del borde tiene ahora **dos** aceleraciones perpendiculares: la **tangencial** $a_t = \alpha R$, que cambia la rapidez, y la **centrípeta** $a_c = \omega^2 R$, que cambia la dirección. La aceleración total es:

$$a = \sqrt{a_t^2 + a_c^2}$$

@fig {"t":"geo","pts":{"_O":[0,0],"P":[5,0],"_c":[1,0],"_t":[5,3],"_r":[1,3]},"circ":[{"c":"_O","r":5,"dash":true}],"seg":[["P","_c","force","ac"],["P","_t","force","at"],["P","_r","force","a"],["_c","_r","dash"],["_t","_r","dash"]],"dots":["_O"],"w":220,"cap":"at = 3 m/s² y ac = 4 m/s² son perpendiculares: a = 5 m/s²"}

> **Ejemplo:** en una rueda de $1\ \text{m}$ de radio con $\alpha = 3\ \text{rad/s}^2$, en el instante en que $\omega = 2\ \text{rad/s}$: $a_t = 3 \cdot 1 = 3\ \text{m/s}^2$, $a_c = 2^2 \cdot 1 = 4\ \text{m/s}^2$ y $a = \sqrt{3^2 + 4^2} = 5\ \text{m/s}^2$.

> **Truco:** para contar vueltas puedes trabajar directamente en vueltas y en vueltas por segundo. Si pasa de $0$ a $3$ vueltas/s en $6\ \text{s}$, da $\dfrac{0 + 3}{2} \cdot 6 = 9$ vueltas.

@formulas
- Arco: $s = \theta R$ ($\theta$ en rad); $\ 180^\circ = \pi\ \text{rad}$; cuerda: $R$ ($60^\circ$), $R\sqrt{2}$ ($90^\circ$), $R\sqrt{3}$ ($120^\circ$), $2R$ ($180^\circ$)
- $f = \dfrac{1}{T}$; $\ f = \dfrac{\text{RPM}}{60}$
- $\omega = \dfrac{\theta}{t} = \dfrac{2\pi}{T} = 2\pi f$; $\ \omega\ (\text{rad/s}) = \text{RPM} \cdot \dfrac{\pi}{30}$
- $v = \omega R$; $\ a_c = \dfrac{v^2}{R} = \omega^2 R$
- Faja o engranajes: $\omega_1 R_1 = \omega_2 R_2$ (igual $v$); mismo eje: $\omega_1 = \omega_2$
- Encuentro: $t_e = \dfrac{\Delta\theta}{\omega_1 + \omega_2}$; $\ $ alcance: $t_a = \dfrac{\Delta\theta}{\omega_1 - \omega_2}$
- MCUV: $\omega_f = \omega_0 \pm \alpha t$; $\ \theta = \omega_0 t \pm \dfrac{\alpha t^2}{2}$; $\ \omega_f^2 = \omega_0^2 \pm 2\alpha\theta$; $\ \theta = \dfrac{\omega_0 + \omega_f}{2}\,t$
- $a_t = \alpha R$; $\ a = \sqrt{a_t^2 + a_c^2}$; $\ $ vueltas $= \dfrac{\theta}{2\pi}$

@errores
- Usar el ángulo en grados en $s = \theta R$ o en $\omega = \dfrac{\theta}{t}$: va en radianes.
- Confundir la frecuencia con la velocidad angular: $\omega = 2\pi f$, no $f$.
- Olvidar pasar las RPM a rad/s (por $\dfrac{\pi}{30}$) o a hertz (entre $60$).
- Creer que en el MCU la aceleración es cero: la rapidez no cambia, pero la dirección sí; hay aceleración centrípeta.
- Creer que dos poleas unidas por una faja tienen igual $\omega$: tienen igual $v$ en el borde; igual $\omega$ solo las del mismo eje.
- Tomar el arco como desplazamiento: el desplazamiento es la cuerda.
- Sumar $a_t$ y $a_c$ como números: son perpendiculares y se combinan con Pitágoras.
- Dar el resultado en radianes cuando piden vueltas: se divide entre $2\pi$.

@ejemplo De la teoría al ejercicio: de las RPM a la rapidez del borde
@q
Un disco de $40\ \text{cm}$ de radio gira con rapidez constante a $300$ RPM. Calcula su frecuencia, su periodo, su velocidad angular y la rapidez de un punto de su borde.
@idea
Se aplican **Periodo, frecuencia y velocidad angular** y luego **Velocidad tangencial**. El dato «$300$ RPM» delata que primero hay que pasar a vueltas por segundo.
@trad
Esquema: MCU; el disco da $300$ vueltas en cada minuto y el punto del borde está a $R = 0{,}40\ \text{m}$ del eje.

Frecuencia: $f = \dfrac{300\ \text{vueltas}}{60\ \text{s}} = 5\ \text{Hz}$. Periodo: $T = \dfrac{1}{5} = 0{,}2\ \text{s}$.

Velocidad angular: $\omega = 2\pi f = 2\pi \cdot 5 = 10\pi\ \text{rad/s}$.

Rapidez del borde: $v = \omega R = 10\pi \cdot 0{,}40 = 4\pi\ \text{m/s} \approx 12{,}6\ \text{m/s}$.

**Respuesta: $f = 5\ \text{Hz}$, $T = 0{,}2\ \text{s}$, $\omega = 10\pi\ \text{rad/s}$ y $v = 4\pi\ \text{m/s}$.**
@fast
$\omega = 300 \cdot \dfrac{\pi}{30} = 10\pi\ \text{rad/s}$ de frente.

En cada vuelta el borde recorre $2\pi R = 0{,}8\pi\ \text{m}$ y da $5$ vueltas por segundo: $v = 5 \cdot 0{,}8\pi = 4\pi\ \text{m/s}$.

@ejemplo De la teoría al ejercicio: faja y eje común
@q
La polea $A$, de $10\ \text{cm}$ de radio, gira con $12\ \text{rad/s}$ y mueve, mediante una faja que no resbala, a la polea $B$, de $30\ \text{cm}$ de radio. La polea $C$, de $15\ \text{cm}$ de radio, está soldada a $B$ y gira con ella en el mismo eje. Calcula la rapidez de un punto del borde de $C$.

@fig {"t":"geo","pts":{"_ca":[0,0],"_cb":[6,0],"_u1":[-0.333,0.943],"_u2":[5,2.828],"_l1":[-0.333,-0.943],"_l2":[5,-2.828]},"circ":[{"c":"_ca","r":1},{"c":"_cb","r":3},{"c":"_cb","r":1.5}],"seg":[["_u1","_u2"],["_l1","_l2"]],"dots":["_ca","_cb"],"txt":[{"at":[0,-1.6],"t":"A"},{"at":[6,-3.6],"t":"B"},{"at":[6,0.85],"t":"C"}],"w":280}
@idea
Tarjeta **Transmisión de movimiento: fajas, engranajes y ejes**. La faja iguala la rapidez de los bordes de $A$ y $B$; el eje común iguala las velocidades angulares de $B$ y $C$.
@trad
Esquema: $A$ —faja— $B$ (igual $v$); $B$ y $C$ en el mismo eje (igual $\omega$).

Faja: $\omega_A R_A = \omega_B R_B \Rightarrow 12 \cdot 10 = \omega_B \cdot 30 \Rightarrow \omega_B = 4\ \text{rad/s}$.

Mismo eje: $\omega_C = \omega_B = 4\ \text{rad/s}$.

Rapidez del borde de $C$: $v_C = \omega_C R_C = 4 \cdot 0{,}15 = 0{,}6\ \text{m/s}$.

**Respuesta: $0{,}6\ \text{m/s}$.**
@fast
El borde de $A$ va a $12 \cdot 0{,}10 = 1{,}2\ \text{m/s}$, igual que el de $B$. En el eje común las rapideces son proporcionales a los radios: $v_C = 1{,}2 \cdot \dfrac{15}{30} = 0{,}6\ \text{m/s}$.

@ejemplo De la teoría al ejercicio: MCUV y número de vueltas
@q
Un ventilador parte del reposo y, con aceleración angular constante, alcanza $120$ RPM en $4\ \text{s}$. Calcula su aceleración angular y el número de vueltas que da en ese tiempo.
@idea
«Parte del reposo» y «aceleración angular constante» delatan un MCUV: tarjeta **MCUV: aceleración angular y aceleración total**.
@trad
Esquema: $\omega_0 = 0$; $\omega_f = 120 \cdot \dfrac{\pi}{30} = 4\pi\ \text{rad/s}$; $t = 4\ \text{s}$.

Aceleración angular: $\alpha = \dfrac{\omega_f - \omega_0}{t} = \dfrac{4\pi - 0}{4} = \pi\ \text{rad/s}^2$.

Ángulo barrido: $\theta = \dfrac{\omega_0 + \omega_f}{2}\, t = \dfrac{0 + 4\pi}{2} \cdot 4 = 8\pi\ \text{rad}$.

Vueltas: $\dfrac{8\pi}{2\pi} = 4$.

**Respuesta: $\alpha = \pi\ \text{rad/s}^2$ y da $4$ vueltas.**
@fast
$120$ RPM son $2$ vueltas/s. La rapidez angular media es $\dfrac{0 + 2}{2} = 1$ vuelta/s, y en $4\ \text{s}$ da $4$ vueltas.

@ejercicio
id: f1-circular-e01
nivel: 1
diag: si
@q
Las ruedas de una bicicleta giran con rapidez constante a $180$ RPM. ¿Cuál es su velocidad angular?
@opts
A) $3\ \text{rad/s}$
B) $6\pi\ \text{rad/s}$
C) $3\pi\ \text{rad/s}$
D) $6\ \text{rad/s}$
E) $360\pi\ \text{rad/s}$
@ans B
@idea
Tarjeta **Periodo, frecuencia y velocidad angular**: las RPM son vueltas por minuto; se pasan a vueltas por segundo y cada vuelta vale $2\pi$ rad.
@pista
¿Cuántas vueltas da en un segundo?
@trad
Frecuencia: $f = \dfrac{180}{60} = 3\ \text{Hz}$.

Velocidad angular: $\omega = 2\pi f = 2\pi \cdot 3 = 6\pi\ \text{rad/s}$.

**Respuesta: $6\pi\ \text{rad/s}$ (B).** Si te quedas en la frecuencia sale $3$ (A); si olvidas el $\pi$, $6$ (D); si olvidas el $2$, $3\pi$ (C); y sin dividir entre $60$ sale $360\pi$ (E).
@fast
$\omega = \text{RPM} \cdot \dfrac{\pi}{30} = \dfrac{180\pi}{30} = 6\pi\ \text{rad/s}$.

@ejercicio
id: f1-circular-e02
nivel: 1
@q
Un punto del borde de un disco de $0{,}5\ \text{m}$ de radio gira con velocidad angular constante de $8\ \text{rad/s}$. ¿Cuál es su aceleración centrípeta?
@opts
A) $4\ \text{m/s}^2$
B) $16\ \text{m/s}^2$
C) $64\ \text{m/s}^2$
D) $32\ \text{m/s}^2$
E) $128\ \text{m/s}^2$
@ans D
@idea
Tarjeta **Aceleración centrípeta**: con $\omega$ y $R$ se usa $a_c = \omega^2 R$.
@trad
$a_c = \omega^2 R = 8^2 \cdot 0{,}5 = 64 \cdot 0{,}5 = 32\ \text{m/s}^2$.

**Respuesta: $32\ \text{m/s}^2$ (D).** $4$ es la rapidez $v = \omega R$ (A); $16$ es $v^2$ sin dividir entre $R$ (B); $64$ es $\omega^2$ (C); y $128$ sale de dividir $\omega^2$ entre $R$ (E).
@fast
$v = 8 \cdot 0{,}5 = 4\ \text{m/s}$ y $a_c = \omega v = 8 \cdot 4 = 32\ \text{m/s}^2$.

@ejercicio
id: f1-circular-e03
nivel: 2
diag: si
@q
Dos poleas de $10\ \text{cm}$ y $25\ \text{cm}$ de radio están unidas por una faja que no resbala. Si la polea pequeña gira a $150$ RPM, ¿a cuántas RPM gira la grande?

@fig {"t":"geo","pts":{"_c1":[0,0],"_c2":[5,0],"_u1":[-0.3,0.954],"_u2":[4.25,2.385],"_l1":[-0.3,-0.954],"_l2":[4.25,-2.385]},"circ":[{"c":"_c1","r":1},{"c":"_c2","r":2.5}],"seg":[["_u1","_u2"],["_l1","_l2"]],"dots":["_c1","_c2"],"txt":[{"at":[0,-2],"t":"R = 10 cm"},{"at":[0,-2.8],"t":"150 RPM"},{"at":[5,-3.2],"t":"R = 25 cm"}],"w":280}
@opts
A) $375$ RPM
B) $150$ RPM
C) $60$ RPM
D) $6$ RPM
E) $15$ RPM
@ans C
@idea
«Unidas por una faja que no resbala»: tarjeta **Transmisión de movimiento: fajas, engranajes y ejes**. Los bordes tienen la misma rapidez, así que $n_1 R_1 = n_2 R_2$.
@pista
La polea grande, ¿gira más rápido o más lento que la pequeña?
@trad
Esquema: faja $\Rightarrow$ igual rapidez en los bordes: $\omega_1 R_1 = \omega_2 R_2$, que también vale con RPM.

$150 \cdot 10 = n_2 \cdot 25 \Rightarrow n_2 = \dfrac{1\,500}{25} = 60$ RPM.

**Respuesta: $60$ RPM (C).** Con la proporción al revés sale $375$ (A), una velocidad mayor para la polea grande, lo que es imposible.
@fast
La grande tiene $2{,}5$ veces el radio de la pequeña, así que gira $2{,}5$ veces más lento: $\dfrac{150}{2{,}5} = 60$ RPM.

@ejercicio
id: f1-circular-e04
nivel: 2
@q
Un disco gira con MCU. La rapidez de un punto $A$ es el triple de la rapidez de un punto $B$, que está $12\ \text{cm}$ más cerca del eje que $A$. ¿A qué distancia del eje está $A$?
@opts
A) $6\ \text{cm}$
B) $36\ \text{cm}$
C) $24\ \text{cm}$
D) $4\ \text{cm}$
E) $18\ \text{cm}$
@ans E
@idea
Tarjeta **Velocidad tangencial**: en un mismo disco todos los puntos tienen igual $\omega$, así que $v = \omega R$ es proporcional a la distancia al eje.
@pista
Si $v_A = 3v_B$ con la misma $\omega$, ¿qué relación hay entre $R_A$ y $R_B$?
@trad
Igual $\omega$: $\dfrac{v_A}{R_A} = \dfrac{v_B}{R_B}$. Como $v_A = 3v_B$, resulta $R_A = 3R_B$.

$B$ está $12\ \text{cm}$ más cerca: $R_B = R_A - 12$.

$R_A = 3(R_A - 12) \Rightarrow R_A = 3R_A - 36 \Rightarrow 2R_A = 36 \Rightarrow R_A = 18\ \text{cm}$.

**Respuesta: $18\ \text{cm}$ (E).** Comprueba: $R_B = 6\ \text{cm}$ y $18 = 3 \cdot 6$. Ojo con marcar $6\ \text{cm}$ (A), que es la distancia de $B$.
@fast
$R_A = 3R_B$, así que la diferencia $R_A - R_B = 2R_B = 12$ da $R_B = 6$ y $R_A = 18\ \text{cm}$.

@ejercicio
id: f1-circular-e05
nivel: 2
@q
Indica el valor de verdad de las proposiciones sobre el movimiento circular uniforme (MCU):

I. La aceleración es nula, porque la rapidez no cambia.

II. En un disco que gira con MCU, los puntos más alejados del eje tienen mayor rapidez.

III. Al dar media vuelta en una circunferencia de radio $R$, el módulo del desplazamiento es $\pi R$.
@opts
A) FVF
B) FVV
C) VVF
D) FFF
E) VFV
@ans A
@idea
Proposiciones conceptuales: tarjetas **Aceleración centrípeta**, **Velocidad tangencial** y **Ángulo barrido, arco y cuerda**.
@trad
I. La dirección de la velocidad cambia en cada instante: existe la aceleración centrípeta $a_c = \dfrac{v^2}{R}$, dirigida al centro. **Falsa.**

II. Todos los puntos tienen la misma $\omega$ y $v = \omega R$ crece con $R$. **Verdadera.**

III. $\pi R$ es el arco recorrido; el desplazamiento es la cuerda, que en media vuelta es el diámetro $2R$. **Falsa.**

**Respuesta: FVF (A).**
@fast
La I es la trampa clásica (falsa) y la II es verdadera: quedan A y B. En la III, $\pi R$ es el arco, no la cuerda: falsa. Queda A.

@ejercicio
id: f1-circular-e06
nivel: 2
@q
Dos ciclistas parten juntos del mismo punto de una pista circular y la recorren en sentidos opuestos, con velocidades angulares constantes de $\dfrac{\pi}{3}\ \text{rad/s}$ y $\dfrac{\pi}{6}\ \text{rad/s}$. ¿Después de cuántos segundos se cruzan por primera vez?
@opts
A) $12\ \text{s}$
B) $2\ \text{s}$
C) $6\ \text{s}$
D) $4\ \text{s}$
E) $8\ \text{s}$
@ans D
@idea
Tarjeta **Encuentro de dos móviles en una circunferencia**: en sentidos opuestos, entre los dos barren una vuelta completa ($2\pi$) hasta cruzarse.
@trad
Esquema: parten juntos y se cruzan cuando $\theta_1 + \theta_2 = 2\pi$.

$\dfrac{\pi}{3}\,t + \dfrac{\pi}{6}\,t = 2\pi \Rightarrow \dfrac{\pi}{2}\,t = 2\pi \Rightarrow t = 4\ \text{s}$.

Comprobación: en $4\ \text{s}$ barren $\dfrac{4\pi}{3}$ ($240^\circ$) y $\dfrac{2\pi}{3}$ ($120^\circ$), que suman $360^\circ$.

**Respuesta: $4\ \text{s}$ (D).** Restar las velocidades angulares (como si fueran en el mismo sentido) da $12\ \text{s}$ (A); usar media vuelta da $2\ \text{s}$ (B).
@fast
En grados: $60^\circ/\text{s} + 30^\circ/\text{s} = 90^\circ/\text{s}$; para $360^\circ$ necesitan $\dfrac{360}{90} = 4\ \text{s}$.

@ejercicio
id: f1-circular-e07
nivel: 3
@q
Una rueda gira a $120$ RPM. Al desconectar el motor, frena de manera uniforme y se detiene después de dar $10$ vueltas. ¿Cuál es el módulo de su aceleración angular?
@opts
A) $0{,}2\ \text{rad/s}^2$
B) $0{,}4\pi\ \text{rad/s}^2$
C) $0{,}8\pi\ \text{rad/s}^2$
D) $0{,}2\pi\ \text{rad/s}^2$
E) $0{,}8\pi^2\ \text{rad/s}^2$
@ans B
@idea
«Frena de manera uniforme» es un MCUV (tarjeta **MCUV: aceleración angular y aceleración total**). No dan el tiempo: se usa $\omega_f^2 = \omega_0^2 - 2\alpha\theta$, con todo en radianes.
@pista
Pasa $120$ RPM a rad/s y $10$ vueltas a radianes antes de reemplazar.
@trad
Esquema: $\omega_0 = 120 \cdot \dfrac{\pi}{30} = 4\pi\ \text{rad/s}$; $\omega_f = 0$; $\theta = 10 \cdot 2\pi = 20\pi\ \text{rad}$.

Frenado: $0 = \omega_0^2 - 2\alpha\theta \Rightarrow 0 = (4\pi)^2 - 2\alpha(20\pi)$.

$40\pi\,\alpha = 16\pi^2 \Rightarrow \alpha = \dfrac{16\pi^2}{40\pi} = 0{,}4\pi\ \text{rad/s}^2$.

**Respuesta: $0{,}4\pi\ \text{rad/s}^2$ (B).** Si dejas $\theta = 10$ rad sale $0{,}8\pi^2$ (E); si trabajas en vueltas y no vuelves a radianes, $0{,}2$ (A).
@fast
Con la rapidez media: $\theta = \dfrac{\omega_0 + 0}{2}\, t \Rightarrow 20\pi = 2\pi\, t \Rightarrow t = 10\ \text{s}$. Entonces $\alpha = \dfrac{4\pi}{10} = 0{,}4\pi\ \text{rad/s}^2$.

@ejercicio
id: f1-circular-e08
nivel: 3
@q
El engranaje $A$, de $6\ \text{cm}$ de radio, gira a $60$ RPM y engrana con el engranaje $B$, de $12\ \text{cm}$. La polea $C$, de $9\ \text{cm}$ de radio, está soldada a $B$ y gira en su mismo eje; mediante una faja, $C$ mueve a la polea $D$, de $3\ \text{cm}$ de radio. ¿A cuántas RPM gira $D$?

@fig {"t":"geo","pts":{"_ca":[0,0],"_cb":[18,0],"_cd":[40,0],"_u1":[20.455,8.659],"_u2":[40.818,2.886],"_l1":[20.455,-8.659],"_l2":[40.818,-2.886]},"circ":[{"c":"_ca","r":6},{"c":"_cb","r":12},{"c":"_cb","r":9},{"c":"_cd","r":3}],"seg":[["_u1","_u2"],["_l1","_l2"]],"dots":["_ca","_cb","_cd"],"txt":[{"at":[0,-7.8],"t":"A"},{"at":[18,-13.8],"t":"B"},{"at":[13,-4.5],"t":"C"},{"at":[40,-4.8],"t":"D"}],"w":360}
@opts
A) $30$ RPM
B) $120$ RPM
C) $360$ RPM
D) $10$ RPM
E) $90$ RPM
@ans E
@idea
Cadena de transmisión: tarjeta **Transmisión de movimiento: fajas, engranajes y ejes**. Engranajes en contacto y faja conservan la rapidez del borde ($nR$ igual); el eje común conserva la velocidad angular.
@pista
Avanza de rueda en rueda: $A \to B$ (engrane), $B \to C$ (mismo eje), $C \to D$ (faja).
@trad
Esquema: $A$ —engrane— $B$ (igual $v$); $B$ y $C$ en el mismo eje (igual $\omega$); $C$ —faja— $D$ (igual $v$).

Engrane: $n_A R_A = n_B R_B \Rightarrow 60 \cdot 6 = n_B \cdot 12 \Rightarrow n_B = 30$ RPM.

Mismo eje: $n_C = n_B = 30$ RPM.

Faja: $n_C R_C = n_D R_D \Rightarrow 30 \cdot 9 = n_D \cdot 3 \Rightarrow n_D = 90$ RPM.

**Respuesta: $90$ RPM (E).** Si en el eje común igualas las rapideces en vez de las velocidades angulares, llegas a $120$ RPM (B); si inviertes la proporción en el engrane, a $360$ RPM (C).
@fast
Cada contacto (engrane o faja) multiplica las RPM por $\dfrac{R_{\text{motriz}}}{R_{\text{movida}}}$ y el eje común no las cambia: $n_D = 60 \cdot \dfrac{6}{12} \cdot \dfrac{9}{3} = 60 \cdot \dfrac{1}{2} \cdot 3 = 90$ RPM.
