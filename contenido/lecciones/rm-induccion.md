@leccion rm-induccion
titulo: Razonamiento inductivo y criptoaritmética
resumen: Aprenderás a descubrir fórmulas probando casos pequeños, a hallar la suma de cifras de resultados gigantes, a resolver operaciones con letras, a usar las cifras terminales y a manejar factoriales. Son preguntas que parecen difíciles pero se resuelven con una idea corta.
prerrequisitos: nv-enteros, rm-sucesiones

@examen
En la UNCP este tema aparece como «pregunta de ingenio» una o dos veces por examen. Los modelos más frecuentes son:

- **Suma de cifras de un resultado gigante.** Por ejemplo, el cuadrado de un número con 61 nueves. Nadie puede hacerlo a mano: se prueban casos con 1, 2 y 3 cifras y se descubre el patrón.
- **Criptoaritmética.** Una suma o multiplicación en que las cifras se reemplazaron por letras. Piden la suma de las cifras o el valor de una letra.
- **Cifras terminales.** «¿Cuál es la última cifra de $7^{45} + 3^{50}$?».
- **Habilidad operativa.** Una operación larga que se simplifica con un truco (diferencia de cuadrados, factor común).
- **Ecuaciones con factoriales,** como $\overline{abc} = a! + b! + c!$.

La idea común: **no calcules lo grande; calcula lo pequeño y generaliza**.

@teoria Razonamiento inductivo: de casos pequeños a la fórmula
**Razonamiento inductivo** es partir de **casos particulares** sencillos, descubrir el patrón y aplicarlo al caso grande que piden. Los pasos son:

1. Escribe los casos con 1, 2, 3 y 4 elementos (en la figura, la operación o el conteo).
2. Ordena los resultados en una tabla y busca la regla (sucesión, suma de diferencias, cuadrado…).
3. Comprueba la regla con un caso nuevo antes de usarla.
4. Aplica la regla al caso pedido.

> **Ejemplo:** una hoja se corta en 3 trozos. Luego se corta en 3 un trozo cualquiera, y así sucesivamente. Con 1 corte hay 3 trozos; con 2 cortes, 5; con 3 cortes, 7. Cada corte añade 2 trozos, así que con $k$ cortes hay $2k + 1$. Con 30 cortes: $2(30) + 1 = 61$ trozos.

> **Ojo:** nunca generalices con un solo caso. Dos casos pueden coincidir con varias reglas; con tres o cuatro se confirma la correcta.

@teoria Suma de cifras de resultados gigantes
Hay tres familias que se repiten. Con $n$ cifras iguales a 9 o a 1 se prueba con $n = 1, 2, 3$ y se observa:

| Operación | $n = 1$ | $n = 2$ | $n = 3$ | Suma de cifras |
|---|---|---|---|---|
| $(\underbrace{99\ldots9}_{n})^2$ | $81$ | $9\,801$ | $998\,001$ | $9n$ |
| $\underbrace{11\ldots1}_{n}\times\underbrace{99\ldots9}_{n}$ | $9$ | $1\,089$ | $110\,889$ | $9n$ |
| $(\underbrace{11\ldots1}_{n})^2$ | $1$ | $121$ | $12\,321$ | $n^2$ (solo si $n \le 9$) |

> **Ejemplo:** $9\,999^2 = 99\,980\,001$ tiene suma de cifras $9 + 9 + 9 + 8 + 0 + 0 + 0 + 1 = 36 = 9\cdot 4$. Con 20 nueves, la suma es $9\cdot 20 = 180$.

> **Truco:** el resultado $(99\ldots9)^2$ es «$n - 1$ nueves, un 8, $n - 1$ ceros y un 1». Por eso suma $9(n-1) + 8 + 1 = 9n$.

> **Recuerda:** la suma de cifras de un múltiplo de 9 es múltiplo de 9. Sirve para descartar alternativas.

@teoria Criptoaritmética: operaciones con letras
En una operación **criptoaritmética** cada letra representa una cifra del 0 al 9. Reglas de juego:

- **Letras distintas** representan cifras distintas (si el enunciado lo dice).
- La **primera cifra** de un número no puede ser 0.
- Un número como $\overline{ab}$ vale $10a + b$ (no $a \cdot b$).

Método general:

1. Empieza por la columna de las **unidades**: ¿qué cifras al multiplicar o sumar dan esa última cifra?
2. Anota las **llevadas** (lo que se «lleva» a la columna siguiente).
3. Pasa a la columna de las decenas, con lo que ya sabes, y así hasta terminar.
4. Verifica la operación completa con los valores encontrados.

> **Ejemplo:** $\overline{ab} + \overline{ba} = 99$. Como $\overline{ab} + \overline{ba} = 10a + b + 10b + a = 11(a + b)$, queda $11(a + b) = 99$ y $a + b = 9$.

Casos útiles: $\overline{ab} + \overline{ba} = 11(a + b)$, y $\overline{abc} + \overline{bca} + \overline{cab} = 111(a + b + c)$.

@teoria Cifras terminales
La **última cifra** de una potencia se repite en ciclos. Basta saber el ciclo de la cifra final de la base:

| Última cifra de la base | Ciclo de últimas cifras | Longitud |
|---|---|---|
| 0, 1, 5, 6 | siempre la misma cifra | 1 |
| 4 | 4, 6 | 2 |
| 9 | 9, 1 | 2 |
| 2 | 2, 4, 8, 6 | 4 |
| 3 | 3, 9, 7, 1 | 4 |
| 7 | 7, 9, 3, 1 | 4 |
| 8 | 8, 4, 2, 6 | 4 |

Para ciclos de longitud 4 se divide el exponente entre 4 y se mira el **residuo**: residuo 1 es la 1.ª cifra del ciclo, residuo 2 la 2.ª, residuo 3 la 3.ª y **residuo 0 es la 4.ª**.

> **Ejemplo:** la última cifra de $13^{73}$ es la de $3^{73}$. Como $73 = 4\cdot 18 + 1$, el residuo es 1 y la cifra es la 1.ª del ciclo de 3: **3**.

Para una **suma o producto** de potencias, se calcula la última cifra de cada una y se opera solo con esas cifras (y se toma otra vez la última).

> **Ejemplo:** $18^{50} + 13^{73}$ termina en la última cifra de $4 + 3 = 7$. Aquí $18^{50} \to 8^{50}$, con $50 = 4\cdot 12 + 2$, es la 2.ª del ciclo de 8: 4.

@teoria Habilidad operativa
Son cálculos largos que se resuelven en dos líneas con una **identidad**:

- **Diferencia de cuadrados:** $a^2 - b^2 = (a - b)(a + b)$.
- **Cuadrado de un binomio:** $(a + b)^2 = a^2 + 2ab + b^2$.
- **Productos con 9:** $n\cdot 99 = n\cdot 100 - n$, y $n \cdot 999 = n\cdot 1\,000 - n$.
- **Multiplicar por 5, 25, 125:** $5 = \dfrac{10}{2}$, $25 = \dfrac{100}{4}$, $125 = \dfrac{1\,000}{8}$.
- **Producto de consecutivos:** $(n - 1)(n + 1) = n^2 - 1$.

> **Ejemplo:** $75^2 - 25^2 = (75 - 25)(75 + 25) = 50\cdot 100 = 5\,000$.

> **Ejemplo:** $2\,025\cdot 2\,023 - 2\,024^2 = (2\,024 + 1)(2\,024 - 1) - 2\,024^2 = 2\,024^2 - 1 - 2\,024^2 = -1$.

> **Truco:** si ves números casi iguales (como 2 025, 2 024, 2 023), llama $n$ al del medio y expresa los demás como $n \pm 1$.

@teoria Factoriales y ecuaciones tipo a! + b! + c! = abc
El **factorial** de un número natural es el producto de todos los naturales desde 1 hasta ese número: $n! = 1\cdot 2\cdot 3\cdots n$. Por definición $0! = 1$.

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $n!$ | 1 | 1 | 2 | 6 | 24 | 120 | 720 | 5 040 |

> **Ejemplo:** $5! = 5\cdot 4! = 5\cdot 24 = 120$ y $\dfrac{6!}{4!} = 6\cdot 5 = 30$.

Para ecuaciones como $\overline{abc} = a! + b! + c!$ se razona con la tabla:

- Ninguna cifra puede ser 6 o más. Con un 7 o más, $7! = 5\,040$ ya tiene 4 cifras. Con un 6, la suma sería al menos $720 + 1$, y el número tendría que empezar en 7 o más, que no es posible.
- Entonces cada cifra es como máximo 5. Sin un 5 la suma sería a lo sumo $3\cdot 24 = 72$, menos de 100: hace falta un 5 entre las cifras.
- Con cifras de hasta 5, la suma no pasa de $3\cdot 120 = 360$, así que $a \le 3$ y las pruebas son pocas.

El único número de 3 cifras que cumple es $145 = 1! + 4! + 5! = 1 + 24 + 120$. Es el famoso **número factorión**; el siguiente es $40\,585$.

@formulas
- $(\underbrace{99\ldots9}_{n})^2$ y $\underbrace{11\ldots1}_{n}\times\underbrace{99\ldots9}_{n}$ tienen suma de cifras $9n$; $(\underbrace{11\ldots1}_{n})^2$ suma $n^2$ si $n \le 9$.
- $\overline{ab} + \overline{ba} = 11(a + b)$; $\ \overline{abc} + \overline{bca} + \overline{cab} = 111(a + b + c)$.
- Cifras terminales: ciclos de 4 (2, 3, 7, 8), de 2 (4, 9) y de 1 (0, 1, 5, 6). Residuo 0 $\Rightarrow$ última posición del ciclo.
- $a^2 - b^2 = (a - b)(a + b)$; $\ (n - 1)(n + 1) = n^2 - 1$.
- Factoriales: $0! = 1,\ 1! = 1,\ 2! = 2,\ 3! = 6,\ 4! = 24,\ 5! = 120,\ 6! = 720$; $\ 145 = 1! + 4! + 5!$.
- Inducción: con $k$ pasos, si cada uno añade $d$ elementos y se parte de $a$, hay $a + dk$.

@errores
- Generalizar con un solo caso o con casos que no se comprueban.
- Calcular $(99\ldots9)^2$ de a poco en vez de probar con 1, 2 y 3 nueves.
- En criptoaritmética, olvidar las **llevadas** o permitir que la primera cifra sea 0.
- Confundir $\overline{ab}$ (número de dos cifras $10a + b$) con el producto $a \cdot b$.
- En cifras terminales, usar el residuo 0 como «primera cifra» del ciclo: es la **última**.
- Calcular $a^2 - b^2$ elevando cada número cuando se puede factorizar.
- Olvidar que $0! = 1$ y que $1! = 1$ al sumar factoriales.

@ejemplo De la teoría al ejercicio: suma de cifras de un resultado gigante
@q
Halla la suma de las cifras del resultado de $\underbrace{99\ldots9}_{30\text{ cifras}}\times\underbrace{11\ldots1}_{30\text{ cifras}}$.
@idea
Es el modelo «resultado gigante»: se prueban casos con pocas cifras y se descubre el patrón (tarjeta **Suma de cifras de resultados gigantes**).
@trad
Prueba con $n = 1, 2, 3$ cifras:

$$9\times 1 = 9\ (\text{suma } 9),\qquad 99\times 11 = 1\,089\ (\text{suma } 18),\qquad 999\times 111 = 110\,889\ (\text{suma } 27)$$

La suma de cifras es $9n$. Comprueba con $n = 4$: $9\,999\times 1\,111 = 11\,108\,889$, y $1+1+1+0+8+8+8+9 = 36 = 9\cdot 4$ ✓.

Para $n = 30$: $9\cdot 30 = 270$.

**Respuesta: 270.**
@fast
El resultado siempre es múltiplo de 9 y su suma de cifras es $9n$. Con 30 cifras: $9\cdot 30 = 270$. No hace falta ver el número.

@ejemplo De la teoría al ejercicio: cifras terminales
@q
¿Cuál es la última cifra de $E = 13^{73} + 18^{50}$?
@idea
Se aplica la tarjeta **Cifras terminales**: solo importa la última cifra de cada base y el residuo del exponente al dividirlo entre 4.
@trad
$13^{73}$ termina como $3^{73}$. El ciclo de 3 es $3,\ 9,\ 7,\ 1$ y $73 = 4\cdot 18 + 1$: residuo 1, la 1.ª cifra del ciclo, que es 3.

$18^{50}$ termina como $8^{50}$. El ciclo de 8 es $8,\ 4,\ 2,\ 6$ y $50 = 4\cdot 12 + 2$: residuo 2, la 2.ª cifra, que es 4.

Se suman las últimas cifras: $3 + 4 = 7$.

**Respuesta: 7.**
@fast
Residuos de los exponentes entre 4: $73 \to 1$ y $50 \to 2$. Última cifra $= 3^1 + 8^2 \to 3 + 4 = 7$ (se usa el ciclo solo para saber qué cifra toca).

@ejemplo De la teoría al ejercicio: criptoaritmética con suma
@q
Si $\overline{ab} + \overline{ba} = 121$ y $a \ne b$, halla el valor de $a + b$.
@idea
Se aplica la tarjeta **Criptoaritmética**: $\overline{ab} + \overline{ba}$ se reduce a $11(a + b)$ y la incógnita sale de una división.
@trad
Escribe cada número en forma polinómica: $\overline{ab} = 10a + b$ y $\overline{ba} = 10b + a$.

Suma: $11a + 11b = 11(a + b) = 121$.

Entonces $a + b = \dfrac{121}{11} = 11$.

Una pareja posible es $a = 2$, $b = 9$: $29 + 92 = 121$ ✓.

**Respuesta: 11.**
@fast
$\overline{ab} + \overline{ba}$ siempre es múltiplo de 11 y es 11 veces $(a + b)$: $121 \div 11 = 11$.

@ejercicio
id: rm-induccion-e01
nivel: 1
diag: si
@q
Halla la suma de las cifras del resultado de $999\,999^2$.
@opts
A) 45
B) 63
C) 54
D) 48
E) 108
@ans C
@idea
Es un resultado grande de un número de nueves: se prueba con pocos nueves y se busca el patrón (tarjeta **Suma de cifras de resultados gigantes**).
@trad
Casos pequeños: $9^2 = 81$ (suma 9), $99^2 = 9\,801$ (suma 18), $999^2 = 998\,001$ (suma 27), $9\,999^2 = 99\,980\,001$ (suma 36).

Con $n$ nueves la suma es $9n$. Aquí hay 6 nueves: $9\cdot 6 = 54$.

**Respuesta: 54 (C).**
@fast
$(99\ldots9)^2$ con $n$ nueves es «$n - 1$ nueves, un 8, $n - 1$ ceros y un 1»: $9(5) + 8 + 1 = 54$.

@ejercicio
id: rm-induccion-e02
nivel: 1
@q
¿Cuál es la última cifra de $7^{45}$?
@opts
A) 7
B) 9
C) 3
D) 1
E) 5
@ans A
@idea
Se aplica la tarjeta **Cifras terminales**: la última cifra de las potencias de 7 sigue el ciclo $7,\ 9,\ 3,\ 1$, y se usa el residuo del exponente al dividirlo entre 4.
@trad
Divide el exponente entre 4: $45 = 4\cdot 11 + 1$, el residuo es 1.

Residuo 1 corresponde a la 1.ª cifra del ciclo $7,\ 9,\ 3,\ 1$: es 7.

**Respuesta: 7 (A).**
@fast
$7^1 \to 7$, $7^5 \to 7$, $7^9 \to 7$… Todo exponente que deja residuo 1 al dividir entre 4 termina en 7. Como $45 = 44 + 1$, termina en 7.

@ejercicio
id: rm-induccion-e03
nivel: 2
diag: si
@q
Si $\overline{ab} + \overline{ba} = 143$, donde $a$ y $b$ son cifras, ¿cuánto vale $a + b$?
@opts
A) 11
B) 12
C) 14
D) 13
E) 15
@ans D
@idea
Es criptoaritmética con dos cifras invertidas: $\overline{ab} + \overline{ba} = 11(a + b)$ (tarjeta **Criptoaritmética**).
@trad
Escribe cada número en forma polinómica: $\overline{ab} = 10a + b$ y $\overline{ba} = 10b + a$.

Suma: $10a + b + 10b + a = 11a + 11b = 11(a + b)$.

Entonces $11(a + b) = 143$ y $a + b = \dfrac{143}{11} = 13$.

Hay varias parejas posibles (por ejemplo $a = 4$, $b = 9$: $49 + 94 = 143$ ✓), pero la suma $a + b$ siempre es 13.

**Respuesta: 13 (D).**
@fast
$\overline{ab} + \overline{ba}$ es siempre 11 veces la suma de las cifras: $143 \div 11 = 13$.

@ejercicio
id: rm-induccion-e04
nivel: 2
@q
Si $\overline{ab}\cdot c = \overline{bda}$, donde $a$, $b$, $c$ y $d$ son cifras diferentes, halla $a + b + c + d$.
@opts
A) 20
B) 22
C) 24
D) 21
E) 23
@ans B
@idea
Es una multiplicación con letras (tarjeta **Criptoaritmética**). Se plantea la ecuación con las formas polinómicas y se usan las condiciones de que el producto tiene 3 cifras y las letras son distintas.
@trad
Escribe en forma polinómica: $(10a + b)\cdot c = 100b + 10d + a$.

Pasa $a$ al primer miembro: $(10c - 1)\,a = (100 - c)\,b + 10d$.

Prueba cada valor de $c$ de 2 a 9 con $d$ entre 0 y 9. El único caso con cifras distintas es $c = 7$:

$$69a = 93b + 10d$$

Con $a = 4$ y $b = 2$: $276 = 186 + 10d$, entonces $d = 9$. Comprobación: $42\cdot 7 = 294 = \overline{bda}$ ✓ (2, 9, 4).

La suma es $4 + 2 + 7 + 9 = 22$.

**Respuesta: 22 (B).**

@ejercicio
id: rm-induccion-e05
nivel: 2
@q
Calcula el valor de $888^2 - 112^2$.
@opts
A) 788 000
B) 776
C) 7 760 000
D) 77 600
E) 776 000
@ans E
@idea
Hay una diferencia de cuadrados: se factoriza $a^2 - b^2 = (a - b)(a + b)$ en lugar de elevar al cuadrado (tarjeta **Habilidad operativa**).
@trad
$$888^2 - 112^2 = (888 - 112)(888 + 112) = 776\cdot 1\,000 = 776\,000$$

**Respuesta: 776 000 (E).**
@fast
Mira que $888 + 112 = 1\,000$: es la suma que el problema «preparó» para que multipliques por 1 000. Solo falta $888 - 112 = 776$.

@ejercicio
id: rm-induccion-e06
nivel: 2
@q
Halla la última cifra de $E = 2^{100} + 3^{101} + 4^{102}$.
@opts
A) 3
B) 1
C) 5
D) 7
E) 9
@ans C
@idea
Se aplica la tarjeta **Cifras terminales**: se calcula la última cifra de cada potencia con su ciclo y luego se suman solo esas cifras.
@trad
**$2^{100}$.** Ciclo de 2: $2,\ 4,\ 8,\ 6$. Como $100 = 4\cdot 25$, el residuo es 0: la 4.ª cifra, 6.

**$3^{101}$.** Ciclo de 3: $3,\ 9,\ 7,\ 1$. Como $101 = 4\cdot 25 + 1$, el residuo es 1: la 1.ª cifra, 3.

**$4^{102}$.** Ciclo de 4: $4,\ 6$. Exponente par: 6.

Suma de últimas cifras: $6 + 3 + 6 = 15$, que termina en 5.

**Respuesta: 5 (C).**
@fast
Exponentes: $100 \to$ residuo 0 (la 4.ª del ciclo, por eso 6), $101 \to$ residuo 1, y para el 4 el exponente par da 6. Sumas $6 + 3 + 6 = 15 \to 5$.

@ejercicio
id: rm-induccion-e07
nivel: 3
@q
Un tablero cuadrado de madera se divide en 4 cuadrados iguales. Luego uno de esos cuadrados se divide en 4 cuadrados más pequeños, luego uno de estos últimos se divide de nuevo en 4, y así sucesivamente, siempre dividiendo un solo cuadrado en 4. Si al final se tienen 202 cuadrados pequeños (sin superponer), ¿cuántas divisiones se hicieron?
@opts
A) 66
B) 68
C) 70
D) 65
E) 67
@ans E
@idea
Es razonamiento inductivo: se cuentan los trozos tras 1, 2 y 3 divisiones, se descubre la regla y se resuelve la ecuación para 202 (tarjeta **Razonamiento inductivo: de casos pequeños a la fórmula**).
@trad
Casos particulares: tras 1 división hay 4 cuadrados; tras 2, hay 7; tras 3, hay 10; tras 4, hay 13.

Cada división quita 1 cuadrado y pone 4, es decir, añade 3. Con $k$ divisiones hay

$$1 + 3k$$

cuadrados (se parte de 1 cuadrado y cada división añade 3).

Si hay 202: $1 + 3k = 202$, entonces $3k = 201$ y $k = 67$.

**Respuesta: 67 (E).**
@fast
Cada división suma 3 cuadrados. De 1 cuadrado a 202 faltan $202 - 1 = 201$ cuadrados: $\dfrac{201}{3} = 67$ divisiones.

@ejercicio
id: rm-induccion-e08
nivel: 3
@q
Se sabe que $\overline{abc} = a! + b! + c!$, donde $\overline{abc}$ es un número de tres cifras. Calcula $a\cdot b\cdot c$.
@opts
A) 40
B) 24
C) 10
D) 20
E) 120
@ans D
@idea
Es la ecuación tipo $\overline{abc} = a! + b! + c!$ de la tarjeta **Factoriales y ecuaciones tipo a! + b! + c! = abc**: la tabla de factoriales limita mucho las cifras posibles.
@trad
Los factoriales útiles son $0! = 1$, $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$ y $6! = 720$.

Ninguna cifra puede ser 6 o más (con un 6 el número sería de 721 o más y empezaría en 7 o más, que no se puede). Hace falta un 5, pues sin él la suma sería a lo sumo $3\cdot 24 = 72$, menor que 100.

Con un 5 la suma no pasa de 360, así que $a \le 3$. Si $c = 5$: $100a + 10b + 5 = a! + b! + 120$. Con $a = 1$: $10b + 105 = 121 + b!$, o sea $10b - b! = 16$, y $b = 4$ lo cumple ($40 - 24 = 16$).

Probando las demás posibilidades (con $a = 2$ o $3$, o con el 5 en otra posición) ninguna cumple. El número es 145: $1! + 4! + 5! = 1 + 24 + 120 = 145$ ✓.

El producto es $1\cdot 4\cdot 5 = 20$.

**Respuesta: 20 (D).** La alternativa 10 es la suma de las cifras ($1 + 4 + 5$).
@fast
Es un número conocido: $145 = 1! + 4! + 5!$ (es el único de 3 cifras con esta propiedad). Compruébalo: $1 + 24 + 120 = 145$. Entonces $1\cdot 4\cdot 5 = 20$.
