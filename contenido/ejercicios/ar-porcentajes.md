@ejercicio
id: ar-porcentajes-r01
tema: ar-porcentajes
nivel: 3
@q
En una tienda de Huancayo, una laptop tiene un precio de lista de S/ 2 000. Se le aplica un descuento de 15 % y, sobre el precio ya rebajado, se agrega el IGV de 18 %. ¿Cuánto se paga finalmente?
@opts
A) S/ 1 970
B) S/ 2 006
C) S/ 2 020
D) S/ 2 040
E) S/ 2 100
@ans B
@idea
Se aplica **Aumentos y descuentos sucesivos**: cada porcentaje actúa sobre el resultado anterior, no sobre el precio de lista. El descuento de 15 % deja el 85 %; el IGV de 18 % lo lleva al 118 %.
@pista
No compenses $+18\,\%$ con $-15\,\%$: no se anulan.
@trad
Después del descuento: $2\,000 \cdot 0{,}85 = 1\,700$.

Con el IGV: $1\,700 \cdot 1{,}18 = 2\,006$.

**Respuesta: S/ 2 006 (B).** Las alternativas trampa salen de sumar o restar los porcentajes sobre el precio de lista.
@fast
Un solo factor: $0{,}85 \cdot 1{,}18 = 1{,}003$, es decir $+0{,}3\,\%$ sobre 2 000: $2\,000 + 6 = 2\,006$.

@ejercicio
id: ar-porcentajes-r02
tema: ar-porcentajes
nivel: 5
@q
La base de un triángulo aumenta en 25 % y su altura disminuye en $x\,\%$, de modo que el área disminuye en 10 %. Halla $x$.
@opts
A) 20
B) 25
C) 28
D) 30
E) 35
@ans C
@idea
Se aplica **Variación porcentual**: el área es base $\times$ altura $\div 2$, así que sus factores de cambio se multiplican: $1{,}25 \cdot f = 0{,}90$, donde $f$ es el factor de la altura.
@pista
Disminuir 10 % es multiplicar por $0{,}90$.
@trad
$1{,}25 \cdot f = 0{,}90 \Rightarrow f = \dfrac{0{,}90}{1{,}25} = 0{,}72$.

La altura queda en el $72\,\%$: disminuyó $100\,\% - 72\,\% = 28\,\%$.

Comprobación: $1{,}25 \cdot 0{,}72 = 0{,}90$ ✓.

**Respuesta: 28 (C).** La trampa 35 sale de restar $25 + 10$ sin multiplicar.
@fast
Toma base 4 y altura 100 (porque $4 \cdot 1{,}25 = 5$): área proporcional $4\cdot 100 = 400 \to 360$ (menos 10 %). La nueva altura es $\dfrac{360}{5} = 72$: bajó 28.

@ejercicio
id: ar-porcentajes-r03
tema: ar-porcentajes
nivel: 6
@q
Un comerciante vende un artículo ganando el 50 % del precio de venta. Si hubiera comprado el artículo 20 % más barato y lo vendiera al mismo precio, ¿qué porcentaje del nuevo costo ganaría?
@opts
A) 100 %
B) 120 %
C) 125 %
D) 150 %
E) 175 %
@ans D
@idea
Se aplica **Aplicaciones comerciales** con la clave de que la ganancia se mide sobre el **precio de venta** y no sobre el costo: $P_v = C + G$ con $G = 50\,\%\,P_v$. Luego la ganancia se vuelve a medir sobre el nuevo costo.
@pista
Toma $P_v = 100$ y halla el costo.
@trad
Con $P_v = 100$, la ganancia es 50 y el costo es $C = 100 - 50 = 50$.

Si lo hubiera comprado 20 % más barato: $C' = 50 \cdot 0{,}80 = 40$.

Con el mismo precio de venta 100, la ganancia sería $100 - 40 = 60$.

Porcentaje del nuevo costo: $\dfrac{60}{40} \cdot 100\,\% = 150\,\%$.

**Respuesta: 150 % (D).** La trampa 100 % es la ganancia sobre el costo original ($\dfrac{50}{50}$).
@fast
$P_v = 100$, $C = 50$, $C' = 40$. La razón $\dfrac{P_v}{C'} = \dfrac{100}{40} = 2{,}5$ significa que gana $2{,}5 - 1 = 1{,}5 = 150\,\%$ del costo.

@ejercicio
id: ar-porcentajes-r04
tema: ar-porcentajes
nivel: 6
@q
En un examen de 200 postulantes, el 70 % resolvió bien la pregunta 1, el 80 % la pregunta 2, el 90 % la pregunta 3 y el 85 % la pregunta 4. ¿Cuál es el mínimo número de postulantes que resolvió bien las cuatro preguntas?
@opts
A) 30
B) 40
C) 45
D) 48
E) 50
@ans E
@idea
Se combinan **El porcentaje como fracción** y el razonamiento de **Máximos y mínimos con interseccion** de conjuntos: se cuentan los que fallaron cada pregunta. Los que no resolvieron las cuatro son, como mucho, la suma de los que fallaron cada una.
@pista
Si los que fallan cada pregunta fueran grupos totalmente distintos, ¿cuánto sumarían?
@trad
Fallaron: $30\,\%$, $20\,\%$, $10\,\%$ y $15\,\%$ respectivamente.

Los postulantes que fallaron **al menos una** pregunta son, como máximo, $30 + 20 + 10 + 15 = 75\,\%$ (cuando no se repiten).

Entonces resolvieron las cuatro, como mínimo, $100\,\% - 75\,\% = 25\,\%$ de 200:

$$0{,}25 \cdot 200 = 50$$

El mínimo se alcanza cuando los que fallan cada pregunta son grupos distintos entre sí.

**Respuesta: 50 (E).**
@fast
Mínimo de la intersección $=$ suma de los porcentajes $- 3 \cdot 100\,\% = 70 + 80 + 90 + 85 - 300 = 25\,\%$. De 200: 50.
