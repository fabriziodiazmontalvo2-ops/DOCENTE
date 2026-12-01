@leccion tr-compuestos
titulo: Ángulos compuestos, doble y mitad
resumen: Aprenderás las fórmulas de suma y diferencia de ángulos, ángulo doble, ángulo mitad y transformaciones de suma a producto, que sirven para hallar valores como sen 75° y para simplificar expresiones.
prerrequisitos: tr-agudos, tr-identidades

@examen
En la UNCP este tema aparece una o dos veces por examen. Los modelos más repetidos:

- **Valor de una razón compuesta.** Por ejemplo $\operatorname{sen} 75^\circ$ o la tangente de una diferencia de ángulos que se ven en una figura (cuadrado, escalera, terreno).
- **Tangente del doble de un ángulo** a partir de datos de una figura (con $45^\circ$, $53^\circ$ o lados dados).
- **Simplificar** una expresión como $\cos(45^\circ + x)$ o un producto de cosenos.
- **Suma o diferencia de senos o cosenos a producto**, a veces con la fórmula dada en el enunciado.

La idea común: **descomponer el ángulo en ángulos conocidos** ($45^\circ + 30^\circ$, $2\theta$, etc.) y aplicar la fórmula correcta.

@teoria Suma y diferencia de ángulos
Para dos ángulos $A$ y $B$ se cumplen:

$$\operatorname{sen}(A \pm B) = \operatorname{sen} A\cos B \pm \cos A\operatorname{sen} B$$

$$\cos(A \pm B) = \cos A\cos B \mp \operatorname{sen} A\operatorname{sen} B$$

$$\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$$

Observa que en el coseno **el signo se invierte** ($\mp$), y en el denominador de la tangente también.

@fig {"t":"geo","pts":{"O":[0,0],"X":[4,0],"P":[2.828,2.828],"Q":[1.035,3.864]},"seg":[["O","X"],["O","P"],["O","Q","accent"]],"ang":[{"v":"O","a":"X","b":"P","t":"A"},{"v":"O","a":"P","b":"Q","t":"B"}],"arc":[{"c":"O","r":2.6,"a0":0,"a1":75}],"txt":[{"at":[2.1,0.9],"t":"A + B"}],"w":300,"cap":"El ángulo compuesto A + B se descompone en dos ángulos conocidos"}

> **Ejemplo:** $\operatorname{sen} 75^\circ = \operatorname{sen}(45^\circ + 30^\circ) = \operatorname{sen} 45^\circ\cos 30^\circ + \cos 45^\circ\operatorname{sen} 30^\circ = \dfrac{\sqrt{2}}{2}\cdot\dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{2}}{2}\cdot\dfrac{1}{2} = \dfrac{\sqrt{6} + \sqrt{2}}{4}$.

> **Ojo:** $\operatorname{sen}(A + B)$ **no** es $\operatorname{sen} A + \operatorname{sen} B$. Por ejemplo, $\operatorname{sen}(30^\circ + 30^\circ) = \dfrac{\sqrt{3}}{2}$, mientras que $\operatorname{sen} 30^\circ + \operatorname{sen} 30^\circ = 1$.

@teoria Valores de 15°, 75° y 105°
Con $45^\circ \pm 30^\circ$ y $60^\circ \pm 45^\circ$ se obtienen los valores que más se piden:

| $\alpha$ | $\operatorname{sen}\alpha$ | $\cos\alpha$ | $\tan\alpha$ |
|---|---|---|---|
| $15^\circ$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ | $2 - \sqrt{3}$ |
| $75^\circ$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ | $2 + \sqrt{3}$ |

> **Ejemplo:** $\tan 75^\circ = \tan(45^\circ + 30^\circ) = \dfrac{1 + \frac{\sqrt{3}}{3}}{1 - 1\cdot\frac{\sqrt{3}}{3}} = \dfrac{3 + \sqrt{3}}{3 - \sqrt{3}} = 2 + \sqrt{3}$.

Otro caso muy usado: la **tangente de $45^\circ$ más un ángulo**:

$$\tan(45^\circ + x) = \frac{1 + \tan x}{1 - \tan x} \qquad\qquad \tan(45^\circ - x) = \frac{1 - \tan x}{1 + \tan x}$$

> **Truco:** el seno de $75^\circ$ y el coseno de $15^\circ$ son iguales (complementarios). Memoriza uno y tienes los dos.

@teoria Ángulo doble
Se obtiene de las fórmulas de la suma con $A = B = x$:

$$\operatorname{sen} 2x = 2\operatorname{sen} x\cos x$$

$$\cos 2x = \cos^2x - \operatorname{sen}^2x = 2\cos^2x - 1 = 1 - 2\operatorname{sen}^2x$$

$$\tan 2x = \frac{2\tan x}{1 - \tan^2x}$$

Para el coseno hay **tres formas**: elige la que use el dato que tienes. Si conoces $\operatorname{sen} x$, usa $1 - 2\operatorname{sen}^2x$; si conoces $\cos x$, usa $2\cos^2x - 1$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[1.75,0],"C":[1.75,6]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"2θ"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","7"],["B","C","24"],["A","C","25"]],"fill":[["A","B","C"]],"w":160,"cap":"Si sen θ = 3/5, el ángulo 2θ forma el triángulo 7-24-25"}

> **Ejemplo:** si $\operatorname{sen}\theta = \dfrac{3}{5}$ ($\theta$ agudo, $\cos\theta = \dfrac{4}{5}$): $\operatorname{sen} 2\theta = 2 \cdot \dfrac{3}{5}\cdot\dfrac{4}{5} = \dfrac{24}{25}$ y $\cos 2\theta = 1 - 2\cdot\dfrac{9}{25} = \dfrac{7}{25}$. Por eso $\tan 2\theta = \dfrac{24}{7}$.

> **Recuerda:** $\operatorname{sen} 2x \ne 2\operatorname{sen} x$. El doble del ángulo **no** duplica el seno.

@teoria Identidades del ángulo doble útiles
De las formas del coseno se obtienen dos identidades de «reducción de grado» que se usan en simplificaciones:

$$2\operatorname{sen}^2x = 1 - \cos 2x \qquad\qquad 2\cos^2x = 1 + \cos 2x$$

Y dos identidades muy repetidas con tangente y cotangente:

$$\cot x - \tan x = 2\cot 2x \qquad\qquad \cot x + \tan x = 2\csc 2x$$

> **Ejemplo:** $1 + \cos 80^\circ = 2\cos^2 40^\circ$. Y $\cot 20^\circ - \tan 20^\circ = 2\cot 40^\circ$.

> **Truco:** para recordar $\cot x - \tan x = 2\cot 2x$, pasa a seno y coseno: $\dfrac{\cos^2x - \operatorname{sen}^2x}{\operatorname{sen} x\cos x} = \dfrac{\cos 2x}{\frac{1}{2}\operatorname{sen} 2x} = 2\cot 2x$.

@teoria Ángulo mitad
Si en $\cos 2x = 1 - 2\operatorname{sen}^2x$ y $\cos 2x = 2\cos^2x - 1$ llamas $x = \dfrac{\theta}{2}$, obtienes:

$$\operatorname{sen}\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}} \qquad \cos\frac{\theta}{2} = \pm\sqrt{\frac{1 + \cos\theta}{2}}$$

$$\tan\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}} = \frac{\operatorname{sen}\theta}{1 + \cos\theta} = \frac{1 - \cos\theta}{\operatorname{sen}\theta}$$

El signo $\pm$ lo decide el **cuadrante de $\dfrac{\theta}{2}$** (no el de $\theta$).

@fig {"t":"geo","pts":{"D":[-5,0],"A":[0,0],"B":[3,0],"C":[3,4]},"seg":[["D","B"],["B","C"],["D","C"],["A","C","dash"]],"ang":[{"v":"A","a":"B","b":"C","t":"θ"},{"v":"D","a":"B","b":"C","t":"θ/2"},{"v":"B","a":"C","b":"A","right":true}],"len":[["D","A","5"],["A","B","3"],["B","C","4"]],"w":340,"cap":"Con DA = AC = 5, el triángulo DAC es isósceles y el ángulo en D mide θ/2"}

> **Ejemplo:** si $\cos\theta = \dfrac{3}{5}$ con $\theta$ agudo, $\tan\dfrac{\theta}{2} = \dfrac{\operatorname{sen}\theta}{1 + \cos\theta} = \dfrac{4/5}{8/5} = \dfrac{1}{2}$. La figura lo confirma: $\tan\dfrac{\theta}{2} = \dfrac{BC}{DB} = \dfrac{4}{8}$.

> **Recuerda:** de aquí salen los triángulos de $\dfrac{37^\circ}{2}$ (con $\tan = \dfrac{1}{3}$) y de $\dfrac{53^\circ}{2}$ (con $\tan = \dfrac{1}{2}$) que viste en ángulos agudos.

@teoria Transformaciones trigonométricas
Convierten una **suma** de senos o cosenos en un **producto** (y al revés). Sirven para factorizar y simplificar.

**Suma o diferencia a producto:**

$$\operatorname{sen} A + \operatorname{sen} B = 2\operatorname{sen}\frac{A + B}{2}\cos\frac{A - B}{2} \qquad \operatorname{sen} A - \operatorname{sen} B = 2\cos\frac{A + B}{2}\operatorname{sen}\frac{A - B}{2}$$

$$\cos A + \cos B = 2\cos\frac{A + B}{2}\cos\frac{A - B}{2} \qquad \cos A - \cos B = -2\operatorname{sen}\frac{A + B}{2}\operatorname{sen}\frac{A - B}{2}$$

**Producto a suma o diferencia:**

$$2\operatorname{sen} A\cos B = \operatorname{sen}(A + B) + \operatorname{sen}(A - B) \qquad 2\cos A\cos B = \cos(A + B) + \cos(A - B)$$

$$2\operatorname{sen} A\operatorname{sen} B = \cos(A - B) - \cos(A + B)$$

> **Ejemplo:** $\cos 75^\circ + \cos 15^\circ = 2\cos 45^\circ\cos 30^\circ = 2 \cdot \dfrac{\sqrt{2}}{2}\cdot\dfrac{\sqrt{3}}{2} = \dfrac{\sqrt{6}}{2}$.

> **Ojo:** en $\cos A - \cos B$ hay un signo menos al frente. Y en $\operatorname{sen} A + \operatorname{sen} B$ siempre aparece $\cos$ de la **semidiferencia**.

> **Truco:** al transformar, ordena los ángulos de modo que $A > B$ y reconoce el **promedio** ($\frac{A+B}{2}$) y la **semidiferencia** ($\frac{A-B}{2}$): son los ángulos que van dentro del producto.

@formulas
- $\operatorname{sen}(A \pm B) = \operatorname{sen} A\cos B \pm \cos A\operatorname{sen} B$ $\quad$ $\cos(A \pm B) = \cos A\cos B \mp \operatorname{sen} A\operatorname{sen} B$
- $\tan(A \pm B) = \dfrac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$ $\quad$ $\tan(45^\circ + x) = \dfrac{1 + \tan x}{1 - \tan x}$
- $\operatorname{sen} 2x = 2\operatorname{sen} x\cos x$ $\quad$ $\cos 2x = \cos^2x - \operatorname{sen}^2x = 2\cos^2x - 1 = 1 - 2\operatorname{sen}^2x$ $\quad$ $\tan 2x = \dfrac{2\tan x}{1 - \tan^2x}$
- $2\operatorname{sen}^2x = 1 - \cos 2x$ $\quad$ $2\cos^2x = 1 + \cos 2x$ $\quad$ $\cot x - \tan x = 2\cot 2x$ $\quad$ $\cot x + \tan x = 2\csc 2x$
- $\operatorname{sen}\dfrac{\theta}{2} = \pm\sqrt{\dfrac{1 - \cos\theta}{2}}$ $\quad$ $\cos\dfrac{\theta}{2} = \pm\sqrt{\dfrac{1 + \cos\theta}{2}}$ $\quad$ $\tan\dfrac{\theta}{2} = \dfrac{\operatorname{sen}\theta}{1 + \cos\theta}$
- $\operatorname{sen} A + \operatorname{sen} B = 2\operatorname{sen}\dfrac{A+B}{2}\cos\dfrac{A-B}{2}$ $\quad$ $\cos A + \cos B = 2\cos\dfrac{A+B}{2}\cos\dfrac{A-B}{2}$
- $\operatorname{sen} 75^\circ = \cos 15^\circ = \dfrac{\sqrt{6} + \sqrt{2}}{4}$ $\quad$ $\tan 75^\circ = 2 + \sqrt{3}$ $\quad$ $\tan 15^\circ = 2 - \sqrt{3}$

@errores
- Distribuir como si fuera lineal: $\operatorname{sen}(A + B) = \operatorname{sen} A + \operatorname{sen} B$ (**falso**).
- No invertir el signo en el coseno de la suma: $\cos(A + B) = \cos A\cos B - \operatorname{sen} A\operatorname{sen} B$.
- Olvidar el $1 \mp$ en el denominador de la tangente de una suma o diferencia.
- Escribir $\operatorname{sen} 2x = 2\operatorname{sen} x$ o $\cos 2x = 2\cos x$.
- En el ángulo mitad, elegir el signo del ángulo $\theta$ y no el de $\dfrac{\theta}{2}$.
- Perder el signo menos de $\cos A - \cos B = -2\operatorname{sen}\dfrac{A+B}{2}\operatorname{sen}\dfrac{A-B}{2}$.
- Dividir mal los ángulos al aplicar las transformaciones (olvidar el $\frac{1}{2}$ del promedio y de la semidiferencia).

@ejemplo De la teoría al ejercicio: simplificar un ángulo compuesto
@q
Simplifica $E = \operatorname{sen}(45^\circ + x) - \cos(45^\circ + x)$.
@idea
Hay un **ángulo compuesto** ($45^\circ + x$) que se abre con las fórmulas de suma de ángulos (tarjeta *Suma y diferencia*). Como $\operatorname{sen} 45^\circ = \cos 45^\circ$, los términos se agrupan.
@trad
Abre cada término con $\operatorname{sen} 45^\circ = \cos 45^\circ = \dfrac{\sqrt{2}}{2}$:

$$\operatorname{sen}(45^\circ + x) = \frac{\sqrt{2}}{2}\cos x + \frac{\sqrt{2}}{2}\operatorname{sen} x$$

$$\cos(45^\circ + x) = \frac{\sqrt{2}}{2}\cos x - \frac{\sqrt{2}}{2}\operatorname{sen} x$$

Resta:

$$E = \frac{\sqrt{2}}{2}\cos x + \frac{\sqrt{2}}{2}\operatorname{sen} x - \frac{\sqrt{2}}{2}\cos x + \frac{\sqrt{2}}{2}\operatorname{sen} x = \sqrt{2}\,\operatorname{sen} x$$

**Respuesta: $E = \sqrt{2}\operatorname{sen} x$.**
@fast
Comprueba con valores: para $x = 0^\circ$, $E = \operatorname{sen} 45^\circ - \cos 45^\circ = 0$ y $\sqrt{2}\operatorname{sen} 0^\circ = 0$. Para $x = 90^\circ$, $E = \operatorname{sen} 135^\circ - \cos 135^\circ = \dfrac{\sqrt{2}}{2} + \dfrac{\sqrt{2}}{2} = \sqrt{2}$ y $\sqrt{2}\operatorname{sen} 90^\circ = \sqrt{2}$. Coinciden.

@ejemplo De la teoría al ejercicio: tangente del ángulo doble
@q
Si $\theta$ es agudo y $\tan\theta = \dfrac{1}{3}$, calcula $\tan 2\theta$.
@idea
Se aplica **Ángulo doble**: el dato es la tangente de $\theta$ y se pide la del doble, así que la fórmula $\tan 2\theta = \dfrac{2\tan\theta}{1 - \tan^2\theta}$ se reemplaza directamente.
@trad
Reemplaza $\tan\theta = \dfrac{1}{3}$:

$$\tan 2\theta = \frac{2 \cdot \frac{1}{3}}{1 - \frac{1}{9}} = \frac{\frac{2}{3}}{\frac{8}{9}} = \frac{2}{3}\cdot\frac{9}{8} = \frac{3}{4}$$

**Respuesta: $\tan 2\theta = \dfrac{3}{4}$.**
@fast
Observa que $\tan\theta = \dfrac{1}{3}$ es el ángulo $\dfrac{37^\circ}{2}$, y su doble es $37^\circ$ con $\tan 37^\circ = \dfrac{3}{4}$. Coincide.

@ejemplo De la teoría al ejercicio: suma de cosenos a producto
@q
Calcula $E = \cos 75^\circ + \cos 15^\circ$.
@idea
Es una **suma de cosenos** de ángulos que no son notables pero cuyo promedio ($45^\circ$) y semidiferencia ($30^\circ$) sí lo son: conviene la transformación de suma a producto.
@trad
Aplica $\cos A + \cos B = 2\cos\dfrac{A + B}{2}\cos\dfrac{A - B}{2}$ con $A = 75^\circ$, $B = 15^\circ$:

$$E = 2\cos\frac{90^\circ}{2}\cos\frac{60^\circ}{2} = 2\cos 45^\circ\cos 30^\circ = 2 \cdot \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} = \frac{\sqrt{6}}{2}$$

**Respuesta: $E = \dfrac{\sqrt{6}}{2}$.**
@fast
Como $\cos 75^\circ = \dfrac{\sqrt{6} - \sqrt{2}}{4}$ y $\cos 15^\circ = \dfrac{\sqrt{6} + \sqrt{2}}{4}$, los $\sqrt{2}$ se cancelan: $\dfrac{2\sqrt{6}}{4} = \dfrac{\sqrt{6}}{2}$.

@ejercicio
id: tr-compuestos-e01
nivel: 1
diag: si
@q
Calcula el valor exacto de $\operatorname{sen} 75^\circ$.
@opts
A) $\dfrac{\sqrt{6} - \sqrt{2}}{4}$
B) $\dfrac{\sqrt{3}}{2}$
C) $\dfrac{\sqrt{3} + 1}{2}$
D) $\dfrac{\sqrt{6} + \sqrt{2}}{4}$
E) $\dfrac{\sqrt{2} + 1}{4}$
@ans D
@idea
$75^\circ$ no es notable, pero es $45^\circ + 30^\circ$: se usa la fórmula de **suma de ángulos** para el seno.
@trad
$$\operatorname{sen} 75^\circ = \operatorname{sen}(45^\circ + 30^\circ) = \operatorname{sen} 45^\circ\cos 30^\circ + \cos 45^\circ\operatorname{sen} 30^\circ$$

$$= \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6}}{4} + \frac{\sqrt{2}}{4} = \frac{\sqrt{6} + \sqrt{2}}{4}$$

**Respuesta: $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ (D).** La alternativa A es $\operatorname{sen} 15^\circ$ (con el signo menos).
@fast
Estima: $\operatorname{sen} 75^\circ \approx 0{,}966$. La opción D da $\dfrac{2{,}449 + 1{,}414}{4} \approx 0{,}966$; la A da $0{,}259$, la B $0{,}866$ y la C $1{,}366$ (imposible, es mayor que 1).

@ejercicio
id: tr-compuestos-e02
nivel: 1
@q
Si $\operatorname{sen} x = \dfrac{3}{5}$, calcula $\cos 2x$.
@opts
A) $\dfrac{6}{25}$
B) $\dfrac{24}{25}$
C) $\dfrac{7}{25}$
D) $\dfrac{16}{25}$
E) $\dfrac{4}{5}$
@ans C
@idea
Se pide el coseno del **ángulo doble** y se conoce el seno de $x$: la forma conveniente es $\cos 2x = 1 - 2\operatorname{sen}^2x$.
@trad
$$\cos 2x = 1 - 2\operatorname{sen}^2x = 1 - 2\left(\frac{3}{5}\right)^2 = 1 - \frac{18}{25} = \frac{7}{25}$$

**Respuesta: $\dfrac{7}{25}$ (C).** La alternativa B es $\operatorname{sen} 2x$ y la D es $\cos^2x$.
@fast
Con el triángulo $3\text{-}4\text{-}5$: $\cos^2x - \operatorname{sen}^2x = \dfrac{16}{25} - \dfrac{9}{25} = \dfrac{7}{25}$.

@ejercicio
id: tr-compuestos-e03
nivel: 2
diag: si
@q
Si $\alpha$ y $\beta$ son ángulos agudos con $\tan\alpha = \dfrac{1}{2}$ y $\tan\beta = \dfrac{1}{4}$, calcula $\tan(\alpha + \beta)$.
@opts
A) $\dfrac{3}{4}$
B) $\dfrac{6}{7}$
C) $1$
D) $\dfrac{7}{6}$
E) $\dfrac{3}{8}$
@ans B
@idea
Se pide la tangente de una **suma de ángulos** y se dan las tangentes de cada uno: se usa $\tan(\alpha + \beta) = \dfrac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}$.
@trad
Reemplaza los datos:

$$\tan(\alpha + \beta) = \frac{\frac{1}{2} + \frac{1}{4}}{1 - \frac{1}{2}\cdot\frac{1}{4}} = \frac{\frac{3}{4}}{1 - \frac{1}{8}} = \frac{\frac{3}{4}}{\frac{7}{8}} = \frac{3}{4}\cdot\frac{8}{7} = \frac{6}{7}$$

**Respuesta: $\dfrac{6}{7}$ (B).** La A olvida el denominador; la E es solo el producto de las tangentes.
@fast
Multiplica numerador y denominador por $8$ (mcm): numerador $4 + 2 = 6$ y denominador $8 - 1 = 7$. Resultado: $\dfrac{6}{7}$.

@ejercicio
id: tr-compuestos-e04
nivel: 2
@q
Si $\theta$ es un ángulo agudo con $\cos\theta = \dfrac{3}{5}$, calcula $\tan\dfrac{\theta}{2}$.
@opts
A) $\dfrac{1}{3}$
B) $\dfrac{1}{4}$
C) $\dfrac{2}{3}$
D) $\dfrac{1}{2}$
E) $2$
@ans D
@idea
Se aplica **Ángulo mitad**: dado $\cos\theta$ se obtiene la tangente de la mitad con $\tan\dfrac{\theta}{2} = \dfrac{1 - \cos\theta}{\operatorname{sen}\theta}$, o con $\sqrt{\dfrac{1 - \cos\theta}{1 + \cos\theta}}$. Como $\dfrac{\theta}{2}$ es agudo, el signo es $+$.
@trad
Con $\cos\theta = \dfrac{3}{5}$ y $\theta$ agudo, el triángulo es $3\text{-}4\text{-}5$ y $\operatorname{sen}\theta = \dfrac{4}{5}$.

$$\tan\frac{\theta}{2} = \frac{\operatorname{sen}\theta}{1 + \cos\theta} = \frac{\frac{4}{5}}{1 + \frac{3}{5}} = \frac{\frac{4}{5}}{\frac{8}{5}} = \frac{1}{2}$$

Comprobación: $\sqrt{\dfrac{1 - 3/5}{1 + 3/5}} = \sqrt{\dfrac{2/5}{8/5}} = \sqrt{\dfrac{1}{4}} = \dfrac{1}{2}$.

**Respuesta: $\dfrac{1}{2}$ (D).**
@fast
$\cos\theta = \dfrac{3}{5}$ es $\theta = 53^\circ$ y la mitad es $\dfrac{53^\circ}{2}$, cuya tangente es $\dfrac{1}{2}$ (triángulo $1\text{-}2\text{-}\sqrt{5}$).

@ejercicio
id: tr-compuestos-e05
nivel: 2
@q
Calcula
$$E = \operatorname{sen} 70^\circ\cos 10^\circ - \cos 70^\circ\operatorname{sen} 10^\circ + \cos 55^\circ\cos 35^\circ - \operatorname{sen} 55^\circ\operatorname{sen} 35^\circ$$
@opts
A) $\dfrac{\sqrt{3}}{2}$
B) $\dfrac{1}{2}$
C) $1$
D) $\sqrt{3}$
E) $\dfrac{\sqrt{3} + 1}{2}$
@ans A
@idea
Cada par de términos es el desarrollo de una **suma o diferencia de ángulos** leído al revés: $\operatorname{sen} A\cos B - \cos A\operatorname{sen} B = \operatorname{sen}(A - B)$ y $\cos A\cos B - \operatorname{sen} A\operatorname{sen} B = \cos(A + B)$.
@trad
Primer grupo, con $A = 70^\circ$ y $B = 10^\circ$:

$$\operatorname{sen} 70^\circ\cos 10^\circ - \cos 70^\circ\operatorname{sen} 10^\circ = \operatorname{sen}(70^\circ - 10^\circ) = \operatorname{sen} 60^\circ = \frac{\sqrt{3}}{2}$$

Segundo grupo, con $A = 55^\circ$ y $B = 35^\circ$:

$$\cos 55^\circ\cos 35^\circ - \operatorname{sen} 55^\circ\operatorname{sen} 35^\circ = \cos(55^\circ + 35^\circ) = \cos 90^\circ = 0$$

$$E = \frac{\sqrt{3}}{2} + 0 = \frac{\sqrt{3}}{2}$$

**Respuesta: $\dfrac{\sqrt{3}}{2}$ (A).**
@fast
Reconoce el patrón: «seno-coseno menos coseno-seno» es $\operatorname{sen}(\text{diferencia})$; «coseno-coseno menos seno-seno» es $\cos(\text{suma})$. No hace falta abrir ningún valor.

@ejercicio
id: tr-compuestos-e06
nivel: 2
@q
Reduce
$$E = \frac{\operatorname{sen} 7x + \operatorname{sen} 3x}{\cos 7x + \cos 3x}$$
@opts
A) $\tan 10x$
B) $\cot 5x$
C) $\tan 4x$
D) $\operatorname{sen} 5x$
E) $\tan 5x$
@ans E
@idea
Hay **sumas de senos y de cosenos** del mismo par de ángulos: se transforman ambas a producto (tarjeta *Transformaciones trigonométricas*) y se cancelan los factores comunes.
@trad
Promedio: $\dfrac{7x + 3x}{2} = 5x$. Semidiferencia: $\dfrac{7x - 3x}{2} = 2x$.

$$\operatorname{sen} 7x + \operatorname{sen} 3x = 2\operatorname{sen} 5x\cos 2x \qquad \cos 7x + \cos 3x = 2\cos 5x\cos 2x$$

$$E = \frac{2\operatorname{sen} 5x\cos 2x}{2\cos 5x\cos 2x} = \frac{\operatorname{sen} 5x}{\cos 5x} = \tan 5x$$

**Respuesta: $\tan 5x$ (E).**
@fast
En «seno más seno sobre coseno más coseno», el resultado es siempre la **tangente del promedio** de los ángulos: $\tan\dfrac{7x + 3x}{2} = \tan 5x$.

@ejercicio
id: tr-compuestos-e07
nivel: 3
@q
Si $\cot x - \tan x = 6$, calcula $\tan 2x$.
@opts
A) $\dfrac{1}{6}$
B) $3$
C) $\dfrac{1}{3}$
D) $6$
E) $\dfrac{1}{12}$
@ans C
@idea
La expresión $\cot x - \tan x$ es una identidad del **ángulo doble**: $\cot x - \tan x = 2\cot 2x$. Así la condición da directamente $\cot 2x$.
@trad
Pasa a seno y coseno:

$$\cot x - \tan x = \frac{\cos x}{\operatorname{sen} x} - \frac{\operatorname{sen} x}{\cos x} = \frac{\cos^2x - \operatorname{sen}^2x}{\operatorname{sen} x\cos x} = \frac{\cos 2x}{\frac{1}{2}\operatorname{sen} 2x} = 2\cot 2x$$

Entonces $2\cot 2x = 6$, es decir, $\cot 2x = 3$ y

$$\tan 2x = \frac{1}{3}$$

**Respuesta: $\dfrac{1}{3}$ (C).** Las alternativas B y D son $\cot 2x$ y la condición, que no se pedían.
@fast
Usa la identidad memorizada $\cot x - \tan x = 2\cot 2x$: $\cot 2x = \dfrac{6}{2} = 3$ y la tangente es la inversa, $\dfrac{1}{3}$.

@ejercicio
id: tr-compuestos-e08
nivel: 3
@q
Calcula $E = 16\cos 20^\circ\cos 40^\circ\cos 80^\circ$.
@opts
A) $\dfrac{1}{2}$
B) $2$
C) $4$
D) $1$
E) $8$
@ans B
@idea
Es un **producto de cosenos** con ángulos que se duplican ($20^\circ, 40^\circ, 80^\circ$): conviene multiplicar y dividir por $\operatorname{sen} 20^\circ$ para aplicar $\operatorname{sen} 2x = 2\operatorname{sen} x\cos x$ varias veces seguidas.
@trad
Multiplica y divide por $\operatorname{sen} 20^\circ$:

$$E = \frac{16\operatorname{sen} 20^\circ\cos 20^\circ\cos 40^\circ\cos 80^\circ}{\operatorname{sen} 20^\circ}$$

Aplica el ángulo doble paso a paso:

$$2\operatorname{sen} 20^\circ\cos 20^\circ = \operatorname{sen} 40^\circ \quad\Rightarrow\quad 16\operatorname{sen} 20^\circ\cos 20^\circ\cos 40^\circ\cos 80^\circ = 8\operatorname{sen} 40^\circ\cos 40^\circ\cos 80^\circ$$

$$8\operatorname{sen} 40^\circ\cos 40^\circ = 4\operatorname{sen} 80^\circ \quad\Rightarrow\quad 4\operatorname{sen} 80^\circ\cos 80^\circ = 2\operatorname{sen} 160^\circ$$

Como $\operatorname{sen} 160^\circ = \operatorname{sen}(180^\circ - 20^\circ) = \operatorname{sen} 20^\circ$:

$$E = \frac{2\operatorname{sen} 160^\circ}{\operatorname{sen} 20^\circ} = \frac{2\operatorname{sen} 20^\circ}{\operatorname{sen} 20^\circ} = 2$$

**Respuesta: $2$ (B).**
@fast
Es el truco de los **cosenos que se duplican**: $\cos x\cos 2x\cos 4x = \dfrac{\operatorname{sen} 8x}{8\operatorname{sen} x}$. Con $x = 20^\circ$: $\operatorname{sen} 160^\circ = \operatorname{sen} 20^\circ$, así que el producto vale $\dfrac{1}{8}$ y $16 \cdot \dfrac{1}{8} = 2$. Comprueba con calculadora: $0{,}9397 \cdot 0{,}7660 \cdot 0{,}1736 \cdot 16 \approx 2$.
