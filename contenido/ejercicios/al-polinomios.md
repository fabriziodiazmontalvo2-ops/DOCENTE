@ejercicio
id: al-polinomios-r01
tema: al-polinomios
nivel: 3
@q
Dado el polinomio $P(x) = (2x - 1)^{3}(x + 3)^{2}$, halla la suma de sus coeficientes menos su término independiente.
@opts
A) 7
B) 9
C) 16
D) -9
E) 25
@ans E
@idea
Tarjeta «Valor numérico, suma de coeficientes y término independiente»: la suma de coeficientes es $P(1)$ y el término independiente es $P(0)$. El polinomio está dado en forma factorizada, así que no hay que desarrollarlo: basta reemplazar $x$.
@pista
No desarrolles los paréntesis; calcula solo $P(1)$ y $P(0)$.
@trad
Suma de coeficientes: $P(1) = (2 - 1)^{3}(1 + 3)^{2} = 1\cdot 16 = 16$.

Término independiente: $P(0) = (0 - 1)^{3}(0 + 3)^{2} = (-1)\cdot 9 = -9$.

Piden la suma de coeficientes menos el término independiente: $16 - (-9) = 25$.

**Respuesta: 25 (E).**
@fast
$P(1) - P(0)$ con el polinomio factorizado: $1\cdot 16 - (-1)(9) = 16 + 9 = 25$. Cuidado con el signo del término independiente: es negativo porque $(-1)^{3} = -1$. **Respuesta: 25 (E).**

@ejercicio
id: al-polinomios-r02
tema: al-polinomios
nivel: 5
@q
Si se cumple la identidad
$$a(x - 1)(x - 2) + b\,x(x - 2) + c\,x(x - 1) \equiv 4x^{2} - 11x + 4$$
halla $a^{2} + b^{2} + c^{2}$.
@opts
A) 12
B) 13
C) 14
D) 16
E) 18
@ans C
@idea
Tarjeta «Polinomios idénticos»: dos polinomios idénticos valen lo mismo para todo $x$. Los factores del primer miembro se anulan en $x = 0,\ 1,\ 2$, y en cada uno de esos valores queda una sola letra.
@pista
Reemplaza $x = 0$, luego $x = 1$ y luego $x = 2$: en cada caso desaparecen dos de los tres sumandos.
@trad
Con $x = 0$: queda $a(-1)(-2) = 2a$, y el segundo miembro vale $4$. Entonces $2a = 4$ y $a = 2$.

Con $x = 1$: queda $b(1)(-1) = -b$, y el segundo miembro vale $4 - 11 + 4 = -3$. Entonces $b = 3$.

Con $x = 2$: queda $c(2)(1) = 2c$, y el segundo miembro vale $16 - 22 + 4 = -2$. Entonces $c = -1$.

Comprobación comparando coeficientes de $x^{2}$: $a + b + c = 2 + 3 - 1 = 4$, que coincide con el coeficiente 4 del segundo miembro.

$a^{2} + b^{2} + c^{2} = 4 + 9 + 1 = 14$.

**Respuesta: 14 (C).**
@fast
Elige valores que anulen paréntesis: $x = 0,\ 1,\ 2$ dan directamente $2a = 4,\ -b = -3,\ 2c = -2$. Sin desarrollar nada: $(2, 3, -1)$ y $4 + 9 + 1 = 14$. **Respuesta: 14 (C).**

@ejercicio
id: al-polinomios-r03
tema: al-polinomios
nivel: 6
@q
El polinomio $P(x) = x^{2} + ax + b$ cumple
$$P\big(P(x)\big) \equiv x^{4} - 2x^{3} - 4x^{2} + 5x + 4$$
Halla $P(4)$.
@opts
A) 6
B) 10
C) 8
D) 12
E) 14
@ans B
@idea
Tarjeta «Polinomios idénticos»: se compara coeficiente a coeficiente; la composición $P(P(x))$ se obtiene reemplazando $x$ por $P(x)$ (tarjeta «Valor numérico, suma de coeficientes y término independiente»). Solo hacen falta los dos coeficientes más altos, $x^{3}$ y $x^{2}$.
@pista
En $P(P(x)) = (x^{2} + ax + b)^{2} + a(x^{2} + ax + b) + b$, el término $x^{3}$ solo sale del cuadrado.
@trad
Desarrolla: $(x^{2} + ax + b)^{2} = x^{4} + 2a\,x^{3} + (a^{2} + 2b)x^{2} + 2ab\,x + b^{2}$.

Suma $a(x^{2} + ax + b) = a x^{2} + a^{2}x + ab$ y $b$:
$$P(P(x)) = x^{4} + 2a\,x^{3} + (a^{2} + 2b + a)x^{2} + (2ab + a^{2})x + (b^{2} + ab + b)$$

Coeficiente de $x^{3}$: $2a = -2$, luego $a = -1$.

Coeficiente de $x^{2}$: $a^{2} + 2b + a = 1 + 2b - 1 = 2b = -4$, luego $b = -2$.

Comprobación con $x$: $2ab + a^{2} = 4 + 1 = 5$ y el término independiente $b^{2} + ab + b = 4 + 2 - 2 = 4$. Ambos coinciden con el dato.

Entonces $P(x) = x^{2} - x - 2$ y $P(4) = 16 - 4 - 2 = 10$.

**Respuesta: 10 (B).**
@fast
Solo necesitas los dos primeros coeficientes después de $x^{4}$: $x^{3}$ da $2a = -2$ y $x^{2}$ da $a^{2} + 2b + a = -4$. Con $a = -1$: $2b = -4$. Así $P(x) = x^{2} - x - 2$ y $P(4) = 10$. **Respuesta: 10 (B).**

@ejercicio
id: al-polinomios-r04
tema: al-polinomios
nivel: 6
@q
Se desarrolla $P(x) = (2x^{2} - x + 1)^{4}$. ¿Cuánto suman los coeficientes de los términos de grado impar?
@opts
A) -120
B) 120
C) -240
D) -136
E) 136
@ans A
@idea
Tarjeta «Valor numérico, suma de coeficientes y término independiente»: $P(1)$ suma todos los coeficientes; el truco de reemplazar $x = -1$ invierte el signo de los coeficientes de grado impar, así que $P(1)$ y $P(-1)$ juntos separan los de grado par de los de grado impar.
@pista
Si $S_{p}$ es la suma de coeficientes de grado par y $S_{i}$ la de grado impar, ¿cuánto valen $P(1)$ y $P(-1)$ en función de ellas?
@trad
Sean $S_{p}$ y $S_{i}$ las sumas de coeficientes de los términos de grado par e impar.

$P(1) = S_{p} + S_{i}$ y $P(-1) = S_{p} - S_{i}$, porque $(-1)^{k}$ cambia de signo solo los términos de grado impar.

Calcula: $P(1) = (2 - 1 + 1)^{4} = 2^{4} = 16$ y $P(-1) = (2 + 1 + 1)^{4} = 4^{4} = 256$.

Resta: $P(1) - P(-1) = 2S_{i}$, luego $S_{i} = \dfrac{16 - 256}{2} = -120$.

(Por cierto, $S_{p} = \dfrac{16 + 256}{2} = 136$.)

**Respuesta: -120 (A).**
@fast
Suma de coeficientes de grado impar $= \dfrac{P(1) - P(-1)}{2} = \dfrac{16 - 256}{2} = -120$. El de grado par sería $\dfrac{P(1) + P(-1)}{2} = 136$, que es el distractor típico. **Respuesta: -120 (A).**
