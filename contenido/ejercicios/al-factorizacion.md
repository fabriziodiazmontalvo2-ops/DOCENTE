@ejercicio
id: al-factorizacion-r01
tema: al-factorizacion
nivel: 3
@q
Halla la suma de los factores primos (distintos) de $P(x, y) = x^{3} - x^{2}y - xy^{2} + y^{3}$.
@opts
A) $3x - y$
B) $2x$
C) $x + y$
D) $2x - 2y$
E) $3x + y$
@ans B
@idea
Tarjeta «Factor común y agrupación»: el polinomio tiene cuatro términos y las parejas $x^{3} - x^{2}y$ y $-xy^{2} + y^{3}$ comparten un factor común, lo que delata la agrupación. Luego aparece una diferencia de cuadrados («Identidades»), y hay que contar cada factor primo una sola vez.
@pista
Agrupa $(x^{3} - x^{2}y) + (-xy^{2} + y^{3})$ y saca factor común en cada grupo.
@trad
Agrupa: $x^{2}(x - y) - y^{2}(x - y) = (x - y)(x^{2} - y^{2})$.

Diferencia de cuadrados: $x^{2} - y^{2} = (x - y)(x + y)$.

Entonces $P = (x - y)^{2}(x + y)$. Los factores primos distintos son $x - y$ y $x + y$.

Suma: $(x - y) + (x + y) = 2x$.

**Respuesta: $2x$ (B).**
@fast
Comprueba que $x = y$ y $x = -y$ anulan el polinomio, así que $x - y$ y $x + y$ son factores. El grado es 3 y el término $x^{3}$ obliga a que $x - y$ aparezca dos veces. Los primos distintos son solo dos y suman $2x$. El distractor $3x - y$ sale de contar $x - y$ dos veces. **Respuesta: $2x$ (B).**

@ejercicio
id: al-factorizacion-r02
tema: al-factorizacion
nivel: 5
@q
Halla la suma de los factores primos de
$$P(x) = (x^{2} + 3x)^{2} - 2(x^{2} + 3x) - 8$$
@opts
A) $4x + 6$
B) $4x + 4$
C) $4x + 8$
D) $2x^{2} + 6x - 2$
E) $4x + 2$
@ans A
@idea
Tarjeta «Aspa simple (trinomio $ax^2 + bx + c$)»: el dato que delata el método es que $x^{2} + 3x$ se repite, así que se cambia de variable y se aplica aspa simple dos veces.
@pista
Sea $u = x^{2} + 3x$ y factoriza el trinomio $u^{2} - 2u - 8$.
@trad
Con $u = x^{2} + 3x$: $u^{2} - 2u - 8 = (u - 4)(u + 2)$ (aspa simple: $-4 \cdot 2 = -8$ y $-4 + 2 = -2$).

Regresa a $x$: $P = (x^{2} + 3x - 4)(x^{2} + 3x + 2)$.

Aspa simple en cada trinomio: $x^{2} + 3x - 4 = (x + 4)(x - 1)$ y $x^{2} + 3x + 2 = (x + 1)(x + 2)$.

Los cuatro factores primos son $x + 4,\ x - 1,\ x + 1,\ x + 2$. Suma: $4x + (4 - 1 + 1 + 2) = 4x + 6$.

**Respuesta: $4x + 6$ (A).**
@fast
Verifica con un valor: $x = 2$ da $u = 10$ y $P = 100 - 20 - 8 = 72$; los factores $6\cdot 1\cdot 3\cdot 4 = 72$ coinciden y su suma es $14 = 4(2) + 6$. **Respuesta: $4x + 6$ (A).**

@ejercicio
id: al-factorizacion-r03
tema: al-factorizacion
nivel: 6
@q
Dados los polinomios
$$A = 6x^{2} + 5xy - 4y^{2} - x + 6y - 2$$
$$B = 2x^{2} + 3xy - 2y^{2} + 7x - y + 3$$
halla su MCD.
@opts
A) $3x + 4y - 2$
B) $x + 2y + 3$
C) $2x - y + 1$
D) $2x + y + 1$
E) $x - y + 1$
@ans C
@idea
Tarjetas «Aspa doble (polinomio de seis términos)» y «MCD, MCM y fracciones algebraicas»: ambos polinomios tienen seis términos con $x^{2}$, $xy$, $y^{2}$, $x$, $y$ y término independiente, así que se factoriza cada uno con aspa doble, y el MCD es el producto de los factores primos comunes.
@pista
Factoriza primero la parte cuadrática: $6x^{2} + 5xy - 4y^{2} = (2x - y)(3x + 4y)$ y $2x^{2} + 3xy - 2y^{2} = (2x - y)(x + 2y)$.
@trad
Para $A$: $6x^{2} + 5xy - 4y^{2} = (2x - y)(3x + 4y)$. Aspa doble con los términos lineales $-x + 6y$ y el independiente $-2$: se prueba $(2x - y + 1)(3x + 4y - 2)$.

Comprobación del desarrollo: $-4x + 3x = -x$; $2y + 4y = 6y$; $1\cdot(-2) = -2$. Coincide. $A = (2x - y + 1)(3x + 4y - 2)$.

Para $B$: $2x^{2} + 3xy - 2y^{2} = (2x - y)(x + 2y)$ y se prueba $(2x - y + 1)(x + 2y + 3)$: $6x + x = 7x$; $-3y + 2y = -y$; $1\cdot 3 = 3$. Coincide. $B = (2x - y + 1)(x + 2y + 3)$.

Los factores primos de $A$ son $2x - y + 1$ y $3x + 4y - 2$; los de $B$ son $2x - y + 1$ y $x + 2y + 3$. El único común es $2x - y + 1$.

$\text{MCD}(A, B) = 2x - y + 1$.

**Respuesta: $2x - y + 1$ (C).**
@fast
Un MCD es un factor de ambos polinomios, así que anula ambos cuando él vale 0. Prueba $2x - y + 1 = 0$, es decir $y = 2x + 1$: en $A$ da $6x^{2} + 5x(2x + 1) - 4(2x + 1)^{2} - x + 6(2x + 1) - 2 = 6x^{2} + 10x^{2} + 5x - 16x^{2} - 16x - 4 - x + 12x + 6 - 2 = 0$, y en $B$ también da 0. Las otras alternativas no anulan $A$ y $B$ a la vez. **Respuesta: $2x - y + 1$ (C).**

@ejercicio
id: al-factorizacion-r04
tema: al-factorizacion
nivel: 6
@q
Calcula el valor de
$$E = \frac{(1^{4} + 4)(5^{4} + 4)(9^{4} + 4)}{(3^{4} + 4)(7^{4} + 4)(11^{4} + 4)}$$
@opts
A) $\dfrac{1}{65}$
B) $\dfrac{1}{101}$
C) $\dfrac{1}{122}$
D) $\dfrac{1}{145}$
E) $\dfrac{1}{170}$
@ans D
@idea
Tarjeta «Identidades: lo que se reconoce de un vistazo»: $n^{4} + 4$ no es una identidad directa, pero sumando y restando $4n^{2}$ se convierte en diferencia de cuadrados: $n^{4} + 4n^{2} + 4 - 4n^{2} = (n^{2} + 2)^{2} - (2n)^{2}$. El patrón repetido $n^{4} + 4$ en cada factor delata que hay que factorizar todos y simplificar.
@pista
Factoriza $n^{4} + 4 = (n^{2} + 2n + 2)(n^{2} - 2n + 2)$ y observa que $n^{2} \pm 2n + 2 = (n \pm 1)^{2} + 1$.
@trad
$n^{4} + 4 = (n^{2} + 2)^{2} - (2n)^{2} = (n^{2} + 2n + 2)(n^{2} - 2n + 2) = \big[(n + 1)^{2} + 1\big]\big[(n - 1)^{2} + 1\big]$.

Sea $f(k) = k^{2} + 1$. Entonces $n^{4} + 4 = f(n - 1)\,f(n + 1)$.

Numerador: $f(0)f(2)\cdot f(4)f(6)\cdot f(8)f(10)$. Denominador: $f(2)f(4)\cdot f(6)f(8)\cdot f(10)f(12)$.

Todos se cancelan salvo $f(0)$ arriba y $f(12)$ abajo: $E = \dfrac{f(0)}{f(12)} = \dfrac{1}{145}$.

**Respuesta: $\dfrac{1}{145}$ (D).**
@fast
Cada factor $n^{4} + 4$ se parte en $f(n - 1)f(n + 1)$ con $f(k) = k^{2} + 1$. Los valores de $k$ pares $0, 2, \dots, 12$ se cancelan en cadena y solo sobran los extremos: $\dfrac{0^{2} + 1}{12^{2} + 1} = \dfrac{1}{145}$. **Respuesta: $\dfrac{1}{145}$ (D).**
