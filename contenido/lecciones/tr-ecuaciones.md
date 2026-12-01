@leccion tr-ecuaciones
titulo: Funciones y ecuaciones trigonométricas
resumen: Aprenderás las gráficas de seno, coseno y tangente con su periodo y amplitud, a resolver ecuaciones trigonométricas (solución general y en un intervalo) y a usar las leyes de senos y cosenos para resolver triángulos cualesquiera.
prerrequisitos: tr-cualquier, tr-identidades, tr-compuestos

@examen
Es el tema que cierra la trigonometría en la UNCP, y combina varias ideas. Los modelos más frecuentes:

- **Amplitud, periodo y rango** de funciones como $y = a\operatorname{sen}(bx) + c$, o proposiciones verdaderas o falsas sobre la gráfica.
- **Ecuación trigonométrica en un intervalo.** Resolver una ecuación con ángulo doble (por ejemplo $\operatorname{sen} 2x = \cos x$) y pedir el número de soluciones o su suma.
- **Circunferencia trigonométrica.** Área de triángulos o regiones inscritas, o proposiciones sobre monotonía y valores.
- **Triángulos cualesquiera.** Lado o ángulo con la **ley de senos** o la **ley de cosenos** (terrenos, caminos, ríos).

Método para ecuaciones: **llevar todo a una sola razón, factorizar, resolver cada factor y revisar qué soluciones caen en el intervalo pedido**.

@teoria Las funciones seno y coseno
Las funciones $y = \operatorname{sen} x$ e $y = \cos x$ (con $x$ en radianes) tienen estas características:

| | $y = \operatorname{sen} x$ | $y = \cos x$ |
|---|---|---|
| Dominio | todos los reales | todos los reales |
| Rango | $[-1;\ 1]$ | $[-1;\ 1]$ |
| Periodo | $2\pi$ | $2\pi$ |
| Paridad | impar: $\operatorname{sen}(-x) = -\operatorname{sen} x$ | par: $\cos(-x) = \cos x$ |
| Ceros ($y = 0$) | $x = n\pi$ | $x = \dfrac{\pi}{2} + n\pi$ |

El **periodo** es la longitud de un ciclo completo: después de $2\pi$ la gráfica se repite.

@fig {"t":"geo","pts":{"H1":[1.5708,0],"H2":[3.1416,0],"H3":[4.7124,0],"H4":[6.2832,0]},"axes":{"x":[-0.5,7],"y":[-1.5,1.5],"step":10},"fn":[{"f":"sin(x)","dom":[0,6.2832]},{"f":"cos(x)","dom":[0,6.2832],"dash":true}],"dots":["H1","H2","H3","H4"],"lab":{"H1":"π/2","H2":"π","H3":"3π/2","H4":"2π"},"txt":[{"at":[-0.35,1],"t":"1"},{"at":[-0.4,-1],"t":"−1"},{"at":[1.0,0.95],"t":"sen x"},{"at":[0.2,0.78],"t":"cos x"}],"w":420,"cap":"Un ciclo de y = sen x (línea continua) y de y = cos x (discontinua)"}

> **Ejemplo:** el valor máximo de $\operatorname{sen} x$ es $1$ (en $x = \dfrac{\pi}{2}$) y el mínimo es $-1$ (en $x = \dfrac{3\pi}{2}$). Por eso $\operatorname{sen} x = 2$ **no tiene solución**.

> **Recuerda:** la gráfica del coseno es la del seno desplazada $\dfrac{\pi}{2}$ unidades hacia la izquierda: $\cos x = \operatorname{sen}\left(x + \dfrac{\pi}{2}\right)$.

@teoria La función tangente
La función $y = \tan x = \dfrac{\operatorname{sen} x}{\cos x}$ no existe donde $\cos x = 0$, es decir, en $x = \dfrac{\pi}{2} + n\pi$. Allí la gráfica tiene **asíntotas verticales** (rectas que no toca).

| | $y = \tan x$ |
|---|---|
| Dominio | $\mathbb{R}$ menos $\left\{\dfrac{\pi}{2} + n\pi\right\}$ |
| Rango | todos los reales |
| Periodo | $\pi$ |
| Monotonía | creciente en cada rama |

@fig {"t":"geo","pts":{"_V1":[-1.5708,-4],"_V2":[-1.5708,4],"_W1":[1.5708,-4],"_W2":[1.5708,4],"_Z1":[4.7124,-4],"_Z2":[4.7124,4]},"axes":{"x":[-2.2,5.2],"y":[-4,4],"step":1},"fn":[{"f":"tan(x)","dom":[-1.5,1.5]},{"f":"tan(x)","dom":[1.65,4.6]}],"seg":[["_V1","_V2","dash"],["_W1","_W2","dash"],["_Z1","_Z2","dash"]],"txt":[{"at":[1.57,-4.4],"t":"π/2"},{"at":[-1.57,-4.4],"t":"−π/2"},{"at":[4.71,-4.4],"t":"3π/2"}],"w":420,"cap":"y = tan x: periodo π y asíntotas en x = π/2 + nπ"}

> **Ejemplo:** $\tan\dfrac{\pi}{4} = 1$ y $\tan\dfrac{\pi}{2}$ **no existe**. La cotangente es parecida: periodo $\pi$, y no existe en $x = n\pi$.

@teoria Amplitud, periodo y desfase: $y = A\operatorname{sen}(Bx + C) + D$
Con las constantes $A$, $B$, $C$, $D$ se estira, comprime o desplaza la gráfica del seno (o del coseno):

| Constante | Qué cambia | Fórmula |
|---|---|---|
| $A$ | **amplitud** (altura de la onda) | $\lvert A\rvert$ |
| $B$ | **periodo** (longitud del ciclo) | $T = \dfrac{2\pi}{\lvert B\rvert}$ |
| $C$ | **desfase** (corrimiento horizontal) | $-\dfrac{C}{B}$ (a la derecha si es positivo) |
| $D$ | **línea media** (corrimiento vertical) | $y = D$ |

Máximo $= D + \lvert A\rvert$, mínimo $= D - \lvert A\rvert$, y el rango es $[D - \lvert A\rvert;\ D + \lvert A\rvert]$. Para la tangente, el periodo es $\dfrac{\pi}{\lvert B\rvert}$.

@fig {"t":"geo","pts":{"Mx":[0.7854,4],"Mn":[2.3562,-2],"_M1":[0,1],"_M2":[6.2832,1],"_T1":[0,-2.6],"_T2":[3.1416,-2.6]},"axes":{"x":[-0.5,6.8],"y":[-3,5],"step":1},"fn":[{"f":"3*sin(2*x)+1","dom":[0,6.2832]}],"seg":[["_M1","_M2","dash"],["_T1","_T2","bold"]],"dots":["Mx","Mn"],"lab":{"Mx":"Máx 4","Mn":"Mín −2"},"len":[["_T1","_T2","T = π"]],"w":420,"cap":"y = 3 sen 2x + 1: amplitud 3, periodo π, línea media y = 1"}

> **Ejemplo:** en $y = 3\operatorname{sen} 2x + 1$: amplitud $3$; periodo $\dfrac{2\pi}{2} = \pi$; línea media $y = 1$; máximo $1 + 3 = 4$; mínimo $1 - 3 = -2$; rango $[-2;\ 4]$.

> **Ejemplo (desfase):** en $y = \operatorname{sen}\left(2x - \dfrac{\pi}{2}\right)$ el desfase es $-\dfrac{C}{B} = -\dfrac{-\pi/2}{2} = \dfrac{\pi}{4}$ a la derecha.

> **Ojo:** si $A$ es negativo la onda se **refleja** (empieza hacia abajo), pero la amplitud sigue siendo positiva: $\lvert A\rvert$.

@teoria Ecuaciones trigonométricas básicas
Una **ecuación trigonométrica** es una igualdad con razones de una incógnita, que solo se cumple para ciertos ángulos. La más simple es $R(x) = a$.

- La **solución principal** es la menor solución «de referencia»: $\operatorname{arcsen} a \in \left[-\dfrac{\pi}{2};\ \dfrac{\pi}{2}\right]$, $\ \arccos a \in [0;\ \pi]$, $\ \arctan a \in \left(-\dfrac{\pi}{2};\ \dfrac{\pi}{2}\right)$.
- La **solución general** reúne todas las soluciones, usando $n \in \mathbb{Z}$ (número entero cualquiera):

$$\operatorname{sen} x = a \Rightarrow x = n\pi + (-1)^n\alpha \qquad \cos x = a \Rightarrow x = 2n\pi \pm \alpha \qquad \tan x = a \Rightarrow x = n\pi + \alpha$$

donde $\alpha$ es la solución principal.

@fig {"t":"geo","pts":{"S1":[0.5236,0.5],"S2":[2.618,0.5],"_L1":[0,0.5],"_L2":[6.2832,0.5]},"axes":{"x":[-0.5,7],"y":[-1.5,1.5],"step":1},"fn":[{"f":"sin(x)","dom":[0,6.2832]}],"seg":[["_L1","_L2","dash"]],"dots":["S1","S2"],"lab":{"S1":"π/6","S2":"5π/6"},"w":420,"cap":"sen x = 1/2 en [0; 2π]: dos soluciones, π/6 y 5π/6"}

> **Ejemplo:** $\operatorname{sen} x = \dfrac{1}{2}$. La solución principal es $\alpha = \dfrac{\pi}{6}$. En $[0;\ 2\pi]$ hay dos: $\dfrac{\pi}{6}$ y $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$. La solución general es $x = n\pi + (-1)^n\dfrac{\pi}{6}$.

> **Ejemplo:** $\cos x = \dfrac{1}{2}$ tiene en $[0;\ 2\pi]$ las soluciones $\dfrac{\pi}{3}$ y $2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$ (coseno positivo en los cuadrantes I y IV).

> **Truco:** para hallar las soluciones en $[0;\ 2\pi]$, ubica el ángulo de referencia y marca los dos cuadrantes donde la razón tiene el signo pedido (tema anterior: signos por cuadrante).

@teoria Ecuaciones en un intervalo y con ángulo doble
Cuando la ecuación no es básica, el método es:

1. **Una sola razón.** Usa identidades para que solo aparezca una razón (o una razón de un solo ángulo): $\operatorname{sen} 2x = 2\operatorname{sen} x\cos x$, $\ \cos 2x = 1 - 2\operatorname{sen}^2x$, $\ \cos^2x = 1 - \operatorname{sen}^2x$.
2. **Pasa todo a un lado** y **factoriza** (como ecuación cuadrática si hace falta). No dividas entre una razón: podrías perder soluciones.
3. **Resuelve cada factor** $=0$ con las ecuaciones básicas.
4. **Filtra**: quédate solo con las soluciones del intervalo pedido (y descarta las imposibles, como $\operatorname{sen} x = 2$).

> **Ejemplo:** resuelve $\operatorname{sen} 2x = \cos x$ en $[0;\ 2\pi]$. Con $\operatorname{sen} 2x = 2\operatorname{sen} x\cos x$: $\ 2\operatorname{sen} x\cos x - \cos x = 0 \Rightarrow \cos x\,(2\operatorname{sen} x - 1) = 0$. Si $\cos x = 0$: $x = \dfrac{\pi}{2}$ o $\dfrac{3\pi}{2}$. Si $\operatorname{sen} x = \dfrac{1}{2}$: $x = \dfrac{\pi}{6}$ o $\dfrac{5\pi}{6}$. Son **4 soluciones**.

> **Ojo:** si en el ejemplo anterior hubieras **dividido** entre $\cos x$, habrías perdido las dos soluciones $\dfrac{\pi}{2}$ y $\dfrac{3\pi}{2}$. Factoriza, no dividas.

@teoria Ley de senos
En **cualquier** triángulo $ABC$ (no solo rectángulo), con lados $a$, $b$, $c$ opuestos a los ángulos $A$, $B$, $C$ y $R$ el radio de la circunferencia circunscrita:

$$\frac{a}{\operatorname{sen} A} = \frac{b}{\operatorname{sen} B} = \frac{c}{\operatorname{sen} C} = 2R$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,0],"C":[2.5,3.5]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"A"},{"v":"B","a":"C","b":"A","t":"B"},{"v":"C","a":"A","b":"B","t":"C"}],"len":[["A","B","c"],["B","C","a"],["C","A","b"]],"fill":[["A","B","C"]],"w":320,"cap":"Cada lado es opuesto al ángulo de su misma letra"}

**Cuándo usarla:** cuando conoces **un lado y su ángulo opuesto** más otro dato (otro ángulo u otro lado).

> **Ejemplo:** en un triángulo con $A = 30^\circ$, $B = 45^\circ$ y $a = 10$: $\ b = \dfrac{a\operatorname{sen} B}{\operatorname{sen} A} = \dfrac{10 \cdot \frac{\sqrt{2}}{2}}{\frac{1}{2}} = 10\sqrt{2}$.

> **Ojo:** primero completa el tercer ángulo con $A + B + C = 180^\circ$ si lo necesitas. Y recuerda que el lado **mayor** se opone al ángulo **mayor**.

@teoria Ley de cosenos
Generaliza el teorema de Pitágoras a cualquier triángulo:

$$a^2 = b^2 + c^2 - 2bc\cos A \qquad\qquad \cos A = \frac{b^2 + c^2 - a^2}{2bc}$$

(y las dos fórmulas análogas para $b$ y $c$).

**Cuándo usarla:** cuando conoces **dos lados y el ángulo entre ellos** (para hallar el tercer lado), o **los tres lados** (para hallar un ángulo). Si $A = 90^\circ$, $\cos A = 0$ y queda Pitágoras.

> **Ejemplo:** dos lados de $3$ y $5$ forman un ángulo de $120^\circ$. El tercer lado es $a^2 = 9 + 25 - 2(3)(5)\cos 120^\circ = 34 - 30\left(-\dfrac{1}{2}\right) = 49$, luego $a = 7$.

> **Ojo:** en ángulos obtusos, $\cos$ es negativo y el término $-2bc\cos A$ **suma**. Con $60^\circ$ en lugar de $120^\circ$ el resultado sería otro.

El **área** de un triángulo con dos lados y el ángulo entre ellos es $\text{Área} = \dfrac{1}{2}ab\operatorname{sen} C$.

@formulas
- Seno y coseno: dominio $\mathbb{R}$, rango $[-1;\ 1]$, periodo $2\pi$. Tangente: periodo $\pi$, no existe en $\frac{\pi}{2} + n\pi$.
- $y = A\operatorname{sen}(Bx + C) + D$: amplitud $\lvert A\rvert$; periodo $\dfrac{2\pi}{\lvert B\rvert}$; desfase $-\dfrac{C}{B}$; máx $D + \lvert A\rvert$; mín $D - \lvert A\rvert$.
- $\operatorname{sen} x = a \Rightarrow x = n\pi + (-1)^n\alpha$ $\quad$ $\cos x = a \Rightarrow x = 2n\pi \pm \alpha$ $\quad$ $\tan x = a \Rightarrow x = n\pi + \alpha$
- En $[0;\ 2\pi]$: dos soluciones simétricas ($\alpha$ y $\pi - \alpha$ para el seno; $\alpha$ y $2\pi - \alpha$ para el coseno).
- Ley de senos: $\dfrac{a}{\operatorname{sen} A} = \dfrac{b}{\operatorname{sen} B} = \dfrac{c}{\operatorname{sen} C} = 2R$
- Ley de cosenos: $a^2 = b^2 + c^2 - 2bc\cos A$ $\quad$ Área: $\dfrac{1}{2}ab\operatorname{sen} C$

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
Resuelve $2\operatorname{sen}^2x - \operatorname{sen} x - 1 = 0$ en el intervalo $[0;\ 2\pi]$.
@idea
Aparece **una sola razón** elevada al cuadrado: es una ecuación cuadrática en $\operatorname{sen} x$ (tarjeta *Ecuaciones en un intervalo*). Se factoriza y se resuelve cada factor.
@trad
Factoriza como $2s^2 - s - 1$ con $s = \operatorname{sen} x$:

$$(2\operatorname{sen} x + 1)(\operatorname{sen} x - 1) = 0$$

- Si $\operatorname{sen} x = 1$: $x = \dfrac{\pi}{2}$.
- Si $\operatorname{sen} x = -\dfrac{1}{2}$: el seno es negativo en los cuadrantes III y IV, con referencia $\dfrac{\pi}{6}$: $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$ y $x = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.

**Respuesta: $x \in \left\{\dfrac{\pi}{2},\ \dfrac{7\pi}{6},\ \dfrac{11\pi}{6}\right\}$ (3 soluciones).**
@fast
Comprueba una solución: $x = \dfrac{7\pi}{6}$ da $\operatorname{sen} x = -\dfrac{1}{2}$ y $2\left(\dfrac{1}{4}\right) + \dfrac{1}{2} - 1 = 0$. ✓

@ejemplo De la teoría al ejercicio: ley de senos
@q
En un triángulo $ABC$, $A = 45^\circ$, $B = 60^\circ$ y el lado opuesto a $A$ mide $a = \sqrt{6}$. Calcula el lado $b$.
@idea
Se conoce un lado y su ángulo opuesto ($a$ y $A$), y se pide otro lado con su ángulo opuesto conocido ($B$): es el caso de la **Ley de senos**.
@trad
Plantea la proporción $\dfrac{a}{\operatorname{sen} A} = \dfrac{b}{\operatorname{sen} B}$ y despeja:

$$b = \frac{a\operatorname{sen} B}{\operatorname{sen} A} = \frac{\sqrt{6} \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = \frac{\sqrt{6}\cdot\sqrt{3}}{\sqrt{2}} = \sqrt{\frac{18}{2}} = \sqrt{9} = 3$$

**Respuesta: $b = 3$.**
@fast
Como $\operatorname{sen} 60^\circ$ es mayor que $\operatorname{sen} 45^\circ$, el lado $b$ debe ser mayor que $a = \sqrt{6} \approx 2{,}45$. El valor $3$ lo cumple. La razón de senos es $\dfrac{\sqrt{3}/2}{\sqrt{2}/2} = \sqrt{\dfrac{3}{2}}$ y $\sqrt{6}\cdot\sqrt{\dfrac{3}{2}} = \sqrt{9}$.

@ejercicio
id: tr-ecuaciones-e01
nivel: 1
diag: si
@q
Halla la amplitud y el periodo de la función $y = 3\operatorname{sen} 2x$.
@opts
A) amplitud $3$ y periodo $2\pi$
B) amplitud $2$ y periodo $\pi$
C) amplitud $3$ y periodo $\pi$
D) amplitud $3$ y periodo $\dfrac{\pi}{2}$
E) amplitud $6$ y periodo $\pi$
@ans C
@idea
La función tiene la forma $y = A\operatorname{sen}(Bx)$: se aplica **Amplitud, periodo y desfase**. La amplitud es $\lvert A\rvert$ y el periodo es $\dfrac{2\pi}{\lvert B\rvert}$.
@trad
Aquí $A = 3$ y $B = 2$.

Amplitud: $\lvert 3\rvert = 3$.

Periodo: $\dfrac{2\pi}{2} = \pi$.

**Respuesta: amplitud $3$ y periodo $\pi$ (C).** La alternativa A deja el periodo del seno sin dividir; la D divide entre 4.
@fast
El número delante del seno es la amplitud (3). El número que multiplica a $x$ (2) divide al periodo del seno: $2\pi \div 2 = \pi$.

@ejercicio
id: tr-ecuaciones-e02
nivel: 1
@q
¿Cuál es el rango de la función $y = 2\cos x + 1$?
@opts
A) $[-1;\ 3]$
B) $[1;\ 3]$
C) $[-2;\ 2]$
D) $[-1;\ 1]$
E) $[0;\ 2]$
@ans A
@idea
Se aplica el rango de $y = A\cos x + D$: la amplitud $2$ estira la onda y el $+1$ la sube. Parte de que $-1 \le \cos x \le 1$.
@trad
Se sabe que $-1 \le \cos x \le 1$. Multiplica por $2$:

$$-2 \le 2\cos x \le 2$$

Suma $1$:

$$-1 \le 2\cos x + 1 \le 3$$

**Respuesta: $[-1;\ 3]$ (A).** La alternativa C olvida sumar $1$.
@fast
Rango $= D \pm \lvert A\rvert = 1 \pm 2$, es decir, de $-1$ a $3$.

@ejercicio
id: tr-ecuaciones-e03
nivel: 2
diag: si
@q
Halla la suma de las soluciones de la ecuación $2\cos x = 1$ en el intervalo $[0;\ 2\pi]$.
@opts
A) $\pi$
B) $\dfrac{3\pi}{2}$
C) $\dfrac{4\pi}{3}$
D) $\dfrac{\pi}{3}$
E) $2\pi$
@ans E
@idea
Es una **ecuación básica** $\cos x = \dfrac{1}{2}$ con solución en un intervalo: el coseno es positivo en los cuadrantes I y IV, así que hay dos soluciones simétricas.
@trad
Despeja: $\cos x = \dfrac{1}{2}$. El ángulo de referencia es $\dfrac{\pi}{3}$.

- Cuadrante I: $x_1 = \dfrac{\pi}{3}$.
- Cuadrante IV: $x_2 = 2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$.

$$x_1 + x_2 = \frac{\pi}{3} + \frac{5\pi}{3} = \frac{6\pi}{3} = 2\pi$$

**Respuesta: $2\pi$ (E).** La alternativa D es solo la solución principal.
@fast
Las dos soluciones de $\cos x = a$ en $[0;\ 2\pi]$ son $\alpha$ y $2\pi - \alpha$: su suma es siempre $2\pi$, sin necesidad de calcularlas.

@ejercicio
id: tr-ecuaciones-e04
nivel: 2
@q
Halla la suma de todas las soluciones de la ecuación $\operatorname{sen} 2x = \cos x$ en el intervalo $[0;\ 2\pi]$.
@opts
A) $2\pi$
B) $3\pi$
C) $\dfrac{5\pi}{2}$
D) $4\pi$
E) $\dfrac{3\pi}{2}$
@ans B
@idea
Aparece un **ángulo doble**: se usa $\operatorname{sen} 2x = 2\operatorname{sen} x\cos x$ para tener razones de $x$ y se **factoriza** (sin dividir entre $\cos x$).
@trad
Reemplaza y pasa todo a un lado:

$$2\operatorname{sen} x\cos x - \cos x = 0 \quad\Rightarrow\quad \cos x\,(2\operatorname{sen} x - 1) = 0$$

- $\cos x = 0$: $\ x = \dfrac{\pi}{2}$ o $x = \dfrac{3\pi}{2}$.
- $\operatorname{sen} x = \dfrac{1}{2}$: $\ x = \dfrac{\pi}{6}$ o $x = \dfrac{5\pi}{6}$.

Las cuatro soluciones están en el intervalo. Su suma:

$$\frac{\pi}{2} + \frac{3\pi}{2} + \frac{\pi}{6} + \frac{5\pi}{6} = 2\pi + \pi = 3\pi$$

**Respuesta: $3\pi$ (B).** Si divides entre $\cos x$ pierdes $\dfrac{\pi}{2}$ y $\dfrac{3\pi}{2}$ y obtienes $\pi$.
@fast
Las soluciones de $\cos x = 0$ suman $2\pi$ y las de $\operatorname{sen} x = \dfrac{1}{2}$ suman $\pi$ (son $\alpha$ y $\pi - \alpha$). Total: $3\pi$.

@ejercicio
id: tr-ecuaciones-e05
nivel: 2
@q
Un terreno triangular $ABC$ tiene $A = 30^\circ$, $B = 45^\circ$ y el lado $BC$ mide $10$ m. ¿Cuánto mide el lado $AC$?

@fig {"t":"geo","pts":{"A":[6.83,6.83],"B":[0,0],"C":[5,0]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"B","a":"C","b":"A","t":"45°"},{"v":"A","a":"B","b":"C","t":"30°"}],"len":[["B","C","10 m"]],"fill":[["A","B","C"]],"w":320}
@opts
A) $5\sqrt{2}$ m
B) $20$ m
C) $10\sqrt{3}$ m
D) $10\sqrt{2}$ m
E) $5\sqrt{3}$ m
@ans D
@idea
Se conoce un lado ($BC = 10$) y **su ángulo opuesto** ($A = 30^\circ$), y se pide el lado $AC$, opuesto al ángulo conocido $B = 45^\circ$: se aplica la **Ley de senos**.
@trad
$BC$ es el lado opuesto a $A$ y $AC$ es el lado opuesto a $B$:

$$\frac{BC}{\operatorname{sen} A} = \frac{AC}{\operatorname{sen} B} \quad\Rightarrow\quad AC = \frac{10\operatorname{sen} 45^\circ}{\operatorname{sen} 30^\circ} = \frac{10 \cdot \frac{\sqrt{2}}{2}}{\frac{1}{2}} = 10\sqrt{2}$$

**Respuesta: $10\sqrt{2}$ m (D).** Si inviertes la proporción sale $5\sqrt{2}$ (A).
@fast
$\dfrac{\operatorname{sen} 45^\circ}{\operatorname{sen} 30^\circ} = \dfrac{\sqrt{2}/2}{1/2} = \sqrt{2}$. El lado opuesto al ángulo mayor ($45^\circ$) es el mayor: $10\sqrt{2} \approx 14{,}1$ m, mayor que $10$ m.

@ejercicio
id: tr-ecuaciones-e06
nivel: 2
@q
Dos caminos rectos parten de un mismo punto $A$ de Huancayo y forman un ángulo de $120^\circ$. Si uno mide $3$ km y el otro $5$ km, ¿qué distancia en línea recta separa sus extremos?

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[-1.5,2.598]},"seg":[["A","B"],["A","C"],["B","C","dash"]],"ang":[{"v":"A","a":"B","b":"C","t":"120°"}],"len":[["A","B","5 km"],["A","C","3 km"]],"dots":["A"],"w":340}
@opts
A) $\sqrt{19}$ km
B) $8$ km
C) $7$ km
D) $4$ km
E) $2\sqrt{17}$ km
@ans C
@idea
Se conocen **dos lados y el ángulo entre ellos** y se pide el tercer lado: es el caso de la **Ley de cosenos**. Ojo: $\cos 120^\circ$ es negativo.
@trad
Sea $d$ la distancia pedida:

$$d^2 = 3^2 + 5^2 - 2(3)(5)\cos 120^\circ = 9 + 25 - 30\left(-\frac{1}{2}\right) = 34 + 15 = 49$$

$$d = 7 \text{ km}$$

**Respuesta: $7$ km (C).** Con $60^\circ$ saldría $\sqrt{19}$ (A); la suma de los lados, $8$ (B), solo ocurre si los caminos fueran colineales.
@fast
Para $120^\circ$ la ley de cosenos queda $d^2 = b^2 + c^2 + bc = 9 + 25 + 15 = 49$. (Para $60^\circ$ sería $b^2 + c^2 - bc$.)

@ejercicio
id: tr-ecuaciones-e07
nivel: 3
@q
Sea $f(x) = 2\operatorname{sen}(3x - \pi) + 1$. Indica el valor de verdad de las proposiciones:

I. El periodo de $f$ es $\dfrac{2\pi}{3}$.

II. El valor máximo de $f$ es $3$.

III. $f\!\left(\dfrac{\pi}{6}\right) = 3$.

@fig {"t":"geo","pts":{"_a":[0,0]},"axes":{"x":[-0.5,2.5],"y":[-2,4],"step":1},"fn":[{"f":"2*sin(3*x-PI)+1","dom":[0,2.3]}],"w":340,"cap":"f(x) = 2 sen(3x − π) + 1"}
@opts
A) VVV
B) VVF
C) VFV
D) FVV
E) FFF
@ans B
@idea
La función tiene la forma $A\operatorname{sen}(Bx + C) + D$: se aplica **Amplitud, periodo y desfase** para I y II, y se **reemplaza** el valor de $x$ para III.
@trad
Aquí $A = 2$, $B = 3$, $C = -\pi$ y $D = 1$.

I. Periodo $= \dfrac{2\pi}{\lvert B\rvert} = \dfrac{2\pi}{3}$. **Verdadera.**

II. Máximo $= D + \lvert A\rvert = 1 + 2 = 3$. **Verdadera.**

III. Reemplaza $x = \dfrac{\pi}{6}$:

$$f\!\left(\frac{\pi}{6}\right) = 2\operatorname{sen}\left(\frac{\pi}{2} - \pi\right) + 1 = 2\operatorname{sen}\left(-\frac{\pi}{2}\right) + 1 = 2(-1) + 1 = -1 \ne 3$$

**Falsa.**

**Respuesta: VVF (B).**
@fast
Para I y II basta leer las constantes: $2\pi \div 3$ y $1 + 2$. Para III, $3\cdot\dfrac{\pi}{6} - \pi = -\dfrac{\pi}{2}$, donde el seno vale $-1$ (el mínimo, no el máximo): da $-1$.

@ejercicio
id: tr-ecuaciones-e08
nivel: 3
@q
Un terreno triangular tiene lados de $7$ m, $8$ m y $13$ m. ¿Cuál es su área en m²?

@fig {"t":"geo","pts":{"A":[0,0],"B":[13,0],"C":[7.077,3.731]},"seg":[["A","B"],["B","C"],["C","A"]],"len":[["A","B","13"],["B","C","7"],["C","A","8"]],"fill":[["A","B","C"]],"w":360}
@opts
A) $28$
B) $14$
C) $28\sqrt{3}$
D) $14\sqrt{3}$
E) $7\sqrt{3}$
@ans D
@idea
Conoces los **tres lados**: la ley de cosenos da un ángulo, y con dos lados y el ángulo entre ellos el área es $\dfrac{1}{2}ab\operatorname{sen} C$. Se elige el ángulo opuesto al lado mayor.
@trad
Ángulo $C$ opuesto al lado de $13$ m (entre los lados $7$ y $8$):

$$\cos C = \frac{7^2 + 8^2 - 13^2}{2(7)(8)} = \frac{49 + 64 - 169}{112} = \frac{-56}{112} = -\frac{1}{2} \quad\Rightarrow\quad C = 120^\circ$$

Área con los lados $7$ y $8$ y el ángulo entre ellos:

$$\text{Área} = \frac{1}{2}(7)(8)\operatorname{sen} 120^\circ = 28 \cdot \frac{\sqrt{3}}{2} = 14\sqrt{3}$$

**Respuesta: $14\sqrt{3}$ m² (D).** La alternativa A sale de usar $\operatorname{sen} C = 1$.
@fast
Fórmula de Herón: semiperímetro $s = \dfrac{7 + 8 + 13}{2} = 14$. Entonces $\text{Área} = \sqrt{14(14 - 7)(14 - 8)(14 - 13)} = \sqrt{14 \cdot 7 \cdot 6 \cdot 1} = \sqrt{588} = 14\sqrt{3}$.
