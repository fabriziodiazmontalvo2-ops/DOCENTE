@ejercicio
id: tr-ecuaciones-r01
tema: tr-ecuaciones
nivel: 3
@q
Halla la suma de todas las soluciones de la ecuación $2\operatorname{sen}^2x - \operatorname{sen}x - 1 = 0$ en el intervalo $[0;\ 2\pi]$.
@opts
A) $3\pi$
B) $4\pi$
C) $\dfrac{7\pi}{2}$
D) $\dfrac{5\pi}{2}$
E) $\dfrac{9\pi}{2}$
@ans C
@idea
Tarjeta «Ecuaciones en un intervalo y con ángulo doble»: la ecuación es cuadrática en $\operatorname{sen}x$; se factoriza y cada factor da una ecuación básica («Ecuaciones trigonométricas básicas») que se resuelve en la vuelta $[0;\ 2\pi]$.
@pista
Factoriza con $u = \operatorname{sen}x$: $2u^2 - u - 1 = (2u + 1)(u - 1)$.
@trad
$(2\operatorname{sen}x + 1)(\operatorname{sen}x - 1) = 0$.

- $\operatorname{sen}x = 1 \Rightarrow x = \dfrac{\pi}{2}$.
- $\operatorname{sen}x = -\dfrac{1}{2}$: el seno es negativo en el III y IV cuadrante, con referencia $\dfrac{\pi}{6}$: $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$ y $x = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.

Suma: $\dfrac{\pi}{2} + \dfrac{7\pi}{6} + \dfrac{11\pi}{6} = \dfrac{\pi}{2} + 3\pi = \dfrac{7\pi}{2}$.

**Respuesta: $\dfrac{7\pi}{2}$ (C).**
@fast
Las dos soluciones del tercer y cuarto cuadrante suman $\dfrac{7\pi}{6} + \dfrac{11\pi}{6} = 3\pi$ (simétricas respecto de $\dfrac{3\pi}{2}$) y la otra es $\dfrac{\pi}{2}$. Total $\dfrac{7\pi}{2}$. **Respuesta: $\dfrac{7\pi}{2}$ (C).**

@ejercicio
id: tr-ecuaciones-r02
tema: tr-ecuaciones
nivel: 5
@q
Los lados de un triángulo miden $3$, $5$ y $7$. ¿Cuánto mide el radio de la circunferencia que pasa por sus tres vértices?
@opts
A) $\dfrac{7}{2}$
B) $\dfrac{7\sqrt{3}}{3}$
C) $7\sqrt{3}$
D) $\dfrac{7}{3}$
E) $\dfrac{14\sqrt{3}}{3}$
@ans B
@idea
Tarjetas «Ley de cosenos» y «Ley de senos»: $\dfrac{a}{\operatorname{sen}A} = 2R$. Para usar la ley de senos falta un ángulo, y los tres lados lo dan con la ley de cosenos; conviene el ángulo opuesto al lado mayor, $7$.
@pista
Halla $\cos C$ con $c = 7$: $c^2 = a^2 + b^2 - 2ab\cos C$.
@trad
Ley de cosenos: $7^2 = 3^2 + 5^2 - 2\cdot 3\cdot 5\cos C \Rightarrow 49 = 34 - 30\cos C \Rightarrow \cos C = -\dfrac{1}{2}$, así que $C = 120^\circ$.

Ley de senos: $\dfrac{7}{\operatorname{sen}120^\circ} = 2R \Rightarrow 2R = \dfrac{7}{\sqrt{3}/2} = \dfrac{14}{\sqrt{3}}$.

$R = \dfrac{7}{\sqrt{3}} = \dfrac{7\sqrt{3}}{3}$.

El distractor E es $2R$ (olvidar dividir entre $2$).

**Respuesta: $\dfrac{7\sqrt{3}}{3}$ (B).**
@fast
Un triángulo $3$-$5$-$7$ tiene un ángulo de $120^\circ$ opuesto al $7$ (es un modelo conocido: $7^2 = 3^2 + 5^2 + 3\cdot 5$). Entonces $R = \dfrac{7}{2\operatorname{sen}120^\circ} = \dfrac{7}{\sqrt{3}}$. **Respuesta: $\dfrac{7\sqrt{3}}{3}$ (B).**

@ejercicio
id: tr-ecuaciones-r03
tema: tr-ecuaciones
nivel: 6
@q
Halla la suma de todas las soluciones de la ecuación
$$\operatorname{sen}3x + \operatorname{sen}x = \cos x$$
en el intervalo $[0;\ 2\pi]$.
@opts
A) $3\pi$
B) $4\pi$
C) $6\pi$
D) $5\pi$
E) $\dfrac{7\pi}{2}$
@ans D
@idea
Tarjeta «Ecuaciones en un intervalo y con ángulo doble»: con la transformación de suma de senos en producto, $\operatorname{sen}3x + \operatorname{sen}x = 2\operatorname{sen}2x\cos x$ deja el factor común $\cos x$ a ambos lados. Dividir entre $\cos x$ pierde las soluciones de $\cos x = 0$; hay que **factorizar**, no simplificar.
@pista
Convierte la suma de senos en producto y pasa todo a un lado: $\cos x\,(2\operatorname{sen}2x - 1) = 0$.
@trad
$\operatorname{sen}3x + \operatorname{sen}x = 2\operatorname{sen}2x\cos x$. La ecuación queda $2\operatorname{sen}2x\cos x - \cos x = 0$, es decir

$$\cos x\,(2\operatorname{sen}2x - 1) = 0$$

**Caso $\cos x = 0$:** $x = \dfrac{\pi}{2}$ y $x = \dfrac{3\pi}{2}$. Suman $2\pi$.

**Caso $\operatorname{sen}2x = \dfrac{1}{2}$:** como $x \in [0;\ 2\pi]$, $2x \in [0;\ 4\pi]$ y $2x = \dfrac{\pi}{6},\ \dfrac{5\pi}{6},\ \dfrac{13\pi}{6},\ \dfrac{17\pi}{6}$, de modo que $x = \dfrac{\pi}{12},\ \dfrac{5\pi}{12},\ \dfrac{13\pi}{12},\ \dfrac{17\pi}{12}$. Suman $\dfrac{36\pi}{12} = 3\pi$.

Ninguna solución se repite. Suma total: $2\pi + 3\pi = 5\pi$.

**Respuesta: $5\pi$ (D).**
@fast
Son $6$ soluciones. Si divides entre $\cos x$ pierdes $\dfrac{\pi}{2}$ y $\dfrac{3\pi}{2}$ y obtienes $3\pi$ (A). Las cuatro de $\operatorname{sen}2x = \dfrac12$ se agrupan en parejas simétricas que suman $\dfrac{3\pi}{2}$ cada una ($\dfrac{\pi}{12} + \dfrac{17\pi}{12} = \dfrac{3\pi}{2}$ y $\dfrac{5\pi}{12} + \dfrac{13\pi}{12} = \dfrac{3\pi}{2}$). **Respuesta: $5\pi$ (D).**

@ejercicio
id: tr-ecuaciones-r04
tema: tr-ecuaciones
nivel: 6
@q
En un triángulo $ABC$ se cumple $\operatorname{sen}A = 2\operatorname{sen}B\cos C$. Si $BC = 10$ y el perímetro mide $36$, ¿cuánto mide su área?

@fig {"t":"geo","pts":{"A":[5,12],"B":[0,0],"C":[10,0]},"seg":[["A","B"],["B","C"],["C","A"]],"len":[["B","C","10"]],"w":280}
@opts
A) $60$
B) $65$
C) $50$
D) $78$
E) $120$
@ans A
@idea
Tarjeta «Ecuaciones trigonométricas básicas»: la condición del enunciado es una ecuación entre senos y cosenos de los ángulos del triángulo. Como en un triángulo $A = 180^\circ - (B + C)$, se tiene $\operatorname{sen}A = \operatorname{sen}(B + C)$. Al sustituir en la condición queda una ecuación trigonométrica básica, $\operatorname{sen}(B - C) = 0$, que obliga a $B = C$.
@pista
Desarrolla $\operatorname{sen}(B + C)$ y pasa todo a un lado.
@trad
$\operatorname{sen}A = \operatorname{sen}(B + C) = \operatorname{sen}B\cos C + \cos B\operatorname{sen}C$. Igualando con $2\operatorname{sen}B\cos C$:

$$\operatorname{sen}B\cos C - \cos B\operatorname{sen}C = 0 \Rightarrow \operatorname{sen}(B - C) = 0$$

Como $B - C$ está entre $-180^\circ$ y $180^\circ$, solo puede ser $B = C$: el triángulo es isósceles con $AB = AC$.

Perímetro: $10 + 2\,AB = 36 \Rightarrow AB = AC = 13$.

La altura sobre $BC$ cae en su punto medio: $h = \sqrt{13^2 - 5^2} = 12$.

$$\text{Área} = \dfrac{10\cdot 12}{2} = 60$$

**Respuesta: $60$ (A).**
@fast
$\operatorname{sen}A = 2\operatorname{sen}B\cos C$ equivale a $B = C$ (triángulo isósceles). Lados $13, 13, 10$: es dos triángulos $5$-$12$-$13$ unidos por el cateto $12$, área $= 2\cdot\dfrac{5\cdot 12}{2} = 60$. **Respuesta: $60$ (A).**
