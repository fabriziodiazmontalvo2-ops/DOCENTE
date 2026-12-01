@leccion ar-fracciones
titulo: Fracciones y números decimales
resumen: Repasarás las clases de fracciones y sus operaciones, y aprenderás a convertir cualquier decimal (exacto, periódico puro o mixto) en fracción. Es la base de los problemas de reparto y gasto del examen.
prerrequisitos: nv-fracciones

@examen
En la UNCP las fracciones aparecen casi siempre como problemas de contexto. Los modelos que más se repiten son:

- **Gastos o repartos sucesivos.** «Gastó 1/3 de su dinero, luego 1/4 del resto… le quedan S/ 120. ¿Cuánto tenía?». Se resuelven multiplicando lo que **queda** en cada paso.
- **Fracción generatriz** de un decimal periódico, a veces con letras ($0,\overline{ab}$) o en otra base.
- **Fracciones equivalentes con condición:** «la suma de los términos es 133», «la diferencia es 35».
- **Operaciones combinadas:** fracciones continuas, fracción dividida entre su inversa, suma de dos fracciones con datos de sus numeradores y denominadores.

La palabra clave es ==del resto==: indica que la fracción se aplica a lo que **queda**, no al total inicial.

@teoria Clases de fracciones
Una **fracción** $\dfrac{a}{b}$ tiene numerador $a$ y denominador $b \ne 0$. Indica $a$ partes de un total dividido en $b$ partes iguales.

| Clase | Condición | Ejemplo |
|---|---|---|
| Propia | $a < b$ (vale menos que 1) | $\dfrac{3}{5}$ |
| Impropia | $a > b$ (vale más que 1) | $\dfrac{7}{4}$ |
| Irreductible | $a$ y $b$ son primos entre sí | $\dfrac{5}{12}$ |
| Reductible | $a$ y $b$ tienen factores comunes | $\dfrac{6}{8}$ |
| Decimal | el denominador es potencia de 10 | $\dfrac{37}{100}$ |
| Homogéneas | tienen el mismo denominador | $\dfrac{2}{7},\ \dfrac{5}{7}$ |
| Equivalentes | representan el mismo valor | $\dfrac{2}{3},\ \dfrac{4}{6}$ |

> **Ejemplo:** $\dfrac{18}{30}$ es reductible: dividiendo entre 6 queda $\dfrac{3}{5}$, que es irreductible.

Una fracción impropia se pasa a **número mixto** dividiendo: $\dfrac{17}{5} = 3\dfrac{2}{5}$, porque $17 = 5 \cdot 3 + 2$.

@teoria Operaciones con fracciones
- **Suma y resta:** se igualan denominadores (con el MCM). $\dfrac{1}{4} + \dfrac{1}{6} = \dfrac{3}{12} + \dfrac{2}{12} = \dfrac{5}{12}$.
- **Multiplicación:** numerador por numerador y denominador por denominador. $\dfrac{2}{3} \cdot \dfrac{9}{4} = \dfrac{18}{12} = \dfrac{3}{2}$.
- **División:** se multiplica por la **inversa** del divisor. $\dfrac{2}{3} \div \dfrac{4}{9} = \dfrac{2}{3} \cdot \dfrac{9}{4} = \dfrac{3}{2}$.
- **«De» significa por.** Los $\dfrac{2}{5}$ **de** 40 son $\dfrac{2}{5} \cdot 40 = 16$.

> **Truco:** simplifica en cruz antes de multiplicar para trabajar con números chicos.

Una **fracción continua** se resuelve de abajo hacia arriba:

$$1 + \cfrac{1}{1 + \cfrac{1}{2}} = 1 + \cfrac{1}{\frac{3}{2}} = 1 + \dfrac{2}{3} = \dfrac{5}{3}$$

@teoria Decimales exactos: fracción generatriz
Un decimal **exacto** tiene finitas cifras. Se escribe el número sin coma sobre una potencia de 10 (tantos ceros como cifras decimales) y se simplifica.

$$0{,}375 = \frac{375}{1000} = \frac{3}{8} \qquad\qquad 2{,}45 = \frac{245}{100} = \frac{49}{20}$$

> **Ejemplo:** $0{,}6 = \dfrac{6}{10} = \dfrac{3}{5}$.

Una fracción irreductible genera un decimal exacto **solo si** su denominador tiene como únicos factores primos 2 y 5. Por eso $\dfrac{3}{8}$ es exacto ($8 = 2^3$) y $\dfrac{1}{3}$ no.

@teoria Decimales periódicos puros
Es **puro** si el período empieza justo después de la coma. El período se marca con una barra: $0{,}\overline{27} = 0{,}272727\dots$

$$0{,}\overline{ab\dots} = \frac{\text{período}}{99\dots 9}$$

Se escriben tantos 9 como cifras tiene el período.

> **Ejemplo:** $0{,}\overline{3} = \dfrac{3}{9} = \dfrac{1}{3}$. $\quad 0{,}\overline{27} = \dfrac{27}{99} = \dfrac{3}{11}$. $\quad 2{,}\overline{18} = 2 + \dfrac{18}{99} = 2 + \dfrac{2}{11} = \dfrac{24}{11}$.

> **Truco:** $0{,}\overline{a}\ +\ 0{,}\overline{b}$ se suman como $\dfrac{a+b}{9}$. Y $0{,}\overline{9} = \dfrac{9}{9} = 1$.

@teoria Decimales periódicos mixtos
Es **mixto** si entre la coma y el período hay cifras que no se repiten (la parte no periódica).

$$0{,}a\overline{b} = \frac{ab - a}{90} \qquad\qquad 0{,}ab\overline{c} = \frac{abc - ab}{900}$$

Numerador: el número **completo** (parte no periódica + período) menos la parte no periódica. Denominador: tantos 9 como cifras del período, seguidos de tantos 0 como cifras de la parte no periódica.

> **Ejemplo:** $0{,}1\overline{6} = \dfrac{16 - 1}{90} = \dfrac{15}{90} = \dfrac{1}{6}$. $\quad 2{,}1\overline{6} = 2 + \dfrac{1}{6} = \dfrac{13}{6}$.

> **Ojo:** en $0{,}1\overline{6}$ el 1 **no** se repite. No lo confundas con $0{,}\overline{16}$.

@teoria Fracciones equivalentes con condición
Todas las fracciones equivalentes a $\dfrac{a}{b}$ (irreductible) son de la forma $\dfrac{ak}{bk}$, con $k$ entero positivo. La condición del problema permite hallar $k$.

> **Ejemplo:** halla la fracción equivalente a $\dfrac{3}{8}$ cuya suma de términos es 66. Los términos son $3k$ y $8k$: $11k = 66$, entonces $k = 6$ y la fracción es $\dfrac{18}{48}$.

| Condición del enunciado | Ecuación |
|---|---|
| Suma de términos $= S$ | $(a + b)k = S$ |
| Diferencia de términos $= D$ | $(b - a)k = D$ |
| Producto de términos $= P$ | $ab\,k^2 = P$ |

Cuando una fracción se **suma o resta** el mismo número a ambos términos, ya no es equivalente: la condición se plantea con ecuación.

@formulas
- Propia $a<b$; impropia $a>b$; irreductible: $\text{MCD}(a,b)=1$.
- $\dfrac{a}{b} \pm \dfrac{c}{d} = \dfrac{ad \pm bc}{bd}$; $\quad \dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{ac}{bd}$; $\quad \dfrac{a}{b} \div \dfrac{c}{d} = \dfrac{ad}{bc}$.
- Puro: $0{,}\overline{ab} = \dfrac{ab}{99}$.
- Mixto: $0{,}a\overline{b} = \dfrac{ab - a}{90}$; $\quad 0{,}ab\overline{c} = \dfrac{abc - ab}{900}$.
- Equivalentes a $\dfrac{a}{b}$: $\dfrac{ak}{bk}$.
- Si gasta $\dfrac{m}{n}$ y le queda $\dfrac{n-m}{n}$ del total: lo que queda se multiplica.

@errores
- Sumar numeradores y denominadores por separado: $\dfrac{1}{2} + \dfrac{1}{3} \ne \dfrac{2}{5}$.
- Aplicar «$\dfrac{1}{4}$ del resto» sobre el dinero inicial.
- Escribir $0{,}1\overline{6} = \dfrac{16}{99}$: se olvida la parte no periódica y se usan mal los 9 y 0.
- No simplificar la fracción generatriz y luego pedir «la suma de términos» de una fracción reductible.
- Dividir fracciones sin invertir la segunda.

@ejemplo De la teoría al ejercicio: gasto sucesivo
@q
Un comerciante de Huancayo gastó $\dfrac{1}{4}$ de su dinero en mercadería y luego $\dfrac{1}{3}$ del resto en pasajes. Si le quedaron S/ 150, ¿cuánto dinero tenía al inicio?
@idea
La frase «del resto» indica que cada fracción se aplica a lo que queda: tarjeta **Operaciones con fracciones** (el «de» es multiplicar). Se multiplican las fracciones de lo que **queda**.
@trad
Después de gastar $\dfrac{1}{4}$, queda $\dfrac{3}{4}$ del dinero.

De ese resto gasta $\dfrac{1}{3}$, así que queda $\dfrac{2}{3}$ del resto: $\dfrac{2}{3} \cdot \dfrac{3}{4} = \dfrac{1}{2}$ del dinero inicial.

Entonces $\dfrac{1}{2}$ del total son S/ 150 y el total es $150 \times 2 = 300$.

**Respuesta: S/ 300.**
@fast
Método del cangrejo (de atrás hacia adelante): para quedarse con S/ 150 después de gastar un tercio, tenía $150 \div \dfrac{2}{3} = 225$. Y para tener 225 después de gastar un cuarto, tenía $225 \div \dfrac{3}{4} = 300$.

@ejemplo De la teoría al ejercicio: generatriz mixta
@q
Halla la fracción irreductible equivalente a $2{,}1\overline{6}$ y calcula la suma de sus términos.
@idea
La cifra 1 no se repite y el 6 sí: es un decimal periódico **mixto** (tarjeta **Decimales periódicos mixtos**). Se separa la parte entera.
@trad
Parte decimal: $0{,}1\overline{6} = \dfrac{16 - 1}{90} = \dfrac{15}{90} = \dfrac{1}{6}$.

Se suma la parte entera: $2 + \dfrac{1}{6} = \dfrac{13}{6}$.

La fracción $\dfrac{13}{6}$ es irreductible (13 es primo). Suma de términos: $13 + 6 = 19$.

**Respuesta: 19.**
@fast
Aplica la regla al número completo: $2{,}1\overline{6} = \dfrac{216 - 21}{90} = \dfrac{195}{90} = \dfrac{13}{6}$. Se resta la parte no periódica ($21$) del número sin coma ($216$) y se divide entre $90$.

@ejemplo De la teoría al ejercicio: equivalente con condición
@q
Una fracción equivalente a $\dfrac{5}{8}$ tiene la suma de sus términos igual a 91. ¿Cuál es el numerador de esa fracción?
@idea
Piden una fracción equivalente con una condición sobre sus términos: tarjeta **Fracciones equivalentes con condición**. Los términos son $5k$ y $8k$.
@trad
Suma de términos: $5k + 8k = 13k = 91$, entonces $k = 7$.

La fracción es $\dfrac{35}{56}$. Su numerador es 35.

**Respuesta: 35.**
@fast
$\dfrac{5}{8}$ tiene suma de términos 13; la nueva suma es 91, que es $7$ veces más. Multiplica cada término por 7: $5 \cdot 7 = 35$.

@ejercicio
id: ar-fracciones-e01
nivel: 1
diag: si
@q
Halla la fracción irreductible equivalente a $0{,}375$ y calcula la suma de sus términos.
@opts
A) 9
B) 13
C) 11
D) 1 375
E) 8
@ans C
@idea
Decimal **exacto**: se divide entre una potencia de 10 y se simplifica (tarjeta **Decimales exactos: fracción generatriz**).
@trad
$0{,}375 = \dfrac{375}{1000}$.

Divide numerador y denominador entre 125: $\dfrac{3}{8}$, que es irreductible.

Suma de términos: $3 + 8 = 11$.

**Respuesta: 11 (C).** La alternativa 1 375 es la suma sin simplificar.

@ejercicio
id: ar-fracciones-e02
nivel: 1
@q
Una señora de Jauja gastó $\dfrac{3}{5}$ de su dinero y le sobraron S/ 140. ¿Cuánto dinero tenía?
@opts
A) 84
B) 233
C) 280
D) 350
E) 200
@ans D
@idea
Si gastó $\dfrac{3}{5}$, lo que sobra es $\dfrac{2}{5}$ del total (tarjeta **Operaciones con fracciones**: «de» es multiplicar).
@trad
Sobra $1 - \dfrac{3}{5} = \dfrac{2}{5}$ del dinero.

$\dfrac{2}{5}$ del total son S/ 140, entonces $\dfrac{1}{5}$ son S/ 70 y el total es $70 \times 5 = 350$.

**Respuesta: S/ 350 (D).**
@fast
Si 2 partes valen 140, cada parte vale 70; el total tiene 5 partes: $5 \times 70 = 350$. Con 84 (que es $\dfrac{3}{5}$ de 140) se cae en la trampa de aplicar la fracción al sobrante.

@ejercicio
id: ar-fracciones-e03
nivel: 2
diag: si
@q
Calcula $0{,}\overline{18} + 0{,}\overline{27}$ y expresa el resultado como fracción irreductible.
@opts
A) $\dfrac{9}{11}$
B) $\dfrac{45}{100}$
C) $\dfrac{5}{11}$
D) $\dfrac{9}{20}$
E) $\dfrac{5}{9}$
@ans C
@idea
Dos decimales periódicos **puros**: cada uno se convierte con denominador 99 (tarjeta **Decimales periódicos puros**).
@trad
$0{,}\overline{18} = \dfrac{18}{99}$ y $0{,}\overline{27} = \dfrac{27}{99}$.

Suma: $\dfrac{18 + 27}{99} = \dfrac{45}{99}$.

Divide entre 9: $\dfrac{5}{11}$.

**Respuesta: $\dfrac{5}{11}$ (C).** La alternativa $\dfrac{45}{100}$ es la de quien trata el decimal como exacto.

@ejercicio
id: ar-fracciones-e04
nivel: 2
@q
La diferencia entre los términos de una fracción equivalente a $\dfrac{7}{12}$ es 35. ¿Cuál es el numerador de la fracción?
@opts
A) 35
B) 42
C) 84
D) 56
E) 49
@ans E
@idea
Fracción equivalente con una condición sobre sus términos: los términos son $7k$ y $12k$ (tarjeta **Fracciones equivalentes con condición**).
@trad
Diferencia: $12k - 7k = 5k = 35$, entonces $k = 7$.

Numerador: $7k = 49$. Denominador: $12k = 84$. La fracción es $\dfrac{49}{84}$.

**Respuesta: 49 (E).** El 84 es el denominador y el 35 es el dato.
@fast
La diferencia de $\dfrac{7}{12}$ es 5; la nueva es 35, siete veces más. Multiplica todo por 7: numerador $7 \cdot 7 = 49$.

@ejercicio
id: ar-fracciones-e05
nivel: 2
@q
Calcula el valor de $E = 1 + \cfrac{1}{1 + \cfrac{1}{1 + \cfrac{1}{2}}}$.
@opts
A) $\dfrac{5}{8}$
B) $\dfrac{3}{2}$
C) $\dfrac{13}{8}$
D) $\dfrac{7}{5}$
E) $\dfrac{8}{5}$
@ans E
@idea
Fracción continua: tarjeta **Operaciones con fracciones**. Se resuelve de **abajo hacia arriba**.
@trad
Nivel más bajo: $1 + \dfrac{1}{2} = \dfrac{3}{2}$.

Siguiente: $\dfrac{1}{\frac{3}{2}} = \dfrac{2}{3}$, luego $1 + \dfrac{2}{3} = \dfrac{5}{3}$.

Último: $\dfrac{1}{\frac{5}{3}} = \dfrac{3}{5}$, luego $1 + \dfrac{3}{5} = \dfrac{8}{5}$.

**Respuesta: $\dfrac{8}{5}$ (E).** La alternativa $\dfrac{5}{8}$ es la que resulta de olvidar el último «$1 +$».
@fast
Cada paso toma la fracción $\dfrac{a}{b}$, la invierte y suma 1: $\dfrac{3}{2} \to \dfrac{5}{3} \to \dfrac{8}{5}$. Es la secuencia 2, 3, 5, 8 (Fibonacci).

@ejercicio
id: ar-fracciones-e06
nivel: 2
@q
Una fracción irreductible, dividida entre su inversa, da como resultado $\dfrac{49}{81}$. ¿Cuál es la suma de los términos de la fracción?
@opts
A) 14
B) 18
C) 20
D) 16
E) 12
@ans D
@idea
Dividir entre la inversa es multiplicar por la fracción misma: $f \div \dfrac{1}{f} = f^2$ (tarjeta **Operaciones con fracciones**).
@trad
Sea $f = \dfrac{a}{b}$. Su inversa es $\dfrac{b}{a}$.

$$\frac{a}{b} \div \frac{b}{a} = \frac{a}{b} \cdot \frac{a}{b} = \frac{a^2}{b^2} = \frac{49}{81}$$

Entonces $a = 7$ y $b = 9$. La fracción $\dfrac{7}{9}$ es irreductible.

Suma de términos: $7 + 9 = 16$.

**Respuesta: 16 (D).**
@fast
Saca raíz cuadrada a los términos de $\dfrac{49}{81}$: $\sqrt{49} = 7$ y $\sqrt{81} = 9$. Suma $= 16$.

@ejercicio
id: ar-fracciones-e07
nivel: 3
@q
Si $0{,}\overline{ab} + 0{,}\overline{ba} = 1{,}\overline{4}$, calcula el valor del numeral $\overline{ab} + \overline{ba}$.
@opts
A) 13
B) 132
C) 154
D) 121
E) 143
@ans E
@idea
Son decimales periódicos **puros** con letras: se pasan a fracción con denominador 99 (tarjeta **Decimales periódicos puros**) y se relaciona con $\overline{ab} + \overline{ba} = 11(a + b)$.
@pista
Suma $\dfrac{\overline{ab}}{99} + \dfrac{\overline{ba}}{99}$ y pasa $1{,}\overline{4}$ a fracción.
@trad
$1{,}\overline{4} = 1 + \dfrac{4}{9} = \dfrac{13}{9}$.

El primer miembro es $\dfrac{\overline{ab} + \overline{ba}}{99}$.

$$\frac{\overline{ab} + \overline{ba}}{99} = \frac{13}{9} \;\Rightarrow\; \overline{ab} + \overline{ba} = \frac{13 \cdot 99}{9} = 13 \cdot 11 = 143$$

Comprobación: $\overline{ab} + \overline{ba} = 11(a + b) = 143$ da $a + b = 13$, por ejemplo $a = 6$ y $b = 7$: $67 + 76 = 143$.

**Respuesta: 143 (E).** El 13 es $a + b$ y no lo que piden.
@fast
Los 99 se simplifican con el 9: multiplicar $\dfrac{13}{9}$ por 99 es $13 \cdot 11 = 143$.

@ejercicio
id: ar-fracciones-e08
nivel: 3
@q
Rosa gastó $\dfrac{1}{3}$ de su dinero en pasajes, $\dfrac{1}{4}$ del resto en almuerzo y $\dfrac{2}{5}$ del nuevo resto en útiles. Si todavía le quedan S/ 120, ¿cuánto dinero tenía al inicio?
@opts
A) 300
B) 270
C) 360
D) 450
E) 400
@ans E
@idea
Tres gastos sucesivos con «del resto»: tarjeta **Operaciones con fracciones**. Se multiplica lo que **queda** después de cada gasto.
@trad
Después de los pasajes queda $\dfrac{2}{3}$.

Después del almuerzo queda $\dfrac{3}{4}$ de eso: $\dfrac{2}{3} \cdot \dfrac{3}{4} = \dfrac{1}{2}$.

Después de los útiles queda $\dfrac{3}{5}$ de eso: $\dfrac{1}{2} \cdot \dfrac{3}{5} = \dfrac{3}{10}$ del dinero inicial.

$\dfrac{3}{10}$ del total son S/ 120: $\dfrac{1}{10}$ son S/ 40 y el total es $40 \times 10 = 400$.

**Respuesta: S/ 400 (E).**
@fast
Multiplica de una vez lo que queda: $\dfrac{2}{3}\cdot\dfrac{3}{4}\cdot\dfrac{3}{5}$. El 3 del numerador cancela el 3 del denominador y el 2 con el 4: queda $\dfrac{1}{2}\cdot\dfrac{3}{5} = \dfrac{3}{10}$. Entonces $120 \div \dfrac{3}{10} = 120 \cdot \dfrac{10}{3} = 400$.
