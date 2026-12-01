@leccion rm-sucesiones
titulo: Sucesiones, analogías y distribuciones
resumen: Aprenderás a descubrir la regla de una lista de números o letras, a hallar cualquier término sin escribirlos todos y a resolver analogías y distribuciones numéricas. Es el tema de Razonamiento Matemático que más se repite en el examen de la UNCP.
prerrequisitos: nv-enteros, nv-proporcion

@examen
En casi todos los exámenes de la UNCP hay una o dos preguntas de este tema. Se repiten cuatro modelos:

- **Término de lugar $n$.** Te dan 4 o 5 términos y piden el término 20, 40 o 100. Hay que hallar la fórmula $a_n$, no escribir todos los términos.
- **Número de términos.** «¿Cuántos términos tiene 8; 11; 14; …; 125?». Se resuelve con una división y un $+1$.
- **Distribución numérica.** Un triángulo, un círculo o un cuadro con números, y una regla escondida (suma, producto, diferencia de cuadrados) que se cumple en cada figura. Piden el número que falta o $x$.
- **Sucesiones gráficas** (figuras que crecen: puntos, palitos, triángulos). Se cuentan los elementos de las primeras figuras y se trata como sucesión numérica.

Para reconocerlas: mira siempre primero **las diferencias entre términos consecutivos**. Si son iguales, es lineal; si crecen de manera regular, es cuadrática; si el cociente es constante, es geométrica.

@teoria Qué es una sucesión y cómo se estudia
Una **sucesión** es una lista de números (o letras, o figuras) ordenados según una **regla de formación**. Cada elemento es un **término**; se escribe $a_1, a_2, a_3, \dots, a_n$, donde $n$ es el **lugar** que ocupa.

El método universal es escribir las **diferencias** entre términos consecutivos y mirar qué pasa:

@fig {"t":"seq","items":["4","9","14","19","24"],"ops":[["+5","+5","+5","+5"]]}

Si la primera fila de diferencias es constante, la sucesión es **aritmética (lineal)**. Si no lo es, se calculan las diferencias de las diferencias:

@fig {"t":"seq","items":["3","7","13","21","31"],"ops":[["+4","+6","+8","+10"],["+2","+2","+2"]]}

Si la segunda fila es constante, la sucesión es **cuadrática**. Si los términos se multiplican por un mismo número, es **geométrica**.

> **Ejemplo:** en $2,\ 6,\ 18,\ 54$ las diferencias son $4,\ 12,\ 36$ y no se estabilizan; pero cada término es el triple del anterior: es geométrica de razón 3.

@teoria Sucesión aritmética y número de términos
En una sucesión aritmética cada término se obtiene sumando siempre la misma **razón** $r$ al anterior. El término de lugar $n$ es

$$a_n = r\cdot n + (a_1 - r)$$

Truco de lectura: la fórmula es «$r$ veces $n$» más un ajuste. Para $4,\ 9,\ 14,\ 19,\dots$ la razón es $r = 5$, así que $a_n = 5n + (4 - 5) = 5n - 1$. Compruébalo: $a_1 = 4$, $a_2 = 9$, $a_3 = 14$.

> **Ejemplo:** el término 30 de $4,\ 9,\ 14,\ 19,\dots$ es $a_{30} = 5(30) - 1 = 149$.

Para saber **cuántos términos** tiene una lista que va del primer término $a_1$ al último $a_{\text{últ}}$:

$$n = \frac{a_{\text{últ}} - a_1}{r} + 1$$

> **Ejemplo:** la lista $10,\ 15,\ 20,\dots,\ 100$ tiene $\dfrac{100 - 10}{5} + 1 = 19$ términos.

> **Ojo:** el «$+1$» es el error más frecuente. Si tienes 3 saltos entre 4 términos, la división da 3, no 4.

También sirve al revés: para saber **qué lugar ocupa** un término $T$ de la lista, resuelve $r\cdot n + (a_1 - r) = T$.

@teoria Sucesión cuadrática
Cuando las **segundas diferencias** son constantes e iguales a $r$, el término general es un polinomio de segundo grado:

$$a_n = \frac{r}{2}\,n^2 + b\,n + c$$

El coeficiente de $n^2$ es siempre **la mitad de la segunda diferencia**. Los otros dos se obtienen con un método muy rápido: se **resta $\frac{r}{2}n^2$ a cada término** y lo que queda es una sucesión lineal.

> **Ejemplo:** $3,\ 7,\ 13,\ 21,\ 31$ tiene segunda diferencia $2$, entonces $\frac{r}{2} = 1$ y restamos $n^2 = 1,\ 4,\ 9,\ 16,\ 25$. Queda $2,\ 3,\ 4,\ 5,\ 6$, que es $n + 1$. Luego $a_n = n^2 + n + 1$. El término 20 es $400 + 20 + 1 = 421$.

> **Truco:** si la segunda diferencia es 2, la sucesión es «$n^2$ más algo lineal». Si es 4, es «$2n^2$ más algo lineal». Si es 6, «$3n^2$…».

@fig {"t":"seq","items":["3","10","21","36","55"],"ops":[["+7","+11","+15","+19"],["+4","+4","+4"]]}

Aquí la segunda diferencia es 4, así que $\frac{r}{2} = 2$: restamos $2n^2 = 2,\ 8,\ 18,\ 32,\ 50$ y queda $1,\ 2,\ 3,\ 4,\ 5 = n$. Entonces $a_n = 2n^2 + n$.

@teoria Sucesión geométrica, combinadas y alternadas
**Geométrica.** Cada término es el anterior multiplicado por la **razón** $q$:

$$a_n = a_1\cdot q^{\,n-1}$$

> **Ejemplo:** en $5,\ 10,\ 20,\ 40,\dots$ la razón es $q = 2$ y $a_6 = 5\cdot 2^5 = 160$.

**Combinadas.** Mezclan dos reglas. Las más comunes en el examen:

- **Diferencias geométricas:** $1,\ 3,\ 7,\ 15,\ 31$. Las diferencias son $2,\ 4,\ 8,\ 16$ (potencias de 2). Entonces $a_n = 2^n - 1$.
- **Tipo Fibonacci:** cada término es la suma de los dos anteriores: $2,\ 3,\ 5,\ 8,\ 13,\dots$
- **Regla recursiva:** «multiplica por 2 y suma 1»: $1,\ 3,\ 7,\ 15,\dots$ (es la misma de arriba).

@fig {"t":"seq","items":["1","3","7","15","31"],"ops":[["+2","+4","+8","+16"],["+2","+4","+8"]]}

**Alternadas.** Si las diferencias «no cuadran», separa los términos de **lugar impar** y los de **lugar par**: cada grupo suele ser una sucesión simple distinta.

> **Ejemplo:** $4,\ 1,\ 7,\ 3,\ 10,\ 5,\dots$ Los lugares impares son $4,\ 7,\ 10,\dots$ (suma 3) y los pares son $1,\ 3,\ 5,\dots$ (suma 2). El término de lugar $n$ impar es el $\frac{n+1}{2}$-ésimo del primer grupo; el de lugar $n$ par es el $\frac{n}{2}$-ésimo del segundo.

@teoria Sucesiones literales y alfanuméricas
En una **sucesión literal** las letras se reemplazan por su posición en el alfabeto. Aquí se usa el alfabeto español de **27 letras** (con la Ñ):

| A | B | C | D | E | F | G | H | I | J | K | L | M | N | Ñ | O | P | Q | R | S | T | U | V | W | X | Y | Z |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 |

> **Ejemplo:** $B,\ E,\ H,\ K,\ \dots$ equivale a $2,\ 5,\ 8,\ 11,\dots$ (suma 3). El siguiente es $14$, o sea **N**.

> **Ojo:** muchos postulantes olvidan la Ñ y se corren una letra. Si el enunciado no lo aclara, usa 27 letras.

En una **sucesión alfanumérica** conviven letras y números (por ejemplo $A1,\ C3,\ F6,\ J10,\dots$). Se estudian por separado: la parte literal y la parte numérica tienen su propia regla.

Las **sucesiones de días o meses** se reducen a residuos: lunes, martes, … se repiten cada 7. Si hoy es martes, dentro de 100 días será el día que corresponde a $100 \bmod 7 = 2$ después de martes, o sea jueves.

@teoria Analogías y distribuciones numéricas
**Analogía numérica.** Hay una misma regla entre los números de cada fila y se pide completar la que falta. Se prueba la operación con la primera fila y se **verifica con la segunda** antes de usarla.

> **Ejemplo:** $5\ (21)\ 2$ ; $6\ (32)\ 2$ ; $7\ (x)\ 3$. Con la primera fila, $5\cdot 2 = 10$ y $5 + 2 = 7$ no dan 21, pero $5^2 - 2^2 = 21$ sí. Se verifica en la segunda: $6^2 - 2^2 = 32$. La regla es válida y $x = 7^2 - 3^2 = 40$.

El método seguro: escribe **todas** las operaciones elementales (suma, resta, producto, cuadrados, diferencia de cuadrados) con la primera fila y quédate solo con las que dan el resultado en la segunda.

**Distribución numérica o gráfica.** Los números están en triángulos, círculos o cuadros. Se busca la regla en las figuras completas y se aplica a la incompleta. Las reglas típicas:

| Regla | Ejemplo |
|---|---|
| Centro = suma de los vértices | $2,\ 5,\ 4 \to 11$ |
| Centro = producto menos otro número | $5\cdot 4 - 3 = 17$ |
| Resultado = suma de cuadrados | $2^2 + 3^2 = 13$ |
| Resultado = diferencia de cuadrados | $8^2 - 2^2 = 60$ |
| Producto de extremos ÷ otro número | $\dfrac{6\cdot 4}{2} = 12$ |

> **Truco:** empieza por las operaciones más simples. Casi nunca la regla combina más de dos operaciones.

@formulas
- Aritmética: $a_n = r\cdot n + (a_1 - r)$, con $r$ = razón.
- Número de términos: $n = \dfrac{a_{\text{últ}} - a_1}{r} + 1$.
- Cuadrática: $a_n = \dfrac{r}{2}\,n^2 + bn + c$, con $r$ = segunda diferencia (se resta $\frac{r}{2}n^2$ y queda una sucesión lineal).
- Geométrica: $a_n = a_1\cdot q^{\,n-1}$.
- Diferencias $2,\ 4,\ 8,\ 16,\dots$ en la sucesión $\Rightarrow a_n = a_1 + 2^n - 2$ (por ejemplo, $1,\ 3,\ 7,\dots \to 2^n - 1$).
- Alternadas: separa lugares impares y pares; el término $n$ impar es el $\frac{n+1}{2}$ del grupo impar y el $n$ par es el $\frac{n}{2}$ del grupo par.
- Alfabeto de 27 letras: A = 1, … , N = 14, Ñ = 15, O = 16, … , Z = 27.

@errores
- Olvidar el «$+1$» al contar términos: $\frac{125 - 8}{3} = 39$ son los saltos, no los términos.
- Tomar como $a_n$ la fórmula $r\cdot n$ sin restar el ajuste $(a_1 - r)$.
- En cuadráticas, usar la segunda diferencia como coeficiente de $n^2$ en lugar de su **mitad**.
- Calcular el término 20 «sumando de 20 en 20» a mano; es lento y se erra. Usa la fórmula.
- En sucesiones literales, olvidar la Ñ y correrse una letra.
- En alternadas, confundir el lugar $n$ con el lugar dentro del grupo (el término 21 es el 11.º del grupo impar, no el 21.º).
- Aceptar una regla que funciona en una fila pero no se verifica en la otra.

@ejemplo De la teoría al ejercicio: término lineal y número de términos
@q
En la sucesión $7,\ 12,\ 17,\ 22,\dots$ el término de lugar 60 vale $T$. ¿Cuántos términos tiene la sucesión $7,\ 12,\ 17,\dots,\ T$?
@idea
Se aplican dos fórmulas de la tarjeta **Sucesión aritmética y número de términos**. Las diferencias son todas $+5$ (lineal). Si $T$ es el término 60, la lista termina en el lugar 60, así que tiene 60 términos; el cálculo se usa para comprobarlo.
@trad
La razón es $r = 5$. El término general es $a_n = 5n + (7 - 5) = 5n + 2$.

El término 60 es $T = 5(60) + 2 = 302$.

Cuenta los términos de $7,\ 12,\ \dots,\ 302$:

$$n = \frac{302 - 7}{5} + 1 = \frac{295}{5} + 1 = 59 + 1 = 60$$

**Respuesta: 60 términos.**
@fast
Si $T$ es el término de lugar 60, la lista que termina en $T$ tiene **exactamente 60 términos**: el lugar de un término es justo cuántos términos hay hasta él. No hace falta calcular $T$.

@ejemplo De la teoría al ejercicio: cuadrática
@q
Halla el término de lugar 20 de la sucesión $5,\ 8,\ 13,\ 20,\ 29,\dots$
@idea
Se aplica la tarjeta **Sucesión cuadrática**. Las diferencias $3,\ 5,\ 7,\ 9$ no son constantes, pero las segundas diferencias sí lo son ($2$).
@trad
Primeras diferencias: $3,\ 5,\ 7,\ 9$. Segundas diferencias: $2,\ 2,\ 2$. Entonces $r = 2$ y el coeficiente de $n^2$ es $\frac{r}{2} = 1$.

Resta $n^2 = 1,\ 4,\ 9,\ 16,\ 25$ a cada término: $5-1 = 4$, $8-4 = 4$, $13 - 9 = 4$, $20 - 16 = 4$. Queda la constante 4.

Entonces $a_n = n^2 + 4$ y

$$a_{20} = 20^2 + 4 = 404$$

**Respuesta: 404.**
@fast
Mira el primer término $a_1 = 5$ y compáralo con $1^2 = 1$: sobran 4. Pruébalo con $a_2 = 8$: $2^2 + 4 = 8$ y con $a_3$: $9 + 4 = 13$. Si los tres coinciden, la fórmula es $n^2 + 4$ y el resto es $400 + 4$.

@ejemplo De la teoría al ejercicio: combinada con diferencias geométricas
@q
En la sucesión $2,\ 3,\ 5,\ 9,\ 17,\ 33,\dots$ ¿cuánto vale el décimo término?
@idea
Se aplica la tarjeta **Sucesión geométrica, combinadas y alternadas**. Las diferencias $1,\ 2,\ 4,\ 8,\ 16$ son potencias de 2: es combinada con diferencias geométricas.
@trad
Calcula las diferencias: $3-2 = 1$, $5 - 3 = 2$, $9 - 5 = 4$, $17 - 9 = 8$, $33 - 17 = 16$.

Cada diferencia es el doble de la anterior. Las diferencias hasta el término 10 son $1,\ 2,\ 4,\ 8,\ 16,\ 32,\ 64,\ 128,\ 256$ (9 diferencias). Su suma es $2^9 - 1 = 511$.

El décimo término es $a_{10} = 2 + 511 = 513$.

**Respuesta: 513.**
@fast
Compara cada término con las potencias de 2: $2^0 = 1,\ 2^1 = 2,\ 2^2 = 4,\ 2^3 = 8,\ 2^4 = 16,\ 2^5 = 32$. Los términos son $1+1,\ 2+1,\ 4+1,\ 8+1,\ 16+1,\ 32+1$. Entonces $a_n = 2^{n-1} + 1$ y $a_{10} = 2^9 + 1 = 513$.

@ejercicio
id: rm-sucesiones-e01
nivel: 1
diag: si
@q
Un ciclista de Huancayo entrena aumentando su recorrido diario: el primer día recorre 7 km, el segundo 12 km, el tercero 17 km, el cuarto 22 km, y así sucesivamente. ¿Cuántos kilómetros recorrerá el día 40?
@opts
A) 207
B) 197
C) 202
D) 200
E) 205
@ans C
@idea
Los recorridos $7,\ 12,\ 17,\ 22,\dots$ suben siempre lo mismo: es una **sucesión aritmética**. Se usa $a_n = r\cdot n + (a_1 - r)$ de la tarjeta **Sucesión aritmética y número de términos**.
@trad
La razón es $r = 12 - 7 = 5$.

El término general es $a_n = 5n + (7 - 5) = 5n + 2$.

Para el día 40: $a_{40} = 5(40) + 2 = 202$.

**Respuesta: 202 km (C).** La trampa 200 sale de olvidar el ajuste $+2$.
@fast
Del día 1 al día 40 hay 39 saltos de 5 km: $7 + 39\cdot 5 = 7 + 195 = 202$.

@ejercicio
id: rm-sucesiones-e02
nivel: 1
@q
¿Cuántos términos tiene la sucesión $8,\ 11,\ 14,\ \dots,\ 125$?
@opts
A) 39
B) 40
C) 41
D) 42
E) 38
@ans B
@idea
Es una sucesión aritmética de razón 3 y piden **cuántos términos** tiene: se usa $n = \dfrac{a_{\text{últ}} - a_1}{r} + 1$.
@trad
La razón es $r = 11 - 8 = 3$.

$$n = \frac{125 - 8}{3} + 1 = \frac{117}{3} + 1 = 39 + 1 = 40$$

**Respuesta: 40 (B).** Los 39 son los saltos entre términos; falta sumar 1.
@fast
Cada término es de la forma $3k + 5$: $8 = 3(1) + 5$, $11 = 3(2) + 5$. Si $3k + 5 = 125$, entonces $k = 40$, que es el número de términos.

@ejercicio
id: rm-sucesiones-e03
nivel: 1
@q
En un laboratorio de la UNCP, una colonia de bacterias se duplica cada hora. Si a la primera hora hay 5 bacterias, después de la segunda hay 10, después de la tercera 20, y así sucesivamente. ¿Cuántas bacterias hay a la octava hora?
@opts
A) 320
B) 1 280
C) 635
D) 640
E) 400
@ans D
@idea
Cada término es el doble del anterior: **sucesión geométrica** de razón 2. Se usa $a_n = a_1\cdot q^{\,n-1}$.
@trad
Los datos son $a_1 = 5$ y $q = 2$.

$$a_8 = 5\cdot 2^{7} = 5\cdot 128 = 640$$

**Respuesta: 640 (D).** La trampa 320 es el término 7 ($5\cdot 2^6$) y 1 280 es el término 9.
@fast
Escribe los términos que faltan duplicando: 5, 10, 20, 40, 80, 160, 320, **640**. El octavo es 640.

@ejercicio
id: rm-sucesiones-e04
nivel: 2
diag: si
@q
Halla el término de lugar 15 de la sucesión $4,\ 7,\ 12,\ 19,\ 28,\dots$
@opts
A) 228
B) 225
C) 231
D) 243
E) 213
@ans A
@idea
Las diferencias $3,\ 5,\ 7,\ 9$ no son constantes pero sus diferencias sí: **sucesión cuadrática**. Se usa la tarjeta **Sucesión cuadrática**.
@trad
Primeras diferencias: $3,\ 5,\ 7,\ 9$. Segundas diferencias: $2,\ 2,\ 2$. El coeficiente de $n^2$ es $\dfrac{2}{2} = 1$.

Resta $n^2 = 1,\ 4,\ 9,\ 16,\ 25$ a la sucesión: queda $3,\ 3,\ 3,\ 3,\ 3$. Entonces $a_n = n^2 + 3$.

$$a_{15} = 15^2 + 3 = 225 + 3 = 228$$

**Respuesta: 228 (A).** La alternativa 225 olvida el $+3$.
@fast
Como $a_1 = 4 = 1^2 + 3$, $a_2 = 7 = 2^2 + 3$ y $a_3 = 12 = 3^2 + 3$, ya se ve que es «cuadrado más 3». Entonces $15^2 + 3 = 228$.

@ejercicio
id: rm-sucesiones-e05
nivel: 2
@q
En la sucesión $4,\ 1,\ 7,\ 3,\ 10,\ 5,\ 13,\ 7,\dots$ se pide la suma del término de lugar 21 con el término de lugar 30.
@opts
A) 65
B) 68
C) 123
D) 61
E) 63
@ans E
@idea
Los números no siguen una sola regla: los de lugar impar suben de 3 en 3 y los de lugar par suben de 2 en 2. Es una **sucesión alternada** (tarjeta **Sucesión geométrica, combinadas y alternadas**).
@trad
Lugares impares: $4,\ 7,\ 10,\ 13,\dots$ (razón 3). Lugares pares: $1,\ 3,\ 5,\ 7,\dots$ (razón 2).

El lugar 21 es impar: es el $\dfrac{21 + 1}{2} = 11$.º término del primer grupo.

$$4 + 3(10) = 34$$

El lugar 30 es par: es el $\dfrac{30}{2} = 15$.º término del segundo grupo.

$$1 + 2(14) = 29$$

Suma: $34 + 29 = 63$.

**Respuesta: 63 (E).** La alternativa 123 sale de usar 21 y 30 como si fueran lugares dentro de cada grupo.
@fast
Para el grupo impar: $4,\ 7,\ 10,\dots$ es $3k + 1$, y el lugar 21 es $k = 11$: $3(11) + 1 = 34$. Para el grupo par: $1,\ 3,\ 5,\dots$ es $2k - 1$, y el lugar 30 es $k = 15$: $2(15) - 1 = 29$. Suma 63.

@ejercicio
id: rm-sucesiones-e06
nivel: 2
@q
¿Qué letra continúa en la sucesión $A,\ C,\ F,\ J,\ \tilde{N},\ \dots$? (Considera el alfabeto de 27 letras, con la Ñ.)
@opts
A) S
B) T
C) U
D) V
E) R
@ans B
@idea
Es una **sucesión literal**: cada letra se cambia por su posición en el alfabeto y se estudian las diferencias (tarjeta **Sucesiones literales y alfanuméricas**).
@trad
Posiciones: A = 1, C = 3, F = 6, J = 10, Ñ = 15.

La sucesión numérica $1,\ 3,\ 6,\ 10,\ 15$ tiene diferencias $2,\ 3,\ 4,\ 5$. La siguiente diferencia es 6: $15 + 6 = 21$.

En el alfabeto de 27 letras, la posición 21 es **T** (S = 20, T = 21).

**Respuesta: T (B).** La alternativa U sale de olvidar la Ñ y contar con 26 letras.
@fast
Los números $1,\ 3,\ 6,\ 10,\ 15$ son los **números triangulares**; el siguiente es $21 = 15 + 6$. Para ubicar la letra, cuenta hacia atrás desde la Z = 27: Z, Y, X, W, V, U, T son las posiciones 27 a 21.

@ejercicio
id: rm-sucesiones-e07
nivel: 2
@q
En cada fila existe una misma relación entre los números. Halla $x$:

$$3\ (15)\ 2 \qquad 4\ (28)\ 3 \qquad 6\ (x)\ 5$$
@opts
A) 61
B) 60
C) 66
D) 72
E) 55
@ans C
@idea
Es una **analogía numérica** (tarjeta **Analogías y distribuciones numéricas**): se busca una regla que funcione con las **dos** filas completas y luego se aplica a la tercera.
@trad
Prueba con la primera fila ($3$ y $2$ dan $15$): $3 + 2 = 5$ y $5\cdot 3 = 15$. Es decir, $(a + b)\cdot a$.

Verifica con la segunda fila: $(4 + 3)\cdot 4 = 7\cdot 4 = 28$. Coincide.

Aplica a la tercera: $(6 + 5)\cdot 6 = 11\cdot 6 = 66$.

**Respuesta: 66 (C).** La alternativa 61 es $6^2 + 5^2$ y 55 es $(6 + 5)\cdot 5$ (se invirtió el factor).
@fast
La regla $(a + b)\cdot a$ se puede leer como $a^2 + ab$: $9 + 6 = 15$, $16 + 12 = 28$ y $36 + 30 = 66$.

@ejercicio
id: rm-sucesiones-e08
nivel: 2
@q
En cada fila de la tabla se cumple la misma regla entre los tres primeros números y el resultado. Halla el número que falta.

| Izquierda | Derecha | Base | Resultado |
|---|---|---|---|
| 5 | 4 | 3 | 17 |
| 7 | 2 | 6 | 8 |
| 6 | 5 | 4 | $x$ |
@opts
A) 34
B) 24
C) 20
D) 26
E) 15
@ans D
@idea
Es una **distribución numérica**: la regla se descubre en las filas completas y se aplica a la que falta (tarjeta **Analogías y distribuciones numéricas**). Primero prueba con producto y suma, que son lo más frecuente.
@trad
En la primera fila: $5\cdot 4 = 20$ y $20 - 3 = 17$. Regla probable: $\text{Izq}\cdot\text{Der} - \text{Base}$.

Verifica en la segunda fila: $7\cdot 2 - 6 = 14 - 6 = 8$. Coincide.

Aplica a la tercera: $6\cdot 5 - 4 = 30 - 4 = 26$.

**Respuesta: 26 (D).** La alternativa 34 sale de sumar la base en lugar de restarla.
@fast
Descarta reglas con las dos filas: la suma de los tres da $12$ y $15$, no sirve. Entonces busca con el producto, que es el único que se acerca al resultado ($20 \to 17$ y $14 \to 8$): en ambas se resta la base. Con $30$ y base $4$, queda 26.

@ejercicio
id: rm-sucesiones-e09
nivel: 3
@q
En el pueblo de Chupaca se numeran los lotes de una urbanización con los números $3,\ 7,\ 11,\ 15,\ 19,\dots$, de manera que el último lote tiene el número 999. ¿Cuántos lotes tienen un número de **tres cifras**?
@opts
A) 225
B) 224
C) 226
D) 250
E) 249
@ans A
@idea
Es una sucesión aritmética y piden cuántos términos están entre 100 y 999. Se halla $a_n$ y los lugares donde empieza y termina el rango de tres cifras (tarjeta **Sucesión aritmética y número de términos**).
@trad
La razón es 4, entonces $a_n = 4n + (3 - 4) = 4n - 1$.

El último es 999: $4n - 1 = 999 \Rightarrow n = 250$. Hay 250 lotes en total.

Los de **una o dos cifras** son los menores que 100: $4n - 1 \le 99 \Rightarrow n \le 25$. Son 25 lotes (hasta el 99).

Los de tres cifras: $250 - 25 = 225$.

**Respuesta: 225 (A).** La alternativa 224 sale de restar 26 (el primer lote de tres cifras es el 26.º, no el 25.º).
@fast
Los términos son los números que terminan en 3, 7, 11, … o sea $4k - 1$. Los de tres cifras empiezan en $103$ (lugar 26) y terminan en $999$ (lugar 250). Cantidad: $250 - 26 + 1 = 225$.

@ejercicio
id: rm-sucesiones-e10
nivel: 3
@q
En la sucesión $3,\ 10,\ 21,\ 36,\ 55,\dots$ ¿qué lugar ocupa el término 1 485?
@opts
A) 26
B) 28
C) 30
D) 25
E) 27
@ans E
@idea
Las diferencias $7,\ 11,\ 15,\ 19$ crecen de 4 en 4, así que es **cuadrática**. Hay que hallar $a_n$ y resolver $a_n = 1\,485$ (tarjeta **Sucesión cuadrática**).
@trad
Segundas diferencias: $4,\ 4,\ 4$. El coeficiente de $n^2$ es $\dfrac{4}{2} = 2$.

Resta $2n^2 = 2,\ 8,\ 18,\ 32,\ 50$: queda $1,\ 2,\ 3,\ 4,\ 5$, que es $n$. Entonces $a_n = 2n^2 + n$.

Resuelve $2n^2 + n = 1\,485$, o sea $2n^2 + n - 1\,485 = 0$:

$$n = \frac{-1 + \sqrt{1 + 8\cdot 1\,485}}{4} = \frac{-1 + \sqrt{11\,881}}{4} = \frac{-1 + 109}{4} = 27$$

**Respuesta: lugar 27 (E).**
@fast
Factoriza: $a_n = n(2n + 1)$. Descompón $1\,485 = 27\cdot 55$ y comprueba que $2(27) + 1 = 55$. Entonces $n = 27$. También puedes probar la alternativa E: $2(729) + 27 = 1\,485$.
