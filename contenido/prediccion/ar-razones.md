@ejercicio
id: ar-razones-p01
tema: ar-razones
nivel: 4
pred: 2027-I
@q
Las edades de cuatro integrantes de una familia de Jauja forman una serie de tres razones geométricas continuas equivalentes:

$$\frac{a}{b} = \frac{b}{c} = \frac{c}{d}$$

La suma de los antecedentes excede en 37 años a la suma de los consecuentes, y el primer antecedente es al último consecuente como 64 es a 27. ¿Cuál es la suma de las cuatro edades?
@opts
A) 148
B) 175
C) 111
D) 189
E) 196
@ans B
@idea
En una **serie de razones continuas** $\dfrac{a}{b} = \dfrac{b}{c} = \dfrac{c}{d} = k$, al multiplicar las razones se obtiene $\dfrac{a}{d} = k^3$. Además, al restar «antecedentes menos consecuentes», $b$ y $c$ se cancelan y queda $a - d$.
@pista
Los antecedentes son $a$, $b$, $c$ y los consecuentes $b$, $c$, $d$. ¿Qué queda al restar sus sumas?
@trad
Multiplica las tres razones: $\dfrac{a}{b} \cdot \dfrac{b}{c} \cdot \dfrac{c}{d} = \dfrac{a}{d} = k^3 = \dfrac{64}{27}$, así que $k = \dfrac{4}{3}$.

La suma de antecedentes es $a + b + c$ y la de consecuentes es $b + c + d$. Su diferencia: $(a + b + c) - (b + c + d) = a - d = 37$.

Como $\dfrac{a}{d} = \dfrac{64}{27}$, escribe $a = 64m$ y $d = 27m$: $64m - 27m = 37m = 37$, de donde $m = 1$. Entonces $a = 64$ y $d = 27$.

Con $k = \dfrac{4}{3}$: $c = \dfrac{4}{3} \cdot 27 = 36$ y $b = \dfrac{4}{3} \cdot 36 = 48$. Comprueba: $\dfrac{64}{48} = \dfrac{48}{36} = \dfrac{36}{27} = \dfrac{4}{3}$.

Suma de las edades: $64 + 48 + 36 + 27 = 175$.

**Respuesta: 175 (B).**
@fast
Con $k = \dfrac{4}{3}$, las edades son proporcionales a $64,\ 48,\ 36,\ 27$. La diferencia $a - d$ equivale a $64 - 27 = 37$ partes y vale 37: cada parte vale 1. Suma: $64 + 48 + 36 + 27 = 175$.

@ejercicio
id: ar-razones-p02
tema: ar-razones
nivel: 5
pred: 2027-I
@q
Si se cumple que

$$\frac{a}{b} = \frac{b}{c} = \frac{c}{d} = k$$

donde $k$ es un número entero, y además $a + d = 140$ y $b + c = 60$, halla $a - d$.
@opts
A) 130
B) 100
C) 120
D) 140
E) 110
@ans A
@idea
En una serie de razones **continuas** todos los términos se escriben en función del último y de la constante: $c = dk$, $b = dk^2$, $a = dk^3$. Las dos condiciones forman un sistema; al **dividirlas** se elimina $d$ y queda una ecuación solo en $k$.
@pista
$a + d = d(k^3 + 1) = d(k + 1)(k^2 - k + 1)$ y $b + c = dk(k + 1)$. Divide una entre otra.
@trad
Expresa todo en función de $d$ y $k$: $c = dk$, $b = dk^2$, $a = dk^3$.

Las condiciones quedan:

$$a + d = d(k^3 + 1) = d(k + 1)(k^2 - k + 1) = 140, \qquad b + c = dk(k + 1) = 60$$

Divide la primera entre la segunda: $\dfrac{k^2 - k + 1}{k} = \dfrac{140}{60} = \dfrac{7}{3}$.

Resuelve: $3k^2 - 3k + 3 = 7k \Rightarrow 3k^2 - 10k + 3 = 0 \Rightarrow (3k - 1)(k - 3) = 0$. Como $k$ es entero, $k = 3$.

Reemplaza en $b + c$: $d \cdot 3 \cdot 4 = 60$, así que $d = 5$. Luego $c = 15$, $b = 45$ y $a = 135$. Comprueba: $135 + 5 = 140$ y $45 + 15 = 60$.

Piden $a - d = 135 - 5 = 130$.

**Respuesta: 130 (A).**
@fast
Prueba $k$ enteros pequeños en $\dfrac{a + d}{b + c} = \dfrac{k^2 - k + 1}{k} = \dfrac{7}{3}$: con $k = 3$, $\dfrac{9 - 3 + 1}{3} = \dfrac{7}{3}$. Entonces los términos son proporcionales a $27, 9, 3, 1$: $b + c = 12$ partes $= 60$, cada parte vale 5 y $a - d = 26 \cdot 5 = 130$.

@ejercicio
id: ar-razones-p03
tema: ar-razones
nivel: 3
pred: 2027-I
@q
En una proporción geométrica discreta, cada término es la tercera parte del que le precede. Si la diferencia de los términos extremos es 260, halla la diferencia de los términos medios.
@opts
A) 80
B) 30
C) 90
D) 60
E) 40
@ans D
@idea
Si cada término es la tercera parte del anterior, los cuatro términos son proporcionales a $27,\ 9,\ 3,\ 1$ y forman la proporción $\dfrac{27d}{9d} = \dfrac{3d}{d}$. Los **extremos** son el primero y el cuarto; los **medios**, el segundo y el tercero.
@pista
Llama $d$ al último término. ¿Cuánto valen los otros tres?
@trad
Sea $d$ el cuarto término. Como cada término es la tercera parte del anterior, los términos son $27d$, $9d$, $3d$ y $d$, y forman la proporción

$$\frac{27d}{9d} = \frac{3d}{d} = 3$$

Extremos: $27d$ y $d$. Su diferencia es $26d = 260$, así que $d = 10$.

Los términos son 270, 90, 30 y 10. Medios: 90 y 30. Su diferencia es $90 - 30 = 60$.

**Respuesta: 60 (D).**
@fast
Términos proporcionales a $27, 9, 3, 1$: extremos difieren en 26 partes $= 260$ (cada parte vale 10); medios difieren en $9 - 3 = 6$ partes $= 60$.

@ejercicio
id: ar-razones-p04
tema: ar-razones
nivel: 4
pred: 2027-I
@q
Las edades actuales de Ana, Beto y Carla son proporcionales a 5, 3 y 4. Hace 6 años, sus edades eran proporcionales a 4, 2 y 3. ¿Dentro de cuántos años sus edades serán proporcionales a 9, 7 y 8?
@opts
A) 18
B) 12
C) 24
D) 30
E) 6
@ans C
@idea
Se escriben las edades con una **constante de proporcionalidad** ($5k$, $3k$, $4k$) y se plantea la **serie de razones iguales** del pasado para hallar $k$. Con las edades conocidas se plantea la serie del futuro, sumando la misma cantidad de años a cada edad.
@pista
Hace 6 años: $\dfrac{5k - 6}{4} = \dfrac{3k - 6}{2}$.
@trad
Edades actuales: Ana $5k$, Beto $3k$, Carla $4k$.

Hace 6 años eran proporcionales a 4, 2 y 3:

$$\frac{5k - 6}{4} = \frac{3k - 6}{2} \;\Rightarrow\; 10k - 12 = 12k - 24 \;\Rightarrow\; k = 6$$

Edades actuales: 30, 18 y 24. Comprueba el pasado: 24, 12 y 18 son proporcionales a 4, 2 y 3 (todas las razones valen 6).

Dentro de $x$ años serán $30 + x$, $18 + x$ y $24 + x$, proporcionales a 9, 7 y 8:

$$\frac{30 + x}{9} = \frac{18 + x}{7} \;\Rightarrow\; 210 + 7x = 162 + 9x \;\Rightarrow\; x = 24$$

Comprueba con Carla: las edades serán 54, 42 y 48, y $\dfrac{54}{9} = \dfrac{42}{7} = \dfrac{48}{8} = 6$.

**Respuesta: 24 años (C).**
@fast
La diferencia de edades no cambia con el tiempo. Ana le lleva a Beto $2k$ años, y en las proporciones 4 : 2 y 9 : 7 esa diferencia también es de 2 partes, así que cada parte vale $k$ en las tres épocas. Hace 6 años Ana tenía $4k = 5k - 6$, luego $k = 6$ y Ana tiene 30. En el futuro Ana tendrá $9 \cdot 6 = 54$: faltan $54 - 30 = 24$ años.
