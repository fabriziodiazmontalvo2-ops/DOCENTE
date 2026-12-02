@ejercicio
id: rm-maxmin-certezas-r01
tema: rm-maxmin-certezas
nivel: 3
@q
Dos números enteros positivos suman 31. ¿Cuál es el máximo valor que puede tener su producto?
@opts
A) 225
B) 240
C) 241
D) 250
E) 256
@ans B
@idea
Se aplica **Suma fija y producto fijo**: con suma fija el producto es máximo cuando los números son iguales, pero aquí 31 es impar y los números deben ser **enteros**, así que se usan los dos enteros más cercanos a la mitad ($15{,}5$).
@pista
La mitad de 31 es 15,5, que no es entero: prueba con los enteros que están a ambos lados.
@trad
Si los números pudieran ser reales, el máximo sería $15{,}5\cdot 15{,}5 = 240{,}25$. Como deben ser enteros, los pares más cercanos a la mitad son $15$ y $16$.

$15\cdot 16 = 240$. Otros pares dan menos: $14\cdot 17 = 238$, $13\cdot 18 = 234$.

El máximo es $240$.

**Respuesta: 240 (B).**
@fast
Con suma impar $2m + 1$ los números más parejos son $m$ y $m + 1$: $15\cdot 16 = 240$. (La alternativa C, 241, no puede salir: ni siquiera el valor real $240{,}25$ llega a ella como entero.)

@ejercicio
id: rm-maxmin-certezas-r02
tema: rm-maxmin-certezas
nivel: 5
@q
Una caja contiene 10 bolas rojas, 8 azules, 5 verdes y 2 blancas, todas del mismo tamaño. ¿Cuántas bolas hay que extraer al azar, como mínimo, para tener la certeza de que al menos 4 son del mismo color?
@opts
A) 11
B) 15
C) 12
D) 14
E) 16
@ans C
@idea
Se aplica **Certezas: el peor de los casos**: para «al menos $k$ del mismo color» el peor caso saca $k - 1 = 3$ de cada color. Pero el «Ojo» de la tarjeta avisa: el color blanco solo tiene 2 bolas, así que no se pueden sacar 3 blancas.
@pista
Cuenta cuántas bolas de cada color puedes sacar sin llegar a 4 del mismo color.
@trad
Peor caso (sin tener 4 del mismo color):

- Rojas: 3 (hay 10, se pueden sacar 3 sin llegar a 4).
- Azules: 3.
- Verdes: 3.
- Blancas: 2 (solo hay 2).

Total: $3 + 3 + 3 + 2 = 11$ bolas sin tener 4 de un mismo color.

La siguiente bola, necesariamente roja, azul o verde, completa 4 de un color: $11 + 1 = 12$.

**Respuesta: 12 (C).**
@fast
$c(k-1) + 1$ con 4 colores daría $4\cdot 3 + 1 = 13$, pero los blancos solo aportan 2 en vez de 3: $13 - 1 = 12$. (La alternativa A, 11, olvida sumar 1; la B, 15, usa 4 por color.)

@ejercicio
id: rm-maxmin-certezas-r03
tema: rm-maxmin-certezas
nivel: 6
@q
En un cajón hay 12 guantes negros izquierdos, 12 negros derechos, 8 rojos izquierdos, 8 rojos derechos, 6 azules izquierdos y 6 azules derechos, todos mezclados. ¿Cuántos guantes hay que sacar sin mirar, como mínimo, para tener la certeza de obtener **un par rojo y un par azul** (en cada par, un guante izquierdo y uno derecho del mismo color)?
@opts
A) 44
B) 45
C) 46
D) 47
E) 50
@ans D
@idea
Se aplica **Certezas: el peor de los casos**, con dos exigencias a la vez. Hay dos formas de «fallar»: no tener ningún par rojo o no tener ningún par azul. La certeza se logra cuando ya no cabe ninguna de las dos formas de fallar, es decir, tras el mayor conjunto que todavía falla en alguna, más 1.
@pista
Halla, por separado, el mayor número de guantes que se pueden sacar sin par rojo y el mayor sin par azul.
@trad
**Peor caso sin par rojo.** Se sacan todos los guantes que no son rojos ($12 + 12 + 6 + 6 = 36$) y los rojos de una sola mano (8): $36 + 8 = 44$ guantes y todavía no hay par rojo.

**Peor caso sin par azul.** Se sacan todos los que no son azules ($12 + 12 + 8 + 8 = 40$) y los azules de una sola mano (6): $40 + 6 = 46$ guantes y todavía no hay par azul.

El mayor conjunto que aún falla en algo es de 46 guantes. Con 46 todavía se puede estar sin par azul; con **47**, en cualquier extracción hay par rojo (porque $47 > 44$) y par azul (porque $47 > 46$).

**Respuesta: 47 (D).**
@fast
Para cada color pedido: (todo lo que no es de ese color) + (la mano más numerosa de ese color). Rojo: $36 + 8 = 44$; azul: $40 + 6 = 46$. Se toma el mayor, 46, y se suma 1: 47.

@ejercicio
id: rm-maxmin-certezas-r04
tema: rm-maxmin-certezas
nivel: 6
@q
Una academia cobra una pensión mensual de S/ 80 y tiene 60 alumnos. Por cada rebaja de S/ 4 en la pensión (la rebaja solo se puede hacer en múltiplos de S/ 4) se inscriben 5 alumnos más. Cada alumno le cuesta a la academia S/ 20 al mes en materiales. ¿Cuál es la utilidad mensual máxima, en soles?
@opts
A) 3 600
B) 3 645
C) 3 660
D) 3 700
E) 3 640
@ans E
@idea
Se aplica **Aplicaciones: cercos, ingresos y alambres** y **Máximo y mínimo de una expresión cuadrática**: la utilidad (pensión menos costo, por número de alumnos) es una cuadrática con $a<0$ cuyo vértice **no es entero**. Como las rebajas son en pasos enteros, el máximo se busca en los enteros vecinos del vértice.
@pista
Si hay $k$ rebajas de S/ 4, la pensión es $80 - 4k$ y los alumnos son $60 + 5k$.
@trad
Con $k$ rebajas: pensión $80 - 4k$, utilidad por alumno $(80 - 4k) - 20 = 60 - 4k$ y alumnos $60 + 5k$.

$$U(k) = (60 - 4k)(60 + 5k) = 3\,600 + 300k - 240k - 20k^2 = 3\,600 + 60k - 20k^2.$$

Completando el cuadrado: $U = -20(k - 1{,}5)^2 + 3\,645$. El máximo ideal, $3\,645$, ocurre en $k = 1{,}5$, que no es un número entero de rebajas.

Con $k$ entero, lo más cercano a $1{,}5$ es $k = 1$ o $k = 2$:

- $k = 1$: utilidad por alumno $56$ y $65$ alumnos: $56\cdot 65 = 3\,640$.
- $k = 2$: utilidad por alumno $52$ y $70$ alumnos: $52\cdot 70 = 3\,640$.

Los demás valores son menores ($U(0) = 3\,600$, $U(3) = 3\,600$). La utilidad máxima es S/ 3 640.

**Respuesta: 3 640 (E).**
@fast
El vértice $k = 1{,}5$ cae justo entre dos enteros; ambos dan lo mismo: el real $3\,645$ menos $20\cdot 0{,}5^2 = 5$, es decir, 3 640. (La alternativa B, 3 645, no se puede lograr con rebajas enteras.)
