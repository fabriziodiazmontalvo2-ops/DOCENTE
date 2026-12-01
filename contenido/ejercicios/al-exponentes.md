@ejercicio
id: al-exponentes-r01
tema: al-exponentes
nivel: 3
@q
Simplifica la expresión
$$E = \frac{2^{n+4} + 2^{n+2} - 2^{n+1}}{2^{n-1} + 2^{n}}$$
@opts
A) 6
B) 9
C) 12
D) 18
E) 36
@ans C
@idea
Tarjeta «Leyes de los exponentes»: el enunciado trae potencias de la misma base con exponentes $n+4,\ n+2,\ n+1,\ n-1$ y $n$; se extrae el factor común $2^{n}$ (o $2^{n-1}$) y la variable $n$ desaparece.
@pista
Escribe todo en función de $2^{n-1}$: $2^{n+4} = 2^{n-1}\cdot 2^{5}$.
@trad
Saca factor común en el numerador: $2^{n+4} + 2^{n+2} - 2^{n+1} = 2^{n}\,(2^4 + 2^2 - 2) = 2^{n}\cdot 18$.

Saca factor común en el denominador: $2^{n-1} + 2^{n} = 2^{n-1}(1 + 2) = 3\cdot 2^{n-1}$.

Divide: $E = \dfrac{18\cdot 2^{n}}{3\cdot 2^{n-1}} = 6\cdot 2^{n-(n-1)} = 6\cdot 2 = 12$.

**Respuesta: 12 (C).**
@fast
La expresión no depende de $n$, así que da a $n$ un valor cómodo: $n = 1$.

Numerador: $2^5 + 2^3 - 2^2 = 32 + 8 - 4 = 36$. Denominador: $2^0 + 2^1 = 3$.

$E = 36 / 3 = 12$. **Respuesta: 12 (C).**

@ejercicio
id: al-exponentes-r02
tema: al-exponentes
nivel: 5
@q
Si $x^{x} = 2$, calcula el valor de
$$E = x^{\,x^{\,x+1}}$$
@opts
A) 4
B) 2
C) 8
D) 16
E) 6
@ans A
@idea
Tarjeta «Exponentes sucesivos»: el exponente de $x$ es otra potencia, $x^{x+1}$; se resuelve de arriba hacia abajo, y la clave es que $x^{x+1} = x^{x}\cdot x$ para volver a usar el dato $x^{x} = 2$.
@pista
Primero simplifica el exponente $x^{x+1}$ con la ley $a^{m+n} = a^{m}\cdot a^{n}$.
@trad
Calcula el exponente: $x^{x+1} = x^{x}\cdot x^{1} = 2x$.

Entonces $E = x^{\,2x}$.

Aplica $a^{mn} = (a^{m})^{n}$ con el exponente reordenado: $x^{2x} = (x^{x})^{2}$.

Sustituye el dato: $(x^{x})^{2} = 2^{2} = 4$.

**Respuesta: 4 (A).**
@fast
No hace falta hallar $x$. Cada vez que aparezca $x^{x}$, cámbialo por 2:

$x^{x+1} = 2x \;\Rightarrow\; x^{2x} = (x^{x})^{2} = 4$. **Respuesta: 4 (A).**

@ejercicio
id: al-exponentes-r03
tema: al-exponentes
nivel: 6
@q
Halla el valor positivo de $x$ que verifica
$$\left(\sqrt{5 + 2\sqrt{6}}\right)^{x} + \left(\sqrt{5 - 2\sqrt{6}}\right)^{x} = 98$$
@opts
A) 2
B) 3
C) 6
D) 4
E) 8
@ans D
@idea
Tarjeta «Radicales sucesivos y radicales dobles»: $\sqrt{5 \pm 2\sqrt{6}}$ es un radical doble con $3 + 2 = 5$ y $3\cdot 2 = 6$, así que vale $\sqrt{3} \pm \sqrt{2}$; sus dos valores son inversos entre sí, y eso se combina con la tarjeta «Ecuaciones exponenciales».
@pista
Comprueba que $(\sqrt{3}+\sqrt{2})(\sqrt{3}-\sqrt{2}) = 1$: los dos radicales son inversos.
@trad
Radical doble: $\sqrt{5 + 2\sqrt{6}} = \sqrt{3} + \sqrt{2}$ y $\sqrt{5 - 2\sqrt{6}} = \sqrt{3} - \sqrt{2}$.

Sea $a = \sqrt{3} + \sqrt{2}$. Como $a(\sqrt{3} - \sqrt{2}) = 3 - 2 = 1$, se cumple $\sqrt{3} - \sqrt{2} = a^{-1}$.

La ecuación queda $a^{x} + a^{-x} = 98$. Observa que $a^{2} = 5 + 2\sqrt{6}$ y $a^{-2} = 5 - 2\sqrt{6}$, luego $a^{2} + a^{-2} = 10$.

Ahora $a^{4} + a^{-4} = (a^{2} + a^{-2})^{2} - 2 = 100 - 2 = 98$.

Como $a > 1$, la expresión $a^{x} + a^{-x}$ crece al aumentar $x > 0$, así que $x = 4$ es la única solución positiva.

**Respuesta: 4 (D).**
@fast
Llama $t = a^{x}$; la ecuación es $t + \dfrac{1}{t} = 98$. Fíjate en la cadena $a^{2} + a^{-2} = 10 \to 10^{2} - 2 = 98 = a^{4} + a^{-4}$: cada duplicación del exponente aplica $S \to S^{2} - 2$. Con $x = 2$ da 10 y con $x = 4$ da 98. **Respuesta: 4 (D).**

@ejercicio
id: al-exponentes-r04
tema: al-exponentes
nivel: 6
@q
Sean
$$A = \sqrt{30 + \sqrt{30 + \sqrt{30 + \cdots}}} \qquad \text{y} \qquad B = \sqrt[3]{A\sqrt[3]{A\sqrt[3]{A\cdots}}}$$
Calcula $B^{A}$.
@opts
A) 36
B) 216
C) 6
D) 1296
E) 72
@ans B
@idea
Tarjeta «Radicales sucesivos y radicales dobles»: ambos son radicales infinitos que se repiten, así que cada uno se iguala a sí mismo dentro del radical. $A$ (suma) se resuelve como ecuación cuadrática; $B$ (producto) usa que $B$ aparece de nuevo bajo la raíz cúbica. Después se aplican las «Leyes de los exponentes» al calcular $B^{A}$.
@pista
Para $B$ escribe $B = \sqrt[3]{A\cdot B}$ y eleva al cubo.
@trad
Para $A$: $A = \sqrt{30 + A}$, luego $A^{2} = 30 + A$, es decir $A^{2} - A - 30 = 0$, o $(A - 6)(A + 5) = 0$. Como $A > 0$, $A = 6$.

Para $B$: lo que está bajo la primera raíz cúbica es $A\cdot B$, es decir $B = \sqrt[3]{AB}$. Elevando al cubo: $B^{3} = AB$, y como $B \ne 0$, $B^{2} = A = 6$.

Calcula $B^{A} = B^{6} = (B^{2})^{3} = 6^{3} = 216$.

**Respuesta: 216 (B).**
@fast
$A = 6$ porque $6^{2} = 30 + 6$. Para el radical de producto, siempre $B^{2} = A$. Entonces $B^{6} = (B^{2})^{3} = 6^{3} = 216$. No hace falta hallar $B = \sqrt{6}$. **Respuesta: 216 (B).**
