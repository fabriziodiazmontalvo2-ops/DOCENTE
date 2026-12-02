@ejercicio
id: rm-recreativo-r01
tema: rm-recreativo
nivel: 3
@q
Una moneda de 2 cm de radio rueda sin resbalar alrededor de una moneda fija de 6 cm de radio, siempre tocándola por fuera, hasta volver a su punto de partida. ¿Cuántas vueltas completas da la moneda que rueda sobre sí misma?
@opts
A) 3
B) 4
C) 5
D) 6
E) 8
@ans B
@idea
Es la tarjeta **Monedas: mover, rodar y pesar**, caso «moneda que rueda»: el centro de la moneda móvil recorre una circunferencia de radio $R + r$, no de radio $R$. El dato que lo delata es «rueda sin resbalar por fuera».
@pista
¿Qué longitud recorre el centro de la moneda que rueda?
@trad
El centro de la moneda móvil queda siempre a $6 + 2 = 8$ cm del centro de la fija. Recorre una circunferencia de radio 8 cm:

$$L = 2\pi\cdot 8 = 16\pi \text{ cm}$$

Como no resbala, cada vuelta sobre sí misma hace avanzar al centro una longitud igual a la circunferencia de la moneda móvil: $2\pi\cdot 2 = 4\pi$ cm.

$$\text{vueltas} = \frac{16\pi}{4\pi} = 4$$

**Respuesta: 4 (B).**
@fast
$$\frac{R + r}{r} = \frac{6 + 2}{2} = 4$$

El error típico es dividir $R$ entre $r$ y responder 3.

@ejercicio
id: rm-recreativo-r02
tema: rm-recreativo
nivel: 5
@q
Una jarra de 8 litros está llena de jugo y hay otras dos jarras vacías, de 5 y de 3 litros, sin marcas. Se quiere repartir el jugo en partes iguales: 4 litros en la jarra de 8 y 4 litros en la de 5. Si solo se puede **trasvasar** de una jarra a otra (hasta llenar la que recibe o vaciar la que da; no se bota nada), ¿cuál es el mínimo número de trasvases?
@opts
A) 5
B) 6
C) 8
D) 9
E) 7
@ans E
@idea
Es la tarjeta **Trasvases: jarras y estados**, caso de tres jarras: ya no se llena ni se vacía, solo se trasvasa, y el estado es $(A, B, C)$ con $A + B + C = 8$ siempre. Hay que explorar los caminos posibles y quedarse con el más corto.
@pista
Empieza pasando el jugo de la jarra de 8 a la de 5 y luego a la de 3. Cuida que cada estado sume 8.
@trad
Estados $(8\text{ L},\, 5\text{ L},\, 3\text{ L})$. Cada fila es un trasvase:

| N.º | Trasvase | Jarra 8 | Jarra 5 | Jarra 3 |
|---|---|---|---|---|
| 0 | Inicio | 8 | 0 | 0 |
| 1 | De 8 a 5 (se llena) | 3 | 5 | 0 |
| 2 | De 5 a 3 (se llena) | 3 | 2 | 3 |
| 3 | De 3 a 8 | 6 | 2 | 0 |
| 4 | De 5 a 3 | 6 | 0 | 2 |
| 5 | De 8 a 5 (se llena) | 1 | 5 | 2 |
| 6 | De 5 a 3 (se llena) | 1 | 4 | 3 |
| 7 | De 3 a 8 | 4 | 4 | 0 |

Se llega a $(4, 4, 0)$ en 7 trasvases. Al revisar todos los estados posibles, con 6 trasvases o menos no se alcanza.

**Respuesta: 7 (E).**
@fast
Trabaja **hacia atrás** desde la meta $(4, 4, 0)$. La jarra de 3 quedó vacía, así que su último contenido pasó a la de 8: antes había $(1, 4, 3)$. Para tener 4 en la jarra de 5 y 3 en la de 3, antes había $(1, 5, 2)$ y se pasó de 5 a 3. Siguiendo así: $(6,0,2)$, $(6,2,0)$, $(3,2,3)$, $(3,5,0)$ y por fin $(8,0,0)$. Son 7 pasos.

@ejercicio
id: rm-recreativo-r03
tema: rm-recreativo
nivel: 6
@q
Una balsa del río Mantaro resiste como máximo 100 kg y no puede cruzar vacía. Deben pasar de una orilla a la otra dos niños de 30 kg cada uno, dos adultos de 60 kg cada uno y un abuelo de 90 kg. ¿Cuál es el mínimo número de viajes (de ida o de vuelta) para que los cinco queden en la otra orilla?
@opts
A) 5
B) 7
C) 8
D) 9
E) 11
@ans D
@idea
Es la tarjeta **Traslados: cruzar el río**, pero con **restricción de peso**, donde no hay fórmula. Se listan los grupos que caben en la balsa y se arma la secuencia que usa a los niños como «remeros» para devolver la balsa.
@pista
El abuelo de 90 kg solo puede viajar solo. Un adulto de 60 kg solo puede ir solo o con un niño. ¿Quiénes pueden devolver la balsa?
@trad
Grupos que caben (máximo 100 kg): el abuelo solo (90); un adulto solo (60); un niño solo (30); dos niños (60); un adulto con un niño (90). Dos adultos pesan 120 y el abuelo con cualquier otro pesa más de 100.

Secuencia (N = niño, A = adulto, G = abuelo; se muestra quiénes quedan en cada orilla **después** de cada viaje):

| Viaje | Quién cruza | Orilla izquierda | Orilla derecha |
|---|---|---|---|
| 1 | Ida: N1 y A1 | N2, A2, G | N1, A1 |
| 2 | Vuelta: A1 | N2, A1, A2, G | N1 |
| 3 | Ida: G | N2, A1, A2 | N1, G |
| 4 | Vuelta: N1 | N1, N2, A1, A2 | G |
| 5 | Ida: N1 y A2 | N2, A1 | G, N1, A2 |
| 6 | Vuelta: N1 | N1, N2, A1 | G, A2 |
| 7 | Ida: N2 y A1 | N1 | G, A2, N2, A1 |
| 8 | Vuelta: N2 | N1, N2 | G, A2, A1 |
| 9 | Ida: N1 y N2 | nadie | los cinco |

Son 5 idas y 4 vueltas: 9 viajes. Una búsqueda exhaustiva de todos los estados confirma que con menos de 9 viajes no se puede.

**Respuesta: 9 (D).**

@ejercicio
id: rm-recreativo-r04
tema: rm-recreativo
nivel: 6
@q
En un cuadrado mágico de $3\times 3$ (filas, columnas y diagonales suman lo mismo) se conocen cuatro casillas; tres de ellas dependen de un número $x$ y la cuarta es 13:

| $x - 3$ | $2x + 2$ |   |
|---|---|---|
|   |   |   |
| $x + 3$ |   | 13 |

¿Cuál es la constante mágica?
@opts
A) 15
B) 18
C) 21
D) 24
E) 27
@ans D
@idea
Es la tarjeta **Cuadrados mágicos**, propiedades del $3\times 3$: las parejas de casillas opuestas respecto al centro suman lo mismo ($2\cdot\text{centro}$) y el centro vale $\dfrac{M}{3}$. Así se plantea una ecuación en $x$, combinando con álgebra básica.
@pista
Las esquinas inferior izquierda y superior derecha son opuestas; las esquinas superior izquierda e inferior derecha también. ¿Qué suman ambas parejas?
@trad
Llamemos $c$ a la casilla de arriba a la derecha y $e$ al centro. Las dos diagonales pasan por el centro, así que

$$(x - 3) + 13 = 2e \qquad\text{y}\qquad c + (x + 3) = 2e$$

De ambas: $c = (x - 3) + 13 - (x + 3) = 7$.

La fila superior suma $M$: $(x - 3) + (2x + 2) + 7 = 3x + 6$.

Además $M = 3e$ y $2e = x + 10$, entonces $M = \dfrac{3(x+10)}{2}$.

Igualamos:

$$3x + 6 = \frac{3(x + 10)}{2} \;\Rightarrow\; 6x + 12 = 3x + 30 \;\Rightarrow\; x = 6$$

Entonces $M = 3\cdot 6 + 6 = 24$.

Comprobación: con $x = 6$ el cuadrado es

| 3 | 14 | 7 |
|---|---|---|
| 12 | 8 | 4 |
| 9 | 2 | 13 |

y todas las filas, columnas y diagonales suman 24.

**Respuesta: 24 (D).**
@fast
Esquinas opuestas suman lo mismo, así que $c = (x-3) + 13 - (x+3) = 7$ (la $x$ se cancela). La fila de arriba da $M = 3x + 6$ y el centro da $M = 3\cdot\dfrac{x+10}{2}$. Igualando, $x = 6$ y $M = 24$.
