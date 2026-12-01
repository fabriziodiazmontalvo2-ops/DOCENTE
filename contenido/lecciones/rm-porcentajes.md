@leccion rm-porcentajes
titulo: Porcentajes en razonamiento
resumen: Aprenderás a convertir porcentajes en factores, a combinar aumentos y descuentos sucesivos, a hallar variaciones de áreas y a resolver problemas de compra y venta suponiendo 100.
prerrequisitos: ar-porcentajes, nv-proporcion

@examen
La UNCP incluye casi siempre una pregunta de porcentajes en Razonamiento Matemático. Los modelos que más se repiten son:

- **Aumentos y descuentos sucesivos:** «sube 20 % y luego baja 25 %, ¿qué variación hay?», «dos descuentos del 20 % y el 30 %».
- **Variación del área** de un rectángulo o cuadrado cuando cambian los lados (en porcentaje).
- **Porcentaje de un porcentaje:** «el 30 % del 40 % de un número es 60».
- **Compra y venta:** precio fijado, descuento, ganancia o pérdida sobre el costo, resultado neto.
- **Cambio de un grupo:** «el porcentaje de varones aumenta al retirarse mujeres».

Casi nunca hace falta una fórmula larga: **convierte cada porcentaje en un factor** y multiplica, o **supón que el valor inicial es 100**.

@teoria El porcentaje y su equivalente
El $a\,\%$ de una cantidad $N$ es $\dfrac{a}{100}\cdot N$. Como «de» significa multiplicar, un porcentaje es una fracción de denominador 100.

| Porcentaje | Fracción | Porcentaje | Fracción |
|---|---|---|---|
| 50 % | $\dfrac{1}{2}$ | 10 % | $\dfrac{1}{10}$ |
| 25 % | $\dfrac{1}{4}$ | 12,5 % | $\dfrac{1}{8}$ |
| 20 % | $\dfrac{1}{5}$ | $33\tfrac{1}{3}\,\%$ | $\dfrac{1}{3}$ |
| 75 % | $\dfrac{3}{4}$ | 5 % | $\dfrac{1}{20}$ |

> **Ejemplo:** el 25 % de 280 es $\dfrac{1}{4}\times 280=70$. El 15 % de 200 es $\dfrac{15}{100}\cdot 200=30$.

Para saber **qué porcentaje es una cantidad de otra**, divide la parte entre el todo y multiplica por 100:

$$\%=\dfrac{\text{parte}}{\text{todo}}\times 100$$

> **Ejemplo:** 18 es el $\dfrac{18}{72}\times 100=25\,\%$ de 72.

> **Ojo:** el «todo» es la cantidad que aparece después de «de». En «¿qué porcentaje de 80 es 20?» el todo es 80, no 20.

@teoria Aumentos y descuentos: el factor
Un **aumento** del $a\,\%$ multiplica por $1+\dfrac{a}{100}$. Un **descuento** (o disminución) del $a\,\%$ multiplica por $1-\dfrac{a}{100}$.

| Operación | Factor |
|---|---|
| Aumento de 20 % | $1{,}20$ |
| Aumento de 5 % | $1{,}05$ |
| Descuento de 20 % | $0{,}80$ |
| Descuento de 35 % | $0{,}65$ |

> **Ejemplo:** un celular cuesta S/ 800 y tiene un descuento del 15 %. Precio final: $800\times 0{,}85=680$.

> **Recuerda:** el factor te da el resultado en **un solo paso**. No calcules el descuento y luego restes si puedes multiplicar por $0{,}85$ directamente.

@teoria Aumentos y descuentos sucesivos: único equivalente
Cuando se aplican varios cambios uno tras otro, **cada porcentaje es sobre el resultado anterior**. Se multiplican los factores y se compara con 1.

- Dos aumentos de $a\,\%$ y $b\,\%$: $\;A_u=a+b+\dfrac{ab}{100}$.
- Dos descuentos de $a\,\%$ y $b\,\%$: $\;D_u=a+b-\dfrac{ab}{100}$.
- Un aumento de $a\,\%$ y un descuento de $b\,\%$: variación $=a-b-\dfrac{ab}{100}$ (positiva es aumento, negativa es descuento).

> **Ejemplo:** dos descuentos sucesivos de 20 % y 30 %. Factor: $0{,}8\times 0{,}7=0{,}56$, que equivale a un descuento único de $100-56=44\,\%$. Con la fórmula: $20+30-\dfrac{20\cdot 30}{100}=44$. ✓.

> **Ojo:** dos descuentos de 20 % y 30 % **no** equivalen a un descuento de 50 %. El segundo se aplica a un precio ya rebajado.

> **Ejemplo:** sube 10 % y luego baja 10 %: $1{,}10\times 0{,}90=0{,}99$. Resulta una baja de $1\,\%$.

@teoria Porcentaje de un porcentaje
El «$a\,\%$ del $b\,\%$ de $N$» es el producto de los dos porcentajes.

$$a\,\%\ \text{del}\ b\,\%\ \text{de}\ N=\dfrac{a}{100}\cdot\dfrac{b}{100}\cdot N$$

> **Ejemplo:** el 40 % del 30 % de 500 es $0{,}4\times 0{,}3\times 500=60$.

Si el resultado es dato, se despeja $N$.

> **Ejemplo:** «el 40 % del 30 % de $N$ es 60». Entonces $0{,}12\,N=60$ y $N=500$. Hallar el 20 % de $N$: $0{,}2\times 500=100$.

> **Truco:** ordena los factores como fracciones sencillas: $40\,\%=\dfrac{2}{5}$ y $30\,\%=\dfrac{3}{10}$. El producto $\dfrac{6}{50}=\dfrac{3}{25}=12\,\%$.

@teoria Variación porcentual de áreas
El área de un rectángulo es **largo por ancho**. Si el largo se multiplica por $f_1$ y el ancho por $f_2$, el área se multiplica por $f_1\cdot f_2$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[5,3],"D":[0,3]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"fill":[["A","B","C","D"]],"len":[["A","B","largo ×1,2"],["B","C","ancho ×0,9"]],"w":300,"cap":"Largo +20 % y ancho −10 %: el área se multiplica por 1,2 × 0,9 = 1,08."}

> **Ejemplo:** largo $+20\,\%$ (factor 1,2) y ancho $-10\,\%$ (factor 0,9). Factor del área: $1{,}2\times 0{,}9=1{,}08$: el área **aumenta 8 %**.

En un **cuadrado** o cuando los dos lados cambian igual, el factor se eleva al cuadrado.

> **Ejemplo:** el lado de un cuadrado aumenta 30 %: área $\times 1{,}3^2=1{,}69$, aumenta $69\,\%$.

> **Ojo:** el área **no** aumenta $20+20=40\,\%$ cuando los dos lados aumentan 20 %: aumenta $1{,}2\times 1{,}2=1{,}44$, es decir 44 %.

@teoria Compra y venta
Se usan cuatro precios:

$$P_V=P_C+G\qquad\qquad G=\text{ganancia}\ (\text{si es negativa, es pérdida})$$

- $P_C$ = precio de **costo**. Las ganancias y pérdidas se calculan, salvo que digan lo contrario, **sobre el costo**.
- $P_F$ = precio **fijado** (de lista o de etiqueta).
- $P_V$ = precio de **venta** (el que realmente se cobra).
- Descuento sobre el precio fijado: $P_V=P_F\times\left(1-\dfrac{d}{100}\right)$.

> **Ejemplo:** un artículo cuesta S/ 144 y se quiere ganar 25 %: $P_V=144\times 1{,}25=180$. Si se fija con un 10 % de descuento posterior, el precio fijado debe ser $P_F=\dfrac{180}{0{,}9}=200$.

> **Ojo:** «ganar el 25 % del precio de venta» es distinto de «ganar el 25 % del costo». En el primer caso $G=0{,}25\,P_V$ y $P_C=0{,}75\,P_V$.

@teoria El truco de suponer 100
Cuando el problema da solo porcentajes y no dice cuánto vale la cantidad inicial, **supón que vale 100** (o 1 000, o el valor que facilite). Así cada porcentaje es un número entero.

> **Ejemplo:** el largo de un terreno aumenta 25 % y el ancho disminuye en un cierto porcentaje, quedando el área igual. Supón área inicial 100 (largo 10 y ancho 10): largo nuevo 12,5; para que el área siga siendo 100 el ancho debe ser $\dfrac{100}{12{,}5}=8$, es decir bajó $20\,\%$.

> **Truco:** supón 100 cuando el enunciado pide un **cambio porcentual**. No lo hagas cuando diga una cantidad concreta (S/ 800) ni si la pregunta es cuántas unidades hay.

@formulas
- $a\,\%$ de $N=\dfrac{a}{100}N$. Aumento $a\,\%$: factor $1+\dfrac{a}{100}$. Descuento $a\,\%$: factor $1-\dfrac{a}{100}$.
- Dos aumentos: $A_u=a+b+\dfrac{ab}{100}$. Dos descuentos: $D_u=a+b-\dfrac{ab}{100}$. Aumento $a$ y descuento $b$: $a-b-\dfrac{ab}{100}$.
- $a\,\%$ del $b\,\%$ de $N$ $=\dfrac{ab}{10\,000}N$.
- Área: factor $=f_{\text{largo}}\times f_{\text{ancho}}$; cuadrado: $f^2$.
- $P_V=P_C+G$; $\;P_V=P_F(1-d)$; ganancia sobre costo: $P_V=P_C(1+g)$.
- Supón 100 en los problemas de variación porcentual.

@errores
- Sumar los porcentajes sucesivos: «sube 20 % y baja 25 %, queda $-5\,\%$» (el correcto es $-10\,\%$).
- Aplicar el segundo porcentaje al valor **original** y no al resultado del primero.
- Calcular la variación del área con $a+b$ en lugar del producto de factores.
- Tomar como «todo» la cantidad equivocada: el porcentaje se saca respecto a lo que sigue a «de».
- Confundir ganancia sobre el costo con ganancia sobre la venta.
- Responder el porcentaje del **resultado final** cuando piden la **variación**: $0{,}9$ es 90 %, pero la variación es $-10\,\%$.

@ejemplo Descuentos sucesivos
@q
Una tienda de Huancayo anuncia dos descuentos sucesivos del 20 % y del 30 % sobre un televisor. ¿Cuál es el descuento único equivalente?
@idea
Se aplica **Aumentos y descuentos sucesivos: único equivalente**: «dos descuentos sucesivos» indica multiplicar los factores, porque el segundo se aplica al precio ya rebajado.
@trad
Después del primer descuento queda el 80 % del precio, y después del segundo el 70 % de eso:

$$0{,}80\times 0{,}70=0{,}56$$

El cliente paga el 56 % del precio original, así que el descuento único es $100\,\%-56\,\%=44\,\%$.

**Respuesta: 44 %.**
@fast
Descuento único $=a+b-\dfrac{ab}{100}=20+30-6=44\,\%$. Supón que el precio es 100: tras el 20 % queda 80, y el 30 % de 80 es 24; queda $80-24=56$.

@ejemplo Variación del área
@q
El largo de un rectángulo aumenta 25 %. ¿En qué porcentaje debe disminuir su ancho para que el área no cambie?
@idea
Se aplica **Variación porcentual de áreas**: el área se multiplica por el producto de los factores y debe seguir valiendo 1 (sin cambio).
@trad
El largo se multiplica por $1{,}25$ y el ancho por $f$. El área no varía si:

$$1{,}25\times f=1\ \Rightarrow\ f=\dfrac{1}{1{,}25}=0{,}8$$

El ancho queda en el 80 %, es decir disminuye 20 %.

Comprueba con valores: largo 10 y ancho 10 (área 100). Con largo 12,5 y ancho 8: $12{,}5\times 8=100$. ✓.

**Respuesta: 20 %.**
@fast
Supón largo 4 y ancho 5 (área 20). El largo sube 25 %: pasa a 5. Para mantener el área, el ancho debe ser 4: bajó de 5 a 4, que es una quinta parte, $20\,\%$. Fíjate: se pide el porcentaje de **disminución del ancho**, no el 25 %.

@ejemplo Compra y venta con precio fijado
@q
Un comerciante fija el precio de un artículo en S/ 200 y luego hace un descuento del 10 %. Con esa venta gana el 25 % del costo. ¿Cuánto le costó el artículo?
@idea
Se aplica **Compra y venta**: primero el precio de venta (después del descuento) y luego se despeja el costo sabiendo que la ganancia es sobre el costo.
@trad
Precio de venta: $200\times 0{,}90=180$.

Ganó el 25 % del costo: $P_V=P_C\times 1{,}25$, entonces $P_C=\dfrac{180}{1{,}25}=144$.

Comprueba: ganancia $=180-144=36$ y $\dfrac{36}{144}=25\,\%$. ✓.

**Respuesta: S/ 144.**
@fast
$25\,\%=\dfrac{1}{4}$, así que $P_V$ es $\dfrac{5}{4}$ del costo: costo $=180\times\dfrac{4}{5}=144$.

@ejercicio
id: rm-porcentajes-e01
nivel: 1
diag: si
@q
Si el 20 % de un número es 36, ¿cuál es ese número?
@opts
A) 72
B) 180
C) 144
D) 216
E) 7,2
@ans B
@idea
Tarjeta **El porcentaje y su equivalente**: $20\,\%=\dfrac{1}{5}$. Si la quinta parte es 36, el número es cinco veces 36.
@trad
$\dfrac{20}{100}N=36\Rightarrow\dfrac{N}{5}=36\Rightarrow N=180$.

Comprueba: el 20 % de 180 es 36. ✓.

**Respuesta: 180 (B).** El 7,2 resulta de calcular el 20 % de 36.
@fast
$20\,\%$ es la quinta parte: el número es $36\times 5=180$.

@ejercicio
id: rm-porcentajes-e02
nivel: 1
@q
En una tienda de Huancayo, un celular de S/ 800 tiene un descuento del 15 %. ¿Cuánto se paga por él?
@opts
A) 120
B) 640
C) 680
D) 785
E) 920
@ans C
@idea
Tarjeta **Aumentos y descuentos: el factor**: un descuento del 15 % multiplica por $0{,}85$.
@trad
Descuento: $15\,\%$ de 800 $=0{,}15\times 800=120$.

Se paga $800-120=680$. Con el factor: $800\times 0{,}85=680$.

**Respuesta: 680 (C).** El 120 es el descuento, no el precio final.
@fast
$10\,\%$ de 800 es 80 y $5\,\%$ es 40; el descuento es $80+40=120$ y se paga $800-120=680$.

@ejercicio
id: rm-porcentajes-e03
nivel: 2
@q
El precio de un artículo sube 20 % y luego se rebaja 25 %. ¿Cuál es la variación porcentual respecto al precio inicial?
@opts
A) disminuye 10 %
B) disminuye 5 %
C) aumenta 5 %
D) aumenta 10 %
E) no varía
@ans A
@idea
**Aumentos y descuentos sucesivos**: el 25 % se aplica sobre el precio ya aumentado, no sobre el inicial. Se multiplican los factores.
@trad
Factor: $1{,}20\times 0{,}75=0{,}90$. El precio final es el 90 % del inicial: **disminuye 10 %**.

Con la fórmula: $20-25-\dfrac{20\cdot 25}{100}=-5-5=-10\,\%$.

**Respuesta: disminuye 10 % (A).** Quien suma $20-25$ obtiene $-5\,\%$, error clásico.
@fast
Supón el precio inicial 100. Sube a 120; el 25 % de 120 es 30, y queda 90. Bajó 10 de 100: $-10\,\%$.

@ejercicio
id: rm-porcentajes-e04
nivel: 2
diag: si
@q
Un pantalón cuesta S/ 120. Se le aplican dos descuentos sucesivos, primero del 25 % y luego del 20 %. ¿Cuánto se paga finalmente?
@opts
A) 66
B) 78
C) 60
D) 84
E) 72
@ans E
@idea
**Descuentos sucesivos**: el segundo descuento se aplica sobre el precio ya rebajado; se multiplican los factores $0{,}75$ y $0{,}80$.
@trad
Después del primero: $120\times 0{,}75=90$.

Después del segundo: $90\times 0{,}80=72$.

**Respuesta: S/ 72 (E).** El 66 resulta de descontar $25+20=45\,\%$ en bloque: $120\times 0{,}55=66$.
@fast
$0{,}75\times 0{,}8=0{,}6$ y $120\times 0{,}6=72$.

@ejercicio
id: rm-porcentajes-e05
nivel: 2
@q
En un terreno rectangular de Chupaca, el largo aumenta 40 % y el ancho disminuye 10 %. ¿En qué porcentaje varía su área?
@opts
A) aumenta 4 %
B) aumenta 26 %
C) aumenta 30 %
D) aumenta 36 %
E) aumenta 50 %
@ans B
@idea
**Variación porcentual de áreas**: el área es largo por ancho, así que se multiplican los factores $1{,}4$ y $0{,}9$.
@trad
Factor del área: $1{,}4\times 0{,}9=1{,}26$.

El área queda en el 126 % del original: **aumenta 26 %**.

**Respuesta: 26 % (B).** El 30 % sale de restar $40-10$ y el 36 % de tomar el 90 % de 40.
@fast
Supón largo 10 y ancho 10 (área 100): largo 14 y ancho 9, área $14\times 9=126$.

@ejercicio
id: rm-porcentajes-e06
nivel: 2
@q
El 40 % del 30 % de un número es 60. ¿Cuál es el 20 % de ese número?
@opts
A) 50
B) 120
C) 150
D) 100
E) 500
@ans D
@idea
**Porcentaje de un porcentaje**: los porcentajes se multiplican. Se halla el número y luego se calcula lo que piden.
@pista
$40\,\%\times 30\,\%=12\,\%$.
@trad
$0{,}4\times 0{,}3\times N=60\Rightarrow 0{,}12\,N=60\Rightarrow N=500$.

El 20 % de 500 es $0{,}2\times 500=100$.

**Respuesta: 100 (D).** El 500 es el número, no su 20 %.
@fast
El 12 % de $N$ es 60, luego el 1 % es 5 y el 20 % es $20\times 5=100$. No hace falta hallar $N$.

@ejercicio
id: rm-porcentajes-e07
nivel: 3
@q
Un comerciante fija el precio de un artículo aumentando 60 % a su costo y luego lo vende haciendo un descuento del 25 % sobre el precio fijado. Si en la venta gana S/ 36, ¿cuál fue el precio fijado?
@opts
A) 180
B) 216
C) 288
D) 252
E) 300
@ans C
@idea
**Compra y venta** con porcentajes sucesivos: precio fijado $=1{,}6\,P_C$ y venta $=0{,}75$ del fijado. La ganancia es $P_V-P_C$.
@pista
Compara el precio de venta con el costo usando factores.
@trad
Venta $=0{,}75\times 1{,}6\,P_C=1{,}2\,P_C$, es decir se gana el 20 % del costo.

Si la ganancia es $0{,}2\,P_C=36$, entonces $P_C=180$.

Precio fijado: $1{,}6\times 180=288$. Comprueba: venta $=0{,}75\times 288=216$ y ganancia $216-180=36$. ✓.

**Respuesta: S/ 288 (C).** El 180 es el costo y el 216 el precio de venta.
@fast
Supón costo 100: fijado 160, venta 120, ganancia 20. Como la ganancia real es 36, la escala es $\dfrac{36}{20}=1{,}8$: el fijado es $160\times 1{,}8=288$.

@ejercicio
id: rm-porcentajes-e08
nivel: 3
@q
En una reunión de 200 personas, el 70 % son mujeres. ¿Cuántas mujeres deben retirarse para que las mujeres sean el 50 % de los presentes?
@opts
A) 80
B) 20
C) 40
D) 60
E) 70
@ans A
@idea
Es **porcentaje con cambio de grupo**: los varones no cambian, así que su cantidad sirve de referencia; al final representan el 50 %.
@pista
Los varones son 30 % de 200.
@trad
Mujeres: $0{,}7\times 200=140$. Varones: $200-140=60$ (no cambian).

Al final las mujeres son 50 %, así que los varones también son 50 %: los 60 varones son la mitad y el total es 120.

Mujeres al final: 60. Deben retirarse $140-60=80$.

**Respuesta: 80 (A).** El 40 resulta de restar $70\,\%-50\,\%=20\,\%$ y tomarlo sobre 200: ese 20 % se refiere al total, que también cambia.
@fast
Si quedan tantas mujeres como varones, quedan 60. Se retiran $140-60=80$.
