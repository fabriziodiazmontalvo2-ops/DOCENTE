@leccion rm-moviles
titulo: Móviles: velocidad, encuentro, alcance, trenes y ríos
resumen: Aprenderás a usar d = v·t, a convertir km/h en m/s y a resolver problemas de velocidad media, encuentro, alcance, trenes con túneles y lanchas con corriente de río.
prerrequisitos: nv-proporcion, ar-magnitudes

@examen
En la UNCP los problemas de móviles aparecen de vez en cuando, pero siempre son de **una sola idea**. Por ejemplo, en una selección se preguntó por dos autos en trayectorias perpendiculares y el tiempo de mínima distancia. Los modelos más probables son:

- **d = v·t con conversión de unidades.** La trampa es mezclar km/h con m/s o metros con kilómetros.
- **Encuentro y alcance.** Dos móviles que se acercan o uno que persigue a otro.
- **Velocidad media.** Un viaje con tramos distintos o una ida y vuelta.
- **Trenes y túneles, y lanchas en ríos** (clásicos de academia).

Casi todo se reduce a escribir la relación $d = v \cdot t$ **con las mismas unidades** y a identificar si las velocidades se **suman** (se acercan) o se **restan** (uno persigue).

@teoria Distancia, velocidad y tiempo
Si un móvil va con **velocidad constante** $v$ durante un tiempo $t$, recorre una distancia

$$d = v \cdot t \qquad v = \frac{d}{t} \qquad t = \frac{d}{v}$$

Se recuerda con el triángulo: arriba $d$, abajo $v$ y $t$. Tapa lo que buscas y lo que queda es la operación.

> **Ejemplo:** un bus de Huancayo a Jauja va a 60 km/h durante 45 minutos. Pasa 45 min a horas: $\dfrac{45}{60} = 0{,}75$ h. Distancia: $60 \cdot 0{,}75 = 45$ km.

> **Ojo:** $v$, $d$ y $t$ deben usar **unidades compatibles**: km con h, o m con s. Si te dan minutos y la velocidad está en km/h, convierte los minutos a horas.

@teoria Conversión km/h ↔ m/s
Como $1\ \text{km} = 1\,000\ \text{m}$ y $1\ \text{h} = 3\,600\ \text{s}$:

$$1\ \frac{\text{km}}{\text{h}} = \frac{1\,000}{3\,600}\ \frac{\text{m}}{\text{s}} = \frac{5}{18}\ \frac{\text{m}}{\text{s}}$$

| Para pasar de… | a… | Multiplica por |
|---|---|---|
| km/h | m/s | $\dfrac{5}{18}$ |
| m/s | km/h | $\dfrac{18}{5}$ |

> **Ejemplo:** $72\ \text{km/h} = 72 \cdot \dfrac{5}{18} = 20\ \text{m/s}$. Al revés, $15\ \text{m/s} = 15 \cdot \dfrac{18}{5} = 54\ \text{km/h}$.

> **Truco:** velocidades «amigas» que conviene memorizar: $18\ \text{km/h} = 5\ \text{m/s}$, $36\ \text{km/h} = 10\ \text{m/s}$, $54\ \text{km/h} = 15\ \text{m/s}$, $72\ \text{km/h} = 20\ \text{m/s}$.

@teoria Velocidad media
La **velocidad media** de todo un viaje es la distancia **total** dividida entre el tiempo **total**:

$$v_m = \frac{d_{\text{total}}}{t_{\text{total}}}$$

No es el promedio de las velocidades, salvo que los tiempos sean iguales.

> **Ejemplo:** un ciclista recorre 20 km en 1 h y otros 20 km en 2 h. Total: 40 km en 3 h, entonces $v_m = \dfrac{40}{3} \approx 13{,}3$ km/h. El promedio de sus velocidades (20 y 10) sería 15 km/h: es falso.

**Ida y vuelta por el mismo camino** a velocidades $v_1$ y $v_2$:

$$v_m = \frac{2\,v_1\,v_2}{v_1 + v_2}$$

> **Ejemplo:** va a 30 km/h y regresa a 60 km/h. $v_m = \dfrac{2 \cdot 30 \cdot 60}{30 + 60} = \dfrac{3\,600}{90} = 40$ km/h, no 45.

@teoria Encuentro y alcance
Dos móviles que parten a la vez, separados una distancia $d$:

- **Encuentro** (van uno hacia el otro): las velocidades **se suman**.

$$t_{\text{encuentro}} = \frac{d}{v_1 + v_2}$$

- **Alcance** (uno persigue al otro en el mismo sentido): las velocidades **se restan**, la del más rápido menos la del más lento.

$$t_{\text{alcance}} = \frac{d}{v_1 - v_2}$$

> **Ejemplo:** dos ciclistas separados 45 km van uno hacia otro a 12 y 18 km/h. Se encuentran a las $\dfrac{45}{12 + 18} = 1{,}5$ h.

> **Ejemplo:** un auto a 80 km/h persigue a una moto que lleva 30 km de ventaja y va a 50 km/h. Lo alcanza en $\dfrac{30}{80 - 50} = 1$ h.

> **Ojo:** si el más lento sale antes, la distancia $d$ de la fórmula es la **ventaja** que ya lleva cuando sale el otro: $d = v_{\text{lento}} \cdot t_{\text{ventaja}}$.

@teoria Trenes y túneles
Un tren no es un punto: tiene **largo**. Por eso hay que sumar su largo al tramo que debe cruzar.

| Situación | Distancia que debe recorrer el tren |
|---|---|
| Pasa frente a un poste o a una persona | Su propio largo $L$ |
| Cruza un túnel o un puente de largo $T$ | $L + T$ |
| Dos trenes en **sentidos contrarios** se cruzan | $L_1 + L_2$ con velocidad $v_1 + v_2$ |
| Un tren **alcanza y pasa** a otro del mismo sentido | $L_1 + L_2$ con velocidad $v_1 - v_2$ |

> **Ejemplo:** un tren de 100 m que va a 10 m/s cruza un puente de 200 m. Recorre $100 + 200 = 300$ m y tarda $\dfrac{300}{10} = 30$ s.

> **Truco:** «cruza totalmente» significa desde que la **locomotora entra** hasta que el **último vagón sale**: por eso se suman los largos.

@teoria Corrientes de río
Una lancha tiene su velocidad propia $v$ (en agua quieta) y el río tiene velocidad de corriente $c$.

- **A favor de la corriente:** $v + c$.
- **En contra de la corriente:** $v - c$.

De ahí salen dos fórmulas muy útiles para despejar:

$$v = \frac{v_{\text{a favor}} + v_{\text{en contra}}}{2} \qquad c = \frac{v_{\text{a favor}} - v_{\text{en contra}}}{2}$$

> **Ejemplo:** una lancha baja a 20 km/h y sube a 12 km/h. Su velocidad propia es $\dfrac{20 + 12}{2} = 16$ km/h y la corriente es $\dfrac{20 - 12}{2} = 4$ km/h.

@teoria Trayectorias perpendiculares y mínima distancia
Cuando dos móviles van por caminos que forman un ángulo recto, la distancia entre ellos en cada instante es la hipotenusa de un triángulo rectángulo, por Pitágoras.

Si el auto A está a $a$ km del cruce y se acerca a $v_A$, mientras el auto B está en el cruce y se aleja por el camino perpendicular a $v_B$, después de $t$ horas:

$$D^2 = (a - v_A t)^2 + (v_B t)^2$$

$D$ es mínima cuando esa suma de cuadrados lo es. El mínimo ocurre en

$$t = \frac{a\, v_A}{v_A^2 + v_B^2}$$

> **Ejemplo:** $a = 8$ km, $v_A = 4$ km/h y $v_B = 3$ km/h. $t = \dfrac{8 \cdot 4}{4^2 + 3^2} = \dfrac{32}{25} = 1{,}28$ h. En ese instante: $D^2 = (8 - 5{,}12)^2 + (3{,}84)^2 = 8{,}2944 + 14{,}7456 = 23{,}04$, es decir, $D = 4{,}8$ km.

@formulas
- $d = v \cdot t$, $\quad v = \dfrac{d}{t}$, $\quad t = \dfrac{d}{v}$.
- $\text{km/h} \to \text{m/s}$: $\times \dfrac{5}{18}$. $\text{m/s} \to \text{km/h}$: $\times \dfrac{18}{5}$.
- Velocidad media: $\dfrac{d_{\text{total}}}{t_{\text{total}}}$. Ida y vuelta: $\dfrac{2v_1v_2}{v_1+v_2}$.
- Encuentro: $t = \dfrac{d}{v_1 + v_2}$. Alcance: $t = \dfrac{d}{v_1 - v_2}$.
- Tren que cruza un túnel: $d = L + T$. Dos trenes: $d = L_1 + L_2$.
- Río: a favor $= v + c$; en contra $= v - c$; $v = \dfrac{\text{favor} + \text{contra}}{2}$; $c = \dfrac{\text{favor} - \text{contra}}{2}$.

@errores
- Mezclar km/h con minutos o con metros sin convertir.
- Calcular la velocidad media como el promedio simple de las velocidades.
- En el alcance, sumar las velocidades en lugar de restarlas.
- En el encuentro, restar las velocidades.
- Olvidar el largo del tren: usar solo la longitud del túnel.
- Al multiplicar por $\dfrac{5}{18}$ en vez de $\dfrac{18}{5}$ (o al revés). Comprueba: de km/h a m/s el número **baja**.
- En ríos, creer que la velocidad de la lancha es la suma de a favor y en contra, sin dividir entre 2.

@ejemplo De la teoría al ejercicio: conversión y distancia
@q
Un ciclista de la ciudad de Huancayo avanza a 18 km/h. ¿Cuántos metros recorre en 40 segundos?
@idea
La velocidad está en km/h y el tiempo en segundos: se aplica la tarjeta **Conversión km/h ↔ m/s** antes de usar $d = v \cdot t$.
@trad
Convierte la velocidad: $18 \cdot \dfrac{5}{18} = 5$ m/s.

Aplica $d = v \cdot t$ con metros y segundos: $d = 5 \cdot 40 = 200$ m.

**Respuesta: 200 m.**
@fast
Recuerda que $18\ \text{km/h} = 5\ \text{m/s}$ (la velocidad «amiga»). Entonces $5 \cdot 40 = 200$ m.

@ejemplo De la teoría al ejercicio: tren y túnel
@q
Un tren de 100 m de largo atraviesa totalmente un túnel de 200 m en 20 segundos. ¿Cuál es su velocidad en km/h?
@idea
Un tren que cruza un túnel recorre «túnel más su propio largo» (tarjeta **Trenes y túneles**). La pista es la palabra «totalmente».
@trad
Distancia recorrida: $100 + 200 = 300$ m.

Velocidad: $v = \dfrac{300}{20} = 15$ m/s.

Convierte a km/h: $15 \cdot \dfrac{18}{5} = 54$ km/h.

**Respuesta: 54 km/h.**
@fast
Si solo usas el túnel, obtendrías $\dfrac{200}{20} = 10$ m/s $= 36$ km/h: es la trampa. Con el largo del tren, 15 m/s y de ahí a 54 km/h con la tabla de velocidades amigas ($15\ \text{m/s} = 54\ \text{km/h}$).

@ejemplo De la teoría al ejercicio: velocidad media de ida y vuelta
@q
Un mototaxi va de Chilca a Huancayo a 30 km/h y regresa por el mismo camino a 60 km/h. ¿Cuál es su velocidad media en todo el recorrido?
@idea
Es una ida y vuelta por el mismo camino, así que se aplica la tarjeta **Velocidad media**: distancia total entre tiempo total. El error típico es promediar 30 y 60.
@trad
No se conoce la distancia, pero se puede tomar un valor cómodo: sea 60 km cada tramo.

Ida: $\dfrac{60}{30} = 2$ h. Vuelta: $\dfrac{60}{60} = 1$ h.

Distancia total: $120$ km. Tiempo total: $3$ h.

$$v_m = \frac{120}{3} = 40 \text{ km/h}$$

**Respuesta: 40 km/h.**
@fast
Usa la fórmula de ida y vuelta: $\dfrac{2 \cdot 30 \cdot 60}{30 + 60} = \dfrac{3\,600}{90} = 40$.

@ejercicio
id: rm-moviles-e01
nivel: 1
diag: si
@q
Un auto viaja a 72 km/h. ¿Cuántos segundos tarda en recorrer 500 metros?
@opts
A) 36
B) 20
C) 25
D) 30
E) 40
@ans C
@idea
La velocidad está en km/h y la distancia en metros: primero se convierte con la tarjeta **Conversión km/h ↔ m/s** y luego se usa $t = \dfrac{d}{v}$.
@trad
Convierte: $72 \cdot \dfrac{5}{18} = 20$ m/s.

Tiempo: $t = \dfrac{500}{20} = 25$ s.

**Respuesta: 25 segundos (C).** La alternativa 36 sale de dividir 72 entre 2 sin pensar.
@fast
Con la velocidad amiga $72\ \text{km/h} = 20\ \text{m/s}$, el auto recorre 20 m cada segundo; en 500 m: $500 \div 20 = 25$ s.

@ejercicio
id: rm-moviles-e02
nivel: 1
@q
Huancayo y Jauja están a 45 km. A las 8 a. m. un ciclista sale de Huancayo hacia Jauja a 12 km/h y, a la misma hora, otro sale de Jauja hacia Huancayo a 18 km/h. ¿A qué distancia de Huancayo se encuentran?
@opts
A) 18 km
B) 27 km
C) 22,5 km
D) 30 km
E) 15 km
@ans A
@idea
Dos móviles que se acercan: se aplica **Encuentro** con velocidades que se suman. Luego se calcula la distancia que recorrió el que salió de Huancayo.
@trad
Tiempo de encuentro: $t = \dfrac{45}{12 + 18} = 1{,}5$ h.

El ciclista de Huancayo recorre $12 \cdot 1{,}5 = 18$ km.

**Respuesta: 18 km (A).** La alternativa 27 km es lo que recorre el que sale de Jauja ($18 \cdot 1{,}5$).
@fast
Los dos recorren distancias proporcionales a sus velocidades: $12 : 18 = 2 : 3$. Divide los 45 km en 5 partes de 9 km: al de Huancayo le tocan $2 \cdot 9 = 18$ km.

@ejercicio
id: rm-moviles-e03
nivel: 2
diag: si
@q
Un bus sale de Huancayo hacia Lima a 60 km/h. Una hora después sale un auto tras él, por la misma carretera, a 80 km/h. ¿Cuántas horas después de su salida el auto alcanza al bus?
@opts
A) 2
B) 4
C) 6
D) 3
E) 1,5
@ans D
@idea
Es un **alcance**: el que persigue va más rápido y se restan las velocidades. La distancia que se usa es la **ventaja** que lleva el bus cuando el auto sale.
@trad
Ventaja del bus al salir el auto: $60 \cdot 1 = 60$ km.

Velocidad con que el auto se acerca: $80 - 60 = 20$ km/h.

Tiempo: $t = \dfrac{60}{20} = 3$ h contadas desde que sale el auto.

**Respuesta: 3 horas (D).** Si se cuenta desde la salida del bus serían 4 horas (B).
@fast
Cada hora el auto le descuenta 20 km a la ventaja de 60 km: necesita $\dfrac{60}{20} = 3$ horas.

@ejercicio
id: rm-moviles-e04
nivel: 2
@q
Un ciclista recorre 24 km a 12 km/h, luego 36 km a 18 km/h y finalmente 20 km a 20 km/h. ¿Cuál es su velocidad media en todo el recorrido?
@opts
A) 15 km/h
B) 16 km/h
C) $\dfrac{50}{3}$ km/h
D) 18 km/h
E) 20 km/h
@ans B
@idea
Con tramos de velocidades distintas se aplica **Velocidad media**: distancia total entre tiempo total. El tiempo de cada tramo sale de $t = \dfrac{d}{v}$.
@trad
Tiempos: $\dfrac{24}{12} = 2$ h; $\dfrac{36}{18} = 2$ h; $\dfrac{20}{20} = 1$ h. Tiempo total: 5 h.

Distancia total: $24 + 36 + 20 = 80$ km.

$$v_m = \frac{80}{5} = 16 \text{ km/h}$$

**Respuesta: 16 km/h (B).** La alternativa $\dfrac{50}{3}$ es el promedio simple de 12, 18 y 20, que es la trampa.

@ejercicio
id: rm-moviles-e05
nivel: 2
@q
Una lancha recorre 36 km a favor de la corriente de un río en 2 horas y regresa por el mismo recorrido, en contra de la corriente, en 3 horas. ¿Cuál es la velocidad de la corriente?
@opts
A) 2 km/h
B) 6 km/h
C) 1,5 km/h
D) 5 km/h
E) 3 km/h
@ans E
@idea
Se aplica **Corrientes de río**: la velocidad a favor es $v + c$ y en contra $v - c$. Su diferencia es el doble de la corriente.
@trad
A favor: $\dfrac{36}{2} = 18$ km/h. En contra: $\dfrac{36}{3} = 12$ km/h.

Así $v + c = 18$ y $v - c = 12$. Restando: $2c = 6$, entonces $c = 3$ km/h. (La lancha tiene $v = 15$ km/h.)

**Respuesta: 3 km/h (E).** La alternativa 6 es la diferencia de velocidades sin dividir entre 2.
@fast
$c = \dfrac{18 - 12}{2} = 3$.

@ejercicio
id: rm-moviles-e06
nivel: 3
@q
Un tren de carga de 150 m de largo va a 54 km/h y por la misma vía, en el mismo sentido, un tren expreso de 200 m va a 72 km/h. ¿Cuántos segundos demora el expreso en pasar completamente al tren de carga, desde que su locomotora alcanza la cola del tren de carga hasta que su último vagón pasa la locomotora de este?
@opts
A) 70
B) 10
C) 35
D) 17,5
E) 7
@ans A
@idea
Dos trenes en el mismo sentido: se aplica **Trenes y túneles**: la distancia es la suma de los largos y la velocidad es la **diferencia**.
@trad
Pasa las velocidades a m/s: $54 \cdot \dfrac{5}{18} = 15$ m/s y $72 \cdot \dfrac{5}{18} = 20$ m/s.

Velocidad relativa (el expreso gana terreno): $20 - 15 = 5$ m/s.

Distancia que debe ganar: $150 + 200 = 350$ m.

$$t = \frac{350}{5} = 70 \text{ s}$$

**Respuesta: 70 segundos (A).** La alternativa 10 sale de sumar las velocidades, como si fueran de sentidos contrarios ($\dfrac{350}{35}$).
@fast
Con las velocidades amigas, $54 = 15$ m/s y $72 = 20$ m/s; diferencia $5$ m/s. $350 \div 5 = 70$.
