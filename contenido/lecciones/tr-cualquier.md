@leccion tr-cualquier
titulo: Ángulos de cualquier magnitud y reducción al primer cuadrante
resumen: Aprenderás a calcular razones trigonométricas de ángulos mayores de 90° (o negativos) con el signo correcto, y a reducirlos al primer cuadrante, que es lo que la UNCP evalúa cuando pide valores como sen 150° o tan 225°.
prerrequisitos: tr-agudos

@examen
En la UNCP este tema aparece en uno o dos ejercicios por examen. Los modelos más repetidos:

- **Reducción al primer cuadrante.** Piden el valor de una expresión como $\operatorname{sen} 150^\circ + \sec 300^\circ$ o decidir si varias igualdades son verdaderas o falsas.
- **Ángulos cuadrantales.** Evaluar expresiones con $\operatorname{sen} 90^\circ$, $\cos 180^\circ$, $\operatorname{sen} 270^\circ$, etc.
- **Punto del lado final.** Te dan $P(x;\,y)$ o una razón más el cuadrante, y piden otra razón o una expresión.
- **Ecuación en una razón con cuadrante.** Por ejemplo $\tan^2\theta - 2\tan\theta - 3 = 0$ con $\theta$ en el tercer cuadrante: hay dos soluciones y el cuadrante descarta una.
- **Circunferencia trigonométrica.** Área de un triángulo o región que usa los puntos $(\cos\theta;\ \operatorname{sen}\theta)$.

La regla de oro: **ángulo de referencia + signo del cuadrante**.

@teoria Ángulos en posición normal
Un ángulo está en **posición normal** (o estándar) cuando su vértice está en el origen del plano cartesiano y su **lado inicial** coincide con el semieje $x$ positivo. El **lado final** es el otro lado después del giro. El cuadrante del ángulo es el cuadrante donde cae el lado final.

@fig {"t":"geo","pts":{"O":[0,0],"_X":[4,0],"P":[-3,4]},"axes":{"x":[-5,5],"y":[-2,6],"grid":true,"step":1},"seg":[["O","P","accent"]],"ang":[{"v":"O","a":"_X","b":"P","t":"θ"}],"dots":["P"],"lab":{"P":"P(−3; 4)"},"w":320,"cap":"θ en posición normal: su lado final pasa por P(−3; 4), en el segundo cuadrante"}

> **Ejemplo:** un ángulo de $200^\circ$ en posición normal termina en el tercer cuadrante (entre $180^\circ$ y $270^\circ$). Uno de $-50^\circ$ gira en sentido horario y termina en el cuarto.

| Cuadrante | I | II | III | IV |
|---|---|---|---|---|
| Ángulo $\theta$ | $0^\circ < \theta < 90^\circ$ | $90^\circ < \theta < 180^\circ$ | $180^\circ < \theta < 270^\circ$ | $270^\circ < \theta < 360^\circ$ |

@teoria Razones de un ángulo de cualquier magnitud
Si $P(x;\,y)$ es un punto del lado final y $r = \sqrt{x^2 + y^2}$ es su distancia al origen (siempre positiva), las razones son:

$$\operatorname{sen}\theta = \frac{y}{r} \quad \cos\theta = \frac{x}{r} \quad \tan\theta = \frac{y}{x} \quad \cot\theta = \frac{x}{y} \quad \sec\theta = \frac{r}{x} \quad \csc\theta = \frac{r}{y}$$

Son las mismas razones del ángulo agudo, pero ahora $x$ e $y$ **pueden ser negativos**; $r$ nunca lo es.

> **Ejemplo:** para $P(-3;\,4)$ de la figura anterior, $r = \sqrt{9 + 16} = 5$. Entonces $\operatorname{sen}\theta = \dfrac{4}{5}$, $\cos\theta = -\dfrac{3}{5}$ y $\tan\theta = -\dfrac{4}{3}$.

> **Truco:** dibuja siempre el punto y el triángulo rectángulo que forma con el eje $x$. Las medidas de sus lados son $|x|$, $|y|$ y $r$; el **signo** lo da el cuadrante.

@teoria Signos de las razones por cuadrante
Como $r > 0$, el signo de cada razón depende solo de los signos de $x$ e $y$:

@fig {"t":"geo","pts":{"O":[0,0]},"axes":{"x":[-3,3],"y":[-3,3],"grid":false,"step":1},"txt":[{"at":[1.5,1.8],"t":"I: todas (+)"},{"at":[-1.6,1.8],"t":"II: sen, csc (+)"},{"at":[-1.6,-1.8],"t":"III: tan, cot (+)"},{"at":[1.6,-1.8],"t":"IV: cos, sec (+)"}],"w":340,"cap":"En cada cuadrante, solo las razones indicadas son positivas; las demás son negativas"}

| Cuadrante | $\operatorname{sen},\ \csc$ | $\cos,\ \sec$ | $\tan,\ \cot$ |
|---|---|---|---|
| I | $+$ | $+$ | $+$ |
| II | $+$ | $-$ | $-$ |
| III | $-$ | $-$ | $+$ |
| IV | $-$ | $+$ | $-$ |

> **Truco:** el orden **«Todas – Seno – Tangente – Coseno»** recorre los cuadrantes I, II, III, IV en sentido antihorario. La razón nombrada (y su inversa) es la positiva en ese cuadrante.

> **Ejemplo:** si $\operatorname{sen}\theta < 0$ y $\cos\theta > 0$, el ángulo está en el cuadrante IV (seno negativo ocurre en III y IV; coseno positivo, en I y IV; ambos, solo en IV).

@teoria Ángulos cuadrantales
Son los que tienen su lado final **sobre un eje**: $0^\circ,\ 90^\circ,\ 180^\circ,\ 270^\circ,\ 360^\circ$. Sus puntos son $(1;0)$, $(0;1)$, $(-1;0)$ y $(0;-1)$ (con $r=1$).

@fig {"t":"geo","pts":{"O":[0,0],"A":[1,0],"B":[0,1],"C":[-1,0],"D":[0,-1]},"axes":{"x":[-1.6,1.6],"y":[-1.6,1.6],"step":1},"circ":[{"c":"O","r":1}],"dots":["A","B","C","D"],"lab":{"A":"0° y 360°","B":"90°","C":"180°","D":"270°"},"w":300,"cap":"Los ángulos cuadrantales sobre la circunferencia de radio 1"}

| $\theta$ | $0^\circ$ | $90^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
|---|---|---|---|---|---|
| $\operatorname{sen}\theta$ | $0$ | $1$ | $0$ | $-1$ | $0$ |
| $\cos\theta$ | $1$ | $0$ | $-1$ | $0$ | $1$ |
| $\tan\theta$ | $0$ | no existe | $0$ | no existe | $0$ |
| $\cot\theta$ | no existe | $0$ | no existe | $0$ | no existe |
| $\sec\theta$ | $1$ | no existe | $-1$ | no existe | $1$ |
| $\csc\theta$ | no existe | $1$ | no existe | $-1$ | no existe |

No se memoriza: se lee del punto. En $90^\circ$ el punto es $(0;1)$, así que $\operatorname{sen} = y = 1$ y $\cos = x = 0$. La tangente $\dfrac{y}{x} = \dfrac{1}{0}$ **no existe**.

> **Ejemplo:** $E = 3\operatorname{sen} 90^\circ + 2\cos 180^\circ = 3(1) + 2(-1) = 1$.

@teoria Ángulos coterminales y ángulos mayores de una vuelta
Dos ángulos son **coterminales** si tienen el mismo lado inicial y el mismo lado final. Se diferencian en un número entero de vueltas:

$$\alpha - \beta = 360^\circ \cdot k \qquad (k \text{ entero})$$

**Los ángulos coterminales tienen las mismas razones trigonométricas.** Por eso, un ángulo grande se reduce **restando vueltas completas** (de $360^\circ$) hasta caer entre $0^\circ$ y $360^\circ$.

> **Ejemplo:** $1\,500^\circ = 4 \cdot 360^\circ + 60^\circ$, así que $\operatorname{sen} 1\,500^\circ = \operatorname{sen} 60^\circ = \dfrac{\sqrt{3}}{2}$. Y $-50^\circ$ es coterminal con $-50^\circ + 360^\circ = 310^\circ$.

Para ángulos **negativos** se cumple además:

$$\operatorname{sen}(-\theta) = -\operatorname{sen}\theta \qquad \cos(-\theta) = \cos\theta \qquad \tan(-\theta) = -\tan\theta$$

> **Ojo:** para saber cuántas vueltas quitar, divide entre 360 y quédate con el **resto**. Por ejemplo, $1\,110 \div 360$ da cociente 3 y resto $30$, entonces $\cos 1\,110^\circ = \cos 30^\circ$.

@teoria La circunferencia trigonométrica
Es la circunferencia de **radio 1** con centro en el origen. Si el ángulo $\theta$ está en posición normal, el punto donde su lado final corta la circunferencia es $P(\cos\theta;\ \operatorname{sen}\theta)$, porque con $r = 1$ resulta $x = \cos\theta$ e $y = \operatorname{sen}\theta$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[1,0],"P":[0.643,0.766],"H":[0.643,0]},"axes":{"x":[-1.5,1.5],"y":[-1.5,1.5],"step":1},"circ":[{"c":"O","r":1}],"seg":[["O","P","accent"],["P","H","dash"]],"ang":[{"v":"O","a":"A","b":"P","t":"θ"}],"len":[["O","H","cos θ"],["H","P","sen θ"]],"dots":["P"],"lab":{"P":"P(cos θ; sen θ)"},"w":340,"cap":"En la circunferencia trigonométrica, la abscisa es el coseno y la ordenada es el seno"}

De aquí salen dos hechos que el examen usa constantemente:

- $-1 \le \operatorname{sen}\theta \le 1$ y $-1 \le \cos\theta \le 1$ (el punto nunca sale de la circunferencia de radio 1).
- Con los puntos $O$, $A(1;0)$ y $P(\cos\theta;\operatorname{sen}\theta)$ se calculan **áreas**: el triángulo $OAP$ tiene base $1$ y altura $|\operatorname{sen}\theta|$, es decir, área $\dfrac{1}{2}|\operatorname{sen}\theta|$.

> **Ejemplo:** para $\theta = 30^\circ$, el área del triángulo $OAP$ es $\dfrac{1}{2}\cdot\operatorname{sen} 30^\circ = \dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{4}$.

@teoria Reducción al primer cuadrante
Reducir es expresar la razón de un ángulo de cualquier cuadrante mediante la de un **ángulo agudo** $\theta$ (el ángulo de referencia). Hay dos casos:

**Caso 1: $180^\circ \pm \theta$ y $360^\circ - \theta$.** La razón **no cambia de nombre**:

$$R(180^\circ \pm \theta) = \pm R(\theta) \qquad R(360^\circ - \theta) = \pm R(\theta)$$

**Caso 2: $90^\circ \pm \theta$ y $270^\circ \pm \theta$.** La razón **cambia a su co-razón** (seno $\leftrightarrow$ coseno, tangente $\leftrightarrow$ cotangente, secante $\leftrightarrow$ cosecante).

En ambos casos el **signo** es el que la razón original tiene en el cuadrante del ángulo (supón $\theta$ agudo). Así se evita memorizar fórmulas.

@fig {"t":"geo","pts":{"O":[0,0],"N":[-1,0],"P":[-0.866,0.5],"H":[-0.866,0]},"axes":{"x":[-1.5,1.5],"y":[-1.5,1.5],"step":1},"circ":[{"c":"O","r":1,"dash":true}],"seg":[["O","P","accent"],["P","H","dash"]],"ang":[{"v":"O","a":"P","b":"N","t":"30°"}],"dots":["P"],"lab":{"P":"150°"},"w":320,"cap":"150° = 180° − 30°: ángulo de referencia 30° y cuadrante II"}

> **Ejemplo:** $\operatorname{sen} 150^\circ$. El ángulo $150^\circ = 180^\circ - 30^\circ$ está en el cuadrante II, donde el seno es positivo. Entonces $\operatorname{sen} 150^\circ = +\operatorname{sen} 30^\circ = \dfrac{1}{2}$.

> **Ejemplo:** $\cos 300^\circ$. Como $300^\circ = 360^\circ - 60^\circ$ está en el cuadrante IV, donde el coseno es positivo: $\cos 300^\circ = +\cos 60^\circ = \dfrac{1}{2}$.

| Ángulo | Referencia | Cuadrante | Resultado |
|---|---|---|---|
| $\tan 135^\circ$ | $180^\circ - 45^\circ$ | II ($\tan -$) | $-\tan 45^\circ = -1$ |
| $\cos 240^\circ$ | $180^\circ + 60^\circ$ | III ($\cos -$) | $-\cos 60^\circ = -\dfrac{1}{2}$ |
| $\operatorname{sen} 210^\circ$ | $180^\circ + 30^\circ$ | III ($\operatorname{sen} -$) | $-\operatorname{sen} 30^\circ = -\dfrac{1}{2}$ |

> **Ojo:** primero reduce los ángulos mayores de $360^\circ$ (coterminales) y recién después usa estas reglas.

@formulas
- Razones: $\operatorname{sen}\theta = \dfrac{y}{r}$, $\ \cos\theta = \dfrac{x}{r}$, $\ \tan\theta = \dfrac{y}{x}$, con $r = \sqrt{x^2 + y^2} > 0$
- Signos: I todas $(+)$; II seno y cosecante; III tangente y cotangente; IV coseno y secante
- Cuadrantales: $\operatorname{sen} 0^\circ = 0,\ \operatorname{sen} 90^\circ = 1,\ \operatorname{sen} 180^\circ = 0,\ \operatorname{sen} 270^\circ = -1$; $\ \cos 0^\circ = 1,\ \cos 90^\circ = 0,\ \cos 180^\circ = -1,\ \cos 270^\circ = 0$
- Coterminales: $\alpha - \beta = 360^\circ k$, mismas razones. Negativos: $\operatorname{sen}(-\theta) = -\operatorname{sen}\theta$, $\ \cos(-\theta) = \cos\theta$
- Circunferencia trigonométrica: $P(\cos\theta;\ \operatorname{sen}\theta)$, $\ |\operatorname{sen}\theta| \le 1$, $\ |\cos\theta| \le 1$
- Reducción: $180^\circ \pm \theta$ y $360^\circ - \theta$ conservan el nombre; $90^\circ \pm \theta$ y $270^\circ \pm \theta$ lo cambian. El signo lo da el cuadrante.

@errores
- Dar signo negativo a $r$ o olvidar que $r = \sqrt{x^2 + y^2}$ siempre es positivo.
- Aceptar $\operatorname{sen}\theta = \dfrac{x}{r}$: el seno es $y/r$ y el coseno $x/r$.
- Olvidar el signo del cuadrante: $\cos 240^\circ$ **no** es $+\dfrac{1}{2}$.
- Escribir $\tan 90^\circ = 1$ o $\tan 90^\circ = 0$: la tangente de $90^\circ$ **no existe**.
- Confundir $\operatorname{sen} 270^\circ = -1$ con $\operatorname{sen} 270^\circ = +1$ (el punto es $(0;-1)$).
- Al reducir ángulos mayores de $360^\circ$, restar mal las vueltas (hacer la división y usar el **resto**).
- Resolver una ecuación en una razón y quedarse con las dos soluciones sin revisar qué cuadrante pide el enunciado.

@ejemplo De la teoría al ejercicio: punto en el lado final
@q
El lado final de un ángulo $\theta$ en posición normal pasa por el punto $P(-5;\,-12)$. Calcula $\operatorname{sen}\theta$, $\cos\theta$ y $\tan\theta$.
@idea
Se aplica **Razones de un ángulo de cualquier magnitud**: el dato es un punto del lado final, así que se halla $r$ y se leen las razones como $y/r$, $x/r$, $y/x$. El punto está en el cuadrante III (ambas coordenadas negativas).
@trad
Calcula $r = \sqrt{(-5)^2 + (-12)^2} = \sqrt{169} = 13$.

$$\operatorname{sen}\theta = \frac{y}{r} = -\frac{12}{13} \qquad \cos\theta = \frac{x}{r} = -\frac{5}{13} \qquad \tan\theta = \frac{y}{x} = \frac{-12}{-5} = \frac{12}{5}$$

Comprobación con los signos: en el cuadrante III solo la tangente es positiva. ✓.

**Respuesta: $\operatorname{sen}\theta = -\dfrac{12}{13}$, $\cos\theta = -\dfrac{5}{13}$, $\tan\theta = \dfrac{12}{5}$.**
@fast
Reconoce la terna $5\text{-}12\text{-}13$ para no calcular la raíz. Escribe las razones del triángulo con **valores absolutos** ($\frac{12}{13}$, $\frac{5}{13}$, $\frac{12}{5}$) y pon después el signo del cuadrante III: seno $-$, coseno $-$, tangente $+$.

@ejemplo De la teoría al ejercicio: reducción al primer cuadrante
@q
Calcula $E = \operatorname{sen} 150^\circ + \cos 240^\circ + \tan 315^\circ$.
@idea
Son ángulos de cuadrantes II, III y IV: se usa la tarjeta **Reducción al primer cuadrante**. Los tres tienen la forma $180^\circ \pm \theta$ o $360^\circ - \theta$, así que **no cambian de nombre**; solo se cuida el signo.
@trad
$\operatorname{sen} 150^\circ = \operatorname{sen}(180^\circ - 30^\circ)$. Cuadrante II, seno $(+)$: $\ +\operatorname{sen} 30^\circ = \dfrac{1}{2}$.

$\cos 240^\circ = \cos(180^\circ + 60^\circ)$. Cuadrante III, coseno $(-)$: $\ -\cos 60^\circ = -\dfrac{1}{2}$.

$\tan 315^\circ = \tan(360^\circ - 45^\circ)$. Cuadrante IV, tangente $(-)$: $\ -\tan 45^\circ = -1$.

$$E = \frac{1}{2} - \frac{1}{2} - 1 = -1$$

**Respuesta: $-1$.**
@fast
Para el ángulo de referencia, mide la distancia al eje horizontal más cercano: $150^\circ \to 30^\circ$, $240^\circ \to 60^\circ$, $315^\circ \to 45^\circ$. Luego solo agrega el signo del cuadrante. Las dos primeras razones se cancelan ($\frac{1}{2} - \frac{1}{2}$) y queda $-1$.

@ejemplo De la teoría al ejercicio: ángulo grande
@q
Calcula $\operatorname{sen} 1\,020^\circ$.
@idea
El ángulo supera una vuelta: se aplica **Ángulos coterminales** para reducirlo y luego **Reducción al primer cuadrante**.
@trad
Divide $1\,020 \div 360$: cociente $2$ y resto $300$, porque $1\,020 = 2(360) + 300$. Entonces $1\,020^\circ$ es coterminal con $300^\circ$:

$$\operatorname{sen} 1\,020^\circ = \operatorname{sen} 300^\circ$$

$300^\circ = 360^\circ - 60^\circ$ está en el cuadrante IV, donde el seno es negativo:

$$\operatorname{sen} 300^\circ = -\operatorname{sen} 60^\circ = -\frac{\sqrt{3}}{2}$$

**Respuesta: $-\dfrac{\sqrt{3}}{2}$.**
@fast
Resta $720^\circ$ (dos vueltas) de $1\,020^\circ$ y obtienes $300^\circ$. Ángulo de referencia: $360^\circ - 300^\circ = 60^\circ$. Signo del seno en el cuadrante IV: negativo.

@ejercicio
id: tr-cualquier-e01
nivel: 1
diag: si
@q
El lado final de un ángulo $\theta$ en posición normal pasa por el punto $P(-3;\,4)$. Calcula $E = \operatorname{sen}\theta + \cos\theta$.
@opts
A) $\dfrac{1}{5}$
B) $-\dfrac{1}{5}$
C) $\dfrac{7}{5}$
D) $-\dfrac{7}{5}$
E) $1$
@ans A
@idea
Se aplica **Razones de un ángulo de cualquier magnitud**: dado el punto del lado final, $\operatorname{sen}\theta = y/r$ y $\cos\theta = x/r$. Cuidado con el signo de $x$.
@trad
Calcula $r = \sqrt{(-3)^2 + 4^2} = \sqrt{25} = 5$.

$$\operatorname{sen}\theta = \frac{y}{r} = \frac{4}{5} \qquad \cos\theta = \frac{x}{r} = -\frac{3}{5}$$

$$E = \frac{4}{5} - \frac{3}{5} = \frac{1}{5}$$

**Respuesta: $\dfrac{1}{5}$ (A).** Si olvidas el signo de $x$ sale $\dfrac{7}{5}$ (C), la trampa.
@fast
Terna $3\text{-}4\text{-}5$ con el punto en el cuadrante II: seno $(+)\ \dfrac{4}{5}$, coseno $(-)\ \dfrac{3}{5}$. La suma es $\dfrac{4 - 3}{5}$.

@ejercicio
id: tr-cualquier-e02
nivel: 1
@q
Calcula $E = \cos 240^\circ + \tan 225^\circ$.
@opts
A) $-\dfrac{3}{2}$
B) $-\dfrac{1}{2}$
C) $\dfrac{3}{2}$
D) $\dfrac{1}{2}$
E) $1$
@ans D
@idea
Son ángulos del cuadrante III: se usa **Reducción al primer cuadrante** con la forma $180^\circ + \theta$ (no cambia el nombre de la razón) y se cuida el signo.
@trad
$\cos 240^\circ = \cos(180^\circ + 60^\circ)$. En el cuadrante III el coseno es negativo: $\ -\cos 60^\circ = -\dfrac{1}{2}$.

$\tan 225^\circ = \tan(180^\circ + 45^\circ)$. En el cuadrante III la tangente es positiva: $\ +\tan 45^\circ = 1$.

$$E = -\frac{1}{2} + 1 = \frac{1}{2}$$

**Respuesta: $\dfrac{1}{2}$ (D).** La alternativa A sale de poner tangente negativa.
@fast
Referencias: $240^\circ \to 60^\circ$ y $225^\circ \to 45^\circ$. En el cuadrante III solo la tangente es $(+)$, así que $-\frac{1}{2} + 1$.

@ejercicio
id: tr-cualquier-e03
nivel: 2
diag: si
@q
Si $\tan\theta = \dfrac{12}{5}$ y $\theta$ pertenece al tercer cuadrante, calcula $E = 13\operatorname{sen}\theta - 26\cos\theta$.
@opts
A) $-22$
B) $-2$
C) $2$
D) $22$
E) $0$
@ans B
@idea
Se da una razón y el **cuadrante**: se construye el triángulo con la tangente y se asignan los signos del cuadrante III, donde seno y coseno son negativos.
@trad
$\tan\theta = \dfrac{12}{5} = \dfrac{y}{x}$. En el cuadrante III, $x$ e $y$ son negativos: $y = -12$, $x = -5$ y $r = \sqrt{144 + 25} = 13$.

$$\operatorname{sen}\theta = -\frac{12}{13} \qquad \cos\theta = -\frac{5}{13}$$

$$E = 13\left(-\frac{12}{13}\right) - 26\left(-\frac{5}{13}\right) = -12 + 10 = -2$$

**Respuesta: $-2$ (B).** Si tomaras ambas razones positivas saldría $2$ (C); con signos mezclados, $\pm 22$.
@fast
Terna $5\text{-}12\text{-}13$: seno $-\frac{12}{13}$, coseno $-\frac{5}{13}$. El factor $13$ cancela el denominador: $-12$; y $26\cos\theta = 2 \cdot 13 \cos\theta = -10$. Entonces $-12 - (-10) = -2$.

@ejercicio
id: tr-cualquier-e04
nivel: 2
@q
Calcula el valor de
$$E = \frac{5\operatorname{sen} 90^\circ + 3\cos 180^\circ - 2\operatorname{sen} 270^\circ}{\cos 360^\circ + 4\cos 270^\circ}$$
@opts
A) $0$
B) $2$
C) $6$
D) $10$
E) $4$
@ans E
@idea
Solo hay **ángulos cuadrantales**: se lee cada valor de la tabla (o del punto sobre la circunferencia). Ojo con $\operatorname{sen} 270^\circ = -1$.
@trad
Valores: $\operatorname{sen} 90^\circ = 1$, $\cos 180^\circ = -1$, $\operatorname{sen} 270^\circ = -1$, $\cos 360^\circ = 1$, $\cos 270^\circ = 0$.

Numerador: $5(1) + 3(-1) - 2(-1) = 5 - 3 + 2 = 4$.

Denominador: $1 + 4(0) = 1$.

$$E = \frac{4}{1} = 4$$

**Respuesta: $4$ (E).** Con $\operatorname{sen} 270^\circ = +1$ el numerador sería $0$ (A); con $\cos 180^\circ = +1$ saldría $10$ (D).
@fast
Memoriza los puntos: $90^\circ \to (0;1)$, $180^\circ \to (-1;0)$, $270^\circ \to (0;-1)$, $360^\circ \to (1;0)$. El seno es la ordenada y el coseno es la abscisa.

@ejercicio
id: tr-cualquier-e05
nivel: 2
@q
Si $A + B + C = 180^\circ$, simplifica
$$E = \frac{\operatorname{sen}(A+B)}{\operatorname{sen} C} + \frac{\cos(B+C)}{\cos A} + \frac{\tan(A+C)}{\tan B}$$
@opts
A) $3$
B) $1$
C) $-1$
D) $-3$
E) $0$
@ans C
@idea
La suma $A + B + C = 180^\circ$ permite escribir cada suma de dos ángulos como $180^\circ$ menos el tercero. Se usa el caso $180^\circ - \theta$ de **Reducción al primer cuadrante**.
@trad
De $A + B + C = 180^\circ$ se tiene $A + B = 180^\circ - C$, $\ B + C = 180^\circ - A$, $\ A + C = 180^\circ - B$.

- $\operatorname{sen}(180^\circ - C) = +\operatorname{sen} C$ (seno positivo en el cuadrante II).
- $\cos(180^\circ - A) = -\cos A$ (coseno negativo en el cuadrante II).
- $\tan(180^\circ - B) = -\tan B$.

$$E = \frac{\operatorname{sen} C}{\operatorname{sen} C} + \frac{-\cos A}{\cos A} + \frac{-\tan B}{\tan B} = 1 - 1 - 1 = -1$$

**Respuesta: $-1$ (C).**
@fast
En un triángulo, el seno de la suma de dos ángulos es el seno del tercero ($+$); coseno y tangente de la suma son el opuesto del tercero ($-$). Entonces $1 - 1 - 1 = -1$.

@ejercicio
id: tr-cualquier-e06
nivel: 2
@q
Calcula $E = \operatorname{sen} 1\,500^\circ + \cos 1\,110^\circ - \tan 1\,305^\circ$.
@opts
A) $\sqrt{3} + 1$
B) $\sqrt{3} - 1$
C) $\sqrt{3}$
D) $1 - \sqrt{3}$
E) $2\sqrt{3} - 1$
@ans B
@idea
Los ángulos superan una vuelta: se aplica **Ángulos coterminales** (restar múltiplos de $360^\circ$) y luego **Reducción al primer cuadrante**.
@trad
Reduce cada ángulo:

- $1\,500^\circ = 4(360^\circ) + 60^\circ$, luego $\operatorname{sen} 1\,500^\circ = \operatorname{sen} 60^\circ = \dfrac{\sqrt{3}}{2}$.
- $1\,110^\circ = 3(360^\circ) + 30^\circ$, luego $\cos 1\,110^\circ = \cos 30^\circ = \dfrac{\sqrt{3}}{2}$.
- $1\,305^\circ = 3(360^\circ) + 225^\circ$, luego $\tan 1\,305^\circ = \tan 225^\circ = \tan(180^\circ + 45^\circ) = +1$.

$$E = \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} - 1 = \sqrt{3} - 1$$

**Respuesta: $\sqrt{3} - 1$ (B).** Si tomas $\tan 225^\circ = -1$ sale $\sqrt{3} + 1$ (A).
@fast
Los restos al dividir entre $360$ son $60$, $30$ y $225$. La tangente es positiva en el cuadrante III y vale $\tan 45^\circ = 1$. Entonces $\sqrt{3}/2 + \sqrt{3}/2 - 1$.

@ejercicio
id: tr-cualquier-e07
nivel: 3
@q
En la circunferencia trigonométrica de centro $O$, el punto $A$ es $(1;\,0)$ y $P$ es el punto del lado final de un ángulo de $150^\circ$ en posición normal. ¿Cuál es el área del triángulo $OAP$?

@fig {"t":"geo","pts":{"O":[0,0],"A":[1,0],"P":[-0.866,0.5]},"axes":{"x":[-1.5,1.5],"y":[-1.5,1.5],"step":1},"circ":[{"c":"O","r":1}],"seg":[["O","A"],["O","P"],["A","P"]],"shade":[["O","A","P"]],"ang":[{"v":"O","a":"A","b":"P","t":"150°"}],"dots":["P","A"],"w":320}
@opts
A) $\dfrac{1}{4}$
B) $\dfrac{\sqrt{3}}{4}$
C) $\dfrac{1}{2}$
D) $\dfrac{\sqrt{3}}{2}$
E) $\dfrac{1}{8}$
@ans A
@idea
Se aplica **La circunferencia trigonométrica**: $OA$ es un radio (mide 1) y la altura del triángulo desde $P$ es su ordenada $|\operatorname{sen} 150^\circ|$.
@trad
$P = (\cos 150^\circ;\ \operatorname{sen} 150^\circ)$. Con $150^\circ = 180^\circ - 30^\circ$ en el cuadrante II:

$$\operatorname{sen} 150^\circ = +\operatorname{sen} 30^\circ = \frac{1}{2}$$

La base $OA = 1$ está sobre el eje $x$ y la altura es la ordenada de $P$, $\dfrac{1}{2}$:

$$\text{Área} = \frac{1}{2} \cdot 1 \cdot \frac{1}{2} = \frac{1}{4}$$

**Respuesta: $\dfrac{1}{4}$ (A).** Las alternativas con $\sqrt{3}$ usan el coseno ($\frac{\sqrt{3}}{2}$) como altura.
@fast
Área de $OAP = \dfrac{1}{2}\,|\operatorname{sen}\theta|$ cuando $OA = OP = 1$ (fórmula del área con dos lados y el ángulo entre ellos). Entonces $\dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{4}$.

@ejercicio
id: tr-cualquier-e08
nivel: 3
@q
Si $\theta$ pertenece al tercer cuadrante y cumple $\tan^2\theta - 2\tan\theta - 3 = 0$, calcula $E = \sqrt{10}\,(\cos\theta - \operatorname{sen}\theta)$.
@opts
A) $-2$
B) $1$
C) $4$
D) $2$
E) $-4$
@ans D
@idea
Es una ecuación cuadrática en $\tan\theta$. Se factoriza, y el dato del **cuadrante III** (tangente positiva) descarta una de las dos soluciones. Luego se arma el triángulo con los signos del cuadrante.
@trad
Factoriza: $\tan^2\theta - 2\tan\theta - 3 = (\tan\theta - 3)(\tan\theta + 1) = 0$, luego $\tan\theta = 3$ o $\tan\theta = -1$.

En el cuadrante III la tangente es positiva, así que $\tan\theta = 3 = \dfrac{-3}{-1}$: $y = -3$, $x = -1$, $r = \sqrt{9 + 1} = \sqrt{10}$.

$$\operatorname{sen}\theta = -\frac{3}{\sqrt{10}} \qquad \cos\theta = -\frac{1}{\sqrt{10}}$$

$$E = \sqrt{10}\left(-\frac{1}{\sqrt{10}} + \frac{3}{\sqrt{10}}\right) = -1 + 3 = 2$$

**Respuesta: $2$ (D).** Si no descartaras $\tan\theta = -1$ o te equivocaras de signos, obtendrías $\pm 4$ o $-2$.
@fast
Con $\tan\theta = 3$ el triángulo es $1\text{-}3\text{-}\sqrt{10}$. El factor $\sqrt{10}$ cancela la hipotenusa: $E = (-1) - (-3) = 2$.
