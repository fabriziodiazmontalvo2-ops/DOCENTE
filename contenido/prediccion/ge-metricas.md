@ejercicio
id: ge-metricas-p01
tema: ge-metricas
nivel: 4
pred: 2027-I
@q
ABCD y CEFG son cuadrados, con B, C y E colineales y G en $\overline{CD}$. Si AF = 10 cm, calcula la suma de las áreas de los dos cuadrados.

@fig {"t":"geo","pts":{"A":[0,6],"B":[0,0],"C":[6,0],"D":[6,6],"E":[9.742,0],"F":[9.742,3.742],"G":[6,3.742]},"seg":[["A","B"],["B","E"],["E","F"],["F","G"],["C","D"],["D","A"],["A","F"]],"len":[["A","F","10"]],"w":340}
@opts
A) 25 cm²
B) 100 cm²
C) 75 cm²
D) 50 cm²
E) 40 cm²
@ans D
@idea
La diagonal de un cuadrado forma $45^\circ$ con sus lados. Las diagonales $\overline{AC}$ y $\overline{CF}$ forman $45^\circ$ con la recta BE, a uno y otro lado de C, así que $\angle ACF = 90^\circ$ y se aplica **Pitágoras** en el triángulo ACF.
@pista
Traza las diagonales $\overline{AC}$ y $\overline{CF}$. ¿Qué ángulo forman entre sí?
@trad
Sean $a$ y $b$ los lados de los cuadrados ABCD y CEFG. Sus diagonales miden $AC = a\sqrt{2}$ y $CF = b\sqrt{2}$.

La diagonal biseca el ángulo recto: $m\angle ACB = 45^\circ$ y $m\angle FCE = 45^\circ$. Como B, C y E son colineales:

$$m\angle ACF = 180^\circ - 45^\circ - 45^\circ = 90^\circ$$

Pitágoras en el triángulo ACF:

$$AF^2 = AC^2 + CF^2 \;\Rightarrow\; 100 = 2a^2 + 2b^2 \;\Rightarrow\; a^2 + b^2 = 50$$

La suma de las áreas de los cuadrados es $a^2 + b^2 = 50$ cm².

**Respuesta: 50 cm² (D).**

@ejercicio
id: ge-metricas-p02
tema: ge-metricas
nivel: 4
pred: 2027-I
@q
En el triángulo ABC, recto en B, se traza la altura $\overline{BH}$ y luego $\overline{HE}$ perpendicular a $\overline{BC}$ (E en $\overline{BC}$). Si AH = 4 y HC = 12, calcula HE.

@fig {"t":"geo","pts":{"A":[0,8],"B":[0,0],"C":[13.856,0],"H":[3.464,6],"E":[3.464,0]},"seg":[["A","B"],["B","C"],["C","A"],["B","H"],["H","E"]],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"H","a":"A","b":"B","right":true},{"v":"E","a":"C","b":"H","right":true}],"len":[["A","H","4"],["H","C","12"]],"w":380}
@opts
A) 6
B) $4\sqrt{3}$
C) $3\sqrt{3}$
D) 8
E) 4,5
@ans A
@idea
**Relaciones métricas en el triángulo rectángulo**, aplicadas dos veces: en ABC (altura $\overline{BH}$) y en el triángulo BHC, recto en H, cuya altura relativa a la hipotenusa es $\overline{HE}$.
@pista
Calcula BH y BC en el triángulo ABC. Luego usa que, en el triángulo rectángulo BHC, el producto de los catetos es igual a la hipotenusa por la altura.
@trad
$AC = 4 + 12 = 16$. En el triángulo ABC, recto en B:

$$BH^2 = AH \cdot HC = 4 \cdot 12 = 48 \;\Rightarrow\; BH = 4\sqrt{3}$$

$$BC^2 = HC \cdot AC = 12 \cdot 16 = 192 \;\Rightarrow\; BC = 8\sqrt{3}$$

El triángulo BHC es recto en H y $\overline{HE}$ es su altura relativa a la hipotenusa:

$$HE \cdot BC = BH \cdot HC \;\Rightarrow\; HE = \frac{4\sqrt{3} \cdot 12}{8\sqrt{3}} = 6$$

**Respuesta: 6 (A).**
@fast
$\overline{HE} \parallel \overline{AB}$, porque ambas son perpendiculares a $\overline{BC}$. Con $AB^2 = AH \cdot AC = 64$, $AB = 8$, y por Thales: $\dfrac{HE}{AB} = \dfrac{HC}{AC} = \dfrac{12}{16}$, de donde $HE = 6$.
