@ejercicio
id: ge-triangulos-p01
tema: ge-triangulos
nivel: 4
pred: 2027-I
@q
En el rectángulo ABCD, AB = 9 y BC = 12. Si E es un punto de $\overline{CD}$ tal que $m\angle CAE = m\angle EAD$, calcula CE.

@fig {"t":"geo","pts":{"A":[0,0],"B":[0,9],"C":[12,9],"D":[12,0],"E":[12,4]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C"],["A","E"]],"ang":[{"v":"A","a":"E","b":"C","t":"θ","r":50},{"v":"A","a":"D","b":"E","t":"θ","r":50},{"v":"D","a":"C","b":"A","right":true}],"len":[["A","B","9"],["B","C","12"]],"w":340}
@opts
A) 5
B) 4
C) 6
D) 4,5
E) 3
@ans A
@idea
Los dos ángulos $\theta$ en $A$ dicen que $\overline{AE}$ es **bisectriz** del ángulo CAD en el triángulo rectángulo ACD. El **teorema de la bisectriz** reparte el lado $\overline{CD}$ en la razón de los lados $AC$ y $AD$, y la diagonal sale de un triángulo $9$-$12$-$15$.
@pista
Calcula primero la diagonal $AC$ con el teorema de Pitágoras.
@trad
En el rectángulo, $AD = BC = 12$ y $CD = AB = 9$. La diagonal es:

$$AC = \sqrt{9^2 + 12^2} = \sqrt{225} = 15$$

En el triángulo ACD, $\overline{AE}$ es bisectriz del ángulo A. Por el teorema de la bisectriz:

$$\frac{CE}{ED} = \frac{AC}{AD} = \frac{15}{12} = \frac{5}{4}$$

Entonces $CE = 5k$ y $ED = 4k$, con $5k + 4k = CD = 9$, de donde $k = 1$.

$$CE = 5$$

**Respuesta: 5 (A).**
@fast
El triángulo ACD es el notable de $37^\circ$ y $53^\circ$ (lados $9$, $12$, $15$), así que $m\angle CAD = 37^\circ$ y $\theta = 18{,}5^\circ$. En el notable de $\dfrac{37^\circ}{2}$ los catetos están en razón $1 : 3$, luego $DE = \dfrac{AD}{3} = 4$ y $CE = 9 - 4 = 5$.

@ejercicio
id: ge-triangulos-p02
tema: ge-triangulos
nivel: 4
pred: 2027-I
@q
En la figura, BE = ED = DC = CA. Calcula $\theta$.

@fig {"t":"geo","pts":{"A":[3.078,0],"B":[0,0],"C":[2.49,0.809],"D":[1.902,0],"E":[0.951,0.309]},"seg":[["B","A"],["B","C"],["C","A"],["E","D"],["D","C"]],"tick":[["B","E",1],["E","D",1],["D","C",1],["C","A",1]],"ang":[{"v":"B","a":"A","b":"C","t":"θ"},{"v":"C","a":"A","b":"B","t":"6θ","r":15}],"w":360}
@opts
A) 15°
B) 20°
C) 18°
D) 12°
E) 22,5°
@ans C
@idea
Es una **cadena de triángulos isósceles**: cada segmento igual al anterior forma un triángulo isósceles, y con el **ángulo exterior** (suma de los dos interiores no adyacentes) los ángulos crecen $\theta$, $2\theta$, $3\theta$. Al final se cierra con la suma de ángulos del triángulo ABC.
@pista
En el triángulo BED, como $EB = ED$, el ángulo en $D$ también mide $\theta$. ¿Cuánto mide el ángulo exterior en $E$?
@trad
Triángulo BED ($EB = ED$): $m\angle EDB = m\angle EBD = \theta$. El ángulo exterior en $E$ es $m\angle DEC = \theta + \theta = 2\theta$.

Triángulo EDC ($DE = DC$): los ángulos de la base son iguales, $m\angle DCE = m\angle DEC = 2\theta$.

Triángulo BDC: el ángulo exterior en $D$ es $m\angle CDA = m\angle DBC + m\angle DCB = \theta + 2\theta = 3\theta$.

Triángulo DCA ($CD = CA$): $m\angle CAD = m\angle CDA = 3\theta$.

En el triángulo ABC los ángulos son $\theta$ en $B$, $3\theta$ en $A$ y $6\theta$ en $C$:

$$\theta + 3\theta + 6\theta = 180^\circ \;\Rightarrow\; 10\theta = 180^\circ \;\Rightarrow\; \theta = 18^\circ$$

**Respuesta: 18° (C).**
@fast
En una cadena de isósceles que parte del vértice de $\theta$, los ángulos de las bases valen $\theta$, $2\theta$, $3\theta$, … El último triángulo deja $3\theta$ en $A$; con $\theta$ en $B$ y $6\theta$ en $C$: $10\theta = 180^\circ$, $\theta = 18^\circ$.

@ejercicio
id: ge-triangulos-p03
tema: ge-triangulos
nivel: 3
pred: 2027-I
@q
En la figura, calcula $a - b$.

@fig {"t":"geo","pts":{"A":[3.554,4.236],"B":[0,0],"C":[6,0],"D":[2.204,2.626],"E":[5.462,0.932],"F":[7.254,0]},"seg":[["A","B"],["A","C"],["B","F"],["D","F"]],"ang":[{"v":"A","a":"B","b":"C","t":"70°"},{"v":"C","a":"A","b":"B","t":"60°"},{"v":"D","a":"E","b":"A","t":"a"},{"v":"F","a":"E","b":"C","t":"b"}],"w":380}
@opts
A) 60°
B) 70°
C) 40°
D) 30°
E) 50°
@ans E
@idea
El ángulo $a$ es un **ángulo exterior** del triángulo DBF (en el vértice $D$), así que vale la suma de los dos ángulos interiores no adyacentes: el de $B$ y el de $F$, que es $b$. Solo falta el ángulo $B$, que sale de la suma de ángulos del triángulo ABC.
@pista
¿Cuánto mide el ángulo ABC? Luego mira el triángulo que tiene vértices D, B y F.
@trad
En el triángulo ABC:

$$m\angle ABC = 180^\circ - 70^\circ - 60^\circ = 50^\circ$$

En el triángulo DBF, el lado $\overline{DB}$ se prolonga hasta $A$, así que $a = m\angle ADF$ es el ángulo exterior en $D$. Sus interiores no adyacentes son $m\angle DBF = 50^\circ$ y $m\angle DFB = b$:

$$a = 50^\circ + b \;\Rightarrow\; a - b = 50^\circ$$

**Respuesta: 50° (E).**

@ejercicio
id: ge-triangulos-p04
tema: ge-triangulos
nivel: 4
pred: 2027-I
@q
En la figura, P es un punto interior del triángulo ABC. Calcula $x$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[4,4.767],"P":[2.611,0.95]},"seg":[["A","B"],["B","C"],["C","A"],["A","P"],["B","P"],["C","P"]],"ang":[{"v":"B","a":"P","b":"A","t":"10°"},{"v":"B","a":"C","b":"P","t":"40°"},{"v":"C","a":"A","b":"P","t":"20°"},{"v":"P","a":"B","b":"C","t":"80°"},{"v":"P","a":"A","b":"B","t":"x"}],"w":420}
@opts
A) 140°
B) 150°
C) 130°
D) 160°
E) 145°
@ans B
@idea
Con los datos se completan los ángulos del triángulo ABC, pero el ángulo en $A$ queda repartido de forma desconocida. Las tres cevianas $AP$, $BP$ y $CP$ concurren en $P$: el **teorema de Ceva trigonométrico** determina ese reparto.
@pista
En el triángulo PBC conoces dos ángulos. ¿Cuánto mide $m\angle PCB$?
@trad
En el triángulo PBC: $m\angle PCB = 180^\circ - 40^\circ - 80^\circ = 60^\circ$.

Ángulos del triángulo ABC: $m\angle B = 10^\circ + 40^\circ = 50^\circ$, $m\angle C = 20^\circ + 60^\circ = 80^\circ$ y $m\angle A = 180^\circ - 50^\circ - 80^\circ = 50^\circ$.

Sea $m\angle BAP = \alpha$, de modo que $m\angle PAC = 50^\circ - \alpha$. Ceva trigonométrico:

$$\frac{\operatorname{sen}\alpha}{\operatorname{sen}(50^\circ - \alpha)} \cdot \frac{\operatorname{sen}20^\circ}{\operatorname{sen}60^\circ} \cdot \frac{\operatorname{sen}40^\circ}{\operatorname{sen}10^\circ} = 1$$

Prueba $\alpha = 20^\circ$:

$$\frac{\operatorname{sen}20^\circ}{\operatorname{sen}30^\circ} \cdot \frac{\operatorname{sen}20^\circ}{\operatorname{sen}60^\circ} \cdot \frac{\operatorname{sen}40^\circ}{\operatorname{sen}10^\circ} = \frac{0{,}342}{0{,}5} \cdot \frac{0{,}342}{0{,}866} \cdot \frac{0{,}643}{0{,}174} \approx 0{,}684 \cdot 0{,}395 \cdot 3{,}70 \approx 1$$

La igualdad se cumple. Además, el cociente $\dfrac{\operatorname{sen}\alpha}{\operatorname{sen}(50^\circ - \alpha)}$ crece con $\alpha$, así que $\alpha = 20^\circ$ es el único valor.

En el triángulo APB: $m\angle PAB = 20^\circ$ y $m\angle PBA = 10^\circ$, entonces

$$x = 180^\circ - 20^\circ - 10^\circ = 150^\circ$$

**Respuesta: 150° (B).**

@ejercicio
id: ge-triangulos-p05
tema: ge-triangulos
nivel: 5
pred: 2027-I
@q
En la figura, AB = BC y BD = AC (el punto D está en la prolongación de $\overline{BA}$). Calcula $x$.

@fig {"t":"geo","pts":{"A":[-0.766,-0.643],"B":[0,0],"C":[0.766,-0.643],"D":[-1.174,-0.985]},"seg":[["B","D"],["B","C"],["A","C"],["D","C"]],"tick":[["B","A",1],["B","C",1]],"ang":[{"v":"B","a":"A","b":"C","t":"100°"},{"v":"D","a":"C","b":"B","t":"x"}],"w":320}
@opts
A) 20°
B) 25°
C) 35°
D) 30°
E) 40°
@ans D
@idea
Hay dos igualdades de lados ($AB = BC$ y $BD = AC$) y un ángulo de $100^\circ$: se **construye un triángulo equilátero** sobre $\overline{AC}$ para llevar el dato $BD = AC$ a un triángulo **congruente** (caso LAL) donde el ángulo pedido se puede calcular.
@pista
En el triángulo isósceles ABC los ángulos de la base miden $40^\circ$. Si construyes el equilátero ACE hacia afuera, ¿cuánto mide $m\angle BCE$?
@trad
En el triángulo ABC ($AB = BC$): $m\angle BAC = m\angle BCA = \dfrac{180^\circ - 100^\circ}{2} = 40^\circ$.

Construye el triángulo equilátero ACE, con $E$ al otro lado de $\overline{AC}$ respecto de $B$. Entonces $CE = AC = BD$ y

$$m\angle BCE = m\angle BCA + m\angle ACE = 40^\circ + 60^\circ = 100^\circ = m\angle DBC$$

Compara los triángulos DBC y ECB: $BD = CE$, $\overline{BC}$ es común y $m\angle DBC = m\angle ECB = 100^\circ$. Son congruentes (LAL), luego $x = m\angle BDC = m\angle CEB$.

Como $BA = BC$ y $EA = EC$, los puntos $B$ y $E$ están en la mediatriz de $\overline{AC}$: $\overline{BE}$ es bisectriz del ángulo ABC y $m\angle CBE = 50^\circ$.

En el triángulo BCE:

$$m\angle CEB = 180^\circ - 100^\circ - 50^\circ = 30^\circ$$

**Respuesta: 30° (D).**

@ejercicio
id: ge-triangulos-p06
tema: ge-triangulos
nivel: 4
pred: 2027-I
@q
En el triángulo ABC, $\overline{AD}$ es bisectriz interior (D en $\overline{BC}$) y se cumple que $AB = AC + CD$. Si $m\angle ABC = 35^\circ$, calcula $m\angle BAC$.

@fig {"t":"geo","pts":{"A":[6.375,4.464],"B":[0,0],"C":[8,0],"D":[4.968,0]},"seg":[["A","B"],["B","C"],["C","A"],["A","D"]],"ang":[{"v":"A","a":"B","b":"D","t":"α"},{"v":"A","a":"D","b":"C","t":"α"},{"v":"B","a":"D","b":"A","t":"35°"}],"w":340}
@opts
A) 75°
B) 70°
C) 80°
D) 72,5°
E) 65°
@ans A
@idea
Una igualdad del tipo «un lado es la **suma** de otros dos» se aprovecha **trasladando** segmentos: sobre $\overline{AB}$ se marca $AE = AC$, así el resto $EB$ es igual a $CD$. La bisectriz da triángulos **congruentes** y aparece un triángulo isósceles.
@pista
Ubica E en $\overline{AB}$ con $AE = AC$. ¿Qué puedes decir de los triángulos AED y ACD?
@trad
Ubica $E$ en $\overline{AB}$ con $AE = AC$. Como $AB = AC + CD$, queda $EB = AB - AE = CD$.

Triángulos AED y ACD: $AE = AC$, $m\angle EAD = m\angle CAD$ (bisectriz) y $\overline{AD}$ es común. Son congruentes (LAL), así que $ED = CD$ y $m\angle AED = m\angle ACD$.

Entonces $ED = CD = EB$: el triángulo EBD es isósceles y $m\angle EDB = m\angle EBD = 35^\circ$.

El ángulo $m\angle AED$ es exterior del triángulo EBD:

$$m\angle AED = 35^\circ + 35^\circ = 70^\circ \;\Rightarrow\; m\angle ACB = 70^\circ$$

En el triángulo ABC:

$$m\angle BAC = 180^\circ - 35^\circ - 70^\circ = 75^\circ$$

**Respuesta: 75° (A).**
@fast
Propiedad: si la bisectriz $AD$ cumple $AB = AC + CD$, entonces $m\angle C = 2\,m\angle B$. Aquí $m\angle C = 70^\circ$ y $m\angle A = 180^\circ - 35^\circ - 70^\circ = 75^\circ$.
