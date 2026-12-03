@ejercicio
id: rm-deduccion-p01
tema: rm-deduccion
nivel: 3
pred: 2027-I
@q
¿Qué parentesco tiene conmigo el esposo de la única hija de la abuela materna del hijo de mi hermano?
@opts
A) Mi cuñado
B) Mi primo
C) Mi tío
D) Mi hermano
E) Mi sobrino
@ans D
@idea
Se aplica **Relaciones de parentesco**: la frase se lee desde el final hacia el inicio, reemplazando cada tramo por el pariente que representa. La palabra clave es «única hija de la abuela materna»: es la madre de esa persona.
@pista
Empieza por «el hijo de mi hermano». Su abuela materna es la madre de su madre.
@trad
«El hijo de mi hermano» es mi sobrino.

«La abuela materna» de mi sobrino es la madre de su madre, es decir, la madre de la esposa de mi hermano.

«La única hija» de esa abuela es, entonces, la madre de mi sobrino: la esposa de mi hermano (mi cuñada).

«El esposo» de la esposa de mi hermano es mi hermano.

La trampa: responder «mi cuñado» por pensar en el esposo de la cuñada como un pariente político; ese esposo es el propio hermano.

**Respuesta: Mi hermano (D).**
@fast
La única hija de la abuela materna de alguien es su madre. La frase se reduce a «el esposo de la madre del hijo de mi hermano», o sea, el padre de mi sobrino: mi hermano.

@ejercicio
id: rm-deduccion-p02
tema: rm-deduccion
nivel: 4
pred: 2027-I
@q
Una tía de Jauja regaló un billete a cada uno de sus sobrinos Ángel, Beatriz, César y Delia: uno de S/ 5, uno de S/ 10, uno de S/ 20 y uno de S/ 50. Al preguntarles cuánto recibieron, respondieron:

- Ángel: «Yo recibí más que Beatriz».
- Beatriz: «César recibió S/ 20».
- César: «Yo recibí el doble que Delia».
- Delia: «Yo recibí S/ 10».

Si solo uno de ellos miente, ¿cuánto suman lo que recibieron Ángel y César?
@opts
A) S/ 30
B) S/ 25
C) S/ 70
D) S/ 55
E) S/ 60
@ans B
@idea
Se aplica **Verdades y mentiras**: con «solo uno miente» se supone, por turnos, quién es el mentiroso y se busca la única suposición sin contradicción. Aquí ayuda notar que tres de las afirmaciones se apoyan entre sí.
@pista
Si Delia dice la verdad y César también, ¿qué billete tiene César? Compáralo con lo que dice Beatriz.
@trad
Supón que miente **Beatriz**: entonces César no recibió S/ 20. Pero Delia dice la verdad (S/ 10) y César también (el doble de Delia), así que César recibió S/ 20. Contradicción.

Supón que miente **César**: Beatriz dice la verdad (César recibió S/ 20) y Delia también (S/ 10). Entonces César sí recibió el doble que Delia y su frase sería verdadera. Contradicción.

Supón que miente **Delia**: César recibió S/ 20 (Beatriz) y el doble que Delia (César), así que Delia recibió S/ 10 y su frase sería verdadera. Contradicción.

Luego miente **Ángel**: César recibió S/ 20 y Delia S/ 10 (se cumple el doble). Para Ángel y Beatriz quedan S/ 5 y S/ 50; como Ángel miente, no recibió más que Beatriz: Ángel S/ 5 y Beatriz S/ 50.

Ángel y César suman $5+20=25$ soles.

La trampa: S/ 70 sale si se toma como cierta la frase de Ángel (Ángel con S/ 50), y entonces nadie mentiría.

**Respuesta: S/ 25 (B).**
@fast
Las frases de Beatriz, César y Delia se confirman entre sí: si dos son verdaderas, la tercera también lo es. Con un solo mentiroso, no puede estar entre ellos: miente Ángel, y le toca el billete menor que el de Beatriz (S/ 5). César tiene S/ 20: total S/ 25.

@ejercicio
id: rm-deduccion-p03
tema: rm-deduccion
nivel: 4
pred: 2027-I
@q
Si el mañana del anteayer de ayer fue miércoles, ¿qué día de la semana corresponde al pasado mañana del anteayer de ayer?
@opts
A) Jueves
B) Viernes
C) Miércoles
D) Sábado
E) Martes
@ans A
@idea
Se aplica **Días de la semana con desplazamientos**: cada palabra se traduce a un número de días respecto de hoy (ayer $=-1$, anteayer $=-2$, mañana $=+1$, pasado mañana $=+2$) y se suman.
@pista
Convierte la primera frase en «hoy $+k$» y despeja qué día es hoy.
@trad
«El mañana del anteayer de ayer» equivale a $+1-2-1=-2$: es el día de hace dos días. Como fue miércoles, hoy es **viernes**.

«El pasado mañana del anteayer de ayer» equivale a $+2-2-1=-1$: es ayer.

Si hoy es viernes, ayer fue jueves.

Las trampas: viernes es el día de hoy, no el pedido; sábado sale si el día pedido se toma como mañana ($+1$) en lugar de ayer ($-1$).

**Respuesta: Jueves (A).**
@fast
Las dos frases solo se diferencian en «mañana» ($+1$) y «pasado mañana» ($+2$): el día pedido está un día después del miércoles. Es jueves, sin calcular siquiera qué día es hoy.

@ejercicio
id: rm-deduccion-p04
tema: rm-deduccion
nivel: 4
pred: 2027-I
@q
En cierto año, el mes de mayo tuvo cinco jueves, cinco viernes y cinco sábados. ¿Qué día de la semana fue el 28 de julio de ese año?
@opts
A) Domingo
B) Martes
C) Jueves
D) Sábado
E) Lunes
@ans E
@idea
Se aplica **Calendarios**: un mes de 31 días tiene 4 semanas completas y 3 días más, y esos 3 días de la semana (los del 1, 2 y 3 del mes) son los que aparecen cinco veces. Después se avanza hasta la fecha pedida usando el residuo de dividir entre 7.
@pista
Si los días que se repiten cinco veces son jueves, viernes y sábado, ¿qué día fue el 1 de mayo?
@trad
Mayo tiene $31=4\cdot 7+3$ días: cada día de la semana aparece 4 veces, y los tres primeros días del mes aparecen una vez más. Como se repiten jueves, viernes y sábado, el 1 de mayo fue **jueves**.

Días desde el 1 de mayo hasta el 28 de julio: $30$ (resto de mayo) $+\,30$ (junio) $+\,28$ (julio) $=88$ días.

$88=12\cdot 7+4$: el 28 de julio cae 4 días de la semana después del jueves: viernes, sábado, domingo, **lunes**.

Comprobación con un año real: en 2025 el 1 de mayo fue jueves, y el 28 de julio de 2025 fue lunes.

Las trampas: martes sale si se cuentan los 31 días completos de mayo ($31+30+28=89$, un día de más); jueves, si se cree que el 28 de julio repite el día del 1 de mayo.

**Respuesta: Lunes (E).**
@fast
1 de mayo jueves $\Rightarrow$ 1 de junio domingo ($31\equiv 3$) $\Rightarrow$ 1 de julio martes ($30\equiv 2$). El 28 de julio es el 1 de julio más $27\equiv 6$ días: martes $+6=$ lunes.

@ejercicio
id: rm-deduccion-p05
tema: rm-deduccion
nivel: 4
pred: 2027-I
@q
En los ocho círculos de la figura (cuatro en los vértices del cuadrado y cuatro en los puntos medios de sus lados) se escriben los números del 1 al 8, sin repetir, de modo que los tres números de cada lado sumen 13. ¿Cuánto suman los números escritos en los puntos medios de los lados?

@fig {"t":"geo","pts":{"_c0":[0,0],"_c1":[2,0],"_c2":[4,0],"_c3":[4,2],"_c4":[4,4],"_c5":[2,4],"_c6":[0,4],"_c7":[0,2],"_s0":[0.42,0],"_e0":[1.58,0],"_s1":[2.42,0],"_e1":[3.58,0],"_s2":[4,0.42],"_e2":[4,1.58],"_s3":[4,2.42],"_e3":[4,3.58],"_s4":[3.58,4],"_e4":[2.42,4],"_s5":[1.58,4],"_e5":[0.42,4],"_s6":[0,3.58],"_e6":[0,2.42],"_s7":[0,1.58],"_e7":[0,0.42]},"circ":[{"c":"_c0","r":0.42},{"c":"_c1","r":0.42},{"c":"_c2","r":0.42},{"c":"_c3","r":0.42},{"c":"_c4","r":0.42},{"c":"_c5","r":0.42},{"c":"_c6","r":0.42},{"c":"_c7","r":0.42}],"seg":[["_s0","_e0"],["_s1","_e1"],["_s2","_e2"],["_s3","_e3"],["_s4","_e4"],["_s5","_e5"],["_s6","_e6"],["_s7","_e7"]],"w":200}
@opts
A) 16
B) 18
C) 20
D) 22
E) 24
@ans C
@idea
Se aplica **Distribuciones numéricas con sumas constantes**: al sumar los cuatro lados, cada vértice se cuenta dos veces (pertenece a dos lados) y cada punto medio una sola vez. Esa suma doble da los vértices sin buscar el arreglo.
@pista
Suma las sumas de los cuatro lados: $4\cdot 13$. ¿Cuántas veces aparece en esa suma el número de un vértice?
@trad
Sean $V$ la suma de los vértices y $M$ la de los puntos medios. Con todos los números: $V+M=1+2+\dots+8=36$.

Al sumar los cuatro lados, cada vértice aparece dos veces y cada punto medio una vez:

$$4\cdot 13=52=(V+M)+V=36+V\;\Rightarrow\;V=16$$

Entonces $M=36-16=20$.

Comprobación con un arreglo válido: vértices 1, 8, 2 y 5 (suman 16) y puntos medios 4, 3, 6 y 7 (suman 20). Los lados dan $1+4+8$, $8+3+2$, $2+6+5$ y $5+7+1$, todos iguales a 13.

@fig {"t":"geo","pts":{"_c0":[0,0],"_c1":[2,0],"_c2":[4,0],"_c3":[4,2],"_c4":[4,4],"_c5":[2,4],"_c6":[0,4],"_c7":[0,2],"_s0":[0.42,0],"_e0":[1.58,0],"_s1":[2.42,0],"_e1":[3.58,0],"_s2":[4,0.42],"_e2":[4,1.58],"_s3":[4,2.42],"_e3":[4,3.58],"_s4":[3.58,4],"_e4":[2.42,4],"_s5":[1.58,4],"_e5":[0.42,4],"_s6":[0,3.58],"_e6":[0,2.42],"_s7":[0,1.58],"_e7":[0,0.42]},"circ":[{"c":"_c0","r":0.42},{"c":"_c1","r":0.42},{"c":"_c2","r":0.42},{"c":"_c3","r":0.42},{"c":"_c4","r":0.42},{"c":"_c5","r":0.42},{"c":"_c6","r":0.42},{"c":"_c7","r":0.42}],"seg":[["_s0","_e0"],["_s1","_e1"],["_s2","_e2"],["_s3","_e3"],["_s4","_e4"],["_s5","_e5"],["_s6","_e6"],["_s7","_e7"]],"txt":[{"at":[0,0],"t":"1"},{"at":[2,0],"t":"4"},{"at":[4,0],"t":"8"},{"at":[4,2],"t":"3"},{"at":[4,4],"t":"2"},{"at":[2,4],"t":"6"},{"at":[0,4],"t":"5"},{"at":[0,2],"t":"7"}],"w":200}

La trampa: 16 es la suma de los **vértices**, no la de los puntos medios.

**Respuesta: 20 (C).**
@fast
$M=36-V$ y $V=4\cdot 13-36=16$, así que $M=36-16=20$. Equivale a $M=2\cdot 36-4\cdot 13=72-52=20$.

@ejercicio
id: rm-deduccion-p06
tema: rm-deduccion
nivel: 5
pred: 2027-I
@q
En un almuerzo familiar por el Día de la Madre, en el que participan solo tres generaciones, estuvieron presentes 1 abuelo, 1 abuela, 2 padres, 3 madres, 2 hijos, 3 hijas, 1 nieto y 1 nieta. Si cada persona pagó S/ 15 por su menú, ¿cuál es la menor cantidad de dinero que se pudo pagar en total?
@opts
A) S/ 90
B) S/ 105
C) S/ 120
D) S/ 135
E) S/ 210
@ans B
@idea
Se aplica **Mínimo de personas con parentescos superpuestos**: una misma persona cumple varios papeles a la vez (una madre también es hija, un nieto también es hijo). Primero se busca una cota inferior contando papeles que no pueden compartirse y luego se arma una familia que la alcance.
@pista
Los hijos y las hijas son personas distintas entre sí. ¿Pueden el abuelo o la abuela ser hijos de alguien presente, si solo hay tres generaciones?
@trad
**Cota inferior.** Los 2 hijos y las 3 hijas son 5 personas distintas (cada una tiene a su padre o a su madre en el almuerzo). El abuelo y la abuela no pueden estar entre ellas: si fueran hijos de alguien presente, habría una cuarta generación. Por tanto hay al menos $5+2=7$ personas.

**Una familia con 7 personas.** Don Mario (abuelo) asiste con su hijo Luis; doña Rosa (abuela) asiste con sus hijas Ana y Eva. Luis y Ana son esposos y tienen una hija, Sofía; Eva tiene un hijo, Diego.

| Papel | Quiénes | Cantidad |
|---|---|---|
| Abuelo | Mario | 1 |
| Abuela | Rosa | 1 |
| Padres | Mario, Luis | 2 |
| Madres | Rosa, Ana, Eva | 3 |
| Hijos | Luis, Diego | 2 |
| Hijas | Ana, Eva, Sofía | 3 |
| Nieto | Diego | 1 |
| Nieta | Sofía | 1 |

Se cumplen todos los datos con 7 personas, así que el mínimo es 7.

Total mínimo: $7\cdot 15=105$ soles.

Las trampas: S/ 210 cuenta los 14 papeles como si fueran 14 personas; S/ 90 supone 6 personas, lo que obligaría a que el abuelo o la abuela fuera hijo de alguien presente.

**Respuesta: S/ 105 (B).**
@fast
Mínimo $=$ (hijos $+$ hijas) $+$ (abuelos $+$ abuelas) $=5+2=7$ personas, porque en tres generaciones los abuelos no son hijos de nadie presente. $7\cdot 15=105$.
