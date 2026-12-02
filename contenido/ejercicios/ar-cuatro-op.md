@ejercicio
id: ar-cuatro-op-r01
tema: ar-cuatro-op
nivel: 3
@q
Un campesino de Concepción lleva su cosecha de papa al mercado. En la primera hora vende la mitad de lo que lleva más 2 kg; en la segunda hora vende la mitad de lo que le quedaba más 3 kg, y le sobran 5 kg. ¿Cuántos kilogramos llevó al mercado?
@opts
A) 28
B) 32
C) 36
D) 40
E) 44
@ans C
@idea
Se aplica **Método del cangrejo**: el enunciado da el resultado final y operaciones sucesivas; se recorre la historia al revés invirtiendo cada operación.
@pista
Empieza por los 5 kg que sobraron y deshaz la segunda venta.
@trad
Al final quedan 5 kg. Antes de vender los últimos «mitad más 3», quedaba: lo vendido fue la mitad $+3$, y lo que queda es la otra mitad $-3$. Entonces: $5 + 3 = 8$ es la mitad, y quedaban $8 \cdot 2 = 16$ kg.

Antes de la primera venta: $16 + 2 = 18$ es la mitad, y llevaba $18 \cdot 2 = 36$ kg.

Comprobación: de 36 vende $18 + 2 = 20$ y quedan 16; de 16 vende $8 + 3 = 11$ y quedan 5 ✓.

**Respuesta: 36 kg (C).**
@fast
Al revés, cada «mitad más $k$» se deshace con $(\text{resto} + k)\times 2$: $(5+3)\cdot 2 = 16$; $(16+2)\cdot 2 = 36$.

@ejercicio
id: ar-cuatro-op-r02
tema: ar-cuatro-op
nivel: 5
@q
Al extraer la raíz cuadrada entera de un número $N$ se obtiene el residuo máximo. Si a $N$ se le suma 147, la raíz cuadrada entera aumenta en 3 y el residuo no varía. Halla $N$.
@opts
A) 506
B) 529
C) 552
D) 575
E) 598
@ans D
@idea
Se aplica **Raíz cuadrada entera con residuo**: $N = r^2 + s$ con $0 \le s \le 2r$. «Residuo máximo» significa $s = 2r$. Se escribe $N + 147$ con la raíz $r + 3$ y el mismo residuo.
@pista
Si $N = r^2 + 2r$, entonces $N + 147 = (r+3)^2 + 2r$.
@trad
$N = r^2 + 2r$ (residuo máximo). Además $N + 147 = (r+3)^2 + 2r = r^2 + 8r + 9$.

Restando: $147 = (r^2 + 8r + 9) - (r^2 + 2r) = 6r + 9$, de donde $6r = 138$ y $r = 23$.

$N = 23^2 + 2\cdot 23 = 529 + 46 = 575$.

Comprobación: $N + 147 = 722 = 26^2 + 46$ (pues $26^2 = 676$) ✓, con raíz $26 = 23 + 3$ y mismo residuo 46.

**Respuesta: 575 (D).**
@fast
Lo único que cambia es la raíz: $(r+3)^2 - r^2 = 6r + 9 = 147$, así que $r = 23$. Residuo máximo $= 2r = 46$ y $N = 529 + 46 = 575$.

@ejercicio
id: ar-cuatro-op-r03
tema: ar-cuatro-op
nivel: 6
@q
En un examen de 50 preguntas, cada respuesta correcta vale $+4$ puntos, cada incorrecta $-1$ punto y cada pregunta en blanco 0 puntos. Un postulante marcó incorrectamente el doble de preguntas que dejó en blanco y obtuvo 116 puntos. ¿Cuántas respondió correctamente?
@opts
A) 30
B) 32
C) 34
D) 36
E) 38
@ans B
@idea
Se aplica **Falsa suposición y rombo**: se supone que todas están correctas (200 puntos) y se ve cuánto baja el puntaje por cada «trío» (1 blanco y 2 incorrectas) que reemplaza a 3 correctas.
@pista
Cada pregunta en blanco va acompañada de 2 incorrectas: tres preguntas que dejan de ser correctas.
@trad
Sea $b$ las preguntas en blanco: hay $2b$ incorrectas y $50 - 3b$ correctas.

Puntaje: $4(50 - 3b) - 2b = 116 \Rightarrow 200 - 14b = 116 \Rightarrow b = 6$.

Correctas: $50 - 3\cdot 6 = 32$. Comprobación: $32 + 12 + 6 = 50$ y $128 - 12 = 116$ ✓.

**Respuesta: 32 (B).**
@fast
Si todas fueran correctas habría 200 puntos. Cada trío (1 blanco + 2 incorrectas) cambia 3 correctas ($-12$) por $-2$ de incorrectas: baja $12 + 2 = 14$. Faltan $200 - 116 = 84$ puntos: $84 \div 14 = 6$ tríos, es decir 18 preguntas no correctas. Correctas: $50 - 18 = 32$.

@ejercicio
id: ar-cuatro-op-r04
tema: ar-cuatro-op
nivel: 6
@q
Se cumple $\overline{abc} - \overline{cba} = \overline{mn6}$ con $a > c$ y $a + b + c = 14$. Halla el mayor valor posible de $a \cdot b \cdot c$.
@opts
A) 40
B) 64
C) 72
D) 80
E) 84
@ans E
@idea
Se aplica **Suma y diferencia** junto con la descomposición polinómica: $\overline{abc} - \overline{cba} = 99(a - c)$. Que el resultado sea de tres cifras y termine en 6 fija $a - c$.
@pista
Escribe la resta como $100a + 10b + c - 100c - 10b - a$.
@trad
$\overline{abc} - \overline{cba} = 99a - 99c = 99(a - c)$.

Los múltiplos de 99 con 3 cifras son 198, 297, 396, 495, 594, 693, 792, 891. El único que termina en 6 es 396, así que $a - c = 4$.

Con $a + b + c = 14$ y $a = c + 4$: $2c + 4 + b = 14$, es decir $b = 10 - 2c$, con $c = 1, 2, 3, 4$ (para que $b \ge 0$ y $a \le 9$ se permite también $c=5$).

| $c$ | $a$ | $b$ | $a\cdot b\cdot c$ |
|---|---|---|---|
| 1 | 5 | 8 | 40 |
| 2 | 6 | 6 | 72 |
| 3 | 7 | 4 | 84 |
| 4 | 8 | 2 | 64 |
| 5 | 9 | 0 | 0 |

El mayor producto es 84 (con $\overline{abc} = 743$: $743 - 347 = 396$ ✓).

**Respuesta: 84 (E).**
@fast
La condición $a - c = 4$ y $a + b + c = 14$ da $b = 10 - 2c$. Prueba el producto $c(c+4)(10-2c)$: sube hasta $c = 3$ (84) y baja después. Con $c = 3$: 743.
