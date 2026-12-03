@ejercicio
id: al-binomio-p01
tema: al-binomio
nivel: 4
pred: 2027-I
@q
Determina el coeficiente del término que admite a $x^{13}$ como parte literal en la expansión de:

$$B(x) = \left(x^{4} - \frac{1}{x^{3}}\right)^{12}$$
@opts
A) 792
B) $-495$
C) $-792$
D) 495
E) $-924$
@ans C
@idea
Se usa el **término general del binomio**, $T_{k+1} = \binom{n}{k}A^{\,n-k}B^{\,k}$, con $A = x^{4}$ y $B = -x^{-3}$. Se iguala el exponente de $x$ a 13 para hallar $k$. Como el segundo término es **negativo**, el coeficiente lleva el signo $(-1)^{k}$.
@pista
El exponente de $x$ en $T_{k+1}$ es $4(12 - k) - 3k$.
@trad
Término general:

$$T_{k+1} = \binom{12}{k}\left(x^{4}\right)^{12-k}\left(-x^{-3}\right)^{k} = \binom{12}{k}(-1)^{k}\,x^{48 - 7k}$$

Exponente igual a 13:

$$48 - 7k = 13 \;\Rightarrow\; 7k = 35 \;\Rightarrow\; k = 5$$

El coeficiente es

$$\binom{12}{5}(-1)^{5} = -\frac{12\cdot 11\cdot 10\cdot 9\cdot 8}{5\cdot 4\cdot 3\cdot 2\cdot 1} = -792$$

**Respuesta: $-792$ (C).**
@fast
Cada vez que $k$ sube en 1, el exponente baja en $4 + 3 = 7$: parte de 48 y llega a 13 tras $35 \div 7 = 5$ pasos. Con $k = 5$ (impar) el signo es negativo: $-\binom{12}{5} = -792$.

@ejercicio
id: al-binomio-p02
tema: al-binomio
nivel: 4
pred: 2027-I
@q
Si se cumple:

$$\frac{(x+2)! - (x+1)!}{x!} = 81$$

determina el valor de $\dfrac{(x+1)!}{(x-1)!}$.
@opts
A) 72
B) 56
C) 90
D) 81
E) 9
@ans A
@idea
Para simplificar factoriales se **expresa el mayor en función del menor**: $(x+2)! = (x+2)(x+1)!$ y $(x+1)! = (x+1)\,x!$. Así se saca factor común y la ecuación se vuelve un cuadrado perfecto.
@pista
Saca factor común $(x+1)!$ en el numerador.
@trad
Factor común $(x+1)!$ en el numerador:

$$(x+2)! - (x+1)! = (x+1)!\,\big[(x+2) - 1\big] = (x+1)!\,(x+1)$$

Como $(x+1)! = (x+1)\,x!$, al dividir entre $x!$:

$$\frac{(x+1)\,x!\,(x+1)}{x!} = (x+1)^{2} = 81 \;\Rightarrow\; x + 1 = 9 \;\Rightarrow\; x = 8$$

(se descarta $x + 1 = -9$, porque el factorial exige $x$ natural).

Calcula lo pedido:

$$\frac{(x+1)!}{(x-1)!} = \frac{9!}{7!} = 9\cdot 8 = 72$$

**Respuesta: 72 (A).**
@fast
El cociente $\dfrac{(x+2)! - (x+1)!}{x!}$ siempre se reduce a $(x+1)^{2}$. Luego $x + 1 = 9$ y $\dfrac{(x+1)!}{(x-1)!} = (x+1)\,x = 9\cdot 8 = 72$.

@ejercicio
id: al-binomio-p03
tema: al-binomio
nivel: 4
pred: 2027-I
@q
Si:

$$S = 1\cdot 1! + 2\cdot 2! + 3\cdot 3! + \cdots + 20\cdot 20!$$

determina el valor de $\dfrac{S + 1}{19!}$.
@opts
A) 20
B) 21
C) 441
D) 400
E) 420
@ans E
@idea
Cada término $k\cdot k!$ se escribe como **diferencia de dos factoriales consecutivos**: $k\cdot k! = (k+1)\,k! - k! = (k+1)! - k!$. Así la suma es **telescópica**: se cancelan los términos intermedios.
@pista
$(k+1)! = (k+1)\cdot k!$, así que $k\cdot k! = (k+1)! - k!$.
@trad
Escribe cada término como una resta:

$$k\cdot k! = (k+1)\,k! - k! = (k+1)! - k!$$

La suma queda:

$$S = (2! - 1!) + (3! - 2!) + (4! - 3!) + \cdots + (21! - 20!)$$

Se cancelan todos los intermedios y queda $S = 21! - 1! = 21! - 1$. Entonces $S + 1 = 21!$ y

$$\frac{S + 1}{19!} = \frac{21!}{19!} = 21\cdot 20 = 420$$

**Respuesta: 420 (E).**
@fast
Prueba con pocos términos: $1\cdot 1! = 1 = 2! - 1$; $1\cdot1! + 2\cdot2! = 5 = 3! - 1$. Siempre $S + 1 = (n+1)!$. Con $n = 20$: $\dfrac{21!}{19!} = 420$.

@ejercicio
id: al-binomio-p04
tema: al-binomio
nivel: 5
pred: 2027-I
@q
Dada la expresión:

$$P(x;y) = \left(3a^{2}x^{4} + a\,y^{3}\right)^{7}$$

se sabe que los coeficientes del primer y del último término de su desarrollo son iguales. Halla el coeficiente del término de lugar 6.
@opts
A) $35\times 3^{-7}$
B) $21\times 3^{-7}$
C) $21\times 3^{-9}$
D) $7\times 3^{-7}$
E) $21$
@ans B
@idea
En $(A + B)^{n}$ el primer término es $A^{n}$ y el último es $B^{n}$, así que sus coeficientes son $(3a^{2})^{7}$ y $a^{7}$; igualarlos fija $a$. Luego se usa el **término general** $T_{k+1} = \binom{n}{k}A^{\,n-k}B^{\,k}$; el término de lugar 6 corresponde a $k = 5$.
@pista
Como el exponente 7 es impar, de $(3a^{2})^{7} = a^{7}$ se deduce directamente $3a^{2} = a$.
@trad
Iguala los coeficientes extremos:

$$(3a^{2})^{7} = a^{7} \;\Rightarrow\; 3a^{2} = a \;\Rightarrow\; a(3a - 1) = 0 \;\Rightarrow\; a = \frac13$$

(con exponente impar la raíz séptima es única, y $a \neq 0$ para que exista el binomio).

Término de lugar 6, con $k = 5$:

$$T_6 = \binom{7}{5}\left(3a^{2}x^{4}\right)^{2}\left(a\,y^{3}\right)^{5}$$

Su coeficiente es $\binom{7}{5}\cdot 9a^{4}\cdot a^{5} = 21\cdot 9\cdot a^{9}$. Con $a = 3^{-1}$:

$$21\cdot 3^{2}\cdot 3^{-9} = 21\times 3^{-7}$$

**Respuesta: $21\times 3^{-7}$ (B).**
@fast
Con $a = \frac13$ los dos términos del binomio tienen el mismo coeficiente: $3a^{2} = a = \frac13$. Entonces $P = 3^{-7}\left(x^{4} + y^{3}\right)^{7}$ y cada coeficiente es $\binom{7}{k}\cdot 3^{-7}$. Para el lugar 6: $\binom{7}{5} = 21$.

@ejercicio
id: al-binomio-p05
tema: al-binomio
nivel: 3
pred: 2027-I
@q
En el desarrollo de $(2x^{3} - y^{2})^{6}$, determina el coeficiente del tercer término contado a partir del extremo final.
@opts
A) 240
B) $-160$
C) 15
D) 60
E) $-60$
@ans D
@idea
El desarrollo de un binomio de exponente $n$ tiene $n + 1$ términos. Contar desde el final es contar al revés: con 7 términos, el tercero desde el final es $T_5$. Luego se aplica el **término general** sin olvidar el signo del segundo término.
@pista
Los términos son $T_1, T_2, \ldots, T_7$. El último es $T_7$, el penúltimo $T_6$...
@trad
Hay $6 + 1 = 7$ términos. Desde el final: $T_7$ (primero), $T_6$ (segundo) y $T_5$ (tercero).

Término general: $T_{k+1} = \binom{6}{k}(2x^{3})^{6-k}(-y^{2})^{k}$. Para $T_5$, $k = 4$:

$$T_5 = \binom{6}{4}(2x^{3})^{2}(-y^{2})^{4} = 15\cdot 4x^{6}\cdot y^{8} = 60\,x^{6}y^{8}$$

El coeficiente es 60 (positivo, porque $(-1)^{4} = 1$).

**Respuesta: 60 (D).**
@fast
El término $p$ contado desde el final es el $T_{n+2-p}$: aquí $T_{6+2-3} = T_5$, con $k = 4$. Coeficiente: $\binom64\cdot 2^{2}\cdot(-1)^{4} = 60$. Si cuentas desde el inicio obtienes el distractor 240.

@ejercicio
id: al-binomio-p06
tema: al-binomio
nivel: 4
pred: 2027-I
@q
Al desarrollar el binomio:

$$\left(\sqrt{x} + \frac{3}{\sqrt[3]{x}}\right)^{5}$$

determina el término independiente de $x$.
@opts
A) 90
B) 10
C) 270
D) 405
E) 30
@ans C
@idea
El **término independiente** es el que no tiene $x$: su exponente de $x$ es 0. Se escriben las raíces como potencias fraccionarias, $\sqrt{x} = x^{1/2}$ y $\dfrac{1}{\sqrt[3]{x}} = x^{-1/3}$, y se usa el término general. El 3 del segundo término también se eleva a la potencia $k$.
@pista
El exponente de $x$ en $T_{k+1}$ es $\dfrac{5-k}{2} - \dfrac{k}{3}$.
@trad
Término general:

$$T_{k+1} = \binom{5}{k}\left(x^{1/2}\right)^{5-k}\left(3x^{-1/3}\right)^{k} = \binom{5}{k}\,3^{k}\,x^{\frac{5-k}{2} - \frac{k}{3}}$$

Exponente cero (multiplica por 6):

$$\frac{5-k}{2} - \frac{k}{3} = 0 \;\Rightarrow\; 3(5 - k) - 2k = 0 \;\Rightarrow\; 15 = 5k \;\Rightarrow\; k = 3$$

El término independiente es $T_4$:

$$T_4 = \binom{5}{3}\cdot 3^{3} = 10\cdot 27 = 270$$

**Respuesta: 270 (C).**
@fast
El exponente $\dfrac{15 - 5k}{6}$ se anula con $k = 3$. Luego $\binom{5}{3}3^{3} = 270$. Quien olvida el $3^{k}$ marca 10.
