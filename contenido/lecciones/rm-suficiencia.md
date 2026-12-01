@leccion rm-suficiencia
titulo: Suficiencia de datos
resumen: Aprenderás a decidir si los datos de un problema alcanzan para responder la pregunta, sin necesidad de resolverlo, evaluando cada dato por separado y luego juntos.
prerrequisitos: al-ecuaciones, rm-planteo

@examen
Este modelo todavía no ha salido en los exámenes de la UNCP que hemos revisado, pero es un clásico de los exámenes de admisión de otras universidades y de las academias, por lo que conviene saberlo. Se reconoce por:

- Una **pregunta** («¿cuál es la edad de Luis?», «¿cuál es el área del terreno?»).
- Dos **datos** numerados I y II.
- Cinco alternativas que **no son números**: dicen qué datos hacen falta.

La pregunta no te pide **el valor** sino **si se puede hallar el valor**. Resolver el problema completo es perder tiempo. Lo que se evalúa es tu criterio.

@teoria Qué significa cada alternativa
Un problema de suficiencia trae una pregunta y dos datos, I y II. Las alternativas son siempre estas cinco (puede cambiar la redacción, pero no el sentido):

| Alternativa | Significa |
|---|---|
| A | El dato I **solo** basta; el II solo no basta. |
| B | El dato II **solo** basta; el I solo no basta. |
| C | **Ninguno solo** basta, pero **juntos** sí. |
| D | **Cada uno solo** basta (por separado). |
| E | **Ni solos ni juntos** bastan: faltan datos. |

«Basta» o «es suficiente» significa que con ese dato se puede determinar **un único valor** para lo que piden. No hace falta calcularlo, solo saber que existe y es uno.

> **Ejemplo:** pregunta: «¿cuántos años tiene Ana?». Dato I: «Dentro de 4 años tendrá 20». Dato II: «Es mayor que su hermano». Con I se obtiene $20 - 4 = 16$: es suficiente. Con II no se puede saber la edad. Alternativa **A**.

> **Ojo:** «es suficiente» **no** quiere decir «es verdadero» ni «es el mejor». Quiere decir «alcanza para llegar a un único valor».

@teoria Método para evaluar los datos
Sigue siempre estos pasos, en este orden:

1. **Lee la pregunta y subráyala.** ¿Qué se pide hallar? ¿Un número único? ¿Un sí o un no?
2. **Evalúa el dato I solo**, olvidando el II. ¿Se puede llegar a un único valor? Anota «I: sí» o «I: no».
3. **Evalúa el dato II solo**, olvidando el I. Anota «II: sí» o «II: no».
4. **Solo si ambos dieron «no»**, evalúa **juntos** I y II.
5. **Decide:**

| I solo | II solo | Juntos | Alternativa |
|---|---|---|---|
| Sí | No | (no hace falta) | A |
| No | Sí | (no hace falta) | B |
| Sí | Sí | (no hace falta) | D |
| No | No | Sí | C |
| No | No | No | E |

> **Truco:** si I solo es suficiente y II solo también, **no pruebes juntos**: la respuesta es D. Juntos solo se prueba cuando ninguno basta solo.

> **Ejemplo:** pregunta: «¿cuánto cuesta un lápiz?». I: «Un lápiz y un borrador cuestan S/ 3». II: «Un borrador cuesta S/ 1,50». Solos, ninguno alcanza (I tiene dos incógnitas; II no habla del lápiz). Juntos: $\text{lápiz} = 3 - 1{,}50 = 1{,}50$. Alternativa **C**.

@teoria Contar ecuaciones e incógnitas
Con problemas de números, edades o precios, hay una regla práctica: para hallar $n$ incógnitas se necesitan **al menos** $n$ ecuaciones **independientes**.

- Una incógnita con una ecuación suficiente: sí alcanza (ejemplo: $3x = 12$).
- Dos incógnitas con una sola ecuación: no alcanza.
- Dos incógnitas con dos ecuaciones: alcanza **si son independientes**.

Hay que cuidarse de tres situaciones:

- **Ecuaciones equivalentes (dependientes).** $x + y = 10$ y $2x + 2y = 20$ dicen lo mismo: son una sola ecuación.
- **Pregunta de una combinación.** Si piden $x + y$ y el dato I es $3x + 3y = 27$, ya sale $x + y = 9$ sin hallar $x$ ni $y$ por separado.
- **Ecuaciones no lineales** (con cuadrados) pueden dar **dos** valores y no ser suficientes.

> **Ejemplo:** pregunta: «¿cuánto mide el lado menor de un rectángulo?». I: «El perímetro es 30 cm». II: «El área es 50 cm²». Juntos: $a + b = 15$ y $ab = 50$ dan lados 5 y 10: se determina **el lado menor, 5**. Pero si la pregunta fuera «¿cuánto mide el lado AB?» sin decir cuál es el menor, saldrían 5 o 10: no basta.

@teoria Trampas frecuentes
- **Mezclar los datos al evaluar uno solo.** Cuando evalúas I, el dato II **no existe**.
- **Dar por suficiente porque «hay dos ecuaciones».** Pueden ser equivalentes o dar dos soluciones.
- **Dar por insuficiente porque «hay muchas incógnitas».** Si piden una combinación, puede alcanzar.
- **Datos que sobran.** Un dato puede ser verdadero pero irrelevante: «el terreno está en Huancayo» no ayuda a hallar un área.
- **Preguntas de tipo sí o no.** «¿Es $x$ mayor que 5?» Un dato es suficiente si permite responder **siempre sí** o **siempre no**; si a veces da sí y a veces no, es insuficiente.
- **Resolver todo.** Si ya sabes que el dato alcanza, para: no hace falta el valor numérico.

> **Ojo:** «un único valor» es clave. Si un dato da dos posibilidades, **no es suficiente**.

@formulas
- A: I solo sí, II solo no. B: II solo sí, I solo no. C: ninguno solo, juntos sí. D: cada uno solo. E: ni juntos.
- Orden de evaluación: I solo $\to$ II solo $\to$ juntos (solo si ambos fallaron).
- Suficiente $=$ un **único** valor para lo pedido.
- $n$ incógnitas necesitan $n$ ecuaciones **independientes**.
- Si I y II son equivalentes y uno basta, la respuesta es D.

@errores
- Resolver el problema completo y buscar el número entre las alternativas (no hay números).
- Evaluar I usando lo que dice II.
- Elegir C sin comprobar si I o II solos ya bastaban.
- Elegir E cuando los datos alcanzan juntos pero no se ve la solución a primera vista (intenta armar las ecuaciones).
- Aceptar un dato que deja **dos valores** posibles como si fuera suficiente.
- Olvidar condiciones del enunciado (entero, positivo, mayor que otro) que eliminan una de las soluciones.

@ejemplo De la teoría al ejercicio: cada dato por separado
@q
¿Cuánto mide la base de un rectángulo?

I. Su área es 48 cm² y su altura es 6 cm.

II. Su perímetro es 28 cm y su altura es 6 cm.

A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@idea
Es el método de la tarjeta **Método para evaluar los datos**: se evalúa I solo, luego II solo, y se decide con la tabla. Pista: cada dato trae una ecuación con una sola incógnita (la base).
@trad
**I solo.** Área $=$ base por altura: $b \cdot 6 = 48$, entonces $b = 8$. Da un único valor: **suficiente**.

**II solo.** Perímetro $= 2(b + 6) = 28$, entonces $b + 6 = 14$ y $b = 8$. También único: **suficiente**.

Como I solo basta y II solo basta, no se evalúan juntos.

**Respuesta: D (cada uno por separado).**
@fast
Cada dato tiene una ecuación con una incógnita ($b$): una ecuación lineal basta. Entonces ambos son suficientes: D.

@ejemplo De la teoría al ejercicio: combinación pedida
@q
¿Cuál es el valor de $x + y$?

I. $4x + 4y = 36$.

II. $x - y = 2$.

A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@idea
Se aplica la tarjeta **Contar ecuaciones e incógnitas**: hay dos incógnitas, pero lo que piden es una **combinación** ($x + y$), no cada una. La pista es que el dato I tiene $x + y$ multiplicado por un número.
@trad
**I solo.** Divide entre 4: $x + y = 9$. Responde la pregunta directamente: **suficiente**.

**II solo.** $x - y = 2$ tiene infinitas parejas ($x = 3, y = 1$ da $x + y = 4$; $x = 5, y = 3$ da $x + y = 8$). Valores distintos: **no suficiente**.

I solo basta y II solo no.

**Respuesta: A.**
@fast
Mira primero si lo que piden aparece factorizado en un dato: $4x + 4y = 4(x + y)$. Con eso I ya responde. II no tiene relación con $x + y$.

@ejemplo De la teoría al ejercicio: datos que solo valen juntos
@q
¿Cuántos pollos y cuántos cuyes tiene doña Rosa en su corral?

I. Entre pollos y cuyes hay 20 animales.

II. Los animales tienen en total 54 patas.

A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@idea
Hay dos incógnitas (pollos $p$ y cuyes $c$), así que se necesitan dos ecuaciones independientes (tarjeta **Contar ecuaciones e incógnitas**). Cada dato da una.
@trad
**I solo.** $p + c = 20$: una ecuación, dos incógnitas. Hay muchas parejas. **No suficiente.**

**II solo.** Pollo 2 patas, cuy 4 patas: $2p + 4c = 54$. Una ecuación, dos incógnitas. **No suficiente.**

**Juntos.** $p + c = 20$ y $2p + 4c = 54$. Multiplica la primera por 2: $2p + 2c = 40$. Resta: $2c = 14$, $c = 7$ y $p = 13$. Las ecuaciones son independientes: **un único valor**.

**Respuesta: C.**
@fast
Dos incógnitas, una ecuación en cada dato: solos nunca bastan. Las ecuaciones $p + c = 20$ y $2p + 4c = 54$ no son proporcionales, así que juntas sí alcanzan. No hace falta resolver.

@ejercicio
id: rm-suficiencia-e01
nivel: 1
diag: si
@q
¿Cuál es el área de un cuadrado?

I. Su perímetro es 20 cm.

II. Su diagonal mide $5\sqrt{2}$ cm.
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans D
@idea
Un cuadrado queda determinado por un solo dato: su lado. Se evalúa cada dato por separado con el **método** de la tarjeta **Método para evaluar los datos** y se ve si da el lado.
@trad
**I solo.** Perímetro $= 4a = 20 \Rightarrow a = 5$. El área es $25$ cm²: **suficiente**.

**II solo.** La diagonal de un cuadrado es $a\sqrt{2}$. Entonces $a\sqrt{2} = 5\sqrt{2}$ y $a = 5$. El área es $25$: **suficiente**.

**Respuesta: D.** Ambos datos llevan al mismo lado.

@ejercicio
id: rm-suficiencia-e02
nivel: 1
@q
¿Cuánto mide el radio de una circunferencia?

I. Pasa por el origen de coordenadas.

II. Su longitud es $10\pi$ cm.
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans B
@idea
Se evalúa cada dato solo (tarjeta **Método para evaluar los datos**). Para el radio hace falta un dato que lo **mida**: una longitud, un área o un diámetro.
@trad
**I solo.** «Pasa por el origen» no da ninguna medida: hay circunferencias de cualquier radio que pasan por el origen. **No suficiente.**

**II solo.** Longitud $= 2\pi r = 10\pi$, entonces $r = 5$ cm. **Suficiente.**

**Respuesta: B.**

@ejercicio
id: rm-suficiencia-e03
nivel: 2
diag: si
@q
En una librería de Huancayo se venden cuadernos y lapiceros. ¿Cuánto cuesta un cuaderno?

I. Dos cuadernos y un lapicero cuestan S/ 11.

II. Un cuaderno y un lapicero cuestan S/ 7.
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans C
@idea
Hay dos incógnitas (precio del cuaderno $c$ y del lapicero $l$). Cada dato da una ecuación: solos no alcanzan y juntos forman un sistema (tarjeta **Contar ecuaciones e incógnitas**).
@trad
**I solo.** $2c + l = 11$: una ecuación con dos incógnitas. Por ejemplo $c = 4, l = 3$ o $c = 5, l = 1$. **No suficiente.**

**II solo.** $c + l = 7$: también una ecuación con dos incógnitas. **No suficiente.**

**Juntos.** Resta II de I: $(2c + l) - (c + l) = 11 - 7$, entonces $c = 4$. Las ecuaciones no son equivalentes, así que el valor es único.

**Respuesta: C.**

@ejercicio
id: rm-suficiencia-e04
nivel: 2
@q
En un salón de la UNCP, ¿cuántos estudiantes hay en total?

I. Hay más mujeres que varones.

II. Hay 18 mujeres, que representan los $\dfrac{3}{5}$ del total.
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans B
@idea
Se evalúa cada dato solo (tarjeta **Método para evaluar los datos**). Un dato que solo compara («hay más…») no fija ningún número; uno que da una cantidad y su fracción sí.
@trad
**I solo.** «Hay más mujeres que varones» permite infinitos totales (por ejemplo 7, 10, 25…). **No suficiente.**

**II solo.** Si 18 es los $\dfrac{3}{5}$ del total $T$: $\dfrac{3}{5}T = 18$, entonces $T = 30$. **Suficiente.**

I solo no basta y II solo sí.

**Respuesta: B.**

@ejercicio
id: rm-suficiencia-e05
nivel: 2
@q
En el rectángulo ABCD, ¿cuánto mide el lado AB?

I. El perímetro del rectángulo es 30 cm.

II. El área del rectángulo es 50 cm².
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans E
@idea
Hay dos incógnitas (los dos lados) y dos datos, pero una ecuación es **cuadrática**: puede dar dos soluciones. Se aplica la tarjeta **Contar ecuaciones e incógnitas** y la trampa del «único valor».
@trad
**I solo.** $2(a + b) = 30 \Rightarrow a + b = 15$: muchas parejas. **No suficiente.**

**II solo.** $ab = 50$: muchas parejas. **No suficiente.**

**Juntos.** $a + b = 15$ y $ab = 50$. Entonces $a$ y $b$ son raíces de $t^2 - 15t + 50 = 0$, es decir, $(t - 5)(t - 10) = 0$: los lados son 5 y 10.

Pero no se sabe cuál de los dos es AB: puede ser 5 cm o 10 cm. No hay un único valor.

**Respuesta: E.** Es la trampa clásica: «hay dos ecuaciones» no significa que baste.

@ejercicio
id: rm-suficiencia-e06
nivel: 3
@q
¿Cuántos años tiene Rosa, que es mayor de edad?

I. Su edad es un número primo entre 20 y 30.

II. La suma de las cifras de su edad es 11.
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans C
@idea
Los datos no son ecuaciones sino **condiciones**: cada una deja una lista de posibles edades. Se evalúa cada lista por separado y luego se intersectan (tarjeta **Método para evaluar los datos**). Hay que tener en cuenta que una edad razonable es menor que 100.
@trad
**I solo.** Primos entre 20 y 30: 23 y 29. Dos valores. **No suficiente.**

**II solo.** Edades de dos cifras con suma 11: 29, 38, 47, 56, 65, 74, 83, 92. Muchas. **No suficiente.**

**Juntos.** La única edad en ambas listas es 29 (primo, y $2 + 9 = 11$). 23 tiene suma 5. Valor único.

**Respuesta: C.**
