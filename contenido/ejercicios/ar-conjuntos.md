@ejercicio
id: ar-conjuntos-r01
tema: ar-conjuntos
nivel: 3
@q
En un grupo de 120 alumnos de un colegio de Huancayo, 70 practican fútbol, 55 practican vóley y 20 no practican ninguno de los dos deportes. ¿Cuántos practican exactamente un deporte?
@opts
A) 25
B) 45
C) 50
D) 75
E) 100
@ans D
@idea
Se aplica **Diagramas de Venn con dos conjuntos**. El dato «ninguno» permite hallar primero cuántos practican algún deporte, y con eso la intersección.
@pista
Los que practican al menos un deporte son $120 - 20$.
@trad
Practican algún deporte: $120 - 20 = 100$.

Por la fórmula de la unión: $n(F \cup V) = n(F) + n(V) - n(F \cap V)$, es decir $100 = 70 + 55 - x$, y $x = 25$ practican ambos.

Solo fútbol: $70 - 25 = 45$. Solo vóley: $55 - 25 = 30$.

Exactamente un deporte: $45 + 30 = 75$.

**Respuesta: 75 (D).** La trampa 25 es la intersección y la 100 es la unión.
@fast
Exactamente uno $= n(F) + n(V) - 2\,n(F\cap V)$. Con $n(F\cap V) = 70+55-100 = 25$: $125 - 50 = 75$.

@ejercicio
id: ar-conjuntos-r02
tema: ar-conjuntos
nivel: 5
@q
De 100 personas, 60 leen la revista A, 50 leen la revista B y 40 leen la revista C. Se sabe que 25 leen A y B, 20 leen B y C, y 15 leen A y C (estas cantidades incluyen a quienes leen las tres revistas). Si 6 personas no leen ninguna, ¿cuántas leen exactamente una revista?
@opts
A) 36
B) 42
C) 46
D) 48
E) 52
@ans B
@idea
Se aplica **Diagramas de Venn con tres conjuntos**. Primero se halla la intersección triple con la unión ($100 - 6$) y luego se restan las zonas compartidas.
@pista
Usa $n(A\cup B\cup C) = \sum n - \sum n(\text{pares}) + n(A\cap B\cap C)$.
@trad
Leen alguna revista: $100 - 6 = 94$.

$$94 = (60 + 50 + 40) - (25 + 20 + 15) + t = 150 - 60 + t \Rightarrow t = 4$$

Solo A: $60 - 25 - 15 + 4 = 24$. Solo B: $50 - 25 - 20 + 4 = 9$. Solo C: $40 - 20 - 15 + 4 = 9$.

Exactamente una: $24 + 9 + 9 = 42$.

Comprobación: dos revistas exactamente $= 60 - 3\cdot4 = 48$; $42 + 48 + 4 + 6 = 100$ ✓.

**Respuesta: 42 (B).**
@fast
Exactamente una $= \sum n - 2\sum(\text{pares}) + 3t = 150 - 120 + 12 = 42$, con $t = 4$ obtenido de la unión.

@ejercicio
id: ar-conjuntos-r03
tema: ar-conjuntos
nivel: 6
@q
Los conjuntos $A$ y $B$ cumplen: $n(A) = 2\,n(B)$, $A \cap B$ tiene 7 subconjuntos propios y $n(A \cup B) = 12$. ¿Cuántos subconjuntos de $A \cup B$ contienen a todos los elementos de $A \cap B$ y no contienen a ningún elemento de $B - A$?
@opts
A) 64
B) 127
C) 128
D) 256
E) 1 024
@ans C
@idea
Se combinan **Cardinal y conjunto potencia** y **Diagramas de Venn con dos conjuntos**. Con los datos se hallan los tres cardinales de las zonas del diagrama; luego los elementos obligados y prohibidos no cuentan, y solo los «libres» duplican las posibilidades.
@pista
Un conjunto de $k$ elementos tiene $2^k - 1$ subconjuntos propios.
@trad
$A \cap B$ tiene $2^k - 1 = 7$ subconjuntos propios, así que $k = 3$.

Sea $n(B) = b$, entonces $n(A) = 2b$ y $12 = 2b + b - 3$, de donde $b = 5$ y $n(A) = 10$.

Zonas: $A \cap B$ con 3, $A - B$ con $10 - 3 = 7$ y $B - A$ con $5 - 3 = 2$ (suma $3 + 7 + 2 = 12$ ✓).

El subconjunto debe incluir los 3 elementos de $A \cap B$, excluir los 2 de $B - A$, y puede incluir o no cada uno de los 7 de $A - B$: $2^7 = 128$.

**Respuesta: 128 (C).** La trampa 1 024 es $2^{10}$, olvidando las condiciones.
@fast
Solo cuentan los elementos libres: $A - B$ tiene $10 - 3 = 7$. Cada uno se elige o no: $2^7 = 128$.

@ejercicio
id: ar-conjuntos-r04
tema: ar-conjuntos
nivel: 6
@q
En un grupo de 120 personas, 90 hablan quechua, 80 hablan inglés y 75 hablan francés. Sea $m$ el mínimo y $M$ el máximo posible de personas que hablan los tres idiomas. Halla $m + M$.
@opts
A) 80
B) 75
C) 85
D) 5
E) 70
@ans A
@idea
Se aplica **Máximos y mínimos con interseccion**. El mínimo de la intersección triple sale de contar los que **no** hablan cada idioma; el máximo es el menor de los tres conjuntos.
@pista
Cuenta cuántos no hablan cada idioma y suma esas faltas.
@trad
No hablan quechua: $120 - 90 = 30$. No hablan inglés: $120 - 80 = 40$. No hablan francés: $120 - 75 = 45$.

Como mucho, $30 + 40 + 45 = 115$ personas no hablan al menos uno de los idiomas. Entonces hablan los tres, como mínimo, $120 - 115 = 5$.

Máximo: no puede superar al conjunto más pequeño, 75. Se alcanza cuando los francoparlantes son todos también ingleses y quechuas (75 $\subset$ 80 $\subset$ 90).

$m + M = 5 + 75 = 80$.

**Respuesta: 80 (A).**
@fast
Mínimo $= \text{suma de los tres} - 2\cdot\text{total} = 245 - 240 = 5$. Máximo $=$ el menor $= 75$. Suma 80.
