@ejercicio
id: ar-divisibilidad-r01
tema: ar-divisibilidad
nivel: 3
@q
¿Cuántos números de tres cifras son múltiplos de 7 pero no son múltiplos de 5?
@opts
A) 26
B) 100
C) 102
D) 103
E) 128
@ans C
@idea
Se aplica **Contar con «ni… ni…» (conteo por exclusión)** sobre **Múltiplos y divisores**: se cuentan los múltiplos de 7 y se restan los que además son múltiplos de 5, es decir, de $7 \cdot 5 = 35$.
@pista
Un número es múltiplo de 7 y de 5 a la vez si es múltiplo de 35.
@trad
Múltiplos de 7 de tres cifras: de $7 \cdot 15 = 105$ a $7 \cdot 142 = 994$. Cantidad: $142 - 14 = 128$ (hay 14 múltiplos de 7 hasta 99).

Múltiplos de 35 de tres cifras: de $35 \cdot 3 = 105$ a $35 \cdot 28 = 980$. Cantidad: $28 - 2 = 26$.

Múltiplos de 7 que no lo son de 5: $128 - 26 = 102$.

**Respuesta: 102 (C).** La trampa 128 olvida restar y 26 es solo la intersección.
@fast
Cantidad de múltiplos de $m$ con tres cifras $= \left\lfloor \dfrac{999}{m} \right\rfloor - \left\lfloor \dfrac{99}{m} \right\rfloor$. Para 7: $142 - 14 = 128$; para 35: $28 - 2 = 26$. Resta: 102.

@ejercicio
id: ar-divisibilidad-r02
tema: ar-divisibilidad
nivel: 5
@q
Un número $N$ deja residuo 3 al dividirse entre 5, residuo 5 al dividirse entre 7 y residuo 7 al dividirse entre 9. ¿Cuántos números de cuatro cifras cumplen esas condiciones?
@opts
A) 27
B) 28
C) 29
D) 30
E) 31
@ans B
@idea
Se aplica **Múltiplos con residuo y principios**: en cada división el residuo es 2 menos que el divisor, así que $N + 2$ es múltiplo de 5, de 7 y de 9, es decir, de su MCM.
@pista
Compara cada residuo con su divisor: ¿cuánto le falta a cada uno?
@trad
$N = 5k + 3 = 5(k+1) - 2$, $N = 7m + 5 = 7(m+1) - 2$, $N = 9n + 7 = 9(n+1) - 2$. Entonces $N + 2$ es múltiplo de $\text{MCM}(5, 7, 9) = 315$.

$N = 315t - 2$. Para que tenga 4 cifras: $1\,000 \le 315t - 2 \le 9\,999$, es decir $1\,002 \le 315t \le 10\,001$.

$t \ge 3{,}18$, así que $t \ge 4$; y $t \le 31{,}7$, así que $t \le 31$.

Valores: $t = 4, 5, \ldots, 31$. Cantidad: $31 - 4 + 1 = 28$.

Comprobación: $t = 4$ da $1\,258$ y $t = 31$ da $9\,763$ ✓.

**Respuesta: 28 (B).**
@fast
$N = \overset{\circ}{315} - 2$. Los múltiplos de 315 entre 1 002 y 10 001 son de $315\cdot 4$ a $315\cdot 31$: 28 valores.

@ejercicio
id: ar-divisibilidad-r03
tema: ar-divisibilidad
nivel: 6
@q
Si el numeral $\overline{a2b3a}$ es divisible por 56, halla $a + b$.
@opts
A) 4
B) 5
C) 6
D) 7
E) 8
@ans A
@idea
Se aplica **Criterios de divisibilidad** y **Numerales con letras**: $56 = 8 \cdot 7$, con 8 y 7 coprimos. Primero el criterio del 8 (últimas tres cifras) y luego el del 7 para elegir.
@pista
El criterio del 8 mira $\overline{b3a}$; el del 7 se aplica al numeral completo.
@trad
Divisible por 8: $\overline{b3a} = 100b + 30 + a$ debe ser múltiplo de 8, con $a \ne 0$ y $a$ par (el numeral es par).

Probando: con $a = 2$ funcionan $b = 0, 2, 4, 6, 8$ (porque $100b + 32$ es múltiplo de 8 cuando $b$ es par), y con $a = 6$ funcionan $b = 1, 3, 5, 7, 9$. Con $a = 4$ u $a = 8$ no hay ninguno.

Divisible por 7: se prueban los candidatos.

- $a = 2$: $22\,032$, $22\,232$, $22\,432$, $22\,632$, $22\,832$. Solo $22\,232 = 7 \cdot 3\,176$ es múltiplo de 7.
- $a = 6$: $62\,136$, $62\,336$, $62\,536$, $62\,736$, $62\,936$. Ninguno es múltiplo de 7.

Entonces $a = 2$, $b = 2$ y $22\,232 = 56 \cdot 397$.

$a + b = 4$.

**Respuesta: 4 (A).**
@fast
Del criterio del 8 quedan solo dos familias: ($a = 2$, $b$ par) y ($a = 6$, $b$ impar). Para el 7 usa restos: $\overline{a2b3a} = 10\,001a + 100b + 2\,030$, y módulo 7 es $5a + 2b + 0$. Se exige $5a + 2b \equiv 0 \pmod 7$.

Con $a = 2$: $10 + 2b \equiv 0$, luego $b \equiv 2$, y $b = 2$ es par ✓. Con $a = 6$: $30 + 2b \equiv 0$, luego $b \equiv 6$, pero $b$ debe ser impar ✗. Entonces $a + b = 4$.

@ejercicio
id: ar-divisibilidad-r04
tema: ar-divisibilidad
nivel: 6
@q
¿Cuántos números del 1 al 600 no son múltiplos de 4, ni de 6, ni de 10?
@opts
A) 340
B) 360
C) 370
D) 380
E) 400
@ans D
@idea
Se aplica **Contar con «ni… ni…» (conteo por exclusión)**. Los tres números no son coprimos entre sí, así que las intersecciones se cuentan con el MCM: $4$ y $6$ dan 12, $4$ y $10$ dan 20, $6$ y $10$ dan 30 y los tres dan 60.
@pista
No uses el producto, usa el MCM de cada grupo.
@trad
Múltiplos de 4: $600 \div 4 = 150$. De 6: $100$. De 10: $60$.

De 4 y 6 (MCM 12): $50$. De 4 y 10 (MCM 20): $30$. De 6 y 10 (MCM 30): $20$. De los tres (MCM 60): $10$.

Los que son múltiplo de alguno: $150 + 100 + 60 - 50 - 30 - 20 + 10 = 220$.

No son múltiplos de ninguno: $600 - 220 = 380$.

**Respuesta: 380 (D).**
@fast
Como 600 es múltiplo de 60, el patrón se repite cada 60 números. En un ciclo de 60, los múltiplos de 4, 6 o 10 son $15 + 10 + 6 - 5 - 3 - 2 + 1 = 22$, así que hay $60 - 22 = 38$ que no lo son. Hay 10 ciclos: $38 \cdot 10 = 380$.
