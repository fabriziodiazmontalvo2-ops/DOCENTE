@leccion f1-vectores
titulo: Vectores
resumen: Aprenderás a sumar vectores con el polígono, el paralelogramo y la descomposición rectangular, y a hallar resultantes máximas, mínimas y en cuadrículas, herramientas que usarás en toda la mecánica.
prerrequisitos: tr-agudos, f1-dimensional

@examen
La UNCP pregunta vectores directamente o como primer paso de un problema de fuerzas. Los modelos que se repiten:

- **Vectores en una cuadrícula o dentro de una figura** (cuadrado, hexágono): piden el módulo de una combinación como $|\vec{A} + \vec{B} + \vec{C} - \vec{D}|$, como en la Primera Selección 2018. Se resuelve contando cuadraditos o con el método del polígono.
- **Un vector en función de otros** dentro de un triángulo, con un punto que divide un lado en una razón o con el baricentro, como en la UNCP 2023-II: se sigue un camino de flechas.
- **Resultante de dos vectores que forman un ángulo** (fórmula del paralelogramo), casi siempre con ángulos notables: $37^\circ$, $53^\circ$, $60^\circ$, $90^\circ$, $120^\circ$.
- **Resultante máxima y mínima**: con ellas se halla cada módulo y luego la resultante para otro ángulo.
- **Descomposición rectangular** de varias fuerzas con ángulos de $37^\circ$, $53^\circ$, $30^\circ$ o $45^\circ$.
- **Vectores con coordenadas** ($\hat{i}$, $\hat{j}$): módulo y vector unitario.

Lo que decide: **dibujar los vectores** con sus ángulos y elegir el método según cómo vienen (en cadena → polígono; desde un mismo punto → paralelogramo o componentes).

@teoria Magnitudes vectoriales y elementos de un vector
Una magnitud **vectorial** necesita, además de un número, una **dirección** y un **sentido**: no es lo mismo empujar una carretilla hacia adelante que hacia atrás. Se representa con un **vector**, una flecha que se escribe $\vec{A}$.

- **Módulo** $|\vec{A}|$, o simplemente $A$: el tamaño de la flecha, con su unidad. Nunca es negativo.
- **Dirección:** la recta sobre la que está; se da con el ángulo $\theta$ que forma con el eje $x$ positivo.
- **Sentido:** hacia dónde apunta la punta de la flecha.
- **Origen** o punto de aplicación: donde empieza la flecha.

@fig {"t":"geo","pts":{"O":[0,0],"_x1":[-0.6,0],"_x2":[5.4,0],"_y1":[0,-0.6],"_y2":[0,4],"_p":[4,3]},"seg":[["_x1","_x2","arrow"],["_y1","_y2","arrow"],["O","_p","force","A"]],"ang":[{"v":"O","a":"_x2","b":"_p","t":"θ"}],"txt":[{"at":[5.5,-0.45],"t":"x"},{"at":[0.4,4.1],"t":"y"},{"at":[1.25,2.2],"t":"módulo A"}],"w":260,"cap":"Vector A: módulo, dirección θ y sentido (hacia la punta)"}

> **Ejemplo:** una fuerza de 5 N que forma $37^\circ$ con el eje $x$, hacia arriba y a la derecha: módulo 5 N, dirección $37^\circ$, sentido hacia arriba a la derecha.

Dos vectores son **iguales** si tienen el mismo módulo, dirección y sentido, aunque estén en lugares distintos. El **opuesto** $-\vec{A}$ tiene el mismo módulo y la misma dirección, pero sentido contrario.

> **Ojo:** el signo menos de $-\vec{A}$ voltea la flecha; no cambia su tamaño: $|-\vec{A}| = |\vec{A}|$.

@teoria Método del polígono
Para sumar varios vectores, colócalos **uno a continuación del otro**: el origen de cada uno en la punta del anterior. La **resultante** $\vec{R}$ va del origen del primero a la punta del último.

@fig {"t":"geo","pts":{"O":[0,0],"_p1":[3,0],"_p2":[4,3],"_p3":[3,4]},"seg":[["O","_p1","force","A"],["_p1","_p2","force","B"],["_p2","_p3","force","C"],["O","_p3","arrow"]],"txt":[{"at":[1.05,2.35],"t":"R"}],"w":220,"cap":"R = A + B + C: del origen de A a la punta de C"}

> **Ejemplo:** en la figura, $\vec{A}$ avanza 3 a la derecha; $\vec{B}$, 1 a la derecha y 3 hacia arriba; $\vec{C}$, 1 a la izquierda y 1 hacia arriba. En total: $3 + 1 - 1 = 3$ a la derecha y $0 + 3 + 1 = 4$ hacia arriba, así que $R = \sqrt{3^{2} + 4^{2}} = 5$.

**En una cuadrícula** cuenta cuadraditos: suma por separado los avances horizontales (derecha $+$, izquierda $-$) y los verticales (arriba $+$, abajo $-$); al final aplica Pitágoras.

**Restar** es sumar el opuesto: $\vec{A} - \vec{B} = \vec{A} + (-\vec{B})$. En la cuadrícula, a $\vec{B}$ le cambias los dos signos.

> **Truco:** si los vectores forman un **polígono cerrado** (la punta del último cae en el origen del primero), la resultante es **cero**. Y si dos caminos de flechas van del mismo punto inicial al mismo punto final, los dos suman lo mismo.

**Un vector en función de otros:** para escribir $\overrightarrow{PQ}$ con vectores conocidos, ve de $P$ a $Q$ por un camino de flechas conocidas. Si recorres una flecha al revés, entra con signo menos.

> **Ejemplo:** en el triángulo $ABC$, con $\overrightarrow{AB} = \vec{a}$ y $\overrightarrow{AC} = \vec{b}$: $\ \overrightarrow{BC} = \overrightarrow{BA} + \overrightarrow{AC} = -\vec{a} + \vec{b}$. Si $M$ es el punto medio de $\overline{BC}$: $\ \overrightarrow{AM} = \vec{a} + \tfrac{1}{2}(\vec{b} - \vec{a}) = \dfrac{\vec{a} + \vec{b}}{2}$.

> **Truco:** si $N$ está en $\overline{BC}$ con $BN : NC = m : n$, entonces $\overrightarrow{AN} = \dfrac{n\,\vec{a} + m\,\vec{b}}{m + n}$: pesa más el vértice que está más cerca de $N$. Y si $G$ es el baricentro del triángulo, $\overrightarrow{AG} = \dfrac{\vec{a} + \vec{b}}{3}$.

@teoria Método del paralelogramo
Si dos vectores $\vec{A}$ y $\vec{B}$ salen del **mismo origen** y forman un ángulo $\theta$, la resultante es la diagonal del paralelogramo que forman:

@fig {"t":"geo","pts":{"O":[0,0],"_a":[5,0],"_b":[1.5,2.598],"_c":[6.5,2.598]},"seg":[["O","_a","force","A"],["O","_b","force","B"],["_a","_c","dash"],["_b","_c","dash"],["O","_c","arrow"]],"ang":[{"v":"O","a":"_a","b":"_b","t":"θ"}],"txt":[{"at":[3.3,1.85],"t":"R"}],"w":300,"cap":"A = 5, B = 3 y θ = 60°: la diagonal R mide 7"}

$$R = \sqrt{A^{2} + B^{2} + 2AB\cos\theta}$$

> **Ejemplo:** $A = 5$, $B = 3$ y $\theta = 60^\circ$: $R = \sqrt{25 + 9 + 2(5)(3)\left(\tfrac{1}{2}\right)} = \sqrt{49} = 7$.

Casos que conviene saber de memoria:

| Ángulo $\theta$ | Resultante |
|---|---|
| $0^\circ$ (mismo sentido) | $R = A + B$ |
| $90^\circ$ | $R = \sqrt{A^{2} + B^{2}}$ |
| $180^\circ$ (sentidos opuestos) | $R = A - B$, con $A \ge B$ |
| $60^\circ$ y $A = B$ | $R = A\sqrt{3}$ |
| $90^\circ$ y $A = B$ | $R = A\sqrt{2}$ |
| $120^\circ$ y $A = B$ | $R = A$ |

> **Ojo:** si $\theta > 90^\circ$ el coseno es **negativo**: $\cos 120^\circ = -\tfrac{1}{2}$, $\cos 127^\circ = -0{,}6$, $\cos 143^\circ = -0{,}8$. Olvidar ese signo es la trampa más común.

> **Truco:** memoriza la terna $3$, $5$, $7$: dos vectores de 3 y 5 que forman $60^\circ$ dan resultante 7. Cualquier múltiplo sirve: 6 y 10 con $60^\circ$ dan 14.

@teoria Resultante máxima, mínima y diferencia de vectores
Al cambiar el ángulo entre dos vectores, la resultante cambia entre dos extremos:

- **Máxima:** con $\theta = 0^\circ$ (mismo sentido), $R_{\text{máx}} = A + B$.
- **Mínima:** con $\theta = 180^\circ$ (sentidos opuestos), $R_{\text{mín}} = A - B$, con $A \ge B$.

Cualquier otra resultante cumple $A - B \le R \le A + B$. Y de los dos extremos se despejan los módulos:

$$A = \frac{R_{\text{máx}} + R_{\text{mín}}}{2} \qquad\qquad B = \frac{R_{\text{máx}} - R_{\text{mín}}}{2}$$

> **Ejemplo:** si $R_{\text{máx}} = 17$ y $R_{\text{mín}} = 7$, entonces $A = 12$ y $B = 5$. Si fueran perpendiculares, $R = \sqrt{144 + 25} = 13$.

La **diferencia** $\vec{D} = \vec{A} - \vec{B}$ es la otra diagonal del paralelogramo: va de la punta de $\vec{B}$ a la punta de $\vec{A}$. Solo cambia el signo del último término:

@fig {"t":"geo","pts":{"O":[0,0],"_a":[5,0],"_b":[1.5,2.598]},"seg":[["O","_a","force","A"],["O","_b","force","B"],["_b","_a","arrow"]],"ang":[{"v":"O","a":"_a","b":"_b","t":"θ"}],"txt":[{"at":[3.85,1.75],"t":"A − B"}],"w":250}

$$D = |\vec{A} - \vec{B}| = \sqrt{A^{2} + B^{2} - 2AB\cos\theta}$$

> **Ejemplo:** con $A = 5$, $B = 3$ y $\theta = 60^\circ$: $D = \sqrt{25 + 9 - 15} = \sqrt{19}$, menor que la resultante (que era 7).

> **Truco:** dos fuerzas de 6 N y 8 N pueden dar cualquier resultante entre 2 N y 14 N, nunca 1 N ni 15 N. Así se descartan alternativas sin calcular.

@teoria Descomposición rectangular
Todo vector se puede reemplazar por dos vectores perpendiculares, sus **componentes**, sobre los ejes $x$ e $y$. Si $\vec{F}$ forma un ángulo $\theta$ con el eje $x$:

$$F_x = F\cos\theta \qquad\qquad F_y = F\operatorname{sen}\theta$$

@fig {"t":"geo","pts":{"O":[0,0],"_x2":[5.3,0],"_y2":[0,3.9],"_p":[4,3],"_px":[4,0],"_py":[0,3]},"seg":[["O","_x2","arrow"],["O","_y2","arrow"],["_p","_px","dash"],["_p","_py","dash"],["O","_px","bold"],["O","_py","bold"],["O","_p","force","F = 50 N"]],"ang":[{"v":"O","a":"_px","b":"_p","t":"37°"}],"txt":[{"at":[2,-0.5],"t":"Fx = 40 N"},{"at":[-1.15,1.5],"t":"Fy = 30 N"}],"w":300}

> **Ejemplo:** una fuerza de 50 N a $37^\circ$ sobre la horizontal: $F_x = 50\cos 37^\circ = 50(0{,}8) = 40$ N y $F_y = 50\operatorname{sen} 37^\circ = 50(0{,}6) = 30$ N. Es el triángulo 3-4-5 multiplicado por 10.

Para sumar **varios** vectores:

1. Descompón cada uno (cuidado con los signos: izquierda y abajo son negativos).
2. Suma todas las $x$: $R_x$. Suma todas las $y$: $R_y$.
3. Resultante: $R = \sqrt{R_x^{2} + R_y^{2}}$, y su dirección con $\tan\alpha = \dfrac{R_y}{R_x}$.

> **Recuerda:** el **coseno** va con el lado **pegado** al ángulo; el seno, con el lado opuesto. Si el ángulo se mide desde la vertical, las fórmulas se intercambian.

@teoria Vectores en el plano cartesiano y vector unitario
Un vector con origen en $(0;\ 0)$ y punta en $(x;\ y)$ se escribe con los vectores unitarios $\hat{i} = (1;\ 0)$ y $\hat{j} = (0;\ 1)$:

$$\vec{A} = (x;\ y) = x\,\hat{i} + y\,\hat{j} \qquad\qquad |\vec{A}| = \sqrt{x^{2} + y^{2}}$$

@fig {"t":"geo","pts":{"_o":[0,0],"_p":[3,4],"_px":[3,0],"_py":[0,4]},"axes":{"x":[-0.5,4.5],"y":[-0.5,5],"grid":true,"step":1},"seg":[["_p","_px","dash"],["_p","_py","dash"],["_o","_p","force","A"]],"w":240,"cap":"A = 3î + 4ĵ, de módulo 5"}

- Se suman y restan **componente por componente**: $(a;\ b) + (c;\ d) = (a + c;\ b + d)$, y $k(a;\ b) = (ka;\ kb)$.
- El vector que va de $P$ a $Q$ es $\overrightarrow{PQ} = Q - P$ (punta menos origen).
- El **vector unitario** $\hat{u}$ tiene módulo 1 y la misma dirección que $\vec{A}$: $\hat{u} = \dfrac{\vec{A}}{|\vec{A}|}$.

> **Ejemplo:** $\vec{A} = 3\hat{i} + 4\hat{j}$ tiene módulo $\sqrt{9 + 16} = 5$ y su unitario es $\hat{u} = \dfrac{3}{5}\hat{i} + \dfrac{4}{5}\hat{j} = 0{,}6\,\hat{i} + 0{,}8\,\hat{j}$. Comprueba: $0{,}6^{2} + 0{,}8^{2} = 1$.

> **Ejemplo:** de $P(1;\ 2)$ a $Q(4;\ 6)$: $\overrightarrow{PQ} = (4 - 1;\ 6 - 2) = (3;\ 4)$, de módulo 5.

@formulas
- Polígono: $\vec{R}$ va del origen del primero a la punta del último; polígono cerrado $\Rightarrow R = 0$
- Vector en función de otros: $N$ en $\overline{BC}$ con $BN : NC = m : n \Rightarrow \overrightarrow{AN} = \dfrac{n\,\overrightarrow{AB} + m\,\overrightarrow{AC}}{m + n}$; $\ $ baricentro: $\overrightarrow{AG} = \dfrac{\overrightarrow{AB} + \overrightarrow{AC}}{3}$
- Paralelogramo: $R = \sqrt{A^{2} + B^{2} + 2AB\cos\theta}$; $\quad$ diferencia: $D = \sqrt{A^{2} + B^{2} - 2AB\cos\theta}$
- $R_{\text{máx}} = A + B$, $\ R_{\text{mín}} = A - B$, $\ A - B \le R \le A + B$
- Iguales: $60^\circ \to A\sqrt{3}$, $\ 90^\circ \to A\sqrt{2}$, $\ 120^\circ \to A$
- Componentes: $F_x = F\cos\theta$, $\ F_y = F\operatorname{sen}\theta$; $\ R = \sqrt{R_x^{2} + R_y^{2}}$
- $\cos 37^\circ = \operatorname{sen} 53^\circ = 0{,}8$; $\ \operatorname{sen} 37^\circ = \cos 53^\circ = 0{,}6$; $\ \cos 120^\circ = -\tfrac{1}{2}$
- Unitario: $\hat{u} = \dfrac{\vec{A}}{|\vec{A}|}$; $\ \overrightarrow{PQ} = Q - P$

@errores
- Sumar los módulos ($5 + 3 = 8$) cuando los vectores no tienen la misma dirección.
- Olvidar que $\cos\theta$ es negativo para $\theta > 90^\circ$.
- Usar en el paralelogramo un ángulo que no es el que forman los vectores **saliendo del mismo origen**.
- Intercambiar seno y coseno al descomponer (el coseno va con el cateto pegado al ángulo).
- Olvidar el signo de las componentes hacia la izquierda o hacia abajo.
- Al restar en una cuadrícula, no voltear el vector que se resta.
- Creer que un triángulo 3-4-5 entre los módulos significa que **los vectores** son perpendiculares: el ángulo recto puede estar entre la resultante y uno de ellos.

@ejemplo De la teoría al ejercicio: paralelogramo con ángulo notable
@q
Dos fuerzas de 6 N y 10 N actúan sobre el mismo punto y forman un ángulo de $60^\circ$. Halla el módulo de la fuerza resultante.
@idea
Dos fuerzas que salen del **mismo punto** con un ángulo conocido: es la tarjeta **Método del paralelogramo**, con $\cos 60^\circ = \tfrac{1}{2}$.
@trad
Esquema: dibuja las dos fuerzas desde el mismo punto, con $60^\circ$ entre ellas. La resultante es la diagonal del paralelogramo.

Fórmula: $R = \sqrt{A^{2} + B^{2} + 2AB\cos\theta}$.

Reemplaza con unidades:

$$R = \sqrt{6^{2} + 10^{2} + 2(6)(10)\left(\tfrac{1}{2}\right)}\ \text{N} = \sqrt{36 + 100 + 60}\ \text{N} = \sqrt{196}\ \text{N} = 14\ \text{N}$$

**Respuesta: 14 N.**
@fast
Saca el factor común 2: las fuerzas son $2 \times 3$ y $2 \times 5$. La terna $3$, $5$, $7$ con $60^\circ$ da resultante 7, así que aquí es $2 \times 7 = 14$ N.

@ejemplo De la teoría al ejercicio: descomposición de tres fuerzas
@q
Sobre una argolla actúan tres fuerzas, como muestra la figura. Determina el módulo de la fuerza resultante.

@fig {"t":"geo","pts":{"_o":[0,0],"_x1":[-3.8,0],"_x2":[3.4,0],"_y1":[0,-5.4],"_y2":[0,4.6],"_f1":[2.4,1.8],"_f2":[-3,4],"_f3":[0,-5]},"seg":[["_x1","_x2","dash"],["_y1","_y2","dash"],["_o","_f1","force","15 N"],["_o","_f2","force","25 N"],["_o","_f3","force","25 N"]],"ang":[{"v":"_o","a":"_x2","b":"_f1","t":"37°"},{"v":"_o","a":"_f2","b":"_x1","t":"53°"}],"dots":["_o"],"w":250}
@idea
Tres fuerzas con ángulos de $37^\circ$ y $53^\circ$: el método seguro es la **Descomposición rectangular**. Las del triángulo 3-4-5 dan componentes enteras.
@trad
Esquema: descompón cada fuerza (derecha y arriba positivos).

$15\ \text{N}$ a $37^\circ$: $\ (15 \cdot 0{,}8;\ 15 \cdot 0{,}6) = (12;\ 9)\ \text{N}$.

$25\ \text{N}$ a $53^\circ$ sobre el semieje negativo de $x$: $\ (-25 \cdot 0{,}6;\ 25 \cdot 0{,}8) = (-15;\ 20)\ \text{N}$.

$25\ \text{N}$ hacia abajo: $\ (0;\ -25)\ \text{N}$.

Suma por ejes: $R_x = 12 - 15 + 0 = -3\ \text{N}$ y $R_y = 9 + 20 - 25 = 4\ \text{N}$.

$$R = \sqrt{(-3)^{2} + 4^{2}}\ \text{N} = 5\ \text{N}$$

**Respuesta: 5 N.** Aunque las fuerzas son grandes, casi se anulan.
@fast
Escribe cada fuerza como múltiplo del triángulo 3-4-5: $15 = 3 \times 5 \to (12;\ 9)$ y $25 = 5 \times 5 \to (-15;\ 20)$. Sumas $(-3;\ 29)$ y le quitas 25 hacia abajo: $(-3;\ 4)$, otra vez un 3-4-5. $R = 5$ N.

@ejemplo De la teoría al ejercicio: cuadrícula con una resta
@q
En la cuadrícula, cada cuadradito mide 1 cm de lado. Determina $|\vec{A} - \vec{B} + \vec{C}|$.

@fig {"t":"geo","pts":{"_a1":[0,1],"_a2":[3,3],"_b1":[6,4],"_b2":[5,2],"_c1":[4,0],"_c2":[8,2]},"axes":{"x":[0,8.5],"y":[0,5],"grid":true,"step":1},"seg":[["_a1","_a2","force","A"],["_b1","_b2","force","B"],["_c1","_c2","force","C"]],"w":330}
@idea
Vectores en una **cuadrícula**: tarjeta **Método del polígono**. Se cuentan los avances de cada flecha; restar $\vec{B}$ es cambiarle los dos signos.
@trad
Esquema: lee cada vector como (avance horizontal; avance vertical), de su origen a su punta.

$\vec{A}$: de $(0;\ 1)$ a $(3;\ 3)$, o sea $(3;\ 2)$. $\ \vec{B}$: de $(6;\ 4)$ a $(5;\ 2)$, o sea $(-1;\ -2)$. $\ \vec{C}$: de $(4;\ 0)$ a $(8;\ 2)$, o sea $(4;\ 2)$.

Opera componente por componente:

$$\vec{A} - \vec{B} + \vec{C} = (3 + 1 + 4;\ 2 + 2 + 2) = (8;\ 6)$$

Módulo: $\sqrt{8^{2} + 6^{2}} = \sqrt{100} = 10$ cm.

**Respuesta: 10 cm.** Si olvidas voltear $\vec{B}$ obtienes $(6;\ 2)$ y un módulo de $2\sqrt{10}$, la trampa.
@fast
$(8;\ 6)$ es el triángulo 3-4-5 multiplicado por 2: el módulo es $2 \times 5 = 10$ cm sin hacer cuentas.

@ejercicio
id: f1-vectores-e01
nivel: 1
diag: si
@q
Sobre un punto actúan dos fuerzas perpendiculares de 6 N y 8 N. ¿Cuál es el módulo de la fuerza resultante?

@fig {"t":"geo","pts":{"_o":[0,0],"_a":[3,0],"_b":[0,4]},"seg":[["_o","_a","force","6 N"],["_o","_b","force","8 N"]],"ang":[{"v":"_o","a":"_a","b":"_b","right":true}],"dots":["_o"],"w":170}
@opts
A) 14 N
B) 2 N
C) 10 N
D) 48 N
E) 7 N
@ans C
@idea
Tarjeta **Método del paralelogramo**, caso $\theta = 90^\circ$: el paralelogramo es un rectángulo y la resultante es su diagonal (Pitágoras).
@pista
¿Cuánto vale $\cos 90^\circ$? La fórmula se reduce a Pitágoras.
@trad
Esquema: las dos fuerzas salen del mismo punto y forman $90^\circ$; la resultante es la diagonal del rectángulo de lados 6 y 8.

Con $\cos 90^\circ = 0$:

$$R = \sqrt{6^{2} + 8^{2}}\ \text{N} = \sqrt{100}\ \text{N} = 10\ \text{N}$$

**Respuesta: 10 N (C).** La A es la suma de módulos (solo vale si tuvieran el mismo sentido) y la B, la resta.
@fast
6 y 8 son el doble de 3 y 4: la terna 3-4-5 por 2 da 10 N.

@ejercicio
id: f1-vectores-e02
nivel: 1
@q
La resultante máxima de dos vectores es 17 y su resultante mínima es 7. ¿Cuál es el módulo de la resultante cuando los vectores son perpendiculares?
@opts
A) 24
B) 10
C) 12
D) 5
E) 13
@ans E
@idea
Tarjeta **Resultante máxima, mínima y diferencia de vectores**: $R_{\text{máx}} = A + B$ y $R_{\text{mín}} = A - B$ forman un sistema que da cada módulo. Después, Pitágoras.
@pista
Plantea $A + B = 17$ y $A - B = 7$.
@trad
Esquema: máximo con el mismo sentido, mínimo con sentidos opuestos: $A + B = 17$ y $A - B = 7$.

Suma las ecuaciones: $2A = 24 \Rightarrow A = 12$. Luego $B = 17 - 12 = 5$.

Perpendiculares:

$$R = \sqrt{12^{2} + 5^{2}} = \sqrt{169} = 13$$

**Respuesta: 13 (E).** Las alternativas C y D son los módulos, no la resultante pedida.
@fast
$A = \dfrac{17 + 7}{2} = 12$ y $B = \dfrac{17 - 7}{2} = 5$: es la terna 5-12-13, así que $R = 13$.

@ejercicio
id: f1-vectores-e03
nivel: 2
diag: si
@q
Dos vectores de módulos 15 y 7 salen del mismo punto y forman un ángulo de $53^\circ$. Calcula el módulo de su resultante.

@fig {"t":"geo","pts":{"_o":[0,0],"_a":[7.5,0],"_b":[2.1,2.8]},"seg":[["_o","_a","force","15"],["_o","_b","force","7"]],"ang":[{"v":"_o","a":"_a","b":"_b","t":"53°"}],"dots":["_o"],"w":260}
@opts
A) 20
B) 22
C) 8
D) $\sqrt{274}$
E) $\sqrt{442}$
@ans A
@idea
Dos vectores desde el mismo origen y un ángulo notable: **Método del paralelogramo** con $\cos 53^\circ = 0{,}6$.
@pista
$\cos 53^\circ = \dfrac{3}{5}$.
@trad
Esquema: la resultante es la diagonal del paralelogramo de lados 15 y 7 con $53^\circ$ entre ellos.

$$R = \sqrt{15^{2} + 7^{2} + 2(15)(7)\cos 53^\circ} = \sqrt{225 + 49 + 210(0{,}6)}$$

$$R = \sqrt{274 + 126} = \sqrt{400} = 20$$

**Respuesta: 20 (A).** La E sale de usar $\cos 53^\circ = 0{,}8$ (que es el de $37^\circ$), y la D de tratarlos como perpendiculares.
@fast
Descarta con los extremos: $R$ debe estar entre $15 - 7 = 8$ y $15 + 7 = 22$, y como el ángulo es agudo, más cerca de 22. De las que quedan, solo 20 es un número exacto que encaja con $\cos 53^\circ = 0{,}6$: $274 + 126 = 400$.

@ejercicio
id: f1-vectores-e04
nivel: 2
@q
En la cuadrícula, cada cuadradito mide 1 u de lado. Halla el módulo de $\vec{A} + \vec{B} + \vec{C}$.

@fig {"t":"geo","pts":{"_a1":[0,0],"_a2":[1,3],"_b1":[2,3],"_b2":[5,2],"_c1":[6,1],"_c2":[5,3]},"axes":{"x":[0,6.5],"y":[0,4],"grid":true,"step":1},"seg":[["_a1","_a2","force","A"],["_b1","_b2","force","B"],["_c1","_c2","force","C"]],"w":300}
@opts
A) $3\sqrt{5}$ u
B) $\sqrt{41}$ u
C) 7 u
D) 5 u
E) 4 u
@ans D
@idea
Vectores en una **cuadrícula**: tarjeta **Método del polígono**. Cada flecha se lee como (avance horizontal; avance vertical) y se suman por separado.
@pista
Cuenta de dónde sale y a dónde llega cada flecha. Ojo con las que van hacia la izquierda o hacia abajo.
@trad
Esquema: lee cada vector de su origen a su punta.

$\vec{A}$: de $(0;\ 0)$ a $(1;\ 3)$ → $(1;\ 3)$. $\ \vec{B}$: de $(2;\ 3)$ a $(5;\ 2)$ → $(3;\ -1)$. $\ \vec{C}$: de $(6;\ 1)$ a $(5;\ 3)$ → $(-1;\ 2)$.

Suma componente por componente:

$$\vec{A} + \vec{B} + \vec{C} = (1 + 3 - 1;\ 3 - 1 + 2) = (3;\ 4)$$

Módulo: $\sqrt{3^{2} + 4^{2}} = 5$ u.

**Respuesta: 5 u (D).** Si lees $\vec{B}$ como $(3;\ 1)$ te sale $3\sqrt{5}$ (A), y si lees $\vec{C}$ como $(1;\ 2)$ te sale $\sqrt{41}$ (B).
@fast
Suma solo los avances: horizontal $1 + 3 - 1 = 3$; vertical $3 - 1 + 2 = 4$. Terna 3-4-5: el módulo es 5 u.

@ejercicio
id: f1-vectores-e05
nivel: 2
@q
Determina el módulo de la resultante de las tres fuerzas mostradas.

@fig {"t":"geo","pts":{"_o":[0,0],"_x1":[-3.8,0],"_x2":[2.8,0],"_y2":[0,2],"_f1":[1.6,1.2],"_f2":[-3,0],"_f3":[0,-6]},"seg":[["_x1","_x2","dash"],["_o","_y2","dash"],["_o","_f1","force","10 N"],["_o","_f2","force","15 N"],["_o","_f3","force","30 N"]],"ang":[{"v":"_o","a":"_x2","b":"_f1","t":"37°"}],"dots":["_o"],"w":220}
@opts
A) 55 N
B) 25 N
C) 31 N
D) 7 N
E) 24 N
@ans B
@idea
Varias fuerzas desde un punto, una de ellas a $37^\circ$: **Descomposición rectangular**. Se suman las $x$ y las $y$ por separado y al final Pitágoras.
@pista
La fuerza de 10 N tiene componentes 8 N y 6 N.
@trad
Esquema: descompón cada fuerza (derecha y arriba positivos).

$10\ \text{N}$ a $37^\circ$: $(10 \cdot 0{,}8;\ 10 \cdot 0{,}6) = (8;\ 6)$ N. $\quad 15\ \text{N}$ a la izquierda: $(-15;\ 0)$ N. $\quad 30\ \text{N}$ hacia abajo: $(0;\ -30)$ N.

Suma por ejes: $R_x = 8 - 15 = -7$ N y $R_y = 6 - 30 = -24$ N.

$$R = \sqrt{(-7)^{2} + (-24)^{2}}\ \text{N} = \sqrt{49 + 576}\ \text{N} = \sqrt{625}\ \text{N} = 25\ \text{N}$$

**Respuesta: 25 N (B).** La A suma módulos; la C suma las componentes sin Pitágoras ($7 + 24$); D y E son solo las componentes.
@fast
Las componentes $(-7;\ -24)$ forman la terna 7-24-25: la resultante es 25 N sin sacar raíces.

@ejercicio
id: f1-vectores-e06
nivel: 2
@q
Dados los vectores $\vec{A} = 5\hat{i} + \hat{j}$ y $\vec{B} = -2\hat{i} + 3\hat{j}$, halla el vector unitario en la dirección de $\vec{A} + \vec{B}$.
@opts
A) $0{,}8\,\hat{i} + 0{,}6\,\hat{j}$
B) $3\hat{i} + 4\hat{j}$
C) $0{,}75\,\hat{i} + \hat{j}$
D) $0{,}6\,\hat{i} - 0{,}8\,\hat{j}$
E) $0{,}6\,\hat{i} + 0{,}8\,\hat{j}$
@ans E
@idea
Vectores con $\hat{i}$ y $\hat{j}$: tarjeta **Vectores en el plano cartesiano y vector unitario**. Se suma por componentes y se divide entre el módulo.
@pista
El unitario es el vector dividido entre su módulo.
@trad
Esquema: suma componente por componente.

$$\vec{A} + \vec{B} = (5 - 2)\,\hat{i} + (1 + 3)\,\hat{j} = 3\hat{i} + 4\hat{j}$$

Módulo: $|\vec{A} + \vec{B}| = \sqrt{3^{2} + 4^{2}} = 5$.

Unitario:

$$\hat{u} = \frac{3\hat{i} + 4\hat{j}}{5} = 0{,}6\,\hat{i} + 0{,}8\,\hat{j}$$

**Respuesta: $0{,}6\,\hat{i} + 0{,}8\,\hat{j}$ (E).** La B no es unitaria (mide 5) y la A tiene las componentes intercambiadas.
@fast
Un unitario debe cumplir $u_x^{2} + u_y^{2} = 1$: descarta B y C. Como $\vec{A} + \vec{B}$ apunta a la derecha y hacia arriba, con más subida que avance ($3$ y $4$), solo queda E.

@ejercicio
id: f1-vectores-e07
nivel: 3
@q
Dos fuerzas de 5 N y 3 N, aplicadas en el mismo punto, tienen una resultante de 4 N. ¿Qué ángulo forman las dos fuerzas?
@opts
A) $90^\circ$
B) $53^\circ$
C) $127^\circ$
D) $37^\circ$
E) $143^\circ$
@ans C
@idea
Se conocen los dos módulos y la resultante: se despeja $\cos\theta$ de la fórmula del **Método del paralelogramo**. Los números 3, 4 y 5 son una trampa: invitan a pensar en $90^\circ$.
@pista
Reemplaza en $R^{2} = A^{2} + B^{2} + 2AB\cos\theta$ y despeja el coseno. ¿Puede salir negativo?
@trad
Esquema: fuerzas de 5 N y 3 N desde el mismo punto, ángulo $\theta$ desconocido, resultante 4 N.

Fórmula al cuadrado: $R^{2} = A^{2} + B^{2} + 2AB\cos\theta$.

$$16 = 25 + 9 + 2(5)(3)\cos\theta \quad\Rightarrow\quad 16 = 34 + 30\cos\theta \quad\Rightarrow\quad \cos\theta = -\frac{18}{30} = -0{,}6$$

El coseno negativo indica un ángulo obtuso: $\cos\theta = -0{,}6 \Rightarrow \theta = 180^\circ - 53^\circ = 127^\circ$.

**Respuesta: $127^\circ$ (C).** La B sale de perder el signo menos; la A, de creer que el triángulo 3-4-5 pone en ángulo recto a las fuerzas.
@fast
Si las fuerzas fueran perpendiculares, $R = \sqrt{34} \approx 5{,}8$ N. Como $R = 4$ N es **menor**, el ángulo es obtuso: descarta A, B y D. Con el polígono, 3, 4 y 5 forman un triángulo rectángulo con el ángulo recto entre la fuerza de 3 N y la resultante, así que el ángulo entre las fuerzas es $90^\circ + 37^\circ = 127^\circ$.

@ejercicio
id: f1-vectores-e08
nivel: 3
@q
$ABCD$ es un cuadrado de 4 cm de lado y $M$ es el punto medio de $\overline{BC}$. Halla el módulo de la resultante de los cinco vectores mostrados.

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,4],"D":[0,4],"M":[4,2]},"seg":[["A","B","force"],["B","M","force"],["M","C","force"],["A","D","force"],["D","C","force"]],"w":200}
@opts
A) $4\sqrt{2}$ cm
B) 16 cm
C) 20 cm
D) $8\sqrt{2}$ cm
E) $12\sqrt{2}$ cm
@ans D
@idea
Las flechas forman **dos caminos** que salen de $A$ y llegan a $C$. Por el **Método del polígono**, cada camino equivale al vector $\overrightarrow{AC}$.
@pista
Sigue las flechas desde $A$: ¿a dónde llegas por la derecha? ¿Y por arriba?
@trad
Esquema: camino 1: $\overrightarrow{AB} + \overrightarrow{BM} + \overrightarrow{MC}$ va de $A$ a $C$. Camino 2: $\overrightarrow{AD} + \overrightarrow{DC}$ también va de $A$ a $C$.

Por el método del polígono, cada camino es igual a $\overrightarrow{AC}$:

$$\vec{R} = \overrightarrow{AC} + \overrightarrow{AC} = 2\,\overrightarrow{AC}$$

La diagonal del cuadrado mide $AC = 4\sqrt{2}$ cm, así que $R = 2 \cdot 4\sqrt{2} = 8\sqrt{2}$ cm.

**Respuesta: $8\sqrt{2}$ cm (D).** La A cuenta un solo camino y la B suma los módulos ($4 + 2 + 2 + 4 + 4$).
@fast
Por componentes: hacia la derecha $4 + 4 = 8$ y hacia arriba $2 + 2 + 4 = 8$. El vector $(8;\ 8)$ mide $8\sqrt{2}$ cm.
