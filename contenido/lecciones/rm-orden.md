@leccion rm-orden
titulo: Orden de información y cuadros de decisiones
resumen: Aprenderás a construir paso a paso un esquema (una línea, una mesa redonda o una tabla de doble entrada) para ordenar datos sueltos y deducir lo que te piden.
prerrequisitos: nv-lectura, ar-logica

@examen
En casi todos los exámenes de la UNCP hay una pregunta de orden de información. Se repiten tres modelos:

- **Ordenamiento lineal:** quién llegó primero o quién ocupa cierto lugar en una fila, en una carrera o en los pisos de un edificio.
- **Ordenamiento circular:** seis personas sentadas alrededor de una mesa; piden quién está frente a quién, a la derecha o a la izquierda de alguien.
- **Cuadro de decisiones:** tres o cuatro personas con ciudades, profesiones, productos o vicios; hay que asignar a cada una su característica.

No se resuelven «de cabeza»: se resuelven **dibujando**. Quien construye bien el esquema encuentra la respuesta casi sin pensar. Estas preguntas son de las más seguras del examen.

@teoria Cómo leer los datos: palabras clave
Antes de dibujar, traduce cada frase a una relación.

| Frase | Significa |
|---|---|
| «A está antes que B», «A es mayor que B» | A va antes (o más arriba) que B, no necesariamente pegados |
| «A está inmediatamente antes que B» | A y B pegados, A primero |
| «A está entre B y C» | B, A, C en ese orden (o C, A, B) |
| «A está junto a B» (adyacente) | pegados, sin saber cuál va primero |
| «A está frente a B» (en una mesa) | en lados opuestos |
| «A no está junto a B» | hay al menos otro sitio entre ellos |

> **Ejemplo:** «Rosa llegó después de Sara y antes de Tania» se dibuja $\text{Sara}\rightarrow\text{Rosa}\rightarrow\text{Tania}$: Sara llegó primero y Tania última (de las tres).

**Método general:** (1) lee todo el problema y mira la **pregunta**; (2) dibuja el esquema vacío (casillas, círculo o tabla); (3) coloca primero los datos **exactos** (posiciones fijas, «inmediatamente», «en el extremo»); (4) usa los datos relativos; (5) si algo queda sin definir, pruébalo en las dos formas posibles.

@teoria Ordenamiento lineal: cadenas de comparaciones
Cuando los datos son del tipo «mayor que», «llegó antes que», se arma una **cadena**. Cada comparación agrega un eslabón; al final se juntan todas.

> **Ejemplo:** «Ana llegó antes que Beto. Carla llegó antes que Ana. Dina llegó después de Beto.» Se unen:
>
> $$\text{Carla}\rightarrow\text{Ana}\rightarrow\text{Beto}\rightarrow\text{Dina}$$
>
> Entonces Carla fue la primera y Dina la última.

Si dos cadenas no se tocan, no se pueden comparar los elementos de una con los de la otra. Solo se puede responder lo que la cadena asegura.

Si hay posiciones numeradas (pisos, asientos), dibuja la tabla con una casilla por posición y escribe los nombres según los datos.

| Piso | 5 | 4 | 3 | 2 | 1 |
|---|---|---|---|---|---|
| Persona | | | | | |

> **Ejemplo:** cinco personas viven en un edificio de cinco pisos. «Eloy vive en el último piso» va en la casilla 5. «Beto vive en el primero» va en la casilla 1. «Carla vive justo debajo de Ana» pide dos casillas seguidas, la de Carla inmediatamente más abajo.

> **Ojo:** «arriba de» y «debajo de» no significan «inmediatamente»: solo «justo arriba» o «inmediatamente debajo» exigen pisos contiguos.

@teoria Ordenamiento lineal en fila
Cuando personas se sientan «en una banca», «en una fila» o «de izquierda a derecha», numera las casillas $1,2,3,\dots$ de izquierda a derecha.

| Posición | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Persona | | | | | |

- «En el extremo» $\Rightarrow$ posición 1 o posición 5.
- «En el centro» $\Rightarrow$ posición 3 (en una fila de 5).
- «Entre B y C» $\Rightarrow$ B, A, C seguidos o separados, pero A en medio.

> **Ejemplo:** seis personas en una fila: «A está en el extremo derecho» $\Rightarrow$ A en 6. «B está a la izquierda de A y junto a él» $\Rightarrow$ B en 5.

> **Truco:** si un dato admite **dos** posibilidades (por ejemplo, «extremo»), prueba cada una por separado y descarta la que choque con otro dato. Casi siempre solo una sobrevive.

@teoria Ordenamiento circular: la mesa redonda
Con $n$ personas sentadas en sillas igualmente espaciadas, numera los asientos $0,1,\dots,n-1$ en **sentido antihorario** (contrario a las agujas del reloj) a partir de alguien.

@fig {"t":"geo","pts":{"_O":[0,0],"P0":[0,3],"P1":[-2.6,1.5],"P2":[-2.6,-1.5],"P3":[0,-3],"P4":[2.6,-1.5],"P5":[2.6,1.5]},"lab":{"P0":"0","P1":"1","P2":"2","P3":"3","P4":"4","P5":"5"},"circ":[{"c":"_O","r":3}],"dots":["P0","P1","P2","P3","P4","P5"],"seg":[["P0","P3","dash"],["P1","P4","dash"],["P2","P5","dash"]],"w":260,"cap":"Seis asientos numerados en sentido antihorario. Los opuestos están a 3 lugares de distancia."}

Reglas (todos miran **al centro** de la mesa):

- **Frente a** (opuesto): está a $\dfrac{n}{2}$ asientos. Con $n=6$ es el asiento $+3$; con $n=8$, el asiento $+4$.
- **A la derecha de** una persona: el asiento siguiente en sentido antihorario ($+1$).
- **A la izquierda de** una persona: el asiento anterior ($-1$).
- **Junto a**: los dos asientos vecinos ($+1$ o $-1$), sin saber cuál es cuál.

> **Ejemplo:** con 6 personas, si Luis está en el asiento 0, quien está frente a él ocupa el 3; quien está a su derecha, el 1; y quien está a su izquierda, el 5.

> **Ojo:** derecha e izquierda dependen de hacia dónde mira cada persona. Si todos miran al centro, la derecha de cada uno es siempre el asiento $+1$ (antihorario). Si el enunciado dice que miran hacia afuera, se invierte.

**Método:** fija a **una persona** en el asiento 0 (el esquema es el mismo girado), coloca los datos de «frente» y «derecha/izquierda», y recién después los de «junto a».

@teoria Cuadro de decisiones
Se usa cuando hay **varias personas y varias características** (ciudad, profesión, transporte) y cada característica corresponde a **una sola** persona. Se arma una **tabla de doble entrada**: filas = personas, columnas = una característica.

Pasos:

1. Dibuja la tabla con las personas y las características.
2. Marca con ✓ lo que el enunciado **afirma** («Luis vive en Tarma»).
3. En esa **fila** y en esa **columna** marca ✗ en todo lo demás (porque ya está usado).
4. Marca ✗ lo que el enunciado **niega** («Rosa no vende queso»).
5. Si en una fila (o columna) quedan solo una casilla sin ✗, esa es ✓. **Repite el paso 3.**

> **Ejemplo:** Ana, Beto y Carla son médica, abogada e ingeniera.
> Datos: «Ana no es médica» y «Beto es ingeniero».
>
> | | Médica | Abogada | Ingeniera |
> |---|---|---|---|
> | Ana | ✗ | | ✗ |
> | Beto | ✗ | ✗ | ✓ |
> | Carla | | ✗ | ✗ |
>
> Beto es ingeniero, así que Ana y Carla no lo son (✗). Ana no es médica ni ingeniera: es abogada. Carla es médica.

Cuando son **tres** características (persona, ciudad, transporte), usa **dos tablas** (persona–ciudad y persona–transporte) o una tabla ancha con todas las columnas. Lo que deduces en una tabla lo trasladas a la otra.

@formulas
- Cadena: «A antes que B» y «B antes que C» $\Rightarrow$ $A\rightarrow B\rightarrow C$.
- Fila de $n$ personas: $n$ posiciones; extremos $=1$ y $n$.
- Mesa de $n$ asientos: frente $=\pm\dfrac{n}{2}$; derecha $=+1$; izquierda $=-1$ (miran al centro, numeración antihoraria).
- Cuadro de decisiones: un ✓ cierra la fila y la columna con ✗.
- Siempre: coloca primero los datos exactos y luego los relativos.

@errores
- Ordenar de cabeza y mezclar el sentido de las comparaciones («mayor» y «menor»).
- Interpretar «arriba de» como «inmediatamente arriba de».
- En la mesa circular, confundir derecha e izquierda: depende de que todos miren al centro.
- Olvidar que «frente a» está a $\dfrac{n}{2}$ asientos, no $n-1$.
- Marcar ✓ en la tabla sin tachar el resto de la fila y de la columna.
- Parar en la primera posibilidad cuando un dato admite dos casos: hay que probar ambos.

@ejemplo Ordenamiento lineal
@q
Cinco amigos (Aldo, Bruno, Cecilia, Diana y Elías) corrieron una carrera. Bruno llegó antes que Aldo. Cecilia llegó inmediatamente después de Aldo. Diana llegó antes que Bruno. Elías llegó último. ¿Quién ocupó el tercer lugar?
@idea
Se aplica **Ordenamiento lineal: cadenas de comparaciones**. Todos los datos comparan llegadas, así que se unen en una sola cadena y se numeran las posiciones.
@trad
Une los datos: Diana llegó antes que Bruno, y Bruno antes que Aldo.

$$\text{Diana}\rightarrow\text{Bruno}\rightarrow\text{Aldo}$$

Cecilia llegó **inmediatamente después** de Aldo: va pegada a él.

$$\text{Diana}\rightarrow\text{Bruno}\rightarrow\text{Aldo}\rightarrow\text{Cecilia}$$

Elías llegó último. Ordena en la tabla:

| Lugar | 1.º | 2.º | 3.º | 4.º | 5.º |
|---|---|---|---|---|---|
| Persona | Diana | Bruno | Aldo | Cecilia | Elías |

**Respuesta: Aldo.**
@fast
Cuenta cuántos llegaron antes que Aldo: Diana y Bruno son 2. Entonces Aldo está en el lugar $2+1=3$. No hace falta dibujar todo.

@ejemplo Mesa circular
@q
Seis personas (A, B, C, D, E y F) se sientan alrededor de una mesa circular con seis asientos igualmente espaciados, mirando al centro. A está frente a D. B está inmediatamente a la derecha de A. C está frente a B. E está junto a A. ¿Quién está frente a E?
@idea
Se aplica **Ordenamiento circular: la mesa redonda**. Hay datos de «frente», «a la derecha» y «junto a»; se coloca primero a A en el asiento 0 y se usan primero los datos exactos.
@trad
Asientos $0$ a $5$ en sentido antihorario. Coloca A en el 0.

- «D frente a A»: D en el asiento 3.
- «B a la derecha de A»: B en el asiento $0+1=1$.
- «C frente a B»: C en el asiento $1+3=4$.
- «E junto a A»: los vecinos de A son el 1 (ocupado por B) y el 5. Entonces E está en el 5.
- Queda F en el asiento 2.

@fig {"t":"geo","pts":{"_O":[0,0],"A":[0,3],"B":[-2.6,1.5],"F":[-2.6,-1.5],"D":[0,-3],"C":[2.6,-1.5],"E":[2.6,1.5]},"circ":[{"c":"_O","r":3}],"dots":["A","B","F","D","C","E"],"seg":[["F","E","dash"]],"w":260,"cap":"Resultado: A, B, F, D, C, E en sentido antihorario. E está frente a F."}

Frente a E (asiento 5) está el asiento $5+3=8\equiv 2$, es decir F.

**Respuesta: F.**
@fast
Una mesa de 6 asientos forma 3 pares de opuestos. Ya tienes A–D y B–C; los dos que quedan, E y F, forman el tercer par. Frente a E está F, sin necesidad de numerar los asientos.

@ejemplo Cuadro de decisiones
@q
Luis, Mario y Nora viajan a Lima, Cusco y Arequipa, cada uno en un medio distinto: bus, avión o tren. Se sabe que: Luis no va a Lima; Mario no va ni a Lima ni a Cusco; el que va a Cusco viaja en avión; Mario viaja en bus. ¿Adónde va Nora y en qué viaja?
@idea
Se aplica **Cuadro de decisiones**: tres personas, tres ciudades y tres transportes, con datos afirmativos y negativos. Se arman dos tablas y se pasa lo deducido de una a otra.
@trad
**Tabla 1: persona–ciudad.** «Luis no va a Lima» y «Mario no va ni a Lima ni a Cusco» (así Mario solo puede ir a Arequipa).

| | Lima | Cusco | Arequipa |
|---|---|---|---|
| Luis | ✗ | | |
| Mario | ✗ | ✗ | ✓ |
| Nora | | | ✗ |

Mario va a Arequipa, entonces Luis y Nora no (✗). A Luis solo le queda Cusco; a Nora, Lima.

| | Lima | Cusco | Arequipa |
|---|---|---|---|
| Luis | ✗ | ✓ | ✗ |
| Mario | ✗ | ✗ | ✓ |
| Nora | ✓ | ✗ | ✗ |

**Tabla 2: persona–transporte.** Mario viaja en bus. El que va a Cusco (Luis) viaja en avión. A Nora le queda el tren.

| | Bus | Avión | Tren |
|---|---|---|---|
| Luis | ✗ | ✓ | ✗ |
| Mario | ✓ | ✗ | ✗ |
| Nora | ✗ | ✗ | ✓ |

**Respuesta: Nora va a Lima en tren.**
@fast
Empieza por la persona con más restricciones: Mario (bus, y solo Arequipa). Eso deja a Luis con Cusco y avión, y por eliminación a Nora con Lima y tren.

@ejercicio
id: rm-orden-e01
nivel: 1
diag: si
@q
En un edificio de cinco pisos vive una persona por piso: Ana, Beto, Carla, Dina y Eloy. Beto vive en el primer piso y Eloy en el quinto. Ana vive más arriba que Carla, y Carla más arriba que Dina. ¿Quién vive en el cuarto piso?
@opts
A) Ana
B) Carla
C) Dina
D) Beto
E) Eloy
@ans A
@idea
**Ordenamiento lineal**: tabla de pisos. Primero los datos exactos (Beto en 1, Eloy en 5) y luego la cadena Ana $>$ Carla $>$ Dina para los pisos 2, 3 y 4.
@pista
Quedan tres pisos (2, 3 y 4) para Ana, Carla y Dina.
@trad
| Piso | 5 | 4 | 3 | 2 | 1 |
|---|---|---|---|---|---|
| Persona | Eloy | Ana | Carla | Dina | Beto |

La cadena Ana $>$ Carla $>$ Dina coloca a Ana en el más alto de los tres pisos libres (4), a Carla en el 3 y a Dina en el 2.

**Respuesta: Ana (A).** Carla vive en el tercero y Dina en el segundo.
@fast
Los pisos libres son 2, 3 y 4; la que está más arriba de las tres es Ana, así que ocupa el 4.

@ejercicio
id: rm-orden-e02
nivel: 1
@q
En un simulacro, Rosa obtuvo mayor nota que Sara; Sara mayor que Tania; Úrsula menor que Tania; y Vera mayor que Rosa. ¿Quién obtuvo la menor nota?
@opts
A) Tania
B) Rosa
C) Úrsula
D) Sara
E) Vera
@ans C
@idea
**Ordenamiento lineal: cadenas de comparaciones**: todos los datos comparan notas; se unen en una sola cadena de mayor a menor.
@trad
Une los datos: Vera $>$ Rosa, Rosa $>$ Sara, Sara $>$ Tania, Tania $>$ Úrsula.

$$\text{Vera}>\text{Rosa}>\text{Sara}>\text{Tania}>\text{Úrsula}$$

La menor nota es la del último de la cadena.

**Respuesta: Úrsula (C).** Vera obtuvo la mayor.
@fast
Busca a quien nunca aparece como «mayor que» otro: Úrsula solo aparece como la menor.

@ejercicio
id: rm-orden-e03
nivel: 2
@q
Cinco amigos (Ana, Beto, César, Dina y Elmer) se sientan en una banca, en fila, de izquierda a derecha. Ana está en el extremo izquierdo. Beto está junto a Ana. César está entre Dina y Elmer. Dina está a la izquierda de Elmer. ¿Quién está en el centro de la fila?
@opts
A) Ana
B) Beto
C) César
D) Dina
E) Elmer
@ans D
@idea
**Ordenamiento lineal en fila**: se numeran las posiciones del 1 al 5 y se colocan primero los datos exactos (Ana en 1, Beto en 2).
@pista
El centro de una fila de 5 es la posición 3.
@trad
Ana en la posición 1 y Beto, junto a ella, en la 2.

Quedan las posiciones 3, 4 y 5 para César, Dina y Elmer. César está **entre** Dina y Elmer: debe estar en la 4. Dina está a la izquierda de Elmer: Dina en 3 y Elmer en 5.

| Posición | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Persona | Ana | Beto | Dina | César | Elmer |

**Respuesta: Dina (D).** El centro es la posición 3. César ocupa la 4, no el centro.
@fast
Si César está entre dos personas y quedan tres lugares seguidos, César es el del medio de esos tres (la posición 4). Entonces Dina queda en la 3, que es el centro.

@ejercicio
id: rm-orden-e04
nivel: 2
diag: si
@q
Seis amigos (Ana, Beto, Dora, Eva, Félix y Raúl) se sientan alrededor de una mesa circular con seis asientos igualmente espaciados. Ana está frente a Raúl. Beto está junto a Ana y frente a Dora. Eva está junto a Raúl. ¿Quién está frente a Eva?
@opts
A) Dora
B) Félix
C) Beto
D) Raúl
E) Ana
@ans B
@idea
**Ordenamiento circular**: ubica a Ana en el asiento 0 y coloca primero los datos de «frente»; los datos «junto a» admiten dos casos que hay que probar.
@pista
Ana en 0, Raúl en 3. Beto puede estar en 1 o en 5.
@trad
Ana en el asiento 0 y Raúl frente a ella, en el 3.

**Caso 1:** Beto en el 1; Dora, frente a Beto, en el 4. Eva, junto a Raúl (asientos 2 o 4), va en el 2. Félix queda en el 5. Frente a Eva (2) está el 5: Félix.

**Caso 2:** Beto en el 5; Dora en el 2. Eva, junto a Raúl, va en el 4. Félix queda en el 1. Frente a Eva (4) está el 1: Félix.

En los dos casos el opuesto de Eva es Félix.

**Respuesta: Félix (B).**
@fast
Las parejas opuestas son Ana–Raúl y Beto–Dora. Solo queda la pareja Eva–Félix.

@ejercicio
id: rm-orden-e05
nivel: 2
@q
Seis personas (Luis, Marta, Nora, Omar, Pedro y Quique) se sientan alrededor de una mesa redonda con seis asientos igualmente espaciados, mirando al centro. Marta está inmediatamente a la derecha de Luis. Nora está frente a Luis. Omar está inmediatamente a la izquierda de Nora. Quique está junto a Luis. ¿Quién está a la derecha de Nora?
@opts
A) Pedro
B) Luis
C) Marta
D) Omar
E) Quique
@ans A
@idea
**Ordenamiento circular** con derecha e izquierda: con todos mirando al centro, la derecha es el asiento $+1$ (sentido antihorario) y la izquierda es el $-1$.
@pista
Luis en el asiento 0; Marta en el 1.
@trad
Luis en el 0. Marta, a su derecha, en el 1. Nora, frente a Luis, en el 3. Omar, a la izquierda de Nora, en el 2.

Quique está junto a Luis: los vecinos de Luis son el 1 (Marta) y el 5. Entonces Quique en el 5 y Pedro en el 4.

@fig {"t":"geo","pts":{"_O":[0,0],"Luis":[0,3],"Marta":[-2.6,1.5],"Omar":[-2.6,-1.5],"Nora":[0,-3],"Pedro":[2.6,-1.5],"Quique":[2.6,1.5]},"circ":[{"c":"_O","r":3}],"dots":["Luis","Marta","Omar","Nora","Pedro","Quique"],"w":300,"cap":"Asientos en sentido antihorario: Luis, Marta, Omar, Nora, Pedro, Quique."}

A la derecha de Nora (asiento 3) está el asiento 4: Pedro.

**Respuesta: Pedro (A).** Omar está a la izquierda de Nora y Quique no está junto a ella.
@fast
Ordena en sentido antihorario: Luis, Marta, (¿?), Nora. Entre Marta y Nora solo cabe Omar. Después de Nora vienen los dos que faltan, y Quique debe estar junto a Luis, así que va al final. Luego Pedro está entre Nora y Quique.

@ejercicio
id: rm-orden-e06
nivel: 2
@q
Cuatro amigos (Juan, Kevin, Luis y Mario) viven cada uno en una ciudad distinta: Huancayo, Jauja, Tarma y Concepción. Juan no vive en Huancayo ni en Jauja. Kevin no vive en Tarma ni en Concepción. Luis no vive en Huancayo ni en Tarma. Mario no vive en Concepción ni en Tarma, y quien vive en Huancayo no es Mario. ¿Dónde vive Luis?
@opts
A) Jauja
B) Huancayo
C) Concepción
D) Tarma
E) No se puede determinar
@ans C
@idea
**Cuadro de decisiones**: cuatro personas, cuatro ciudades y solo datos negativos. Se tachan casillas y se completa donde queda una sola.
@trad
| | Huancayo | Jauja | Tarma | Concepción |
|---|---|---|---|---|
| Juan | ✗ | ✗ | | |
| Kevin | | | ✗ | ✗ |
| Luis | ✗ | | ✗ | |
| Mario | ✗ | | ✗ | ✗ |

En la fila de Mario solo queda Jauja: Mario vive en Jauja (✓), y nadie más vive allí.

En la columna de Tarma solo queda Juan: Juan vive en Tarma, y entonces no vive en Concepción.

En la columna de Concepción solo queda Luis. Kevin vive en Huancayo.

| | Huancayo | Jauja | Tarma | Concepción |
|---|---|---|---|---|
| Juan | ✗ | ✗ | ✓ | ✗ |
| Kevin | ✓ | ✗ | ✗ | ✗ |
| Luis | ✗ | ✗ | ✗ | ✓ |
| Mario | ✗ | ✓ | ✗ | ✗ |

**Respuesta: Luis vive en Concepción (C).**
@fast
Busca primero la fila o la columna con **una sola** casilla sin tachar: la fila de Mario (Jauja) y la columna de Tarma (Juan). Después queda Luis en Concepción.

@ejercicio
id: rm-orden-e07
nivel: 3
@q
Ana, Bruno y César viajan a Lima, Cusco y Piura, cada uno en un medio distinto (bus, avión o tren). Bruno no va a Lima. El que va a Cusco viaja en avión. César no viaja ni en bus ni en avión. Ana no va a Piura y no viaja en bus. ¿Adónde va Bruno y en qué medio viaja?
@opts
A) Lima, tren
B) Cusco, avión
C) Lima, bus
D) Piura, tren
E) Piura, bus
@ans E
@idea
**Cuadro de decisiones** con dos tablas (persona–ciudad y persona–transporte). La clave es enlazar «Cusco $=$ avión» entre las dos tablas.
@pista
César viaja en tren: ¿puede ir a Cusco?
@trad
César no viaja en bus ni en avión: viaja en **tren**. Como el que va a Cusco viaja en avión, César no va a Cusco. César va a Lima o a Piura.

Ana no viaja en bus y César usa el tren, así que Ana viaja en avión: Ana viaja en avión. Como el avión va a Cusco, Ana va a Cusco (esto cumple «Ana no va a Piura»). Bruno viaja en bus.

Bruno no va a Lima y Ana ya está en Cusco, luego Bruno va a Piura; César va a Lima.

| | Ciudad | Transporte |
|---|---|---|
| Ana | Cusco | Avión |
| Bruno | Piura | Bus |
| César | Lima | Tren |

**Respuesta: Piura, bus (E).**
@fast
Transportes primero: César $\to$ tren, Ana $\to$ avión (no bus), Bruno $\to$ bus. Después ciudades: el avión va a Cusco (Ana); Bruno no va a Lima, luego va a Piura.

@ejercicio
id: rm-orden-e08
nivel: 3
@q
Ocho amigos (Ana, Beto, Carla, Diego, Elena, Fabio, Gina y Hugo) se sientan alrededor de una mesa redonda con ocho asientos igualmente espaciados, mirando al centro. Ana está frente a Elena. Beto está inmediatamente a la derecha de Ana. Carla está frente a Gina. Diego está inmediatamente a la izquierda de Elena. Fabio está junto a Gina y frente a Beto. ¿Quién está a la izquierda de Ana?
@opts
A) Beto
B) Carla
C) Fabio
D) Hugo
E) Gina
@ans D
@idea
**Ordenamiento circular** con 8 asientos: frente $=\pm 4$, derecha $=+1$, izquierda $=-1$ (antihorario, miran al centro). Se fija a Ana en el 0 y se colocan los datos exactos antes de los de «junto a».
@pista
Frente a Ana (asiento 0) está el asiento 4.
@trad
Ana en el 0. Elena, frente a Ana, en el 4. Beto, a la derecha de Ana, en el 1.

Diego está a la izquierda de Elena: asiento $4-1=3$.

Fabio está frente a Beto: asiento $1+4=5$. Fabio está junto a Gina, así que Gina está en el 4 o en el 6; el 4 es de Elena, luego Gina en el 6.

Carla está frente a Gina: asiento $6-4=2$. Queda Hugo en el 7.

| Asiento | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Persona | Ana | Beto | Carla | Diego | Elena | Fabio | Gina | Hugo |

A la izquierda de Ana (asiento 0) está el asiento $0-1=7$: Hugo.

**Respuesta: Hugo (D).** Beto está a su derecha.
@fast
Los asientos 1 a 7 en sentido antihorario son: Beto, Carla, Diego, Elena, Fabio, Gina y Hugo; el último antes de volver a Ana es Hugo. Para llegar a esto basta con colocar a Fabio frente a Beto y a Gina junto a Fabio.
