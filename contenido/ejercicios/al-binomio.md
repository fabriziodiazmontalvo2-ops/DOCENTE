@ejercicio
id: al-binomio-r01
tema: al-binomio
nivel: 3
@q
Si $\dbinom{n}{3} = 2\dbinom{n}{2}$, calcula $\dbinom{n+2}{4}$.
@opts
A) 70
B) 126
C) 210
D) 252
E) 120
@ans C
@idea
Tarjeta «Número combinatorio»: $\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$. El dato compara $\binom{n}{3}$ con $\binom{n}{2}$, y el cociente de dos combinatorios consecutivos se simplifica mucho; con $n$ hallado se evalúa el combinatorio pedido.
@pista
Divide ambos miembros entre $\binom{n}{2}$ y usa $\dfrac{\binom{n}{3}}{\binom{n}{2}} = \dfrac{n - 2}{3}$.
@trad
Escribe $\dbinom{n}{3} = \dfrac{n(n-1)(n-2)}{6}$ y $\dbinom{n}{2} = \dfrac{n(n-1)}{2}$.

El cociente es $\dfrac{n-2}{3}$. La condición dice que ese cociente vale 2: $\dfrac{n-2}{3} = 2$, luego $n = 8$.

Piden $\dbinom{10}{4} = \dfrac{10\cdot 9\cdot 8\cdot 7}{24} = 210$.

**Respuesta: 210 (C).**
@fast
Comprueba con $n = 8$: $\binom{8}{3} = 56$ y $2\binom{8}{2} = 2\cdot 28 = 56$. Luego $\binom{10}{4} = \dfrac{5040}{24} = 210$. **Respuesta: 210 (C).**

@ejercicio
id: al-binomio-r02
tema: al-binomio
nivel: 5
@q
Halla el coeficiente de $x^{4}$ en el desarrollo de
$$(1 + x)^{8}\,(1 - x)^{8}$$
@opts
A) 56
B) -28
C) 70
D) 28
E) 0
@ans D
@idea
Tarjeta «Binomio de Newton y término general»: desarrollar los dos binomios y multiplicar sería enorme; en cambio, los factores $(1 + x)$ y $(1 - x)$ elevados al mismo exponente se juntan como diferencia de cuadrados, $(1 + x)^{8}(1 - x)^{8} = (1 - x^{2})^{8}$, y ahí se aplica el término general.
@pista
Usa $a^{n}b^{n} = (ab)^{n}$ antes de aplicar Newton.
@trad
$(1 + x)^{8}(1 - x)^{8} = \big[(1 + x)(1 - x)\big]^{8} = (1 - x^{2})^{8}$.

Término general de $(1 - x^{2})^{8}$: $T_{k+1} = \dbinom{8}{k}(-x^{2})^{k} = \dbinom{8}{k}(-1)^{k}x^{2k}$.

Para $x^{4}$: $2k = 4$, es decir $k = 2$. El coeficiente es $\dbinom{8}{2}(-1)^{2} = 28$.

**Respuesta: 28 (D).**
@fast
Solo aparecen potencias pares de $x$, y $x^{4}$ corresponde a $k = 2$: $\binom{8}{2} = 28$, con signo $(-1)^{2} = +$. Cuidado con el distractor $-28$: sale de olvidar que $k$ es par. **Respuesta: 28 (D).**

@ejercicio
id: al-binomio-r03
tema: al-binomio
nivel: 6
@q
En el desarrollo de $(1 + x)^{n}$ los coeficientes de los términos de lugar 5, 6 y 7 están en progresión aritmética. Halla la suma de todos los valores posibles de $n$.
@opts
A) 14
B) 21
C) 7
D) 28
E) 35
@ans B
@idea
Tarjetas «Binomio de Newton y término general» y «Número combinatorio»: los términos de lugar 5, 6 y 7 tienen coeficientes $\binom{n}{4}$, $\binom{n}{5}$ y $\binom{n}{6}$. «Están en progresión aritmética» se escribe como que el central es el promedio, $2\binom{n}{5} = \binom{n}{4} + \binom{n}{6}$.
@pista
Divide la condición entre $\binom{n}{5}$ y usa $\dfrac{\binom{n}{4}}{\binom{n}{5}} = \dfrac{5}{n - 4}$ y $\dfrac{\binom{n}{6}}{\binom{n}{5}} = \dfrac{n - 5}{6}$.
@trad
El término de lugar $k + 1$ tiene coeficiente $\binom{n}{k}$, así que los lugares 5, 6 y 7 corresponden a $k = 4, 5, 6$.

Progresión aritmética: $2\binom{n}{5} = \binom{n}{4} + \binom{n}{6}$. Divide entre $\binom{n}{5}$:
$$2 = \frac{5}{n - 4} + \frac{n - 5}{6}$$

Multiplica por $6(n - 4)$: $12(n - 4) = 30 + (n - 5)(n - 4)$, es decir $12n - 48 = n^{2} - 9n + 50$.

Queda $n^{2} - 21n + 98 = 0$, o $(n - 7)(n - 14) = 0$. Entonces $n = 7$ o $n = 14$.

Comprobación: con $n = 7$, los coeficientes son $35,\ 21,\ 7$ (razón $-14$); con $n = 14$ son $1001,\ 2002,\ 3003$ (razón $1001$). Ambos son progresiones aritméticas.

Suma: $7 + 14 = 21$.

**Respuesta: 21 (B).**
@fast
Por Cardano, la ecuación $n^{2} - 21n + 98 = 0$ tiene suma de raíces $21$, sin necesidad de hallarlas. Lo importante es plantear bien la condición con razones de combinatorios consecutivos. Las dos raíces sirven porque ambas cumplen $n \ge 6$. **Respuesta: 21 (B).**

@ejercicio
id: al-binomio-r04
tema: al-binomio
nivel: 6
@q
¿Cuántos términos del desarrollo de $\left(\sqrt[3]{2} + \sqrt[4]{5}\right)^{100}$ son números racionales (enteros)?
@opts
A) 8
B) 10
C) 25
D) 17
E) 9
@ans E
@idea
Tarjeta «Binomio de Newton y término general»: el término de lugar $k + 1$ es $\binom{100}{k}\left(\sqrt[3]{2}\right)^{100-k}\left(\sqrt[4]{5}\right)^{k}$. Será entero cuando los exponentes fraccionarios $\dfrac{100 - k}{3}$ y $\dfrac{k}{4}$ sean enteros a la vez, y eso se convierte en un problema de múltiplos (leyes de exponentes).
@pista
Escribe $\left(\sqrt[3]{2}\right)^{100-k} = 2^{(100-k)/3}$ y $\left(\sqrt[4]{5}\right)^{k} = 5^{k/4}$.
@trad
Término general: $T_{k+1} = \dbinom{100}{k}\,2^{(100-k)/3}\,5^{k/4}$, con $0 \le k \le 100$. El combinatorio es siempre entero, así que el término es racional solo si ambos exponentes son enteros.

$\dfrac{k}{4}$ entero: $k$ es múltiplo de 4.

$\dfrac{100 - k}{3}$ entero: $k \equiv 100 \pmod 3$, es decir $k \equiv 1 \pmod 3$.

Los múltiplos de 4 son $0, 4, 8, 12, \dots$; el primero que deja resto 1 al dividir entre 3 es $k = 4$, y después se repite cada $12$: $k = 4,\ 16,\ 28,\ 40,\ 52,\ 64,\ 76,\ 88,\ 100$.

Son $9$ valores de $k$ (el último, $k = 100$, da $2^{0}\cdot 5^{25}$).

**Respuesta: 9 (E).**
@fast
$k$ debe ser múltiplo de 4 y de la forma $3m + 1$: solución $k = 12j + 4$. Con $0 \le 12j + 4 \le 100$ se tiene $0 \le j \le 8$, que son $9$ valores. El distractor 25 sale de contar solo los múltiplos de 4 (sin la condición de $\sqrt[3]{2}$). **Respuesta: 9 (E).**
