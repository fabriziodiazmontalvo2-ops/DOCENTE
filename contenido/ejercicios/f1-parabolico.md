@ejercicio
id: f1-parabolico-r01
tema: f1-parabolico
nivel: 3
@q
Desde dos ventanas de un edificio, ubicadas en la misma vertical, se lanzan horizontalmente dos pelotas hacia el mismo lado. La ventana $A$ está a $20\ \text{m}$ del piso y la ventana $B$, a $45\ \text{m}$. Si la pelota de $A$ sale con $30\ \text{m/s}$ y las dos caen en el mismo punto $P$ del piso, ¿con qué rapidez se lanzó la pelota de $B$? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_e1":[-14,0],"_e2":[0,0],"_e3":[0,50],"_e4":[-14,50],"A":[0,20],"B":[0,45],"_a2":[-18,20],"_b2":[-18,45],"_g0":[-30,0],"_g1":[72,0],"P":[60,0],"_va":[13,20],"_vb":[13,45]},"fill":[["_e1","_e2","_e3","_e4"]],"fn":[{"f":"20-x*x/180","dom":[0,60]},{"f":"45-x*x/80","dom":[0,60]}],"seg":[["_e2","_e3"],["_e4","_e3"],["_e1","_e4"],["_g0","_g1","ground"],["A","_a2","dash"],["B","_b2","dash"],["A","_va","force"],["B","_vb","force","v"]],"txt":[{"at":[-25,20],"t":"20 m"},{"at":[-25,45],"t":"45 m"},{"at":[13,24.5],"t":"30 m/s"}],"dots":["P"],"labpos":{"P":"NE"},"w":340}
@opts
A) $30\ \text{m/s}$
B) $45\ \text{m/s}$
C) $\dfrac{40}{3}\ \text{m/s}$
D) $20\ \text{m/s}$
E) $67{,}5\ \text{m/s}$
@ans D
@idea
Tarjeta «Lanzamiento horizontal»: «se lanzan horizontalmente» indica que cada pelota empieza su caída vertical desde el reposo, así que su tiempo de caída depende **solo de su altura**. «Caen en el mismo punto» significa que las dos avanzan la misma distancia horizontal $d = v_0\, t$.
@pista
Halla el tiempo de caída de cada pelota con $H = 5t^2$ y la distancia que avanza la pelota de $A$.
@trad
Esquema: dos lanzamientos horizontales desde la misma vertical que terminan en el mismo punto $P$. En vertical, cada pelota cae desde el reposo; en horizontal, avanza con MRU.

Tiempos de caída: $20 = 5t_A^2 \Rightarrow t_A = 2\ \text{s}$; $\ 45 = 5t_B^2 \Rightarrow t_B = 3\ \text{s}$.

Distancia horizontal de la pelota de $A$: $d = 30\ \text{m/s} \cdot 2\ \text{s} = 60\ \text{m}$.

La pelota de $B$ recorre los mismos $60\ \text{m}$ en $3\ \text{s}$: $v_B = \dfrac{60\ \text{m}}{3\ \text{s}} = 20\ \text{m/s}$.

**Respuesta: $20\ \text{m/s}$ (D).**
@fast
Mismo alcance: $v_A t_A = v_B t_B$, y el tiempo de caída crece como $\sqrt{H}$: $\dfrac{t_B}{t_A} = \sqrt{\dfrac{45}{20}} = \dfrac{3}{2}$. Entonces $v_B = 30 \cdot \dfrac{2}{3} = 20\ \text{m/s}$. **Respuesta: $20\ \text{m/s}$ (D).**

@ejercicio
id: f1-parabolico-r02
tema: f1-parabolico
nivel: 5
@q
Desde la azotea de un edificio de $80\ \text{m}$ de altura se lanza un proyectil con $50\ \text{m/s}$, formando $37^\circ$ sobre la horizontal. ¿A qué distancia del pie del edificio cae al piso? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_e1":[-24,0],"_e2":[0,0],"_e3":[0,80],"_e4":[-24,80],"_g0":[-30,0],"_g1":[340,0],"_v0":[40,110],"_h":[48,80],"_P":[320,0]},"fill":[["_e1","_e2","_e3","_e4"]],"fn":[{"f":"80+0.75*x-x*x/320","dom":[0,320]}],"seg":[["_e2","_e3"],["_e4","_e3"],["_e1","_e4"],["_g0","_g1","ground"],["_e3","_h","dash"],["_e3","_v0","force"]],"ang":[{"v":"_e3","a":"_h","b":"_v0","t":"37°"}],"len":[["_e2","_e3","80 m"]],"txt":[{"at":[160,-16],"t":"d"},{"at":[4,108],"t":"50 m/s"}],"dots":["_P"],"w":420}
@opts
A) $320\ \text{m}$
B) $240\ \text{m}$
C) $400\ \text{m}$
D) $200\ \text{m}$
E) $160\ \text{m}$
@ans A
@idea
Tarjetas «Lanzamiento oblicuo: descomponer la velocidad inicial» y «Dos movimientos a la vez: MRU horizontal y caída libre vertical». El dato «desde la azotea de un edificio de $80\ \text{m}$» delata que el proyectil **no vuelve al nivel de lanzamiento**: termina $80\ \text{m}$ más abajo. Por eso no sirve $R = \dfrac{v_0^2\operatorname{sen}2\theta}{g}$ (daría $240\ \text{m}$); hay que usar la ecuación de la posición vertical.
@pista
Toma el origen en la azotea y el eje $y$ hacia arriba: al llegar al piso, $y = -80\ \text{m}$.
@trad
Esquema: origen en el punto de lanzamiento y eje $y$ hacia arriba. Componentes: $v_x = 50\cos 37^\circ = 40\ \text{m/s}$ (constante) y $v_{0y} = 50\operatorname{sen}37^\circ = 30\ \text{m/s}$.

Vertical (caída libre): al llegar al piso, $y = -80\ \text{m}$: $-80 = 30t - 5t^2 \Rightarrow t^2 - 6t - 16 = 0 \Rightarrow (t - 8)(t + 2) = 0$.

El tiempo debe ser positivo: $t = 8\ \text{s}$.

Horizontal (MRU): $d = v_x\, t = 40\ \text{m/s} \cdot 8\ \text{s} = 320\ \text{m}$.

**Respuesta: $320\ \text{m}$ (A).**
@fast
Sube durante $\dfrac{30}{10} = 3\ \text{s}$ y gana $5 \cdot 3^2 = 45\ \text{m}$: el punto más alto está a $80 + 45 = 125\ \text{m}$ del piso. Desde ahí la caída vertical parte del reposo: $125 = 5t^2$, $t = 5\ \text{s}$. Vuelo total: $3 + 5 = 8\ \text{s}$, y $d = 40 \cdot 8 = 320\ \text{m}$. **Respuesta: $320\ \text{m}$ (A).**

@ejercicio
id: f1-parabolico-r03
tema: f1-parabolico
nivel: 6
@q
Una pelota rueda por el descanso de una escalera y sale horizontalmente de su borde con $2{,}5\ \text{m/s}$. Cada escalón mide $20\ \text{cm}$ de alto y $20\ \text{cm}$ de ancho, y se numeran $1$, $2$, $3$, … desde el descanso hacia abajo. ¿En qué escalón cae la pelota por primera vez? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_L":[-40,0],"_c0":[0,0],"_r1":[0,-20],"_c1":[20,-20],"_r2":[20,-40],"_c2":[40,-40],"_r3":[40,-60],"_c3":[60,-60],"_r4":[60,-80],"_c4":[80,-80],"_r5":[80,-100],"_c5":[100,-100],"_r6":[100,-120],"_c6":[120,-120],"_r7":[120,-140],"_c7":[140,-140],"_r8":[140,-160],"_c8":[160,-160],"_r9":[160,-180],"_c9":[180,-180],"_v":[30,0]},"seg":[["_L","_c0","bold"],["_c0","_r1","bold"],["_r1","_c1","bold"],["_c1","_r2","bold"],["_r2","_c2","bold"],["_c2","_r3","bold"],["_r3","_c3","bold"],["_c3","_r4","bold"],["_r4","_c4","bold"],["_c4","_r5","bold"],["_r5","_c5","bold"],["_c5","_r6","bold"],["_r6","_c6","bold"],["_c6","_r7","bold"],["_r7","_c7","bold"],["_c7","_r8","bold"],["_r8","_c8","bold"],["_c8","_r9","bold"],["_r9","_c9","bold"],["_c0","_v","force","2,5 m/s"]],"txt":[{"at":[10,-28],"t":"1"},{"at":[30,-48],"t":"2"},{"at":[50,-68],"t":"3"},{"at":[70,-88],"t":"4"},{"at":[90,-108],"t":"5"},{"at":[110,-128],"t":"6"},{"at":[130,-148],"t":"7"},{"at":[150,-168],"t":"8"},{"at":[170,-188],"t":"9"},{"at":[-21,-13],"t":"20 cm"}],"w":300}
@opts
A) 4.º escalón
B) 5.º escalón
C) 6.º escalón
D) 8.º escalón
E) 7.º escalón
@ans E
@idea
Tarjetas «Impacto en un plano inclinado» y «Lanzamiento horizontal». Como cada escalón tiene el mismo alto que ancho ($20\ \text{cm}$), los bordes de los escalones están sobre una recta de $45^\circ$: la escalera es una «ladera» con escalones. Primero hallas dónde la pelota cruza esa recta y luego sobre qué escalón queda ese punto.
@pista
Con $t = \dfrac{2v_0\tan\alpha}{g}$ halla cuánto avanza la pelota hasta cruzar la recta de los bordes. ¿Cuántos anchos de $20\ \text{cm}$ son?
@trad
Esquema: origen en el borde del descanso; la pelota avanza $x = 2{,}5t$ y baja $y = 5t^2$ (en metros). Los bordes de los escalones están en $(0{,}2;\ 0{,}2)$, $(0{,}4;\ 0{,}4)$, …: sobre la recta $y = x$, de $45^\circ$.

@fig {"t":"geo","pts":{"_L":[-40,0],"_c0":[0,0],"_r1":[0,-20],"_c1":[20,-20],"_r2":[20,-40],"_c2":[40,-40],"_r3":[40,-60],"_c3":[60,-60],"_r4":[60,-80],"_c4":[80,-80],"_r5":[80,-100],"_c5":[100,-100],"_r6":[100,-120],"_c6":[120,-120],"_r7":[120,-140],"_c7":[140,-140],"_r8":[140,-160],"_c8":[160,-160],"_r9":[160,-180],"_c9":[180,-180],"_I":[132.29,-140]},"seg":[["_L","_c0","bold"],["_c0","_r1","bold"],["_r1","_c1","bold"],["_c1","_r2","bold"],["_r2","_c2","bold"],["_c2","_r3","bold"],["_r3","_c3","bold"],["_c3","_r4","bold"],["_r4","_c4","bold"],["_c4","_r5","bold"],["_r5","_c5","bold"],["_c5","_r6","bold"],["_r6","_c6","bold"],["_c6","_r7","bold"],["_r7","_c7","bold"],["_c7","_r8","bold"],["_r8","_c8","bold"],["_c8","_r9","bold"],["_r9","_c9","bold"],["_c0","_c9","dash"]],"fn":[{"f":"-0.008*x*x","dom":[0,132.29]}],"txt":[{"at":[110,-128],"t":"6"},{"at":[130,-148],"t":"7"},{"at":[150,-168],"t":"8"}],"dots":["_I"],"w":340,"cap":"La pelota cruza la recta de los bordes a 1,25 m y cae sobre el 7.º escalón"}

Cruce con la recta de los bordes: $\dfrac{y}{x} = \tan 45^\circ = 1 \Rightarrow \dfrac{5t^2}{2{,}5t} = 1 \Rightarrow t = 0{,}5\ \text{s}$, cuando $x = 2{,}5 \cdot 0{,}5 = 1{,}25\ \text{m}$.

$\dfrac{1{,}25\ \text{m}}{0{,}20\ \text{m}} = 6{,}25$: la pelota pasa por encima del borde del 6.º escalón ($x = 1{,}20\ \text{m}$) y cruza la recta antes del borde del 7.º ($x = 1{,}40\ \text{m}$).

Comprobación: el piso del 7.º escalón está $7 \cdot 0{,}20 = 1{,}40\ \text{m}$ por debajo del descanso. La pelota baja eso cuando $5t^2 = 1{,}40$, $t \approx 0{,}53\ \text{s}$, y para entonces avanzó $x \approx 2{,}5 \cdot 0{,}53 \approx 1{,}32\ \text{m}$, entre $1{,}20$ y $1{,}40\ \text{m}$: está sobre el 7.º escalón.

**Respuesta: 7.º escalón (E).**
@fast
Con los bordes a $45^\circ$, $t = \dfrac{2v_0}{g}$ y el avance hasta la recta es $x = \dfrac{2v_0^2}{g} = \dfrac{2(2{,}5)^2}{10} = 1{,}25\ \text{m}$. Son $6{,}25$ anchos de escalón: pasa el 6.º y cae en el siguiente. **Respuesta: 7.º escalón (E).**

@ejercicio
id: f1-parabolico-r04
tema: f1-parabolico
nivel: 6
@q
Desde el piso, un niño apunta su honda directamente hacia un mango que cuelga de una rama a $20\ \text{m}$ de altura; la vertical del mango llega al piso a $15\ \text{m}$ del niño. En el mismo instante en que sale la piedra, el mango se desprende y cae libremente. ¿Cuál es la menor rapidez con la que debe salir la piedra para golpear al mango antes de que este llegue al piso? (Desprecia el aire y el tamaño del niño; $g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"O":[0,0],"M":[15,20],"_F":[15,0],"_h":[6,0],"_v":[4.2,5.6],"_t0":[21,0],"_t1":[21,23],"_b":[13,23],"_k":[15,23],"_g0":[-4,0],"_g1":[25,0]},"seg":[["_g0","_g1","ground"],["_t0","_t1","bold"],["_t1","_b","bold"],["_k","M"],["O","M","dash"],["M","_F","dash"],["O","_v","force","v₀"]],"len":[["M","_F","20 m"]],"txt":[{"at":[7.5,-2.6],"t":"15 m"}],"dots":["M"],"labpos":{"M":"W","O":"NW"},"w":260}
@opts
A) $10\ \text{m/s}$
B) $7{,}5\ \text{m/s}$
C) $12{,}5\ \text{m/s}$
D) $20\ \text{m/s}$
E) $25\ \text{m/s}$
@ans C
@idea
Tarjeta «Dos movimientos a la vez: MRU horizontal y caída libre vertical», junto con la caída libre del tema anterior. La piedra y el mango tienen la misma aceleración $g$: en cada instante, los dos han bajado $5t^2$ respecto de donde estarían sin gravedad. Como la piedra apunta **directamente** al mango, siempre se encuentran, a los $t = \dfrac{D}{v_0}$ segundos ($D$: distancia en línea recta). Lo que falta es que ese encuentro ocurra antes de que el mango toque el piso.
@pista
¿Cuánto tarda el mango en caer $20\ \text{m}$? En ese tiempo la piedra debe cubrir, «como si no hubiera gravedad», los $25\ \text{m}$ de la línea de mira.
@trad
Esquema: la línea de mira va del niño al mango: $15\ \text{m}$ en horizontal y $20\ \text{m}$ en vertical. Mide $D = 25\ \text{m}$ y forma $53^\circ$ con el piso (triángulo 3-4-5), así que la piedra sale con $v_x = 0{,}6\,v_0$ y $v_{0y} = 0{,}8\,v_0$.

Eje horizontal (MRU): la piedra llega a la vertical del mango cuando $0{,}6\,v_0\, t = 15$, es decir, $t = \dfrac{25}{v_0}$.

Alturas en ese instante: piedra, $y_p = 0{,}8\,v_0\, t - 5t^2 = 0{,}8 \cdot 25 - 5t^2 = 20 - 5t^2$; mango (caída libre), $y_m = 20 - 5t^2$. Son iguales: el choque ocurre siempre.

Condición: el mango no debe haber llegado al piso, $20 - 5t^2 \geq 0 \Rightarrow t \leq 2\ \text{s}$.

Entonces $\dfrac{25}{v_0} \leq 2 \Rightarrow v_0 \geq 12{,}5\ \text{m/s}$.

**Respuesta: $12{,}5\ \text{m/s}$ (C).**
@fast
Sin gravedad, la piedra iría en línea recta hasta el mango, que seguiría quieto. La gravedad baja a los dos lo mismo ($5t^2$), así que el choque ocurre igual, a los $t = \dfrac{25}{v_0}$. El mango cae $20\ \text{m}$ en $2\ \text{s}$: $\dfrac{25}{v_0} \leq 2$, $v_0 \geq 12{,}5\ \text{m/s}$. **Respuesta: $12{,}5\ \text{m/s}$ (C).**
