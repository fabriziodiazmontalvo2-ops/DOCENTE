@leccion al-productos
titulo: Productos notables, exponentes y polinomios
resumen: Aprenderás los productos notables, a usarlos en identidades condicionales como «si x + 1/x = 3, halla…», las leyes de exponentes y a trabajar con polinomios (grado, valor numérico, suma de coeficientes).
prerrequisitos: nv-enteros

@examen
En casi todos los exámenes de la UNCP hay una pregunta de este tema. Los modelos que más se repiten:

- **Dado $x + \dfrac{1}{x}$, hallar** $x^2 + \dfrac{1}{x^2}$, $x^3 + \dfrac{1}{x^3}$ o una potencia mayor.
- **Dado $a + b$ y $ab$** (o $a^2 + b^2$), hallar $a^3 + b^3$ o $(a - b)^2$.
- **Diferencia de cuadrados numérica:** reducir algo como $\dfrac{87^2 - 13^2}{100}$ sin calculadora.
- **Suma de $(a+b)^2$ y $(a-b)^2$** que se simplifica (Legendre).
- **Polinomios:** valor numérico, grado, suma de coeficientes $P(1)$ y término independiente $P(0)$.

Si ves una expresión con cuadrados y un «producto» cruzado $2ab$, piensa en un producto notable. Casi nunca hay que calcular $a$ y $b$ por separado.

@teoria Leyes de exponentes
Un exponente cuenta cuántas veces se multiplica la base: $2^4 = 2 \cdot 2 \cdot 2 \cdot 2 = 16$.

| Ley | Fórmula | Ejemplo |
|---|---|---|
| Producto de bases iguales | $a^m \cdot a^n = a^{m+n}$ | $2^3 \cdot 2^4 = 2^7$ |
| Cociente de bases iguales | $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{5^6}{5^4} = 5^2$ |
| Potencia de potencia | $(a^m)^n = a^{mn}$ | $(3^2)^3 = 3^6$ |
| Exponente cero | $a^0 = 1$ ($a \ne 0$) | $7^0 = 1$ |
| Exponente negativo | $a^{-n} = \dfrac{1}{a^n}$ | $2^{-3} = \dfrac{1}{8}$ |
| Potencia de un producto | $(ab)^n = a^n b^n$ | $(2 \cdot 3)^2 = 2^2 \cdot 3^2$ |
| Raíz como exponente | $\sqrt[n]{a^m} = a^{m/n}$ | $\sqrt{x^6} = x^3$ |

> **Truco:** para simplificar, lleva todas las bases a una **base común** y recién usa las leyes. Por ejemplo $9 = 3^2$, $27 = 3^3$, $81 = 3^4$.

> **Ejemplo:** $\dfrac{9^3 \cdot 27^2}{81^2} = \dfrac{3^6 \cdot 3^6}{3^8} = 3^{12 - 8} = 3^4 = 81$.

@teoria Polinomios: grado, valor numérico y suma de coeficientes
Un **polinomio** en $x$ es una suma de términos $a x^n$ con $n$ entero no negativo. El **grado** es el mayor exponente de $x$.

- **Valor numérico:** reemplazar $x$ por un número. Si $P(x) = x^2 - 3x + 4$, entonces $P(2) = 4 - 6 + 4 = 2$.
- **Suma de coeficientes:** es $P(1)$.
- **Término independiente:** es $P(0)$ (el término sin $x$).
- **Grado de un producto:** se suman los grados; **de una potencia:** se multiplica el grado por el exponente.

> **Ejemplo:** $P(x) = (x - 2)^3 (x + 1)^2$. Grado: $3 + 2 = 5$. Suma de coeficientes: $P(1) = (1 - 2)^3 (1 + 1)^2 = (-1)(4) = -4$. Término independiente: $P(0) = (-2)^3 (1)^2 = -8$.

Si te dan $P(ax + b)$ y piden $P(m)$, iguala $ax + b = m$, despeja $x$ y reemplaza.

> **Ejemplo:** si $P(x + 1) = x^2 + 3$, entonces $P(5)$: haz $x + 1 = 5 \Rightarrow x = 4$, y $P(5) = 16 + 3 = 19$.

@teoria Binomio al cuadrado, diferencia de cuadrados y Legendre
Estos tres son la base de todo el tema:

$$(a + b)^2 = a^2 + 2ab + b^2 \qquad (a - b)^2 = a^2 - 2ab + b^2$$

$$(a + b)(a - b) = a^2 - b^2$$

> **Ejemplo:** $(x + 5)^2 = x^2 + 10x + 25$. Y $103 \cdot 97 = (100 + 3)(100 - 3) = 100^2 - 3^2 = 9\,991$.

**Identidades de Legendre**: salen de sumar o restar los dos binomios.

$$(a + b)^2 + (a - b)^2 = 2(a^2 + b^2) \qquad (a + b)^2 - (a - b)^2 = 4ab$$

> **Ejemplo:** $(7 + 3)^2 + (7 - 3)^2 = 100 + 16 = 116$, y por la fórmula $2(49 + 9) = 116$.

> **Truco:** de $a + b$ y $ab$ siempre puedes sacar $a^2 + b^2 = (a + b)^2 - 2ab$. Es la identidad que más se usa en el examen.

> **Ejemplo:** si $a + b = 7$ y $ab = 12$, entonces $a^2 + b^2 = 49 - 24 = 25$.

@teoria Binomio al cubo, suma y diferencia de cubos
$$(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3 = a^3 + b^3 + 3ab(a + b)$$

$$(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3 = a^3 - b^3 - 3ab(a - b)$$

**Suma y diferencia de cubos** (se factorizan):

$$a^3 + b^3 = (a + b)(a^2 - ab + b^2) \qquad a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$

> **Ejemplo:** $(x + 2)^3 = x^3 + 6x^2 + 12x + 8$. Y $x^3 + 27 = (x + 3)(x^2 - 3x + 9)$.

> **Truco:** despeja la suma de cubos del primer desarrollo: $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$. Con $a + b$ y $ab$ la calculas sin hallar $a$ ni $b$.

> **Ejemplo:** si $a + b = 5$ y $ab = 4$, entonces $a^3 + b^3 = 125 - 3(4)(5) = 65$.

@teoria Trinomio al cuadrado
$$(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$$

Son los tres cuadrados más el doble de **todos** los productos de a pares.

> **Ejemplo:** $(x + 2y + 3)^2 = x^2 + 4y^2 + 9 + 4xy + 6x + 12y$.

> **Ejemplo:** si $a + b + c = 6$ y $ab + bc + ca = 11$, entonces $a^2 + b^2 + c^2 = 36 - 22 = 14$.

@teoria Identidades condicionales
Son problemas donde te dan una condición y piden otra expresión. El método es siempre **elevar al cuadrado o al cubo la condición** y despejar lo que piden.

**Caso $x + \dfrac{1}{x} = k$.** Observa que $x \cdot \dfrac{1}{x} = 1$, así que:

$$x^2 + \frac{1}{x^2} = k^2 - 2 \qquad\qquad x^3 + \frac{1}{x^3} = k^3 - 3k$$

> **Ejemplo:** si $x + \dfrac{1}{x} = 3$, entonces $x^2 + \dfrac{1}{x^2} = 9 - 2 = 7$ y $x^3 + \dfrac{1}{x^3} = 27 - 9 = 18$. Para $x^4 + \dfrac{1}{x^4}$ eleva $7$ al cuadrado: $49 - 2 = 47$.

Con resta: si $x - \dfrac{1}{x} = k$, entonces $x^2 + \dfrac{1}{x^2} = k^2 + 2$.

**Caso $a + b + c = 0$.**

$$a^2 + b^2 + c^2 = -2(ab + bc + ca) \qquad\qquad a^3 + b^3 + c^3 = 3abc$$

> **Ejemplo:** con $a = 1,\ b = 2,\ c = -3$ (suman 0): $1 + 8 - 27 = -18$ y $3abc = 3(1)(2)(-3) = -18$.

> **Ojo:** si te dan una ecuación como $x^2 - 3x + 1 = 0$, divide entre $x$ para obtener $x + \dfrac{1}{x} = 3$ y aplicar estas fórmulas.

@formulas
- $(a \pm b)^2 = a^2 \pm 2ab + b^2$; $\quad (a + b)(a - b) = a^2 - b^2$.
- Legendre: $(a+b)^2 + (a-b)^2 = 2(a^2+b^2)$; $\quad (a+b)^2 - (a-b)^2 = 4ab$.
- $(a \pm b)^3 = a^3 \pm 3a^2 b + 3ab^2 \pm b^3$.
- $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$.
- $(a+b+c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$.
- $x + \dfrac{1}{x} = k \Rightarrow x^2 + \dfrac{1}{x^2} = k^2 - 2$, $\ x^3 + \dfrac{1}{x^3} = k^3 - 3k$.
- $a + b + c = 0 \Rightarrow a^3 + b^3 + c^3 = 3abc$.
- Suma de coeficientes $= P(1)$; término independiente $= P(0)$.
- $a^m a^n = a^{m+n}$, $\ \dfrac{a^m}{a^n} = a^{m-n}$, $\ (a^m)^n = a^{mn}$, $\ a^{-n} = \dfrac{1}{a^n}$, $\ a^0 = 1$.

@errores
- Escribir $(a + b)^2 = a^2 + b^2$ (se olvida el $2ab$).
- En $x + \dfrac{1}{x} = k$, decir $x^2 + \dfrac{1}{x^2} = k^2$: falta restar 2.
- En $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$, olvidar multiplicar por $(a+b)$ en el último término.
- Sumar exponentes cuando se multiplican bases **distintas** ($2^3 \cdot 3^2 \ne 6^5$).
- Confundir el exponente de una potencia: $(x^2)^3 = x^6$, no $x^5$.
- Sacar la suma de coeficientes con $P(0)$ en vez de $P(1)$.
- Creer que $(-3)^2 = -9$.

@ejemplo De la teoría al ejercicio: diferencia de cuadrados
@q
Calcula $E = \dfrac{87^2 - 13^2}{100}$.
@idea
Hay una resta de cuadrados perfectos: se aplica **diferencia de cuadrados** $a^2 - b^2 = (a + b)(a - b)$ (tarjeta de binomio al cuadrado y Legendre). Delata que los números $87$ y $13$ suman justo 100, el mismo número del denominador.
@trad
Factoriza: $87^2 - 13^2 = (87 + 13)(87 - 13) = 100 \cdot 74$.

Reemplaza: $E = \dfrac{100 \cdot 74}{100} = 74$.

**Respuesta: 74.**
@fast
Cuando dos números suman una cifra redonda, esa suma es un factor que se simplifica. No calcules $87^2 = 7\,569$ ni $13^2 = 169$; sería mucho más largo.

@ejemplo Dado x + 1/x, hallar el cubo
@q
Si $x + \dfrac{1}{x} = 5$, calcula $x^3 + \dfrac{1}{x^3}$.
@idea
Es el modelo «dado $x + 1/x$»: se usa el **binomio al cubo** y el hecho de que $x \cdot \dfrac{1}{x} = 1$ (tarjeta de identidades condicionales).
@trad
Eleva al cubo la condición: $\left(x + \dfrac{1}{x}\right)^3 = x^3 + \dfrac{1}{x^3} + 3 \cdot x \cdot \dfrac{1}{x}\left(x + \dfrac{1}{x}\right)$.

Reemplaza: $5^3 = x^3 + \dfrac{1}{x^3} + 3(1)(5)$, es decir, $125 = x^3 + \dfrac{1}{x^3} + 15$.

Despeja: $x^3 + \dfrac{1}{x^3} = 125 - 15 = 110$.

**Respuesta: 110.**
@fast
Usa la fórmula memorizada $x^3 + \dfrac{1}{x^3} = k^3 - 3k$ con $k = 5$: $125 - 15 = 110$. Para el cuadrado, $k^2 - 2$.

@ejemplo Grado y suma de coeficientes
@q
Sea $P(x) = (x - 2)^3 (x + 1)^2$. Indica el grado de $P$ y la suma de sus coeficientes.
@idea
Se usan las propiedades de la tarjeta **Polinomios**: el grado de un producto es la suma de grados y la suma de coeficientes es $P(1)$. No hace falta desarrollar el polinomio.
@trad
Grado: $3 + 2 = 5$.

Suma de coeficientes: $P(1) = (1 - 2)^3 (1 + 1)^2 = (-1)(4) = -4$.

**Respuesta: grado 5 y suma de coeficientes $-4$.**
@fast
Desarrollar $(x-2)^3(x+1)^2$ daría seis términos y mucho error posible. El atajo $P(1)$ resuelve la suma de coeficientes en una línea.

@ejercicio
id: al-productos-e01
nivel: 1
diag: si
@q
Si $a + b = 7$ y $ab = 12$, calcula $a^2 + b^2$.
@opts
A) 19
B) 37
C) 49
D) 25
E) 31
@ans D
@idea
De $a + b$ y $ab$ se saca $a^2 + b^2$ con el **binomio al cuadrado** despejado: $a^2 + b^2 = (a+b)^2 - 2ab$.
@pista
Eleva al cuadrado $a + b = 7$.
@trad
$(a + b)^2 = a^2 + 2ab + b^2$, así que $a^2 + b^2 = (a+b)^2 - 2ab$.

$a^2 + b^2 = 7^2 - 2(12) = 49 - 24 = 25$.

**Respuesta: 25 (D).** La C olvida restar $2ab$; la B suma en lugar de restar.
@fast
Los números que suman 7 y multiplican 12 son 3 y 4: $9 + 16 = 25$.

@ejercicio
id: al-productos-e02
nivel: 1
@q
Calcula la suma de coeficientes del polinomio $P(x) = (2x^2 - x + 1)(x - 3)$.
@opts
A) $-4$
B) 4
C) $-3$
D) $-2$
E) 2
@ans A
@idea
La suma de coeficientes de un polinomio es $P(1)$ (tarjeta **Polinomios**). No hay que desarrollar el producto.
@trad
Reemplaza $x = 1$: $P(1) = (2 - 1 + 1)(1 - 3) = (2)(-2) = -4$.

**Respuesta: $-4$ (A).**

@ejercicio
id: al-productos-e03
nivel: 2
diag: si
@q
Si $x - \dfrac{1}{x} = 2$, calcula $x^2 + \dfrac{1}{x^2}$.
@opts
A) 4
B) 2
C) 6
D) 8
E) 5
@ans C
@idea
Identidad condicional (tarjeta **Identidades condicionales**): se **eleva al cuadrado** la condición. Con resta, el doble producto $-2$ se pasa al otro lado y queda $+2$.
@pista
Eleva al cuadrado $x - \dfrac{1}{x}$.
@trad
$\left(x - \dfrac{1}{x}\right)^2 = x^2 - 2 \cdot x \cdot \dfrac{1}{x} + \dfrac{1}{x^2} = x^2 + \dfrac{1}{x^2} - 2$.

Reemplaza: $2^2 = x^2 + \dfrac{1}{x^2} - 2$.

Despeja: $x^2 + \dfrac{1}{x^2} = 4 + 2 = 6$.

**Respuesta: 6 (C).** La A es el error de olvidar el $+2$.
@fast
Con resta: $x^2 + \dfrac{1}{x^2} = k^2 + 2 = 4 + 2 = 6$. Con suma sería $k^2 - 2$.

@ejercicio
id: al-productos-e04
nivel: 2
@q
Si $a + b = 5$ y $a^2 + b^2 = 17$, calcula $a^3 + b^3$.
@opts
A) 35
B) 45
C) 55
D) 85
E) 65
@ans E
@idea
Hay que pasar de cuadrados a cubos: primero se halla $ab$ con el binomio al cuadrado y luego se usa $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$.
@pista
Eleva al cuadrado $a + b = 5$ para hallar $ab$.
@trad
$(a+b)^2 = a^2 + b^2 + 2ab \Rightarrow 25 = 17 + 2ab \Rightarrow ab = 4$.

$a^3 + b^3 = (a+b)^3 - 3ab(a+b) = 125 - 3(4)(5) = 125 - 60 = 65$.

**Respuesta: 65 (E).**
@fast
Los números que suman 5 y multiplican 4 son 1 y 4. Entonces $1^3 + 4^3 = 1 + 64 = 65$. Se comprueba con la condición: $1 + 16 = 17$ ✓.

@ejercicio
id: al-productos-e05
nivel: 2
@q
Simplifica $E = \dfrac{9^3 \cdot 27^2}{81^2}$.
@opts
A) 27
B) 81
C) 9
D) 243
E) 3
@ans B
@idea
Leyes de exponentes: se llevan todas las bases a una **base común** (3) y luego se suman y restan exponentes (tarjeta **Leyes de exponentes**).
@trad
$9 = 3^2$, $27 = 3^3$, $81 = 3^4$.

$9^3 = 3^6$, $27^2 = 3^6$, $81^2 = 3^8$.

$E = \dfrac{3^6 \cdot 3^6}{3^8} = \dfrac{3^{12}}{3^8} = 3^4 = 81$.

**Respuesta: 81 (B).** La A sale de restar mal los exponentes ($3^{12-9}$).

@ejercicio
id: al-productos-e06
nivel: 2
@q
Si $a + b + c = 0$ y $ab + bc + ca \ne 0$, calcula
$$E = \frac{a^2 + b^2 + c^2}{ab + bc + ca}$$
@opts
A) 2
B) $-1$
C) 1
D) $-2$
E) 0
@ans D
@idea
Identidad condicional con $a + b + c = 0$: se eleva al cuadrado la condición (trinomio al cuadrado).
@pista
Desarrolla $(a + b + c)^2$ y recuerda que vale $0$.
@trad
$(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$.

Como $a + b + c = 0$: $0 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$, de donde $a^2 + b^2 + c^2 = -2(ab + bc + ca)$.

Divide: $E = \dfrac{-2(ab + bc + ca)}{ab + bc + ca} = -2$.

**Respuesta: $-2$ (D).**
@fast
Elige valores que sumen 0: $a = 1$, $b = 2$, $c = -3$. Numerador: $1 + 4 + 9 = 14$. Denominador: $2 - 6 - 3 = -7$. Cociente: $-2$.

@ejercicio
id: al-productos-e07
nivel: 3
@q
Si $x^2 - 3x + 1 = 0$, calcula $x^4 + \dfrac{1}{x^4}$.
@opts
A) 47
B) 49
C) 45
D) 7
E) 81
@ans A
@idea
Ecuación con $x^2 + 1 = 3x$: al dividir entre $x$ aparece $x + \dfrac{1}{x}$ (tarjeta **Identidades condicionales**). Luego se eleva al cuadrado dos veces.
@pista
Divide toda la ecuación entre $x$ (puedes, porque $x = 0$ no es solución).
@trad
Divide entre $x$: $x - 3 + \dfrac{1}{x} = 0 \Rightarrow x + \dfrac{1}{x} = 3$.

Primer cuadrado: $x^2 + \dfrac{1}{x^2} = 3^2 - 2 = 7$.

Segundo cuadrado: $x^4 + \dfrac{1}{x^4} = 7^2 - 2 = 47$.

**Respuesta: 47 (A).** La B olvida el $-2$ en la segunda vez; la D se queda en el primer cuadrado.

@ejercicio
id: al-productos-e08
nivel: 3
@q
Si $P(2x - 1) = 4x^2 + 6x + 3$, calcula el término independiente de $P(x)$.
@opts
A) 3
B) 13
C) 7
D) 5
E) 1
@ans C
@idea
El término independiente de $P$ es $P(0)$ (tarjeta **Polinomios**). Para obtenerlo se busca el $x$ que hace $2x - 1 = 0$.
@pista
Resuelve $2x - 1 = 0$ y reemplaza ese $x$ en el lado derecho.
@trad
$P(0)$ se obtiene cuando $2x - 1 = 0$, es decir, $x = \dfrac{1}{2}$.

$P(0) = 4\left(\dfrac{1}{2}\right)^2 + 6 \cdot \dfrac{1}{2} + 3 = 1 + 3 + 3 = 7$.

**Respuesta: 7 (C).** La A es el término independiente del lado derecho, que no es el de $P(x)$.
@fast
Se comprueba reconstruyendo $P$: con $t = 2x - 1$, $x = \dfrac{t + 1}{2}$ y $P(t) = (t+1)^2 + 3(t+1) + 3 = t^2 + 5t + 7$. El término independiente es 7.
