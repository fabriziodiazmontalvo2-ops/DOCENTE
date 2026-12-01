@leccion tr-ecuaciones
titulo: Funciones y ecuaciones trigonométricas
resumen: Aprenderás las gráficas de seno, coseno y tangente con su periodo y amplitud, a resolver ecuaciones trigonométricas (solución general y en un intervalo) y a usar las leyes de senos y cosenos para resolver triángulos cualesquiera.
prerrequisitos: tr-cualquier, tr-identidades, tr-compuestos

@examen
Es el tema que cierra la trigonometría en la UNCP, y combina varias ideas. Los modelos más frecuentes:

- **Amplitud, periodo y rango** de funciones como $y = a\sen(bx) + c$, o proposiciones verdaderas o falsas sobre la gráfica.
- **Ecuación trigonométrica en un intervalo.** Resolver una ecuación con ángulo doble (por ejemplo $\sen 2x = \cos x$) y pedir el número de soluciones o su suma.
- **Circunferencia trigonométrica.** Área de triángulos o regiones inscritas, o proposiciones sobre monotonía y valores.
- **Triángulos cualesquiera.** Lado o ángulo con la **ley de senos** o la **ley de cosenos** (terrenos, caminos, ríos).

Método para ecuaciones: **llevar todo a una sola razón, factorizar, resolver cada factor y revisar qué soluciones caen en el intervalo pedido**.

@teoria Las funciones seno y coseno
Las funciones $y = \sen x$ e $y = \cos x$ (con $x$ en radianes) tienen estas características:

| | $y = \sen x$ | $y = \cos x$ |
|---|---|---|
| Dominio | todos los reales | todos los reales |
| Rango | $[-1;\ 1]$ | $[-1;\ 1]$ |
| Periodo | $2\pi$ | $2\pi$ |
| Paridad | impar: $\sen(-x) = -\sen x$ | par: $\cos(-x) = \cos x$ |
| Ceros ($y = 0$) | $x = n\pi$ | $x = \dfrac{\pi}{2} + n\pi$ |

El **periodo** es la longitud de un ciclo completo: después de $2\pi$ la gráfica se repite.

@fig {"t":"geo","pts":{"H1":[1.5708,0],"H2":[3.1416,0],"H3":[4.7124,0],"H4":[6.2832,0]},"axes":{"x":[-0.5,7],"y":[-1.5,1.5],"step":10},"fn":[{"f":"sin(x)","dom":[0,6.2832]},{"f":"cos(x)","dom":[0,6.2832],"dash":true}],"dots":["H1","H2","H3","H4"],"lab":{"H1":"π/2","H2":"π","H3":"3π/2","H4":"2π"},"txt":[{"at":[-0.35,1],"t":"1"},{"at":[-0.4,-1],"t":"−1"},{"at":[1.0,0.95],"t":"sen x"},{"at":[0.2,0.78],"t":"cos x"}],"w":420,"cap":"Un ciclo de y = sen x (línea continua) y de y = cos x (discontinua)"}

> **Ejemplo:** el valor máximo de $\sen x$ es $1$ (en $x = \dfrac{\pi}{2}$) y el mínimo es $-1$ (en $x = \dfrac{3\pi}{2}$). Por eso $\sen x = 2$ **no tiene solución**.

> **Recuerda:** la gráfica del coseno es la del seno desplazada $\dfrac{\pi}{2}$ unidades hacia la izquierda: $\cos x = \sen\left(x + \dfrac{\pi}{2}\right)$.

@teoria La función tangente
La función $y = \tan x = \dfrac{\sen x}{\cos x}$ no existe donde $\cos x = 0$, es decir, en $x = \dfrac{\pi}{2} + n\pi$. Allí la gráfica tiene **asíntotas verticales** (rectas que no toca).

| | $y = \tan x$ |
|---|---|
| Dominio | $\mathbb{R}$ menos $\left\{\dfrac{\pi}{2} + n\pi\right\}$ |
| Rango | todos los reales |
| Periodo | $\pi$ |
| Monotonía | creciente en cada rama |

@fig {"t":"geo","pts":{"_V1":[-1.5708,-4],"_V2":[-1.5708,4],"_W1":[1.5708,-4],"_W2":[1.5708,4],"_Z1":[4.7124,-4],"_Z2":[4.7124,4]},"axes":{"x":[-2.2,5.2],"y":[-4,4],"step":1},"fn":[{"f":"tan(x)","dom":[-1.5,1.5]},{"f":"tan(x)","dom":[1.65,4.6]}],"seg":[["_V1","_V2","dash"],["_W1","_W2","dash"],["_Z1","_Z2","dash"]],"txt":[{"at":[1.57,-4.4],"t":"π/2"},{"at":[-1.57,-4.4],"t":"−π/2"},{"at":[4.71,-4.4],"t":"3π/2"}],"w":420,"cap":"y = tan x: periodo π y asíntotas en x = π/2 + nπ"}

> **Ejemplo:** $\tan\dfrac{\pi}{4} = 1$ y $\tan\dfrac{\pi}{2}$ **no existe**. La cotangente es parecida: periodo $\pi$, y no existe en $x = n\pi$.

@teoria Amplitud, periodo y desfase: $y = A\sen(Bx + C) + D$
Con las constantes $A$, $B$, $C$, $D$ se estira, comprime o desplaza la gráfica del seno (o del coseno):

| Constante | Qué cambia | Fórmula |
|---|---|---|
| $A$ | **amplitud** (altura de la onda) | $\lvert A\rvert$ |
| $B$ | **periodo** (longitud del ciclo) | $T = \dfrac{2\pi}{\lvert B\rvert}$ |
| $C$ | **desfase** (corrimiento horizontal) | $-\dfrac{C}{B}$ (a la derecha si es positivo) |
| $D$ | **línea media** (corrimiento vertical) | $y = D$ |

Máximo $= D + \lvert A\rvert$, mínimo $= D - \lvert A\rvert$, y el rango es $[D - \lvert A\rvert;\ D + \lvert A\rvert]$. Para la tangente, el periodo es $\dfrac{\pi}{\lvert B\rvert}$.

@fig {"t":"geo","pts":{"Mx":[0.7854,4],"Mn":[2.3562,-2],"_M1":[0,1],"_M2":[6.2832,1],"_T1":[0,-2.6],"_T2":[3.1416,-2.6]},"axes":{"x":[-0.5,6.8],"y":[-3,5],"step":1},"fn":[{"f":"3*sin(2*x)+1","dom":[0,6.2832]}],"seg":[["_M1","_M2","dash"],["_T1","_T2","bold"]],"dots":["Mx","Mn"],"lab":{"Mx":"Máx 4","Mn":"Mín −2"},"len":[["_T1","_T2","T = π"]],"w":420,"cap":"y = 3 sen 2x + 1: amplitud 3, periodo π, línea media y = 1"}

> **Ejemplo:** en $y = 3\sen 2x + 1$: amplitud $3$; periodo $\dfrac{2\pi}{2} = \pi$; línea media $y = 1$; máximo $1 + 3 = 4$; mínimo $1 - 3 = -2$; rango $[-2;\ 4]$.

> **Ejemplo (desfase):** en $y = \sen\left(2x - \dfrac{\pi}{2}\right)$ el desfase es $-\dfrac{C}{B} = -\dfrac{-\pi/2}{2} = \dfrac{\pi}{4}$ a la derecha.

> **Ojo:** si $A$ es negativo la onda se **refleja** (empieza hacia abajo), pero la amplitud sigue siendo positiva: $\lvert A\rvert$.

@teoria Ecuaciones trigonométricas básicas
Una **ecuación trigonométrica** es una igualdad con razones de una incógnita, que solo se cumple para ciertos ángulos. La más simple es $R(x) = a$.

- La **solución principal** es la menor solución «de referencia»: $\arcsen a \in \left[-\dfrac{\pi}{2};\ \dfrac{\pi}{2}\right]$, $\ \arccos a \in [0;\ \pi]$, $\ \arctan a \in \left(-\dfrac{\pi}{2};\ \dfrac{\pi}{2}\right)$.
- La **solución general** reúne todas las soluciones, usando $n \in \mathbb{Z}$ (número entero cualquiera):

$$\sen x = a \Rightarrow x = n\pi + (-1)^n\alpha \qquad \cos x = a \Rightarrow x = 2n\pi \pm \alpha \qquad \tan x = a \Rightarrow x = n\pi + \alpha$$

donde $\alpha$ es la solución principal.

@fig {"t":"geo","pts":{"S1":[0.5236,0.5],"S2":[2.618,0.5],"_L1":[0,0.5],"_L2":[6.2832,0.5]},"axes":{"x":[-0.5,7],"y":[-1.5,1.5],"step":1},"fn":[{"f":"sin(x)","dom":[0,6.2832]}],"seg":[["_L1","_L2","dash"]],"dots":["S1","S2"],"lab":{"S1":"π/6","S2":"5π/6"},"w":420,"cap":"sen x = 1/2 en [0; 2π]: dos soluciones, π/6 y 5π/6"}

> **Ejemplo:** $\sen x = \dfrac{1}{2}$. La solución principal es $\alpha = \dfrac{\pi}{6}$. En $[0;\ 2\pi]$ hay dos: $\dfrac{\pi}{6}$ y $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$. La solución general es $x = n\pi + (-1)^n\dfrac{\pi}{6}$.

> **Ejemplo:** $\cos x = \dfrac{1}{2}$ tiene en $[0;\ 2\pi]$ las soluciones $\dfrac{\pi}{3}$ y $2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$ (coseno positivo en los cuadrantes I y IV).

> **Truco:** para hallar las soluciones en $[0;\ 2\pi]$, ubica el ángulo de referencia y marca los dos cuadrantes donde la razón tiene el signo pedido (tema anterior: signos por cuadrante).

@teoria Ecuaciones en un intervalo y con ángulo doble
Cuando la ecuación no es básica, el método es:

1. **Una sola razón.** Usa identidades para que solo aparezca una razón (o una razón de un solo ángulo): $\sen 2x = 2\sen x\cos x$, $\ \cos 2x = 1 - 2\sen^2x$, $\ \cos^2x = 1 - \sen^2x$.
2. **Pasa todo a un lado** y **factoriza** (como ecuación cuadrática si hace falta). No dividas entre una razón: podrías perder soluciones.
3. **Resuelve cada factor** $=0$ con las ecuaciones básicas.
4. **Filtra**: quédate solo con las soluciones del intervalo pedido (y descarta las imposibles, como $\sen x = 2$).

> **Ejemplo:** resuelve $\sen 2x = \cos x$ en $[0;\ 2\pi]$. Con $\sen 2x = 2\sen x\cos x$: $\ 2\sen x\cos x - \cos x = 0 \Rightarrow \cos x\,(2\sen x - 1) = 0$. Si $\cos x = 0$: $x = \dfrac{\pi}{2}$ o $\dfrac{3\pi}{2}$. Si $\sen x = \dfrac{1}{2}$: $x = \dfrac{\pi}{6}$ o $\dfrac{5\pi}{6}$. Son **4 soluciones**.

> **Ojo:** si en el ejemplo anterior hubieras **dividido** entre $\cos x$, habrías perdido las dos soluciones $\dfrac{\pi}{2}$ y $\dfrac{3\pi}{2}$. Factoriza, no dividas.

@teoria Ley de senos
En **cualquier** triángulo $ABC$ (no solo rectángulo), con lados $a$, $b$, $c$ opuestos a los ángulos $A$, $B$, $C$ y $R$ el radio de la circunferencia circunscrita:

$$\frac{a}{\sen A} = \frac{b}{\sen B} = \frac{c}{\sen C} = 2R$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,0],"C":[2.5,3.5]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"A"},{"v":"B","a":"C","b":"A","t":"B"},{"v":"C","a":"A","b":"B","t":"C"}],"len":[["A","B","c"],["B","C","a"],["C","A","b"]],"fill":[["A","B","C"]],"w":320,"cap":"Cada lado es opuesto al ángulo de su misma letra"}

**Cuándo usarla:** cuando conoces **un lado y su ángulo opuesto** más otro dato (otro ángulo u otro lado).

> **Ejemplo:** en un triángulo con $A = 30^\circ$, $B = 45^\circ$ y $a = 10$: $\ b = \dfrac{a\sen B}{\sen A} = \dfrac{10 \cdot \frac{\sqrt{2}}{2}}{\frac{1}{2}} = 10\sqrt{2}$.

> **Ojo:** primero completa el tercer ángulo con $A + B + C = 180^\circ$ si lo necesitas. Y recuerda que el lado **mayor** se opone al ángulo **mayor**.

@teoria Ley de cosenos
Generaliza el teorema de Pitágoras a cualquier triángulo:

$$a^2 = b^2 + c^2 - 2bc\cos A \qquad\qquad \cos A = \frac{b^2 + c^2 - a^2}{2bc}$$

(y las dos fórmulas análogas para $b$ y $c$).

**Cuándo usarla:** cuando conoces **dos lados y el ángulo entre ellos** (para hallar el tercer lado), o **los tres lados** (para hallar un ángulo). Si $A = 90^\circ$, $\cos A = 0$ y queda Pitágoras.

> **Ejemplo:** dos lados de $3$ y $5$ forman un ángulo de $120^\circ$. El tercer lado es $a^2 = 9 + 25 - 2(3)(5)\cos 120^\circ = 34 - 30\left(-\dfrac{1}{2}\right) = 49$, luego $a = 7$.

> **Ojo:** en ángulos obtusos, $\cos$ es negativo y el término $-2bc\cos A$ **suma**. Con $60^\circ$ en lugar de $120^\circ$ el resultado sería otro.

El **área** de un triángulo con dos lados y el ángulo entre ellos es $\text{Área} = \dfrac{1}{2}ab\sen C$.

@formulas
- Seno y coseno: dominio $\mathbb{R}$, rango $[-1;\ 1]$, periodo $2\pi$. Tangente: periodo $\pi$, no existe en $\frac{\pi}{2} + n\pi$.
- $y = A\sen(Bx + C) + D$: amplitud $\lvert A\rvert$; periodo $\dfrac{2\pi}{\lvert B\rvert}$; desfase $-\dfrac{C}{B}$; máx $D + \lvert A\rvert$; mín $D - \lvert A\rvert$.
- $\sen x = a \Rightarrow x = n\pi + (-1)^n\alpha$ $\quad$ $\cos x = a \Rightarrow x = 2n\pi \pm \alpha$ $\quad$ $\tan x = a \Rightarrow x = n\pi + \alpha$
- En $[0;\ 2\pi]$: dos soluciones simétricas ($\alpha$ y $\pi - \alpha$ para el seno; $\alpha$ y $2\pi - \alpha$ para el coseno).
- Ley de senos: $\dfrac{a}{\sen A} = \dfrac{b}{\sen B} = \dfrac{c}{\sen C} = 2R$
- Ley de cosenos: $a^2 = b^2 + c^2 - 2bc\cos A$ $\quad$ Área: $\dfrac{1}{2}ab\sen C$

@errores
- Confundir amplitud con periodo, o calcular el periodo como $2\pi B$ en lugar de $\dfrac{2\pi}{B}$.
- Olvidar que la amplitud es siempre positiva ($\lvert A\rvert$) y que $D$ **no** cambia la amplitud.
- Decir que el rango de $y = 2\cos x + 1$ es $[-2;\ 2]$: hay que sumar $D$.
- Dividir entre una razón al resolver una ecuación y perder soluciones. **Factoriza.**
- Dar solo la solución principal cuando piden todas las del intervalo (falta la del otro cuadrante).
- Dejar soluciones que no están en el intervalo pedido (por ejemplo, $x = 2\pi$ cuando el intervalo es $[0;\ 2\pi\rangle$).
- Usar la ley de cosenos con $\cos 120^\circ = +\dfrac{1}{2}$, o la ley de senos con lados y ángulos que no son opuestos.

@ejemplo De la teoría al ejercicio: amplitud, periodo y rango
@q
Para la función $y = 4\cos(2x - \pi) - 1$, indica su amplitud, su periodo, su desfase y su rango.
@idea
Tiene la forma $y = A\cos(Bx + C) + D$: se aplica **Amplitud, periodo y desfase** leyendo $A = 4$, $B = 2$, $C = -\pi$ y $D = -1$.
@trad
- Amplitud: $\lvert A\rvert = 4$.
- Periodo: $\dfrac{2\pi}{\lvert B\rvert} = \dfrac{2\pi}{2} = \pi$.
- Desfase: $-\dfrac{C}{B} = -\dfrac{-\pi}{2} = \dfrac{\pi}{2}$ unidades a la derecha.
- Rango: máximo $D + \lvert A\rvert = -1 + 4 = 3$ y mínimo $-1 - 4 = -5$, es decir, $[-5;\ 3]$.

**Respuesta: amplitud $4$, periodo $\pi$, desfase $\dfrac{\pi}{2}$ y rango $[-5;\ 3]$.**
@fast
Mira solo los números de la fórmula: el que multiplica (4) es la amplitud; el que acompaña a $x$ (2) divide al periodo $2\pi$; el que suma o resta al final ($-1$) mueve el centro. Rango: centro $\pm$ amplitud, $-1 \pm 4$.

@ejemplo De la teoría al ejercicio: ecuación cuadrática en el seno
@q
Resuelve $2\sen^2x - \sen x - 1 = 0$ en el intervalo $[0;\ 2\pi]$.
@idea
Aparece **una sola razón** elevada al cuadrado: es una ecuación cuadrática en $\sen x$ (tarjeta *Ecuaciones en un intervalo*). Se factoriza y se resuelve cada factor.
@trad
Factoriza como $2s^2 - s - 1$ con $s = \sen x$:

$$(2\sen x + 1)(\sen x - 1) = 0$$

- Si $\sen x = 1$: $x = \dfrac{\pi}{2}$.
- Si $\sen x = -\dfrac{1}{2}$: el seno es negativo en los cuadrantes III y IV, con referencia $\dfrac{\pi}{6}$: $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$ y $x = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.

**Respuesta: $x \in \left\{\dfrac{\pi}{2},\ \dfrac{7\pi}{6},\ \dfrac{11\pi}{6}\right\}$ (3 soluciones).**
@fast
Comprueba una solución: $x = \dfrac{7\pi}{6}$ da $\sen x = -\dfrac{1}{2}$ y $2\left(\dfrac{1}{4}\right) + \dfrac{1}{2} - 1 = 0$. ✓

@ejemplo De la teoría al ejercicio: ley de senos
@q
En un triángulo $ABC$, $A = 45^\circ$, $B = 60^\circ$ y el lado opuesto a $A$ mide $a = \sqrt{6}$. Calcula el lado $b$.
@idea
Se conoce un lado y su ángulo opuesto ($a$ y $A$), y se pide otro lado con su ángulo opuesto conocido ($B$): es el caso de la **Ley de senos**.
@trad
Plantea la proporción $\dfrac{a}{\sen A} = \dfrac{b}{\sen B}$ y despeja:

$$b = \frac{a\sen B}{\sen A} = \frac{\sqrt{6} \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = \frac{\sqrt{6}\cdot\sqrt{3}}{\sqrt{2}} = \sqrt{\frac{18}{2}} = \sqrt{9} = 3$$

**Respuesta: $b = 3$.**
@fast
Como $\sen 60^\circ$ es mayor que $\sen 45^\circ$, el lado $b$ debe ser mayor que $a = \sqrt{6} \approx 2{,}45$. El valor $3$ lo cumple. La razón de senos es $\dfrac{\sqrt{3}/2}{\sqrt{2}/2} = \sqrt{\dfrac{3}{2}}$ y $\sqrt{6}\cdot\sqrt{\dfrac{3}{2}} = \sqrt{9}$.

