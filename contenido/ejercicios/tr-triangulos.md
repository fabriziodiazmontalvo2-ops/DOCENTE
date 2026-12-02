@ejercicio
id: tr-triangulos-r01
tema: tr-triangulos
nivel: 3
@q
Los lados de un triángulo miden $10$, $17$ y $21$. Calcula el seno del ángulo opuesto al lado de longitud $17$.
@opts
A) $\dfrac{3}{5}$
B) $\dfrac{4}{5}$
C) $\dfrac{3}{4}$
D) $\dfrac{12}{13}$
E) $\dfrac{5}{13}$
@ans B
@idea
Tarjeta «Ley de cosenos»: cuando se conocen los tres lados, $\cos$ del ángulo opuesto a $c$ es $\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}$. El enunciado pide el seno, así que después se pasa de coseno a seno con $\operatorname{sen}^2 + \cos^2 = 1$.
@pista
Toma $c = 17$, $a = 10$, $b = 21$ y halla $\cos C$.
@trad
$\cos C = \dfrac{10^2 + 21^2 - 17^2}{2\cdot 10\cdot 21} = \dfrac{100 + 441 - 289}{420} = \dfrac{252}{420} = \dfrac{3}{5}$.

Como $\cos C = \dfrac{3}{5}$, el triángulo de referencia es $3$-$4$-$5$ y $\operatorname{sen}C = \dfrac{4}{5}$ (el ángulo es agudo, su seno es positivo).

**Respuesta: $\dfrac{4}{5}$ (B).**
@fast
El resultado $\cos C = \dfrac{3}{5}$ dice enseguida que $\operatorname{sen}C = \dfrac{4}{5}$ (triángulo $3$-$4$-$5$). La alternativa A es el coseno, que es justo la trampa. **Respuesta: $\dfrac{4}{5}$ (B).**

@ejercicio
id: tr-triangulos-r02
tema: tr-triangulos
nivel: 5
@q
Un poste vertical está plantado en una ladera que sube con una inclinación de $30^\circ$ respecto de la horizontal. Una persona está en un punto $A$ de la ladera, $20$ m más abajo que el pie $B$ del poste (medidos sobre la ladera), y ve la parte superior $T$ del poste con un ángulo de elevación de $45^\circ$. ¿Cuánto mide el poste?

@fig {"t":"geo","pts":{"A":[0,0],"B":[17.32,10],"T":[17.32,17.32],"_H":[17.32,0]},"seg":[["A","B","bold"],["B","T"],["A","T","dash"],["A","_H","dash"]],"ang":[{"v":"A","a":"_H","b":"B","t":"30°"},{"v":"A","a":"B","b":"T","t":"15°"}],"len":[["A","B","20"]],"w":300}
@opts
A) $10$ m
B) $5\sqrt{3}$ m
C) $10(\sqrt{3} - 1)$ m
D) $10(\sqrt{3} + 1)$ m
E) $20(\sqrt{3} - 1)$ m
@ans C
@idea
Tarjetas «Ley de senos» y «Distancias inaccesibles»: el poste, la ladera y la visual forman un triángulo $ABT$ del que se conocen un lado ($AB = 20$) y, con las inclinaciones, los tres ángulos. Con un lado y su ángulo opuesto conocidos se aplica la ley de senos.
@pista
Halla los ángulos de $\triangle ABT$: en $A$ vale $45^\circ - 30^\circ$; en $B$, el poste vertical forma $120^\circ$ con la ladera hacia abajo.
@trad
En $A$: la visual está a $45^\circ$ y la ladera a $30^\circ$ de la horizontal, luego $\angle A = 15^\circ$.

En $B$: la ladera baja hacia $A$ y el poste sube vertical. La ladera forma $30^\circ$ con la horizontal, de modo que $\angle ABT = 90^\circ + 30^\circ = 120^\circ$.

En $T$: $180^\circ - 15^\circ - 120^\circ = 45^\circ$.

Ley de senos: $\dfrac{BT}{\operatorname{sen}15^\circ} = \dfrac{AB}{\operatorname{sen}45^\circ}$, entonces
$$BT = \dfrac{20\operatorname{sen}15^\circ}{\operatorname{sen}45^\circ} = \dfrac{20\cdot\frac{\sqrt6 - \sqrt2}{4}}{\frac{\sqrt2}{2}} = 10(\sqrt{3} - 1)$$

**Respuesta: $10(\sqrt{3} - 1)$ m (C).**
@fast
Pon $A$ en el origen: $B = (20\cos30^\circ,\ 20\operatorname{sen}30^\circ) = (10\sqrt3,\ 10)$. La visual a $45^\circ$ pasa por $T = (t,\ t)$ y, como el poste es vertical, $t = 10\sqrt3$. El poste mide $t - 10 = 10(\sqrt3 - 1)$ m. **Respuesta: $10(\sqrt{3} - 1)$ m (C).**

@ejercicio
id: tr-triangulos-r03
tema: tr-triangulos
nivel: 6
@q
En un triángulo $ABC$, el lado $BC$ mide $7$, el ángulo $A$ mide $60^\circ$ y el producto $AB\cdot AC$ es $40$. ¿Cuánto mide el perímetro del triángulo?
@opts
A) $20$
B) $19$
C) $21$
D) $18$
E) $24$
@ans A
@idea
Tarjeta «Ley de cosenos»: $a^2 = b^2 + c^2 - 2bc\cos A$. El dato $A = 60^\circ$ hace que $2\cos A = 1$, y el producto $bc = 40$ permite armar $(b + c)^2 = b^2 + c^2 + 2bc$, que es lo que necesita el perímetro. No hace falta hallar $b$ y $c$ por separado.
@pista
Con $a = 7$: $49 = b^2 + c^2 - bc$. Luego completa $(b + c)^2$.
@trad
$49 = b^2 + c^2 - 2bc\cos 60^\circ = b^2 + c^2 - bc = b^2 + c^2 - 40$, de modo que $b^2 + c^2 = 89$.

$(b + c)^2 = b^2 + c^2 + 2bc = 89 + 80 = 169 \Rightarrow b + c = 13$.

Perímetro: $a + b + c = 7 + 13 = 20$.

**Respuesta: $20$ (A).**
@fast
Dos números de suma $13$ y producto $40$ son $5$ y $8$, y el triángulo $5$-$7$-$8$ sí tiene $60^\circ$ opuesto al lado $7$ ($7^2 = 5^2 + 8^2 - 5\cdot 8$). Perímetro $5 + 7 + 8 = 20$. **Respuesta: $20$ (A).**

@ejercicio
id: tr-triangulos-r04
tema: tr-triangulos
nivel: 6
@q
Un triángulo tiene lados de $13$, $14$ y $15$. Calcula la razón $\dfrac{R}{r}$ entre el radio $R$ de su circunferencia circunscrita y el radio $r$ de su circunferencia inscrita.
@opts
A) $\dfrac{65}{8}$
B) $\dfrac{97}{32}$
C) $\dfrac{13}{8}$
D) $\dfrac{65}{32}$
E) $\dfrac{5}{2}$
@ans D
@idea
Tarjetas «Ley de cosenos», «Ley de senos» y «Área del triángulo con el seno»: con los tres lados se halla un ángulo (cosenos), con él el área ($\dfrac12 ab\operatorname{sen}C$) y el circunradio ($2R = \dfrac{c}{\operatorname{sen}C}$). El inradio sale de que el área es $r\cdot p$, con $p$ el semiperímetro.
@pista
Halla $\cos B$ con el lado $14$ (opuesto a $B$); de ahí $\operatorname{sen}B$, el área $S$ y $R$.
@trad
Ley de cosenos para el ángulo $B$ opuesto al lado $14$: $\cos B = \dfrac{13^2 + 15^2 - 14^2}{2\cdot 13\cdot 15} = \dfrac{198}{390} = \dfrac{33}{65}$, y entonces $\operatorname{sen}B = \sqrt{1 - \dfrac{1089}{4225}} = \dfrac{56}{65}$.

Área: $S = \dfrac{1}{2}\cdot 13\cdot 15\cdot\dfrac{56}{65} = 84$.

Ley de senos: $2R = \dfrac{14}{56/65} = \dfrac{65}{4}$, luego $R = \dfrac{65}{8}$.

Inradio: $S = r\,p$ con $p = \dfrac{13 + 14 + 15}{2} = 21$, así que $r = \dfrac{84}{21} = 4$.

$$\dfrac{R}{r} = \dfrac{65/8}{4} = \dfrac{65}{32}$$

El distractor A es solo $R$.

**Respuesta: $\dfrac{65}{32}$ (D).**
@fast
Para $13$-$14$-$15$ se recuerda $S = 84$ (altura $12$ sobre el lado $14$). Entonces $R = \dfrac{abc}{4S} = \dfrac{13\cdot 14\cdot 15}{336} = \dfrac{65}{8}$ y $r = \dfrac{S}{p} = 4$. $\dfrac{R}{r} = \dfrac{65}{32}$. **Respuesta: $\dfrac{65}{32}$ (D).**
