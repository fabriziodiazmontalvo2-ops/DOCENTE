@ejercicio
id: es-conteo-r01
tema: es-conteo
nivel: 3
@q
Con las cifras $0, 1, 2, 3, 4, 5$, sin repetir ninguna, ¿cuántos números de tres cifras múltiplos de $5$ se pueden formar?
@opts
A) $36$
B) $40$
C) $30$
D) $48$
E) $25$
@ans A
@idea
Tarjeta «Principios de adición y de multiplicación»: un múltiplo de $5$ termina en $0$ o en $5$, y los dos casos no se pueden dar a la vez, así que se **suman**; dentro de cada caso las elecciones de cifras se **multiplican**. La restricción oculta es que la primera cifra no puede ser $0$.
@pista
Separa en dos casos según la última cifra y llena primero la cifra que tiene más restricciones.
@trad
**Termina en 0:** las otras dos cifras salen de $1, 2, 3, 4, 5$ sin repetir: $5\cdot 4 = 20$ números.

**Termina en 5:** la primera cifra no puede ser $0$ ni $5$ (ya usada): $4$ opciones. La del medio puede ser cualquiera de las $4$ restantes (incluido el $0$): $4$ opciones. Total $4\cdot 4 = 16$.

Suma: $20 + 16 = 36$.

**Respuesta: $36$ (A).**
@fast
Cuenta primero la cifra más restringida. El error clásico es dar $5\cdot 4 = 20$ para ambos casos (olvidar que con final $5$ no se puede empezar con $0$): da $40$ (B). **Respuesta: $36$ (A).**

@ejercicio
id: es-conteo-r02
tema: es-conteo
nivel: 5
@q
¿Cuántas ordenaciones distintas se pueden formar con todas las letras de la palabra HUANCAYO de modo que no haya dos vocales juntas?
@opts
A) $2\,880$
B) $720$
C) $1\,200$
D) $1\,440$
E) $5\,760$
@ans D
@idea
Tarjeta «Permutaciones: lineales, circulares y con repetición»: HUANCAYO tiene $8$ letras con la A repetida dos veces. Para que las vocales no estén juntas, primero se ordenan las consonantes y las vocales se colocan en los **espacios** que quedan entre ellas (y en los extremos).
@pista
Hay $4$ consonantes (H, N, C, Y) y $4$ vocales (U, A, A, O). Las consonantes dejan $5$ espacios.
@trad
Ordena las $4$ consonantes: $4! = 24$ formas. Quedan $5$ espacios (uno antes, tres entre ellas y uno después).

Para que ninguna vocal quede junto a otra, cada vocal va en un espacio distinto: se eligen $4$ de los $5$ espacios, $\binom{5}{4} = 5$ formas.

Ordena las vocales U, A, A, O en los espacios elegidos: $\dfrac{4!}{2!} = 12$ formas.

Total: $24\cdot 5\cdot 12 = 1\,440$.

**Respuesta: $1\,440$ (D).**
@fast
El error típico es olvidar la A repetida: $24\cdot 5\cdot 24 = 2\,880$ (A). Cada factor tiene su razón: consonantes $4!$, espacios $\binom{5}{4}$, vocales $\dfrac{4!}{2!}$. **Respuesta: $1\,440$ (D).**

@ejercicio
id: es-conteo-r03
tema: es-conteo
nivel: 6
@q
Cinco hombres y cinco mujeres, entre ellos Ana y Beto, se sientan alrededor de una mesa circular de modo que nunca haya dos personas del mismo sexo juntas. Si Ana y Beto no deben quedar sentados uno al lado del otro, ¿de cuántas maneras pueden ubicarse? (Dos ubicaciones que difieren solo por un giro de la mesa son la misma).
@opts
A) $1\,152$
B) $1\,728$
C) $2\,880$
D) $1\,440$
E) $2\,304$
@ans B
@idea
Tarjeta «Permutaciones: lineales, circulares y con repetición»: en la mesa circular se fija una persona (aquí Ana) para eliminar los giros y se ordena al resto como en una fila. La alternancia hace que los hombres ocupen los $5$ asientos de un tipo y las mujeres los otros $4$. «No juntos» se cuenta por complemento: total menos «juntos».
@pista
Fija a Ana. Sus dos vecinos son hombres; cuenta los arreglos en que Beto es uno de ellos.
@trad
**Total con alternancia.** Fija a Ana. Los $5$ asientos para hombres se llenan de $5! = 120$ formas y los $4$ asientos restantes de mujeres de $4! = 24$ formas: $120\cdot 24 = 2\,880$.

**Ana y Beto juntos.** Beto debe ocupar uno de los $2$ asientos vecinos a Ana: $2$ formas. Los otros $4$ hombres se ubican de $4! = 24$ formas y las otras $4$ mujeres de $4! = 24$: $2\cdot 24\cdot 24 = 1\,152$.

**No juntos:** $2\,880 - 1\,152 = 1\,728$.

**Respuesta: $1\,728$ (B).**
@fast
De los $5$ asientos de hombres, Beto cae junto a Ana en $2$ de ellos, o sea con fracción $\dfrac{2}{5}$ de los casos. Entonces «no juntos» es $\dfrac{3}{5}$ del total: $\dfrac{3}{5}\cdot 2\,880 = 1\,728$. **Respuesta: $1\,728$ (B).**

@ejercicio
id: es-conteo-r04
tema: es-conteo
nivel: 6
@q
En la cuadrícula, ¿de cuántas formas se puede ir de $M$ a $N$ avanzando solo hacia la derecha o hacia arriba por los lados de la cuadrícula, sin pasar por el punto $P$?

@fig {"t":"geo","pts":{"M":[0,0],"_01":[0,1],"_02":[0,2],"_03":[0,3],"_04":[0,4],"_10":[1,0],"_11":[1,1],"_12":[1,2],"_13":[1,3],"_14":[1,4],"_20":[2,0],"_21":[2,1],"_22":[2,2],"_23":[2,3],"_24":[2,4],"_30":[3,0],"_31":[3,1],"P":[3,2],"_33":[3,3],"_34":[3,4],"_40":[4,0],"_41":[4,1],"_42":[4,2],"_43":[4,3],"_44":[4,4],"_50":[5,0],"_51":[5,1],"_52":[5,2],"_53":[5,3],"_54":[5,4],"_60":[6,0],"_61":[6,1],"_62":[6,2],"_63":[6,3],"N":[6,4]},"seg":[["M","_10"],["M","_01"],["_01","_11"],["_01","_02"],["_02","_12"],["_02","_03"],["_03","_13"],["_03","_04"],["_04","_14"],["_10","_20"],["_10","_11"],["_11","_21"],["_11","_12"],["_12","_22"],["_12","_13"],["_13","_23"],["_13","_14"],["_14","_24"],["_20","_30"],["_20","_21"],["_21","_31"],["_21","_22"],["_22","P"],["_22","_23"],["_23","_33"],["_23","_24"],["_24","_34"],["_30","_40"],["_30","_31"],["_31","_41"],["_31","P"],["P","_42"],["P","_33"],["_33","_43"],["_33","_34"],["_34","_44"],["_40","_50"],["_40","_41"],["_41","_51"],["_41","_42"],["_42","_52"],["_42","_43"],["_43","_53"],["_43","_44"],["_44","_54"],["_50","_60"],["_50","_51"],["_51","_61"],["_51","_52"],["_52","_62"],["_52","_53"],["_53","_63"],["_53","_54"],["_54","N"],["_60","_61"],["_61","_62"],["_62","_63"],["_63","N"]],"dots":["M","N","P"],"w":340}
@opts
A) $100$
B) $90$
C) $120$
D) $126$
E) $110$
@ans E
@idea
Tarjeta «Variaciones y combinaciones»: cada camino de $M$ a $N$ tiene $6$ pasos a la derecha y $4$ hacia arriba, y queda determinado al elegir **cuáles** de los $10$ pasos son hacia arriba: $\binom{10}{4}$. Para «no pasar por $P$» se cuenta por complemento: total menos los que sí pasan, y estos se multiplican por tramos (principio de multiplicación).
@pista
Los caminos que pasan por $P$ se dividen en $M \to P$ y $P \to N$; $P$ está a $3$ pasos a la derecha y $2$ hacia arriba de $M$.
@trad
**Total** de $M$ a $N$ ($6$ derechas y $4$ arriba): $\binom{10}{4} = 210$.

**Pasando por $P$.** De $M$ a $P$: $3$ derechas y $2$ arriba, $\binom{5}{2} = 10$ caminos. De $P$ a $N$: $3$ derechas y $2$ arriba, $\binom{5}{2} = 10$ caminos. Por el principio de multiplicación: $10\cdot 10 = 100$.

**Sin pasar por $P$:** $210 - 100 = 110$.

**Respuesta: $110$ (E).**
@fast
Calcula $\binom{10}{4} - \binom{5}{2}^2 = 210 - 100 = 110$. El distractor $100$ (A) es la cantidad de caminos que **sí** pasan por $P$: se obtiene si no se resta del total. **Respuesta: $110$ (E).**
