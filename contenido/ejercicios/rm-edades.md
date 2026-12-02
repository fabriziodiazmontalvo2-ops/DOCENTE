@ejercicio
id: rm-edades-r01
tema: rm-edades
nivel: 3
@q
Hace 6 años, la edad de una madre era 5 veces la de su hija. Dentro de 4 años, la edad de la madre será el triple de la edad de la hija. ¿Cuántos años tiene la madre actualmente?
@opts
A) 48
B) 50
C) 56
D) 60
E) 62
@ans C
@idea
Se aplica **Varios sujetos: el cuadro de tiempos**: hay dos sujetos (madre e hija) y dos tiempos (hace 6 años y dentro de 4 años). Cada dato es una ecuación entre dos casillas del cuadro.
@pista
Llama $h$ a la edad actual de la hija y $m$ a la de la madre.
@trad
Sean $h$ y $m$ las edades actuales de hija y madre.

Hace 6 años: $m - 6 = 5(h - 6)$, entonces $m = 5h - 24$.

Dentro de 4 años: $m + 4 = 3(h + 4)$, entonces $m = 3h + 8$.

Igualando: $5h - 24 = 3h + 8$, entonces $2h = 32$ y $h = 16$. La madre tiene $m = 3(16) + 8 = 56$.

Comprobación: hace 6 años tenían 50 y 10 ($50 = 5\cdot 10$); dentro de 4 años tendrán 60 y 20 ($60 = 3\cdot 20$).

**Respuesta: 56 (C).**
@fast
La diferencia de edades es constante. Hace 6 años la diferencia era 4 veces la edad de la hija (de $5h' - h' = 4h'$); dentro de 4 años es 2 veces la edad de la hija ($3h'' - h'' = 2h''$). Como entre ambos momentos la hija crece 10 años: $4h' = 2(h' + 10)$, de donde $h' = 10$ hace 6 años, o sea 16 hoy, y la madre, con diferencia 40, tiene 56.

@ejercicio
id: rm-edades-r02
tema: rm-edades
nivel: 5
@q
Marco le dice a Luis: «Tengo el triple de la edad que tú tenías cuando yo tenía la edad que tú tienes. Cuando tú tengas la edad que yo tengo, la suma de nuestras edades será 70 años». ¿Cuántos años tendrá Marco cuando Luis tenga 41 años?
@opts
A) 51
B) 41
C) 45
D) 49
E) 55
@ans A
@idea
Se aplica **Cruce de tiempos y suma en aspa**: «cuando yo tenía la edad que tú tienes» y «cuando tú tengas la edad que yo tengo» son dos momentos distintos (uno pasado y uno futuro) y en ambos la diferencia de edades es la misma, $d$. Se arma el cuadro con tres tiempos.
@pista
Llama $d$ a la diferencia de edades y expresa todo en función de $d$.
@trad
Sean $M$ y $L$ las edades actuales de Marco y Luis, y $d = M - L$ (constante siempre).

| Tiempo | Marco | Luis |
|---|---|---|
| Pasado (Marco tenía lo que Luis tiene hoy) | $L$ | $L - d$ |
| Presente | $M$ | $L$ |
| Futuro (Luis tendrá lo que Marco tiene hoy) | $M + d$ | $M$ |

Primera frase: hoy Marco tiene el triple de lo que Luis tenía en el pasado: $M = 3(L - d)$. Como $d = M - L$, queda $M = 3(2L - M)$, entonces $4M = 6L$ y $L = \frac{2}{3}M$. Así $d = M - L = \frac{M}{3}$.

Segunda frase (futuro): $(M + d) + M = 70$, entonces $2M + \frac{M}{3} = 70$, de donde $\frac{7M}{3} = 70$ y $M = 30$. Luego $L = 20$ y $d = 10$.

Cuando Luis tenga 41, Marco tendrá $41 + 10 = 51$.

Comprobación: Marco tenía 20 hace 10 años, y Luis entonces tenía 10; $30 = 3\cdot 10$. En 10 años: $40 + 30 = 70$.

**Respuesta: 51 (A).**
@fast
Con razones: $M : L = 3 : 2$, así que $M = 3k$, $L = 2k$, $d = k$. En el futuro las edades son $4k$ y $3k$, que suman $7k = 70$: $k = 10$. La diferencia es 10, y cuando Luis tenga 41, Marco tendrá 51.

@ejercicio
id: rm-edades-r03
tema: rm-edades
nivel: 6
@q
Pedro le dice a Quique: «La suma de nuestras edades es 45 años. Cuando tú tengas la edad que yo tenía cuando tú tenías la tercera parte de la edad que yo tengo, yo tendré 40 años». ¿Cuántos años tiene Pedro?
@opts
A) 27
B) 36
C) 24
D) 33
E) 30
@ans E
@idea
Se aplica **Cruce de tiempos y suma en aspa**, con una frase anidada (un tiempo pasado que sirve para fijar un tiempo futuro). Se traduce de dentro hacia fuera usando que la diferencia de edades $d$ es constante.
@pista
Sea $a$ la edad de Pedro y $b$ la de Quique. «Cuando tú tenías la tercera parte de la edad que yo tengo»: Quique tenía $\frac{a}{3}$.
@trad
Sean $a$ (Pedro) y $b$ (Quique) las edades actuales, con $a + b = 45$.

**Momento 1 (pasado):** Quique tenía $\frac{a}{3}$, es decir, hace $b - \frac{a}{3}$ años. Entonces Pedro tenía $a - \left(b - \frac a3\right) = \frac{4a}{3} - b$.

**Momento 2 (futuro):** Quique tendrá esa edad, $\frac{4a}{3} - b$. Faltan para eso $\frac{4a}{3} - b - b = \frac{4a}{3} - 2b$ años, y entonces Pedro tendrá

$$a + \frac{4a}{3} - 2b = \frac{7a}{3} - 2b = 40.$$

Con $b = 45 - a$: $\dfrac{7a}{3} - 90 + 2a = 40$, entonces $\dfrac{13a}{3} = 130$ y $a = 30$. Así $b = 15$.

Comprobación: Quique tenía 10 (tercera parte de 30) hace 5 años; Pedro tenía entonces 25. Quique tendrá 25 dentro de 10 años y Pedro tendrá 40. La suma actual es $30 + 15 = 45$.

**Respuesta: 30 (E).**
@fast
Prueba las alternativas con $b = 45 - a$ en la condición $\frac{7a}{3} - 2b = 40$. Solo $a = 30$ (con $b = 15$) la cumple: $70 - 30 = 40$. Las demás dan: $a=27,b=18$: $63-36=27$; $a=36,b=9$: $84-18=66$.

@ejercicio
id: rm-edades-r04
tema: rm-edades
nivel: 6
@q
Un padre nacido en el siglo XX cumplió $x$ años en el año $x^2$. Su hijo nació en el año en que el padre cumplió 28 años. ¿Cuántos años cumple el hijo en 2030?
@opts
A) 20
B) 21
C) 23
D) 22
E) 24
@ans D
@idea
Se aplica **Año de nacimiento**: la edad en un año es (año $-$ año de nacimiento). El dato «cumplió $x$ años en el año $x^2$» da el año de nacimiento $x^2 - x$, y el cuadrado perfecto solo cabe en un valor del siglo XX.
@pista
El año de nacimiento es $x^2 - x$. Busca el $x$ que da un año entre 1901 y 2000 (recuerda que $45^2 = 2\,025$).
@trad
El padre nació en $x^2 - x$. Como nació en el siglo XX (1901 a 2000), prueba valores de $x$ cerca de $\sqrt{2\,000} \approx 44{,}7$:

- $x = 44$: nace en $1\,936 - 44 = 1\,892$ (siglo XIX, no sirve).
- $x = 45$: nace en $2\,025 - 45 = 1\,980$ (sirve).
- $x = 46$: nace en $2\,116 - 46 = 2\,070$ (no sirve).

El padre nació en 1980 y cumplió 28 años en $1\,980 + 28 = 2\,008$, año en que nació el hijo.

En 2030 el hijo cumple $2\,030 - 2\,008 = 22$ años.

**Respuesta: 22 (D).**
@fast
$45^2 = 2\,025$ es el único cuadrado cercano que deja el nacimiento en el siglo XX ($2\,025 - 45 = 1\,980$). El hijo nace en $1\,980 + 28 = 2\,008$ y en 2030 tiene $22$.
