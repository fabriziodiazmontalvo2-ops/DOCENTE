@leccion es-probabilidad
titulo: Probabilidad
resumen: Aprenderás a calcular la probabilidad de un evento con dados, monedas y urnas, y a manejar uniones, eventos independientes, probabilidad condicional y tablas de doble entrada. Aparece en 7 de los 27 exámenes revisados de la UNCP.
prerrequisitos: nv-fracciones, nv-proporcion

@examen
En la UNCP hay una pregunta de probabilidad en un examen de cada cuatro. Los modelos que se repiten son:

- **Dados y monedas**: «dado mayor que 4 y sello», «ambos dados pares», «suma 7 al lanzar dos dados», «cuántos resultados tiene lanzar dos monedas».
- **Extracción de bolas de una urna**, con o sin devolución: «primera bola negra y segunda azul».
- **Uniones y complementos** con datos tipo Venn: probabilidad de aprobar ambos cursos o de **no** viajar a ninguno de dos destinos.
- **Probabilidad condicional con tablas de doble entrada o porcentajes**: «¿qué probabilidad hay de que, entre quienes no recibieron la laptop, el docente sea de ciencias?». Es el modelo más frecuente.

La clave es convertir la frase en: **casos favorables entre casos posibles**, o en un producto de probabilidades, según el enunciado.

@teoria Experimento aleatorio, espacio muestral y evento
Un **experimento aleatorio** es una acción cuyo resultado no se puede predecir con seguridad, aunque se conocen los resultados posibles (lanzar un dado, sacar una bola de una urna).

- **Espacio muestral** ($\Omega$): el conjunto de todos los resultados posibles. Su cantidad es $n(\Omega)$.
- **Evento**: un subconjunto del espacio muestral (los resultados que nos interesan).
- **Suceso elemental**: un resultado único.

> **Ejemplo:** al lanzar un dado, $\Omega = \{1, 2, 3, 4, 5, 6\}$ y $n(\Omega) = 6$. El evento $A$: «sale un número par» es $A = \{2, 4, 6\}$ con $n(A) = 3$.

Para contar el espacio muestral de varios experimentos seguidos, se **multiplican** las cantidades de resultados:

| Experimento | $n(\Omega)$ |
|---|---|
| 1 moneda | 2 |
| 2 monedas | $2 \cdot 2 = 4$ |
| 3 monedas | $2^3 = 8$ |
| 1 dado | 6 |
| 2 dados | $6 \cdot 6 = 36$ |
| 1 moneda y 1 dado | $2 \cdot 6 = 12$ |

@teoria Definición clásica de probabilidad
Si todos los resultados son **igualmente probables**, la probabilidad de un evento $A$ es:

$$P(A) = \frac{\text{casos favorables}}{\text{casos posibles}} = \frac{n(A)}{n(\Omega)}$$

Propiedades:
- $0 \le P(A) \le 1$. Se puede dar como fracción, decimal o porcentaje.
- $P(\text{evento imposible}) = 0$ y $P(\text{evento seguro}) = 1$.
- **Complemento:** la probabilidad de que $A$ **no** ocurra es $P(A') = 1 - P(A)$.

> **Ejemplo:** al lanzar un dado, $P(\text{sale 5}) = \dfrac{1}{6}$ y $P(\text{sale un número primo}) = \dfrac{3}{6} = \dfrac{1}{2}$ (porque son 2, 3 y 5). La probabilidad de que **no** salga 5 es $1 - \dfrac{1}{6} = \dfrac{5}{6}$.

> **Truco:** cuando el enunciado dice «**al menos uno**», casi siempre conviene el complemento: $P(\text{al menos uno}) = 1 - P(\text{ninguno})$.

@teoria Dos dados, monedas y urnas
**Dos dados.** Hay 36 resultados $(a, b)$. Cuántas veces sale cada suma:

| Suma | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Casos | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

> **Ejemplo:** $P(\text{suma} = 7) = \dfrac{6}{36} = \dfrac{1}{6}$. $P(\text{suma} \ge 10) = \dfrac{3 + 2 + 1}{36} = \dfrac{1}{6}$.

**Monedas.** Cada moneda tiene cara (C) y sello (S). Con dos monedas: CC, CS, SC, SS; la probabilidad de exactamente una cara es $\dfrac{2}{4} = \dfrac{1}{2}$.

**Urnas.** Si una urna tiene 4 bolas negras, 6 azules y 2 blancas (12 en total), la probabilidad de sacar una azul es $\dfrac{6}{12} = \dfrac{1}{2}$.

> **Ojo:** al lanzar dos dados, $(2, 5)$ y $(5, 2)$ son **dos resultados distintos**. Por eso suma 7 tiene 6 casos y no 3.

@teoria Unión de eventos
La probabilidad de que ocurra $A$ **o** $B$ (o ambos) es:

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

Se resta $P(A \cap B)$ porque los casos comunes se contaron dos veces.

- Si $A$ y $B$ **no pueden ocurrir juntos** (mutuamente excluyentes), $P(A \cap B) = 0$ y $P(A \cup B) = P(A) + P(B)$.
- Probabilidad de que **no** ocurra ninguno: $P(A' \cap B') = 1 - P(A \cup B)$.

> **Ejemplo:** el 55 % de un grupo visitó Cusco, el 40 % visitó Arequipa y el 25 % visitó ambos. Visitó al menos uno: $55 + 40 - 25 = 70\,\%$. No visitó ninguno: $100 - 70 = 30\,\%$.

Con un diagrama de Venn de dos conjuntos, se coloca primero la intersección y luego lo que falta de cada conjunto.

@fig {"t":"venn","sets":["Cusco","Arequipa"],"vals":{"C":"30","A":"15","CA":"25","out":"30"},"U":"100 %"}

@teoria Eventos independientes y dependientes
Dos eventos son **independientes** si que ocurra uno no cambia la probabilidad del otro (monedas, dados, extracción **con devolución**). Entonces se **multiplican**:

$$P(A \cap B) = P(A) \cdot P(B)$$

> **Ejemplo:** al lanzar un dado y una moneda, $P(\text{más de 4 y sello}) = \dfrac{2}{6} \cdot \dfrac{1}{2} = \dfrac{1}{6}$.

Si los eventos son **dependientes** (por ejemplo, extracción **sin devolución**), la segunda probabilidad se calcula con lo que quedó en la urna.

> **Ejemplo:** urna con 4 bolas negras y 6 azules. Sacas dos sin devolución. $P(\text{primera negra y segunda azul}) = \dfrac{4}{10} \cdot \dfrac{6}{9} = \dfrac{24}{90} = \dfrac{4}{15}$. El 9 es porque ya sacaste una bola y quedan 9.

> **Recuerda:** «**y**» (los dos ocurren) $\to$ se multiplica. «**o**» (ocurre uno u otro) $\to$ se suma (restando la intersección).

@teoria Probabilidad condicional y tablas de doble entrada
La probabilidad de $A$ **sabiendo que** ya ocurrió $B$ es:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{n(A \cap B)}{n(B)}$$

El denominador cambia: **solo se cuentan los casos de $B$**. Frases típicas: «sabiendo que», «entre los que», «si se elige a uno de los que…».

Una **tabla de doble entrada** cruza dos características y es la mejor forma de ordenar los datos:

| | Aprobó | Desaprobó | Total |
|---|---|---|---|
| Varones | 60 | 40 | 100 |
| Mujeres | 70 | 30 | 100 |
| Total | 130 | 70 | 200 |

> **Ejemplo:** si se elige un alumno que aprobó, la probabilidad de que sea mujer es $P(\text{mujer} \mid \text{aprobó}) = \dfrac{70}{130} = \dfrac{7}{13}$. El denominador es 130 (los que aprobaron), no 200.

**Con porcentajes**: se supone un total conveniente (100, 200, 1 000) y se llena la tabla; o se multiplican porcentajes en cadena ($45\,\% \text{ de } 60\,\% = 0{,}45 \cdot 0{,}6$).

> **Ojo:** $P(A \mid B)$ **no** es $P(B \mid A)$. «Entre las mujeres, ¿qué probabilidad de aprobar?» ($\dfrac{70}{100}$) no es lo mismo que «entre los aprobados, ¿qué probabilidad de ser mujer?» ($\dfrac{70}{130}$).

@teoria Esperanza matemática
La **esperanza** (o valor esperado) es el resultado **promedio** que obtendrías si repitieras el experimento muchísimas veces. Si una variable $X$ toma los valores $x_1, x_2, \dots, x_k$ con probabilidades $p_1, p_2, \dots, p_k$ (que suman 1):

$$E(X) = x_1 p_1 + x_2 p_2 + \dots + x_k p_k = \sum x_i\, p_i$$

> **Ejemplo:** al lanzar un dado, $E = 1\cdot\dfrac{1}{6} + 2\cdot\dfrac{1}{6} + \dots + 6\cdot\dfrac{1}{6} = \dfrac{21}{6} = 3{,}5$. Nunca sale 3,5, pero es el promedio a la larga.

**Juegos de azar.** Si $X$ es la **ganancia neta** (lo que recibes menos lo que pagas, con las pérdidas en negativo), $E(X)$ es lo que ganas en promedio por partida.

- $E > 0$: el juego te favorece.
- $E < 0$: el juego te perjudica.
- $E = 0$: el juego es **justo**.

> **Ejemplo:** pagas S/ 3 por lanzar una moneda; si sale cara recibes S/ 5, si sale sello nada. Ganancia neta: $+2$ con $\dfrac{1}{2}$ y $-3$ con $\dfrac{1}{2}$. $E = 2\cdot\dfrac{1}{2} - 3\cdot\dfrac{1}{2} = -0{,}5$. En promedio pierdes S/ 0,50 por partida.

> **Truco:** el **precio justo** de un juego es la esperanza del premio: $\text{precio justo} = \sum (\text{premio}) \cdot (\text{probabilidad})$.

> **Ojo:** distingue premio (lo que recibes) de ganancia neta (premio menos lo que pagaste). Si el enunciado habla de «ganancia», resta el costo.

@formulas
- $P(A) = \dfrac{n(A)}{n(\Omega)}$, con $0 \le P(A) \le 1$
- Complemento: $P(A') = 1 - P(A)$; «al menos uno» $= 1 - P(\text{ninguno})$
- $n(\Omega)$: 2 monedas $= 4$; 3 monedas $= 8$; 2 dados $= 36$
- Unión: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$
- Ninguno: $P(A' \cap B') = 1 - P(A \cup B)$
- Independientes: $P(A \cap B) = P(A) \cdot P(B)$
- Sin devolución: dependen; en la segunda extracción cambia el total
- Condicional: $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$
- Esperanza: $E(X) = \sum x_i\,p_i$; juego justo: $E(\text{ganancia neta}) = 0$

@errores
- Contar $(2, 5)$ y $(5, 2)$ como un solo resultado al lanzar dos dados.
- Sumar las probabilidades de la unión sin restar la intersección.
- En «sin devolución», usar el mismo total en la segunda extracción.
- En la probabilidad condicional, dividir entre el total general en lugar de entre el total del evento dado.
- Dar una probabilidad mayor que 1 (o un porcentaje mayor que 100 %): revisa si olvidaste el complemento.
- Confundir $P(A \mid B)$ con $P(B \mid A)$.
- Multiplicar cuando el enunciado dice «o», o sumar cuando dice «y».

@ejemplo De la teoría al ejercicio: dado y moneda
@q
Se lanza un dado y una moneda. ¿Cuál es la probabilidad de que salga un número mayor que 4 y sello?
@idea
Son dos experimentos **independientes** unidos por «y»: se multiplican las probabilidades (tarjeta **Eventos independientes y dependientes**). El dado se calcula con la definición clásica.
@trad
En el dado, mayor que 4 son los resultados 5 y 6: $P = \dfrac{2}{6} = \dfrac{1}{3}$.

En la moneda, sello: $P = \dfrac{1}{2}$.

Como son independientes: $\dfrac{1}{3} \cdot \dfrac{1}{2} = \dfrac{1}{6}$.

**Respuesta: $\dfrac{1}{6}$.**
@fast
Cuenta los casos conjuntos: el espacio muestral tiene $6 \cdot 2 = 12$ resultados y los favorables son $(5, S)$ y $(6, S)$. Entonces $\dfrac{2}{12} = \dfrac{1}{6}$.

@ejemplo Probabilidad condicional con porcentajes
@q
En un instituto de Huancayo, el 55 % de los alumnos son varones. Postula a Ingeniería el 40 % de los varones y el 60 % de las mujeres. Si se elige al azar un alumno que postula a Ingeniería, ¿cuál es la probabilidad de que sea mujer?
@idea
Es el modelo **probabilidad condicional** con porcentajes (tarjeta **Probabilidad condicional y tablas de doble entrada**). La frase «un alumno que postula a Ingeniería» fija el denominador: solo cuentan los que postulan.
@trad
Supón 100 alumnos. Varones: 55. Mujeres: 45.

Varones que postulan a Ingeniería: $0{,}40 \cdot 55 = 22$. Mujeres que postulan: $0{,}60 \cdot 45 = 27$.

| | Ingeniería | Otra | Total |
|---|---|---|---|
| Varones | 22 | 33 | 55 |
| Mujeres | 27 | 18 | 45 |
| Total | 49 | 51 | 100 |

Total que postula a Ingeniería: $22 + 27 = 49$.

$$P(\text{mujer} \mid \text{Ingeniería}) = \frac{27}{49}$$

**Respuesta: $\dfrac{27}{49}$.**
@fast
No hace falta la tabla completa: solo importan las dos casillas de Ingeniería. Mujeres: $0{,}45 \cdot 0{,}60 = 0{,}27$; varones: $0{,}55 \cdot 0{,}40 = 0{,}22$. La probabilidad es $\dfrac{0{,}27}{0{,}27 + 0{,}22} = \dfrac{27}{49}$.

@ejemplo Extracción con devolución
@q
Una urna tiene 3 bolas rojas y 2 blancas. Se extraen dos bolas, una tras otra, devolviendo la primera a la urna antes de sacar la segunda. ¿Cuál es la probabilidad de que ambas sean del mismo color?
@idea
Con devolución, las extracciones son **independientes** (tarjeta **Eventos independientes y dependientes**). «Del mismo color» es una unión de dos casos que no pueden darse a la vez: ambas rojas **o** ambas blancas.
@trad
Ambas rojas: $\dfrac{3}{5} \cdot \dfrac{3}{5} = \dfrac{9}{25}$.

Ambas blancas: $\dfrac{2}{5} \cdot \dfrac{2}{5} = \dfrac{4}{25}$.

Los casos se excluyen, así que se suman: $\dfrac{9}{25} + \dfrac{4}{25} = \dfrac{13}{25}$.

**Respuesta: $\dfrac{13}{25}$.**
@fast
Cuenta casos: el espacio muestral tiene $5 \cdot 5 = 25$ parejas. Favorables: $3 \cdot 3 = 9$ rojas más $2 \cdot 2 = 4$ blancas, total 13. La probabilidad es $\dfrac{13}{25}$.

@ejercicio
id: es-probabilidad-e01
nivel: 1
diag: si
@q
Se lanza un dado común. ¿Cuál es la probabilidad de que salga un número primo?
@opts
A) $\dfrac{1}{3}$
B) $\dfrac{2}{3}$
C) $\dfrac{1}{2}$
D) $\dfrac{1}{6}$
E) $\dfrac{5}{6}$
@ans C
@idea
Definición clásica: casos favorables entre casos posibles. Hay que identificar cuáles de los números 1 a 6 son primos (el 1 no lo es).
@pista
Los primos del 1 al 6 son 2, 3 y 5.
@trad
Casos posibles: 6. Casos favorables: 2, 3 y 5, o sea 3.

$$P = \frac{3}{6} = \frac{1}{2}$$

**Respuesta: $\dfrac{1}{2}$ (C).** Si contaras el 1 como primo saldría $\dfrac{4}{6} = \dfrac{2}{3}$ (B).

@ejercicio
id: es-probabilidad-e02
nivel: 1
@q
Una urna contiene 5 bolas rojas, 3 azules y 2 verdes. Se extrae una bola al azar. ¿Cuál es la probabilidad de que sea roja o verde?
@opts
A) $\dfrac{7}{10}$
B) $\dfrac{1}{2}$
C) $\dfrac{3}{10}$
D) $\dfrac{4}{5}$
E) $\dfrac{1}{5}$
@ans A
@idea
«Roja o verde» son dos casos que no ocurren a la vez: se suman los casos favorables. También se puede usar el complemento: no ser azul.
@trad
Total de bolas: $5 + 3 + 2 = 10$. Favorables: $5 + 2 = 7$.

$$P = \frac{7}{10}$$

**Respuesta: $\dfrac{7}{10}$ (A).**
@fast
Complemento: la bola **no** es azul. $P(\text{azul}) = \dfrac{3}{10}$ y $1 - \dfrac{3}{10} = \dfrac{7}{10}$.

@ejercicio
id: es-probabilidad-e03
nivel: 2
diag: si
@q
Se lanzan dos dados. ¿Cuál es la probabilidad de que la suma de los puntos sea 8?
@opts
A) $\dfrac{1}{6}$
B) $\dfrac{5}{36}$
C) $\dfrac{1}{9}$
D) $\dfrac{7}{36}$
E) $\dfrac{1}{12}$
@ans B
@idea
Con dos dados hay $6 \cdot 6 = 36$ resultados posibles. Se cuentan las parejas ordenadas $(a, b)$ cuya suma es 8.
@pista
$(2, 6)$ y $(6, 2)$ son dos resultados distintos.
@trad
Parejas con suma 8: $(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$. Son 5.

$$P = \frac{5}{36}$$

**Respuesta: $\dfrac{5}{36}$ (B).** El $\dfrac{1}{6}$ es la probabilidad de suma 7.
@fast
La suma 7 es la más probable con 6 casos. Cada paso que te alejas de 7 baja un caso: suma 8 tiene $6 - 1 = 5$ casos y suma 9 tiene 4.

@ejercicio
id: es-probabilidad-e04
nivel: 2
@q
Una urna tiene 4 bolas negras y 6 azules. Se extraen dos bolas sin devolución. ¿Cuál es la probabilidad de que la primera sea negra y la segunda azul?
@opts
A) $\dfrac{6}{25}$
B) $\dfrac{2}{5}$
C) $\dfrac{3}{10}$
D) $\dfrac{4}{15}$
E) $\dfrac{1}{3}$
@ans D
@idea
Extracción **sin devolución**: eventos dependientes. Se multiplica la probabilidad de que la primera sea negra por la de que la segunda sea azul calculada con las 9 bolas que quedan.
@trad
Primera negra: $\dfrac{4}{10}$.

Quedan 9 bolas y siguen las 6 azules: segunda azul, $\dfrac{6}{9}$.

$$P = \frac{4}{10} \cdot \frac{6}{9} = \frac{24}{90} = \frac{4}{15}$$

**Respuesta: $\dfrac{4}{15}$ (D).** El $\dfrac{6}{25}$ resulta si devuelves la bola (error de usar el mismo total).
@fast
Cuenta parejas ordenadas: casos posibles $10 \cdot 9 = 90$; favorables $4 \cdot 6 = 24$. Entonces $\dfrac{24}{90} = \dfrac{4}{15}$.

@ejercicio
id: es-probabilidad-e05
nivel: 2
@q
Se encuestó a un grupo de turistas: el 55 % visitó Cusco, el 40 % visitó Arequipa y el 25 % visitó ambas ciudades. Si se elige un turista al azar, ¿cuál es la probabilidad de que no haya visitado ninguna de las dos?
@opts
A) 70 %
B) 45 %
C) 20 %
D) 15 %
E) 30 %
@ans E
@idea
Tarjeta **Unión de eventos**: primero se halla el porcentaje que visitó **al menos una** ciudad con $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ y luego se pasa al complemento.
@trad
Al menos una ciudad: $55 + 40 - 25 = 70\,\%$.

Ninguna: $100 - 70 = 30\,\%$.

**Respuesta: 30 % (E).** El 70 % es quienes visitaron al menos una; el 95 % de sumar sin restar la intersección daría $100 - 95 = 5\,\%$, también incorrecto.
@fast
Dibuja el Venn: solo Cusco $= 55 - 25 = 30$, solo Arequipa $= 40 - 25 = 15$, ambas $= 25$. Dentro de los conjuntos hay $30 + 15 + 25 = 70$. Fuera quedan $30$.

@ejercicio
id: es-probabilidad-e06
nivel: 2
@q
Dos tiradores disparan al mismo blanco de forma independiente. El primero acierta con probabilidad 0,8 y el segundo con probabilidad 0,7. ¿Cuál es la probabilidad de que el blanco sea alcanzado por lo menos una vez?
@opts
A) 0,94
B) 0,56
C) 0,75
D) 0,90
E) 0,86
@ans A
@idea
Frase «por lo menos uno»: conviene el **complemento**, $1 - P(\text{ninguno})$. Como son independientes, la probabilidad de que fallen los dos es el producto de las probabilidades de fallar.
@trad
Fallar el primero: $1 - 0{,}8 = 0{,}2$. Fallar el segundo: $1 - 0{,}7 = 0{,}3$.

Fallan ambos: $0{,}2 \cdot 0{,}3 = 0{,}06$.

Por lo menos uno acierta: $1 - 0{,}06 = 0{,}94$.

**Respuesta: 0,94 (A).** El 0,56 es la probabilidad de que acierten **ambos**.
@fast
Por unión: $0{,}8 + 0{,}7 - 0{,}8 \cdot 0{,}7 = 1{,}5 - 0{,}56 = 0{,}94$. Da lo mismo.

@ejercicio
id: es-probabilidad-e07
nivel: 3
@q
Una urna contiene 5 bolas rojas, 4 blancas y 3 azules. Se extraen dos bolas sin devolución. ¿Cuál es la probabilidad de que ambas sean del mismo color?
@opts
A) $\dfrac{25}{72}$
B) $\dfrac{19}{66}$
C) $\dfrac{1}{3}$
D) $\dfrac{5}{12}$
E) $\dfrac{13}{66}$
@ans B
@idea
«Ambas del mismo color» es la **unión** de tres casos que no pueden darse a la vez (ambas rojas, ambas blancas o ambas azules). Sin devolución, en cada caso la segunda extracción tiene un total menor.
@trad
Total de bolas: 12. Parejas ordenadas posibles: $12 \cdot 11 = 132$.

Ambas rojas: $5 \cdot 4 = 20$. Ambas blancas: $4 \cdot 3 = 12$. Ambas azules: $3 \cdot 2 = 6$.

Favorables: $20 + 12 + 6 = 38$.

$$P = \frac{38}{132} = \frac{19}{66}$$

**Respuesta: $\dfrac{19}{66}$ (B).** El $\dfrac{25}{72}$ es el resultado si se devolviera la primera bola.
@fast
Con probabilidades: $\dfrac{5}{12} \cdot \dfrac{4}{11} + \dfrac{4}{12} \cdot \dfrac{3}{11} + \dfrac{3}{12} \cdot \dfrac{2}{11} = \dfrac{20 + 12 + 6}{132} = \dfrac{19}{66}$.

@ejercicio
id: es-probabilidad-e08
nivel: 3
@q
En una universidad hay 400 docentes. El 55 % son de ciencias y el 70 % de los docentes de ciencias recibió una laptop. En total, el 40 % de los docentes no recibió laptop. Si se elige al azar un docente que no recibió laptop, ¿cuál es la probabilidad de que sea de ciencias?
@opts
A) $\dfrac{3}{10}$
B) $\dfrac{33}{200}$
C) $\dfrac{11}{20}$
D) $\dfrac{2}{5}$
E) $\dfrac{33}{80}$
@ans E
@idea
Probabilidad condicional con **tabla de doble entrada**. La frase «un docente que no recibió laptop» fija el denominador: solo cuentan los que no la recibieron. Se completa la tabla con los datos.
@trad
Docentes de ciencias: $0{,}55 \cdot 400 = 220$. Letras: $400 - 220 = 180$.

Ciencias que recibieron laptop: $0{,}70 \cdot 220 = 154$; ciencias que no recibieron: $220 - 154 = 66$.

No recibieron laptop en total: $0{,}40 \cdot 400 = 160$. Entonces letras que no recibieron: $160 - 66 = 94$.

| | Recibió | No recibió | Total |
|---|---|---|---|
| Ciencias | 154 | 66 | 220 |
| Letras | 86 | 94 | 180 |
| Total | 240 | 160 | 400 |

$$P(\text{ciencias} \mid \text{no recibió}) = \frac{66}{160} = \frac{33}{80}$$

**Respuesta: $\dfrac{33}{80}$ (E).** El $\dfrac{3}{10}$ es la probabilidad de no recibir **dentro de ciencias** ($\dfrac{66}{220}$): confunde $P(A \mid B)$ con $P(B \mid A)$.
@fast
Solo necesitas la casilla «ciencias, no recibió» y el total de «no recibió». Ciencias que no recibieron: $0{,}55 \cdot 0{,}30 = 0{,}165$ del total. Los que no recibieron son $0{,}40$. Entonces $\dfrac{0{,}165}{0{,}40} = \dfrac{33}{80}$.

@ejercicio
id: es-probabilidad-e09
nivel: 2
@q
En una rifa pro fondos de un colegio de Huancayo se venden 1 000 boletos a S/ 5 cada uno. Hay un premio de S/ 1 500, dos premios de S/ 500 y cinco premios de S/ 100. Si compras un solo boleto, ¿cuál es tu ganancia esperada?
@opts
A) S/ 3
B) -S/ 5
C) -S/ 2
D) S/ 2
E) -S/ 3
@ans C
@idea
Tarjeta **Esperanza matemática**. «Ganancia esperada» pide la esperanza de la **ganancia neta**, es decir, el premio esperado menos el precio del boleto.
@pista
Calcula primero cuánto se paga en premios en total y reparte entre los 1 000 boletos.
@trad
Premio esperado por boleto: $1500\cdot\dfrac{1}{1000} + 500\cdot\dfrac{2}{1000} + 100\cdot\dfrac{5}{1000} = 1{,}5 + 1 + 0{,}5 = 3$.

Ganancia esperada: $3 - 5 = -2$.

**Respuesta: -S/ 2 (C).** El S/ 3 es el premio esperado, sin restar el precio del boleto.
@fast
Total repartido en premios: $1500 + 2(500) + 5(100) = 3000$. Entre 1 000 boletos tocan S/ 3 por boleto; como cuesta S/ 5, en promedio se pierden S/ 2.

@ejercicio
id: es-probabilidad-e10
nivel: 3
@q
En un juego se lanzan dos dados. Si la suma es 7, el jugador recibe S/ 18; si la suma es 2 o 12, recibe S/ 36; en cualquier otro caso no recibe nada. ¿Cuántos soles debe cobrar la casa por partida para que el juego sea justo?
@opts
A) 4
B) 6
C) 3
D) 7,5
E) 5
@ans E
@idea
Tarjeta **Esperanza matemática**: un juego es justo cuando lo que se paga por jugar es igual al premio esperado. Las probabilidades salen de contar casos en los 36 resultados de dos dados (tarjeta **Dos dados, monedas y urnas**).
@trad
Suma 7: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$, es decir 6 casos: $P = \dfrac{6}{36}$.

Suma 2 o 12: $(1,1)$ y $(6,6)$, es decir 2 casos: $P = \dfrac{2}{36}$.

Premio esperado: $18\cdot\dfrac{6}{36} + 36\cdot\dfrac{2}{36} = 3 + 2 = 5$.

El juego es justo si se cobra S/ 5.

**Respuesta: S/ 5 (E).**
@fast
Sobre 36 casos se pagan $18 \cdot 6 + 36 \cdot 2 = 108 + 72 = 180$ soles. Por partida: $\dfrac{180}{36} = 5$.
