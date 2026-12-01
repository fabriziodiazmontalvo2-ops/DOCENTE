@leccion ar-primos-mcd
titulo: Números primos, MCD y MCM
resumen: Aprenderás a descomponer un número en factores primos, contar sus divisores y calcular el MCD y el MCM de varios números. Es la base de muchos problemas de aplicación de la UNCP.
prerrequisitos: ar-divisibilidad

@examen
La UNCP trae entre una y dos preguntas de este tema en la mayoría de los exámenes. Los modelos son:

- **Cantidad de divisores** de un número escrito como potencias de primos, a veces con una incógnita en el exponente.
- **MCD y MCM dados**: se piden los números, su producto o su suma (se usa $A \cdot B = \text{MCD} \cdot \text{MCM}$).
- **Algoritmo de Euclides** con cocientes dados.
- **Problemas de aplicación con MCM**: «cada cuánto tiempo coinciden», «cuántas barras caben en cajas cúbicas».
- **Problemas de aplicación con MCD**: «dividir un terreno en parcelas cuadradas lo más grandes posible».
- **Contar primos** en una lista dada.

La clave es la **descomposición canónica**: casi todo sale de los exponentes.

@teoria Números primos y compuestos
Un número es **primo** si tiene exactamente dos divisores: 1 y él mismo. Los primeros son $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, \dots$ El 2 es el único primo par.

Un número es **compuesto** si tiene más de dos divisores. El 1 no es primo ni compuesto.

Para saber si $N$ es primo, se prueba dividirlo entre los primos cuyo cuadrado no pasa de $N$. Si ninguno lo divide, es primo.

> **Ejemplo:** ¿es primo 91? Primos hasta $\sqrt{91} \approx 9{,}5$: 2, 3, 5, 7. El 7 divide a 91 ($91 = 7 \cdot 13$). Entonces **no** es primo. En cambio 89 sí lo es: no lo divide ninguno de 2, 3, 5, 7.

> **Truco:** los «falsos primos» que más usa el examen son 51 $(3 \cdot 17)$, 57 $(3 \cdot 19)$, 87 $(3 \cdot 29)$, 91 $(7 \cdot 13)$ y 119 $(7 \cdot 17)$.

Dos números son **primos entre sí** (PESI) si su único divisor común es 1. Por ejemplo, 8 y 15 son PESI aunque ninguno sea primo.

@teoria Descomposición canónica
Todo número compuesto se escribe de una sola manera como producto de **potencias de primos**:

$$N = p_1^{a} \cdot p_2^{b} \cdot p_3^{c} \cdots$$

Se obtiene dividiendo entre primos hasta llegar a 1.

> **Ejemplo:** $360 = 2^3 \cdot 3^2 \cdot 5$ (porque $360 \to 180 \to 90 \to 45 \to 15 \to 5 \to 1$ dividiendo entre $2, 2, 2, 3, 3, 5$).

Esa forma te dice todo: qué primos tiene $N$, con qué exponente y cuántos divisores.

@teoria Cantidad y suma de divisores
Si $N = p^{a} \cdot q^{b} \cdot r^{c}$, entonces:

$$\text{cantidad de divisores} = (a + 1)(b + 1)(c + 1)$$

$$\text{suma de divisores} = \frac{p^{a+1} - 1}{p - 1} \cdot \frac{q^{b+1} - 1}{q - 1} \cdot \frac{r^{c+1} - 1}{r - 1}$$

> **Ejemplo:** $360 = 2^3 \cdot 3^2 \cdot 5$ tiene $(3+1)(2+1)(1+1) = 4 \cdot 3 \cdot 2 = 24$ divisores. Su suma de divisores es $(1 + 2 + 4 + 8)(1 + 3 + 9)(1 + 5) = 15 \cdot 13 \cdot 6 = 1\,170$.

Otras cantidades útiles, con $D$ = cantidad de divisores:

| Qué se cuenta | Fórmula |
|---|---|
| Divisores primos | cantidad de primos distintos de $N$ |
| Divisores compuestos | $D - (\text{primos}) - 1$ |
| Divisores impares | quita el factor 2 y cuenta |
| Divisores que son cuadrado perfecto | exponentes pares: $\left(\lfloor a/2 \rfloor + 1\right)\cdots$ |

> **Ejemplo:** $360$ tiene $24$ divisores, de los cuales 3 son primos (2, 3, 5) y 1 es el 1. Compuestos: $24 - 3 - 1 = 20$.

> **Recuerda:** un número tiene una **cantidad impar** de divisores si y solo si es cuadrado perfecto (todos sus exponentes son pares).

@teoria MCD y MCM por descomposición
- **MCD** (máximo común divisor): el mayor número que divide a todos. Se toman los primos **comunes** con su **menor** exponente.
- **MCM** (mínimo común múltiplo): el menor número que es múltiplo de todos. Se toman **todos** los primos con su **mayor** exponente.

> **Ejemplo:** $A = 2^3 \cdot 3^2 \cdot 5 = 360$ y $B = 2^2 \cdot 3^3 = 108$.
> $\text{MCD} = 2^2 \cdot 3^2 = 36$ (comunes con el menor exponente).
> $\text{MCM} = 2^3 \cdot 3^3 \cdot 5 = 1\,080$ (todos con el mayor exponente).

También se puede hallar por **descomposición simultánea**: se divide la lista entre un primo, se repite, y el MCM es el producto de todos los divisores usados.

> **Ejemplo:** para 12, 18 y 30 se divide entre 2 (6, 9, 15), entre 3 (2, 3, 5) y ya no hay un primo que divida a todos ni a dos: MCM $= 2 \cdot 3 \cdot 2 \cdot 3 \cdot 5 = 180$. El MCD $= 2 \cdot 3 = 6$ (los primos que dividieron a los tres a la vez).

@teoria Algoritmo de Euclides
Para el MCD de dos números se dividen sucesivamente: el divisor pasa a ser dividendo y el residuo a ser divisor, hasta que el residuo es 0. El **último divisor** es el MCD.

> **Ejemplo:** MCD de 1 365 y 585.
> $1\,365 = 585 \cdot 2 + 195$ (cociente 2, residuo 195).
> $585 = 195 \cdot 3 + 0$ (cociente 3, residuo 0).
> El último divisor es 195, entonces $\text{MCD}(1\,365,\ 585) = 195$.

La tabla de Euclides suele darse con los **cocientes** y se piden los números:

| | 2 | 3 | |
|---|---|---|---|
| 1 365 | 585 | 195 | 0 |

> **Ojo:** el MCD de dos números consecutivos es siempre 1 (son PESI). Si el residuo llega a 1, el MCD es 1.

@teoria Propiedades de MCD y MCM
Si $\text{MCD}(A, B) = d$, entonces $A = d \cdot p$ y $B = d \cdot q$ con $p$ y $q$ **primos entre sí**. De ahí salen:

$$\text{MCM}(A, B) = d \cdot p \cdot q \qquad\qquad A \cdot B = \text{MCD} \cdot \text{MCM}$$

> **Ejemplo:** si $\text{MCD} = 4$ y $\text{MCM} = 120$, entonces $A \cdot B = 480$. Además $p \cdot q = \dfrac{120}{4} = 30$.

Otras propiedades:
- Si $A$ es múltiplo de $B$: $\text{MCD}(A, B) = B$ y $\text{MCM}(A, B) = A$.
- Si $A$ y $B$ son PESI: $\text{MCD} = 1$ y $\text{MCM} = A \cdot B$.
- Si multiplicas o divides ambos números por $n$, MCD y MCM quedan multiplicados o divididos por $n$.

@teoria Problemas de aplicación
- **Usa MCM** cuando preguntan **cuándo coinciden** de nuevo (luces, buses, turnos), o el **menor** tamaño o cantidad que se puede formar con piezas de distinto tamaño.
- **Usa MCD** cuando preguntan por **dividir en partes iguales lo más grande posible** (parcelas, cajas, grupos) o por el **mayor** tamaño de la porción.

> **Ejemplo (MCM):** dos buses salen del terminal cada 20 y 30 minutos. Coinciden cada $\text{MCM}(20, 30) = 60$ minutos.

> **Ejemplo (MCD):** una cinta de 84 cm y otra de 120 cm se cortan en trozos iguales lo más largos posible: $\text{MCD}(84, 120) = 12$ cm. Salen $7 + 10 = 17$ trozos.

@formulas
- $N = p^a q^b r^c \Rightarrow$ cantidad de divisores $= (a+1)(b+1)(c+1)$
- Suma de divisores: $\dfrac{p^{a+1} - 1}{p - 1} \cdot \dfrac{q^{b+1} - 1}{q - 1} \cdots$
- Divisores compuestos $= D - (\text{primos distintos}) - 1$
- MCD: primos comunes con el menor exponente. MCM: todos los primos con el mayor exponente
- $A \cdot B = \text{MCD} \cdot \text{MCM}$; $A = dp$, $B = dq$ con $p, q$ PESI y $\text{MCM} = dpq$
- Euclides: $a = bq + r$; el último divisor no nulo es el MCD
- PESI: $\text{MCD} = 1$ y $\text{MCM} = A \cdot B$

@errores
- Creer que 1 es primo, o que 91, 51, 57 o 87 son primos.
- Contar los divisores como $a + b + c$ en lugar de $(a+1)(b+1)(c+1)$.
- Olvidar que, para los divisores compuestos, hay que quitar al 1 además de los primos.
- Tomar el mayor exponente para el MCD o el menor para el MCM (es al revés).
- Usar $A \cdot B = \text{MCD} \cdot \text{MCM}$ con **tres** números: solo vale para dos.
- Usar MCM cuando el problema pide la **mayor** medida común (es MCD) o al revés.

@ejemplo De la teoría al ejercicio: cantidad y suma de divisores
@q
¿Cuántos divisores tiene 720 y cuál es la suma de todos ellos?
@idea
Se aplican las fórmulas de la tarjeta **Cantidad y suma de divisores** a la descomposición canónica. Primero hay que factorizar 720.
@trad
Descompón: $720 = 2^4 \cdot 3^2 \cdot 5$ (porque $720 = 16 \cdot 45$).

Cantidad: $(4 + 1)(2 + 1)(1 + 1) = 5 \cdot 3 \cdot 2 = 30$.

Suma: $(1 + 2 + 4 + 8 + 16)(1 + 3 + 9)(1 + 5) = 31 \cdot 13 \cdot 6 = 2\,418$.

**Respuesta: 30 divisores y suma 2 418.**
@fast
Para la cantidad basta mirar los exponentes $4, 2, 1$ y sumar 1 a cada uno. Para la suma, cada factor es una suma de potencias: $1 + 2 + 4 + 8 + 16 = 31$.

@ejemplo MCD y MCM dados
@q
El MCD de dos números es 8, su MCM es 240 y su suma es 88. Halla el mayor.
@idea
Tarjeta **Propiedades de MCD y MCM**: $A = 8p$ y $B = 8q$ con $p$ y $q$ primos entre sí, y $\text{MCM} = 8pq$. Eso da $pq$ y $p + q$.
@trad
$A = 8p$, $B = 8q$ con $p, q$ PESI.

De $\text{MCM} = 8pq = 240$: $pq = 30$.

De $A + B = 8(p + q) = 88$: $p + q = 11$.

Dos números con producto 30 y suma 11: son 5 y 6 (y son PESI).

Entonces $A = 40$ y $B = 48$. El mayor es 48.

Comprobación: $\text{MCD}(40, 48) = 8$ y $\text{MCM} = 240$.

**Respuesta: 48.**
@fast
Busca los pares de factores de 30 que sean PESI: $(1,30), (2,15), (3,10), (5,6)$. Solo el de suma 11 es $(5, 6)$. Los números son $8 \cdot 5$ y $8 \cdot 6$.

@ejemplo Problema de coincidencia con MCM
@q
Tres luces parpadean cada 12, 18 y 20 segundos. Si se encienden juntas a las 8:00:00, ¿cuántas veces más coincidirán en la hora siguiente (hasta las 9:00:00 incluido)?
@idea
Tarjeta **Problemas de aplicación**: «cuándo coinciden» pide el **MCM** de los períodos. Luego se cuenta cuántas veces cabe ese MCM en una hora.
@trad
Halla el MCM de 12, 18 y 20: $12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$, $20 = 2^2 \cdot 5$.

$\text{MCM} = 2^2 \cdot 3^2 \cdot 5 = 180$ segundos (3 minutos).

Una hora tiene 3 600 segundos y $\dfrac{3\,600}{180} = 20$.

Coinciden cada 3 minutos: a las 8:03, 8:06, …, 9:00. Son 20 veces.

**Respuesta: 20 veces.**
@fast
Convierte directo: coinciden cada 3 minutos, y $60 \div 3 = 20$. La coincidencia de las 9:00 cuenta porque el enunciado incluye las 9:00:00.

@ejercicio
id: ar-primos-mcd-e01
nivel: 1
diag: si
@q
¿Cuántos divisores tiene el número 360?
@opts
A) 18
B) 20
C) 24
D) 30
E) 12
@ans C
@idea
Cantidad de divisores a partir de la **descomposición canónica**: se suma 1 a cada exponente y se multiplica.
@pista
Descompón 360 en factores primos.
@trad
$360 = 2^3 \cdot 3^2 \cdot 5$.

Cantidad de divisores: $(3 + 1)(2 + 1)(1 + 1) = 4 \cdot 3 \cdot 2 = 24$.

**Respuesta: 24 (C).**

@ejercicio
id: ar-primos-mcd-e02
nivel: 1
@q
Halla el MCD de 48, 72 y 120.
@opts
A) 24
B) 12
C) 16
D) 8
E) 6
@ans A
@idea
MCD: primos comunes con su **menor** exponente (o divisiones sucesivas entre divisores comunes).
@trad
Descompón: $48 = 2^4 \cdot 3$, $72 = 2^3 \cdot 3^2$ y $120 = 2^3 \cdot 3 \cdot 5$.

Primos comunes: 2 (menor exponente 3) y 3 (menor exponente 1).

$\text{MCD} = 2^3 \cdot 3 = 24$.

**Respuesta: 24 (A).**
@fast
Divide los tres entre 24: $2,\ 3,\ 5$. Como ya no tienen divisor común, 24 es el MCD.

@ejercicio
id: ar-primos-mcd-e03
nivel: 2
diag: si
@q
El MCD de dos números es 12 y su MCM es 180. Si uno de ellos es 36, ¿cuál es el otro?
@opts
A) 45
B) 48
C) 72
D) 60
E) 54
@ans D
@idea
Propiedad **$A \cdot B = \text{MCD} \cdot \text{MCM}$** (solo para dos números). Se despeja el que falta.
@trad
Producto de los números: $12 \cdot 180 = 2\,160$.

El otro número: $\dfrac{2\,160}{36} = 60$.

Comprobación: $\text{MCD}(36, 60) = 12$ y $\text{MCM}(36, 60) = 180$.

**Respuesta: 60 (D).**
@fast
Divide el MCM entre el número dado: $\dfrac{180}{36} = 5$. Multiplica ese 5 por el MCD: $5 \cdot 12 = 60$.

@ejercicio
id: ar-primos-mcd-e04
nivel: 2
@q
¿Cuántos divisores compuestos tiene el número 600?
@opts
A) 24
B) 20
C) 23
D) 21
E) 18
@ans B
@idea
Divisores compuestos $= $ total $-$ divisores primos $-$ 1 (el 1 no es primo ni compuesto). Se factoriza para obtener el total y los primos distintos.
@trad
$600 = 2^3 \cdot 3 \cdot 5^2$.

Total de divisores: $(3 + 1)(1 + 1)(2 + 1) = 4 \cdot 2 \cdot 3 = 24$.

Divisores primos: 2, 3 y 5, o sea 3.

Compuestos: $24 - 3 - 1 = 20$.

**Respuesta: 20 (B).** Si no quitas el 1 sale 21 (D); si tampoco los primos, 24 (A).

@ejercicio
id: ar-primos-mcd-e05
nivel: 2
@q
Halla el MCD de 1 365 y 585 con el algoritmo de Euclides.
@opts
A) 65
B) 105
C) 135
D) 585
E) 195
@ans E
@idea
Algoritmo de Euclides: se divide el mayor entre el menor, luego el divisor entre el residuo, y así hasta residuo 0. El último divisor es el MCD.
@trad
$1\,365 = 585 \cdot 2 + 195$.

$585 = 195 \cdot 3 + 0$.

El último divisor es 195.

**Respuesta: 195 (E).**
@fast
Comprueba por factores: $585 = 3^2 \cdot 5 \cdot 13$ y $1\,365 = 3 \cdot 5 \cdot 7 \cdot 13$. Los comunes son $3 \cdot 5 \cdot 13 = 195$.

@ejercicio
id: ar-primos-mcd-e06
nivel: 2
@q
Un terreno rectangular de 252 m de largo y 180 m de ancho, en Huancayo, se divide en parcelas cuadradas iguales, lo más grandes posible y sin que sobre terreno. ¿Cuántas parcelas se obtienen?
@opts
A) 63
B) 36
C) 35
D) 70
E) 28
@ans C
@idea
«Lo más grandes posible» y «sin que sobre» pide el **MCD** de las dos medidas: ese es el lado del cuadrado. Después se cuentan las parcelas que caben a lo largo y a lo ancho.
@trad
$252 = 2^2 \cdot 3^2 \cdot 7$ y $180 = 2^2 \cdot 3^2 \cdot 5$.

$\text{MCD} = 2^2 \cdot 3^2 = 36$. Cada parcela mide 36 m de lado.

A lo largo caben $\dfrac{252}{36} = 7$ y a lo ancho $\dfrac{180}{36} = 5$.

Parcelas: $7 \cdot 5 = 35$.

**Respuesta: 35 (C).** El 36 es el lado, no la cantidad.
@fast
Cantidad $= \dfrac{252 \cdot 180}{36^2} = \dfrac{45\,360}{1\,296} = 35$.

@ejercicio
id: ar-primos-mcd-e07
nivel: 3
@q
El número $18 \cdot 10^n$ tiene 60 divisores. Halla $n$.
@opts
A) 5
B) 2
C) 4
D) 3
E) 6
@ans D
@idea
Hay que llevar la expresión a **descomposición canónica**: $18 = 2 \cdot 3^2$ y $10^n = 2^n \cdot 5^n$. Luego se iguala la cantidad de divisores $(a+1)(b+1)(c+1)$ a 60.
@trad
$18 \cdot 10^n = 2 \cdot 3^2 \cdot 2^n \cdot 5^n = 2^{n+1} \cdot 3^2 \cdot 5^n$.

Cantidad de divisores: $(n + 2)(2 + 1)(n + 1) = 3(n + 1)(n + 2)$.

$3(n + 1)(n + 2) = 60$, entonces $(n + 1)(n + 2) = 20$.

Dos enteros consecutivos con producto 20: $4 \cdot 5$, así que $n + 1 = 4$ y $n = 3$.

**Respuesta: 3 (D).**
@fast
Prueba con las alternativas en $3(n+1)(n+2)$: $n = 2$ da 36; $n = 3$ da $3 \cdot 4 \cdot 5 = 60$. Coincide.

@ejercicio
id: ar-primos-mcd-e08
nivel: 3
@q
El MCD de dos números es 6, su MCM es 180 y la suma de los números es 66. ¿Cuál es el mayor?
@opts
A) 36
B) 30
C) 42
D) 24
E) 48
@ans A
@idea
Si $\text{MCD} = d$, los números son $d \cdot p$ y $d \cdot q$ con $p$ y $q$ **primos entre sí**, y el MCM es $d \cdot p \cdot q$. Con el MCM se obtiene $pq$ y con la suma, $p + q$.
@trad
Sean $A = 6p$ y $B = 6q$ con $p, q$ PESI.

$\text{MCM} = 6pq = 180$, entonces $pq = 30$.

$A + B = 6(p + q) = 66$, entonces $p + q = 11$.

Números con producto 30 y suma 11: 5 y 6.

Los números son $6 \cdot 5 = 30$ y $6 \cdot 6 = 36$. El mayor es 36.

**Respuesta: 36 (A).**
@fast
Pares PESI de producto 30: $(1, 30), (2, 15), (3, 10), (5, 6)$ con sumas $31, 17, 13, 11$. Solo $(5, 6)$ suma 11. Los números son $30$ y $36$.
