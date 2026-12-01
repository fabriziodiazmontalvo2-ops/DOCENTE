@leccion tr-agudos
titulo: Razones trigonométricas de ángulos agudos
resumen: Aprenderás a calcular seno, coseno y tangente en un triángulo rectángulo, a usar los triángulos notables y a resolver problemas de torres, sombras y ángulos de elevación, que es lo que más pregunta la UNCP en trigonometría.
prerrequisitos: tr-angulos, ge-triangulos

@examen
Es el tema de trigonometría que **más se repite** en la UNCP: aparece en casi todos los exámenes. Los modelos son:

- **Tangente (o seno, coseno) de un ángulo en una figura.** Hay un triángulo rectángulo con lados dados, a veces con un ángulo notable ($37^\circ$, $53^\circ$, $45^\circ$, $\frac{53^\circ}{2}$...), y piden el valor de una razón.
- **Dato de una razón y un perímetro (o un lado).** Te dicen $\tan\alpha = \frac{5}{12}$ y el perímetro, y piden un lado.
- **Ángulos complementarios y recíprocos.** Una ecuación como $\operatorname{sen}(3x+10^\circ) = \cos(2x+20^\circ)$.
- **Ángulo de elevación o depresión.** Altura de un edificio, de un avión o distancia a un bote, con datos de ángulo y distancia.

La técnica que gana puntos: **dibujar el triángulo rectángulo con los datos** y completar los lados con Pitágoras o con un triángulo notable.

@teoria El triángulo rectángulo y sus lados
Un triángulo rectángulo tiene un ángulo de $90^\circ$. El lado opuesto a ese ángulo es la **hipotenusa** (el más largo); los otros dos son los **catetos**. Se cumple el teorema de Pitágoras:

$$a^2 + b^2 = c^2$$

Para un ángulo agudo $\alpha$, los catetos se nombran según su posición respecto de $\alpha$:

- **cateto opuesto** (CO): el que está frente a $\alpha$;
- **cateto adyacente** (CA): el que toca a $\alpha$ (además de la hipotenusa).

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,3]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"α"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","CA = 4"],["B","C","CO = 3"],["A","C","H = 5"]],"fill":[["A","B","C"]],"w":300,"cap":"Respecto de α: opuesto 3, adyacente 4, hipotenusa 5"}

> **Ejemplo:** si los catetos miden 5 y 12, la hipotenusa es $\sqrt{5^2 + 12^2} = \sqrt{169} = 13$.

> **Ojo:** «opuesto» y «adyacente» **cambian** según el ángulo que mires. Para el otro ángulo agudo, el cateto de 3 sería el adyacente.

@teoria Las seis razones trigonométricas
Las razones comparan dos lados del triángulo. Para el ángulo agudo $\alpha$:

| Razón | Se lee | Es igual a |
|---|---|---|
| $\operatorname{sen}\alpha$ | seno | $\dfrac{\text{CO}}{\text{H}}$ |
| $\cos\alpha$ | coseno | $\dfrac{\text{CA}}{\text{H}}$ |
| $\tan\alpha$ | tangente | $\dfrac{\text{CO}}{\text{CA}}$ |
| $\cot\alpha$ | cotangente | $\dfrac{\text{CA}}{\text{CO}}$ |
| $\sec\alpha$ | secante | $\dfrac{\text{H}}{\text{CA}}$ |
| $\csc\alpha$ | cosecante | $\dfrac{\text{H}}{\text{CO}}$ |

> **Truco:** memoriza **SOH – CAH – TOA**: **S**eno = **O**puesto / **H**ipotenusa, **C**oseno = **A**dyacente / **H**ipotenusa, **T**angente = **O**puesto / **A**dyacente. Las otras tres son las inversas.

> **Ejemplo:** en el triángulo 3-4-5 de la figura, $\operatorname{sen}\alpha = \dfrac{3}{5}$, $\cos\alpha = \dfrac{4}{5}$, $\tan\alpha = \dfrac{3}{4}$, $\cot\alpha = \dfrac{4}{3}$, $\sec\alpha = \dfrac{5}{4}$, $\csc\alpha = \dfrac{5}{3}$.

> **Recuerda:** la razón no depende del **tamaño** del triángulo, solo del ángulo. Un triángulo 6-8-10 da los mismos valores que el 3-4-5.

**Método del triángulo imaginario.** Si te dan una razón, por ejemplo $\operatorname{sen}\theta = \dfrac{8}{17}$, dibuja un triángulo rectángulo con $\text{CO} = 8$, $\text{H} = 17$ y halla el otro cateto: $\sqrt{17^2 - 8^2} = 15$. Ya puedes leer cualquier otra razón de $\theta$.

@teoria Razones recíprocas y de ángulos complementarios
**Razones recíprocas.** Cada par multiplica 1 (con el **mismo** ángulo):

$$\operatorname{sen}\alpha \cdot \csc\alpha = 1 \qquad \cos\alpha \cdot \sec\alpha = 1 \qquad \tan\alpha \cdot \cot\alpha = 1$$

Si dos ángulos tienen razones recíprocas, son **iguales**: $\operatorname{sen} A \cdot \csc B = 1 \Rightarrow A = B$.

**Razones de ángulos complementarios.** En un triángulo rectángulo los dos agudos suman $90^\circ$ y lo que es opuesto para uno es adyacente para el otro. Por eso:

$$\operatorname{sen}\alpha = \cos(90^\circ - \alpha) \qquad \tan\alpha = \cot(90^\circ - \alpha) \qquad \sec\alpha = \csc(90^\circ - \alpha)$$

La **co-razón** (coseno, cotangente, cosecante) de un ángulo es la razón de su complemento. Se cumple: si $\operatorname{sen} A = \cos B$, entonces $A + B = 90^\circ$.

> **Ejemplo:** $\operatorname{sen} 25^\circ = \cos 65^\circ$ porque $25 + 65 = 90$. Y si $\tan(2x) = \cot(x + 30^\circ)$, entonces $2x + x + 30^\circ = 90^\circ$, de donde $x = 20^\circ$.

> **Ojo:** recíprocas llevan el **mismo** ángulo y se igualan; complementarias llevan co-razones y los ángulos **suman 90°**. No las mezcles.

@teoria Triángulos rectángulos notables
Hay cuatro triángulos cuyos lados (y ángulos) se conocen de memoria. Dibújalos con una constante $k$:

@fig {"t":"geo","pts":{"A":[0,0],"B":[3.464,0],"C":[3.464,2]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"30°"},{"v":"C","a":"A","b":"B","t":"60°"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","k√3"],["B","C","k"],["A","C","2k"]],"fill":[["A","B","C"]],"w":260,"cap":"Triángulo de 30° y 60°"}

@fig {"t":"geo","pts":{"A":[0,0],"B":[3,0],"C":[3,3]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"45°"},{"v":"C","a":"A","b":"B","t":"45°"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","k"],["B","C","k"],["A","C","k√2"]],"fill":[["A","B","C"]],"w":240,"cap":"Triángulo de 45°"}

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,3]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"37°"},{"v":"C","a":"A","b":"B","t":"53°"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","4k"],["B","C","3k"],["A","C","5k"]],"fill":[["A","B","C"]],"w":260,"cap":"Triángulo de 37° y 53°"}

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[6,1.75]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"16°"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","24k"],["B","C","7k"],["A","C","25k"]],"fill":[["A","B","C"]],"w":320,"cap":"Triángulo de 16° y 74°"}

Con ellos se arma esta tabla (la que más se usa en el examen):

| $\alpha$ | $\operatorname{sen}\alpha$ | $\cos\alpha$ | $\tan\alpha$ | $\cot\alpha$ | $\sec\alpha$ | $\csc\alpha$ |
|---|---|---|---|---|---|---|
| $30^\circ$ | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{3}}{3}$ | $\sqrt{3}$ | $\frac{2\sqrt{3}}{3}$ | $2$ |
| $60^\circ$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ | $\sqrt{3}$ | $\frac{\sqrt{3}}{3}$ | $2$ | $\frac{2\sqrt{3}}{3}$ |
| $45^\circ$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ | $1$ | $1$ | $\sqrt{2}$ | $\sqrt{2}$ |
| $37^\circ$ | $\frac{3}{5}$ | $\frac{4}{5}$ | $\frac{3}{4}$ | $\frac{4}{3}$ | $\frac{5}{4}$ | $\frac{5}{3}$ |
| $53^\circ$ | $\frac{4}{5}$ | $\frac{3}{5}$ | $\frac{4}{3}$ | $\frac{3}{4}$ | $\frac{5}{3}$ | $\frac{5}{4}$ |
| $16^\circ$ | $\frac{7}{25}$ | $\frac{24}{25}$ | $\frac{7}{24}$ | $\frac{24}{7}$ | $\frac{25}{24}$ | $\frac{25}{7}$ |
| $74^\circ$ | $\frac{24}{25}$ | $\frac{7}{25}$ | $\frac{24}{7}$ | $\frac{7}{24}$ | $\frac{25}{7}$ | $\frac{25}{24}$ |

> **Ojo:** $37^\circ$ y $53^\circ$ son **aproximados** (en realidad $36{,}87^\circ$ y $53{,}13^\circ$), pero el examen los trata como exactos. También se usan $\frac{37^\circ}{2}$ y $\frac{53^\circ}{2}$: $\tan\frac{53^\circ}{2} = \frac{1}{2}$ (triángulo $1$, $2$, $\sqrt{5}$) y $\tan\frac{37^\circ}{2} = \frac{1}{3}$ (triángulo $1$, $3$, $\sqrt{10}$).

> **Ejemplo:** en un triángulo de $37^\circ$ cuya hipotenusa mide $20$: $5k = 20 \Rightarrow k = 4$, y los catetos son $3k = 12$ y $4k = 16$.

@teoria Resolución de triángulos rectángulos
**Resolver** un triángulo rectángulo es hallar todos sus lados y ángulos conociendo un lado y un ángulo agudo. Se despeja el lado buscado de la razón que lo relaciona con el lado conocido. Si el ángulo es $\alpha$ y la hipotenusa es $H$:

$$\text{CO} = H \operatorname{sen}\alpha \qquad\qquad \text{CA} = H \cos\alpha \qquad\qquad \text{CO} = \text{CA}\cdot\tan\alpha$$

Para escoger la razón, pregúntate: **¿qué lado tengo y qué lado busco?** Eso te dice si usar seno, coseno o tangente.

> **Ejemplo:** una escalera de $12$ m se apoya en una pared formando $60^\circ$ con el piso. Altura que alcanza: $12 \operatorname{sen} 60^\circ = 12 \cdot \dfrac{\sqrt{3}}{2} = 6\sqrt{3}$ m. Distancia del pie a la pared: $12 \cos 60^\circ = 6$ m.

Otra forma de verlo: con el triángulo notable de $30^\circ$-$60^\circ$, si la hipotenusa es $12 = 2k$ entonces $k = 6$, la base es $k = 6$ y la altura $k\sqrt{3} = 6\sqrt{3}$.

@teoria Ángulos verticales: elevación y depresión
Un **ángulo vertical** se mide en un plano vertical a partir de la **línea horizontal** que sale del ojo del observador.

- **Ángulo de elevación:** el observador mira **hacia arriba**; el ángulo está entre la horizontal y la visual.
- **Ángulo de depresión:** el observador mira **hacia abajo**; el ángulo está entre la horizontal y la visual.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[6,4.5]},"seg":[["A","B","dash"],["B","C"],["A","C","accent"]],"ang":[{"v":"A","a":"B","b":"C","t":"α"},{"v":"B","a":"C","b":"A","right":true}],"txt":[{"at":[3,-0.5],"t":"horizontal"},{"at":[6.9,2.2],"t":"torre"}],"w":300,"cap":"Ángulo de elevación α: el ojo en A mira la cima C"}

@fig {"t":"geo","pts":{"T":[0,4.5],"H":[6,4.5],"P":[6,0]},"seg":[["T","H","dash"],["T","P","accent"],["H","P"]],"ang":[{"v":"T","a":"P","b":"H","t":"β"},{"v":"H","a":"P","b":"T","right":true}],"txt":[{"at":[3,5.1],"t":"horizontal"},{"at":[0.1,3.4],"t":"faro"}],"w":300,"cap":"Ángulo de depresión β: desde lo alto T se mira el bote P"}

Dos cuidados importantes:

- La **horizontal** es siempre un lado del triángulo rectángulo; el ángulo **nunca** se mide con la vertical.
- La depresión de $T$ a $P$ es igual a la elevación de $P$ a $T$ (ángulos alternos internos).

> **Ejemplo:** un observador a $40$ m de la base de un poste ve su punta con un ángulo de elevación de $37^\circ$. La altura es $40 \cdot \tan 37^\circ = 40 \cdot \dfrac{3}{4} = 30$ m.

@formulas
- $\operatorname{sen} = \dfrac{\text{CO}}{\text{H}}$, $\quad \cos = \dfrac{\text{CA}}{\text{H}}$, $\quad \tan = \dfrac{\text{CO}}{\text{CA}}$, $\quad \cot = \dfrac{\text{CA}}{\text{CO}}$, $\quad \sec = \dfrac{\text{H}}{\text{CA}}$, $\quad \csc = \dfrac{\text{H}}{\text{CO}}$
- Recíprocas: $\operatorname{sen}\alpha \csc\alpha = \cos\alpha \sec\alpha = \tan\alpha \cot\alpha = 1$
- Complementarias: $\operatorname{sen}\alpha = \cos(90^\circ - \alpha)$, $\ \tan\alpha = \cot(90^\circ - \alpha)$, $\ \sec\alpha = \csc(90^\circ - \alpha)$
- Notables: $30^\circ\text{-}60^\circ \to k,\ k\sqrt{3},\ 2k$; $\ 45^\circ \to k,\ k,\ k\sqrt{2}$; $\ 37^\circ\text{-}53^\circ \to 3k,\ 4k,\ 5k$; $\ 16^\circ\text{-}74^\circ \to 7k,\ 24k,\ 25k$
- Resolución: $\text{CO} = H\operatorname{sen}\alpha$, $\ \text{CA} = H\cos\alpha$, $\ \text{CO} = \text{CA}\tan\alpha$
- Verticales: elevación y depresión se miden desde la **horizontal**

@errores
- Confundir cateto opuesto con adyacente: siempre míralos desde el ángulo pedido.
- Poner la razón al revés ($\operatorname{sen} = \text{H}/\text{CO}$): el seno nunca puede ser mayor que 1 en un ángulo agudo.
- En $\operatorname{sen} A = \cos B$ igualar los ángulos ($A = B$) en vez de sumarlos ($A + B = 90^\circ$).
- Usar $\tan 37^\circ = \frac{4}{3}$ (es $\frac{3}{4}$) o $\tan 53^\circ = \frac{3}{4}$ (es $\frac{4}{3}$). El ángulo **menor** tiene el cateto **menor** opuesto.
- Medir el ángulo de elevación desde la vertical en vez de la horizontal.
- Al buscar el cateto, dividir cuando había que multiplicar (por ejemplo, $\text{CO} = H / \operatorname{sen}\alpha$).

@ejemplo De la teoría al ejercicio: razones con el triángulo imaginario
@q
Si $\theta$ es un ángulo agudo y $\operatorname{sen}\theta = \dfrac{8}{17}$, calcula $E = \tan\theta + \sec\theta$.
@idea
Se aplica **Las seis razones trigonométricas** con el método del triángulo imaginario: el dato es una razón de un ángulo agudo, así que se construye el triángulo rectángulo con ese seno.
@trad
$\operatorname{sen}\theta = \dfrac{\text{CO}}{\text{H}} = \dfrac{8}{17}$: toma $\text{CO} = 8$ y $\text{H} = 17$. El otro cateto es

$$\text{CA} = \sqrt{17^2 - 8^2} = \sqrt{225} = 15$$

Entonces $\tan\theta = \dfrac{8}{15}$ y $\sec\theta = \dfrac{17}{15}$. Suma:

$$E = \frac{8}{15} + \frac{17}{15} = \frac{25}{15} = \frac{5}{3}$$

**Respuesta: $\dfrac{5}{3}$.**
@fast
Reconoce la terna pitagórica $8\text{-}15\text{-}17$ de memoria (como $3\text{-}4\text{-}5$ y $5\text{-}12\text{-}13$): te ahorra la raíz. Luego, como $\tan$ y $\sec$ comparten el denominador $\text{CA}$, súmalos directo: $\dfrac{8 + 17}{15}$.

@ejemplo De la teoría al ejercicio: recíprocas
@q
Halla $x$ si $\tan(3x + 10^\circ) \cdot \cot(x + 50^\circ) = 1$.
@idea
Aparece un producto de **tangente por cotangente** igual a 1: es el caso de **razones recíprocas** (tarjeta *recíprocas y complementarias*). Los dos ángulos deben ser iguales.
@trad
Si $\tan A \cdot \cot B = 1$, entonces $A = B$. Iguala los ángulos:

$$3x + 10^\circ = x + 50^\circ \quad\Rightarrow\quad 2x = 40^\circ \quad\Rightarrow\quad x = 20^\circ$$

Comprobación: $\tan 70^\circ \cdot \cot 70^\circ = 1$.

**Respuesta: $x = 20^\circ$.**
@fast
Si en lugar de $\cot$ el problema pusiera otra tangente ($\tan A \cdot \tan B = 1$), los ángulos **sumarían** $90^\circ$. Para recíprocas (razón y su inversa) los ángulos son **iguales**: iguala y despeja.

@ejemplo De la teoría al ejercicio: escalera y ángulo notable
@q
Una escalera de $12$ m se apoya en una pared y forma $60^\circ$ con el piso. ¿A qué altura de la pared llega y a qué distancia de la pared está su pie?
@idea
Es un triángulo rectángulo con hipotenusa conocida (la escalera) y ángulo notable $60^\circ$. Se aplica **Resolución de triángulos rectángulos** o directamente el triángulo $30^\circ\text{-}60^\circ$.
@trad
La altura es el cateto **opuesto** a $60^\circ$ y la distancia es el cateto **adyacente**.

$$\text{altura} = 12 \operatorname{sen} 60^\circ = 12 \cdot \frac{\sqrt{3}}{2} = 6\sqrt{3} \text{ m}$$

$$\text{distancia} = 12 \cos 60^\circ = 12 \cdot \frac{1}{2} = 6 \text{ m}$$

**Respuesta: llega a $6\sqrt{3}$ m ($\approx 10{,}4$ m) y su pie está a $6$ m de la pared.**
@fast
En el triángulo $30^\circ\text{-}60^\circ$ la hipotenusa es $2k$. Aquí $2k = 12$, luego $k = 6$. El cateto menor (frente a $30^\circ$) mide $k = 6$ y el mayor (frente a $60^\circ$) mide $k\sqrt{3} = 6\sqrt{3}$. No hace falta calculadora.

@ejercicio
id: tr-agudos-e01
nivel: 1
diag: si
@q
En el triángulo rectángulo $ABC$ (recto en $B$) se tiene $AB = 8$ y $BC = 15$. Calcula $E = \operatorname{sen} A + \cos A$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,7.5]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"A"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","8"],["B","C","15"]],"fill":[["A","B","C"]],"w":260}
@opts
A) $\dfrac{17}{23}$
B) $\dfrac{7}{17}$
C) $\dfrac{23}{17}$
D) $\dfrac{23}{15}$
E) $\dfrac{120}{289}$
@ans C
@idea
Se piden razones del ángulo $A$ en un triángulo rectángulo: se aplica **Las seis razones trigonométricas**. Falta la hipotenusa, que sale con Pitágoras.
@trad
Hipotenusa: $AC = \sqrt{8^2 + 15^2} = \sqrt{289} = 17$.

Respecto de $A$: cateto opuesto $BC = 15$ y cateto adyacente $AB = 8$.

$$\operatorname{sen} A = \frac{15}{17} \qquad \cos A = \frac{8}{17} \qquad E = \frac{15 + 8}{17} = \frac{23}{17}$$

**Respuesta: $\dfrac{23}{17}$ (C).** La alternativa E es el producto $\operatorname{sen} A \cos A$, no la suma.
@fast
Reconoce la terna $8\text{-}15\text{-}17$ y suma los catetos sobre la hipotenusa: $\dfrac{15 + 8}{17}$.

@ejercicio
id: tr-agudos-e02
nivel: 1
@q
Si $\operatorname{sen}(3x + 10^\circ) = \cos(2x + 20^\circ)$, calcula $x$.
@opts
A) $10^\circ$
B) $12^\circ$
C) $14^\circ$
D) $16^\circ$
E) $18^\circ$
@ans B
@idea
Aparece **seno igual a coseno**: son co-razones, es el caso de **ángulos complementarios**. Los ángulos no se igualan: se **suman** y valen $90^\circ$.
@trad
Si $\operatorname{sen} A = \cos B$, entonces $A + B = 90^\circ$:

$$(3x + 10^\circ) + (2x + 20^\circ) = 90^\circ \quad\Rightarrow\quad 5x = 60^\circ \quad\Rightarrow\quad x = 12^\circ$$

Comprobación: $\operatorname{sen} 46^\circ = \cos 44^\circ$, y $46 + 44 = 90$.

**Respuesta: $12^\circ$ (B).** Si igualaras los ángulos ($3x + 10 = 2x + 20$) saldría $10^\circ$ (A), la trampa.
@fast
Suma los ángulos, iguala a $90$ y despeja: $5x + 30 = 90$.

@ejercicio
id: tr-agudos-e03
nivel: 2
diag: si
@q
Si $\theta$ es un ángulo agudo y $5\tan\theta - 12 = 0$, calcula $E = 13(\operatorname{sen}\theta + 2\cos\theta)$.
@opts
A) $17$
B) $29$
C) $34$
D) $22$
E) $26$
@ans D
@idea
El dato es una razón ($\tan\theta$) de un ángulo agudo: se usa el **triángulo imaginario**, y luego se leen seno y coseno.
@trad
De $5\tan\theta = 12$ se tiene $\tan\theta = \dfrac{12}{5} = \dfrac{\text{CO}}{\text{CA}}$. Toma $\text{CO} = 12$, $\text{CA} = 5$ y la hipotenusa es $\sqrt{12^2 + 5^2} = 13$.

Entonces $\operatorname{sen}\theta = \dfrac{12}{13}$ y $\cos\theta = \dfrac{5}{13}$. Reemplaza:

$$E = 13\left(\frac{12}{13} + 2 \cdot \frac{5}{13}\right) = 12 + 10 = 22$$

**Respuesta: $22$ (D).** La alternativa A sale de olvidar el 2 delante del coseno ($12 + 5 = 17$).
@fast
Como el triángulo es $5\text{-}12\text{-}13$, el factor $13$ del enunciado cancela la hipotenusa: $E = 12 + 2(5) = 22$.

@ejercicio
id: tr-agudos-e04
nivel: 2
@q
En un triángulo rectángulo, uno de los ángulos agudos $\alpha$ cumple $\tan\alpha = \dfrac{5}{12}$ y el perímetro del triángulo mide $60$ cm. ¿Cuánto mide la hipotenusa?
@opts
A) $13$ cm
B) $24$ cm
C) $26$ cm
D) $30$ cm
E) $39$ cm
@ans C
@idea
Dato de una razón y del perímetro: se usa el **triángulo imaginario** con una constante $k$ y se iguala la suma de los lados al perímetro.
@trad
$\tan\alpha = \dfrac{5}{12}$ indica un triángulo de lados $5k$ y $12k$; la hipotenusa es $13k$ (terna $5\text{-}12\text{-}13$).

El perímetro es la suma de los tres lados:

$$5k + 12k + 13k = 30k = 60 \quad\Rightarrow\quad k = 2$$

La hipotenusa mide $13k = 26$ cm.

**Respuesta: $26$ cm (C).** El $24$ es el cateto mayor y el $13$ es la hipotenusa cuando $k = 1$.
@fast
La terna $5\text{-}12\text{-}13$ suma $30$. Como el perímetro es $60$, el triángulo es el doble: la hipotenusa es $2 \cdot 13 = 26$.

@ejercicio
id: tr-agudos-e05
nivel: 2
@q
Desde un punto del suelo situado a $36$ m del pie de un edificio, el ángulo de elevación de la azotea es $53^\circ$. ¿Qué altura tiene el edificio?
@opts
A) $48$ m
B) $27$ m
C) $36$ m
D) $60$ m
E) $45$ m
@ans A
@idea
Es un problema de **ángulo de elevación** (tarjeta *Ángulos verticales*). Se conoce el cateto adyacente (distancia al pie) y se busca el opuesto: se usa la tangente con el ángulo notable $53^\circ$.
@trad
Dibuja el triángulo rectángulo: base $36$ m, altura $h$ y ángulo $53^\circ$ en el observador.

$$\tan 53^\circ = \frac{h}{36} \quad\Rightarrow\quad h = 36 \cdot \frac{4}{3} = 48 \text{ m}$$

**Respuesta: $48$ m (A).** Si usaras $\tan 53^\circ = \dfrac{3}{4}$ obtendrías $27$ m (B), la trampa clásica.
@fast
En el triángulo $37^\circ\text{-}53^\circ$ el cateto adyacente a $53^\circ$ es $3k$. Aquí $3k = 36$, así que $k = 12$ y la altura es $4k = 48$.

@ejercicio
id: tr-agudos-e06
nivel: 2
@q
Desde la parte alta de un faro de $30$ m de altura, el ángulo de depresión de un bote es $30^\circ$. ¿A qué distancia horizontal del pie del faro está el bote?
@opts
A) $15\sqrt{3}$ m
B) $30$ m
C) $60$ m
D) $10\sqrt{3}$ m
E) $30\sqrt{3}$ m
@ans E
@idea
Es un **ángulo de depresión**: se mide desde la horizontal que pasa por el ojo, hacia abajo. Por ángulos alternos, es igual al ángulo de elevación desde el bote, de modo que el ángulo del triángulo en el bote también es $30^\circ$.
@trad
En el triángulo rectángulo, el ángulo en el bote es $30^\circ$. El faro ($30$ m) es el cateto **opuesto** a él y la distancia $d$ es el cateto **adyacente**:

$$\tan 30^\circ = \frac{30}{d} \quad\Rightarrow\quad d = \frac{30}{\tan 30^\circ} = \frac{30}{\sqrt{3}/3} = 30\sqrt{3} \text{ m}$$

**Respuesta: $30\sqrt{3}$ m (E).** La alternativa D resulta de multiplicar en vez de dividir.
@fast
Triángulo $30^\circ\text{-}60^\circ$: el cateto frente a $30^\circ$ es $k = 30$, y el cateto frente a $60^\circ$ es $k\sqrt{3} = 30\sqrt{3}$. La distancia pedida es el cateto **mayor**.

@ejercicio
id: tr-agudos-e07
nivel: 3
@q
Un observador está frente a una torre y ve su cima con un ángulo de elevación de $37^\circ$. Al acercarse $28$ m hacia la torre, el ángulo de elevación pasa a $53^\circ$. ¿Cuál es la altura de la torre?

@fig {"t":"geo","pts":{"P":[0,0],"Q":[3.5,0],"B":[8,0],"C":[8,6]},"seg":[["P","B","dash"],["B","C"],["P","C"],["Q","C"]],"ang":[{"v":"P","a":"B","b":"C","t":"37°"},{"v":"Q","a":"B","b":"C","t":"53°"},{"v":"B","a":"C","b":"P","right":true}],"len":[["P","Q","28 m"]],"dots":["P","Q"],"w":340}
@opts
A) $36$ m
B) $48$ m
C) $56$ m
D) $64$ m
E) $42$ m
@ans B
@idea
Hay **dos observaciones** de la misma torre: el dato que une ambas es la distancia recorrida ($28$ m). Se escribe la distancia a la torre en cada posición con la cotangente y se restan.
@trad
Sea $h$ la altura. La distancia desde la primera posición es $h \cot 37^\circ = \dfrac{4h}{3}$ y desde la segunda es $h \cot 53^\circ = \dfrac{3h}{4}$. Su diferencia es lo que se acercó:

$$\frac{4h}{3} - \frac{3h}{4} = 28 \quad\Rightarrow\quad \frac{16h - 9h}{12} = 28 \quad\Rightarrow\quad \frac{7h}{12} = 28 \quad\Rightarrow\quad h = 48 \text{ m}$$

**Respuesta: $48$ m (B).** Comprobación: las distancias son $64$ m y $36$ m, que difieren en $28$ m. Las alternativas A y D son esas distancias.
@fast
Toma la altura como $12m$ (el mcm de $3$ y $4$). Entonces las distancias son $\frac{4}{3}(12m) = 16m$ y $\frac{3}{4}(12m) = 9m$. Su diferencia es $7m = 28$, luego $m = 4$ y la altura es $12 \cdot 4 = 48$ m.

@ejercicio
id: tr-agudos-e08
nivel: 3
@q
Un topógrafo está a $40$ m del pie de un edificio. Desde ese punto ve la azotea con un ángulo de elevación de $37^\circ$ y la punta de una antena colocada sobre la azotea con un ángulo de elevación de $45^\circ$. ¿Cuánto mide la antena?

@fig {"t":"geo","pts":{"P":[0,0],"B":[8,0],"A":[8,6],"T":[8,8]},"seg":[["P","B","dash"],["B","A"],["A","T","bold"],["P","A"],["P","T"]],"ang":[{"v":"P","a":"B","b":"A","t":"37°"},{"v":"P","a":"A","b":"T","t":"θ"},{"v":"B","a":"A","b":"P","right":true}],"len":[["P","B","40 m"]],"dots":["P"],"txt":[{"at":[9.3,7],"t":"antena"}],"w":320}
@opts
A) $5$ m
B) $15$ m
C) $10$ m
D) $30$ m
E) $40$ m
@ans C
@idea
Hay **dos triángulos rectángulos** con el mismo cateto horizontal ($40$ m). La antena es la diferencia entre la altura total (visual de $45^\circ$) y la altura del edificio (visual de $37^\circ$).
@trad
Altura hasta la punta de la antena: $40 \tan 45^\circ = 40 \cdot 1 = 40$ m.

Altura del edificio: $40 \tan 37^\circ = 40 \cdot \dfrac{3}{4} = 30$ m.

La antena mide la diferencia: $40 - 30 = 10$ m.

**Respuesta: $10$ m (C).** La alternativa D es solo la altura del edificio y la E la altura total.
@fast
Con $45^\circ$ el triángulo es isósceles: la altura total es igual a la distancia, $40$ m. Con $37^\circ$ el edificio es $\dfrac{3}{4}$ de $40$, o sea $30$ m. Antena: $40 - 30 = 10$.
