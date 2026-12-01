@leccion tr-angulos
titulo: Sistemas de medida angular y sector circular
resumen: Aprenderás a pasar un ángulo de grados a radianes y viceversa, y a calcular longitud de arco, área de un sector y vueltas de una rueda, que es la base de toda la trigonometría.
prerrequisitos: nv-proporcion, nv-ecuaciones

@examen
La UNCP casi no pregunta este tema solo: lo usa como **puerta de entrada** a otros ejercicios de trigonometría. Los modelos que debes reconocer son:

- **Conversión de unidades.** Te dan un ángulo en radianes y piden grados sexagesimales (o al revés), a veces con una incógnita $n$ dentro de la expresión.
- **Relación $S$, $C$, $R$.** Dicen «$S$ y $C$ son los números de grados sexagesimales y centesimales de un mismo ángulo» y dan una condición entre ellos.
- **Sector circular.** Piden la longitud de un arco, el área del sector o el ángulo central en radianes.
- **Ruedas y poleas.** Cuántas vueltas da una rueda al recorrer una distancia, o cómo gira una polea unida a otra.

La clave de todo el tema: **para usar $L = \theta R$ y $A = \tfrac{1}{2}\theta R^2$ el ángulo debe estar en radianes**.

@teoria El ángulo y sus tres sistemas de medida
Un **ángulo** se forma al girar una semirrecta alrededor de su origen. Si gira en sentido contrario a las agujas del reloj, su medida es **positiva**; si gira como las agujas, es **negativa**.

Se puede medir de tres maneras. Todas dividen la **vuelta completa**:

| Sistema | Unidad | Una vuelta | Una unidad equivale a |
|---|---|---|---|
| Sexagesimal | grado $1^\circ$ | $360^\circ$ | $\frac{1}{360}$ de vuelta |
| Centesimal | grado centesimal $1^g$ | $400^g$ | $\frac{1}{400}$ de vuelta |
| Radial | radián $1\ \text{rad}$ | $2\pi\ \text{rad}$ | el ángulo cuyo arco mide igual que el radio |

En el sistema sexagesimal, $1^\circ = 60'$ (minutos) y $1' = 60''$ (segundos).

@fig {"t":"geo","pts":{"O":[0,0],"A":[4,0],"B":[2.828,2.828],"C":[-2.828,2.828]},"seg":[["O","A"],["O","B","accent"],["O","C","dash"]],"arc":[{"c":"O","r":1.2,"a0":0,"a1":45},{"c":"O","r":1.8,"a0":0,"a1":135}],"txt":[{"at":[1.55,0.45],"t":"45°"},{"at":[-0.2,1.6],"t":"135°"}],"cap":"Ángulos positivos (giro antihorario) medidos desde el lado inicial OA"}

> **Ejemplo:** media vuelta mide $180^\circ$, o $200^g$, o $\pi$ rad. Un cuarto de vuelta mide $90^\circ$, $100^g$ y $\dfrac{\pi}{2}$ rad.

> **Recuerda:** $\pi \approx 3{,}14$ es solo un número. $\pi$ rad **no** es «180 grados con otro nombre raro»: es la medida de media vuelta, igual que $180^\circ$.

@teoria Conversión entre sistemas
Como una vuelta es $360^\circ = 400^g = 2\pi$ rad, las tres medidas de un mismo ángulo son proporcionales. Si $S$, $C$ y $R$ son los números que miden el mismo ángulo en grados sexagesimales, centesimales y radianes:

$$\frac{S}{180} = \frac{C}{200} = \frac{R}{\pi}$$

Simplificando los dos primeros miembros se obtiene la relación más usada en el examen:

$$\frac{S}{9} = \frac{C}{10}$$

> **Ejemplo:** pasa $\dfrac{3\pi}{20}$ rad a grados. Usa $\dfrac{S}{180} = \dfrac{R}{\pi}$: $S = 180 \cdot \dfrac{3}{20} = 27^\circ$. Para centesimales, $\dfrac{C}{200} = \dfrac{3}{20}$ da $C = 30^g$.

**Método del factor de conversión.** Multiplica por una fracción que valga 1:

$$\text{rad} \to \text{grados: } \times \frac{180^\circ}{\pi\ \text{rad}} \qquad\qquad \text{grados} \to \text{rad: } \times \frac{\pi\ \text{rad}}{180^\circ}$$

Estos ángulos aparecen todo el examen; conviértelos de memoria:

| Grados | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
|---|---|---|---|---|---|---|---|---|---|---|
| Radianes | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\frac{3\pi}{4}$ | $\frac{5\pi}{6}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |

> **Truco:** en una expresión como $\dfrac{5\pi}{12}$ rad, reemplaza «$\pi$» por «$180^\circ$» y simplifica: $\dfrac{5 \cdot 180^\circ}{12} = 75^\circ$.

@teoria Números S, C y R: ecuaciones con grados
Cuando el examen dice «$S$ y $C$ son los números de grados sexagesimales y centesimales de un mismo ángulo», lo que debes hacer es ==expresar S y C con una misma constante $k$==:

$$S = 9k \qquad C = 10k \qquad R = \frac{k\pi}{20}$$

Así cualquier condición entre $S$ y $C$ se vuelve una ecuación de una sola incógnita.

> **Ejemplo:** si $C - S = 5$, entonces $10k - 9k = 5$, luego $k = 5$. El ángulo mide $S = 45^\circ$, $C = 50^g$ y $R = \dfrac{5\pi}{20} = \dfrac{\pi}{4}$ rad.

> **Ojo:** $S$ y $C$ son **números** (sin unidad). Si el enunciado dice «$S$ grados», el ángulo es $S^\circ$, no $S$ rad.

@teoria Longitud de arco
Un **sector circular** es la parte de un círculo limitada por dos radios y un arco. Si el ángulo central mide $\theta$ ==en radianes== y el radio es $R$, la longitud del arco es

$$L = \theta \cdot R$$

Esto sale de la definición de radián: un ángulo de $1$ rad abarca un arco igual al radio; un ángulo de $\theta$ rad abarca $\theta$ veces el radio.

@fig {"t":"geo","pts":{"O":[0,0],"A":[4,0],"B":[2,3.464]},"seg":[["O","A"],["O","B"]],"arc":[{"c":"O","r":4,"a0":0,"a1":60},{"c":"O","r":0.9,"a0":0,"a1":60}],"fill":[["O","A","B"]],"len":[["O","A","R = 4"]],"txt":[{"at":[1.3,0.4],"t":"θ = 60°"},{"at":[3.5,2.4],"t":"L"}],"cap":"Sector circular de radio 4 y ángulo 60°"}

> **Ejemplo:** en el sector de la figura, $\theta = 60^\circ = \dfrac{\pi}{3}$ rad y $R = 4$ cm. Entonces $L = \dfrac{\pi}{3} \cdot 4 = \dfrac{4\pi}{3}$ cm.

> **Ojo:** el error más común es usar $\theta$ en grados: $L = 60 \cdot 4 = 240$ **está mal**. Primero pasa a radianes.

Del mismo modo, si conoces $L$ y $R$, el ángulo es $\theta = \dfrac{L}{R}$ rad.

@teoria Área del sector circular
El área del sector se obtiene comparando con el círculo completo ($\pi R^2$, que corresponde a $2\pi$ rad). Con $\theta$ en radianes:

$$A = \frac{\theta R^2}{2} = \frac{L \cdot R}{2} = \frac{L^2}{2\theta}$$

Las tres formas son la misma fórmula. Elige la que use los datos que tienes.

> **Ejemplo:** un sector tiene radio $8$ m y arco $12$ m. Con $A = \dfrac{LR}{2}$: $A = \dfrac{12 \cdot 8}{2} = 48$ m². Su ángulo es $\theta = \dfrac{12}{8} = 1{,}5$ rad.

> **Recuerda:** el perímetro del sector incluye los dos radios: $P = 2R + L$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[4,0],"B":[1.236,3.804]},"seg":[["O","A"],["O","B"]],"arc":[{"c":"O","r":4,"a0":0,"a1":72}],"shade":[["O","A","B"]],"len":[["O","A","R"]],"txt":[{"at":[1.4,0.45],"t":"θ"},{"at":[1.5,1.2],"t":"A"}],"cap":"El área del sector depende del ángulo θ y del radio R"}

@teoria Ruedas: número de vueltas
Una rueda de radio $r$ que **rueda sin resbalar** sobre el piso avanza, en cada vuelta, una longitud igual a su circunferencia: $2\pi r$. Por tanto, para una distancia $d$ recorrida:

$$n = \frac{d}{2\pi r}$$

Si en lugar de una distancia te dan el ángulo que gira la rueda, la distancia que avanza su borde es $L = \theta r$.

> **Ejemplo:** una rueda de $0{,}4$ m de radio recorre $50{,}24$ m. Con $\pi = 3{,}14$, una vuelta es $2 \cdot 3{,}14 \cdot 0{,}4 = 2{,}512$ m y $n = \dfrac{50{,}24}{2{,}512} = 20$ vueltas.

**Poleas unidas por una faja o por contacto.** Los puntos del borde de ambas poleas recorren el **mismo arco**, así que $L_1 = L_2$, es decir, $\theta_1 R_1 = \theta_2 R_2$. La polea **más pequeña gira más**.

@fig {"t":"geo","pts":{"A":[0,0],"B":[7.5,0],"P1":[1.333,3.771],"P2":[8,1.414],"Q1":[1.333,-3.771],"Q2":[8,-1.414]},"circ":[{"c":"A","r":4},{"c":"B","r":1.5}],"seg":[["P1","P2"],["Q1","Q2"]],"dots":["A","B"],"len":[["A","B","d"]],"txt":[{"at":[0,0.8],"t":"R"},{"at":[7.5,0.8],"t":"r"}],"cap":"Dos poleas unidas por una faja: el arco que recorre cada borde es el mismo"}

> **Ejemplo:** la polea grande ($R = 20$ cm) gira $90^\circ$ y la pequeña ($r = 5$ cm) está unida por faja. Arco de la grande: $\dfrac{\pi}{2} \cdot 20 = 10\pi$ cm. La pequeña gira $\theta = \dfrac{10\pi}{5} = 2\pi$ rad, o sea, una vuelta entera.

@formulas
- $\dfrac{S}{180} = \dfrac{C}{200} = \dfrac{R}{\pi}$ $\qquad$ $\dfrac{S}{9} = \dfrac{C}{10}$ $\qquad$ $S = 9k,\ C = 10k,\ R = \dfrac{k\pi}{20}$
- $360^\circ = 400^g = 2\pi$ rad $\qquad$ $1^\circ = 60'$ $\qquad$ $1' = 60''$
- Longitud de arco: $L = \theta R$ ($\theta$ en radianes) $\qquad$ ángulo: $\theta = \dfrac{L}{R}$
- Área del sector: $A = \dfrac{\theta R^2}{2} = \dfrac{LR}{2} = \dfrac{L^2}{2\theta}$ $\qquad$ perímetro: $P = 2R + L$
- Vueltas de una rueda: $n = \dfrac{d}{2\pi r}$ $\qquad$ poleas: $\theta_1 R_1 = \theta_2 R_2$

@errores
- Usar el ángulo en grados dentro de $L = \theta R$ o $A = \tfrac{1}{2}\theta R^2$. **Siempre radianes.**
- Olvidar el $\tfrac{1}{2}$ en el área del sector (resulta el doble del correcto).
- Confundir $S$, $C$ y $R$: $S$ y $C$ son números de grados, $R$ es de radianes.
- Invertir el factor de conversión: grados a radianes se **multiplica por $\frac{\pi}{180}$**, no por $\frac{180}{\pi}$.
- En el perímetro del sector, olvidar sumar los dos radios.
- En poleas, creer que la menor gira menos: gira **más**, porque su arco es el mismo pero su radio es menor.

@ejemplo De la teoría al ejercicio: conversión y número k
@q
Un ángulo mide $\dfrac{3\pi}{20}$ rad. Expresa su medida en grados sexagesimales y en grados centesimales.
@idea
Se aplica la tarjeta **Conversión entre sistemas**. Hay un ángulo en radianes y se piden los otros dos sistemas: se usa $\frac{S}{180} = \frac{C}{200} = \frac{R}{\pi}$.
@trad
Reemplaza $R = \dfrac{3\pi}{20}$ en la proporción:

$$\frac{S}{180} = \frac{3\pi/20}{\pi} = \frac{3}{20} \quad\Rightarrow\quad S = 180 \cdot \frac{3}{20} = 27$$

$$\frac{C}{200} = \frac{3}{20} \quad\Rightarrow\quad C = 200 \cdot \frac{3}{20} = 30$$

**Respuesta: $27^\circ$ y $30^g$.**
@fast
Sustituye $\pi$ por $180^\circ$: $\dfrac{3 \cdot 180^\circ}{20} = 27^\circ$. Para centesimales usa $S/9 = C/10$: $C = \dfrac{10 \cdot 27}{9} = 30^g$.

@ejemplo De la teoría al ejercicio: sector circular
@q
Un sector circular tiene radio $8$ m y su arco mide $12$ m. Halla su ángulo central, su área y su perímetro.
@idea
Se aplican **Longitud de arco** y **Área del sector**. Los datos son $R$ y $L$ (no hay ángulo en grados), así que $\theta = L/R$ sale directo en radianes.
@trad
Ángulo central:

$$\theta = \frac{L}{R} = \frac{12}{8} = 1{,}5 \text{ rad}$$

Área:

$$A = \frac{L \cdot R}{2} = \frac{12 \cdot 8}{2} = 48 \text{ m}^2$$

Perímetro (dos radios más el arco): $P = 2(8) + 12 = 28$ m.

**Respuesta: $\theta = 1{,}5$ rad, $A = 48$ m² y $P = 28$ m.**
@fast
La fórmula $A = \dfrac{LR}{2}$ no necesita el ángulo: es «arco por radio entre 2», como el área de un triángulo de base $L$ y altura $R$.

@ejemplo De la teoría al ejercicio: vueltas de una rueda
@q
La rueda de una bicicleta tiene $0{,}4$ m de radio. Si recorre $50{,}24$ m sin resbalar, ¿cuántas vueltas da? (Usa $\pi = 3{,}14$).
@idea
Se aplica **Ruedas: número de vueltas**. La palabra «sin resbalar» indica que cada vuelta avanza una circunferencia completa, $2\pi r$.
@trad
Longitud de una vuelta: $2\pi r = 2(3{,}14)(0{,}4) = 2{,}512$ m.

Número de vueltas:

$$n = \frac{50{,}24}{2{,}512} = 20$$

**Respuesta: 20 vueltas.**
@fast
Evita decimales: $n = \dfrac{d}{2\pi r} = \dfrac{50{,}24}{0{,}8 \cdot 3{,}14} = \dfrac{50{,}24}{2{,}512}$. Como $50{,}24 = 16 \cdot 3{,}14$, queda $n = \dfrac{16}{0{,}8} = 20$.

@ejercicio
id: tr-angulos-e01
nivel: 1
diag: si
@q
¿A cuántos grados sexagesimales equivale $\dfrac{5\pi}{12}$ rad?
@opts
A) $60^\circ$
B) $72^\circ$
C) $150^\circ$
D) $75^\circ$
E) $105^\circ$
@ans D
@idea
Conversión de radianes a grados: se usa $\pi\ \text{rad} = 180^\circ$. El dato clave es que la medida viene con $\pi$.
@trad
Multiplica por el factor $\dfrac{180^\circ}{\pi\ \text{rad}}$:

$$\frac{5\pi}{12} \cdot \frac{180^\circ}{\pi} = \frac{5 \cdot 180^\circ}{12} = 5 \cdot 15^\circ = 75^\circ$$

**Respuesta: $75^\circ$ (D).** El $150^\circ$ sale de olvidar dividir entre 2 al simplificar.
@fast
Reemplaza $\pi$ por $180^\circ$ y simplifica: $\dfrac{180}{12} = 15$, y $5 \cdot 15 = 75$.

@ejercicio
id: tr-angulos-e02
nivel: 1
@q
Una cabra está atada a una estaca con una soga de $12$ m. Al pastar, la soga barre un ángulo de $60^\circ$. ¿Qué longitud recorre el extremo de la soga?
@opts
A) $2\pi$ m
B) $4\pi$ m
C) $6\pi$ m
D) $8\pi$ m
E) $12\pi$ m
@ans B
@idea
El extremo de la soga describe un **arco** de radio 12 m. Se aplica $L = \theta R$, pero antes hay que pasar los $60^\circ$ a radianes.
@trad
Pasa el ángulo a radianes: $60^\circ = \dfrac{\pi}{3}$ rad.

Aplica $L = \theta R$:

$$L = \frac{\pi}{3} \cdot 12 = 4\pi \text{ m}$$

**Respuesta: $4\pi$ m (B).**
@fast
$60^\circ$ es la sexta parte de la vuelta, así que el arco es la sexta parte de la circunferencia: $\dfrac{2\pi \cdot 12}{6} = 4\pi$.

@ejercicio
id: tr-angulos-e03
nivel: 2
diag: si
@q
Si $S$ y $C$ son los números de grados sexagesimales y centesimales de un mismo ángulo y se cumple que $C - S = 6$, ¿cuánto mide el ángulo en radianes?
@opts
A) $\dfrac{3\pi}{10}$
B) $\dfrac{\pi}{5}$
C) $\dfrac{2\pi}{5}$
D) $\dfrac{3\pi}{5}$
E) $\dfrac{\pi}{3}$
@ans A
@idea
Aparecen $S$ y $C$ de un mismo ángulo: se usa $S = 9k$ y $C = 10k$ para convertir la condición en una ecuación de una incógnita.
@trad
Reemplaza $S = 9k$ y $C = 10k$ en $C - S = 6$:

$$10k - 9k = 6 \quad\Rightarrow\quad k = 6$$

Entonces $S = 54$ y $C = 60$. Pasa a radianes con $R = \dfrac{S\pi}{180}$:

$$R = \frac{54\pi}{180} = \frac{3\pi}{10}$$

**Respuesta: $\dfrac{3\pi}{10}$ rad (A).** Comprobación con $C$: $\dfrac{60\pi}{200} = \dfrac{3\pi}{10}$.
@fast
Con $S = 9k$ y $C = 10k$, la diferencia $C - S$ es directamente $k$. Entonces $k = 6$ y $R = \dfrac{k\pi}{20} = \dfrac{6\pi}{20} = \dfrac{3\pi}{10}$.

@ejercicio
id: tr-angulos-e04
nivel: 2
@q
Un jardín de la plaza de Huancayo tiene forma de sector circular de $10$ m de radio y su ángulo central mide $72^\circ$. ¿Cuál es el área del jardín?
@opts
A) $10\pi$ m²
B) $25\pi$ m²
C) $36\pi$ m²
D) $40\pi$ m²
E) $20\pi$ m²
@ans E
@idea
Se pide el área de un sector circular: $A = \frac{1}{2}\theta R^2$ con $\theta$ **en radianes**. El ángulo viene en grados, así que primero se convierte.
@trad
Convierte: $72^\circ = 72 \cdot \dfrac{\pi}{180} = \dfrac{2\pi}{5}$ rad.

Aplica la fórmula del área:

$$A = \frac{1}{2} \cdot \frac{2\pi}{5} \cdot 10^2 = \frac{1}{2} \cdot \frac{2\pi}{5} \cdot 100 = 20\pi \text{ m}^2$$

**Respuesta: $20\pi$ m² (E).** Olvidar el $\tfrac{1}{2}$ da $40\pi$ (D).
@fast
$72^\circ$ es $\dfrac{1}{5}$ de la vuelta, así que el sector es $\dfrac{1}{5}$ del círculo: $\dfrac{\pi \cdot 10^2}{5} = 20\pi$.

@ejercicio
id: tr-angulos-e05
nivel: 2
@q
La rueda de una carretilla tiene $35$ cm de radio. ¿Cuántas vueltas completas da al recorrer $44$ m sin resbalar? (Usa $\pi = \dfrac{22}{7}$).
@opts
A) $10$
B) $14$
C) $20$
D) $40$
E) $44$
@ans C
@idea
Rueda que avanza sin resbalar: cada vuelta recorre $2\pi r$. Se aplica $n = \dfrac{d}{2\pi r}$. Cuidado con las unidades: el radio está en cm y la distancia en m.
@trad
Pasa todo a centímetros: $44$ m $= 4\,400$ cm.

Longitud de una vuelta:

$$2\pi r = 2 \cdot \frac{22}{7} \cdot 35 = 2 \cdot 22 \cdot 5 = 220 \text{ cm}$$

Número de vueltas:

$$n = \frac{4\,400}{220} = 20$$

**Respuesta: 20 vueltas (C).** Usar el diámetro como si fuera el radio da 10; usar $\pi r$ en vez de $2\pi r$ da 40.
@fast
Con $\pi = \dfrac{22}{7}$ y $r = 35 = 7 \cdot 5$ el 7 se simplifica: una vuelta mide exactamente $220$ cm $= 2{,}2$ m. Luego $\dfrac{44}{2{,}2} = 20$.

@ejercicio
id: tr-angulos-e06
nivel: 3
@q
Una faja une dos poleas de radios $24$ cm y $9$ cm. Si la polea mayor gira $270^\circ$, ¿cuántos radianes gira la polea menor?
@opts
A) $\dfrac{3\pi}{2}$
B) $\dfrac{9\pi}{16}$
C) $2\pi$
D) $4\pi$
E) $8\pi$
@ans D
@idea
Poleas unidas por faja: los bordes recorren el **mismo arco**, así que $\theta_1 R_1 = \theta_2 R_2$. Hay que pasar $270^\circ$ a radianes antes de operar.
@trad
Ángulo de la polea mayor: $270^\circ = \dfrac{3\pi}{2}$ rad.

Arco que recorre la faja:

$$L = \theta_1 R_1 = \frac{3\pi}{2} \cdot 24 = 36\pi \text{ cm}$$

La polea menor recorre el mismo arco con radio $9$ cm:

$$\theta_2 = \frac{L}{R_2} = \frac{36\pi}{9} = 4\pi \text{ rad}$$

**Respuesta: $4\pi$ rad (D)**, es decir, 2 vueltas. La alternativa $\dfrac{9\pi}{16}$ sale de invertir la razón de radios.
@fast
La polea menor gira más, en la razón inversa de los radios: $\dfrac{24}{9} = \dfrac{8}{3}$. Entonces $\theta_2 = \dfrac{3\pi}{2} \cdot \dfrac{8}{3} = 4\pi$.
