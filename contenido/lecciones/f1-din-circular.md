@leccion f1-din-circular
titulo: Dinámica circular y gravitación
resumen: Aprenderás a hallar la fuerza centrípeta en curvas, plataformas giratorias, giros verticales y péndulos cónicos, y a usar la ley de gravitación universal para calcular la gravedad de un planeta y el movimiento de los satélites.
prerrequisitos: f1-circular, f1-dinamica

@examen
En el bloque de ciencias de las Áreas I y II la dinámica circular llega casi siempre con una figura sencilla: una plataforma que gira, una curva, un balde o una esfera atada a una cuerda. Los modelos que se repiten son:

- **Plataforma giratoria o curva plana con rozamiento.** Un niño o una moneda sobre un disco que gira, o un auto en una curva: el rozamiento estático es la fuerza centrípeta y sale $v_{\text{máx}} = \sqrt{\mu_s g R}$.
- **Movimiento en un plano vertical.** Tensión de la cuerda en el punto más alto o más bajo, rapidez mínima para dar la vuelta, auto sobre una loma o un puente.
- **Péndulo cónico**, a veces combinado con una caída: el cuerpo (o el agua de un balde) sale por la tangente y cae al piso.
- **Proposiciones V/F** sobre la fuerza centrípeta: hacia dónde apunta, qué pasa si se rompe la cuerda, cuándo un cuerpo se separa de una superficie (la cima de una loma, una semiesfera lisa).
- **Gravitación** (aparece menos): proporciones con la ley de Newton, la gravedad en otro planeta o a cierta altura, satélites y leyes de Kepler.

La técnica que gana puntos: **DCL primero**, un eje dirigido **hacia el centro** y fuerzas hacia el centro menos fuerzas hacia afuera igual a $m\dfrac{v^2}{R}$.

@teoria La fuerza centrípeta
En un movimiento circular la velocidad cambia de dirección en cada instante, así que hay aceleración: la **aceleración centrípeta**, que apunta al centro. Por la segunda ley, la resultante de las fuerzas en la dirección del radio también apunta al centro y se llama **fuerza centrípeta**:

$$F_c = m\,a_c = m\,\frac{v^2}{R} = m\,\omega^2 R$$

- $v$: rapidez tangencial (m/s); $\omega$: rapidez angular (rad/s), con $v = \omega R$.
- $R$: radio de la trayectoria (m).

@fig {"t":"geo","pts":{"O":[0,0],"_P":[0,2.5],"_v":[-2.1,2.5],"_f":[0,1.3],"_q":[2.17,-1.25]},"seg":[["_P","_v","arrow"],["_P","_f","force","Fc"],["O","_q","dash"]],"circ":[{"c":"O","r":2.5},{"c":"_P","r":0.16,"fill":true}],"len":[["O","_q","R"]],"dots":["O"],"labpos":{"O":"SW"},"txt":[{"at":[-1.2,2.9],"t":"v"}],"w":230,"cap":"La fuerza resultante apunta al centro; la velocidad es tangente"}

> **Ejemplo:** una esfera de $2\ \text{kg}$ gira con $3\ \text{m/s}$ en una circunferencia de $1{,}5\ \text{m}$ de radio: $F_c = 2 \cdot \dfrac{3^2}{1{,}5} = 12\ \text{N}$. Otra de $0{,}5\ \text{kg}$ gira con $\omega = 4\ \text{rad/s}$ y $R = 0{,}5\ \text{m}$: $F_c = 0{,}5(4^2)(0{,}5) = 4\ \text{N}$.

En la práctica, sobre el eje radial:

$$\sum F_{\text{hacia el centro}} - \sum F_{\text{hacia afuera}} = m\,\frac{v^2}{R}$$

> **Ojo:** la fuerza centrípeta **no es una fuerza nueva** que se agrega al DCL: es la resultante de las fuerzas reales (tensión, normal, rozamiento, peso, atracción gravitatoria) en la dirección del centro. Si la cuerda se rompe, esa resultante desaparece y el cuerpo sale por la **tangente**, no hacia afuera.

@teoria Curvas y plataformas giratorias
Cuando un auto toma una curva plana o un objeto gira sobre una plataforma sin resbalar, la única fuerza horizontal es el **rozamiento estático**, y apunta al centro. El peso y la normal se equilibran ($N = mg$). A punto de resbalar, $f_s = \mu_s N = \mu_s mg$:

$$\mu_s\, m g = m\,\frac{v^2}{R} \quad\Rightarrow\quad v_{\text{máx}} = \sqrt{\mu_s g R}, \qquad \omega_{\text{máx}} = \sqrt{\frac{\mu_s g}{r}}$$

La masa se simplifica: un camión y una bicicleta tienen la misma rapidez máxima en la misma curva.

> **Ejemplo:** en una curva plana de $R = 20\ \text{m}$ con $\mu_s = 0{,}5$: $v_{\text{máx}} = \sqrt{0{,}5(10)(20)} = 10\ \text{m/s} = 36\ \text{km/h}$. Un niño sentado a $2\ \text{m}$ del eje de un carrusel, con $\mu_s = 0{,}2$, resbala si $\omega$ supera $\sqrt{0{,}2(10)/2} = 1\ \text{rad/s}$.

**Curva peraltada.** Si la pista está inclinada un ángulo $\theta$, la normal también empuja hacia el centro. Sin rozamiento, la componente vertical de $N$ equilibra el peso y la horizontal es la fuerza centrípeta:

$$N\cos\theta = mg, \qquad N\operatorname{sen}\theta = m\,\frac{v^2}{R} \quad\Rightarrow\quad \tan\theta = \frac{v^2}{gR}$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[6,4.5],"_c1":[2.64,1.98],"_c2":[3.76,2.82],"_c3":[3.28,3.46],"_c4":[2.16,2.62],"_g":[2.96,2.72],"_n":[1.76,4.32],"_w":[2.96,1.12],"_h":[0.56,2.72]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_g","_n","force","N"],["_g","_w","force","mg"],["_g","_h","arrow"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"θ"}],"txt":[{"at":[1.06,2.32],"t":"hacia el centro"}],"nolab":true,"w":300,"cap":"Peralte sin rozamiento: N y mg dan una resultante horizontal"}

> **Ejemplo:** para que un auto tome una curva de $30\ \text{m}$ de radio a $15\ \text{m/s}$ sin depender del rozamiento: $\tan\theta = \dfrac{15^2}{10(30)} = 0{,}75$, o sea, un peralte de $37^\circ$.

@teoria Movimiento circular en un plano vertical
En una circunferencia vertical el peso a veces apunta al centro y a veces no. Plantea la ecuación radial en cada punto:

| Punto | Hacia el centro / hacia afuera | Ecuación |
|---|---|---|
| Más bajo, con cuerda (B) | $T$ hacia el centro; $mg$ hacia afuera | $T - mg = m\dfrac{v^2}{R}$ |
| Más alto, con cuerda (A) | $T$ y $mg$, los dos hacia el centro | $T + mg = m\dfrac{v^2}{R}$ |
| Cima de una loma o puente | $mg$ hacia el centro; $N$ hacia afuera | $mg - N = m\dfrac{v^2}{R}$ |
| Fondo de una hondonada | $N$ hacia el centro; $mg$ hacia afuera | $N - mg = m\dfrac{v^2}{R}$ |

@fig {"t":"geo","pts":{"O":[0,0],"A":[0,2.2],"B":[0,-2.2],"_t1":[-0.35,2.2],"_t2":[-0.35,1],"_w1":[0.35,2.2],"_w2":[0.35,1],"_t3":[0,-1],"_w3":[0,-3.4]},"seg":[["_t1","_t2","force","T"],["_w1","_w2","force","mg"],["B","_t3","force","T"],["B","_w3","force","mg"]],"circ":[{"c":"O","r":2.2}],"dots":["O","A","B"],"labpos":{"A":"N","B":"W","O":"W"},"w":220,"cap":"Arriba (A) T y mg apuntan al centro; abajo (B) solo T"}

> **Ejemplo:** una esfera de $0{,}5\ \text{kg}$ gira atada a una cuerda de $0{,}8\ \text{m}$. Si pasa por el punto más bajo con $4\ \text{m/s}$: $T = 5 + 0{,}5 \cdot \dfrac{16}{0{,}8} = 5 + 10 = 15\ \text{N}$. Si pasa por el punto más alto con $4\ \text{m/s}$: $T = 10 - 5 = 5\ \text{N}$.

**Rapidez mínima en el punto más alto.** La cuerda puede aflojarse, pero no empujar. En el límite $T = 0$ y solo el peso es la fuerza centrípeta:

$$mg = m\,\frac{v^2}{R} \quad\Rightarrow\quad v_{\text{mín}} = \sqrt{gR}$$

> **Ejemplo:** con la cuerda de $0{,}8\ \text{m}$, la esfera da la vuelta completa solo si arriba pasa con al menos $\sqrt{10(0{,}8)} = \sqrt{8} \approx 2{,}8\ \text{m/s}$. La misma fórmula vale para un balde con agua (el agua no cae) y para un carrito en un rizo.

> **Truco:** abajo la tensión es **mayor** que el peso; arriba es **menor**. En la cima de una loma el auto «se aligera» ($N < mg$) y pierde contacto con la pista si su rapidez supera $\sqrt{gR}$.

> **Ojo:** un cuerpo que resbala desde la cima de una semiesfera lisa se separa de ella antes de llegar a la base, donde la normal se anula. Ahí la fuerza centrípeta **no** es cero: la da solo la componente radial del peso, $mg\cos\theta = m\dfrac{v^2}{R}$, con $\theta$ medido desde la vertical. Con la energía (lección de energía mecánica) se halla que eso ocurre cuando $\cos\theta = \dfrac{2}{3}$. En una semiesfera de $0{,}9\ \text{m}$ de radio se separa a $0{,}9\left(\dfrac{2}{3}\right) = 0{,}6\ \text{m}$ sobre la base, con $v^2 = 10(0{,}9)\left(\dfrac{2}{3}\right) = 6$, o sea, $v = \sqrt{6}\ \text{m/s}$.

@teoria Péndulo cónico
Una esfera atada a una cuerda de longitud $L$ gira en una circunferencia **horizontal** y la cuerda describe un cono que forma un ángulo $\theta$ con la vertical. Solo actúan el peso y la tensión:

- vertical (equilibrio): $T\cos\theta = mg$;
- horizontal (hacia el centro): $T\operatorname{sen}\theta = m\,\omega^2 r$, con $r = L\operatorname{sen}\theta$.

@fig {"t":"geo","pts":{"O":[0,3.2],"_C":[0,0],"_P":[2.4,0],"_T":[1.44,1.28],"_W":[2.4,-1.5]},"seg":[["O","_P"],["O","_C","dash"],["_C","_P","dash"],["_P","_T","force","T"],["_P","_W","force","mg"]],"fn":[{"f":"0.6*sqrt(max(0,1-x*x/5.76))","dom":[-2.4,2.4],"dash":true},{"f":"-0.6*sqrt(max(0,1-x*x/5.76))","dom":[-2.4,2.4]}],"circ":[{"c":"_P","r":0.17,"fill":true}],"ang":[{"v":"O","a":"_C","b":"_P","t":"θ"}],"len":[["_C","_P","r"],["O","_C","h"]],"txt":[{"at":[0.95,2.55],"t":"L"}],"dots":["O"],"w":260,"cap":"r = L sen θ, h = L cos θ"}

Al dividir las dos ecuaciones, y como $r = L\operatorname{sen}\theta$:

$$\tan\theta = \frac{v^2}{g\,r} \qquad\qquad \omega = \sqrt{\frac{g}{L\cos\theta}} = \sqrt{\frac{g}{h}}$$

donde $h = L\cos\theta$ es la altura del cono. El periodo (tiempo de una vuelta) es $2\pi\sqrt{h/g}$ y no depende de la masa.

> **Ejemplo:** con $L = 0{,}5\ \text{m}$ y $\theta = 37^\circ$: $h = 0{,}5(0{,}8) = 0{,}4\ \text{m}$ y $r = 0{,}5(0{,}6) = 0{,}3\ \text{m}$. Entonces $\omega = \sqrt{10/0{,}4} = 5\ \text{rad/s}$ y $v = 5(0{,}3) = 1{,}5\ \text{m/s}$. Comprueba: $\dfrac{1{,}5^2}{10(0{,}3)} = 0{,}75 = \tan 37^\circ$. La tensión vale $T = \dfrac{mg}{\cos 37^\circ} = 1{,}25\,mg$.

> **Ojo:** el radio de giro es $r = L\operatorname{sen}\theta$, **no** la longitud de la cuerda. Usar $L$ como radio es el error más frecuente del péndulo cónico.

@teoria Ley de gravitación universal
Dos masas se atraen con una fuerza dirigida a lo largo de la recta que une sus centros, directamente proporcional al producto de las masas e inversamente proporcional al **cuadrado** de la distancia:

$$F = G\,\frac{m_1 m_2}{d^2}, \qquad G = 6{,}67\times10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$$

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[5,0],"_fa":[1.7,0],"_fb":[3.3,0],"_d1":[0,-1.4],"_d2":[5,-1.4]},"seg":[["_a","_fa","force","F"],["_b","_fb","force","F"],["_d1","_d2","dash"]],"circ":[{"c":"_a","r":0.55,"fill":true},{"c":"_b","r":0.85,"fill":true}],"len":[["_d1","_d2","d"]],"txt":[{"at":[0,0.95],"t":"m₁"},{"at":[5,1.25],"t":"m₂"}],"w":280,"cap":"Fuerzas iguales y opuestas sobre la línea que une los centros"}

| Si… | la fuerza queda |
|---|---|
| $d$ se duplica | $F/4$ |
| $d$ se reduce a la mitad | $4F$ |
| $d$ se triplica | $F/9$ |
| una masa se duplica | $2F$ |
| las dos masas se duplican | $4F$ |

> **Ejemplo:** dos esferas de $3000\ \text{kg}$ con sus centros separados $3\ \text{m}$: $F = 6{,}67\times10^{-11} \cdot \dfrac{3000 \cdot 3000}{3^2} = 6{,}67\times10^{-11} \cdot 10^6 = 6{,}67\times10^{-5}\ \text{N}$. Es una fuerza diminuta: la gravedad solo se nota cuando una de las masas es enorme, como un planeta.

> **Ojo:** $d$ se mide **entre los centros**. Para un cuerpo a una altura $h$ sobre un planeta de radio $R$, la distancia es $R + h$. Además, las dos fuerzas son iguales y opuestas (tercera ley), aunque las masas sean distintas.

@teoria La gravedad de un planeta
El peso de un cuerpo en la superficie de un planeta de masa $M$ y radio $R$ es la atracción gravitatoria: $mg = G\dfrac{Mm}{R^2}$. La masa del cuerpo se simplifica:

$$g = \frac{GM}{R^2}$$

**Comparar planetas.** Como $G$ es la misma en todas partes: $\dfrac{g_p}{g_T} = \dfrac{M_p}{M_T} \cdot \left(\dfrac{R_T}{R_p}\right)^2$.

> **Ejemplo:** en un planeta con el doble de la masa de la Tierra y el doble de su radio: $g_p = 10 \cdot \dfrac{2}{2^2} = 5\ \text{m/s}^2$. Una persona de $60\ \text{kg}$ pesa ahí $60(5) = 300\ \text{N}$, aunque su masa sigue siendo $60\ \text{kg}$.

**Gravedad a una altura $h$.** La distancia al centro aumenta a $R + h$:

$$g_h = g\left(\frac{R}{R + h}\right)^2$$

@fig {"t":"geo","pts":{"O":[0,0],"_P":[0,3.3],"_g":[0,2.6],"_q":[-1.73,-1]},"seg":[["O","_P","dash"],["_P","_g","force"],["O","_q","dash"]],"circ":[{"c":"O","r":2,"fill":true}],"len":[["O","_q","R"],["O","_P","R + h"]],"dots":["O","_P"],"labpos":{"O":"E"},"txt":[{"at":[-0.55,2.95],"t":"gₕ"}],"w":200,"cap":"A la altura h la distancia al centro es R + h"}

> **Ejemplo:** a una altura igual al radio terrestre ($h = R$), la distancia al centro es $2R$ y $g_h = 10 \cdot \dfrac{1}{2^2} = 2{,}5\ \text{m/s}^2$.

> **Truco:** en vez de reemplazar números enormes, trabaja con proporciones: si la distancia al centro se multiplica por $k$, la gravedad se divide entre $k^2$.

@teoria Satélites y leyes de Kepler
Un satélite en órbita circular de radio $r$ (medido desde el centro del planeta) está en caída libre permanente: la atracción gravitatoria es su fuerza centrípeta.

$$G\,\frac{Mm}{r^2} = m\,\frac{v^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}} = \sqrt{\frac{g R^2}{r}}$$

El tiempo de una vuelta es $\dfrac{2\pi r}{v}$ y la masa del satélite no influye. Mientras más lejos está, **más lento** va: $v$ es inversamente proporcional a $\sqrt{r}$.

> **Ejemplo:** en una órbita rasante ($r = R = 6400\ \text{km}$): $v = \sqrt{gR} = \sqrt{10(6{,}4\times10^6)} = 8000\ \text{m/s} = 8\ \text{km/s}$. Si el radio de la órbita se cuadruplica, la rapidez se reduce a la mitad: $4\ \text{km/s}$.

**Leyes de Kepler** (de los planetas alrededor del Sol; también valen para los satélites de un planeta):

1. **Órbitas:** cada planeta describe una elipse y el Sol está en uno de sus focos.
2. **Áreas:** la recta Sol–planeta barre áreas iguales en tiempos iguales; por eso el planeta va más rápido en el perihelio (cerca del Sol) que en el afelio.
3. **Periodos:** el cuadrado del periodo es proporcional al cubo del radio medio de la órbita: $\dfrac{T_1^2}{r_1^3} = \dfrac{T_2^2}{r_2^3}$.

@fig {"t":"geo","pts":{"_F":[2.24,0],"_P":[3,0],"_Q":[-3,0],"_p0":[1.86,-1.57],"_p1":[2.48,-1.13],"_p2":[2.87,-0.59],"_p3":[3,0],"_p4":[2.87,0.59],"_p5":[2.48,1.13],"_p6":[1.86,1.57],"_q0":[-2.95,0.36],"_q1":[-3,0],"_q2":[-2.95,-0.36]},"fn":[{"f":"2*sqrt(max(0,1-x*x/9))","dom":[-3,3]},{"f":"-2*sqrt(max(0,1-x*x/9))","dom":[-3,3]}],"shade":[["_F","_p0","_p1","_p2","_p3","_p4","_p5","_p6"],["_F","_q0","_q1","_q2"]],"circ":[{"c":"_F","r":0.22,"fill":true}],"txt":[{"at":[2.24,-0.55],"t":"Sol"},{"at":[3.9,0.25],"t":"perihelio"},{"at":[-3.75,0.45],"t":"afelio"}],"w":300,"cap":"En tiempos iguales el planeta barre áreas iguales"}

> **Ejemplo:** un planeta cuya órbita tiene un radio 4 veces el de la Tierra tarda $T = 1 \cdot \sqrt{4^3} = \sqrt{64} = 8$ años en dar la vuelta al Sol.

> **Ojo:** un astronauta «flota» en la estación espacial no porque ahí falte gravedad (a $400\ \text{km}$ de altura $g$ vale casi $9\ \text{m/s}^2$), sino porque él y la estación caen juntos alrededor de la Tierra.

@formulas
- Fuerza centrípeta: $F_c = m\dfrac{v^2}{R} = m\omega^2 R$; en la práctica, hacia el centro $-$ hacia afuera $= m\dfrac{v^2}{R}$
- Curva plana o plataforma: $v_{\text{máx}} = \sqrt{\mu_s g R}$; $\ \omega_{\text{máx}} = \sqrt{\mu_s g / r}$; $\ $ peralte sin rozamiento: $\tan\theta = \dfrac{v^2}{gR}$
- Plano vertical: abajo $T - mg = m\dfrac{v^2}{R}$; arriba $T + mg = m\dfrac{v^2}{R}$; loma $mg - N = m\dfrac{v^2}{R}$ (se separa si $N = 0$); $\ v_{\text{mín}} = \sqrt{gR}$
- Péndulo cónico: $T\cos\theta = mg$; $\ \tan\theta = \dfrac{v^2}{gr}$; $\ r = L\operatorname{sen}\theta$; $\ \omega = \sqrt{g/h}$ con $h = L\cos\theta$
- Gravitación: $F = G\dfrac{m_1m_2}{d^2}$, $\ G = 6{,}67\times10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$ ($d$ entre centros)
- Gravedad: $g = \dfrac{GM}{R^2}$; $\ g_h = g\left(\dfrac{R}{R+h}\right)^2$
- Satélite: $v = \sqrt{\dfrac{GM}{r}} = \sqrt{\dfrac{gR^2}{r}}$; $\ $ Kepler: $\dfrac{T_1^2}{r_1^3} = \dfrac{T_2^2}{r_2^3}$ ($T$: periodo)

@errores
- Dibujar la «fuerza centrípeta» como una fuerza más en el DCL: es la resultante de las fuerzas reales hacia el centro.
- Creer que, al romperse la cuerda, el cuerpo sale disparado hacia afuera, en la dirección del radio: sale por la tangente.
- Usar la misma ecuación arriba y abajo en un giro vertical: abajo el peso apunta hacia afuera y se resta; arriba apunta al centro y se suma.
- Tomar la longitud de la cuerda como radio en el péndulo cónico: el radio es $L\operatorname{sen}\theta$.
- Olvidar elevar al cuadrado la distancia en la ley de gravitación, o medirla desde la superficie y no desde el centro del planeta.
- Pensar que la rapidez máxima en una curva depende de la masa del vehículo.
- Decir que en órbita no hay gravedad: los astronautas flotan porque caen junto con la nave.

@ejemplo De la teoría al ejercicio: auto en una curva plana
@q
Un auto toma una curva plana y horizontal de $45\ \text{m}$ de radio. Si el coeficiente de rozamiento estático entre las llantas y la pista es $0{,}5$, ¿cuál es la máxima rapidez con la que puede tomar la curva sin derrapar? Exprésala en km/h. ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"O":[0,0],"_c1":[-0.35,2.3],"_c2":[0.35,2.3],"_c3":[0.35,2.7],"_c4":[-0.35,2.7],"_P":[0,2.5],"_v":[-2,2.5],"_f":[0,1.3],"_q":[2.17,-1.25]},"seg":[["_P","_v","arrow"],["_P","_f","force","f"],["O","_q","dash"]],"circ":[{"c":"O","r":2.5}],"fill":[["_c1","_c2","_c3","_c4"]],"len":[["O","_q","45 m"]],"dots":["O"],"labpos":{"O":"SW"},"txt":[{"at":[-1.3,2.9],"t":"v"}],"w":220}
@idea
Se aplica la tarjeta **Curvas y plataformas giratorias**: en una curva plana la única fuerza hacia el centro es el rozamiento estático, y «máxima rapidez sin derrapar» es el caso a punto de resbalar, $f_s = \mu_s N$.
@trad
DCL del auto (visto de frente): peso $mg$ hacia abajo, normal $N$ hacia arriba y rozamiento estático $f$ horizontal, hacia el centro de la curva.

Vertical (equilibrio): $N = mg$.

Radial, a punto de derrapar: $\mu_s mg = m\dfrac{v^2}{R}$. La masa se simplifica: $v^2 = \mu_s g R = 0{,}5(10)(45) = 225$, así que $v = 15\ \text{m/s}$.

Convierte: $15\ \text{m/s} \cdot \dfrac{3600\ \text{s/h}}{1000\ \text{m/km}} = 54\ \text{km/h}$.

**Respuesta: $v_{\text{máx}} = 15\ \text{m/s} = 54\ \text{km/h}$.**
@fast
$v_{\text{máx}} = \sqrt{\mu_s g R} = \sqrt{225} = 15\ \text{m/s}$, y para pasar a km/h multiplicas por $3{,}6$: $54\ \text{km/h}$.

@ejemplo De la teoría al ejercicio: balde que gira en un plano vertical
@q
Un balde con agua, de $2\ \text{kg}$ en total, atado a una cuerda, gira en una circunferencia vertical de $0{,}9\ \text{m}$ de radio. a) ¿Cuál es la mínima rapidez que debe tener en el punto más alto A para que el agua no caiga? b) Si pasa por el punto más bajo B con $6\ \text{m/s}$, ¿cuál es la tensión de la cuerda en ese punto? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"O":[0,0],"A":[0,2],"B":[0,-2],"_E":[2,0]},"seg":[["O","_E","dash"]],"circ":[{"c":"O","r":2}],"len":[["O","_E","0,9 m"]],"dots":["O","A","B"],"labpos":{"A":"N","B":"S","O":"W"},"w":170}
@idea
Tarjeta **Movimiento circular en un plano vertical**. Arriba, «el agua no cae» con la rapidez mínima es el caso límite en que el peso basta como fuerza centrípeta ($T = 0$). Abajo, la tensión debe vencer al peso y además dar la fuerza centrípeta.
@trad
a) DCL en A (punto más alto): peso $mg$ y tensión $T$, ambos hacia abajo, es decir, hacia el centro. Ecuación radial: $T + mg = m\dfrac{v^2}{R}$.

Rapidez mínima: la cuerda está a punto de aflojarse, $T = 0$. Entonces $mg = m\dfrac{v^2}{R}$ y $v_{\text{mín}} = \sqrt{gR} = \sqrt{10(0{,}9)} = 3\ \text{m/s}$.

b) DCL en B (punto más bajo): tensión $T$ hacia arriba (hacia el centro) y peso $20\ \text{N}$ hacia abajo (hacia afuera).

Ecuación radial: $T - 20 = 2 \cdot \dfrac{6^2}{0{,}9} = 80$, de donde $T = 100\ \text{N}$.

**Respuesta: a) $3\ \text{m/s}$; b) $100\ \text{N}$.**
@fast
Arriba: $v_{\text{mín}} = \sqrt{gR} = 3\ \text{m/s}$. Abajo: $T = m\left(g + \dfrac{v^2}{R}\right) = 2(10 + 40) = 100\ \text{N}$.

@ejemplo De la teoría al ejercicio: dos satélites
@q
Dos satélites A y B giran en órbitas circulares alrededor del mismo planeta. El radio de la órbita de B es 9 veces el de la órbita de A. Si A da una vuelta en $2$ días, ¿cuánto tarda B en dar una vuelta? ¿Cuántas veces más rápido que B se mueve A?
@idea
Tarjeta **Satélites y leyes de Kepler**: con dos órbitas alrededor del mismo cuerpo se trabaja con proporciones. La tercera ley relaciona periodos y radios; para las rapideces, $v = \sqrt{GM/r}$.
@trad
Esquema: A en una órbita de radio $r$ y B en una de radio $9r$, alrededor del mismo planeta.

Tercera ley de Kepler: $\dfrac{T_B^2}{T_A^2} = \dfrac{r_B^3}{r_A^3} = 9^3 = 729$, así que $\dfrac{T_B}{T_A} = \sqrt{729} = 27$.

Reemplaza: $T_B = 27(2\ \text{días}) = 54\ \text{días}$.

Rapideces: $\dfrac{v_A}{v_B} = \sqrt{\dfrac{GM/r}{GM/(9r)}} = \sqrt{9} = 3$.

**Respuesta: B tarda $54$ días y A se mueve $3$ veces más rápido que B.**
@fast
Si el radio se multiplica por $k$, el periodo se multiplica por $k\sqrt{k}$: $9\sqrt{9} = 27$ y $27 \cdot 2 = 54$ días. La rapidez se divide entre $\sqrt{k} = 3$.

@ejercicio
id: f1-din-circular-e01
nivel: 1
diag: si
@q
Una piedra de $0{,}2\ \text{kg}$, atada a una cuerda de $0{,}5\ \text{m}$, gira sobre una mesa horizontal lisa con una rapidez constante de $5\ \text{m/s}$. Determina la tensión de la cuerda. ($g = 10\ \text{m/s}^2$)
@opts
A) $2\ \text{N}$
B) $2{,}5\ \text{N}$
C) $5\ \text{N}$
D) $10\ \text{N}$
E) $12\ \text{N}$
@ans D
@idea
Tarjeta **La fuerza centrípeta**: en la mesa lisa la única fuerza horizontal es la tensión y apunta al centro; ella es la fuerza centrípeta, $T = m\dfrac{v^2}{R}$.
@pista
El peso y la normal se anulan. ¿Qué fuerza obliga a la piedra a girar?
@trad
DCL de la piedra: peso y normal (verticales, se anulan) y tensión $T$ horizontal, hacia el centro.

Ecuación radial: $T = m\dfrac{v^2}{R}$.

Reemplaza: $T = 0{,}2 \cdot \dfrac{5^2}{0{,}5} = 0{,}2(50) = 10\ \text{N}$.

**Respuesta: $10\ \text{N}$ (D).** Si no elevas $v$ al cuadrado sale $2\ \text{N}$ (A); si usas el diámetro ($1\ \text{m}$), $5\ \text{N}$ (C); si le sumas el peso como en un giro vertical, $12\ \text{N}$ (E).

@ejercicio
id: f1-din-circular-e02
nivel: 1
@q
Dos esferas se atraen con una fuerza gravitatoria $F$. Si la distancia entre sus centros se reduce a la mitad y la masa de una de ellas se triplica, ¿cuál es la nueva fuerza de atracción?
@opts
A) $6F$
B) $12F$
C) $\dfrac{3F}{4}$
D) $\dfrac{3F}{2}$
E) $36F$
@ans B
@idea
Tarjeta **Ley de gravitación universal**: la fuerza es proporcional al producto de las masas e inversamente proporcional al **cuadrado** de la distancia. Se trabaja con factores, sin reemplazar $G$.
@pista
Si la distancia se reduce a la mitad, ¿por cuánto queda dividido $d^2$?
@trad
Esquema: $F = G\dfrac{m_1m_2}{d^2}$; ahora $m_1' = 3m_1$, $m_2' = m_2$ y $d' = \dfrac{d}{2}$.

Reemplaza: $F' = G\dfrac{(3m_1)\,m_2}{(d/2)^2} = G\dfrac{3m_1m_2}{d^2/4} = 3 \cdot 4 \cdot G\dfrac{m_1m_2}{d^2}$.

Resultado: $F' = 12F$.

**Respuesta: $12F$ (B).** Si olvidas el cuadrado de la distancia obtienes $6F$ (A); si multiplicas por $d^2$ en lugar de dividir, $\dfrac{3F}{4}$ (C); si también elevas al cuadrado el factor de la masa, $36F$ (E).
@fast
Factor de las masas: $\times 3$. Factor de la distancia: $\times 2^2 = \times 4$. Total: $3 \cdot 4 = 12$.

@ejercicio
id: f1-din-circular-e03
nivel: 2
diag: si
@q
Una moneda descansa sobre un disco horizontal, a $20\ \text{cm}$ de su eje. El coeficiente de rozamiento estático entre la moneda y el disco es $0{,}5$. ¿Cuál es la máxima rapidez angular con la que puede girar el disco sin que la moneda resbale? ($g = 10\ \text{m/s}^2$)
@opts
A) $0{,}5\ \text{rad/s}$
B) $1\ \text{rad/s}$
C) $5\ \text{rad/s}$
D) $7{,}1\ \text{rad/s}$
E) $25\ \text{rad/s}$
@ans C
@idea
Tarjeta **Curvas y plataformas giratorias**: el rozamiento estático es la fuerza centrípeta y «máxima sin resbalar» significa $f_s = \mu_s N$. Como dan la distancia al eje y piden rapidez angular, conviene $F_c = m\omega^2 r$.
@pista
Pasa los centímetros a metros y plantea $\mu_s mg = m\omega^2 r$.
@trad
DCL de la moneda: peso y normal (se anulan, $N = mg$) y rozamiento estático horizontal, hacia el eje.

A punto de resbalar: $\mu_s mg = m\omega^2 r$. La masa se simplifica.

Reemplaza con $r = 0{,}2\ \text{m}$: $\omega^2 = \dfrac{0{,}5(10)}{0{,}2} = 25$, así que $\omega = 5\ \text{rad/s}$.

**Respuesta: $5\ \text{rad/s}$ (C).** Con $r = 20$ sin convertir sale $0{,}5$ (A); si olvidas $\mu_s$, $7{,}1$ (D); si olvidas la raíz, $25$ (E).
@fast
$\omega_{\text{máx}} = \sqrt{\dfrac{\mu_s g}{r}} = \sqrt{\dfrac{5}{0{,}2}} = \sqrt{25} = 5\ \text{rad/s}$.

@ejercicio
id: f1-din-circular-e04
nivel: 2
@q
Un auto de $800\ \text{kg}$ pasa por la parte más alta de un puente que tiene forma de arco circular de $40\ \text{m}$ de radio, con una rapidez de $10\ \text{m/s}$. ¿Qué fuerza normal ejerce el puente sobre el auto en ese punto? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"O":[0,0],"_T":[0,4],"_c1":[-0.5,4],"_c2":[0.5,4],"_c3":[0.5,4.5],"_c4":[-0.5,4.5]},"arc":[{"c":"O","r":4,"a0":40,"a1":140}],"seg":[["O","_T","dash"]],"fill":[["_c1","_c2","_c3","_c4"]],"len":[["O","_T","40 m"]],"dots":["O"],"labpos":{"O":"S"},"w":240}
@opts
A) $6000\ \text{N}$
B) $2000\ \text{N}$
C) $8000\ \text{N}$
D) $10\,000\ \text{N}$
E) $7800\ \text{N}$
@ans A
@idea
Tarjeta **Movimiento circular en un plano vertical**, caso «cima de una loma o puente»: el centro está **debajo** del auto, así que el peso apunta al centro y la normal hacia afuera: $mg - N = m\dfrac{v^2}{R}$.
@pista
En la cima, ¿dónde está el centro de la curva? ¿Qué fuerza apunta hacia él?
@trad
DCL del auto en la cima: peso $8000\ \text{N}$ hacia abajo (hacia el centro) y normal $N$ hacia arriba (hacia afuera).

Ecuación radial: $mg - N = m\dfrac{v^2}{R}$.

Reemplaza: $8000 - N = 800 \cdot \dfrac{10^2}{40} = 2000$, de donde $N = 6000\ \text{N}$.

**Respuesta: $6000\ \text{N}$ (A).** $2000\ \text{N}$ (B) es solo la fuerza centrípeta; $10\,000\ \text{N}$ (D) sale si sumas, como en una hondonada; $7800\ \text{N}$ (E), si no elevas $v$ al cuadrado.
@fast
En una loma el auto «se aligera»: $N = m\left(g - \dfrac{v^2}{R}\right) = 800(10 - 2{,}5) = 6000\ \text{N}$.

@ejercicio
id: f1-din-circular-e05
nivel: 2
@q
Un planeta tiene el cuádruple de la masa de la Tierra y el doble de su radio. Un astronauta pesa $600\ \text{N}$ en la Tierra. ¿Cuánto pesará en la superficie de ese planeta?
@opts
A) $1200\ \text{N}$
B) $9600\ \text{N}$
C) $2400\ \text{N}$
D) $150\ \text{N}$
E) $600\ \text{N}$
@ans E
@idea
Tarjeta **La gravedad de un planeta**: $g = \dfrac{GM}{R^2}$. La masa del astronauta no cambia, así que su peso cambia en la misma proporción que $g$.
@pista
La masa cuádruple multiplica a $g$ por 4. ¿Y el radio doble?
@trad
Esquema: $g_p = G\dfrac{M_p}{R_p^2}$, con $M_p = 4M_T$ y $R_p = 2R_T$.

Reemplaza: $g_p = G\dfrac{4M_T}{(2R_T)^2} = G\dfrac{4M_T}{4R_T^2} = g_T$.

La gravedad es la misma; como la masa del astronauta no cambia, su peso tampoco: $600\ \text{N}$.

**Respuesta: $600\ \text{N}$ (E).** Si no elevas el radio al cuadrado obtienes $1200\ \text{N}$ (A); si solo tomas en cuenta la masa, $2400\ \text{N}$ (C); si multiplicas por $R^2$ en vez de dividir, $9600\ \text{N}$ (B).
@fast
Factor: $\dfrac{4}{2^2} = 1$. El peso no cambia.

@ejercicio
id: f1-din-circular-e06
nivel: 2
@q
Una esfera atada a una cuerda de $1{,}25\ \text{m}$ gira como péndulo cónico y describe una circunferencia horizontal con una rapidez angular de $4\ \text{rad/s}$. ¿Qué ángulo forma la cuerda con la vertical? ($g = 10\ \text{m/s}^2$)
@opts
A) $30^\circ$
B) $37^\circ$
C) $45^\circ$
D) $60^\circ$
E) $53^\circ$
@ans D
@idea
Tarjeta **Péndulo cónico**: con la rapidez angular como dato, $\omega = \sqrt{g/h}$ da la altura del cono, $h = L\cos\theta$, y de ahí sale el ángulo.
@pista
Halla primero la altura del cono con $\omega^2 = \dfrac{g}{h}$.
@trad
DCL de la esfera: peso $mg$ y tensión $T$ a lo largo de la cuerda. Vertical: $T\cos\theta = mg$. Horizontal: $T\operatorname{sen}\theta = m\omega^2 r$, con $r = L\operatorname{sen}\theta$.

De la horizontal: $T\operatorname{sen}\theta = m\omega^2 L\operatorname{sen}\theta$, así que $T = m\omega^2 L$.

Reemplaza en la vertical: $m\omega^2 L\cos\theta = mg$, entonces $\cos\theta = \dfrac{g}{\omega^2 L} = \dfrac{10}{16(1{,}25)} = \dfrac{10}{20} = 0{,}5$.

Resultado: $\theta = 60^\circ$.

**Respuesta: $60^\circ$ (D).** Si confundes seno con coseno y tomas $\operatorname{sen}\theta = 0{,}5$, eliges $30^\circ$ (A), la trampa.
@fast
$h = \dfrac{g}{\omega^2} = \dfrac{10}{16} = 0{,}625\ \text{m}$ y $\cos\theta = \dfrac{h}{L} = \dfrac{0{,}625}{1{,}25} = 0{,}5$, así que $\theta = 60^\circ$.

@ejercicio
id: f1-din-circular-e07
nivel: 3
@q
Indica si cada proposición es verdadera (V) o falsa (F):

I. Un cuerpo en movimiento circular uniforme tiene fuerza resultante nula, porque su rapidez no cambia.

II. Si se rompe la cuerda de una piedra que gira en una circunferencia horizontal, la piedra sale en la dirección del radio, alejándose del centro.

III. En una curva plana con rozamiento, la máxima rapidez para no derrapar no depende de la masa del vehículo.

IV. Un astronauta flota dentro de una estación espacial en órbita porque allí la gravedad terrestre es nula.
@opts
A) VFVF
B) FFVV
C) FFVF
D) FVVF
E) VVVF
@ans C
@idea
Repasa las tarjetas **La fuerza centrípeta** (I y II), **Curvas y plataformas giratorias** (III) y **Satélites y leyes de Kepler** (IV). Cada proposición es un error típico disfrazado de afirmación.
@pista
En un MCU la rapidez es constante, pero ¿la dirección de la velocidad también?
@trad
I. Falsa. La dirección de la velocidad cambia, así que hay aceleración centrípeta y una fuerza resultante $m\dfrac{v^2}{R}$ dirigida al centro.

II. Falsa. Al romperse la cuerda desaparece la fuerza centrípeta y, por inercia, la piedra sigue en la dirección de su velocidad: la **tangente**.

III. Verdadera. En $\mu_s mg = m\dfrac{v^2}{R}$ la masa se simplifica: $v_{\text{máx}} = \sqrt{\mu_s g R}$.

IV. Falsa. A unos cientos de kilómetros de altura la gravedad es casi la de la superficie; el astronauta flota porque él y la estación caen juntos en su órbita.

**Respuesta: FFVF (C).**

@ejercicio
id: f1-din-circular-e08
nivel: 3
@q
Un satélite gira en órbita circular a una altura sobre la superficie terrestre igual al radio de la Tierra, $R = 6400\ \text{km}$. ¿Cuál es su rapidez orbital? (En la superficie, $g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"O":[0,0],"_S":[0,1],"_P":[0,2],"_q":[0.87,-0.5]},"seg":[["_S","_P","dash"],["O","_q","dash"]],"circ":[{"c":"O","r":1,"fill":true},{"c":"O","r":2,"dash":true},{"c":"_P","r":0.1,"fill":true}],"len":[["_S","_P","h = R"],["O","_q","R"]],"dots":["O"],"labpos":{"O":"W"},"w":200}
@opts
A) $8\ \text{km/s}$
B) $4\ \text{km/s}$
C) $8\sqrt{2}\ \text{km/s}$
D) $2\ \text{km/s}$
E) $4\sqrt{2}\ \text{km/s}$
@ans E
@idea
Tarjeta **Satélites y leyes de Kepler**: la atracción gravitatoria es la fuerza centrípeta y $v = \sqrt{\dfrac{gR^2}{r}}$. La clave del enunciado es «altura igual al radio»: el radio de la órbita es $r = R + h = 2R$, no $R$.
@pista
¿Cuánto mide el radio de la órbita, medido desde el centro de la Tierra?
@trad
Esquema: la Tierra de radio $R$ y el satélite a la altura $h = R$, o sea, a $r = 2R$ del centro.

Ley: $G\dfrac{Mm}{r^2} = m\dfrac{v^2}{r}$, de donde $v^2 = \dfrac{GM}{r}$. Como $GM = gR^2$: $v^2 = \dfrac{gR^2}{2R} = \dfrac{gR}{2}$.

Reemplaza con $R = 6{,}4\times10^6\ \text{m}$: $v^2 = \dfrac{10(6{,}4\times10^6)}{2} = 32\times10^6\ \text{m}^2/\text{s}^2$.

Resultado: $v = \sqrt{32}\times10^3\ \text{m/s} = 4\sqrt{2}\ \text{km/s}$, unos $5{,}7\ \text{km/s}$.

**Respuesta: $4\sqrt{2}\ \text{km/s}$ (E).** Con $r = R$ sale la órbita rasante, $8\ \text{km/s}$ (A); si divides $8$ entre $2$ olvidando la raíz, $4\ \text{km/s}$ (B); si divides entre $2^2$ como con la gravedad, $2\ \text{km/s}$ (D).
@fast
En la órbita rasante $v = \sqrt{gR} = 8\ \text{km/s}$. Como $v$ es inversamente proporcional a $\sqrt{r}$, al duplicar el radio: $v = \dfrac{8}{\sqrt{2}} = 4\sqrt{2}\ \text{km/s}$.
