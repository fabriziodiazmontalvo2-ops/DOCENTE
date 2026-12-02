@ejercicio
id: tr-identidades-r01
tema: tr-identidades
nivel: 3
@q
Simplifica
$$E = (\sec x - \cos x)(\csc x - \operatorname{sen}x)(\tan x + \cot x)$$
@opts
A) $\operatorname{sen}x\cos x$
B) $2$
C) $\sec x\csc x$
D) $0$
E) $1$
@ans E
@idea
Tarjetas «Identidades recíprocas y por cociente» e «Identidades pitagóricas»: cada paréntesis con diferencia se convierte en una sola fracción y el numerador es una identidad pitagórica. Lo delata el patrón $\sec x - \cos x$ y $\csc x - \operatorname{sen}x$.
@pista
Escribe todo en senos y cosenos: $\sec x - \cos x = \dfrac{1 - \cos^2x}{\cos x}$.
@trad
$\sec x - \cos x = \dfrac{1 - \cos^2x}{\cos x} = \dfrac{\operatorname{sen}^2x}{\cos x}$ y $\csc x - \operatorname{sen}x = \dfrac{1 - \operatorname{sen}^2x}{\operatorname{sen}x} = \dfrac{\cos^2x}{\operatorname{sen}x}$.

Producto de los dos: $\dfrac{\operatorname{sen}^2x}{\cos x}\cdot\dfrac{\cos^2x}{\operatorname{sen}x} = \operatorname{sen}x\cos x$.

Además $\tan x + \cot x = \dfrac{\operatorname{sen}^2x + \cos^2x}{\operatorname{sen}x\cos x} = \dfrac{1}{\operatorname{sen}x\cos x}$.

$E = \operatorname{sen}x\cos x\cdot\dfrac{1}{\operatorname{sen}x\cos x} = 1$.

**Respuesta: $1$ (E).**
@fast
Prueba un valor: $x = 45^\circ$. $\sec - \cos = \sqrt2 - \dfrac{\sqrt2}{2} = \dfrac{\sqrt2}{2}$, igual el otro paréntesis, y $\tan + \cot = 2$: $E = \dfrac{1}{2}\cdot 2 = 1$. (Con $x = 45^\circ$, $\operatorname{sen}x\cos x = \dfrac12$ y $\sec x\csc x = 2$, así que las alternativas A y C quedan descartadas.) **Respuesta: $1$ (E).**

@ejercicio
id: tr-identidades-r02
tema: tr-identidades
nivel: 5
@q
Si $x$ es un ángulo agudo que cumple $\operatorname{sen}x + \operatorname{sen}^2x = 1$, calcula $E = \tan^2x + \cot^2x$.
@opts
A) $\sqrt{5}$
B) $3$
C) $2\sqrt{5}$
D) $5$
E) $2$
@ans A
@idea
Tarjeta «Problemas condicionales»: el dato $\operatorname{sen}x + \operatorname{sen}^2x = 1$ se reescribe con la identidad pitagórica como $\operatorname{sen}x = 1 - \operatorname{sen}^2x = \cos^2x$. Eso permite expresar $\tan^2 x$ y $\cot^2 x$ solo con $\operatorname{sen}x$.
@pista
De $\operatorname{sen}x = \cos^2x$, escribe $\tan^2x = \dfrac{\operatorname{sen}^2x}{\cos^2x}$ y $\cot^2x$ en función de $s = \operatorname{sen}x$.
@trad
Sea $s = \operatorname{sen}x$. Como $s = 1 - s^2 = \cos^2x$:

$\tan^2x = \dfrac{s^2}{s} = s$ y $\cot^2x = \dfrac{s}{s^2} = \dfrac{1}{s}$. Entonces $E = s + \dfrac{1}{s}$.

La condición $s^2 + s = 1$, dividida entre $s$, da $s + 1 = \dfrac{1}{s}$, es decir $\dfrac{1}{s} - s = 1$.

Eleva al cuadrado: $\left(s + \dfrac{1}{s}\right)^2 = \left(\dfrac{1}{s} - s\right)^2 + 4 = 1 + 4 = 5$.

Como $E > 0$, $E = \sqrt{5}$.

**Respuesta: $\sqrt{5}$ (A).**
@fast
Con $s = \dfrac{\sqrt5 - 1}{2} \approx 0{,}618$: $\tan^2x = s \approx 0{,}618$ y $\cot^2x = \dfrac1s \approx 1{,}618$; la suma es $2{,}236 = \sqrt{5}$. El truco algebraico es $(a + b)^2 = (a - b)^2 + 4ab$ con $ab = 1$. **Respuesta: $\sqrt{5}$ (A).**

@ejercicio
id: tr-identidades-r03
tema: tr-identidades
nivel: 6
@q
Si $x$ es agudo y $\operatorname{sen}x + \cos x = \dfrac{\sqrt{6}}{2}$, calcula
$$E = (\operatorname{sen}^6x + \cos^6x)(\tan x + \cot x)$$
@opts
A) $\dfrac{13}{16}$
B) $3$
C) $4$
D) $\dfrac{13}{4}$
E) $\dfrac{13}{2}$
@ans D
@idea
Tarjetas «Identidades auxiliares» y «Problemas condicionales»: $\operatorname{sen}^6x + \cos^6x = 1 - 3\operatorname{sen}^2x\cos^2x$ y $\tan x + \cot x = \dfrac{1}{\operatorname{sen}x\cos x}$. Las dos dependen solo de $p = \operatorname{sen}x\cos x$, que se saca elevando el dato al cuadrado.
@pista
Eleva al cuadrado $\operatorname{sen}x + \cos x = \dfrac{\sqrt6}{2}$ para obtener $p = \operatorname{sen}x\cos x$.
@trad
$(\operatorname{sen}x + \cos x)^2 = 1 + 2p = \dfrac{6}{4} = \dfrac{3}{2}$, luego $p = \dfrac{1}{4}$.

$\operatorname{sen}^6x + \cos^6x = 1 - 3p^2 = 1 - \dfrac{3}{16} = \dfrac{13}{16}$.

$\tan x + \cot x = \dfrac{1}{p} = 4$.

$E = \dfrac{13}{16}\cdot 4 = \dfrac{13}{4}$.

**Respuesta: $\dfrac{13}{4}$ (D).**
@fast
Todo depende de $p$: $E = \dfrac{1 - 3p^2}{p}$ con $p = \dfrac14$: $\dfrac{13/16}{1/4} = \dfrac{13}{4}$. Cuidado con la alternativa A: es solo $\operatorname{sen}^6 + \cos^6$ sin multiplicar por $\tan + \cot$. **Respuesta: $\dfrac{13}{4}$ (D).**

@ejercicio
id: tr-identidades-r04
tema: tr-identidades
nivel: 6
@q
Halla el valor mínimo de $E = 9\sec^2x + 4\csc^2x$, para $x$ agudo.
@opts
A) $13$
B) $25$
C) $24$
D) $36$
E) $12$
@ans B
@idea
Tarjeta «Identidades pitagóricas»: $\sec^2x = 1 + \tan^2x$ y $\csc^2x = 1 + \cot^2x$ convierten $E$ en una suma con $\tan^2x$ y $\cot^2x$, cuyo producto es $1$. Con la desigualdad entre media aritmética y geométrica (de Álgebra), una suma de dos términos de producto constante tiene mínimo.
@pista
Escribe $E = 13 + 9\tan^2x + 4\cot^2x$ y aplica $a + b \ge 2\sqrt{ab}$.
@trad
$E = 9(1 + \tan^2x) + 4(1 + \cot^2x) = 13 + 9\tan^2x + 4\cot^2x$.

Con $a = 9\tan^2x$ y $b = 4\cot^2x$: $a + b \ge 2\sqrt{ab} = 2\sqrt{36\tan^2x\cot^2x} = 2\cdot 6 = 12$.

El mínimo se alcanza cuando $a = b$: $9\tan^2x = 4\cot^2x \Rightarrow \tan^4x = \dfrac{4}{9} \Rightarrow \tan^2x = \dfrac{2}{3}$, valor posible para un agudo.

$E_{\min} = 13 + 12 = 25$.

**Respuesta: $25$ (B).**
@fast
Si $\tan^2x = \dfrac{2}{3}$: $\sec^2x = \dfrac{5}{3}$ y $\csc^2x = 1 + \dfrac{3}{2} = \dfrac{5}{2}$, entonces $E = 9\cdot\dfrac53 + 4\cdot\dfrac52 = 15 + 10 = 25$. Se reconoce el mínimo porque $9\tan^2x\cdot 4\cot^2x = 36$ es constante. **Respuesta: $25$ (B).**
