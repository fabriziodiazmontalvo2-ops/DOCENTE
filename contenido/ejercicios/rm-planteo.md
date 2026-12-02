@ejercicio
id: rm-planteo-r01
tema: rm-planteo
nivel: 3
@q
Un comerciante de Huancayo vendió la mitad de sus naranjas más 5. Luego vendió la mitad de las que le quedaban más 3, y al final le sobraron 20 naranjas. ¿Cuántas naranjas tenía al principio?
@opts
A) 92
B) 102
C) 112
D) 114
E) 96
@ans B
@idea
Se aplica **Métodos rápidos: rombo y cangrejo**: el dato final (20 naranjas) y las operaciones sucesivas delatan el método del cangrejo, que recorre la historia hacia atrás con las operaciones inversas.
@pista
Empieza por el final: antes de la última venta había 20 más lo que se vendió.
@trad
Se va hacia atrás, invirtiendo cada paso.

Al final quedan 20. Antes de la segunda venta, el comerciante vendió «la mitad más 3»: la otra mitad menos 3 son las 20 que quedaron, así que la mitad era $20 + 3 = 23$ y antes de vender había $2\cdot 23 = 46$.

Antes de la primera venta: la mitad menos 5 son las 46 que quedaron, entonces la mitad era $46 + 5 = 51$ y al principio había $2\cdot 51 = 102$.

Comprobación hacia adelante: de 102 vende $51 + 5 = 56$ y quedan 46; de 46 vende $23 + 3 = 26$ y quedan 20.

**Respuesta: 102 (B).**
@fast
Cangrejo: $20 \to (20 + 3)\cdot 2 = 46 \to (46 + 5)\cdot 2 = 102$. Cada paso es «sumar lo que se agregó y duplicar».

@ejercicio
id: rm-planteo-r02
tema: rm-planteo
nivel: 5
@q
Una librería vende lapiceros a S/ 3, cuadernos a S/ 8 y diccionarios a S/ 20. Con S/ 200 se compraron 25 artículos, por lo menos uno de cada tipo. ¿Cuántos cuadernos se compraron?
@opts
A) 5
B) 6
C) 7
D) 8
E) 12
@ans D
@idea
Se aplica **Monedas, billetes y patas y cabezas: falsa suposición**, pero con tres precios: se supone que todos los artículos son de S/ 3 (el más barato) y se mira el exceso. El exceso debe ser combinación de los «extras» $5$ y $17$ de cada cuaderno y cada diccionario.
@pista
Si los 25 artículos costaran S/ 3, el gasto sería $75$. ¿Cuánto sobra por cada cuaderno y por cada diccionario?
@trad
Sean $x$ lapiceros, $y$ cuadernos y $z$ diccionarios, con $x+y+z = 25$ y $3x + 8y + 20z = 200$.

Si todos fueran lapiceros, se gastaría $3\cdot 25 = 75$. Cada cuaderno agrega $8 - 3 = 5$ y cada diccionario agrega $20 - 3 = 17$ al gasto:

$$5y + 17z = 200 - 75 = 125.$$

Como 125 y $5y$ son múltiplos de 5, $17z$ debe serlo: $z$ es múltiplo de 5. Con $z \ge 1$ queda $z = 5$ (con $z = 10$ sería $170 > 125$).

Entonces $5y = 125 - 85 = 40$ y $y = 8$. Los lapiceros son $x = 25 - 8 - 5 = 12$.

Comprobación: $3\cdot 12 + 8\cdot 8 + 20\cdot 5 = 36 + 64 + 100 = 200$.

**Respuesta: 8 (D).**
@fast
Del exceso $5y + 17z = 125$ se ve que $z$ debe ser múltiplo de 5 (por el 5 y el 125), y solo cabe $z = 5$. Con eso, $5y = 40$.

@ejercicio
id: rm-planteo-r03
tema: rm-planteo
nivel: 6
@q
Tres amigos, Ana, Beto y Carla, juegan con su dinero. Primero Ana da a Beto y a Carla tanto como cada uno de ellos tiene. Luego Beto da a Ana y a Carla tanto como cada una tiene en ese momento. Finalmente Carla da a Ana y a Beto tanto como cada uno tiene en ese momento. Al terminar, cada uno tiene S/ 48. ¿Cuántos soles tenía Ana al empezar?
@opts
A) 78
B) 42
C) 24
D) 72
E) 96
@ans A
@idea
Se aplica **Métodos rápidos: rombo y cangrejo**: el estado final (48, 48, 48) se recorre hacia atrás. Quien recibe «tanto como tiene» duplica su dinero, así que al invertir ese paso cada uno de los dos receptores tiene la mitad, y el que da recupera lo que entregó. Además, el total no cambia: $3\cdot 48 = 144$.
@pista
Organiza una tabla con una fila por cada «momento» y retrocede de abajo hacia arriba.
@trad
El total es siempre S/ 144. Se retrocede un paso a la vez; en cada retroceso, los dos que recibieron tenían la mitad, y el que dio tenía lo que falta para sumar 144.

| Momento | Ana | Beto | Carla |
|---|---|---|---|
| Final | 48 | 48 | 48 |
| Antes de que Carla dé | 24 | 24 | 96 |
| Antes de que Beto dé | 12 | 84 | 48 |
| Antes de que Ana dé (inicio) | 78 | 42 | 24 |

Detalle de cada fila: antes de que Carla dé, Ana y Beto tenían la mitad de 48 (24 cada uno) y Carla $144 - 24 - 24 = 96$. Antes de que Beto dé, Ana y Carla tenían la mitad de 24 y de 96, es decir, 12 y 48, y Beto $144 - 12 - 48 = 84$. Antes de que Ana dé, Beto y Carla tenían la mitad de 84 y de 48, es decir, 42 y 24, y Ana $144 - 42 - 24 = 78$.

Comprobación hacia adelante: $(78, 42, 24) \to (12, 84, 48) \to (24, 24, 96) \to (48, 48, 48)$.

**Respuesta: S/ 78 (A).**
@fast
Retrocede tres veces con el total fijo 144: el que dio se queda con «lo que falta» y los otros dos con la mitad. Ana, que da primero, es la que más tiene al inicio.

@ejercicio
id: rm-planteo-r04
tema: rm-planteo
nivel: 6
@q
Un profesor de Tarma reparte caramelos entre sus alumnos. Si da 2 caramelos al primero, 4 al segundo, 6 al tercero, y así sucesivamente aumentando de 2 en 2, le faltarían 20 caramelos. Si da 9 caramelos a cada alumno, le sobrarían 28. ¿Cuántos caramelos tiene el profesor?
@opts
A) 124
B) 148
C) 136
D) 156
E) 120
@ans C
@idea
Se aplica **«Si doy… me sobra; si doy… me falta»** con un reparto que aumenta: lo repartido en el primer caso es una serie aritmética (suma de los primeros $n$ pares, $n(n+1)$). El total de caramelos se escribe de dos maneras y se iguala.
@pista
Si hay $n$ alumnos, el primer reparto necesita $2+4+\cdots+2n = n(n+1)$ caramelos.
@trad
Sea $n$ el número de alumnos y $C$ los caramelos.

Primer reparto: necesita $n(n+1)$ caramelos y faltan 20, así que $C = n(n+1) - 20$.

Segundo reparto: $C = 9n + 28$.

Igualando: $n^2 + n - 20 = 9n + 28$, es decir, $n^2 - 8n - 48 = 0$, que se factoriza $(n - 12)(n + 4) = 0$. Como $n > 0$, $n = 12$.

$C = 9\cdot 12 + 28 = 136$. Comprobación: $12\cdot 13 - 20 = 156 - 20 = 136$.

**Respuesta: 136 (C).**
@fast
Prueba números de alumnos hasta que $n(n+1) - 20$ coincida con $9n + 28$: con $n = 12$ se tiene $156 - 20 = 136$ y $108 + 28 = 136$.
