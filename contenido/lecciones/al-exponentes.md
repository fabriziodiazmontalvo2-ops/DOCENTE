@leccion al-exponentes
titulo: Leyes de exponentes y radicales
resumen: Aprenderás las leyes de las potencias y raíces, los exponentes negativos y fraccionarios, las ecuaciones exponenciales y los radicales sucesivos y dobles que la UNCP usa para simplificar expresiones.
prerrequisitos: nv-potencias

@examen
En la UNCP este tema se pregunta de cuatro maneras:

- **Simplificar una expresión con potencias** de bases distintas pero relacionadas (2, 4, 8; 3, 9, 27).
- **Ecuación exponencial** con bases iguales o fraccionarias, para hallar $x$ o una expresión con $x$.
- **Radicales conjugados o dobles:** $\sqrt{a + 2\sqrt{b}}$ que se convierte en suma de radicales simples.
- **Radicales sucesivos:** $\sqrt[3]{x\sqrt{x\sqrt{x}}}$ y similares, que se reducen a una sola potencia.

La estrategia casi siempre es la misma: **llevar todo a una misma base**.

@teoria Leyes de los exponentes
Con $a, b \neq 0$ y $m, n$ enteros:

| Ley | Fórmula |
|---|---|
| Producto de bases iguales | $a^m\cdot a^n = a^{m+n}$ |
| Cociente de bases iguales | $\dfrac{a^m}{a^n} = a^{m-n}$ |
| Potencia de potencia | $(a^m)^n = a^{mn}$ |
| Potencia de un producto | $(ab)^n = a^n b^n$ |
| Potencia de un cociente | $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ |
| Exponente cero | $a^0 = 1$ |

> **Ejemplo:** $\dfrac{2^5\cdot 4^3}{8^2} = \dfrac{2^5\cdot 2^6}{2^6} = 2^5 = 32$. Se llevaron 4 y 8 a base 2.

> **Ojo:** $a^m + a^n$ **no** es $a^{m+n}$. Las leyes valen para productos y cocientes, no para sumas.

@teoria Exponente negativo y fraccionario
Un exponente **negativo** invierte la base. Un exponente **fraccionario** es una raíz:

$$a^{-n} = \frac{1}{a^n} \qquad\quad \left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n} \qquad\quad a^{m/n} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m$$

> **Ejemplo:** $\left(\dfrac{1}{4}\right)^{-1/2} = 4^{1/2} = 2$; $\quad 27^{2/3} = (\sqrt[3]{27})^2 = 3^2 = 9$; $\quad 16^{3/4} = 2^3 = 8$.

> **Truco:** en $a^{m/n}$ extrae **primero** la raíz y luego eleva: los números son más chicos.

@teoria Leyes de los radicales
Un radical se escribe $\sqrt[n]{a}$ ($n$ es el índice, $a$ el radicando). Sus leyes son las de los exponentes fraccionarios:

$$\sqrt[n]{ab} = \sqrt[n]{a}\,\sqrt[n]{b} \qquad \sqrt[n]{\frac{a}{b}} = \frac{\sqrt[n]{a}}{\sqrt[n]{b}} \qquad \sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a} \qquad \sqrt[n]{a^m} = \sqrt[np]{a^{mp}}$$

Los radicales **semejantes** (mismo índice y mismo radicando) se suman como términos semejantes. Para ver si lo son, **extrae factores** del radicando.

> **Ejemplo:** $\sqrt[3]{54} + \sqrt[3]{16} - \sqrt[3]{128} = 3\sqrt[3]{2} + 2\sqrt[3]{2} - 4\sqrt[3]{2} = \sqrt[3]{2}$, porque $54 = 27\cdot2$, $16 = 8\cdot 2$ y $128 = 64\cdot 2$.

@teoria Exponentes sucesivos
Una torre de exponentes se resuelve **de arriba hacia abajo**: $a^{b^c} = a^{(b^c)}$, que no es lo mismo que $(a^b)^c = a^{bc}$.

> **Ejemplo:** $2^{3^2} = 2^9 = 512$, pero $(2^3)^2 = 8^2 = 64$.

Con la potencia de una potencia puedes llevar el exponente al lugar que más convenga: $(x^a)^b = (x^b)^a$.

> **Ejemplo:** $\dfrac{2^{3^2}}{(2^3)^2} = \dfrac{2^9}{2^6} = 2^3 = 8$.

@teoria Ecuaciones exponenciales
Son ecuaciones donde la incógnita está en el exponente. Hay tres técnicas:

**1. Bases iguales:** si $a^m = a^n$ (con $a > 0$, $a \neq 1$), entonces $m = n$.

> **Ejemplo:** $9^x = 27^{x-1} \Rightarrow 3^{2x} = 3^{3x - 3} \Rightarrow 2x = 3x - 3 \Rightarrow x = 3$.

**2. Factor común de la potencia:** si hay sumas con bases iguales, saca $a^x$ de factor.

> **Ejemplo:** $3^{x+2} + 3^{x+1} + 3^x = 351 \Rightarrow 3^x(9 + 3 + 1) = 351 \Rightarrow 3^x = 27 \Rightarrow x = 3$.

**3. Analogía (forma $x^x$):** si $x^{x} = a^{a}$, entonces $x = a$. Escribe el lado derecho con la forma de la izquierda.

> **Ejemplo:** $x^x = 3125 = 5^5 \Rightarrow x = 5$.

Con bases **fraccionarias**, escribe ambas como potencias de una misma fracción: $\dfrac{9}{4} = \left(\dfrac{2}{3}\right)^{-2}$ y $\dfrac{4}{9} = \left(\dfrac{2}{3}\right)^{2}$.

@teoria Radicales sucesivos y radicales dobles
**Radicales sucesivos.** Se reducen de adentro hacia afuera pasando a exponentes fraccionarios.

> **Ejemplo:** $\sqrt{x\sqrt{x}} = \left(x\cdot x^{1/2}\right)^{1/2} = \left(x^{3/2}\right)^{1/2} = x^{3/4}$.

**Radical doble.** Para $\sqrt{A + \sqrt{B}}$ se busca escribirlo como $\sqrt{x} + \sqrt{y}$ con $x + y = A$ y $xy = \dfrac{B}{4}$.

$$\sqrt{(x+y) + 2\sqrt{xy}} = \sqrt{x} + \sqrt{y} \qquad (x > y)$$

> **Ejemplo:** $\sqrt{7 + 4\sqrt{3}} = \sqrt{7 + 2\sqrt{12}}$. Buscas dos números que sumen 7 y multipliquen 12: son 4 y 3. Entonces $= \sqrt{4} + \sqrt{3} = 2 + \sqrt{3}$.

Con resta: $\sqrt{(x+y) - 2\sqrt{xy}} = \sqrt{x} - \sqrt{y}$ (con $x > y$, para que no salga negativo).

@formulas
- $a^m a^n = a^{m+n}$; $\quad \dfrac{a^m}{a^n} = a^{m-n}$; $\quad (a^m)^n = a^{mn}$; $\quad a^0 = 1$
- $a^{-n} = \dfrac{1}{a^n}$; $\quad \left(\dfrac{a}{b}\right)^{-n} = \left(\dfrac{b}{a}\right)^n$
- $a^{m/n} = \sqrt[n]{a^m}$; $\quad \sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}$
- $a^{b^c} = a^{(b^c)}$ (la torre se resuelve de arriba hacia abajo)
- $a^m = a^n \Rightarrow m = n$; $\quad x^x = a^a \Rightarrow x = a$
- $\sqrt{(x+y) \pm 2\sqrt{xy}} = \sqrt{x} \pm \sqrt{y}$

@errores
- Sumar exponentes en $a^m + a^n$ (solo se suman en productos).
- Leer $2^{3^2}$ como $(2^3)^2$.
- Creer que $(a + b)^2 = a^2 + b^2$ o que $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$.
- Olvidar que el exponente negativo **invierte** la base, no cambia el signo del número.
- En radical doble, no escribir el término doble como $2\sqrt{xy}$ y buscar mal los números.
- Igualar exponentes sin haber llevado antes las dos bases a la misma.

@ejemplo De la teoría al ejercicio: factor común de la potencia
@q
Simplifica $E = \dfrac{2^{x+3} - 2^{x+1}}{2^{x}}$.
@idea
Hay diferencia de potencias con la misma base y exponente $x$ en común: se aplica **Leyes de los exponentes** ($a^{x+n} = a^x\cdot a^n$) y se saca factor común.
@trad
Separa cada potencia: $2^{x+3} = 2^x\cdot 2^3 = 8\cdot 2^x$ y $2^{x+1} = 2\cdot 2^x$.

$$E = \frac{8\cdot 2^x - 2\cdot 2^x}{2^x} = \frac{2^x(8 - 2)}{2^x} = 6$$

**Respuesta: $E = 6$.**
@fast
Como el resultado no depende de $x$, da a $x$ el valor más cómodo, $x = 0$: $E = \dfrac{2^3 - 2^1}{2^0} = \dfrac{8 - 2}{1} = 6$.

@ejemplo Radicales semejantes
@q
Calcula $\sqrt[3]{54} + \sqrt[3]{16} - \sqrt[3]{128}$.
@idea
Son raíces cúbicas con distinto radicando: se aplica **Leyes de los radicales**. Se extrae el cubo perfecto de cada radicando para ver si quedan radicales semejantes.
@trad
Descompón cada número buscando cubos perfectos: $54 = 27\cdot 2$, $16 = 8\cdot 2$, $128 = 64\cdot 2$.

Extrae la raíz de cada cubo: $\sqrt[3]{54} = 3\sqrt[3]{2}$, $\ \sqrt[3]{16} = 2\sqrt[3]{2}$, $\ \sqrt[3]{128} = 4\sqrt[3]{2}$.

Suma como términos semejantes: $(3 + 2 - 4)\sqrt[3]{2} = \sqrt[3]{2}$.

**Respuesta: $\sqrt[3]{2}$.**
@fast
Memoriza los cubos: 8, 27, 64, 125. Si el radicando es múltiplo de alguno, ese número sale de la raíz. Aquí los tres son «cubo por 2», así que solo queda sumar $3 + 2 - 4 = 1$.

@ejemplo Ecuación exponencial con bases distintas
@q
Resuelve $9^x = 27^{x-1}$ y halla $2^{x}$.
@idea
Las bases 9 y 27 son potencias de 3: **Ecuaciones exponenciales** con bases iguales. Primero se llevan ambas a base 3.
@trad
$9 = 3^2$ y $27 = 3^3$. Entonces $9^x = (3^2)^x = 3^{2x}$ y $27^{x-1} = 3^{3(x-1)}$.

Iguala los exponentes: $2x = 3x - 3 \Rightarrow x = 3$.

Pide $2^x = 2^3 = 8$.

**Respuesta: 8.**
@fast
Prueba $x = 3$: $9^3 = 729$ y $27^2 = 729$. La igualdad se cumple, así que $x = 3$ y $2^x = 8$.

@ejercicio
id: al-exponentes-e01
nivel: 1
diag: si
@q
Calcula $\dfrac{2^5\cdot 4^3}{8^2}$.
@opts
A) 16
B) 64
C) 8
D) 32
E) 2
@ans D
@idea
Bases 2, 4 y 8: **leyes de los exponentes**. Se llevan todas a base 2.
@trad
$4^3 = (2^2)^3 = 2^6$ y $8^2 = (2^3)^2 = 2^6$.

$$\frac{2^5\cdot 2^6}{2^6} = 2^{5 + 6 - 6} = 2^5 = 32$$

**Respuesta: 32 (D).**
@fast
$4^3 = 64$ y $8^2 = 64$ se cancelan. Queda $2^5 = 32$.

@ejercicio
id: al-exponentes-e02
nivel: 1
@q
Calcula $\left(\dfrac{1}{4}\right)^{-1/2} + 27^{2/3} + 16^{3/4}$.
@opts
A) 17
B) 21
C) 15
D) 23
E) 19
@ans E
@idea
Exponente negativo (invierte) y fraccionario (raíz): **exponente negativo y fraccionario**. Se resuelve término a término.
@trad
$\left(\dfrac{1}{4}\right)^{-1/2} = 4^{1/2} = 2$.

$27^{2/3} = (\sqrt[3]{27})^2 = 3^2 = 9$.

$16^{3/4} = (\sqrt[4]{16})^3 = 2^3 = 8$.

Suma: $2 + 9 + 8 = 19$.

**Respuesta: 19 (E).**

@ejercicio
id: al-exponentes-e03
nivel: 2
diag: si
@q
Halla $x$ en la ecuación $3^{x+2} + 3^{x+1} + 3^{x} = 351$.
@opts
A) 2
B) 4
C) 3
D) 5
E) 9
@ans C
@idea
Suma de potencias con la misma base y exponentes que difieren en números: **ecuaciones exponenciales**, técnica del factor común $3^x$.
@trad
$3^{x+2} = 9\cdot 3^x$ y $3^{x+1} = 3\cdot 3^x$.

$$3^x(9 + 3 + 1) = 351 \Rightarrow 13\cdot 3^x = 351 \Rightarrow 3^x = 27 = 3^3$$

Por bases iguales, $x = 3$.

**Respuesta: 3 (C).** El 9 es el valor de $3^{x-1}$.
@fast
Prueba con las alternativas: $x = 3$ da $243 + 81 + 27 = 351$. Cumple.

@ejercicio
id: al-exponentes-e04
nivel: 2
@q
Si $\left(\dfrac{4}{9}\right)^{x-1} = \left(\dfrac{27}{8}\right)^{x-6}$, halla $x^2 - 1$.
@opts
A) 8
B) 24
C) 3
D) 35
E) 15
@ans E
@idea
Ecuación exponencial con **bases fraccionarias**: se escribe $\dfrac{4}{9}$ y $\dfrac{27}{8}$ como potencias de $\dfrac{2}{3}$ y se igualan los exponentes.
@trad
$\dfrac{4}{9} = \left(\dfrac{2}{3}\right)^2$ y $\dfrac{27}{8} = \left(\dfrac{3}{2}\right)^3 = \left(\dfrac{2}{3}\right)^{-3}$.

La ecuación queda $\left(\dfrac{2}{3}\right)^{2(x-1)} = \left(\dfrac{2}{3}\right)^{-3(x-6)}$.

Iguala los exponentes: $2x - 2 = -3x + 18 \Rightarrow 5x = 20 \Rightarrow x = 4$.

$$x^2 - 1 = 16 - 1 = 15$$

**Respuesta: 15 (E).**
@fast
Prueba $x = 4$: $\left(\dfrac{4}{9}\right)^3 = \dfrac{64}{729}$ y $\left(\dfrac{27}{8}\right)^{-2} = \left(\dfrac{8}{27}\right)^2 = \dfrac{64}{729}$. Se cumple. Cuidado: la respuesta pedida es $x^2 - 1$, no $x$.

@ejercicio
id: al-exponentes-e05
nivel: 2
@q
Halla el valor de $\left(\sqrt{2\sqrt{2\sqrt{2}}}\right)^{8}$.
@opts
A) 64
B) 128
C) 256
D) 32
E) 16
@ans B
@idea
Tres raíces anidadas: **radicales sucesivos**. Se pasa a exponentes fraccionarios de adentro hacia afuera y se reduce todo a una potencia de 2.
@trad
Raíz más interna: $\sqrt{2} = 2^{1/2}$.

Siguiente: $\sqrt{2\cdot 2^{1/2}} = \left(2^{3/2}\right)^{1/2} = 2^{3/4}$.

Siguiente: $\sqrt{2\cdot 2^{3/4}} = \left(2^{7/4}\right)^{1/2} = 2^{7/8}$.

Eleva a la 8: $\left(2^{7/8}\right)^8 = 2^7 = 128$.

**Respuesta: 128 (B).**
@fast
Al elevar a la 8 desaparecen las tres raíces (índices $2\cdot2\cdot2 = 8$). Eleva por etapas: $A^2 = 2\sqrt{2\sqrt{2}}$; $A^4 = 4\cdot 2\sqrt{2} = 8\sqrt{2}$; $A^8 = 64\cdot 2 = 128$.

@ejercicio
id: al-exponentes-e06
nivel: 2
@q
Calcula $E = \dfrac{2^{3^2}}{(2^3)^2}$.
@opts
A) 64
B) 4
C) 16
D) 8
E) 1
@ans D
@idea
Torre de exponentes frente a potencia de potencia: **exponentes sucesivos**. La torre $2^{3^2}$ se resuelve de arriba hacia abajo.
@trad
Numerador: $3^2 = 9$, entonces $2^{3^2} = 2^9 = 512$.

Denominador: $(2^3)^2 = 8^2 = 64$.

$$E = \frac{512}{64} = 8$$

**Respuesta: 8 (D).** Si leyeras $2^{3^2}$ como $(2^3)^2$ te saldría 1.
@fast
Con la misma base: $\dfrac{2^9}{2^6} = 2^{9-6} = 2^3 = 8$.

@ejercicio
id: al-exponentes-e07
nivel: 3
@q
Calcula $\left(\sqrt{11 + 6\sqrt{2}} - \sqrt{11 - 6\sqrt{2}}\right)^2$.
@opts
A) 4
B) 12
C) 8
D) 2
E) 16
@ans C
@idea
Radicales con un término $6\sqrt{2}$ dentro de la raíz: **radical doble**. Se escribe $6\sqrt{2} = 2\sqrt{18}$ y se buscan dos números que sumen 11 y multipliquen 18.
@trad
$11 + 6\sqrt{2} = 11 + 2\sqrt{18}$. Dos números que suman 11 y multiplican 18: 9 y 2.

$$\sqrt{11 + 2\sqrt{18}} = \sqrt{9} + \sqrt{2} = 3 + \sqrt{2} \qquad \sqrt{11 - 2\sqrt{18}} = 3 - \sqrt{2}$$

(Con $3 > \sqrt{2}$ el resultado es positivo.)

La resta: $(3 + \sqrt{2}) - (3 - \sqrt{2}) = 2\sqrt{2}$.

$$\left(2\sqrt{2}\right)^2 = 4\cdot 2 = 8$$

**Respuesta: 8 (C).**
@fast
No hace falta hallar los radicales: si $E = a - b$ con $a^2 = 11 + 6\sqrt2$ y $b^2 = 11 - 6\sqrt2$, entonces $E^2 = a^2 + b^2 - 2ab = 22 - 2\sqrt{121 - 72} = 22 - 2\cdot 7 = 8$.

@ejercicio
id: al-exponentes-e08
nivel: 3
@q
Si $x^{x^3} = 3^{27}$, calcula $x^x$.
@opts
A) 9
B) 81
C) 243
D) 27
E) 3
@ans D
@idea
La forma $x^{x^3}$ pide **analogía** en una ecuación exponencial: se reescribe $3^{27}$ con la misma estructura, base igual al exponente de la torre.
@trad
Escribe $27 = 3^3$, entonces $3^{27} = 3^{3^3}$.

Compara con $x^{x^3}$: la forma es idéntica si $x = 3$.

Comprueba: $3^{3^3} = 3^{27}$. Se cumple.

$$x^x = 3^3 = 27$$

**Respuesta: 27 (D).** El 3 es el valor de $x$, no de $x^x$.
@fast
Busca el número $x$ tal que el exponente $x^3$ sea una potencia de $x$ que reproduzca 27: solo $x = 3$ ($3^3 = 27$). Entonces $x^x = 27$.
