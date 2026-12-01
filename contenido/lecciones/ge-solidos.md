@leccion ge-solidos
titulo: Sólidos: prisma, cilindro, pirámide, cono y esfera
resumen: Aprenderás a calcular diagonales, áreas y volúmenes de los sólidos más comunes y a resolver problemas de llenado y de equivalencia de volúmenes. En la UNCP aparece casi todos los años.
prerrequisitos: ge-areas, ge-triangulos

@examen
Cada año la UNCP trae una o dos preguntas de sólidos. Los modelos que más se repiten son:

- **Volumen directo** de un prisma, cilindro, pirámide o cono con datos numéricos o con expresiones en $x$ (por ejemplo, las dimensiones son $x$, $x+1$ y $x+2$).
- **Pirámide regular** con arista básica y apotema (o altura): hay que hallar la otra medida con Pitágoras y luego el volumen o el área lateral.
- **Área lateral para pintar** o forrar (galones de pintura, metros de tela) y **litros** de un tanque o piscina.
- **Verdadero o falso** sobre caras, aristas y vértices de un poliedro.
- **Sólidos compuestos** o **equivalencia**: se funde un sólido y se moldea otro, o se sumerge un cuerpo y sube el nivel del agua.

Dibuja siempre el **triángulo rectángulo escondido** en el sólido: casi todo se resuelve con Pitágoras.

@teoria Prisma, paralelepípedo y cubo
Un **prisma** tiene dos bases iguales y paralelas, y caras laterales que son paralelogramos. Se llama recto si las aristas laterales son perpendiculares a las bases.

Para cualquier prisma recto:

$$V = A_{\text{base}} \cdot h \qquad\qquad A_{\text{lateral}} = P_{\text{base}} \cdot h \qquad\qquad A_{\text{total}} = A_{\text{lateral}} + 2A_{\text{base}}$$

**Paralelepípedo rectangular** (caja) de dimensiones $a$, $b$ y $c$:

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[7.8,1.2],"D":[1.8,1.2],"E":[0,3],"F":[6,3],"G":[7.8,4.2],"H":[1.8,4.2]},"seg":[["A","B"],["B","C"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["A","D","dash"],["D","C","dash"],["D","H","dash"],["A","G","accent"]],"k3":1,"len":[["A","B","a"],["B","C","b"],["B","F","c"]],"txt":[{"at":[3,-1.3],"t":"D = √(a² + b² + c²)"}],"w":340}

$$V = abc \qquad A_T = 2(ab + bc + ca) \qquad D = \sqrt{a^2 + b^2 + c^2}$$

> **Ejemplo:** una caja de $2 \times 3 \times 6$ tiene $V = 36$, $A_T = 2(6 + 18 + 12) = 72$ y diagonal $D = \sqrt{4 + 9 + 36} = 7$.

**Cubo** de arista $a$:

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[5.8,1.2],"D":[1.8,1.2],"E":[0,4],"F":[4,4],"G":[5.8,5.2],"H":[1.8,5.2]},"seg":[["A","B"],["B","C"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["A","D","dash"],["D","C","dash"],["D","H","dash"],["D","F","accent"]],"k3":1,"len":[["A","B","a"]],"txt":[{"at":[3,-1.3],"t":"d = a√3"}],"w":260}

$$V = a^3 \qquad A_T = 6a^2 \qquad d = a\sqrt{3}$$

> **Ejemplo:** $a = 4$: $V = 64$, $A_T = 96$, $d = 4\sqrt{3}$.

**Prisma hexagonal regular** de arista básica $a$ y altura $h$: la base es un hexágono formado por 6 triángulos equiláteros, entonces $A_{\text{base}} = \dfrac{3\sqrt{3}}{2}\,a^2$.

@fig {"t":"geo","pts":{"_b0":[3,0],"_t0":[3,5],"_b1":[1.5,0.91],"_t1":[1.5,5.91],"_b2":[-1.5,0.91],"_t2":[-1.5,5.91],"_b3":[-3,0],"_t3":[-3,5],"_b4":[-1.5,-0.91],"_t4":[-1.5,4.09],"_b5":[1.5,-0.91],"_t5":[1.5,4.09],"_O":[0,0],"_O2":[0,5]},"seg":[["_t0","_t1"],["_b0","_b1","dash"],["_b0","_t0"],["_t1","_t2"],["_b1","_b2","dash"],["_b1","_t1","dash"],["_t2","_t3"],["_b2","_b3","dash"],["_b2","_t2","dash"],["_t3","_t4"],["_b3","_b4"],["_b3","_t3"],["_t4","_t5"],["_b4","_b5"],["_b4","_t4"],["_t5","_t0"],["_b5","_b0"],["_b5","_t5"],["_O","_O2","dash"]],"k3":1,"len":[["_O","_O2","h"]],"dots":["_O","_O2"],"txt":[{"at":[0,-1.7],"t":"V = (3√3/2)·a²·h"}],"w":300}

> **Ejemplo:** $a = 2$ y $h = 5$: $A_{\text{base}} = \dfrac{3\sqrt{3}}{2}\cdot 4 = 6\sqrt{3}$ y $V = 30\sqrt{3}$.

**Caras, aristas y vértices.** En todo poliedro convexo se cumple la **relación de Euler**:

$$C + V = A + 2$$

> **Ejemplo:** el cubo tiene $C = 6$, $V = 8$, $A = 12$ y $6 + 8 = 12 + 2$. Un prisma pentagonal tiene 7 caras, 10 vértices y 15 aristas: $7 + 10 = 15 + 2$.

@teoria Cilindro
El **cilindro recto** tiene dos bases circulares de radio $r$ y una altura $h$. Si lo «abres», la superficie lateral es un **rectángulo** de lados $2\pi r$ y $h$.

@fig {"t":"geo","pts":{"_e0":[3,0],"_e1":[2.98,0.11],"_e2":[2.93,0.22],"_e3":[2.85,0.32],"_e4":[2.74,0.43],"_e5":[2.6,0.52],"_e6":[2.43,0.62],"_e7":[2.23,0.7],"_e8":[2.01,0.78],"_e9":[1.76,0.85],"_e10":[1.5,0.91],"_e11":[1.22,0.96],"_e12":[0.93,1],"_e13":[0.62,1.03],"_e14":[0.31,1.04],"_e15":[0,1.05],"_e16":[-0.31,1.04],"_e17":[-0.62,1.03],"_e18":[-0.93,1],"_e19":[-1.22,0.96],"_e20":[-1.5,0.91],"_e21":[-1.76,0.85],"_e22":[-2.01,0.78],"_e23":[-2.23,0.7],"_e24":[-2.43,0.62],"_e25":[-2.6,0.52],"_e26":[-2.74,0.43],"_e27":[-2.85,0.32],"_e28":[-2.93,0.22],"_e29":[-2.98,0.11],"_e30":[-3,0],"_e31":[-2.98,-0.11],"_e32":[-2.93,-0.22],"_e33":[-2.85,-0.32],"_e34":[-2.74,-0.43],"_e35":[-2.6,-0.52],"_e36":[-2.43,-0.62],"_e37":[-2.23,-0.7],"_e38":[-2.01,-0.78],"_e39":[-1.76,-0.85],"_e40":[-1.5,-0.91],"_e41":[-1.22,-0.96],"_e42":[-0.93,-1],"_e43":[-0.62,-1.03],"_e44":[-0.31,-1.04],"_e45":[0,-1.05],"_e46":[0.31,-1.04],"_e47":[0.62,-1.03],"_e48":[0.93,-1],"_e49":[1.22,-0.96],"_e50":[1.5,-0.91],"_e51":[1.76,-0.85],"_e52":[2.01,-0.78],"_e53":[2.23,-0.7],"_e54":[2.43,-0.62],"_e55":[2.6,-0.52],"_e56":[2.74,-0.43],"_e57":[2.85,-0.32],"_e58":[2.93,-0.22],"_e59":[2.98,-0.11],"_e60":[3,0],"_e61":[3,6],"_e62":[2.98,6.11],"_e63":[2.93,6.22],"_e64":[2.85,6.32],"_e65":[2.74,6.43],"_e66":[2.6,6.53],"_e67":[2.43,6.62],"_e68":[2.23,6.7],"_e69":[2.01,6.78],"_e70":[1.76,6.85],"_e71":[1.5,6.91],"_e72":[1.22,6.96],"_e73":[0.93,7],"_e74":[0.62,7.03],"_e75":[0.31,7.04],"_e76":[0,7.05],"_e77":[-0.31,7.04],"_e78":[-0.62,7.03],"_e79":[-0.93,7],"_e80":[-1.22,6.96],"_e81":[-1.5,6.91],"_e82":[-1.76,6.85],"_e83":[-2.01,6.78],"_e84":[-2.23,6.7],"_e85":[-2.43,6.62],"_e86":[-2.6,6.53],"_e87":[-2.74,6.43],"_e88":[-2.85,6.32],"_e89":[-2.93,6.22],"_e90":[-2.98,6.11],"_e91":[-3,6],"_e92":[-2.98,5.89],"_e93":[-2.93,5.78],"_e94":[-2.85,5.68],"_e95":[-2.74,5.57],"_e96":[-2.6,5.48],"_e97":[-2.43,5.38],"_e98":[-2.23,5.3],"_e99":[-2.01,5.22],"_e100":[-1.76,5.15],"_e101":[-1.5,5.09],"_e102":[-1.22,5.04],"_e103":[-0.93,5],"_e104":[-0.62,4.97],"_e105":[-0.31,4.96],"_e106":[0,4.95],"_e107":[0.31,4.96],"_e108":[0.62,4.97],"_e109":[0.93,5],"_e110":[1.22,5.04],"_e111":[1.5,5.09],"_e112":[1.76,5.15],"_e113":[2.01,5.22],"_e114":[2.23,5.3],"_e115":[2.43,5.38],"_e116":[2.6,5.48],"_e117":[2.74,5.57],"_e118":[2.85,5.68],"_e119":[2.93,5.78],"_e120":[2.98,5.89],"_e121":[3,6],"_l":[-3,0],"_lt":[-3,6],"_r":[3,0],"_rt":[3,6],"_O":[0,0],"_O2":[0,6]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["_e61","_e62"],["_e62","_e63"],["_e63","_e64"],["_e64","_e65"],["_e65","_e66"],["_e66","_e67"],["_e67","_e68"],["_e68","_e69"],["_e69","_e70"],["_e70","_e71"],["_e71","_e72"],["_e72","_e73"],["_e73","_e74"],["_e74","_e75"],["_e75","_e76"],["_e76","_e77"],["_e77","_e78"],["_e78","_e79"],["_e79","_e80"],["_e80","_e81"],["_e81","_e82"],["_e82","_e83"],["_e83","_e84"],["_e84","_e85"],["_e85","_e86"],["_e86","_e87"],["_e87","_e88"],["_e88","_e89"],["_e89","_e90"],["_e90","_e91"],["_e91","_e92"],["_e92","_e93"],["_e93","_e94"],["_e94","_e95"],["_e95","_e96"],["_e96","_e97"],["_e97","_e98"],["_e98","_e99"],["_e99","_e100"],["_e100","_e101"],["_e101","_e102"],["_e102","_e103"],["_e103","_e104"],["_e104","_e105"],["_e105","_e106"],["_e106","_e107"],["_e107","_e108"],["_e108","_e109"],["_e109","_e110"],["_e110","_e111"],["_e111","_e112"],["_e112","_e113"],["_e113","_e114"],["_e114","_e115"],["_e115","_e116"],["_e116","_e117"],["_e117","_e118"],["_e118","_e119"],["_e119","_e120"],["_e120","_e121"],["_l","_lt"],["_r","_rt"],["_O2","_O","dash"],["_O","_r","dash"]],"k3":1,"len":[["_O","_r","r"],["_r","_rt","h"]],"txt":[{"at":[0,-2.4],"t":"V = πr²h    AL = 2πrh"}],"w":260,"dots":["_O"]}

$$V = \pi r^2 h \qquad A_L = 2\pi r h \qquad A_T = 2\pi r (r + h)$$

> **Ejemplo:** $r = 3$ y $h = 10$: $V = 90\pi$, $A_L = 60\pi$ y $A_T = 60\pi + 2(9\pi) = 78\pi$.

> **Truco:** el volumen siempre es «área de la base por altura». Si te dan el diámetro, divide entre 2 antes de elevar al cuadrado.

> **Recuerda:** $1\ \text{dm}^3 = 1$ litro, y $1\ \text{m}^3 = 1\,000$ litros. Para saber cuántos litros entran en un tanque, calcula el volumen en $\text{m}^3$ y multiplica por 1 000.

@teoria Pirámide: altura, apotema y arista lateral
La **pirámide** tiene una base poligonal y caras laterales triangulares que se juntan en el vértice V. En una pirámide **regular** la base es un polígono regular y el pie de la altura es su centro.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[8.7,1.8],"D":[2.7,1.8],"V":[4.35,4.9],"_O":[4.35,0.9],"_M":[3,0]},"seg":[["A","B"],["B","C"],["V","A"],["V","B"],["V","C"],["D","A","dash"],["D","C","dash"],["V","D","dash"],["V","_O","dash"],["V","_M","accent"],["_O","_M","dash"]],"k3":1,"len":[["V","_O","h"],["V","_M","ap"],["A","B","a"]],"txt":[{"at":[3,-1.3],"t":"V = Ab·h/3    ap² = h² + (a/2)²"}],"w":320}

$$V = \frac{A_{\text{base}} \cdot h}{3} \qquad\qquad A_L = \frac{P_{\text{base}} \cdot ap}{2}$$

La **apotema** $ap$ es la altura de una cara lateral (parte del vértice y cae al punto medio de una arista de la base). Forma un triángulo rectángulo con la altura $h$ y la mitad del lado:

$$ap^2 = h^2 + \left(\frac{a}{2}\right)^2$$

> **Ejemplo:** pirámide de base cuadrada de lado 6 y altura 4: $ap = \sqrt{16 + 9} = 5$; $A_L = \dfrac{24 \cdot 5}{2} = 60$ y $V = \dfrac{36 \cdot 4}{3} = 48$.

La **arista lateral** (de V a un vértice de la base) usa la **semidiagonal** de la base: $\text{arista}^2 = h^2 + \left(\dfrac{a\sqrt{2}}{2}\right)^2$ si la base es un cuadrado.

> **Ojo:** el volumen lleva el factor $\dfrac{1}{3}$. La pirámide es un tercio del prisma de misma base y altura.

@teoria Cono
El **cono recto** tiene una base circular de radio $r$, una altura $h$ y una **generatriz** $g$ (segmento del vértice a un punto de la circunferencia de la base).

@fig {"t":"geo","pts":{"_e0":[3,0],"_e1":[2.98,0.11],"_e2":[2.93,0.22],"_e3":[2.85,0.32],"_e4":[2.74,0.43],"_e5":[2.6,0.52],"_e6":[2.43,0.62],"_e7":[2.23,0.7],"_e8":[2.01,0.78],"_e9":[1.76,0.85],"_e10":[1.5,0.91],"_e11":[1.22,0.96],"_e12":[0.93,1],"_e13":[0.62,1.03],"_e14":[0.31,1.04],"_e15":[0,1.05],"_e16":[-0.31,1.04],"_e17":[-0.62,1.03],"_e18":[-0.93,1],"_e19":[-1.22,0.96],"_e20":[-1.5,0.91],"_e21":[-1.76,0.85],"_e22":[-2.01,0.78],"_e23":[-2.23,0.7],"_e24":[-2.43,0.62],"_e25":[-2.6,0.52],"_e26":[-2.74,0.43],"_e27":[-2.85,0.32],"_e28":[-2.93,0.22],"_e29":[-2.98,0.11],"_e30":[-3,0],"_e31":[-2.98,-0.11],"_e32":[-2.93,-0.22],"_e33":[-2.85,-0.32],"_e34":[-2.74,-0.43],"_e35":[-2.6,-0.52],"_e36":[-2.43,-0.62],"_e37":[-2.23,-0.7],"_e38":[-2.01,-0.78],"_e39":[-1.76,-0.85],"_e40":[-1.5,-0.91],"_e41":[-1.22,-0.96],"_e42":[-0.93,-1],"_e43":[-0.62,-1.03],"_e44":[-0.31,-1.04],"_e45":[0,-1.05],"_e46":[0.31,-1.04],"_e47":[0.62,-1.03],"_e48":[0.93,-1],"_e49":[1.22,-0.96],"_e50":[1.5,-0.91],"_e51":[1.76,-0.85],"_e52":[2.01,-0.78],"_e53":[2.23,-0.7],"_e54":[2.43,-0.62],"_e55":[2.6,-0.52],"_e56":[2.74,-0.43],"_e57":[2.85,-0.32],"_e58":[2.93,-0.22],"_e59":[2.98,-0.11],"_e60":[3,0],"V":[0,4],"_O":[0,0],"_l":[-3,0],"_r":[3,0]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["V","_l"],["V","_r"],["V","_O","dash"],["_O","_r","dash"]],"k3":1,"len":[["V","_O","h"],["_O","_r","r"],["V","_r","g"]],"txt":[{"at":[0,-2.4],"t":"g² = r² + h²    V = πr²h/3    AL = πrg"}],"w":300}

$$g^2 = r^2 + h^2 \qquad V = \frac{\pi r^2 h}{3} \qquad A_L = \pi r g \qquad A_T = \pi r (r + g)$$

> **Ejemplo:** $r = 6$ y $g = 10$: $h = \sqrt{100 - 36} = 8$, $V = \dfrac{\pi \cdot 36 \cdot 8}{3} = 96\pi$ y $A_L = 60\pi$.

> **Truco:** muchos conos del examen tienen el triángulo $3\text{-}4\text{-}5$ o $5\text{-}12\text{-}13$ escondido entre $r$, $h$ y $g$. Reconócelo y ahorras cuentas.

Cuando el cono se desarrolla, la superficie lateral es un **sector circular** de radio $g$ cuyo arco mide $2\pi r$.

@teoria Esfera
La **esfera** de radio $r$ es el conjunto de puntos del espacio a distancia $r$ de un centro.

@fig {"t":"geo","pts":{"_e0":[3,0],"_e1":[2.98,0.09],"_e2":[2.93,0.19],"_e3":[2.85,0.28],"_e4":[2.74,0.37],"_e5":[2.6,0.45],"_e6":[2.43,0.53],"_e7":[2.23,0.6],"_e8":[2.01,0.67],"_e9":[1.76,0.73],"_e10":[1.5,0.78],"_e11":[1.22,0.82],"_e12":[0.93,0.86],"_e13":[0.62,0.88],"_e14":[0.31,0.9],"_e15":[0,0.9],"_e16":[-0.31,0.9],"_e17":[-0.62,0.88],"_e18":[-0.93,0.86],"_e19":[-1.22,0.82],"_e20":[-1.5,0.78],"_e21":[-1.76,0.73],"_e22":[-2.01,0.67],"_e23":[-2.23,0.6],"_e24":[-2.43,0.53],"_e25":[-2.6,0.45],"_e26":[-2.74,0.37],"_e27":[-2.85,0.28],"_e28":[-2.93,0.19],"_e29":[-2.98,0.09],"_e30":[-3,0],"_e31":[-2.98,-0.09],"_e32":[-2.93,-0.19],"_e33":[-2.85,-0.28],"_e34":[-2.74,-0.37],"_e35":[-2.6,-0.45],"_e36":[-2.43,-0.53],"_e37":[-2.23,-0.6],"_e38":[-2.01,-0.67],"_e39":[-1.76,-0.73],"_e40":[-1.5,-0.78],"_e41":[-1.22,-0.82],"_e42":[-0.93,-0.86],"_e43":[-0.62,-0.88],"_e44":[-0.31,-0.9],"_e45":[0,-0.9],"_e46":[0.31,-0.9],"_e47":[0.62,-0.88],"_e48":[0.93,-0.86],"_e49":[1.22,-0.82],"_e50":[1.5,-0.78],"_e51":[1.76,-0.73],"_e52":[2.01,-0.67],"_e53":[2.23,-0.6],"_e54":[2.43,-0.53],"_e55":[2.6,-0.45],"_e56":[2.74,-0.37],"_e57":[2.85,-0.28],"_e58":[2.93,-0.19],"_e59":[2.98,-0.09],"_e60":[3,0],"O":[0,0],"_P":[3,0]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["O","_P"]],"k3":1,"circ":[{"c":"O","r":3}],"len":[["O","_P","r"]],"dots":["O"],"txt":[{"at":[0,-4.4],"t":"V = (4/3)πr³    A = 4πr²"}],"w":280}

$$V = \frac{4}{3}\pi r^3 \qquad\qquad A = 4\pi r^2$$

> **Ejemplo:** $r = 3$: $V = \dfrac{4}{3}\pi \cdot 27 = 36\pi$ y $A = 4\pi \cdot 9 = 36\pi$.

Algunas relaciones útiles:

- Una esfera de radio $r$ inscrita en un cilindro tiene el mismo radio que este y su altura es $2r$.
- Un **círculo máximo** (que pasa por el centro) tiene radio $r$ y área $\pi r^2$.
- Una esfera apoyada en una caja cúbica de arista $a$ (inscrita) tiene $r = \dfrac{a}{2}$.

> **Ojo:** el radio entra al **cubo** en el volumen y al **cuadrado** en el área. Si duplicas el radio, el volumen se multiplica por 8 y el área por 4.

@teoria Problemas de llenado y de equivalencia
**Llenado de recipientes.** El volumen de agua es el área de la base mojada por la altura del agua:

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[7.6,1.12],"D":[1.6,1.12],"E":[0,4],"F":[6,4],"G":[7.6,5.12],"H":[1.6,5.12],"_w1":[0,2.5],"_w2":[6,2.5],"_w3":[7.6,3.62],"_w4":[1.6,3.62]},"seg":[["A","B"],["B","C"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["A","D","dash"],["D","C","dash"],["D","H","dash"],["_w1","_w2","accent"],["_w2","_w3","accent"],["_w3","_w4","accent"],["_w4","_w1","accent"]],"k3":1,"fill":[["A","B","_w2","_w1"],["B","C","_w3","_w2"]],"len":[["A","E","H"]],"txt":[{"at":[3,-1.3],"t":"V agua = área de base × altura del agua"}],"w":340}

$$V_{\text{agua}} = A_{\text{base}} \cdot h_{\text{agua}}$$

> **Ejemplo:** una piscina de $12 \times 5\ \text{m}$ con agua hasta 2 m tiene $60 \cdot 2 = 120\ \text{m}^3 = 120\,000$ litros.

**Cuerpo sumergido.** Si se sumerge un sólido totalmente, el agua **sube** un volumen igual al del sólido: $V_{\text{sólido}} = A_{\text{base}} \cdot \Delta h$.

**Equivalencia.** Si un sólido se funde y se moldea en otros, **el volumen total se conserva**:

$$V_{\text{inicial}} = V_{\text{final}}$$

> **Ejemplo:** un cubo de arista 6 ($V = 216$) se funde y se moldean cubitos de arista 2 ($V = 8$): salen $\dfrac{216}{8} = 27$ cubitos.

**Sólidos semejantes.** Si todas las medidas lineales se multiplican por $k$, las **áreas** se multiplican por $k^2$ y los **volúmenes** por $k^3$. Sirve para un recipiente cónico lleno hasta la mitad de su altura: contiene $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$ del volumen total, **no** la mitad.

@formulas
- Prisma: $V = A_b h$; $A_L = P_b h$. Caja: $V = abc$, $D = \sqrt{a^2 + b^2 + c^2}$. Cubo: $V = a^3$, $A_T = 6a^2$, $d = a\sqrt{3}$.
- Hexágono regular de lado $a$: $A_b = \dfrac{3\sqrt{3}}{2}a^2$. Euler: $C + V = A + 2$.
- Cilindro: $V = \pi r^2 h$; $A_L = 2\pi r h$; $A_T = 2\pi r(r + h)$.
- Pirámide: $V = \dfrac{A_b h}{3}$; $A_L = \dfrac{P_b \cdot ap}{2}$; $ap^2 = h^2 + \left(\dfrac{a}{2}\right)^2$.
- Cono: $g^2 = r^2 + h^2$; $V = \dfrac{\pi r^2 h}{3}$; $A_L = \pi r g$; $A_T = \pi r (r + g)$.
- Esfera: $V = \dfrac{4}{3}\pi r^3$; $A = 4\pi r^2$.
- $1\ \text{dm}^3 = 1$ L; $1\ \text{m}^3 = 1\,000$ L. Sólidos semejantes: áreas $\times k^2$, volúmenes $\times k^3$.

@errores
- Olvidar el factor $\dfrac{1}{3}$ en la pirámide y el cono.
- Usar la **apotema** o la generatriz como si fueran la **altura**.
- Confundir arista lateral con apotema (la apotema cae al punto medio de la arista de la base).
- Usar el diámetro como radio en $\pi r^2 h$.
- Dividir en litros equivocados: $1\ \text{m}^3$ son 1 000 L, no 100 L.
- Pensar que un cono lleno hasta la mitad de la altura tiene la mitad del volumen (es $\dfrac{1}{8}$).
- Sumar áreas laterales y olvidar las bases cuando piden el área **total**.

@ejemplo Caja: diagonal, área total y volumen
@q
Una caja de herramientas mide 3 dm de ancho, 4 dm de profundidad y 12 dm de alto. Halla la longitud de su diagonal interior, su área total y su volumen.

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[5.35,0.9],"D":[1.35,0.9],"E":[0,6],"F":[4,6],"G":[5.35,6.9],"H":[1.35,6.9]},"seg":[["A","B"],["B","C"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["A","D","dash"],["D","C","dash"],["D","H","dash"],["A","G","accent"]],"k3":1,"len":[["A","B","3 dm"],["B","C","4 dm"],["B","F","12 dm"]],"w":300}
@idea
Es la tarjeta **Prisma, paralelepípedo y cubo**. Con las tres dimensiones se aplican directamente las tres fórmulas de la caja.
@trad
Diagonal: $D = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$ dm.

Área total: $A_T = 2(3 \cdot 4 + 3 \cdot 12 + 4 \cdot 12) = 2(12 + 36 + 48) = 192\ \text{dm}^2$.

Volumen: $V = 3 \cdot 4 \cdot 12 = 144\ \text{dm}^3$.

**Respuesta: diagonal 13 dm, área total $192\ \text{dm}^2$ y volumen $144\ \text{dm}^3$.**
@fast
La diagonal se halla con Pitágoras dos veces: la diagonal de la base es $\sqrt{3^2 + 4^2} = 5$ y luego $\sqrt{5^2 + 12^2} = 13$ (dos ternas conocidas). El volumen $144\ \text{dm}^3$ equivale a 144 litros.

@ejemplo Cilindro: volumen y litros
@q
Un tanque cilíndrico de una granja de Junín tiene 2 m de radio y 5 m de altura. ¿Cuántos litros de agua caben si está lleno? (Usa $\pi = 3{,}14$.)

@fig {"t":"geo","pts":{"_e0":[2,0],"_e1":[1.99,0.07],"_e2":[1.96,0.15],"_e3":[1.9,0.22],"_e4":[1.83,0.28],"_e5":[1.73,0.35],"_e6":[1.62,0.41],"_e7":[1.49,0.47],"_e8":[1.34,0.52],"_e9":[1.18,0.57],"_e10":[1,0.61],"_e11":[0.81,0.64],"_e12":[0.62,0.67],"_e13":[0.42,0.68],"_e14":[0.21,0.7],"_e15":[0,0.7],"_e16":[-0.21,0.7],"_e17":[-0.42,0.68],"_e18":[-0.62,0.67],"_e19":[-0.81,0.64],"_e20":[-1,0.61],"_e21":[-1.18,0.57],"_e22":[-1.34,0.52],"_e23":[-1.49,0.47],"_e24":[-1.62,0.41],"_e25":[-1.73,0.35],"_e26":[-1.83,0.28],"_e27":[-1.9,0.22],"_e28":[-1.96,0.15],"_e29":[-1.99,0.07],"_e30":[-2,0],"_e31":[-1.99,-0.07],"_e32":[-1.96,-0.15],"_e33":[-1.9,-0.22],"_e34":[-1.83,-0.28],"_e35":[-1.73,-0.35],"_e36":[-1.62,-0.41],"_e37":[-1.49,-0.47],"_e38":[-1.34,-0.52],"_e39":[-1.18,-0.57],"_e40":[-1,-0.61],"_e41":[-0.81,-0.64],"_e42":[-0.62,-0.67],"_e43":[-0.42,-0.68],"_e44":[-0.21,-0.7],"_e45":[0,-0.7],"_e46":[0.21,-0.7],"_e47":[0.42,-0.68],"_e48":[0.62,-0.67],"_e49":[0.81,-0.64],"_e50":[1,-0.61],"_e51":[1.18,-0.57],"_e52":[1.34,-0.52],"_e53":[1.49,-0.47],"_e54":[1.62,-0.41],"_e55":[1.73,-0.35],"_e56":[1.83,-0.28],"_e57":[1.9,-0.22],"_e58":[1.96,-0.15],"_e59":[1.99,-0.07],"_e60":[2,0],"_e61":[2,5],"_e62":[1.99,5.07],"_e63":[1.96,5.15],"_e64":[1.9,5.22],"_e65":[1.83,5.28],"_e66":[1.73,5.35],"_e67":[1.62,5.41],"_e68":[1.49,5.47],"_e69":[1.34,5.52],"_e70":[1.18,5.57],"_e71":[1,5.61],"_e72":[0.81,5.64],"_e73":[0.62,5.67],"_e74":[0.42,5.68],"_e75":[0.21,5.7],"_e76":[0,5.7],"_e77":[-0.21,5.7],"_e78":[-0.42,5.68],"_e79":[-0.62,5.67],"_e80":[-0.81,5.64],"_e81":[-1,5.61],"_e82":[-1.18,5.57],"_e83":[-1.34,5.52],"_e84":[-1.49,5.47],"_e85":[-1.62,5.41],"_e86":[-1.73,5.35],"_e87":[-1.83,5.28],"_e88":[-1.9,5.22],"_e89":[-1.96,5.15],"_e90":[-1.99,5.07],"_e91":[-2,5],"_e92":[-1.99,4.93],"_e93":[-1.96,4.85],"_e94":[-1.9,4.78],"_e95":[-1.83,4.72],"_e96":[-1.73,4.65],"_e97":[-1.62,4.59],"_e98":[-1.49,4.53],"_e99":[-1.34,4.48],"_e100":[-1.18,4.43],"_e101":[-1,4.39],"_e102":[-0.81,4.36],"_e103":[-0.62,4.33],"_e104":[-0.42,4.32],"_e105":[-0.21,4.3],"_e106":[0,4.3],"_e107":[0.21,4.3],"_e108":[0.42,4.32],"_e109":[0.62,4.33],"_e110":[0.81,4.36],"_e111":[1,4.39],"_e112":[1.18,4.43],"_e113":[1.34,4.48],"_e114":[1.49,4.53],"_e115":[1.62,4.59],"_e116":[1.73,4.65],"_e117":[1.83,4.72],"_e118":[1.9,4.78],"_e119":[1.96,4.85],"_e120":[1.99,4.93],"_e121":[2,5],"_l":[-2,0],"_lt":[-2,5],"_r":[2,0],"_rt":[2,5],"_O":[0,0]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["_e61","_e62"],["_e62","_e63"],["_e63","_e64"],["_e64","_e65"],["_e65","_e66"],["_e66","_e67"],["_e67","_e68"],["_e68","_e69"],["_e69","_e70"],["_e70","_e71"],["_e71","_e72"],["_e72","_e73"],["_e73","_e74"],["_e74","_e75"],["_e75","_e76"],["_e76","_e77"],["_e77","_e78"],["_e78","_e79"],["_e79","_e80"],["_e80","_e81"],["_e81","_e82"],["_e82","_e83"],["_e83","_e84"],["_e84","_e85"],["_e85","_e86"],["_e86","_e87"],["_e87","_e88"],["_e88","_e89"],["_e89","_e90"],["_e90","_e91"],["_e91","_e92"],["_e92","_e93"],["_e93","_e94"],["_e94","_e95"],["_e95","_e96"],["_e96","_e97"],["_e97","_e98"],["_e98","_e99"],["_e99","_e100"],["_e100","_e101"],["_e101","_e102"],["_e102","_e103"],["_e103","_e104"],["_e104","_e105"],["_e105","_e106"],["_e106","_e107"],["_e107","_e108"],["_e108","_e109"],["_e109","_e110"],["_e110","_e111"],["_e111","_e112"],["_e112","_e113"],["_e113","_e114"],["_e114","_e115"],["_e115","_e116"],["_e116","_e117"],["_e117","_e118"],["_e118","_e119"],["_e119","_e120"],["_e120","_e121"],["_l","_lt"],["_r","_rt"],["_O","_r","dash"]],"k3":1,"len":[["_O","_r","2 m"],["_r","_rt","5 m"]],"dots":["_O"],"w":240}
@idea
Es la tarjeta **Cilindro** con la regla de unidades: el volumen sale en $\text{m}^3$ y se multiplica por 1 000 para tener litros.
@trad
Volumen: $V = \pi r^2 h = \pi \cdot 2^2 \cdot 5 = 20\pi\ \text{m}^3$.

Con $\pi = 3{,}14$: $V = 20 \cdot 3{,}14 = 62{,}8\ \text{m}^3$.

En litros: $62{,}8 \cdot 1\,000 = 62\,800$.

**Respuesta: 62 800 litros.**
@fast
Deja $\pi$ para el final: $20\pi\ \text{m}^3 = 20\,000\pi$ litros. Con $\pi = 3{,}14$ da $62\,800$. Así evitas multiplicar 3,14 por números feos al inicio.

@ejemplo Pirámide regular: apotema, área lateral y volumen
@q
La techumbre de una caseta tiene forma de pirámide cuadrangular regular con base de lado 6 m y altura de 4 m. Halla su área lateral y su volumen.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[8.7,1.8],"D":[2.7,1.8],"V":[4.35,4.9],"_O":[4.35,0.9],"_M":[3,0]},"seg":[["A","B"],["B","C"],["V","A"],["V","B"],["V","C"],["D","A","dash"],["D","C","dash"],["V","D","dash"],["V","_O","dash"],["V","_M","accent"],["_O","_M","dash"]],"k3":1,"len":[["V","_O","4 m"],["A","B","6 m"]],"w":320}
@idea
Es la tarjeta **Pirámide**. El dato clave es la **altura**: para el área lateral falta la apotema, que sale del triángulo rectángulo formado por $h$, la apotema y la mitad del lado.
@trad
Apotema: $ap^2 = h^2 + \left(\dfrac{a}{2}\right)^2 = 4^2 + 3^2 = 25$, entonces $ap = 5$ m.

Área lateral: $\dfrac{P_{\text{base}} \cdot ap}{2} = \dfrac{24 \cdot 5}{2} = 60\ \text{m}^2$.

Volumen: $\dfrac{A_{\text{base}} \cdot h}{3} = \dfrac{36 \cdot 4}{3} = 48\ \text{m}^3$.

**Respuesta: área lateral $60\ \text{m}^2$ y volumen $48\ \text{m}^3$.**
@fast
Altura 4 y mitad del lado 3 forman la terna $3\text{-}4\text{-}5$: la apotema es 5 sin calcular. Cada cara mide $\dfrac{6 \cdot 5}{2} = 15$ y hay 4 caras: $60$.

@ejercicio
id: ge-solidos-e01
nivel: 1
diag: si
@q
Un depósito de agua tiene forma de caja de 5 m de largo, 4 m de ancho y 2 m de alto. ¿Cuántos litros de agua caben cuando está lleno?

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[6.8,1.2],"D":[1.8,1.2],"E":[0,2],"F":[5,2],"G":[6.8,3.2],"H":[1.8,3.2]},"seg":[["A","B"],["B","C"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["A","D","dash"],["D","C","dash"],["D","H","dash"]],"k3":1,"len":[["A","B","5 m"],["B","C","4 m"],["B","F","2 m"]],"w":320}
@opts
A) 400 L
B) 4 000 L
C) 40 L
D) 40 000 L
E) 400 000 L
@ans D
@idea
Es un paralelepípedo: $V = abc$ (tarjeta **Prisma, paralelepípedo y cubo**). Luego se pasa de $\text{m}^3$ a litros con $1\ \text{m}^3 = 1\,000$ L.
@trad
Volumen: $V = 5 \cdot 4 \cdot 2 = 40\ \text{m}^3$.

En litros: $40 \cdot 1\,000 = 40\,000$ L.

**Respuesta: 40 000 L (D).** La alternativa 40 es el volumen sin convertir y 400 000 sale de multiplicar por 10 000.
@fast
$5 \cdot 4 \cdot 2 = 40$. «Metro cúbico = mil litros»: se agregan tres ceros: $40\,000$.

@ejercicio
id: ge-solidos-e02
nivel: 1
@q
Un tarro de leche tiene forma de cilindro de 5 cm de radio y 12 cm de altura. ¿Cuál es el área de la etiqueta que cubre toda su superficie lateral?

@fig {"t":"geo","pts":{"_e0":[5,0],"_e1":[4.97,0.18],"_e2":[4.89,0.36],"_e3":[4.76,0.54],"_e4":[4.57,0.71],"_e5":[4.33,0.87],"_e6":[4.05,1.03],"_e7":[3.72,1.17],"_e8":[3.35,1.3],"_e9":[2.94,1.42],"_e10":[2.5,1.52],"_e11":[2.03,1.6],"_e12":[1.55,1.66],"_e13":[1.04,1.71],"_e14":[0.52,1.74],"_e15":[0,1.75],"_e16":[-0.52,1.74],"_e17":[-1.04,1.71],"_e18":[-1.55,1.66],"_e19":[-2.03,1.6],"_e20":[-2.5,1.52],"_e21":[-2.94,1.42],"_e22":[-3.35,1.3],"_e23":[-3.72,1.17],"_e24":[-4.05,1.03],"_e25":[-4.33,0.87],"_e26":[-4.57,0.71],"_e27":[-4.76,0.54],"_e28":[-4.89,0.36],"_e29":[-4.97,0.18],"_e30":[-5,0],"_e31":[-4.97,-0.18],"_e32":[-4.89,-0.36],"_e33":[-4.76,-0.54],"_e34":[-4.57,-0.71],"_e35":[-4.33,-0.87],"_e36":[-4.05,-1.03],"_e37":[-3.72,-1.17],"_e38":[-3.35,-1.3],"_e39":[-2.94,-1.42],"_e40":[-2.5,-1.52],"_e41":[-2.03,-1.6],"_e42":[-1.55,-1.66],"_e43":[-1.04,-1.71],"_e44":[-0.52,-1.74],"_e45":[0,-1.75],"_e46":[0.52,-1.74],"_e47":[1.04,-1.71],"_e48":[1.55,-1.66],"_e49":[2.03,-1.6],"_e50":[2.5,-1.52],"_e51":[2.94,-1.42],"_e52":[3.35,-1.3],"_e53":[3.72,-1.17],"_e54":[4.05,-1.03],"_e55":[4.33,-0.87],"_e56":[4.57,-0.71],"_e57":[4.76,-0.54],"_e58":[4.89,-0.36],"_e59":[4.97,-0.18],"_e60":[5,0],"_e61":[5,12],"_e62":[4.97,12.18],"_e63":[4.89,12.36],"_e64":[4.76,12.54],"_e65":[4.57,12.71],"_e66":[4.33,12.88],"_e67":[4.05,13.03],"_e68":[3.72,13.17],"_e69":[3.35,13.3],"_e70":[2.94,13.42],"_e71":[2.5,13.52],"_e72":[2.03,13.6],"_e73":[1.55,13.66],"_e74":[1.04,13.71],"_e75":[0.52,13.74],"_e76":[0,13.75],"_e77":[-0.52,13.74],"_e78":[-1.04,13.71],"_e79":[-1.55,13.66],"_e80":[-2.03,13.6],"_e81":[-2.5,13.52],"_e82":[-2.94,13.42],"_e83":[-3.35,13.3],"_e84":[-3.72,13.17],"_e85":[-4.05,13.03],"_e86":[-4.33,12.88],"_e87":[-4.57,12.71],"_e88":[-4.76,12.54],"_e89":[-4.89,12.36],"_e90":[-4.97,12.18],"_e91":[-5,12],"_e92":[-4.97,11.82],"_e93":[-4.89,11.64],"_e94":[-4.76,11.46],"_e95":[-4.57,11.29],"_e96":[-4.33,11.13],"_e97":[-4.05,10.97],"_e98":[-3.72,10.83],"_e99":[-3.35,10.7],"_e100":[-2.94,10.58],"_e101":[-2.5,10.48],"_e102":[-2.03,10.4],"_e103":[-1.55,10.34],"_e104":[-1.04,10.29],"_e105":[-0.52,10.26],"_e106":[0,10.25],"_e107":[0.52,10.26],"_e108":[1.04,10.29],"_e109":[1.55,10.34],"_e110":[2.03,10.4],"_e111":[2.5,10.48],"_e112":[2.94,10.58],"_e113":[3.35,10.7],"_e114":[3.72,10.83],"_e115":[4.05,10.97],"_e116":[4.33,11.13],"_e117":[4.57,11.29],"_e118":[4.76,11.46],"_e119":[4.89,11.64],"_e120":[4.97,11.82],"_e121":[5,12],"_l":[-5,0],"_lt":[-5,12],"_r":[5,0],"_rt":[5,12],"_O":[0,0]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["_e61","_e62"],["_e62","_e63"],["_e63","_e64"],["_e64","_e65"],["_e65","_e66"],["_e66","_e67"],["_e67","_e68"],["_e68","_e69"],["_e69","_e70"],["_e70","_e71"],["_e71","_e72"],["_e72","_e73"],["_e73","_e74"],["_e74","_e75"],["_e75","_e76"],["_e76","_e77"],["_e77","_e78"],["_e78","_e79"],["_e79","_e80"],["_e80","_e81"],["_e81","_e82"],["_e82","_e83"],["_e83","_e84"],["_e84","_e85"],["_e85","_e86"],["_e86","_e87"],["_e87","_e88"],["_e88","_e89"],["_e89","_e90"],["_e90","_e91"],["_e91","_e92"],["_e92","_e93"],["_e93","_e94"],["_e94","_e95"],["_e95","_e96"],["_e96","_e97"],["_e97","_e98"],["_e98","_e99"],["_e99","_e100"],["_e100","_e101"],["_e101","_e102"],["_e102","_e103"],["_e103","_e104"],["_e104","_e105"],["_e105","_e106"],["_e106","_e107"],["_e107","_e108"],["_e108","_e109"],["_e109","_e110"],["_e110","_e111"],["_e111","_e112"],["_e112","_e113"],["_e113","_e114"],["_e114","_e115"],["_e115","_e116"],["_e116","_e117"],["_e117","_e118"],["_e118","_e119"],["_e119","_e120"],["_e120","_e121"],["_l","_lt"],["_r","_rt"],["_O","_r","dash"]],"k3":1,"len":[["_O","_r","5 cm"],["_r","_rt","12 cm"]],"dots":["_O"],"w":240}
@opts
A) $120\pi\ \text{cm}^2$
B) $60\pi\ \text{cm}^2$
C) $300\pi\ \text{cm}^2$
D) $240\pi\ \text{cm}^2$
E) $170\pi\ \text{cm}^2$
@ans A
@idea
La superficie lateral de un cilindro es un rectángulo de lados $2\pi r$ y $h$: $A_L = 2\pi r h$ (tarjeta **Cilindro**).
@trad
$$A_L = 2\pi \cdot 5 \cdot 12 = 120\pi\ \text{cm}^2$$

**Respuesta: $120\pi\ \text{cm}^2$ (A).** La alternativa $170\pi$ es el área total ($120\pi + 2 \cdot 25\pi$) y $300\pi$ es el volumen.
@fast
Largo de la etiqueta = circunferencia $= 10\pi$. Alto $= 12$. Área $= 10\pi \cdot 12 = 120\pi$.

@ejercicio
id: ge-solidos-e03
nivel: 2
diag: si
@q
Un cono de cartulina para un sombrero de fiesta tiene 6 cm de radio en la base y su generatriz mide 10 cm. ¿Cuál es su volumen?

@fig {"t":"geo","pts":{"_e0":[6,0],"_e1":[5.97,0.22],"_e2":[5.87,0.44],"_e3":[5.71,0.65],"_e4":[5.48,0.85],"_e5":[5.2,1.05],"_e6":[4.85,1.23],"_e7":[4.46,1.41],"_e8":[4.01,1.56],"_e9":[3.53,1.7],"_e10":[3,1.82],"_e11":[2.44,1.92],"_e12":[1.85,2],"_e13":[1.25,2.05],"_e14":[0.63,2.09],"_e15":[0,2.1],"_e16":[-0.63,2.09],"_e17":[-1.25,2.05],"_e18":[-1.85,2],"_e19":[-2.44,1.92],"_e20":[-3,1.82],"_e21":[-3.53,1.7],"_e22":[-4.01,1.56],"_e23":[-4.46,1.41],"_e24":[-4.85,1.23],"_e25":[-5.2,1.05],"_e26":[-5.48,0.85],"_e27":[-5.71,0.65],"_e28":[-5.87,0.44],"_e29":[-5.97,0.22],"_e30":[-6,0],"_e31":[-5.97,-0.22],"_e32":[-5.87,-0.44],"_e33":[-5.71,-0.65],"_e34":[-5.48,-0.85],"_e35":[-5.2,-1.05],"_e36":[-4.85,-1.23],"_e37":[-4.46,-1.41],"_e38":[-4.01,-1.56],"_e39":[-3.53,-1.7],"_e40":[-3,-1.82],"_e41":[-2.44,-1.92],"_e42":[-1.85,-2],"_e43":[-1.25,-2.05],"_e44":[-0.63,-2.09],"_e45":[0,-2.1],"_e46":[0.63,-2.09],"_e47":[1.25,-2.05],"_e48":[1.85,-2],"_e49":[2.44,-1.92],"_e50":[3,-1.82],"_e51":[3.53,-1.7],"_e52":[4.01,-1.56],"_e53":[4.46,-1.41],"_e54":[4.85,-1.23],"_e55":[5.2,-1.05],"_e56":[5.48,-0.85],"_e57":[5.71,-0.65],"_e58":[5.87,-0.44],"_e59":[5.97,-0.22],"_e60":[6,0],"V":[0,8],"_O":[0,0],"_l":[-6,0],"_r":[6,0]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["V","_l"],["V","_r"],["V","_O","dash"],["_O","_r","dash"]],"k3":1,"len":[["_O","_r","6 cm"],["V","_r","10 cm"]],"w":300}
@opts
A) $120\pi\ \text{cm}^3$
B) $96\pi\ \text{cm}^3$
C) $288\pi\ \text{cm}^3$
D) $60\pi\ \text{cm}^3$
E) $160\pi\ \text{cm}^3$
@ans B
@idea
Piden el volumen del cono, $V = \dfrac{\pi r^2 h}{3}$, pero te dan la **generatriz**, no la altura. Primero se halla $h$ con $g^2 = r^2 + h^2$ (tarjeta **Cono**).
@trad
Altura: $h = \sqrt{10^2 - 6^2} = \sqrt{64} = 8$ cm.

$$V = \frac{\pi \cdot 6^2 \cdot 8}{3} = \frac{288\pi}{3} = 96\pi\ \text{cm}^3$$

**Respuesta: $96\pi\ \text{cm}^3$ (B).** La alternativa $120\pi$ usa la generatriz como altura y $60\pi$ es el área lateral.
@fast
La terna $6\text{-}8\text{-}10$ (el doble de $3\text{-}4\text{-}5$) da $h = 8$ sin cuentas. Luego $V = \dfrac{36 \cdot 8}{3}\pi = 12 \cdot 8\pi = 96\pi$.

@ejercicio
id: ge-solidos-e04
nivel: 2
@q
Una pirámide cuadrangular regular tiene 10 m de arista básica y su apotema mide 13 m. ¿Cuál es su volumen?

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[14.5,3],"D":[4.5,3],"V":[7.25,13.5],"_O":[7.25,1.5],"_M":[5,0]},"seg":[["A","B"],["B","C"],["V","A"],["V","B"],["V","C"],["D","A","dash"],["D","C","dash"],["V","D","dash"],["V","_O","dash"],["V","_M","accent"],["_O","_M","dash"]],"k3":1,"len":[["A","B","10 m"],["V","_M","13 m"]],"w":320}
@opts
A) 1 200 m³
B) 433,3 m³
C) 400 m³
D) 520 m³
E) 300 m³
@ans C
@idea
Se aplica la tarjeta **Pirámide**: el volumen necesita la **altura**, y el dato es la apotema. La altura, la mitad del lado y la apotema forman un triángulo rectángulo.
@trad
Mitad del lado: $\dfrac{10}{2} = 5$. Entonces

$$h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12\ \text{m}$$

Volumen: $V = \dfrac{10^2 \cdot 12}{3} = \dfrac{1\,200}{3} = 400\ \text{m}^3$.

**Respuesta: 400 m³ (C).** Las trampas: 1 200 es olvidar $\dfrac{1}{3}$ y 433,3 sale de usar la apotema 13 como si fuera la altura.
@fast
La terna $5\text{-}12\text{-}13$ aparece de inmediato: $h = 12$. Base $100$, así que $V = \dfrac{100 \cdot 12}{3} = 400$.

@ejercicio
id: ge-solidos-e05
nivel: 2
@q
Una esfera de plomo de 6 cm de radio se funde y con todo el material se fabrican bolitas de 2 cm de radio. ¿Cuántas bolitas se obtienen?

@fig {"t":"geo","pts":{"_e0":[3,0],"_e1":[2.98,0.09],"_e2":[2.93,0.19],"_e3":[2.85,0.28],"_e4":[2.74,0.37],"_e5":[2.6,0.45],"_e6":[2.43,0.53],"_e7":[2.23,0.6],"_e8":[2.01,0.67],"_e9":[1.76,0.73],"_e10":[1.5,0.78],"_e11":[1.22,0.82],"_e12":[0.93,0.86],"_e13":[0.62,0.88],"_e14":[0.31,0.9],"_e15":[0,0.9],"_e16":[-0.31,0.9],"_e17":[-0.62,0.88],"_e18":[-0.93,0.86],"_e19":[-1.22,0.82],"_e20":[-1.5,0.78],"_e21":[-1.76,0.73],"_e22":[-2.01,0.67],"_e23":[-2.23,0.6],"_e24":[-2.43,0.53],"_e25":[-2.6,0.45],"_e26":[-2.74,0.37],"_e27":[-2.85,0.28],"_e28":[-2.93,0.19],"_e29":[-2.98,0.09],"_e30":[-3,0],"_e31":[-2.98,-0.09],"_e32":[-2.93,-0.19],"_e33":[-2.85,-0.28],"_e34":[-2.74,-0.37],"_e35":[-2.6,-0.45],"_e36":[-2.43,-0.53],"_e37":[-2.23,-0.6],"_e38":[-2.01,-0.67],"_e39":[-1.76,-0.73],"_e40":[-1.5,-0.78],"_e41":[-1.22,-0.82],"_e42":[-0.93,-0.86],"_e43":[-0.62,-0.88],"_e44":[-0.31,-0.9],"_e45":[0,-0.9],"_e46":[0.31,-0.9],"_e47":[0.62,-0.88],"_e48":[0.93,-0.86],"_e49":[1.22,-0.82],"_e50":[1.5,-0.78],"_e51":[1.76,-0.73],"_e52":[2.01,-0.67],"_e53":[2.23,-0.6],"_e54":[2.43,-0.53],"_e55":[2.6,-0.45],"_e56":[2.74,-0.37],"_e57":[2.85,-0.28],"_e58":[2.93,-0.19],"_e59":[2.98,-0.09],"_e60":[3,0],"O":[0,0],"_P":[3,0]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["O","_P"]],"k3":1,"circ":[{"c":"O","r":3}],"len":[["O","_P","6 cm"]],"dots":["O"],"w":240}
@opts
A) 3
B) 9
C) 36
D) 81
E) 27
@ans E
@idea
Es un problema de **equivalencia**: al fundir, el volumen total se conserva (tarjeta **Problemas de llenado y de equivalencia**). Los volúmenes de esferas dependen de $r^3$.
@trad
Volumen de la esfera grande: $\dfrac{4}{3}\pi \cdot 6^3 = 288\pi$.

Volumen de cada bolita: $\dfrac{4}{3}\pi \cdot 2^3 = \dfrac{32\pi}{3}$.

$$N = \frac{288\pi}{32\pi/3} = \frac{288 \cdot 3}{32} = 27$$

**Respuesta: 27 (E).** La alternativa 3 es la razón de los radios y 9 la razón de las áreas.
@fast
Las esferas son semejantes con razón de radios $k = \dfrac{6}{2} = 3$, así que los volúmenes están en razón $3^3 = 27$. No hace falta calcular ningún volumen.

@ejercicio
id: ge-solidos-e06
nivel: 2
@q
Un recipiente cilíndrico de 6 cm de radio y 16 cm de altura contiene agua hasta una altura de 10 cm. Se sumerge totalmente una esfera de 3 cm de radio. ¿A qué altura llegará el agua?

@fig {"t":"geo","pts":{"_e0":[6,0],"_e1":[5.97,0.22],"_e2":[5.87,0.44],"_e3":[5.71,0.65],"_e4":[5.48,0.85],"_e5":[5.2,1.05],"_e6":[4.85,1.23],"_e7":[4.46,1.41],"_e8":[4.01,1.56],"_e9":[3.53,1.7],"_e10":[3,1.82],"_e11":[2.44,1.92],"_e12":[1.85,2],"_e13":[1.25,2.05],"_e14":[0.63,2.09],"_e15":[0,2.1],"_e16":[-0.63,2.09],"_e17":[-1.25,2.05],"_e18":[-1.85,2],"_e19":[-2.44,1.92],"_e20":[-3,1.82],"_e21":[-3.53,1.7],"_e22":[-4.01,1.56],"_e23":[-4.46,1.41],"_e24":[-4.85,1.23],"_e25":[-5.2,1.05],"_e26":[-5.48,0.85],"_e27":[-5.71,0.65],"_e28":[-5.87,0.44],"_e29":[-5.97,0.22],"_e30":[-6,0],"_e31":[-5.97,-0.22],"_e32":[-5.87,-0.44],"_e33":[-5.71,-0.65],"_e34":[-5.48,-0.85],"_e35":[-5.2,-1.05],"_e36":[-4.85,-1.23],"_e37":[-4.46,-1.41],"_e38":[-4.01,-1.56],"_e39":[-3.53,-1.7],"_e40":[-3,-1.82],"_e41":[-2.44,-1.92],"_e42":[-1.85,-2],"_e43":[-1.25,-2.05],"_e44":[-0.63,-2.09],"_e45":[0,-2.1],"_e46":[0.63,-2.09],"_e47":[1.25,-2.05],"_e48":[1.85,-2],"_e49":[2.44,-1.92],"_e50":[3,-1.82],"_e51":[3.53,-1.7],"_e52":[4.01,-1.56],"_e53":[4.46,-1.41],"_e54":[4.85,-1.23],"_e55":[5.2,-1.05],"_e56":[5.48,-0.85],"_e57":[5.71,-0.65],"_e58":[5.87,-0.44],"_e59":[5.97,-0.22],"_e60":[6,0],"_e61":[6,16],"_e62":[5.97,16.22],"_e63":[5.87,16.44],"_e64":[5.71,16.65],"_e65":[5.48,16.85],"_e66":[5.2,17.05],"_e67":[4.85,17.23],"_e68":[4.46,17.41],"_e69":[4.01,17.56],"_e70":[3.53,17.7],"_e71":[3,17.82],"_e72":[2.44,17.92],"_e73":[1.85,18],"_e74":[1.25,18.05],"_e75":[0.63,18.09],"_e76":[0,18.1],"_e77":[-0.63,18.09],"_e78":[-1.25,18.05],"_e79":[-1.85,18],"_e80":[-2.44,17.92],"_e81":[-3,17.82],"_e82":[-3.53,17.7],"_e83":[-4.01,17.56],"_e84":[-4.46,17.41],"_e85":[-4.85,17.23],"_e86":[-5.2,17.05],"_e87":[-5.48,16.85],"_e88":[-5.71,16.65],"_e89":[-5.87,16.44],"_e90":[-5.97,16.22],"_e91":[-6,16],"_e92":[-5.97,15.78],"_e93":[-5.87,15.56],"_e94":[-5.71,15.35],"_e95":[-5.48,15.15],"_e96":[-5.2,14.95],"_e97":[-4.85,14.77],"_e98":[-4.46,14.59],"_e99":[-4.01,14.44],"_e100":[-3.53,14.3],"_e101":[-3,14.18],"_e102":[-2.44,14.08],"_e103":[-1.85,14],"_e104":[-1.25,13.95],"_e105":[-0.63,13.91],"_e106":[0,13.9],"_e107":[0.63,13.91],"_e108":[1.25,13.95],"_e109":[1.85,14],"_e110":[2.44,14.08],"_e111":[3,14.18],"_e112":[3.53,14.3],"_e113":[4.01,14.44],"_e114":[4.46,14.59],"_e115":[4.85,14.77],"_e116":[5.2,14.95],"_e117":[5.48,15.15],"_e118":[5.71,15.35],"_e119":[5.87,15.56],"_e120":[5.97,15.78],"_e121":[6,16],"_l":[-6,0],"_lt":[-6,16],"_r":[6,0],"_rt":[6,16],"_O":[0,0],"_e122":[6,10],"_e123":[5.97,10.22],"_e124":[5.87,10.44],"_e125":[5.71,10.65],"_e126":[5.48,10.85],"_e127":[5.2,11.05],"_e128":[4.85,11.23],"_e129":[4.46,11.41],"_e130":[4.01,11.56],"_e131":[3.53,11.7],"_e132":[3,11.82],"_e133":[2.44,11.92],"_e134":[1.85,12],"_e135":[1.25,12.05],"_e136":[0.63,12.09],"_e137":[0,12.1],"_e138":[-0.63,12.09],"_e139":[-1.25,12.05],"_e140":[-1.85,12],"_e141":[-2.44,11.92],"_e142":[-3,11.82],"_e143":[-3.53,11.7],"_e144":[-4.01,11.56],"_e145":[-4.46,11.41],"_e146":[-4.85,11.23],"_e147":[-5.2,11.05],"_e148":[-5.48,10.85],"_e149":[-5.71,10.65],"_e150":[-5.87,10.44],"_e151":[-5.97,10.22],"_e152":[-6,10],"_e153":[-5.97,9.78],"_e154":[-5.87,9.56],"_e155":[-5.71,9.35],"_e156":[-5.48,9.15],"_e157":[-5.2,8.95],"_e158":[-4.85,8.77],"_e159":[-4.46,8.59],"_e160":[-4.01,8.44],"_e161":[-3.53,8.3],"_e162":[-3,8.18],"_e163":[-2.44,8.08],"_e164":[-1.85,8],"_e165":[-1.25,7.95],"_e166":[-0.63,7.91],"_e167":[0,7.9],"_e168":[0.63,7.91],"_e169":[1.25,7.95],"_e170":[1.85,8],"_e171":[2.44,8.08],"_e172":[3,8.18],"_e173":[3.53,8.3],"_e174":[4.01,8.44],"_e175":[4.46,8.59],"_e176":[4.85,8.77],"_e177":[5.2,8.95],"_e178":[5.48,9.15],"_e179":[5.71,9.35],"_e180":[5.87,9.56],"_e181":[5.97,9.78],"_e182":[6,10],"_ws":[0,10],"_c":[0,3],"_la":[-6,10],"_ra":[6,10]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["_e61","_e62"],["_e62","_e63"],["_e63","_e64"],["_e64","_e65"],["_e65","_e66"],["_e66","_e67"],["_e67","_e68"],["_e68","_e69"],["_e69","_e70"],["_e70","_e71"],["_e71","_e72"],["_e72","_e73"],["_e73","_e74"],["_e74","_e75"],["_e75","_e76"],["_e76","_e77"],["_e77","_e78"],["_e78","_e79"],["_e79","_e80"],["_e80","_e81"],["_e81","_e82"],["_e82","_e83"],["_e83","_e84"],["_e84","_e85"],["_e85","_e86"],["_e86","_e87"],["_e87","_e88"],["_e88","_e89"],["_e89","_e90"],["_e90","_e91"],["_e91","_e92"],["_e92","_e93"],["_e93","_e94"],["_e94","_e95"],["_e95","_e96"],["_e96","_e97"],["_e97","_e98"],["_e98","_e99"],["_e99","_e100"],["_e100","_e101"],["_e101","_e102"],["_e102","_e103"],["_e103","_e104"],["_e104","_e105"],["_e105","_e106"],["_e106","_e107"],["_e107","_e108"],["_e108","_e109"],["_e109","_e110"],["_e110","_e111"],["_e111","_e112"],["_e112","_e113"],["_e113","_e114"],["_e114","_e115"],["_e115","_e116"],["_e116","_e117"],["_e117","_e118"],["_e118","_e119"],["_e119","_e120"],["_e120","_e121"],["_l","_lt"],["_r","_rt"],["_O","_r","dash"],["_e122","_e123"],["_e123","_e124"],["_e126","_e127"],["_e127","_e128"],["_e130","_e131"],["_e131","_e132"],["_e134","_e135"],["_e135","_e136"],["_e138","_e139"],["_e139","_e140"],["_e142","_e143"],["_e143","_e144"],["_e146","_e147"],["_e147","_e148"],["_e150","_e151"],["_e151","_e152"],["_e152","_e153"],["_e153","_e154"],["_e154","_e155"],["_e155","_e156"],["_e156","_e157"],["_e157","_e158"],["_e158","_e159"],["_e159","_e160"],["_e160","_e161"],["_e161","_e162"],["_e162","_e163"],["_e163","_e164"],["_e164","_e165"],["_e165","_e166"],["_e166","_e167"],["_e167","_e168"],["_e168","_e169"],["_e169","_e170"],["_e170","_e171"],["_e171","_e172"],["_e172","_e173"],["_e173","_e174"],["_e174","_e175"],["_e175","_e176"],["_e176","_e177"],["_e177","_e178"],["_e178","_e179"],["_e179","_e180"],["_e180","_e181"],["_e181","_e182"]],"k3":1,"circ":[{"c":"_c","r":3}],"fill":[["_l","_r","_ra","_la"]],"len":[["_O","_r","6 cm"],["_r","_rt","16 cm"]],"txt":[{"at":[0,-5],"t":"agua: 10 cm"}],"w":300,"dots":["_O"]}
@opts
A) 10,5 cm
B) 12 cm
C) 11 cm
D) 13 cm
E) 16 cm
@ans C
@idea
Con un cuerpo sumergido, el agua sube un volumen igual al del cuerpo: $V_{\text{esfera}} = A_{\text{base}} \cdot \Delta h$ (tarjeta **Problemas de llenado y de equivalencia**).
@trad
Volumen de la esfera: $\dfrac{4}{3}\pi \cdot 3^3 = 36\pi\ \text{cm}^3$.

Área de la base del cilindro: $\pi \cdot 6^2 = 36\pi\ \text{cm}^2$.

$$\Delta h = \frac{36\pi}{36\pi} = 1\ \text{cm}$$

La nueva altura es $10 + 1 = 11$ cm (menor que 16, no se derrama).

**Respuesta: 11 cm (C).** La alternativa 12 sale de usar el diámetro 6 como subida del nivel.
@fast
Los $\pi$ y el 36 se cancelan. Comprobación rápida: el agua que sube ocupa una capa de 36π de base y 1 de altura, igual al volumen de la esfera.

@ejercicio
id: ge-solidos-e07
nivel: 3
@q
En un cubo de 12 cm de arista se unen los centros de sus seis caras y se forma un octaedro (dos pirámides cuadrangulares unidas por la base). ¿Cuál es el volumen del octaedro?

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"C":[17.4,3.6],"D":[5.4,3.6],"E":[0,12],"F":[12,12],"G":[17.4,15.6],"H":[5.4,15.6],"_T":[8.7,13.8],"_Bt":[8.7,1.8],"_F":[6,6],"_K":[11.4,9.6],"_L":[2.7,7.8],"_Rr":[14.7,7.8]},"seg":[["A","B"],["B","C"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["A","D","dash"],["D","C","dash"],["D","H","dash"],["_T","_F","accent"],["_T","_Rr","accent"],["_T","_K","accent"],["_T","_L","accent"],["_Bt","_F","accent"],["_Bt","_Rr","accent"],["_Bt","_K","accent"],["_Bt","_L","accent"],["_F","_Rr","accent"],["_Rr","_K","accent"],["_K","_L","accent"],["_L","_F","accent"]],"k3":1,"len":[["A","B","12 cm"]],"dots":["_T","_Bt","_F","_K","_L","_Rr"],"w":320}
@opts
A) 288 cm³
B) 576 cm³
C) 144 cm³
D) 432 cm³
E) 864 cm³
@ans A
@idea
El octaedro son **dos pirámides** de base cuadrada y la misma altura (tarjeta **Pirámide**). La base es el cuadrado que une los centros de las caras laterales; su lado es la diagonal de un cuadrado de 6.
@trad
La base de cada pirámide es el cuadrado que une los centros de las cuatro caras laterales. Su lado es la hipotenusa de un triángulo rectángulo de catetos 6 y 6: $6\sqrt{2}$. Área de la base: $(6\sqrt{2})^2 = 72$.

La altura de cada pirámide va del centro del cubo al centro de una cara: $h = 6$.

$$V = 2 \cdot \frac{72 \cdot 6}{3} = 2 \cdot 144 = 288\ \text{cm}^3$$

**Respuesta: 288 cm³ (A).** La alternativa 144 es una sola pirámide.
@fast
El octaedro de los centros de las caras ocupa siempre $\dfrac{1}{6}$ del cubo: $\dfrac{12^3}{6} = \dfrac{1\,728}{6} = 288$.

@ejercicio
id: ge-solidos-e08
nivel: 3
@q
Un depósito de agua tiene forma de cono invertido (con el vértice hacia abajo), con 8 m de altura y 3 m de radio en la boca. Contiene agua hasta 4 m de altura, medidos desde el vértice. ¿Cuántos litros de agua tiene? (Recuerda: $1\ \text{m}^3 = 1\,000$ L.)

@fig {"t":"geo","pts":{"_e0":[3,8],"_e1":[2.98,8.11],"_e2":[2.93,8.22],"_e3":[2.85,8.32],"_e4":[2.74,8.43],"_e5":[2.6,8.53],"_e6":[2.43,8.62],"_e7":[2.23,8.7],"_e8":[2.01,8.78],"_e9":[1.76,8.85],"_e10":[1.5,8.91],"_e11":[1.22,8.96],"_e12":[0.93,9],"_e13":[0.62,9.03],"_e14":[0.31,9.04],"_e15":[0,9.05],"_e16":[-0.31,9.04],"_e17":[-0.62,9.03],"_e18":[-0.93,9],"_e19":[-1.22,8.96],"_e20":[-1.5,8.91],"_e21":[-1.76,8.85],"_e22":[-2.01,8.78],"_e23":[-2.23,8.7],"_e24":[-2.43,8.62],"_e25":[-2.6,8.53],"_e26":[-2.74,8.43],"_e27":[-2.85,8.32],"_e28":[-2.93,8.22],"_e29":[-2.98,8.11],"_e30":[-3,8],"_e31":[-2.98,7.89],"_e32":[-2.93,7.78],"_e33":[-2.85,7.68],"_e34":[-2.74,7.57],"_e35":[-2.6,7.48],"_e36":[-2.43,7.38],"_e37":[-2.23,7.3],"_e38":[-2.01,7.22],"_e39":[-1.76,7.15],"_e40":[-1.5,7.09],"_e41":[-1.22,7.04],"_e42":[-0.93,7],"_e43":[-0.62,6.97],"_e44":[-0.31,6.96],"_e45":[0,6.95],"_e46":[0.31,6.96],"_e47":[0.62,6.97],"_e48":[0.93,7],"_e49":[1.22,7.04],"_e50":[1.5,7.09],"_e51":[1.76,7.15],"_e52":[2.01,7.22],"_e53":[2.23,7.3],"_e54":[2.43,7.38],"_e55":[2.6,7.48],"_e56":[2.74,7.57],"_e57":[2.85,7.68],"_e58":[2.93,7.78],"_e59":[2.98,7.89],"_e60":[3,8],"V":[0,0],"_l":[-3,8],"_r":[3,8],"_e61":[1.5,4],"_e62":[1.48,4.08],"_e63":[1.43,4.16],"_e64":[1.34,4.24],"_e65":[1.21,4.31],"_e66":[1.06,4.37],"_e67":[0.88,4.42],"_e68":[0.68,4.47],"_e69":[0.46,4.5],"_e70":[0.23,4.52],"_e71":[0,4.53],"_e72":[-0.23,4.52],"_e73":[-0.46,4.5],"_e74":[-0.68,4.47],"_e75":[-0.88,4.42],"_e76":[-1.06,4.37],"_e77":[-1.21,4.31],"_e78":[-1.34,4.24],"_e79":[-1.43,4.16],"_e80":[-1.48,4.08],"_e81":[-1.5,4],"_e82":[-1.48,3.92],"_e83":[-1.43,3.84],"_e84":[-1.34,3.76],"_e85":[-1.21,3.69],"_e86":[-1.06,3.63],"_e87":[-0.88,3.58],"_e88":[-0.68,3.53],"_e89":[-0.46,3.5],"_e90":[-0.23,3.48],"_e91":[0,3.48],"_e92":[0.23,3.48],"_e93":[0.46,3.5],"_e94":[0.68,3.53],"_e95":[0.88,3.58],"_e96":[1.06,3.63],"_e97":[1.21,3.69],"_e98":[1.34,3.76],"_e99":[1.43,3.84],"_e100":[1.48,3.92],"_e101":[1.5,4],"_ql":[-1.5,4],"_qr":[1.5,4],"_h0":[0,8],"_c":[0,4]},"seg":[["_e0","_e1"],["_e1","_e2"],["_e4","_e5"],["_e5","_e6"],["_e8","_e9"],["_e9","_e10"],["_e12","_e13"],["_e13","_e14"],["_e16","_e17"],["_e17","_e18"],["_e20","_e21"],["_e21","_e22"],["_e24","_e25"],["_e25","_e26"],["_e28","_e29"],["_e29","_e30"],["_e30","_e31"],["_e31","_e32"],["_e32","_e33"],["_e33","_e34"],["_e34","_e35"],["_e35","_e36"],["_e36","_e37"],["_e37","_e38"],["_e38","_e39"],["_e39","_e40"],["_e40","_e41"],["_e41","_e42"],["_e42","_e43"],["_e43","_e44"],["_e44","_e45"],["_e45","_e46"],["_e46","_e47"],["_e47","_e48"],["_e48","_e49"],["_e49","_e50"],["_e50","_e51"],["_e51","_e52"],["_e52","_e53"],["_e53","_e54"],["_e54","_e55"],["_e55","_e56"],["_e56","_e57"],["_e57","_e58"],["_e58","_e59"],["_e59","_e60"],["V","_l"],["V","_r"],["_e61","_e62"],["_e62","_e63"],["_e65","_e66"],["_e66","_e67"],["_e69","_e70"],["_e70","_e71"],["_e73","_e74"],["_e74","_e75"],["_e77","_e78"],["_e78","_e79"],["_e81","_e82"],["_e82","_e83"],["_e83","_e84"],["_e84","_e85"],["_e85","_e86"],["_e86","_e87"],["_e87","_e88"],["_e88","_e89"],["_e89","_e90"],["_e90","_e91"],["_e91","_e92"],["_e92","_e93"],["_e93","_e94"],["_e94","_e95"],["_e95","_e96"],["_e96","_e97"],["_e97","_e98"],["_e98","_e99"],["_e99","_e100"],["_e100","_e101"],["V","_h0","dash"]],"k3":1,"fill":[["V","_ql","_qr"]],"len":[["_h0","_r","3 m"]],"txt":[{"at":[0.9,2],"t":"4 m"},{"at":[-1,5.5],"t":"8 m"}],"w":300}
@opts
A) $1\,500\pi$ L
B) $6\,000\pi$ L
C) $12\,000\pi$ L
D) $3\,000\pi$ L
E) $9\,000\pi$ L
@ans D
@idea
El agua forma un **cono pequeño semejante** al depósito. La altura del agua es la mitad de la total: $k = \dfrac{1}{2}$, y los volúmenes están en razón $k^3$ (tarjeta **Problemas de llenado y de equivalencia**, sólidos semejantes).
@trad
Con $k = \dfrac{4}{8} = \dfrac{1}{2}$, el radio del agua en la superficie es $\dfrac{3}{2} = 1{,}5$ m.

$$V_{\text{agua}} = \frac{\pi (1{,}5)^2 \cdot 4}{3} = \frac{\pi \cdot 2{,}25 \cdot 4}{3} = 3\pi\ \text{m}^3$$

En litros: $3\pi \cdot 1\,000 = 3\,000\pi$.

**Respuesta: $3\,000\pi$ L (D).** La alternativa $12\,000\pi$ es la mitad del volumen total ($24\pi\ \text{m}^3$), error clásico: la mitad de la altura **no** es la mitad del volumen.
@fast
Volumen total: $\dfrac{\pi \cdot 9 \cdot 8}{3} = 24\pi\ \text{m}^3$. El agua es $k^3 = \dfrac{1}{8}$ de eso: $\dfrac{24\pi}{8} = 3\pi\ \text{m}^3 = 3\,000\pi$ L.
