@leccion rm-fracciones
titulo: Fracciones en razonamiento
resumen: Aprenderás a calcular fracciones de fracciones, lo que queda tras retiros sucesivos, y a resolver problemas de tanques, caños y trabajo conjunto con la reducción a la unidad.
prerrequisitos: nv-fracciones, rm-planteo

@examen
Es uno de los temas de Razonamiento Matemático con más preguntas: casi todos los exámenes de la UNCP traen una o dos. Se repiten estos modelos:

- **Gastos o ventas sucesivas:** «gasté 1/3 de lo que tenía y luego 1/4 de lo que me quedaba; me quedan S/ 60. ¿Cuánto tenía?».
- **Fracción de otra parte:** «gasté los 2/5 de lo que no gasté».
- **Depósitos o tanques** a los que se les saca agua por partes («se vende 1/4, luego 1/3 del resto…»), pidiendo la capacidad o lo que falta.
- **Caños y desagües:** un caño llena en $a$ horas y otro vacía en $b$ horas; piden el tiempo de llenado.
- **Fracción de una fracción:** «los 3/5 de los 2/3 de…».

Todo se resuelve con una sola idea: **«de» significa multiplicar** y **lo que queda es lo que no se sacó**.

@teoria La fracción de un total y la fracción de otra fracción
Una fracción $\dfrac{a}{b}$ **de una cantidad** se calcula multiplicando. La palabra «de», «del» o «de los» equivale a $\times$.

$$\dfrac{a}{b}\ \text{de}\ N = \dfrac{a}{b}\cdot N$$

> **Ejemplo:** los $\dfrac{3}{4}$ de 80 alumnos son $\dfrac{3}{4}\times 80 = 60$ alumnos.

La **fracción de una fracción** se multiplica: es una parte de una parte.

> **Ejemplo:** los $\dfrac{2}{3}$ de los $\dfrac{3}{5}$ de 150 son $\dfrac{2}{3}\cdot\dfrac{3}{5}\cdot 150 = \dfrac{2}{5}\cdot 150 = 60$. Así, 60 es los $\dfrac{2}{5}$ del total.

> **Recuerda:** si una fracción es de la cantidad **original**, multiplica por el total. Si es **de lo que queda**, multiplica por lo que quedó en ese momento.

@teoria Lo que queda: el complemento
Si sacas la fracción $\dfrac{a}{b}$ de algo, lo que queda es el **complemento** $1 - \dfrac{a}{b}$.

| Si gasto… | Me queda… |
|---|---|
| $\dfrac{1}{3}$ | $\dfrac{2}{3}$ |
| $\dfrac{2}{5}$ | $\dfrac{3}{5}$ |
| $\dfrac{3}{8}$ | $\dfrac{5}{8}$ |
| $\dfrac{7}{10}$ | $\dfrac{3}{10}$ |

> **Ejemplo:** de S/ 120, gasto $\dfrac{1}{3}$. Gasto $40$ y me quedan $120 - 40 = 80 = \dfrac{2}{3}(120)$.

> **Ojo:** «aumenta en sus $\dfrac{1}{4}$» no es $\dfrac{1}{4}$ del total: es $1 + \dfrac{1}{4} = \dfrac{5}{4}$ del total. «Disminuye en sus $\dfrac{1}{4}$» deja $1 - \dfrac{1}{4} = \dfrac{3}{4}$.

@teoria Retiros sucesivos
Cuando se saca algo varias veces, cada fracción es **del resto anterior**. Lo que queda al final es el producto de los complementos:

$$\text{queda} = N\cdot\left(1-\dfrac{a}{b}\right)\left(1-\dfrac{c}{d}\right)\cdots$$

> **Ejemplo:** a S/ 240 se le gasta $\dfrac{1}{4}$ y luego $\dfrac{1}{3}$ de lo que queda. Quedan $240\cdot\dfrac{3}{4}\cdot\dfrac{2}{3} = 120$.

Si te dan **lo que queda** y piden el total, **divide**: $N = \dfrac{\text{queda}}{\text{producto de complementos}}$.

> **Truco:** los numeradores y denominadores se «cruzan» y se simplifican: $\dfrac{3}{4}\cdot\dfrac{2}{3}=\dfrac{2}{4}=\dfrac{1}{2}$. Casi siempre el producto final es una fracción sencilla como $\dfrac{1}{2}$ o $\dfrac{1}{4}$.

> **Ojo:** no sumes las fracciones de cada retiro. Si gastas $\dfrac{1}{4}$ y después $\dfrac{1}{3}$ **del resto**, no gastaste $\dfrac{7}{12}$ del total: gastaste $\dfrac{1}{4} + \dfrac{1}{3}\cdot\dfrac{3}{4} = \dfrac{1}{2}$.

@teoria Fracción de lo que no gasté: razón parte a parte
En «gasté los $\dfrac{2}{5}$ **de lo que no gasté**», la fracción compara dos partes entre sí, no una parte con el total.

$$\dfrac{\text{gasté}}{\text{no gasté}}=\dfrac{2}{5}\quad\Longrightarrow\quad \text{gasté}=2k,\ \ \text{no gasté}=5k,\ \ \text{total}=7k$$

Es decir, gasté $\dfrac{2}{7}$ del total y no gasté $\dfrac{5}{7}$.

> **Ejemplo:** «Perdí los $\dfrac{3}{4}$ de lo que no perdí». Perdí $3k$, no perdí $4k$, total $7k$. Perdí $\dfrac{3}{7}$ del total.

> **Ojo:** «gasté los $\dfrac{2}{5}$ **de lo que tenía**» sí es una fracción del total: gasté $\dfrac{2}{5}$ y quedan $\dfrac{3}{5}$. Fíjate en lo que sigue a la palabra «de».

@teoria Tanques y caños: reducción a la unidad
Si un caño llena un tanque en $t$ horas, en **una hora** llena $\dfrac{1}{t}$ del tanque. Este es su **rendimiento**.

| Caño | Tiempo | En 1 hora |
|---|---|---|
| Llena el tanque en 6 h | 6 | $+\dfrac{1}{6}$ |
| Vacía el tanque en 4 h (desagüe) | 4 | $-\dfrac{1}{4}$ |

Con varios caños abiertos, **se suman los rendimientos** (los que llenan con signo $+$ y los desagües con $-$). El tiempo total es el inverso de esa suma.

$$t_{\text{juntos}} = \dfrac{1}{\dfrac{1}{t_1}+\dfrac{1}{t_2}-\dfrac{1}{t_3}}$$

> **Ejemplo:** un caño llena en 10 h y un desagüe vacía en 15 h. En una hora se llena $\dfrac{1}{10}-\dfrac{1}{15}=\dfrac{1}{30}$. El tanque se llena en 30 h.

Si el tiempo transcurrido es $x$ horas, lo llenado es $x\cdot\dfrac{1}{t}$ y lo que falta es $1-\dfrac{x}{t}$.

@teoria Trabajo conjunto
Es el mismo problema que los caños: cada obrero (o máquina) hace $\dfrac{1}{t}$ de la obra por día. Dos obreros que tardan $a$ y $b$ días por separado, juntos tardan:

$$t=\dfrac{a\cdot b}{a+b}$$

> **Ejemplo:** Juan hace una obra en 12 días y Pedro en 6. Juntos: $\dfrac{12\cdot 6}{12+6}=4$ días.

Si trabajan **por tramos**, calcula lo que avanza cada tramo y resta de la unidad lo que falta.

> **Ejemplo:** Juan solo trabaja 6 días: avanza $\dfrac{6}{12}=\dfrac{1}{2}$ de la obra. Falta $\dfrac{1}{2}$. Pedro lo termina en $\dfrac{1}{2}\cdot 6=3$ días.

> **Recuerda:** el tiempo en conjunto siempre es **menor** que el menor de los tiempos individuales. Sirve para descartar alternativas.

@formulas
- «De» $=\times$: $\dfrac{a}{b}\ \text{de}\ N=\dfrac{a}{b}N$.
- Lo que queda: $1-\dfrac{a}{b}$. Retiros sucesivos: $\text{queda}=N\prod\left(1-\dfrac{a_i}{b_i}\right)$.
- Total desde lo que queda: $N=\dfrac{\text{queda}}{\prod(1-\text{fracciones})}$.
- «Gasté $\dfrac{a}{b}$ de lo que no gasté»: total $=a+b$ partes; gasté $\dfrac{a}{a+b}$.
- Rendimiento de un caño o de un obrero: $\dfrac{1}{t}$ por unidad de tiempo; el desagüe resta.
- Dos que trabajan juntos: $t=\dfrac{ab}{a+b}$.

@errores
- Sumar las fracciones de retiros sucesivos como si fueran todas del total.
- Usar $\dfrac{a}{b}$ en lugar de su complemento $1-\dfrac{a}{b}$ al calcular lo que queda.
- Entender «gasté $\dfrac{2}{5}$ de lo que no gasté» como $\dfrac{2}{5}$ del total (el total es 7 partes, no 5).
- Promediar tiempos de caños: dos caños de 6 h y 12 h **no** llenan en 9 h.
- Olvidar el signo negativo del desagüe.
- Pedir «lo que falta» y responder lo ya hecho.

@ejemplo Retiros sucesivos, hallar el total
@q
Una comerciante de Huancayo gastó $\dfrac{1}{3}$ de su dinero en pasajes y luego $\dfrac{1}{4}$ de lo que le quedaba en comida. Si aún tiene S/ 60, ¿cuánto dinero tenía al inicio?
@idea
Se aplica **Retiros sucesivos**: cada fracción es del resto anterior, y como dan lo que **queda** y piden el total, hay que dividir entre el producto de los complementos.
@trad
Después de los pasajes queda $1-\dfrac{1}{3}=\dfrac{2}{3}$ del dinero.

Luego gasta $\dfrac{1}{4}$ de ese resto, así que queda $\dfrac{3}{4}$ del resto:

$$\dfrac{2}{3}\cdot\dfrac{3}{4}=\dfrac{1}{2}\ \text{del dinero inicial}$$

Si la mitad del dinero son S/ 60, el dinero inicial fue $60\times 2=120$.

Comprueba: gastó 40 en pasajes (quedan 80), luego $\dfrac{1}{4}(80)=20$ en comida (quedan 60). ✓.

**Respuesta: S/ 120.**
@fast
Piensa «lo que queda» desde el final: antes de la comida tenía $60\div\dfrac{3}{4}=80$; antes de los pasajes tenía $80\div\dfrac{2}{3}=120$. Es el método del cangrejo con fracciones.

@ejemplo «Gasté los 2/5 de lo que no gasté»
@q
Rosa gastó los $\dfrac{2}{5}$ de lo que no gastó. Si gastó S/ 80, ¿cuánto dinero tenía?
@idea
Se aplica **Fracción de lo que no gasté**: la fracción compara la parte gastada con la parte no gastada, así que se usa una constante $k$ y el total es la suma de las dos partes.
@trad
Gastó $2k$ y no gastó $5k$. El total es $2k+5k=7k$.

Como gastó S/ 80: $2k=80$, entonces $k=40$.

Total $=7k=7(40)=280$. Comprueba: no gastó $5(40)=200$ y $\dfrac{2}{5}(200)=80$. ✓.

**Respuesta: S/ 280.**
@fast
Gastó $\dfrac{2}{7}$ del total. Entonces total $=80\cdot\dfrac{7}{2}=280$. Para descartar alternativas: el total debe ser mayor que 80 y múltiplo de 7.

@ejemplo Un caño que llena y un desagüe que vacía
@q
Un caño llena un tanque en 10 horas y un desagüe lo vacía en 15 horas. Si con el tanque vacío se abren ambos, ¿en cuántas horas se llena?
@idea
Se aplica **Tanques y caños: reducción a la unidad**. Se calcula lo que hace cada uno en una hora; el desagüe resta.
@trad
En 1 hora el caño llena $\dfrac{1}{10}$ y el desagüe vacía $\dfrac{1}{15}$. Lo neto en una hora es:

$$\dfrac{1}{10}-\dfrac{1}{15}=\dfrac{3-2}{30}=\dfrac{1}{30}$$

Si en 1 hora se llena $\dfrac{1}{30}$, el tanque completo se llena en 30 horas.

**Respuesta: 30 horas.**
@fast
Para dos caños, $t=\dfrac{t_1 t_2}{t_2-t_1}$ cuando uno llena y el otro vacía: $\dfrac{10\cdot 15}{15-10}=30$. Si ambos llenan, $\dfrac{t_1 t_2}{t_1+t_2}$. El resultado es **mayor** que el tiempo del caño que llena (30 > 10), porque el desagüe estorba.

@ejercicio
id: rm-fracciones-e01
nivel: 1
diag: si
@q
De los 240 estudiantes de un colegio de Huancayo, los $\dfrac{3}{8}$ son mujeres y de ellas la tercera parte usa lentes. ¿Cuántas mujeres usan lentes?
@opts
A) 20
B) 60
C) 30
D) 40
E) 90
@ans C
@idea
Es **fracción de una fracción**: la tercera parte *de* las mujeres, que a su vez son $\dfrac{3}{8}$ *de* 240. «De» significa multiplicar.
@pista
Primero halla cuántas son las mujeres.
@trad
Mujeres: $\dfrac{3}{8}\times 240 = 90$.

Con lentes: $\dfrac{1}{3}\times 90 = 30$.

**Respuesta: 30 (C).** El 90 es el total de mujeres y el 20 sale de dividir entre 3 un valor equivocado.
@fast
$\dfrac{1}{3}\cdot\dfrac{3}{8}=\dfrac{1}{8}$ y $\dfrac{1}{8}\times 240 = 30$.

@ejercicio
id: rm-fracciones-e02
nivel: 1
@q
Un tanque contiene 600 litros de agua. Se extrae $\dfrac{1}{4}$ del contenido y luego $\dfrac{1}{3}$ de lo que quedaba. ¿Cuántos litros quedan?
@opts
A) 300
B) 250
C) 350
D) 400
E) 450
@ans A
@idea
**Retiros sucesivos**: el segundo retiro es de lo que quedaba, no del total.
@trad
Primer retiro: $\dfrac{1}{4}(600)=150$, quedan $450$.

Segundo retiro: $\dfrac{1}{3}(450)=150$, quedan $450-150=300$.

**Respuesta: 300 (A).** El 250 resulta de sacar $\dfrac{1}{3}$ del total original (200) en el segundo retiro.
@fast
Queda $\dfrac{3}{4}\cdot\dfrac{2}{3}=\dfrac{1}{2}$ del agua: $600\cdot\dfrac{1}{2}=300$.

@ejercicio
id: rm-fracciones-e03
nivel: 2
@q
Karina gastó los $\dfrac{3}{5}$ de lo que no gastó. Si le quedan S/ 160, ¿cuánto dinero tenía?
@opts
A) 224
B) 288
C) 320
D) 400
E) 256
@ans E
@idea
**Fracción de lo que no gasté**: $\dfrac{3}{5}$ compara «gastó» con «no gastó». Lo que le *queda* es lo no gastado.
@pista
Las partes son 3 (gastó) y 5 (no gastó).
@trad
Gastó $3k$ y no gastó $5k$. Le quedan S/ 160, es decir lo no gastado: $5k=160$, entonces $k=32$.

Gastó $3(32)=96$ y el total es $3k+5k=8k=8(32)=256$.

Comprueba: $\dfrac{3}{5}(160)=96$ y $96+160=256$. ✓.

**Respuesta: 256 (E).** El 400 resulta de creer que gastó $\dfrac{3}{5}$ del total y que $\dfrac{2}{5}=160$.
@fast
No gastó $\dfrac{5}{8}$ del total, luego total $=160\cdot\dfrac{8}{5}=256$.

@ejercicio
id: rm-fracciones-e04
nivel: 2
diag: si
@q
Un caño llena un tanque en 6 horas y otro caño lo llena en 12 horas. ¿En cuántas horas lo llenan abiertos juntos?
@opts
A) 3
B) 4
C) 6
D) 8
E) 9
@ans B
@idea
**Tanques y caños**: se suman los rendimientos por hora. Los tiempos **no** se promedian.
@trad
En una hora el primero llena $\dfrac{1}{6}$ y el segundo $\dfrac{1}{12}$:

$$\dfrac{1}{6}+\dfrac{1}{12}=\dfrac{2+1}{12}=\dfrac{3}{12}=\dfrac{1}{4}$$

Si en 1 hora llenan $\dfrac{1}{4}$, tardan 4 horas.

**Respuesta: 4 (B).** El 9 sale de promediar 6 y 12, error muy común.
@fast
$t=\dfrac{6\cdot 12}{6+12}=\dfrac{72}{18}=4$. Además el resultado debe ser menor que 6 (el menor de los tiempos): quedan solo 3 y 4.

@ejercicio
id: rm-fracciones-e05
nivel: 2
@q
Un comerciante de Chupaca vende en la mañana $\dfrac{1}{3}$ de sus sacos de papa y por la tarde $\dfrac{1}{4}$ de los que le quedaban. Si todavía tiene 150 sacos, ¿cuántos tenía al inicio?
@opts
A) 200
B) 250
C) 360
D) 300
E) 450
@ans D
@idea
**Retiros sucesivos** con dato final: divide lo que queda entre el producto de los complementos.
@trad
Queda $\dfrac{2}{3}$ después de la mañana y $\dfrac{3}{4}$ de eso después de la tarde:

$$\dfrac{2}{3}\cdot\dfrac{3}{4}=\dfrac{1}{2}$$

La mitad del total son 150 sacos, luego el total era $2\times 150=300$.

Comprueba: mañana vende 100 (quedan 200), tarde vende 50 (quedan 150). ✓.

**Respuesta: 300 (D).** El 360 sale de pensar que vendió $\dfrac{1}{3}+\dfrac{1}{4}$ del total y quedó $\dfrac{5}{12}$.
@fast
Retrocede: $150\div\dfrac{3}{4}=200$ y $200\div\dfrac{2}{3}=300$.

@ejercicio
id: rm-fracciones-e06
nivel: 2
@q
Juan hace una obra en 12 días y Pedro la hace en 18 días. Trabajan juntos 4 días y luego Pedro continúa solo hasta terminar. ¿Cuántos días trabajó Pedro en total?
@opts
A) 8
B) 10
C) 12
D) 14
E) 16
@ans C
@idea
**Trabajo conjunto por tramos**: se calcula la parte de obra de cada tramo y lo que falta se completa con el rendimiento de quien sigue.
@trad
En 4 días juntos: Juan avanza $\dfrac{4}{12}=\dfrac{1}{3}$ y Pedro $\dfrac{4}{18}=\dfrac{2}{9}$. Entre los dos: $\dfrac{3}{9}+\dfrac{2}{9}=\dfrac{5}{9}$.

Falta $1-\dfrac{5}{9}=\dfrac{4}{9}$. Pedro hace $\dfrac{1}{18}$ por día: $\dfrac{4}{9}\cdot 18=8$ días más.

Pedro trabajó $4+8=12$ días.

**Respuesta: 12 (C).** El 8 son solo los días que trabajó solo.
@fast
Con MCM 36: la obra tiene 36 partes; Juan hace 3 por día y Pedro 2. Juntos 4 días: $4(5)=20$ partes. Faltan 16 partes y Pedro hace 2 por día: 8 días. Total de Pedro: $4+8=12$.

@ejercicio
id: rm-fracciones-e07
nivel: 3
@q
Un caño llena un tanque en 8 horas y un desagüe lo vacía en 16 horas. Con el tanque vacío se abren ambos durante 6 horas; luego se cierra el desagüe. ¿Cuántas horas más tarda el caño en terminar de llenar el tanque?
@opts
A) 3
B) 4
C) 6
D) 8
E) 5
@ans E
@idea
**Tanques y caños** por tramos: primero el avance neto con ambos abiertos, luego el tiempo del caño solo para lo que falta.
@pista
Con ambos abiertos, el rendimiento por hora es $\dfrac{1}{8}-\dfrac{1}{16}$.
@trad
Rendimiento neto: $\dfrac{1}{8}-\dfrac{1}{16}=\dfrac{1}{16}$ por hora. En 6 horas: $\dfrac{6}{16}=\dfrac{3}{8}$ del tanque.

Falta $1-\dfrac{3}{8}=\dfrac{5}{8}$. El caño solo llena $\dfrac{1}{8}$ por hora: $\dfrac{5}{8}\div\dfrac{1}{8}=5$ horas.

**Respuesta: 5 (E).** El 6 resulta de creer que sigue el desagüe abierto o de no restar lo avanzado.
@fast
Toma el tanque de 16 litros: el caño echa 2 L/h y el desagüe saca 1 L/h. En 6 h quedan $6(1)=6$ L; faltan 10 L; el caño solo echa 2 L/h: 5 horas.

@ejercicio
id: rm-fracciones-e08
nivel: 3
@q
Un padre reparte su herencia: al hijo mayor le da $\dfrac{1}{3}$ del total; al segundo, $\dfrac{1}{2}$ de lo que quedaba; al tercero, $\dfrac{1}{4}$ de lo que quedaba después. Lo que sobra, S/ 9 000, lo dona. ¿A cuánto ascendía la herencia?
@opts
A) 36 000
B) 27 000
C) 24 000
D) 18 000
E) 45 000
@ans A
@idea
**Retiros sucesivos** con tres retiros y dato final: cada fracción es del resto anterior. Lo donado es lo que queda.
@trad
Tras el mayor queda $\dfrac{2}{3}$; tras el segundo, $\dfrac{1}{2}$ de eso; tras el tercero, $\dfrac{3}{4}$ de lo anterior:

$$\dfrac{2}{3}\cdot\dfrac{1}{2}\cdot\dfrac{3}{4}=\dfrac{1}{4}$$

Si $\dfrac{1}{4}$ del total es S/ 9 000, la herencia es $4\times 9\,000=36\,000$.

Comprueba: mayor 12 000 (quedan 24 000); segundo 12 000 (quedan 12 000); tercero 3 000 (quedan 9 000). ✓.

**Respuesta: S/ 36 000 (A).** El 24 000 sale de ignorar el tercer retiro.
@fast
Retrocede desde 9 000: $9\,000\div\dfrac{3}{4}=12\,000$; $12\,000\div\dfrac{1}{2}=24\,000$; $24\,000\div\dfrac{2}{3}=36\,000$.
