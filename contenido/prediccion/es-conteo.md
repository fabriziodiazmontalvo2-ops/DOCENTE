@ejercicio
id: es-conteo-p01
tema: es-conteo
nivel: 4
pred: 2027-I
@q
En la sede del Gobierno Regional de Junín trabajan 7 ingenieros y 5 economistas. Se debe formar una comisión de 5 personas en la que haya al menos 2 ingenieros y al menos 2 economistas. ¿De cuántas maneras se puede formar la comisión?
@opts
A) 560
B) 596
C) 350
D) 756
E) 792
@ans A
@idea
En una comisión **no importa el orden**: se cuentan **combinaciones**. «Al menos 2 de cada uno» con 5 integrantes deja solo dos repartos posibles (3 y 2, o 2 y 3); cada reparto se cuenta con el **principio de multiplicación** y los casos se **suman**.
@pista
Los repartos posibles son: 3 ingenieros y 2 economistas, o 2 ingenieros y 3 economistas.
@trad
Con 5 integrantes y al menos 2 de cada profesión, solo hay dos casos.

**3 ingenieros y 2 economistas:** $C(7,\ 3)\cdot C(5,\ 2) = 35\cdot 10 = 350$.

**2 ingenieros y 3 economistas:** $C(7,\ 2)\cdot C(5,\ 3) = 21\cdot 10 = 210$.

Total: $350 + 210 = 560$.

Comprobación por complemento: sin condición hay $C(12,\ 5) = 792$ comisiones. Se quitan las que tienen menos de 2 de alguna profesión: 5 ingenieros ($21$), 4 ingenieros y 1 economista ($35\cdot 5 = 175$), 1 ingeniero y 4 economistas ($7\cdot 5 = 35$) y 5 economistas ($1$). Queda $792 - 232 = 560$.

**Respuesta: 560 (A).**

@ejercicio
id: es-conteo-p02
tema: es-conteo
nivel: 4
pred: 2027-I
@q
Cuatro varones y tres damas se sientan en una fila de 7 asientos. ¿De cuántas maneras pueden ubicarse si dos damas no deben sentarse juntas?
@opts
A) 144
B) 720
C) 1 440
D) 2 880
E) 4 320
@ans C
@idea
Para que las damas **no queden juntas**, primero se ubican los varones y las damas van en los **espacios entre ellos** (incluidos los extremos), como máximo una por espacio. Las personas son distintas, así que importa el orden: se cuentan **permutaciones**.
@pista
Con 4 varones en fila quedan 5 espacios: ◻ V ◻ V ◻ V ◻ V ◻.
@trad
Ordena a los 4 varones: $4! = 24$ maneras.

Entre ellos y en los extremos quedan 5 espacios: ◻ V ◻ V ◻ V ◻ V ◻. Si cada dama ocupa un espacio distinto, dos damas nunca quedan juntas.

Las 3 damas (distintas) se ubican en 3 de los 5 espacios, importando cuál va en cada uno: $P(5,\ 3) = 5\cdot 4\cdot 3 = 60$ maneras.

Por el principio de multiplicación: $24\cdot 60 = 1\,440$.

**Respuesta: 1 440 (C).**
@fast
Elige primero los asientos de las damas: escoger $k$ asientos sin dos consecutivos entre $n$ en fila se puede de $C(n - k + 1,\ k)$ formas; con $n = 7$ y $k = 3$, $C(5,\ 3) = 10$. Luego se ordenan las damas ($3!$) y los varones ($4!$): $10\cdot 6\cdot 24 = 1\,440$.

@ejercicio
id: es-conteo-p03
tema: es-conteo
nivel: 3
pred: 2027-I
@q
Un examen tiene 12 preguntas y cada postulante debe responder exactamente 8. Las preguntas 1 y 2 son obligatorias, y la pregunta 12 fue anulada, así que nadie puede elegirla. ¿De cuántas maneras puede un postulante escoger las preguntas que va a responder?
@opts
A) 210
B) 165
C) 495
D) 120
E) 84
@ans E
@idea
Escoger preguntas es una **combinación** (no importa el orden). Las obligatorias ya están elegidas y la anulada queda fuera: solo se elige el resto entre las preguntas que quedan libres.
@pista
¿Cuántas preguntas faltan elegir y entre cuántas?
@trad
Las preguntas 1 y 2 ya están elegidas: faltan $8 - 2 = 6$ preguntas.

Quedan disponibles las preguntas 3 a 11 (se quitan las dos obligatorias y la anulada): $12 - 2 - 1 = 9$ preguntas.

$$C(9,\ 6) = \frac{9!}{6!\cdot 3!} = \frac{9\cdot 8\cdot 7}{6} = 84$$

**Respuesta: 84 (E).**
@fast
Elegir 6 de 9 es lo mismo que decidir cuáles 3 de las 9 se dejan: $C(9,\ 3) = \dfrac{9\cdot 8\cdot 7}{3\cdot 2\cdot 1} = 84$.

@ejercicio
id: es-conteo-p04
tema: es-conteo
nivel: 4
pred: 2027-I
@q
En la figura, las rectas $L_1$ y $L_2$ son paralelas; sobre $L_1$ se han marcado 6 puntos y sobre $L_2$, 4 puntos. ¿Cuántos triángulos se pueden formar con vértices en esos 10 puntos?

@fig {"t":"geo","pts":{"_a1":[0,2],"_a2":[1.2,2],"_a3":[2.4,2],"_a4":[3.6,2],"_a5":[4.8,2],"_a6":[6,2],"_b1":[0.8,0],"_b2":[2.3,0],"_b3":[3.8,0],"_b4":[5.3,0],"_l1":[-0.6,2],"_l2":[6.6,2],"_m1":[-0.6,0],"_m2":[6.6,0]},"seg":[["_l1","_l2"],["_m1","_m2"]],"dots":["_a1","_a2","_a3","_a4","_a5","_a6","_b1","_b2","_b3","_b4"],"txt":[{"at":[7.1,2],"t":"L₁"},{"at":[7.1,0],"t":"L₂"}],"w":320}
@opts
A) 120
B) 96
C) 116
D) 100
E) 60
@ans B
@idea
Tres puntos forman triángulo solo si **no están alineados**: no pueden estar los tres en la misma recta. Así, un triángulo toma 2 puntos de una recta y 1 de la otra. Se cuentan los dos casos con **combinaciones** y se suman.
@pista
Caso 1: dos vértices en $L_1$ y uno en $L_2$. Caso 2: uno en $L_1$ y dos en $L_2$.
@trad
**Dos vértices en $L_1$ y uno en $L_2$:** $C(6,\ 2)\cdot 4 = 15\cdot 4 = 60$.

**Un vértice en $L_1$ y dos en $L_2$:** $6\cdot C(4,\ 2) = 6\cdot 6 = 36$.

Total: $60 + 36 = 96$ triángulos.

**Respuesta: 96 (B).**
@fast
Por complemento: de los $C(10,\ 3) = 120$ tríos de puntos se quitan los que están alineados, $C(6,\ 3) = 20$ en $L_1$ y $C(4,\ 3) = 4$ en $L_2$: $120 - 24 = 96$.

@ejercicio
id: es-conteo-p05
tema: es-conteo
nivel: 5
pred: 2027-I
@q
Rosa tiene muchas monedas de S/ 1, S/ 2 y S/ 5. ¿De cuántas maneras distintas puede alinear 6 monedas sobre una mesa de modo que sumen S/ 15? (Las monedas del mismo valor son indistinguibles; importa el orden en la fila).
@opts
A) 6
B) 60
C) 72
D) 66
E) 90
@ans D
@idea
Primero hay que hallar **qué monedas** se usan (cuántas de cada valor) con dos ecuaciones: la cantidad de monedas y el monto. Luego, cada combinación se **ordena en fila con elementos repetidos**: permutación con repetición $\dfrac{6!}{a!\,b!\,c!}$.
@pista
Si usa $a$ monedas de S/ 1, $b$ de S/ 2 y $c$ de S/ 5: $a + b + c = 6$ y $a + 2b + 5c = 15$. Resta las ecuaciones.
@trad
Sean $a$, $b$ y $c$ las monedas de S/ 1, S/ 2 y S/ 5:

$$a + b + c = 6,\qquad a + 2b + 5c = 15$$

Restando: $b + 4c = 9$. Con enteros no negativos:

| $c$ | $b$ | $a = 6 - b - c$ | ¿Válido? |
|---|---|---|---|
| 0 | 9 | $-3$ | no |
| 1 | 5 | 0 | sí |
| 2 | 1 | 3 | sí |

**Cinco de S/ 2 y una de S/ 5:** $\dfrac{6!}{5!\cdot 1!} = 6$ filas.

**Tres de S/ 1, una de S/ 2 y dos de S/ 5:** $\dfrac{6!}{3!\cdot 1!\cdot 2!} = \dfrac{720}{12} = 60$ filas.

Total: $6 + 60 = 66$.

**Respuesta: 66 (D).**

@ejercicio
id: es-conteo-p06
tema: es-conteo
nivel: 4
pred: 2027-I
@q
Cuatro parejas de esposos van a almorzar a un restaurante de Huancayo y se sientan alrededor de una mesa circular. ¿De cuántas maneras pueden ubicarse si cada pareja debe sentarse junta?
@opts
A) 48
B) 384
C) 96
D) 144
E) 5 040
@ans C
@idea
Que cada pareja vaya **junta** se resuelve tratando a cada pareja como un **bloque**. Los bloques se ordenan en **permutación circular**, $(n - 1)!$, y luego se cuenta el orden interno de cada pareja.
@pista
Son 4 bloques alrededor de la mesa. ¿De cuántas formas se ordenan 4 elementos en círculo? ¿Y cada pareja por dentro?
@trad
Cada pareja forma un bloque: hay 4 bloques alrededor de la mesa.

Permutación circular de 4 bloques: $(4 - 1)! = 3! = 6$.

Dentro de cada bloque, los esposos pueden intercambiar sus lugares: $2$ formas por pareja, $2^4 = 16$ en total.

Por el principio de multiplicación: $6\cdot 16 = 96$.

**Respuesta: 96 (C).**
