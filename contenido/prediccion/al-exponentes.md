@ejercicio
id: al-exponentes-p01
tema: al-exponentes
nivel: 4
pred: 2027-I
@q
Dadas las expresiones:

$$A = \sqrt{42 + \sqrt{42 + \sqrt{42 + \cdots}}}$$

$$B = \sqrt{30 - \sqrt{30 - \sqrt{30 - \cdots}}}$$

$$C = \sqrt[3]{9\sqrt[3]{9\sqrt[3]{9\cdots}}}$$

determina el valor de $(A - B)^{C}$.
@opts
A) 1
B) 6
C) 512
D) 8
E) 16
@ans D
@idea
Son **radicales infinitos**: como la expresión se repite sin fin, lo que está debajo del primer radical vuelve a ser la misma expresión. Se llama $x$ a cada radical, se cambia la parte infinita por $x$ y se **plantea una ecuación**. Ojo con el signo: en $B$ hay una resta y en $C$ la raíz es cúbica.
@pista
En $B$: si $y = \sqrt{30 - \sqrt{30 - \cdots}}$, entonces $y = \sqrt{30 - y}$. En $C$: si $z = \sqrt[3]{9\sqrt[3]{9\cdots}}$, entonces $z = \sqrt[3]{9z}$.
@trad
**Cálculo de $A$.** Lo que está debajo del primer radical es otra vez $A$:

$$A = \sqrt{42 + A} \;\Rightarrow\; A^2 - A - 42 = 0 \;\Rightarrow\; (A - 7)(A + 6) = 0$$

Como $A > 0$, $A = 7$.

**Cálculo de $B$.** Lo que está debajo del primer radical es otra vez $B$:

$$B = \sqrt{30 - B} \;\Rightarrow\; B^2 + B - 30 = 0 \;\Rightarrow\; (B + 6)(B - 5) = 0$$

Como $B > 0$, $B = 5$.

**Cálculo de $C$.** Ahora la raíz es cúbica:

$$C = \sqrt[3]{9C} \;\Rightarrow\; C^3 = 9C \;\Rightarrow\; C^2 = 9 \;\Rightarrow\; C = 3$$

(se divide entre $C$ porque $C \neq 0$).

Reemplaza:

$$(A - B)^{C} = (7 - 5)^{3} = 2^{3} = 8$$

**Respuesta: 8 (D).**
@fast
Descompón el número en dos factores consecutivos: $42 = 6 \cdot 7$ y $30 = 5 \cdot 6$. Con «$+$» el radical infinito vale el factor **mayor** (7) y con «$-$» vale el factor **menor** (5). Para $\sqrt[3]{n\sqrt[3]{n\cdots}}$ el valor es $\sqrt{n}$ (de $z^3 = nz$), así que $C = \sqrt{9} = 3$. Entonces $(7 - 5)^3 = 8$.

@ejercicio
id: al-exponentes-p02
tema: al-exponentes
nivel: 4
pred: 2027-I
@q
Dada la expresión:

$$E = \sqrt[x]{\frac{10^{x} + 15^{x}}{2^{-x} + 3^{-x}}}\ ;\ \forall\, x \in \mathbb{N} - \{1\}$$

determina el valor de $E$.
@opts
A) 6
B) 30
C) 25
D) 11
E) 5
@ans B
@idea
El índice de la raíz es la variable $x$, así que hay que lograr que el radicando sea **una potencia de exponente $x$**: se saca factor común $5^x$ en el numerador ($10 = 5\cdot 2$ y $15 = 5\cdot 3$) y se reúne el denominador en una sola fracción. Así aparece dos veces $2^x + 3^x$ y se simplifica. Luego se usa $\sqrt[x]{a^x} = a$.
@pista
$10^x + 15^x = 5^x\left(2^x + 3^x\right)$ y $2^{-x} + 3^{-x} = \dfrac{1}{2^x} + \dfrac{1}{3^x}$.
@trad
Numerador: como $10^x = 5^x\cdot 2^x$ y $15^x = 5^x\cdot 3^x$,

$$10^{x} + 15^{x} = 5^{x}\left(2^{x} + 3^{x}\right)$$

Denominador: reúne en una sola fracción con denominador común $2^x\cdot 3^x = 6^x$:

$$2^{-x} + 3^{-x} = \frac{1}{2^{x}} + \frac{1}{3^{x}} = \frac{3^{x} + 2^{x}}{6^{x}}$$

Divide (el factor $2^x + 3^x$ se simplifica):

$$\frac{5^{x}\left(2^{x} + 3^{x}\right)}{\dfrac{2^{x} + 3^{x}}{6^{x}}} = 5^{x}\cdot 6^{x} = 30^{x}$$

Saca la raíz de índice $x$:

$$E = \sqrt[x]{30^{x}} = 30$$

**Respuesta: 30 (B).**
@fast
El valor no depende de $x$, así que puedes probar con un valor cómodo. Con $x = 2$: $\dfrac{100 + 225}{\frac14 + \frac19} = \dfrac{325}{\frac{13}{36}} = 900$ y $\sqrt{900} = 30$.

@ejercicio
id: al-exponentes-p03
tema: al-exponentes
nivel: 5
pred: 2027-I
@q
Determina el exponente final de $x$ en la expresión:

$$E = \sqrt{x\sqrt[3]{x^{2}\sqrt[4]{x^{3}\sqrt[5]{x^{4}\sqrt[6]{x^{5}}}}}}\ ;\ x > 0$$
@opts
A) $\dfrac{119}{120}$
B) $\dfrac{1}{720}$
C) $\dfrac{721}{720}$
D) $\dfrac{5039}{5040}$
E) $\dfrac{719}{720}$
@ans E
@idea
Son **radicales sucesivos**: cada potencia de $x$ queda afectada por **todos** los índices que la encierran. La potencia $x^{k-1}$ está dentro de las raíces de índices $2, 3, \ldots, k$, así que aporta $\dfrac{k-1}{k!}$. La suma resultante es **telescópica**, porque $\dfrac{k-1}{k!} = \dfrac{1}{(k-1)!} - \dfrac{1}{k!}$.
@pista
El factor $x^{3}$ está dentro de las raíces de índices 2, 3 y 4: aporta $\dfrac{3}{2\cdot 3\cdot 4} = \dfrac{3}{4!}$.
@trad
Cada factor aporta su exponente dividido entre el producto de los índices que lo encierran:

$$x \to \frac{1}{2},\qquad x^{2} \to \frac{2}{2\cdot 3} = \frac{2}{3!},\qquad x^{3} \to \frac{3}{4!},\qquad x^{4} \to \frac{4}{5!},\qquad x^{5} \to \frac{5}{6!}$$

El exponente final es la suma:

$$\frac{1}{2!} + \frac{2}{3!} + \frac{3}{4!} + \frac{4}{5!} + \frac{5}{6!}$$

Cada término se separa en una resta: $\dfrac{k-1}{k!} = \dfrac{k}{k!} - \dfrac{1}{k!} = \dfrac{1}{(k-1)!} - \dfrac{1}{k!}$. Entonces

$$\left(\frac{1}{1!} - \frac{1}{2!}\right) + \left(\frac{1}{2!} - \frac{1}{3!}\right) + \left(\frac{1}{3!} - \frac{1}{4!}\right) + \left(\frac{1}{4!} - \frac{1}{5!}\right) + \left(\frac{1}{5!} - \frac{1}{6!}\right)$$

Se cancelan los términos intermedios y queda:

$$1 - \frac{1}{6!} = 1 - \frac{1}{720} = \frac{719}{720}$$

Comprobación con denominador común 720: $\dfrac{360 + 240 + 90 + 24 + 5}{720} = \dfrac{719}{720}$.

**Respuesta: $\dfrac{719}{720}$ (E).**
@fast
Con solo dos radicales, $\sqrt{x\sqrt[3]{x^{2}}}$ tiene exponente $\frac12 + \frac13 = \frac56 = 1 - \frac{1}{3!}$; con tres, $\frac56 + \frac18 = \frac{23}{24} = 1 - \frac{1}{4!}$. El patrón es $1 - \dfrac{1}{n!}$, con $n$ el último índice. Aquí $n = 6$: $1 - \dfrac{1}{720} = \dfrac{719}{720}$.

@ejercicio
id: al-exponentes-p04
tema: al-exponentes
nivel: 3
pred: 2027-I
@q
Sabiendo que:

$$\sqrt[3]{\frac{a}{b}} + \sqrt[3]{\frac{b}{a}} = 3\ ;\ a > 0,\ b > 0$$

determina el valor de $E = \dfrac{a}{b} + \dfrac{b}{a}$.
@opts
A) 18
B) 27
C) 24
D) 7
E) 36
@ans A
@idea
Aparece la suma de un número y su **inverso**: con $t = \sqrt[3]{\frac{a}{b}}$, el dato es $t + \frac1t = 3$ y lo pedido es $t^3 + \frac{1}{t^3}$. Se pasa de una suma a la otra con el **cubo de un binomio**: $\left(t + \frac1t\right)^3 = t^3 + \frac{1}{t^3} + 3\left(t + \frac1t\right)$.
@pista
Si $t = \sqrt[3]{\dfrac{a}{b}}$, entonces $t^{3} = \dfrac{a}{b}$ y $\dfrac{1}{t^{3}} = \dfrac{b}{a}$.
@trad
Sea $t = \sqrt[3]{\dfrac{a}{b}}$. Entonces $\sqrt[3]{\dfrac{b}{a}} = \dfrac{1}{t}$ y el dato es

$$t + \frac{1}{t} = 3$$

Lo pedido es $E = \dfrac{a}{b} + \dfrac{b}{a} = t^{3} + \dfrac{1}{t^{3}}$.

Eleva el dato al cubo. Como el producto $t\cdot\frac1t$ vale 1, el término central es $3\left(t + \frac1t\right)$:

$$\left(t + \frac{1}{t}\right)^{3} = t^{3} + \frac{1}{t^{3}} + 3\left(t + \frac{1}{t}\right)$$

Reemplaza:

$$27 = E + 3\cdot 3 \;\Rightarrow\; E = 27 - 9 = 18$$

**Respuesta: 18 (A).**
@fast
Regla: si $t + \frac1t = k$, entonces $t^3 + \frac{1}{t^3} = k^3 - 3k$. Con $k = 3$: $27 - 9 = 18$.
