@leccion tr-identidades
titulo: Identidades trigonométricas
resumen: Aprenderás las identidades recíprocas, por cociente y pitagóricas, y a usarlas para simplificar expresiones y resolver problemas condicionales, que es la herramienta de la que dependen los demás temas de trigonometría.
prerrequisitos: tr-agudos, al-productos

@examen
Cada examen de la UNCP trae al menos una pregunta de identidades. Los modelos que más se repiten:

- **Simplificar una expresión** con senos y cosenos (a veces dejarla «en términos de $n$» si una parte vale $n$).
- **Problema condicional.** Dan $\operatorname{sen} x + \cos x = a$ (o una tangente, una cotangente al cuadrado...) y piden otra expresión como $\operatorname{sen} x\cos x$, $\csc x \cdot \sec x$ o $\operatorname{sen}^4x + \cos^4x$.
- **Evaluar con el cuadrante.** Dan una razón y el cuadrante del ángulo y piden el valor numérico de una expresión.
- **Figura con ángulos.** Una expresión con $\operatorname{sen}^2$ de los ángulos de un triángulo o terreno que se reduce con $\operatorname{sen}^2 + \cos^2 = 1$.

La estrategia general: **pasar todo a seno y coseno, factorizar y usar $\operatorname{sen}^2x + \cos^2x = 1$.**

@teoria Qué es una identidad
Una **identidad trigonométrica** es una igualdad que se cumple para **todos** los valores del ángulo para los que ambos miembros están definidos. Una **ecuación** trigonométrica, en cambio, se cumple solo para algunos ángulos.

> **Ejemplo:** $\operatorname{sen}^2x + \cos^2x = 1$ es identidad: vale para cualquier $x$. En cambio, $\operatorname{sen} x = \dfrac{1}{2}$ es una ecuación: solo vale para ciertos ángulos ($30^\circ$, $150^\circ$, ...).

Para trabajar con identidades se usan tres familias: **recíprocas**, **por cociente** y **pitagóricas**.

@teoria Identidades recíprocas y por cociente
**Recíprocas** (cada par se multiplica y da 1):

$$\operatorname{sen} x \cdot \csc x = 1 \qquad \cos x \cdot \sec x = 1 \qquad \tan x \cdot \cot x = 1$$

**Por cociente:**

$$\tan x = \frac{\operatorname{sen} x}{\cos x} \qquad\qquad \cot x = \frac{\cos x}{\operatorname{sen} x}$$

Estas dos familias permiten **pasar cualquier razón a seno y coseno**.

> **Ejemplo:** $\operatorname{sen} x \cdot \sec x \cdot \cot x = \operatorname{sen} x \cdot \dfrac{1}{\cos x} \cdot \dfrac{\cos x}{\operatorname{sen} x} = 1$.

> **Recuerda:** estas identidades valen siempre que no se divida entre cero (por ejemplo, $\tan x$ no existe donde $\cos x = 0$).

@teoria Identidades pitagóricas
Salen del teorema de Pitágoras aplicado al triángulo con hipotenusa $1$ (circunferencia trigonométrica) y sus «parientes»:

@fig {"t":"geo","pts":{"O":[0,0],"P":[0.766,0.643],"H":[0.766,0]},"axes":{"x":[-1.2,1.2],"y":[-1.2,1.2],"step":1},"circ":[{"c":"O","r":1}],"seg":[["O","P","accent"],["P","H"],["O","H"]],"len":[["O","H","cos x"],["H","P","sen x"],["O","P","1"]],"ang":[{"v":"H","a":"P","b":"O","right":true}],"w":300,"cap":"Hipotenusa 1, catetos cos x y sen x"}

$$\operatorname{sen}^2x + \cos^2x = 1$$

Dividiendo toda la igualdad entre $\cos^2x$ y entre $\operatorname{sen}^2x$ se obtienen las otras dos:

$$1 + \tan^2x = \sec^2x \qquad\qquad 1 + \cot^2x = \csc^2x$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[1,0],"C":[1,0.75]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"B","b":"C","t":"x"},{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","1"],["B","C","tan x"],["A","C","sec x"]],"fill":[["A","B","C"]],"w":300,"cap":"1 + tan²x = sec²x"}

De aquí se despejan formas muy útiles:

$$\operatorname{sen}^2x = 1 - \cos^2x \qquad \cos^2x = 1 - \operatorname{sen}^2x \qquad \sec^2x - \tan^2x = 1 \qquad \csc^2x - \cot^2x = 1$$

> **Ejemplo:** si $\operatorname{sen} x = \dfrac{3}{5}$ y $x$ es agudo, $\cos^2x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$, luego $\cos x = \dfrac{4}{5}$.

> **Ojo:** $\operatorname{sen}^2x$ significa $(\operatorname{sen} x)^2$. **No** es $\operatorname{sen}(x^2)$. Y al despejar $\cos x = \pm\sqrt{1 - \operatorname{sen}^2x}$, el signo lo decide el cuadrante.

@teoria Identidades auxiliares
Son consecuencias de las anteriores que ahorran muchísimo tiempo. Se usan tanto como las pitagóricas:

| Identidad | Se obtiene de |
|---|---|
| $\tan x + \cot x = \sec x \cdot \csc x$ | $\dfrac{\operatorname{sen}}{\cos} + \dfrac{\cos}{\operatorname{sen}} = \dfrac{\operatorname{sen}^2 + \cos^2}{\operatorname{sen}\cos}$ |
| $\operatorname{sen}^4x + \cos^4x = 1 - 2\operatorname{sen}^2x\cos^2x$ | $(\operatorname{sen}^2 + \cos^2)^2 - 2\operatorname{sen}^2\cos^2$ |
| $\operatorname{sen}^6x + \cos^6x = 1 - 3\operatorname{sen}^2x\cos^2x$ | suma de cubos de $\operatorname{sen}^2$ y $\cos^2$ |
| $\sec^2x + \csc^2x = \sec^2x \cdot \csc^2x$ | $\dfrac{1}{\cos^2} + \dfrac{1}{\operatorname{sen}^2}$ |
| $(\operatorname{sen} x + \cos x)^2 = 1 + 2\operatorname{sen} x\cos x$ | desarrollar el binomio |
| $(\sec x + \tan x)(\sec x - \tan x) = 1$ | $\sec^2 - \tan^2 = 1$ |

> **Ejemplo:** $\operatorname{sen}^4x + \cos^4x = 1 - 2\operatorname{sen}^2x\cos^2x$. Si $\operatorname{sen} x \cos x = \dfrac{1}{4}$, entonces $\operatorname{sen}^4x + \cos^4x = 1 - 2 \cdot \dfrac{1}{16} = \dfrac{7}{8}$.

> **Truco:** $(\operatorname{sen} x \pm \cos x)^2 = 1 \pm 2\operatorname{sen} x\cos x$. Con esto, **conociendo la suma o la diferencia, hallas el producto** $\operatorname{sen} x\cos x$, y con él casi todo lo demás.

@teoria Simplificación de expresiones
**Simplificar** es reescribir una expresión de forma más corta (a veces como un número). Receta que funciona casi siempre:

1. Pasa todas las razones a $\operatorname{sen} x$ y $\cos x$ (cociente y recíprocas).
2. Efectúa las operaciones de fracciones y factoriza.
3. Usa $\operatorname{sen}^2x + \cos^2x = 1$ (o sus despejes) para cancelar.

> **Ejemplo:** simplifica $(\sec x - \cos x)\cot x$.
> $\sec x - \cos x = \dfrac{1}{\cos x} - \cos x = \dfrac{1 - \cos^2x}{\cos x} = \dfrac{\operatorname{sen}^2x}{\cos x}$. Entonces $\dfrac{\operatorname{sen}^2x}{\cos x} \cdot \dfrac{\cos x}{\operatorname{sen} x} = \operatorname{sen} x$.

> **Ojo:** nunca «simplifiques» $\operatorname{sen} x$ con $x$, ni $\dfrac{\operatorname{sen} x + \cos x}{\cos x}$ cancelando los cosenos. Solo se cancelan **factores**, no sumandos.

@teoria Problemas condicionales
Son los del tipo «**si** [condición], **calcula** [expresión]». El método es **llevar la condición hacia lo que piden** con una identidad. Los cuatro patrones más usados:

| Condición | Se obtiene |
|---|---|
| $\operatorname{sen} x + \cos x = a$ | $\operatorname{sen} x\cos x = \dfrac{a^2 - 1}{2}$ |
| $\operatorname{sen} x - \cos x = b$ | $\operatorname{sen} x\cos x = \dfrac{1 - b^2}{2}$ |
| $\sec x + \tan x = m$ | $\sec x - \tan x = \dfrac{1}{m}$ (por $\sec^2 - \tan^2 = 1$) |
| $\tan x + \cot x = k$ | $\operatorname{sen} x\cos x = \dfrac{1}{k}$ |

Cuando la condición es una razón con ángulo agudo (o con cuadrante), el **triángulo imaginario** del tema anterior también sirve.

> **Ejemplo:** si $\operatorname{sen} x + \cos x = \dfrac{6}{5}$, entonces $\operatorname{sen} x\cos x = \dfrac{\frac{36}{25} - 1}{2} = \dfrac{11}{50}$. Y como $\tan x + \cot x = \dfrac{1}{\operatorname{sen} x\cos x}$, vale $\dfrac{50}{11}$.

> **Truco:** para las expresiones $\operatorname{sen}^3 \pm \cos^3$ usa productos notables: $\operatorname{sen}^3x - \cos^3x = (\operatorname{sen} x - \cos x)(1 + \operatorname{sen} x\cos x)$.

@formulas
- $\operatorname{sen} x\csc x = \cos x\sec x = \tan x\cot x = 1$ $\qquad$ $\tan x = \dfrac{\operatorname{sen} x}{\cos x}$, $\ \cot x = \dfrac{\cos x}{\operatorname{sen} x}$
- $\operatorname{sen}^2x + \cos^2x = 1$ $\qquad$ $1 + \tan^2x = \sec^2x$ $\qquad$ $1 + \cot^2x = \csc^2x$
- $\tan x + \cot x = \sec x\csc x$ $\qquad$ $\sec^2x + \csc^2x = \sec^2x\csc^2x$
- $\operatorname{sen}^4x + \cos^4x = 1 - 2\operatorname{sen}^2x\cos^2x$ $\qquad$ $\operatorname{sen}^6x + \cos^6x = 1 - 3\operatorname{sen}^2x\cos^2x$
- $(\operatorname{sen} x \pm \cos x)^2 = 1 \pm 2\operatorname{sen} x\cos x$ $\qquad$ $(\sec x + \tan x)(\sec x - \tan x) = 1$
- $\operatorname{sen}^3x \pm \cos^3x = (\operatorname{sen} x \pm \cos x)(1 \mp \operatorname{sen} x\cos x)$

@errores
- Escribir $\operatorname{sen}^2x + \cos^2x = 0$ o $\sec^2x = 1 - \tan^2x$ (el signo correcto es $+$: $\sec^2x = 1 + \tan^2x$).
- Cancelar sumandos en lugar de factores.
- Confundir $\operatorname{sen}^2x$ con $\operatorname{sen}(x^2)$ o con $2\operatorname{sen} x$.
- Olvidar el doble producto al desarrollar $(\operatorname{sen} x + \cos x)^2$.
- Escribir $\operatorname{sen}^4x + \cos^4x = 1 - \operatorname{sen}^2x\cos^2x$ (falta el 2).
- Despejar $\cos x = \sqrt{1 - \operatorname{sen}^2x}$ sin pensar en el signo del cuadrante.
- Pasar a seno y coseno solo una parte de la expresión y dejar las demás razones sin convertir.

@ejemplo De la teoría al ejercicio: simplificar
@q
Simplifica $E = (\sec x - \cos x)(\csc x - \operatorname{sen} x)(\tan x + \cot x)$.
@idea
Es una expresión con varias razones: se aplica la receta de **Simplificación de expresiones**: pasar a seno y coseno, factorizar y usar $\operatorname{sen}^2 + \cos^2 = 1$. El tercer factor es una identidad auxiliar.
@trad
Primer factor: $\sec x - \cos x = \dfrac{1 - \cos^2x}{\cos x} = \dfrac{\operatorname{sen}^2x}{\cos x}$.

Segundo factor: $\csc x - \operatorname{sen} x = \dfrac{1 - \operatorname{sen}^2x}{\operatorname{sen} x} = \dfrac{\cos^2x}{\operatorname{sen} x}$.

Tercer factor: $\tan x + \cot x = \dfrac{\operatorname{sen}^2x + \cos^2x}{\operatorname{sen} x\cos x} = \dfrac{1}{\operatorname{sen} x\cos x}$.

Multiplica:

$$E = \frac{\operatorname{sen}^2x}{\cos x} \cdot \frac{\cos^2x}{\operatorname{sen} x} \cdot \frac{1}{\operatorname{sen} x\cos x} = \frac{\operatorname{sen}^2x\cos^2x}{\operatorname{sen}^2x\cos^2x} = 1$$

**Respuesta: $E = 1$.**
@fast
Memoriza los tres «clásicos»: $\sec x - \cos x = \dfrac{\operatorname{sen}^2x}{\cos x}$, $\ \csc x - \operatorname{sen} x = \dfrac{\cos^2x}{\operatorname{sen} x}$ y $\tan x + \cot x = \sec x\csc x$. El producto de los dos primeros es $\operatorname{sen} x\cos x$, que cancela con el tercero.

@ejemplo De la teoría al ejercicio: condicional con seno más coseno
@q
Si $\operatorname{sen} x + \cos x = \dfrac{6}{5}$, calcula $\operatorname{sen} x\cos x$ y $\tan x + \cot x$.
@idea
La condición es una **suma** $\operatorname{sen} x + \cos x$: se eleva al cuadrado (tarjeta *Problemas condicionales*) para que aparezca el producto $\operatorname{sen} x\cos x$. Después $\tan x + \cot x$ es una identidad auxiliar.
@trad
Eleva al cuadrado la condición:

$$(\operatorname{sen} x + \cos x)^2 = \frac{36}{25} \quad\Rightarrow\quad 1 + 2\operatorname{sen} x\cos x = \frac{36}{25}$$

$$2\operatorname{sen} x\cos x = \frac{11}{25} \quad\Rightarrow\quad \operatorname{sen} x\cos x = \frac{11}{50}$$

Como $\tan x + \cot x = \dfrac{\operatorname{sen}^2x + \cos^2x}{\operatorname{sen} x\cos x} = \dfrac{1}{\operatorname{sen} x\cos x}$:

$$\tan x + \cot x = \frac{50}{11}$$

**Respuesta: $\operatorname{sen} x\cos x = \dfrac{11}{50}$ y $\tan x + \cot x = \dfrac{50}{11}$.**
@fast
Fórmula directa: $\operatorname{sen} x\cos x = \dfrac{a^2 - 1}{2}$ con $a = \dfrac{6}{5}$ da $\dfrac{(36 - 25)/25}{2} = \dfrac{11}{50}$. Y $\tan x + \cot x$ es siempre el inverso de $\operatorname{sen} x\cos x$.

@ejemplo De la teoría al ejercicio: identidades auxiliares
@q
Simplifica $E = \dfrac{\operatorname{sen}^4x + \cos^4x - 1}{\operatorname{sen}^2x\cos^2x}$.
@idea
Aparecen **cuartas potencias** de seno y coseno: se usa la identidad auxiliar $\operatorname{sen}^4x + \cos^4x = 1 - 2\operatorname{sen}^2x\cos^2x$ (tarjeta *Identidades auxiliares*).
@trad
Reemplaza el numerador con la identidad:

$$\operatorname{sen}^4x + \cos^4x - 1 = (1 - 2\operatorname{sen}^2x\cos^2x) - 1 = -2\operatorname{sen}^2x\cos^2x$$

Entonces:

$$E = \frac{-2\operatorname{sen}^2x\cos^2x}{\operatorname{sen}^2x\cos^2x} = -2$$

**Respuesta: $E = -2$.**
@fast
Sustituye un valor cómodo: $x = 45^\circ$, donde $\operatorname{sen} x = \cos x = \dfrac{\sqrt{2}}{2}$. Entonces $\operatorname{sen}^4 + \cos^4 = \dfrac{1}{4} + \dfrac{1}{4} = \dfrac{1}{2}$ y $\operatorname{sen}^2\cos^2 = \dfrac{1}{4}$, luego $E = \dfrac{\frac{1}{2} - 1}{\frac{1}{4}} = -2$.

@ejercicio
id: tr-identidades-e01
nivel: 1
diag: si
@q
Simplifica $E = \operatorname{sen} x \cdot \sec x \cdot \cot x$.
@opts
A) $\operatorname{sen} x$
B) $1$
C) $\cos x$
D) $\tan x$
E) $2$
@ans B
@idea
Aparecen razones distintas multiplicadas: se pasa todo a seno y coseno con las **identidades recíprocas y por cociente**, y los factores se cancelan.
@trad
Reemplaza $\sec x = \dfrac{1}{\cos x}$ y $\cot x = \dfrac{\cos x}{\operatorname{sen} x}$:

$$E = \operatorname{sen} x \cdot \frac{1}{\cos x} \cdot \frac{\cos x}{\operatorname{sen} x} = 1$$

**Respuesta: $1$ (B).**
@fast
$\operatorname{sen} x$ y $\cot x$ no son recíprocas, pero $\operatorname{sen} x \cdot \cot x = \cos x$, y $\cos x \cdot \sec x = 1$. Resultado: $1$.

@ejercicio
id: tr-identidades-e02
nivel: 1
@q
Reduce $E = \sec^2x - \tan^2x + \csc^2x - \cot^2x$.
@opts
A) $0$
B) $1$
C) $3$
D) $4$
E) $2$
@ans E
@idea
Son **identidades pitagóricas** en su forma de diferencia: $\sec^2x - \tan^2x = 1$ y $\csc^2x - \cot^2x = 1$.
@trad
De $1 + \tan^2x = \sec^2x$ se despeja $\sec^2x - \tan^2x = 1$. De $1 + \cot^2x = \csc^2x$ se despeja $\csc^2x - \cot^2x = 1$.

$$E = 1 + 1 = 2$$

**Respuesta: $2$ (E).**
@fast
Cada par «razón² − corazón²» con la misma letra (sec–tan, csc–cot) vale $1$. Hay dos pares: $2$.

@ejercicio
id: tr-identidades-e03
nivel: 2
diag: si
@q
Si $\operatorname{sen} x + \cos x = \dfrac{7}{5}$, calcula $\csc x \cdot \sec x$.
@opts
A) $\dfrac{25}{12}$
B) $\dfrac{12}{25}$
C) $\dfrac{7}{5}$
D) $\dfrac{5}{7}$
E) $\dfrac{24}{25}$
@ans A
@idea
La condición es una **suma** de seno y coseno: se eleva al cuadrado para hallar $\operatorname{sen} x\cos x$. Lo pedido es $\csc x\sec x = \dfrac{1}{\operatorname{sen} x\cos x}$ (recíprocas).
@trad
Eleva al cuadrado:

$$(\operatorname{sen} x + \cos x)^2 = \frac{49}{25} \quad\Rightarrow\quad 1 + 2\operatorname{sen} x\cos x = \frac{49}{25} \quad\Rightarrow\quad \operatorname{sen} x\cos x = \frac{12}{25}$$

Entonces:

$$\csc x \cdot \sec x = \frac{1}{\operatorname{sen} x} \cdot \frac{1}{\cos x} = \frac{1}{\operatorname{sen} x\cos x} = \frac{25}{12}$$

**Respuesta: $\dfrac{25}{12}$ (A).** La alternativa B es el producto $\operatorname{sen} x\cos x$ sin invertir.
@fast
$\operatorname{sen} x\cos x = \dfrac{a^2 - 1}{2} = \dfrac{\frac{49}{25} - 1}{2} = \dfrac{12}{25}$. Se piden las inversas: $\dfrac{25}{12}$. (Los valores son $\operatorname{sen} x = \frac{3}{5}$ y $\cos x = \frac{4}{5}$, o al revés.)

@ejercicio
id: tr-identidades-e04
nivel: 2
@q
Simplifica $E = (\operatorname{sen} x + \cos x)(\tan x + \cot x)$.
@opts
A) $\operatorname{sen} x + \cos x$
B) $\tan x + \cot x$
C) $1$
D) $\sec x + \csc x$
E) $2$
@ans D
@idea
Se aplica **Identidades auxiliares**: $\tan x + \cot x = \dfrac{1}{\operatorname{sen} x\cos x}$. Luego se reparte y se simplifica.
@trad
Pasa a seno y coseno:

$$\tan x + \cot x = \frac{\operatorname{sen}^2x + \cos^2x}{\operatorname{sen} x\cos x} = \frac{1}{\operatorname{sen} x\cos x}$$

$$E = \frac{\operatorname{sen} x + \cos x}{\operatorname{sen} x\cos x} = \frac{\operatorname{sen} x}{\operatorname{sen} x\cos x} + \frac{\cos x}{\operatorname{sen} x\cos x} = \frac{1}{\cos x} + \frac{1}{\operatorname{sen} x} = \sec x + \csc x$$

**Respuesta: $\sec x + \csc x$ (D).**
@fast
Prueba con $x = 45^\circ$: $E = \sqrt{2}\cdot 2 = 2\sqrt{2}$. Solo $\sec 45^\circ + \csc 45^\circ = \sqrt{2} + \sqrt{2} = 2\sqrt{2}$ coincide (A da $\sqrt{2}$, B da $2$, C y E son $1$ y $2$).

@ejercicio
id: tr-identidades-e05
nivel: 2
@q
Si $\tan x + \cot x = 4$, calcula $\operatorname{sen}^4x + \cos^4x$.
@opts
A) $\dfrac{1}{2}$
B) $\dfrac{3}{4}$
C) $\dfrac{7}{8}$
D) $\dfrac{15}{16}$
E) $\dfrac{1}{8}$
@ans C
@idea
Dos identidades auxiliares encadenadas: $\tan x + \cot x = \dfrac{1}{\operatorname{sen} x\cos x}$ da el producto, y $\operatorname{sen}^4x + \cos^4x = 1 - 2\operatorname{sen}^2x\cos^2x$ da lo pedido.
@trad
Como $\tan x + \cot x = \dfrac{1}{\operatorname{sen} x\cos x} = 4$, se tiene $\operatorname{sen} x\cos x = \dfrac{1}{4}$.

Entonces $\operatorname{sen}^2x\cos^2x = \dfrac{1}{16}$ y:

$$\operatorname{sen}^4x + \cos^4x = 1 - 2 \cdot \frac{1}{16} = 1 - \frac{1}{8} = \frac{7}{8}$$

**Respuesta: $\dfrac{7}{8}$ (C).** Si olvidas el 2 saldría $\dfrac{15}{16}$ (D); si no elevas al cuadrado el producto, $\dfrac{1}{2}$ (A).
@fast
Cadena rápida: producto $= \dfrac{1}{4}$, producto al cuadrado $= \dfrac{1}{16}$, y $1 - 2\left(\dfrac{1}{16}\right) = \dfrac{7}{8}$.

@ejercicio
id: tr-identidades-e06
nivel: 2
@q
Si $x$ es un ángulo agudo y $\sec x + \tan x = 3$, calcula $\operatorname{sen} x$.
@opts
A) $\dfrac{3}{5}$
B) $\dfrac{4}{5}$
C) $\dfrac{5}{3}$
D) $\dfrac{4}{3}$
E) $\dfrac{5}{4}$
@ans B
@idea
Se aplica $(\sec x + \tan x)(\sec x - \tan x) = 1$ (de $\sec^2x - \tan^2x = 1$): conocida la suma, se obtiene la diferencia y se resuelve el sistema.
@trad
Como $\sec x + \tan x = 3$, entonces $\sec x - \tan x = \dfrac{1}{3}$.

Suma las dos igualdades: $2\sec x = 3 + \dfrac{1}{3} = \dfrac{10}{3}$, luego $\sec x = \dfrac{5}{3}$.

Resta: $2\tan x = 3 - \dfrac{1}{3} = \dfrac{8}{3}$, luego $\tan x = \dfrac{4}{3}$.

$$\operatorname{sen} x = \frac{\tan x}{\sec x} = \frac{4/3}{5/3} = \frac{4}{5}$$

**Respuesta: $\dfrac{4}{5}$ (B).** Las alternativas C y D son $\sec x$ y $\tan x$.
@fast
Con $\sec x = \dfrac{5}{3}$ el triángulo es $3\text{-}4\text{-}5$ (hipotenusa 5, cateto adyacente 3). El cateto opuesto es 4, y $\operatorname{sen} x = \dfrac{4}{5}$.

@ejercicio
id: tr-identidades-e07
nivel: 3
@q
Si $\operatorname{sen} x - \cos x = \dfrac{1}{2}$, calcula $\operatorname{sen}^3x - \cos^3x$.
@opts
A) $\dfrac{5}{16}$
B) $\dfrac{3}{8}$
C) $\dfrac{1}{2}$
D) $\dfrac{7}{8}$
E) $\dfrac{11}{16}$
@ans E
@idea
Hay una **diferencia de cubos**: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. Con $a^2 + b^2 = 1$ solo falta $\operatorname{sen} x\cos x$, que sale de elevar al cuadrado la condición.
@trad
Eleva al cuadrado: $(\operatorname{sen} x - \cos x)^2 = \dfrac{1}{4}$, es decir, $1 - 2\operatorname{sen} x\cos x = \dfrac{1}{4}$, de donde $\operatorname{sen} x\cos x = \dfrac{3}{8}$.

Factoriza la diferencia de cubos:

$$\operatorname{sen}^3x - \cos^3x = (\operatorname{sen} x - \cos x)(\operatorname{sen}^2x + \operatorname{sen} x\cos x + \cos^2x) = (\operatorname{sen} x - \cos x)(1 + \operatorname{sen} x\cos x)$$

$$= \frac{1}{2}\left(1 + \frac{3}{8}\right) = \frac{1}{2} \cdot \frac{11}{8} = \frac{11}{16}$$

**Respuesta: $\dfrac{11}{16}$ (E).** La alternativa A sale de usar $1 - \operatorname{sen} x\cos x$ (error de signo).
@fast
Fórmula directa del tema: $\operatorname{sen} x\cos x = \dfrac{1 - b^2}{2} = \dfrac{1 - \frac{1}{4}}{2} = \dfrac{3}{8}$. Luego $b\,(1 + \operatorname{sen} x\cos x) = \dfrac{1}{2} \cdot \dfrac{11}{8}$.

@ejercicio
id: tr-identidades-e08
nivel: 3
@q
Simplifica $E = \dfrac{\operatorname{sen}^6x + \cos^6x - 1}{\operatorname{sen}^4x + \cos^4x - 1}$.
@opts
A) $\dfrac{3}{2}$
B) $\dfrac{2}{3}$
C) $1$
D) $3$
E) $2$
@ans A
@idea
Aparecen **sextas y cuartas potencias** de seno y coseno: se usan las identidades auxiliares $\operatorname{sen}^6 + \cos^6 = 1 - 3\operatorname{sen}^2\cos^2$ y $\operatorname{sen}^4 + \cos^4 = 1 - 2\operatorname{sen}^2\cos^2$.
@trad
Numerador: $\operatorname{sen}^6x + \cos^6x - 1 = (1 - 3\operatorname{sen}^2x\cos^2x) - 1 = -3\operatorname{sen}^2x\cos^2x$.

Denominador: $\operatorname{sen}^4x + \cos^4x - 1 = (1 - 2\operatorname{sen}^2x\cos^2x) - 1 = -2\operatorname{sen}^2x\cos^2x$.

$$E = \frac{-3\operatorname{sen}^2x\cos^2x}{-2\operatorname{sen}^2x\cos^2x} = \frac{3}{2}$$

**Respuesta: $\dfrac{3}{2}$ (A).** La alternativa B invierte la fracción.
@fast
Con $x = 45^\circ$: $\operatorname{sen}^2\cos^2 = \dfrac{1}{4}$. Numerador: $\dfrac{1}{8} + \dfrac{1}{8} - 1 = -\dfrac{3}{4}$. Denominador: $\dfrac{1}{4} + \dfrac{1}{4} - 1 = -\dfrac{1}{2}$. Cociente: $\dfrac{3}{2}$.
