@leccion ar-mezcla
titulo: Mezclas y aleaciones
resumen: Aprenderás a hallar el precio medio de una mezcla, a usar la regla del aspa y a resolver mezclas alcohólicas y aleaciones (ley y quilates). Son problemas de contexto muy frecuentes en la UNCP.
prerrequisitos: nv-proporcion, ar-razones

@examen
Casi todos los exámenes de la UNCP traen una pregunta de mezclas. Los modelos son:

- **Precio medio** de dos o tres productos (refrescos, granos, vinos) y, a veces, precio de venta con ganancia.
- **Regla del aspa:** dado el precio de la mezcla, hallar en qué proporción se mezclan dos productos.
- **Mezclas alcohólicas:** grado de una mezcla, y cuánta **agua** hay que añadir para bajar el grado. Suelen venir con tanques o recipientes.
- **Agua y vino con extracciones:** se saca una parte, se reemplaza con agua y se repite.
- **Aleaciones:** ley, quilates y gramos de cobre u otro metal.

En todos hay una sola idea: ==la mezcla conserva las cantidades totales==. El dinero total, el alcohol total o el oro total antes de mezclar es igual al de después.

@teoria Precio medio
Cuando mezclas productos de distinto precio, el **precio medio** (o precio de la mezcla) es el costo total entre la cantidad total:

$$P_m = \frac{c_1 p_1 + c_2 p_2 + \dots + c_n p_n}{c_1 + c_2 + \dots + c_n}$$

donde $c_i$ es la cantidad (kg, litros) y $p_i$ su precio por unidad. Es un promedio ponderado.

> **Ejemplo:** 20 kg de arroz a S/ 6 y 30 kg a S/ 8. Costo total: $20 \cdot 6 + 30 \cdot 8 = 360$. Cantidad: 50 kg. $P_m = \dfrac{360}{50} = 7{,}2$ soles por kg.

El precio medio siempre queda **entre** el menor y el mayor precio, y más cerca del precio que tiene más cantidad.

> **Ojo:** si te piden el precio de **venta**, primero halla el costo medio y luego aplica la ganancia (por ejemplo, 25 % más).

@teoria Regla del aspa
Sirve para mezclas de **dos** productos cuando conoces el precio medio y quieres la proporción. Se escribe el precio menor y el mayor, el medio en el centro y se **restan en cruz**:

| | Precio | Diferencia con el medio | Cantidad (proporción) |
|---|---|---|---|
| Barato | $p_1$ | $p_2 - p_m$ | proporcional a $p_2 - p_m$ |
| Caro | $p_2$ | $p_m - p_1$ | proporcional a $p_m - p_1$ |

$$\frac{\text{cantidad del barato}}{\text{cantidad del caro}} = \frac{p_2 - p_m}{p_m - p_1}$$

> **Ejemplo:** arroz de S/ 5 y de S/ 9 para obtener S/ 6,5 el kilo. Barato : caro $= (9 - 6{,}5) : (6{,}5 - 5) = 2{,}5 : 1{,}5 = 5 : 3$. Por 5 kg del barato hay 3 kg del caro.

> **Truco:** el producto con precio **más lejano** al medio entra en **menor** cantidad. Por eso se resta en cruz.

@teoria Mezclas alcohólicas: el grado
El **grado** de una mezcla alcohólica es el porcentaje de alcohol puro que tiene. Un alcohol de 60° tiene 60 litros de alcohol puro por cada 100 litros.

- Alcohol puro: 100°. Agua: 0°.
- Alcohol puro en un volumen $V$ de grado $g$: $\dfrac{g}{100} \cdot V$.

Es un precio medio donde el «precio» es el grado:

$$g_{\text{mezcla}} = \frac{V_1 g_1 + V_2 g_2 + \dots}{V_1 + V_2 + \dots}$$

> **Ejemplo:** 30 L de alcohol de 80° con 20 L de agua. Alcohol puro: $30 \cdot 0{,}80 = 24$ L. Volumen total: 50 L. Grado: $\dfrac{24}{50} = 48\%$, es decir 48°.

@teoria Tanques y agua añadida
El modelo UNCP: varios tanques de grados distintos se vierten juntos y luego se pide cuánta **agua** agregar para llegar a otro grado.

**Idea clave:** al añadir agua, el alcohol puro **no cambia**; solo aumenta el volumen total.

1. Halla el alcohol puro total (suma de los $\dfrac{g}{100} V$).
2. El volumen final es: alcohol puro $\div$ grado final.
3. Agua añadida = volumen final $-$ volumen inicial.

> **Ejemplo:** 150 L de alcohol de 60° y 50 L de alcohol de 20° se mezclan. Alcohol puro: $90 + 10 = 100$ L; volumen $200$ L; grado $50°$. Para llevarlo a 40°: volumen final $= \dfrac{100}{0{,}40} = 250$ L. Agua añadida: $250 - 200 = 50$ L.

@teoria Extracciones y reemplazos (agua y vino)
Un recipiente de $V$ litros contiene vino puro. Se extrae una cantidad $e$ y se completa con agua. En la mezcla la proporción de vino baja:

$$\text{vino que queda} = V \cdot \left(1 - \frac{e}{V}\right) = V - e$$

Si se repite, **cada extracción** deja la fracción $\left(1 - \dfrac{e}{V}\right)$ del vino que había.

> **Ejemplo:** 80 L de vino puro. Se sacan 20 L y se reemplazan por agua: quedan $80 \cdot \dfrac{60}{80} = 60$ L de vino. Luego se sacan 40 L de la mezcla: se va la mitad, y quedan $60 \cdot \dfrac{40}{80} = 30$ L de vino.

> **Ojo:** lo que se extrae es **mezcla**, que ya lleva agua. No se saca vino puro la segunda vez.

@teoria Aleaciones: ley y quilates
Una **aleación** es la mezcla de un metal fino (oro, plata) con otro metal corriente (cobre). La **ley** es la parte de metal fino:

$$\text{ley} = \frac{\text{peso del metal fino}}{\text{peso total}}$$

- La ley va entre 0 y 1 (por ejemplo, $0{,}750$). Se puede dar como porcentaje o en milésimos.
- Para el oro se usa el **quilate**: oro puro es de **24 quilates**. Entonces $\text{ley} = \dfrac{\text{quilates}}{24}$.
- Peso del metal fino $= \text{ley} \cdot \text{peso total}$. Lo demás es **liga** (el metal corriente).

> **Ejemplo:** una medalla de 18 quilates pesa 60 g. Su ley es $\dfrac{18}{24} = 0{,}75$, hay $60 \cdot 0{,}75 = 45$ g de oro y $60 - 45 = 15$ g de cobre.

@teoria Fundir aleaciones y variar la ley
Al **fundir** varias aleaciones, el metal fino se suma y el peso se suma. La ley resultante es un promedio ponderado por el peso:

$$\text{ley}_{\text{final}} = \frac{p_1 l_1 + p_2 l_2 + \dots}{p_1 + p_2 + \dots}$$

> **Ejemplo:** 150 g de oro de 18 quilates y 50 g de oro de 12 quilates. Como los quilates son proporcionales a la ley, se promedia en quilates: $\dfrac{150 \cdot 18 + 50 \cdot 12}{200} = \dfrac{3300}{200} = 16{,}5$ quilates.

Si **añades cobre** (ley 0) a una aleación, el oro no cambia pero el peso sí: el peso nuevo es $\dfrac{\text{oro}}{\text{ley nueva}}$.

@formulas
- Precio medio: $P_m = \dfrac{\sum c_i p_i}{\sum c_i}$.
- Aspa: $\dfrac{\text{barato}}{\text{caro}} = \dfrac{p_{\text{caro}} - p_m}{p_m - p_{\text{barato}}}$.
- Grado: $g = \dfrac{\sum V_i g_i}{\sum V_i}$; alcohol puro $= \dfrac{g}{100} V$; el agua tiene grado 0.
- Al añadir agua: alcohol puro constante, $V_{\text{final}} = \dfrac{\text{alcohol puro}}{g_{\text{final}}}$.
- Extracción y reemplazo: cada vez queda $\left(1 - \dfrac{e}{V}\right)$ del vino.
- Ley $= \dfrac{\text{peso fino}}{\text{peso total}}$; $\quad \text{ley} = \dfrac{\text{quilates}}{24}$.
- Precio de venta con ganancia del $x\,\%$: $P_v = P_m \cdot \left(1 + \dfrac{x}{100}\right)$.

@errores
- Promediar los precios sin ponderar por las cantidades: $\dfrac{6 + 8}{2} = 7$ es incorrecto si hay distintas cantidades.
- En el aspa, dividir por la diferencia equivocada (se resta en **cruz**).
- Olvidar que el agua tiene grado 0 y que cuenta como volumen.
- En reemplazos, creer que se extrae vino puro en la segunda extracción.
- Confundir ley con quilates: el oro puro es 24 quilates, no 18.
- Dar el precio medio cuando piden el precio de venta (falta la ganancia).

@ejemplo De la teoría al ejercicio: precio medio de tres clases
@q
Un comerciante mezcla 40 kg de pallares de S/ 5 el kilo, 30 kg de S/ 7 el kilo y 30 kg de S/ 9 el kilo. ¿A cómo debe vender el kilo de la mezcla para ganar el 20 % del costo?
@idea
Tres productos con cantidades y precios: tarjeta **Precio medio**. Luego se aplica la ganancia al costo medio, como indica el recuadro «Ojo».
@trad
Costo total: $40 \cdot 5 + 30 \cdot 7 + 30 \cdot 9 = 200 + 210 + 270 = 680$.

Cantidad total: 100 kg. Costo medio: $\dfrac{680}{100} = 6{,}80$.

Precio de venta con 20 % de ganancia: $6{,}80 \cdot 1{,}20 = 8{,}16$.

**Respuesta: S/ 8,16 el kilo.**
@fast
Calcula el costo medio como suma de las diferencias respecto de un valor base conveniente (7): $40(-2) + 30(0) + 30(+2) = -20$ soles entre 100 kg, es decir $-0{,}20$. Costo medio $= 7 - 0{,}20 = 6{,}80$. Luego $6{,}80 \cdot 1{,}2 = 8{,}16$.

@ejemplo De la teoría al ejercicio: tanques con agua
@q
Un tanque tiene 200 L de alcohol de 90° y otro tiene 300 L de alcohol de 60°. Se vierten ambos en un recipiente grande y luego se añade agua hasta obtener alcohol de 50°. ¿Cuántos litros de agua se añadieron?
@idea
Mezcla alcohólica con agua añadida: tarjetas **Mezclas alcohólicas: el grado** y **Tanques y agua añadida**. El alcohol puro no cambia al añadir agua.
@trad
Alcohol puro: $200 \cdot 0{,}90 + 300 \cdot 0{,}60 = 180 + 180 = 360$ L. Volumen: 500 L. Grado inicial: $\dfrac{360}{500} = 72°$.

Con 50°, el volumen total debe ser $\dfrac{360}{0{,}50} = 720$ L.

Agua añadida: $720 - 500 = 220$ L.

**Respuesta: 220 L.**
@fast
Regla de pares: el volumen es inversamente proporcional al grado si el alcohol es constante: $500 \cdot 72 = V \cdot 50$, de donde $V = \dfrac{36\,000}{50} = 720$ L. Se añaden $720 - 500 = 220$ L.

@ejemplo De la teoría al ejercicio: aleación y cobre
@q
Una medalla de oro pesa 60 g y es de 18 quilates. ¿Cuántos gramos de cobre contiene?
@idea
Quilates y gramos: tarjeta **Aleaciones: ley y quilates**. La ley es $\dfrac{18}{24}$ y el cobre es lo que **no** es oro.
@trad
Ley: $\dfrac{18}{24} = 0{,}75$. Oro: $60 \cdot 0{,}75 = 45$ g.

Cobre: $60 - 45 = 15$ g.

**Respuesta: 15 g de cobre.**
@fast
Al oro puro le faltan $24 - 18 = 6$ quilates de liga. La fracción de cobre es $\dfrac{6}{24} = \dfrac{1}{4}$ y $\dfrac{1}{4}$ de 60 es 15 g.

@ejercicio
id: ar-mezcla-e01
nivel: 1
diag: si
@q
Se mezclan 20 kg de arroz de S/ 6 el kilo con 30 kg de arroz de S/ 8 el kilo. ¿Cuál es el precio de un kilo de la mezcla?
@opts
A) 7
B) 7,5
C) 7,2
D) 7,4
E) 14
@ans C
@idea
Precio medio ponderado por las cantidades (tarjeta **Precio medio**).
@trad
Costo total: $20 \cdot 6 + 30 \cdot 8 = 120 + 240 = 360$.

Cantidad total: 50 kg.

$$P_m = \frac{360}{50} = 7{,}2$$

**Respuesta: S/ 7,20 (C).** El 7 sería el promedio simple, sin tener en cuenta que hay más kilos del más caro.

@ejercicio
id: ar-mezcla-e02
nivel: 1
@q
En una tienda de Huancayo se mezcla arroz de S/ 5 el kilo con arroz de S/ 9 el kilo para obtener una mezcla de S/ 6,5 el kilo. Si se usan 40 kg del arroz de S/ 5, ¿cuántos kilos del arroz de S/ 9 se necesitan?
@opts
A) 16
B) 24
C) 30
D) 40
E) 64
@ans B
@idea
Se pide una proporción a partir del precio de la mezcla: regla del aspa (tarjeta **Regla del aspa**).
@trad
Barato : caro $= (9 - 6{,}5) : (6{,}5 - 5) = 2{,}5 : 1{,}5 = 5 : 3$.

Si los 40 kg del barato son 5 partes, cada parte es 8 kg. El caro tiene 3 partes: $3 \cdot 8 = 24$ kg.

Comprobación: $\dfrac{40 \cdot 5 + 24 \cdot 9}{64} = \dfrac{416}{64} = 6{,}5$.

**Respuesta: 24 kg (B).** El 64 es el total de la mezcla.

@ejercicio
id: ar-mezcla-e03
nivel: 2
diag: si
@q
Un recipiente contiene 30 L de alcohol de 80° y se le agregan 20 L de agua. ¿Qué grado tiene la mezcla resultante?
@opts
A) 24°
B) 40°
C) 56°
D) 48°
E) 60°
@ans D
@idea
El agua tiene grado 0. Se usa el grado como precio medio (tarjeta **Mezclas alcohólicas: el grado**).
@trad
Alcohol puro: $30 \cdot 0{,}80 = 24$ L.

Volumen total: $30 + 20 = 50$ L.

$$g = \frac{24}{50} = 0{,}48 \;\Rightarrow\; 48°$$

**Respuesta: 48° (D).** El 24 son los litros de alcohol puro, no el grado.
@fast
Grado inversamente proporcional al volumen cuando el alcohol es fijo: $80 \cdot \dfrac{30}{50} = 48$.

@ejercicio
id: ar-mezcla-e04
nivel: 2
@q
Un tanque tiene 200 L de alcohol de 90° y otro tiene 300 L de alcohol de 60°. Se mezclan y se añade agua hasta obtener alcohol de 60°. ¿Cuántos litros de agua se añadieron?
@opts
A) 60
B) 80
C) 120
D) 150
E) 100
@ans E
@idea
Mezcla de tanques con agua añadida (tarjeta **Tanques y agua añadida**): el alcohol puro del conjunto no cambia al añadir agua.
@trad
Alcohol puro: $200 \cdot 0{,}90 + 300 \cdot 0{,}60 = 180 + 180 = 360$ L.

Volumen sin agua: 500 L (grado 72°).

Para tener 60°, el volumen debe ser $\dfrac{360}{0{,}60} = 600$ L.

Agua añadida: $600 - 500 = 100$ L.

**Respuesta: 100 L (E).**
@fast
Alcohol constante: $500 \cdot 72 = V \cdot 60$, de donde $V = 600$ L y se añaden 100 L.

@ejercicio
id: ar-mezcla-e05
nivel: 2
@q
Se funden 150 g de oro de 18 quilates con 50 g de oro de 12 quilates. ¿De cuántos quilates es la aleación resultante?
@opts
A) 15
B) 16,5
C) 16
D) 17
E) 15,5
@ans B
@idea
Fundir aleaciones: la ley final es un promedio ponderado por el peso (tarjeta **Fundir aleaciones y variar la ley**). Los quilates son proporcionales a la ley.
@trad
Oro fino en quilates-gramos: $150 \cdot 18 + 50 \cdot 12 = 2700 + 600 = 3300$.

Peso total: 200 g.

$$\text{quilates} = \frac{3300}{200} = 16{,}5$$

**Respuesta: 16,5 quilates (B).** El 15 sería el promedio simple $\dfrac{18 + 12}{2}$, sin ponderar por el peso.
@fast
Hay 3 veces más oro de 18 que de 12. El promedio queda a $\dfrac{1}{4}$ de la distancia entre 18 y 12 hacia el 18: $18 - \dfrac{6}{4} = 16{,}5$.

@ejercicio
id: ar-mezcla-e06
nivel: 2
@q
Una pulsera de 90 g tiene ley 0,800. ¿Cuántos gramos de cobre debe añadirse para que la ley baje a 0,600?
@opts
A) 30
B) 24
C) 20
D) 36
E) 45
@ans A
@idea
Añadir cobre (ley 0): el oro no cambia, el peso total sí (tarjeta **Fundir aleaciones y variar la ley**).
@trad
Oro: $90 \cdot 0{,}800 = 72$ g.

Con ley 0,600 el peso total debe ser $\dfrac{72}{0{,}600} = 120$ g.

Cobre añadido: $120 - 90 = 30$ g.

**Respuesta: 30 g (A).** El 18 g de cobre que ya tenía no es lo que se pide.
@fast
El oro (72 g) es constante: peso inversamente proporcional a la ley. $90 \cdot 0{,}8 = P \cdot 0{,}6$, entonces $P = 120$ g.

@ejercicio
id: ar-mezcla-e07
nivel: 3
@q
Un recipiente de 80 L contiene vino puro. Se extraen 20 L y se reemplazan con agua; luego se extraen 40 L de la mezcla y se reemplazan nuevamente con agua. ¿Cuántos litros de vino quedan en el recipiente?
@opts
A) 20
B) 40
C) 35
D) 30
E) 45
@ans D
@idea
Extracciones y reemplazos: tarjeta **Extracciones y reemplazos (agua y vino)**. Cada extracción deja la fracción $1 - \dfrac{e}{V}$ del vino que había.
@trad
Primera extracción: queda $\dfrac{80 - 20}{80} = \dfrac{3}{4}$ del vino: $80 \cdot \dfrac{3}{4} = 60$ L.

Segunda extracción: se sacan 40 L de una mezcla de 80 L, es decir la mitad. Queda $\dfrac{1}{2}$ del vino: $60 \cdot \dfrac{1}{2} = 30$ L.

**Respuesta: 30 L (D).** Si se supone que la segunda vez se extrae vino puro, saldría 20 (la trampa).
@fast
Multiplica las fracciones que quedan: $80 \cdot \dfrac{3}{4} \cdot \dfrac{1}{2} = 30$.

@ejercicio
id: ar-mezcla-e08
nivel: 3
@q
Un comerciante mezcla 50 kg de pallares de S/ 4 el kilo, 30 kg de S/ 6 el kilo y 20 kg de S/ 8 el kilo. ¿A cómo debe vender el kilo de la mezcla para ganar el 25 % del costo?
@opts
A) 5,40
B) 6,48
C) 6,75
D) 7,20
E) 6,00
@ans C
@idea
Precio medio de tres clases y luego precio de venta con ganancia (tarjeta **Precio medio**, recuadro «Ojo»).
@trad
Costo total: $50 \cdot 4 + 30 \cdot 6 + 20 \cdot 8 = 200 + 180 + 160 = 540$.

Cantidad total: 100 kg. Costo medio: $5{,}40$ por kg.

Venta con 25 % de ganancia: $5{,}40 \cdot 1{,}25 = 6{,}75$.

**Respuesta: S/ 6,75 (C).** El 5,40 es el costo medio y el 6,48 sale de usar 20 % en vez de 25 %.
@fast
Toma como base S/ 6: diferencias $50(-2) + 30(0) + 20(+2) = -60$; entre 100 kg es $-0{,}60$. Costo medio $= 5{,}40$. Ganancia de 25 % es sumar un cuarto: $5{,}40 + 1{,}35 = 6{,}75$.
