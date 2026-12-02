@ejercicio
id: al-productos-r01
tema: al-productos
nivel: 3
@q
Si $a + b + c = 9$ y $a^{2} + b^{2} + c^{2} = 29$, calcula
$$E = (a + b)(b + c) + (b + c)(c + a) + (c + a)(a + b)$$
@opts
A) 87
B) 97
C) 117
D) 107
E) 126
@ans D
@idea
Tarjeta «Trinomio al cuadrado»: $(a + b + c)^{2} = a^{2} + b^{2} + c^{2} + 2(ab + bc + ca)$. El dato de la suma y de la suma de cuadrados delata que primero hay que obtener $ab + bc + ca$.
@pista
Desarrolla $E$: cada producto $(a + b)(b + c)$ contiene un cuadrado y tres productos cruzados.
@trad
Del trinomio al cuadrado: $81 = 29 + 2(ab + bc + ca)$, luego $ab + bc + ca = 26$.

Desarrolla cada producto, por ejemplo $(a + b)(b + c) = b^{2} + ab + bc + ca$. Sumando los tres productos, cada cuadrado aparece una vez y cada producto cruzado aparece tres veces:
$$E = (a^{2} + b^{2} + c^{2}) + 3(ab + bc + ca) = 29 + 3\cdot 26 = 107$$

**Respuesta: 107 (D).**
@fast
Los datos se cumplen con $a, b, c = 2, 3, 4$ (suman 9 y sus cuadrados suman 29). Entonces $E = 5\cdot 7 + 7\cdot 6 + 6\cdot 5 = 35 + 42 + 30 = 107$. **Respuesta: 107 (D).**

@ejercicio
id: al-productos-r02
tema: al-productos
nivel: 5
@q
Si
$$x = \sqrt[3]{9 + \sqrt{80}} + \sqrt[3]{9 - \sqrt{80}}$$
calcula $x^{3} - 3x$.
@opts
A) 9
B) 18
C) 27
D) 3
E) 6
@ans B
@idea
Tarjeta «Binomio al cubo, suma y diferencia de cubos»: $(u + v)^{3} = u^{3} + v^{3} + 3uv(u + v)$. Los dos radicales cúbicos son $u$ y $v$ con $u^{3} + v^{3}$ y $uv$ fáciles de calcular, y $x = u + v$.
@pista
Calcula $uv = \sqrt[3]{(9 + \sqrt{80})(9 - \sqrt{80})}$ usando diferencia de cuadrados.
@trad
Sean $u = \sqrt[3]{9 + \sqrt{80}}$ y $v = \sqrt[3]{9 - \sqrt{80}}$, de modo que $x = u + v$.

Suma de cubos: $u^{3} + v^{3} = (9 + \sqrt{80}) + (9 - \sqrt{80}) = 18$.

Producto: $uv = \sqrt[3]{81 - 80} = \sqrt[3]{1} = 1$.

Binomio al cubo: $x^{3} = u^{3} + v^{3} + 3uv(u + v) = 18 + 3\cdot 1\cdot x$.

Entonces $x^{3} = 18 + 3x$, es decir $x^{3} - 3x = 18$.

**Respuesta: 18 (B).**
@fast
Siempre que $x = u + v$ con $uv$ conocido: $x^{3} - 3uv\,x = u^{3} + v^{3}$. Aquí $uv = 1$ y $u^{3} + v^{3} = 18$, así que $x^{3} - 3x = 18$ sin hallar $x$ (de hecho $x = 3$, y en efecto $27 - 9 = 18$). **Respuesta: 18 (B).**

@ejercicio
id: al-productos-r03
tema: al-productos
nivel: 6
@q
Los números reales $a$, $b$ y $c$ cumplen
$$a + b + c = 3,\qquad a^{2} + b^{2} + c^{2} = 5,\qquad a^{3} + b^{3} + c^{3} = 9$$
Calcula $a^{4} + b^{4} + c^{4}$.
@opts
A) 13
B) 14
C) 15
D) 19
E) 17
@ans E
@idea
Tarjetas «Trinomio al cuadrado» e «Identidades condicionales»: de la suma y la suma de cuadrados sale $ab + bc + ca$; la identidad $a^{3} + b^{3} + c^{3} - 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} - ab - bc - ca)$ entrega $abc$; con ello se llega a la cuarta potencia elevando al cuadrado la suma de cuadrados.
@pista
Halla $ab + bc + ca$, luego $abc$, y finalmente usa $(a^{2} + b^{2} + c^{2})^{2}$.
@trad
Trinomio al cuadrado: $9 = 5 + 2(ab + bc + ca)$, luego $ab + bc + ca = 2$.

Identidad de los cubos: $9 - 3abc = 3\,(5 - 2) = 9$, luego $abc = 0$.

Eleva al cuadrado la suma de cuadrados: $(a^{2} + b^{2} + c^{2})^{2} = (a^{4} + b^{4} + c^{4}) + 2(a^{2}b^{2} + b^{2}c^{2} + c^{2}a^{2})$.

Además $a^{2}b^{2} + b^{2}c^{2} + c^{2}a^{2} = (ab + bc + ca)^{2} - 2abc(a + b + c) = 4 - 0 = 4$.

Entonces $25 = (a^{4} + b^{4} + c^{4}) + 8$, y $a^{4} + b^{4} + c^{4} = 17$.

**Respuesta: 17 (E).**
@fast
Con $ab + bc + ca = 2$ y $abc = 0$, los números son las raíces de $t^{3} - 3t^{2} + 2t = 0$, es decir $0,\ 1,\ 2$. Comprueba: suma $3$, cuadrados $0 + 1 + 4 = 5$, cubos $0 + 1 + 8 = 9$. La cuarta potencia: $0 + 1 + 16 = 17$. **Respuesta: 17 (E).**

@ejercicio
id: al-productos-r04
tema: al-productos
nivel: 6
@q
Calcula, sin usar calculadora,
$$E = \sqrt{2022 \cdot 2024 \cdot 2026 \cdot 2028 + 16}$$
@opts
A) 4 096 576
B) 4 100 616
C) 4 100 620
D) 4 100 624
E) 4 100 625
@ans C
@idea
Tarjeta «Binomio al cuadrado, diferencia de cuadrados y Legendre»: los cuatro factores están a $\pm 1$ y $\pm 3$ de $2025$, así que se agrupan por parejas simétricas (diferencia de cuadrados) y lo que queda bajo la raíz es un cuadrado perfecto. El $+16$ es el dato que delata el trinomio cuadrado perfecto.
@pista
Sea $t = 2025$. Escribe cada factor como $t \pm 1$ o $t \pm 3$.
@trad
Con $t = 2025$: $2022 = t - 3$, $2024 = t - 1$, $2026 = t + 1$, $2028 = t + 3$.

Agrupa los extremos y los centrales: $(t - 3)(t + 3) = t^{2} - 9$ y $(t - 1)(t + 1) = t^{2} - 1$.

Sea $m = t^{2}$. Entonces $(m - 9)(m - 1) + 16 = m^{2} - 10m + 9 + 16 = m^{2} - 10m + 25 = (m - 5)^{2}$.

Por tanto $E = m - 5 = 2025^{2} - 5$.

$2025^{2} = 4\,100\,625$ (porque $2025 = 45^{2}$, o bien $2025^{2} = (2000 + 25)^{2} = 4\,000\,000 + 100\,000 + 625$). Así $E = 4\,100\,625 - 5 = 4\,100\,620$.

**Respuesta: 4 100 620 (C).**
@fast
Centra en $2025$: el producto es $(t^{2} - 9)(t^{2} - 1)$ y al sumar 16 queda $(t^{2} - 5)^{2}$. Solo falta $2025^{2} - 5 = 4\,100\,620$. El distractor $2025^{2} = 4\,100\,625$ es lo que da quien olvida restar 5. **Respuesta: 4 100 620 (C).**
