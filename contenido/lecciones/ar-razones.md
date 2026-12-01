@leccion ar-razones
titulo: Razones, proporciones y promedios
resumen: Aprenderás a comparar cantidades con razones, a resolver proporciones y series de razones iguales, y a calcular los cuatro promedios. Aparece en 14 de los 27 exámenes revisados de la UNCP.
prerrequisitos: nv-fracciones, nv-proporcion

@examen
En casi todos los exámenes de la UNCP hay una pregunta de razones o promedios. Se repiten estos modelos:

- **Razón con suma o diferencia dada**: «varones y mujeres están en razón 3 a 5 y son 96 en total».
- **Serie de razones iguales**: $\dfrac{a}{2} = \dfrac{b}{3} = \dfrac{c}{5}$ con una suma o una suma de cuadrados conocida.
- **Razones continuas** ($\dfrac{a}{b} = \dfrac{b}{c}$) y razones encadenadas.
- **Promedio aritmético y ponderado**: edad del entrenador, notas de tres aulas, sueldo promedio que cambia al entrar alguien.
- **Media armónica**: velocidad media de ida y vuelta, o trabajos de varios obreros.

La clave es poner **una constante $k$** a cada razón y reemplazar.

@teoria Razón y proporción
Una **razón** compara dos cantidades.

- **Razón aritmética**: la resta, $a - b$. Dice cuánto más es una que otra.
- **Razón geométrica**: la división, $\dfrac{a}{b}$. Dice cuántas veces es una de la otra.

> **Ejemplo:** las edades 20 y 15. Razón aritmética: $20 - 15 = 5$. Razón geométrica: $\dfrac{20}{15} = \dfrac{4}{3}$, que se lee «20 es a 15 como 4 es a 3».

Cuando dos cantidades están en razón $a : b$, se escriben como $a \cdot k$ y $b \cdot k$ (con $k$ constante). Así se reparte una suma:

> **Ejemplo:** dos números están en razón 3 a 5 y suman 96. Son $3k$ y $5k$, entonces $8k = 96$ y $k = 12$. Los números son 36 y 60.

Una **proporción** es la igualdad de dos razones.

- **Aritmética:** $a - b = c - d$.
- **Geométrica:** $\dfrac{a}{b} = \dfrac{c}{d}$. Se cumple $a \cdot d = b \cdot c$ (producto de extremos = producto de medios).

@teoria Cuarta, tercera y media proporcional
En $\dfrac{a}{b} = \dfrac{c}{d}$ los términos $a$ y $d$ son los **extremos** y $b$ y $c$ los **medios**.

- **Cuarta proporcional** de $a, b, c$: es $d$ en $\dfrac{a}{b} = \dfrac{c}{d}$. Se halla con $d = \dfrac{b \cdot c}{a}$.
- **Proporción continua** $\dfrac{a}{b} = \dfrac{b}{c}$ (los medios son iguales). Entonces $b$ es la **media proporcional** de $a$ y $c$: $b^2 = a \cdot c$, es decir $b = \sqrt{a \cdot c}$.
- **Tercera proporcional** de $a$ y $b$: es $c$ en $\dfrac{a}{b} = \dfrac{b}{c}$, y vale $c = \dfrac{b^2}{a}$.

> **Ejemplo:** la cuarta proporcional de 2, 5 y 8 es $d = \dfrac{5 \cdot 8}{2} = 20$. La media proporcional de 4 y 25 es $\sqrt{100} = 10$. La tercera proporcional de 4 y 6 es $\dfrac{36}{4} = 9$.

@teoria Serie de razones geométricas iguales
Es una cadena de razones con el mismo valor:

$$\frac{a}{b} = \frac{c}{d} = \frac{e}{f} = k$$

El valor común $k$ es la **constante de proporcionalidad**. Se despeja cada antecedente: $a = bk$, $c = dk$, $e = fk$.

Propiedades que ahorran tiempo:

$$\frac{a + c + e}{b + d + f} = k \qquad\qquad \frac{a^2 + c^2 + e^2}{b^2 + d^2 + f^2} = k^2 \qquad\qquad \frac{a \cdot c \cdot e}{b \cdot d \cdot f} = k^3$$

> **Ejemplo:** si $\dfrac{a}{2} = \dfrac{b}{3} = \dfrac{c}{5}$ y $a + b + c = 50$, entonces $k = \dfrac{50}{10} = 5$ y $a = 10$, $b = 15$, $c = 25$.

En una **serie continua** $\dfrac{a}{b} = \dfrac{b}{c} = \dfrac{c}{d} = k$ se tiene $b = ck$, $a = bk = ck^2$ y $d = \dfrac{c}{k}$.

> **Truco:** para una serie con una suma conocida, no despejes variable por variable. Pon $a = 2k$, $b = 3k$, $c = 5k$, suma y despeja $k$ una sola vez.

@teoria Promedio aritmético y ponderado
El **promedio aritmético** (media) de $n$ datos es su suma entre $n$:

$$\text{MA} = \frac{a_1 + a_2 + \dots + a_n}{n} \qquad\Longleftrightarrow\qquad \text{suma} = \text{MA} \cdot n$$

> **Ejemplo:** el promedio de 12, 15 y 18 es $\dfrac{45}{3} = 15$.

Si los datos tienen distinta importancia (créditos, cantidades), se usa el **promedio ponderado**: cada dato se multiplica por su peso.

$$\text{MP} = \frac{a_1 p_1 + a_2 p_2 + \dots + a_n p_n}{p_1 + p_2 + \dots + p_n}$$

> **Ejemplo:** notas 12 (peso 1), 16 (peso 3): $\text{MP} = \dfrac{12 \cdot 1 + 16 \cdot 3}{4} = \dfrac{60}{4} = 15$.

El promedio siempre queda **entre el menor y el mayor** de los datos. Si todos suben 5, el promedio sube 5. Si uno entra o sale del grupo, se trabaja con la **suma total** (promedio por cantidad), nunca con promedios de promedios.

@teoria Media geométrica y media armónica
Para dos números positivos $a$ y $b$:

$$\text{MG} = \sqrt{a \cdot b} \qquad\qquad \text{MH} = \frac{2ab}{a + b} = \frac{2}{\frac{1}{a} + \frac{1}{b}}$$

La **media armónica** se usa con **velocidades** o rendimientos cuando se recorre la **misma distancia** (ida y vuelta) o se hace el **mismo trabajo** con distintos ritmos.

> **Ejemplo:** para 4 y 16: $\text{MA} = 10$, $\text{MG} = \sqrt{64} = 8$ y $\text{MH} = \dfrac{2 \cdot 64}{20} = 6{,}4$.

Para dos números positivos siempre se cumple:

$$\text{MA} \ge \text{MG} \ge \text{MH} \qquad\text{y}\qquad \text{MG}^2 = \text{MA} \cdot \text{MH}$$

La igualdad $\text{MA} = \text{MG} = \text{MH}$ solo ocurre cuando los dos números son iguales.

> **Ojo:** ida a 40 km/h y vuelta a 60 km/h **no** da 50 km/h. Los tiempos son distintos, por eso la velocidad media es la armónica: $\dfrac{2 \cdot 40 \cdot 60}{100} = 48$ km/h.

@formulas
- Razón $a : b$ $\Rightarrow$ $a = mk$, $b = nk$ (si $a : b = m : n$)
- Proporción: $\dfrac{a}{b} = \dfrac{c}{d} \Rightarrow ad = bc$; cuarta proporcional $d = \dfrac{bc}{a}$
- Continua: $b^2 = ac$; tercera proporcional $c = \dfrac{b^2}{a}$
- Serie: $\dfrac{a}{b} = \dfrac{c}{d} = k \Rightarrow \dfrac{a + c}{b + d} = k$ y $\dfrac{a^2 + c^2}{b^2 + d^2} = k^2$
- $\text{MA} = \dfrac{\sum a_i}{n}$; $\text{MP} = \dfrac{\sum a_i p_i}{\sum p_i}$
- $\text{MG} = \sqrt{ab}$; $\text{MH} = \dfrac{2ab}{a + b}$; $\text{MG}^2 = \text{MA} \cdot \text{MH}$
- $\text{MA} \ge \text{MG} \ge \text{MH}$

@errores
- Calcular la velocidad media de ida y vuelta con el promedio aritmético en lugar de la armónica.
- Sumar razones en lugar de sumar las partes: en la razón 3 : 5 el total es $8k$, no «8».
- Hacer promedio de promedios cuando los grupos tienen distinto tamaño (se necesita el promedio ponderado).
- Confundir razón aritmética (resta) con razón geométrica (división).
- En la serie $\dfrac{a}{b} = k$ aplicar $k^2$ a la suma sin elevar al cuadrado también cada término.
- Olvidar que al agregar un dato al grupo cambia la cantidad $n$ del promedio.

@ejemplo De la teoría al ejercicio: media y tercera proporcional
@q
Halla la suma de la media proporcional de 9 y 16 con la tercera proporcional de 6 y 12.
@idea
Tarjeta **Cuarta, tercera y media proporcional**. «Media proporcional de $a$ y $c$» es $\sqrt{ac}$ y «tercera proporcional de $a$ y $b$» es $\dfrac{b^2}{a}$. Se calculan por separado y se suman.
@trad
Media proporcional de 9 y 16: $\sqrt{9 \cdot 16} = \sqrt{144} = 12$.

Tercera proporcional de 6 y 12: $\dfrac{12^2}{6} = \dfrac{144}{6} = 24$.

Suma: $12 + 24 = 36$.

**Respuesta: 36.**
@fast
Comprueba la tercera proporcional armando la continua: $\dfrac{6}{12} = \dfrac{12}{24}$. Ambas razones valen $\dfrac{1}{2}$, así que 24 es correcto.

@ejemplo Serie de razones con suma de cuadrados
@q
Si $\dfrac{a}{3} = \dfrac{b}{4} = \dfrac{c}{6}$ y $a^2 + b^2 + c^2 = 244$, halla el valor de $a \cdot c$.
@idea
Tarjeta **Serie de razones geométricas iguales**. Los datos vienen como suma de **cuadrados**; entonces se usa $a = 3k$, $b = 4k$, $c = 6k$ y se despeja $k$ con la suma dada.
@trad
Sea $\dfrac{a}{3} = \dfrac{b}{4} = \dfrac{c}{6} = k$. Entonces $a = 3k$, $b = 4k$, $c = 6k$.

Reemplaza en la suma de cuadrados: $9k^2 + 16k^2 + 36k^2 = 244$, o sea $61k^2 = 244$ y $k^2 = 4$, $k = 2$.

Los valores son $a = 6$, $b = 8$, $c = 12$.

$a \cdot c = 6 \cdot 12 = 72$.

**Respuesta: 72.**
@fast
Usa la propiedad de cuadrados: $\dfrac{a^2 + b^2 + c^2}{3^2 + 4^2 + 6^2} = k^2$. Como $9 + 16 + 36 = 61$ y $\dfrac{244}{61} = 4$, resulta $k = 2$ de inmediato.

@ejemplo Promedio cuando cambia el grupo
@q
El promedio de edad de 11 jugadores de un equipo de Junín es 24 años. Al incorporar al entrenador, el promedio sube a 25 años. ¿Qué edad tiene el entrenador?
@idea
Tarjeta **Promedio aritmético y ponderado**: cuando entra alguien al grupo se trabaja con la **suma de edades** (suma = promedio × cantidad), antes y después.
@trad
Suma de las edades de los jugadores: $24 \cdot 11 = 264$.

Con el entrenador son 12 personas y la suma pasa a $25 \cdot 12 = 300$.

La edad del entrenador es la diferencia: $300 - 264 = 36$.

**Respuesta: 36 años.**
@fast
Compara con el nuevo promedio, 25. Cada uno de los 11 jugadores está 1 año por debajo (24), o sea 11 años de déficit en total. El entrenador debe cubrir ese déficit: $25 + 11 = 36$.

@ejercicio
id: ar-razones-e01
nivel: 1
diag: si
@q
Halla la cuarta proporcional de 6, 9 y 14.
@opts
A) 17
B) 21
C) 19
D) 24
E) 23
@ans B
@idea
Cuarta proporcional de $a, b, c$: es el valor $d$ de $\dfrac{a}{b} = \dfrac{c}{d}$. Se multiplica en cruz.
@pista
Arma la proporción $\dfrac{6}{9} = \dfrac{14}{d}$.
@trad
Plantea $\dfrac{6}{9} = \dfrac{14}{d}$.

Producto de medios entre extremo: $d = \dfrac{9 \cdot 14}{6} = \dfrac{126}{6} = 21$.

Comprobación: $\dfrac{6}{9} = \dfrac{2}{3}$ y $\dfrac{14}{21} = \dfrac{2}{3}$.

**Respuesta: 21 (B).**

@ejercicio
id: ar-razones-e02
nivel: 1
@q
En una academia de Huancayo, la razón entre varones y mujeres es de 3 a 5. Si en total hay 96 estudiantes, ¿cuántas mujeres hay?
@opts
A) 36
B) 48
C) 40
D) 60
E) 64
@ans D
@idea
Razón $3 : 5$ significa varones $= 3k$ y mujeres $= 5k$. La suma $8k$ es el total.
@trad
Varones $= 3k$ y mujeres $= 5k$.

$3k + 5k = 96$, entonces $8k = 96$ y $k = 12$.

Mujeres: $5 \cdot 12 = 60$.

**Respuesta: 60 (D).** El 36 son los varones.
@fast
Divide el total entre las 8 partes: $96 \div 8 = 12$ por parte. Mujeres: 5 partes, $5 \cdot 12 = 60$.

@ejercicio
id: ar-razones-e03
nivel: 2
diag: si
@q
Si $\dfrac{a}{3} = \dfrac{b}{5} = \dfrac{c}{7}$ y $a + b + c = 75$, halla $c - a$.
@opts
A) 20
B) 15
C) 35
D) 25
E) 10
@ans A
@idea
Serie de razones iguales: cada razón vale una constante $k$; las variables son $3k$, $5k$ y $7k$ y la suma da $k$.
@trad
Sea $k$ el valor común: $a = 3k$, $b = 5k$, $c = 7k$.

Suma: $3k + 5k + 7k = 15k = 75$, entonces $k = 5$.

$a = 15$ y $c = 35$, entonces $c - a = 20$.

**Respuesta: 20 (A).**
@fast
$c - a = 7k - 3k = 4k$ y $k = \dfrac{75}{15} = 5$. Entonces $4 \cdot 5 = 20$ sin hallar cada variable.

@ejercicio
id: ar-razones-e04
nivel: 2
@q
Un estudiante obtuvo en tres cursos las notas 12, 15 y 18, con 2, 3 y 5 créditos respectivamente. ¿Cuál es su promedio ponderado?
@opts
A) 15
B) 15,5
C) 16
D) 16,2
E) 15,9
@ans E
@idea
Cada nota tiene un peso distinto (los créditos): se usa el **promedio ponderado**, no el aritmético.
@trad
Multiplica cada nota por sus créditos: $12 \cdot 2 = 24$, $15 \cdot 3 = 45$, $18 \cdot 5 = 90$.

Suma: $24 + 45 + 90 = 159$.

Suma de créditos: $2 + 3 + 5 = 10$.

$$\text{MP} = \frac{159}{10} = 15{,}9$$

**Respuesta: 15,9 (E).** El 15 es el promedio simple, que ignora los créditos.
@fast
Compara con 15 (el promedio simple): $-3$ con peso 2 y $+3$ con peso 5 dan $-6 + 15 = +9$. Distribuido en 10 créditos: $15 + \dfrac{9}{10} = 15{,}9$.

@ejercicio
id: ar-razones-e05
nivel: 2
@q
Cinco empleados de una tienda en Huancayo ganan en promedio S/ 1 200. Si se contrata a un sexto empleado, el sueldo promedio sube a S/ 1 250. ¿Cuál es el sueldo del nuevo empleado?
@opts
A) 1 450
B) 1 250
C) 1 500
D) 1 300
E) 1 600
@ans C
@idea
Cuando entra alguien al grupo se trabaja con la **suma total**: suma $=$ promedio $\times$ cantidad, antes y después.
@trad
Suma de sueldos de los 5: $1\,200 \cdot 5 = 6\,000$.

Suma con los 6: $1\,250 \cdot 6 = 7\,500$.

Sueldo del nuevo: $7\,500 - 6\,000 = 1\,500$.

**Respuesta: S/ 1 500 (C).**
@fast
El nuevo gana S/ 50 más que el promedio nuevo (1 250) por cada uno de los 5 anteriores que quedaron S/ 50 abajo: $1\,250 + 5 \cdot 50 = 1\,500$.

@ejercicio
id: ar-razones-e06
nivel: 2
@q
Un microbús va de Huancayo a Jauja a 40 km/h y regresa por la misma carretera a 60 km/h. ¿Cuál es su velocidad media en todo el viaje?
@opts
A) 48 km/h
B) 50 km/h
C) 49 km/h
D) 45 km/h
E) 52 km/h
@ans A
@idea
Misma distancia en ida y vuelta con velocidades distintas: el promedio correcto es la **media armónica**, no la aritmética. Tarjeta **Media geométrica y media armónica**.
@trad
La velocidad media es distancia total entre tiempo total. Sea $d$ la distancia de ida.

Tiempo de ida: $\dfrac{d}{40}$; tiempo de vuelta: $\dfrac{d}{60}$. Total: $d\left(\dfrac{1}{40} + \dfrac{1}{60}\right) = d \cdot \dfrac{5}{120} = \dfrac{d}{24}$.

Distancia total: $2d$. Entonces $v = \dfrac{2d}{d/24} = 48$ km/h.

**Respuesta: 48 km/h (A).** El 50 es el promedio aritmético: error típico.
@fast
Media armónica de dos velocidades: $\dfrac{2 \cdot 40 \cdot 60}{40 + 60} = \dfrac{4\,800}{100} = 48$.

@ejercicio
id: ar-razones-e07
nivel: 3
@q
Tres números positivos $a$, $b$ y $c$ cumplen $\dfrac{a}{b} = \dfrac{b}{c} = \dfrac{3}{2}$. Si $a + b + c = 190$, halla $b$.
@opts
A) 40
B) 90
C) 60
D) 50
E) 70
@ans C
@idea
Es una **razón continua**: cada término es $\dfrac{3}{2}$ del siguiente. Se expresan $a$ y $b$ en función de $c$ (o todos con una constante $k$) y se usa la suma.
@trad
De $\dfrac{b}{c} = \dfrac{3}{2}$ se tiene $b = \dfrac{3}{2}c$. De $\dfrac{a}{b} = \dfrac{3}{2}$ se tiene $a = \dfrac{3}{2}b = \dfrac{9}{4}c$.

Para evitar fracciones, toma $c = 4k$. Entonces $b = 6k$ y $a = 9k$.

Suma: $9k + 6k + 4k = 19k = 190$, entonces $k = 10$.

Así $a = 90$, $b = 60$ y $c = 40$. Comprobación: $\dfrac{90}{60} = \dfrac{60}{40} = \dfrac{3}{2}$.

**Respuesta: 60 (C).** El 90 es $a$ y el 40 es $c$.
@fast
En una continua con razón $\dfrac{3}{2}$, los términos son proporcionales a $3^2 : 3 \cdot 2 : 2^2 = 9 : 6 : 4$. La suma de partes es 19 y $\dfrac{190}{19} = 10$. El término del medio vale $6 \cdot 10 = 60$.

@ejercicio
id: ar-razones-e08
nivel: 3
@q
La media aritmética de dos números es 10 y su media armónica es 6,4. Halla la diferencia positiva entre los números.
@opts
A) 6
B) 8
C) 10
D) 12
E) 16
@ans D
@idea
Para dos números $\text{MG}^2 = \text{MA} \cdot \text{MH}$. Con ello se obtiene el producto $ab$; la suma sale de la MA. Con suma y producto se halla la diferencia.
@trad
De $\text{MA} = 10$: $a + b = 20$.

De $\text{MH} = \dfrac{2ab}{a + b} = 6{,}4$: $\dfrac{2ab}{20} = 6{,}4$, entonces $ab = 64$.

Usa la identidad $(a - b)^2 = (a + b)^2 - 4ab = 400 - 256 = 144$. Entonces $a - b = 12$.

Los números son 16 y 4. Comprobación: $\text{MA} = 10$, $\text{MH} = \dfrac{2 \cdot 64}{20} = 6{,}4$.

**Respuesta: 12 (D).**
@fast
$\text{MG}^2 = \text{MA} \cdot \text{MH} = 10 \cdot 6{,}4 = 64$, entonces $\text{MG} = 8$ y $ab = 64$. Dos números con suma 20 y producto 64: busca factores de 64 que sumen 20: $4 \cdot 16$. La diferencia es $16 - 4 = 12$.
