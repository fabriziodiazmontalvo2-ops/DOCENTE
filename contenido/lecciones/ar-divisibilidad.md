@leccion ar-divisibilidad
titulo: Divisibilidad
resumen: Aprenderás a reconocer múltiplos y divisores, a usar los criterios de divisibilidad y a resolver numerales con letras y problemas de residuos. Aparece en casi la mitad de los exámenes de la UNCP.
prerrequisitos: nv-enteros

@examen
La UNCP trae una o dos preguntas de divisibilidad por examen. Estos son los modelos que se repiten:

- **Contar múltiplos** en un intervalo (por ejemplo, cuántos números de tres cifras son múltiplos de 17).
- **Numeral con letras** del tipo $\overline{aaabbb}$ o $\overline{7a3b}$ que debe ser divisible por un número: se piden $a$ y $b$.
- **Residuos y agrupaciones**: «al agrupar de 4 en 4 sobra 1, de 6 en 6 sobra 1…», con la cantidad entre dos valores.
- **Operaciones con residuos**: residuo del producto o de la suma de dos números dados por sus residuos.
- **Conteo con «ni… ni…»**: cuántos números no son múltiplos de 2 ni de 3 ni de 5.

La clave es traducir la frase a notación de múltiplo: $N = \overset{\circ}{k} + r$.

@teoria Múltiplos y divisores
Un número $A$ es **múltiplo** de $B$ cuando $A$ se obtiene multiplicando $B$ por un entero. Entonces $B$ es **divisor** de $A$ y la división $A \div B$ es exacta.

$$A = \overset{\circ}{B} \iff A = B \cdot k \quad (k \in \mathbb{Z})$$

Se lee «$A$ es múltiplo de $B$». Los múltiplos de 7 son $0, 7, 14, 21, 28, \dots$ y se escriben $\overset{\circ}{7}$.

> **Ejemplo:** $35 = \overset{\circ}{7}$ porque $35 = 7 \cdot 5$. También $-21 = \overset{\circ}{7}$ y $0 = \overset{\circ}{7}$.

Para contar los múltiplos de $k$ que hay entre 1 y $N$ se divide y se toma la parte entera:

$$\text{cantidad} = \left\lfloor \frac{N}{k} \right\rfloor$$

> **Ejemplo:** entre 1 y 100 hay $\lfloor 100/8 \rfloor = 12$ múltiplos de 8 (el último es 96).

@teoria Múltiplos con residuo y principios
Si al dividir $N$ entre $k$ el residuo es $r$, se escribe $N = \overset{\circ}{k} + r$. Es lo mismo que $N = kq + r$ con $0 \le r < k$.

> **Ejemplo:** $23 = \overset{\circ}{5} + 3$ porque $23 = 5 \cdot 4 + 3$. Pero también se puede escribir $23 = \overset{\circ}{5} - 2$ (residuo por exceso).

Los **principios** que resuelven casi todo:

| Operación | Resultado |
|---|---|
| $\overset{\circ}{k} \pm \overset{\circ}{k}$ | $\overset{\circ}{k}$ |
| $\overset{\circ}{k} \cdot n$ | $\overset{\circ}{k}$ |
| $(\overset{\circ}{k} + a) + (\overset{\circ}{k} + b)$ | $\overset{\circ}{k} + (a + b)$ |
| $(\overset{\circ}{k} + a)(\overset{\circ}{k} + b)$ | $\overset{\circ}{k} + a \cdot b$ |
| $(\overset{\circ}{k} + a)^n$ | $\overset{\circ}{k} + a^n$ |

Después de operar, reduce el residuo si pasa de $k$.

> **Ejemplo:** si $N = \overset{\circ}{7} + 3$ y $M = \overset{\circ}{7} + 6$, entonces $N \cdot M = \overset{\circ}{7} + 18 = \overset{\circ}{7} + 4$, porque $18 = 14 + 4$.

> **Ojo:** el residuo no puede ser negativo ni igual o mayor que el divisor al final. $\overset{\circ}{7} + 18$ no es «residuo 18»: es residuo 4.

@teoria Criterios de divisibilidad
Sirven para saber si un número es múltiplo de otro sin dividir. Para un numeral $\overline{\dots dcba}$ (con $a$ = cifra de las unidades):

| Entre | Se cumple si… |
|---|---|
| 2 | la última cifra es par |
| 3 | la suma de sus cifras es $\overset{\circ}{3}$ |
| 4 | las dos últimas cifras forman un múltiplo de 4 |
| 5 | termina en 0 o en 5 |
| 8 | las tres últimas cifras forman un múltiplo de 8 |
| 9 | la suma de sus cifras es $\overset{\circ}{9}$ |
| 11 | (suma de cifras en lugar impar) − (suma en lugar par) es $\overset{\circ}{11}$ |
| 25 | termina en 00, 25, 50 o 75 |
| 125 | las tres últimas cifras forman un múltiplo de 125 |

> **Ejemplo:** 5 148 es múltiplo de 9 porque $5 + 1 + 4 + 8 = 18 = \overset{\circ}{9}$. Es múltiplo de 11 porque, contando desde la derecha, $(8 + 1) - (4 + 5) = 0$.

**Criterio del 7.** Se multiplican las cifras, **de derecha a izquierda**, por $1, 3, 2, -1, -3, -2$ (y se repite). Si la suma es $\overset{\circ}{7}$, el número es múltiplo de 7.

> **Ejemplo:** para 2 135 las cifras de derecha a izquierda son 5, 3, 1, 2: $5(1) + 3(3) + 1(2) + 2(-1) = 5 + 9 + 2 - 2 = 14 = \overset{\circ}{7}$. Entonces 2 135 es múltiplo de 7 ($2\,135 = 7 \cdot 305$).

> **Truco:** si un número es divisible por dos números que no tienen factores comunes, es divisible por su producto. Para saber si es $\overset{\circ}{72}$ pruebas $\overset{\circ}{8}$ y $\overset{\circ}{9}$ ($72 = 8 \cdot 9$). Para $\overset{\circ}{12}$, pruebas $\overset{\circ}{4}$ y $\overset{\circ}{3}$. Pero $\overset{\circ}{6}$ no es «$\overset{\circ}{2}$ y $\overset{\circ}{4}$»: 2 y 4 comparten el factor 2.

@teoria Numerales con letras
Cuando el número tiene letras, aplica el criterio sobre la **suma de cifras** o sobre las **últimas cifras**, y deja ecuaciones pequeñas.

> **Ejemplo:** $\overline{6a4}$ es múltiplo de 3. Suma de cifras: $6 + a + 4 = 10 + a$ debe ser $\overset{\circ}{3}$. Con $a$ entre 0 y 9: $a = 2, 5, 8$.

Un numeral repetido se descompone sacando factor común. Por ejemplo,

$$\overline{aaabbb} = 111\,000\,a + 111\,b = 111\,(1\,000a + b)$$

Para que sea múltiplo de 8: $1\,000a$ ya es $\overset{\circ}{8}$ y 111 es impar, así que $b$ debe ser $\overset{\circ}{8}$. Entonces $b = 0$ u $8$.

> **Recuerda:** al reemplazar el valor de una letra, comprueba que sea una cifra: de 0 a 9 (y la primera cifra no puede ser 0).

@teoria Contar con «ni… ni…» (conteo por exclusión)
Para saber cuántos números de 1 a $N$ **no** son múltiplos de $a$ ni de $b$, se resta del total los que sí lo son, sin contar dos veces los que son múltiplos de ambos:

$$\#(\text{no } \overset{\circ}{a},\ \text{no } \overset{\circ}{b}) = N - \left\lfloor \tfrac{N}{a} \right\rfloor - \left\lfloor \tfrac{N}{b} \right\rfloor + \left\lfloor \tfrac{N}{\text{MCM}(a,b)} \right\rfloor$$

> **Ejemplo:** de 1 a 60, los que no son múltiplos de 2 ni de 3: $60 - 30 - 20 + 10 = 20$.

Con tres números se suman y restan alternando: $-$ cada uno, $+$ cada pareja, $-$ el trío.

@formulas
- $A = \overset{\circ}{B} \iff A = B \cdot k$; cantidad de múltiplos de $k$ hasta $N$: $\lfloor N/k \rfloor$
- $(\overset{\circ}{k} + a)(\overset{\circ}{k} + b) = \overset{\circ}{k} + ab$; $\quad (\overset{\circ}{k} + a)^n = \overset{\circ}{k} + a^n$
- Criterios: 2 (cifra par), 3 y 9 (suma de cifras), 4 (dos últimas), 8 (tres últimas), 5 (0 o 5), 11 (cifras alternadas), 25 (00, 25, 50, 75), 125 (tres últimas)
- 7: de derecha a izquierda, pesos $1, 3, 2, -1, -3, -2$
- $\overset{\circ}{a}$ y $\overset{\circ}{b}$ con $a, b$ sin factores comunes $\Rightarrow$ $\overset{\circ}{ab}$
- Múltiplos de $k$ entre $m$ y $N$: $\lfloor N/k \rfloor - \lfloor (m-1)/k \rfloor$
- Si $N = \overset{\circ}{a} + r = \overset{\circ}{b} + r$, entonces $N = \overset{\circ}{\text{MCM}(a,b)} + r$

@errores
- Contar los múltiplos de un intervalo restando los extremos y dividiendo, sin ajustar con la parte entera (por ejemplo, olvidar que 99 no es múltiplo de 12).
- Dejar un residuo mayor que el divisor: $\overset{\circ}{7} + 18$ es $\overset{\circ}{7} + 4$.
- Usar $\overset{\circ}{2}$ y $\overset{\circ}{6}$ para probar $\overset{\circ}{12}$: no vale, porque 2 y 6 comparten factores. Usa $\overset{\circ}{3}$ y $\overset{\circ}{4}$.
- En el criterio del 11, alternar mal las posiciones: se empieza a contar **desde las unidades**.
- Escribir como cifra un valor mayor que 9 al resolver el numeral.
- En el conteo con «ni… ni…», olvidar sumar de vuelta los múltiplos comunes.

@ejemplo De la teoría al ejercicio: cantidad de múltiplos en un intervalo
@q
¿Cuántos números de tres cifras son múltiplos de 17?
@idea
Se aplica **Múltiplos y divisores**: cantidad de múltiplos de $k$ hasta $N$ es $\lfloor N/k \rfloor$. Los números de tres cifras van de 100 a 999, así que se cuentan los múltiplos hasta 999 y se quitan los que hay hasta 99.
@trad
Múltiplos de 17 hasta 999: $\lfloor 999/17 \rfloor = 58$ (porque $17 \cdot 58 = 986$ y $17 \cdot 59 = 1\,003$ ya pasa de 999).

Múltiplos de 17 hasta 99: $\lfloor 99/17 \rfloor = 5$ (porque $17 \cdot 5 = 85$).

Los de tres cifras son los que quedan: $58 - 5 = 53$.

**Respuesta: 53.**
@fast
Halla el primer y el último múltiplo de tres cifras: $17 \cdot 6 = 102$ y $17 \cdot 58 = 986$. Los múltiplos son $17 \cdot 6,\ 17 \cdot 7,\ \dots,\ 17 \cdot 58$, así que hay $58 - 6 + 1 = 53$.

@ejemplo Operación con residuos
@q
Un número $N$ deja residuo 5 al dividirlo entre 9 y otro número $M$ deja residuo 7 al dividirlo entre 9. ¿Qué residuo deja $N \cdot M$ al dividirlo entre 9?
@idea
Es la tarjeta **Múltiplos con residuo y principios**. El enunciado da residuos respecto del mismo divisor (9) y pide el residuo de un producto: se escribe cada número como $\overset{\circ}{9} + r$ y se aplica $(\overset{\circ}{k} + a)(\overset{\circ}{k} + b) = \overset{\circ}{k} + ab$.
@trad
Escribe los números: $N = \overset{\circ}{9} + 5$ y $M = \overset{\circ}{9} + 7$.

Multiplica: $N \cdot M = \overset{\circ}{9} + 5 \cdot 7 = \overset{\circ}{9} + 35$.

Reduce el residuo: $35 = 27 + 8 = \overset{\circ}{9} + 8$.

**Respuesta: el residuo es 8.**
@fast
Multiplica solo los residuos y reduce: $5 \cdot 7 = 35$ y $35 \div 9$ da residuo 8. Prueba con números pequeños: $14 \cdot 16 = 224 = 9 \cdot 24 + 8$. Coincide.

@ejemplo Numeral con letras divisible por 72
@q
Si el numeral $\overline{aaabbb}$ es divisible por 72, con $a$ par y $b$ distinto de cero, halla $a + b$.
@idea
Se usan **Criterios de divisibilidad** y **Numerales con letras**. Como $72 = 8 \cdot 9$, el numeral debe ser $\overset{\circ}{8}$ y $\overset{\circ}{9}$ a la vez. Para $\overset{\circ}{8}$ miran las tres últimas cifras ($\overline{bbb}$); para $\overset{\circ}{9}$, la suma de todas las cifras.
@trad
Divisible por 8: las tres últimas cifras $\overline{bbb} = 111\,b$ deben ser $\overset{\circ}{8}$. Como 111 es impar, $b$ debe ser $\overset{\circ}{8}$: $b = 0$ u $8$. Como $b \ne 0$, queda $b = 8$.

Divisible por 9: la suma de cifras es $3a + 3b = 3(a + 8)$, y debe ser $\overset{\circ}{9}$. Entonces $a + 8 = \overset{\circ}{3}$: $a = 1, 4, 7$.

Como $a$ es par, de $1, 4, 7$ solo sirve $a = 4$. El numeral es 444 888.

Comprobación: $444\,888 \div 72 = 6\,179$. Es exacto.

Entonces $a + b = 4 + 8 = 12$.

**Respuesta: 12.**
@fast
Prueba directamente los candidatos que pasan el 8: $b = 8$. Ahora $\overline{aaa888}$ debe ser $\overset{\circ}{9}$: suma $3a + 24$, que es $\overset{\circ}{9}$ si $a + 8 = \overset{\circ}{3}$, o sea $a = 1, 4, 7$. El único par es $a = 4$.

@ejercicio
id: ar-divisibilidad-e01
nivel: 1
diag: si
@q
Si el numeral $\overline{47a5}$ es divisible por 9, ¿cuánto vale $a$?
@opts
A) 1
B) 4
C) 2
D) 6
E) 8
@ans C
@idea
Criterio del 9: un numeral es $\overset{\circ}{9}$ si la **suma de sus cifras** es $\overset{\circ}{9}$. Es la tarjeta **Criterios de divisibilidad** con una letra.
@pista
Suma 4 + 7 + 5 y mira qué le falta para llegar a un múltiplo de 9.
@trad
Suma las cifras: $4 + 7 + a + 5 = 16 + a$.

Debe ser múltiplo de 9. Los múltiplos de 9 cercanos a 16 son 18 y 27. Con $a$ entre 0 y 9, solo sirve 18: $16 + a = 18$, entonces $a = 2$.

Comprobación: $4\,725 \div 9 = 525$.

**Respuesta: 2 (C).**

@ejercicio
id: ar-divisibilidad-e02
nivel: 1
@q
¿Cuántos múltiplos de 13 hay entre 1 y 500?
@opts
A) 38
B) 39
C) 37
D) 40
E) 36
@ans A
@idea
Cantidad de múltiplos de $k$ hasta $N$: se divide $N$ entre $k$ y se toma la **parte entera** ($\lfloor N/k \rfloor$).
@trad
Divide: $500 \div 13 = 38{,}46\dots$ La parte entera es 38.

Comprobación: $13 \cdot 38 = 494 \le 500$ y $13 \cdot 39 = 507 > 500$.

**Respuesta: 38 (A).** El 39 sale si redondeas hacia arriba en vez de tomar la parte entera.

@ejercicio
id: ar-divisibilidad-e03
nivel: 2
diag: si
@q
¿Cuántos números de tres cifras son múltiplos de 12?
@opts
A) 83
B) 76
C) 74
D) 75
E) 84
@ans D
@idea
Se cuentan los múltiplos de 12 hasta 999 y se quitan los que hay hasta 99 (que tienen una o dos cifras). Tarjeta **Múltiplos y divisores**.
@trad
Hasta 999: $\lfloor 999/12 \rfloor = 83$ (porque $12 \cdot 83 = 996$).

Hasta 99: $\lfloor 99/12 \rfloor = 8$ (porque $12 \cdot 8 = 96$).

De tres cifras: $83 - 8 = 75$.

**Respuesta: 75 (D).** El 83 es la trampa de no restar los de menos de tres cifras.
@fast
Primer múltiplo de tres cifras: $12 \cdot 9 = 108$. Último: $12 \cdot 83 = 996$. Cantidad $= 83 - 9 + 1 = 75$.

@ejercicio
id: ar-divisibilidad-e04
nivel: 2
@q
Si el numeral $\overline{aaabbb}$ es divisible por 72, con $a$ par y $b \ne 0$, halla $a + b$.
@opts
A) 9
B) 12
C) 15
D) 10
E) 8
@ans B
@idea
$72 = 8 \cdot 9$ y 8 y 9 no tienen factores comunes: el numeral debe ser $\overset{\circ}{8}$ y $\overset{\circ}{9}$ a la vez. Tarjetas **Criterios de divisibilidad** y **Numerales con letras**.
@trad
Por 8: las tres últimas cifras, $\overline{bbb} = 111\,b$, deben ser $\overset{\circ}{8}$. Como 111 es impar, $b = \overset{\circ}{8}$, es decir $b = 0$ u $8$. Como $b \ne 0$, $b = 8$.

Por 9: la suma de cifras $3a + 3b = 3a + 24$ debe ser $\overset{\circ}{9}$. Entonces $a + 8 = \overset{\circ}{3}$ y $a = 1, 4, 7$.

Con $a$ par: $a = 4$. El numeral es 444 888 y $444\,888 \div 72 = 6\,179$.

$a + b = 4 + 8 = 12$.

**Respuesta: 12 (B).**
@fast
Descarta por 8 antes de nada: $b$ solo puede ser 8 (porque no es 0). Con $b = 8$ y $a$ par, prueba $a = 2, 4, 6, 8$ en $3a + 24$: da 30, 36, 42, 48. Solo 36 es $\overset{\circ}{9}$, así que $a = 4$.

@ejercicio
id: ar-divisibilidad-e05
nivel: 2
@q
Un número $N$ deja residuo 3 al dividirse entre 7 y otro número $M$ deja residuo 5 al dividirse entre 7. ¿Qué residuo deja $N \cdot M$ al dividirse entre 7?
@opts
A) 15
B) 3
C) 5
D) 8
E) 1
@ans E
@idea
Tarjeta **Múltiplos con residuo**: $N = \overset{\circ}{7} + 3$, $M = \overset{\circ}{7} + 5$ y el producto es $\overset{\circ}{7} + 3 \cdot 5$. El residuo final se reduce.
@trad
$N \cdot M = (\overset{\circ}{7} + 3)(\overset{\circ}{7} + 5) = \overset{\circ}{7} + 15$.

Reduce: $15 = 14 + 1$, así que $N \cdot M = \overset{\circ}{7} + 1$.

**Respuesta: 1 (E).** El 15 es la trampa de no reducir el residuo.
@fast
Prueba con $N = 10$ y $M = 12$: $10 = 7 + 3$ y $12 = 7 + 5$. El producto es 120 y $120 = 7 \cdot 17 + 1$. El residuo es 1.

@ejercicio
id: ar-divisibilidad-e06
nivel: 2
@q
Un colegio de Huancayo tiene más de 100 y menos de 240 alumnos. Si se forman grupos de 4, de 6 o de 9 alumnos, siempre sobra 1. ¿Cuántos alumnos tiene el colegio como máximo?
@opts
A) 181
B) 145
C) 217
D) 109
E) 226
@ans C
@idea
Si sobra lo mismo al dividir entre 4, 6 y 9, el número es $\overset{\circ}{\text{MCM}(4, 6, 9)} + 1$. Tarjeta **Múltiplos con residuo**; la frase «de 4, 6 o 9, siempre sobra 1» delata el MCM.
@trad
$\text{MCM}(4, 6, 9) = 36$. Entonces $N = \overset{\circ}{36} + 1$.

Los valores son $36k + 1$: 37, 73, 109, 145, 181, 217, 253, …

Entre 100 y 240 están 109, 145, 181 y 217. El máximo es 217.

Comprobación: $217 = 4 \cdot 54 + 1 = 6 \cdot 36 + 1 = 9 \cdot 24 + 1$.

**Respuesta: 217 (C).**
@fast
Busca el múltiplo de 36 más cercano a 240 por abajo: $36 \cdot 6 = 216$. Súmale 1: 217, que es menor que 240. El siguiente ($253$) ya se pasa.

@ejercicio
id: ar-divisibilidad-e07
nivel: 3
@q
Si el numeral $\overline{7a3b}$ es divisible por 88, halla el producto $a \cdot b$.
@opts
A) 16
B) 10
C) 21
D) 12
E) 24
@ans A
@idea
$88 = 8 \cdot 11$ (sin factores comunes). Se aplica el criterio del 11 (cifras alternadas) para relacionar $a$ y $b$, y el del 8 (tres últimas cifras) para fijar el valor.
@trad
Por 11, contando desde la derecha: lugares impares son $b$ y $a$; lugares pares, 3 y 7.

$(b + a) - (3 + 7) = a + b - 10$ debe ser $\overset{\circ}{11}$. Con $a + b$ entre 0 y 18, solo sirve $a + b = 10$.

Por 8: $\overline{a3b} = 100a + 30 + b$ debe ser $\overset{\circ}{8}$. Como $100 = \overset{\circ}{8} + 4$ y $30 = \overset{\circ}{8} + 6$, queda $4a + 6 + b = \overset{\circ}{8}$.

Con $b = 10 - a$: $4a + 6 + 10 - a = 3a + 16 = \overset{\circ}{8}$, entonces $3a = \overset{\circ}{8}$ y $a = 0$ u $8$.

Si $a = 0$, $b = 10$ no es cifra. Entonces $a = 8$ y $b = 2$. El numeral es 7 832.

Comprobación: $7\,832 \div 88 = 89$.

$a \cdot b = 8 \cdot 2 = 16$.

**Respuesta: 16 (A).**
@fast
De $a + b = 10$ salen los pares $(1, 9), (2, 8), \dots, (9, 1)$. Un múltiplo de 8 es par, así que $b$ es par: $b = 2, 4, 6, 8$ con $a = 8, 6, 4, 2$. Prueba $\overline{a3b}$: 832 sí es $\overset{\circ}{8}$ ($832 = 8 \cdot 104$); 634, 436 y 238 no. Solo sirve $a = 8$, $b = 2$.

@ejercicio
id: ar-divisibilidad-e08
nivel: 3
@q
¿Cuántos números del 1 al 1 000 no son múltiplos de 2, ni de 3, ni de 5?
@opts
A) 333
B) 299
C) 300
D) 266
E) 250
@ans D
@idea
Conteo por exclusión con tres números (tarjeta **Contar con «ni… ni…»**): se restan los múltiplos de cada uno, se suman los de cada pareja y se resta el de los tres juntos.
@trad
Múltiplos de 2: $\lfloor 1000/2 \rfloor = 500$. De 3: $333$. De 5: $200$.

Parejas: de $\text{MCM}(2,3) = 6$: $166$. De $\text{MCM}(2,5) = 10$: $100$. De $\text{MCM}(3,5) = 15$: $66$.

Trío: de $\text{MCM}(2,3,5) = 30$: $33$.

$$1000 - (500 + 333 + 200) + (166 + 100 + 66) - 33 = 1000 - 1033 + 332 - 33 = 266$$

**Respuesta: 266 (D).** Si olvidas el trío sale 299 (B).
@fast
Los números que no son múltiplos de 2, 3 ni 5 se repiten en bloques de 30: en cada bloque quedan los que son primos con 30, que son $\varphi(30) = 8$ ($1, 7, 11, 13, 17, 19, 23, 29$). Hay $33$ bloques completos hasta 990: $33 \cdot 8 = 264$. Del 991 al 1 000 quedan 991 y 997 (y 993, 999 son $\overset{\circ}{3}$; 995 es $\overset{\circ}{5}$): 2 más. Total $264 + 2 = 266$.
