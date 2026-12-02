@ejercicio
id: ar-magnitudes-r01
tema: ar-magnitudes
nivel: 3
@q
Se reparten S/ 2 400 entre tres hermanos en forma directamente proporcional a $\dfrac{3}{4}$, $\dfrac{1}{2}$ y $\dfrac{5}{6}$. ¿Cuántos soles más recibe el que más obtiene que el que menos obtiene?
@opts
A) S/ 288
B) S/ 384
C) S/ 420
D) S/ 480
E) S/ 576
@ans B
@idea
Se aplica **Reparto proporcional**: antes de repartir se convierten los índices fraccionarios a enteros multiplicando por el MCM de los denominadores.
@pista
Multiplica los tres índices por 12.
@trad
Con denominador 12: $\dfrac{3}{4} = \dfrac{9}{12}$, $\dfrac{1}{2} = \dfrac{6}{12}$, $\dfrac{5}{6} = \dfrac{10}{12}$. Los índices son $9$, $6$ y $10$.

Suma de índices: $25$. Cada parte vale $\dfrac{2\,400}{25} = 96$ soles.

Reciben $9 \cdot 96 = 864$, $6 \cdot 96 = 576$ y $10 \cdot 96 = 960$ soles.

Diferencia entre el mayor y el menor: $960 - 576 = 384$.

**Respuesta: S/ 384 (B).**
@fast
Solo importa la diferencia de índices, $10 - 6 = 4$, y el valor de cada parte, 96: $4 \cdot 96 = 384$.

@ejercicio
id: ar-magnitudes-r02
tema: ar-magnitudes
nivel: 5
@q
En una empresa de transportes, el socio A aporta S/ 4 000 durante todo el año. El socio B aporta S/ 5 000 durante los primeros 4 meses y luego S/ 8 000 durante los otros 8 meses. El socio C ingresa más tarde y aporta S/ 6 000 durante 9 meses. Si la ganancia anual fue S/ 6 200, ¿cuánto le corresponde a B?
@opts
A) S/ 1 800
B) S/ 2 400
C) S/ 2 600
D) S/ 2 700
E) S/ 2 800
@ans E
@idea
Se aplica **Regla de compañía**: la ganancia se reparte en forma DP al producto capital $\times$ tiempo. Cuando un capital cambia, se suman los productos de cada tramo.
@pista
Calcula el «capital-mes» de cada socio y simplifica la razón.
@trad
A: $4\,000 \cdot 12 = 48\,000$.

B: $5\,000 \cdot 4 + 8\,000 \cdot 8 = 20\,000 + 64\,000 = 84\,000$.

C: $6\,000 \cdot 9 = 54\,000$.

Razón: $48 : 84 : 54 = 8 : 14 : 9$, con suma $31$.

Cada parte: $\dfrac{6\,200}{31} = 200$. B recibe $14 \cdot 200 = 2\,800$.

Comprobación: A $1\,600$, B $2\,800$, C $1\,800$ suman $6\,200$ ✓.

**Respuesta: S/ 2 800 (E).**
@fast
Simplifica por 6 000 los capital-mes: $8 : 14 : 9$. La ganancia total son $31$ partes de S/ 200, y B tiene 14.

@ejercicio
id: ar-magnitudes-r03
tema: ar-magnitudes
nivel: 6
@q
Un engranaje A de 60 dientes engrana con otro B de 45 dientes. En el mismo eje de B está fijo un engranaje C de 30 dientes, que engrana con un engranaje D de 20 dientes. Cuando A da 150 vueltas, ¿cuántas vueltas da D?
@opts
A) 200
B) 225
C) 250
D) 300
E) 450
@ans D
@idea
Se aplica **Magnitudes directa e inversamente proporcionales**: en dos engranajes que se tocan, el número de vueltas es IP al número de dientes (más dientes, menos vueltas). Los engranajes del mismo eje dan las mismas vueltas.
@pista
Sigue la cadena A $\to$ B, luego B y C dan lo mismo, luego C $\to$ D.
@trad
A y B se tocan: $60 \cdot v_A = 45 \cdot v_B$, así que $v_B = \dfrac{60}{45}\, v_A = \dfrac{4}{3}\, v_A = 200$ vueltas.

C está en el eje de B: $v_C = v_B = 200$.

C y D se tocan: $30 \cdot v_C = 20 \cdot v_D$, así que $v_D = \dfrac{30}{20}\cdot 200 = 300$.

**Respuesta: 300 vueltas (D).**
@fast
Multiplica los factores de la cadena (dientes de quien impulsa sobre dientes de quien recibe): $150 \cdot \dfrac{60}{45} \cdot \dfrac{30}{20} = 150 \cdot \dfrac{4}{3} \cdot \dfrac{3}{2} = 150 \cdot 2 = 300$.

@ejercicio
id: ar-magnitudes-r04
tema: ar-magnitudes
nivel: 6
@q
Se reparten S/ 13 500 entre tres vendedores A, B y C en forma directamente proporcional a sus ventas e inversamente proporcional a sus faltas al trabajo. Las ventas cumplen $\dfrac{A}{B} = \dfrac{4}{5}$ y $\dfrac{B}{C} = \dfrac{6}{7}$, y las faltas fueron 2, 3 y 7 respectivamente. ¿Cuánto recibe C?
@opts
A) S/ 1 500
B) S/ 2 000
C) S/ 2 500
D) S/ 3 000
E) S/ 3 500
@ans C
@idea
Se combinan **Proporcionalidad compuesta** y **Reparto proporcional**: primero se unen las dos razones en una sola serie (razones encadenadas) y luego se multiplican las ventas por los inversos de las faltas.
@pista
Para encadenar $\dfrac{A}{B}$ y $\dfrac{B}{C}$ iguala el valor de B en ambas razones.
@trad
$A : B = 4 : 5 = 24 : 30$ y $B : C = 6 : 7 = 30 : 35$. Entonces $A : B : C = 24 : 30 : 35$.

IP a 2, 3 y 7 es DP a $\dfrac{1}{2}, \dfrac{1}{3}, \dfrac{1}{7}$. Índices compuestos:

$$\frac{24}{2} : \frac{30}{3} : \frac{35}{7} = 12 : 10 : 5$$

Suma $= 27$. Cada parte: $\dfrac{13\,500}{27} = 500$.

C recibe $5 \cdot 500 = 2\,500$ (A recibe 6 000 y B 5 000; suman 13 500 ✓).

**Respuesta: S/ 2 500 (C).**
@fast
La IP a las faltas se aplica dividiendo cada índice: $24 \div 2$, $30 \div 3$, $35 \div 7$. Salen números enteros 12, 10 y 5, señal de que el planteamiento es correcto.
