@ejercicio
id: ge-semejanza-r01
tema: ge-semejanza
nivel: 3
@q
En el trapecio ABCD, con $BC \parallel AD$, se tiene $BC = 6$ y $AD = 15$. Las diagonales se cortan en O y $AC = 14$. ¿Cuánto mide $\overline{AO}$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[5.2,8.4],"C":[11.2,8.4],"D":[15,0],"O":[8,6]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"len":[["B","C","6"],["A","D","15"],["A","C","14"]],"dots":["O"],"w":380}
@opts
A) 6
B) 8
C) 9
D) 10
E) 12
@ans D
@idea
Tarjeta «Semejanza de triángulos»: como $BC \parallel AD$, los triángulos BOC y DOA son semejantes (ángulos alternos internos iguales y ángulos opuestos por el vértice en O). Lo delatan las bases paralelas y las diagonales que se cruzan.
@pista
Escribe la razón $\dfrac{AO}{OC}$ con las bases y reparte $AC = 14$ en esa razón.
@trad
Los triángulos BOC y DOA son semejantes, con lados homólogos $BC$ y $DA$ y $OC$ y $OA$:

$$\dfrac{AO}{OC} = \dfrac{AD}{BC} = \dfrac{15}{6} = \dfrac{5}{2}.$$

Entonces $AO = 5k$ y $OC = 2k$, con $7k = AC = 14$, o sea $k = 2$.

$AO = 10$.

**Respuesta: 10 (D).**
@fast
Las diagonales de un trapecio se dividen en la razón de las bases: $15 : 6 = 5 : 2$. Entonces $AO = \dfrac{5}{7}\cdot 14 = 10$ y $OC = 4$. **Respuesta: 10 (D).**

@ejercicio
id: ge-semejanza-r02
tema: ge-semejanza
nivel: 5
@q
ABCD es un paralelogramo de $80\ \text{m}^2$ de área. M es un punto de $\overline{BC}$ con $BM = 2$ y $MC = 6$. La recta $AM$ corta a la diagonal $\overline{BD}$ en P. ¿Cuál es el área del triángulo BPM, en m²?

@fig {"t":"geo","pts":{"A":[0,0],"B":[2,10],"C":[10,10],"D":[8,0],"M":[4,10],"P":[3.2,8]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","M","dash"],["B","D","dash"]],"shade":[["B","P","M"]],"len":[["B","M","2"],["M","C","6"]],"dots":["P"],"w":380}
@opts
A) 1
B) 2
C) 3
D) 4
E) 8
@ans B
@idea
Tarjeta «Razón de semejanza: lados, perímetros y áreas»: las áreas de triángulos semejantes están en la razón del cuadrado de la razón de lados. Aquí BM $\parallel$ AD, luego los triángulos BPM y DPA son semejantes con razón $\dfrac{BM}{DA} = \dfrac{2}{8}$.
@pista
Halla el área del triángulo DPA a partir del área del triángulo ABD y de la razón $BP : PD$.
@trad
$BC = AD = 8$. Los triángulos BPM y DPA son semejantes con razón $\dfrac{BM}{DA} = \dfrac{2}{8} = \dfrac{1}{4}$, así que $\dfrac{BP}{PD} = \dfrac{1}{4}$.

La diagonal $\overline{BD}$ divide al paralelogramo en dos triángulos de $40\ \text{m}^2$. El triángulo ABD queda dividido por $\overline{AP}$ en los triángulos ABP y ADP, con la misma altura desde A, así que sus áreas están en la razón de sus bases $BP : PD = 1 : 4$. Por tanto el área de ADP es $\dfrac{4}{5}\cdot 40 = 32$.

Las áreas de BPM y DPA están en la razón $\left(\dfrac{1}{4}\right)^2 = \dfrac{1}{16}$:

$$\text{Área}(BPM) = \dfrac{32}{16} = 2.$$

**Respuesta: 2 (B).**
@fast
Con coordenadas: $A(0; 0)$, $D(8; 0)$, $B(2; 10)$, $M(4; 10)$. Como $BP : PD = 1 : 4$, $P = B + \tfrac{1}{5}(D - B) = (3{,}2; 8)$. El triángulo BPM tiene base $BM = 2$ y altura $10 - 8 = 2$, así que su área es $\dfrac{2 \cdot 2}{2} = 2$. **Respuesta: 2 (B).**

@ejercicio
id: ge-semejanza-r03
tema: ge-semejanza
nivel: 6
@q
En el triángulo ABC, recto en B, se tiene $AB = 15$ y $BC = 20$. La bisectriz del ángulo A corta a $\overline{BC}$ en D y a la altura $\overline{BH}$ en E. ¿Cuánto mide $\overline{DE}$?

@fig {"t":"geo","pts":{"A":[0,15],"B":[0,0],"C":[20,0],"D":[7.5,0],"H":[7.2,9.6],"E":[4.5,6]},"seg":[["A","B"],["B","C"],["C","A"],["A","D","dash"],["B","H","dash"]],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"H","a":"A","b":"B","right":true}],"len":[["A","B","15"],["B","C","20"]],"dots":["E"],"w":380}
@opts
A) $3\sqrt{2}$
B) 5
C) $4\sqrt{2}$
D) 6
E) $3\sqrt{5}$
@ans E
@idea
Tres tarjetas: «Relaciones métricas en el triángulo rectángulo» (hipotenusa $AC = 25$, altura $BH = \dfrac{15 \cdot 20}{25}$ y $BE$ en el triángulo ABH), «Teorema de la bisectriz» ($\dfrac{BD}{DC} = \dfrac{AB}{AC}$) y Pitágoras. Lo delata que una misma bisectriz atraviesa dos triángulos rectángulos: ABC y ABH.
@pista
Calcula $BD$ con el teorema de la bisectriz en ABC, y fíjate en que el triángulo BDE es isósceles.
@trad
$AC = \sqrt{15^2 + 20^2} = 25$, $BH = \dfrac{15 \cdot 20}{25} = 12$ y $AH = \dfrac{15^2}{25} = 9$.

Bisectriz AD en el triángulo ABC: $\dfrac{BD}{DC} = \dfrac{AB}{AC} = \dfrac{15}{25} = \dfrac{3}{5}$, así $BD = \dfrac{3}{8}\cdot 20 = 7{,}5$.

Bisectriz AE en el triángulo ABH: $\dfrac{BE}{EH} = \dfrac{AB}{AH} = \dfrac{15}{9} = \dfrac{5}{3}$, así $BE = \dfrac{5}{8}\cdot 12 = 7{,}5$. Es decir, $BD = BE$ y el triángulo BDE es isósceles.

Pon B en el origen, C sobre el eje X y A sobre el eje Y. Entonces $D(7{,}5; 0)$. El punto H divide a $\overline{AC}$ con $AH = 9$ y $AC = 25$: $H = (0; 15) + \dfrac{9}{25}(20; -15) = (7{,}2; 9{,}6)$. E está en la dirección de $\overrightarrow{BH}$, es decir $(0{,}6; 0{,}8)$, a $7{,}5$ de B: $E(4{,}5; 6)$.

$DE = \sqrt{(7{,}5 - 4{,}5)^2 + 6^2} = \sqrt{9 + 36} = 3\sqrt{5}$.

**Respuesta: $3\sqrt{5}$ (E).**
@fast
Como $BD = BE = 7{,}5$ y $\angle DBE = \angle A$ con $\cos A = 0{,}6$, se tiene $DE = 2 \cdot 7{,}5 \cdot \text{sen}\dfrac{A}{2}$, y $\text{sen}\dfrac{A}{2} = \sqrt{\dfrac{1 - 0{,}6}{2}} = \sqrt{0{,}2}$. Entonces $DE = 15\sqrt{0{,}2} = 3\sqrt{5}$. Comprobación por coordenadas: $D(7{,}5; 0)$ y $E(4{,}5; 6)$. **Respuesta: $3\sqrt{5}$ (E).**

@ejercicio
id: ge-semejanza-r04
tema: ge-semejanza
nivel: 6
@q
Dos postes verticales de 12 m y 20 m de altura están separados 16 m. Un cable une la parte alta de cada poste con el pie del otro y los dos cables se cruzan en P. ¿Cuál es el área, en m², del triángulo formado por P y los pies de los dos postes?

@fig {"t":"geo","pts":{"A":[0,0],"B":[16,0],"C":[0,12],"D":[16,20],"P":[6,7.5]},"seg":[["A","C"],["B","D"],["A","B"],["C","B","dash"],["D","A","dash"]],"ang":[{"v":"A","a":"B","b":"C","right":true},{"v":"B","a":"D","b":"A","right":true}],"len":[["A","C","12"],["B","D","20"],["A","B","16"]],"dots":["P"],"w":340}
@opts
A) 48
B) 54
C) 60
D) 64
E) 72
@ans C
@idea
Tarjeta «Sombras y alturas» (alturas con triángulos semejantes) y «Semejanza de triángulos»: los triángulos que forma cada cable con el suelo y la vertical por P son semejantes entre sí. Lo delata el cruce de dos cables entre dos verticales paralelas: la altura de P no depende de la distancia entre los postes.
@pista
Llama $h$ a la altura de P y usa dos pares de triángulos semejantes que comparten la vertical por P.
@trad
Sea $h$ la altura de P y sea $x$ la distancia horizontal de P al poste de 12 m. El pie de la vertical desde P divide el suelo en $x$ y $16 - x$.

En el cable que sube al poste de 12 m (sale del pie del poste de 20 m): $\dfrac{h}{12} = \dfrac{16 - x}{16}$. En el otro cable: $\dfrac{h}{20} = \dfrac{x}{16}$.

Sumando: $\dfrac{h}{12} + \dfrac{h}{20} = \dfrac{16 - x + x}{16} = 1$, luego $h\cdot\dfrac{8}{60} = 1$ y $h = 7{,}5$.

Área $= \dfrac{16 \cdot 7{,}5}{2} = 60\ \text{m}^2$.

**Respuesta: 60 (C).**
@fast
Para dos verticales $a$ y $b$ con cables cruzados, $\dfrac{1}{h} = \dfrac{1}{a} + \dfrac{1}{b}$: $\dfrac{1}{12} + \dfrac{1}{20} = \dfrac{8}{60}$, de donde $h = 7{,}5$ (la separación de 16 m no afecta a $h$). Área $= \dfrac{16 \cdot 7{,}5}{2} = 60$. Comprobación por coordenadas: $P(6; 7{,}5)$. **Respuesta: 60 (C).**
