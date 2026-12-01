@leccion ge-segmentos-angulos
titulo: Segmentos, ángulos y rectas paralelas
resumen: Aprenderás a operar con segmentos y puntos medios, a usar complemento, suplemento, bisectriz y ángulos opuestos por el vértice, y a resolver paralelas cortadas por una secante, incluida la propiedad del serrucho.
prerrequisitos: nv-ecuaciones

@examen
En la UNCP este tema abre la parte de Geometría y se pregunta de cuatro maneras:

- **Segmentos con puntos medios.** Puntos consecutivos en una recta, con un punto medio y una relación entre longitudes; piden otra longitud (2022 Primera Selección).
- **Hallar $x$ con ángulos.** Ángulos alrededor de un punto o sobre una recta, a veces en sentido antihorario, y hay que plantear una ecuación (2023-I, 2023 Primera Selección).
- **Paralelas y secantes** en un croquis o plano de calles: se identifican ángulos correspondientes o alternos (2018 Primera Selección).
- **Complemento y suplemento** con relaciones del tipo «el doble de su complemento».

Siempre se reduce a **plantear una ecuación** con una propiedad que reconoces en la figura.

@teoria Segmentos y punto medio
Un **segmento** $\overline{AB}$ es la parte de recta entre dos puntos; su longitud se escribe $AB$. Con **puntos consecutivos** $A, B, C$ en una recta, las longitudes se suman:

$$AB + BC = AC$$

El **punto medio** $M$ de $\overline{AB}$ lo divide en dos partes iguales: $AM = MB = \dfrac{AB}{2}$.

@fig {"t":"geo","pts":{"A":[0,0],"M":[4,0],"B":[8,0],"C":[11,0]},"seg":[["A","M"],["M","B"],["B","C"]],"dots":["A","M","B","C"],"tick":[["A","M",1],["M","B",1]],"len":[["A","B","8"],["B","C","3"]],"w":340}

> **Ejemplo:** en la figura $M$ es punto medio de $\overline{AB}$ con $AB = 8$, entonces $AM = MB = 4$. Como $BC = 3$, el segmento total mide $AC = 8 + 3 = 11$.

**Propiedad de los dos puntos medios:** si $M$ es medio de $\overline{AB}$ y $N$ es medio de $\overline{BC}$ (con $A, B, C$ consecutivos), entonces

$$MN = \frac{AB + BC}{2} = \frac{AC}{2}$$

> **Ejemplo:** $AC = 26$ implica $MN = 13$, sin importar dónde esté $B$.

> **Truco:** pon **números** en la recta (por ejemplo, $A = 0$) y escribe la posición de cada punto. Las distancias salen restando.

@teoria Ángulos, complemento y suplemento
Un ángulo se mide en grados. Tipos:

| Tipo | Medida |
|---|---|
| Agudo | entre $0^\circ$ y $90^\circ$ |
| Recto | $90^\circ$ |
| Obtuso | entre $90^\circ$ y $180^\circ$ |
| Llano | $180^\circ$ |
| Completo | $360^\circ$ |

El **complemento** de $x$ es lo que le falta para $90^\circ$: $C(x) = 90^\circ - x$. El **suplemento** es lo que le falta para $180^\circ$: $S(x) = 180^\circ - x$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[5,0],"B":[4.33,2.5],"C":[0,5]},"seg":[["O","A"],["O","B"],["O","C"]],"ang":[{"v":"O","a":"A","b":"B","t":"30°"},{"v":"O","a":"B","b":"C","t":"60°"}],"w":220,"cap":"30° + 60° = 90°: son complementarios"}

@fig {"t":"geo","pts":{"A":[-5,0],"O":[0,0],"B":[5,0],"C":[2.5,4.33]},"seg":[["A","B"],["O","C"]],"ang":[{"v":"O","a":"B","b":"C","t":"60°"},{"v":"O","a":"C","b":"A","t":"120°"}],"w":280,"cap":"60° + 120° = 180°: son suplementarios"}

> **Ejemplo:** el complemento de $35^\circ$ es $90^\circ - 35^\circ = 55^\circ$ y su suplemento es $180^\circ - 35^\circ = 145^\circ$.

Si dos ángulos están **uno al lado del otro** sobre una recta (son adyacentes y forman una línea), suman $180^\circ$. Los ángulos que rodean un punto suman $360^\circ$.

> **Truco:** el suplemento del complemento de $x$ es $180 - (90 - x) = 90 + x$. Y el complemento del suplemento es $90 - (180 - x) = x - 90$.

@teoria Bisectriz y ángulos opuestos por el vértice
La **bisectriz** de un ángulo es el rayo que lo divide en dos ángulos iguales.

@fig {"t":"geo","pts":{"O":[0,0],"A":[5,0],"M":[3.83,3.214],"B":[0.868,4.924]},"seg":[["O","A"],["O","M","dash"],["O","B"]],"ang":[{"v":"O","a":"A","b":"M","t":"40°"},{"v":"O","a":"M","b":"B","t":"40°"}],"w":240,"cap":"OM es bisectriz: divide al ángulo en dos iguales"}

> **Ejemplo:** si $\angle AOB = 80^\circ$ y $\overline{OM}$ es bisectriz, cada mitad mide $40^\circ$.

Cuando dos rectas se cortan se forman **cuatro ángulos**. Los que están uno frente al otro, **opuestos por el vértice**, son **iguales**. Los que están uno al lado del otro suman $180^\circ$.

@fig {"t":"geo","pts":{"P":[-5,0],"Q":[5,0],"R":[3.214,3.83],"S":[-3.214,-3.83],"O":[0,0]},"seg":[["P","Q"],["R","S"]],"ang":[{"v":"O","a":"Q","b":"R","t":"50°"},{"v":"O","a":"P","b":"S","t":"50°"},{"v":"O","a":"R","b":"P","t":"130°"},{"v":"O","a":"S","b":"Q","t":"130°"}],"w":280,"cap":"Los ángulos opuestos por el vértice son iguales"}

> **Ejemplo:** si un ángulo mide $50^\circ$, el opuesto por el vértice también mide $50^\circ$ y los otros dos miden $180^\circ - 50^\circ = 130^\circ$ cada uno.

@teoria Paralelas cortadas por una secante
Cuando una recta (la **secante**) corta a dos paralelas se forman ocho ángulos. Solo existen **dos medidas**: una $\alpha$ y su suplemento $180^\circ - \alpha$.

@fig {"t":"geo","pts":{"P1":[2,0],"P2":[3.092,3],"L1a":[-1,0],"L1b":[7,0],"L2a":[-0.408,3],"L2b":[7.592,3],"T1":[1.487,-1.41],"T2":[3.605,4.41],"U1":[2.684,1.879],"D2":[2.408,1.121],"R1":[5,0],"Lf1":[0,0],"R2":[5.592,3],"Lf2":[0.592,3],"U2":[3.639,4.504],"D1":[1.59,-1.128]},"seg":[["L1a","L1b"],["L2a","L2b"],["T1","T2"]],"ang":[{"v":"P1","a":"R1","b":"U1","t":"1"},{"v":"P1","a":"U1","b":"Lf1","t":"2"},{"v":"P1","a":"Lf1","b":"D1","t":"3"},{"v":"P1","a":"D1","b":"R1","t":"4"},{"v":"P2","a":"R2","b":"U2","t":"5"},{"v":"P2","a":"U2","b":"Lf2","t":"6"},{"v":"P2","a":"Lf2","b":"D2","t":"7"},{"v":"P2","a":"D2","b":"R2","t":"8"}],"w":340,"cap":"Rectas paralelas cortadas por una secante: ocho ángulos"}

Con las paralelas de la figura (la secante forma $70^\circ$):

| Nombre | Pares de la figura | Relación |
|---|---|---|
| Correspondientes | 1 y 5, 2 y 6, 3 y 7, 4 y 8 | **Iguales** |
| Alternos internos | 1 y 7, 2 y 8 | **Iguales** |
| Alternos externos | 3 y 5, 4 y 6 | **Iguales** |
| Conjugados internos | 1 y 8, 2 y 7 | **Suman $180^\circ$** |
| Conjugados externos | 3 y 6, 4 y 5 | **Suman $180^\circ$** |

> **Ejemplo:** si el ángulo 1 mide $70^\circ$, los ángulos 3, 5 y 7 también miden $70^\circ$. Los ángulos 2, 4, 6 y 8 miden $110^\circ$.

> **Truco:** si dos ángulos están dibujados «parecidos» (los dos agudos o los dos obtusos), son iguales; si uno es agudo y el otro obtuso, suman $180^\circ$.

@teoria Propiedad del serrucho
Cuando una línea quebrada tiene sus vértices **entre dos paralelas**, se usa la propiedad del serrucho. Traza por el vértice una paralela a las dos rectas y usa ángulos alternos internos. Para un solo vértice $V$ entre las paralelas:

$$x = \alpha + \beta$$

donde $\alpha$ y $\beta$ son los ángulos que forman los dos segmentos con las paralelas, medidos **hacia el lado contrario** a la abertura de $x$.

@fig {"t":"geo","pts":{"V":[0,2],"A":[-3.464,4],"B":[-2.384,0],"Ta":[2,4],"Tb":[2,0],"La":[-4.964,4],"Lb":[-3.884,0]},"seg":[["La","Ta"],["Lb","Tb"],["A","V"],["B","V"]],"ang":[{"v":"A","a":"V","b":"Ta","t":"30°"},{"v":"B","a":"Tb","b":"V","t":"40°"},{"v":"V","a":"A","b":"B","t":"x"}],"w":320,"cap":"x = 30° + 40° = 70°"}

> **Ejemplo:** en la figura $\alpha = 30^\circ$ y $\beta = 40^\circ$, entonces $x = 30^\circ + 40^\circ = 70^\circ$.

Si la quebrada tiene varios vértices, se cumple la regla general: **la suma de los ángulos cuyas aberturas miran hacia la izquierda es igual a la suma de los ángulos cuyas aberturas miran hacia la derecha**.

> **Ojo:** los ángulos de los extremos (los que se apoyan en las paralelas) también se cuentan, del lado hacia donde «abren».

@formulas
- $AM = MB = \dfrac{AB}{2}$; $\quad MN = \dfrac{AC}{2}$ (puntos medios de $\overline{AB}$ y $\overline{BC}$).
- Complemento: $90^\circ - x$. Suplemento: $180^\circ - x$.
- Ángulos sobre una recta suman $180^\circ$; alrededor de un punto, $360^\circ$.
- Opuestos por el vértice: iguales. Bisectriz: divide en dos partes iguales.
- Paralelas y secante: correspondientes y alternos, iguales; conjugados, suman $180^\circ$.
- Serrucho: $x = \alpha + \beta$; en general, suma de aberturas a la izquierda $=$ suma a la derecha.

@errores
- Confundir complemento ($90^\circ$) con suplemento ($180^\circ$).
- Creer que dos ángulos de una paralela y secante son iguales siempre: pueden ser suplementarios.
- Resolver «el suplemento del complemento» en el orden contrario.
- Con puntos medios, olvidar que $MN = \dfrac{AC}{2}$ solo vale si $A$, $B$ y $C$ son consecutivos.
- Hallar $x$ y no la medida del ángulo que piden (por ejemplo, $2x + 10$).
- En el serrucho, medir $\alpha$ y $\beta$ del lado equivocado.

@ejemplo De la teoría al ejercicio: segmentos con dos puntos medios
@q
Sobre una recta se toman los puntos consecutivos A, B, C y D, con AB = 8, BC = 10 y CD = 12. Si M es punto medio de $\overline{AB}$ y N es punto medio de $\overline{CD}$, halla MN.

@fig {"t":"geo","pts":{"A":[0,0],"M":[4,0],"B":[8,0],"C":[18,0],"N":[24,0],"D":[30,0]},"seg":[["A","B"],["B","C"],["C","D"]],"dots":["A","M","B","C","N","D"],"len":[["A","B","8"],["B","C","10"],["C","D","12"]],"w":360}
@idea
Puntos consecutivos con puntos medios: se aplica la tarjeta **Segmentos y punto medio**. El dato clave es que $M$ y $N$ están a la mitad de dos segmentos de los extremos.
@trad
$M$ es medio de $\overline{AB}$, entonces $MB = \dfrac{8}{2} = 4$.

$N$ es medio de $\overline{CD}$, entonces $CN = \dfrac{12}{2} = 6$.

$MN = MB + BC + CN = 4 + 10 + 6 = 20$.

**Respuesta: 20.**
@fast
Pon números en la recta con $A = 0$: $B = 8$, $C = 18$, $D = 30$. Los puntos medios son $M = 4$ y $N = 24$. Entonces $MN = 24 - 4 = 20$.

@ejemplo De la teoría al ejercicio: suplemento y complemento
@q
El suplemento del complemento de un ángulo mide $140^\circ$. ¿Cuánto mide el ángulo?
@idea
Es el modelo «suplemento del complemento» de la tarjeta **Ángulos, complemento y suplemento**. Se resuelve de **adentro hacia afuera**: primero el complemento y después su suplemento.
@trad
Sea $x$ el ángulo. Su complemento es $90 - x$.

El suplemento de ese complemento es $180 - (90 - x) = 90 + x$.

Plantea: $90 + x = 140$, entonces $x = 50$.

**Respuesta: $50^\circ$.**
@fast
Usa el resultado de la tarjeta: «suplemento del complemento» $= 90 + x$. Entonces $x = 140 - 90 = 50$.

@ejemplo De la teoría al ejercicio: serrucho
@q
En la figura, las rectas horizontales son paralelas. Halla $x$.

@fig {"t":"geo","pts":{"V":[0,2],"A":[-2.856,4],"B":[-2,0],"Ta":[2,4],"Tb":[2,0],"La":[-4.356,4],"Lb":[-3.5,0]},"seg":[["La","Ta"],["Lb","Tb"],["A","V"],["B","V"]],"ang":[{"v":"A","a":"V","b":"Ta","t":"35°"},{"v":"B","a":"Tb","b":"V","t":"45°"},{"v":"V","a":"A","b":"B","t":"x"}],"w":320,"cap":""}
@idea
Hay un vértice entre dos paralelas y se conocen los ángulos que forman los dos segmentos con ellas: se aplica **Propiedad del serrucho**, $x = \alpha + \beta$.
@trad
Por el vértice del ángulo $x$ traza una paralela a las dos rectas. Esta recta divide a $x$ en dos partes.

La parte de arriba es alterna interna con el ángulo de $35^\circ$, entonces mide $35^\circ$.

La parte de abajo es alterna interna con el ángulo de $45^\circ$, entonces mide $45^\circ$.

$x = 35^\circ + 45^\circ = 80^\circ$.

**Respuesta: $80^\circ$.**
@fast
Suma directamente los dos ángulos de las paralelas: $35 + 45 = 80$.

@ejercicio
id: ge-segmentos-angulos-e01
nivel: 1
diag: si
@q
Sobre una recta están los puntos consecutivos A, B, C y D, con AB = 5, BC = 7 y CD = 6. Si M es punto medio de $\overline{AD}$, ¿cuánto mide BM?

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[12,0],"D":[18,0],"M":[9,0]},"seg":[["A","B"],["B","C"],["C","D"]],"dots":["A","B","C","D","M"],"len":[["A","B","5"],["B","C","7"],["C","D","6"]],"w":360}
@opts
A) 2
B) 3
C) 4
D) 5
E) 6
@ans C
@idea
Hay un punto medio de un segmento formado por varios tramos: se aplica **Segmentos y punto medio**. Primero se halla $AD$ sumando los tramos y de ahí $AM$.
@trad
$AD = 5 + 7 + 6 = 18$, entonces $AM = \dfrac{18}{2} = 9$.

$B$ está a $AB = 5$ de $A$. Entonces $BM = AM - AB = 9 - 5 = 4$.

**Respuesta: 4 (C).**
@fast
Con $A = 0$: $B = 5$, $D = 18$, $M = 9$. $BM = 9 - 5 = 4$.

@ejercicio
id: ge-segmentos-angulos-e02
nivel: 1
@q
Un ángulo mide el doble de su complemento. ¿Cuánto mide el ángulo?
@opts
A) 30°
B) 45°
C) 120°
D) 60°
E) 90°
@ans D
@idea
Complemento: $90^\circ - x$. El enunciado «el doble de su complemento» se plantea como una ecuación (tarjeta **Ángulos, complemento y suplemento**).
@trad
Sea $x$ el ángulo. Su complemento es $90 - x$ y el ángulo es el doble de eso:

$$x = 2(90 - x) = 180 - 2x$$

$3x = 180$, entonces $x = 60$.

Comprobación: el complemento es $30^\circ$ y $60^\circ$ es el doble de $30^\circ$.

**Respuesta: $60^\circ$ (D).** La alternativa $30^\circ$ es el complemento, no el ángulo.

@ejercicio
id: ge-segmentos-angulos-e03
nivel: 2
diag: si
@q
En la figura, $\overline{OM}$ es bisectriz del ángulo AOB, con $\angle AOM = (4x - 10)^\circ$ y $\angle MOB = (2x + 20)^\circ$. ¿Cuánto mide el ángulo AOB?

@fig {"t":"geo","pts":{"O":[0,0],"A":[5,0],"M":[3.214,3.83],"B":[-0.868,4.924]},"seg":[["O","A"],["O","M","dash"],["O","B"]],"ang":[{"v":"O","a":"A","b":"M","t":"4x−10"},{"v":"O","a":"M","b":"B","t":"2x+20"}],"w":240}
@opts
A) 50°
B) 100°
C) 80°
D) 120°
E) 110°
@ans B
@idea
La bisectriz divide al ángulo en dos partes iguales: se **igualan** las dos medidas (tarjeta **Bisectriz y ángulos opuestos por el vértice**) y luego se pide el ángulo total.
@trad
Igualar las dos mitades: $4x - 10 = 2x + 20$.

$2x = 30$, entonces $x = 15$.

Cada mitad mide $4(15) - 10 = 50^\circ$ (y $2(15) + 20 = 50^\circ$, coinciden).

$\angle AOB = 50^\circ + 50^\circ = 100^\circ$.

**Respuesta: $100^\circ$ (B).** La alternativa $50^\circ$ es solo una mitad.

@ejercicio
id: ge-segmentos-angulos-e04
nivel: 2
@q
Las rectas de la figura se cortan en O. Los ángulos opuestos por el vértice miden $(2x + 10)^\circ$ y $(3x - 20)^\circ$. ¿Cuánto mide el ángulo de $(2x + 10)^\circ$?

@fig {"t":"geo","pts":{"P":[-5,0],"Q":[5,0],"R":[1.71,4.698],"S":[-1.71,-4.698],"O":[0,0]},"seg":[["P","Q"],["R","S"]],"ang":[{"v":"O","a":"Q","b":"R","t":"2x+10"},{"v":"O","a":"P","b":"S","t":"3x−20"}],"w":280}
@opts
A) 30°
B) 60°
C) 110°
D) 100°
E) 70°
@ans E
@idea
Los ángulos opuestos por el vértice son iguales (tarjeta **Bisectriz y ángulos opuestos por el vértice**). Se plantea la igualdad y se reemplaza $x$ para dar la medida pedida.
@trad
Igualar: $2x + 10 = 3x - 20$.

Despejar: $x = 30$.

El ángulo pedido mide $2(30) + 10 = 70^\circ$ (el otro: $3(30) - 20 = 70^\circ$).

**Respuesta: $70^\circ$ (E).** La alternativa $30^\circ$ es el valor de $x$, no de la medida. Y $110^\circ$ es la medida de los otros dos ángulos de la figura.

@ejercicio
id: ge-segmentos-angulos-e05
nivel: 2
@q
En el plano de dos calles paralelas cortadas por una tercera, los ángulos conjugados internos señalados miden $(2x + 20)^\circ$ y $(3x + 10)^\circ$. Halla $x$.

@fig {"t":"geo","pts":{"P1":[2,0],"P2":[2.529,3],"L1a":[-1,0],"L1b":[7,0],"L2a":[-0.971,3],"L2b":[7.029,3],"T1":[1.74,-1.477],"T2":[2.789,4.477],"U1":[2.347,1.97],"D2":[2.182,1.03],"R1":[5,0],"Lf1":[0,0],"R2":[5.029,3],"Lf2":[0.029,3],"U2":[2.807,4.576],"D1":[1.792,-1.182]},"seg":[["L1a","L1b"],["L2a","L2b"],["T1","T2"]],"ang":[{"v":"P1","a":"R1","b":"U1","t":"2x+20"},{"v":"P2","a":"D2","b":"R2","t":"3x+10"}],"w":340,"cap":""}
@opts
A) 30
B) 25
C) 34
D) 36
E) 40
@ans A
@idea
Conjugados internos entre paralelas: **suman $180^\circ$** (tarjeta **Paralelas cortadas por una secante**). Ambos ángulos están entre las paralelas y del mismo lado de la secante.
@trad
Suma igual a $180^\circ$: $(2x + 20) + (3x + 10) = 180$.

$5x + 30 = 180$, entonces $5x = 150$ y $x = 30$.

Comprobación: $2(30) + 20 = 80^\circ$ y $3(30) + 10 = 100^\circ$; suman $180^\circ$.

**Respuesta: 30 (A).** Si igualas los ángulos en lugar de sumarlos, resulta $x = 10$, que no figura.

@ejercicio
id: ge-segmentos-angulos-e06
nivel: 3
@q
En la figura, las dos rectas horizontales son paralelas y la línea quebrada A–V₁–V₂–B tiene los ángulos señalados. Halla $x$.

@fig {"t":"geo","pts":{"A":[0,6],"V1":[2.384,4],"V2":[-0.472,2],"B":[5.023,0],"Ta":[2.5,6],"La":[-2.5,6],"Tb":[7.023,0],"Lb":[2.5229999999999997,0],"Lc":[-1.472,0]},"seg":[["La","Ta"],["Lc","Tb"],["A","V1"],["V1","V2"],["V2","B"]],"ang":[{"v":"A","a":"V1","b":"Ta","t":"40°"},{"v":"V1","a":"A","b":"V2","t":"x"},{"v":"V2","a":"B","b":"V1","t":"55°"},{"v":"B","a":"V2","b":"Lb","t":"20°"}],"w":340}
@opts
A) 65°
B) 95°
C) 115°
D) 75°
E) 85°
@ans D
@idea
Línea quebrada con **varios vértices entre paralelas**: se aplica la regla general del serrucho: suma de aberturas hacia la izquierda $=$ suma de aberturas hacia la derecha (tarjeta **Propiedad del serrucho**).
@trad
Observa hacia dónde abre cada ángulo:

- En $A$, el ángulo de $40^\circ$ abre hacia la **derecha**.
- En $V_1$, el ángulo $x$ abre hacia la **izquierda**.
- En $V_2$, el ángulo de $55^\circ$ abre hacia la **derecha**.
- En $B$, el ángulo de $20^\circ$ abre hacia la **izquierda**.

Izquierda $=$ derecha:

$$x + 20 = 40 + 55$$

$x = 95 - 20 = 75$.

**Respuesta: $75^\circ$ (D).** La alternativa $95^\circ$ es $40 + 55$, sin restar el ángulo de $20^\circ$.
@fast
Cuenta cada ángulo en su lado y escribe «izquierda = derecha»: $x + 20 = 40 + 55$.
