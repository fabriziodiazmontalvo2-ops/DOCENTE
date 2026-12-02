@leccion es-dispersion
titulo: Medidas de dispersión y de posición
resumen: Aprenderás a medir cuánto se separan los datos de la media (rango, varianza, desviación estándar, coeficiente de variación) y a ubicar cuartiles, deciles y percentiles, con datos sueltos, con tablas y con la ojiva.
prerrequisitos: es-estadistica

@examen
Son los temas «siguientes» de Estadística en el temario oficial de la UNCP. Los modelos que debes reconocer:

- **«Calcula la varianza de los datos…»** (o la desviación estándar) de una lista corta. Ojo: el examen a veces divide entre $n$ y a veces entre $n-1$. El enunciado lo delata: «población», «todos», «censo» $\to n$; «muestra», «muestral» $\to n-1$.
- **Coeficiente de variación** para decidir qué grupo es más homogéneo o para comparar dos grupos con medias distintas.
- **Propiedades:** qué pasa con la varianza si a todos los datos se les suma o se les multiplica por un número.
- **Datos agrupados:** tabla con intervalos; hay que usar marcas de clase.
- **Cuartiles, deciles y percentiles:** «halla el $Q_3$», «¿qué percentil es…?», a veces leyendo la **ojiva**.

Son cuentas ordenadas: quien escribe una tabla y no se salta pasos gana estos puntos.

@teoria Qué mide la dispersión: el rango
La media resume los datos en un número, pero no dice si están **juntos** o **dispersos**. Estos dos grupos de 5 notas tienen la misma media (10):

- Grupo A: 10, 10, 10, 10, 10.
- Grupo B: 2, 6, 10, 14, 18.

@fig {"t":"bar","cats":["B1","B2","B3","B4","B5"],"vals":[2,6,10,14,18],"ylabel":"Notas del grupo B (media 10)"}

Las **medidas de dispersión** dicen cuánto se separan los datos de su centro. La más simple es el **rango** (o recorrido):

$$R = x_{\max} - x_{\min}$$

> **Ejemplo:** grupo A: $R = 10 - 10 = 0$ (todos iguales). Grupo B: $R = 18 - 2 = 16$ (muy dispersos).

> **Ojo:** el rango usa solo dos datos (el mayor y el menor), así que un dato extremo lo cambia mucho. Por eso se usan también la varianza y la desviación estándar.

@teoria Varianza y desviación estándar (datos no agrupados)
Se mide cuánto se aleja **cada dato** de la media, $x_i - \bar{x}$. Esas diferencias suman 0 (se compensan), así que se **elevan al cuadrado** antes de promediar.

**Varianza poblacional** (cuando los datos son toda la población, $N$ datos):

$$\sigma^2 = \frac{\sum (x_i - \bar{x})^2}{N}$$

**Varianza muestral** (cuando los datos son una muestra, $n$ datos):

$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}$$

La **desviación estándar** es la raíz de la varianza: $\sigma = \sqrt{\sigma^2}$, $\; s = \sqrt{s^2}$. Tiene las mismas unidades que los datos (la varianza tiene unidades al cuadrado).

> **Ejemplo:** datos 2, 4, 4, 4, 5, 5, 7, 9. Media: $\dfrac{40}{8} = 5$. Desviaciones: $-3, -1, -1, -1, 0, 0, 2, 4$. Cuadrados: $9, 1, 1, 1, 0, 0, 4, 16$, suma $32$. Poblacional: $\sigma^2 = \dfrac{32}{8} = 4$ y $\sigma = 2$. Muestral: $s^2 = \dfrac{32}{7} \approx 4{,}57$.

**Fórmula abreviada** (útil cuando la media no es entera):

$$\sigma^2 = \frac{\sum x_i^2}{N} - \bar{x}^2 \qquad\text{(media de los cuadrados menos cuadrado de la media)}$$

> **Ejemplo:** con los mismos datos, $\sum x_i^2 = 4 + 16 + 16 + 16 + 25 + 25 + 49 + 81 = 232$. Entonces $\sigma^2 = \dfrac{232}{8} - 5^2 = 29 - 25 = 4$. Coincide.

@teoria ¿Dividir entre n o entre n − 1?
Los dos cálculos son correctos; cambia el **divisor**. La relación entre ambos es $\sum(x_i-\bar{x})^2 = N\sigma^2 = (n-1)s^2$.

| Pista en el enunciado | Divisor | Símbolo |
|---|---|---|
| «población», «todos los…», «los $N$ trabajadores de la empresa», «censo», $\sigma$ | $N$ | $\sigma^2$ |
| «muestra», «se seleccionaron al azar…», «muestral», $s$ | $n-1$ | $s^2$ |
| No dice nada | mira las alternativas | — |

> **Ejemplo:** «las edades de los 4 hijos de una familia son 6, 8, 10 y 12». La suma de cuadrados es $9 + 1 + 1 + 9 = 20$. Si son **todos** los hijos: $\sigma^2 = \dfrac{20}{4} = 5$. Si son **una muestra** de los hijos de un barrio: $s^2 = \dfrac{20}{3} \approx 6{,}67$.

> **Truco:** si el enunciado no aclara, calcula $\dfrac{\text{suma}}{n}$ y $\dfrac{\text{suma}}{n-1}$. Casi siempre solo uno aparece entre las cinco alternativas. Si aparecen ambos, vuelve a leer: busca «muestra» o «población».

> **Ojo:** para $n$ grande ($n \ge 30$) la diferencia es pequeña, pero en el examen los $n$ son chicos y la diferencia importa.

@teoria Coeficiente de variación y propiedades
La desviación estándar depende de las unidades y del tamaño de los datos. Para **comparar grupos** (por ejemplo, estaturas en cm con pesos en kg) se usa el **coeficiente de variación**, que es un porcentaje:

$$CV = \frac{\sigma}{\bar{x}} \cdot 100\,\%$$

Cuanto menor es el $CV$, más **homogéneos** son los datos. (Con muestra se usa $s$ en lugar de $\sigma$.)

> **Ejemplo:** la sección A tiene media 16 y $\sigma = 2{,}4$: $CV = \dfrac{2{,}4}{16} = 15\,\%$. La sección B tiene media 12 y $\sigma = 2{,}4$: $CV = 20\,\%$. La desviación es igual, pero A es más homogénea.

**Propiedades.** Si cada dato $x_i$ se transforma en $y_i = a\,x_i + b$:

| Medida | Nuevo valor |
|---|---|
| Media | $a\,\bar{x} + b$ |
| Desviación estándar | $\lvert a \rvert\,\sigma$ |
| Varianza | $a^2\,\sigma^2$ |
| Rango | $\lvert a \rvert\,R$ |

> **Ejemplo:** si a todas las notas se les suma 2 puntos ($a=1$, $b=2$), la media sube 2 pero la varianza **no cambia**: sumar mueve todos los datos juntos. Si se duplican las notas ($a=2$), la varianza se multiplica por $2^2 = 4$.

> **Recuerda:** sumar una constante **no** cambia la dispersión. Multiplicar por $a$ multiplica la desviación por $\lvert a\rvert$ y la varianza por $a^2$.

@teoria Dispersión con datos agrupados
Con una tabla, cada dato se reemplaza por la **marca de clase** $x_i$ de su intervalo (o es el valor mismo si no hay intervalos), y cada marca se repite $f_i$ veces.

$$\sigma^2 = \frac{\sum f_i\,(x_i - \bar{x})^2}{n} = \frac{\sum f_i\,x_i^2}{n} - \bar{x}^2 \qquad s^2 = \frac{\sum f_i\,(x_i - \bar{x})^2}{n-1}$$

Con $\bar{x} = \dfrac{\sum f_i x_i}{n}$. El divisor sigue la misma regla de la tarjeta anterior.

> **Ejemplo:** [0; 4⟩ con 1 dato, [4; 8⟩ con 6 datos, [8; 12⟩ con 3 datos. Marcas 2, 6, 10 y $n = 10$. Media: $\dfrac{2 + 36 + 30}{10} = 6{,}8$. $\sum f x^2 = 4 + 216 + 300 = 520$. Entonces $\sigma^2 = \dfrac{520}{10} - 6{,}8^2 = 52 - 46{,}24 = 5{,}76$ y $\sigma = 2{,}4$.

> **Truco:** si los intervalos tienen el mismo ancho $w$, mide las marcas en «saltos» desde una marca central: $d_i = \dfrac{x_i - x_0}{w}$. Entonces $\sigma^2 = w^2 \cdot \left(\dfrac{\sum f_i d_i^2}{n} - \bar{d}^{\,2}\right)$. Los números se vuelven pequeños.

@teoria Cuartiles, deciles y percentiles (datos no agrupados)
Son valores que **dividen** los datos ordenados en partes iguales:

- **Cuartiles** $Q_1, Q_2, Q_3$: dividen en 4 partes. $Q_2$ es la mediana.
- **Deciles** $D_1, \dots, D_9$: dividen en 10 partes.
- **Percentiles** $P_1, \dots, P_{99}$: dividen en 100 partes.

Todos son percentiles: $Q_1 = P_{25}$, $Q_2 = P_{50}$, $Q_3 = P_{75}$ y $D_j = P_{10j}$. El percentil $P_k$ deja por debajo al $k\,\%$ de los datos.

**Cómo se calcula** (convención de esta lección): ordena los datos y calcula la **posición**

$$\text{pos} = \frac{k \cdot n}{100}$$

- Si pos **no es entera**, $P_k$ es el dato de la posición siguiente (se redondea hacia arriba).
- Si pos **es entera**, $P_k$ es el promedio del dato de esa posición y el siguiente.

> **Ejemplo:** datos ordenados 3, 5, 6, 8, 9, 11, 12, 14, 15, 18 ($n = 10$).
> $Q_1 = P_{25}$: pos $= 2{,}5 \to$ 3.º dato $= 6$.
> $Q_3 = P_{75}$: pos $= 7{,}5 \to$ 8.º dato $= 14$.
> $D_7 = P_{70}$: pos $= 7$ (entera) $\to \dfrac{12 + 14}{2} = 13$.

> **Ojo:** antes de buscar la posición, **ordena**. Y escribe qué regla usas: algunos libros interpolan y dan resultados un poco distintos.

@teoria Posición con datos agrupados y la ojiva
Con intervalos, se busca la **clase** donde la frecuencia acumulada $F_i$ alcanza la posición $\dfrac{k\,n}{100}$ y se aplica la misma fórmula de la mediana:

$$P_k = L_i + w \cdot \frac{\dfrac{k\,n}{100} - F_{i-1}}{f_i}$$

donde $L_i$ es el límite inferior de esa clase, $w$ su ancho, $F_{i-1}$ la acumulada de la clase anterior y $f_i$ su frecuencia. Para cuartiles se usa $\dfrac{n}{4}$ o $\dfrac{3n}{4}$; para deciles, $\dfrac{j\,n}{10}$.

La **ojiva** es el gráfico de las frecuencias **acumuladas**: en el eje horizontal van los límites de los intervalos y en el vertical la acumulada $F$ (empieza en 0 y termina en $n$). Los puntos se unen con segmentos. Para leer $P_k$: sube hasta la altura $\dfrac{k\,n}{100}$, ve horizontal hasta la ojiva y baja al eje.

@fig {"t":"line","xs":["8","12","16","20","24"],"ys":[0,4,16,32,40],"ylabel":"Frecuencia acumulada F"}

> **Ejemplo:** ojiva de 40 notas con límites 8, 12, 16, 20 y 24 y acumuladas 0, 4, 16, 32 y 40. Para $Q_1$: altura $\dfrac{40}{4} = 10$, que está entre las acumuladas 4 y 16, o sea en la clase [12; 16⟩ con $f = 12$. $Q_1 = 12 + 4 \cdot \dfrac{10 - 4}{12} = 14$.

Al revés también se puede: si te dan una nota, la altura de la ojiva en esa nota, dividida entre $n$, es el porcentaje de datos por debajo.

> **Recuerda:** la mediana es $P_{50}$ y se calcula igual. Todo percentil es «la mediana con otra altura».

@formulas
- Rango: $R = x_{\max} - x_{\min}$
- Varianza poblacional: $\sigma^2 = \dfrac{\sum (x_i - \bar{x})^2}{N} = \dfrac{\sum x_i^2}{N} - \bar{x}^2$
- Varianza muestral: $s^2 = \dfrac{\sum (x_i - \bar{x})^2}{n-1}$; desviación estándar: la raíz.
- Datos agrupados: $\sigma^2 = \dfrac{\sum f_i x_i^2}{n} - \bar{x}^2$, con $x_i$ marca de clase.
- Coeficiente de variación: $CV = \dfrac{\sigma}{\bar{x}} \cdot 100\,\%$ (menor $CV$ $\Rightarrow$ más homogéneo).
- $y = ax + b$: $\bar{y} = a\bar{x} + b$, $\; \sigma_y = \lvert a\rvert\sigma$, $\; \sigma_y^2 = a^2\sigma^2$.
- $Q_1 = P_{25}$, $Q_2 = P_{50} = \text{Me}$, $Q_3 = P_{75}$, $D_j = P_{10j}$.
- Posición: $\dfrac{k\,n}{100}$; con intervalos: $P_k = L_i + w\,\dfrac{\frac{kn}{100} - F_{i-1}}{f_i}$.

@errores
- Dividir siempre entre $n$ (o siempre entre $n-1$) sin leer si el enunciado habla de población o de muestra.
- Olvidar la raíz cuadrada al pedir la desviación estándar, o aplicarla cuando piden la varianza.
- Calcular las desviaciones respecto de un valor equivocado de la media (primero la media, luego las diferencias).
- Creer que sumar una constante a los datos cambia la varianza, o que multiplicar por $a$ multiplica la varianza por $a$ (es por $a^2$).
- Usar los límites del intervalo en vez de la marca de clase en datos agrupados.
- Calcular cuartiles o percentiles sin ordenar los datos.
- Confundir $\dfrac{n}{4}$ con $n$ al ubicar la clase de $Q_1$ en una tabla.
- Comparar la homogeneidad de dos grupos con la desviación estándar cuando las medias son distintas: se compara con el $CV$.

@ejemplo De la teoría al ejercicio: población o muestra
@q
Los tiempos, en minutos, que tardaron 5 estudiantes en llegar a la academia fueron 12, 14, 15, 17 y 17. Calcula la varianza de los datos en los dos casos: (a) los 5 estudiantes son todos los de la academia; (b) son una muestra de los estudiantes.
@idea
Se aplica la tarjeta **¿Dividir entre n o entre n − 1?**. El cálculo de la suma de cuadrados es el mismo; solo cambia el divisor, y lo decide la palabra «todos» o «muestra».
@trad
Media: $\dfrac{12 + 14 + 15 + 17 + 17}{5} = \dfrac{75}{5} = 15$.

Desviaciones: $-3, -1, 0, 2, 2$. Cuadrados: $9, 1, 0, 4, 4$. Suma: $18$.

(a) Población: $\sigma^2 = \dfrac{18}{5} = 3{,}6$.

(b) Muestra: $s^2 = \dfrac{18}{4} = 4{,}5$.

**Respuesta: (a) 3,6 min²; (b) 4,5 min².**
@fast
Con la fórmula abreviada: $\sum x^2 = 144 + 196 + 225 + 289 + 289 = 1143$. Suma de cuadrados $= 1143 - 5 \cdot 15^2 = 1143 - 1125 = 18$. Luego divides entre 5 o entre 4. Esa resta $\sum x^2 - n\bar{x}^2$ sirve para ambas varianzas.

@ejemplo De la teoría al ejercicio: tabla con intervalos
@q
La tabla muestra los gastos diarios, en soles, de 10 comerciantes de un mercado de Huancayo. Calcula la desviación estándar poblacional y el coeficiente de variación.

| Gasto (S/) | $f_i$ |
|---|---|
| $[0;\ 4\rangle$ | 1 |
| $[4;\ 8\rangle$ | 6 |
| $[8;\ 12\rangle$ | 3 |
@idea
Datos agrupados: tarjeta **Dispersión con datos agrupados** (marcas de clase) y luego **Coeficiente de variación y propiedades**. Los 10 comerciantes son «los datos»; no hay palabra «muestra», así que se divide entre $n$.
@trad
Marcas de clase: 2, 6 y 10. Total: $n = 10$.

Media: $\bar{x} = \dfrac{2(1) + 6(6) + 10(3)}{10} = \dfrac{68}{10} = 6{,}8$.

Promedio de cuadrados: $\dfrac{4(1) + 36(6) + 100(3)}{10} = \dfrac{520}{10} = 52$.

Varianza: $\sigma^2 = 52 - 6{,}8^2 = 52 - 46{,}24 = 5{,}76$. Desviación: $\sigma = 2{,}4$.

Coeficiente de variación: $CV = \dfrac{2{,}4}{6{,}8} \cdot 100\,\% \approx 35{,}3\,\%$.

**Respuesta: $\sigma = $ S/ 2,4 y $CV \approx 35{,}3\,\%$.**
@fast
Con saltos de 4 desde la marca 6: $d = -1, 0, 1$. Media de saltos: $\dfrac{-1 + 0 + 3}{10} = 0{,}2$. Media de cuadrados: $\dfrac{1 + 0 + 3}{10} = 0{,}4$. Varianza en saltos: $0{,}4 - 0{,}04 = 0{,}36$, y $\sigma = 4\sqrt{0{,}36} = 4(0{,}6) = 2{,}4$. Todo con números de una cifra.

@ejemplo De la teoría al ejercicio: cuartil, decil y percentil
@q
Las puntuaciones de 10 estudiantes en un simulacro fueron: 11, 18, 5, 14, 8, 3, 15, 9, 12, 6. Halla el primer cuartil, el séptimo decil y el percentil 90.
@idea
Tarjeta **Cuartiles, deciles y percentiles (datos no agrupados)**. Primero se ordena; luego cada medida se convierte a percentil ($Q_1 = P_{25}$, $D_7 = P_{70}$) y se calcula la posición $\dfrac{k\,n}{100}$.
@trad
Ordena: 3, 5, 6, 8, 9, 11, 12, 14, 15, 18 ($n = 10$).

$Q_1 = P_{25}$: posición $\dfrac{25 \cdot 10}{100} = 2{,}5$, no entera, así que es el 3.º dato: $Q_1 = 6$.

$D_7 = P_{70}$: posición $7$, entera, así que se promedian el 7.º y el 8.º: $\dfrac{12 + 14}{2} = 13$.

$P_{90}$: posición $9$, entera: $\dfrac{15 + 18}{2} = 16{,}5$.

**Respuesta: $Q_1 = 6$, $D_7 = 13$ y $P_{90} = 16{,}5$.**
@fast
Con $n = 10$, la posición de cada decil $D_j$ es justo $j$: cae en un «hueco» y se promedian el dato $j$-ésimo y el siguiente. Para $Q_1$ calcula $\dfrac{n}{4} = 2{,}5$ y sube al 3.º dato; para $Q_3$, $\dfrac{3n}{4} = 7{,}5$ y sube al 8.º.

@ejercicio
id: es-dispersion-e01
nivel: 1
diag: si
@q
Las ocho notas de un pequeño grupo de estudiantes, que es **toda** la población que se quiere describir, son 2, 4, 4, 4, 5, 5, 7 y 9. Calcula la varianza de los datos.
@opts
A) 4
B) 32
C) 2
D) $\dfrac{32}{7}$
E) 5
@ans A
@idea
Tarjeta **Varianza y desviación estándar (datos no agrupados)**. La frase «toda la población» indica que se divide entre $N$ (tarjeta **¿Dividir entre n o entre n − 1?**).
@pista
Halla primero la media y luego la suma de los cuadrados de las desviaciones.
@trad
Media: $\dfrac{2 + 4 + 4 + 4 + 5 + 5 + 7 + 9}{8} = \dfrac{40}{8} = 5$.

Desviaciones al cuadrado: $9, 1, 1, 1, 0, 0, 4, 16$. Suma: $32$.

$$\sigma^2 = \frac{32}{8} = 4$$

**Respuesta: 4 (A).** El 32 es la suma de cuadrados, $\dfrac{32}{7}$ sale de dividir entre $n-1$ y 2 es la desviación estándar.
@fast
Fórmula abreviada: $\dfrac{\sum x^2}{8} - 5^2 = \dfrac{232}{8} - 25 = 29 - 25 = 4$.

@ejercicio
id: es-dispersion-e02
nivel: 1
@q
Las notas de siete estudiantes son 12, 4, 20, 7, 13, 6 y 9. Calcula la diferencia entre el tercer cuartil y el primer cuartil, $Q_3 - Q_1$.
@opts
A) 5
B) 6
C) 7
D) 8
E) 9
@ans C
@idea
Tarjeta **Cuartiles, deciles y percentiles (datos no agrupados)**. Los datos vienen desordenados: lo primero es ordenarlos. Luego $Q_1 = P_{25}$ y $Q_3 = P_{75}$.
@pista
Con $n = 7$, las posiciones $\dfrac{25 \cdot 7}{100}$ y $\dfrac{75 \cdot 7}{100}$ no son enteras.
@trad
Ordena: 4, 6, 7, 9, 12, 13, 20.

$Q_1$: posición $\dfrac{25 \cdot 7}{100} = 1{,}75 \to$ 2.º dato: $Q_1 = 6$.

$Q_3$: posición $\dfrac{75 \cdot 7}{100} = 5{,}25 \to$ 6.º dato: $Q_3 = 13$.

$$Q_3 - Q_1 = 13 - 6 = 7$$

**Respuesta: 7 (C).** El 6 aparece si se incluye la mediana en cada mitad (da 6,5 y 12,5).
@fast
Con 7 datos ordenados, $Q_1$ es el 2.º y $Q_3$ el 6.º (la mediana es el 4.º): $13 - 6 = 7$.

@ejercicio
id: es-dispersion-e03
nivel: 2
diag: si
@q
De los postulantes a una carrera se tomó una muestra aleatoria de 5 y se anotaron sus puntajes: 12, 14, 15, 17 y 17. Calcula la varianza de los datos.
@opts
A) 3,6
B) 4,5
C) 18
D) 4
E) 3
@ans B
@idea
Tarjeta **¿Dividir entre n o entre n − 1?**. La palabra «muestra» es la pista: se divide entre $n - 1 = 4$, no entre 5.
@pista
Suma de cuadrados de las desviaciones: 18. ¿Entre cuánto se divide?
@trad
Media: $\dfrac{75}{5} = 15$. Desviaciones: $-3, -1, 0, 2, 2$; cuadrados: $9, 1, 0, 4, 4$; suma $= 18$.

Como es una muestra:

$$s^2 = \frac{18}{5 - 1} = 4{,}5$$

**Respuesta: 4,5 (B).** El 3,6 es el resultado de dividir entre 5 (varianza poblacional) y el 18 es la suma sin dividir.
@fast
Aquí las alternativas traen ambos resultados posibles (3,6 y 4,5): decide la palabra «muestra». Con $\sum x^2 - n\bar{x}^2 = 1143 - 1125 = 18$ se llega a la suma sin calcular desviaciones.

@ejercicio
id: es-dispersion-e04
nivel: 2
@q
Los sueldos mensuales, en cientos de soles, de los 5 trabajadores de una pequeña empresa de Concepción son 17, 19, 20, 21 y 23. Halla el coeficiente de variación de los sueldos.
@opts
A) 5 %
B) 2 %
C) 20 %
D) 11,18 %
E) 10 %
@ans E
@idea
Tarjeta **Coeficiente de variación y propiedades**: $CV = \dfrac{\sigma}{\bar{x}} \cdot 100\,\%$. Son «los 5 trabajadores» de la empresa, o sea toda la población: se usa $\sigma$ (divisor $N$).
@trad
Media: $\dfrac{17 + 19 + 20 + 21 + 23}{5} = \dfrac{100}{5} = 20$.

Desviaciones: $-3, -1, 0, 1, 3$. Cuadrados: $9 + 1 + 0 + 1 + 9 = 20$.

$\sigma^2 = \dfrac{20}{5} = 4$, entonces $\sigma = 2$.

$$CV = \frac{2}{20} \cdot 100\,\% = 10\,\%$$

**Respuesta: 10 % (E).** El 11,18 % sale de usar $s = \sqrt{5}$ (dividir entre $n-1$); el 2 % olvida el factor $\dfrac{1}{\bar{x}}$ en la proporción.
@fast
Las desviaciones $\pm 3, \pm 1, 0$ ya son simétricas: la suma de cuadrados es 20 sin más cuentas. $\sigma = \sqrt{4} = 2$ y $\dfrac{2}{20}$ es una décima: 10 %.

@ejercicio
id: es-dispersion-e05
nivel: 2
@q
Seis datos tienen media 10 y varianza 4. Cada dato se multiplica por 3 y luego se le suma 5. ¿Cuál es la varianza de los nuevos datos?
@opts
A) 36
B) 41
C) 17
D) 12
E) 6
@ans A
@idea
Tarjeta **Coeficiente de variación y propiedades**: para $y = ax + b$, la varianza es $a^2\sigma^2$. Sumar 5 no cambia la dispersión; multiplicar por 3 multiplica la varianza por $3^2$.
@trad
Aquí $a = 3$ y $b = 5$.

$$\sigma_y^2 = a^2 \sigma_x^2 = 3^2 \cdot 4 = 36$$

La suma de 5 no interviene. (La nueva media sería $3 \cdot 10 + 5 = 35$, pero no la piden.)

**Respuesta: 36 (A).** El 41 suma 5 a la varianza; el 17 es $3 \cdot 4 + 5$ (trata la varianza como un dato); el 12 olvida elevar al cuadrado.
@fast
La desviación estándar es $\sqrt{4} = 2$. Se triplica: 6. La varianza es $6^2 = 36$. Los datos no hacen falta: solo el factor 3.

@ejercicio
id: es-dispersion-e06
nivel: 2
@q
En la tabla se resumen los pesos, en kg, de 20 sacos de papa de una chacra de Junín. Calcula la desviación estándar poblacional.

| Peso (kg) | $f_i$ |
|---|---|
| $[10;\ 20\rangle$ | 4 |
| $[20;\ 30\rangle$ | 10 |
| $[30;\ 40\rangle$ | 6 |
@opts
A) 6,3
B) 7,18
C) 49
D) 7
E) 8
@ans D
@idea
Tarjeta **Dispersión con datos agrupados**: marcas de clase 15, 25 y 35, y fórmula $\sigma^2 = \dfrac{\sum f_i (x_i - \bar{x})^2}{n}$. «Poblacional» indica divisor $n = 20$; hay que sacar la raíz al final.
@trad
Total: $n = 20$. Media: $\bar{x} = \dfrac{15(4) + 25(10) + 35(6)}{20} = \dfrac{520}{20} = 26$.

Desviaciones de las marcas: $15 - 26 = -11$, $25 - 26 = -1$, $35 - 26 = 9$.

$$\sum f_i (x_i - \bar{x})^2 = 4(121) + 10(1) + 6(81) = 484 + 10 + 486 = 980$$

$\sigma^2 = \dfrac{980}{20} = 49$, entonces $\sigma = 7$.

**Respuesta: 7 kg (D).** El 49 es la varianza (falta la raíz) y el 7,18 resulta de dividir entre $n-1 = 19$.
@fast
Saltos de 10 desde la marca 25: $d = -1, 0, 1$ con frecuencias 4, 10, 6. $\bar{d} = \dfrac{-4 + 6}{20} = 0{,}1$; media de $d^2 = \dfrac{4 + 6}{20} = 0{,}5$. Varianza en saltos: $0{,}5 - 0{,}01 = 0{,}49$, y $\sigma = 10\sqrt{0{,}49} = 10(0{,}7) = 7$.

@ejercicio
id: es-dispersion-e07
nivel: 3
@q
Las notas de 40 postulantes a un simulacro se resumen en la tabla. Calcula la diferencia $Q_3 - Q_1$.

| Nota | $f_i$ |
|---|---|
| $[8;\ 12\rangle$ | 4 |
| $[12;\ 16\rangle$ | 12 |
| $[16;\ 20\rangle$ | 16 |
| $[20;\ 24\rangle$ | 8 |
@opts
A) 4,5
B) 5
C) 6
D) 5,5
E) 7
@ans D
@idea
Tarjeta **Posición con datos agrupados y la ojiva**. Primero se completa la columna de acumuladas $F_i$; luego se ubica la clase de $Q_1$ (altura $\dfrac{n}{4}$) y la de $Q_3$ (altura $\dfrac{3n}{4}$).
@pista
Acumuladas: 4, 16, 32, 40. ¿En qué clases caen las alturas 10 y 30?
@trad
Acumuladas: $F = 4,\ 16,\ 32,\ 40$.

$Q_1$: altura $\dfrac{40}{4} = 10$. La primera $F$ que llega a 10 es 16: clase [12; 16⟩ con $f = 12$ y $F_{\text{ant}} = 4$.

$$Q_1 = 12 + 4 \cdot \frac{10 - 4}{12} = 14$$

$Q_3$: altura $\dfrac{3 \cdot 40}{4} = 30$. La primera $F$ que llega a 30 es 32: clase [16; 20⟩ con $f = 16$ y $F_{\text{ant}} = 16$.

$$Q_3 = 16 + 4 \cdot \frac{30 - 16}{16} = 19{,}5$$

$Q_3 - Q_1 = 19{,}5 - 14 = 5{,}5$.

**Respuesta: 5,5 (D).**
@fast
Cada clase mide 4 de ancho. $Q_1$ está a $\dfrac{6}{12} = \dfrac{1}{2}$ de la clase 2: $12 + 2 = 14$. $Q_3$ está a $\dfrac{14}{16} = \dfrac{7}{8}$ de la clase 3: $16 + 3{,}5 = 19{,}5$. Se resta: 5,5.

@ejercicio
id: es-dispersion-e08
nivel: 3
@q
La ojiva muestra los tiempos de espera, en minutos, de 50 pacientes de un centro de salud. ¿Cuál es el percentil 70 del tiempo de espera, es decir, el tiempo que no supera el 70 % de los pacientes?

@fig {"t":"line","xs":["0","10","20","30","40"],"ys":[0,5,20,40,50],"ylabel":"Pacientes acumulados F"}
@opts
A) 25
B) 26
C) 27,5
D) 28
E) 30
@ans C
@idea
Tarjeta **Posición con datos agrupados y la ojiva**. El percentil 70 está a la altura $\dfrac{70 \cdot 50}{100} = 35$ de la ojiva; se baja al eje horizontal, interpolando en el tramo donde cae esa altura.
@pista
La altura 35 está entre las acumuladas 20 y 40.
@trad
Altura: $\dfrac{70 \cdot 50}{100} = 35$ pacientes.

Del gráfico: en 20 min hay 20 acumulados y en 30 min hay 40. Entonces la altura 35 cae en la clase [20; 30⟩, con $F_{\text{ant}} = 20$ y $f = 40 - 20 = 20$.

$$P_{70} = 20 + 10 \cdot \frac{35 - 20}{20} = 20 + 7{,}5 = 27{,}5$$

**Respuesta: 27,5 minutos (C).** El 30 es el extremo de la clase y el 25 es su marca de clase: ninguno interpola.
@fast
En el tramo de 20 a 30 la ojiva sube 20 pacientes. Faltan $35 - 20 = 15$ de 20, o sea $\dfrac{3}{4}$ del tramo: $20 + \dfrac{3}{4}(10) = 27{,}5$.
