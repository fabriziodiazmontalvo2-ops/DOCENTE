@ejercicio
id: rm-orden-r01
tema: rm-orden
nivel: 3
@q
Seis personas (Ana, Beto, Carla, Darío, Elsa y Fito) hacen cola para comprar entradas. Carla está delante de Ana, con exactamente dos personas entre ellas. Beto está inmediatamente detrás de Darío. Elsa está delante de Darío. Fito está junto a Ana. Carla no es la primera de la cola. ¿Cuántas personas hay entre Elsa y Fito?
@opts
A) 1
B) 2
C) 3
D) 4
E) 5
@ans D
@idea
Se aplica **Ordenamiento lineal en fila**: los datos «con exactamente dos personas entre ellas» y «inmediatamente detrás de» arman bloques de lugares fijos que se prueban en la fila de 6 lugares.
@pista
El bloque Carla – _ – _ – Ana ocupa cuatro lugares seguidos: solo puede empezar en el lugar 1, 2 o 3.
@trad
Numera los lugares del 1 al 6. Carla y Ana forman el bloque C _ _ A (cuatro lugares), que empieza en el lugar 1, 2 o 3. Como Carla no es la primera, empieza en el 2 o en el 3.

Si Carla está en el 3, Ana está en el 6 y Fito en el 5. Quedan los lugares 1, 2 y 4 para Beto, Darío y Elsa. Beto y Darío deben estar pegados (Darío, luego Beto), lo que solo permite los lugares 1 y 2; entonces Elsa quedaría en el 4, detrás de Darío, y eso contradice «Elsa delante de Darío». No sirve.

Si Carla está en el 2, Ana está en el 5. Fito está en el 4 o en el 6. Con Fito en el 4 quedan los lugares 1, 3 y 6 y no hay dos seguidos para Darío y Beto: no sirve. Con Fito en el 6 quedan 1, 3 y 4: Darío en el 3, Beto en el 4 y Elsa en el 1.

La cola es: Elsa, Carla, Darío, Beto, Ana, Fito. Entre Elsa (lugar 1) y Fito (lugar 6) hay $6-1-1=4$ personas.

**Respuesta: 4 (D).**
@fast
Prueba el bloque de Carla y Ana (el más rígido) en sus dos posiciones posibles: solo el que deja dos lugares seguidos libres para «Darío–Beto» funciona. Eso fija a Elsa primera y a Fito último, y entre los extremos de una fila de 6 siempre hay 4 personas.

@ejercicio
id: rm-orden-r02
tema: rm-orden
nivel: 5
@q
Ocho amigos (Ana, Beto, Carla, Diego, Elena, Fabio, Gina y Hugo) se sientan alrededor de una mesa redonda con ocho asientos igualmente espaciados, mirando al centro. Carla está frente a Ana. Ana es la segunda persona a la derecha de Beto (hay un asiento entre ellos). Diego está junto a Carla. Elena está frente a Beto. Elena está inmediatamente a la derecha de Fabio. Gina está inmediatamente a la derecha de Elena. Gina está frente a Hugo. ¿Quién está inmediatamente a la izquierda de Beto?
@opts
A) Diego
B) Hugo
C) Gina
D) Fabio
E) Carla
@ans A
@idea
Se aplica **Ordenamiento circular: la mesa redonda**: con 8 asientos, «frente a» es $\pm 4$, «a la derecha» es $+1$ y «a la izquierda» es $-1$. El dato «segunda persona a la derecha» es un salto de $+2$.
@pista
Fija a Ana en el asiento 0 y coloca primero los datos «frente a», que son exactos.
@trad
Ana en el asiento 0. Carla, frente a Ana, en el 4.

Ana es la segunda a la derecha de Beto: Ana $=$ Beto $+2$, luego Beto está en el asiento $0-2=6$.

Elena está frente a Beto: asiento $6+4=10\equiv 2$. Fabio está inmediatamente a la izquierda de Elena: asiento 1. Gina está a la derecha de Elena: asiento 3.

Hugo está frente a Gina: asiento $3+4=7$. El único asiento libre es el 5, que corresponde a Diego (y está junto a Carla, como pide el dato).

| Asiento | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Persona | Ana | Fabio | Elena | Gina | Carla | Diego | Beto | Hugo |

A la izquierda de Beto (asiento 6) está el asiento $6-1=5$: Diego.

**Respuesta: Diego (A).**
@fast
Basta la cadena de asientos: Ana 0, Beto 6, Elena 2 (frente a Beto), Fabio 1, Gina 3. Quien queda a la izquierda de Beto es el asiento 5, y el único que no ocupan los frentes ni la cadena es Diego, que además está junto a Carla (asiento 4).

@ejercicio
id: rm-orden-r03
tema: rm-orden
nivel: 6
@q
Cinco amigos (Ana, Beto, Carla, Darío y Elsa) se sientan en una banca de cinco asientos numerados del 1 al 5 de izquierda a derecha. Cada uno estudia una carrera distinta (Medicina, Derecho, Ingeniería, Economía y Educación) y proviene de una ciudad distinta (Huancayo, Jauja, Tarma, Satipo y Concepción). Se sabe que:

- Ana ocupa el asiento central y es de Huancayo.
- El de Medicina se sienta inmediatamente a la izquierda de Ana y el de Derecho, inmediatamente a su derecha.
- Los que estudian Economía y Educación ocupan los dos extremos de la banca.
- Carla estudia Medicina, y el de Jauja también.
- El de Satipo estudia Derecho.
- El de Tarma está en un extremo, pero no estudia Educación.
- Beto está junto a Ana y a la derecha de Darío.
- Elsa estudia Educación.

¿Qué estudia Darío y de qué ciudad es?
@opts
A) Educación – Tarma
B) Economía – Concepción
C) Economía – Tarma
D) Derecho – Satipo
E) Ingeniería – Huancayo
@ans C
@idea
Se aplica **Cuadro de decisiones**: tres atributos por persona (asiento, carrera, ciudad) se llenan en una tabla, y cada dato «es el de…» identifica a una misma persona con dos atributos a la vez. Primero se usan los datos que fijan asientos.
@pista
Arma una tabla con los asientos 1 a 5 y ubica primero a Ana, al de Medicina y al de Derecho.
@trad
Ana está en el asiento 3. Medicina está en el 2 y Derecho en el 4. Economía y Educación están en los extremos (1 y 5), así que Ingeniería queda en el 3: Ana estudia Ingeniería.

Carla estudia Medicina: Carla está en el asiento 2. El de Jauja también estudia Medicina: Carla es de Jauja.

Beto está junto a Ana, o sea en el 2 o en el 4; el 2 es de Carla, luego Beto está en el 4: estudia Derecho, y como el de Satipo estudia Derecho, Beto es de Satipo.

Darío y Elsa ocupan los extremos 1 y 5. Beto (asiento 4) está a la derecha de Darío: si Darío estuviera en el 5, Beto quedaría a su izquierda, así que Darío está en el 1. Entonces Darío está en el 1 y Elsa en el 5. Elsa estudia Educación, por lo que Darío estudia Economía.

El de Tarma está en un extremo y no estudia Educación: es el del asiento 1, o sea Darío. Elsa es de Concepción.

| Asiento | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Persona | Darío | Carla | Ana | Beto | Elsa |
| Carrera | Economía | Medicina | Ingeniería | Derecho | Educación |
| Ciudad | Tarma | Jauja | Huancayo | Satipo | Concepción |

**Respuesta: Economía – Tarma (C).**
@fast
Llena primero la fila de asientos: 3 = Ana, 2 = Carla (Medicina), 4 = Beto (Derecho). Los extremos son Darío y Elsa; «Beto a la derecha de Darío» manda a Darío al asiento 1. Elsa (Educación) en el 5 deja Economía para Darío, y Tarma es el extremo que no estudia Educación.

@ejercicio
id: rm-orden-r04
tema: rm-orden
nivel: 6
@q
Siete amigos se sientan alrededor de una mesa circular con siete asientos igualmente espaciados, mirando al centro. Todos tienen edades distintas y se sabe que:

- Ana es la menor de todos.
- Cada uno de los demás es mayor que la persona que está inmediatamente a su izquierda.
- Diego es el mayor.
- Gina es mayor que Fabio, pero menor que Beto.
- Entre Carla y Elena, en orden de edad, hay exactamente tres personas, y Carla es la menor de las dos.

¿Quién está sentado inmediatamente a la derecha de Gina?
@opts
A) Elena
B) Beto
C) Diego
D) Fabio
E) Carla
@ans B
@idea
Se combinan **Ordenamiento lineal: cadenas de comparaciones** y **Ordenamiento circular: la mesa redonda**. La regla «cada uno es mayor que el de su izquierda» convierte el orden de edades en el orden de los asientos, así que las comparaciones de edad dan la posición.
@pista
Numera los asientos $0,1,\dots,6$ en sentido antihorario desde Ana: la edad crece con el número de asiento.
@trad
Ana (la menor) está en el asiento 0. El asiento 1 es el de la persona inmediatamente a su derecha, que es mayor que Ana (la izquierda de ese asiento es Ana). Lo mismo pasa en cada paso: al avanzar un asiento a la derecha la edad aumenta. Así, el asiento $k$ tiene la persona de edad $k+1$ (de menor a mayor). El mayor, Diego, está en el asiento 6.

Entre Carla y Elena, en edad, hay tres personas: Elena $=$ Carla $+4$. Con Diego en el 6, Carla puede estar en el 1 o en el 2; si estuviera en el 2, Elena estaría en el 6, que es de Diego. Luego Carla está en el 1 y Elena en el 5.

Quedan Fabio, Gina y Beto para los asientos 2, 3 y 4, con Fabio $<$ Gina $<$ Beto: Fabio en el 2, Gina en el 3 y Beto en el 4.

| Asiento | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Persona | Ana | Carla | Fabio | Gina | Beto | Elena | Diego |

A la derecha de Gina (asiento 3) está el asiento 4: Beto.

**Respuesta: Beto (B).**
@fast
El orden de edad es el orden de la mesa: Ana, …, Diego. «Tres personas entre Carla y Elena» solo cabe como asientos 1 y 5 (con Diego en 6). La cadena Fabio $<$ Gina $<$ Beto llena los asientos 2, 3 y 4; a la derecha de Gina, el siguiente es Beto.
