@leccion nv-enteros
titulo: Números enteros, signos y jerarquía de operaciones
resumen: Aprenderás a sumar, restar, multiplicar y dividir con signos, a resolver paréntesis y a respetar el orden de las operaciones. Es la base de casi toda cuenta del examen: un signo mal puesto arruina el resultado.

@examen
Este tema casi nunca aparece solo con ese nombre, pero **está dentro de todas las preguntas de Matemática**. Los modelos que más se repiten son:

- **Cadena de operaciones con signos y paréntesis**, para simplificar y obtener un número.
- **Jerarquía de operaciones**: una expresión con $+,\ -,\ \times,\ \div$ y potencias donde el orden cambia el resultado.
- **Problemas de ganancia y pérdida** (temperaturas bajo cero, deudas, puntajes con descuento por respuesta errada).
- **Valor absoluto** dentro de una operación sencilla.

Las alternativas trampa son los resultados de **olvidar un signo** o de **operar de izquierda a derecha sin jerarquía**.

@teoria Los enteros y la recta numérica
Los **números enteros** son los números sin parte decimal, positivos, negativos y el cero: $\dots,\ -3,\ -2,\ -1,\ 0,\ 1,\ 2,\ 3,\ \dots$

Se ubican en la **recta numérica**. A la derecha del cero van los positivos; a la izquierda, los negativos. Cuanto más a la derecha, **mayor** es el número.

@fig {"t":"numline","min":-6,"max":6,"marks":[{"x":-4,"open":false},{"x":-1,"open":false},{"x":3,"open":false}]}

> **Ejemplo:** $-1 > -4$ porque $-1$ está más a la derecha. Una temperatura de $-1\ ^\circ\text{C}$ es más cálida que una de $-4\ ^\circ\text{C}$.

> **Ojo:** entre negativos, el que "parece más grande" es menor. $-10 < -2$.

@teoria Valor absoluto y opuesto
El **valor absoluto** de un número es su distancia al cero, y por eso nunca es negativo. Se escribe con barras: $|a|$.

$$|5| = 5 \qquad |-5| = 5 \qquad |0| = 0$$

El **opuesto** de un número es el que está al otro lado del cero a la misma distancia: el opuesto de $7$ es $-7$, y el opuesto de $-7$ es $7$.

> **Ejemplo:** $|-8| + |3| = 8 + 3 = 11$. Las barras actúan como un paréntesis: primero se quita el signo, después se opera.

> **Ojo:** $-|{-4}| = -4$, porque primero se calcula $|-4| = 4$ y luego se le pone el signo menos de afuera.

@teoria Suma y resta de enteros
- **Signos iguales:** se **suman** los valores absolutos y se conserva el signo.
- **Signos distintos:** se **restan** los valores absolutos (el mayor menos el menor) y se pone el signo del que tiene mayor valor absoluto.

> **Ejemplo:** $-5 + (-3) = -8$ (iguales: sumo 5 + 3 y dejo el signo $-$). $-9 + 4 = -5$ (distintos: $9 - 4 = 5$, y gana el $-9$). $6 + (-10) = -4$.

Restar es **sumar el opuesto**. Por eso un menos delante de un paréntesis con signo cambia ese signo:

$$a - (-b) = a + b \qquad\qquad a - (+b) = a - b$$

> **Ejemplo:** $4 - (-6) = 4 + 6 = 10$. Y $-3 - (-8) = -3 + 8 = 5$.

> **Truco:** imagina dinero. Un número positivo es dinero que tienes; uno negativo, una deuda. $-9 + 4$ es: debo 9, pago 4, aún debo 5.

@teoria Multiplicación y división: ley de signos
Se multiplican (o dividen) los valores absolutos, y el signo sale de esta tabla:

| Signos | Resultado |
|---|---|
| $(+)\cdot(+)$ | $+$ |
| $(-)\cdot(-)$ | $+$ |
| $(+)\cdot(-)$ | $-$ |
| $(-)\cdot(+)$ | $-$ |

Es decir: **signos iguales dan positivo; signos distintos dan negativo**. Vale igual para la división.

> **Ejemplo:** $(-6)(-4) = 24$; $\ (-6)(4) = -24$; $\ (-20) \div (-5) = 4$; $\ 20 \div (-5) = -4$.

Cuando multiplicas varios números, cuenta cuántos son negativos: si la cantidad es **par**, el resultado es positivo; si es **impar**, negativo.

> **Ejemplo:** $(-2)(3)(-1)(-4)$ tiene tres negativos (impar), así que es negativo: $-24$.

@teoria Signos de agrupación
Los paréntesis $(\ )$, corchetes $[\ ]$ y llaves $\{\ \}$ indican qué se calcula primero. Se resuelven **de adentro hacia afuera**.

Si delante de un signo de agrupación hay un **menos**, al quitarlo se cambian los signos de todo lo que había dentro. Si hay un más, los signos se quedan igual.

$$-(a - b + c) = -a + b - c \qquad\qquad +(a - b) = a - b$$

> **Ejemplo:** $10 - (3 - 8) = 10 - (-5) = 15$. Por el otro camino: $10 - 3 + 8 = 15$. Coincide.

Cuando hay varios niveles, empieza por el paréntesis más interno:

> **Ejemplo:** $2 - [\,5 - (3 - 7)\,] = 2 - [\,5 - (-4)\,] = 2 - [\,9\,] = -7$.

@teoria Jerarquía de operaciones
Cuando una expresión mezcla operaciones, el orden es:

1. Signos de agrupación (de adentro hacia afuera).
2. **Potencias y raíces.**
3. **Multiplicaciones y divisiones**, de izquierda a derecha.
4. **Sumas y restas**, de izquierda a derecha.

> **Ejemplo:** $3 + 4 \times 5 = 3 + 20 = 23$. No es $7 \times 5 = 35$: la multiplicación va antes que la suma.

> **Ejemplo:** $24 \div 4 \times 3 = 6 \times 3 = 18$. Multiplicación y división tienen el mismo rango: se hacen en el orden en que aparecen, de izquierda a derecha.

> **Recuerda:** cuando una operación tiene el mismo rango que otra (por ejemplo $+$ y $-$), se avanza de izquierda a derecha. $10 - 4 + 3 = 6 + 3 = 9$, no $10 - 7 = 3$.

@formulas
- Valor absoluto: $|a| \ge 0$, $\ |{-a}| = |a|$.
- $a - (-b) = a + b$ $\quad$ y $\quad a - (+b) = a - b$.
- Ley de signos: iguales dan $+$, distintos dan $-$ (producto y cociente).
- Cantidad par de factores negativos: producto positivo; impar: negativo.
- Quitar un signo de agrupación con un $-$ delante: cambiar los signos de adentro.
- Orden: agrupación, potencias y raíces, $\times$ y $\div$, $+$ y $-$ (de izquierda a derecha).

@errores
- Pensar que $-(-3) = -3$. En realidad, $-(-3) = +3$.
- Confundir $-5 + 2 = -3$ con $-5 + 2 = 3$ (gana el de mayor valor absoluto, que es el $-5$).
- Al quitar un paréntesis precedido de un menos, cambiar solo el primer signo y no todos.
- Operar de izquierda a derecha sin respetar que $\times$ y $\div$ van antes que $+$ y $-$.
- Creer que $|-6| = -6$. El valor absoluto nunca es negativo.

@ejemplo Suma y resta de enteros con signos
@q
Calcula: $-7 + 12 - 9$.
@idea
Se usa la tarjeta **Suma y resta de enteros**. La palabra clave es que todos los sumandos tienen signo: se opera de izquierda a derecha, o se agrupan primero los positivos y los negativos.
@trad
De izquierda a derecha: $-7 + 12 = 5$ (signos distintos: $12 - 7 = 5$, y gana el $12$). Luego $5 - 9 = -4$ (signos distintos: $9 - 5 = 4$, gana el $-9$).

**Respuesta: $-4$.**
@fast
Suma por separado los positivos y los negativos: positivos $= 12$, negativos $= -7 - 9 = -16$. Entonces $12 - 16 = -4$.

@ejemplo Jerarquía con paréntesis anidados
@q
Calcula: $50 - 3\,\big(8 - 2\,(1 + 2)\big)$.
@idea
Hay un paréntesis dentro de otro, así que se aplica **Signos de agrupación** (de adentro hacia afuera) y luego **Jerarquía de operaciones**: la multiplicación va antes que la resta.
@trad
Paréntesis interno: $1 + 2 = 3$. La expresión queda $50 - 3\,(8 - 2 \cdot 3)$.

Dentro del paréntesis grande, primero la multiplicación: $2 \cdot 3 = 6$, entonces $8 - 6 = 2$.

Ahora $50 - 3 \cdot 2$. Primero el producto: $3 \cdot 2 = 6$. Finalmente $50 - 6 = 44$.

**Respuesta: 44.**

@ejemplo Corchetes con signo menos adelante
@q
Calcula: $2 - [\,-3 + (4 - 9)\,]$.
@idea
Se aplica **Signos de agrupación**. Se resuelve el paréntesis interno y, como delante del corchete hay un menos, hay que restar el resultado completo (con su signo).
@trad
Paréntesis: $4 - 9 = -5$. Dentro del corchete: $-3 + (-5) = -8$.

Queda $2 - [\,-8\,] = 2 + 8 = 10$.

**Respuesta: 10.**
@fast
Quita los signos de agrupación cambiando signos: el corchete lleva un $-$ delante, así que $-[-3 + 4 - 9] = +3 - 4 + 9$. Entonces $2 + 3 - 4 + 9 = 10$.

@ejercicio
id: nv-enteros-e01
nivel: 1
@q
Calcula: $-8 + 5 - (-6)$.
@opts
A) $-9$
B) $9$
C) $3$
D) $19$
E) $-3$
@ans C
@idea
Suma y resta de enteros. Se delata por el paréntesis con signo precedido de un menos: $-(-6)$ se convierte en $+6$.
@trad
Quita el paréntesis: $-(-6) = +6$. La expresión es $-8 + 5 + 6$.

$-8 + 5 = -3$. Luego $-3 + 6 = 3$.

**Respuesta: 3 (C).** Quien olvida el cambio de signo obtiene $-9$.
@fast
Positivos: $5 + 6 = 11$. Negativos: $-8$. Entonces $11 - 8 = 3$.

@ejercicio
id: nv-enteros-e02
nivel: 1
diag: si
@q
Calcula: $\big[(-12) \div 3\big] \times (-5)$.
@opts
A) $-20$
B) $60$
C) $-4$
D) $20$
E) $-60$
@ans D
@idea
Ley de signos en división y multiplicación. Se resuelve primero el corchete.
@trad
$(-12) \div 3 = -4$ (signos distintos, resultado negativo).

Luego $(-4) \times (-5) = 20$ (signos iguales, resultado positivo).

**Respuesta: 20 (D).**
@fast
Cuenta los signos negativos: hay dos (par), así que el resultado es positivo. Los valores absolutos dan $12 \div 3 \times 5 = 20$.

@ejercicio
id: nv-enteros-e03
nivel: 1
@q
A las 6 a. m. el termómetro de una casa en Huancayo marcaba $-4\ ^\circ\text{C}$. Hasta el mediodía subió $9\ ^\circ\text{C}$ y por la tarde bajó $7\ ^\circ\text{C}$. ¿Qué temperatura marcaba al final?
@opts
A) $-2\ ^\circ\text{C}$
B) $6\ ^\circ\text{C}$
C) $-6\ ^\circ\text{C}$
D) $2\ ^\circ\text{C}$
E) $20\ ^\circ\text{C}$
@ans A
@idea
Problema de ganancia y pérdida: subir es sumar y bajar es restar, empezando en un número negativo (Suma y resta de enteros).
@trad
Plantea la operación: $-4 + 9 - 7$.

$-4 + 9 = 5$. Luego $5 - 7 = -2$.

**Respuesta: $-2\ ^\circ\text{C}$ (A).**
@fast
Cambio total: $+9 - 7 = +2$. Desde $-4$ sube 2 grados: $-4 + 2 = -2$.

@ejercicio
id: nv-enteros-e04
nivel: 1
@q
Calcula: $8 - 2 \times 3 + 12 \div 4$.
@opts
A) $21$
B) $5$
C) $14$
D) $3$
E) $18$
@ans B
@idea
Jerarquía de operaciones: $\times$ y $\div$ se resuelven antes que $+$ y $-$. La expresión mezcla las cuatro operaciones sin paréntesis.
@trad
Primero los productos y cocientes: $2 \times 3 = 6$ y $12 \div 4 = 3$.

Queda $8 - 6 + 3$. De izquierda a derecha: $8 - 6 = 2$ y $2 + 3 = 5$.

**Respuesta: 5 (B).** Operar de izquierda a derecha sin jerarquía da $(8-2) \times 3 + 12 \div 4 = 21$ o $18$, las trampas de A y E.

@ejercicio
id: nv-enteros-e05
nivel: 1
@q
Calcula: $|-12| - |5| + |-3|$.
@opts
A) $-14$
B) $4$
C) $20$
D) $14$
E) $10$
@ans E
@idea
Valor absoluto: cada barra quita el signo de su número antes de operar.
@trad
$|-12| = 12$, $|5| = 5$ y $|-3| = 3$.

La expresión es $12 - 5 + 3 = 7 + 3 = 10$.

**Respuesta: 10 (E).** Los que no quitan el signo de $-3$ obtienen $4$; los que suman todo, $20$.

@ejercicio
id: nv-enteros-e06
nivel: 2
@q
Calcula: $15 - \{\,4 - [\,6 - (2 - 5)\,] + 3\,\}$.
@opts
A) $7$
B) $17$
C) $13$
D) $27$
E) $-17$
@ans B
@idea
Signos de agrupación anidados: se resuelve de adentro hacia afuera, cuidando el signo menos delante de cada paréntesis.
@trad
Paréntesis: $2 - 5 = -3$.

Corchete: $6 - (-3) = 9$.

Llaves: $4 - 9 + 3 = -2$.

Expresión final: $15 - (-2) = 17$.

**Respuesta: 17 (B).** Si se resta mal el paréntesis interno ($6 - 2 - 5 = -1$) se llega a 7.
@fast
Quita todos los signos de agrupación de una vez, cambiando signos según los menos que haya: $15 - 4 + [\,6 - (2 - 5)\,] - 3 = 15 - 4 + 6 - 2 + 5 - 3 = 17$.

@ejercicio
id: nv-enteros-e07
nivel: 2
diag: si
@q
Calcula: $6 - 4(-3) + (-10) \div (-2)$.
@opts
A) $23$
B) $-1$
C) $13$
D) $11$
E) $-23$
@ans A
@idea
Jerarquía de operaciones combinada con ley de signos: primero el producto y el cociente, cada uno con su signo; después la suma y la resta.
@trad
Producto: $4(-3) = -12$. Cociente: $(-10) \div (-2) = 5$.

La expresión queda $6 - (-12) + 5 = 6 + 12 + 5 = 23$.

**Respuesta: 23 (A).** Si se olvida que $-(-12) = +12$ se obtiene $6 - 12 + 5 = -1$.

@ejercicio
id: nv-enteros-e08
nivel: 2
@q
En un simulacro de la academia, cada respuesta correcta vale $+4$ puntos y cada respuesta incorrecta vale $-1$ punto; las respuestas en blanco no puntúan. Lucía contestó 12 correctas, 6 incorrectas y dejó 2 en blanco. ¿Cuál fue su puntaje?
@opts
A) $48$
B) $54$
C) $42$
D) $30$
E) $36$
@ans C
@idea
Problema de ganancia y pérdida con puntajes. Los aciertos suman con signo $+$ y los errores aportan un número negativo (Ley de signos). Las respuestas en blanco son un dato de relleno.
@trad
Aciertos: $12 \times (+4) = +48$.

Errores: $6 \times (-1) = -6$.

Blanco: $2 \times 0 = 0$.

Puntaje: $48 + (-6) + 0 = 42$.

**Respuesta: 42 puntos (C).** Si se suma el error en lugar de restarlo, se llega a 54.
@fast
Como cada incorrecta le quita 1 punto, el puntaje es $48 - 6 = 42$. Las 2 en blanco no cuentan.
