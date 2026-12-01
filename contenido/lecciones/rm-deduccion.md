@leccion rm-deduccion
titulo: Razonamiento deductivo: parentescos, verdades y mentiras, calendarios y cortes
resumen: Aprenderás a resolver con orden los problemas de parentescos, de «quién dice la verdad», de días de la semana y de cortes, estacas y pastillas, que se repiten casi todos los años en el examen de la UNCP.
prerrequisitos: nv-enteros, rm-orden

@examen
Estas preguntas no piden fórmulas: piden **orden y paciencia**. En la UNCP se repiten cuatro modelos:

- **Parentescos.** «¿Qué es para mí el hijo de la hermana de mi padre?» o «¿cuál es el mínimo número de personas en la reunión?» (2023-I y 2022 Primera Selección).
- **Días y calendarios.** Frases encadenadas como «el ayer de pasado mañana» o «¿qué día de la semana será tal fecha del año siguiente?» (2023, 2022, 2021-I y 2021-II).
- **Verdades y mentiras.** Varias personas hablan, algunas mienten y hay que decir quién hizo algo.
- **Cortes, estacas y pastillas.** Preguntan «cuánto tiempo» o «cuántos cortes»; la trampa es contar piezas en vez de cortes o intervalos.

Quien practica estos cuatro modelos casi nunca falla: el truco es siempre **dibujar o tabular** antes de contestar.

@teoria Parentescos: de adentro hacia afuera
Para leer una frase de parentescos, empieza por **el final de la frase y avanza hacia el principio**, o por «yo» y sigue cada eslabón. Dibuja un pequeño árbol: arriba los mayores, abajo los menores.

| Relación | Nombre |
|---|---|
| Padre o madre de mi padre / madre | Abuelo / abuela |
| Hermano de mi padre o de mi madre | Tío |
| Hijo de mi tío | Primo |
| Hijo de mi hermano | Sobrino |
| Hijo de mi hijo | Nieto |
| Esposo(a) de mi hermano(a) | Cuñado(a) |
| Padre o madre de mi esposo(a) | Suegro(a) |
| Hijo de mi esposa pero no mío | Hijastro |

> **Ejemplo:** «el hijo de la hermana de mi padre». La hermana de mi padre es mi tía; el hijo de mi tía es mi **primo**.

> **Truco:** «**el hijo único de mi madre**» soy yo (si soy varón). «El padre de mi hijo» es yo mismo, y «la madre de mi hija» es mi esposa.

> **Ojo:** «hermano» incluye a hermanos de padre **o** de madre; si el enunciado no lo aclara, no te inventes medios hermanos.

@teoria Mínimo número de personas
En una reunión, **una misma persona puede cumplir varios papeles a la vez**: puede ser hija, madre y abuela. Para hallar el **mínimo** de personas, hay que hacer que cada persona cubra la mayor cantidad de papeles posibles. Se colocan los papeles en una **línea de generaciones** (abuelo → padre → hijo) y se agregan personas solo cuando es imposible evitarlo.

> **Ejemplo:** una reunión tiene 2 padres, 2 hijos, 1 abuelo y 1 nieto. Con tres personas, A (abuelo), B (hijo de A) y C (hijo de B):
>
> - Padres: A y B (2). Hijos: B y C (2). Abuelo: A (1). Nieto: C (1).
>
> Mínimo: **3 personas**, no 6.

Regla útil: en una **línea directa** de $k$ personas (sin hermanos ni parejas) hay $k-1$ padres, $k-1$ hijos y $k-2$ abuelos o nietos. Si los papeles que se piden exigen más hijos que padres, aparecen **hermanos**.

> **Ojo:** una persona puede ser «padre» e «hijo» a la vez, pero respecto de **personas distintas**: nunca puede ser padre de sí misma ni abuelo de su propio padre.

@teoria Verdades y mentiras
En estos problemas varias personas hacen afirmaciones y se sabe cuántas dicen la verdad o cuántas mienten. El método es de **prueba y contradicción**:

1. Supón que una persona es la culpable (o que una afirmación es verdadera).
2. Evalúa lo que dijo cada uno con esa suposición: V o F.
3. Cuenta si se cumple la condición del enunciado (por ejemplo, «solo uno miente»).
4. Si no se cumple, descarta la suposición y prueba otra. Quien quede sin contradicción es la respuesta.

Conviene armar una **tabla**: una fila por sospechoso y una columna por afirmación.

> **Ejemplo:** Ana dice «Fue Beto» y Beto dice «Yo no fui». Solo uno miente. Si Beto es culpable: Ana dice verdad, Beto miente (1 mentiroso: sirve). Si Ana es culpable: Ana miente y Beto dice verdad (1 mentiroso: sirve también). Dos soluciones: el enunciado debe traer más datos. Por eso hay que verificar **todas** las suposiciones.

> **Truco:** si dos afirmaciones se **contradicen** (una dice «sí» y la otra «no» sobre el mismo hecho), una de las dos es verdadera y la otra falsa. Eso ya fija cuántos dicen la verdad entre ellas.

@teoria Días y calendarios
Los días se repiten cada 7. Las palabras clave se miden en días a partir de **hoy**:

| Expresión | Posición respecto de hoy |
|---|---|
| Anteayer | $-2$ |
| Ayer | $-1$ |
| Hoy | $0$ |
| Mañana | $+1$ |
| Pasado mañana | $+2$ |

«El ayer de pasado mañana» se calcula **desde adentro**: pasado mañana es $+2$, su ayer es $+2-1 = +1$, es decir, **mañana**.

> **Ejemplo:** «el mañana de anteayer»: anteayer es $-2$; su mañana es $-2+1 = -1$: es **ayer**.

Para saltos largos se usa el **resto de la división entre 7**:

- $d$ días después de un día dado avanzas $d \bmod 7$ días de la semana.
- Un año común tiene $365 = 52\cdot 7 + 1$ días: la misma fecha del año siguiente cae **un día más tarde**.
- Un año bisiesto tiene $366 = 52\cdot 7 + 2$ días: si entre las dos fechas cae un 29 de febrero, se avanzan **dos** días.

> **Ejemplo:** si hoy es martes, dentro de 100 días será: $100 = 14\cdot 7 + 2$, avanzas 2 días: **jueves**.

> **Ojo:** el 29 de febrero solo cuenta si está **entre** las dos fechas del problema.

@teoria Cortes, estacas y pastillas
Aquí la trampa es el error de «uno más o uno menos». Piensa en los **espacios** y en los **extremos**.

- **Cortes en una línea:** si cortas un objeto en $n$ trozos, haces $n - 1$ cortes.

  > **Ejemplo:** una soga de 20 m en trozos de 4 m: 5 trozos, **4 cortes**.

- **Estacas en una línea con extremos:** número de estacas = número de **espacios** + 1.

  > **Ejemplo:** 100 m con estacas cada 10 m: 10 espacios y $10 + 1 = 11$ estacas.

- **Estacas en un cerco cerrado** (perímetro): estacas = espacios, porque la última se junta con la primera. Con perímetro $P$ y separación $d$: $\dfrac{P}{d}$.

  > **Ejemplo:** un cerco de 40 m con estacas cada 5 m lleva $\dfrac{40}{5} = 8$ estacas.

- **Pastillas y campanadas:** el tiempo se mide entre la primera y la última. Con $N$ tomas separadas $t$ horas hay $N - 1$ intervalos y el tratamiento dura $(N-1)\,t$ horas.

  > **Ejemplo:** un reloj da 3 campanadas en 4 segundos. Hay 2 intervalos de 2 s cada uno. Para 6 campanadas: 5 intervalos $\Rightarrow$ $5\cdot 2 = 10$ s.

@formulas
- $n$ trozos $\Rightarrow$ $n - 1$ cortes.
- Estacas en línea $=$ espacios $+ 1$; en cerco cerrado $=$ espacios $= \dfrac{P}{d}$.
- Tiempo de $N$ tomas o campanadas: $(N-1)\cdot t$.
- Ayer $= -1$, anteayer $= -2$, mañana $= +1$, pasado mañana $= +2$.
- Año común: $+1$ día de la semana; año bisiesto (si incluye el 29 de febrero): $+2$.
- Saltos de $d$ días: avanza $d \bmod 7$.
- Línea directa de $k$ personas: $k-1$ padres, $k-1$ hijos, $k-2$ abuelos y $k-2$ nietos.

@errores
- Contar trozos en vez de cortes (el 1 de diferencia).
- Usar «espacios + 1» en un cerco cerrado: ahí las estacas son igual a los espacios.
- Resolver «el ayer de pasado mañana» de izquierda a derecha en vez de desde adentro.
- Olvidar que 29 de febrero agrega un día más; o sumarlo cuando no está entre las fechas.
- En parentescos, saltarse un eslabón («la hermana del hijo de mi madre» no es «mi hermana» si el hijo no soy yo).
- En verdades y mentiras, dejar de probar a todos los sospechosos al encontrar el primero que «parece» servir.
- Sumar los papeles de la reunión (2 + 2 + 1 + 1) en vez de hallar cuántas personas los cubren.

@ejemplo De la teoría al ejercicio: parentescos
@q
Raúl señala a un joven y dice: «El padre de ese joven es el hijo único de mi madre». ¿Qué parentesco tiene el joven con Raúl?
@idea
Se aplica la tarjeta **Parentescos: de adentro hacia afuera**. La frase «hijo único de mi madre» identifica a Raúl mismo: es lo que delata el problema.
@trad
Empieza por el final de la frase: «el hijo único de mi madre». Que sea «único» significa que mi madre solo tiene un hijo, y ese hijo soy yo, Raúl.

Entonces «el padre de ese joven» es Raúl.

Si el padre del joven es Raúl, el joven es **hijo de Raúl**.

**Respuesta: el joven es su hijo.**
@fast
Reemplaza «hijo único de mi madre» por «yo». La frase queda «el padre de ese joven es yo»: el joven es mi hijo.

@ejemplo De la teoría al ejercicio: días encadenados
@q
Si el mañana del pasado mañana de hoy es sábado, ¿qué día fue ayer?
@idea
Se aplica la tarjeta **Días y calendarios**: cada palabra es un número ($+1$, $+2$, $-1$) y se calcula todo desde hoy.
@trad
«Pasado mañana de hoy» es $+2$. Su mañana es $+2+1 = +3$.

Entonces hoy $+3$ es sábado. Retrocede 3 días desde el sábado: viernes ($+2$), jueves ($+1$), miércoles (hoy).

Hoy es miércoles, así que ayer fue **martes**.

**Respuesta: martes.**
@fast
Suma los números de la frase: $+2+1 = +3$. «Ayer» es $-1$. De hoy $+3$ a ayer $-1$ hay 4 días: sábado $-4$ = martes.

@ejemplo De la teoría al ejercicio: quién tiene la llave
@q
Mario, Nelly y Óscar saben que uno de ellos guarda la llave del laboratorio. Mario dice: «Yo la tengo». Nelly dice: «Mario miente». Óscar dice: «Yo no la tengo». Si solo uno dice la verdad, ¿quién tiene la llave?
@idea
Es el modelo de **Verdades y mentiras**: se supone un sospechoso a la vez y se cuenta cuántas afirmaciones resultan verdaderas.
@trad
Arma la tabla con cada suposición (V = verdadera, F = falsa):

| Si la tiene… | Mario: «Yo la tengo» | Nelly: «Mario miente» | Óscar: «Yo no la tengo» | N.º de V |
|---|---|---|---|---|
| Mario | V | F | V | 2 |
| Nelly | F | V | V | 2 |
| Óscar | F | V | F | 1 |

Solo cuando Óscar tiene la llave se cumple que hay **una sola** afirmación verdadera.

**Respuesta: Óscar.**
@fast
Las afirmaciones de Mario y Nelly se contradicen (si una es V, la otra es F). Entonces ya hay exactamente una verdadera entre ellas, y la de Óscar debe ser **falsa**: «Yo no la tengo» es falsa, luego Óscar la tiene.

@ejercicio
id: rm-deduccion-e01
nivel: 1
diag: si
@q
¿Qué parentesco tiene conmigo el hijo de la hermana de mi padre?
@opts
A) Sobrino
B) Tío
C) Primo
D) Hermano
E) Abuelo
@ans C
@idea
Parentescos: se lee la frase eslabón por eslabón desde adentro. «Hermana de mi padre» es la primera pista: es mi tía.
@trad
La hermana de mi padre es mi tía. El hijo de mi tía es mi primo.

**Respuesta: primo (C).** El hijo de **mi** hermano sería sobrino (A).

@ejercicio
id: rm-deduccion-e02
nivel: 1
@q
Si el anteayer de mañana fue martes, ¿qué día es el pasado mañana de ayer?
@opts
A) Miércoles
B) Viernes
C) Martes
D) Jueves
E) Lunes
@ans D
@idea
Se usa la tabla de **Días y calendarios**: anteayer $=-2$, mañana $=+1$, ayer $=-1$ y pasado mañana $=+2$. Se resuelve desde adentro.
@trad
«El anteayer de mañana» es $+1-2 = -1$: es **ayer**. Entonces ayer fue martes y hoy es miércoles.

«El pasado mañana de ayer» es $-1+2 = +1$: es **mañana**. Mañana es jueves.

**Respuesta: jueves (D).**
@fast
Ambas frases se reducen a un solo número: la primera da $-1$ y la segunda da $+1$. Si $-1$ es martes, $+1$ es dos días después: jueves.

@ejercicio
id: rm-deduccion-e03
nivel: 2
diag: si
@q
Una varilla de acero de 24 m se corta en trozos de 3 m cada uno. Si cada corte demora 2 minutos, ¿cuántos minutos se necesitan para cortarla completa?
@opts
A) 16
B) 14
C) 12
D) 21
E) 18
@ans B
@idea
Cortes: la varilla en $n$ trozos necesita $n - 1$ cortes. Es el error de «uno menos» de la tarjeta **Cortes, estacas y pastillas**.
@trad
Número de trozos: $\dfrac{24}{3} = 8$.

Número de cortes: $8 - 1 = 7$.

Tiempo: $7 \times 2 = 14$ minutos.

**Respuesta: 14 minutos (B).** Si cuentas 8 cortes sale 16 (A), el error típico.

@ejercicio
id: rm-deduccion-e04
nivel: 2
@q
Un agricultor de Concepción cerca un terreno rectangular de 30 m de largo y 20 m de ancho. Coloca una estaca en cada esquina y otras cada 5 m a lo largo de todo el perímetro. ¿Cuántas estacas usa?
@opts
A) 21
B) 18
C) 24
D) 20
E) 19
@ans D
@idea
El cerco es **cerrado**: en un perímetro las estacas son tantas como espacios (tarjeta **Cortes, estacas y pastillas**).
@trad
Perímetro: $2(30 + 20) = 100$ m.

Espacios de 5 m: $\dfrac{100}{5} = 20$.

En un cerco cerrado hay una estaca por espacio, así que son 20 estacas. Las esquinas quedan con estaca porque 30 y 20 son múltiplos de 5.

**Respuesta: 20 estacas (D).** La alternativa 21 sale de aplicar «espacios + 1» como si el cerco fuera una línea.
@fast
Cada lado lleva estacas cada 5 m: $30 \div 5 = 6$ espacios y $20 \div 5 = 4$ espacios. En total $2(6 + 4) = 20$ espacios, y en cerco cerrado, 20 estacas.

@ejercicio
id: rm-deduccion-e05
nivel: 2
@q
Una médica de Huancayo receta a un paciente una pastilla cada 8 horas, 12 pastillas en total. Si el lunes toma la primera a las 6 a. m., ¿cuándo toma la última?
@opts
A) Viernes a las 6 a. m.
B) Jueves a las 6 a. m.
C) Miércoles a las 10 p. m.
D) Jueves a las 2 p. m.
E) Jueves a las 10 p. m.
@ans E
@idea
Con $N$ tomas hay $N - 1$ intervalos, según la tarjeta **Cortes, estacas y pastillas**: el tiempo se mide desde la primera hasta la última.
@trad
Intervalos entre las 12 pastillas: $12 - 1 = 11$.

Tiempo: $11 \times 8 = 88$ horas.

Pasa a días: $88 = 3 \cdot 24 + 16$, es decir, 3 días y 16 horas.

Lunes 6 a. m. $+ 3$ días $=$ jueves 6 a. m. $+ 16$ h $=$ jueves 10 p. m.

**Respuesta: jueves a las 10 p. m. (E).** Con $12 \times 8 = 96$ horas saldría el viernes a las 6 a. m. (A), error de contar tomas en vez de intervalos.

@ejercicio
id: rm-deduccion-e06
nivel: 2
@q
Ana, Beto y Carlos son los únicos que estuvieron en un salón donde se rompió una ventana. Ana dice: «Fue Beto». Beto dice: «Fue Carlos». Carlos dice: «Yo no fui». Si solo uno de ellos miente, ¿quién rompió la ventana?
@opts
A) Ana
B) Carlos
C) Ana o Carlos
D) Ninguno
E) Beto
@ans E
@idea
Verdades y mentiras: se supone cada culpable y se cuenta cuántos mienten. Solo sirve el que deja **exactamente un** mentiroso.
@trad
Arma la tabla (V dice verdad, F miente):

| Culpable | Ana: «Fue Beto» | Beto: «Fue Carlos» | Carlos: «Yo no fui» | N.º de mentirosos |
|---|---|---|---|---|
| Ana | F | F | V | 2 |
| Beto | V | F | V | 1 |
| Carlos | F | V | F | 2 |

Solo con Beto como culpable hay un único mentiroso (el propio Beto).

**Respuesta: Beto (E).**
@fast
Ana y Beto se contradicen al señalar a personas distintas: al menos uno de ellos miente. Como solo uno miente, Carlos dice la verdad: «Yo no fui». Entonces la culpa es de Ana o de Beto; si fuera Ana, Ana y Beto mentirían a la vez. Queda Beto.

@ejercicio
id: rm-deduccion-e07
nivel: 3
@q
En un almuerzo familiar están presentes un abuelo, 2 padres, 3 hijos y un nieto. ¿Cuál es el mínimo número de personas en el almuerzo? (Solo se consideran los parentescos de sangre entre los presentes.)
@opts
A) 7
B) 3
C) 5
D) 4
E) 6
@ans D
@idea
Se usa **Mínimo número de personas**: cada persona debe cumplir varios papeles a la vez. El dato que obliga a agregar a alguien es «3 hijos», porque hace falta que haya tres personas que sean hijos de alguien presente.
@trad
Con una línea directa A (abuelo), P (hijo de A, padre), N (hijo de P, nieto) se cubren: abuelo (A), padres (A y P), nieto (N). Los hijos son P y N: solo 2.

Faltan hijos. Los 3 hijos son 3 personas distintas y el abuelo A no puede ser uno de ellos (es el padre de uno de ellos). Entonces hacen falta al menos 4 personas.

Agrega una persona Q, otro hijo de A (hermano de P). Ahora: padres A y P (2), hijos P, Q y N (3), abuelo A (1) y nieto N (1).

Mínimo: 4 personas.

**Respuesta: 4 (D).** Sumar 1 + 2 + 3 + 1 = 7 (A) es el error de no reutilizar personas.
@fast
Los 3 hijos son 3 personas distintas, y ninguna de ellas puede ser el abuelo, que es el padre de uno de ellos. Entonces hacen falta al menos $3 + 1 = 4$, y con 4 alcanza.

@ejercicio
id: rm-deduccion-e08
nivel: 3
@q
El 28 de julio de 2027 fue miércoles. Si 2028 es año bisiesto, ¿qué día de la semana será el 28 de julio de 2028?
@opts
A) Miércoles
B) Jueves
C) Sábado
D) Domingo
E) Viernes
@ans E
@idea
Calendario con salto de un año: entre el 28 de julio de 2027 y el 28 de julio de 2028 está el 29 de febrero de 2028, así que el año tiene 366 días (tarjeta **Días y calendarios**).
@trad
Días entre las dos fechas: 366.

Divide entre 7: $366 = 52 \cdot 7 + 2$. El resto es 2.

Avanza 2 días desde el miércoles: jueves, viernes.

**Respuesta: viernes (E).** Si olvidas el 29 de febrero avanzas solo 1 día y sale jueves (B).
@fast
Año común, la misma fecha avanza 1 día. Año bisiesto cuyo 29 de febrero queda entre las fechas, avanza 2 días: miércoles $+2$ = viernes.
