@ejercicio
id: al-funciones-r01
tema: al-funciones
nivel: 3
@q
La gráfica de una función cuadrática $f$ tiene vértice $V(1;\ -4)$ y pasa por el punto $A(3;\ 0)$, como muestra la figura. Calcula $f(5)$.
@fig {"t":"geo","pts":{"V":[1,-4],"A":[3,0]},"axes":{"x":[-2,5],"y":[-5,3],"grid":true,"step":1},"fn":[{"f":"x*x-2*x-3","dom":[-1.3,3.3]}],"dots":["V","A"],"lab":{"V":"V(1; −4)","A":"A(3; 0)"},"cap":"Parábola con vértice V y que pasa por A"}
@opts
A) 8
B) 15
C) 12
D) 5
E) 9
@ans C
@idea
Tarjeta «Función cuadrática: vértice, máximo y mínimo»: si se conoce el vértice $(h;\ k)$, la función se escribe $f(x) = a(x - h)^{2} + k$, y un punto más permite hallar $a$. El dato del vértice en la figura es lo que delata esta forma.
@pista
Escribe $f(x) = a(x - 1)^{2} - 4$ y usa el punto $A(3;\ 0)$ para hallar $a$.
@trad
Con vértice $(1;\ -4)$: $f(x) = a(x - 1)^{2} - 4$.

El punto $A(3;\ 0)$ está en la gráfica: $0 = a(3 - 1)^{2} - 4 = 4a - 4$, luego $a = 1$.

Entonces $f(x) = (x - 1)^{2} - 4$ y $f(5) = 4^{2} - 4 = 12$.

**Respuesta: 12 (C).**
@fast
La parábola es simétrica respecto de $x = 1$: como pasa por $A(3;\ 0)$, también pasa por $(-1;\ 0)$ y es $f(x) = (x + 1)(x - 3)$ (con $a = 1$). Luego $f(5) = 6\cdot 2 = 12$. **Respuesta: 12 (C).**

@ejercicio
id: al-funciones-r02
tema: al-funciones
nivel: 5
@q
Sea $f(x) = \sqrt{x^{2} - x - 6} + \sqrt{10 + 3x - x^{2}}$. ¿Cuánto suman los números enteros que pertenecen al dominio de $f$?
@opts
A) 12
B) 10
C) 8
D) 4
E) 7
@ans B
@idea
Tarjeta «Dominio y rango»: cada raíz cuadrada exige que lo de adentro sea mayor o igual que cero, y las dos condiciones deben cumplirse a la vez, así que el dominio es la intersección de dos soluciones de inecuaciones cuadráticas. Ojo con los extremos cerrados que coinciden en un solo punto.
@pista
Resuelve por separado $x^{2} - x - 6 \ge 0$ y $10 + 3x - x^{2} \ge 0$, y haz la intersección en la recta numérica.
@trad
Primera raíz: $x^{2} - x - 6 \ge 0$, o sea $(x - 3)(x + 2) \ge 0$. Solución: $x \le -2$ o $x \ge 3$.

Segunda raíz: $10 + 3x - x^{2} \ge 0$, o sea $x^{2} - 3x - 10 \le 0$, $(x - 5)(x + 2) \le 0$. Solución: $-2 \le x \le 5$.

@fig {"t":"numline","min":-5,"max":7,"marks":[{"x":-2,"open":false},{"x":3,"open":false},{"x":5,"open":false}],"ints":[{"a":3,"b":5}]}

Intersección: $x \le -2$ con $-2 \le x$ da solo el punto $x = -2$; y $x \ge 3$ con $x \le 5$ da $[3;\ 5]$. Dominio: $\{-2\} \cup [3;\ 5]$.

Enteros del dominio: $-2,\ 3,\ 4,\ 5$. Suma: $-2 + 3 + 4 + 5 = 10$.

**Respuesta: 10 (B).**
@fast
Comprueba el punto aislado: con $x = -2$ las dos raíces valen $\sqrt{4 + 2 - 6} = 0$ y $\sqrt{10 - 6 - 4} = 0$, así que $-2$ pertenece al dominio. Quien lo olvida obtiene $3 + 4 + 5 = 12$ (distractor A). **Respuesta: 10 (B).**

@ejercicio
id: al-funciones-r03
tema: al-funciones
nivel: 6
@q
La parábola $y = x^{2} - 6x + 5$ y la recta $y = x - 1$ se cortan en los puntos $A$ y $B$. Sea $V$ el vértice de la parábola. Calcula el área del triángulo $VAB$, en $u^{2}$.
@fig {"t":"geo","pts":{"V":[3,-4],"A":[1,0],"B":[6,5]},"axes":{"x":[-1,8],"y":[-5,7],"grid":true,"step":1},"fn":[{"f":"x*x-6*x+5","dom":[-0.3,6.3]},{"f":"x-1","dom":[-0.5,7.5]}],"seg":[["V","A"],["V","B"]],"fill":[["V","A","B"]],"dots":["V","A","B"],"cap":"Parábola, recta y triángulo VAB"}
@opts
A) 10
B) 12
C) 20
D) 15
E) 30
@ans D
@idea
Tarjetas «Intersección de gráficas y área limitada» y «Función cuadrática: vértice, máximo y mínimo»: los puntos de corte se obtienen igualando las dos expresiones; el vértice sale de $x_V = -\dfrac{b}{2a}$. Con tres vértices conocidos se calcula el área del triángulo.
@pista
Iguala $x^{2} - 6x + 5 = x - 1$ para hallar $A$ y $B$; luego calcula $V$.
@trad
Intersección: $x^{2} - 6x + 5 = x - 1 \Rightarrow x^{2} - 7x + 6 = 0 \Rightarrow (x - 1)(x - 6) = 0$. Entonces $x = 1$ con $y = 0$, y $x = 6$ con $y = 5$: $A(1;\ 0)$ y $B(6;\ 5)$.

Vértice: $x_V = -\dfrac{-6}{2} = 3$ y $y_V = 9 - 18 + 5 = -4$: $V(3;\ -4)$.

Con las coordenadas de los tres vértices se aplica la fórmula del área:
$$S = \frac{1}{2}\left|x_A(y_V - y_B) + x_V(y_B - y_A) + x_B(y_A - y_V)\right| = \frac{1}{2}\left|1(-9) + 3(5) + 6(4)\right| = \frac{1}{2}\cdot 30 = 15$$

**Respuesta: 15 (D).**
@fast
La recta de $A$ a $B$ vale $y = x - 1$; el punto de la recta con $x = 3$ es $M(3;\ 2)$, justo encima de $V$. El segmento $VM$ mide $2 - (-4) = 6$ y es vertical; los puntos $A$ y $B$ están a $3 - 1 = 2$ y $6 - 3 = 3$ de esa vertical, es decir, a $5$ en total. Área $= \dfrac{1}{2}\cdot 6\cdot 5 = 15$. **Respuesta: 15 (D).**

@ejercicio
id: al-funciones-r04
tema: al-funciones
nivel: 6
@q
Una función lineal $f(x) = ax + b$ cumple $f(f(x)) = 4x + 9$ para todo $x$. Halla la suma de todos los valores posibles de $f(2)$.
@opts
A) -6
B) 7
C) -13
D) 6
E) 0
@ans A
@idea
Tarjeta «Función lineal y recta por dos puntos»: una función lineal queda determinada por $a$ (pendiente) y $b$ (ordenada en el origen). Al evaluar $f$ en $f(x)$ se compara coeficiente a coeficiente, y aparecen dos posibilidades para $a$, cada una con su $b$.
@pista
Calcula $f(f(x)) = a(ax + b) + b$ y compara con $4x + 9$.
@trad
$f(f(x)) = a(ax + b) + b = a^{2}x + (ab + b)$.

Comparando con $4x + 9$: $a^{2} = 4$ y $b(a + 1) = 9$.

Si $a = 2$: $3b = 9$, luego $b = 3$ y $f(x) = 2x + 3$, con $f(2) = 7$.

Si $a = -2$: $-b = 9$, luego $b = -9$ y $f(x) = -2x - 9$, con $f(2) = -13$.

Comprobación de $a = -2$: $f(f(x)) = -2(-2x - 9) - 9 = 4x + 18 - 9 = 4x + 9$. Correcto.

Suma de los valores posibles: $7 + (-13) = -6$.

**Respuesta: -6 (A).**
@fast
Hay dos funciones (pendientes $+2$ y $-2$), no una; el error típico es quedarse con $a = 2$ y marcar 7. Para cada una $f(2) = 2a + b$, y la suma es $(4 + 3) + (-4 - 9) = -6$. **Respuesta: -6 (A).**
