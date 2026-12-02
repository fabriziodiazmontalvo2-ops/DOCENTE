@ejercicio
id: rm-deduccion-r01
tema: rm-deduccion
nivel: 3
@q
Respecto del hijo de mi hijo, ¿qué es el único hermano de la suegra de mi hijo?
@opts
A) Su tío
B) Su tío abuelo
C) Su primo
D) Su abuelo
E) Su bisabuelo
@ans B
@idea
Se aplica **Parentescos: de adentro hacia afuera**: se resuelve primero lo más interno («la suegra de mi hijo») y luego se mide cada parentesco desde la persona final (el hijo de mi hijo, mi nieto).
@pista
Identifica quién es la suegra de mi hijo: la madre de su esposa.
@trad
La esposa de mi hijo es mi nuera, y su madre es la suegra de mi hijo. El hijo de mi hijo (y de su esposa) es mi nieto, y su madre es mi nuera.

Entonces la suegra de mi hijo es la **madre de la madre** de mi nieto, es decir, su abuela materna.

El único hermano de esa abuela es el hermano de la abuela de mi nieto: su **tío abuelo**.

**Respuesta: Su tío abuelo (B).**
@fast
Cuenta generaciones desde el nieto: madre (1), madre de la madre (2), hermano de esa señora: sube un nivel y se vuelve «hermano de abuela» = tío abuelo.

@ejercicio
id: rm-deduccion-r02
tema: rm-deduccion
nivel: 5
@q
Un año bisiesto tuvo 53 domingos y 53 lunes. ¿Qué día de la semana cayó el 28 de julio de ese año?
@opts
A) Jueves
B) Viernes
C) Domingo
D) Lunes
E) Sábado
@ans E
@idea
Se aplica **Días y calendarios**: un año bisiesto tiene $366=52\cdot 7+2$ días, así que hay dos días de la semana que se repiten 53 veces y son exactamente los dos primeros del año. El dato «53 domingos y 53 lunes» fija el día en que empezó el año.
@pista
Los días que aparecen 53 veces son el primero y el segundo del año.
@trad
$366 = 52\cdot 7 + 2$: sobran 2 días, que son los dos primeros del año. Para que haya 53 domingos y 53 lunes, el 1 de enero fue domingo y el 2 de enero lunes.

Días transcurridos hasta el 28 de julio (año bisiesto): enero 31, febrero 29, marzo 31, abril 30, mayo 31 y junio 30 suman 182; con los 28 de julio, el 28 de julio es el día número $182+28=210$ del año.

Desde el 1 de enero (domingo) hay $210-1=209$ días. $209 = 7\cdot 29 + 6$, así que el día cae 6 lugares después del domingo: sábado.

**Respuesta: Sábado (E).**
@fast
El día 210 del año es múltiplo de 7. Si el día 1 es domingo, el día 7 es sábado, y todos los múltiplos de 7 caen sábado. El 28 de julio es el día 210: sábado.

@ejercicio
id: rm-deduccion-r03
tema: rm-deduccion
nivel: 6
@q
Una ventana del colegio fue rota por uno de cinco estudiantes: Ana, Beto, Carla, Dora o Edu. Cada uno declaró:

- Ana: «El culpable es Beto o Carla».
- Beto: «Yo no fui; fue Dora».
- Carla: «Ana está mintiendo».
- Dora: «Lo que dice Beto es verdad».
- Edu: «Carla dice la verdad y yo no fui».

Si exactamente dos de las cinco declaraciones son verdaderas, ¿quién rompió la ventana?
@opts
A) Ana
B) Beto
C) Carla
D) Dora
E) Edu
@ans A
@idea
Se aplica **Verdades y mentiras**: no se prueba culpable por culpable, sino que se aprovechan las declaraciones que dependen unas de otras (Dora repite a Beto; Carla contradice a Ana) para contar cuántas verdades caben.
@pista
Dora y Beto siempre son ambos verdaderos o ambos falsos; Ana y Carla siempre son una verdadera y una falsa.
@trad
Dora afirma lo mismo que Beto: ambos dicen la verdad o ambos mienten. Carla contradice a Ana: exactamente una de las dos dice la verdad.

Si Beto y Dora dijeran la verdad, serían dos verdades, más una de Ana o Carla: ya son tres. No puede ser. Luego Beto y Dora mienten.

Entonces las dos verdades están entre Ana, Carla y Edu. Ana y Carla aportan exactamente una; por tanto Edu dice la verdad. Eso exige que Carla diga la verdad (y que Edu no sea el culpable). Si Carla dice la verdad, Ana miente: el culpable no es Beto ni Carla.

Falta descartar a Dora: si el culpable fuera Dora, Beto diría la verdad («Yo no fui; fue Dora»), y ya vimos que Beto miente. Tampoco es Edu. Solo queda **Ana**.

Comprobación: con Ana culpable, Ana miente, Beto miente, Carla dice verdad, Dora miente, Edu dice verdad: exactamente 2 verdades.

**Respuesta: Ana (A).**
@fast
Las parejas Beto–Dora (misma verdad) y Ana–Carla (verdades opuestas) hacen que dos verdades solo se logren con Beto y Dora falsos; Edu verdadero obliga a Carla verdadera. Los descartados son Beto, Carla, Dora y Edu; queda Ana.

@ejercicio
id: rm-deduccion-r04
tema: rm-deduccion
nivel: 6
@q
Pedro miente los lunes, martes y miércoles, y dice la verdad los demás días. Rosa miente los jueves, viernes y sábados, y dice la verdad los demás días. Cierto día, Pedro dijo: «Mañana mentiré» y Rosa dijo: «Pasado mañana mentiré». ¿Qué día de la semana será 100 días después de ese día?
@opts
A) Miércoles
B) Jueves
C) Viernes
D) Sábado
E) Domingo
@ans C
@idea
Se combinan **Verdades y mentiras** y **Días y calendarios**: para cada declaración se buscan los días en que su valor de verdad coincide con lo que el hablante hace ese día (miente o dice la verdad); el día común se usa luego con aritmética modular de 7.
@pista
Busca primero los días posibles de Pedro y luego los de Rosa, y quédate con el que cumple ambos.
@trad
**Pedro** («Mañana mentiré»): la frase es verdadera si mañana es lunes, martes o miércoles, es decir, si hoy es domingo, lunes o martes; es falsa en los demás días. Debe coincidir con lo que Pedro hace hoy:

- Domingo: dice la verdad y la frase es verdadera. Sirve.
- Lunes y martes: miente, pero la frase es verdadera. No sirve.
- Miércoles: miente y la frase es falsa (jueves no miente). Sirve.
- Jueves, viernes, sábado: dice la verdad, pero la frase es falsa. No sirven.

Pedro solo pudo hablar en domingo o miércoles.

**Rosa** («Pasado mañana mentiré»): la frase es verdadera si pasado mañana es jueves, viernes o sábado, es decir, si hoy es martes, miércoles o jueves, y falsa en los demás casos. Probando el domingo: Rosa dice la verdad, pero pasado mañana es martes y no miente, así que la frase es falsa. No sirve. Probando el miércoles: Rosa dice la verdad y pasado mañana es viernes, cuando miente: la frase es verdadera. Sirve.

Fue un **miércoles**. Pasados 100 días: $100 = 7\cdot 14 + 2$, es decir, dos días después del miércoles: **viernes**.

**Respuesta: Viernes (C).**
@fast
Pedro solo puede hablar en domingo o miércoles (los únicos días en que su frase coincide con su costumbre). Con Rosa, el domingo falla y el miércoles cumple. Miércoles $+\,100$ días: $100 \equiv 2 \pmod 7$, luego viernes.
