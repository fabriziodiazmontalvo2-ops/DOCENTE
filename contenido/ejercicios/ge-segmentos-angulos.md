@ejercicio
id: ge-segmentos-angulos-r01
tema: ge-segmentos-angulos
nivel: 3
@q
Sobre una recta se ubican los puntos consecutivos A, B, C y D, con $AB = 10$, $BC = 6$ y $CD = 16$. Si M es el punto medio de $\overline{AC}$ y N es el punto medio de $\overline{BD}$, ¿cuánto mide $\overline{MN}$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[16,0],"D":[32,0],"M":[8,0],"N":[21,0]},"seg":[["A","D"]],"dots":["A","B","C","D","M","N"],"len":[["A","B","10"],["B","C","6"],["C","D","16"]],"w":420}
@opts
A) 11
B) 13
C) 16
D) 19
E) 21
@ans B
@idea
Tarjeta «Segmentos y punto medio»: la longitud entre dos puntos medios se obtiene con $AM = \dfrac{AC}{2}$ y $BN = \dfrac{BD}{2}$ sobre una misma recta. El dato delator es que M y N son puntos medios de segmentos que se traslapan ($\overline{AC}$ y $\overline{BD}$).
@pista
Ubica A en 0 y escribe la coordenada de cada punto sobre la recta.
@trad
Con A en 0: $B = 10$, $C = 16$, $D = 32$.

M es el punto medio de $\overline{AC}$: $M = \dfrac{0 + 16}{2} = 8$. N es el punto medio de $\overline{BD}$: $N = \dfrac{10 + 32}{2} = 21$.

$MN = 21 - 8 = 13$.

**Respuesta: 13 (B).**
@fast
$MN = \dfrac{AB + CD}{2} = \dfrac{10 + 16}{2} = 13$; el dato $BC = 6$ no interviene (se cancela al restar las coordenadas de M y N). **Respuesta: 13 (B).**

@ejercicio
id: ge-segmentos-angulos-r02
tema: ge-segmentos-angulos
nivel: 5
@q
En la figura, $L_1 \parallel L_2$ y la línea quebrada $P V_1 V_2 Q$ tiene vértices entre las paralelas. Con los ángulos señalados, ¿cuánto mide el ángulo en $V_1$, es decir, $(2x - 10)^\circ$?

@fig {"t":"geo","pts":{"P":[0,6.07],"V1":[3.06,3.5],"V2":[0.46,2],"Q":[3.92,0],"_r1":[7,6.07],"_l1":[-2,6.07],"_r2":[7,0],"_l2":[-2,0]},"seg":[["_l1","_r1"],["_l2","_r2"],["P","V1"],["V1","V2"],["V2","Q"]],"ang":[{"v":"P","a":"V1","b":"_r1","t":"x"},{"v":"V1","a":"P","b":"V2","t":"2x−10°"},{"v":"V2","a":"Q","b":"V1","t":"x+20°"},{"v":"Q","a":"V2","b":"_l2","t":"x−10°"}],"dots":["P","V1","V2","Q"],"txt":[{"at":[6,6.67],"t":"L₁"},{"at":[6,0.6],"t":"L₂"}],"w":340}
@opts
A) 50°
B) 60°
C) 70°
D) 80°
E) 100°
@ans D
@idea
Tarjeta «Propiedad del serrucho»: con varios vértices entre dos paralelas, la suma de los ángulos que abren hacia la izquierda es igual a la suma de los que abren hacia la derecha, contando los ángulos de los extremos. Lo delata la línea quebrada de dos vértices entre $L_1$ y $L_2$.
@pista
Reconoce qué ángulos abren a la derecha ($x$ en P y $x + 20$ en $V_2$) y cuáles a la izquierda.
@trad
Abren hacia la derecha: el ángulo en P, que vale $x$, y el de $V_2$, que vale $x + 20$. Abren hacia la izquierda: el de $V_1$, $2x - 10$, y el de Q, $x - 10$.

Igualamos: $x + (x + 20) = (2x - 10) + (x - 10)$, es decir $2x + 20 = 3x - 20$, de donde $x = 40$.

El ángulo en $V_1$ es $2(40) - 10 = 70^\circ$.

**Respuesta: 70° (C).**
@fast
Despeja $x$ de «derecha = izquierda»: $2x + 20 = 3x - 20 \Rightarrow x = 40$. Comprobación: los cuatro ángulos son $40^\circ$, $70^\circ$, $60^\circ$ y $30^\circ$; derecha $40 + 60 = 100$ e izquierda $70 + 30 = 100$. **Respuesta: 70° (C).**

@ejercicio
id: ge-segmentos-angulos-r03
tema: ge-segmentos-angulos
nivel: 6
@q
Los rayos $\overrightarrow{OA}$, $\overrightarrow{OB}$, $\overrightarrow{OC}$ y $\overrightarrow{OD}$ son consecutivos. $\overrightarrow{OX}$ es bisectriz de $\angle AOC$ y $\overrightarrow{OY}$ es bisectriz de $\angle BOD$. Si $\angle AOD = 150^\circ$ y $\angle XOY = 40^\circ$, ¿cuánto mide $\angle BOC$?

@fig {"t":"geo","pts":{"O":[0,0],"A":[5,0],"B":[3.21,3.83],"C":[-2.5,4.33],"D":[-4.33,2.5],"X":[1.8,3.12],"Y":[-0.63,3.55]},"seg":[["O","A"],["O","B"],["O","C"],["O","D"],["O","X","dash"],["O","Y","dash"]],"ang":[{"v":"O","a":"X","b":"Y","t":"40°"}],"dots":["O"],"txt":[{"at":[0,-1.1],"t":"∠AOD = 150°"}],"w":320}
@opts
A) 50°
B) 60°
C) 70°
D) 80°
E) 90°
@ans C
@idea
Tarjeta «Bisectriz y ángulos opuestos por el vértice»: una bisectriz reparte el ángulo en dos mitades iguales. Con dos bisectrices de ángulos que se solapan ($\angle AOC$ y $\angle BOD$) conviene llamar $a$, $b$, $c$ a los tres ángulos consecutivos y medir todo desde $\overrightarrow{OA}$.
@pista
Llama $a = \angle AOB$, $b = \angle BOC$, $c = \angle COD$ y calcula a qué ángulo desde OA queda cada bisectriz.
@trad
Sean $a = \angle AOB$, $b = \angle BOC$, $c = \angle COD$. Entonces $a + b + c = 150^\circ$.

La bisectriz $\overrightarrow{OX}$ queda a $\dfrac{a + b}{2}$ de $\overrightarrow{OA}$. La bisectriz $\overrightarrow{OY}$ queda a $a + \dfrac{b + c}{2}$ de $\overrightarrow{OA}$.

$\angle XOY = a + \dfrac{b + c}{2} - \dfrac{a + b}{2} = \dfrac{a + c}{2} = 40^\circ$, luego $a + c = 80^\circ$.

Entonces $b = 150^\circ - 80^\circ = 70^\circ$.

**Respuesta: 70° (C).**
@fast
Siempre se cumple $\angle XOY = \dfrac{\angle AOB + \angle COD}{2}$ (los ángulos de los extremos). Así $\angle AOB + \angle COD = 80^\circ$ y el del medio es $150^\circ - 80^\circ = 70^\circ$. **Respuesta: 70° (C).**

@ejercicio
id: ge-segmentos-angulos-r04
tema: ge-segmentos-angulos
nivel: 6
@q
Las rectas $\overleftrightarrow{AB}$ y $\overleftrightarrow{CD}$ se cortan en O (C en el semiplano superior, del lado de B). $\overrightarrow{OM}$ es bisectriz de $\angle AOC$ y $\overrightarrow{ON}$ es bisectriz de $\angle AOD$. Si $\angle NOB$ excede en $50^\circ$ a $\angle MOB$, ¿cuánto mide $\angle COM$?

@fig {"t":"geo","pts":{"O":[0,0],"A":[-5,0],"B":[5,0],"C":[3.83,3.21],"D":[-3.83,-3.21],"M":[-1.23,3.38],"N":[-3.38,-1.23]},"seg":[["A","B"],["C","D"],["O","M","dash"],["O","N","dash"]],"dots":["O"],"w":320}
@opts
A) 20°
B) 35°
C) 40°
D) 55°
E) 70°
@ans E
@idea
Tarjeta «Bisectriz y ángulos opuestos por el vértice»: los ángulos $\angle AOC$ y $\angle AOD$ son adyacentes (suman $180^\circ$ porque C, O, D son colineales), así que sus bisectrices forman $90^\circ$. Además M y N están en lados opuestos de OB.
@pista
Calcula $\angle MON$ y úsalo para obtener $\angle MOB + \angle NOB$.
@trad
Como C, O, D son colineales, $\angle AOC + \angle AOD = 180^\circ$. Sus mitades suman $90^\circ$: $\angle MON = 90^\circ$.

Alrededor de O: $\angle MOB + \angle NOB + \angle MON = 360^\circ$, luego $\angle MOB + \angle NOB = 270^\circ$.

Con $\angle NOB - \angle MOB = 50^\circ$ se obtiene $\angle MOB = \dfrac{270 - 50}{2} = 110^\circ$.

Como A, O, B son colineales, $\angle AOM = 180^\circ - 110^\circ = 70^\circ$, y por ser OM bisectriz, $\angle COM = \angle AOM = 70^\circ$.

**Respuesta: 70° (E).**
@fast
Llama $\theta = \angle BOC$. Entonces $\angle MOB = 90^\circ + \dfrac{\theta}{2}$ y $\angle NOB = 180^\circ - \dfrac{\theta}{2}$; su diferencia es $90^\circ - \theta = 50^\circ$, así $\theta = 40^\circ$ y $\angle AOC = 140^\circ$, cuya mitad es $70^\circ$. **Respuesta: 70° (E).**
