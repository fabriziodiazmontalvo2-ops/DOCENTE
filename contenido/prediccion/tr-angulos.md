@ejercicio
id: tr-angulos-p01
tema: tr-angulos
nivel: 4
pred: 2027-I
@q
Si $S$, $C$ y $R$ son los números de grados sexagesimales, grados centesimales y radianes de un mismo ángulo positivo, y se cumple

$$\pi(2S - C) = (C - S)\left(\frac{25R^2}{\pi} + 10R\right)$$

determina la medida de dicho ángulo en radianes.
@opts
A) $\dfrac{\pi}{5}$ rad
B) $\dfrac{3\pi}{10}$ rad
C) $\dfrac{2\pi}{5}$ rad
D) $\dfrac{3\pi}{5}$ rad
E) $\dfrac{4\pi}{5}$ rad
@ans C
@idea
$S$, $C$ y $R$ miden el **mismo ángulo**, así que son proporcionales a $180$, $200$ y $\pi$: $\dfrac{S}{180} = \dfrac{C}{200} = \dfrac{R}{\pi} = k$. Al reemplazar, toda la condición queda en una sola incógnita $k$ y se resuelve una ecuación cuadrática.
@pista
Escribe $S = 180k$, $C = 200k$ y $R = \pi k$. ¿Cuánto valen $2S - C$ y $C - S$ en términos de $k$?
@trad
Por la fórmula de conversión, $S = 180k$, $C = 200k$ y $R = \pi k$, con $k > 0$ porque el ángulo es positivo.

Reemplaza cada parte de la condición:

$$2S - C = 160k,\qquad C - S = 20k,\qquad \frac{25R^2}{\pi} = 25\pi k^2,\qquad 10R = 10\pi k$$

La igualdad queda:

$$160\pi k = 20k\,(25\pi k^2 + 10\pi k)$$

Divide entre $20\pi k$ (no es cero):

$$8 = 25k^2 + 10k \;\Rightarrow\; 25k^2 + 10k - 8 = 0 \;\Rightarrow\; (5k - 2)(5k + 4) = 0$$

Como $k > 0$, se toma $k = \dfrac{2}{5}$ (la raíz $k = -\dfrac45$ daría un ángulo negativo).

$$R = \pi k = \frac{2\pi}{5}$$

Comprobación: el ángulo mide $72^\circ$, o sea $S = 72$ y $C = 80$. El primer miembro es $\pi(144 - 80) = 64\pi$ y el segundo, $8\,(4\pi + 4\pi) = 64\pi$.

**Respuesta: $\dfrac{2\pi}{5}$ rad (C).**
@fast
Usa la forma reducida $S = 9n$, $C = 10n$, $R = \dfrac{\pi n}{20}$: entonces $2S - C = 8n$, $C - S = n$, $\dfrac{25R^2}{\pi} = \dfrac{\pi n^2}{16}$ y $10R = \dfrac{\pi n}{2}$.

$$8\pi n = n\left(\frac{\pi n^2}{16} + \frac{\pi n}{2}\right) \;\Rightarrow\; n^2 + 8n - 128 = 0 \;\Rightarrow\; (n + 16)(n - 8) = 0$$

Con $n = 8$: $R = \dfrac{8\pi}{20} = \dfrac{2\pi}{5}$.

@ejercicio
id: tr-angulos-p02
tema: tr-angulos
nivel: 3
pred: 2027-I
@q
Los ángulos interiores de un terreno triangular de Chupaca miden $\dfrac{n\pi}{9}$ rad, $(10n)^g$ y $(16n)^\circ$, según las mediciones de tres topógrafos que usaron sistemas distintos. ¿Cuánto mide el mayor de esos ángulos, en radianes?
@opts
A) $\dfrac{\pi}{5}$
B) $\dfrac{2\pi}{9}$
C) $\dfrac{16\pi}{45}$
D) $\dfrac{5\pi}{9}$
E) $\dfrac{4\pi}{9}$
@ans E
@idea
Para sumar ángulos hay que tenerlos en **un mismo sistema**. Se pasan los tres a grados sexagesimales con $\pi\text{ rad} = 180^\circ$ y $10^g = 9^\circ$, y se usa que los ángulos interiores de un triángulo suman $180^\circ$.
@pista
$\dfrac{\pi}{9}\text{ rad} = 20^\circ$ y $1^g = \dfrac{9}{10}$ de grado sexagesimal.
@trad
Convierte los dos primeros ángulos a grados sexagesimales:

$$\frac{n\pi}{9}\text{ rad} = \frac{n\pi}{9}\cdot\frac{180^\circ}{\pi} = 20n^\circ,\qquad (10n)^g = 10n\cdot\frac{9^\circ}{10} = 9n^\circ$$

Los tres ángulos interiores suman $180^\circ$:

$$20n + 9n + 16n = 180 \;\Rightarrow\; 45n = 180 \;\Rightarrow\; n = 4$$

Los ángulos miden $80^\circ$, $36^\circ$ y $64^\circ$ (suman $180^\circ$). El mayor es $80^\circ$:

$$80^\circ\cdot\frac{\pi}{180^\circ} = \frac{4\pi}{9}\text{ rad}$$

**Respuesta: $\dfrac{4\pi}{9}$ (E).**
