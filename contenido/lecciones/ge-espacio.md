@leccion ge-espacio
titulo: Rectas, planos y poliedros
resumen: Aprenderás las posiciones de rectas y planos en el espacio, el teorema de las tres perpendiculares, los ángulos diedro y triedro, el teorema de Euler, los poliedros regulares, los troncos y el teorema de Pappus-Guldin.
prerrequisitos: ge-solidos, ge-metricas

@examen
Es la parte «espacial» de la Geometría del temario oficial de la UNCP. Se reconocen estos modelos:

- **Distancias en el espacio con perpendiculares:** un punto $P$ fuera de un plano, la perpendicular $PA$ al plano y una recta del plano; piden la distancia de $P$ a la recta. Se resuelve con el **teorema de las tres perpendiculares** y Pitágoras.
- **Euler:** «un poliedro convexo tiene $C$ caras y $V$ vértices; halla las aristas», o con datos de las caras (triángulos, cuadriláteros).
- **Poliedros regulares:** arista, diagonal, área o volumen del tetraedro, hexaedro (cubo) y octaedro.
- **Troncos:** volumen y área de un tronco de pirámide o de cono; a veces hay que hallar la altura con Pitágoras.
- **Pappus-Guldin:** volumen o área de un sólido de revolución con el **centroide** de la figura que gira.
- **Triedro:** cuántos valores puede tener una cara, con las desigualdades entre caras.

En los problemas con sólidos, haz **siempre un dibujo** y marca las aristas ocultas con líneas punteadas.

@teoria Rectas y planos: posiciones relativas
En el espacio hay tres posiciones para **dos rectas**:

- **Secantes:** se cortan en un punto (están en un mismo plano).
- **Paralelas:** están en un mismo plano y no se cortan.
- **Alabeadas:** no se cortan y **no** están en un mismo plano (por ejemplo, una arista de la base y una arista lateral no concurrente de un prisma).

Una **recta y un plano** pueden ser: la recta **contenida** en el plano, **secante** (lo corta en un punto) o **paralela** (no lo toca). Dos **planos** pueden ser **paralelos** (no se cortan) o **secantes** (se cortan en una recta).

@fig {"t":"geo","pts":{"_Q1":[0,0],"_Q2":[7,0],"_Q3":[9,2.2],"_Q4":[2,2.2],"A":[4,1.2],"_s0":[4,-1.8],"_h":[4,0],"_s1":[4,4.2],"_c1":[5.5,1.6],"_c2":[7.8,1.6],"_p1":[5.2,3.2],"_p2":[9.2,3.2]},"seg":[["_Q1","_Q2"],["_Q2","_Q3"],["_Q3","_Q4"],["_Q4","_Q1"],["_s0","_h"],["_h","A","dash"],["A","_s1"],["_c1","_c2","accent"],["_p1","_p2"]],"fill":[["_Q1","_Q2","_Q3","_Q4"]],"dots":["A"],"txt":[{"at":[1.4,0.5],"t":"P"},{"at":[6.7,1.1],"t":"r₁ ⊂ P"},{"at":[4.6,4.2],"t":"r₂ secante"},{"at":[7.2,3.7],"t":"r₃ ∥ P"}],"w":340}

> **Ejemplo:** en la figura, $r_1$ está contenida en el plano $P$; $r_2$ lo corta en el punto $A$ (la parte oculta bajo el plano se dibuja punteada); $r_3$ es paralela a $P$ porque es paralela a una recta de $P$.

**Dos propiedades útiles:**

- Si una recta es paralela a una recta contenida en un plano (y no está en él), entonces es **paralela al plano**.
- Por un punto exterior a un plano pasa **un solo plano paralelo** a él, y los planos paralelos determinan segmentos iguales sobre rectas paralelas.

> **Truco:** para decidir si dos rectas son alabeadas, intenta meter ambas en un mismo plano. Si es imposible, son alabeadas.

@teoria Recta perpendicular a un plano y teorema de las tres perpendiculares
Una recta es **perpendicular a un plano** cuando es perpendicular a **todas** las rectas del plano que pasan por su pie. Basta que lo sea a **dos rectas secantes** del plano.

La **distancia de un punto a un plano** es la longitud del segmento perpendicular desde el punto al plano.

**Teorema de las tres perpendiculares.** Sea $PA \perp$ plano $\alpha$ ($A \in \alpha$) y $\ell$ una recta de $\alpha$. Si $AH \perp \ell$ con $H \in \ell$, entonces $PH \perp \ell$.

@fig {"t":"geo","pts":{"_Q1":[0,0],"_Q2":[8,0],"_Q3":[10,2.2],"_Q4":[2,2.2],"A":[3.5,0.4],"H":[4.136,1.1],"P":[3.5,5.4],"_L1":[1.5,1.1],"_L2":[8.5,1.1]},"seg":[["_Q1","_Q2"],["_Q2","_Q3"],["_Q3","_Q4"],["_Q4","_Q1"],["_L1","_L2"],["P","A","accent"],["A","H"],["P","H","dash"]],"fill":[["_Q1","_Q2","_Q3","_Q4"]],"ang":[{"v":"A","a":"H","b":"P","right":true}],"dots":["A","H","P"],"txt":[{"at":[9.4,1.1],"t":"ℓ"},{"at":[1,0.5],"t":"α"}],"w":340}

Es decir: tres perpendiculares encadenadas, $PA \perp \alpha$, $AH \perp \ell$ y $PH \perp \ell$. El triángulo $PAH$ es **rectángulo en $A$**, así que

$$PH^2 = PA^2 + AH^2$$

> **Ejemplo:** $P$ está a 12 cm del plano $\alpha$ (es decir, $PA = 12$) y el pie $A$ está a 5 cm de la recta $\ell$ ($AH = 5$). La distancia de $P$ a $\ell$ es $PH = \sqrt{12^2 + 5^2} = 13$ cm.

> **Ojo:** la distancia de $P$ a la recta $\ell$ es $PH$ (la hipotenusa), no $PA$. $PA$ es la distancia de $P$ al plano.

@teoria Ángulo diedro y ángulo triedro
Un **ángulo diedro** es la figura formada por dos semiplanos que parten de una misma recta, la **arista**. Para medirlo se traza una **sección recta**: por un punto $M$ de la arista se levantan, en cada cara, perpendiculares a la arista. El ángulo entre esas dos rectas, $\varphi$, es la **medida del diedro**.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[7,2],"D":[2,2],"E":[1,6],"F":[6,6],"M":[4.5,2],"N":[3.5,1],"Q":[3.75,5]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["D","E"],["C","F"],["E","F"],["M","N","accent"],["M","Q","accent"]],"fill":[["A","B","C","D"]],"shade":[["D","C","F","E"]],"ang":[{"v":"M","a":"Q","b":"N","t":"φ"}],"dots":["M"],"txt":[{"at":[1.6,0.5],"t":"α"},{"at":[5.5,4.5],"t":"β"}],"w":320}

Dos planos perpendiculares forman un diedro de $90^\circ$. Una recta perpendicular a un plano está contenida en todo plano perpendicular a él que pasa por la recta.

Un **triedro** es la figura formada por tres semirrectas (aristas) que parten de un mismo vértice y no están en un mismo plano. Sus tres **caras** son ángulos planos $\alpha$, $\beta$, $\gamma$ y cumplen:

$$\lvert \beta - \gamma \rvert < \alpha < \beta + \gamma \qquad\text{y}\qquad \alpha + \beta + \gamma < 360^\circ$$

> **Ejemplo:** ¿existe un triedro con caras de $50^\circ$, $60^\circ$ y $100^\circ$? Cada cara es menor que la suma de las otras dos ($100 < 110$) y la suma es $210^\circ < 360^\circ$. Sí existe. Con $40^\circ$, $50^\circ$ y $100^\circ$ no: $100 > 90$.

> **Recuerda:** la suma de las caras de un triedro (y de cualquier ángulo poliedro convexo) siempre es **menor que $360^\circ$**.

@teoria Poliedros convexos y teorema de Euler
Un **poliedro** es un sólido limitado por polígonos (**caras**). Sus lados son las **aristas** y sus esquinas son los **vértices**. Es **convexo** si el segmento entre dos puntos cualesquiera queda dentro del sólido.

**Teorema de Euler** (poliedros convexos):

$$C + V = A + 2$$

> **Ejemplo:** el cubo tiene $C = 6$, $V = 8$, $A = 12$. Se cumple $6 + 8 = 12 + 2$.

**Conteos que acompañan a Euler:**

- Cada arista pertenece a **2** caras: $A = \dfrac{\text{suma de los lados de todas las caras}}{2}$.
- Cada arista une **2** vértices: $A = \dfrac{\text{suma de las aristas que concurren en cada vértice}}{2}$.
- Suma de **ángulos de todas las caras**: $360^\circ\,(V - 2)$.

> **Ejemplo:** un poliedro convexo tiene 8 caras triangulares. Suma de lados: $8 \cdot 3 = 24$, así que $A = 12$. Euler: $8 + V = 12 + 2$ y $V = 6$ (es un octaedro). Suma de ángulos de las caras: $360^\circ(6 - 2) = 1440^\circ$, que coincide con $8 \cdot 180^\circ$.

@teoria Los cinco poliedros regulares
Un poliedro es **regular** si todas sus caras son polígonos regulares iguales y en todos los vértices concurren el mismo número de caras. Solo existen **cinco**, porque en cada vértice la suma de los ángulos de las caras debe ser menor que $360^\circ$ (tres hexágonos ya suman $360^\circ$).

| Poliedro | Cara | $C$ | $V$ | $A$ |
|---|---|---|---|---|
| Tetraedro | triángulo | 4 | 4 | 6 |
| Hexaedro (cubo) | cuadrado | 6 | 8 | 12 |
| Octaedro | triángulo | 8 | 6 | 12 |
| Dodecaedro | pentágono | 12 | 20 | 30 |
| Icosaedro | triángulo | 20 | 12 | 30 |

**Con arista $a$:**

| | Área total | Volumen | Otras medidas |
|---|---|---|---|
| Tetraedro | $a^2\sqrt{3}$ | $\dfrac{a^3\sqrt{2}}{12}$ | altura $\dfrac{a\sqrt{6}}{3}$ |
| Hexaedro | $6a^2$ | $a^3$ | diagonal $a\sqrt{3}$ |
| Octaedro | $2a^2\sqrt{3}$ | $\dfrac{a^3\sqrt{2}}{3}$ | diagonal $a\sqrt{2}$ |

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[6.5,2],"D":[3.83,5],"G":[3.83,0.667]},"seg":[["A","B"],["B","C"],["C","A","dash"],["D","A"],["D","B"],["D","C"],["D","G","dash"]],"fill":[["A","B","D"]],"dots":["G"],"len":[["A","B","a"],["D","G","h"]],"cap":"Tetraedro regular: D es el vértice, G el centro de la base (arista oculta CA en punteado).","w":300}

> **Ejemplo (tetraedro):** $a = 6$: $A_T = 4 \cdot \dfrac{6^2\sqrt{3}}{4} = 36\sqrt{3}$ (cuatro triángulos equiláteros), $h = \dfrac{6\sqrt{6}}{3} = 2\sqrt{6}$ y $V = \dfrac{6^3\sqrt{2}}{12} = 18\sqrt{2}$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[7,2],"D":[2,2],"T":[3.5,5],"U":[3.5,-3]},"seg":[["A","B"],["B","C"],["C","D","dash"],["D","A","dash"],["T","A"],["T","B"],["T","C"],["T","D","dash"],["U","A"],["U","B"],["U","C"],["U","D","dash"],["T","U","dash"]],"len":[["A","B","a"]],"cap":"Octaedro regular: dos pirámides de base cuadrada unidas por la base; el segmento TU es su diagonal.","w":280}

> **Ejemplo (octaedro):** $a = 4$: $A_T = 2 \cdot 16\sqrt{3} = 32\sqrt{3}$, $V = \dfrac{64\sqrt{2}}{3}$ y la diagonal es $4\sqrt{2}$.

> **Truco:** el volumen del octaedro es el de **dos pirámides** de base cuadrada de lado $a$ y altura $\dfrac{a\sqrt{2}}{2}$: $2 \cdot \dfrac{1}{3}\,a^2 \cdot \dfrac{a\sqrt{2}}{2} = \dfrac{a^3\sqrt{2}}{3}$.

@teoria Troncos de pirámide, de prisma y de cono
Un **tronco de pirámide** (o de cono) resulta de cortar la pirámide (o el cono) con un plano **paralelo a la base** y quitar la parte de arriba. Tiene dos bases paralelas, de áreas $B$ (mayor) y $b$ (menor), y una altura $h$ entre ellas.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[8,2],"D":[2,2],"E":[2,4.5],"F":[5,4.5],"G":[6,5.5],"H":[3,5.5],"_O":[4,1],"_P":[4,5]},"seg":[["A","B"],["B","C"],["C","D","dash"],["D","A","dash"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["D","H","dash"],["_O","_P","dash"]],"len":[["A","B","a"],["E","F","b"],["_O","_P","h"]],"dots":["_O","_P"],"w":300}

**Tronco de pirámide:**

$$V = \frac{h}{3}\left(B + b + \sqrt{B\,b}\right)$$

Si es regular, la **superficie lateral** es $A_L = \dfrac{P + p}{2} \cdot a_p$ (semisuma de los perímetros de las bases por el apotema del tronco). Las bases son semejantes: $\dfrac{b}{B} = \left(\dfrac{\text{lado menor}}{\text{lado mayor}}\right)^2$.

> **Ejemplo:** bases cuadradas de lados 6 y 2, altura 3. $B = 36$, $b = 4$, $\sqrt{Bb} = 12$. $V = \dfrac{3}{3}(36 + 4 + 12) = 52$.

**Tronco de cono recto** (radios $R > r$, altura $h$, generatriz $g$):

$$V = \frac{\pi h}{3}\left(R^2 + R\,r + r^2\right) \qquad A_L = \pi (R + r)\,g \qquad g^2 = h^2 + (R - r)^2$$

> **Ejemplo:** $R = 5$, $r = 2$, $h = 4$. $g = \sqrt{16 + 9} = 5$. $V = \dfrac{4\pi}{3}(25 + 10 + 4) = 52\pi$. $A_L = \pi(7)(5) = 35\pi$.

**Tronco de prisma triangular recto:** se corta un prisma con un plano oblicuo; las aristas laterales miden $a$, $b$, $c$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[7,2],"E":[0,3],"F":[5,4],"G":[7,7]},"seg":[["A","B"],["B","C"],["C","A","dash"],["A","E"],["B","F"],["C","G"],["E","F"],["F","G"],["G","E"]],"len":[["A","E","a"],["B","F","b"],["C","G","c"]],"w":280}

$$V = S_{\text{sr}} \cdot \frac{a + b + c}{3}$$

donde $S_{\text{sr}}$ es el área de la **sección recta** (la base, si el prisma es recto). Para un **tronco de cilindro** recto de radio $R$ con generatrices máxima $g_1$ y mínima $g_2$: $V = \pi R^2 \cdot \dfrac{g_1 + g_2}{2}$.

> **Ejemplo:** base con área 24 y aristas laterales 3, 4 y 5: $V = 24 \cdot \dfrac{3 + 4 + 5}{3} = 24 \cdot 4 = 96$.

@teoria Teorema de Pappus-Guldin
Sirve para hallar áreas y volúmenes de los **sólidos de revolución**: se obtienen al girar una figura plana $360^\circ$ alrededor de un **eje** de su plano que no la corta. Todo depende de la distancia $d$ del **centroide** (centro de gravedad) al eje.

- **Área** de la superficie generada por una línea (o por el perímetro de una figura) de longitud $L$: $A = 2\pi d \cdot L$.
- **Volumen** del sólido generado por una región de área $S$: $V = 2\pi d \cdot S$.

Aquí $d$ es la distancia del centroide de la línea o de la región al eje. En figuras simétricas, el centroide está en el **centro** (círculo, cuadrado, rectángulo). En un triángulo está a $\dfrac{1}{3}$ de la altura desde la base.

@fig {"t":"geo","pts":{"O":[4,0],"_a1":[0,-3],"_a2":[0,3],"_H":[0,0]},"seg":[["_a1","_a2","dash"],["_H","O","arrow"]],"circ":[{"c":"O","r":1.5,"fill":true}],"dots":["O"],"len":[["_H","O","d"]],"txt":[{"at":[0.6,3.4],"t":"eje"}],"w":280}

> **Ejemplo (toro):** un círculo de radio $r = 3$ cuyo centro está a $d = 10$ del eje. Volumen: $V = 2\pi(10)(\pi \cdot 3^2) = 180\pi^2$. Área: $A = 2\pi(10)(2\pi \cdot 3) = 120\pi^2$.

> **Ejemplo (comprobación):** un rectángulo de $4 \times 3$ que gira sobre su lado de 3. Su centroide está a $d = 2$ del eje y $S = 12$: $V = 2\pi(2)(12) = 48\pi$, que es el volumen del cilindro de radio 4 y altura 3 ($\pi \cdot 16 \cdot 3$).

> **Ojo:** si el eje corta la figura o si la figura tiene partes a ambos lados del eje, el teorema no se aplica directamente.

@formulas
- Tres perpendiculares: $PA \perp \alpha$, $AH \perp \ell \Rightarrow PH \perp \ell$ y $PH^2 = PA^2 + AH^2$.
- Triedro: $\lvert \beta - \gamma \rvert < \alpha < \beta + \gamma$; $\alpha + \beta + \gamma < 360^\circ$.
- Euler: $C + V = A + 2$. $\; A = \dfrac{\sum \text{lados de las caras}}{2}$. Suma de ángulos de las caras $= 360^\circ(V - 2)$.
- Tetraedro: $A_T = a^2\sqrt{3}$, $\; h = \dfrac{a\sqrt{6}}{3}$, $\; V = \dfrac{a^3\sqrt{2}}{12}$.
- Hexaedro: $A_T = 6a^2$, $\; V = a^3$, $\; D = a\sqrt{3}$.
- Octaedro: $A_T = 2a^2\sqrt{3}$, $\; V = \dfrac{a^3\sqrt{2}}{3}$, $\; D = a\sqrt{2}$.
- Tronco de pirámide: $V = \dfrac{h}{3}\left(B + b + \sqrt{Bb}\right)$.
- Tronco de cono: $V = \dfrac{\pi h}{3}(R^2 + Rr + r^2)$, $\; A_L = \pi(R + r)g$, $\; g^2 = h^2 + (R - r)^2$.
- Tronco de prisma triangular: $V = S_{\text{sr}} \cdot \dfrac{a + b + c}{3}$.
- Pappus-Guldin: $A = 2\pi d\,L$; $\; V = 2\pi d\,S$.

@errores
- Dar $PA$ como distancia del punto a la recta $\ell$, en lugar de la hipotenusa $PH$.
- Confundir rectas **alabeadas** con paralelas: las alabeadas no se cortan, pero tampoco son coplanares.
- Aplicar Euler a un poliedro no convexo sin revisar (la fórmula vale para poliedros convexos y para los «simples»).
- En Euler con caras mixtas, olvidar **dividir entre 2** la suma de lados de las caras (cada arista se cuenta dos veces).
- En el tronco de pirámide, promediar las bases: $V \ne h \cdot \dfrac{B + b}{2}$. Falta el término $\sqrt{Bb}$ y el factor $\dfrac{1}{3}$.
- En el tronco de cono, usar la generatriz $g$ como altura en el volumen.
- En Pappus, medir $d$ desde el borde de la figura en lugar de hacerlo desde el **centroide**.
- Olvidar que en el octaedro el volumen lleva $\dfrac{1}{3}$: el $\dfrac{a^3\sqrt{2}}{3}$ es de dos pirámides.

@ejemplo De la teoría al ejercicio: tres perpendiculares
@q
El triángulo $ABC$ está en un plano $\alpha$, es recto en $B$ y $AB = 6$. Desde $A$ se levanta $PA \perp \alpha$ con $PA = 8$. ¿Cuál es la distancia de $P$ a la recta $BC$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[7,2.2],"P":[0,5]},"seg":[["A","B"],["B","C"],["C","A"],["P","A"],["P","B","accent"],["P","C","dash"]],"fill":[["A","B","C"]],"ang":[{"v":"A","a":"B","b":"P","right":true},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","6"],["P","A","8"]],"w":300}
@idea
Tarjeta **Recta perpendicular a un plano y teorema de las tres perpendiculares**. Hay una perpendicular al plano ($PA$), una recta del plano ($BC$) y $AB \perp BC$: el teorema dice que $PB \perp BC$, entonces $PB$ es la distancia pedida.
@trad
$PA \perp \alpha$, $AB \perp BC$ con $AB$ y $BC$ en $\alpha$. Por el teorema de las tres perpendiculares, $PB \perp BC$. La distancia de $P$ a $BC$ es $PB$.

En el triángulo $PAB$, recto en $A$:

$$PB = \sqrt{PA^2 + AB^2} = \sqrt{64 + 36} = 10$$

**Respuesta: 10.**
@fast
$6$ y $8$ son los catetos de un triángulo **3-4-5 ampliado al doble**: la hipotenusa es 10. No hace falta calcular nada más; ni siquiera necesitas $BC$.

@ejemplo De la teoría al ejercicio: Euler con caras de dos tipos
@q
Un poliedro convexo tiene 4 caras triangulares y 4 caras hexagonales. ¿Cuántos vértices tiene?
@idea
Tarjeta **Poliedros convexos y teorema de Euler**. Con los lados de las caras se halla el número de aristas ($A = \dfrac{\text{suma de lados}}{2}$) y con Euler el de vértices.
@trad
Número de caras: $C = 4 + 4 = 8$.

Suma de lados de todas las caras: $4 \cdot 3 + 4 \cdot 6 = 12 + 24 = 36$. Cada arista se cuenta en dos caras:

$$A = \frac{36}{2} = 18$$

Teorema de Euler: $C + V = A + 2 \Rightarrow 8 + V = 20 \Rightarrow V = 12$.

**Respuesta: 12 vértices** (es el tetraedro truncado).
@fast
Todo en una línea: $V = A + 2 - C = \dfrac{4 \cdot 3 + 4 \cdot 6}{2} + 2 - 8 = 18 - 6 = 12$.

@ejemplo De la teoría al ejercicio: Pappus-Guldin
@q
Una región plana semicircular de radio $r$ gira alrededor de su diámetro. Sabiendo que el centroide de un semicírculo está a $\dfrac{4r}{3\pi}$ de su diámetro, halla el volumen del sólido generado.
@idea
Tarjeta **Teorema de Pappus-Guldin**. El dato del centroide es justo la distancia $d$ al eje, y el área del semicírculo es $S = \dfrac{\pi r^2}{2}$. El resultado debe ser el volumen de una esfera.
@trad
Distancia del centroide al eje: $d = \dfrac{4r}{3\pi}$. Área: $S = \dfrac{\pi r^2}{2}$.

$$V = 2\pi d \cdot S = 2\pi \cdot \frac{4r}{3\pi} \cdot \frac{\pi r^2}{2} = \frac{4\pi r^3}{3}$$

**Respuesta: $\dfrac{4}{3}\pi r^3$**, el volumen de la esfera de radio $r$. Se confirma que el teorema funciona.
@fast
$2\pi \cdot \dfrac{4r}{3\pi} = \dfrac{8r}{3}$ y $\dfrac{8r}{3} \cdot \dfrac{\pi r^2}{2} = \dfrac{4\pi r^3}{3}$. El $\pi$ del centroide se cancela con el $\pi$ del factor $2\pi$.

@ejercicio
id: ge-espacio-e01
nivel: 1
diag: si
@q
Un poliedro convexo tiene 8 caras y 12 vértices. ¿Cuántas aristas tiene?
@opts
A) 14
B) 20
C) 18
D) 22
E) 16
@ans C
@idea
Tarjeta **Poliedros convexos y teorema de Euler**: $C + V = A + 2$. Se conocen $C$ y $V$ y se despeja $A$.
@trad
$C + V = A + 2 \Rightarrow 8 + 12 = A + 2 \Rightarrow A = 18$.

**Respuesta: 18 (C).** El 20 es $C + V$, que olvida restar 2.
@fast
Aristas $= C + V - 2 = 20 - 2 = 18$. (Es el prisma hexagonal: 8 caras, 12 vértices, 18 aristas.)

@ejercicio
id: ge-espacio-e02
nivel: 1
@q
La arista de un tetraedro regular mide 6 cm. ¿Cuál es su área total, en cm²?
@opts
A) $36\sqrt{3}$
B) $9\sqrt{3}$
C) $18\sqrt{3}$
D) 36
E) $24\sqrt{3}$
@ans A
@idea
Tarjeta **Los cinco poliedros regulares**: el tetraedro regular tiene 4 caras que son triángulos equiláteros de lado $a$. Área total $= 4 \cdot \dfrac{a^2\sqrt{3}}{4} = a^2\sqrt{3}$.
@trad
Área de un triángulo equilátero de lado 6: $\dfrac{6^2\sqrt{3}}{4} = 9\sqrt{3}$.

Hay 4 caras: $4 \cdot 9\sqrt{3} = 36\sqrt{3}$.

**Respuesta: $36\sqrt{3}$ (A).** El $9\sqrt{3}$ es el área de una sola cara.
@fast
Fórmula directa: $A_T = a^2\sqrt{3} = 36\sqrt{3}$.

@ejercicio
id: ge-espacio-e03
nivel: 2
diag: si
@q
Un punto $P$ está a 9 cm de un plano $\alpha$ y su proyección sobre el plano es $A$. En $\alpha$ hay una recta $\ell$ cuya distancia a $A$ es 12 cm. ¿Cuál es la distancia de $P$ a la recta $\ell$?

@fig {"t":"geo","pts":{"_Q1":[0,0],"_Q2":[8,0],"_Q3":[10,2.2],"_Q4":[2,2.2],"A":[3.5,0.4],"H":[4.136,1.1],"P":[3.5,5.4],"_L1":[1.5,1.1],"_L2":[8.5,1.1]},"seg":[["_Q1","_Q2"],["_Q2","_Q3"],["_Q3","_Q4"],["_Q4","_Q1"],["_L1","_L2"],["P","A","accent"],["A","H"],["P","H","dash"]],"fill":[["_Q1","_Q2","_Q3","_Q4"]],"ang":[{"v":"A","a":"H","b":"P","right":true}],"dots":["A","H","P"],"len":[["P","A","9"],["A","H","12"],["P","H","x"]],"txt":[{"at":[9.4,1.1],"t":"ℓ"},{"at":[1,0.5],"t":"α"}],"w":340}
@opts
A) 21
B) 15
C) $3\sqrt{7}$
D) 225
E) 12
@ans B
@idea
Tarjeta **Recta perpendicular a un plano y teorema de las tres perpendiculares**. $PA \perp \alpha$ y $AH \perp \ell$ implican $PH \perp \ell$: la distancia pedida es $PH$, la hipotenusa del triángulo rectángulo $PAH$.
@pista
La distancia de $A$ a la recta $\ell$ es el segmento $AH$ perpendicular a $\ell$.
@trad
Triángulo $PAH$ recto en $A$, con $PA = 9$ y $AH = 12$:

$$PH = \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15$$

**Respuesta: 15 cm (B).** El 21 suma los catetos; el 225 es $PH^2$ y $3\sqrt{7}$ resulta de restar en vez de sumar.
@fast
$9 : 12 = 3 : 4$, es el triángulo 3-4-5 ampliado por 3. La hipotenusa vale $5 \cdot 3 = 15$.

@ejercicio
id: ge-espacio-e04
nivel: 2
@q
Las tres caras de un triedro miden $60^\circ$, $80^\circ$ y $x$, con $x$ un número entero de grados. ¿Cuántos valores puede tomar $x$?
@opts
A) 118
B) 120
C) 139
D) 119
E) 159
@ans D
@idea
Tarjeta **Ángulo diedro y ángulo triedro**: cada cara es mayor que la diferencia y menor que la suma de las otras dos, y las tres suman menos de $360^\circ$.
@pista
Escribe $\lvert 80 - 60 \rvert < x < 80 + 60$ y comprueba la suma $60 + 80 + x < 360$.
@trad
Condición con las otras dos caras: $\lvert 80 - 60 \rvert < x < 80 + 60$, o sea $20 < x < 140$.

Condición de la suma: $60 + 80 + x < 360 \Rightarrow x < 220$, que ya se cumple.

Los enteros de 21 a 139 son $139 - 21 + 1 = 119$ valores.

**Respuesta: 119 (D).** El 118 y el 120 son errores de borde: los extremos 20 y 140 no valen.
@fast
Entre 20 y 140 (sin incluir los extremos) hay $140 - 20 - 1 = 119$ enteros.

@ejercicio
id: ge-espacio-e05
nivel: 2
@q
Calcula el volumen de un octaedro regular de arista 6 cm.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[7,2],"D":[2,2],"T":[3.5,5],"U":[3.5,-3]},"seg":[["A","B"],["B","C"],["C","D","dash"],["D","A","dash"],["T","A"],["T","B"],["T","C"],["T","D","dash"],["U","A"],["U","B"],["U","C"],["U","D","dash"]],"len":[["A","B","6"]],"w":260}
@opts
A) $36\sqrt{2}$
B) $144\sqrt{2}$
C) $72\sqrt{3}$
D) $216\sqrt{2}$
E) $72\sqrt{2}$
@ans E
@idea
Tarjeta **Los cinco poliedros regulares**: $V = \dfrac{a^3\sqrt{2}}{3}$, o bien dos pirámides de base cuadrada de lado $a$ cuya altura es la mitad de la diagonal del cuadrado.
@pista
La altura de cada pirámide es la mitad de la diagonal del cuadrado central: $\dfrac{a\sqrt{2}}{2}$.
@trad
Altura de cada pirámide: $\dfrac{6\sqrt{2}}{2} = 3\sqrt{2}$. Área de la base: $6^2 = 36$.

Volumen de una pirámide: $\dfrac{1}{3} \cdot 36 \cdot 3\sqrt{2} = 36\sqrt{2}$.

El octaedro son dos pirámides: $2 \cdot 36\sqrt{2} = 72\sqrt{2}$.

**Respuesta: $72\sqrt{2}$ cm³ (E).** La alternativa A es una sola pirámide y la D olvida el factor $\dfrac{1}{3}$.
@fast
Fórmula: $\dfrac{a^3\sqrt{2}}{3} = \dfrac{216\sqrt{2}}{3} = 72\sqrt{2}$.

@ejercicio
id: ge-espacio-e06
nivel: 2
@q
Un tronco de pirámide cuadrangular regular tiene bases cuadradas de lados 8 cm y 4 cm, y su altura es 9 cm. Halla su volumen.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[8,2],"D":[2,2],"E":[2,4.5],"F":[5,4.5],"G":[6,5.5],"H":[3,5.5],"_O":[4,1],"_P":[4,5]},"seg":[["A","B"],["B","C"],["C","D","dash"],["D","A","dash"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["D","H","dash"],["_O","_P","dash"]],"len":[["A","B","8"],["E","F","4"],["_O","_P","9"]],"dots":["_O","_P"],"w":300}
@opts
A) 240
B) 288
C) 336
D) 360
E) 720
@ans C
@idea
Tarjeta **Troncos de pirámide, de prisma y de cono**: $V = \dfrac{h}{3}\left(B + b + \sqrt{Bb}\right)$. Las áreas de las bases se calculan con los lados dados.
@trad
Áreas: $B = 8^2 = 64$ y $b = 4^2 = 16$. $\sqrt{Bb} = \sqrt{1024} = 32$.

$$V = \frac{9}{3}(64 + 16 + 32) = 3 \cdot 112 = 336$$

**Respuesta: 336 cm³ (C).** El 360 sale de $h \cdot \dfrac{B + b}{2}$ (promedio de bases) y el 240 de olvidar el término $\sqrt{Bb}$.
@fast
$\sqrt{Bb}$ es el área de la «base media geométrica»: $8 \cdot 4 = 32$ (producto de los lados), sin raíces. Entonces $3(64 + 16 + 32) = 336$.

@ejercicio
id: ge-espacio-e07
nivel: 3
@q
Un cuadrado de lado 3 gira alrededor de una recta de su plano, paralela a uno de sus lados y situada a 2 de ese lado (la recta no corta al cuadrado). ¿Cuál es el área total de la superficie del sólido generado?

@fig {"t":"geo","pts":{"_a1":[0,-1],"_a2":[0,4],"S1":[2,0],"S2":[5,0],"S3":[5,3],"S4":[2,3],"_H":[0,1.5],"_M":[2,1.5]},"seg":[["_a1","_a2","dash"],["S1","S2"],["S2","S3"],["S3","S4"],["S4","S1"],["_H","_M","arrow"]],"fill":[["S1","S2","S3","S4"]],"len":[["S1","S2","3"],["S1","S4","3"]],"txt":[{"at":[0.6,-0.6],"t":"eje"},{"at":[1,1.9],"t":"2"}],"w":260}
@opts
A) $63\pi$
B) $42\pi$
C) $168\pi$
D) $84\pi$
E) $126\pi$
@ans D
@idea
Tarjeta **Teorema de Pappus-Guldin**: el área de la superficie es $A = 2\pi d \cdot L$, con $L$ el **perímetro** del cuadrado y $d$ la distancia de su centroide (el centro) al eje.
@pista
El centroide de un cuadrado es su centro: está a $2 + \dfrac{3}{2}$ del eje.
@trad
Distancia del centro al eje: $d = 2 + 1{,}5 = 3{,}5$. Perímetro: $L = 4 \cdot 3 = 12$.

$$A = 2\pi \cdot 3{,}5 \cdot 12 = 84\pi$$

Comprobación directa: el sólido es un anillo cilíndrico de radios 2 y 5 y altura 3. Superficie: lateral exterior $2\pi(5)(3) = 30\pi$, lateral interior $2\pi(2)(3) = 12\pi$ y las dos coronas $2 \cdot \pi(5^2 - 2^2) = 42\pi$. Total: $30\pi + 12\pi + 42\pi = 84\pi$.

**Respuesta: $84\pi$ (D).** El $63\pi$ es el **volumen** ($2\pi \cdot 3{,}5 \cdot 9$).
@fast
$2\pi \cdot 3{,}5 = 7\pi$ y $7\pi \cdot 12 = 84\pi$. Para el volumen se usaría el área 9 en lugar del perímetro 12.

@ejercicio
id: ge-espacio-e08
nivel: 3
@q
Un tronco de cono recto tiene radios de bases 3 cm y 8 cm, y su generatriz mide 13 cm. Calcula su volumen, en cm³.
@opts
A) $216\pi$
B) $388\pi$
C) $291\pi$
D) $1\,164\pi$
E) $504\pi$
@ans B
@idea
Tarjeta **Troncos de pirámide, de prisma y de cono**: el volumen usa la **altura** $h$, no la generatriz. Primero se halla $h$ con $g^2 = h^2 + (R - r)^2$ y luego $V = \dfrac{\pi h}{3}(R^2 + Rr + r^2)$.
@pista
La diferencia de radios $R - r = 5$ y la generatriz 13 forman con $h$ un triángulo rectángulo notable.
@trad
$h = \sqrt{13^2 - (8 - 3)^2} = \sqrt{169 - 25} = \sqrt{144} = 12$.

$$V = \frac{\pi \cdot 12}{3}\left(8^2 + 8 \cdot 3 + 3^2\right) = 4\pi\,(64 + 24 + 9) = 4\pi \cdot 97 = 388\pi$$

**Respuesta: $388\pi$ cm³ (B).** El $1\,164\pi$ olvida el factor $\dfrac{1}{3}$. El $216\pi$ es el **área total**.
@fast
El triángulo de lados 5 y 13 es el triángulo 5-12-13: $h = 12$ sin cuentas. Luego $\dfrac{12}{3} = 4$ y $64 + 24 + 9 = 97$.
