@ejercicio
id: rm-relojes-p01
tema: rm-relojes
nivel: 3
pred: 2027-I
@q
La quinta parte de las horas transcurridas de un día es igual a la séptima parte de las horas que faltan transcurrir. ¿Qué ángulo formaban las manecillas de un reloj hace 1 h 24 min?
@opts
A) $24^\circ$
B) $42^\circ$
C) $60^\circ$
D) $72^\circ$
E) $162^\circ$
@ans B
@idea
Primero se halla la **hora actual**: lo transcurrido y lo que falta están en una razón y suman 24 horas. Luego se retrocede el tiempo pedido y se aplica la fórmula del ángulo entre las manecillas, $\left|30H-\dfrac{11}{2}M\right|$.
@pista
Si $\dfrac{T}{5}=\dfrac{F}{7}$, entonces $T$ y $F$ están en la razón $5:7$, y $T+F=24$.
@trad
Sean $T$ las horas transcurridas y $F$ las que faltan. De $\dfrac{T}{5}=\dfrac{F}{7}$ se obtiene $T=5k$ y $F=7k$:

$$5k+7k=24\;\Rightarrow\;k=2\;\Rightarrow\;T=10\text{ h}$$

Son las 10:00 a. m. Hace 1 h 24 min eran las **8:36** ($H=8$, $M=36$).

Ángulo entre las manecillas a las 8:36:

$$\theta=\left|30(8)-\frac{11}{2}(36)\right|=|240-198|=42^\circ$$

Comprobación: el horario está en $240^\circ+0{,}5(36)^\circ=258^\circ$ y el minutero en $36\cdot6^\circ=216^\circ$; la diferencia es $42^\circ$.

Las trampas: $60^\circ$ es el ángulo de las 10:00 (la hora actual); $162^\circ$ sale si se suman 1 h 24 min (11:24) o si se invierte la razón ($T=14$ h y las 12:36); $24^\circ$ sale si se olvida que el horario avanza ($240^\circ-216^\circ$); $72^\circ$ es el ángulo de las 9:36, si al restar solo se quitan los 24 minutos.

**Respuesta: $42^\circ$ (B).**
@fast
$k=\dfrac{24}{5+7}=2$, así que son las 10 h. Retrocede: $10{:}00-1{:}24=8{:}36$. Ángulo: $|240-5{,}5\cdot36|=|240-198|=42^\circ$.

@ejercicio
id: rm-relojes-p02
tema: rm-relojes
nivel: 4
pred: 2027-I
@q
Ana entró a la biblioteca de la UNCP después de las 2 h, pero antes de las 3 h, justo cuando las agujas del reloj estaban superpuestas, y salió después de las 4 h, pero antes de las 5 h, cuando las agujas formaban un ángulo de $180^\circ$. ¿Cuánto tiempo permaneció Ana en la biblioteca?
@opts
A) 2 h
B) 2 h $39\tfrac{1}{11}$ min
C) 2 h 40 min
D) 2 h $43\tfrac{7}{11}$ min
E) 2 h $44\tfrac{6}{11}$ min
@ans D
@idea
Se usa la fórmula del ángulo entre las agujas a las $H$ horas y $M$ minutos, $\theta=\left|30H-\dfrac{11}{2}M\right|$. «Superpuestas» es $\theta=0^\circ$; el ángulo de $180^\circ$ obliga a ver de qué lado del horario está el minutero.
@pista
Entre las 4 y las 5, ¿el minutero puede estar $180^\circ$ **detrás** del horario? Prueba los dos signos.
@trad
**Entrada** (entre las 2 y las 3, superpuestas):

$$0=30(2)-\frac{11}{2}M\;\Rightarrow\;M=\frac{120}{11}=10\tfrac{10}{11}\ \text{min}$$

Entró a las 2 h $10\tfrac{10}{11}$ min.

**Salida** (entre las 4 y las 5, ángulo de $180^\circ$). Si el minutero estuviera detrás del horario, $120-\tfrac{11}{2}M=180$ daría $M<0$: imposible. Entonces el minutero ya pasó al horario:

$$\frac{11}{2}M-30(4)=180\;\Rightarrow\;\frac{11}{2}M=300\;\Rightarrow\;M=\frac{600}{11}=54\tfrac{6}{11}\ \text{min}$$

Salió a las 4 h $54\tfrac{6}{11}$ min.

Tiempo de permanencia:

$$4\text{ h }54\tfrac{6}{11}\text{ min}-2\text{ h }10\tfrac{10}{11}\text{ min}=2\text{ h }\left(\frac{600-120}{11}\right)\text{ min}=2\text{ h }43\tfrac{7}{11}\text{ min}$$

Las trampas: 2 h 40 min sale si se olvida que el horario avanza (2:10 y 4:50); 2 h sale si en la salida se usa $\tfrac{11}{2}M=180-120$; 2 h $44\tfrac{6}{11}$ min y 2 h $39\tfrac{1}{11}$ min salen si ese olvido se comete solo en la entrada o solo en la salida.

**Respuesta: 2 h $43\tfrac{7}{11}$ min (D).**
@fast
El minutero le «gana» al horario $\tfrac{11}{2}$ de grado por minuto. Desde la superposición de las 2 h $10\tfrac{10}{11}$ min las agujas vuelven a juntarse a las 3 h $16\tfrac{4}{11}$ min y a las 4 h $21\tfrac{9}{11}$ min (dos vueltas de ventaja), y luego el minutero se adelanta $180^\circ$ más:

$$t=\frac{2(360)+180}{11/2}=\frac{1800}{11}=163\tfrac{7}{11}\ \text{min}=2\text{ h }43\tfrac{7}{11}\text{ min}$$

@ejercicio
id: rm-relojes-p03
tema: rm-relojes
nivel: 4
pred: 2027-I
@q
Un postulante que espera el inicio de su examen comenta: «Hace 12 minutos, el tiempo que había transcurrido desde las 15 h era la tercera parte del tiempo que faltará para las 17 h dentro de 8 minutos». ¿Qué hora es?
@opts
A) 15 h 37 min
B) 15 h 41 min
C) 15 h 23 min
D) 15 h 25 min
E) 15 h 45 min
@ans A
@idea
Es un problema de **tiempo transcurrido y por transcurrir** con dos referencias (las 15 h y las 17 h) y dos instantes distintos (hace 12 min y dentro de 8 min). Se llama $x$ a los minutos transcurridos desde las 15 h hasta ahora y se expresa cada cantidad con $x$.
@pista
Entre las 15 h y las 17 h hay 120 minutos. Dentro de 8 minutos habrán pasado $x+8$ minutos desde las 15 h.
@trad
Sea $x$ el número de minutos que han pasado desde las 15 h hasta ahora.

Hace 12 minutos habían transcurrido $x-12$ minutos desde las 15 h.

Dentro de 8 minutos habrán pasado $x+8$ minutos desde las 15 h, así que para las 17 h faltarán $120-(x+8)=112-x$ minutos.

Condición:

$$x-12=\frac{112-x}{3}\;\Rightarrow\;3x-36=112-x\;\Rightarrow\;4x=148\;\Rightarrow\;x=37$$

Son las 15 h 37 min.

Comprobación: hace 12 minutos (15 h 25 min) habían pasado 25 minutos desde las 15 h; dentro de 8 minutos (15 h 45 min) faltarán 75 minutos para las 17 h; y $25=\dfrac{75}{3}$.

Las trampas: 15 h 25 min y 15 h 45 min son los dos instantes de la condición, no la hora actual; 15 h 41 min y 15 h 23 min salen al cambiar el signo del 8 (con $x-12$ o con $x+12$).

**Respuesta: 15 h 37 min (A).**
@fast
Lo transcurrido (hace 12 min) y lo que faltará (dentro de 8 min) cubren las 2 horas menos los $12+8=20$ minutos intermedios: suman $120-20=100$ minutos. Si están en la razón $1:3$, son 25 y 75. Entonces hace 12 minutos eran las 15 h 25 min, y ahora son las 15 h 37 min.

@ejercicio
id: rm-relojes-p04
tema: rm-relojes
nivel: 4
pred: 2027-I
@q
¿Qué hora indica el reloj?

(El horario forma un ángulo $\theta$ con la dirección del 3, del lado del 2; el minutero forma un ángulo $3\theta$ con la dirección del 6, del lado del 7.)

@fig {"t":"geo","pts":{"_O":[0,0],"12":[0,5.9],"3":[5.9,0],"6":[0,-5.9],"9":[-5.9,0],"_a3":[5,0],"_a6":[0,-5],"_H":[2.84,0.6],"_M":[-2.53,-3.48]},"circ":[{"c":"_O","r":5}],"seg":[["_O","_a3","dash"],["_O","_a6","dash"],["_O","_H","arrow"],["_O","_M","arrow"]],"ang":[{"v":"_O","a":"_a3","b":"_H","t":"θ"},{"v":"_O","a":"_M","b":"_a6","t":"3θ"}],"dots":["_O"],"w":320}
@opts
A) 2 : 20
B) 2 : 32
C) 2 : 36
D) 2 : 40
E) 2 : 42
@ans C
@idea
El **minutero** avanza $6^\circ$ por minuto y el **horario** $0{,}5^\circ$ por minuto. Con $M$ los minutos pasados de las 2, se escribe $\theta$ con la posición del horario (lo que le falta para llegar al 3) y $3\theta$ con la del minutero (lo que pasó del 6).
@pista
Medido desde el 12, el horario está en $60^\circ+0{,}5M$ y la marca del 3 en $90^\circ$. ¿Cuánto vale $\theta$?
@trad
Sea $M$ el número de minutos después de las 2 h. Medido desde el 12 en sentido horario, el horario está en $60+0{,}5M$ grados y la marca del 3 en $90^\circ$:

$$\theta=90-(60+0{,}5M)=30-0{,}5M$$

El minutero está en $6M$ grados; la marca del 6 está en $180^\circ$ y el minutero la pasó en $3\theta$:

$$6M=180+3\theta=180+3(30-0{,}5M)=270-1{,}5M$$

$$7{,}5M=270\;\Rightarrow\;M=36$$

El reloj marca las 2 h 36 min. Comprobación: $\theta=30-18=12^\circ$ y el minutero está en $216^\circ$, que es $36^\circ=3\theta$ más allá del 6.

La trampa: si se toma $\theta=0{,}5M$ (medido desde el 2 y no desde el 3) se obtiene $4{,}5M=180$ y las 2:40; si se pone el minutero antes del 6 ($6M=180-3\theta$), sale 2:20.

**Respuesta: 2 : 36 (C).**
@fast
Plantea las dos posiciones: al horario le faltan $30-\tfrac{M}{2}$ grados para el 3 y el minutero pasó $6M-180$ grados del 6. Entonces $6M-180=3\left(30-\tfrac{M}{2}\right)$, es decir, $7{,}5M=270$ y $M=36$.

@ejercicio
id: rm-relojes-p05
tema: rm-relojes
nivel: 4
pred: 2027-I
@q
Entre las 4 y las 5, ¿a qué hora las manecillas de un reloj forman un ángulo de $\dfrac{5\pi}{9}$ rad por segunda vez?
@opts
A) 4 h $3\tfrac{7}{11}$ min
B) 4 h $18\tfrac{2}{11}$ min
C) 4 h $36\tfrac{2}{3}$ min
D) 4 h $58\tfrac{2}{11}$ min
E) 4 h 40 min
@ans E
@idea
Primero se pasa el ángulo a grados ($\pi\ \text{rad}=180^\circ$). Luego se usa $\left|30H-\dfrac{11}{2}M\right|=\theta$: el valor absoluto da **dos casos**, el minutero detrás del horario (primera vez) y el minutero delante (segunda vez).
@pista
$\dfrac{5\pi}{9}\ \text{rad}=\dfrac{5\cdot180^\circ}{9}$. A las 4:00 el ángulo es $120^\circ$: ¿crece o decrece al principio?
@trad
Conversión: $\dfrac{5\pi}{9}\ \text{rad}=\dfrac{5\cdot180^\circ}{9}=100^\circ$.

Con $H=4$: $\left|120-\dfrac{11}{2}M\right|=100$.

**Primera vez** (el minutero aún está detrás del horario):

$$120-\frac{11}{2}M=100\;\Rightarrow\;M=\frac{40}{11}=3\tfrac{7}{11}$$

**Segunda vez** (el minutero ya pasó al horario):

$$\frac{11}{2}M-120=100\;\Rightarrow\;\frac{11}{2}M=220\;\Rightarrow\;M=40$$

La segunda vez ocurre a las 4 h 40 min. Comprobación: el horario está en $120^\circ+20^\circ=140^\circ$ y el minutero en $240^\circ$; la diferencia es $100^\circ$.

Las trampas: 4 h $3\tfrac{7}{11}$ min es la **primera** vez; 4 h $36\tfrac{2}{3}$ min sale si se olvida que el horario avanza ($6M-120=100$); 4 h $18\tfrac{2}{11}$ min sale si se omite el $30H$ ($\tfrac{11}{2}M=100$); 4 h $58\tfrac{2}{11}$ min sale si se toma $\pi=360^\circ$ (ángulo de $200^\circ$).

**Respuesta: 4 h 40 min (E).**
@fast
A las 4:00 hay $120^\circ$; el ángulo baja hasta $0^\circ$ (superposición) y luego vuelve a subir. Para la segunda vez, el minutero debe recorrer en exceso $120^\circ+100^\circ=220^\circ$ a razón de $\tfrac{11}{2}$ de grado por minuto: $\dfrac{220}{5{,}5}=40$ min.

@ejercicio
id: rm-relojes-p06
tema: rm-relojes
nivel: 5
pred: 2027-I
@q
A partir de cierto momento de la mañana, el reloj de una oficina de Huancayo empezó a atrasarse de manera uniforme. Cuando eran las 10:20 a. m., el reloj marcaba las 10:12 a. m., y cuando eran las 2:50 p. m. del mismo día, marcaba las 2:33 p. m. ¿Qué ángulo formaban sus manecillas en el instante en que el reloj empezó a atrasarse?
@opts
A) $50^\circ$
B) $60^\circ$
C) $70^\circ$
D) $114^\circ$
E) $170^\circ$
@ans C
@idea
Es un **reloj malogrado**: el atraso crece en forma **proporcional** al tiempo transcurrido desde que empezó a fallar. Con dos observaciones se halla la rapidez del atraso y, con ella, el instante en que empezó; en ese instante el reloj todavía marcaba la hora correcta. Al final se aplica la fórmula del ángulo.
@pista
A las 10:20 el atraso es de 8 min y a las 2:50 p. m. es de 17 min. ¿Cuánto creció el atraso en 4 h 30 min?
@trad
**Atrasos.** A las 10:20 marca 10:12: atraso de 8 min. A las 2:50 p. m. marca 2:33: atraso de 17 min.

Entre las dos observaciones pasaron 4 h 30 min $=270$ min y el atraso creció $17-8=9$ min. Se atrasa 9 min cada 270 min, es decir, **1 minuto por cada 30 minutos** reales.

**Inicio del atraso.** El atraso de 8 min a las 10:20 se acumuló en $8\cdot30=240$ min $=4$ h. Empezó a atrasarse a las $10{:}20-4{:}00=6{:}20$ a. m.

Comprobación con la proporción: si $t$ es el tiempo de falla hasta las 10:20, $\dfrac{8}{t}=\dfrac{17}{t+270}\Rightarrow 17t=8t+2160\Rightarrow t=240$ min.

**Ángulo.** En el instante en que empezó a atrasarse, el reloj marcaba la hora exacta, 6:20:

$$\theta=\left|30(6)-\frac{11}{2}(20)\right|=|180-110|=70^\circ$$

Las trampas: $170^\circ$ es el ángulo de las 10:20; $114^\circ$ sale de restar las 4 h a la hora **marcada** (6:12); $50^\circ$ sale si se calcula un atraso de 1 min por hora (inicio a las 2:20); $60^\circ$ olvida que a las 6:20 el horario ya avanzó $10^\circ$.

**Respuesta: $70^\circ$ (C).**
@fast
Razón del atraso: $\dfrac{9\text{ min}}{270\text{ min}}=\dfrac{1}{30}$. Un atraso de 8 min equivale a $8\cdot30=240$ min de falla: inicio a las 6:20. A esa hora: horario en $180^\circ+10^\circ=190^\circ$, minutero en $120^\circ$; ángulo $70^\circ$.
