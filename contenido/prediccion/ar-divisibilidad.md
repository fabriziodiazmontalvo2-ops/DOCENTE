@ejercicio
id: ar-divisibilidad-p01
tema: ar-divisibilidad
nivel: 4
pred: 2027-I
@q
¿Cuántos numerales de la forma $\overline{abab}$ son múltiplos de 7 más 4, es decir, cumplen $\overline{abab} = \overset{\circ}{7} + 4$?
@opts
A) 13
B) 12
C) 14
D) 11
E) 15
@ans A
@idea
Un numeral que **repite un bloque** se factoriza: $\overline{abab} = 101 \cdot \overline{ab}$. Luego se reemplaza 101 por su residuo al dividir entre 7 ($101 = \overset{\circ}{7} + 3$) y se resuelve una **congruencia** sencilla para $\overline{ab}$.
@pista
$101 = 98 + 3$ y $98$ es múltiplo de 7. ¿Qué residuo debe dejar $\overline{ab}$ entre 7 para que $3 \cdot \overline{ab}$ deje residuo 4?
@trad
Descompón: $\overline{abab} = \overline{ab} \cdot 100 + \overline{ab} = 101 \cdot \overline{ab}$.

Como $101 = 98 + 3 = \overset{\circ}{7} + 3$, se tiene $101 \cdot \overline{ab} = \overset{\circ}{7} + 3 \cdot \overline{ab}$. La condición queda:

$$3 \cdot \overline{ab} = \overset{\circ}{7} + 4$$

Prueba los residuos posibles de $\overline{ab}$ entre 7: con residuo 6, $3 \cdot 6 = 18 = 14 + 4$. Cumple, y es el único residuo que sirve. Entonces $\overline{ab} = \overset{\circ}{7} + 6$.

Los valores de dos cifras de la forma $7t + 6$ van desde 13 ($t = 1$) hasta 97 ($t = 13$): 13, 20, 27, …, 90, 97.

Hay $13$ valores de $t$, así que hay 13 numerales.

**Respuesta: 13 (A).**
@fast
$\overline{abab} = 101 \cdot \overline{ab}$ y $101 \equiv 3 \pmod 7$. Como $3 \cdot 6 = 18 \equiv 4$, se necesita $\overline{ab} \equiv 6 \pmod 7$: de 13 a 97 de 7 en 7 hay $\dfrac{97 - 13}{7} + 1 = 13$ valores.

@ejercicio
id: ar-divisibilidad-p02
tema: ar-divisibilidad
nivel: 4
pred: 2027-I
@q
Determina el residuo de dividir $2^{3^{5}}$ entre 11.
@opts
A) 3
B) 8
C) 6
D) 2
E) 10
@ans B
@idea
Para el residuo de una potencia se buscan **potencias de la base que sean múltiplo de 11 más 1** ($\overset{\circ}{11} + 1$). Aquí $2^{10} = 1\,024 = \overset{\circ}{11} + 1$, así que solo importa el residuo del exponente $3^5 = 243$ al dividirlo entre 10.
@pista
$2^5 = 32 = 33 - 1$. ¿Cuánto vale entonces $2^{10}$ respecto de los múltiplos de 11?
@trad
Calcula el exponente: $3^5 = 243$.

Busca una potencia de 2 que sea $\overset{\circ}{11} \pm 1$: $2^5 = 32 = 33 - 1 = \overset{\circ}{11} - 1$. Al elevar al cuadrado, $2^{10} = (\overset{\circ}{11} - 1)^2 = \overset{\circ}{11} + 1$.

Divide el exponente entre 10: $243 = 10 \cdot 24 + 3$. Entonces:

$$2^{243} = \left(2^{10}\right)^{24} \cdot 2^3 = \left(\overset{\circ}{11} + 1\right)^{24} \cdot 8 = \left(\overset{\circ}{11} + 1\right) \cdot 8 = \overset{\circ}{11} + 8$$

El residuo es 8.

**Respuesta: 8 (B).**
@fast
Por el teorema de Fermat, $2^{10} \equiv 1 \pmod{11}$. Como $243 \equiv 3 \pmod{10}$, el residuo es el de $2^3 = 8$.

@ejercicio
id: ar-divisibilidad-p03
tema: ar-divisibilidad
nivel: 3
pred: 2027-I
@q
¿Cuántos números de cinco cifras terminan en 36 y son múltiplos de 12?
@opts
A) 450
B) 900
C) 333
D) 300
E) 270
@ans D
@idea
$12 = 4 \cdot 3$ con 4 y 3 primos entre sí: el número debe ser múltiplo de 4 y de 3. El criterio del 4 mira las dos últimas cifras (aquí 36, que ya es múltiplo de 4) y el criterio del 3 mira la **suma de cifras**.
@pista
Escribe el número como $\overline{abc36}$. ¿Qué condición debe cumplir $a + b + c$?
@trad
El número es $\overline{abc36}$, con $\overline{abc}$ de tres cifras (de 100 a 999): hay 900 números que terminan en 36.

Múltiplo de 4: sus dos últimas cifras forman 36, que es múltiplo de 4. Todos cumplen.

Múltiplo de 3: la suma de cifras $a + b + c + 3 + 6 = (a + b + c) + 9$ debe ser múltiplo de 3. Como 9 ya lo es, basta que $a + b + c$ sea múltiplo de 3, es decir, que $\overline{abc}$ sea múltiplo de 3.

Cuenta los múltiplos de 3 de tres cifras: van de 102 a 999, y son $\dfrac{999 - 102}{3} + 1 = 300$.

**Respuesta: 300 (D).**
@fast
De los 900 números $\overline{abc36}$, todos son $\overset{\circ}{4}$ y exactamente uno de cada tres es $\overset{\circ}{3}$ (depende solo de $\overline{abc}$): $900 \div 3 = 300$.

@ejercicio
id: ar-divisibilidad-p04
tema: ar-divisibilidad
nivel: 4
pred: 2027-I
@q
Una librería de Huancayo vende cuadernos a 7 soles cada uno y agendas a 11 soles cada una. Un colegio gastó exactamente 400 soles en cuadernos y agendas, y compró al menos uno de cada tipo. ¿Cuál es la diferencia entre el mayor y el menor número total de artículos que pudo comprar?
@opts
A) 12
B) 14
C) 20
D) 18
E) 16
@ans E
@idea
Es una **ecuación diofántica**: $7x + 11y = 400$ con $x, y$ enteros positivos. Se resuelve con **divisibilidad entre 7** para hallar la forma de $y$; luego se ve cómo cambia el total $x + y$ entre una solución y la siguiente.
@pista
$400 = \overset{\circ}{7} + 1$ y $11 = \overset{\circ}{7} + 4$. ¿Qué residuo debe dejar $y$ entre 7?
@trad
Sean $x$ los cuadernos e $y$ las agendas: $7x + 11y = 400$.

Pasa todo a múltiplos de 7: $400 = 7 \cdot 57 + 1$ y $11y = 7y + 4y$. Entonces $4y = \overset{\circ}{7} + 1$; probando, $4 \cdot 2 = 8 = 7 + 1$, así que $y = \overset{\circ}{7} + 2$: $y = 2, 9, 16, 23, 30$ (con $y = 37$ ya se pasa de 400).

Halla $x = \dfrac{400 - 11y}{7}$ en cada caso:

| $y$ | 2 | 9 | 16 | 23 | 30 |
|---|---|---|---|---|---|
| $x$ | 54 | 43 | 32 | 21 | 10 |
| $x + y$ | 56 | 52 | 48 | 44 | 40 |

El mayor total es 56 y el menor es 40. Diferencia: $56 - 40 = 16$.

**Respuesta: 16 (E).**
@fast
Cada vez que $y$ aumenta 7, $x$ disminuye 11: el total baja 4. Hay 5 soluciones ($y = 2$ a $y = 30$), es decir 4 saltos: la diferencia entre el mayor y el menor total es $4 \cdot 4 = 16$.

@ejercicio
id: ar-divisibilidad-p05
tema: ar-divisibilidad
nivel: 4
pred: 2027-I
@q
Si a un número $N$ se le agrega un cero a la derecha y al resultado se le suma $N$, se obtiene $\overline{4x3x7}$. Halla la suma de las cifras de $N$.
@opts
A) 14
B) 13
C) 16
D) 15
E) 12
@ans A
@idea
Agregar un cero a la derecha multiplica por 10, así que el resultado es $10N + N = 11N$: el numeral $\overline{4x3x7}$ es **múltiplo de 11**. Con el **criterio del 11** (suma alternada de cifras desde la derecha) se halla $x$.
@pista
$\overline{4x3x7} = 11N$. Aplica el criterio del 11 empezando por la cifra de las unidades con signo $+$.
@trad
Agregar un cero a la derecha de $N$ da $10N$. Al sumarle $N$: $10N + N = 11N = \overline{4x3x7}$.

Criterio del 11: desde la derecha, las cifras se suman y restan alternadamente:

$$7 - x + 3 - x + 4 = 14 - 2x = \overset{\circ}{11}$$

Como $x$ es una cifra, $14 - 2x$ está entre $-4$ y 14; el único múltiplo de 11 posible que sea par es 0. Entonces $14 - 2x = 0$ y $x = 7$.

El resultado es $47\,377$ y $N = 47\,377 \div 11 = 4\,307$. Comprueba: $43\,070 + 4\,307 = 47\,377$.

Suma de cifras de $N$: $4 + 3 + 0 + 7 = 14$.

**Respuesta: 14 (A).**
@fast
$11N = \overline{4x3x7}$ y el criterio del 11 da $14 - 2x = 0$, o sea $x = 7$. Divide: $47\,377 \div 11 = 4\,307$, cuya suma de cifras es 14.

@ejercicio
id: ar-divisibilidad-p06
tema: ar-divisibilidad
nivel: 5
pred: 2027-I
@q
Si se cumple que $\overline{7a2b6} = \overset{\circ}{264}$, halla $a \cdot b$.
@opts
A) 45
B) 36
C) 63
D) 54
E) 18
@ans D
@idea
Se descompone el divisor en factores **primos entre sí**: $264 = 8 \cdot 3 \cdot 11$. El numeral debe cumplir a la vez los **criterios del 8** (tres últimas cifras), **del 11** (suma alternada) y **del 3** (suma de cifras); cada uno recorta las posibilidades.
@pista
Empieza por el criterio del 8 con $\overline{2b6}$: solo deja tres valores de $b$.
@trad
Como $264 = 8 \cdot 3 \cdot 11$, el numeral debe ser múltiplo de 8, de 3 y de 11.

Criterio del 8: $\overline{2b6} = 206 + 10b$ debe ser múltiplo de 8. Como $206 = 200 + 6 = \overset{\circ}{8} + 6$ y $10b = 8b + 2b$, se necesita $2b + 6 = \overset{\circ}{8}$: $b = 1$, $5$ o $9$.

Criterio del 11 (desde la derecha): $6 - b + 2 - a + 7 = 15 - (a + b) = \overset{\circ}{11}$. Entonces $a + b = 4$ o $a + b = 15$.

Criterio del 3: $7 + a + 2 + b + 6 = 15 + (a + b) = \overset{\circ}{3}$, así que $a + b$ es múltiplo de 3. Descarta 4: queda $a + b = 15$.

Con $b \in \{1;\ 5;\ 9\}$ y $a + b = 15$, el único caso con $a$ cifra es $b = 9$, $a = 6$. El número es $76\,296 = 264 \cdot 289$.

Piden $a \cdot b = 6 \cdot 9 = 54$.

**Respuesta: 54 (D).**
@fast
Del 11 y del 3: $a + b = 15$. Del 8: $b \in \{1, 5, 9\}$. Solo $b = 9$ deja una cifra $a = 6$. Producto: 54.
