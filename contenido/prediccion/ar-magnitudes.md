@ejercicio
id: ar-magnitudes-p01
tema: ar-magnitudes
nivel: 4
pred: 2027-I
@q
Se reparte 2 000 en partes directamente proporcionales a los $n$ primeros números impares: $1;\ 3;\ 5;\ \ldots;\ (2n - 1)$. Si la mayor parte excede a la menor en 360, ¿cuál es la mayor de las partes?
@opts
A) 360
B) 400
C) 340
D) 420
E) 380
@ans E
@idea
En un **reparto directamente proporcional** cada parte es una constante $k$ por su índice: $k,\ 3k,\ 5k, \ldots,\ (2n - 1)k$. La suma de los $n$ primeros impares es $n^2$, y la diferencia entre la mayor y la menor parte es $(2n - 2)k$.
@pista
$1 + 3 + 5 + \cdots + (2n - 1) = n^2$.
@trad
Las partes son $k,\ 3k,\ \ldots,\ (2n-1)k$. Su suma es $k(1 + 3 + \cdots + (2n - 1)) = k \cdot n^2 = 2\,000$.

La mayor menos la menor: $(2n - 1)k - k = 2k(n - 1) = 360$, así que $k = \dfrac{180}{n - 1}$.

Reemplaza en la suma: $\dfrac{180}{n - 1} \cdot n^2 = 2\,000 \Rightarrow 180n^2 = 2\,000n - 2\,000 \Rightarrow 9n^2 - 100n + 100 = 0$.

Factoriza: $(9n - 10)(n - 10) = 0$. Como $n$ es entero, $n = 10$ y $k = \dfrac{180}{9} = 20$.

La mayor parte es $(2 \cdot 10 - 1) \cdot 20 = 19 \cdot 20 = 380$. Comprueba: la menor es 20 y $380 - 20 = 360$.

**Respuesta: 380 (E).**
@fast
$k \cdot n^2 = 2\,000$ pide que $n^2$ divida a 2 000: prueba $n = 10$, que da $k = 20$. Entonces la diferencia es $2 \cdot 20 \cdot 9 = 360$ (cumple) y la mayor parte es $19 \cdot 20 = 380$.

@ejercicio
id: ar-magnitudes-p02
tema: ar-magnitudes
nivel: 5
pred: 2027-I
@q
En el sistema de engranajes de la figura, la rueda A da 40 vueltas por minuto. ¿Cuántas vueltas da la rueda F en 3 minutos?

@fig {"t":"geo","pts":{"A":[0,0],"B":[3.0,0],"C":[6.5,0],"D":[9.3,0],"E":[12.0,0],"F":[15.75,0]},"circ":[{"c":"A","r":1.8},{"c":"B","r":1.2},{"c":"C","r":2.0},{"c":"D","r":0.8},{"c":"E","r":1.5},{"c":"F","r":2.25}],"seg":[["B","C"],["D","E"]],"dots":["A","B","C","D","E","F"],"txt":[{"at":[0,2.3],"t":"36"},{"at":[3.0,1.7],"t":"24"},{"at":[6.5,2.5],"t":"40"},{"at":[9.3,1.3],"t":"16"},{"at":[12.0,2.0],"t":"30"},{"at":[15.75,2.75],"t":"45"}],"cap":"Dientes: A = 36, B = 24, C = 40, D = 16, E = 30, F = 45. B y C comparten eje; D y E comparten eje.","w":480}
@opts
A) 180
B) 300
C) 450
D) 120
E) 240
@ans B
@idea
En dos ruedas que **engranan**, el número de dientes y el número de vueltas son **inversamente proporcionales**: $(\text{dientes}) \times (\text{vueltas})$ es igual en ambas. Dos ruedas en el **mismo eje** dan el mismo número de vueltas. Se recorre la cadena desde A hasta F.
@pista
A engrana con B, B y C comparten eje, C engrana con D, D y E comparten eje, y E engrana con F.
@trad
Sigue la cadena (vueltas por minuto):

A → B (engranan): $36 \cdot 40 = 24 \cdot n_B \Rightarrow n_B = 60$.

B → C (mismo eje): $n_C = 60$.

C → D (engranan): $40 \cdot 60 = 16 \cdot n_D \Rightarrow n_D = 150$.

D → E (mismo eje): $n_E = 150$.

E → F (engranan): $30 \cdot 150 = 45 \cdot n_F \Rightarrow n_F = 100$.

La rueda F da 100 vueltas por minuto; en 3 minutos da $3 \cdot 100 = 300$ vueltas.

**Respuesta: 300 (B).**
@fast
Cada engrane multiplica las vueltas por $\dfrac{\text{dientes de la que mueve}}{\text{dientes de la movida}}$ y los ejes comunes no cambian nada:

$$n_F = 40 \cdot \frac{36}{24} \cdot \frac{40}{16} \cdot \frac{30}{45} = 40 \cdot \frac{3}{2} \cdot \frac{5}{2} \cdot \frac{2}{3} = 100$$

En 3 minutos: 300 vueltas. (Si tratas a B y C como si engranaran, obtienes la trampa 180.)

@ejercicio
id: ar-magnitudes-p03
tema: ar-magnitudes
nivel: 3
pred: 2027-I
@q
La magnitud $A$ es directamente proporcional al cuadrado de $B$ e inversamente proporcional a $C$. Con los valores de la tabla, halla $x + y$.

| $A$ | 16 | $x$ | 50 |
|---|---|---|---|
| $B$ | 4 | 6 | $y$ |
| $C$ | 6 | 9 | 12 |
@opts
A) 34
B) 30
C) 36
D) 28
E) 40
@ans A
@idea
Si $A$ es **DP** a $B^2$ e **IP** a $C$, entonces el cociente $\dfrac{A \cdot C}{B^2}$ es **constante**. Con la columna completa se halla la constante y con ella los valores que faltan.
@pista
Calcula $k = \dfrac{A \cdot C}{B^2}$ con la primera columna.
@trad
Como $A$ es DP a $B^2$ e IP a $C$: $\dfrac{A \cdot C}{B^2} = k$ (constante).

Primera columna: $k = \dfrac{16 \cdot 6}{4^2} = \dfrac{96}{16} = 6$.

Segunda columna: $\dfrac{x \cdot 9}{6^2} = 6 \Rightarrow 9x = 216 \Rightarrow x = 24$.

Tercera columna: $\dfrac{50 \cdot 12}{y^2} = 6 \Rightarrow y^2 = \dfrac{600}{6} = 100 \Rightarrow y = 10$.

Piden $x + y = 24 + 10 = 34$.

**Respuesta: 34 (A).**
@fast
De la columna 1 a la 2, $B$ se multiplica por $\dfrac{3}{2}$ (así que $A$ se multiplica por $\dfrac{9}{4}$) y $C$ por $\dfrac{3}{2}$ (así que $A$ se divide entre $\dfrac{3}{2}$): $x = 16 \cdot \dfrac{9}{4} \cdot \dfrac{2}{3} = 24$. Con $k = 6$: $y^2 = \dfrac{50 \cdot 12}{6} = 100$, $y = 10$.

@ejercicio
id: ar-magnitudes-p04
tema: ar-magnitudes
nivel: 4
pred: 2027-I
@q
Ana y Bruno forman un negocio en Huancayo: Ana aporta 6 000 soles y Bruno, 4 000 soles. A los 4 meses, Ana retira 2 000 soles y Bruno aumenta su aporte en 2 000 soles. Al cabo de un año el negocio ganó 18 000 soles. ¿Cuánto más que Ana recibe Bruno?
@opts
A) 600 soles
B) 1 800 soles
C) 2 400 soles
D) 1 200 soles
E) 3 600 soles
@ans D
@idea
En una sociedad, la ganancia se reparte en forma **directamente proporcional al capital y al tiempo** que ese capital estuvo invertido. Si el capital cambia, se suma (capital × tiempo) por tramos.
@pista
Ana tuvo 6 000 soles durante 4 meses y 4 000 soles durante 8 meses.
@trad
Índice de Ana (capital × meses): $6\,000 \cdot 4 + 4\,000 \cdot 8 = 24\,000 + 32\,000 = 56\,000$.

Índice de Bruno: $4\,000 \cdot 4 + 6\,000 \cdot 8 = 16\,000 + 48\,000 = 64\,000$.

Los índices están en la razón $56 : 64 = 7 : 8$. Reparte 18 000 en 15 partes: cada parte vale $18\,000 \div 15 = 1\,200$.

Ana recibe $7 \cdot 1\,200 = 8\,400$ soles y Bruno $8 \cdot 1\,200 = 9\,600$ soles.

Bruno recibe $9\,600 - 8\,400 = 1\,200$ soles más.

**Respuesta: 1 200 soles (D).**
@fast
La diferencia es de 1 parte de las 15: $\dfrac{18\,000}{15} = 1\,200$. (Si solo usas los capitales iniciales $3 : 2$, te sale la trampa de 3 600 soles, y a favor de Ana.)
