@leccion ge-triangulos
titulo: Triángulos
resumen: Aprenderás a calcular ángulos y lados de un triángulo con la suma de ángulos, el ángulo exterior, los triángulos notables y Pitágoras, y a reconocer sus líneas y puntos notables. Es el tema de Geometría que más aparece en el examen de la UNCP.
prerrequisitos: nv-proporcion

@examen
En casi todos los exámenes de la UNCP hay entre una y tres preguntas de triángulos. Se repiten estos modelos:

- **Hallar un ángulo o un lado «x»** en una figura con varios triángulos. Se resuelve con suma de ángulos, ángulo exterior y triángulos isósceles.
- **Triángulos notables (30°-60°, 45°-45°, 37°-53°)** escondidos en la figura: te dan un lado y piden otro, o un área.
- **Mediana y baricentro:** longitud de una mediana, área de una región sombreada, razón 2 : 1.
- **Triángulo rectángulo y Pitágoras** en un contexto (rampas, postes, caminos, terrenos).
- **Líneas notables:** ángulo entre bisectrices, entre altura y bisectriz, mediana relativa a la hipotenusa.

La figura casi nunca está a escala en el examen: **no midas con la vista, razona con las propiedades**.

@teoria Clasificación y suma de ángulos
Un **triángulo** tiene 3 lados, 3 vértices y 3 ángulos interiores. Se clasifica de dos maneras:

| Por sus lados | Cómo es |
|---|---|
| Equilátero | 3 lados iguales (y 3 ángulos de 60°) |
| Isósceles | 2 lados iguales; los ángulos opuestos a ellos también son iguales |
| Escaleno | 3 lados distintos |

| Por sus ángulos | Cómo es |
|---|---|
| Acutángulo | 3 ángulos menores que 90° |
| Rectángulo | 1 ángulo de 90° (los lados que lo forman son los **catetos**; el opuesto es la **hipotenusa**) |
| Obtusángulo | 1 ángulo mayor que 90° |

@fig {"t":"geo","pts":{"_a1":[0,0],"_a2":[4,0],"_a3":[2,3.46],"_b1":[6,0],"_b2":[10,0],"_b3":[8,4.5],"_c1":[12,0],"_c2":[17,0],"_c3":[13.5,3.5]},"seg":[["_a1","_a2"],["_a2","_a3"],["_a3","_a1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b1"],["_c1","_c2"],["_c2","_c3"],["_c3","_c1"]],"tick":[["_a1","_a2",1],["_a2","_a3",1],["_a3","_a1",1],["_b2","_b3",1],["_b3","_b1",1]],"txt":[{"at":[2,-0.8],"t":"Equilátero"},{"at":[8,-0.8],"t":"Isósceles"},{"at":[14.5,-0.8],"t":"Escaleno"}],"w":420}

La propiedad más usada del tema: **los tres ángulos interiores suman 180°**.

$$\alpha + \beta + \theta = 180^\circ$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,0],"C":[4.15,4.94]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"α"},{"v":"B","a":"C","b":"A","t":"β"},{"v":"C","a":"A","b":"B","t":"θ"}],"txt":[{"at":[3.5,-1.2],"t":"α + β + θ = 180°"}],"w":300}

> **Ejemplo:** si dos ángulos de un triángulo miden $50^\circ$ y $60^\circ$, el tercero mide $180^\circ - 110^\circ = 70^\circ$.

> **Recuerda:** en un triángulo isósceles, los ángulos de la base son iguales. Si el ángulo del vértice mide $40^\circ$, cada ángulo de la base mide $\dfrac{180^\circ - 40^\circ}{2} = 70^\circ$.

@teoria Ángulo exterior
El **ángulo exterior** se forma al prolongar un lado. Mira la figura: el lado BC se prolongó hasta D y el ángulo $x$ es exterior en C.

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,0],"C":[4.15,4.94],"D":[3.01,6.92]},"seg":[["A","B"],["B","D"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"50°"},{"v":"B","a":"C","b":"A","t":"60°"},{"v":"C","a":"D","b":"A","t":"x"}],"txt":[{"at":[3.5,-1.2],"t":"x = 50° + 60° = 110°"}],"w":300}

**Propiedad:** el ángulo exterior es igual a la **suma de los dos ángulos interiores no adyacentes**.

$$x = \alpha + \beta$$

> **Ejemplo:** con $\alpha = 50^\circ$ y $\beta = 60^\circ$, el ángulo exterior en C mide $x = 110^\circ$. Se comprueba: el interior en C es $70^\circ$ y $70^\circ + 110^\circ = 180^\circ$ (son suplementarios).

> **Truco:** los tres ángulos exteriores (uno por vértice) siempre suman $360^\circ$.

@teoria Desigualdad triangular y lados opuestos
No con cualquier terna de números se puede armar un triángulo. En un triángulo de lados $a$, $b$ y $c$, cada lado es **menor que la suma** y **mayor que la diferencia** de los otros dos:

$$|b - c| < a < b + c$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,0],"C":[2.71,4.2]},"seg":[["A","B"],["B","C"],["C","A"]],"len":[["A","B","7"],["B","C","6"],["C","A","5"]],"w":300}

> **Ejemplo:** si dos lados miden 4 y 9, el tercer lado $x$ cumple $9 - 4 < x < 9 + 4$, es decir $5 < x < 13$. Los valores enteros son 6, 7, 8, 9, 10, 11 y 12.

> **Ojo:** los extremos **no** se incluyen. Con lados 4, 9 y 13 los tres puntos quedarían en una sola recta y no hay triángulo.

Otra propiedad: **a mayor lado se opone mayor ángulo**, y al revés. En la figura de lados 5, 6 y 7, el ángulo más grande es el opuesto al lado de 7.

@teoria Líneas notables del triángulo
Son segmentos que parten de un vértice o de un lado. Aprende a distinguirlas:

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"H":[2.5,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","H","dash"]],"ang":[{"v":"H","a":"B","b":"C","right":true}],"len":[["C","H","h"]],"w":260,"cap":"Altura CH"}

- **Altura:** desde un vértice, **perpendicular** al lado opuesto (o a su prolongación).

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"M":[4,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","M","dash"]],"tick":[["A","M",1],["M","B",1]],"w":260,"cap":"Mediana CM"}

- **Mediana:** desde un vértice hasta el **punto medio** del lado opuesto. Lo divide en dos partes iguales.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"D":[3.5,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","D","dash"]],"ang":[{"v":"C","a":"A","b":"D","t":"α"},{"v":"C","a":"D","b":"B","t":"α"}],"w":260,"cap":"Bisectriz CD"}

- **Bisectriz:** divide a un ángulo en **dos ángulos iguales**.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"_m":[4,0],"_p":[4,5],"P":[4,3]},"seg":[["A","B"],["_m","_p","dash"],["P","A","dash"],["P","B","dash"]],"tick":[["A","_m",1],["_m","B",1],["P","A",2],["P","B",2]],"ang":[{"v":"_m","a":"B","b":"_p","right":true}],"dots":["P"],"w":260,"cap":"Mediatriz de AB: PA = PB"}

- **Mediatriz:** recta **perpendicular a un lado por su punto medio**. Cada punto de la mediatriz está a igual distancia de los extremos del lado.

> **Ojo:** la altura y la mediana son segmentos que **salen del vértice**; la mediatriz es una recta que no tiene por qué pasar por el vértice opuesto.

@teoria Puntos notables
Las tres líneas de un mismo tipo se cortan en un solo punto. Ese punto tiene nombre y propiedades:

| Líneas | Punto | Propiedad |
|---|---|---|
| 3 bisectrices | **Incentro** (I) | Es el centro de la circunferencia **inscrita**; siempre está dentro del triángulo |
| 3 mediatrices | **Circuncentro** (O) | Es el centro de la circunferencia **circunscrita** (equidista de los 3 vértices) |
| 3 medianas | **Baricentro** (G) | Es el centro de gravedad; divide a cada mediana en razón $2:1$ |
| 3 alturas | **Ortocentro** (H) | Dentro si es acutángulo, en el vértice del ángulo recto si es rectángulo, fuera si es obtusángulo |

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"I":[3.13,2.02]},"seg":[["A","B"],["B","C"],["C","A"],["A","I","dash"],["B","I","dash"],["C","I","dash"]],"circ":[{"c":"I","r":2.02}],"dots":["I"],"w":260,"cap":"Incentro I (bisectrices)"}

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"O":[4,1.5]},"seg":[["A","B"],["B","C"],["C","A"]],"circ":[{"c":"O","r":4.27}],"dots":["O"],"w":280,"cap":"Circuncentro O (mediatrices)"}

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"G":[3.5,1.83],"_m1":[4,0],"_m2":[5.25,2.75],"_m3":[1.25,2.75]},"seg":[["A","B"],["B","C"],["C","A"],["C","_m1","dash"],["A","_m2","dash"],["B","_m3","dash"]],"dots":["G"],"w":260,"cap":"Baricentro G (medianas)"}

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"H":[2.5,2.5],"_h1":[2.5,0],"_h2":[4,4],"_h3":[1.37,3.01]},"seg":[["A","B"],["B","C"],["C","A"],["C","_h1","dash"],["A","_h2","dash"],["B","_h3","dash"]],"dots":["H"],"w":260,"cap":"Ortocentro H (alturas)"}

> **Ejemplo:** si la mediana AM mide 12, el baricentro G cumple $AG = \dfrac{2}{3}(12) = 8$ y $GM = 4$. El área de un triángulo se reparte en **6 partes iguales** por sus tres medianas.

> **Truco:** en el triángulo equilátero, los cuatro puntos notables coinciden en un solo punto.

**Ángulos entre líneas notables.** Estas relaciones se repiten en el examen:

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[3.26,5.65],"I":[3.57,2.06]},"seg":[["A","B"],["B","C"],["C","A"],["B","I","dash"],["C","I","dash"],["A","I","dash"]],"ang":[{"v":"A","a":"B","b":"C","t":"60°"},{"v":"I","a":"B","b":"C","t":"120°"}],"w":300,"cap":"∠BIC = 90° + A/2"}

- **Entre dos bisectrices interiores** (BI y CI) el ángulo mide $\angle BIC = 90^\circ + \dfrac{A}{2}$.
- **Entre dos bisectrices exteriores** el ángulo mide $90^\circ - \dfrac{A}{2}$.
- **Entre la altura y la bisectriz** que parten del mismo vértice (A) mide $x = \dfrac{|B - C|}{2}$.

@fig {"t":"geo","pts":{"A":[1.39,3.82],"B":[0,0],"C":[8,0],"H":[1.39,0],"D":[2.78,0]},"seg":[["B","C"],["A","B"],["A","C"],["A","H","dash"],["A","D","dash"]],"ang":[{"v":"A","a":"H","b":"D","t":"x"},{"v":"H","a":"C","b":"A","right":true}],"txt":[{"at":[4,-1.2],"t":"x = (70° − 30°)/2 = 20°"}],"w":280}

> **Ejemplo:** si $A = 60^\circ$, el ángulo entre las bisectrices de B y C mide $90^\circ + 30^\circ = 120^\circ$. Si $B = 70^\circ$ y $C = 30^\circ$, el ángulo entre la altura y la bisectriz desde A mide $\dfrac{70^\circ - 30^\circ}{2} = 20^\circ$.

@teoria Congruencia, base media y mediana a la hipotenusa
**Congruencia.** Dos triángulos son congruentes (iguales en forma y tamaño) si cumplen uno de estos criterios:

- **LAL:** dos lados y el ángulo que forman.
- **ALA:** dos ángulos y el lado entre ellos.
- **LLL:** los tres lados.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[1.5,3.5],"D":[7,0],"E":[12,0],"F":[8.5,3.5]},"seg":[["A","B"],["B","C"],["C","A"],["D","E"],["E","F"],["F","D"]],"tick":[["A","B",1],["D","E",1],["B","C",2],["E","F",2],["C","A",3],["F","D",3]],"w":380,"cap":"△ABC ≅ △DEF (LLL)"}

> **Ejemplo:** dos triángulos con lados 5, 6 y 7 son congruentes por LLL. Los ángulos opuestos a lados iguales también son iguales.

**Base media.** El segmento que une los puntos medios de dos lados es **paralelo al tercer lado** y mide **su mitad**.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"M":[1.25,2.75],"N":[5.25,2.75]},"seg":[["A","B"],["B","C"],["C","A"],["M","N","accent"]],"tick":[["A","M",1],["M","C",1],["B","N",2],["N","C",2]],"len":[["A","B","2b"],["M","N","b"]],"dots":["M","N"],"w":280,"cap":"MN ∥ AB y MN = AB/2"}

> **Ejemplo:** si $AB = 18$ y M, N son puntos medios de AC y BC, entonces $MN \parallel AB$ y $MN = 9$. El perímetro del triángulo pequeño es la mitad del perímetro del grande.

**Mediana relativa a la hipotenusa.** En un triángulo rectángulo, la mediana que va al punto medio de la hipotenusa **mide la mitad de la hipotenusa**.

@fig {"t":"geo","pts":{"A":[0,5],"B":[0,0],"C":[12,0],"M":[6,2.5]},"seg":[["A","B"],["B","C"],["C","A"],["B","M","dash"]],"tick":[["A","M",1],["M","C",1],["B","M",1]],"ang":[{"v":"B","a":"C","b":"A","right":true}],"len":[["A","C","13"],["B","M","6,5"]],"dots":["M"],"w":300,"cap":"BM = AC/2"}

> **Ejemplo:** en el triángulo de catetos 5 y 12 la hipotenusa mide 13, así que $BM = 6{,}5$. Además $MA = MB = MC$: el punto M es el circuncentro.

@teoria Triángulos notables y teorema de Pitágoras
**Teorema de Pitágoras.** En un triángulo rectángulo, la suma de los cuadrados de los catetos es igual al cuadrado de la hipotenusa:

$$a^2 + b^2 = c^2$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,3]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","a"],["B","C","b"],["A","C","c"]],"txt":[{"at":[2,-1],"t":"a² + b² = c²"}],"w":260}

> **Ejemplo:** catetos 9 y 12: $c^2 = 81 + 144 = 225$, entonces $c = 15$.

Ternas pitagóricas que debes reconocer al instante: $(3;4;5)$, $(5;12;13)$, $(8;15;17)$, $(7;24;25)$ y sus múltiplos, como $(6;8;10)$ o $(9;12;15)$.

**Triángulos notables.** Son rectángulos con ángulos conocidos. Sus lados guardan siempre la misma proporción; solo cambia la constante $k$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[3.46,0],"C":[3.46,2]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"30°"},{"v":"C","a":"A","b":"B","t":"60°"},{"v":"B","a":"C","b":"A","right":true}],"len":[["B","C","k"],["A","B","k√3"],["A","C","2k"]],"w":260,"cap":"30°-60°: lados k, k√3, 2k"}

@fig {"t":"geo","pts":{"A":[0,0],"B":[3,0],"C":[3,3]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"45°"},{"v":"C","a":"A","b":"B","t":"45°"},{"v":"B","a":"C","b":"A","right":true}],"len":[["B","C","k"],["A","B","k"],["A","C","k√2"]],"w":240,"cap":"45°-45°: lados k, k, k√2"}

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,3]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"37°"},{"v":"C","a":"A","b":"B","t":"53°"},{"v":"B","a":"C","b":"A","right":true}],"len":[["B","C","3k"],["A","B","4k"],["A","C","5k"]],"w":260,"cap":"37°-53°: lados 3k, 4k, 5k"}

> **Ejemplo:** un triángulo rectángulo de $30^\circ$ y $60^\circ$ con hipotenusa 10 tiene el cateto menor $5$ (mitad de la hipotenusa) y el cateto mayor $5\sqrt{3}$. Uno de $37^\circ$ y $53^\circ$ con hipotenusa 20 tiene catetos $12$ y $16$ ($k = 4$).

> **Truco:** el cateto que se opone al ángulo menor es el lado menor. En el $30^\circ$-$60^\circ$ el cateto corto es la **mitad** de la hipotenusa.

@formulas
- Suma de ángulos interiores: $\alpha + \beta + \theta = 180^\circ$. Exteriores: suman $360^\circ$.
- Ángulo exterior $=$ suma de los dos interiores no adyacentes.
- Desigualdad triangular: $|b - c| < a < b + c$.
- Baricentro: $AG = \dfrac{2}{3}\,m_a$, $\;GM = \dfrac{1}{3}\,m_a$.
- $\angle BIC = 90^\circ + \dfrac{A}{2}$; entre altura y bisectriz: $\dfrac{|B - C|}{2}$.
- Base media: $MN = \dfrac{AB}{2}$ y $MN \parallel AB$. Mediana a la hipotenusa: $\dfrac{c}{2}$.
- Pitágoras: $a^2 + b^2 = c^2$.
- $30^\circ$-$60^\circ$: $k;\ k\sqrt{3};\ 2k$. $\;45^\circ$-$45^\circ$: $k;\ k;\ k\sqrt{2}$. $\;37^\circ$-$53^\circ$: $3k;\ 4k;\ 5k$.

@errores
- Medir con los ojos: la figura del examen casi nunca está a escala.
- Olvidar que el ángulo exterior es igual a la **suma** de dos interiores, no a uno solo.
- Incluir los extremos en la desigualdad triangular ($|b-c| \le a$ es falso).
- Confundir mediana (al punto medio) con altura (perpendicular) y con bisectriz (divide el ángulo).
- Poner la razón $2:1$ del baricentro al revés: el tramo **largo** es el que toca al vértice.
- En el $30^\circ$-$60^\circ$ asignar $k\sqrt{3}$ al cateto menor; el cateto menor es $k$.
- Usar $\angle BIC = 90^\circ - \dfrac{A}{2}$ con bisectrices interiores (esa es la fórmula de las exteriores).

@ejemplo Ángulo exterior con ecuaciones
@q
En el triángulo ABC de la figura, el ángulo A mide $3x$, el ángulo B mide $x + 20^\circ$ y el ángulo exterior en C mide $6x - 10^\circ$. ¿Cuánto mide el ángulo interior C?

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,0],"C":[2.88,2.88],"D":[1.24,4.04]},"seg":[["A","B"],["B","D"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"3x"},{"v":"B","a":"C","b":"A","t":"x+20°"},{"v":"C","a":"D","b":"A","t":"6x−10°"}],"w":320}
@idea
Se aplica la tarjeta **Ángulo exterior**. El dato que lo delata es que te dan un ángulo exterior y los dos interiores no adyacentes (A y B).
@trad
El ángulo exterior en C es igual a la suma de A y B:

$$6x - 10 = 3x + (x + 20)$$

$$6x - 10 = 4x + 20 \;\Rightarrow\; 2x = 30 \;\Rightarrow\; x = 15$$

El ángulo exterior mide $6(15) - 10 = 80^\circ$. El interior es su suplemento: $180^\circ - 80^\circ = 100^\circ$.

Comprobación con la suma de ángulos: $A = 45^\circ$, $B = 35^\circ$, $C = 100^\circ$ y $45 + 35 + 100 = 180$.

**Respuesta: $100^\circ$.**
@fast
Después de hallar $x = 15$, no hace falta calcular A ni B: el exterior es $80^\circ$ y el interior es lo que le falta para $180^\circ$, o sea $100^\circ$.

@ejemplo Desigualdad triangular
@q
Un cerco triangular tiene dos lados de 9 m y 14 m. Si el tercer lado mide un número entero de metros, ¿cuántos valores puede tomar?

@fig {"t":"geo","pts":{"A":[0,0],"B":[14,0],"C":[4.75,7.64]},"seg":[["A","B"],["B","C"],["C","A"]],"len":[["A","B","14 m"],["C","A","9 m"],["B","C","x"]],"w":320}
@idea
Es la tarjeta **Desigualdad triangular**: te dan dos lados y piden las posibilidades del tercero. La palabra clave es «número entero».
@trad
El tercer lado $x$ cumple $14 - 9 < x < 14 + 9$, es decir $5 < x < 23$.

Los valores enteros son $6, 7, 8, \dots, 22$. Se cuentan: $22 - 6 + 1 = 17$.

**Respuesta: 17 valores.**
@fast
Cuando el triángulo se arma con dos lados dados, la cantidad de enteros posibles es $2 \cdot (\text{lado menor}) - 1 = 2(9) - 1 = 17$.

@ejemplo Triángulo notable en una escalera
@q
Una escalera de 8 m se apoya en una pared vertical y forma $60^\circ$ con el piso. ¿A qué altura de la pared llega y a qué distancia de la pared está su base?

@fig {"t":"geo","pts":{"B":[0,0],"A":[4,0],"C":[0,6.93]},"seg":[["B","A"],["B","C"],["A","C","bold"]],"ang":[{"v":"A","a":"C","b":"B","t":"60°"},{"v":"B","a":"A","b":"C","right":true}],"len":[["A","C","8"],["B","C","h"]],"w":240}
@idea
La pared y el piso forman $90^\circ$, así que es un triángulo rectángulo con un ángulo de $60^\circ$: se usa la tarjeta **Triángulos notables** ($30^\circ$-$60^\circ$). La escalera es la hipotenusa.
@trad
En el triángulo $30^\circ$-$60^\circ$ los lados son $k$, $k\sqrt{3}$ y $2k$. La hipotenusa es $2k = 8$, entonces $k = 4$.

El cateto que se opone a $30^\circ$ (el que está en el piso) mide $k = 4$ m.

El cateto que se opone a $60^\circ$ (la pared) mide $k\sqrt{3} = 4\sqrt{3} \approx 6{,}9$ m.

**Respuesta: llega a $4\sqrt{3}$ m de altura y la base está a 4 m de la pared.**
@fast
Mitad de la hipotenusa: $\dfrac{8}{2} = 4$ es el cateto corto (junto al ángulo de $60^\circ$). El otro es ese valor por $\sqrt{3}$. Comprobación con Pitágoras: $4^2 + (4\sqrt{3})^2 = 16 + 48 = 64 = 8^2$.

@ejercicio
id: ge-triangulos-e01
nivel: 1
diag: si
@q
Un mirador de la plaza de Huancayo tiene forma triangular. Sus ángulos interiores miden $x + 10^\circ$, $2x$ y $3x - 10^\circ$. ¿Cuánto mide el mayor de sus ángulos?

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,0],"C":[4.72,3.96]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"x+10°"},{"v":"B","a":"C","b":"A","t":"2x"},{"v":"C","a":"A","b":"B","t":"3x−10°"}],"w":300}
@opts
A) 60°
B) 80°
C) 75°
D) 90°
E) 70°
@ans B
@idea
Los tres ángulos interiores de un triángulo suman $180^\circ$ (tarjeta **Clasificación y suma de ángulos**). Se plantea una ecuación con los tres datos.
@trad
Suma de ángulos interiores:

$$(x + 10) + 2x + (3x - 10) = 180 \;\Rightarrow\; 6x = 180 \;\Rightarrow\; x = 30$$

Los ángulos miden $40^\circ$, $60^\circ$ y $80^\circ$. El mayor es $80^\circ$.

**Respuesta: 80° (B).** El valor 60° es $2x$, y 90° sale de olvidar el «$-10$».
@fast
Los términos $+10$ y $-10$ se cancelan, quedan $6x = 180$. El mayor es el de coeficiente mayor: $3x - 10 = 90 - 10 = 80$.

@ejercicio
id: ge-triangulos-e02
nivel: 1
@q
Dos lados de un terreno triangular miden 5 m y 12 m. Si el tercer lado mide un número entero de metros, ¿cuál es el mayor perímetro posible del terreno?

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"C":[2.5,4.33]},"seg":[["A","B"],["B","C"],["C","A"]],"len":[["A","B","12"],["C","A","5"],["B","C","x"]],"w":340}
@opts
A) 29 m
B) 30 m
C) 31 m
D) 33 m
E) 34 m
@ans D
@idea
El tercer lado está limitado por la **desigualdad triangular**: debe ser menor que la suma de los otros dos. Para el mayor perímetro se toma el mayor entero permitido.
@trad
El tercer lado $x$ cumple $12 - 5 < x < 12 + 5$, es decir $7 < x < 17$.

El mayor entero es $x = 16$. El perímetro es $5 + 12 + 16 = 33$ m.

**Respuesta: 33 m (D).** Con $x = 17$ saldría 34 m, pero entonces los lados 5, 12 y 17 no forman triángulo (la suma $5 + 12$ sería igual a 17).
@fast
El mayor lado posible es «suma menos 1»: $17 - 1 = 16$. Perímetro: $17 + 16 = 33$.

@ejercicio
id: ge-triangulos-e03
nivel: 2
diag: si
@q
En el triángulo ABC, el ángulo A mide $64^\circ$. Las bisectrices de los ángulos B y C se cortan en I. Halla la medida del ángulo BIC.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.94,6.03],"I":[3.42,2.14]},"seg":[["A","B"],["B","C"],["C","A"],["B","I","dash"],["C","I","dash"]],"ang":[{"v":"A","a":"B","b":"C","t":"64°"},{"v":"I","a":"B","b":"C","t":"x"}],"dots":["I"],"w":300}
@opts
A) 122°
B) 116°
C) 128°
D) 132°
E) 58°
@ans A
@idea
I es el **incentro** (corte de bisectrices interiores). Se aplica la relación del ángulo entre dos bisectrices: $\angle BIC = 90^\circ + \dfrac{A}{2}$.
@trad
Los ángulos B y C suman $180^\circ - 64^\circ = 116^\circ$. Sus mitades suman $58^\circ$.

En el triángulo BIC, los ángulos en B y en C valen esas mitades, entonces

$$\angle BIC = 180^\circ - 58^\circ = 122^\circ$$

**Respuesta: 122° (A).** El valor 58° es el error de restar solo hasta ahí, y 116° es $B + C$.
@fast
Fórmula directa: $90^\circ + \dfrac{64^\circ}{2} = 90^\circ + 32^\circ = 122^\circ$.

@ejercicio
id: ge-triangulos-e04
nivel: 2
@q
Un terreno triangular ABC de Chilca tiene la altura BH. Se sabe que $\angle A = 37^\circ$, $\angle C = 45^\circ$ y $AB = 15$ m. Halla la longitud del lado AC.

@fig {"t":"geo","pts":{"A":[0,0],"H":[12,0],"B":[12,9],"C":[21,0]},"seg":[["A","C"],["A","B"],["B","C"],["B","H","dash"]],"ang":[{"v":"A","a":"C","b":"B","t":"37°"},{"v":"C","a":"B","b":"A","t":"45°"},{"v":"H","a":"C","b":"B","right":true}],"len":[["A","B","15"]],"w":340}
@opts
A) 18 m
B) 20 m
C) 21 m
D) 24 m
E) 27 m
@ans C
@idea
La altura BH parte el triángulo en dos triángulos rectángulos: uno de $37^\circ$-$53^\circ$ y otro de $45^\circ$-$45^\circ$ (tarjeta **Triángulos notables**). El dato $AB = 15$ es la hipotenusa del primero.
@trad
En el triángulo AHB (lados $3k$, $4k$, $5k$): la hipotenusa $5k = 15$, entonces $k = 3$. Luego $BH = 3k = 9$ y $AH = 4k = 12$.

En el triángulo BHC el ángulo C mide $45^\circ$, así que es isósceles: $HC = BH = 9$.

$$AC = AH + HC = 12 + 9 = 21$$

**Respuesta: 21 m (C).** La alternativa 24 sale de sumar $AB + HC$ y la 27 de sumar $AB + AH$.
@fast
Con la hipotenusa 15 los catetos son 9 y 12 (múltiplos de $3\text{-}4\text{-}5$). La altura 9 vuelve a aparecer como cateto en el $45^\circ$, así que $AC = 12 + 9$.

@ejercicio
id: ge-triangulos-e05
nivel: 2
@q
En el triángulo ABC, recto en B, M es el punto medio de la hipotenusa AC. Si $AB = 6$, $BM = 3x - 1$ y $AC = 2x + 6$, halla el perímetro del triángulo AMB.

@fig {"t":"geo","pts":{"B":[0,0],"A":[0,6],"C":[8,0],"M":[4,3]},"seg":[["A","B"],["B","C"],["C","A"],["B","M","dash"]],"ang":[{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","6"],["B","M","3x−1"],["A","C","2x+6"]],"dots":["M"],"w":300}
@opts
A) 12
B) 14
C) 15
D) 18
E) 16
@ans E
@idea
BM es la **mediana relativa a la hipotenusa**: mide la mitad de AC, y además $MA = MB = MC$. La palabra clave es «punto medio de la hipotenusa» en un triángulo recto.
@trad
La mediana a la hipotenusa mide la mitad de ella:

$$3x - 1 = \frac{2x + 6}{2} = x + 3 \;\Rightarrow\; 2x = 4 \;\Rightarrow\; x = 2$$

Entonces $BM = 5$ y $AC = 10$, de donde $AM = 5$.

Perímetro del triángulo AMB: $AB + BM + AM = 6 + 5 + 5 = 16$.

**Respuesta: 16 (E).** La alternativa 14 es $AB + BC$ (con $BC = 8$) y 12 sale de olvidar uno de los lados iguales a 5.
@fast
$MA = MB = MC = \dfrac{AC}{2}$. Si $BM = 5$, entonces $AM = 5$ también y la hipotenusa es 10, que concuerda con el triple $6\text{-}8\text{-}10$. El perímetro es $6 + 5 + 5$.

@ejercicio
id: ge-triangulos-e06
nivel: 2
@q
En el triángulo ABC se tiene $\angle B = 84^\circ$ y $\angle C = 36^\circ$. Desde A se trazan la altura AH y la bisectriz AD. Halla la medida del ángulo HAD.

@fig {"t":"geo","pts":{"A":[0.57,5.4],"B":[0,0],"C":[8,0],"H":[0.57,0],"D":[2.97,0]},"seg":[["B","C"],["A","B"],["A","C"],["A","H","dash"],["A","D","dash"]],"ang":[{"v":"B","a":"C","b":"A","t":"84°"},{"v":"C","a":"A","b":"B","t":"36°"},{"v":"A","a":"H","b":"D","t":"x"},{"v":"H","a":"C","b":"A","right":true}],"w":300}
@opts
A) 12°
B) 24°
C) 30°
D) 48°
E) 60°
@ans B
@idea
Las dos líneas parten del mismo vértice: se aplica la relación **entre altura y bisectriz**, $x = \dfrac{|B - C|}{2}$ (tarjeta **Puntos notables**, ángulos entre líneas).
@trad
El ángulo A mide $180^\circ - 84^\circ - 36^\circ = 60^\circ$. La bisectriz forma $\angle BAD = 30^\circ$.

En el triángulo rectángulo ABH, $\angle BAH = 90^\circ - 84^\circ = 6^\circ$.

$$\angle HAD = \angle BAD - \angle BAH = 30^\circ - 6^\circ = 24^\circ$$

**Respuesta: 24° (B).** El valor 48° es la diferencia $B - C$ sin dividir entre 2.
@fast
$x = \dfrac{|84^\circ - 36^\circ|}{2} = \dfrac{48^\circ}{2} = 24^\circ$.

@ejercicio
id: ge-triangulos-e07
nivel: 3
@q
En el triángulo ABC se tiene $\angle A = 45^\circ$, $\angle C = 75^\circ$ y $AC = 6\sqrt{2}$. Halla la longitud de BC.

@fig {"t":"geo","pts":{"A":[0,0],"H":[6,0],"B":[9.46,0],"C":[6,6]},"seg":[["A","B"],["B","C"],["C","A"],["C","H","dash"]],"ang":[{"v":"A","a":"B","b":"C","t":"45°"},{"v":"C","a":"A","b":"B","t":"75°"},{"v":"H","a":"B","b":"C","right":true}],"len":[["A","C","6√2"]],"w":340}
@opts
A) $2\sqrt{3}$
B) 6
C) $4\sqrt{3}$
D) $6\sqrt{2}$
E) $6\sqrt{3}$
@ans C
@idea
No hay ángulo recto, pero se puede **crear uno** trazando la altura CH. Así el ángulo de $75^\circ$ se parte en $45^\circ + 30^\circ$ y aparecen dos triángulos notables.
@trad
Traza la altura CH sobre AB. En el triángulo AHC, $\angle A = 45^\circ$: es $45^\circ$-$45^\circ$ y la hipotenusa es $AC = 6\sqrt{2} = k\sqrt{2}$, entonces $k = 6$. Así $CH = AH = 6$ y $\angle ACH = 45^\circ$.

Como $\angle ACB = 75^\circ$, queda $\angle HCB = 75^\circ - 45^\circ = 30^\circ$. En el triángulo CHB, $\angle B = 60^\circ$: es $30^\circ$-$60^\circ$, con el cateto $CH = 6$ opuesto a $60^\circ$, o sea $k\sqrt{3} = 6$ y $k = 2\sqrt{3}$.

El lado BC es la hipotenusa: $BC = 2k = 4\sqrt{3}$.

**Respuesta: $4\sqrt{3}$ (C).** La alternativa 6 es solo la altura CH.
@fast
Con la ley de senos (si la conoces): $\angle B = 60^\circ$ y $BC = AC \cdot \dfrac{\sin 45^\circ}{\sin 60^\circ} = 6\sqrt{2}\cdot\dfrac{\sqrt{2}/2}{\sqrt{3}/2} = \dfrac{12}{\sqrt{3}} = 4\sqrt{3}$. Sirve para comprobar el resultado.

@ejercicio
id: ge-triangulos-e08
nivel: 3
@q
En el triángulo isósceles ABC, $AB = AC$. Se toma D en AB de modo que $AD = DC = CB$. Halla la medida del ángulo A.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[6.47,4.7],"D":[4.94,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","D"]],"tick":[["A","D",1],["D","C",1],["C","B",1],["A","C",2],["A","B",2]],"ang":[{"v":"A","a":"B","b":"C","t":"x"}],"w":340}
@opts
A) 36°
B) 30°
C) 45°
D) 40°
E) 72°
@ans A
@idea
Hay tres segmentos iguales ($AD = DC = CB$): se forman **triángulos isósceles en cadena**. Se llama $x$ al ángulo A y se usa el ángulo exterior para pasar de un triángulo al siguiente.
@trad
Sea $\angle A = x$. En el triángulo ADC, $AD = DC$, entonces $\angle DCA = x$.

El ángulo $\angle CDB$ es exterior en el triángulo ADC: $\angle CDB = x + x = 2x$.

En el triángulo DCB, $DC = CB$, así que $\angle CBD = \angle CDB = 2x$. Es decir, $\angle B = 2x$ en el triángulo ABC.

Como $AB = AC$, también $\angle C = 2x$. En el triángulo ABC:

$$x + 2x + 2x = 180^\circ \;\Rightarrow\; x = 36^\circ$$

**Respuesta: 36° (A).**
@fast
Prueba las alternativas: con $x = 36^\circ$ los ángulos de ABC son $36^\circ$, $72^\circ$, $72^\circ$ (suman $180^\circ$). Con $x = 30^\circ$ serían $30^\circ$, $60^\circ$, $60^\circ$ (suman $150^\circ$) y no sirve.
