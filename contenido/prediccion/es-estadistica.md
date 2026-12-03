@ejercicio
id: es-estadistica-p01
tema: es-estadistica
nivel: 3
pred: 2027-I
@q
En una academia de Huancayo se preguntó a cada postulante por la carrera que prefiere. El gráfico circular muestra la medida del ángulo central de cada sector.

@fig {"t":"pie","cats":["Medicina","Ing. Civil","Educación","Contabilidad","Enfermería"],"vals":[126,90,72,45,27],"unit":"°"}

Si 48 postulantes prefieren Educación, indica el valor de verdad de las proposiciones:

I. Se encuestó a 240 postulantes.

II. Los que prefieren Medicina superan en 30 a los que prefieren Ingeniería Civil.

III. Contabilidad y Enfermería juntas reúnen el 20 % de los encuestados.
@opts
A) VVV
B) VFV
C) FFV
D) VVF
E) FVF
@ans B
@idea
En un gráfico circular, cada sector es **proporcional** a su frecuencia: el total corresponde a $360^\circ$. Con el dato de Educación ($72^\circ \to 48$ personas) se obtiene cuántas personas representa cada grado.
@pista
Si $72^\circ$ equivalen a 48 personas, ¿a cuántas personas equivale $1^\circ$?
@trad
$72^\circ$ corresponden a 48 personas, así que cada grado representa $\dfrac{48}{72} = \dfrac23$ de persona.

**I.** Total: $360\cdot\dfrac23 = 240$. Verdadera.

**II.** Medicina: $126\cdot\dfrac23 = 84$. Ingeniería Civil: $90\cdot\dfrac23 = 60$. La diferencia es $84 - 60 = 24$, no 30. Falsa.

**III.** Contabilidad y Enfermería suman $45^\circ + 27^\circ = 72^\circ$, y $\dfrac{72^\circ}{360^\circ} = 20\,\%$ (son $30 + 18 = 48$ de 240). Verdadera.

Control: $84 + 60 + 48 + 30 + 18 = 240$.

**Respuesta: VFV (B).**
@fast
Trabaja con ángulos: $72^\circ$ es la quinta parte de $360^\circ$, así que el total es $5\cdot 48 = 240$ (I verdadera). La diferencia entre Medicina e Ingeniería Civil es $36^\circ$, la mitad de $72^\circ$: $24$ personas (II falsa). Contabilidad y Enfermería suman $72^\circ$, la quinta parte: $20\,\%$ (III verdadera).

@ejercicio
id: es-estadistica-p02
tema: es-estadistica
nivel: 4
pred: 2027-I
@q
La tabla muestra la distribución de los puntajes obtenidos por los postulantes de una academia de Jauja en un simulacro.

| Puntaje | $f_i$ | $h_i$ |
|---|---|---|
| [40; 50⟩ | 6 | 0,12 |
| [50; 60⟩ | $a$ | |
| [60; 70⟩ | 15 | |
| [70; 80⟩ | $b$ | |
| [80; 90] | 4 | |

Si el puntaje promedio fue 63,2, ¿qué porcentaje de los postulantes obtuvo 60 puntos o más?
@opts
A) 29 %
B) 50 %
C) 58 %
D) 68 %
E) 72 %
@ans C
@idea
La frecuencia relativa del primer intervalo da el **total de datos**: $n = \dfrac{f_1}{h_1}$. Luego hay dos incógnitas y dos condiciones: la **suma de frecuencias** y la **media con marcas de clase**, $\bar x = \dfrac{\sum x_if_i}{n}$.
@pista
$n = \dfrac{6}{0{,}12} = 50$. Las marcas de clase son 45, 55, 65, 75 y 85.
@trad
Total de datos: $n = \dfrac{6}{0{,}12} = 50$. Entonces $6 + a + 15 + b + 4 = 50$, o sea $a + b = 25$.

Media con marcas de clase:

$$45\cdot 6 + 55a + 65\cdot 15 + 75b + 85\cdot 4 = 63{,}2\cdot 50 \;\Rightarrow\; 1\,585 + 55a + 75b = 3\,160 \;\Rightarrow\; 55a + 75b = 1\,575$$

Con $a = 25 - b$: $1\,375 + 20b = 1\,575$, de donde $b = 10$ y $a = 15$.

Tabla completa (control de la media):

| Puntaje | $x_i$ | $f_i$ | $x_if_i$ |
|---|---|---|---|
| [40; 50⟩ | 45 | 6 | 270 |
| [50; 60⟩ | 55 | 15 | 825 |
| [60; 70⟩ | 65 | 15 | 975 |
| [70; 80⟩ | 75 | 10 | 750 |
| [80; 90] | 85 | 4 | 340 |
| Total | | 50 | 3 160 |

Con 60 puntos o más: $15 + 10 + 4 = 29$ postulantes, y $\dfrac{29}{50} = 58\,\%$.

**Respuesta: 58 % (C).**
@fast
Mide las marcas desde 65: las desviaciones son $-20$, $-10$, $0$, $10$ y $20$, y su suma ponderada es $n(\bar x - 65) = 50(-1{,}8) = -90$:

$$-120 - 10a + 10b + 80 = -90 \;\Rightarrow\; b - a = -5$$

Con $a + b = 25$: $b = 10$, $a = 15$. Desde 60: $15 + 10 + 4 = 29$ de 50, el $58\,\%$.

@ejercicio
id: es-estadistica-p03
tema: es-estadistica
nivel: 4
pred: 2027-I
@q
La tabla muestra las edades de los pasajeros de un bus que viajó de Huancayo a Huancavelica.

| Edad (años) | $f_i$ |
|---|---|
| [18; 24⟩ | 4 |
| [24; 30⟩ | 8 |
| [30; 36⟩ | $m$ |
| [36; 42⟩ | 10 |
| [42; 48] | 6 |

Si la mediana de las edades es 34 años, calcula el primer cuartil.
@opts
A) 27,0
B) 27,5
C) 28,0
D) 29,5
E) 28,5
@ans E
@idea
La mediana de datos agrupados se calcula por **interpolación** en el intervalo donde la frecuencia acumulada alcanza $\dfrac{n}{2}$. Como $34$ está en $[30;\ 36\rangle$, la fórmula de la mediana en ese intervalo da una ecuación para $m$. Con la tabla completa, el primer cuartil se interpola en la posición $\dfrac{n}{4}$.
@pista
$n = 28 + m$ y antes del intervalo $[30;\ 36\rangle$ hay $4 + 8 = 12$ datos: $Me = 30 + 6\cdot\dfrac{\frac{n}{2} - 12}{m}$.
@trad
Total: $n = 4 + 8 + m + 10 + 6 = 28 + m$. La mediana está en $[30;\ 36\rangle$ (ancho 6, con 12 datos antes):

$$34 = 30 + 6\cdot\frac{\frac{28 + m}{2} - 12}{m} \;\Rightarrow\; \frac23 m = \frac{28 + m}{2} - 12 = 2 + \frac{m}{2} \;\Rightarrow\; \frac{m}{6} = 2 \;\Rightarrow\; m = 12$$

Tabla completa:

| Edad (años) | $f_i$ | $F_i$ |
|---|---|---|
| [18; 24⟩ | 4 | 4 |
| [24; 30⟩ | 8 | 12 |
| [30; 36⟩ | 12 | 24 |
| [36; 42⟩ | 10 | 34 |
| [42; 48] | 6 | 40 |

Control: $n = 40$; la posición $20$ cae en $[30;\ 36\rangle$ y $30 + 6\cdot\dfrac{20 - 12}{12} = 34$.

Primer cuartil: posición $\dfrac{40}{4} = 10$, que cae en $[24;\ 30\rangle$ (pues $F_1 = 4 < 10 \le F_2 = 12$):

$$Q_1 = 24 + 6\cdot\frac{10 - 4}{8} = 24 + 4{,}5 = 28{,}5$$

**Respuesta: 28,5 (E).**

@ejercicio
id: es-estadistica-p04
tema: es-estadistica
nivel: 4
pred: 2027-I
@q
La ojiva muestra el porcentaje acumulado de los 80 estudiantes de quinto de secundaria de un colegio de Jauja según la nota que obtuvieron en un examen.

@fig {"t":"line","xs":["0","4","8","12","16","20"],"ys":[0,10,30,60,90,100],"xlabel":"Nota","ylabel":"H (%)","cap":"Ojiva: porcentaje acumulado de estudiantes hasta cada nota"}

Usando interpolación lineal, ¿cuántos estudiantes obtuvieron notas entre 10 y 15?
@opts
A) 30
B) 24
C) 36
D) 42
E) 48
@ans A
@idea
La **ojiva** da en cada nota el porcentaje de estudiantes que la tienen como máximo. Entre dos puntos de la ojiva la gráfica es un segmento, así que el porcentaje acumulado en una nota intermedia se obtiene por **interpolación lineal**. La cantidad entre dos notas es la diferencia de porcentajes acumulados.
@pista
Halla el porcentaje acumulado hasta 10 (entre 8 y 12) y hasta 15 (entre 12 y 16).
@trad
**Hasta la nota 10.** Entre 8 y 12 el porcentaje sube de 30 % a 60 %, es decir, $7{,}5\,\%$ por punto. En 10 (dos puntos después de 8):

$$H(10) = 30 + 2\cdot 7{,}5 = 45\,\%$$

**Hasta la nota 15.** Entre 12 y 16 sube de 60 % a 90 %, también $7{,}5\,\%$ por punto. En 15 (tres puntos después de 12):

$$H(15) = 60 + 3\cdot 7{,}5 = 82{,}5\,\%$$

Entre 10 y 15 está el $82{,}5 - 45 = 37{,}5\,\%$ de los estudiantes:

$$0{,}375\cdot 80 = 30$$

**Respuesta: 30 (A).**
@fast
Las frecuencias de los intervalos son $10\,\%$, $20\,\%$, $30\,\%$, $30\,\%$ y $10\,\%$ de 80: $8$, $16$, $24$, $24$ y $8$ estudiantes. De $[8;\ 12\rangle$ se toma la mitad ($12$) y de $[12;\ 16\rangle$ las tres cuartas partes ($18$): $12 + 18 = 30$.

@ejercicio
id: es-estadistica-p05
tema: es-estadistica
nivel: 5
pred: 2027-I
@q
Las edades, en años cumplidos, de una muestra de cinco bomberos voluntarios de Huancayo tienen moda única 24, mediana 25, media 26 y rango 6. Calcula la varianza muestral de esas edades.
@opts
A) 5,2
B) 6,2
C) 6,5
D) 7,75
E) 26
@ans C
@idea
Primero hay que **reconstruir los datos**: ordenados, la mediana es el tercero; la moda única obliga a que 24 se repita y ningún otro valor lo haga; el rango y la media fijan los dos últimos. Luego, la **varianza muestral** divide la suma de cuadrados de las desviaciones entre $n - 1$.
@pista
Ordena: $x_1 \le x_2 \le 25 \le x_4 \le x_5$. ¿Dónde pueden estar los dos 24?
@trad
Ordenadas, las edades son $x_1 \le x_2 \le x_3 \le x_4 \le x_5$ con $x_3 = 25$ (mediana).

La moda es 24, así que 24 aparece al menos dos veces; como $x_3 = 25$, deben ser $x_1 = x_2 = 24$. Para que la moda sea única, ningún otro valor se repite: $x_4 > 25$ y $x_4 \ne x_5$.

Rango: $x_5 - 24 = 6$, así que $x_5 = 30$. Media: $24 + 24 + 25 + x_4 + 30 = 5\cdot 26 = 130$, de donde $x_4 = 27$.

Los datos son $24,\ 24,\ 25,\ 27,\ 30$. Desviaciones respecto de la media $26$: $-2,\ -2,\ -1,\ 1,\ 4$ (suman 0). Suma de cuadrados:

$$4 + 4 + 1 + 1 + 16 = 26$$

Varianza muestral:

$$s^2 = \frac{26}{5 - 1} = 6{,}5$$

**Respuesta: 6,5 (C).**
@fast
Resta 24 a los datos: $0,\ 0,\ 1,\ 3,\ 6$ (la varianza no cambia). Media $2$; $\sum x^2 = 0 + 0 + 1 + 9 + 36 = 46$; suma de cuadrados de desviaciones $46 - 5\cdot 2^2 = 26$; $s^2 = \dfrac{26}{4} = 6{,}5$. (Si se divide entre 5 sale 5,2, la varianza poblacional: es la trampa.)

@ejercicio
id: es-estadistica-p06
tema: es-estadistica
nivel: 4
pred: 2027-I
@q
El histograma muestra el tiempo, en minutos, que tardan 50 estudiantes en llegar desde su casa a la Ciudad Universitaria de la UNCP.

@fig {"t":"hist","bins":[[0,10],[10,20],[20,30],[30,40],[40,50]],"vals":[6,14,20,7,3],"xlabel":"Tiempo (min)","ylabel":"N.º de estudiantes"}

¿Cuál es el tiempo mínimo que tarda el 30 % de estudiantes que más demora en llegar?
@opts
A) 25,0 min
B) 22,5 min
C) 30,0 min
D) 27,5 min
E) 26,5 min
@ans D
@idea
El 30 % que **más** demora está por encima del **percentil 70**: el tiempo mínimo de ese grupo es $P_{70}$. Se calcula por interpolación en el intervalo donde la frecuencia acumulada alcanza el $70\,\%$ de los datos.
@pista
$70\,\%$ de 50 es 35. ¿En qué intervalo la frecuencia acumulada llega a 35?
@trad
Frecuencias acumuladas: $F_1 = 6$, $F_2 = 20$, $F_3 = 40$, $F_4 = 47$, $F_5 = 50$.

El 30 % que más demora empieza donde termina el 70 % que menos demora: se busca $P_{70}$, en la posición $0{,}70\cdot 50 = 35$.

Como $F_2 = 20 < 35 \le F_3 = 40$, $P_{70}$ está en $[20;\ 30\rangle$ (ancho 10, frecuencia 20, con 20 datos antes):

$$P_{70} = 20 + 10\cdot\frac{35 - 20}{20} = 20 + 7{,}5 = 27{,}5$$

Control: por encima de $27{,}5$ quedan $\frac{2{,}5}{10}\cdot 20 + 7 + 3 = 15$ estudiantes, el $30\,\%$ de 50.

**Respuesta: 27,5 min (D).**
@fast
Cuenta desde arriba: el 30 % es 15 estudiantes. Los dos últimos intervalos tienen $7 + 3 = 10$; faltan 5, que se toman del intervalo $[20;\ 30\rangle$ (20 estudiantes en 10 minutos, 2 por minuto): 5 estudiantes ocupan $2{,}5$ min. El corte está en $30 - 2{,}5 = 27{,}5$ min.
