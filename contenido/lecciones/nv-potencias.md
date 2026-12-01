@leccion nv-potencias
titulo: Potencias y raíces básicas
resumen: Aprenderás qué significa un exponente, los cuadrados y cubos que debes saber de memoria, cómo tratar bases negativas, exponentes cero y negativos, raíces exactas y la notación científica. Es la herramienta de escritura de todo el Álgebra.
prerrequisitos: nv-enteros, nv-fracciones

@examen
Las potencias y raíces se usan en Aritmética, Álgebra, Geometría (áreas, volúmenes, Pitágoras) y en Física. Los modelos que más se repiten son:

- **Cálculo directo** de expresiones con potencias y raíces exactas (por ejemplo, $\sqrt{144} + \sqrt[3]{27}$).
- **Signo de una potencia**: diferencia entre $-3^2$ y $(-3)^2$.
- **Exponentes cero y negativos** con fracciones.
- **Simplificar con propiedades** (mismas bases, o bases que se pueden escribir con la misma base).
- **Notación científica** en datos grandes o muy pequeños.

Las alternativas trampa son los resultados de **multiplicar la base por el exponente** ($2^5 \to 10$) o de **perder el signo** de una base negativa.

@teoria Qué es una potencia
Una **potencia** es una multiplicación repetida. En $a^n$, $a$ es la **base** y $n$ el **exponente**: la base se multiplica por sí misma $n$ veces.

$$a^n = \underbrace{a \cdot a \cdots a}_{n \text{ veces}}$$

> **Ejemplo:** $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$. Fíjate: **no** es $2 \cdot 5 = 10$.

> **Ejemplo:** $10^3 = 10 \cdot 10 \cdot 10 = 1000$. Una potencia de 10 se escribe con tantos ceros como indique el exponente.

@teoria Cuadrados y cubos para memorizar
Estos resultados aparecen tanto que conviene saberlos sin calcular:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| $n^2$ | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 |
| $n^3$ | 1 | 8 | 27 | 64 | 125 | 216 | 343 | 512 | 729 | 1000 |

Además: $11^2 = 121$, $12^2 = 144$, $13^2 = 169$, $14^2 = 196$, $15^2 = 225$. Y las potencias de 2: $2^1 = 2,\ 2^2 = 4,\ 2^3 = 8,\ 2^4 = 16,\ 2^5 = 32,\ 2^6 = 64,\ 2^7 = 128,\ 2^8 = 256$.

> **Ejemplo:** $7^2 = 49$ y $5^3 = 125$. Si ves 144 en un problema, piensa «$12^2$».

@teoria Base negativa
El signo de una potencia depende de si el paréntesis incluye el signo de la base.

- Base negativa **con exponente par**: resultado positivo.
- Base negativa **con exponente impar**: resultado negativo.

> **Ejemplo:** $(-2)^4 = (-2)(-2)(-2)(-2) = +16$ y $(-2)^3 = -8$.

> **Ojo:** $-3^2$ **no** es $(-3)^2$. En $-3^2$ el exponente afecta solo al 3 y el menos se aplica después: $-3^2 = -(3 \cdot 3) = -9$, mientras que $(-3)^2 = +9$.

@teoria Exponente cero y exponente negativo
Dos reglas que parecen raras pero siempre se cumplen:

$$a^0 = 1 \quad (a \ne 0) \qquad\qquad a^{-n} = \frac{1}{a^n}$$

Un exponente negativo **no hace negativo al número**: lo convierte en el inverso (la fracción volteada).

> **Ejemplo:** $5^0 = 1$ y $(-8)^0 = 1$. Y $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$.

Con una fracción como base, el exponente negativo la voltea:

$$\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}$$

> **Ejemplo:** $\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^{2} = \dfrac{9}{4}$.

@teoria Propiedades básicas
Con la misma base:

| Propiedad | Regla | Ejemplo |
|---|---|---|
| Producto | $a^m \cdot a^n = a^{m+n}$ | $2^3 \cdot 2^4 = 2^7$ |
| Cociente | $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{5^7}{5^2} = 5^5$ |
| Potencia de potencia | $(a^m)^n = a^{m \cdot n}$ | $(3^2)^3 = 3^6$ |

Al **multiplicar** potencias de la misma base se **suman** los exponentes; al **dividir**, se **restan**.

> **Truco:** si las bases son distintas pero se pueden escribir con la misma base, hazlo primero. Como $4 = 2^2$ y $8 = 2^3$, entonces $4 \cdot 8 = 2^2 \cdot 2^3 = 2^5 = 32$.

> **Ojo:** $2^3 + 2^4$ **no** es $2^7$. Las propiedades de suma de exponentes valen para productos, no para sumas. $2^3 + 2^4 = 8 + 16 = 24$.

@teoria Raíces exactas
La **raíz** deshace la potencia. $\sqrt{a} = b$ significa que $b^2 = a$ (raíz cuadrada), y $\sqrt[3]{a} = b$ significa que $b^3 = a$ (raíz cúbica).

> **Ejemplo:** $\sqrt{49} = 7$ porque $7^2 = 49$. $\sqrt[3]{125} = 5$ porque $5^3 = 125$.

Por eso conviene la tabla de cuadrados y cubos: **la raíz exacta se lee de la tabla al revés**.

- La raíz cuadrada de un número positivo es positiva: $\sqrt{25} = 5$ (no $-5$).
- La raíz cúbica sí puede ser negativa: $\sqrt[3]{-8} = -2$, porque $(-2)^3 = -8$.
- La raíz cuadrada de un número negativo **no existe** entre los enteros: $\sqrt{-4}$ no tiene valor real.

> **Ejemplo:** $\sqrt{144} + \sqrt[3]{27} = 12 + 3 = 15$.

@teoria Notación científica
Sirve para escribir números muy grandes o muy pequeños. Un número está en **notación científica** cuando se escribe $a \times 10^n$, con $1 \le a < 10$ y $n$ entero.

- Si mueves la coma hacia la **izquierda**, el exponente es **positivo**.
- Si mueves la coma hacia la **derecha**, el exponente es **negativo**.

> **Ejemplo:** $45\,000 = 4{,}5 \times 10^4$ (la coma se corrió 4 lugares a la izquierda). $0{,}0007 = 7 \times 10^{-4}$ (la coma se corrió 4 lugares a la derecha).

Al multiplicar, se multiplican los números $a$ y se suman los exponentes de 10:

> **Ejemplo:** $(3 \times 10^4)(2 \times 10^{-6}) = 6 \times 10^{4 - 6} = 6 \times 10^{-2}$.

Si el producto de los $a$ pasa de 10, se reajusta: $(5 \times 10^3)(4 \times 10^2) = 20 \times 10^5 = 2 \times 10^6$.

@formulas
- $a^n = a \cdot a \cdots a$ ($n$ veces). $\quad a^0 = 1$. $\quad a^{-n} = \dfrac{1}{a^n}$.
- $\left(\dfrac{a}{b}\right)^{-n} = \left(\dfrac{b}{a}\right)^n$.
- $a^m \cdot a^n = a^{m+n}$, $\quad \dfrac{a^m}{a^n} = a^{m-n}$, $\quad (a^m)^n = a^{mn}$.
- Base negativa: exponente par da $+$; impar da $-$. $\quad -3^2 = -9$, $\ (-3)^2 = 9$.
- $\sqrt{a} = b \iff b^2 = a$. $\quad \sqrt[3]{a} = b \iff b^3 = a$.
- Notación científica: $a \times 10^n$ con $1 \le a < 10$.

@errores
- Multiplicar la base por el exponente: $2^5 = 10$ (lo correcto es 32).
- Confundir $-3^2 = -9$ con $(-3)^2 = 9$.
- Creer que $2^{-3}$ es negativo. Es $\dfrac{1}{8}$.
- Pensar que $a^0 = 0$. Siempre vale 1.
- Sumar exponentes en una suma: $2^3 + 2^4 \ne 2^7$.
- Escribir $\sqrt{9} = \pm 3$ como si fuera la respuesta: la raíz cuadrada principal es $3$.

@ejemplo Signo de la base con varias potencias
@q
Calcula: $-3^2 + (-3)^2 + (-2)^3$.
@idea
Se aplica **Base negativa**. Hay que distinguir quién está dentro del paréntesis: $-3^2$ (el menos queda afuera) y $(-3)^2$ (el menos se eleva).
@trad
$-3^2 = -(3 \cdot 3) = -9$.

$(-3)^2 = (-3)(-3) = 9$.

$(-2)^3 = (-2)(-2)(-2) = -8$ (exponente impar, resultado negativo).

Suma: $-9 + 9 - 8 = -8$.

**Respuesta: $-8$.**

@ejemplo Exponente cero y negativo
@q
Calcula: $2^{-3} + 4^0$.
@idea
Se aplica **Exponente cero y exponente negativo**. $4^0$ vale 1 y $2^{-3}$ es el inverso de $2^3$.
@trad
$2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$ y $4^0 = 1$.

Suma: $\dfrac{1}{8} + 1 = \dfrac{1}{8} + \dfrac{8}{8} = \dfrac{9}{8}$.

**Respuesta: $\dfrac{9}{8}$.**

@ejemplo Propiedades con la misma base
@q
Simplifica: $\dfrac{5^7 \cdot 5^2}{5^6}$.
@idea
Se aplican **Propiedades básicas**: todas las bases son 5, así que se suman los exponentes del producto y se restan los del cociente.
@trad
Numerador: $5^7 \cdot 5^2 = 5^{7+2} = 5^9$.

Cociente: $\dfrac{5^9}{5^6} = 5^{9-6} = 5^3 = 125$.

**Respuesta: 125.**
@fast
Suma los exponentes de arriba y resta los de abajo, todo en un solo paso: $7 + 2 - 6 = 3$. Entonces $5^3 = 125$.

@ejercicio
id: nv-potencias-e01
nivel: 1
@q
Calcula: $2^5 + 3^3$.
@opts
A) $19$
B) $25$
C) $59$
D) $35$
E) $91$
@ans C
@idea
Definición de potencia y tabla de cuadrados y cubos. Cada potencia se calcula por separado, sin multiplicar base por exponente.
@trad
$2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$.

$3^3 = 3 \cdot 3 \cdot 3 = 27$.

Suma: $32 + 27 = 59$.

**Respuesta: 59 (C).** La alternativa A sale de $2 \cdot 5 + 3 \cdot 3$, el error de multiplicar base por exponente.

@ejercicio
id: nv-potencias-e02
nivel: 1
diag: si
@q
Calcula: $(-2)^3 + (-3)^2$.
@opts
A) $17$
B) $1$
C) $-1$
D) $-17$
E) $5$
@ans B
@idea
Base negativa: el exponente impar deja el signo menos y el exponente par lo quita.
@trad
$(-2)^3 = -8$ (tres factores negativos).

$(-3)^2 = +9$ (dos factores negativos).

Suma: $-8 + 9 = 1$.

**Respuesta: 1 (B).** Perder el signo del primer término da $8 + 9 = 17$ (A).

@ejercicio
id: nv-potencias-e03
nivel: 1
@q
Calcula: $\sqrt{144} + \sqrt[3]{27}$.
@opts
A) $75$
B) $15$
C) $21$
D) $39$
E) $17$
@ans B
@idea
Raíces exactas: se leen de la tabla al revés. $144 = 12^2$ y $27 = 3^3$.
@trad
$\sqrt{144} = 12$ porque $12^2 = 144$.

$\sqrt[3]{27} = 3$ porque $3^3 = 27$.

Suma: $12 + 3 = 15$.

**Respuesta: 15 (B).** Si confundes la raíz cúbica con la cuadrada, buscarías $\sqrt{27}$, que no es exacta.

@ejercicio
id: nv-potencias-e04
nivel: 1
@q
Calcula: $7^0 + 2^{-2}$.
@opts
A) $\dfrac{1}{4}$
B) $-3$
C) $\dfrac{3}{4}$
D) $\dfrac{5}{4}$
E) $5$
@ans D
@idea
Exponente cero y exponente negativo: $7^0 = 1$ y $2^{-2}$ es el inverso de $2^2$.
@trad
$7^0 = 1$.

$2^{-2} = \dfrac{1}{2^2} = \dfrac{1}{4}$.

Suma: $1 + \dfrac{1}{4} = \dfrac{5}{4}$.

**Respuesta: $\dfrac{5}{4}$ (D).** La alternativa B resulta de creer que $2^{-2} = -4$.

@ejercicio
id: nv-potencias-e05
nivel: 1
@q
La población del Perú es de unos $33\,000\,000$ de habitantes. ¿Cómo se escribe esta cantidad en notación científica?
@opts
A) $3{,}3 \times 10^{6}$
B) $3{,}3 \times 10^{8}$
C) $33 \times 10^{8}$
D) $3{,}3 \times 10^{7}$
E) $3{,}3 \times 10^{9}$
@ans D
@idea
Notación científica: se deja un solo dígito entero y el exponente de 10 cuenta los lugares que se corrió la coma hacia la izquierda.
@trad
$33\,000\,000 = 33\,000\,000{,}0$. Para dejar un solo dígito entero ($3{,}3$) la coma se corre 7 lugares a la izquierda.

Entonces $33\,000\,000 = 3{,}3 \times 10^{7}$.

**Respuesta: $3{,}3 \times 10^{7}$ (D).**
@fast
Cuenta los ceros que hay después de las dos cifras 33: son 6. Como el $33$ es $3{,}3 \times 10$, hay que sumar 1 al exponente: $6 + 1 = 7$.

@ejercicio
id: nv-potencias-e06
nivel: 2
@q
Calcula: $\left(2^{-1} + 3^{-1}\right)^{-1}$.
@opts
A) $\dfrac{5}{6}$
B) $\dfrac{1}{5}$
C) $5$
D) $\dfrac{1}{6}$
E) $\dfrac{6}{5}$
@ans E
@idea
Exponentes negativos dentro de un paréntesis que a su vez tiene exponente $-1$. Primero se resuelve lo de adentro y luego se invierte el resultado.
@trad
Dentro del paréntesis: $2^{-1} = \dfrac{1}{2}$ y $3^{-1} = \dfrac{1}{3}$. Su suma, con MCM 6, es $\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$.

Ahora el exponente $-1$ invierte la fracción: $\left(\dfrac{5}{6}\right)^{-1} = \dfrac{6}{5}$.

**Respuesta: $\dfrac{6}{5}$ (E).** La alternativa A es olvidar el exponente de afuera; B resulta de calcular $(2 + 3)^{-1}$, es decir, sumar las bases sin aplicar antes los exponentes.

@ejercicio
id: nv-potencias-e07
nivel: 2
diag: si
@q
Calcula: $\dfrac{2^6 \cdot 4^2}{8^2}$.
@opts
A) $8$
B) $32$
C) $64$
D) $4$
E) $16$
@ans E
@idea
Propiedades con la misma base: $4 = 2^2$ y $8 = 2^3$, así que todo se escribe con base 2 y se suman y restan exponentes.
@trad
$4^2 = (2^2)^2 = 2^4$ y $8^2 = (2^3)^2 = 2^6$.

La expresión es $\dfrac{2^6 \cdot 2^4}{2^6} = \dfrac{2^{10}}{2^6} = 2^{10-6} = 2^4 = 16$.

**Respuesta: 16 (E).**
@fast
Observa que $2^6$ y $8^2 = 64$ son iguales ($2^6 = 64$). Se cancelan y queda solo $4^2 = 16$.

@ejercicio
id: nv-potencias-e08
nivel: 2
@q
Un cultivo de laboratorio tiene $6 \times 10^{5}$ bacterias. Si cada una produce $5 \times 10^{-3}$ gramos de una sustancia, ¿cuántos gramos se producen en total? Exprésalo en notación científica.
@opts
A) $3 \times 10^{2}$
B) $3 \times 10^{3}$
C) $3 \times 10^{8}$
D) $3 \times 10^{4}$
E) $3 \times 10^{-2}$
@ans B
@idea
Notación científica con multiplicación: se multiplican los números y se suman los exponentes de 10. Si el producto pasa de 10, se reajusta.
@trad
Total $= (6 \times 10^{5})(5 \times 10^{-3})$.

Multiplica los números: $6 \cdot 5 = 30$. Suma los exponentes: $5 + (-3) = 2$. Resulta $30 \times 10^{2}$.

Reajusta a notación científica: $30 = 3 \times 10$, entonces $30 \times 10^{2} = 3 \times 10^{3}$.

**Respuesta: $3 \times 10^{3}$ gramos (B).** La alternativa A se queda sin reajustar el 30.
@fast
Calcula con números normales: $600\,000 \cdot 0{,}005 = 3000$, que es $3 \times 10^{3}$.
