@ejercicio
id: al-polinomios-p01
tema: al-polinomios
nivel: 4
pred: 2027-I
@q
Dado: $P(2x-1) = 8x^{3} - 4x^{2} + 6x - 1$

Determina el valor de verdad de las siguientes proposiciones:

I. La suma de coeficientes de $P(x)$ es 9.

II. El término independiente de $P(x)$ es $-1$.

III. El coeficiente principal de $P(x)$ es 8.
@opts
A) VFV
B) VVF
C) VFF
D) FFV
E) FVF
@ans C
@idea
En $P(x)$, la **suma de coeficientes** es $P(1)$ y el **término independiente** es $P(0)$. Como el dato viene en función de $2x - 1$, se busca el valor de $x$ que hace $2x - 1 = 1$ y el que hace $2x - 1 = 0$. El **coeficiente principal** exige más cuidado: el término $8x^3$ no pasa igual a $P(x)$, porque $8x^3 = (2x)^3$.
@pista
$2x - 1 = 1$ cuando $x = 1$; $2x - 1 = 0$ cuando $x = \dfrac12$.
@trad
**I.** Suma de coeficientes $= P(1)$. Haz $2x - 1 = 1$, o sea $x = 1$:

$$P(1) = 8 - 4 + 6 - 1 = 9 \quad\text{(V)}$$

**II.** Término independiente $= P(0)$. Haz $2x - 1 = 0$, o sea $x = \dfrac12$:

$$P(0) = 8\cdot\frac18 - 4\cdot\frac14 + 6\cdot\frac12 - 1 = 1 - 1 + 3 - 1 = 2 \neq -1 \quad\text{(F)}$$

**III.** Llama $y = 2x - 1$, de donde $x = \dfrac{y+1}{2}$. Reemplaza en el dato:

$$P(y) = 8\left(\frac{y+1}{2}\right)^{3} - 4\left(\frac{y+1}{2}\right)^{2} + 6\cdot\frac{y+1}{2} - 1 = (y+1)^{3} - (y+1)^{2} + 3(y+1) - 1$$

Desarrolla: $P(y) = y^{3} + 2y^{2} + 4y + 2$. El coeficiente principal es 1, no 8 **(F)**. (Comprueba: $P(1) = 1 + 2 + 4 + 2 = 9$ y $P(0) = 2$.)

Secuencia: V, F, F.

**Respuesta: VFF (C).**
@fast
El $-1$ y el $8$ son el término independiente y el coeficiente principal de $P(2x-1)$, no de $P(x)$: es la trampa. Para el principal basta mirar el término de mayor grado: $8x^3 = (2x)^3 \approx y^3$, así que el coeficiente principal de $P$ es 1.

@ejercicio
id: al-polinomios-p02
tema: al-polinomios
nivel: 4
pred: 2027-I
@q
Dado el polinomio:

$$P(x-1) = (2x-1)^{n} + (x-2)^{n} + x + 3\ ;\ n \in \mathbb{N}$$

donde la suma de coeficientes de $P(x)$ más su término independiente es 92. Determina el valor de «$n$».
@opts
A) 3
B) 5
C) 2
D) 6
E) 4
@ans E
@idea
En $P(y)$, con $y = x - 1$: la **suma de coeficientes** es $P(1)$ y el **término independiente** es $P(0)$. Se halla el valor de $x$ que hace $x - 1 = 1$ y el que hace $x - 1 = 0$. Al evaluar aparece $(-1)^n$, cuyo valor depende de que $n$ sea par o impar.
@pista
$x - 1 = 1$ cuando $x = 2$; $x - 1 = 0$ cuando $x = 1$.
@trad
**Suma de coeficientes** $= P(1)$: con $x = 2$,

$$P(1) = 3^{n} + 0^{n} + 2 + 3 = 3^{n} + 5$$

**Término independiente** $= P(0)$: con $x = 1$,

$$P(0) = 1^{n} + (-1)^{n} + 1 + 3 = 5 + (-1)^{n}$$

La condición dice que su suma es 92:

$$3^{n} + 5 + 5 + (-1)^{n} = 92 \;\Rightarrow\; 3^{n} + (-1)^{n} = 82$$

Si $n$ fuera impar: $3^{n} - 1 = 82$, $3^{n} = 83$, que no es potencia de 3. Entonces $n$ es par: $3^{n} + 1 = 82$, $3^{n} = 81 = 3^{4}$, y $n = 4$ (que sí es par).

**Respuesta: 4 (E).**
@fast
$P(1) + P(0)$ se obtiene con $x = 2$ y $x = 1$: $3^n + (-1)^n + 10 = 92$. La potencia de 3 cercana a 82 es $81 = 3^4$, y con $n = 4$ (par) el $(-1)^4 = 1$ completa el 82.

@ejercicio
id: al-polinomios-p03
tema: al-polinomios
nivel: 3
pred: 2027-I
@q
Al operar la expresión:

$$M(x;y) = 3a\,x^{2a-1}y^{b+4} + 2b\,x^{b+2}y^{a+5}$$

se obtiene un solo término. Halla el coeficiente de dicho término.
@opts
A) 22
B) 16
C) 9
D) 12
E) 20
@ans A
@idea
Dos términos se reducen a uno solo únicamente si son **semejantes**: misma parte literal, es decir, el mismo exponente de $x$ **y** el mismo exponente de $y$. Eso da dos ecuaciones para $a$ y $b$; luego se suman los coeficientes.
@pista
Iguala el exponente de $x$ de ambos términos, y aparte el exponente de $y$.
@trad
Exponentes de $x$ iguales:

$$2a - 1 = b + 2 \;\Rightarrow\; 2a - b = 3$$

Exponentes de $y$ iguales:

$$b + 4 = a + 5 \;\Rightarrow\; b - a = 1$$

Suma las dos ecuaciones: $(2a - b) + (b - a) = 3 + 1$, de donde $a = 4$. Luego $b = a + 1 = 5$.

Los términos son $12\,x^{7}y^{9}$ y $10\,x^{7}y^{9}$. Al sumarlos:

$$M(x;y) = (12 + 10)\,x^{7}y^{9} = 22\,x^{7}y^{9}$$

**Respuesta: 22 (A).**
@fast
De $b + 4 = a + 5$ sale $b = a + 1$; en $2a - 1 = b + 2$: $2a - 1 = a + 3$, $a = 4$ y $b = 5$. Coeficiente: $3(4) + 2(5) = 22$.

@ejercicio
id: al-polinomios-p04
tema: al-polinomios
nivel: 5
pred: 2027-I
@q
En el monomio:

$$M(x;y) = 5\sqrt{x^{m}\,y\sqrt[3]{x^{2}y^{n}\sqrt[4]{x^{4}y^{8}}}}$$

el grado relativo respecto de $x$ es 5 y el grado absoluto es 7. Determina el valor de «$m\cdot n$».
@opts
A) 56
B) 72
C) 45
D) 63
E) 49
@ans D
@idea
Para hallar los grados se escribe el monomio como $k\,x^{p}y^{q}$, **reduciendo los radicales de adentro hacia afuera**: cada raíz divide entre su índice los exponentes de todo lo que encierra. Después, $\text{GR}(x) = p$ y $\text{GA} = p + q$.
@pista
Empieza por la raíz más interna: $\sqrt[4]{x^{4}y^{8}} = x\,y^{2}$.
@trad
Raíz cuarta: $\sqrt[4]{x^{4}y^{8}} = x\,y^{2}$.

Raíz cúbica: junta las potencias de dentro y divide entre 3:

$$\sqrt[3]{x^{2}y^{n}\cdot x\,y^{2}} = \sqrt[3]{x^{3}y^{n+2}} = x\,y^{\frac{n+2}{3}}$$

Raíz cuadrada:

$$\sqrt{x^{m}\,y\cdot x\,y^{\frac{n+2}{3}}} = \sqrt{x^{m+1}\,y^{\frac{n+5}{3}}} = x^{\frac{m+1}{2}}\,y^{\frac{n+5}{6}}$$

Grado relativo a $x$:

$$\frac{m+1}{2} = 5 \;\Rightarrow\; m = 9$$

Grado absoluto: $5 + \dfrac{n+5}{6} = 7$, así que $\dfrac{n+5}{6} = 2$ y $n = 7$.

$$m\cdot n = 9\cdot 7 = 63$$

**Respuesta: 63 (D).**
@fast
El exponente de $y$ es $\dfrac{1}{2}\left(1 + \dfrac{n+2}{3}\right)$ y debe valer $7 - 5 = 2$: entonces $1 + \dfrac{n+2}{3} = 4$, $n = 7$. Para $x$: $\dfrac{m+1}{2} = 5$, $m = 9$. Producto: 63.

@ejercicio
id: al-polinomios-p05
tema: al-polinomios
nivel: 4
pred: 2027-I
@q
En una feria dominical de Huancayo, el número de quesos que vende Rosa en una mañana está dado por la expresión:

$$E = P(x+2) - 2P(x) + P(x-2)$$

donde $P(x) = 3x^{2} - 5x + 7$. ¿Cuántos quesos vende Rosa?
@opts
A) 8
B) 24
C) 12
D) 38
E) 31
@ans B
@idea
Es un problema de **valor numérico** con argumentos desplazados: se reemplaza $x$ por $x + 2$ y por $x - 2$ en $P$, se desarrollan los cuadrados y se reducen términos semejantes. Como la respuesta es un número de quesos, todos los términos con $x$ deben cancelarse.
@pista
Trabaja por partes: la parte $3x^{2}$, la parte $-5x$ y la parte $7$ de cada evaluación.
@trad
Escribe las tres evaluaciones:

$$P(x+2) = 3(x+2)^{2} - 5(x+2) + 7,\qquad P(x-2) = 3(x-2)^{2} - 5(x-2) + 7,\qquad 2P(x) = 6x^{2} - 10x + 14$$

Parte cuadrática: $3\left[(x+2)^{2} + (x-2)^{2}\right] - 6x^{2} = 3\left(2x^{2} + 8\right) - 6x^{2} = 24$.

Parte lineal: $-5(x+2) - 5(x-2) + 10x = -10x + 10x = 0$.

Constantes: $7 + 7 - 14 = 0$.

Suma: $E = 24 + 0 + 0 = 24$. Rosa vende 24 quesos.

**Respuesta: 24 (B).**
@fast
En $P(x+h) - 2P(x) + P(x-h)$ con $P(x) = ax^{2} + bx + c$, los términos en $b$ y en $c$ siempre se cancelan y queda $2ah^{2}$. Aquí: $2\cdot 3\cdot 2^{2} = 24$.
