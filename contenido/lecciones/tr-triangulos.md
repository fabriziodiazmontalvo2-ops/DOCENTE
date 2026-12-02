@leccion tr-triangulos
titulo: Resolución de triángulos: leyes de senos, cosenos y proyecciones
resumen: Aprenderás a resolver cualquier triángulo (no solo el rectángulo) con la ley de senos, la ley de cosenos y la ley de proyecciones, a calcular su área con el seno y a medir distancias que no se pueden recorrer.
prerrequisitos: tr-agudos, tr-cualquier, ge-metricas

@examen
En la UNCP este tema ha aparecido con una pregunta de terreno triangular: se dan dos lados y el ángulo entre ellos, y se pide el seno de un ángulo o el área (2018-II). Los modelos que debes reconocer:

- **Dos lados y el ángulo comprendido.** Área $=\tfrac12 ab\,\text{sen}\,C$, o el tercer lado con la ley de cosenos.
- **Dos ángulos y un lado.** Ley de senos para hallar otro lado.
- **Tres lados.** Ley de cosenos para un ángulo, o Herón para el área.
- **Distancias inaccesibles:** ancho de un río, altura de una torre con dos observaciones.

La clave: **mira qué datos tienes** y elige la ley que los une.

@teoria Notación y ley de senos
En un triángulo $ABC$, los lados se nombran con la letra minúscula del vértice **opuesto**: $a = BC$, $b = CA$, $c = AB$. Los ángulos suman $180^\circ$.

La **ley de senos** dice que cada lado es proporcional al seno de su ángulo opuesto, y que esa razón es el diámetro de la circunferencia circunscrita:

$$\frac{a}{\text{sen}\,A} = \frac{b}{\text{sen}\,B} = \frac{c}{\text{sen}\,C} = 2R$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[7.5,4.33]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"30°"},{"v":"B","a":"C","b":"A","t":"60°"}],"len":[["B","C","a = 5"]],"w":320,"cap":"Ley de senos: a / sen A = b / sen B"}

> **Ejemplo:** en la figura $A = 30^\circ$, $B = 60^\circ$ y $a = 5$. Entonces $b = \dfrac{a\,\text{sen}\,B}{\text{sen}\,A} = \dfrac{5\cdot \frac{\sqrt3}{2}}{\frac12} = 5\sqrt{3}$.

Úsala cuando tengas **un lado y su ángulo opuesto** (la pareja $a$ y $A$) más otro dato.

> **Truco:** el lado mayor se opone al ángulo mayor. Si el resultado contradice eso, hay un error.

@teoria Ley de cosenos
Generaliza a Pitágoras: en cualquier triángulo,

$$a^2 = b^2 + c^2 - 2bc\cos A$$

(y las equivalentes para $b^2$ y $c^2$).

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,4.33]},"seg":[["A","B"],["B","C","dash"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"60°"}],"len":[["A","B","8"],["A","C","5"],["B","C","a"]],"w":340,"cap":"a² = 8² + 5² − 2·8·5·cos 60° = 49"}

> **Ejemplo:** con $b = 5$, $c = 8$ y $A = 60^\circ$: $a^2 = 25 + 64 - 2\cdot 5\cdot 8\cdot\tfrac12 = 49$, entonces $a = 7$.

Despejando el coseno se halla un ángulo cuando se conocen **los tres lados**:

$$\cos A = \frac{b^2 + c^2 - a^2}{2bc}$$

- Si $\cos A > 0$, el ángulo es agudo; si es negativo, obtuso; si es $0$, recto (vuelve Pitágoras).

> **Ejemplo:** lados $7$, $8$ y $13$. El ángulo opuesto a 13: $\cos = \dfrac{49 + 64 - 169}{2\cdot 7\cdot 8} = -\dfrac{56}{112} = -\dfrac12$, entonces mide $120^\circ$.

Úsala con **dos lados y el ángulo entre ellos**, o con **los tres lados**.

@teoria Ley de proyecciones
Cada lado de un triángulo es la suma de las proyecciones de los otros dos sobre él:

$$a = b\cos C + c\cos B \qquad b = a\cos C + c\cos A \qquad c = a\cos B + b\cos A$$

@fig {"t":"geo","pts":{"B":[0,0],"C":[21,0],"A":[6,8],"H":[6,0]},"seg":[["A","B"],["A","C"],["B","C"],["A","H","dash"]],"ang":[{"v":"H","a":"C","b":"A","right":true}],"len":[["A","B","10"],["A","C","17"],["B","C","21"],["B","H","10 cos B = 6"],["H","C","17 cos C = 15"]],"w":380,"cap":"a = c cos B + b cos C: 21 = 6 + 15"}

> **Ejemplo:** en el triángulo de lados 10, 17 y 21 la altura desde $A$ cae dentro de $BC$ y lo divide en $10\cos B = 6$ y $17\cos C = 15$. Se cumple $6 + 15 = 21$.

La **proyección** de un lado sobre otro es la longitud del lado por el coseno del ángulo que forman.

> **Ojo:** si el ángulo es obtuso, el coseno es negativo y la proyección «cae afuera»: se resta.

@teoria Área del triángulo con el seno
El área es la mitad del producto de **dos lados por el seno del ángulo que forman**:

$$S = \frac{1}{2}\,a\,b\,\text{sen}\,C = \frac12\,b\,c\,\text{sen}\,A = \frac12\,a\,c\,\text{sen}\,B$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[5.196,3]},"seg":[["A","B"],["A","C"],["B","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"30°"}],"len":[["A","B","10"],["A","C","6"]],"fill":[["A","B","C"]],"w":340,"cap":"S = ½ · 10 · 6 · sen 30° = 15"}

> **Ejemplo:** lados 10 y 6 con $30^\circ$ entre ellos: $S = \tfrac12\cdot 10\cdot 6\cdot \tfrac12 = 15$.

Otras formas que salen de las leyes anteriores:

- Con el radio circunscrito: $S = \dfrac{abc}{4R}$.
- Con los tres lados: Herón, $S = \sqrt{p(p-a)(p-b)(p-c)}$.

> **Truco:** $\text{sen}\,30^\circ = \dfrac12$, así que con un ángulo de $30^\circ$ entre dos lados el área es **la cuarta parte del producto** de los lados.

@teoria Distancias inaccesibles
Cuando no se puede medir una distancia directamente (ancho de un río, altura de una torre), se mide una **base** que sí se puede recorrer y los **ángulos** desde sus extremos. Se forma un triángulo y se resuelve con las leyes anteriores.

@fig {"t":"geo","pts":{"A":[0,0],"H":[30,0],"T":[30,30]},"seg":[["A","H"],["H","T"],["A","T","dash"]],"ang":[{"v":"A","a":"H","b":"T","t":"45°"},{"v":"H","a":"T","b":"A","right":true}],"len":[["A","H","30 m"],["H","T","h"]],"w":340,"cap":"tan 45° = h / 30, entonces h = 30 m"}

> **Ejemplo:** desde un punto a 30 m del pie de una torre se ve su cima con elevación de $45^\circ$. Como $\tan 45^\circ = 1$, la torre mide 30 m.

**Pasos:**

1. Dibuja el triángulo con la base y los ángulos conocidos.
2. Halla el tercer ángulo con $180^\circ - (\text{los otros dos})$.
3. Aplica la ley de senos para hallar un lado inclinado.
4. Si pide una altura, usa un triángulo rectángulo con ese lado como hipotenusa: $h = \text{lado}\cdot\text{sen}(\text{ángulo})$.

> **Ojo:** el ángulo de elevación se mide con la horizontal. Al alejarse del pie de la torre, el ángulo disminuye.

@formulas
- Ley de senos: $\dfrac{a}{\text{sen}\,A} = \dfrac{b}{\text{sen}\,B} = \dfrac{c}{\text{sen}\,C} = 2R$.
- Ley de cosenos: $a^2 = b^2 + c^2 - 2bc\cos A$; $\ \cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.
- Proyecciones: $a = b\cos C + c\cos B$ (y cíclicas).
- Área: $S = \tfrac12 ab\,\text{sen}\,C = \dfrac{abc}{4R}$.
- Ángulos de un triángulo: $A + B + C = 180^\circ$.
- Valores: $\text{sen}\,30^\circ = \tfrac12$, $\text{sen}\,45^\circ = \tfrac{\sqrt2}{2}$, $\text{sen}\,60^\circ = \tfrac{\sqrt3}{2}$, $\cos 120^\circ = -\tfrac12$.

@errores
- Aplicar la ley de senos sin tener un lado y su ángulo **opuesto**.
- En la ley de cosenos, olvidar el signo menos o el factor 2 en $2bc\cos A$.
- Usar en el área un ángulo que **no** está entre los dos lados.
- Olvidar la raíz cuadrada al final de la ley de cosenos.
- Con ángulos obtusos, tomar $\cos$ como positivo.
- Confundir ángulo de elevación (con la horizontal) con el ángulo con la vertical.

@ejemplo De la teoría al ejercicio: ley de senos y radio circunscrito
@q
En un triángulo ABC, $A = 30^\circ$, $B = 60^\circ$ y el lado $a = BC = 5$. Halla el lado $b$ y el radio de la circunferencia circunscrita.
@idea
Se conoce un lado con su ángulo opuesto ($a$ y $A$) y otro ángulo: es la **ley de senos** (tarjeta **Notación y ley de senos**).
@trad
$\dfrac{a}{\text{sen}\,A} = \dfrac{5}{1/2} = 10$. Esa razón es $2R$, así que $R = 5$.

$b = 10\cdot \text{sen}\,60^\circ = 10 \cdot \dfrac{\sqrt3}{2} = 5\sqrt3$.

**Respuesta: $b = 5\sqrt{3}$ y $R = 5$.**
@fast
Como $A + B = 90^\circ$, el triángulo es rectángulo en $C$ y su hipotenusa $c$ es el diámetro: $c = 2R = 10$. El cateto opuesto a $60^\circ$ es $5\sqrt3$.

@ejemplo De la teoría al ejercicio: ángulo con tres lados
@q
Un terreno triangular tiene lados de 5 m, 7 m y 8 m. ¿Cuánto mide el ángulo opuesto al lado de 7 m?
@idea
Con los tres lados y sin ángulos conocidos se aplica la **ley de cosenos** despejando el coseno (tarjeta **Ley de cosenos**).
@trad
$$\cos\theta = \frac{5^2 + 8^2 - 7^2}{2\cdot 5\cdot 8} = \frac{25 + 64 - 49}{80} = \frac{40}{80} = \frac12$$

El ángulo cuyo coseno es $\tfrac12$ mide $60^\circ$.

**Respuesta: $60^\circ$.**
@fast
El lado opuesto al ángulo va **solo** en el numerador con signo negativo: $25 + 64 - 49 = 40$. Si el resultado es la mitad del denominador ($80$), el coseno es $\tfrac12$.

@ejemplo De la teoría al ejercicio: seno desde el área
@q
Un terreno triangular tiene dos lados de 60 m y 80 m, y su área es 1 200 m². ¿Cuál es el seno del ángulo que forman esos lados?
@idea
Se conocen dos lados y el área: se aplica $S = \tfrac12 ab\,\text{sen}\,C$ (tarjeta **Área del triángulo con el seno**) y se despeja el seno.
@trad
$1\,200 = \tfrac12\cdot 60\cdot 80\cdot\text{sen}\,C = 2\,400\,\text{sen}\,C$.

$\text{sen}\,C = \dfrac{1\,200}{2\,400} = \dfrac12$.

**Respuesta: $\tfrac12$.**
@fast
$\tfrac12\cdot 60\cdot 80 = 2\,400$ es el área máxima posible (con $90^\circ$). El área real es la mitad de ese máximo: el seno es $\tfrac12$.

@ejercicio
id: tr-triangulos-e01
nivel: 1
diag: si
@q
En el triángulo ABC, $A = 30^\circ$, $B = 45^\circ$ y $BC = 6$. ¿Cuánto mide $AC$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[11.591,0],"C":[7.348,4.243]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"30°"},{"v":"B","a":"C","b":"A","t":"45°"}],"len":[["B","C","6"],["A","C","b"]],"w":340}
@opts
A) $3\sqrt{2}$
B) $6\sqrt{2}$
C) 6
D) 12
E) $6\sqrt{3}$
@ans B
@idea
Se conoce el lado $a = BC$ con su ángulo opuesto $A$, y se pide $b = AC$ (opuesto a $B$): ley de senos (tarjeta **Notación y ley de senos**).
@trad
$\dfrac{b}{\text{sen}\,45^\circ} = \dfrac{6}{\text{sen}\,30^\circ}$.

$b = \dfrac{6\cdot \frac{\sqrt2}{2}}{\frac12} = 6\sqrt{2}$.

**Respuesta: $6\sqrt2$ (B).** La alternativa 12 sale de usar $\text{sen}\,30^\circ$ en el numerador.

@ejercicio
id: tr-triangulos-e02
nivel: 1
@q
Un terreno triangular de Chilca tiene dos lados de 12 m y 15 m que forman un ángulo de $30^\circ$. ¿Cuál es su área en m²?

@fig {"t":"geo","pts":{"A":[0,0],"B":[15,0],"C":[10.392,6]},"seg":[["A","B"],["A","C"],["B","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"30°"}],"len":[["A","B","15"],["A","C","12"]],"fill":[["A","B","C"]],"w":340}
@opts
A) 90
B) 22,5
C) $45\sqrt{3}$
D) 45
E) 180
@ans D
@idea
Dos lados y el ángulo que forman: se aplica $S = \tfrac12 ab\,\text{sen}\,C$ (tarjeta **Área del triángulo con el seno**).
@trad
$S = \tfrac12\cdot 12\cdot 15\cdot\text{sen}\,30^\circ = \tfrac12\cdot 12\cdot 15\cdot\tfrac12 = 45$.

**Respuesta: 45 m² (D).** La alternativa 90 olvida el factor $\tfrac12$ del seno.
@fast
Con $30^\circ$ el área es la cuarta parte del producto: $\dfrac{12\cdot 15}{4} = 45$.

@ejercicio
id: tr-triangulos-e03
nivel: 2
diag: si
@q
Dos caminos rectos parten de un mismo punto A y forman un ángulo de $120^\circ$. Un caminante recorre 3 km por uno y otro, 5 km por el otro. ¿A qué distancia en línea recta quedan sus puntos de llegada?

@fig {"t":"geo","pts":{"A":[0,0],"B":[3,0],"C":[-2.5,4.33]},"seg":[["A","B"],["A","C"],["B","C","dash"]],"ang":[{"v":"A","a":"B","b":"C","t":"120°"}],"len":[["A","B","3 km"],["A","C","5 km"],["B","C","x"]],"w":340}
@opts
A) 4 km
B) $\sqrt{34}$ km
C) 7 km
D) 8 km
E) $\sqrt{19}$ km
@ans C
@idea
Dos lados y el ángulo entre ellos, y se pide el tercer lado: **ley de cosenos** (tarjeta **Ley de cosenos**). El ángulo es obtuso: su coseno es negativo.
@trad
$x^2 = 3^2 + 5^2 - 2\cdot 3\cdot 5\cos 120^\circ = 9 + 25 - 30\cdot\left(-\tfrac12\right) = 34 + 15 = 49$.

$x = 7$ km.

**Respuesta: 7 km (C).** $\sqrt{19}$ resulta si se usa $60^\circ$ en lugar de $120^\circ$, y $\sqrt{34}$ si se olvida el término del coseno.

@ejercicio
id: tr-triangulos-e04
nivel: 2
@q
En el triángulo de lados $AB = 13$, $AC = 15$ y $BC = 14$, ¿cuánto mide la proyección del lado $AC$ sobre $BC$?

@fig {"t":"geo","pts":{"B":[0,0],"C":[14,0],"A":[5,12],"H":[5,0]},"seg":[["A","B"],["A","C"],["B","C"],["A","H","dash"]],"ang":[{"v":"H","a":"C","b":"A","right":true}],"len":[["A","B","13"],["A","C","15"],["B","C","14"]],"w":340}
@opts
A) 5
B) 12
C) 14
D) 7,5
E) 9
@ans E
@idea
La proyección de $AC$ sobre $BC$ es $b\cos C$ (tarjeta **Ley de proyecciones**). Se halla $\cos C$ con la ley de cosenos.
@trad
$\cos C = \dfrac{a^2 + b^2 - c^2}{2ab} = \dfrac{14^2 + 15^2 - 13^2}{2\cdot 14\cdot 15} = \dfrac{196 + 225 - 169}{420} = \dfrac{252}{420} = \dfrac35$.

Proyección: $15\cdot\dfrac35 = 9$.

Comprobación: la altura mide 12 y $\sqrt{15^2 - 12^2} = 9$.

**Respuesta: 9 (E).** La alternativa 5 es la proyección de $AB$ (el otro lado) y 12 es la altura.

@ejercicio
id: tr-triangulos-e05
nivel: 2
@q
Desde un punto A del suelo se observa la cima de una antena con un ángulo de elevación de $30^\circ$. Al acercarse 20 m en línea recta hacia la base, la elevación pasa a $60^\circ$. ¿Cuál es la altura de la antena?

@fig {"t":"geo","pts":{"A":[0,0],"B":[20,0],"H":[30,0],"T":[30,17.321]},"seg":[["A","H"],["H","T"],["A","T","dash"],["B","T","dash"]],"ang":[{"v":"A","a":"H","b":"T","t":"30°"},{"v":"B","a":"H","b":"T","t":"60°"}],"len":[["A","B","20 m"],["H","T","h"]],"w":380}
@opts
A) 10 m
B) $10\sqrt{3}$ m
C) 20 m
D) $20\sqrt{3}$ m
E) 30 m
@ans B
@idea
Distancia inaccesible con dos observaciones: se arma el triángulo $A$–$B$–cima y se usan ángulos (tarjeta **Distancias inaccesibles**). En $B$ el ángulo exterior es $60^\circ$.
@trad
En el triángulo $ABT$ (T es la cima): el ángulo en $A$ es $30^\circ$ y el ángulo en $B$ es $180^\circ - 60^\circ = 120^\circ$, entonces el ángulo en $T$ es $30^\circ$.

Dos ángulos iguales: el triángulo es isósceles y $BT = AB = 20$ m.

Altura: $h = BT\cdot\text{sen}\,60^\circ = 20\cdot\dfrac{\sqrt3}{2} = 10\sqrt{3}$ m.

**Respuesta: $10\sqrt3$ m (B).** La alternativa 20 m es la hipotenusa $BT$, no la altura.
@fast
La altura es $h = \dfrac{d}{\cot 30^\circ - \cot 60^\circ}$ con $d = 20$: $\dfrac{20}{\sqrt3 - \frac{1}{\sqrt3}} = \dfrac{20}{2/\sqrt3} = 10\sqrt3$.

@ejercicio
id: tr-triangulos-e06
nivel: 3
@q
Los lados de un triángulo miden 7, 8 y 13. ¿Cuánto mide su mayor ángulo?

@fig {"t":"geo","pts":{"A":[0,0],"B":[13,0],"C":[7.077,3.731]},"seg":[["A","B"],["B","C"],["C","A"]],"len":[["A","B","13"],["B","C","7"],["A","C","8"]],"w":380}
@opts
A) $60^\circ$
B) $90^\circ$
C) $120^\circ$
D) $135^\circ$
E) $150^\circ$
@ans C
@idea
Con los tres lados se usa la ley de cosenos despejando el coseno. El mayor ángulo es el opuesto al **lado mayor** (13) (tarjeta **Ley de cosenos**).
@trad
$\cos\theta = \dfrac{7^2 + 8^2 - 13^2}{2\cdot 7\cdot 8} = \dfrac{49 + 64 - 169}{112} = \dfrac{-56}{112} = -\dfrac12$.

El ángulo con coseno $-\tfrac12$ es $120^\circ$ (obtuso, como indica el signo negativo).

**Respuesta: $120^\circ$ (C).** Con $90^\circ$ se tendría $7^2 + 8^2 = 13^2$, que es falso ($113 \ne 169$).
@fast
Compara $7^2 + 8^2 = 113$ con $13^2 = 169$: como $113 < 169$, el ángulo es obtuso. El coseno es $-\dfrac{56}{112} = -\dfrac12$.
