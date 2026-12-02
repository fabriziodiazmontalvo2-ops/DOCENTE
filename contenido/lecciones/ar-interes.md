@leccion ar-interes
titulo: Interés simple y compuesto
resumen: Aprenderás a calcular interés y monto con tasas anuales, mensuales y diarias, a pasar de una tasa a otra y a trabajar con capitalización. Es un tema comercial que la UNCP pregunta en casi todos los exámenes.
prerrequisitos: ar-porcentajes, nv-proporcion

@examen
En la UNCP el interés se repite con estos modelos:

- **Interés simple directo:** capital, tasa y tiempo dados; piden el interés o el monto.
- **Capital repartido en partes** con tasas distintas y renta total conocida: se plantea una ecuación.
- **Dos ofertas de bancos** con tasas y periodos distintos: hay que pasar todo a la misma unidad y comparar.
- **Hallar la tasa o el tiempo** a partir de dos montos en tiempos distintos.
- **Interés compuesto de dos o tres periodos**, con interés de cada año.
- **Tasa confundida:** el enunciado dice «mensual» y el alumno usa «anual». Lee siempre la **unidad** de la tasa.

La regla que no se negocia: ==la tasa y el tiempo deben estar en la misma unidad==.

@teoria Interés simple
Cuando prestas o depositas dinero, ganas un **interés**. En el interés **simple** la ganancia se calcula siempre sobre el capital inicial y no se acumula.

- **Capital** $C$: el dinero que se coloca.
- **Tasa** $r\,\%$: porcentaje que se gana por unidad de tiempo (año, mes…).
- **Tiempo** $t$: cuánto dura la colocación.
- **Interés** $I$: lo que se gana.
- **Monto** $M = C + I$: capital más interés.

$$I = \frac{C \cdot r \cdot t}{100} \qquad\qquad M = C + I$$

> **Ejemplo:** S/ 4 000 al 5 % anual durante 3 años: $I = \dfrac{4000 \cdot 5 \cdot 3}{100} = 600$. El monto es $4000 + 600 = 4600$.

Como el interés es proporcional al tiempo, se gana lo mismo cada año: $I$ crece en línea recta.

@teoria Tasa y tiempo: usar la misma unidad
La fórmula exige que $r$ y $t$ hablen de lo mismo. Si la tasa es **anual**, el tiempo va en **años**; si es **mensual**, en **meses**.

| Tasa dada | Tiempo en… | Fórmula |
|---|---|---|
| anual | años | $I = \dfrac{C\,r\,t}{100}$ |
| anual | meses | $I = \dfrac{C\,r\,t}{1200}$ |
| anual | días | $I = \dfrac{C\,r\,t}{36000}$ |
| mensual | meses | $I = \dfrac{C\,r\,t}{100}$ |

En el año comercial se usa 1 año = 12 meses = 360 días.

> **Ejemplo:** S/ 7 200 al 10 % anual durante 100 días: $I = \dfrac{7200 \cdot 10 \cdot 100}{36000} = 200$.

> **Ojo:** «2 años y 3 meses» son $2{,}25$ años o 27 meses. Convierte antes de operar.

@teoria Tasas equivalentes
En interés **simple**, dos tasas son equivalentes si producen el mismo interés en el mismo tiempo. Basta multiplicar o dividir por el número de periodos.

| Tasa | Equivale a |
|---|---|
| 2 % mensual | 6 % trimestral, 12 % semestral, 24 % anual |
| 18 % anual | 9 % semestral, 4,5 % trimestral, 1,5 % mensual |

> **Ejemplo:** $27\%$ anual es $27 \div 12 = 2{,}25\%$ mensual. Y $2\%$ mensual es $2 \times 12 = 24\%$ anual.

> **Truco:** 1 año = 12 meses, 4 trimestres, 2 semestres, 6 bimestres.

@teoria Monto, capital y tiempo desconocidos
Todas las preguntas salen de $I = \dfrac{C\,r\,t}{100}$ despejando lo que falta.

- **Capital:** $C = \dfrac{100\,I}{r\,t}$.
- **Tasa:** $r = \dfrac{100\,I}{C\,t}$.
- **Tiempo:** $t = \dfrac{100\,I}{C\,r}$.

Con dos montos en tiempos distintos, la **diferencia de montos** es el interés de la diferencia de tiempos.

> **Ejemplo:** el monto a 3 años es S/ 11 800 y a 5 años es S/ 13 000. En 2 años se ganaron $13000 - 11800 = 1200$, así que cada año se gana 600. El capital es $11800 - 3 \cdot 600 = 10000$ y la tasa es $\dfrac{600}{10000} = 6\,\%$ anual.

> **Truco:** si el interés es el $x\,\%$ del capital, entonces $r\,t = x$. Si en 4 años gana el 40 % del capital, la tasa es 10 % anual.

@teoria Interés compuesto
En el interés **compuesto**, cada cierto periodo el interés se **suma al capital** (se capitaliza) y el siguiente interés se calcula sobre ese nuevo capital. Se gana «interés sobre interés».

$$M = C\,(1 + i)^n$$

donde $i$ es la tasa **por periodo de capitalización** (en forma decimal) y $n$ es el número de periodos.

> **Ejemplo:** S/ 2 000 al 10 % anual capitalizable anualmente durante 2 años. $M = 2000 \cdot 1{,}1^2 = 2000 \cdot 1{,}21 = 2420$. El interés total es $2420 - 2000 = 420$.

Paso a paso: al final del año 1, $2000 \cdot 1{,}1 = 2200$ (interés 200). Al final del año 2, $2200 \cdot 1{,}1 = 2420$ (interés 220). El interés del segundo año es mayor porque se calcula sobre 2 200.

> **Recuerda:** el interés compuesto siempre es mayor que el simple desde el segundo periodo.

@teoria Capitalización: semestral, trimestral, mensual
Si la tasa es anual pero la capitalización es más frecuente, se divide la tasa y se multiplican los periodos.

| Capitalización | Periodos por año | $i$ por periodo (tasa anual $r$) |
|---|---|---|
| Semestral | 2 | $r \div 2$ |
| Trimestral | 4 | $r \div 4$ |
| Mensual | 12 | $r \div 12$ |

> **Ejemplo:** S/ 10 000 al 20 % anual capitalizable semestralmente durante 1 año. Cada semestre $i = 10\,\%$ y hay $n = 2$ periodos: $M = 10000 \cdot 1{,}1^2 = 12100$. Con interés simple habría sido 12 000.

@teoria Regla de descuento
Una **letra de cambio** es un documento que promete pagar una cantidad en una fecha futura. Si la cobras **antes** del vencimiento, el banco te paga menos: te **descuenta** parte del dinero.

- **Valor nominal** $V_n$: lo que dice la letra (lo que se pagaría el día del vencimiento).
- **Valor actual** $V_a$: lo que recibes hoy.
- **Descuento** $D$: lo que te quitan, $D = V_n - V_a$.
- $r\,\%$ es la tasa y $t$ el tiempo que falta para el vencimiento (misma unidad, como en el interés simple).

Hay dos formas de calcularlo:

| | Descuento comercial (externo) | Descuento racional (interno) |
|---|---|---|
| Se calcula sobre | el valor **nominal** | el valor **actual** |
| Fórmula | $D_c = \dfrac{V_n \cdot r \cdot t}{100}$ | $D_r = \dfrac{V_a \cdot r \cdot t}{100}$ |
| Valor actual | $V_a = V_n - D_c$ | $V_a = V_n - D_r = \dfrac{V_n}{1 + \frac{r\,t}{100}}$ |

> **Ejemplo:** letra de S/ 2 100 que vence en 6 meses, tasa 10 % anual ($r\,t = 10 \cdot 0{,}5 = 5$). Comercial: $D_c = 2100 \cdot \dfrac{5}{100} = 105$ y recibes $1995$. Racional: $D_r = \dfrac{2100 \cdot 5}{105} = 100$ y recibes $2000$.

El descuento comercial siempre es **mayor** que el racional, porque se calcula sobre una cantidad mayor ($V_n > V_a$). Entre ambos se cumple:

$$D_c = D_r\left(1 + \frac{r\,t}{100}\right) \qquad D_c - D_r = \frac{D_c \cdot D_r}{V_n} \qquad V_n = \frac{D_c \cdot D_r}{D_c - D_r}$$

> **Ejemplo:** con los datos anteriores, $D_c - D_r = 5$ y $\dfrac{105 \cdot 100}{2100} = 5$. Además $V_n = \dfrac{105 \cdot 100}{5} = 2100$.

> **Ojo:** si el enunciado dice «descuento» sin más, es el **comercial**. El racional se nombra: «descuento racional» o «interno».

@formulas
- $I = \dfrac{C\,r\,t}{100}$ (tasa y tiempo en la misma unidad); $\quad M = C + I$.
- Tasa anual, tiempo en meses: $I = \dfrac{C\,r\,t}{1200}$; en días: $I = \dfrac{C\,r\,t}{36000}$.
- Equivalencias: 1 año = 12 meses = 4 trimestres = 2 semestres = 360 días.
- $M = C(1 + i)^n$, con $i$ y $n$ referidos al periodo de capitalización.
- Interés compuesto $= M - C$.
- Dos montos en tiempos $t_1 < t_2$: interés anual $= \dfrac{M_2 - M_1}{t_2 - t_1}$.
- Descuento: $D_c = \dfrac{V_n\,r\,t}{100}$, $\;V_a = V_n - D$; $\;D_r = \dfrac{V_n\,r\,t}{100 + r\,t}$; $\;V_n = \dfrac{D_c\,D_r}{D_c - D_r}$.

@errores
- Usar una tasa **mensual** con el tiempo en años (o al revés).
- Confundir interés con monto: el monto incluye el capital.
- En días, olvidar que se divide entre 36 000 si la tasa es anual y el tiempo en días.
- En compuesto, no dividir la tasa anual cuando la capitalización es semestral o trimestral.
- Restar mal: el interés compuesto es $M - C$, no $M$.

@ejemplo De la teoría al ejercicio: tiempo mixto
@q
¿Qué interés produce un capital de S/ 6 000 colocado al 12 % anual durante 2 años y 3 meses?
@idea
Interés simple con tasa anual: tarjeta **Tasa y tiempo: usar la misma unidad**. El tiempo debe pasar a años: 2 años y 3 meses son $2{,}25$ años.
@trad
Tiempo: $2 + \dfrac{3}{12} = 2{,}25$ años.

$$I = \frac{6000 \cdot 12 \cdot 2{,}25}{100} = 60 \cdot 12 \cdot 2{,}25 = 1620$$

**Respuesta: S/ 1 620.**
@fast
Pasa todo a meses: 27 meses. Con tasa anual y tiempo en meses se divide entre 1 200: $\dfrac{6000 \cdot 12 \cdot 27}{1200} = 5 \cdot 12 \cdot 27 = 1620$.

@ejemplo De la teoría al ejercicio: tasa mal leída
@q
Un capital de S/ 3 000 se coloca al 2 % mensual durante 1 año. Una persona, por error, lo calculó como si fuera 2 % trimestral. ¿Cuál es la diferencia entre el interés correcto y el del cálculo erróneo?
@idea
La palabra «mensual» fija la unidad: tarjetas **Tasa y tiempo** y **Tasas equivalentes**. En un año hay 12 meses y 4 trimestres.
@trad
Interés correcto (mensual, 12 meses): $\dfrac{3000 \cdot 2 \cdot 12}{100} = 720$.

Interés erróneo (trimestral, 4 trimestres): $\dfrac{3000 \cdot 2 \cdot 4}{100} = 240$.

Diferencia: $720 - 240 = 480$.

**Respuesta: S/ 480.**
@fast
Ambas tasas son 2 %; solo cambia el número de periodos: 12 contra 4. La diferencia son 8 periodos de interés: $8 \cdot \dfrac{2 \cdot 3000}{100} = 8 \cdot 60 = 480$.

@ejemplo De la teoría al ejercicio: interés compuesto de cada año
@q
Se depositan S/ 5 000 al 20 % anual con capitalización anual. ¿Cuál es el interés ganado en el segundo año?
@idea
La palabra «capitalización» indica interés compuesto: tarjeta **Interés compuesto**. El interés del segundo año se calcula sobre el monto al final del primero.
@trad
Al terminar el año 1: $5000 \cdot 1{,}2 = 6000$ (interés 1 000).

El interés del año 2 se calcula sobre 6 000: $6000 \cdot 0{,}20 = 1200$.

**Respuesta: S/ 1 200.** (Con interés simple habría sido 1 000 cada año.)
@fast
El interés del año 2 es el interés del año 1 multiplicado por $1{,}2$: $1000 \cdot 1{,}2 = 1200$. En general, los intereses anuales forman una progresión con razón $1 + i$.

@ejercicio
id: ar-interes-e01
nivel: 1
diag: si
@q
¿Qué interés produce un capital de S/ 4 000 colocado al 5 % anual durante 3 años?
@opts
A) 200
B) 4 600
C) 2 000
D) 120
E) 600
@ans E
@idea
Interés simple con tasa anual y tiempo en años: se aplica directamente $I = \dfrac{C\,r\,t}{100}$ (tarjeta **Interés simple**).
@trad
$$I = \frac{4000 \cdot 5 \cdot 3}{100} = 600$$

**Respuesta: S/ 600 (E).** La alternativa 4 600 es el monto, no el interés.

@ejercicio
id: ar-interes-e02
nivel: 1
@q
Un comerciante de Huancayo deposita S/ 5 000 al 3 % mensual durante 10 meses. ¿Qué monto obtiene al final?
@opts
A) 1 500
B) 6 000
C) 6 500
D) 8 000
E) 5 300
@ans C
@idea
Tasa mensual y tiempo en meses: coinciden las unidades. El monto es capital más interés (tarjeta **Interés simple**).
@trad
Interés: $\dfrac{5000 \cdot 3 \cdot 10}{100} = 1500$.

Monto: $5000 + 1500 = 6500$.

**Respuesta: S/ 6 500 (C).** El 1 500 es solo el interés.

@ejercicio
id: ar-interes-e03
nivel: 2
diag: si
@q
Un capital de S/ 7 200 se coloca al 10 % anual durante 100 días. ¿Qué interés produce (año comercial de 360 días)?
@opts
A) 20
B) 72
C) 240
D) 2 000
E) 200
@ans E
@idea
La tasa es anual y el tiempo está en días: tarjeta **Tasa y tiempo: usar la misma unidad**. Se usa $\dfrac{C\,r\,t}{36000}$.
@trad
$$I = \frac{7200 \cdot 10 \cdot 100}{36000} = \frac{7\,200\,000}{36\,000} = 200$$

**Respuesta: S/ 200 (E).**
@fast
Simplifica: $\dfrac{7200}{36000} = \dfrac{1}{5}$. Entonces $I = \dfrac{1}{5} \cdot 10 \cdot 100 = 200$.

@ejercicio
id: ar-interes-e04
nivel: 2
@q
¿Qué capital, colocado al 4 % trimestral durante 1 año y 6 meses, produce un interés de S/ 1 200?
@opts
A) 3 000
B) 6 000
C) 7 500
D) 2 500
E) 5 000
@ans E
@idea
La tasa es **trimestral**: el tiempo debe expresarse en trimestres (tarjeta **Tasa y tiempo**). Luego se despeja el capital.
@trad
1 año y 6 meses son 18 meses, es decir 6 trimestres.

$$1200 = \frac{C \cdot 4 \cdot 6}{100} = 0{,}24\,C \;\Rightarrow\; C = \frac{1200}{0{,}24} = 5000$$

**Respuesta: S/ 5 000 (E).** Con 4 años en lugar de 6 trimestres saldría 7 500.
@fast
En 6 trimestres se gana $4 \times 6 = 24\,\%$ del capital. Si el 24 % es 1 200, el 1 % es 50 y el 100 % es 5 000.

@ejercicio
id: ar-interes-e05
nivel: 2
@q
Un padre reparte S/ 12 000 entre dos inversiones: una parte al 5 % anual y la otra al 8 % anual. Si la renta anual total es S/ 840, ¿cuánto colocó al 5 %?
@opts
A) 8 000
B) 6 000
C) 5 000
D) 4 000
E) 3 000
@ans D
@idea
Capital repartido con dos tasas: se plantea una ecuación con las rentas de cada parte (tarjeta **Monto, capital y tiempo desconocidos**).
@trad
Sea $x$ lo colocado al 5 %. Lo demás, $12000 - x$, está al 8 %.

$$0{,}05x + 0{,}08(12000 - x) = 840$$

$$0{,}05x + 960 - 0{,}08x = 840 \;\Rightarrow\; 120 = 0{,}03x \;\Rightarrow\; x = 4000$$

Comprobación: $200 + 640 = 840$.

**Respuesta: S/ 4 000 (D).** El 8 000 es lo colocado al 8 %.
@fast
Si todo estuviera al 8 %, la renta sería 960; faltan $960 - 840 = 120$. Cada sol pasado al 5 % pierde 3 centavos: $\dfrac{120}{0{,}03} = 4000$ soles están al 5 %.

@ejercicio
id: ar-interes-e06
nivel: 2
@q
Con interés simple, un capital se convierte en S/ 11 800 en 3 años y en S/ 13 000 en 5 años. ¿A qué tasa de interés anual estuvo colocado?
@opts
A) 5 %
B) 8 %
C) 10 %
D) 12 %
E) 6 %
@ans E
@idea
Dos montos en tiempos distintos: la diferencia es el interés de la diferencia de tiempos (tarjeta **Monto, capital y tiempo desconocidos**).
@trad
En $5 - 3 = 2$ años el monto aumenta $13000 - 11800 = 1200$. Interés anual: $600$.

Capital: $11800 - 3 \cdot 600 = 10000$.

Tasa: $\dfrac{600}{10000} = 6\,\%$ anual.

**Respuesta: 6 % (E).**
@fast
El capital es el monto de 3 años menos 3 años de interés: $11800 - 3(600) = 10000$. Como 600 es la centésima parte de 60 000, la tasa es $\dfrac{600}{10\,000} = 6\,\%$.

@ejercicio
id: ar-interes-e07
nivel: 3
@q
Se depositan S/ 8 000 al 20 % anual capitalizable semestralmente durante 1 año y 6 meses. ¿Qué interés se genera en total?
@opts
A) 2 400
B) 2 517
C) 2 648
D) 2 800
E) 3 000
@ans C
@idea
Capitalización semestral: tarjeta **Capitalización: semestral, trimestral, mensual**. Se divide la tasa anual entre 2 y se cuentan semestres.
@trad
Tasa por semestre: $20\,\% \div 2 = 10\,\%$. Tiempo: 18 meses $= 3$ semestres.

$$M = 8000 \cdot 1{,}1^3 = 8000 \cdot 1{,}331 = 10648$$

Interés: $10648 - 8000 = 2648$.

**Respuesta: S/ 2 648 (C).** El 2 400 sale con interés simple.
@fast
Intereses por semestre: $800$; luego $880$ (sobre 8 800); luego $968$ (sobre 9 680). Suma: $800 + 880 + 968 = 2648$.

@ejercicio
id: ar-interes-e08
nivel: 3
@q
Para un capital de S/ 20 000 durante 1 año y 3 meses, el banco A ofrece 2 % mensual y el banco B ofrece 27 % anual, ambos con interés simple. ¿Cuál es la diferencia, en soles, entre los intereses que gana el capital en uno y otro banco?
@opts
A) 600
B) 1 000
C) 450
D) 750
E) 6 750
@ans D
@idea
Dos ofertas con tasas en unidades distintas: hay que llevar cada una a la unidad del tiempo (tarjeta **Tasa y tiempo** y **Tasas equivalentes**).
@trad
Tiempo: 15 meses $= 1{,}25$ años.

Banco A (2 % mensual, 15 meses): $\dfrac{20000 \cdot 2 \cdot 15}{100} = 6000$.

Banco B (27 % anual, 1,25 años): $\dfrac{20000 \cdot 27 \cdot 1{,}25}{100} = 6750$.

La diferencia es $6750 - 6000 = 750$ (gana más el banco B).

**Respuesta: 750 (D).** La alternativa 6 750 es el interés del banco B, no la diferencia.

@ejercicio
id: ar-interes-e09
nivel: 2
@q
Para una letra de cambio, el descuento comercial es S/ 420 y el descuento racional es S/ 400. ¿Cuál es el valor nominal de la letra?
@opts
A) 8 000
B) 8 820
C) 8 400
D) 16 800
E) 7 980
@ans C
@idea
Se aplica la tarjeta **Regla de descuento**. Los dos descuentos de la **misma** letra, con la misma tasa y el mismo tiempo, se relacionan con $V_n = \dfrac{D_c \cdot D_r}{D_c - D_r}$.
@pista
Primero halla la diferencia entre los dos descuentos.
@trad
Diferencia: $D_c - D_r = 420 - 400 = 20$.

$$V_n = \frac{D_c \cdot D_r}{D_c - D_r} = \frac{420 \cdot 400}{20} = 8400$$

Comprobación: $r\,t = \dfrac{100 \cdot 420}{8400} = 5$, y $D_r = \dfrac{8400 \cdot 5}{105} = 400$. Coincide.

**Respuesta: S/ 8 400 (C).**
@fast
La diferencia (20) es el interés del descuento racional: $20 = 400 \cdot \dfrac{r\,t}{100}$, luego $r\,t = 5$. Entonces $D_c = V_n \cdot 0{,}05 = 420$ y $V_n = 8400$.

@ejercicio
id: ar-interes-e10
nivel: 3
@q
Una letra de S/ 6 300 vence dentro de 2 meses. Se descuenta a una tasa de 30 % anual. ¿Cuántos soles más recibiría el dueño si el descuento fuera racional en lugar de comercial?
@opts
A) 30
B) 315
C) 300
D) 15
E) 45
@ans D
@idea
Tarjeta **Regla de descuento**. Recibir más equivale a un descuento menor: se compara $D_c$ con $D_r$ y la diferencia es lo que se gana con el racional. La tasa es anual y el tiempo está en meses.
@trad
Producto $r\,t$: $30\,\% \cdot \dfrac{2}{12} \text{ año} = 5$.

Comercial: $D_c = 6300 \cdot \dfrac{5}{100} = 315$. Recibiría $5985$.

Racional: $D_r = \dfrac{6300 \cdot 5}{100 + 5} = 300$. Recibiría $6000$.

Diferencia: $6000 - 5985 = 15$.

**Respuesta: S/ 15 (D).** El 315 es el descuento comercial y el 300 el racional.
@fast
$D_c - D_r = \dfrac{D_c \cdot D_r}{V_n} = D_r \cdot \dfrac{r\,t}{100} = 300 \cdot 0{,}05 = 15$. Basta el descuento racional y el factor $\dfrac{r\,t}{100}$.
