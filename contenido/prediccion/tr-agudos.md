@ejercicio
id: tr-agudos-p01
tema: tr-agudos
nivel: 4
pred: 2027-I
@q
En la figura, AD = BC. Calcula $\tan\theta$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,12],"C":[28,0],"D":[20,0]},"seg":[["A","B"],["B","C"],["A","C"],["B","D"]],"ang":[{"v":"A","a":"C","b":"B","t":"45°"},{"v":"C","a":"B","b":"A","t":"37°"},{"v":"B","a":"D","b":"C","t":"θ"}],"tick":[["A","D",1],["B","C",1]],"w":380}
@opts
A) $\dfrac{6}{17}$
B) $\dfrac{8}{19}$
C) $\dfrac{2}{3}$
D) $\dfrac{17}{6}$
E) $\dfrac{4}{3}$
@ans A
@idea
Los ángulos de $45^\circ$ y $37^\circ$ piden trazar la **altura** desde B: aparecen dos triángulos rectángulos notables y todas las longitudes quedan en función de esa altura. Luego $\theta$ es la **diferencia** de dos ángulos con tangentes conocidas.
@pista
Traza $\overline{BH} \perp \overline{AC}$ y toma $BH = 12$. ¿Cuánto miden $AH$, $HC$ y $BC$?
@trad
Traza la altura $\overline{BH}$ ($H$ en $\overline{AC}$). Como la respuesta es una razón, toma $BH = 12$.

En el triángulo AHB ($45^\circ$): $AH = BH = 12$.

En el triángulo BHC ($37^\circ$ en C): $HC = 16$ y $BC = 20$; además $m\angle HBC = 53^\circ$, así que $\tan\angle HBC = \dfrac{16}{12} = \dfrac43$.

Como $AD = BC = 20$: $HD = AD - AH = 20 - 12 = 8$. En el triángulo BHD: $\tan\angle HBD = \dfrac{8}{12} = \dfrac23$.

El ángulo $\theta$ es $\angle HBC - \angle HBD$:

$$\tan\theta = \frac{\frac43 - \frac23}{1 + \frac43\cdot\frac23} = \frac{\frac23}{\frac{17}{9}} = \frac{6}{17}$$

**Respuesta: $\dfrac{6}{17}$ (A).**
@fast
Con la altura $h$ y las distancias $m = HD$ y $n = HC$ desde su pie, el ángulo entre $\overline{BD}$ y $\overline{BC}$ cumple

$$\tan\theta = \frac{h\,(n - m)}{h^2 + mn} = \frac{12\cdot 8}{144 + 8\cdot 16} = \frac{96}{272} = \frac{6}{17}$$

(es la tangente de la diferencia ya simplificada).

@ejercicio
id: tr-agudos-p02
tema: tr-agudos
nivel: 4
pred: 2027-I
@q
En la figura, AD = 9, BD = 5 y AB = 2(BC). Calcula $E = \sqrt{14}\,(\tan\alpha + \tan\beta)$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5.292,0],"C":[7.937,0],"D":[7.937,4.243]},"seg":[["A","C"],["C","D"],["A","D"],["B","D"]],"ang":[{"v":"A","a":"C","b":"D","t":"β"},{"v":"B","a":"C","b":"D","t":"α"},{"v":"C","a":"D","b":"A","right":true}],"len":[["A","D","9"],["B","D","5"]],"w":360}
@opts
A) 2
B) 4
C) 6
D) 8
E) 10
@ans D
@idea
Los triángulos rectángulos ACD y BCD **comparten el cateto** $CD$. Con la razón entre $AB$ y $BC$ se escriben los catetos horizontales con una sola variable y el **teorema de Pitágoras** en ambos triángulos da un sistema sencillo.
@pista
Si $BC = k$, entonces $AC = 3k$. Plantea Pitágoras en ACD y en BCD y resta.
@trad
Sea $BC = k$; entonces $AB = 2k$ y $AC = 3k$. Llama $h = CD$.

Teorema de Pitágoras en los triángulos ACD y BCD:

$$9k^2 + h^2 = 81,\qquad k^2 + h^2 = 25$$

Restando: $8k^2 = 56$, de donde $k^2 = 7$ y $h^2 = 18$. Así $k = \sqrt7$ y $h = 3\sqrt2$.

Las tangentes (cateto opuesto $CD$ entre el cateto adyacente):

$$\tan\alpha = \frac{h}{k} = \frac{3\sqrt2}{\sqrt7},\qquad \tan\beta = \frac{h}{3k} = \frac{\sqrt2}{\sqrt7}$$

$$E = \sqrt{14}\cdot\frac{4\sqrt2}{\sqrt7} = 4\sqrt{\frac{14\cdot 2}{7}} = 4\cdot 2 = 8$$

**Respuesta: 8 (D).**
@fast
No hace falta hallar $h$ y $k$, solo su razón: $\tan\alpha + \tan\beta = \dfrac{h}{k} + \dfrac{h}{3k} = \dfrac43\cdot\dfrac{h}{k}$. De la resta de Pitágoras, $k^2 = 7$ y $h^2 = 18$, o sea $\dfrac{h^2}{k^2} = \dfrac{18}{7}$:

$$E = \frac43\sqrt{14\cdot\frac{18}{7}} = \frac43\cdot 6 = 8$$

@ejercicio
id: tr-agudos-p03
tema: tr-agudos
nivel: 3
pred: 2027-I
@q
Desde dos puntos P y Q del suelo, alineados con la base de un poste de 10 m de altura y ubicados al mismo lado de él, se observa la parte más alta del poste con ángulos de elevación $\alpha$ y $90^\circ - \alpha$, respectivamente ($\alpha < 45^\circ$). Si PQ = 21 m, ¿a qué distancia de la base del poste se encuentra P?

@fig {"t":"geo","pts":{"F":[0,0],"T":[0,10],"Q":[4,0],"P":[25,0]},"nolab":["F","T"],"seg":[["F","T","bold"],["F","P"],["P","T","dash"],["Q","T","dash"]],"ang":[{"v":"P","a":"T","b":"F","t":"α"},{"v":"Q","a":"T","b":"F","t":"90° − α"},{"v":"F","a":"P","b":"T","right":true}],"len":[["F","T","10 m"],["Q","P","21 m"]],"w":380}
@opts
A) 20 m
B) 25 m
C) 4 m
D) 29 m
E) 16 m
@ans B
@idea
Son dos **ángulos de elevación** al mismo punto, desde el mismo lado. Que sean **complementarios** significa que la tangente de uno es la cotangente del otro: $\tan(90^\circ - \alpha) = \dfrac{1}{\tan\alpha}$.
@pista
Si P está a $x$ metros de la base, Q está a $x - 21$. Escribe $\tan\alpha$ y $\tan(90^\circ - \alpha)$ con esas distancias.
@trad
Sea $x$ la distancia de P a la base del poste; entonces Q está a $x - 21$ metros (Q está más cerca, porque su ángulo de elevación es mayor).

$$\tan\alpha = \frac{10}{x},\qquad \tan(90^\circ - \alpha) = \frac{10}{x - 21}$$

Como $\tan(90^\circ - \alpha) = \cot\alpha = \dfrac{x}{10}$:

$$\frac{10}{x - 21} = \frac{x}{10} \;\Rightarrow\; x(x - 21) = 100 \;\Rightarrow\; x^2 - 21x - 100 = 0 \;\Rightarrow\; (x - 25)(x + 4) = 0$$

Como $x > 0$, $x = 25$. Comprobación: $\tan\alpha = \dfrac{10}{25} < 1$, así que $\alpha < 45^\circ$, y Q queda a $4$ m de la base.

**Respuesta: 25 m (B).**
@fast
Con ángulos de elevación complementarios desde el mismo lado, la altura es **media proporcional** de las dos distancias: $10^2 = d_P\cdot d_Q$. Busca dos números de producto $100$ que se diferencien en $21$: son $25$ y $4$. P es el más lejano: $25$ m.

@ejercicio
id: tr-agudos-p04
tema: tr-agudos
nivel: 4
pred: 2027-I
@q
Un terreno tiene la forma del trapecio rectángulo ABCD de la figura, recto en A y en B. La diagonal BD mide 20 m, $\tan\alpha = \dfrac34$ y $\tan\theta = 2$. ¿Cuál es el área del terreno?

@fig {"t":"geo","pts":{"A":[0,0],"D":[16,0],"C":[10,12],"B":[0,12]},"seg":[["A","D"],["D","C"],["C","B"],["B","A"],["B","D","dash"]],"ang":[{"v":"A","a":"D","b":"B","right":true},{"v":"B","a":"C","b":"A","right":true},{"v":"D","a":"B","b":"A","t":"α","r":26},{"v":"D","a":"C","b":"A","t":"θ","r":52}],"len":[["B","D","20 m"]],"fill":[["A","D","C","B"]],"w":320}
@opts
A) 128 m²
B) 96 m²
C) 192 m²
D) 132 m²
E) 156 m²
@ans E
@idea
La diagonal BD es la **hipotenusa** del triángulo rectángulo BAD; con $\tan\alpha$ salen la altura AB y la base mayor AD. Para la base menor se traza la altura desde C y se usa $\tan\theta$ en el triángulo rectángulo que se forma.
@pista
$\tan\alpha = \dfrac34$ indica un triángulo de lados $3k$, $4k$ y $5k$, con $5k = 20$.
@trad
En el triángulo rectángulo BAD: $\tan\alpha = \dfrac{AB}{AD} = \dfrac34$ y $BD = 20$. Es el triángulo $3k$, $4k$, $5k$ con $5k = 20$: $k = 4$, $AB = 12$ y $AD = 16$.

Traza $\overline{CH} \perp \overline{AD}$. Entonces $CH = AB = 12$ y, en el triángulo CHD:

$$\tan\theta = \frac{CH}{HD} = 2 \;\Rightarrow\; HD = 6$$

La base menor es $BC = AH = AD - HD = 16 - 6 = 10$.

$$\text{Área} = \frac{(BC + AD)\cdot AB}{2} = \frac{(10 + 16)\cdot 12}{2} = 156$$

**Respuesta: 156 m² (E).**
@fast
Área del rectángulo $AD \times AB$ menos la esquina CHD: $16\cdot 12 - \dfrac{6\cdot 12}{2} = 192 - 36 = 156$ m².

@ejercicio
id: tr-agudos-p05
tema: tr-agudos
nivel: 5
pred: 2027-I
@q
Dos circunferencias de radios 4 cm y 9 cm son tangentes exteriores, y cada una es tangente a los dos lados del ángulo de vértice O que mide $2\theta$. Calcula $\tan\theta$.

@fig {"t":"geo","pts":{"O":[0,0],"U":[31.385,13.077],"V":[31.385,-13.077],"O1":[10.4,0],"O2":[23.4,0],"T1":[8.862,3.692],"T2":[19.938,8.308]},"lab":{"O1":"O₁","O2":"O₂"},"nolab":["U","V","T1","T2"],"seg":[["O","U"],["O","V"],["O1","T1","dash"],["O2","T2","dash"]],"circ":[{"c":"O1","r":4},{"c":"O2","r":9}],"ang":[{"v":"O","a":"V","b":"U","t":"2θ"}],"len":[["O1","T1","4"],["O2","T2","9"]],"dots":["O1","O2"],"w":380}
@opts
A) $\dfrac49$
B) $\dfrac{5}{13}$
C) $\dfrac{5}{12}$
D) $\dfrac{120}{119}$
E) $\dfrac{12}{5}$
@ans C
@idea
Una circunferencia tangente a los dos lados de un ángulo tiene su centro en la **bisectriz**, y el radio al punto de tangencia es **perpendicular** al lado. Así se forman triángulos rectángulos con el ángulo $\theta$ en O, y la distancia entre centros de circunferencias tangentes exteriores es la **suma de radios**.
@pista
En los triángulos rectángulos con hipotenusas $OO_1$ y $OO_2$, $\operatorname{sen}\theta = \dfrac{4}{OO_1} = \dfrac{9}{OO_2}$. ¿Cuánto vale $OO_2 - OO_1$?
@trad
Los centros $O_1$ y $O_2$ están en la bisectriz del ángulo, y $O_1T_1 = 4$, $O_2T_2 = 9$ son perpendiculares al lado. En los triángulos rectángulos $OT_1O_1$ y $OT_2O_2$:

$$OO_1 = \frac{4}{\operatorname{sen}\theta},\qquad OO_2 = \frac{9}{\operatorname{sen}\theta}$$

Las circunferencias son tangentes exteriores: $O_1O_2 = 4 + 9 = 13$, y $O_1O_2 = OO_2 - OO_1$:

$$\frac{9}{\operatorname{sen}\theta} - \frac{4}{\operatorname{sen}\theta} = 13 \;\Rightarrow\; \operatorname{sen}\theta = \frac{5}{13}$$

Con hipotenusa 13 y cateto opuesto 5, el cateto adyacente es $\sqrt{169 - 25} = 12$:

$$\tan\theta = \frac{5}{12}$$

**Respuesta: $\dfrac{5}{12}$ (C).**
@fast
Traza por $O_1$ la paralela al lado hasta cortar $\overline{O_2T_2}$ en M. Se forma el triángulo rectángulo $O_1MO_2$ con ángulo $\theta$ en $O_1$, hipotenusa $O_1O_2 = 13$ y cateto $O_2M = 9 - 4 = 5$:

@fig {"t":"geo","pts":{"O":[0,0],"U":[31.385,13.077],"O1":[10.4,0],"O2":[23.4,0],"T1":[8.862,3.692],"T2":[19.938,8.308],"M":[21.477,4.615]},"lab":{"O1":"O₁","O2":"O₂"},"nolab":["U","T1","T2"],"seg":[["O","U"],["O","O2","dash"],["O1","T1"],["O2","T2"],["O1","M","accent"]],"circ":[{"c":"O1","r":4,"dash":true},{"c":"O2","r":9,"dash":true}],"ang":[{"v":"O1","a":"O2","b":"M","t":"θ"},{"v":"M","a":"O1","b":"O2","right":true}],"len":[["O1","O2","13"],["O2","M","5"]],"w":380}

Es el triángulo $5$-$12$-$13$: $\tan\theta = \dfrac{5}{12}$.

@ejercicio
id: tr-agudos-p06
tema: tr-agudos
nivel: 4
pred: 2027-I
@q
En el cuadrado ABCD de la figura, M es el punto medio de $\overline{BC}$ y DN = 2(NC). Calcula $\tan\theta$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[6,6],"D":[0,6],"M":[6,3],"N":[4,6]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","M"],["A","N"]],"ang":[{"v":"A","a":"M","b":"N","t":"θ"}],"tick":[["B","M",1],["M","C",1]],"len":[["D","N","2a"],["N","C","a"]],"w":280}
@opts
A) $\dfrac12$
B) $1$
C) $\dfrac34$
D) $\dfrac47$
E) $\dfrac74$
@ans D
@idea
$\theta$ es la **diferencia** de dos ángulos que se miden desde el lado AB: $\angle BAN$ y $\angle BAM$. Cada uno está en un triángulo rectángulo con catetos conocidos, y se usa la tangente de una diferencia.
@pista
Toma el lado igual a $6$. Calcula $\tan\angle BAM$ en el triángulo ABM y $\tan\angle DAN$ en el triángulo ADN.
@trad
Toma el lado del cuadrado igual a $6$: $BM = MC = 3$, $DN = 4$ y $NC = 2$.

En el triángulo rectángulo ABM: $\tan\angle BAM = \dfrac{BM}{AB} = \dfrac36 = \dfrac12$.

En el triángulo rectángulo ADN: $\tan\angle DAN = \dfrac{DN}{AD} = \dfrac46 = \dfrac23$. Como $\angle BAN = 90^\circ - \angle DAN$, resulta $\tan\angle BAN = \dfrac32$.

$\theta = \angle BAN - \angle BAM$:

$$\tan\theta = \frac{\frac32 - \frac12}{1 + \frac32\cdot\frac12} = \frac{1}{\frac74} = \frac47$$

**Respuesta: $\dfrac47$ (D).**
@fast
Con A en el origen, $M(6;\,3)$ y $N(4;\,6)$. El ángulo entre dos segmentos que salen del origen cumple

$$\tan\theta = \frac{x_My_N - y_Mx_N}{x_Mx_N + y_My_N} = \frac{36 - 12}{24 + 18} = \frac{24}{42} = \frac47$$
