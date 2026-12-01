@leccion ge-poligonos
titulo: Polígonos y cuadriláteros
resumen: Aprenderás las sumas de ángulos de un polígono, cuántas diagonales tiene, los ángulos del polígono regular y las propiedades del paralelogramo, rectángulo, rombo y trapecio, incluida la base media.
prerrequisitos: ge-segmentos-angulos

@examen
En la UNCP los polígonos se preguntan con tres modelos:

- **Polígono regular.** Ángulo central e interior de un octágono (2021-I), o «el ángulo exterior es una fracción del interior» (2022 Primera Selección), o qué polígonos regulares forman un jardín (2018).
- **Trapecio.** Ángulos suplementarios entre los lados, longitud de un lado o de la base media (2022-II).
- **Paralelogramo, rectángulo y rombo.** Lados, perímetros, diagonales.

Casi todo se resuelve con $(n - 2)\cdot 180^\circ$, $\dfrac{360^\circ}{n}$ y $\dfrac{n(n-3)}{2}$.

@teoria Suma de ángulos de un polígono
Un **polígono** es una figura cerrada formada por segmentos. Tiene $n$ lados, $n$ vértices y $n$ ángulos. Desde un vértice se pueden trazar $n - 3$ diagonales y quedan $n - 2$ triángulos.

$$\text{Suma de ángulos internos} = (n - 2)\cdot 180^\circ \qquad \text{Suma de ángulos externos} = 360^\circ$$

La suma de los externos es siempre $360^\circ$ (uno por vértice), no importa cuántos lados haya.

| Polígono | $n$ | Suma de internos |
|---|---|---|
| Triángulo | 3 | $180^\circ$ |
| Cuadrilátero | 4 | $360^\circ$ |
| Pentágono | 5 | $540^\circ$ |
| Hexágono | 6 | $720^\circ$ |
| Octágono | 8 | $1\,080^\circ$ |

> **Ejemplo:** un decágono ($n = 10$) tiene suma de ángulos internos $(10 - 2)\cdot 180^\circ = 1\,440^\circ$.

En cada vértice, el ángulo interno y el externo suman $180^\circ$.

@teoria Polígono regular: ángulos central, interior y exterior
Un polígono **regular** tiene todos sus lados iguales y todos sus ángulos iguales. Se dibuja inscrito en una circunferencia y se pueden calcular tres ángulos:

$$\text{Central} = \text{Exterior} = \frac{360^\circ}{n} \qquad \text{Interior} = 180^\circ - \frac{360^\circ}{n} = \frac{(n - 2)\cdot 180^\circ}{n}$$

@fig {"t":"geo","pts":{"O":[0,0],"A":[4,0],"B":[2,3.464],"C":[-2,3.464],"D":[-4,0],"E":[-2,-3.464],"F":[2,-3.464]},"seg":[["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","A"],["O","A","dash"],["O","B","dash"]],"ang":[{"v":"O","a":"A","b":"B","t":"60°"},{"v":"B","a":"C","b":"A","t":"120°"}],"w":300,"cap":"Hexágono regular: central 60°, interior 120°"}

> **Ejemplo:** el hexágono regular ($n = 6$): central $= \dfrac{360^\circ}{6} = 60^\circ$, exterior $= 60^\circ$, interior $= 180^\circ - 60^\circ = 120^\circ$.

Al revés, si te dan el ángulo exterior $e$, el número de lados es $n = \dfrac{360^\circ}{e}$.

> **Ejemplo:** un polígono regular tiene ángulo exterior de $36^\circ$. Entonces $n = \dfrac{360}{36} = 10$ lados.

> **Truco:** para hallar $n$ a partir del ángulo interior $i$, pasa primero a exterior: $e = 180^\circ - i$.

@teoria Número de diagonales
Una **diagonal** une dos vértices que no son vecinos. Cada vértice se une con $n - 3$ vértices (sin contarse a sí mismo ni a sus dos vecinos), y cada diagonal se cuenta dos veces:

$$D = \frac{n(n - 3)}{2}$$

> **Ejemplo:** un octágono: $D = \dfrac{8 \cdot 5}{2} = 20$ diagonales.

| $n$ | 4 | 5 | 6 | 7 | 8 | 10 | 12 |
|---|---|---|---|---|---|---|---|
| $D$ | 2 | 5 | 9 | 14 | 20 | 35 | 54 |

Para hallar $n$ cuando te dan $D$, resuelve $n(n - 3) = 2D$ buscando dos números que difieren en 3.

> **Ejemplo:** $D = 27 \Rightarrow n(n - 3) = 54 = 9 \cdot 6 \Rightarrow n = 9$.

Las **diagonales medias** (las que unen los puntos medios de los lados) son $\dfrac{n(n-1)}{2}$.

@teoria Paralelogramo, rectángulo, rombo y cuadrado
Un **paralelogramo** tiene los lados opuestos paralelos. Propiedades:

- Los lados opuestos son **iguales**.
- Los ángulos opuestos son **iguales**; los consecutivos **suman $180^\circ$**.
- Las diagonales se **cortan en su punto medio**.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[10,3.464],"D":[2,3.464],"O":[5,1.732]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"ang":[{"v":"A","a":"B","b":"D","t":"60°"},{"v":"B","a":"C","b":"A","t":"120°"}],"tick":[["A","B",1],["C","D",1],["A","D",2],["B","C",2]],"w":340,"cap":"Paralelogramo: lados opuestos iguales; diagonales se cortan en su punto medio"}

> **Ejemplo:** en el paralelogramo con un ángulo de $60^\circ$, el consecutivo mide $180^\circ - 60^\circ = 120^\circ$, y los opuestos son $60^\circ$ y $120^\circ$.

Los paralelogramos especiales:

| Figura | Propiedad extra |
|---|---|
| **Rectángulo** | Cuatro ángulos rectos; diagonales **iguales** |
| **Rombo** | Cuatro lados iguales; diagonales **perpendiculares** y bisectrices de los ángulos |
| **Cuadrado** | Rectángulo y rombo a la vez |

En un **rombo** de diagonales $d_1$ y $d_2$, las diagonales se cortan en ángulo recto en su punto medio y forman 4 triángulos rectángulos iguales:

$$\text{lado} = \sqrt{\left(\dfrac{d_1}{2}\right)^2 + \left(\dfrac{d_2}{2}\right)^2} \qquad \text{Área} = \dfrac{d_1 \cdot d_2}{2}$$

@fig {"t":"geo","pts":{"A":[-4,0],"B":[0,3],"C":[4,0],"D":[0,-3],"O":[0,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"ang":[{"v":"O","a":"C","b":"B","right":true}],"tick":[["A","B",1],["B","C",1],["C","D",1],["D","A",1]],"len":[["A","C","8"],["B","D","6"]],"w":300,"cap":"Rombo: diagonales perpendiculares que se bisecan"}

> **Ejemplo:** en el rombo de la figura las diagonales miden 8 y 6. El lado es $\sqrt{4^2 + 3^2} = 5$, el perímetro es $4 \cdot 5 = 20$ y el área es $\dfrac{8 \cdot 6}{2} = 24$.

@teoria Trapecio y base media
Un **trapecio** tiene un solo par de lados paralelos (las **bases**: la mayor $B$ y la menor $b$). Los otros dos son los lados no paralelos.

- Los ángulos que están en un mismo lado no paralelo **suman $180^\circ$** (son conjugados internos).
- Si los lados no paralelos son iguales, es un trapecio **isósceles**: sus ángulos de la base son iguales.
- **Base media** $MN$: une los puntos medios de los lados no paralelos, es paralela a las bases y mide

$$MN = \frac{B + b}{2}$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[8,4],"D":[2,4],"M":[1,2],"N":[9,2]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["M","N","dash"]],"dots":["M","N"],"len":[["A","B","B = 10"],["D","C","b = 6"],["M","N","MN = 8"]],"w":340,"cap":"Trapecio: la base media MN une los puntos medios de los lados no paralelos"}

> **Ejemplo:** con bases 10 y 6, la base media es $\dfrac{10 + 6}{2} = 8$.

- **Segmento entre los puntos medios de las diagonales:** está sobre la base media y mide $\dfrac{B - b}{2}$.

> **Ejemplo:** con las mismas bases, el segmento entre los puntos medios de las diagonales mide $\dfrac{10 - 6}{2} = 2$.

Área del trapecio: $\dfrac{(B + b)}{2}\cdot h = MN \cdot h$.

@formulas
- Suma de ángulos internos: $(n - 2)\cdot 180^\circ$. Suma de externos: $360^\circ$.
- Polígono regular: central $=$ exterior $=\dfrac{360^\circ}{n}$; interior $= 180^\circ - \dfrac{360^\circ}{n}$.
- Diagonales: $\dfrac{n(n-3)}{2}$; desde un vértice: $n - 3$.
- Paralelogramo: lados y ángulos opuestos iguales; consecutivos suman $180^\circ$; diagonales se bisecan.
- Rombo: diagonales perpendiculares; $A = \dfrac{d_1 d_2}{2}$; lado $=\sqrt{(d_1/2)^2 + (d_2/2)^2}$.
- Rectángulo: diagonales iguales.
- Trapecio: base media $\dfrac{B+b}{2}$; entre puntos medios de diagonales $\dfrac{B-b}{2}$.

@errores
- Usar $n \cdot 180^\circ$ en lugar de $(n - 2)\cdot 180^\circ$.
- Confundir el ángulo central con el interior: son distintos salvo en el triángulo equilátero.
- Dar $n(n-3)$ como número de diagonales (sin dividir entre 2).
- En el paralelogramo, creer que los ángulos consecutivos son iguales.
- En el rombo, dar el perímetro como $4$ por una diagonal.
- Confundir la base media con la altura del trapecio.
- Sumar los ángulos externos como $(n - 2)\cdot 180^\circ$: siempre es $360^\circ$.

@ejemplo De la teoría al ejercicio: suma de ángulos internos
@q
Los ángulos internos de un hexágono miden $x$, $x + 10^\circ$, $x + 20^\circ$, $x + 30^\circ$, $x + 40^\circ$ y $x + 50^\circ$. ¿Cuánto mide el menor?
@idea
Es la tarjeta **Suma de ángulos de un polígono**: con $n = 6$, la suma interna es fija. Se iguala la suma de los seis ángulos a $720^\circ$.
@trad
Suma interna: $(6 - 2)\cdot 180 = 720^\circ$.

Suma de los seis ángulos: $6x + (10 + 20 + 30 + 40 + 50) = 6x + 150$.

$6x + 150 = 720$, entonces $6x = 570$ y $x = 95$.

El menor ángulo es $95^\circ$ (los demás son $105^\circ, 115^\circ, 125^\circ, 135^\circ, 145^\circ$).

**Respuesta: $95^\circ$.**
@fast
Los ángulos están en progresión aritmética: la suma es 6 veces el promedio. Promedio $= \dfrac{720}{6} = 120^\circ$; está entre el tercero y el cuarto, que es $x + 25$. Entonces $x = 120 - 25 = 95^\circ$.

@ejemplo De la teoría al ejercicio: polígono regular y diagonales
@q
El ángulo interior de un polígono regular mide $144^\circ$. ¿Cuántos lados tiene y cuántas diagonales se pueden trazar?
@idea
Polígono regular con el interior dado: se pasa al ángulo exterior para hallar $n$ (tarjeta **Polígono regular**), y luego se aplica la fórmula de diagonales.
@trad
Ángulo exterior: $180^\circ - 144^\circ = 36^\circ$.

Número de lados: $n = \dfrac{360}{36} = 10$.

Diagonales: $\dfrac{10 \cdot 7}{2} = 35$.

**Respuesta: 10 lados y 35 diagonales.**
@fast
Con la fórmula del interior: $\dfrac{(n-2)180}{n} = 144 \Rightarrow 180n - 360 = 144n \Rightarrow 36n = 360 \Rightarrow n = 10$.

@ejemplo De la teoría al ejercicio: base media del trapecio
@q
En el trapecio ABCD, $\overline{AB} \parallel \overline{DC}$. M y N son los puntos medios de $\overline{AD}$ y $\overline{BC}$. Si $MN = 15$ y la base mayor excede a la menor en 6, halla las bases.

@fig {"t":"geo","pts":{"A":[0,0],"B":[18,0],"C":[15,5],"D":[3,5],"M":[1.5,2.5],"N":[16.5,2.5]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["M","N","dash"]],"dots":["M","N"],"len":[["M","N","15"]],"w":360}
@idea
M y N son puntos medios de los lados no paralelos: $\overline{MN}$ es la base media y se usa $MN = \dfrac{B + b}{2}$ de la tarjeta **Trapecio y base media**.
@trad
$\dfrac{B + b}{2} = 15$, entonces $B + b = 30$.

Además $B - b = 6$.

Suma las dos ecuaciones: $2B = 36$, entonces $B = 18$. Resta: $2b = 24$, entonces $b = 12$.

**Respuesta: las bases miden 18 y 12.**
@fast
Las bases están a la misma distancia de la base media: $15 + 3 = 18$ y $15 - 3 = 12$ (la mitad de 6 hacia cada lado).

@ejercicio
id: ge-poligonos-e01
nivel: 1
diag: si
@q
La suma de los ángulos internos de un polígono es $1\,080^\circ$. ¿Cuántos lados tiene?
@opts
A) 6
B) 7
C) 8
D) 9
E) 10
@ans C
@idea
Se usa la fórmula de la suma de ángulos internos $(n - 2)\cdot 180^\circ$ (tarjeta **Suma de ángulos de un polígono**) y se despeja $n$.
@trad
$(n - 2)\cdot 180 = 1\,080$.

$n - 2 = \dfrac{1\,080}{180} = 6$, entonces $n = 8$.

**Respuesta: 8 lados (C).** La alternativa 6 es el valor de $n - 2$.

@ejercicio
id: ge-poligonos-e02
nivel: 1
@q
Cada ángulo interior de un polígono regular mide $150^\circ$. ¿Cuántos lados tiene?
@opts
A) 10
B) 8
C) 15
D) 12
E) 9
@ans D
@idea
Polígono regular: el ángulo exterior es $180^\circ - 150^\circ = 30^\circ$ y se usa $n = \dfrac{360^\circ}{\text{exterior}}$ (tarjeta **Polígono regular**).
@trad
Ángulo exterior: $180 - 150 = 30^\circ$.

$n = \dfrac{360}{30} = 12$.

**Respuesta: 12 lados (D).**
@fast
Comprobación con la fórmula: $\dfrac{(12-2)\cdot 180}{12} = \dfrac{1\,800}{12} = 150^\circ$.

@ejercicio
id: ge-poligonos-e03
nivel: 2
diag: si
@q
Un polígono convexo tiene 54 diagonales. ¿Cuántos lados tiene?
@opts
A) 12
B) 10
C) 11
D) 14
E) 9
@ans A
@idea
Dato: número de diagonales. Se usa $D = \dfrac{n(n - 3)}{2}$ (tarjeta **Número de diagonales**) y se busca $n$ tal que $n(n-3) = 108$.
@trad
$\dfrac{n(n - 3)}{2} = 54$, entonces $n(n - 3) = 108$.

Busca dos números que difieran en 3 y cuyo producto sea 108: $12 \cdot 9 = 108$. Entonces $n = 12$.

Comprobación: $\dfrac{12 \cdot 9}{2} = 54$.

**Respuesta: 12 lados (A).**
@fast
Para $D = 54$, $n(n-3) = 108$. $\sqrt{108} \approx 10{,}4$, y $n$ está un poco por encima: prueba 12 ($12 \cdot 9$).

@ejercicio
id: ge-poligonos-e04
nivel: 2
@q
El perímetro de un paralelogramo es 56 cm. Si un lado mide 6 cm más que el lado consecutivo, como en la figura, ¿cuánto mide el lado mayor?

@fig {"t":"geo","pts":{"A":[0,0],"B":[17,0],"C":[22.5,9.526],"D":[5.5,9.526]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"len":[["A","D","x"],["A","B","x + 6"]],"w":380}
@opts
A) 14 cm
B) 17 cm
C) 22 cm
D) 11 cm
E) 20 cm
@ans B
@idea
En un paralelogramo los lados opuestos son iguales (tarjeta **Paralelogramo, rectángulo, rombo y cuadrado**): el perímetro es $2(\text{lado menor} + \text{lado mayor})$.
@trad
Perímetro: $2(x + x + 6) = 56$, entonces $2x + 6 = 28$.

$2x = 22$, entonces $x = 11$. El lado mayor mide $x + 6 = 17$ cm.

**Respuesta: 17 cm (B).** La alternativa 11 es el lado menor.
@fast
Semiperímetro: $28$. Dos números que suman 28 y difieren en 6: $17$ y $11$.

@ejercicio
id: ge-poligonos-e05
nivel: 2
@q
Un tablero con forma de rombo tiene diagonales de 16 cm y 12 cm. ¿Cuál es su perímetro?

@fig {"t":"geo","pts":{"A":[-8,0],"B":[0,6],"C":[8,0],"D":[0,-6],"O":[0,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"len":[["A","C","16"],["B","D","12"]],"w":320}
@opts
A) 28 cm
B) 56 cm
C) 40 cm
D) 48 cm
E) 20 cm
@ans C
@idea
Las diagonales del rombo se cortan en ángulo recto en su punto medio: queda un triángulo rectángulo con catetos iguales a las **mitades** de las diagonales (tarjeta **Paralelogramo, rectángulo, rombo y cuadrado**).
@trad
Catetos: $\dfrac{16}{2} = 8$ y $\dfrac{12}{2} = 6$.

Lado del rombo: $\sqrt{8^2 + 6^2} = \sqrt{100} = 10$ cm.

Perímetro: $4 \cdot 10 = 40$ cm.

**Respuesta: 40 cm (C).** La alternativa 28 es $16 + 12$, la suma de las diagonales.
@fast
Los triángulos 6–8–10 son una terna pitagórica conocida: el lado es 10 y el perímetro 40.

@ejercicio
id: ge-poligonos-e06
nivel: 3
@q
En el trapecio ABCD de bases $AB = 20$ y $CD = 8$, M y N son los puntos medios de los lados no paralelos $\overline{AD}$ y $\overline{BC}$, y P y Q son los puntos medios de las diagonales $\overline{AC}$ y $\overline{BD}$. ¿Cuánto vale $MN + PQ$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[20,0],"C":[15,6],"D":[7,6],"M":[3.5,3],"P":[7.5,3],"Q":[13.5,3],"N":[17.5,3]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"],["M","N","dash"]],"dots":["M","P","Q","N"],"len":[["A","B","20"],["D","C","8"]],"w":380}
@opts
A) 28
B) 14
C) 22
D) 20
E) 34
@ans D
@idea
Hay dos segmentos que se calculan con las bases: la base media $MN = \dfrac{B + b}{2}$ y el segmento entre los puntos medios de las diagonales $PQ = \dfrac{B - b}{2}$ (tarjeta **Trapecio y base media**).
@trad
Base media: $MN = \dfrac{20 + 8}{2} = 14$.

Entre los puntos medios de las diagonales: $PQ = \dfrac{20 - 8}{2} = 6$.

$MN + PQ = 14 + 6 = 20$.

**Respuesta: 20 (D).** La alternativa 28 es $B + b$ sin dividir entre 2.
@fast
$MN + PQ = \dfrac{B + b}{2} + \dfrac{B - b}{2} = B = 20$. La suma siempre es igual a la base mayor.
