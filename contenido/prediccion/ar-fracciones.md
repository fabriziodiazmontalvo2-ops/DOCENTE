@ejercicio
id: ar-fracciones-p01
tema: ar-fracciones
nivel: 4
pred: 2027-I
@q
La fracción propia $\dfrac{a}{37}$ genera un decimal periódico puro cuyo período está formado por tres cifras consecutivas y crecientes. Halla $a$.
@opts
A) 16
B) 21
C) 12
D) 19
E) 23
@ans B
@idea
Como $37 \cdot 27 = 999$, toda fracción de denominador 37 se escribe con denominador 999: $\dfrac{a}{37} = \dfrac{27a}{999} = 0{,}\widehat{\ldots}$, y su **período es el número $27a$** (con ceros a la izquierda si hace falta). Un múltiplo de 27 es múltiplo de 9: su **suma de cifras** es múltiplo de 9.
@pista
Amplifica por 27 para llegar al denominador 999. ¿Qué condición cumplen las cifras de un múltiplo de 27?
@trad
Amplifica la fracción por 27:

$$\frac{a}{37} = \frac{27a}{999} = 0{,}\widehat{\overline{xyz}}, \quad \text{donde } \overline{xyz} = 27a$$

El período tiene tres cifras consecutivas crecientes: $x$, $x + 1$, $x + 2$. Su suma es $3x + 3$.

Como $27a$ es múltiplo de 9, su suma de cifras también: $3x + 3 = 3(x + 1)$ es múltiplo de 9, así que $x + 1$ es múltiplo de 3. Con $x \le 7$, queda $x = 2$ o $x = 5$: los períodos posibles son 234 y 567.

Ahora el período debe ser múltiplo de 27: $234 \div 27$ no es exacta, pero $567 \div 27 = 21$.

Entonces $a = 21$. Comprueba: $\dfrac{21}{37} = \dfrac{567}{999} = 0{,}567567\ldots$

**Respuesta: 21 (B).**
@fast
Prueba los períodos de cifras consecutivas crecientes que sean múltiplos de 27: 012, 123, 234, 345, 456, 567, 678, 789. Solo $567 = 27 \cdot 21$ lo es, así que $a = 21$. (Con cifras decrecientes saldría $432 = 27 \cdot 16$: es la trampa 16.)

@ejercicio
id: ar-fracciones-p02
tema: ar-fracciones
nivel: 4
pred: 2027-I
@q
Una fracción es equivalente a $\dfrac{391}{527}$, la suma de sus términos es un cuadrado perfecto y su denominador es menor que 500. ¿Cuál es el numerador de dicha fracción?
@opts
A) 115
B) 92
C) 161
D) 138
E) 184
@ans D
@idea
Toda fracción **equivalente** se obtiene de la fracción **irreducible** multiplicando ambos términos por un mismo $k$. Por eso primero se simplifica $\dfrac{391}{527}$; luego la condición «cuadrado perfecto» se resuelve con la **descomposición en primos** de la suma de términos.
@pista
$391 = 17 \cdot 23$ y $527 = 17 \cdot 31$.
@trad
Simplifica dividiendo entre 17:

$$\frac{391}{527} = \frac{17 \cdot 23}{17 \cdot 31} = \frac{23}{31}$$

Las fracciones equivalentes son $\dfrac{23k}{31k}$, y la suma de sus términos es $23k + 31k = 54k$.

Descompón: $54k = 2 \cdot 3^3 \cdot k$. Para que sea cuadrado perfecto, todos los exponentes deben ser pares: a $k$ le debe faltar como mínimo un 2 y un 3, es decir, $k = 6 \cdot m^2$: $k = 6,\ 24,\ 54, \ldots$

Denominador menor que 500: $31k < 500 \Rightarrow k \le 16$. Solo sirve $k = 6$.

La fracción es $\dfrac{23 \cdot 6}{31 \cdot 6} = \dfrac{138}{186}$; la suma $138 + 186 = 324 = 18^2$. El numerador es 138.

**Respuesta: 138 (D).**
@fast
$\dfrac{391}{527} = \dfrac{23}{31}$ y la suma de términos es $54k$. El menor $k$ que vuelve cuadrado a $54k = 2 \cdot 27 \cdot k$ es $k = 6$ ($54 \cdot 6 = 324 = 18^2$), y el siguiente ($k = 24$) ya da denominador 744. Numerador: $23 \cdot 6 = 138$.

@ejercicio
id: ar-fracciones-p03
tema: ar-fracciones
nivel: 3
pred: 2027-I
@q
Calcula el valor de:

$$E = \frac{0{,}2\widehat{3} + 0{,}1\widehat{6}}{0{,}\widehat{6}}$$
@opts
A) $\dfrac{3}{5}$
B) $\dfrac{2}{5}$
C) $\dfrac{5}{3}$
D) $\dfrac{1}{2}$
E) $\dfrac{2}{3}$
@ans A
@idea
Cada decimal periódico se reemplaza por su **fracción generatriz**. Periódico puro: período sobre tantos nueves como cifras tiene el período. Periódico mixto: (número sin coma $-$ parte no periódica) sobre tantos nueves como cifras periódicas seguidos de tantos ceros como cifras no periódicas.
@pista
$0{,}2\widehat{3}$ tiene una cifra no periódica (2) y una periódica (3): su denominador es 90.
@trad
Convierte los decimales periódicos mixtos (denominador 90):

$$0{,}2\widehat{3} = \frac{23 - 2}{90} = \frac{21}{90} = \frac{7}{30}, \qquad 0{,}1\widehat{6} = \frac{16 - 1}{90} = \frac{15}{90} = \frac{1}{6}$$

Convierte el periódico puro: $0{,}\widehat{6} = \dfrac{6}{9} = \dfrac{2}{3}$.

Suma el numerador: $\dfrac{7}{30} + \dfrac{1}{6} = \dfrac{7}{30} + \dfrac{5}{30} = \dfrac{12}{30} = \dfrac{2}{5}$.

Divide: $E = \dfrac{2}{5} \div \dfrac{2}{3} = \dfrac{2}{5} \cdot \dfrac{3}{2} = \dfrac{3}{5}$.

**Respuesta: $\dfrac{3}{5}$ (A).**
@fast
Suma directamente con denominador 90: $\dfrac{21 + 15}{90} = \dfrac{36}{90} = \dfrac{2}{5}$. Luego $\dfrac{2}{5} \div \dfrac{2}{3} = \dfrac{3}{5}$.

@ejercicio
id: ar-fracciones-p04
tema: ar-fracciones
nivel: 4
pred: 2027-I
@q
El denominador de una fracción excede en 5 unidades a su numerador. Si al numerador se le aumentan 6 unidades y al denominador se le disminuyen 3 unidades, se obtiene una fracción que es el doble de la original. ¿Cuál es la suma de los términos de la fracción original?
@opts
A) 20
B) 30
C) 35
D) 15
E) 25
@ans E
@idea
Se plantea la fracción con **una sola incógnita** (numerador $N$, denominador $N + 5$) y se traduce «el doble de la original» en una igualdad entre fracciones, que se resuelve **multiplicando en cruz**.
@pista
La fracción nueva es $\dfrac{N + 6}{(N + 5) - 3} = \dfrac{N + 6}{N + 2}$.
@trad
Sea $N$ el numerador; el denominador es $N + 5$ y la fracción es $\dfrac{N}{N + 5}$.

La fracción modificada es $\dfrac{N + 6}{N + 2}$ y vale el doble de la original:

$$\frac{N + 6}{N + 2} = \frac{2N}{N + 5}$$

Multiplica en cruz: $(N + 6)(N + 5) = 2N(N + 2)$, es decir $N^2 + 11N + 30 = 2N^2 + 4N$.

Ordena: $N^2 - 7N - 30 = 0$, que se factoriza como $(N - 10)(N + 3) = 0$. Como $N$ es positivo, $N = 10$.

La fracción original es $\dfrac{10}{15}$. Comprueba: la nueva es $\dfrac{16}{12} = \dfrac{4}{3}$, y el doble de $\dfrac{10}{15} = \dfrac{2}{3}$ es $\dfrac{4}{3}$.

Suma de términos: $10 + 15 = 25$.

**Respuesta: 25 (E).**
@fast
Prueba con las alternativas: la suma $N + (N + 5)$ debe ser impar y dar un $N$ entero. Con 25: $N = 10$, fracción $\dfrac{10}{15} = \dfrac{2}{3}$, y $\dfrac{16}{12} = \dfrac{4}{3}$ es su doble. Cumple. (Con 15, $N = 5$: $\dfrac{11}{7} \ne \dfrac{2 \cdot 5}{10} = 1$; con 35, $N = 15$: $\dfrac{21}{17} \ne \dfrac{30}{20}$.)

@ejercicio
id: ar-fracciones-p05
tema: ar-fracciones
nivel: 5
pred: 2027-I
@q
Si se cumple que

$$\frac{\overline{ab}}{\overline{ba}} = 0{,}8\widehat{n}$$

calcula $a + b + n$.
@opts
A) 6
B) 13
C) 12
D) 14
E) 10
@ans C
@idea
Se escribe la **generatriz** del periódico mixto: $0{,}8\widehat{n} = \dfrac{80 + n - 8}{90} = \dfrac{72 + n}{90}$, un valor entre 0,8 y 0,9. Luego se usa que un numeral y su invertido cumplen $\overline{ab} + \overline{ba} = 11(a + b)$ y $\overline{ba} - \overline{ab} = 9(b - a)$.
@pista
Si $\dfrac{\overline{ab}}{\overline{ba}} = \dfrac{p}{q}$ irreducible, entonces $\overline{ab} = pk$ y $\overline{ba} = qk$. Suma y resta esas igualdades.
@trad
Generatriz: $0{,}8\widehat{n} = \dfrac{72 + n}{90}$. Para $n = 0, 1, \ldots, 9$ las fracciones irreducibles posibles son $\dfrac{4}{5}, \dfrac{73}{90}, \dfrac{37}{45}, \dfrac{5}{6}, \dfrac{38}{45}, \dfrac{77}{90}, \dfrac{13}{15}, \dfrac{79}{90}, \dfrac{8}{9}, \dfrac{9}{10}$.

Si $\dfrac{\overline{ab}}{\overline{ba}} = \dfrac{p}{q}$ (irreducible), existe $k$ con $\overline{ab} = pk$ y $\overline{ba} = qk$. Si $q$ fuera 45 o 90, el numeral $\overline{ba}$ de dos cifras solo podría ser 45 o 90; su invertido $\overline{ab}$ sería 54 (y $\dfrac{54}{45} > 1$) o 09 (que no tiene dos cifras). Así que $q$ es 5, 6, 15, 9 o 10.

Sumando y restando: $(p + q)k = 11(a + b)$ y $(q - p)k = 9(b - a)$.

Con $\dfrac{5}{6}$: $11k = 11(a + b)$ y $k = 9(b - a)$, así que $a + b = 9(b - a)$, es decir $10a = 8b$ o $5a = 4b$: $a = 4$, $b = 5$ (y $k = 9$). Comprueba: $\dfrac{45}{54} = \dfrac{5}{6} = 0{,}8333\ldots$, entonces $n = 3$.

Las otras fracciones de denominador pequeño no dan cifras: con $\dfrac{4}{5}$ resulta $9k = 11(a+b)$ y $k = 9(b - a)$, de donde $46a = 35b$ (imposible con cifras); con $\dfrac{13}{15}$ sale $137a = 115b$; con $\dfrac{8}{9}$, $82a = 71b$; con $\dfrac{9}{10}$, $91a = 80b$. Ninguna tiene solución con cifras del 1 al 9.

Por lo tanto $a = 4$, $b = 5$, $n = 3$ y $a + b + n = 12$.

**Respuesta: 12 (C).**
@fast
La fracción está entre 0,8 y 0,9: $8(10b + a) \le 10(10a + b) < 9(10b + a)$, es decir $70b \le 92a$ y $91a < 80b$. Así $b$ queda entre $1{,}14a$ y $1{,}31a$, y los únicos pares son $(4;5)$, $(5;6)$, $(6;7)$, $(7;8)$ y $(7;9)$.

Divide: $\dfrac{45}{54} = 0{,}8333\ldots$, $\dfrac{56}{65} = 0{,}8615\ldots$, $\dfrac{67}{76} = 0{,}8815\ldots$, $\dfrac{78}{87} = 0{,}8965\ldots$, $\dfrac{79}{97} = 0{,}8144\ldots$ Solo $\dfrac{45}{54} = 0{,}8\widehat{3}$ tiene la forma pedida: $4 + 5 + 3 = 12$.
