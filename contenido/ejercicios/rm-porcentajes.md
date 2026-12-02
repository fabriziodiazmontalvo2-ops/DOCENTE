@ejercicio
id: rm-porcentajes-r01
tema: rm-porcentajes
nivel: 3
@q
Un comerciante de Huancayo vendió un artículo en S/ 480 ganando el 25 % del precio de venta. ¿Cuánto le costó el artículo?
@opts
A) S/ 384
B) S/ 600
C) S/ 360
D) S/ 400
E) S/ 240
@ans C
@idea
Se aplica **Compra y venta**: el «Ojo» de la tarjeta advierte que ganar el 25 % *del precio de venta* es distinto de ganar el 25 % del costo. Aquí $G = 0{,}25\,P_V$, y por tanto $P_C = P_V - G = 0{,}75\,P_V$.
@pista
La ganancia se calcula sobre S/ 480, no sobre el costo.
@trad
Ganancia: $G = 25\,\% \text{ de } 480 = 120$.

Costo: $P_C = P_V - G = 480 - 120 = 360$.

Comprobación: $360 + 120 = 480$, y $120$ es el $25\,\%$ de 480 (pero es el $33{,}3\,\%$ del costo).

**Respuesta: S/ 360 (C).**
@fast
Si la ganancia es $\frac14$ del precio de venta, el costo es los $\frac34$ de ese precio: $\frac34\cdot 480 = 360$. (La alternativa A, 384, sale de dividir entre 1,25, que sería ganar el 25 % del costo.)

@ejercicio
id: rm-porcentajes-r02
tema: rm-porcentajes
nivel: 5
@q
El largo de un rectángulo aumenta 25 % y su ancho aumenta 40 %. Luego, el nuevo largo disminuye en $x\,\%$ de modo que el área final resulta 5 % mayor que el área inicial. ¿Cuánto vale $x$?
@opts
A) 35
B) 40
C) 30
D) 45
E) 25
@ans B
@idea
Se aplica **Variación porcentual de áreas** con **El truco de suponer 100**: el área se multiplica por el producto de los factores de largo y ancho. Se plantea que el producto de los tres factores sea 1,05.
@pista
Los factores son $1{,}25$ (largo), $1{,}4$ (ancho) y $(1 - x/100)$ (largo otra vez).
@trad
Supón largo 100 y ancho 100: área inicial 10 000.

Después de los aumentos: largo 125 y ancho 140. Si el largo se reduce a $125(1 - r)$, con $r = \frac{x}{100}$, el área final es $125(1 - r)\cdot 140$.

Esta área debe ser 5 % mayor: $10\,500$. Entonces $17\,500\,(1 - r) = 10\,500$, de donde $1 - r = 0{,}6$ y $r = 0{,}4$.

Entonces $x = 40$.

Comprobación: $1{,}25\cdot 1{,}4\cdot 0{,}6 = 1{,}05$.

**Respuesta: 40 (B).**
@fast
Factor de los dos aumentos: $1{,}25\cdot 1{,}4 = 1{,}75$. Para llegar a $1{,}05$ falta multiplicar por $\dfrac{1{,}05}{1{,}75} = 0{,}6$: es una disminución del 40 %.

@ejercicio
id: rm-porcentajes-r03
tema: rm-porcentajes
nivel: 6
@q
Un comerciante vende dos artículos a S/ 1 000 cada uno. En el primero gana el 25 % del precio de costo y en el segundo pierde el 25 % del precio de venta. En total, ¿gana o pierde, y cuánto?
@opts
A) Pierde S/ 50
B) Gana S/ 50
C) No gana ni pierde
D) Pierde S/ 100
E) Gana S/ 100
@ans A
@idea
Se aplica **Compra y venta**: las dos operaciones usan bases distintas. En el primero la ganancia es sobre el **costo** ($P_V = 1{,}25\,P_C$) y en el segundo la pérdida es sobre la **venta** ($P_C = P_V + 0{,}25\,P_V = 1{,}25\,P_V$). Hay que hallar el costo de cada uno por separado.
@pista
La clave es saber sobre qué se calcula cada porcentaje.
@trad
**Primer artículo (gana 25 % del costo).** $P_V = 1{,}25\,P_C$, entonces $P_C = \dfrac{1\,000}{1{,}25} = 800$. Ganancia: $1\,000 - 800 = 200$.

**Segundo artículo (pierde 25 % del precio de venta).** La pérdida es $0{,}25\cdot 1\,000 = 250$. Entonces $P_C = P_V + 250 = 1\,250$.

**Resultado total.** Ganancia $200$ y pérdida $250$: $200 - 250 = -50$.

Comprobación por costos: ingresos $2\,000$; costos $800 + 1\,250 = 2\,050$; diferencia $-50$.

**Respuesta: Pierde S/ 50 (A).**
@fast
Ingresos totales: S/ 2 000. Costos: $\dfrac{1\,000}{1{,}25} = 800$ y $1\,000\cdot 1{,}25 = 1\,250$, que suman 2 050. Como se gastó más de lo que se cobró, pierde $2\,050 - 2\,000 = 50$.

@ejercicio
id: rm-porcentajes-r04
tema: rm-porcentajes
nivel: 6
@q
En un examen de 50 preguntas, cada respuesta correcta vale 4 puntos, cada incorrecta resta 1 punto y las que se dejan en blanco no puntúan. Una postulante respondió el 90 % de las preguntas y obtuvo el 60 % del puntaje máximo posible. ¿Cuántas preguntas respondió incorrectamente?
@opts
A) 5
B) 8
C) 10
D) 12
E) 33
@ans D
@idea
Se combinan **Porcentaje de un porcentaje** (con porcentajes de cantidades distintas) y la **falsa suposición** del tema de planteo: se traducen los porcentajes a cantidades (45 respondidas, 120 puntos) y se supone que todas las respondidas están bien.
@pista
Respondió 45 preguntas y el puntaje máximo es $50\cdot 4 = 200$.
@trad
Respondió el $90\,\%$ de 50: $45$ preguntas. Puntaje máximo: $50\cdot 4 = 200$; obtuvo el $60\,\%$: $120$ puntos.

Sean $c$ las correctas y $45 - c$ las incorrectas: $4c - (45 - c) = 120$, entonces $5c = 165$ y $c = 33$.

Incorrectas: $45 - 33 = 12$. (Quedaron en blanco 5.)

Comprobación: $33\cdot 4 = 132$ y $132 - 12 = 120$.

**Respuesta: 12 (D).**
@fast
Si las 45 respondidas fueran correctas, tendría $45\cdot 4 = 180$ puntos. Le faltan $180 - 120 = 60$. Cada incorrecta cuesta $4 + 1 = 5$ puntos respecto de una correcta, así que hay $60 \div 5 = 12$ incorrectas.
