@ejercicio
id: f1-din-circular-r01
tema: f1-din-circular
nivel: 3
@q
¿A qué altura sobre la superficie terrestre el peso de un cuerpo se reduce a la novena parte de su valor en la superficie? ($R$: radio de la Tierra)
@opts
A) $R$
B) $2R$
C) $3R$
D) $8R$
E) $9R$
@ans B
@idea
Tarjeta «La gravedad de un planeta»: $g_h = g\left(\dfrac{R}{R+h}\right)^2$. El dato «la novena parte» delata que la distancia **al centro** se triplicó, porque $3^2 = 9$.
@pista
Si el peso se divide entre 9, ¿cuántas veces más lejos del centro está el cuerpo?
@trad
Esquema: en la superficie la distancia al centro es $R$; a la altura $h$ es $R + h$.

Ley: $\dfrac{g_h}{g} = \left(\dfrac{R}{R + h}\right)^2 = \dfrac{1}{9}$.

Saca raíz: $\dfrac{R}{R + h} = \dfrac{1}{3}$, así que $R + h = 3R$ y $h = 2R$.

**Respuesta: $2R$ (B).** $3R$ (C) es la distancia al centro, no la altura; sin sacar la raíz se llega a $R + h = 9R$, o sea, $8R$ (D).
@fast
Peso entre $9 = 3^2$: la distancia al centro se triplica, $3R$. La altura es $3R - R = 2R$.

@ejercicio
id: f1-din-circular-r02
tema: f1-din-circular
nivel: 5
@q
En un juego mecánico llamado «rotor», las personas se apoyan en la pared interior de un cilindro vertical de $2{,}5\ \text{m}$ de radio que gira alrededor de su eje. Cuando gira lo bastante rápido se retira el piso y las personas quedan «pegadas» a la pared. Si el coeficiente de rozamiento estático entre la ropa y la pared es $0{,}25$, ¿cuál es la mínima rapidez angular del rotor para que nadie resbale? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_l1":[-2,4.2],"_l2":[-2,0],"_r1":[2,0],"_r2":[2,4.2],"_x1":[0,-0.2],"_x2":[0,4.6],"_b1":[1.5,1.6],"_b2":[2,1.6],"_b3":[2,2.6],"_b4":[1.5,2.6],"_g":[1.75,2.1],"_n":[0.55,2.1],"_f":[1.75,3.3],"_w":[1.75,0.9],"_d1":[0,0.4],"_d2":[2,0.4]},"seg":[["_l1","_l2","ground"],["_r1","_r2","ground"],["_x1","_x2","dash"],["_g","_n","force","N"],["_g","_f","force"],["_g","_w","force","mg"],["_d1","_d2","dash"]],"fill":[["_b1","_b2","_b3","_b4"]],"len":[["_d1","_d2","R"]],"txt":[{"at":[0.4,4.6],"t":"ω"},{"at":[1.4,3.1],"t":"f"}],"w":220}
@opts
A) $1\ \text{rad/s}$
B) $2\ \text{rad/s}$
C) $2{,}5\ \text{rad/s}$
D) $4\ \text{rad/s}$
E) $16\ \text{rad/s}$
@ans D
@idea
Tarjeta «La fuerza centrípeta»: la fuerza centrípeta es la resultante de las fuerzas reales hacia el centro, y aquí esa fuerza es la **normal** de la pared, $N = m\omega^2 R$. El dato «se retira el piso» indica que solo el rozamiento estático, vertical, sostiene el peso. Es el caso de la tarjeta «Curvas y plataformas giratorias» con los papeles cambiados.
@pista
La pared empuja a la persona hacia el eje. ¿Qué fuerza impide que caiga y cuánto puede valer como máximo?
@trad
DCL de la persona: normal $N$ horizontal hacia el eje, peso $mg$ hacia abajo y rozamiento estático $f$ hacia arriba, a lo largo de la pared.

Radial: $N = m\omega^2 R$. Vertical (equilibrio): $f = mg$.

Para que no resbale: $f \le \mu_s N$, es decir, $mg \le \mu_s m\omega^2 R$. La masa se simplifica.

Reemplaza: $\omega^2 \ge \dfrac{g}{\mu_s R} = \dfrac{10}{0{,}25(2{,}5)} = 16$, así que $\omega_{\text{mín}} = 4\ \text{rad/s}$.

**Respuesta: $4\ \text{rad/s}$ (D).** Si usas la fórmula del disco horizontal, $\sqrt{\mu_s g/R}$, obtienes $1\ \text{rad/s}$ (A); si olvidas $\mu_s$, $2\ \text{rad/s}$ (B); si olvidas la raíz, $16\ \text{rad/s}$ (E).
@fast
Es el disco giratorio «al revés»: el rozamiento sostiene el peso y la normal da la fuerza centrípeta, así que $\omega_{\text{mín}} = \sqrt{\dfrac{g}{\mu_s R}} = \sqrt{16} = 4\ \text{rad/s}$.

@ejercicio
id: f1-din-circular-r03
tema: f1-din-circular
nivel: 6
@q
Una curva de $20\ \text{m}$ de radio tiene un peralte de $37^\circ$. Si el coeficiente de rozamiento estático entre las llantas y la pista es $0{,}5$, ¿cuál es la máxima rapidez con la que un auto puede tomar la curva sin derrapar hacia afuera? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[6,4.5],"_c1":[2.64,1.98],"_c2":[3.76,2.82],"_c3":[3.28,3.46],"_c4":[2.16,2.62],"_a1":[1.6,4.4],"_a2":[-0.4,4.4]},"seg":[["A","B","ground"],["A","C","ground"],["B","C"],["_a1","_a2","arrow"]],"fill":[["_c1","_c2","_c3","_c4"]],"ang":[{"v":"A","a":"B","b":"C","t":"37°"}],"txt":[{"at":[0.6,4.85],"t":"hacia el centro"}],"nolab":true,"w":260}
@opts
A) $20\ \text{m/s}$
B) $10\ \text{m/s}$
C) $5\sqrt{6}\ \text{m/s}$
D) $5\sqrt{10}\ \text{m/s}$
E) $10\sqrt{11}\ \text{m/s}$
@ans A
@idea
Tarjeta «Curvas y plataformas giratorias», con peralte **y** rozamiento. El dato «máxima rapidez sin derrapar hacia afuera» indica que el auto tiende a subir por el peralte, así que el rozamiento estático máximo apunta **hacia abajo** de la pista inclinada y ayuda a la normal a empujar hacia el centro.
@pista
Descompón la normal y el rozamiento en horizontal (hacia el centro) y vertical. ¿Cuál de las dos componentes verticales apunta hacia abajo?
@trad
DCL del auto (visto de frente, con el centro de la curva a la izquierda): peso $mg$ vertical, normal $N$ perpendicular a la pista y rozamiento $f = \mu_s N = 0{,}5N$ paralelo a la pista, hacia abajo del peralte.

Vertical (equilibrio): $N\cos 37^\circ - f\operatorname{sen}37^\circ = mg$, o sea, $N(0{,}8 - 0{,}5 \cdot 0{,}6) = mg$, de donde $N = 2mg$.

Horizontal (hacia el centro): $N\operatorname{sen}37^\circ + f\cos 37^\circ = m\dfrac{v^2}{R}$, o sea, $N(0{,}6 + 0{,}5 \cdot 0{,}8) = N = m\dfrac{v^2}{R}$.

Reemplaza $N = 2mg$: $2mg = m\dfrac{v^2}{20}$, entonces $v^2 = 2(10)(20) = 400\ \text{m}^2/\text{s}^2$ y $v = 20\ \text{m/s}$.

**Respuesta: $20\ \text{m/s}$ (A).** Sin peralte sale $10\ \text{m/s}$ (B); sin rozamiento, $\sqrt{gR\tan 37^\circ} = 5\sqrt{6}\ \text{m/s}$ (C); si cambias seno por coseno al descomponer, $10\sqrt{11}\ \text{m/s}$ (E).
@fast
Fórmula de la curva peraltada con rozamiento: $v_{\text{máx}}^2 = gR\,\dfrac{\tan\theta + \mu_s}{1 - \mu_s\tan\theta} = 200 \cdot \dfrac{0{,}75 + 0{,}5}{1 - 0{,}375} = 200(2) = 400$, así que $v = 20\ \text{m/s}$.

@ejercicio
id: f1-din-circular-r04
tema: f1-din-circular
nivel: 6
@q
Una esfera atada a una cuerda de $1{,}5\ \text{m}$ gira como péndulo cónico: la cuerda forma $53^\circ$ con la vertical y la circunferencia que describe la esfera está a $0{,}8\ \text{m}$ sobre el piso. En cierto instante la cuerda se rompe. ¿A qué distancia del punto del piso ubicado directamente debajo del punto de suspensión cae la esfera? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"O":[0,0.9],"_C":[0,0],"_P":[1.2,0],"_f1":[-1.5,-0.8],"_f2":[2.4,-0.8],"_B":[0,-0.8]},"seg":[["O","_P"],["O","_B","dash"],["_C","_P","dash"],["_f1","_f2","ground"]],"fn":[{"f":"0.3*sqrt(max(0,1-x*x/1.44))","dom":[-1.2,1.2],"dash":true},{"f":"-0.3*sqrt(max(0,1-x*x/1.44))","dom":[-1.2,1.2]}],"circ":[{"c":"_P","r":0.08,"fill":true}],"ang":[{"v":"O","a":"_C","b":"_P","t":"53°"}],"len":[["_C","_B","0,8 m"]],"txt":[{"at":[0.85,0.65],"t":"L"}],"dots":["O","_B"],"w":300}
@opts
A) $1{,}2\ \text{m}$
B) $1{,}6\ \text{m}$
C) $2\ \text{m}$
D) $2{,}8\ \text{m}$
E) $2{,}4\ \text{m}$
@ans C
@idea
Combina la tarjeta «Péndulo cónico» (radio $r = L\operatorname{sen}\theta$ y rapidez con $\tan\theta = \dfrac{v^2}{gr}$) con la tarjeta «La fuerza centrípeta»: al romperse la cuerda, la esfera sale por la **tangente** y cae como en un lanzamiento horizontal. Lo delatan «la cuerda se rompe» y la altura sobre el piso.
@pista
La esfera sale perpendicular al radio. Vista desde arriba, la distancia pedida es la hipotenusa de un triángulo cuyos catetos son el radio y el avance horizontal.
@trad
Esquema: la esfera gira en una circunferencia horizontal de radio $r$, con centro en la vertical del punto de suspensión; al romperse la cuerda sale por la tangente, perpendicular al radio, y cae $0{,}8\ \text{m}$.

Péndulo cónico: $r = L\operatorname{sen}53^\circ = 1{,}5(0{,}8) = 1{,}2\ \text{m}$. De $\tan\theta = \dfrac{v^2}{gr}$: $v^2 = 10(1{,}2)\left(\dfrac{4}{3}\right) = 16$, así que $v = 4\ \text{m/s}$.

Caída: $0{,}8 = \dfrac{1}{2}(10)t^2$, de donde $t = 0{,}4\ \text{s}$. Avance horizontal por la tangente: $x = 4(0{,}4) = 1{,}6\ \text{m}$.

Vista desde arriba, el radio ($1{,}2\ \text{m}$) y el avance ($1{,}6\ \text{m}$) son perpendiculares: $d = \sqrt{1{,}2^2 + 1{,}6^2} = \sqrt{4} = 2\ \text{m}$.

**Respuesta: $2\ \text{m}$ (C).** Si crees que sale en la dirección del radio, sumas $1{,}2 + 1{,}6 = 2{,}8\ \text{m}$ (D); $1{,}6\ \text{m}$ (B) es solo el avance horizontal y $1{,}2\ \text{m}$ (A), solo el radio.
@fast
Los catetos $1{,}2$ y $1{,}6$ están en proporción $3 : 4$ (triángulo de $37^\circ$ y $53^\circ$), así que la hipotenusa es $5 \cdot 0{,}4 = 2\ \text{m}$.
