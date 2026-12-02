@ejercicio
id: rm-fracciones-r01
tema: rm-fracciones
nivel: 3
@q
Una comerciante de Huancayo gasta $\dfrac14$ de su dinero en pasajes y luego $\dfrac25$ de lo que le quedaba en comida. Si todavía tiene S/ 180, ¿cuánto dinero tenía al inicio?
@opts
A) S/ 360
B) S/ 400
C) S/ 480
D) S/ 320
E) S/ 450
@ans B
@idea
Se aplica **Retiros sucesivos**: cada retiro es una fracción del resto del paso anterior, por lo que lo que queda se obtiene multiplicando los complementos: $\left(1-\frac14\right)\left(1-\frac25\right)$.
@pista
Después del primer gasto queda $\frac34$ del total; después del segundo, queda $\frac35$ de eso.
@trad
Sea $T$ el dinero inicial.

Tras los pasajes queda $\dfrac34 T$. Tras la comida queda $\dfrac35$ de lo anterior: $\dfrac35\cdot\dfrac34 T = \dfrac{9}{20}T$.

Esa fracción es S/ 180: $\dfrac{9}{20}T = 180$, entonces $T = 180\cdot\dfrac{20}{9} = 400$.

Comprobación: gasta $100$ en pasajes y quedan 300; gasta $\frac25\cdot 300 = 120$ en comida y quedan 180.

**Respuesta: S/ 400 (B).**
@fast
$\dfrac{9}{20}$ del total son S/ 180, entonces $\dfrac{1}{20}$ son S/ 20 y el total es $20 \cdot 20 = 400$.

@ejercicio
id: rm-fracciones-r02
tema: rm-fracciones
nivel: 5
@q
Un estanque se llena con el caño A en 12 horas y con el caño B en 15 horas; un desagüe C lo vacía en 20 horas. Con el estanque vacío se abren A y C durante 6 horas, y luego se abre también B (sin cerrar los otros). ¿Cuántas horas más tardará en llenarse el estanque?
@opts
A) 6
B) 14
C) 8
D) 10
E) 12
@ans C
@idea
Se aplica **Tanques y caños: reducción a la unidad**: se pasa cada tiempo a la fracción del estanque por hora ($\frac1{12}$, $\frac1{15}$, $-\frac1{20}$), los caños suman y el desagüe resta, y se trabaja por etapas (primero A y C, luego los tres).
@pista
En la primera etapa solo trabajan A (que llena) y C (que vacía).
@trad
Por hora: A llena $\dfrac1{12}$, B llena $\dfrac1{15}$ y C vacía $\dfrac1{20}$.

**Primera etapa (A y C, 6 h).** Por hora: $\dfrac1{12} - \dfrac1{20} = \dfrac{5 - 3}{60} = \dfrac1{30}$. En 6 h se llena $\dfrac{6}{30} = \dfrac15$ del estanque.

**Segunda etapa (A, B y C).** Por hora: $\dfrac1{12} + \dfrac1{15} - \dfrac1{20} = \dfrac{5 + 4 - 3}{60} = \dfrac{6}{60} = \dfrac1{10}$.

Falta llenar $1 - \dfrac15 = \dfrac45$. Tiempo: $\dfrac{4/5}{1/10} = 8$ horas.

**Respuesta: 8 (C).**
@fast
Con el mínimo común múltiplo 60 como capacidad: A llena 5, B llena 4 y C vacía 3 por hora. En 6 h con A y C: $6\cdot 2 = 12$ litros. Faltan 48 y con los tres entran $5+4-3 = 6$ por hora: $48 \div 6 = 8$ h. (La alternativa B, 14, es el tiempo total y la D, 10, es el tiempo con los tres abiertos desde el inicio.)

@ejercicio
id: rm-fracciones-r03
tema: rm-fracciones
nivel: 6
@q
Tres obreros A, B y C pueden hacer una obra así: A y B juntos en 12 días, B y C juntos en 15 días, A y C juntos en 20 días. Los tres trabajan juntos durante 4 días; luego se retira B y los otros dos terminan la obra. ¿Cuántos días trabajó C en total?
@opts
A) 12
B) 14
C) 18
D) 16
E) 20
@ans D
@idea
Se aplica **Trabajo conjunto**: los datos son tasas de a dos, que se suman como fracciones de obra por día. Sumando las tres tasas se obtiene $2(A+B+C)$, y de ahí sale la tasa de los tres juntos y, restando, la de cada uno.
@pista
Suma $\frac1{12} + \frac1{15} + \frac1{20}$: es el doble de lo que hacen los tres juntos en un día.
@trad
En un día: $A+B = \dfrac1{12}$, $B+C = \dfrac1{15}$, $A+C = \dfrac1{20}$.

Sumando: $2(A+B+C) = \dfrac{5 + 4 + 3}{60} = \dfrac{12}{60} = \dfrac15$, así que $A + B + C = \dfrac1{10}$ (los tres hacen la obra en 10 días).

Entonces $A = \dfrac1{10} - \dfrac1{15} = \dfrac1{30}$ y $C = \dfrac1{10} - \dfrac1{12} = \dfrac1{60}$.

En 4 días, los tres hacen $\dfrac{4}{10} = \dfrac25$ de la obra. Falta $\dfrac35$.

A y C juntos hacen $\dfrac1{30} + \dfrac1{60} = \dfrac1{20}$ por día; terminan el resto en $\dfrac{3/5}{1/20} = 12$ días.

C trabajó $4 + 12 = 16$ días.

**Respuesta: 16 (D).**
@fast
Con la obra de 60 unidades: A y B hacen 5 por día, B y C 4 y A y C 3. Los tres juntos: $\dfrac{5 + 4 + 3}{2} = 6$ por día. En 4 días: 24; faltan 36, y A con C hacen 3 por día: $36 \div 3 = 12$ días. Total de C: $4 + 12 = 16$. (La alternativa A, 12, son solo los días finales.)

@ejercicio
id: rm-fracciones-r04
tema: rm-fracciones
nivel: 6
@q
Un ciclista recorre un camino de Huancayo a Concepción. Hace $\dfrac14$ del camino a 12 km/h, luego $\dfrac13$ de lo que le faltaba a 20 km/h y el resto a 30 km/h. ¿Cuál es su velocidad media en todo el recorrido, en km/h?
@opts
A) 18
B) 21
C) 22
D) 23
E) 20
@ans E
@idea
Se combinan **Retiros sucesivos** y **Velocidad media**: primero se traducen los tramos a fracciones del camino ($\frac14$, $\frac13$ de $\frac34$ y el resto), y luego se usa velocidad media $= \dfrac{\text{distancia total}}{\text{tiempo total}}$, no el promedio de velocidades.
@pista
Elige una distancia total que sea múltiplo de 4 y de 3 para evitar fracciones; por ejemplo 60 km.
@trad
Sea el camino de 60 km.

Primer tramo: $\dfrac14\cdot 60 = 15$ km a 12 km/h: $\dfrac{15}{12} = 1{,}25$ h.

Quedan $45$ km. Segundo tramo: $\dfrac13\cdot 45 = 15$ km a 20 km/h: $\dfrac{15}{20} = 0{,}75$ h.

Tercer tramo: los $30$ km restantes a 30 km/h: $1$ h.

Tiempo total: $1{,}25 + 0{,}75 + 1 = 3$ h.

Velocidad media: $\dfrac{60}{3} = 20$ km/h.

**Respuesta: 20 (E).**
@fast
Tramos: $\frac14$, $\frac14$ y $\frac12$ del camino. Tiempo por unidad de camino: $\dfrac{1/4}{12} + \dfrac{1/4}{20} + \dfrac{1/2}{30} = \dfrac{5 + 3 + 4}{240} = \dfrac{1}{20}$, entonces la velocidad media es 20 km/h. Cuidado: 23 es el promedio ponderado por distancias y es un error.
