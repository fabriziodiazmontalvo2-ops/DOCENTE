@leccion ge-metricas
titulo: Relaciones métricas: Pitágoras, cuerdas, secantes, mediana y Herón
resumen: Aprenderás a usar el teorema de Pitágoras y sus ternas, las relaciones métricas del triángulo rectángulo, los teoremas de las cuerdas, de las secantes y de la tangente, y las fórmulas de la mediana y de Herón.
prerrequisitos: ge-segmentos-angulos, al-ecuaciones

@examen
En la UNCP aparecen en el área de Geometría con estos modelos:

- **Pitágoras y proyecciones.** Un poste con cable, una escalera o una cuerda en un cuadrante: se pide una longitud o la proyección de un segmento sobre otro (2021 y 2018 Primera Selección).
- **Hallar $x$ con relaciones métricas.** Triángulo rectángulo con una altura y varios segmentos, mezclando $h^2 = mn$ con Pitágoras (2023-I).
- **Cuerdas, secantes y tangentes.** Productos de segmentos en una circunferencia.

Casi siempre hay que reconocer **qué relación usar**: la clave es mirar si hay un ángulo recto, una altura o dos rectas que cortan a una circunferencia.

@teoria Teorema de Pitágoras y ternas
En un triángulo **rectángulo**, el cuadrado de la hipotenusa $c$ (el lado opuesto al ángulo recto) es la suma de los cuadrados de los catetos $a$ y $b$:

$$a^2 + b^2 = c^2$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[0,3]},"seg":[["A","B"],["A","C"],["B","C"]],"ang":[{"v":"A","a":"B","b":"C","right":true}],"len":[["A","B","4"],["A","C","3"],["B","C","5"]],"fill":[["A","B","C"]],"w":260,"cap":"Terna 3, 4, 5: 3² + 4² = 5²"}

> **Ejemplo:** catetos 6 y 8: $c = \sqrt{36 + 64} = \sqrt{100} = 10$.

Hay combinaciones de tres números enteros que cumplen la relación. Se llaman **ternas pitagóricas**. Memorízalas: te ahorran cuentas.

| Terna | Múltiplos |
|---|---|
| 3, 4, 5 | 6, 8, 10; 9, 12, 15; 12, 16, 20 |
| 5, 12, 13 | 10, 24, 26 |
| 8, 15, 17 | 16, 30, 34 |
| 7, 24, 25 | 14, 48, 50 |

Dos triángulos rectángulos especiales:

- **45°–45°–90°:** lados $k,\ k,\ k\sqrt{2}$ (la diagonal de un cuadrado de lado $k$).
- **30°–60°–90°:** lados $k,\ k\sqrt{3},\ 2k$ (la mitad de un triángulo equilátero).

> **Ejemplo:** la diagonal de un cuadrado de 5 cm de lado mide $5\sqrt{2}$ cm.

@teoria Relaciones métricas en el triángulo rectángulo
Si se traza la **altura** $h$ sobre la hipotenusa, esta queda dividida en dos **proyecciones**: $m$ (la del cateto $a$) y $n$ (la del cateto $b$). La hipotenusa es $c = m + n$.

@fig {"t":"geo","pts":{"C":[0,0],"A":[8,0],"B":[0,6],"H":[2.88,3.84]},"seg":[["C","A"],["C","B"],["A","B"],["C","H","dash"]],"ang":[{"v":"C","a":"A","b":"B","right":true},{"v":"H","a":"B","b":"C","right":true}],"len":[["C","A","8"],["C","B","6"],["A","H","n = 6,4"],["H","B","m = 3,6"],["C","H","h = 4,8"]],"w":340}

Las relaciones son:

$$h^2 = m \cdot n \qquad a^2 = c \cdot m \qquad b^2 = c \cdot n \qquad a \cdot b = c \cdot h$$

> **Ejemplo:** en la figura (catetos 8 y 6, hipotenusa 10): $b^2 = c\cdot n$ da $6^2 = 10 \cdot 3{,}6$ y $8^2 = 10 \cdot 6{,}4$. La altura: $h^2 = 3{,}6 \cdot 6{,}4 = 23{,}04$, es decir, $h = 4{,}8$. Con la otra fórmula: $h = \dfrac{6 \cdot 8}{10} = 4{,}8$.

También vale $\dfrac{1}{h^2} = \dfrac{1}{a^2} + \dfrac{1}{b^2}$.

> **Truco:** «**cateto al cuadrado = hipotenusa por su proyección**». Cuando el enunciado habla de «proyección» o de una «altura sobre la hipotenusa», usa estas relaciones.

@teoria Teoremas de las cuerdas, secantes y tangentes
Estos teoremas relacionan **productos de segmentos** que salen de un mismo punto $P$.

**Cuerdas que se cortan** dentro de la circunferencia: el producto de los segmentos de una cuerda es igual al de la otra.

$$PA \cdot PB = PC \cdot PD$$

@fig {"t":"geo","pts":{"O":[0,0],"A":[-5,0],"B":[5,0],"C":[3,4],"D":[3,-4],"P":[3,0]},"seg":[["A","B"],["C","D"]],"circ":[{"c":"O","r":5}],"dots":["P"],"len":[["A","P","8"],["P","B","2"],["C","P","4"],["P","D","4"]],"w":300,"cap":"PA · PB = PC · PD: 8 · 2 = 4 · 4"}

> **Ejemplo:** en la figura, $8 \cdot 2 = 16$ y $4 \cdot 4 = 16$.

**Secantes y tangente desde un punto exterior** $P$: el producto de la secante completa por su parte externa es el mismo para cualquier secante, y es igual al **cuadrado de la tangente**.

$$PA \cdot PB = PC \cdot PD = PT^2$$

donde $PA$ y $PC$ son las partes externas, y $PB$ y $PD$ las secantes completas.

@fig {"t":"geo","pts":{"O":[0,0],"A":[5,0],"B":[-5,0],"P":[13,0],"T":[1.923,4.615]},"seg":[["P","T"],["P","B"],["O","T","dash"]],"circ":[{"c":"O","r":5}],"dots":["T","A","B","P"],"ang":[{"v":"T","a":"O","b":"P","right":true}],"len":[["P","T","12"],["P","A","8"],["A","B","10"]],"w":380,"cap":"PT² = PA · PB: 12² = 8 · 18"}

> **Ejemplo:** en la figura, la tangente $PT = 12$. La secante pasa por $A$ y $B$, con $PA = 8$ y $PB = 8 + 10 = 18$. Se cumple $PT^2 = 144 = 8 \cdot 18$.

> **Ojo:** el segmento que se multiplica es **el que va desde $P$**: parte externa por secante entera (no solo por el trozo interior).

@teoria Teorema de la mediana y de Herón
La **mediana** va de un vértice al punto medio del lado opuesto. En un triángulo de lados $a$, $b$, $c$, la mediana $m_a$ relativa al lado $a$ cumple

$$m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}$$

@fig {"t":"geo","pts":{"B":[0,0],"C":[14,0],"A":[5,12],"M":[7,0]},"seg":[["A","B"],["A","C"],["B","C"],["A","M","dash"]],"tick":[["B","M",1],["M","C",1]],"len":[["A","B","13"],["A","C","15"],["B","C","14"]],"dots":["M"],"w":340,"cap":"AM es mediana: M es punto medio de BC"}

> **Ejemplo:** en el triángulo de lados 13, 14 y 15, la mediana sobre el lado de 14 cumple $m^2 = \dfrac{2 \cdot 169 + 2\cdot 225 - 196}{4} = \dfrac{592}{4} = 148$.

**Teorema de Herón.** Con el semiperímetro $p = \dfrac{a + b + c}{2}$, el área del triángulo es

$$A = \sqrt{p\,(p - a)(p - b)(p - c)}$$

@fig {"t":"geo","pts":{"B":[0,0],"C":[14,0],"A":[5,12],"H":[5,0]},"seg":[["A","B"],["A","C"],["B","C"],["A","H","dash"]],"ang":[{"v":"H","a":"C","b":"A","right":true}],"len":[["A","B","13"],["A","C","15"],["B","C","14"],["A","H","h = 12"]],"fill":[["A","B","C"]],"w":340,"cap":"p = 21 y área = 84"}

> **Ejemplo:** para 13, 14 y 15, $p = 21$ y $A = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7\,056} = 84$. La altura sobre el lado de 14 es $h = \dfrac{2A}{14} = 12$.

> **Truco:** el área también es $\dfrac{\text{base}\cdot\text{altura}}{2}$, así que con Herón puedes hallar cualquier altura: $h_a = \dfrac{2A}{a}$.

@formulas
- Pitágoras: $a^2 + b^2 = c^2$. Ternas: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$.
- $45^\circ$: $k,\ k,\ k\sqrt{2}$. $30^\circ$–$60^\circ$: $k,\ k\sqrt{3},\ 2k$.
- Triángulo rectángulo: $h^2 = mn$; $a^2 = cm$; $b^2 = cn$; $ab = ch$.
- Cuerdas: $PA \cdot PB = PC \cdot PD$.
- Secantes y tangente: $PA \cdot PB = PC \cdot PD = PT^2$.
- Mediana: $m_a^2 = \dfrac{2b^2 + 2c^2 - a^2}{4}$.
- Herón: $A = \sqrt{p(p-a)(p-b)(p-c)}$, $\ p = \dfrac{a+b+c}{2}$.

@errores
- Usar Pitágoras en un triángulo que no es rectángulo.
- Sumar los catetos en vez de sus cuadrados, o tomar la hipotenusa como un cateto.
- Confundir $h^2 = mn$ con $h = mn$.
- En secantes, multiplicar la parte externa por la parte **interna** (la cuerda) en lugar de por la secante completa.
- En Herón, usar el perímetro en lugar del semiperímetro $p$.
- Aplicar el teorema de la mediana con el lado equivocado (el lado $a$ es el **opuesto** al vértice de la mediana).

@ejemplo De la teoría al ejercicio: ternas pitagóricas
@q
La diagonal de un tablero rectangular mide 34 dm y uno de sus lados mide 16 dm. ¿Cuánto mide el otro lado?
@idea
La diagonal de un rectángulo es la hipotenusa de un triángulo rectángulo: se aplica la tarjeta **Teorema de Pitágoras y ternas**. Los números 16 y 34 delatan la terna $(8, 15, 17)$ duplicada.
@trad
Sea $x$ el otro lado. Por Pitágoras: $x^2 + 16^2 = 34^2$.

$x^2 = 1\,156 - 256 = 900$, entonces $x = 30$.

**Respuesta: 30 dm.**
@fast
Divide entre 2: 8 y 17. La terna $(8, 15, 17)$ da el tercer número 15, que multiplicado por 2 es 30.

@ejemplo De la teoría al ejercicio: altura y proyecciones
@q
En un triángulo rectángulo, la altura sobre la hipotenusa mide 6 y divide a la hipotenusa en dos segmentos, de modo que uno excede al otro en 5. Halla la longitud de la hipotenusa.
@idea
Se aplica la tarjeta **Relaciones métricas en el triángulo rectángulo**, con $h^2 = m \cdot n$. Pistas: «altura sobre la hipotenusa» y «segmentos» (proyecciones).
@trad
Sean $n$ y $m = n + 5$ los dos segmentos. Entonces $h^2 = mn$:

$$36 = n(n + 5)$$

Busca dos números que difieran en 5 y cuyo producto sea 36: $4$ y $9$. Entonces $n = 4$ y $m = 9$.

La hipotenusa es $m + n = 4 + 9 = 13$.

**Respuesta: 13.**
@fast
Prueba parejas de factores de 36: $(1, 36)$, $(2, 18)$, $(3, 12)$, $(4, 9)$, $(6, 6)$. La que difiere en 5 es $(4, 9)$ y su suma es 13.

@ejemplo De la teoría al ejercicio: secante y tangente
@q
Desde un punto exterior P se traza una secante que corta a una circunferencia en A y B (A el más cercano a P), con $PA = 4$ y $AB = 5$. Halla la longitud de la tangente PT.
@idea
Hay una secante y una tangente desde el mismo punto exterior: se aplica $PT^2 = PA \cdot PB$ de la tarjeta **Teoremas de las cuerdas, secantes y tangentes**.
@trad
La secante completa es $PB = PA + AB = 4 + 5 = 9$.

$PT^2 = PA \cdot PB = 4 \cdot 9 = 36$, entonces $PT = 6$.

**Respuesta: 6.**
@fast
Producto «externo por completo»: $4 \cdot 9 = 36 = 6^2$.

@ejercicio
id: ge-metricas-e01
nivel: 1
diag: si
@q
Una escalera de 13 m se apoya en una pared vertical y su base queda a 5 m de la pared. ¿A qué altura de la pared llega la parte superior de la escalera?

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[0,12]},"seg":[["A","B"],["A","C"],["B","C"]],"ang":[{"v":"A","a":"B","b":"C","right":true}],"len":[["A","B","5 m"],["B","C","13 m"],["A","C","x"]],"w":200}
@opts
A) 8 m
B) 10 m
C) 11 m
D) 12 m
E) 18 m
@ans D
@idea
La pared y el suelo forman un ángulo recto y la escalera es la **hipotenusa**: se aplica Pitágoras (tarjeta **Teorema de Pitágoras y ternas**). Los datos 5 y 13 delatan la terna $(5, 12, 13)$.
@trad
$x^2 + 5^2 = 13^2$, entonces $x^2 = 169 - 25 = 144$ y $x = 12$.

**Respuesta: 12 m (D).** La alternativa 8 es $13 - 5$ y 18 es $13 + 5$.
@fast
Reconoce la terna $(5, 12, 13)$: el otro cateto es 12.

@ejercicio
id: ge-metricas-e02
nivel: 1
@q
Un triángulo rectángulo tiene catetos de 9 cm y 12 cm. ¿Cuánto mide la altura trazada sobre la hipotenusa?

@fig {"t":"geo","pts":{"B":[0,0],"A":[0,9],"C":[12,0],"H":[4.32,5.76]},"seg":[["B","A"],["B","C"],["A","C"],["B","H","dash"]],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"H","a":"A","b":"B","right":true}],"len":[["B","A","9"],["B","C","12"],["B","H","h"]],"w":320}
@opts
A) 6 cm
B) 7,2 cm
C) 7,5 cm
D) 8 cm
E) 9,6 cm
@ans B
@idea
Altura sobre la hipotenusa en un triángulo rectángulo: se usa $a \cdot b = c \cdot h$ de la tarjeta **Relaciones métricas en el triángulo rectángulo**. Primero hay que hallar la hipotenusa.
@trad
Hipotenusa: $c = \sqrt{9^2 + 12^2} = \sqrt{225} = 15$ cm (terna 3-4-5 multiplicada por 3).

$a \cdot b = c \cdot h$: $9 \cdot 12 = 15 \cdot h$, entonces $h = \dfrac{108}{15} = 7{,}2$ cm.

**Respuesta: 7,2 cm (B).** La alternativa 7,5 es la mitad de la hipotenusa, que no es la altura.
@fast
«Producto de los catetos sobre la hipotenusa»: $\dfrac{9 \cdot 12}{15} = 7{,}2$.

@ejercicio
id: ge-metricas-e03
nivel: 2
diag: si
@q
En la circunferencia de la figura, las cuerdas $\overline{AB}$ y $\overline{CD}$ se cortan en P. Si $PA = 12$, $PB = 2$ y $PC = 4$, ¿cuánto mide $PD$?

@fig {"t":"geo","pts":{"O":[0,0],"A":[-7,0],"B":[7,0],"C":[5.8,3.919],"D":[3.8,-5.879],"P":[5,0]},"seg":[["A","B"],["C","D"]],"circ":[{"c":"O","r":7}],"dots":["P"],"len":[["A","P","12"],["P","B","2"],["C","P","4"],["P","D","x"]],"w":320}
@opts
A) 6
B) 8
C) 3
D) 9
E) 12
@ans A
@idea
Dos cuerdas que se cortan dentro de la circunferencia: se aplica $PA \cdot PB = PC \cdot PD$ (tarjeta **Teoremas de las cuerdas, secantes y tangentes**).
@trad
$12 \cdot 2 = 4 \cdot PD$, entonces $24 = 4 \cdot PD$ y $PD = 6$.

**Respuesta: 6 (A).** La alternativa 3 sale de dividir $12 \div 4$ y 8 de sumar $12 - 4$.
@fast
Producto de una cuerda: $12 \cdot 2 = 24$. Ese producto debe repetirse en la otra: $24 \div 4 = 6$.

@ejercicio
id: ge-metricas-e04
nivel: 2
@q
Desde un punto P exterior a una circunferencia se traza la tangente PT, con $PT = 8$ cm, y una secante que pasa por el centro y corta a la circunferencia primero en A, con $PA = 4$ cm, y luego en B. ¿Cuánto mide el radio?

@fig {"t":"geo","pts":{"O":[0,0],"A":[6,0],"B":[-6,0],"P":[10,0],"T":[3.6,4.8]},"seg":[["P","T"],["P","B"],["O","T","dash"]],"circ":[{"c":"O","r":6}],"dots":["T","A","B","P"],"ang":[{"v":"T","a":"O","b":"P","right":true}],"len":[["P","T","8"],["P","A","4"]],"w":360}
@opts
A) 4 cm
B) 8 cm
C) 12 cm
D) 10 cm
E) 6 cm
@ans E
@idea
Tangente y secante desde un punto exterior: $PT^2 = PA \cdot PB$ (tarjeta **Teoremas de las cuerdas, secantes y tangentes**). Como la secante pasa por el centro, $AB$ es el diámetro.
@trad
$PT^2 = PA \cdot PB$: $64 = 4 \cdot PB$, entonces $PB = 16$.

El diámetro es $AB = PB - PA = 16 - 4 = 12$ cm.

El radio es $\dfrac{12}{2} = 6$ cm.

**Respuesta: 6 cm (E).** La alternativa 12 es el diámetro y 8 es la tangente.
@fast
Con el radio $r$ y $d = OP$: $PA = d - r$ y $PB = d + r$; $PT^2 = d^2 - r^2$ también cumple Pitágoras. De $PA = 4$, $PB = 16$: $r = \dfrac{16 - 4}{2} = 6$.

@ejercicio
id: ge-metricas-e05
nivel: 2
@q
Un terreno de Huancayo tiene forma triangular y sus lados miden 7 m, 15 m y 20 m. ¿Cuál es su área en m²?

@fig {"t":"geo","pts":{"B":[0,0],"C":[20,0],"A":[5.6,4.2]},"seg":[["A","B"],["A","C"],["B","C"]],"len":[["A","B","7 m"],["A","C","15 m"],["B","C","20 m"]],"fill":[["A","B","C"]],"w":380}
@opts
A) 52,5
B) 84
C) 42
D) 105
E) 21
@ans C
@idea
Se conocen los tres lados y no hay ángulo recto: se aplica el **teorema de Herón** (tarjeta **Teorema de la mediana y de Herón**).
@trad
Semiperímetro: $p = \dfrac{7 + 15 + 20}{2} = 21$.

$$A = \sqrt{21 \cdot (21 - 7)(21 - 15)(21 - 20)} = \sqrt{21 \cdot 14 \cdot 6 \cdot 1} = \sqrt{1\,764} = 42$$

**Respuesta: 42 m² (C).** La alternativa 52,5 es $\dfrac{7 \cdot 15}{2}$, que supone un ángulo recto que no existe.
@fast
Comprueba que $42^2 = 1\,764$ y que $21 \cdot 14 \cdot 6 = 1\,764$: $21 \cdot 14 = 294$ y $294 \cdot 6 = 1\,764$.

@ejercicio
id: ge-metricas-e06
nivel: 3
@q
En el triángulo ABC, $AB = BC = 14$ y $AC = 8$. Si M es el punto medio de $\overline{BC}$, ¿cuánto mide la mediana $AM$?

@fig {"t":"geo","pts":{"B":[0,0],"C":[14,0],"A":[11.714,7.667],"M":[7,0]},"seg":[["A","B"],["A","C"],["B","C"],["A","M","dash"]],"tick":[["B","M",1],["M","C",1]],"len":[["A","B","14"],["A","C","8"],["B","C","14"]],"dots":["M"],"w":360}
@opts
A) 7
B) 9
C) 8
D) 10
E) 11
@ans B
@idea
La mediana sale del vértice A hacia el punto medio de BC: se usa el teorema de la mediana, con $a = BC$ (el lado opuesto al vértice A) (tarjeta **Teorema de la mediana y de Herón**).
@trad
$a = BC = 14$, $b = AC = 8$, $c = AB = 14$.

$$m_a^2 = \frac{2 \cdot 8^2 + 2 \cdot 14^2 - 14^2}{4} = \frac{128 + 392 - 196}{4} = \frac{324}{4} = 81$$

$m_a = 9$.

**Respuesta: 9 (B).** La alternativa 7 es $BM$, la mitad de BC.
@fast
Otra forma de escribir el teorema: $AB^2 + AC^2 = 2\,AM^2 + \dfrac{BC^2}{2}$. Entonces $196 + 64 = 2\,AM^2 + 98$, $2\,AM^2 = 162$, $AM^2 = 81$.
