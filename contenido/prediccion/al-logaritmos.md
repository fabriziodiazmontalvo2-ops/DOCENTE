@ejercicio
id: al-logaritmos-p01
tema: al-logaritmos
nivel: 4
pred: 2027-I
@q
En una cafetería de Huancayo, la temperatura $T$ (en °C) de una taza de café, $t$ minutos después de servida, está dada por

$$T(t) = 15 + 70\,e^{kt}$$

donde 15 °C es la temperatura del ambiente. Si el café se sirve a 85 °C y a los 10 minutos está a 50 °C, ¿después de cuántos minutos de servido estará a 23,75 °C?
@opts
A) 40
B) 17,5
C) 30
D) 20
E) 25
@ans C
@idea
Es un **modelo exponencial**: con el dato de los 10 minutos se obtiene $e^{10k}$ (no hace falta calcular $k$ con decimales) y luego se resuelve una **ecuación exponencial**, igualando bases o tomando logaritmo natural.
@pista
De $T(10) = 50$ sale $e^{10k} = \frac12$: la diferencia con la temperatura del ambiente se reduce a la mitad cada 10 minutos.
@trad
Con $T(10) = 50$:

$$15 + 70\,e^{10k} = 50 \;\Rightarrow\; e^{10k} = \frac{35}{70} = \frac12 \;\Rightarrow\; k = \frac{1}{10}\ln\frac12$$

Plantea $T(t) = 23{,}75$:

$$15 + 70\,e^{kt} = 23{,}75 \;\Rightarrow\; e^{kt} = \frac{8{,}75}{70} = \frac18$$

Escribe $e^{kt} = \left(e^{10k}\right)^{t/10} = \left(\dfrac12\right)^{t/10}$ e iguala bases:

$$\left(\frac12\right)^{t/10} = \frac18 = \left(\frac12\right)^{3} \;\Rightarrow\; \frac{t}{10} = 3 \;\Rightarrow\; t = 30$$

(Con logaritmos: $t = \dfrac{\ln\frac18}{k} = \dfrac{10\,\ln\frac18}{\ln\frac12} = 10\cdot 3 = 30$.)

**Respuesta: 30 minutos (C).**
@fast
La diferencia con el ambiente se reduce a la mitad cada 10 minutos: $70 \to 35 \to 17{,}5 \to 8{,}75$, y $15 + 8{,}75 = 23{,}75$. Son tres mitades: 30 minutos. Suponer que el café se enfría a ritmo constante (3,5 °C por minuto) lleva al distractor 17,5.

@ejercicio
id: al-logaritmos-p02
tema: al-logaritmos
nivel: 5
pred: 2027-I
@q
Si $a$ y $b$ son las soluciones de la ecuación

$$\log_2(2x)\cdot\log_2\left(\frac{x}{4}\right) = 4$$

con $a > b$, determina el valor de $\log_b a$.
@opts
A) $\dfrac32$
B) $-\dfrac23$
C) $\dfrac{33}{4}$
D) $-\dfrac32$
E) $\dfrac23$
@ans D
@idea
Con las propiedades del **logaritmo de un producto** y **de un cociente**, cada factor se escribe en función de $t = \log_2 x$, y la ecuación se vuelve **cuadrática** en $t$. Al final se calcula un logaritmo de base fraccionaria con **cambio de base**.
@pista
$\log_2(2x) = 1 + \log_2 x$ y $\log_2\left(\dfrac{x}{4}\right) = \log_2 x - 2$.
@trad
Sea $t = \log_2 x$, con $x > 0$. Entonces $\log_2(2x) = 1 + t$ y $\log_2\left(\dfrac{x}{4}\right) = t - 2$:

$$(1 + t)(t - 2) = 4 \;\Rightarrow\; t^{2} - t - 2 = 4 \;\Rightarrow\; t^{2} - t - 6 = 0 \;\Rightarrow\; (t - 3)(t + 2) = 0$$

$t = 3$ da $x = 2^{3} = 8$, y $t = -2$ da $x = 2^{-2} = \dfrac14$. Las dos son positivas, así que ambas valen: $a = 8$ y $b = \dfrac14$.

Cambio de base a base 2:

$$\log_b a = \log_{1/4} 8 = \frac{\log_2 8}{\log_2 \frac14} = \frac{3}{-2} = -\frac32$$

**Respuesta: $-\dfrac32$ (D).**
@fast
$\log_b a = \dfrac{\log_2 a}{\log_2 b}$, y esos dos logaritmos son justamente las raíces en $t$: $\dfrac{3}{-2} = -\dfrac32$. Ni siquiera hace falta calcular $a$ y $b$. (La suma $8 + \frac14 = \frac{33}{4}$ es un distractor.)
