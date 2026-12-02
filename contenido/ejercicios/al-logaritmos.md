@ejercicio
id: al-logaritmos-r01
tema: al-logaritmos
nivel: 3
@q
Calcula
$$E = \log_2 3 \cdot \log_3 5 \cdot \log_5 16 + \log_9 27$$
@opts
A) 4
B) $\dfrac{7}{2}$
C) $\dfrac{9}{2}$
D) $\dfrac{11}{2}$
E) 6
@ans D
@idea
Tarjeta «Cambio de base»: en el producto $\log_2 3\cdot\log_3 5\cdot\log_5 16$ la base de cada factor es el argumento del anterior, lo que delata la regla de la cadena $\log_a b\cdot\log_b c = \log_a c$. Para $\log_9 27$ se pasa todo a base 3.
@pista
Encadena los tres primeros factores en un solo logaritmo y escribe $9 = 3^{2}$, $27 = 3^{3}$ en el último.
@trad
Regla de la cadena: $\log_2 3\cdot\log_3 5\cdot\log_5 16 = \log_2 16 = 4$, porque $2^{4} = 16$.

Para el segundo sumando: $\log_9 27 = \log_{3^{2}} 3^{3} = \dfrac{3}{2}$.

$E = 4 + \dfrac{3}{2} = \dfrac{11}{2}$.

**Respuesta: $\dfrac{11}{2}$ (D).**
@fast
Cadena: los intermedios $3$ y $5$ se cancelan y queda $\log_2 16 = 4$. Luego $\log_{b^{m}} b^{n} = \dfrac{n}{m}$ da $\dfrac{3}{2}$. Suma: $\dfrac{11}{2}$. **Respuesta: $\dfrac{11}{2}$ (D).**

@ejercicio
id: al-logaritmos-r02
tema: al-logaritmos
nivel: 5
@q
Halla la suma de las soluciones de la ecuación
$$\log_2 x + \log_x 4 = 3$$
@opts
A) 6
B) 4
C) 5
D) 8
E) 3
@ans A
@idea
Tarjetas «Ecuaciones logarítmicas» y «Cambio de base»: aparecen $\log_2 x$ y $\log_x 4$, que son casi inversos. Con $\log_x 4 = \dfrac{\log_2 4}{\log_2 x} = \dfrac{2}{\log_2 x}$ toda la ecuación queda en una sola incógnita $t = \log_2 x$.
@pista
Sea $t = \log_2 x$ y escribe $\log_x 4$ en función de $t$ con cambio de base.
@trad
Cambio de base: $\log_x 4 = \dfrac{\log_2 4}{\log_2 x} = \dfrac{2}{t}$, donde $t = \log_2 x$ (con $x > 0$, $x \ne 1$, y por tanto $t \ne 0$).

La ecuación queda $t + \dfrac{2}{t} = 3$. Multiplica por $t$: $t^{2} - 3t + 2 = 0$, o $(t - 1)(t - 2) = 0$. Entonces $t = 1$ o $t = 2$.

Si $t = 1$: $\log_2 x = 1$, luego $x = 2$. Si $t = 2$: $x = 4$.

Comprobación: $x = 2$: $1 + \log_2 4 = 3$. $x = 4$: $2 + \log_4 4 = 3$. Las dos son válidas.

Suma de soluciones: $2 + 4 = 6$.

**Respuesta: 6 (A).**
@fast
Las dos soluciones deben ser potencias de 2 (porque $\log_2 x$ y $\log_x 4$ deben ser sencillos): prueba $x = 2$ y $x = 4$, ambos dan 3. Con $t + \dfrac{2}{t} = 3$ no hay más raíces (es una cuadrática). **Respuesta: 6 (A).**

@ejercicio
id: al-logaritmos-r03
tema: al-logaritmos
nivel: 6
@q
Los números positivos $x$ e $y$ cumplen
$$\begin{cases} \log_2 x + \log_4 y = 4 \\ \log_4 x + \log_2 y = 5 \end{cases}$$
Calcula $x + y$.
@opts
A) 12
B) 18
C) 24
D) 32
E) 20
@ans E
@idea
Tarjetas «Cambio de base» y «Propiedades de los logaritmos»: hay logaritmos en base 2 y en base 4, y como $4 = 2^{2}$ se cumple $\log_4 N = \dfrac{1}{2}\log_2 N$. Con $a = \log_2 x$ y $b = \log_2 y$ el sistema logarítmico pasa a ser un sistema lineal.
@pista
Escribe $\log_4 y = \tfrac{1}{2}\log_2 y$ y $\log_4 x = \tfrac{1}{2}\log_2 x$, y llama $a = \log_2 x$, $b = \log_2 y$.
@trad
Sea $a = \log_2 x$ y $b = \log_2 y$. Como $\log_4 N = \tfrac{1}{2}\log_2 N$, el sistema es
$$\begin{cases} a + \tfrac{1}{2}b = 4 \\ \tfrac{1}{2}a + b = 5 \end{cases} \quad\Longleftrightarrow\quad \begin{cases} 2a + b = 8 \\ a + 2b = 10 \end{cases}$$

Multiplica la primera por 2 y resta la segunda: $4a + 2b - a - 2b = 16 - 10$, es decir $3a = 6$ y $a = 2$. Entonces $b = 8 - 4 = 4$.

Por tanto $x = 2^{2} = 4$ e $y = 2^{4} = 16$.

Comprobación: $\log_2 4 + \log_4 16 = 2 + 2 = 4$ y $\log_4 4 + \log_2 16 = 1 + 4 = 5$.

$x + y = 4 + 16 = 20$.

**Respuesta: 20 (E).**
@fast
Al sumar las dos ecuaciones en $a, b$: $\tfrac{3}{2}(a + b) = 9$, luego $a + b = 6$. Restando: $\tfrac{1}{2}(a - b) = -1$ y $a - b = -2$. Entonces $a = 2$, $b = 4$ y $x + y = 4 + 16 = 20$. **Respuesta: 20 (E).**

@ejercicio
id: al-logaritmos-r04
tema: al-logaritmos
nivel: 6
@q
Halla el producto de todas las soluciones positivas de la ecuación
$$x^{\log_3 x} = 81\,x^{3}$$
@opts
A) 81
B) 3
C) 27
D) 243
E) $\dfrac{1}{3}$
@ans C
@idea
Tarjetas «Ecuaciones logarítmicas» y «Propiedades de los logaritmos»: la incógnita está en la base y en el exponente a la vez, y eso se desata tomando $\log_3$ en ambos miembros: el exponente baja multiplicando ($\log_3 x^{k} = k\log_3 x$) y la ecuación queda cuadrática en $t = \log_3 x$.
@pista
Aplica $\log_3$ a los dos miembros y llama $t = \log_3 x$.
@trad
Aplica $\log_3$ a ambos lados: $\log_3\!\left(x^{\log_3 x}\right) = \log_3(81x^{3})$.

Izquierda: $(\log_3 x)(\log_3 x) = t^{2}$. Derecha: $\log_3 81 + 3\log_3 x = 4 + 3t$.

Queda $t^{2} - 3t - 4 = 0$, o $(t - 4)(t + 1) = 0$. Entonces $t = 4$ o $t = -1$.

Si $t = 4$: $x = 3^{4} = 81$. Si $t = -1$: $x = 3^{-1} = \dfrac{1}{3}$.

Comprobación: $x = 81$: $81^{4} = 3^{16}$ y $81\cdot 81^{3} = 81^{4}$. $x = \tfrac{1}{3}$: $\left(\tfrac{1}{3}\right)^{-1} = 3$ y $81\cdot\tfrac{1}{27} = 3$.

Producto: $81\cdot\dfrac{1}{3} = 27$.

**Respuesta: 27 (C).**
@fast
No hace falta hallar las soluciones: si $x_1 = 3^{t_1}$ y $x_2 = 3^{t_2}$, el producto es $3^{t_1 + t_2}$. Por Cardano, $t_1 + t_2 = 3$ en $t^{2} - 3t - 4 = 0$, así que el producto vale $3^{3} = 27$. **Respuesta: 27 (C).**
