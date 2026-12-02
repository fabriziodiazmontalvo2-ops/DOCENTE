@ejercicio
id: rm-sucesiones-r01
tema: rm-sucesiones
nivel: 3
@q
Halla el término de lugar 15 de la sucesión:

@fig {"t":"seq","items":["2","7","14","23","34"],"ops":[["+5","+7","+9","+11"],["+2","+2","+2"]]}
@opts
A) 224
B) 239
C) 254
D) 269
E) 284
@ans C
@idea
Se aplica **Sucesión cuadrática**: las diferencias de primer orden no son constantes, pero las de segundo orden sí ($+2$). Eso delata $a_n = n^2 + \text{lineal}$.
@pista
Si la segunda diferencia es 2, resta $n^2$ a cada término y mira lo que queda.
@trad
Segundas diferencias constantes e iguales a 2, entonces el coeficiente de $n^2$ es $\frac{2}{2}=1$. Restamos $n^2 = 1,\ 4,\ 9,\ 16,\ 25$ a los términos:

$2-1=1,\ \ 7-4=3,\ \ 14-9=5,\ \ 23-16=7,\ \ 34-25=9$.

Queda la sucesión lineal $1,3,5,7,9$, que es $2n-1$. Por tanto $a_n = n^2 + 2n - 1$.

$a_{15} = 225 + 30 - 1 = 254$.

**Respuesta: 254 (C).**
@fast
Con segunda diferencia 2: $a_n = n^2 + (2n-1)$. En el lugar 15: $15^2 = 225$ y $2\cdot 15 - 1 = 29$; la suma es 254.

@ejercicio
id: rm-sucesiones-r02
tema: rm-sucesiones
nivel: 5
@q
En la sucesión $5;\ 9;\ 13;\ 17;\ \dots$ ¿cuántos términos de tres cifras terminan en 1?
@opts
A) 40
B) 41
C) 44
D) 45
E) 46
@ans D
@idea
Se aplica **Sucesión aritmética y número de términos**: el término general $a_n = 4n+1$ permite imponer la condición «termina en 1» y convertir el conteo en una sucesión aritmética nueva (de razón 20).
@pista
Los términos que terminan en 1 aparecen cada 5 lugares, así que forman otra sucesión aritmética.
@trad
La razón es 4 y $a_n = 4n + 1$.

Termina en 1 cuando $4n$ termina en 0, es decir, cuando $n$ es múltiplo de 5. Esos términos son $21,\ 41,\ 61,\ 81,\ 101,\ \dots$, de razón $4\cdot 5 = 20$: $b_m = 20m + 1$.

Tres cifras: $100 \le 20m + 1 \le 999$. De $20m+1 \ge 100$ sale $m \ge 5$ (da 101), y de $20m + 1 \le 999$ sale $m \le 49$ (da 981; con $m=50$ sería 1 001).

Cantidad: $49 - 5 + 1 = 45$.

**Respuesta: 45 (D).**
@fast
Primer término buscado: 101; último: 981; razón $20$. $\dfrac{981-101}{20}+1 = 44+1 = 45$.

@ejercicio
id: rm-sucesiones-r03
tema: rm-sucesiones
nivel: 6
@q
Se tiene la sucesión:

@fig {"t":"seq","items":["3","4","6","8","11","16","18","32","27","64"],"ops":[]}

Halla la suma del término de lugar 14 con el término de lugar 17.
@opts
A) 311
B) 322
C) 339
D) 355
E) 371
@ans C
@idea
Se aplica **Sucesión geométrica, combinadas y alternadas**: las diferencias entre vecinos no siguen ningún patrón porque se alternan dos sucesiones distintas; se separan los lugares impares de los pares.
@pista
Escribe aparte los términos de lugar impar y los de lugar par.
@trad
Lugares impares: $3,\ 6,\ 11,\ 18,\ 27,\dots$ Sus diferencias son $3,5,7,9$ y las segundas diferencias valen 2: es cuadrática con $b_k = k^2 + 2$ (el término de lugar $2k-1$).

Lugares pares: $4,\ 8,\ 16,\ 32,\ 64,\dots$ Cada término es el doble del anterior: $c_k = 2^{k+1}$ (el término de lugar $2k$).

Lugar 14 es par, $k = 7$: $2^{8} = 256$.

Lugar 17 es impar, $2k-1 = 17$ entonces $k = 9$: $9^2 + 2 = 83$.

Suma: $256 + 83 = 339$.

**Respuesta: 339 (C).**
@fast
Pares: potencias de 2 desde 4, así que el lugar $2k$ vale $2^{k+1}$: el lugar 14 es $2^8=256$. Impares: $k^2+2$ con $k=\frac{17+1}{2}=9$: 83. Total 339.

@ejercicio
id: rm-sucesiones-r04
tema: rm-sucesiones
nivel: 6
@q
Considera el alfabeto de 27 letras (A, B, C, D, E, F, G, H, I, J, K, L, M, N, Ñ, O, P, Q, R, S, T, U, V, W, X, Y, Z) y la sucesión alfanumérica:

@fig {"t":"seq","items":["B1","C4","E9","H16","L25","?"]}

¿Qué término ocupa el lugar 12?
@opts
A) M144
B) N121
C) Ñ144
D) K144
E) N144
@ans E
@idea
Se combinan **Sucesiones literales y alfanuméricas** y **Sucesión cuadrática**: la parte numérica es la de los cuadrados, y la parte literal avanza con saltos de 1, 2, 3, 4, … lugares del alfabeto, que se recorre en círculo cada 27 letras.
@pista
Convierte las letras a posiciones: B = 2, C = 3, E = 5, H = 8, L = 12.
@trad
Posiciones de las letras: $2,\ 3,\ 5,\ 8,\ 12,\dots$ Los saltos son $+1,\ +2,\ +3,\ +4,\dots$ La posición de la letra del lugar $n$ es

$$p_n = 2 + \frac{n(n-1)}{2}$$

La parte numérica es $n^2$: $1,4,9,16,25,\dots$

Para $n = 12$: $p_{12} = 2 + 66 = 68$. Como el alfabeto tiene 27 letras, $68 = 2\cdot 27 + 14$, y la letra en la posición 14 es N. El número es $12^2 = 144$.

**Comprobación continuando la lista:** B1, C4, E9, H16, L25, P36, V49, C64, K81, S100, C121, N144.

**Respuesta: N144 (E).**
@fast
Sumar de 1 hasta 11 saltos da $1+2+\dots+11 = 66$; posición $2+66 = 68$, y $68-54 = 14$, que es N. El número es $12^2 = 144$.
