@ejercicio
id: es-dispersion-r01
tema: es-dispersion
nivel: 3
@q
En una muestra de 6 datos se sabe que $\sum x_i = 60$ y $\sum x_i^2 = 700$. Calcula la varianza de la muestra.
@opts
A) $\dfrac{50}{3}$
B) 100
C) 20
D) $\dfrac{350}{3}$
E) $\sqrt{20}$
@ans C
@idea
Tarjeta «Varianza y desviación estándar (datos no agrupados)»: no te dan los datos, solo $\sum x_i$ y $\sum x_i^2$, que son justo lo que pide la fórmula abreviada. La palabra «muestra» (tarjeta «¿Dividir entre n o entre n − 1?») fija el divisor $n-1$.
@pista
La suma de cuadrados de las desviaciones es $\sum x_i^2 - n\bar{x}^2$.
@trad
Media: $\bar{x} = \dfrac{60}{6} = 10$.

Suma de cuadrados de las desviaciones: $\sum x_i^2 - n\bar{x}^2 = 700 - 6(100) = 100$.

Como es una muestra se divide entre $n - 1 = 5$:

$$s^2 = \frac{100}{5} = 20$$

**Respuesta: 20 (C).** El $\dfrac{50}{3}$ es la varianza poblacional ($\dfrac{100}{6}$), el 100 es la suma sin dividir y $\dfrac{350}{3}$ es $\dfrac{700}{6}$ (olvida restar $\bar{x}^2$).
@fast
Con $\bar{x} = 10$: $\dfrac{700}{6} - 100 = \dfrac{50}{3}$ es la poblacional; la muestral es esa multiplicada por $\dfrac{n}{n-1} = \dfrac{6}{5}$: $\dfrac{50}{3} \cdot \dfrac{6}{5} = 20$.

@ejercicio
id: es-dispersion-r02
tema: es-dispersion
nivel: 5
@q
En la tabla, el número de datos del intervalo central, $a$, es desconocido. Si la media de los datos es 17, calcula la varianza poblacional.

| Intervalo | $f_i$ |
|---|---|
| $[0;\ 10\rangle$ | 5 |
| $[10;\ 20\rangle$ | $a$ |
| $[20;\ 30\rangle$ | 10 |
@opts
A) 58,33
B) 345
C) 7,48
D) 14
E) 56
@ans E
@idea
Dos tarjetas en cadena. Con «Media con tabla de frecuencias» (de la lección de Estadística) se usa el dato $\bar{x} = 17$ para despejar $a$; luego, con «Dispersión con datos agrupados», se aplica $\sigma^2 = \dfrac{\sum f_i x_i^2}{n} - \bar{x}^2$ con las marcas 5, 15 y 25.
@pista
Plantea $\dfrac{5(5) + 15a + 25(10)}{5 + a + 10} = 17$ y despeja $a$.
@trad
Marcas de clase: 5, 15 y 25.

Media: $\dfrac{25 + 15a + 250}{15 + a} = 17 \Rightarrow 275 + 15a = 255 + 17a \Rightarrow a = 10$.

Entonces $n = 25$ y las frecuencias son 5, 10 y 10.

Promedio de cuadrados: $\dfrac{5(25) + 10(225) + 10(625)}{25} = \dfrac{125 + 2250 + 6250}{25} = \dfrac{8625}{25} = 345$.

$$\sigma^2 = 345 - 17^2 = 345 - 289 = 56$$

**Respuesta: 56 (E).** El 58,33 es la varianza muestral $\left(\dfrac{1400}{24}\right)$, el 345 es el promedio de cuadrados sin restar $\bar{x}^2$ y 7,48 es la desviación estándar.
@fast
Con saltos de 10 desde la marca 15: $d = -1, 0, 1$ con frecuencias 5, 10, 10. Media de saltos: $\dfrac{-5 + 10}{25} = 0{,}2$ (coherente con $15 + 10(0{,}2) = 17$). Media de cuadrados: $\dfrac{5 + 10}{25} = 0{,}6$. Varianza en saltos: $0{,}6 - 0{,}04 = 0{,}56$. Se multiplica por $10^2$: $56$.

@ejercicio
id: es-dispersion-r03
tema: es-dispersion
nivel: 6
@q
La sección A tiene 20 estudiantes con nota media 12 y varianza 9. La sección B tiene 30 estudiantes con nota media 17 y varianza 16. Si se juntan las dos secciones, ¿cuál es la varianza de las 50 notas? (Las varianzas dadas son poblacionales.)
@opts
A) 12,5
B) 13,2
C) 6
D) 19,2
E) 25
@ans D
@idea
Tarjeta «Varianza y desviación estándar (datos no agrupados)»: de $\sigma^2 = \dfrac{\sum x^2}{N} - \bar{x}^2$ se despeja $\sum x^2 = N(\sigma^2 + \bar{x}^2)$ de cada sección. Con eso se arma la suma total y la media global. El promedio simple de varianzas es el error típico: ignora que las medias de las secciones son distintas.
@pista
Halla primero la media de las 50 notas. Luego calcula $\sum x^2$ de cada sección.
@trad
Media global: $\dfrac{20(12) + 30(17)}{50} = \dfrac{240 + 510}{50} = 15$.

Suma de cuadrados de A: $20(9 + 12^2) = 20(153) = 3060$.

Suma de cuadrados de B: $30(16 + 17^2) = 30(305) = 9150$.

Varianza total: $\dfrac{3060 + 9150}{50} - 15^2 = \dfrac{12210}{50} - 225 = 244{,}2 - 225 = 19{,}2$.

**Respuesta: 19,2 (D).** El 12,5 es el promedio simple de 9 y 16; el 13,2 es el promedio ponderado $\dfrac{20(9) + 30(16)}{50}$, que solo mide la dispersión **dentro** de cada sección y no la que hay **entre** sus medias.
@fast
Varianza total = (dispersión dentro de las secciones) + (dispersión de las medias). Dentro: $\dfrac{20(9) + 30(16)}{50} = 13{,}2$. Entre medias (12 y 17 respecto de 15): $\dfrac{20(3^2) + 30(2^2)}{50} = \dfrac{180 + 120}{50} = 6$. Suma: $13{,}2 + 6 = 19{,}2$.

@ejercicio
id: es-dispersion-r04
tema: es-dispersion
nivel: 6
@q
Siete depósitos mensuales, en soles, están en progresión aritmética de razón 3 y suman S/ 140. Halla el coeficiente de variación de los depósitos (considera los 7 depósitos como toda la población).
@opts
A) 15 %
B) 30 %
C) 32,4 %
D) 20 %
E) 45 %
@ans B
@idea
Tarjeta «Coeficiente de variación y propiedades» más una idea de progresiones: en una progresión aritmética de 7 términos, el término central es la media, y los demás son la media $\pm\, 3k$. Eso da todas las desviaciones sin conocer los datos. Se usa $\sigma$ porque son «toda la población».
@pista
La media de 7 datos en progresión aritmética es el cuarto término, $\dfrac{140}{7}$.
@trad
Media: $\bar{x} = \dfrac{140}{7} = 20$. Es el término central, así que los datos son $20 - 9,\ 20 - 6,\ 20 - 3,\ 20,\ 20 + 3,\ 20 + 6,\ 20 + 9$.

Desviaciones: $-9, -6, -3, 0, 3, 6, 9$. Cuadrados: $81 + 36 + 9 + 0 + 9 + 36 + 81 = 252$.

$\sigma^2 = \dfrac{252}{7} = 36$, entonces $\sigma = 6$.

$$CV = \frac{6}{20} \cdot 100\,\% = 30\,\%$$

**Respuesta: 30 % (B).** El 32,4 % sale de dividir la suma de cuadrados entre $n - 1 = 6$.
@fast
Las desviaciones son $3 \cdot (-3, -2, -1, 0, 1, 2, 3)$. Los cuadrados de $-3, \dots, 3$ suman $2(9 + 4 + 1) = 28$, y $28 \cdot 3^2 = 252$. Entonces $\sigma^2 = \dfrac{252}{7} = 36$ y $\sigma = 6$; $\dfrac{6}{20}$ es 30 %.
