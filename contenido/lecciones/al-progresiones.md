@leccion al-progresiones
titulo: Progresiones aritméticas y geométricas
resumen: Aprenderás a reconocer una progresión aritmética o geométrica, a hallar un término cualquiera y a sumar sus términos (incluida la suma infinita), con problemas de ahorro, pagos y rebotes.
prerrequisitos: al-exponentes

@examen
Las progresiones aparecen en Álgebra y en Razonamiento Matemático de la UNCP con estos modelos:

- **Progresión aritmética con términos literales:** «$2a-1,\ 7,\ a+b,\ 19$ están en progresión aritmética, halla $a^2 + b^2$». Se usa que la **diferencia es constante**.
- **Tres cantidades en progresión geométrica** con producto dado: el término central es la raíz cúbica del producto.
- **Suma de términos** y **término $n$-ésimo** en problemas de contexto: pagos, ahorros, crecimiento.
- **Suma infinita** con razón menor que 1: la distancia que recorre una pelota que rebota, por ejemplo.

Reconoce cuál es: si los términos **se suman** una cantidad fija, es aritmética; si se **multiplican** por una cantidad fija, es geométrica.

@teoria Progresión aritmética (PA): término $n$-ésimo
Una **progresión aritmética** es una lista de números en la que cada término se obtiene **sumando la misma cantidad $r$** (la razón) al anterior.

$$a_1,\ a_1 + r,\ a_1 + 2r,\ a_1 + 3r,\ \dots$$

El término de lugar $n$ es:

$$a_n = a_1 + (n - 1)\,r$$

> **Ejemplo:** en la PA $5,\ 8,\ 11,\ \dots$ la razón es $r = 3$. El término 20 es $a_{20} = 5 + 19\cdot 3 = 62$.

Si te dan dos términos cualesquiera, la razón es $r = \dfrac{a_m - a_k}{m - k}$.

> **Ejemplo:** si $a_3 = 11$ y $a_7 = 27$, entonces $r = \dfrac{27 - 11}{4} = 4$.

**Medios aritméticos.** Insertar $k$ medios entre $A$ y $B$ es crear una PA con $k + 2$ términos: la razón es $r = \dfrac{B - A}{k + 1}$.

> **Ejemplo:** 4 medios entre 3 y 23: $r = \dfrac{23 - 3}{5} = 4$. La PA es $3,\ 7,\ 11,\ 15,\ 19,\ 23$.

@teoria Suma de una PA
La suma de los $n$ primeros términos de una PA es:

$$S_n = \frac{n\,(a_1 + a_n)}{2} = \frac{n\,\big[2a_1 + (n-1)r\big]}{2}$$

La primera fórmula se usa cuando conoces el último término; la segunda, cuando conoces la razón.

> **Ejemplo:** la suma de los 30 primeros múltiplos de 5 ($5, 10, \dots, 150$) es $S = \dfrac{30(5 + 150)}{2} = 2\,325$.

> **Truco:** en una PA, el término central es el **promedio** de los extremos. Con tres términos $a,\ b,\ c$ en PA: $b = \dfrac{a + c}{2}$. Y la suma de $n$ términos es $n$ veces el promedio de los extremos.

@teoria Progresión geométrica (PG): término $n$-ésimo
Una **progresión geométrica** es una lista donde cada término se obtiene **multiplicando por la misma cantidad $q$** (la razón) al anterior.

$$a_1,\ a_1 q,\ a_1 q^2,\ a_1 q^3,\ \dots \qquad a_n = a_1\cdot q^{\,n-1}$$

> **Ejemplo:** en la PG $2,\ 6,\ 18,\ \dots$ la razón es $q = 3$. El sexto término es $a_6 = 2\cdot 3^5 = 486$.

La razón se obtiene dividiendo: $q = \dfrac{a_{k+1}}{a_k}$.

Con **tres términos** $a,\ b,\ c$ en PG: $b^2 = a\cdot c$ (el central es la **media geométrica**). Para tres números en PG se plantea $\dfrac{x}{q},\ x,\ xq$, cuyo producto es $x^3$.

> **Ejemplo:** tres números en PG de producto 216: el central es $\sqrt[3]{216} = 6$.

@teoria Suma de una PG: finita e infinita
**Suma finita** de los $n$ primeros términos (con $q \neq 1$):

$$S_n = a_1\cdot\frac{q^n - 1}{q - 1}$$

> **Ejemplo:** $3 + 6 + 12 + \dots$ (7 términos): $S_7 = 3\cdot\dfrac{2^7 - 1}{2 - 1} = 3\cdot 127 = 381$.

**Suma infinita.** Si $|q| < 1$, los términos se hacen cada vez más pequeños y la suma tiene un valor definido:

$$S_\infty = \frac{a_1}{1 - q} \qquad (|q| < 1)$$

> **Ejemplo:** $18 + 6 + 2 + \dfrac{2}{3} + \cdots$ tiene $a_1 = 18$ y $q = \dfrac{1}{3}$: $S_\infty = \dfrac{18}{1 - \frac{1}{3}} = 27$.

> **Ojo:** si $|q| \ge 1$ la suma infinita **no** tiene fórmula (crece sin límite).

@teoria Cómo se leen los problemas de contexto
Traduce el enunciado a una lista de números y decide el tipo:

| El problema dice… | Es… | Se usa |
|---|---|---|
| «cada mes paga **S/ 20 más**», «cada día **5 más**» | PA | $a_n = a_1 + (n-1)r$ y $S_n$ |
| «se **duplica**», «aumenta el **10 %**», «rebota los **$\frac{3}{5}$**» | PG | $a_n = a_1 q^{n-1}$ y $S_n$ |
| «y así sucesivamente, **sin parar**» con razón menor que 1 | PG infinita | $S_\infty = \dfrac{a_1}{1 - q}$ |

> **Ejemplo:** una pelota se deja caer desde 10 m y rebota $\dfrac{3}{5}$ de su altura anterior. Las alturas de rebote forman una PG de $a_1 = 6$ y $q = \dfrac{3}{5}$.

@formulas
- PA: $a_n = a_1 + (n-1)r$; $\quad S_n = \dfrac{n(a_1 + a_n)}{2}$; $\quad b = \dfrac{a + c}{2}$
- Medios aritméticos: $r = \dfrac{B - A}{k + 1}$
- PG: $a_n = a_1 q^{n-1}$; $\quad S_n = a_1\dfrac{q^n - 1}{q - 1}$; $\quad b^2 = ac$
- PG infinita ($|q| < 1$): $S_\infty = \dfrac{a_1}{1 - q}$

@errores
- Usar $a_n = a_1 + nr$ (el correcto es $(n-1)r$).
- Contar mal los términos: de 12 a 40 en pasos de 4 hay $\dfrac{40-12}{4} + 1 = 8$ términos, no 7.
- Aplicar la suma infinita cuando $|q| \ge 1$.
- En una PG, restar para hallar la razón en lugar de dividir.
- En problemas de rebote, olvidar que la pelota **sube y baja** (cada rebote cuenta dos veces).
- Confundir $S_n$ con $a_n$: la suma no es el último término.

@ejemplo De la teoría al ejercicio: término $n$-ésimo y suma de una PA
@q
En una PA el tercer término es 11 y el séptimo es 27. Halla el término 20 y la suma de los 20 primeros términos.
@idea
Se aplican **Progresión aritmética: término $n$-ésimo** (para la razón y el primer término) y **Suma de una PA**.
@trad
Razón: $r = \dfrac{a_7 - a_3}{7 - 3} = \dfrac{27 - 11}{4} = 4$.

Primer término: $a_3 = a_1 + 2r \Rightarrow 11 = a_1 + 8 \Rightarrow a_1 = 3$.

Término 20: $a_{20} = 3 + 19\cdot 4 = 79$.

Suma: $S_{20} = \dfrac{20(3 + 79)}{2} = 10\cdot 82 = 820$.

**Respuesta: $a_{20} = 79$ y $S_{20} = 820$.**
@fast
Como $r = 4$, desde $a_3 = 11$ hasta $a_{20}$ hay 17 saltos: $a_{20} = 11 + 17\cdot 4 = 79$. No hace falta hallar $a_1$ para el término. Para la suma, $\dfrac{20(3 + 79)}{2}$ sí lo usa; también sirve $S_n = n\cdot\text{promedio}$.

@ejemplo Tres cantidades en PG
@q
Tres números positivos en progresión geométrica tienen producto 216 y suma 21. Halla el mayor.
@idea
Tres términos en PG: **Progresión geométrica** con $\dfrac{x}{q},\ x,\ xq$. El producto es $x^3$, lo que da el término central.
@trad
Producto: $\dfrac{x}{q}\cdot x\cdot xq = x^3 = 216 \Rightarrow x = 6$.

Suma: $\dfrac{6}{q} + 6 + 6q = 21 \Rightarrow \dfrac{6}{q} + 6q = 15 \Rightarrow 6 + 6q^2 = 15q \Rightarrow 2q^2 - 5q + 2 = 0$.

Factoriza: $(2q - 1)(q - 2) = 0$, entonces $q = \dfrac{1}{2}$ o $q = 2$.

Con $q = 2$ los números son $3,\ 6,\ 12$ (con $q = \frac{1}{2}$ son los mismos en orden inverso).

**Respuesta: 12.**
@fast
Central $= \sqrt[3]{216} = 6$. Busca dos números que multipliquen 36 (producto de los extremos, $6^2$) y sumen $21 - 6 = 15$: son 3 y 12.

@ejemplo Suma infinita: la pelota que rebota
@q
Una pelota se deja caer desde 10 m. Cada vez que toca el piso rebota hasta $\dfrac{3}{5}$ de la altura de la que cayó. ¿Qué distancia total recorre hasta detenerse?
@idea
Cada rebote es una PG de razón $\dfrac{3}{5} < 1$: **Suma de una PG infinita**. Hay que contar que cada rebote tiene subida **y** bajada.
@trad
Primera caída: 10 m.

Alturas de rebote: $6,\ 3{,}6,\ 2{,}16,\ \dots$ (PG con $a_1 = 6$ y $q = \dfrac{3}{5}$).

Suma de las alturas: $S_\infty = \dfrac{6}{1 - \frac{3}{5}} = \dfrac{6}{\frac{2}{5}} = 15$.

Cada altura se recorre dos veces (sube y baja): $2\cdot 15 = 30$.

Distancia total: $10 + 30 = 40$ m.

**Respuesta: 40 m.**
@fast
Fórmula de rebote: distancia $= h\cdot\dfrac{1 + q}{1 - q} = 10\cdot\dfrac{1{,}6}{0{,}4} = 40$.

@ejercicio
id: al-progresiones-e01
nivel: 1
diag: si
@q
Halla el término 20 de la progresión aritmética $5,\ 8,\ 11,\ \dots$
@opts
A) 65
B) 62
C) 59
D) 60
E) 57
@ans B
@idea
La lista suma 3 cada vez: es una **PA** con $a_1 = 5$ y $r = 3$. Se usa $a_n = a_1 + (n-1)r$.
@trad
$$a_{20} = 5 + (20 - 1)\cdot 3 = 5 + 57 = 62$$

**Respuesta: 62 (B).** El 65 sale de usar $nr$ en lugar de $(n-1)r$.

@ejercicio
id: al-progresiones-e02
nivel: 1
@q
Halla el sexto término de la progresión geométrica $2,\ 6,\ 18,\ \dots$
@opts
A) 162
B) 1 458
C) 486
D) 54
E) 972
@ans C
@idea
Cada término se multiplica por 3: es una **PG** con $a_1 = 2$ y $q = 3$. Se usa $a_n = a_1 q^{n-1}$.
@trad
$$a_6 = 2\cdot 3^{5} = 2\cdot 243 = 486$$

**Respuesta: 486 (C).** El 1 458 resulta de usar $3^6$.

@ejercicio
id: al-progresiones-e03
nivel: 2
diag: si
@q
Los números $2a - 1,\ 7,\ a + b,\ 19$ están en progresión aritmética. Halla $a^2 + b^2$.
@opts
A) 130
B) 145
C) 170
D) 100
E) 181
@ans B
@idea
En una **PA** la diferencia entre términos consecutivos es constante. Con los términos numéricos $7$ y $19$ se halla la razón.
@trad
Entre el segundo y el cuarto término hay 2 saltos: $19 - 7 = 2r \Rightarrow r = 6$.

Tercer término: $a + b = 7 + 6 = 13$.

Primer término: $2a - 1 = 7 - 6 = 1 \Rightarrow a = 1$. Entonces $b = 12$.

$$a^2 + b^2 = 1 + 144 = 145$$

**Respuesta: 145 (B).** La PA completa es $1,\ 7,\ 13,\ 19$.
@fast
Rellena la progresión con la razón: $1,\ 7,\ 13,\ 19$. Los términos literales son $2a - 1 = 1$ y $a + b = 13$, de donde $a = 1$ y $b = 12$.

@ejercicio
id: al-progresiones-e04
nivel: 2
@q
Tres números positivos están en progresión geométrica. Su producto es 216 y su suma es 21. ¿Cuál es el mayor?
@opts
A) 18
B) 12
C) 9
D) 36
E) 8
@ans B
@idea
Tres términos en **PG**: se escribe $\dfrac{x}{q},\ x,\ xq$. El producto es $x^3$, que da el central.
@trad
$x^3 = 216 \Rightarrow x = 6$.

Suma: $\dfrac{6}{q} + 6 + 6q = 21 \Rightarrow 2q^2 - 5q + 2 = 0 \Rightarrow (2q - 1)(q - 2) = 0$.

Con $q = 2$: los números son $3,\ 6,\ 12$. Comprueba: producto $3\cdot6\cdot12 = 216$ y suma $21$.

**Respuesta: 12 (B).**
@fast
Central 6. Los extremos suman $21 - 6 = 15$ y multiplican $6^2 = 36$. Dos números con suma 15 y producto 36: $3$ y $12$.

@ejercicio
id: al-progresiones-e05
nivel: 2
@q
Una pelota se deja caer desde 10 m de altura. En cada rebote sube $\dfrac{3}{5}$ de la altura de la que cayó. ¿Qué distancia total recorre hasta detenerse?
@opts
A) 25 m
B) 30 m
C) 50 m
D) 40 m
E) 35 m
@ans D
@idea
Alturas de rebote en **PG infinita** de razón $\dfrac{3}{5}$. Se suma con $S_\infty = \dfrac{a_1}{1 - q}$ y cada rebote se cuenta dos veces.
@trad
Primera caída: 10 m. Alturas de rebote: $6,\ 3{,}6,\ \dots$ con $a_1 = 6$ y $q = 0{,}6$.

$$S_\infty = \frac{6}{1 - 0{,}6} = 15$$

Cada rebote sube y baja: $2\cdot 15 = 30$ m.

Total: $10 + 30 = 40$ m.

**Respuesta: 40 m (D).** El 30 olvida la primera caída; el 25 es solo la suma de alturas más la caída.
@fast
Fórmula directa: $d = h\cdot\dfrac{1 + q}{1 - q} = 10\cdot\dfrac{1{,}6}{0{,}4} = 40$.

@ejercicio
id: al-progresiones-e06
nivel: 3
@q
Una comerciante de Huancayo paga una deuda así: S/ 100 el primer mes y cada mes S/ 20 más que el mes anterior. ¿En cuántos meses habrá pagado S/ 3 600 en total?
@opts
A) 12
B) 18
C) 20
D) 15
E) 16
@ans D
@idea
Pagos que aumentan una cantidad fija: **PA** con $a_1 = 100$ y $r = 20$. El total pagado es $S_n$ y se iguala a 3 600.
@trad
$$S_n = \frac{n\big[2\cdot 100 + (n-1)20\big]}{2} = \frac{n(180 + 20n)}{2} = n(90 + 10n)$$

Igualar a 3 600: $10n^2 + 90n = 3\,600 \Rightarrow n^2 + 9n - 360 = 0$.

Factoriza: $(n + 24)(n - 15) = 0$. Como $n > 0$, $n = 15$.

Comprueba: el pago del mes 15 es $100 + 14\cdot 20 = 380$ y $S_{15} = \dfrac{15(100 + 380)}{2} = 3\,600$.

**Respuesta: 15 meses (D).**
@fast
Prueba con la alternativa del medio: $n = 15$ da $S_{15} = 15\cdot 240 = 3\,600$. Con $n = 16$ la suma sería $16\cdot 250 = 4\,000$, que ya se pasa.
