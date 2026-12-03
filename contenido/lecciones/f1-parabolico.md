@leccion f1-parabolico
titulo: Movimiento parabólico
resumen: Aprenderás a separar un lanzamiento en un MRU horizontal y una caída libre vertical para hallar el tiempo de vuelo, la altura máxima, el alcance y la velocidad en cualquier punto, tanto en el lanzamiento horizontal como en el oblicuo.
prerrequisitos: f1-vectores, f1-mru, f1-caida, tr-agudos

@examen
En el examen de admisión de la UNCP el movimiento parabólico es de los temas de Física que más se repiten: un problema corto, con ángulos notables ($37^\circ$, $53^\circ$, $45^\circ$), $g = 10\ \text{m/s}^2$ y muchas veces con figura. Estos son los modelos:

- **Lanzamiento horizontal** desde una mesa, un edificio o lo alto de una rampa: piden el tiempo de caída, la distancia horizontal o dónde cae (en la rampa o más allá de su pie). Lo delata «se lanza horizontalmente».
- **Lanzamiento oblicuo desde el piso**: altura máxima, tiempo de vuelo o alcance. Una variante frecuente: con el mismo ángulo, el alcance es proporcional a $v_0^2$.
- **Velocidad en un punto**: el dato «en el punto más alto su rapidez es…» te regala $v_x$; con la velocidad vertical en otro punto sale el tiempo y, con él, la distancia.
- **Impacto en un plano inclinado**: el proyectil sale desde la cima o desde el pie de una ladera y cae sobre ella; la condición es $\dfrac{y}{x} = \tan\alpha$.
- **Proposiciones V/F**: qué pasa en el punto más alto, qué se mantiene constante, qué ángulos dan el mismo alcance.

La clave es siempre la misma: **separar el movimiento** en horizontal y vertical, y unir los dos con el **tiempo**, que es el mismo para ambos.

@teoria Dos movimientos a la vez: MRU horizontal y caída libre vertical
Si lanzas una pelota y no hay resistencia del aire, la única fuerza sobre ella es su peso. Por eso su aceleración es $g = 10\ \text{m/s}^2$ hacia abajo **todo el tiempo** y su trayectoria es una parábola.

Galileo descubrió que ese movimiento se puede separar en dos movimientos **independientes** que ocurren a la vez:

| Eje | Movimiento | Ecuaciones (eje $y$ hacia arriba) |
|---|---|---|
| Horizontal ($x$) | MRU: $v_x$ no cambia | $x = v_x\, t$ |
| Vertical ($y$) | caída libre: aceleración $g$ hacia abajo | $v_y = v_{0y} - g t$, $\quad y = v_{0y}\, t - \dfrac{g t^2}{2}$ |

El **tiempo** es el puente entre los dos ejes: el que calculas en un eje sirve en el otro.

@fig {"t":"geo","pts":{"_p0":[0,0],"_p1":[60,60],"_p2":[120,80],"_p3":[180,60],"_p4":[240,0],"_x0":[27,0],"_x1":[87,60],"_x2":[147,80],"_x3":[207,60],"_x4":[267,0],"_y0":[0,36],"_y1":[60,78],"_y3":[180,42],"_y4":[240,-36]},"fn":[{"f":"4*x/3-x*x/180","dom":[0,240]}],"seg":[["_p0","_x0","force","vx"],["_p0","_y0","force","vy"],["_p1","_x1","force"],["_p1","_y1","force"],["_p2","_x2","force","vx"],["_p3","_x3","force"],["_p3","_y3","force"],["_p4","_x4","force"],["_p4","_y4","force","vy"]],"dots":["_p0","_p1","_p2","_p3","_p4"],"w":380,"cap":"Posiciones cada 2 s: la componente horizontal no cambia; la vertical baja 10 m/s en cada segundo"}

> **Ejemplo:** una pelota sale con $v_x = 8\ \text{m/s}$ y sin velocidad vertical. En $2\ \text{s}$ avanza $x = 8 \cdot 2 = 16\ \text{m}$ y, a la vez, baja $\dfrac{10 \cdot 2^2}{2} = 20\ \text{m}$.

> **Ojo:** en el punto más alto la velocidad **no** es cero. Solo se anula la componente vertical; ahí la velocidad es $v_x$, horizontal.

> **Recuerda:** la aceleración es $g$ hacia abajo en **todos** los puntos, también en el más alto.

@teoria Lanzamiento horizontal
El cuerpo sale con velocidad **horizontal** $v_0$ desde una altura $H$. Al inicio $v_x = v_0$ y $v_{0y} = 0$: en vertical es una caída libre que parte del reposo.

@fig {"t":"geo","pts":{"_e1":[-24,0],"_e2":[0,0],"_e3":[0,45],"_e4":[-24,45],"_g0":[-30,0],"_g1":[150,0],"_P":[120,0],"_v0":[24,45],"_v":[144,-18],"_h":[146,0]},"fill":[["_e1","_e2","_e3","_e4"]],"fn":[{"f":"45-x*x/320","dom":[0,120]}],"seg":[["_e2","_e3"],["_e4","_e3"],["_e1","_e4"],["_g0","_g1","ground"],["_e3","_v0","force","v₀"],["_P","_v","force","v"]],"ang":[{"v":"_P","a":"_v","b":"_h","t":"37°"}],"len":[["_e2","_e3","45 m"]],"txt":[{"at":[60,-10],"t":"d = 120 m"}],"w":360,"cap":"v₀ = 40 m/s desde 45 m: cae en 3 s, a 120 m del pie, con 50 m/s"}

$$t = \sqrt{\frac{2H}{g}} \qquad\quad d = v_0\, t \qquad\quad v_y = g\, t \qquad\quad v = \sqrt{v_0^2 + v_y^2}$$

> **Ejemplo:** desde $H = 45\ \text{m}$ con $v_0 = 40\ \text{m/s}$: $t = \sqrt{\dfrac{2 \cdot 45}{10}} = 3\ \text{s}$; $d = 40 \cdot 3 = 120\ \text{m}$; $v_y = 10 \cdot 3 = 30\ \text{m/s}$ y $v = \sqrt{40^2 + 30^2} = 50\ \text{m/s}$.

> **Truco:** con $g = 10\ \text{m/s}^2$, un cuerpo que cae desde el reposo baja $5t^2$ metros: $5$, $20$, $45$, $80$, $125$ m en $1$, $2$, $3$, $4$, $5$ s. Si la altura es uno de esos números, el tiempo sale sin raíces.

> **Ojo:** el tiempo de caída depende **solo de la altura**, no de $v_0$. Una piedra lanzada horizontalmente y otra que se suelta desde la misma altura llegan al piso al mismo tiempo.

@teoria Lanzamiento oblicuo: descomponer la velocidad inicial
Si la velocidad inicial $v_0$ forma un ángulo $\theta$ con la horizontal, se descompone como cualquier vector:

$$v_x = v_0 \cos\theta \qquad\qquad v_{0y} = v_0 \operatorname{sen}\theta$$

@fig {"t":"geo","pts":{"O":[0,0],"_c":[30,0],"_t":[30,40]},"seg":[["O","_c","dash"],["_c","_t","dash"],["O","_t","force","v₀ = 50 m/s"]],"ang":[{"v":"O","a":"_c","b":"_t","t":"53°"},{"v":"_c","a":"_t","b":"O","right":true}],"len":[["O","_c","v₀ cos 53° = 30"],["_c","_t","v₀ sen 53° = 40"]],"w":240,"cap":"Componentes de 50 m/s a 53° (triángulo 3-4-5)"}

Con los triángulos notables los números salen exactos:

| $v_0$ y ángulo | $v_x = v_0\cos\theta$ | $v_{0y} = v_0\operatorname{sen}\theta$ |
|---|---|---|
| $50\ \text{m/s}$ a $37^\circ$ | $50 \cdot 0{,}8 = 40\ \text{m/s}$ | $50 \cdot 0{,}6 = 30\ \text{m/s}$ |
| $50\ \text{m/s}$ a $53^\circ$ | $50 \cdot 0{,}6 = 30\ \text{m/s}$ | $50 \cdot 0{,}8 = 40\ \text{m/s}$ |
| $20\sqrt{2}\ \text{m/s}$ a $45^\circ$ | $20\ \text{m/s}$ | $20\ \text{m/s}$ |
| $20\ \text{m/s}$ a $30^\circ$ | $10\sqrt{3}\ \text{m/s}$ | $10\ \text{m/s}$ |

> **Ejemplo:** con $v_0 = 10\ \text{m/s}$ a $37^\circ$: $v_x = 10 \cdot 0{,}8 = 8\ \text{m/s}$ y $v_{0y} = 10 \cdot 0{,}6 = 6\ \text{m/s}$.

> **Ojo:** el coseno va con el cateto **pegado** al ángulo. Si el ángulo se mide desde la **vertical**, los papeles se cambian: $v_x = v_0\operatorname{sen}\theta$.

> **Truco:** en el triángulo 3-4-5 el lado menor está frente a $37^\circ$. A $37^\circ$ la componente vertical es la menor ($3k$); a $53^\circ$, la mayor ($4k$).

@teoria Tiempo de vuelo, altura máxima y alcance
Para un lanzamiento desde el piso que regresa al mismo nivel:

- **Punto más alto:** $v_y = 0$. El tiempo de subida es $t_s = \dfrac{v_{0y}}{g}$.
- **Tiempo de vuelo:** la bajada dura lo mismo que la subida: $t_v = 2t_s = \dfrac{2v_{0y}}{g}$.
- **Altura máxima:** $H = \dfrac{v_{0y}^2}{2g}$.
- **Alcance horizontal:** $R = v_x\, t_v$, que también se escribe $R = \dfrac{v_0^2 \operatorname{sen} 2\theta}{g}$.

@fig {"t":"geo","pts":{"_g0":[-10,0],"_g1":[255,0],"_O":[0,0],"_P":[240,0],"_T":[120,45],"_b":[120,0],"_v0":[32,24],"_vx":[152,45],"_h":[40,0]},"fn":[{"f":"0.75*x-x*x/320","dom":[0,240]}],"seg":[["_g0","_g1","ground"],["_b","_T","dash"],["_O","_v0","force","v₀"],["_T","_vx","force","vx"]],"ang":[{"v":"_O","a":"_h","b":"_v0","t":"37°"}],"len":[["_b","_T","H = 45 m"]],"txt":[{"at":[120,-13],"t":"R = 240 m"}],"w":420,"cap":"50 m/s a 37°: sube 3 s, vuela 6 s, H = 45 m y R = 240 m"}

> **Ejemplo:** $v_0 = 50\ \text{m/s}$ a $37^\circ$, de modo que $v_x = 40\ \text{m/s}$ y $v_{0y} = 30\ \text{m/s}$. Entonces $t_s = \dfrac{30}{10} = 3\ \text{s}$, $t_v = 6\ \text{s}$, $H = \dfrac{30^2}{2 \cdot 10} = 45\ \text{m}$ y $R = 40 \cdot 6 = 240\ \text{m}$.

> **Truco:** la altura máxima y el alcance cumplen $\tan\theta = \dfrac{4H}{R}$. Con los datos anteriores, $\dfrac{4 \cdot 45}{240} = \dfrac{3}{4} = \tan 37^\circ$. Úsalo cuando te den $H$ y $R$ y pidan el ángulo.

> **Truco:** con $g = 10$, la altura máxima es lo que cae un cuerpo en el tiempo de subida: $H = 5\,t_s^2$. Si sube durante $3\ \text{s}$, $H = 5 \cdot 9 = 45\ \text{m}$.

@teoria Alcance máximo y ángulos complementarios
Si lanzas siempre con la misma rapidez $v_0$ y solo cambias el ángulo:

- El alcance es **máximo** con $\theta = 45^\circ$: $R_{\text{máx}} = \dfrac{v_0^2}{g}$.
- Dos ángulos **complementarios** ($\theta$ y $90^\circ - \theta$) dan el **mismo alcance**, porque $\operatorname{sen} 2\theta = \operatorname{sen}(180^\circ - 2\theta)$.
- El ángulo mayor sube más alto y tarda más; el menor llega antes.

@fig {"t":"geo","pts":{"_g0":[-5,0],"_g1":[265,0]},"fn":[{"f":"4*x/3-x*x/180","dom":[0,240]},{"f":"x-x*x/250","dom":[0,250],"dash":true},{"f":"0.75*x-x*x/320","dom":[0,240]}],"seg":[["_g0","_g1","ground"]],"txt":[{"at":[120,88],"t":"53°"},{"at":[127,69],"t":"45°"},{"at":[120,51],"t":"37°"}],"w":380,"cap":"Con 50 m/s: 37° y 53° caen a 240 m; 45° llega a 250 m"}

> **Ejemplo:** con $v_0 = 50\ \text{m/s}$, los lanzamientos a $37^\circ$ y a $53^\circ$ caen a $240\ \text{m}$; a $45^\circ$ llega a $R_{\text{máx}} = \dfrac{50^2}{10} = 250\ \text{m}$. Las alturas máximas sí cambian: $45\ \text{m}$ a $37^\circ$ y $80\ \text{m}$ a $53^\circ$.

> **Ojo:** con ángulos complementarios se repite el **alcance**, no la altura ni el tiempo de vuelo. Los tiempos de vuelo están en la razón de los senos: $\dfrac{t_{37^\circ}}{t_{53^\circ}} = \dfrac{0{,}6}{0{,}8} = \dfrac{3}{4}$.

> **Truco:** con el **mismo ángulo**, el alcance y la altura máxima son proporcionales a $v_0^2$. Con $25\ \text{m/s}$ a $37^\circ$ el alcance es $60\ \text{m}$; con el doble de rapidez, $50\ \text{m/s}$, es $4 \cdot 60 = 240\ \text{m}$.

@teoria Velocidad en cualquier punto
En cualquier instante la velocidad tiene dos componentes: $v_x$, la misma de siempre, y $v_y = v_{0y} - g t$, positiva mientras sube y negativa cuando baja.

$$v = \sqrt{v_x^2 + v_y^2} \qquad\qquad \tan\alpha = \frac{|v_y|}{v_x}$$

$\alpha$ es el ángulo que forma la velocidad con la horizontal. La velocidad siempre es **tangente** a la trayectoria. Si te dan la altura $h$ y no el tiempo, usa $v_y^2 = v_{0y}^2 - 2gh$.

@fig {"t":"geo","pts":{"_a":[30,35],"_av":[54,59],"_ah":[62,35],"_b":[210,35],"_bv":[234,11],"_bh":[242,35]},"fn":[{"f":"4*x/3-x*x/180","dom":[0,240]}],"seg":[["_a","_bh","dash"],["_a","_av","force","v"],["_b","_bv","force","v"]],"ang":[{"v":"_a","a":"_ah","b":"_av","t":"45°"},{"v":"_b","a":"_bv","b":"_bh","t":"45°"}],"dots":["_a","_b"],"txt":[{"at":[120,28],"t":"misma altura: 35 m"}],"w":380,"cap":"50 m/s a 53°: a 1 s y a 7 s la rapidez es la misma, 30√2 m/s"}

> **Ejemplo:** con $v_0 = 50\ \text{m/s}$ a $53^\circ$ ($v_x = 30$, $v_{0y} = 40$). A $1\ \text{s}$: $v_y = 40 - 10 = 30\ \text{m/s}$ (sube) y $v = \sqrt{30^2 + 30^2} = 30\sqrt{2}\ \text{m/s}$, a $45^\circ$. A $7\ \text{s}$: $v_y = 40 - 70 = -30\ \text{m/s}$ (baja); otra vez $30\sqrt{2}\ \text{m/s}$ a $45^\circ$, pero hacia abajo.

> **Recuerda:** la parábola es **simétrica**. A la misma altura la rapidez de subida y la de bajada son iguales, y esos instantes están a igual distancia del tiempo de subida: $1\ \text{s}$ y $7\ \text{s}$ están a $3\ \text{s}$ de $t_s = 4\ \text{s}$. Comprueba con la altura: $v_y^2 = 40^2 - 2 \cdot 10 \cdot 35 = 900$, así que $|v_y| = 30\ \text{m/s}$.

> **Truco:** en un lanzamiento horizontal desde una altura $H$ que cae a una distancia $d$, la velocidad de llegada forma con la horizontal un ángulo $\beta$ tal que $\tan\beta = \dfrac{2H}{d}$. Con $H = 45$ y $d = 120$: $\tan\beta = \dfrac{90}{120} = \dfrac{3}{4}$, o sea $\beta = 37^\circ$.

@teoria Impacto en un plano inclinado
Si lanzas horizontalmente desde lo alto de una ladera de ángulo $\alpha$, el cuerpo cae sobre ella cuando lo que **baja** ($y$) y lo que **avanza** ($x$) cumplen $\dfrac{y}{x} = \tan\alpha$:

$$\frac{\frac{1}{2} g t^2}{v_0\, t} = \tan\alpha \quad\Rightarrow\quad t = \frac{2 v_0 \tan\alpha}{g}$$

@fig {"t":"geo","pts":{"_q":[-8,0],"O":[0,0],"_I":[28,-28],"_X":[20,0],"P":[20,-20],"_v0":[7,0]},"fn":[{"f":"-x*x/20","dom":[0,20]}],"seg":[["_q","O","ground"],["O","_I","ground"],["O","_X","dash"],["_X","P","dash"],["O","_v0","force","v₀"]],"ang":[{"v":"O","a":"_I","b":"_X","t":"45°"}],"len":[["_X","P","y = 20 m"]],"txt":[{"at":[14,3],"t":"x = 20 m"}],"dots":["P"],"w":300,"cap":"Ladera de 45° y v₀ = 10 m/s: cae en P a los 2 s"}

> **Ejemplo:** desde lo alto de una ladera de $45^\circ$ se lanza horizontalmente una canica con $v_0 = 10\ \text{m/s}$: $t = \dfrac{2 \cdot 10 \cdot 1}{10} = 2\ \text{s}$. Avanza $x = 10 \cdot 2 = 20\ \text{m}$ y baja $y = 5 \cdot 2^2 = 20\ \text{m}$. Sobre la ladera recorre $\sqrt{20^2 + 20^2} = 20\sqrt{2}\ \text{m}$.

> **Truco:** la distancia medida sobre la ladera es $d = \dfrac{x}{\cos\alpha}$. Con $37^\circ$ o $53^\circ$, los valores de $x$, $y$ y $d$ forman un triángulo 3-4-5.

Si el proyectil sale **desde el pie** de la ladera con un ángulo $\theta$ mayor que el de la ladera, la condición es la misma, ahora con $y$ hacia arriba: $\dfrac{v_{0y}\,t - 5t^2}{v_x\, t} = \tan\alpha$. Si el ángulo de lanzamiento se mide desde la ladera, súmale $\alpha$ para tenerlo respecto de la horizontal.

> **Ejemplo:** desde el pie de una ladera de $37^\circ$ se lanza una piedra con $20\sqrt{2}\ \text{m/s}$ a $45^\circ$, de modo que $v_x = v_{0y} = 20\ \text{m/s}$: $\dfrac{20t - 5t^2}{20t} = \dfrac{3}{4} \Rightarrow 20 - 5t = 15 \Rightarrow t = 1\ \text{s}$. Entonces $x = 20\ \text{m}$, $y = 15\ \text{m}$ y cae a $\sqrt{20^2 + 15^2} = 25\ \text{m}$ del pie, medidos sobre la ladera.

@formulas
- Horizontal (MRU): $x = v_x\, t$
- Vertical (caída libre, $g = 10\ \text{m/s}^2$, eje hacia arriba): $v_y = v_{0y} - g t$; $\ y = v_{0y}t - \dfrac{g t^2}{2}$; $\ v_y^2 = v_{0y}^2 - 2gy$
- Componentes: $v_x = v_0\cos\theta$; $\ v_{0y} = v_0\operatorname{sen}\theta$
- Lanzamiento horizontal: $t = \sqrt{\dfrac{2H}{g}}$; $\ d = v_0\, t$; $\ \tan\beta = \dfrac{2H}{d}$
- Desde el piso: $t_s = \dfrac{v_{0y}}{g}$; $\ t_v = \dfrac{2v_{0y}}{g}$; $\ H = \dfrac{v_{0y}^2}{2g}$; $\ R = v_x\, t_v = \dfrac{v_0^2\operatorname{sen}2\theta}{g}$
- $\tan\theta = \dfrac{4H}{R}$; $\ R_{\text{máx}} = \dfrac{v_0^2}{g}$ (a $45^\circ$); complementarios: mismo alcance
- Velocidad: $v = \sqrt{v_x^2 + v_y^2}$; $\ \tan\alpha = \dfrac{|v_y|}{v_x}$
- Ladera de ángulo $\alpha$ (lanzamiento horizontal): $t = \dfrac{2v_0\tan\alpha}{g}$
- Caída desde el reposo: $5$, $20$, $45$, $80$, $125$ m en $1$, $2$, $3$, $4$, $5$ s

@errores
- Decir que en el punto más alto la velocidad es cero: solo $v_y = 0$; la velocidad vale $v_x$.
- Usar $v_0$ completa en $x = v_x t$ en lugar de su componente horizontal $v_0\cos\theta$.
- Cambiar seno por coseno al descomponer: con el ángulo medido desde la horizontal, la componente vertical lleva seno.
- Usar el tiempo de subida como tiempo de vuelo: el alcance sale a la mitad.
- Sumar las componentes como números ($30 + 40 = 70$) en lugar de usar Pitágoras ($\sqrt{30^2 + 40^2} = 50$).
- Creer que el tiempo de caída de un lanzamiento horizontal depende de $v_0$: depende solo de la altura.
- Olvidar pasar km/h a m/s (se divide entre 3,6).

@ejemplo De la teoría al ejercicio: lanzamiento horizontal desde un edificio
@q
Desde la azotea de un edificio de $80\ \text{m}$ de altura se lanza horizontalmente una pelota con $30\ \text{m/s}$. Calcula el tiempo que tarda en llegar al piso, la distancia horizontal que recorre y su rapidez al impactar ($g = 10\ \text{m/s}^2$).
@idea
Se aplica la tarjeta **Lanzamiento horizontal**. Lo delata «se lanza horizontalmente»: la velocidad vertical inicial es cero, así que el tiempo sale solo de la altura.
@trad
Esquema: en horizontal hay un MRU con $v_x = 30\ \text{m/s}$; en vertical, una caída libre desde el reposo de $H = 80\ \text{m}$.

Tiempo (eje vertical): $H = \dfrac{g t^2}{2} \Rightarrow 80 = 5t^2 \Rightarrow t^2 = 16 \Rightarrow t = 4\ \text{s}$.

Distancia (eje horizontal): $d = v_x\, t = 30 \cdot 4 = 120\ \text{m}$.

Velocidad al llegar: $v_y = g t = 10 \cdot 4 = 40\ \text{m/s}$ y $v = \sqrt{30^2 + 40^2} = 50\ \text{m/s}$.

**Respuesta: tarda 4 s, cae a 120 m del edificio y llega con 50 m/s.**
@fast
Con la lista de caída libre ($5$, $20$, $45$, $80$ m en $1$, $2$, $3$, $4$ s), $80\ \text{m}$ son $4\ \text{s}$ sin despejar nada.

Las componentes $30$ y $40$ forman el triángulo 3-4-5 con $k = 10$: la rapidez es $5 \cdot 10 = 50\ \text{m/s}$.

@ejemplo De la teoría al ejercicio: altura máxima, tiempo de vuelo y alcance
@q
Un proyectil se dispara desde el suelo con $50\ \text{m/s}$ formando $53^\circ$ con la horizontal. Calcula su altura máxima, su tiempo de vuelo y su alcance horizontal ($g = 10\ \text{m/s}^2$).
@idea
Lanzamiento oblicuo desde el piso con ángulo notable: primero se aplica **Lanzamiento oblicuo: descomponer la velocidad inicial** y luego **Tiempo de vuelo, altura máxima y alcance**.
@trad
Esquema: $v_x = 50\cos 53^\circ = 50 \cdot 0{,}6 = 30\ \text{m/s}$ (constante) y $v_{0y} = 50\operatorname{sen}53^\circ = 50 \cdot 0{,}8 = 40\ \text{m/s}$ (cambia por la gravedad).

Tiempo de subida: $t_s = \dfrac{40}{10} = 4\ \text{s}$. Tiempo de vuelo: $t_v = 2 \cdot 4 = 8\ \text{s}$.

Altura máxima: $H = \dfrac{40^2}{2 \cdot 10} = \dfrac{1600}{20} = 80\ \text{m}$.

Alcance: $R = v_x\, t_v = 30 \cdot 8 = 240\ \text{m}$.

**Respuesta: $H = 80\ \text{m}$, $t_v = 8\ \text{s}$ y $R = 240\ \text{m}$.**
@fast
Altura: $H = 5\,t_s^2 = 5 \cdot 16 = 80\ \text{m}$.

Alcance con $\tan\theta = \dfrac{4H}{R}$: $R = \dfrac{4 \cdot 80}{4/3} = 240\ \text{m}$. También sirve recordar que $53^\circ$ y $37^\circ$ son complementarios: con $50\ \text{m/s}$ ambos caen a $240\ \text{m}$.

@ejemplo De la teoría al ejercicio: impacto en una ladera
@q
Desde lo alto de una ladera que forma $37^\circ$ con la horizontal se lanza horizontalmente una piedra con $20\ \text{m/s}$. ¿A qué distancia del punto de lanzamiento, medida sobre la ladera, cae la piedra? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_q":[-12,0],"O":[0,0],"_I":[76,-57],"_X":[60,0],"P":[60,-45],"_v0":[16,0]},"fn":[{"f":"-x*x/80","dom":[0,60]}],"seg":[["_q","O","ground"],["O","_I","ground"],["O","_X","dash"],["_X","P","dash"],["O","_v0","force","20 m/s"]],"ang":[{"v":"O","a":"_I","b":"_X","t":"37°"}],"txt":[{"at":[27,-14],"t":"d"}],"dots":["P"],"w":320}
@idea
Tarjeta **Impacto en un plano inclinado**: la piedra sale horizontal y cae **sobre la ladera**, así que lo que baja y lo que avanza cumplen $\dfrac{y}{x} = \tan 37^\circ$.
@trad
Esquema (origen en el punto de lanzamiento): avance $x = 20t$; bajada $y = 5t^2$.

Condición de caer en la ladera: $\dfrac{y}{x} = \tan 37^\circ = \dfrac{3}{4}$, es decir $\dfrac{5t^2}{20t} = \dfrac{3}{4} \Rightarrow \dfrac{t}{4} = \dfrac{3}{4} \Rightarrow t = 3\ \text{s}$.

Avance y bajada: $x = 20 \cdot 3 = 60\ \text{m}$ e $y = 5 \cdot 3^2 = 45\ \text{m}$.

Distancia sobre la ladera: $d = \sqrt{60^2 + 45^2} = \sqrt{5625} = 75\ \text{m}$.

**Respuesta: 75 m.**
@fast
$t = \dfrac{2v_0\tan\alpha}{g} = \dfrac{2 \cdot 20 \cdot 0{,}75}{10} = 3\ \text{s}$, así que $x = 60\ \text{m}$.

Como la ladera es de $37^\circ$, $d = \dfrac{x}{\cos 37^\circ} = \dfrac{60}{0{,}8} = 75\ \text{m}$ (triángulo $45$-$60$-$75$).

@ejercicio
id: f1-parabolico-e01
nivel: 1
diag: si
@q
Desde lo alto de una torre de $45\ \text{m}$ se lanza horizontalmente una piedra con $12\ \text{m/s}$. ¿A qué distancia del pie de la torre cae? ($g = 10\ \text{m/s}^2$)
@opts
A) 18 m
B) 54 m
C) 36 m
D) 45 m
E) 108 m
@ans C
@idea
Tarjeta **Lanzamiento horizontal**: sale horizontal, así que el tiempo de caída sale solo de la altura; luego el avance horizontal es un MRU.
@pista
¿En cuántos segundos cae $45\ \text{m}$ un cuerpo que parte del reposo en vertical?
@trad
Vertical (caída desde el reposo): $45 = 5t^2 \Rightarrow t^2 = 9 \Rightarrow t = 3\ \text{s}$.

Horizontal (MRU): $d = 12 \cdot 3 = 36\ \text{m}$.

**Respuesta: 36 m (C).** Si usas $t = \dfrac{H}{g} = 4{,}5\ \text{s}$ te sale $54\ \text{m}$ (B), y con $t = \dfrac{2H}{g}$ sale $108\ \text{m}$ (E).
@fast
$45\ \text{m}$ es la caída de $3\ \text{s}$ ($5$, $20$, $45$). En $3\ \text{s}$ avanza $3 \cdot 12 = 36\ \text{m}$.

@ejercicio
id: f1-parabolico-e02
nivel: 1
@q
Un futbolista patea un balón desde el piso con $20\ \text{m/s}$, formando $30^\circ$ con la horizontal. ¿Qué altura máxima alcanza el balón? ($g = 10\ \text{m/s}^2$)
@opts
A) 20 m
B) 15 m
C) 10 m
D) 5 m
E) 40 m
@ans D
@idea
Para la altura máxima solo importa la componente **vertical** de la velocidad: tarjetas **Lanzamiento oblicuo: descomponer la velocidad inicial** y **Tiempo de vuelo, altura máxima y alcance**.
@trad
Componente vertical: $v_{0y} = 20\operatorname{sen}30^\circ = 20 \cdot \dfrac{1}{2} = 10\ \text{m/s}$.

Altura máxima: $H = \dfrac{v_{0y}^2}{2g} = \dfrac{10^2}{20} = 5\ \text{m}$.

**Respuesta: 5 m (D).** Si no descompones obtienes $\dfrac{20^2}{20} = 20\ \text{m}$ (A); si usas el coseno, $15\ \text{m}$ (B).
@fast
Sube durante $t_s = \dfrac{10}{10} = 1\ \text{s}$, y en $1\ \text{s}$ de caída libre se recorren $5\ \text{m}$.

@ejercicio
id: f1-parabolico-e03
nivel: 2
diag: si
@q
Un proyectil se lanza desde el suelo con $25\ \text{m/s}$ y un ángulo de $37^\circ$ sobre la horizontal. Calcula su alcance horizontal. ($g = 10\ \text{m/s}^2$)
@opts
A) 30 m
B) 45 m
C) 60 m
D) 62,5 m
E) 75 m
@ans C
@idea
Lanzamiento oblicuo desde el piso: se descompone $v_0$ y se aplica $R = v_x\, t_v$ (tarjeta **Tiempo de vuelo, altura máxima y alcance**).
@pista
El tiempo de vuelo depende de la componente vertical; el avance, de la horizontal.
@trad
Componentes: $v_x = 25 \cdot 0{,}8 = 20\ \text{m/s}$ y $v_{0y} = 25 \cdot 0{,}6 = 15\ \text{m/s}$.

Tiempo de vuelo: $t_v = \dfrac{2 \cdot 15}{10} = 3\ \text{s}$.

Alcance: $R = 20 \cdot 3 = 60\ \text{m}$.

**Respuesta: 60 m (C).** Con el tiempo de subida ($1{,}5\ \text{s}$) saldría $30\ \text{m}$ (A); con $v_0$ completa, $75\ \text{m}$ (E); $62{,}5\ \text{m}$ (D) es el alcance a $45^\circ$.
@fast
$R = \dfrac{2\,v_x\,v_{0y}}{g} = \dfrac{2 \cdot 20 \cdot 15}{10} = 60\ \text{m}$.

@ejercicio
id: f1-parabolico-e04
nivel: 2
@q
Un avión vuela horizontalmente a $500\ \text{m}$ de altura, con rapidez constante de $180\ \text{km/h}$, y debe dejar caer un paquete de víveres sobre un poblado. ¿A qué distancia horizontal antes del poblado debe soltarlo? (Desprecia el aire; $g = 10\ \text{m/s}^2$)
@opts
A) 250 m
B) 500 m
C) 1 800 m
D) 2 500 m
E) 5 000 m
@ans B
@idea
El paquete sale con la velocidad horizontal del avión: es un **Lanzamiento horizontal**. Antes de operar hay que pasar los km/h a m/s.
@trad
Rapidez en m/s: $v_0 = \dfrac{180}{3{,}6} = 50\ \text{m/s}$.

Tiempo de caída: $500 = 5t^2 \Rightarrow t^2 = 100 \Rightarrow t = 10\ \text{s}$.

Distancia horizontal: $d = 50 \cdot 10 = 500\ \text{m}$.

**Respuesta: 500 m (B).** Sin convertir unidades sale $1\,800\ \text{m}$ (C); con $t = \dfrac{H}{g} = 50\ \text{s}$ sale $2\,500\ \text{m}$ (D).
@fast
$500 = 5t^2$ da $t = 10\ \text{s}$. A $50\ \text{m/s}$, en $10\ \text{s}$ el paquete avanza $500\ \text{m}$ (siempre justo debajo del avión).

@ejercicio
id: f1-parabolico-e05
nivel: 2
@q
Desde una altura de $20\ \text{m}$ se lanza horizontalmente una pelota con $15\ \text{m/s}$. ¿Qué ángulo forma su velocidad con la horizontal al llegar al piso? ($g = 10\ \text{m/s}^2$)
@opts
A) 37°
B) 45°
C) 53°
D) 60°
E) 30°
@ans C
@idea
Se pide la dirección de la velocidad en un punto: tarjeta **Velocidad en cualquier punto**, con $\tan\alpha = \dfrac{|v_y|}{v_x}$. Primero hay que hallar $v_y$ al llegar.
@trad
Tiempo de caída: $20 = 5t^2 \Rightarrow t = 2\ \text{s}$.

Componentes al llegar: $v_x = 15\ \text{m/s}$ y $v_y = 10 \cdot 2 = 20\ \text{m/s}$ (hacia abajo).

$\tan\alpha = \dfrac{20}{15} = \dfrac{4}{3} \Rightarrow \alpha = 53^\circ$.

**Respuesta: 53° (C).** Si inviertes la razón ($\dfrac{15}{20} = \dfrac{3}{4}$) obtienes $37^\circ$ (A), la trampa clásica.
@fast
$\tan\beta = \dfrac{2H}{d}$, con $d = 15 \cdot 2 = 30\ \text{m}$: $\tan\beta = \dfrac{40}{30} = \dfrac{4}{3}$, o sea $53^\circ$. Además, $15$ y $20$ forman el triángulo 3-4-5: llega con $25\ \text{m/s}$.

@ejercicio
id: f1-parabolico-e06
nivel: 2
@q
Un proyectil se lanza desde el piso con rapidez $v_0$ y un ángulo $\theta$ ($0^\circ < \theta < 90^\circ$) con la horizontal; no hay resistencia del aire. Indica el valor de verdad de las proposiciones:

I. En el punto más alto de su trayectoria, su velocidad es cero.

II. Su aceleración es la misma en todos los puntos de la trayectoria.

III. Si se lanza con la misma rapidez y un ángulo de $90^\circ - \theta$, cae en el mismo punto.
@opts
A) VVV
B) FVV
C) FVF
D) VFV
E) FFV
@ans B
@idea
Proposiciones conceptuales: tarjetas **Dos movimientos a la vez**, **Tiempo de vuelo, altura máxima y alcance** y **Alcance máximo y ángulos complementarios**.
@trad
I. En el punto más alto solo se anula $v_y$; queda $v_x = v_0\cos\theta \neq 0$. **Falsa.**

II. La única aceleración es la de la gravedad, $g$ hacia abajo, en todo momento. **Verdadera.**

III. Los ángulos $\theta$ y $90^\circ - \theta$ son complementarios y dan el mismo alcance. **Verdadera.**

**Respuesta: FVV (B).**
@fast
II es verdadera sin dudar: quedan A y B. La I es la trampa típica (la velocidad no es cero arriba), así que la respuesta es B.

@ejercicio
id: f1-parabolico-e07
nivel: 3
@q
Un balón pateado desde el piso alcanza una altura máxima de $20\ \text{m}$ y cae a $60\ \text{m}$ del punto de lanzamiento. ¿Con qué rapidez fue pateado? ($g = 10\ \text{m/s}^2$)
@opts
A) 15 m/s
B) 20 m/s
C) 25 m/s
D) $10\sqrt{13}$ m/s
E) 35 m/s
@ans C
@idea
Se conocen $H$ y $R$: con la tarjeta **Tiempo de vuelo, altura máxima y alcance** se obtiene cada componente por separado ($H$ da la vertical y $R$ la horizontal) y se juntan con Pitágoras.
@pista
De la altura máxima sale $v_{0y}$ y el tiempo de subida. ¿Cuánto dura todo el vuelo?
@trad
Componente vertical: $H = \dfrac{v_{0y}^2}{2g} \Rightarrow 20 = \dfrac{v_{0y}^2}{20} \Rightarrow v_{0y} = 20\ \text{m/s}$.

Tiempos: $t_s = \dfrac{20}{10} = 2\ \text{s}$ y $t_v = 4\ \text{s}$.

Componente horizontal: $v_x = \dfrac{R}{t_v} = \dfrac{60}{4} = 15\ \text{m/s}$.

Rapidez inicial: $v_0 = \sqrt{15^2 + 20^2} = 25\ \text{m/s}$.

**Respuesta: 25 m/s (C).** Si tomas $2\ \text{s}$ como tiempo de vuelo, $v_x$ sale $30\ \text{m/s}$ y llegas a $10\sqrt{13}$ (D); sumar $15 + 20$ da $35$ (E).
@fast
$\tan\theta = \dfrac{4H}{R} = \dfrac{80}{60} = \dfrac{4}{3}$: el ángulo es $53^\circ$. Como $v_{0y} = 20 = v_0\operatorname{sen}53^\circ = 0{,}8\,v_0$, resulta $v_0 = 25\ \text{m/s}$.

@ejercicio
id: f1-parabolico-e08
nivel: 3
@q
Un balón es pateado desde el piso con $25\ \text{m/s}$, formando $53^\circ$ con la horizontal, hacia un muro de $15\ \text{m}$ de altura situado a una distancia $d$ del punto de lanzamiento. ¿Para qué valores de $d$ el balón pasa por encima del muro? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_g0":[-3,0],"_g1":[64,0],"_O":[0,0],"_w1":[36,0],"_w2":[38,0],"_w3":[38,15],"_w4":[36,15],"_v0":[6,8],"_h":[9,0]},"fill":[["_w1","_w2","_w3","_w4"]],"fn":[{"f":"4*x/3-x*x/45","dom":[0,60]}],"seg":[["_g0","_g1","ground"],["_w1","_w4"],["_w4","_w3"],["_w3","_w2"],["_O","_v0","force","v₀"]],"ang":[{"v":"_O","a":"_h","b":"_v0","t":"53°"}],"len":[["_w2","_w3","15 m"]],"txt":[{"at":[18,-4.5],"t":"d"}],"w":320}
@opts
A) $15\ \text{m} < d < 45\ \text{m}$
B) $0 < d < 30\ \text{m}$
C) $20\ \text{m} < d < 60\ \text{m}$
D) $30\ \text{m} < d < 60\ \text{m}$
E) $d > 45\ \text{m}$
@ans A
@idea
Se usa la posición vertical en función del tiempo (tarjeta **Dos movimientos a la vez**): hay que hallar **en qué instantes** el balón está justo a $15\ \text{m}$ de altura. Habrá dos, uno subiendo y otro bajando.
@pista
Plantea $y(t) = 15$. Entre las dos soluciones, el balón está más alto que el muro.
@trad
Componentes: $v_x = 25 \cdot 0{,}6 = 15\ \text{m/s}$ y $v_{0y} = 25 \cdot 0{,}8 = 20\ \text{m/s}$.

Altura del balón: $y = 20t - 5t^2$. Iguala a $15$: $20t - 5t^2 = 15 \Rightarrow t^2 - 4t + 3 = 0 \Rightarrow (t - 1)(t - 3) = 0$.

Está a $15\ \text{m}$ en $t = 1\ \text{s}$ (subiendo) y en $t = 3\ \text{s}$ (bajando). Las distancias horizontales son $15 \cdot 1 = 15\ \text{m}$ y $15 \cdot 3 = 45\ \text{m}$.

Entre esos instantes el balón está por encima de $15\ \text{m}$ (su máximo es $20\ \text{m}$, en $x = 30\ \text{m}$). Pasa el muro si $15\ \text{m} < d < 45\ \text{m}$.

**Respuesta: $15\ \text{m} < d < 45\ \text{m}$ (A).** Si usas $v_x = 20\ \text{m/s}$ (seno por coseno) llegas a la C.
@fast
Prueba $t = 1\ \text{s}$: $y = 20 - 5 = 15\ \text{m}$, a $15\ \text{m}$ del lanzamiento. Por la simetría de la parábola, el otro punto a la misma altura está a $15\ \text{m}$ del final: el alcance es $15 \cdot 4 = 60\ \text{m}$, así que es $60 - 15 = 45\ \text{m}$.
