@ejercicio
id: al-division-p01
tema: al-division
nivel: 4
pred: 2027-I
@q
El resto de la división:

$$\frac{(x-2)^{5} + 2(x-1)^{4} + x}{x^{2} - 3x + 2}$$

es de la forma $(ax + b)$. Determina el valor de «$a\cdot b$».
@opts
A) 16
B) $-16$
C) 32
D) 0
E) 8
@ans B
@idea
El divisor es de segundo grado, así que el resto es de la forma $ax + b$. Como el divisor se factoriza, $x^{2} - 3x + 2 = (x-1)(x-2)$, se usa el **teorema del resto** en sus dos raíces: en $x = 1$ y en $x = 2$ el dividendo y el resto valen lo mismo.
@pista
Evalúa el dividendo en $x = 2$ y en $x = 1$: las potencias de $(x-2)$ y de $(x-1)$ se anulan.
@trad
Por la identidad de la división, $D(x) = (x-1)(x-2)\,q(x) + ax + b$. En las raíces del divisor el producto se anula y queda $D(x) = ax + b$.

Para $x = 2$: $D(2) = 0^{5} + 2\cdot 1^{4} + 2 = 4$, luego $2a + b = 4$.

Para $x = 1$: $D(1) = (-1)^{5} + 2\cdot 0^{4} + 1 = 0$, luego $a + b = 0$.

Resta las ecuaciones: $a = 4$, y entonces $b = -4$. El resto es $R(x) = 4x - 4$.

$$a\cdot b = 4\cdot(-4) = -16$$

**Respuesta: $-16$ (B).**
@fast
De $a + b = 0$ sale $b = -a$, y con $2a + b = 4$ queda $a = 4$. Producto: $4(-4) = -16$. Cuidado con $(-1)^5 = -1$: con ese signo cambiado saldría otro resto.

@ejercicio
id: al-division-p02
tema: al-division
nivel: 4
pred: 2027-I
@q
Al dividir:

$$P(x) = 2x^{4} + x^{3} + mx^{2} + nx + 4$$

entre $(x^{2} - x + 2)$ se obtiene como resto $R(x) = 3x - 2$. Determina el valor de «$m + n$».
@opts
A) 24
B) 8
C) 2
D) 13
E) 10
@ans E
@idea
Se divide con el **método de Horner** (o en forma clásica) dejando $m$ y $n$ como letras: el resto queda en función de $m$ y $n$ y se **iguala término a término** con $3x - 2$ (polinomios idénticos).
@pista
El cociente es de grado 2. Divide paso a paso: el primer término del cociente es $2x^{2}$.
@trad
Divide $2x^{4} + x^{3} + mx^{2} + nx + 4$ entre $x^{2} - x + 2$:

Primer término del cociente: $2x^{2}$. Resta $2x^{2}(x^{2} - x + 2) = 2x^{4} - 2x^{3} + 4x^{2}$ y queda $3x^{3} + (m-4)x^{2} + nx + 4$.

Segundo término: $3x$. Resta $3x(x^{2} - x + 2) = 3x^{3} - 3x^{2} + 6x$ y queda $(m-1)x^{2} + (n-6)x + 4$.

Tercer término: $(m-1)$. Resta $(m-1)(x^{2} - x + 2)$ y queda el resto:

$$R(x) = (m + n - 7)x + (6 - 2m)$$

Iguala con $3x - 2$:

$$6 - 2m = -2 \;\Rightarrow\; m = 4 \qquad\qquad m + n - 7 = 3 \;\Rightarrow\; m + n = 10$$

(Así $n = 6$ y el cociente es $2x^{2} + 3x + 3$.)

**Respuesta: 10 (E).**
@fast
La comparación del coeficiente de $x$ ya da $m + n - 7 = 3$, es decir $m + n = 10$, sin calcular $m$ y $n$ por separado.

@ejercicio
id: al-division-p03
tema: al-division
nivel: 5
pred: 2027-I
@q
Si el resto de la división:

$$\frac{x^{23} + 2x^{10} + 5x + 3}{x^{2} - x + 1}$$

tiene la forma $(ax + b)$, determina el valor de «$a^{2} + b^{2}$».
@opts
A) 20
B) 68
C) 32
D) 40
E) 52
@ans A
@idea
El divisor $x^{2} - x + 1$ es factor de $x^{3} + 1 = (x+1)(x^{2} - x + 1)$. Por el **teorema del resto**, cuando el divisor vale cero se cumple $x^{3} = -1$, y con eso se reducen las potencias grandes. A diferencia de $x^{2} + x + 1$ (donde $x^{3} = 1$), aquí **los signos se alternan**.
@pista
Si $x^{2} - x + 1 = 0$, entonces $x^{2} = x - 1$ y $x^{3} = -1$. Escribe $x^{23} = (x^{3})^{7}\cdot x^{2}$.
@trad
Del divisor igualado a cero: $x^{2} - x + 1 = 0$. Multiplica por $(x + 1)$:

$$x^{3} + 1 = 0 \;\Rightarrow\; x^{3} = -1$$

Reduce cada potencia (exponente impar de $x^3$ da signo negativo):

$$x^{23} = (x^{3})^{7}\cdot x^{2} = -x^{2},\qquad x^{10} = (x^{3})^{3}\cdot x = -x$$

El dividendo se reduce a

$$-x^{2} - 2x + 5x + 3 = -x^{2} + 3x + 3$$

Como $x^{2} = x - 1$:

$$R(x) = -(x - 1) + 3x + 3 = 2x + 4$$

Entonces $a = 2$, $b = 4$ y

$$a^{2} + b^{2} = 4 + 16 = 20$$

**Respuesta: 20 (A).**
@fast
Con divisor $x^{2} - x + 1$: $x^{3} \to -1$ y $x^{2} \to x - 1$. Como $23 = 3\cdot 7 + 2$ y $10 = 3\cdot 3 + 1$ (cocientes impares), $x^{23} \to -x^{2}$ y $x^{10} \to -x$. Queda $-(x-1) - 2x + 5x + 3 = 2x + 4$.

@ejercicio
id: al-division-p04
tema: al-division
nivel: 3
pred: 2027-I
@q
El desarrollo del cociente notable:

$$\frac{x^{a} - y^{b}}{x^{5} - y^{2}}$$

tiene 10 términos. Si $M$ es el producto de sus dos términos centrales, halla el grado absoluto de $M$.
@opts
A) 33
B) 30
C) 63
D) 70
E) 45
@ans C
@idea
En el cociente notable $\dfrac{x^{a} - y^{b}}{x^{5} - y^{2}}$ el número de términos es $n = \dfrac{a}{5} = \dfrac{b}{2}$ y el término de lugar $k$ es $T_k = (x^{5})^{n-k}(y^{2})^{k-1}$. Con un número **par** de términos hay **dos** términos centrales: los de lugar $\frac{n}{2}$ y $\frac{n}{2} + 1$.
@pista
Con 10 términos, los centrales son $T_5$ y $T_6$.
@trad
Como hay 10 términos, $\dfrac{a}{5} = \dfrac{b}{2} = 10$, es decir $a = 50$ y $b = 20$.

Los términos centrales son el quinto y el sexto:

$$T_5 = (x^{5})^{10-5}(y^{2})^{5-1} = x^{25}y^{8},\qquad T_6 = (x^{5})^{10-6}(y^{2})^{6-1} = x^{20}y^{10}$$

Su producto es

$$M = x^{25}y^{8}\cdot x^{20}y^{10} = x^{45}y^{18}$$

Grado absoluto: $45 + 18 = 63$.

**Respuesta: 63 (C).**
@fast
El grado absoluto de un producto es la suma de los grados: $\text{GA}(T_5) = 25 + 8 = 33$ y $\text{GA}(T_6) = 20 + 10 = 30$. Total: 63.

@ejercicio
id: al-division-p05
tema: al-division
nivel: 4
pred: 2027-I
@q
Si la división:

$$\frac{x^{4m} - x^{-3m}}{x^{4} - x^{-3}}$$

genera un cociente notable cuyo quinto término es independiente de «$x$», ¿cuántos términos del desarrollo tienen a $x$ con exponente negativo?
@opts
A) 4
B) 5
C) 2
D) 3
E) 8
@ans D
@idea
Es un **cociente notable** $\dfrac{A^{m} - B^{m}}{A - B}$ con $A = x^{4}$ y $B = x^{-3}$: tiene $m$ términos y el de lugar $k$ es $T_k = A^{m-k}B^{k-1}$. «Independiente de $x$» significa que el exponente de $x$ es 0; eso da $m$. Luego se revisa el signo del exponente de cada término.
@pista
Escribe $T_5 = (x^{4})^{m-5}(x^{-3})^{4}$ e iguala su exponente a cero.
@trad
El término de lugar $k$ es

$$T_k = (x^{4})^{m-k}(x^{-3})^{k-1} = x^{4m - 4k - 3k + 3} = x^{4m + 3 - 7k}$$

El quinto término es independiente de $x$:

$$4m + 3 - 35 = 0 \;\Rightarrow\; m = 8$$

Hay 8 términos y el exponente del término $k$ es $35 - 7k$:

$$k = 1, 2, \ldots, 8:\quad 28,\ 21,\ 14,\ 7,\ 0,\ -7,\ -14,\ -21$$

Tienen exponente negativo los términos 6, 7 y 8: son 3 términos.

**Respuesta: 3 (D).**
@fast
El exponente baja de 7 en 7 y vale 0 justo en el quinto término; después ya es negativo. Con $m = 8$ términos, los negativos son $8 - 5 = 3$.
