@ejercicio
id: al-productos-p01
tema: al-productos
nivel: 4
pred: 2027-I
@q
Al racionalizar el denominador de:

$$M = \frac{30}{(\sqrt2+\sqrt5+\sqrt7)^{3} - 2\sqrt2 - 5\sqrt5 - 7\sqrt7}$$

se obtiene $M = \dfrac{(\sqrt5-\sqrt2)(\sqrt7-\sqrt5)(\sqrt7-\sqrt2)}{k}$. Determina el valor de «$k$».
@opts
A) 1
B) 90
C) 3
D) 9
E) 30
@ans C
@idea
Lo que se resta son los cubos de cada radical: $(\sqrt2)^3 = 2\sqrt2$, $(\sqrt5)^3 = 5\sqrt5$ y $(\sqrt7)^3 = 7\sqrt7$. Se usa el **cubo de un trinomio** en la forma $(a+b+c)^3 - a^3 - b^3 - c^3 = 3(a+b)(b+c)(c+a)$, y luego cada factor se racionaliza con su **conjugado** (diferencia de cuadrados).
@pista
Con $a = \sqrt2$, $b = \sqrt5$ y $c = \sqrt7$, el denominador es $(a+b+c)^3 - a^3 - b^3 - c^3$.
@trad
Sean $a = \sqrt2$, $b = \sqrt5$, $c = \sqrt7$. Por la identidad del cubo de un trinomio, el denominador es

$$(a+b+c)^{3} - a^{3} - b^{3} - c^{3} = 3(\sqrt2+\sqrt5)(\sqrt5+\sqrt7)(\sqrt7+\sqrt2)$$

El factor racionalizante es el producto de los conjugados: $(\sqrt5-\sqrt2)(\sqrt7-\sqrt5)(\sqrt7-\sqrt2)$. Cada par da una diferencia de cuadrados:

$$(\sqrt5+\sqrt2)(\sqrt5-\sqrt2) = 3,\qquad (\sqrt7+\sqrt5)(\sqrt7-\sqrt5) = 2,\qquad (\sqrt7+\sqrt2)(\sqrt7-\sqrt2) = 5$$

El nuevo denominador es $3\cdot 3\cdot 2\cdot 5 = 90$. Entonces

$$M = \frac{30\,(\sqrt5-\sqrt2)(\sqrt7-\sqrt5)(\sqrt7-\sqrt2)}{90} = \frac{(\sqrt5-\sqrt2)(\sqrt7-\sqrt5)(\sqrt7-\sqrt2)}{3}$$

Así $k = 3$.

**Respuesta: 3 (C).**
@fast
El denominador racionalizado es $3$ (de la identidad) por los productos de conjugados $(5-2)(7-5)(7-2) = 3\cdot 2\cdot 5$: en total 90. Como el numerador es 30, $k = \dfrac{90}{30} = 3$. No olvides el 3 de la identidad ni simplificar con el 30.

@ejercicio
id: al-productos-p02
tema: al-productos
nivel: 3
pred: 2027-I
@q
Las dimensiones $a$, $b$ y $c$ (en decímetros) de una caja de cartón en la que se empacan alcachofas en Concepción cumplen la igualdad:

$$a^{2} + b^{2} + c^{2} + 50 = 6a + 8b + 10c$$

Calcula el área total de la caja, en dm².
@opts
A) 94
B) 47
C) 60
D) 50
E) 120
@ans A
@idea
Una igualdad con $a^2 + b^2 + c^2$ a un lado y términos lineales al otro se resuelve **completando cuadrados**: si $50 = 9 + 16 + 25$, todo se agrupa en $(a-3)^2 + (b-4)^2 + (c-5)^2 = 0$. Una suma de cuadrados de números reales vale cero solo si cada cuadrado es cero.
@pista
Pasa todo al primer miembro y reparte el 50 como $9 + 16 + 25$.
@trad
Pasa todo al primer miembro y reparte $50 = 9 + 16 + 25$:

$$(a^{2} - 6a + 9) + (b^{2} - 8b + 16) + (c^{2} - 10c + 25) = 0$$

Cada paréntesis es un trinomio cuadrado perfecto:

$$(a-3)^{2} + (b-4)^{2} + (c-5)^{2} = 0$$

Una suma de cuadrados es cero solo si cada uno es cero: $a = 3$, $b = 4$ y $c = 5$.

El área total de una caja (paralelepípedo) es $2(ab + bc + ca)$:

$$2(3\cdot 4 + 4\cdot 5 + 5\cdot 3) = 2(12 + 20 + 15) = 94$$

**Respuesta: 94 dm² (A).**
@fast
Los coeficientes $6, 8, 10$ son el doble de $3, 4, 5$, y $3^2 + 4^2 + 5^2 = 50$: las dimensiones son 3, 4 y 5. Área total: $2(12 + 20 + 15) = 94$.

@ejercicio
id: al-productos-p03
tema: al-productos
nivel: 4
pred: 2027-I
@q
Dada la ecuación $x^{2} - \sqrt{5}\,x + 1 = 0$, con $x \neq 0$, determina el valor de la expresión:

$$E = x^{8} + \frac{1}{x^{8}}$$
@opts
A) 49
B) 7
C) 18
D) 45
E) 47
@ans E
@idea
Al dividir la ecuación entre $x$ aparece la suma de un número y su **inverso**: $x + \frac1x = \sqrt5$. Luego se eleva al cuadrado una y otra vez, usando $\left(t + \frac1t\right)^2 = t^2 + \frac{1}{t^2} + 2$, para llegar de $x$ a $x^2$, a $x^4$ y a $x^8$.
@pista
Divide $x^{2} - \sqrt5\,x + 1 = 0$ entre $x$.
@trad
Divide la ecuación entre $x$:

$$x - \sqrt5 + \frac{1}{x} = 0 \;\Rightarrow\; x + \frac{1}{x} = \sqrt5$$

Eleva al cuadrado (el doble producto vale 2):

$$x^{2} + \frac{1}{x^{2}} = (\sqrt5)^{2} - 2 = 3$$

Eleva otra vez al cuadrado:

$$x^{4} + \frac{1}{x^{4}} = 3^{2} - 2 = 7$$

Y una vez más:

$$x^{8} + \frac{1}{x^{8}} = 7^{2} - 2 = 47$$

**Respuesta: 47 (E).**
@fast
Cadena de cuadrados: cada paso es «al cuadrado, menos 2». $\sqrt5 \to 5 - 2 = 3 \to 9 - 2 = 7 \to 49 - 2 = 47$.

@ejercicio
id: al-productos-p04
tema: al-productos
nivel: 5
pred: 2027-I
@q
Sabiendo que:

$$x = \sqrt[3]{10 + 6\sqrt3} + \sqrt[3]{10 - 6\sqrt3}$$

determina el valor de $x$.
@opts
A) $1 + \sqrt3$
B) $2$
C) $\sqrt[3]{20}$
D) $4$
E) $2\sqrt3$
@ans B
@idea
Es una suma de dos raíces cúbicas cuyos radicandos son **conjugados**: su suma ($20$) y su producto ($100 - 108 = -8$) son números simples. Se eleva $x$ al cubo con el **cubo de una suma**, $(p+q)^3 = p^3 + q^3 + 3pq(p+q)$, y se resuelve la ecuación cúbica que resulta.
@pista
Si $p = \sqrt[3]{10 + 6\sqrt3}$ y $q = \sqrt[3]{10 - 6\sqrt3}$, calcula $p^3 + q^3$ y $pq$. Cuidado: $pq$ es negativo.
@trad
Sean $p = \sqrt[3]{10 + 6\sqrt3}$ y $q = \sqrt[3]{10 - 6\sqrt3}$, de modo que $x = p + q$. Entonces

$$p^{3} + q^{3} = (10 + 6\sqrt3) + (10 - 6\sqrt3) = 20,\qquad pq = \sqrt[3]{100 - 108} = \sqrt[3]{-8} = -2$$

Por el cubo de una suma:

$$x^{3} = p^{3} + q^{3} + 3pq(p+q) = 20 - 6x \;\Rightarrow\; x^{3} + 6x - 20 = 0$$

Prueba $x = 2$: $8 + 12 - 20 = 0$. Por Ruffini:

$$x^{3} + 6x - 20 = (x - 2)(x^{2} + 2x + 10)$$

El factor $x^{2} + 2x + 10$ no tiene raíces reales (su discriminante es $4 - 40 < 0$), y $x$ es real. Por lo tanto $x = 2$.

**Respuesta: 2 (B).**
@fast
Busca cada raíz cúbica como $(1 \pm \sqrt3)^3$: $(1 + \sqrt3)^3 = 1 + 3\sqrt3 + 9 + 3\sqrt3 = 10 + 6\sqrt3$. Entonces $p = 1 + \sqrt3$, $q = 1 - \sqrt3$ y $x = p + q = 2$.
