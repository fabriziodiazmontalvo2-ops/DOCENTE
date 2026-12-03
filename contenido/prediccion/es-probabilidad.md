@ejercicio
id: es-probabilidad-p01
tema: es-probabilidad
nivel: 4
pred: 2027-I
@q
En una campaña de vacunación en Chilca se atendió a 200 niños. La tabla resume parte de los datos.

| | Varones | Mujeres | Total |
|---|---|---|---|
| Menores de 3 años | 42 | | 90 |
| De 3 a 5 años | | 44 | |
| Total | | | 200 |

Si se elige al azar a uno de los **varones** atendidos, ¿cuál es la probabilidad de que sea menor de 3 años?
@opts
A) $\dfrac{21}{100}$
B) $\dfrac{7}{15}$
C) $\dfrac{7}{18}$
D) $\dfrac{11}{18}$
E) $\dfrac{27}{50}$
@ans C
@idea
Se completa la **tabla de doble entrada** con las sumas por filas y columnas. La frase «se elige a uno de los varones» indica una **probabilidad condicional**: el espacio muestral ya no son los 200 niños, sino solo los varones.
@pista
Completa primero la fila de 3 a 5 años: su total es $200 - 90$.
@trad
Completa la tabla:

- Mujeres menores de 3 años: $90 - 42 = 48$.
- Total de 3 a 5 años: $200 - 90 = 110$.
- Varones de 3 a 5 años: $110 - 44 = 66$.
- Total de varones: $42 + 66 = 108$; total de mujeres: $48 + 44 = 92$ (y $108 + 92 = 200$).

| | Varones | Mujeres | Total |
|---|---|---|---|
| Menores de 3 años | 42 | 48 | 90 |
| De 3 a 5 años | 66 | 44 | 110 |
| Total | 108 | 92 | 200 |

Como se elige entre los varones, los casos posibles son 108 y los favorables (varones menores de 3 años), 42:

$$P = \frac{42}{108} = \frac{7}{18}$$

**Respuesta: $\dfrac{7}{18}$ (C).**

@ejercicio
id: es-probabilidad-p02
tema: es-probabilidad
nivel: 3
pred: 2027-I
@q
En una rifa en Concepción participan 6 varones y 4 mujeres, cada uno con un solo boleto. Se sortean 3 canastas iguales y ninguna persona puede ganar más de una. ¿Cuál es la probabilidad de que exactamente dos canastas sean ganadas por mujeres?
@opts
A) $\dfrac15$
B) $\dfrac{3}{10}$
C) $\dfrac13$
D) $\dfrac25$
E) $\dfrac{1}{30}$
@ans B
@idea
Como las canastas son iguales, lo que importa es **qué grupo de 3 personas** gana: los casos se cuentan con **combinaciones**. Casos favorables: elegir 2 de las 4 mujeres y 1 de los 6 varones.
@pista
Casos totales: $C(10,\ 3)$. Casos favorables: $C(4,\ 2)\cdot C(6,\ 1)$.
@trad
Casos totales (grupos de 3 ganadores entre 10 personas):

$$C(10,\ 3) = \frac{10\cdot 9\cdot 8}{6} = 120$$

Casos favorables (2 mujeres y 1 varón):

$$C(4,\ 2)\cdot C(6,\ 1) = 6\cdot 6 = 36$$

$$P = \frac{36}{120} = \frac{3}{10}$$

**Respuesta: $\dfrac{3}{10}$ (B).**
@fast
Sortea una canasta tras otra: la probabilidad de «mujer, mujer, varón» en ese orden es $\dfrac{4}{10}\cdot\dfrac39\cdot\dfrac68 = \dfrac{1}{10}$, y el varón puede salir en cualquiera de los 3 sorteos: $3\cdot\dfrac{1}{10} = \dfrac{3}{10}$.

@ejercicio
id: es-probabilidad-p03
tema: es-probabilidad
nivel: 4
pred: 2027-I
@q
Un dado está cargado de modo que la probabilidad de obtener cada número es proporcional a ese número. Se lanza el dado y se sabe que salió un número par. ¿Cuál es la probabilidad de que sea mayor que 3?
@opts
A) $\dfrac23$
B) $\dfrac{10}{21}$
C) $\dfrac47$
D) $\dfrac12$
E) $\dfrac56$
@ans E
@idea
«Proporcional al número» significa $P(k) = c\cdot k$; la constante sale de que las seis probabilidades suman 1. «Se sabe que salió par» es una **probabilidad condicional**: $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
@pista
$c(1 + 2 + 3 + 4 + 5 + 6) = 1$, así que $P(k) = \dfrac{k}{21}$.
@trad
$P(k) = ck$ y $c(1 + 2 + \dots + 6) = 21c = 1$, así que $P(k) = \dfrac{k}{21}$.

Par: $P(B) = \dfrac{2 + 4 + 6}{21} = \dfrac{12}{21}$.

Par y mayor que 3 (es decir, 4 o 6): $P(A \cap B) = \dfrac{4 + 6}{21} = \dfrac{10}{21}$.

$$P(A \mid B) = \frac{10/21}{12/21} = \frac{10}{12} = \frac56$$

**Respuesta: $\dfrac56$ (E).**
@fast
Dentro de los pares, los pesos son $2$, $4$ y $6$ (el $21$ se cancela). Los mayores que 3 pesan $4 + 6 = 10$ de un total de $12$: $\dfrac{10}{12} = \dfrac56$. (Con un dado no cargado saldría $\dfrac23$: esa es la trampa).

@ejercicio
id: es-probabilidad-p04
tema: es-probabilidad
nivel: 4
pred: 2027-I
@q
Según el pronóstico para un fin de semana en Huancayo, la probabilidad de que llueva el sábado es 0,4; la de que llueva el domingo, 0,5, y la de que no llueva ninguno de los dos días, 0,3. Indica el valor de verdad de las proposiciones:

I. La probabilidad de que llueva ambos días es 0,2.

II. La probabilidad de que llueva solo el sábado es 0,3.

III. Los sucesos «llueve el sábado» y «llueve el domingo» son independientes.
@opts
A) VFV
B) VVV
C) VVF
D) FVV
E) FFV
@ans A
@idea
«No llueve ninguno de los dos días» es el **complemento de la unión**: $P(S \cup D) = 1 - 0{,}3$. Con la **regla de la adición** se obtiene la intersección. Dos sucesos son **independientes** si $P(S \cap D) = P(S)\cdot P(D)$.
@pista
$P(S \cup D) = P(S) + P(D) - P(S \cap D)$.
@trad
Sean $S$: «llueve el sábado» y $D$: «llueve el domingo». Como $P(\text{ninguno}) = 0{,}3$: $P(S \cup D) = 1 - 0{,}3 = 0{,}7$.

Regla de la adición:

$$0{,}7 = 0{,}4 + 0{,}5 - P(S \cap D) \;\Rightarrow\; P(S \cap D) = 0{,}2$$

**I.** Llueve ambos días: $0{,}2$. Verdadera.

**II.** Solo el sábado: $P(S) - P(S \cap D) = 0{,}4 - 0{,}2 = 0{,}2$, no $0{,}3$. Falsa.

**III.** $P(S)\cdot P(D) = 0{,}4\cdot 0{,}5 = 0{,}2 = P(S \cap D)$: son independientes. Verdadera.

**Respuesta: VFV (A).**
@fast
Llena el diagrama de Venn desde la intersección: ambos $0{,}2$, solo sábado $0{,}2$, solo domingo $0{,}3$ y fuera $0{,}3$ (suman 1).

@fig {"t":"venn","sets":["Sábado","Domingo"],"vals":{"S":"0,2","SD":"0,2","D":"0,3","out":"0,3"}}

Se ve que II es falsa, y $0{,}4\cdot 0{,}5 = 0{,}2$ confirma la independencia.

@ejercicio
id: es-probabilidad-p05
tema: es-probabilidad
nivel: 4
pred: 2027-I
@q
En un juego de la feria dominical de Huancayo, una urna contiene 3 bolas rojas y 5 negras. El jugador extrae 2 bolas a la vez; gana S/ 12 por cada bola roja y pierde S/ 4 por cada bola negra. ¿Cuál es la ganancia esperada del jugador en cada juego?
@opts
A) S/ 2
B) S/ 4
C) S/ 6
D) S/ 8
E) S/ 9
@ans B
@idea
La **esperanza matemática** es $E = \sum g_i\cdot P_i$: cada ganancia posible por su probabilidad. Al sacar 2 bolas a la vez hay tres resultados (2 rojas, 1 y 1, 2 negras), cuyas probabilidades se cuentan con **combinaciones**.
@pista
Hay $C(8,\ 2) = 28$ pares posibles. ¿Cuántos tienen 2 rojas, 1 roja y 1 negra, y 2 negras?
@trad
Casos totales: $C(8,\ 2) = 28$.

| Resultado | Casos | Ganancia |
|---|---|---|
| 2 rojas | $C(3,\ 2) = 3$ | $+24$ |
| 1 roja y 1 negra | $3\cdot 5 = 15$ | $12 - 4 = +8$ |
| 2 negras | $C(5,\ 2) = 10$ | $-8$ |

Control: $3 + 15 + 10 = 28$.

$$E = \frac{3\cdot 24 + 15\cdot 8 + 10\cdot(-8)}{28} = \frac{72 + 120 - 80}{28} = \frac{112}{28} = 4$$

**Respuesta: S/ 4 (B).**
@fast
Por linealidad de la esperanza: en promedio salen $2\cdot\dfrac38 = \dfrac34$ de bola roja y $2\cdot\dfrac58 = \dfrac54$ de bola negra. Ganancia esperada: $12\cdot\dfrac34 - 4\cdot\dfrac54 = 9 - 5 = 4$ soles.

@ejercicio
id: es-probabilidad-p06
tema: es-probabilidad
nivel: 5
pred: 2027-I
@q
Se lanzan dos dados normales y se sabe que la suma de los resultados es mayor que 7. ¿Cuál es la probabilidad de que al menos uno de los dados muestre 6?
@opts
A) $\dfrac14$
B) $\dfrac{11}{36}$
C) $\dfrac{5}{12}$
D) $\dfrac35$
E) $\dfrac23$
@ans D
@idea
«Se sabe que la suma es mayor que 7» **reduce el espacio muestral** (probabilidad condicional): ya no son 36 resultados, sino solo los de suma 8, 9, 10, 11 o 12. Dentro de ellos se cuentan los que tienen algún 6.
@pista
Cuenta los pares ordenados con suma 8, 9, 10, 11 y 12, y en cada suma, cuántos tienen un 6.
@trad
Pares ordenados con suma mayor que 7 y, entre ellos, los que tienen al menos un 6:

| Suma | Pares | Casos | Con algún 6 |
|---|---|---|---|
| 8 | (2,6), (3,5), (4,4), (5,3), (6,2) | 5 | 2 |
| 9 | (3,6), (4,5), (5,4), (6,3) | 4 | 2 |
| 10 | (4,6), (5,5), (6,4) | 3 | 2 |
| 11 | (5,6), (6,5) | 2 | 2 |
| 12 | (6,6) | 1 | 1 |
| Total | | 15 | 9 |

El nuevo espacio muestral tiene 15 resultados y 9 son favorables:

$$P = \frac{9}{15} = \frac35$$

**Respuesta: $\dfrac35$ (D).**
@fast
Cuenta los pares con algún 6 y suma mayor que 7: si el primer dado es 6, el segundo puede ser 2, 3, 4, 5 o 6 (5 pares); si el segundo es 6 y el primero no, el primero es 2, 3, 4 o 5 (4 pares). Son 9. Los pares con suma mayor que 7 son $\dfrac{36 - 6}{2} = 15$ (los 36 sin los 6 de suma 7, repartidos por simetría entre «más de 7» y «menos de 7»). $P = \dfrac{9}{15} = \dfrac35$.
