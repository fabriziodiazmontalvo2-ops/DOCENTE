@ejercicio
id: rm-suficiencia-r01
tema: rm-suficiencia
nivel: 3
@q
Se tienen dos números $x$ e $y$. ¿Cuál es el valor de $x + y$?

I. $x - y = 4$.

II. $2x + 2y = 30$.
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans B
@idea
Se aplica **Contar ecuaciones e incógnitas**, en su caso «pregunta de una combinación»: hay dos incógnitas, pero lo que piden es $x + y$, no cada una. Un dato basta si da directamente esa combinación.
@pista
No hace falta hallar $x$ ni $y$ por separado: mira si el dato permite despejar la suma.
@trad
**I solo.** $x - y = 4$ relaciona la diferencia, no la suma. Por ejemplo, $x = 5,\ y = 1$ da suma 6, y $x = 10,\ y = 6$ da suma 16. **No suficiente.**

**II solo.** $2x + 2y = 30$ se divide entre 2 y queda $x + y = 15$. Un único valor. **Suficiente.**

El dato II basta y el I no.

**Respuesta: El dato II por sí solo es suficiente y el dato I no lo es (B).**
@fast
Mira si el dato «contiene» la expresión pedida: $2x + 2y = 2(x + y)$ sí; $x - y$ no. Basta II.

@ejercicio
id: rm-suficiencia-r02
tema: rm-suficiencia
nivel: 5
@q
¿Cuánto mide la diagonal de un rectángulo?

I. Su perímetro es 28 cm.

II. Su área es 48 cm².
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans C
@idea
Se aplica **Contar ecuaciones e incógnitas** y la advertencia de las ecuaciones no lineales: con los dos datos juntos salen los lados 6 y 8, pero no se sabe cuál es el largo y cuál el ancho. Aquí no importa, porque la diagonal $\sqrt{a^2 + b^2}$ **es simétrica** en los dos lados: da un único valor.
@pista
Evalúa cada dato solo y, si no bastan, junta los dos. Piensa si la pregunta distingue entre los dos lados.
@trad
Sean $a$ y $b$ los lados; la diagonal es $d = \sqrt{a^2 + b^2}$.

**I solo.** $2(a + b) = 28$, entonces $a + b = 14$. Hay muchos rectángulos: con $a = 6,\ b = 8$ la diagonal es 10; con $a = 1,\ b = 13$ la diagonal es $\sqrt{170}$. **No suficiente.**

**II solo.** $ab = 48$. Con $6\times 8$ la diagonal es 10; con $4\times 12$ es $\sqrt{160}$. **No suficiente.**

**Juntos.** $a + b = 14$ y $ab = 48$: los lados son raíces de $t^2 - 14t + 48 = 0$, o sea 6 y 8. Aunque no se sepa cuál es el largo, $d = \sqrt{36 + 64} = 10$ cm en cualquier caso. Más directo: $d^2 = a^2 + b^2 = (a + b)^2 - 2ab = 196 - 96 = 100$. Un único valor.

**Respuesta: Es necesario utilizar I y II conjuntamente (C).**
@fast
Juntos: $d^2 = (a + b)^2 - 2ab = 14^2 - 2\cdot 48 = 100$, así que $d = 10$ sin resolver el sistema. Solos, cada dato deja libre una de las dos cantidades.

@ejercicio
id: rm-suficiencia-r03
tema: rm-suficiencia
nivel: 6
@q
¿Cuál es el perímetro de un triángulo isósceles?

I. Dos de sus lados miden 5 cm y 12 cm.

II. Su base mide 5 cm.
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans A
@idea
Se aplica **Trampas frecuentes** («dar por insuficiente porque hay dos casos»): con el dato I parecen existir dos triángulos, $5, 5, 12$ y $12, 12, 5$, pero uno de ellos no existe: en un triángulo cada lado debe ser menor que la suma de los otros dos. Si queda un solo caso, el dato es suficiente.
@pista
Comprueba la desigualdad triangular en los dos casos del dato I.
@trad
**I solo.** Un triángulo isósceles con lados de 5 y 12 cm puede ser:

- $5,\ 5,\ 12$: no existe, porque $5 + 5 = 10 < 12$.
- $12,\ 12,\ 5$: sí existe, porque $5 < 12 + 12$ y $12 < 12 + 5$.

Solo queda el segundo, con perímetro $12 + 12 + 5 = 29$ cm. **Suficiente.**

**II solo.** La base mide 5 cm, pero los lados iguales pueden valer 3, 10, 20, etc.; el perímetro cambia. **No suficiente.**

El dato I basta y el II no.

**Respuesta: El dato I por sí solo es suficiente y el dato II no lo es (A).**
@fast
Si el dato deja dos casos, revisa si ambos existen. Aquí $5 + 5 < 12$ elimina uno y queda 29 cm con solo el dato I.

@ejercicio
id: rm-suficiencia-r04
tema: rm-suficiencia
nivel: 6
@q
En un triángulo ABC, rectángulo en B, ¿cuál es el área?

I. AB = 6 cm y AC = 10 cm.

II. AB = 6 cm y el perímetro del triángulo es 24 cm.
@opts
A) El dato I por sí solo es suficiente y el dato II no lo es.
B) El dato II por sí solo es suficiente y el dato I no lo es.
C) Es necesario utilizar I y II conjuntamente.
D) Cada uno de los datos, por separado, es suficiente.
E) Los datos dados son insuficientes.
@ans D
@idea
Se aplica **Contar ecuaciones e incógnitas** con una ecuación no lineal: el dato II parece llevar a una ecuación con raíz cuadrada que podría dar dos valores, pero al desarrollarla el término cuadrático se cancela y queda una ecuación lineal con un único valor.
@pista
En el dato II, llama $a$ a $BC$: la hipotenusa vale $18 - a$ y se cumple Pitágoras.
@trad
El área es $\dfrac{AB\cdot BC}{2}$: hace falta conocer $BC$.

**I solo.** $AB = 6$ y la hipotenusa $AC = 10$: por Pitágoras $BC = \sqrt{10^2 - 6^2} = 8$. Área $= \dfrac{6\cdot 8}{2} = 24$ cm². **Suficiente.**

**II solo.** Sea $BC = a$. Entonces $AC = 24 - 6 - a = 18 - a$ y, por Pitágoras, $6^2 + a^2 = (18 - a)^2$.

Desarrollando: $36 + a^2 = 324 - 36a + a^2$. El término $a^2$ se cancela: $36a = 288$ y $a = 8$. Un único valor, y el área es 24 cm². **Suficiente.**

Cada dato, por separado, basta.

**Respuesta: Cada uno de los datos, por separado, es suficiente (D).**
@fast
Con II no hace falta resolver una cuadrática: en $6^2 + a^2 = (18 - a)^2$ se cancela $a^2$. Ambos datos llevan a $BC = 8$ (triple pitagórico 6, 8, 10) y al área 24.
