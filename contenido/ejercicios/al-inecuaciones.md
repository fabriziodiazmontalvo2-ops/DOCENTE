@ejercicio
id: al-inecuaciones-r01
tema: al-inecuaciones
nivel: 3
@q
Sean $A = \{x \in \mathbb{R} : |x - 2| < 5\}$ y $B = \{x \in \mathbb{R} : 3x - 4 \ge 2\}$. ¿Cuántos números enteros tiene $A \cap B$?
@opts
A) 4
B) 5
C) 6
D) 7
E) 3
@ans B
@idea
Tarjetas «Valor absoluto» e «Inecuaciones lineales»: $|x - 2| < 5$ se abre como $-5 < x - 2 < 5$ (el signo $<$ con valor absoluto delata una desigualdad doble), y $3x - 4 \ge 2$ se despeja como una lineal. La respuesta es la intersección de ambos intervalos sobre la recta numérica, que se cuenta con cuidado en los extremos abiertos y cerrados.
@pista
Escribe $A$ y $B$ como intervalos y haz la intersección sobre la recta numérica.
@trad
$A$: $-5 < x - 2 < 5$, sumando 2: $-3 < x < 7$, es decir $A = \langle -3;\ 7\rangle$.

$B$: $3x \ge 6$, luego $x \ge 2$, es decir $B = [2;\ +\infty\rangle$.

Intersección: $A \cap B = [2;\ 7\rangle$ (el 2 se incluye porque $B$ lo incluye; el 7 no, porque $A$ no lo incluye).

@fig {"t":"numline","min":-4,"max":9,"marks":[{"x":2,"open":false},{"x":7,"open":true}],"ints":[{"a":2,"b":7}]}

Los enteros de $[2;\ 7\rangle$ son $2,\ 3,\ 4,\ 5,\ 6$: son 5.

**Respuesta: 5 (B).**
@fast
Extremos del resultado: el mayor de los inferiores ($2$, cerrado) y el menor de los superiores ($7$, abierto). Enteros de 2 a 6: $6 - 2 + 1 = 5$. El distractor 6 incluye el 7 por error. **Respuesta: 5 (B).**

@ejercicio
id: al-inecuaciones-r02
tema: al-inecuaciones
nivel: 5
@q
¿Cuántos números enteros del intervalo $[-4;\ 6]$ verifican la inecuación
$$\frac{(x - 2)^{2}(x + 1)}{x - 4} \ge 0\ ?$$
@opts
A) 6
B) 8
C) 5
D) 9
E) 7
@ans E
@idea
Tarjeta «Inecuaciones racionales»: los puntos críticos son $-1$, $2$ y $4$. El factor $(x - 2)^{2}$ es de multiplicidad par: no cambia el signo, pero anula la expresión en $x = 2$, y como la desigualdad es $\ge$ ese punto sí cuenta. El $4$ anula el denominador y nunca se incluye.
@pista
Para $x \ne 2$ el factor $(x - 2)^{2}$ es positivo y se puede quitar; después revisa aparte qué pasa con $x = 2$.
@trad
Para $x \ne 2$ se cumple $(x - 2)^{2} > 0$, así que la desigualdad equivale a $\dfrac{x + 1}{x - 4} \ge 0$. Puntos críticos $-1$ (cerrado, numerador) y $4$ (abierto, denominador). Signos: $+$ para $x < -1$, $-$ entre $-1$ y $4$, $+$ para $x > 4$.

Solución sin considerar $x = 2$: $\langle -\infty;\ -1] \cup \langle 4;\ +\infty\rangle$.

Aparte: $x = 2$ anula el numerador, la fracción vale $0$ y $0 \ge 0$ es cierto. Se agrega el punto aislado $2$.

@fig {"t":"numline","min":-5,"max":7,"marks":[{"x":-1,"open":false},{"x":2,"open":false},{"x":4,"open":true}],"ints":[{"a":"-inf","b":-1},{"a":4,"b":"inf"}]}

Conjunto solución: $\langle -\infty;\ -1] \cup \{2\} \cup \langle 4;\ +\infty\rangle$.

Enteros en $[-4;\ 6]$: $-4,\ -3,\ -2,\ -1$ (4 números), el $2$ (1 número), y $5,\ 6$ (2 números). Total: $4 + 1 + 2 = 7$.

**Respuesta: 7 (E).**
@fast
Cuenta por separado: la parte de la izquierda ($-4$ a $-1$) da 4; la derecha ($5$ y $6$, porque el $4$ no entra) da 2; y el punto aislado $x = 2$ da 1. El distractor 6 olvida el $2$ y el 8 incluye el $4$. **Respuesta: 7 (E).**

@ejercicio
id: al-inecuaciones-r03
tema: al-inecuaciones
nivel: 6
@q
La figura muestra la gráfica de $y = |x^{2} - 6x + 5|$ (curva) y la recta $y = 3$ (punteada). ¿Cuánto suman todos los números enteros $x$ que verifican
$$|x^{2} - 6x + 5| < 3\ ?$$
@fig {"t":"geo","pts":{"O":[0,0]},"axes":{"x":[-1,7],"y":[-1,6],"grid":true,"step":1},"fn":[{"f":"abs(x*x-6*x+5)","dom":[0,6]},{"f":"3","dom":[-1,7],"dash":true}],"w":340,"cap":"y = |x² − 6x + 5| y la recta y = 3"}
@opts
A) 5
B) 9
C) 6
D) 10
E) 15
@ans C
@idea
Tarjetas «Valor absoluto» e «Inecuaciones cuadráticas y puntos críticos»: $|E| < 3$ equivale a $-3 < E < 3$, que son dos inecuaciones cuadráticas que deben cumplirse a la vez. Hay que hallar los puntos críticos de cada una (no todos son enteros) e intersectar los resultados.
@pista
Separa $-3 < x^{2} - 6x + 5 < 3$ en dos desigualdades y resuelve cada una con sus puntos críticos.
@trad
Desigualdad doble: $-3 < x^{2} - 6x + 5$ y $x^{2} - 6x + 5 < 3$.

Primera: $x^{2} - 6x + 8 > 0$, o sea $(x - 2)(x - 4) > 0$. Solución: $x < 2$ o $x > 4$.

Segunda: $x^{2} - 6x + 2 < 0$. Los puntos críticos son $x = 3 \pm \sqrt{7}$, aproximadamente $0{,}35$ y $5{,}65$ (porque $\sqrt{7} \approx 2{,}65$). Solución: $3 - \sqrt{7} < x < 3 + \sqrt{7}$.

Intersección: $\langle 3 - \sqrt{7};\ 2\rangle \cup \langle 4;\ 3 + \sqrt{7}\rangle$, es decir, aproximadamente $\langle 0{,}35;\ 2\rangle \cup \langle 4;\ 5{,}65\rangle$.

@fig {"t":"numline","min":-1,"max":7,"marks":[{"x":0.35,"open":true},{"x":2,"open":true},{"x":4,"open":true},{"x":5.65,"open":true}],"ints":[{"a":0.35,"b":2},{"a":4,"b":5.65}]}

Enteros: en $\langle 0{,}35;\ 2\rangle$ está solo el $1$; en $\langle 4;\ 5{,}65\rangle$ están el $5$ (el $4$ queda fuera, y el $6$ también). Suma: $1 + 5 = 6$.

**Respuesta: 6 (C).**
@fast
Con la gráfica: la curva queda por debajo de la recta $y = 3$ solo en dos tramos pequeños, uno alrededor de $x = 1$ y otro alrededor de $x = 5$. Se comprueban los enteros: $x = 1$ da $|1 - 6 + 5| = 0 < 3$ (sí); $x = 2$ da $|4 - 12 + 5| = 3$ (no, no es menor); $x = 3$ da $4$ (no); $x = 4$ da $3$ (no); $x = 5$ da $0$ (sí); $x = 0$ y $x = 6$ dan $5$ (no). Suma $1 + 5 = 6$. **Respuesta: 6 (C).**

@ejercicio
id: al-inecuaciones-r04
tema: al-inecuaciones
nivel: 6
@q
¿Cuántos números enteros $k$ hacen que la inecuación
$$(k - 1)x^{2} + 2(k - 1)x + 3 > 0$$
se cumpla para todo número real $x$?
@opts
A) 2
B) 4
C) 5
D) 3
E) 6
@ans D
@idea
Tarjeta «Inecuaciones cuadráticas y puntos críticos»: una cuadrática positiva para todo $x$ (sin puntos críticos reales) necesita coeficiente principal positivo y discriminante negativo. El detalle poco habitual es que, si $k = 1$, la expresión deja de ser cuadrática y hay que revisarla aparte.
@pista
Separa el caso $k = 1$ (el coeficiente de $x^{2}$ se anula) del caso $k \ne 1$.
@trad
Caso $k = 1$: la expresión es $0\cdot x^{2} + 0\cdot x + 3 = 3 > 0$, que se cumple para todo $x$. Entonces $k = 1$ sirve.

Caso $k \ne 1$: se necesita $k - 1 > 0$ y discriminante $\Delta < 0$.

$\Delta = [2(k - 1)]^{2} - 4(k - 1)(3) = 4(k - 1)\big[(k - 1) - 3\big] = 4(k - 1)(k - 4) < 0$, luego $1 < k < 4$.

Con $k - 1 > 0$ (es decir $k > 1$) la condición es $1 < k < 4$: los enteros son $2$ y $3$.

Si $k = 4$, $\Delta = 0$ y $3x^{2} + 6x + 3 = 3(x + 1)^{2}$ vale $0$ en $x = -1$, y $0 > 0$ es falso: no sirve.

Valores válidos: $k = 1,\ 2,\ 3$. Son 3.

**Respuesta: 3 (D).**
@fast
Resultado general: $1 \le k < 4$ (el $1$ por el caso degenerado, el $4$ excluido porque el discriminante cero toca el eje $x$). Enteros: $1, 2, 3$. Los distractores: 2 (olvida $k = 1$), 4 (incluye $k = 4$). **Respuesta: 3 (D).**
