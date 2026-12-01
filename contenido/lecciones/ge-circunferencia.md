@leccion ge-circunferencia
titulo: Circunferencia
resumen: Aprenderás los elementos de la circunferencia, las propiedades de tangentes y cuerdas, los ángulos que se forman en ella y los teoremas de Pitot, Poncelet y Ptolomeo. Hay una pregunta casi todos los años.
prerrequisitos: ge-triangulos

@examen
En la UNCP la circunferencia aparece en casi todos los exámenes. Los modelos más frecuentes son:

- **Hallar un ángulo o un arco** con ángulos inscritos, semiinscritos, interiores o exteriores (datos como «arco PQ» o «ángulo MT»).
- **Tangente y secante:** longitud de una tangente $AT$ con $PT^2 = PA \cdot PB$, o teorema de las cuerdas.
- **Teorema de Poncelet** (triángulo rectángulo con circunferencia inscrita) y **teorema de Pitot** (cuadrilátero circunscrito).
- **Cuadrilátero inscrito** y teorema de Ptolomeo para hallar una diagonal.
- **Circunferencias tangentes:** distancia entre centros, verdadero o falso, razón de arcos o trayectorias.

Casi siempre hay un **triángulo rectángulo** escondido: el radio que llega a un punto de tangencia es perpendicular a la tangente.

@teoria Elementos y longitud de arco
Una **circunferencia** es el conjunto de puntos que están a la misma distancia (el **radio**) de un punto fijo llamado **centro**.

@fig {"t":"geo","pts":{"O":[0,0],"M":[-4,0],"N":[4,0],"P":[2.57,3.06],"A":[-2,3.46],"B":[-2.29,-3.28]},"seg":[["M","N"],["O","P"],["A","B","bold"]],"circ":[{"c":"O","r":4}],"dots":["O"],"txt":[{"at":[1.7,1.6],"t":"radio"},{"at":[0,-0.55],"t":"diámetro MN"},{"at":[-3.9,0.9],"t":"cuerda AB"},{"at":[0,-5.2],"t":"arco AB (de A a B)"}],"w":300}

| Elemento | Qué es |
|---|---|
| Radio | Segmento del centro a un punto de la circunferencia |
| Cuerda | Segmento que une dos puntos de la circunferencia |
| Diámetro | Cuerda que pasa por el centro; mide $2r$ |
| Arco | Parte de la circunferencia entre dos puntos |
| Tangente | Recta que toca a la circunferencia en **un solo punto** |
| Secante | Recta que la corta en **dos puntos** |

@fig {"t":"geo","pts":{"O":[0,0],"T":[0,-3],"_t1":[-4.5,-3],"_t2":[4.5,-3],"_s1":[-4.5,1.2],"A":[-2.6,1.2],"B":[2.6,1.2],"_s2":[4.5,1.2]},"seg":[["_t1","_t2"],["_s1","_s2"],["O","T","dash"]],"circ":[{"c":"O","r":3}],"ang":[{"v":"T","a":"_t2","b":"O","right":true}],"dots":["O","T","A","B"],"txt":[{"at":[3.8,-3.7],"t":"tangente"},{"at":[3.8,1.9],"t":"secante"}],"w":300}

La **longitud de un arco** de $\theta$ grados es la fracción $\dfrac{\theta}{360^\circ}$ de la circunferencia:

$$L = 2\pi r \cdot \frac{\theta}{360^\circ}$$

> **Ejemplo:** un arco de $90^\circ$ en una circunferencia de radio 6 mide $12\pi \cdot \dfrac{1}{4} = 3\pi$.

> **Ojo:** el **diámetro** es la cuerda más larga. Toda cuerda que no pasa por el centro es menor que $2r$.

@teoria Tangente y radio: las dos tangentes
**Propiedad 1.** El radio que llega al **punto de tangencia** es **perpendicular** a la tangente.

**Propiedad 2.** Desde un punto exterior P se pueden trazar **dos tangentes** a la circunferencia, y los segmentos de tangente son **iguales**: $PA = PB$. Además, $PO$ biseca al ángulo $APB$.

@fig {"t":"geo","pts":{"O":[0,0],"P":[13,0],"A":[1.92,4.62],"B":[1.92,-4.62]},"seg":[["P","A"],["P","B"],["O","A","dash"],["O","B","dash"],["O","P","dash"]],"circ":[{"c":"O","r":5}],"ang":[{"v":"A","a":"P","b":"O","right":true},{"v":"B","a":"O","b":"P","right":true}],"tick":[["P","A",1],["P","B",1]],"len":[["O","A","5"],["P","A","12"],["O","P","13"]],"dots":["O"],"cap":"PA = PB (y OA ⊥ PA)","w":340}

Con estas dos propiedades el triángulo $OAP$ es rectángulo en A y se usa Pitágoras: $PA^2 + r^2 = OP^2$.

> **Ejemplo:** con $r = 5$ y $OP = 13$ se tiene $PA = \sqrt{169 - 25} = 12$, y $PB = 12$.

> **Truco:** busca las ternas $3\text{-}4\text{-}5$, $5\text{-}12\text{-}13$ y $8\text{-}15\text{-}17$ entre $r$, la tangente y la distancia al centro.

@teoria Cuerdas, diámetro y teoremas de potencia
**Diámetro y cuerda.** Un diámetro perpendicular a una cuerda la **divide en dos partes iguales** (y también a su arco).

@fig {"t":"geo","pts":{"O":[0,0],"_d1":[0,-4],"_d2":[0,4],"A":[-3.82,1.2],"B":[3.82,1.2],"M":[0,1.2]},"seg":[["_d1","_d2"],["A","B"]],"circ":[{"c":"O","r":4}],"ang":[{"v":"M","a":"B","b":"_d2","right":true}],"tick":[["A","M",1],["M","B",1]],"dots":["O"],"cap":"el diámetro perpendicular a una cuerda la biseca","w":260}

**Cuerdas iguales** tienen arcos iguales y están a la misma distancia del centro.

**Teorema de las cuerdas.** Si dos cuerdas AB y CD se cortan en P, el producto de las partes de una es igual al de la otra:

$$PA \cdot PB = PC \cdot PD$$

@fig {"t":"geo","pts":{"A":[-6,0],"B":[8,0],"P":[0,0],"C":[-3.05,-2.59],"D":[9.15,7.77],"_o":[1,5]},"seg":[["A","B"],["C","D"]],"circ":[{"c":"_o","thru":"A"}],"len":[["P","A","6"],["P","B","8"],["P","C","4"],["P","D","12"]],"dots":["P"],"cap":"PA · PB = PC · PD","w":340}

> **Ejemplo:** con $PA = 6$, $PB = 8$ y $PC = 4$ se tiene $48 = 4 \cdot PD$, entonces $PD = 12$ y $CD = 16$.

**Teorema de la tangente y la secante.** Desde un punto exterior P, el cuadrado de la tangente es igual al producto de la secante entera por su parte externa:

$$PT^2 = PA \cdot PB$$

@fig {"t":"geo","pts":{"P":[0,0],"A":[4,0],"B":[9,0],"T":[5.54,2.31],"_o":[6.5,0]},"seg":[["P","B"],["P","T"]],"circ":[{"c":"_o","r":2.5}],"len":[["P","A","4"],["A","B","5"],["P","T","6"]],"dots":["A","B","T"],"cap":"PT² = PA · PB","w":340}

> **Ejemplo:** con $PA = 4$ y $PB = 9$ se tiene $PT^2 = 36$ y $PT = 6$. (Aquí $AB = 5$.)

> **Ojo:** en la secante se usa **la secante entera** $PB$ y su **parte externa** $PA$, no el tramo interior $AB$.

@teoria Ángulos en la circunferencia
Todos se miden con los **arcos** que abarcan. Aprende esta lista:

**Ángulo central.** Tiene su vértice en el centro y **mide lo mismo que su arco**.

**Ángulo inscrito.** Tiene su vértice en la circunferencia y mide **la mitad** de su arco.

@fig {"t":"geo","pts":{"O":[0,0],"A":[3.06,2.57],"B":[-2,3.46],"C":[-1.37,-3.76]},"seg":[["O","A"],["O","B"],["C","A"],["C","B"]],"circ":[{"c":"O","r":4}],"ang":[{"v":"O","a":"A","b":"B","t":"80°"},{"v":"C","a":"A","b":"B","t":"40°"}],"dots":["O"],"cap":"central 80° = arco AB; inscrito 40° = mitad","w":300}

> **Ejemplo:** si el arco $AB$ mide $80^\circ$, el central mide $80^\circ$ y el inscrito $40^\circ$. Un ángulo inscrito que abarca una **semicircunferencia** (un diámetro) mide $90^\circ$.

**Ángulo semiinscrito.** Lo forman una tangente y una cuerda; mide **la mitad** del arco que abarca.

@fig {"t":"geo","pts":{"O":[0,0],"A":[0,-4],"B":[3.94,0.69],"_t1":[-5,-4],"T":[5.5,-4]},"seg":[["_t1","T"],["A","B"]],"circ":[{"c":"O","r":4}],"ang":[{"v":"A","a":"T","b":"B","t":"50°"}],"txt":[{"at":[3.2,-1],"t":"arco AB = 100°"}],"dots":["O"],"cap":"semiinscrito = mitad del arco","w":300}

> **Ejemplo:** si el arco $AB$ mide $100^\circ$, el ángulo entre la tangente en A y la cuerda AB mide $50^\circ$.

**Ángulo interior.** Se forma cuando se cortan dos cuerdas; mide la **semisuma** de los dos arcos que abarca (el suyo y el de su opuesto por el vértice).

@fig {"t":"geo","pts":{"O":[0,0],"A":[0,4],"B":[-1.37,-3.76],"C":[-3.76,1.37],"D":[2,-3.46],"P":[-0.89,-1.04]},"seg":[["A","B"],["C","D"]],"circ":[{"c":"O","r":4}],"ang":[{"v":"P","a":"A","b":"C","t":"60°"}],"txt":[{"at":[-3.9,2.3],"t":"70°"},{"at":[1.3,-4.7],"t":"50°"}],"dots":["P"],"cap":"interior = (70° + 50°)/2","w":300}

**Ángulo exterior.** Se forma con dos secantes (o tangentes) desde un punto exterior; mide la **semidiferencia** del arco mayor y el menor.

@fig {"t":"geo","pts":{"O":[0,0],"P":[5.85,0],"A":[3.94,0.69],"B":[-2.57,3.06],"C":[3.94,-0.69],"D":[-2.57,-3.06]},"seg":[["P","B"],["P","D"]],"circ":[{"c":"O","r":4}],"ang":[{"v":"P","a":"A","b":"C","t":"40°"}],"txt":[{"at":[-3,0],"t":"100°"},{"at":[3,0],"t":"20°"}],"dots":["O"],"cap":"exterior = (100° − 20°)/2","w":320}

> **Ejemplo:** el ángulo interior de la figura mide $\dfrac{70^\circ + 50^\circ}{2} = 60^\circ$ y el exterior mide $\dfrac{100^\circ - 20^\circ}{2} = 40^\circ$.

> **Truco:** con **dos tangentes** desde P, el ángulo $P$ y el arco menor $AB$ son suplementarios: $P + \text{arco} = 180^\circ$. Con arco $110^\circ$ resulta $P = 70^\circ$.

@teoria Cuadrilátero inscrito y teorema de Ptolomeo
Un cuadrilátero está **inscrito** si sus cuatro vértices están en una circunferencia. Entonces:

- Los ángulos **opuestos** son **suplementarios**: $A + C = 180^\circ$ y $B + D = 180^\circ$.
- Un ángulo **exterior** es igual al interior opuesto.

@fig {"t":"geo","pts":{"O":[0,0],"A":[-3.76,-1.37],"B":[-1.37,-3.76],"C":[3.94,-0.69],"D":[0.69,3.94]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"circ":[{"c":"O","r":4}],"ang":[{"v":"A","a":"B","b":"D","t":"95°"},{"v":"B","a":"C","b":"A","t":"105°"},{"v":"C","a":"D","b":"B","t":"85°"},{"v":"D","a":"A","b":"C","t":"75°"}],"cap":"A + C = 180°   y   B + D = 180°","w":320}

> **Ejemplo:** si $A = 95^\circ$, entonces $C = 85^\circ$; y si $B = 105^\circ$, entonces $D = 75^\circ$.

> **Recuerda:** un rectángulo, un cuadrado y un trapecio isósceles siempre se pueden inscribir. Un paralelogramo (no rectángulo) y un rombo, **no**.

**Teorema de Ptolomeo.** En un cuadrilátero inscrito, el producto de las diagonales es igual a la suma de los productos de los lados opuestos:

$$AC \cdot BD = AB \cdot CD + BC \cdot AD$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,8],"C":[15,8],"D":[21,0],"_o":[10.5,-1.62]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"circ":[{"c":"_o","thru":"A"}],"tick":[["A","B",1],["C","D",1]],"len":[["A","B","10"],["B","C","9"],["A","D","21"],["C","D","10"]],"cap":"AC · BD = AB · CD + BC · AD","w":380}

> **Ejemplo:** en el trapecio isósceles de la figura (lados $10$, $9$, $10$ y $21$) las diagonales son iguales, así que $AC^2 = 10 \cdot 10 + 9 \cdot 21 = 289$ y $AC = 17$.

@teoria Cuadrilátero circunscrito: Pitot y Poncelet
Una circunferencia es **inscrita** en un polígono si es tangente a todos sus lados.

**Teorema de Pitot.** En un cuadrilátero circunscrito, la suma de dos lados opuestos es igual a la suma de los otros dos:

$$AB + CD = BC + AD$$

@fig {"t":"geo","pts":{"O":[0,0],"A":[1.96,3.39],"B":[-3.48,2.43],"C":[-2.33,-4.04],"D":[3.85,-1.79]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"circ":[{"c":"O","r":3}],"dots":["O"],"cap":"AB + CD = BC + AD (Pitot)","w":320}

> **Ejemplo:** si $AB = 9$, $CD = 12$ y $BC = 7$, entonces $AD = 9 + 12 - 7 = 14$ y el perímetro es 42.

**Teorema de Poncelet.** En un triángulo **rectángulo** de catetos $a$ y $b$, hipotenusa $c$ y radio inscrito $r$:

$$a + b = c + 2r \qquad\Longleftrightarrow\qquad r = \frac{a + b - c}{2}$$

@fig {"t":"geo","pts":{"A":[0,5],"B":[0,0],"C":[12,0],"I":[2,2],"_p":[0,2],"_q":[2,0],"_s":[2.77,3.85]},"seg":[["A","B"],["B","C"],["C","A"],["I","_p","dash"],["I","_q","dash"],["I","_s","dash"]],"circ":[{"c":"I","r":2}],"ang":[{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","5"],["B","C","12"],["C","A","13"]],"dots":["I"],"txt":[{"at":[3,2.9],"t":"r = 2"}],"cap":"a + b = c + 2r","w":340}

> **Ejemplo:** catetos 5 y 12, hipotenusa 13: $r = \dfrac{5 + 12 - 13}{2} = 2$.

> **Ojo:** Poncelet solo vale para el triángulo **rectángulo**. Para un triángulo cualquiera el radio inscrito se halla con $r = \dfrac{\text{área}}{\text{semiperímetro}}$.

@teoria Dos circunferencias: posiciones y tangente común
Si las circunferencias tienen radios $R$ y $r$ y la distancia entre sus centros es $d$:

| Posición | Distancia entre centros |
|---|---|
| Exteriores (separadas) | $d > R + r$ |
| Tangentes exteriores | $d = R + r$ |
| Secantes | $R - r < d < R + r$ |
| Tangentes interiores | $d = R - r$ |
| Una dentro de la otra | $d < R - r$ |

@fig {"t":"geo","pts":{"O1":[0,0],"O2":[13,0]},"seg":[["O1","O2","dash"]],"circ":[{"c":"O1","r":4},{"c":"O2","r":9}],"dots":["O1","O2"],"cap":"tangentes exteriores: d = R + r","w":340}

La **tangente común exterior** entre los puntos de tangencia mide

$$t = \sqrt{d^2 - (R - r)^2}$$

y la **tangente común interior**, $t = \sqrt{d^2 - (R + r)^2}$. Se obtienen trazando los dos radios a los puntos de tangencia: queda un trapecio rectángulo y, al trazar una paralela a la tangente, un triángulo rectángulo.

> **Ejemplo:** radios 4 y 9 con $d = 13$: $t = \sqrt{169 - 25} = 12$. Si las circunferencias son tangentes exteriores, $t = 2\sqrt{Rr} = 2\sqrt{36} = 12$ también.

@formulas
- Radio $\perp$ tangente. Tangentes desde P: $PA = PB$; $PA^2 = OP^2 - r^2$.
- Cuerdas: $PA \cdot PB = PC \cdot PD$. Tangente-secante: $PT^2 = PA \cdot PB$.
- Central $=$ arco; inscrito y semiinscrito $=$ $\dfrac{\text{arco}}{2}$; interior $=$ $\dfrac{\text{arco} + \text{arco}'}{2}$; exterior $=$ $\dfrac{\text{mayor} - \text{menor}}{2}$.
- Cuadrilátero inscrito: ángulos opuestos suman $180^\circ$; Ptolomeo $AC \cdot BD = AB \cdot CD + BC \cdot AD$.
- Pitot: $AB + CD = BC + AD$. Poncelet: $a + b = c + 2r$.
- Longitud de arco: $L = 2\pi r \dfrac{\theta}{360^\circ}$. Tangentes: $d = R + r$ (exterior), $d = R - r$ (interior).

@errores
- Confundir ángulo inscrito con central: el inscrito es la **mitad** del arco.
- En el ángulo exterior, **sumar** los arcos en lugar de restarlos.
- En tangente-secante, usar $AB$ (la parte interior) en vez de la secante entera.
- Aplicar Poncelet a un triángulo que no es rectángulo.
- Aplicar Pitot a un cuadrilátero inscrito (Pitot es para el **circunscrito**; Ptolomeo, para el inscrito).
- Olvidar que el radio es perpendicular a la tangente y no ver el triángulo rectángulo.
- Usar el arco **mayor** donde piden el menor (y al revés).

@ejemplo Ángulo semiinscrito e inscrito
@q
En la figura, la recta $AT$ es tangente a la circunferencia en A y forma un ángulo de $50^\circ$ con la cuerda AB. Halla la medida del ángulo inscrito $x = \angle ACB$ y la del ángulo central $\angle AOB$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[0,-4],"B":[3.94,0.69],"C":[-3.46,2],"_t1":[-5,-4],"T":[5.5,-4]},"seg":[["_t1","T"],["A","B"],["C","A"],["C","B"]],"circ":[{"c":"O","r":4}],"ang":[{"v":"A","a":"T","b":"B","t":"50°"},{"v":"C","a":"A","b":"B","t":"x"}],"dots":["O"],"w":320}
@idea
Es la tarjeta **Ángulos en la circunferencia**. El ángulo entre tangente y cuerda es **semiinscrito**: mide la mitad del arco AB. El inscrito $x$ abarca el mismo arco.
@trad
Arco $AB = 2 \cdot 50^\circ = 100^\circ$.

El ángulo inscrito $ACB$ abarca ese arco: $x = \dfrac{100^\circ}{2} = 50^\circ$.

El ángulo central mide lo mismo que el arco: $\angle AOB = 100^\circ$.

**Respuesta: $x = 50^\circ$ y $\angle AOB = 100^\circ$.**
@fast
El semiinscrito y el inscrito que abarcan el **mismo arco son iguales**: $x = 50^\circ$. El central es el doble: $100^\circ$.

@ejemplo Tangentes desde un punto exterior
@q
Desde un punto P, ubicado a 17 m del centro O de una pileta circular de 8 m de radio, se trazan las tangentes PA y PB. Halla PA y el perímetro del cuadrilátero PAOB.

@fig {"t":"geo","pts":{"O":[0,0],"P":[17,0],"A":[3.76,7.06],"B":[3.76,-7.06]},"seg":[["P","A"],["P","B"],["O","A"],["O","B"],["O","P","dash"]],"circ":[{"c":"O","r":8}],"ang":[{"v":"A","a":"P","b":"O","right":true},{"v":"B","a":"O","b":"P","right":true}],"len":[["O","A","8"],["O","P","17"]],"dots":["O"],"w":360}
@idea
Es la tarjeta **Tangente y radio**. Los radios OA y OB son perpendiculares a las tangentes, así que OAP es un triángulo rectángulo, y además $PA = PB$.
@trad
En el triángulo rectángulo OAP: $PA = \sqrt{OP^2 - OA^2} = \sqrt{17^2 - 8^2} = \sqrt{225} = 15$ m.

Por ser tangentes desde P, $PB = PA = 15$ m. El cuadrilátero PAOB tiene lados $15$, $8$, $8$ y $15$:

$$\text{Perímetro} = 2(15 + 8) = 46\ \text{m}$$

**Respuesta: $PA = 15$ m y perímetro 46 m.**
@fast
La terna $8\text{-}15\text{-}17$ da $PA = 15$ al instante. El perímetro es dos veces $(PA + r)$.

@ejemplo Tangente y secante
@q
Desde un punto exterior P se traza la tangente PT, de 10 cm, y la secante PAB, con $PA = 5$ cm. Halla la longitud de la cuerda AB.

@fig {"t":"geo","pts":{"P":[0,0],"A":[5,0],"B":[20,0],"T":[8,6],"_o":[12.5,0]},"seg":[["P","B"],["P","T"]],"circ":[{"c":"_o","r":7.5}],"len":[["P","T","10"],["P","A","5"]],"dots":["A","B","T"],"w":380}
@idea
Se aplica el teorema de la **tangente y la secante**, $PT^2 = PA \cdot PB$, de la tarjeta **Cuerdas, diámetro y teoremas de potencia**. Los datos son la tangente y la parte externa de la secante.
@trad
$$10^2 = 5 \cdot PB \;\Rightarrow\; PB = 20$$

La cuerda es la parte interior de la secante: $AB = PB - PA = 20 - 5 = 15$ cm.

**Respuesta: $AB = 15$ cm.**
@fast
$PB = \dfrac{PT^2}{PA} = \dfrac{100}{5} = 20$. Cuidado: la respuesta pide $AB$, no $PB$; las alternativas suelen incluir el 20 como trampa.

@ejercicio
id: ge-circunferencia-e01
nivel: 1
diag: si
@q
En la circunferencia de centro O, el arco AB mide $110^\circ$. Si C es un punto de la circunferencia sobre el arco mayor, ¿cuánto mide el ángulo inscrito $x = \angle ACB$?

@fig {"t":"geo","pts":{"O":[0,0],"A":[3.76,1.37],"B":[-2.57,3.06],"C":[-1.37,-3.76]},"seg":[["C","A"],["C","B"]],"circ":[{"c":"O","r":4}],"arc":[{"c":"O","r":4.35,"a0":20,"a1":130}],"ang":[{"v":"C","a":"A","b":"B","t":"x"}],"txt":[{"at":[1.9,4.9],"t":"110°"}],"dots":["O"],"w":300}
@opts
A) 110°
B) 220°
C) 35°
D) 55°
E) 70°
@ans D
@idea
El ángulo $x$ tiene su vértice **en la circunferencia**: es un ángulo inscrito y mide la mitad del arco que abarca (tarjeta **Ángulos en la circunferencia**).
@trad
$$x = \frac{110^\circ}{2} = 55^\circ$$

**Respuesta: 55° (D).** La alternativa 110° es el ángulo central, que mide lo mismo que el arco.
@fast
Inscrito = mitad del arco. $110 \div 2 = 55$.

@ejercicio
id: ge-circunferencia-e02
nivel: 1
@q
Una pileta circular de 5 m de radio tiene centro O. Desde un punto P situado a 13 m de O se trazan las tangentes PA y PB a la pileta. ¿Cuánto mide PA?

@fig {"t":"geo","pts":{"O":[0,0],"P":[13,0],"A":[1.92,4.62],"B":[1.92,-4.62]},"seg":[["P","A"],["P","B"],["O","A","dash"],["O","P","dash"]],"circ":[{"c":"O","r":5}],"ang":[{"v":"A","a":"P","b":"O","right":true}],"len":[["O","A","5"],["O","P","13"]],"dots":["O"],"w":340}
@opts
A) 8 m
B) 10 m
C) 12 m
D) 13 m
E) 18 m
@ans C
@idea
El radio OA es perpendicular a la tangente PA (tarjeta **Tangente y radio**): el triángulo OAP es rectángulo en A y OP es la hipotenusa.
@trad
$$PA = \sqrt{OP^2 - OA^2} = \sqrt{13^2 - 5^2} = \sqrt{144} = 12\ \text{m}$$

**Respuesta: 12 m (C).** La alternativa 18 sale de sumar $13 + 5$ y 8 de restarlos.
@fast
Terna $5\text{-}12\text{-}13$: la hipotenusa 13 y un cateto 5 dan el otro cateto 12.

@ejercicio
id: ge-circunferencia-e03
nivel: 2
diag: si
@q
Desde un punto exterior P se trazan las tangentes PA y PB a una circunferencia. Si el arco menor AB mide $110^\circ$, halla la medida del ángulo $x = \angle APB$.

@fig {"t":"geo","pts":{"O":[0,0],"P":[6.97,0],"A":[2.29,3.28],"B":[2.29,-3.28]},"seg":[["P","A"],["P","B"]],"circ":[{"c":"O","r":4}],"ang":[{"v":"P","a":"A","b":"B","t":"x"}],"arc":[],"txt":[{"at":[3.1,0],"t":"110°"}],"dots":["O"],"w":320}
@opts
A) 55°
B) 70°
C) 110°
D) 35°
E) 125°
@ans B
@idea
Es un **ángulo exterior** con dos tangentes: mide la semidiferencia entre el arco mayor y el menor (tarjeta **Ángulos en la circunferencia**).
@trad
La circunferencia completa mide $360^\circ$, entonces el arco mayor AB mide $360^\circ - 110^\circ = 250^\circ$.

$$x = \frac{250^\circ - 110^\circ}{2} = \frac{140^\circ}{2} = 70^\circ$$

**Respuesta: 70° (B).** La alternativa 55° es la mitad del arco menor (confunde con un inscrito).
@fast
Con dos tangentes, ángulo en P + arco menor $= 180^\circ$: $x = 180^\circ - 110^\circ = 70^\circ$. (En el cuadrilátero PAOB, los ángulos en A y B son rectos y el ángulo en O es $110^\circ$.)

@ejercicio
id: ge-circunferencia-e04
nivel: 2
@q
En una plaza circular, dos senderos rectos AB y CD (cuerdas) se cruzan en el punto P. Se sabe que $PA = 6$ m, $PB = 8$ m y $PC = 4$ m. ¿Cuánto mide el sendero CD?

@fig {"t":"geo","pts":{"A":[-6,0],"B":[8,0],"P":[0,0],"C":[-3.05,-2.59],"D":[9.15,7.77],"_o":[1,5]},"seg":[["A","B"],["C","D"]],"circ":[{"c":"_o","thru":"A"}],"len":[["P","A","6"],["P","B","8"],["P","C","4"],["P","D","x"]],"dots":["P"],"w":340}
@opts
A) 16 m
B) 12 m
C) 18 m
D) 24 m
E) 14 m
@ans A
@idea
Dos cuerdas que se cortan: se aplica el **teorema de las cuerdas**, $PA \cdot PB = PC \cdot PD$.
@trad
$$6 \cdot 8 = 4 \cdot PD \;\Rightarrow\; PD = 12$$

La cuerda completa es $CD = PC + PD = 4 + 12 = 16$ m.

**Respuesta: 16 m (A).** La alternativa 12 m es solo la parte PD.
@fast
$PD = \dfrac{48}{4} = 12$. Luego sumar las dos partes: $4 + 12$. Revisa siempre si piden la parte o la cuerda entera.

@ejercicio
id: ge-circunferencia-e05
nivel: 2
@q
Una plazuela tiene forma de cuadrilátero ABCD con una pileta circular tangente a sus cuatro lados. Se sabe que $AB = 9$ m, $BC = 7$ m y $CD = 12$ m. ¿Cuál es el perímetro de la plazuela?

@fig {"t":"geo","pts":{"A":[0,0],"B":[2.33,8.69],"C":[8.97,10.9],"D":[14,0],"I":[6.37,4.89]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"circ":[{"c":"I","r":4.89}],"len":[["A","B","9"],["B","C","7"],["C","D","12"],["A","D","x"]],"dots":["I"],"w":340}
@opts
A) 38 m
B) 40 m
C) 44 m
D) 46 m
E) 42 m
@ans E
@idea
La circunferencia es tangente a los cuatro lados: el cuadrilátero es **circunscrito** y se aplica el **teorema de Pitot**, $AB + CD = BC + AD$.
@trad
$$9 + 12 = 7 + AD \;\Rightarrow\; AD = 14\ \text{m}$$

Perímetro: $9 + 7 + 12 + 14 = 42$ m.

**Respuesta: 42 m (E).**
@fast
Por Pitot, la suma de lados opuestos es la mitad del perímetro: $9 + 12 = 21$. El perímetro es $2 \cdot 21 = 42$ sin hallar AD.

@ejercicio
id: ge-circunferencia-e06
nivel: 2
@q
En el triángulo ABC, recto en B, hay una circunferencia inscrita de radio 2. Si $AB = 5$ y $AC = 13$, halla BC.

@fig {"t":"geo","pts":{"A":[0,5],"B":[0,0],"C":[12,0],"I":[2,2],"_p":[0,2],"_q":[2,0],"_s":[2.77,3.85]},"seg":[["A","B"],["B","C"],["C","A"],["I","_p","dash"],["I","_q","dash"],["I","_s","dash"]],"circ":[{"c":"I","r":2}],"ang":[{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","5"],["B","C","x"],["C","A","13"]],"dots":["I"],"txt":[{"at":[3,2.9],"t":"r = 2"}],"w":340}
@opts
A) 12
B) 8
C) 9
D) 10
E) 15
@ans A
@idea
Es un triángulo **rectángulo con circunferencia inscrita**: se aplica el **teorema de Poncelet**, $AB + BC = AC + 2r$.
@trad
$$5 + BC = 13 + 2(2) \;\Rightarrow\; BC = 17 - 5 = 12$$

Comprobación con Pitágoras: $5^2 + 12^2 = 25 + 144 = 169 = 13^2$.

**Respuesta: 12 (A).** Las alternativas 8 y 9 salen de olvidar el $2r$ o usar $r$ en vez de $2r$.
@fast
Suma de catetos $= 13 + 4 = 17$; si un cateto es 5, el otro es 12. Es la terna $5\text{-}12\text{-}13$.

@ejercicio
id: ge-circunferencia-e07
nivel: 3
@q
Un jardín tiene forma de trapecio isósceles ABCD inscrito en una circunferencia, con bases $BC = 9$ m y $AD = 21$ m, y lados no paralelos $AB = CD = 10$ m. ¿Cuánto mide la diagonal AC?

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,8],"C":[15,8],"D":[21,0],"_o":[10.5,-1.62]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"]],"circ":[{"c":"_o","thru":"A"}],"tick":[["A","B",1],["C","D",1]],"len":[["A","B","10"],["B","C","9"],["A","D","21"]],"w":380}
@opts
A) 15 m
B) 19 m
C) 20 m
D) 17 m
E) 13 m
@ans D
@idea
El trapecio está **inscrito**: se puede usar el **teorema de Ptolomeo**. En un trapecio isósceles las dos diagonales son iguales, $AC = BD$.
@trad
Ptolomeo: $AC \cdot BD = AB \cdot CD + BC \cdot AD$. Como $AC = BD$:

$$AC^2 = 10 \cdot 10 + 9 \cdot 21 = 100 + 189 = 289 \;\Rightarrow\; AC = 17\ \text{m}$$

**Respuesta: 17 m (D).** La alternativa 15 sale de sumar mal los lados y 19 de $10 + 9$.
@fast
Comprobación con Pitágoras: la altura del trapecio es $\sqrt{10^2 - 6^2} = 8$ (el voladizo es $\dfrac{21 - 9}{2} = 6$). La diagonal es la hipotenusa de catetos $15$ y $8$: $\sqrt{225 + 64} = 17$ (terna $8\text{-}15\text{-}17$).

@ejercicio
id: ge-circunferencia-e08
nivel: 3
@q
Dos circunferencias de radios 4 cm y 9 cm tienen sus centros a 13 cm de distancia (son tangentes exteriores). Una recta es tangente a ambas, tocándolas en A y B respectivamente. ¿Cuánto mide el segmento AB?

@fig {"t":"geo","pts":{"O1":[0,0],"O2":[13,0],"A":[-1.54,3.69],"B":[9.54,8.31]},"seg":[["O1","O2","dash"],["O1","A","dash"],["O2","B","dash"],["A","B","accent"]],"circ":[{"c":"O1","r":4},{"c":"O2","r":9}],"ang":[{"v":"A","a":"O1","b":"B","right":true},{"v":"B","a":"A","b":"O2","right":true}],"len":[["O1","A","4"],["O2","B","9"],["O1","O2","13"]],"dots":["O1","O2"],"w":400}
@opts
A) 13 cm
B) 12 cm
C) 10 cm
D) 6 cm
E) 5 cm
@ans B
@idea
Los radios $O_1A$ y $O_2B$ son perpendiculares a la tangente común: forman un trapecio rectángulo. Al trazar por $O_1$ una paralela a AB se arma un **triángulo rectángulo** (tarjeta **Dos circunferencias: posiciones y tangente común**).
@trad
Por $O_1$ traza la paralela a AB que corta a $O_2B$ en H. Entonces $O_1H = AB$ y $O_2H = 9 - 4 = 5$.

En el triángulo rectángulo $O_1HO_2$ la hipotenusa es $O_1O_2 = 13$:

$$AB = O_1H = \sqrt{13^2 - 5^2} = \sqrt{144} = 12\ \text{cm}$$

**Respuesta: 12 cm (B).** La alternativa 5 es la diferencia de radios.
@fast
Con circunferencias tangentes exteriores, $AB = 2\sqrt{Rr} = 2\sqrt{4 \cdot 9} = 2 \cdot 6 = 12$. También sale la terna $5\text{-}12\text{-}13$.
