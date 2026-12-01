@leccion al-factorizacion
titulo: Factorización
resumen: Aprenderás a convertir sumas en productos (factor común, identidades, aspas, Ruffini) y a usarlo para hallar MCD, MCM y simplificar fracciones algebraicas, que es lo que pide la UNCP.
prerrequisitos: al-productos

@examen
La UNCP casi siempre pide factorizar un polinomio y **hacer algo con sus factores**. Los modelos que más se repiten:

- **Suma de factores primos** de un polinomio (de dos variables, cúbico o con cambio de variable).
- **Suma de coeficientes** (o de términos independientes) de uno de los factores.
- **Simplificar una fracción algebraica** y luego sumar numerador y denominador, o evaluar.
- **MCM o MCD de polinomios**, a veces dado el producto y el cociente entre ellos.
- **Trinomio cuadrado perfecto con parámetro:** «halla $k$ para que $x^2 + kx + 9$ sea un cuadrado perfecto» (discriminante cero).

Si ves la palabra *factorizar*, *factor primo*, *simplificar* o *MCM*, esta lección es la que toca.

@teoria Qué es factorizar y qué es un factor primo
**Factorizar** es escribir un polinomio como producto de polinomios más simples. Es lo contrario de multiplicar.

Un **factor primo** es un factor que ya no se puede descomponer más (en los enteros). Para contar factores primos se cuentan los factores *distintos*, sin importar cuántas veces se repiten ni los números constantes.

> **Ejemplo:** $P(x) = 2x^2(x-1)(x+3)^2$ tiene 3 factores primos: $x$, $x-1$ y $x+3$. El 2 no cuenta y las potencias no suman.

El paso previo siempre es el mismo: **busca primero un factor común**. Después decide qué método usar según la forma del polinomio.

@teoria Factor común y agrupación
**Factor común.** Se saca la mayor expresión que divide a todos los términos: el MCD de los coeficientes y cada letra con su **menor** exponente.

$$12x^3y - 18x^2y^2 = 6x^2y\,(2x - 3y)$$

> **Ejemplo:** en $8a^3b^2 + 20a^2b^3$ el MCD de 8 y 20 es 4; las letras con menor exponente son $a^2b^2$. Resulta $4a^2b^2(2a + 5b)$.

**Agrupación.** Si no hay factor común en todos los términos, se agrupan de a dos (o de a tres) y se busca un factor común que se repita.

$$ax + ay + bx + by = a(x+y) + b(x+y) = (x+y)(a+b)$$

> **Truco:** si después de sacar factor común en cada grupo los paréntesis **no coinciden**, cambia el orden de los términos o los grupos.

@teoria Identidades: lo que se reconoce de un vistazo
Memoriza estas formas. Cuando las veas en el enunciado, la factorización es inmediata.

| Forma | Factorización |
|---|---|
| $a^2 - b^2$ | $(a+b)(a-b)$ |
| $a^2 \pm 2ab + b^2$ | $(a \pm b)^2$ |
| $a^3 + b^3$ | $(a+b)(a^2 - ab + b^2)$ |
| $a^3 - b^3$ | $(a-b)(a^2 + ab + b^2)$ |

> **Ejemplo:** $x^4 - 81 = (x^2)^2 - 9^2 = (x^2 + 9)(x^2 - 9) = (x^2+9)(x-3)(x+3)$. Fíjate que se factoriza **hasta que ya no se pueda**: $x^2 - 9$ todavía era diferencia de cuadrados.

> **Ojo:** $a^2 + b^2$ **no** se factoriza en los reales. Es un factor primo.

@teoria Aspa simple (trinomio $ax^2 + bx + c$)
Se descompone el primer y el último término y se comprueba que el **producto cruzado** sume el término central.

Para $6x^2 + 7x - 3$: descompones $6x^2 = (3x)(2x)$ y $-3 = (-1)(3)$.

$$\begin{array}{ccc} 3x & & -1 \\ 2x & & +3 \end{array} \qquad (3x)(3) + (2x)(-1) = 9x - 2x = 7x \;\checkmark$$

Los factores se toman **en horizontal**: $6x^2 + 7x - 3 = (3x - 1)(2x + 3)$.

> **Ejemplo:** $x^2 - 5x + 6$: busca dos números que multiplicados den $+6$ y sumados den $-5$. Son $-2$ y $-3$, entonces $(x-2)(x-3)$.

Si el trinomio es de la forma $x^{2n} + bx^n + c$, haz un **cambio de variable** ($u = x^n$) y factoriza como trinomio: $x^4 - 5x^2 + 4 = (x^2-1)(x^2-4)$.

@teoria Aspa doble (polinomio de seis términos)
Sirve para $Ax^2 + Bxy + Cy^2 + Dx + Ey + F$. Se factoriza como $(a_1x + b_1y + c_1)(a_2x + b_2y + c_2)$ con tres aspas:

1. Aspa de $x^2,\ xy,\ y^2$ (los tres primeros términos).
2. Aspa de $y^2,\ y,\ \text{constante}$ (los tres últimos términos).
3. Aspa de control entre los extremos: debe dar el término en $x$.

> **Ejemplo:** $6x^2 + 7xy + 2y^2 + 7x + 4y + 2 = (2x + y + 1)(3x + 2y + 2)$. Compruébalo: el término en $x$ es $2x\cdot 2 + 1\cdot 3x = 7x$. Coincide.

@teoria Divisores binómicos (Ruffini)
Para polinomios de grado 3 o más sin forma conocida, se buscan **raíces enteras**. Si $P(a) = 0$, entonces $(x - a)$ es un factor.

Los candidatos a raíz son los **divisores del término independiente** (con signo $\pm$). Con $P(x) = x^3 - 7x + 6$ prueba $\pm1, \pm2, \pm3, \pm6$:

$$P(1) = 1 - 7 + 6 = 0 \;\Rightarrow\; (x-1)\text{ es factor}$$

Se divide con Ruffini y queda el cociente $x^2 + x - 6 = (x+3)(x-2)$. Entonces $P(x) = (x-1)(x-2)(x+3)$.

> **Truco:** el término independiente de $P$ es el producto de los términos independientes de los factores (con el signo del grado). Sirve para comprobar que no te equivocaste.

@teoria MCD, MCM y fracciones algebraicas
Primero **factoriza todo**. Luego:

- **MCD:** los factores primos **comunes**, con el **menor** exponente.
- **MCM:** los factores primos **comunes y no comunes**, con el **mayor** exponente.

$$\text{MCD}(A, B)\cdot\text{MCM}(A, B) = A\cdot B$$

> **Ejemplo:** $A = x^2 - 4 = (x-2)(x+2)$ y $B = x^2 + x - 6 = (x+3)(x-2)$. MCD $= x-2$ y MCM $= (x-2)(x+2)(x+3)$.

**Simplificar** una fracción es factorizar numerador y denominador y cancelar los factores iguales:

$$\frac{x^2 - 9}{x^2 + x - 6} = \frac{(x-3)(x+3)}{(x+3)(x-2)} = \frac{x-3}{x-2}$$

> **Ojo:** solo se cancelan **factores**, nunca términos sumados. En $\dfrac{x+3}{x+5}$ no se puede cancelar nada.

@formulas
- $a^2 - b^2 = (a+b)(a-b)$; $\quad a^2 \pm 2ab + b^2 = (a \pm b)^2$
- $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$
- Agrupación: $ax + ay + bx + by = (x+y)(a+b)$
- Aspa simple: $(px + q)(rx + s)$ con $pr = a$, $qs = c$ y $ps + qr = b$
- Si $P(a) = 0$, entonces $(x - a)$ es factor de $P$
- $\text{MCD}\cdot\text{MCM} = A\cdot B$ (para dos polinomios)
- $x^2 + kx + m$ es cuadrado perfecto $\iff k^2 - 4m = 0$

@errores
- Dejar la factorización a medias: $x^4 - 81 = (x^2+9)(x^2-9)$ **no** está terminada.
- Olvidar el factor común del inicio y complicar el resto.
- Contar el número constante o las potencias como factores primos distintos.
- Cancelar términos en lugar de factores en una fracción algebraica.
- En aspa simple, tomar los factores en vertical en lugar de en horizontal.
- Probar raíces de Ruffini que no son divisores del término independiente.

@ejemplo De la teoría al ejercicio: agrupación e identidades
@q
Factoriza $x^3 + 2x^2 - 9x - 18$ y halla la suma de sus factores primos.
@idea
Son cuatro términos sin factor común total: se aplica **Factor común y agrupación**. Al sacar factor común en cada par aparece una diferencia de cuadrados (**Identidades**).
@trad
Agrupa de a dos: $(x^3 + 2x^2) + (-9x - 18)$.

Saca factor común en cada grupo: $x^2(x+2) - 9(x+2)$.

El paréntesis $(x+2)$ se repite: $(x+2)(x^2 - 9)$.

Como $x^2 - 9 = (x-3)(x+3)$, queda $(x+2)(x-3)(x+3)$.

Suma de factores primos: $(x+2) + (x-3) + (x+3) = 3x + 2$.

**Respuesta: $3x + 2$.**
@fast
Prueba raíces: el término independiente es $-18$ y $P(-2) = -8 + 8 + 18 - 18 = 0$. Entonces $x+2$ es factor y el resto sale de $x^2 - 9$. Con tres factores de grado 1 y coeficiente principal 1, la suma de factores es $3x$ más la suma de los términos independientes: $2 - 3 + 3 = 2$.

@ejemplo Ruffini y conteo de factores primos
@q
¿Cuántos factores primos tiene $P(x) = x^4 - 5x^2 + 4$ y cuánto suman?
@idea
Es un trinomio en $x^2$: **Aspa simple con cambio de variable**. Luego cada resultado es diferencia de cuadrados. «Cuántos» pide contar los factores primos distintos (**Qué es un factor primo**).
@trad
Con $u = x^2$: $u^2 - 5u + 4 = (u-1)(u-4)$. Regresa a $x$: $(x^2 - 1)(x^2 - 4)$.

Cada factor es diferencia de cuadrados: $(x-1)(x+1)(x-2)(x+2)$.

Son 4 factores primos distintos. Su suma es $(x-1) + (x+1) + (x-2) + (x+2) = 4x$.

**Respuesta: 4 factores primos, que suman $4x$.**
@fast
Las raíces de $x^4 - 5x^2 + 4$ son $\pm1$ y $\pm2$ (porque $u = 1$ y $u = 4$). Cada raíz $a$ da el factor $(x - a)$, y las raíces suman 0. Por eso la suma de los factores es $4x + 0 = 4x$.

@ejemplo Simplificar una fracción algebraica
@q
Simplifica $\dfrac{x^3 - x^2 - 4x + 4}{x^2 + x - 6}$ y suma el numerador con el denominador de la fracción simplificada.
@idea
Fracción algebraica: se aplica **MCD, MCM y fracciones algebraicas**. Hay que factorizar arriba (agrupación) y abajo (aspa simple) y cancelar factores.
@trad
Numerador: $x^2(x-1) - 4(x-1) = (x-1)(x^2-4) = (x-1)(x-2)(x+2)$.

Denominador: $x^2 + x - 6 = (x+3)(x-2)$.

Se cancela $(x-2)$:

$$\frac{(x-1)(x-2)(x+2)}{(x+3)(x-2)} = \frac{(x-1)(x+2)}{x+3} = \frac{x^2 + x - 2}{x + 3}$$

Suma: $(x^2 + x - 2) + (x + 3) = x^2 + 2x + 1 = (x+1)^2$.

**Respuesta: $(x+1)^2$.**
@fast
Comprueba con un valor: si $x = 5$, la fracción original vale $\dfrac{125 - 25 - 20 + 4}{25 + 5 - 6} = \dfrac{84}{24} = 3{,}5$ y la simplificada $\dfrac{4 \cdot 7}{8} = 3{,}5$. Con el mismo valor, la suma pedida es $28 + 8 = 36 = (5+1)^2$.

@ejercicio
id: al-factorizacion-e01
nivel: 1
diag: si
@q
Al factorizar $6x^3 - 9x^2 + 12x$ se obtiene $3x$ multiplicado por otro factor. ¿Cuál es la suma de los coeficientes de ese otro factor?
@opts
A) 9
B) 3
C) 6
D) 1
E) 4
@ans B
@idea
Es **Factor común**: se saca el MCD de los coeficientes y la letra con menor exponente.
@trad
El MCD de 6, 9 y 12 es 3, y la menor potencia de $x$ es $x$. Entonces:

$$6x^3 - 9x^2 + 12x = 3x\,(2x^2 - 3x + 4)$$

Suma de coeficientes del factor: $2 - 3 + 4 = 3$.

**Respuesta: 3 (B).** El 9 sería la suma de coeficientes de todo el polinomio, no del factor.
@fast
Divide cada término entre $3x$ mentalmente: $2x^2$, $-3x$, $4$. Suma $2 - 3 + 4 = 3$.

@ejercicio
id: al-factorizacion-e02
nivel: 1
@q
Halla la suma de los factores primos de $x^4 - 81$.
@opts
A) $x^2 + 9$
B) $2x + 6$
C) $x^2 + 2x + 9$
D) $x^2 + 2x$
E) $x^4 - 9$
@ans C
@idea
Es una **diferencia de cuadrados** que hay que aplicar dos veces: $x^4 = (x^2)^2$ y $81 = 9^2$.
@trad
$x^4 - 81 = (x^2 + 9)(x^2 - 9)$.

Pero $x^2 - 9$ todavía es diferencia de cuadrados: $(x-3)(x+3)$.

Factores primos: $x^2 + 9$, $x - 3$ y $x + 3$ (la suma de cuadrados no se factoriza).

$$(x^2 + 9) + (x - 3) + (x + 3) = x^2 + 2x + 9$$

**Respuesta: $x^2 + 2x + 9$ (C).**

@ejercicio
id: al-factorizacion-e03
nivel: 2
diag: si
@q
Halla la suma de los factores primos de $6x^2 + 7x - 3$.
@opts
A) $5x + 4$
B) $5x - 2$
C) $6x + 2$
D) $5x + 2$
E) $x + 4$
@ans D
@idea
Trinomio $ax^2 + bx + c$ con $a \neq 1$: se usa **aspa simple** y los factores se leen en horizontal.
@trad
Descompón $6x^2 = (3x)(2x)$ y $-3 = (-1)(3)$.

Producto cruzado: $(3x)(3) + (2x)(-1) = 9x - 2x = 7x$, que es el término central.

Entonces $6x^2 + 7x - 3 = (3x - 1)(2x + 3)$.

Suma: $(3x - 1) + (2x + 3) = 5x + 2$.

**Respuesta: $5x + 2$ (D).**
@fast
Comprueba con $x = 1$: el trinomio vale $6 + 7 - 3 = 10$ y los factores valen $2$ y $5$, con $2 \cdot 5 = 10$. La suma de factores en $x=1$ es $7$, y $5x+2$ da $7$; $5x+4$ daría $9$, $5x-2$ daría $3$.

@ejercicio
id: al-factorizacion-e04
nivel: 2
@q
Halla la suma de los factores primos de $P(x) = x^3 - 2x^2 - 5x + 6$.
@opts
A) $3x + 2$
B) $3x - 6$
C) $x - 2$
D) $3x$
E) $3x - 2$
@ans E
@idea
Polinomio cúbico sin forma conocida: **divisores binómicos (Ruffini)**. Se prueban los divisores del término independiente 6.
@trad
Divisores de 6: $\pm1, \pm2, \pm3, \pm6$.

$P(1) = 1 - 2 - 5 + 6 = 0$, entonces $(x-1)$ es factor.

Divide con Ruffini entre $x - 1$: coeficientes $1,\ -2,\ -5,\ 6$ dan cociente $1,\ -1,\ -6$, es decir $x^2 - x - 6 = (x-3)(x+2)$.

Entonces $P(x) = (x-1)(x+2)(x-3)$.

Suma: $(x-1) + (x+2) + (x-3) = 3x - 2$.

**Respuesta: $3x - 2$ (E).**
@fast
Las raíces son $1,\ -2,\ 3$ y su suma es $2$, que coincide con el opuesto del coeficiente de $x^2$ ($-(-2) = 2$). La suma de los factores $(x - r)$ es $3x - (\text{suma de raíces}) = 3x - 2$.

@ejercicio
id: al-factorizacion-e05
nivel: 2
@q
Factoriza $6x^2 + 7xy + 2y^2 + 7x + 4y + 2$ y halla la suma de sus factores primos.
@opts
A) $5x + 3y + 3$
B) $5x + 3y + 2$
C) $6x + 3y + 3$
D) $5x + 3y + 4$
E) $5x + 3y$
@ans A
@idea
Polinomio de seis términos con $x^2$, $xy$, $y^2$, $x$, $y$ y constante: **aspa doble**.
@trad
Primera aspa con $6x^2 + 7xy + 2y^2$: $(2x + y)(3x + 2y)$, porque $2\cdot2 + 1\cdot3 = 7$.

Segunda aspa con $2y^2 + 4y + 2$: las constantes $+1$ (en el primer factor) y $+2$ (en el segundo) dan en $y$: $y\cdot 2 + 2y \cdot 1 = 4y$. Coincide.

Control en $x$: $2x\cdot 2 + 1\cdot 3x = 4x + 3x = 7x$. Coincide con el polinomio.

$$P = (2x + y + 1)(3x + 2y + 2)$$

Suma: $(2x + y + 1) + (3x + 2y + 2) = 5x + 3y + 3$.

**Respuesta: $5x + 3y + 3$ (A).**
@fast
Reemplaza $x = 1,\ y = 1$: el polinomio vale $6 + 7 + 2 + 7 + 4 + 2 = 28$. Los factores valen $4$ y $7$, y $4 \cdot 7 = 28$. Un buen control rápido para descartar alternativas.

@ejercicio
id: al-factorizacion-e06
nivel: 2
@q
Halla el valor del MCM de $x^2 - 4$ y $x^2 + x - 6$ cuando $x = 4$.
@opts
A) 168
B) 42
C) 84
D) 24
E) 56
@ans C
@idea
**MCD, MCM y fracciones algebraicas**: primero se factoriza cada polinomio y el MCM toma todos los factores (comunes y no comunes).
@trad
$x^2 - 4 = (x-2)(x+2)$ y $x^2 + x - 6 = (x+3)(x-2)$.

El factor común es $(x-2)$. El MCM es $(x-2)(x+2)(x+3)$.

Para $x = 4$: $(2)(6)(7) = 84$.

**Respuesta: 84 (C).** El 168 es el producto $A \cdot B = 12 \cdot 14$, trampa típica.
@fast
MCD $= x - 2 = 2$ en $x = 4$. Como MCD $\cdot$ MCM $= A \cdot B$: $\text{MCM} = \dfrac{12 \cdot 14}{2} = 84$.

@ejercicio
id: al-factorizacion-e07
nivel: 3
@q
Se simplifica la fracción $\dfrac{x^3 - x^2 - 4x + 4}{x^2 + x - 6}$. ¿A qué es igual la suma del numerador y el denominador de la fracción ya simplificada?
@opts
A) $(x+1)^2$
B) $(x+2)^2$
C) $x^2 + 2x - 1$
D) $(x-1)^2$
E) $x^2 + 3x + 1$
@ans A
@idea
Fracción algebraica con numerador de cuatro términos y denominador trinomio: **agrupación** arriba, **aspa simple** abajo y se cancelan factores.
@trad
Numerador: $x^2(x-1) - 4(x-1) = (x-1)(x-2)(x+2)$.

Denominador: $(x+3)(x-2)$.

Simplificada: $\dfrac{(x-1)(x+2)}{x+3} = \dfrac{x^2 + x - 2}{x + 3}$.

Suma de numerador y denominador: $x^2 + x - 2 + x + 3 = x^2 + 2x + 1 = (x+1)^2$.

**Respuesta: $(x+1)^2$ (A).**
@fast
Prueba con $x = 1$: la fracción simplificada es $\dfrac{0}{4}$, y la suma pedida vale $0 + 4 = 4$. Evalúa las alternativas en $x=1$: A da 4, B da 9, C da 2, D da 0, E da 5. Solo A coincide.

@ejercicio
id: al-factorizacion-e08
nivel: 3
@q
El producto de dos polinomios es $(x-1)^2(x+1)(x-3)$. Si el cociente $\dfrac{\text{MCM}}{\text{MCD}}$ de ellos es $(x+1)(x-3)$, ¿cuánto vale el MCM en $x = 4$?
@opts
A) 45
B) 5
C) 9
D) 3
E) 15
@ans E
@idea
Se usa $\text{MCD}\cdot\text{MCM} = A\cdot B$ (**MCD, MCM y fracciones algebraicas**). Con el producto y el cociente se despejan ambos.
@trad
Sea $D = \text{MCD}$ y $M = \text{MCM}$. Entonces $D\cdot M = (x-1)^2(x+1)(x-3)$ y $\dfrac{M}{D} = (x+1)(x-3)$.

Multiplica ambas igualdades en cruz: dividir el producto entre el cociente da $D^2$:

$$D^2 = \frac{(x-1)^2(x+1)(x-3)}{(x+1)(x-3)} = (x-1)^2 \;\Rightarrow\; D = x - 1$$

Luego $M = D \cdot (x+1)(x-3) = (x-1)(x+1)(x-3)$.

En $x = 4$: $M = 3 \cdot 5 \cdot 1 = 15$.

**Respuesta: 15 (E).** El 45 es el producto de los dos polinomios evaluado en 4.
@fast
$D^2 = \dfrac{AB}{M/D}$ y $M = D\cdot\dfrac{M}{D}$. Evalúa directo en $x = 4$: $AB = 9 \cdot 5 \cdot 1 = 45$, razón $= 5\cdot1 = 5$, entonces $D^2 = 9$, $D = 3$ y $M = 3 \cdot 5 = 15$.
