@leccion al-logaritmos
titulo: Logaritmos y función exponencial
resumen: Aprenderás qué es un logaritmo, sus propiedades, cómo resolver ecuaciones logarítmicas y exponenciales y cómo se grafican y usan las funciones exponencial y logarítmica en problemas de crecimiento.
prerrequisitos: al-exponentes

@examen
En la UNCP hay logaritmos en casi todos los exámenes. Los modelos son:

- **Calcular un logaritmo** con propiedades: sumas, restas y cambios de base que se reducen a números enteros.
- **Ecuación logarítmica:** se juntan los logaritmos en uno solo y se pasa a forma exponencial. Siempre hay que **descartar soluciones** que dejen un argumento negativo.
- **Logaritmos dados como datos** ($\log 2 = a$, $\log 3 = b$) para expresar otro logaritmo en función de ellos.
- **Función logarítmica con gráfica:** dos puntos de la curva dan $a$ y $b$.
- **Problemas de crecimiento** (bacterias, población, dinero) con función exponencial.

La idea central: **el logaritmo es un exponente**. Si lo recuerdas, todo lo demás sale.

@teoria Definición de logaritmo
El logaritmo de $N$ en base $b$ es el **exponente** al que hay que elevar $b$ para obtener $N$:

$$\log_b N = x \iff b^x = N \qquad (b > 0,\ b \neq 1,\ N > 0)$$

> **Ejemplo:** $\log_2 32 = 5$ porque $2^5 = 32$. $\ \log_3 81 = 4$ porque $3^4 = 81$. $\ \log 1000 = 3$ porque $10^3 = 1000$.

Cuando no se escribe la base, el logaritmo es **decimal** (base 10): $\log N = \log_{10} N$.

Valores que siempre se cumplen:

$$\log_b 1 = 0 \qquad \log_b b = 1 \qquad b^{\log_b N} = N$$

> **Ojo:** solo existen logaritmos de números **positivos**. $\log(-4)$ y $\log 0$ no existen. Esto es lo que se usa para descartar soluciones.

@teoria Propiedades de los logaritmos
Con base común $b$ y $A, B > 0$:

| Propiedad | Fórmula |
|---|---|
| Producto | $\log_b(AB) = \log_b A + \log_b B$ |
| Cociente | $\log_b\dfrac{A}{B} = \log_b A - \log_b B$ |
| Potencia | $\log_b A^n = n\log_b A$ |
| Raíz | $\log_b \sqrt[n]{A} = \dfrac{1}{n}\log_b A$ |
| Base potencia | $\log_{b^m} A = \dfrac{1}{m}\log_b A$ |

> **Ejemplo:** $\log_5 100 - \log_5 4 = \log_5\dfrac{100}{4} = \log_5 25 = 2$.

> **Ojo:** $\log(A + B) \neq \log A + \log B$. Solo el **producto** se separa en suma.

@teoria Cambio de base
Para pasar un logaritmo a otra base $c$ cualquiera:

$$\log_b N = \frac{\log_c N}{\log_c b}$$

Dos consecuencias muy usadas:

$$\log_b N = \frac{1}{\log_N b} \qquad\quad \log_b N\cdot\log_N M = \log_b M$$

> **Ejemplo:** $\log_4 8 = \dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$.

> **Truco:** cuando te dan $\log 2 = a$ y $\log 3 = b$, lleva todo a **base 10**: $\log_{18} 12 = \dfrac{\log 12}{\log 18} = \dfrac{2a + b}{a + 2b}$, porque $12 = 2^2\cdot 3$ y $18 = 2\cdot 3^2$.

@teoria Ecuaciones logarítmicas
**Método:** (1) aplica propiedades hasta tener **un solo logaritmo** a cada lado, (2) pasa a forma exponencial o iguala los argumentos, (3) resuelve y (4) **comprueba** que cada solución deje argumentos positivos.

> **Ejemplo:** $\log x + \log(x - 3) = 1$.
>
> Producto: $\log\big[x(x-3)\big] = 1 \Rightarrow x(x-3) = 10^1 \Rightarrow x^2 - 3x - 10 = 0 \Rightarrow (x - 5)(x + 2) = 0$.
>
> $x = -2$ no sirve (el $\log(-2)$ no existe). Solo $x = 5$.

Si todos los logaritmos tienen **bases distintas** pero relacionadas, pasa a una misma base (la menor).

> **Ejemplo:** $\log_2 x + \log_4 x + \log_{16} x = 7$. Con base 2: $\log_2 x\left(1 + \dfrac{1}{2} + \dfrac{1}{4}\right) = 7 \Rightarrow \dfrac{7}{4}\log_2 x = 7 \Rightarrow \log_2 x = 4 \Rightarrow x = 16$.

@teoria Ecuaciones exponenciales con cambio de variable
Cuando la incógnita está en el exponente y hay potencias de la misma base elevadas a distintos exponentes, se hace un **cambio de variable**.

> **Ejemplo:** $4^x - 3\cdot 2^x - 4 = 0$. Como $4^x = (2^x)^2$, con $t = 2^x$ queda $t^2 - 3t - 4 = 0$, o sea $(t - 4)(t + 1) = 0$. Como $t = 2^x > 0$, solo vale $t = 4 \Rightarrow x = 2$.

Si las bases no son potencias de un mismo número, se toma logaritmo a ambos lados: $a^x = b \Rightarrow x = \dfrac{\log b}{\log a}$.

@teoria Función exponencial y función logarítmica
La **exponencial** $f(x) = a^x$ ($a > 0$, $a \ne 1$) y la **logarítmica** $g(x) = \log_a x$ son inversas una de la otra.

| | Exponencial $a^x$ | Logarítmica $\log_a x$ |
|---|---|---|
| Dominio | todos los reales | $x > 0$ |
| Rango | $y > 0$ | todos los reales |
| Pasa por | $(0; 1)$ | $(1; 0)$ |
| Crece si | $a > 1$ | $a > 1$ |

@fig {"t":"geo","pts":{"A":[0,1],"B":[1,0]},"axes":{"x":[-2,5],"y":[-2,5],"grid":true,"step":1},"fn":[{"f":"pow(2,x)","dom":[-2,2.3]},{"f":"log(x)/log(2)","dom":[0.2,5]}],"dots":["A","B"],"lab":{"A":"(0; 1)","B":"(1; 0)"},"cap":"y = 2ˣ (sube rápido) y y = log₂ x (sube lento)"}

> **Ejemplo:** si la gráfica de $f(x) = \log_a(x + b)$ pasa por $(1; 1)$ y $(7; 2)$, entonces $\log_a(1 + b) = 1$ y $\log_a(7 + b) = 2$. De ahí $a = 1 + b$ y $a^2 = 7 + b$; reemplazando, $(1 + b)^2 = 7 + b$, que da $b = 2$ y $a = 3$.

@teoria Problemas de crecimiento
Cuando una cantidad se **multiplica por un mismo factor** en cada período, su valor es una función exponencial:

$$N(t) = N_0\cdot r^{\,t/T}$$

donde $N_0$ es la cantidad inicial, $r$ el factor de cada período y $T$ la duración de un período.

> **Ejemplo:** una colonia de 100 bacterias se duplica cada 4 horas: $N(t) = 100\cdot 2^{t/4}$. A las 12 horas hay $100\cdot 2^3 = 800$ bacterias.

Para hallar **cuánto tiempo** hace falta, se iguala $N(t)$ al valor pedido, se despeja $r^{t/T}$ y se compara con una potencia conocida.

@formulas
- $\log_b N = x \iff b^x = N$; $\quad \log_b 1 = 0$; $\quad \log_b b = 1$
- $\log(AB) = \log A + \log B$; $\quad \log\dfrac{A}{B} = \log A - \log B$; $\quad \log A^n = n\log A$
- $\log_{b^m} A^n = \dfrac{n}{m}\log_b A$
- Cambio de base: $\log_b N = \dfrac{\log_c N}{\log_c b}$; $\quad \log_b N = \dfrac{1}{\log_N b}$
- Ecuación logarítmica: junta, pasa a exponencial y **comprueba el dominio**
- $f(x) = a^x$ pasa por $(0; 1)$; $\ \log_a x$ pasa por $(1; 0)$
- Crecimiento: $N(t) = N_0\cdot r^{t/T}$

@errores
- Separar $\log(A + B)$ como $\log A + \log B$.
- Dejar una solución que hace negativo el argumento del logaritmo (no comprobar).
- Escribir $\log_b N = x$ como $x^b = N$ (se invierten base y exponente).
- Olvidar que $\log_{b^m} A = \dfrac{1}{m}\log_b A$ y no $m\log_b A$.
- En cambio de base, poner el logaritmo de la base arriba y el del número abajo.
- Restar los argumentos en lugar de dividirlos: $\log_5 100 - \log_5 4 \neq \log_5 96$.

@ejemplo De la teoría al ejercicio: propiedades en base 3
@q
Calcula $\log_3 12 + \log_3\dfrac{3}{4}$.
@idea
Dos logaritmos con la misma base se suman: se aplica la **propiedad del producto** (**Propiedades de los logaritmos**), que junta los argumentos en uno solo.
@trad
Suma de logaritmos es logaritmo del producto:

$$\log_3 12 + \log_3\frac{3}{4} = \log_3\left(12\cdot\frac{3}{4}\right) = \log_3 9$$

Como $3^2 = 9$, el resultado es 2.

**Respuesta: 2.**
@fast
Antes de operar, mira si los argumentos «se simplifican» entre sí: $12 \cdot \dfrac{3}{4} = 9$ es una potencia de la base. Así el logaritmo sale directo.

@ejemplo Ecuación logarítmica con solución descartada
@q
Resuelve $\log_2(x + 1) + \log_2(x - 1) = 3$.
@idea
Dos logaritmos de la misma base sumados: **Ecuaciones logarítmicas**. Se juntan en uno, se pasa a forma exponencial y se comprueban las soluciones.
@trad
Producto: $\log_2\big[(x+1)(x-1)\big] = 3 \Rightarrow \log_2(x^2 - 1) = 3$.

Forma exponencial: $x^2 - 1 = 2^3 = 8 \Rightarrow x^2 = 9 \Rightarrow x = \pm 3$.

Comprueba: con $x = -3$, $x + 1 = -2 < 0$, no existe el logaritmo. Con $x = 3$: $\log_2 4 + \log_2 2 = 2 + 1 = 3$. Cumple.

**Respuesta: $x = 3$.**
@fast
El dominio exige $x + 1 > 0$ y $x - 1 > 0$, o sea $x > 1$. Entonces ya sabes que solo puede valer la solución positiva: $x = 3$.

@ejemplo Cambio de base con datos
@q
Si $\log 2 = a$ y $\log 3 = b$, expresa $\log_{18} 12$ en términos de $a$ y $b$.
@idea
Un logaritmo en base 18 con datos en base 10: **Cambio de base** a base 10 y luego propiedades del producto y de la potencia.
@trad
Pasa a base 10: $\log_{18} 12 = \dfrac{\log 12}{\log 18}$.

Descompón: $12 = 2^2\cdot 3$ y $18 = 2\cdot 3^2$.

$$\log 12 = 2\log 2 + \log 3 = 2a + b \qquad \log 18 = \log 2 + 2\log 3 = a + 2b$$

**Respuesta: $\dfrac{2a + b}{a + 2b}$.**
@fast
Comprueba con valores: $a \approx 0{,}301$ y $b \approx 0{,}477$ dan $\dfrac{1{,}079}{1{,}255} \approx 0{,}860$, que es $\log_{18}12 \approx 0{,}86$. Coincide.

@ejercicio
id: al-logaritmos-e01
nivel: 1
diag: si
@q
Calcula $\log_2 32 + \log_3 81 - \log 1000$.
@opts
A) 5
B) 7
C) 6
D) 9
E) 12
@ans C
@idea
Es la **definición de logaritmo**: cada uno es el exponente al que se eleva la base. Sin base escrita, la base es 10.
@trad
$\log_2 32 = 5$ porque $2^5 = 32$.

$\log_3 81 = 4$ porque $3^4 = 81$.

$\log 1000 = 3$ porque $10^3 = 1000$.

$$5 + 4 - 3 = 6$$

**Respuesta: 6 (C).**

@ejercicio
id: al-logaritmos-e02
nivel: 1
@q
Calcula $\log_5 100 - \log_5 4$.
@opts
A) 25
B) 96
C) 5
D) 4
E) 2
@ans E
@idea
Resta de logaritmos con la misma base: **propiedad del cociente**.
@trad
$$\log_5 100 - \log_5 4 = \log_5\frac{100}{4} = \log_5 25 = 2$$

porque $5^2 = 25$.

**Respuesta: 2 (E).** El 96 sale de restar los argumentos (error común).

@ejercicio
id: al-logaritmos-e03
nivel: 2
diag: si
@q
Resuelve $\log_2(x + 1) + \log_2(x - 1) = 3$.
@opts
A) 3
B) $-3$
C) 9
D) 4
E) $\pm 3$
@ans A
@idea
**Ecuaciones logarítmicas**: se juntan en un solo logaritmo, se pasa a forma exponencial y se descartan las soluciones que dejan argumentos negativos.
@trad
$\log_2\big[(x+1)(x-1)\big] = 3 \Rightarrow x^2 - 1 = 2^3 = 8 \Rightarrow x^2 = 9 \Rightarrow x = \pm 3$.

Con $x = -3$: $x + 1 = -2$ y $x - 1 = -4$, negativos; no existe el logaritmo.

Con $x = 3$: $\log_2 4 + \log_2 2 = 2 + 1 = 3$. Cumple.

**Respuesta: 3 (A).** La alternativa $\pm 3$ es la trampa de no comprobar.
@fast
El dominio pide $x > 1$. De las dos soluciones $\pm 3$, solo $x = 3$ lo cumple.

@ejercicio
id: al-logaritmos-e04
nivel: 2
@q
Si $\log 2 = a$ y $\log 3 = b$, ¿a qué es igual $\log_{18} 12$?
@opts
A) $\dfrac{a + 2b}{2a + b}$
B) $\dfrac{a + b}{2a + b}$
C) $\dfrac{2a + b}{a + b}$
D) $\dfrac{2a + b}{a + 2b}$
E) $\dfrac{2a + 2b}{a + 2b}$
@ans D
@idea
**Cambio de base** a base 10, porque los datos están en $\log$ decimal. Luego se factorizan 12 y 18 en primos 2 y 3.
@trad
$\log_{18}12 = \dfrac{\log 12}{\log 18}$.

$\log 12 = \log(2^2\cdot 3) = 2a + b$ y $\log 18 = \log(2\cdot 3^2) = a + 2b$.

$$\log_{18}12 = \frac{2a + b}{a + 2b}$$

**Respuesta: D.** La alternativa A es el inverso (numerador y denominador intercambiados).
@fast
Comprueba con números: $a = 0{,}301$, $b = 0{,}477$ da $\dfrac{1{,}079}{1{,}255} = 0{,}86$. Y $\log_{18}12$ debe ser menor que 1 porque $12 < 18$. Así descartas el inverso (A), que da mayor que 1.

@ejercicio
id: al-logaritmos-e05
nivel: 2
@q
Resuelve $4^x - 3\cdot 2^x - 4 = 0$.
@opts
A) 4
B) $-1$
C) 1
D) 0
E) 2
@ans E
@idea
**Ecuación exponencial con cambio de variable**: $4^x = (2^x)^2$, entonces $t = 2^x$ convierte la ecuación en una cuadrática.
@trad
Con $t = 2^x$: $t^2 - 3t - 4 = 0 \Rightarrow (t - 4)(t + 1) = 0$.

$t = -1$ no sirve (una potencia de 2 siempre es positiva). Entonces $t = 4$: $2^x = 4 = 2^2 \Rightarrow x = 2$.

**Respuesta: 2 (E).** El 4 es el valor de $t$, no de $x$.

@ejercicio
id: al-logaritmos-e06
nivel: 2
@q
La gráfica de $f(x) = \log_a(x + b)$ pasa por los puntos $(1;\ 1)$ y $(7;\ 2)$, con $a > 1$. Halla $a + b$.
@opts
A) 4
B) 6
C) 7
D) 5
E) 8
@ans D
@idea
**Función logarítmica**: cada punto da una ecuación $\log_a(x + b) = y$, que en forma exponencial es $a^y = x + b$.
@trad
Punto $(1; 1)$: $a^1 = 1 + b$, es decir $a = 1 + b$.

Punto $(7; 2)$: $a^2 = 7 + b$.

Reemplaza: $(1 + b)^2 = 7 + b \Rightarrow b^2 + b - 6 = 0 \Rightarrow (b + 3)(b - 2) = 0$.

Con $b = -3$ saldría $a = -2$, no válido. Entonces $b = 2$ y $a = 3$.

Comprueba: $f(x) = \log_3(x + 2)$ da $f(1) = 1$ y $f(7) = \log_3 9 = 2$.

$$a + b = 5$$

**Respuesta: 5 (D).**
@fast
Prueba bases enteras: con $a = 3$ la ecuación $3^2 = 9 = 7 + b$ da $b = 2$ y $3^1 = 3 = 1 + b$ da también $b = 2$. Cumple ambos puntos.

@ejercicio
id: al-logaritmos-e07
nivel: 3
@q
En un laboratorio de la UNCP se cultiva una colonia de 400 bacterias que se triplica cada 2 horas. ¿Después de cuántas horas habrá 32 400 bacterias?
@opts
A) 4
B) 6
C) 10
D) 16
E) 8
@ans E
@idea
Cantidad que se multiplica por el mismo factor en cada período: **problemas de crecimiento** con $N(t) = N_0\cdot r^{t/T}$ ($N_0 = 400$, $r = 3$, $T = 2$).
@trad
$N(t) = 400\cdot 3^{t/2}$.

Iguala a 32 400: $3^{t/2} = \dfrac{32\,400}{400} = 81 = 3^4$.

Por bases iguales: $\dfrac{t}{2} = 4 \Rightarrow t = 8$.

**Respuesta: 8 horas (E).** El 4 es el número de períodos, no de horas.
@fast
Cuenta períodos: $400 \to 1\,200 \to 3\,600 \to 10\,800 \to 32\,400$. Son 4 períodos de 2 horas: $4 \cdot 2 = 8$ horas.

@ejercicio
id: al-logaritmos-e08
nivel: 3
@q
Halla $x$ si $\log_2 x + \log_4 x + \log_{16} x = 7$.
@opts
A) 16
B) 8
C) 4
D) 32
E) 64
@ans A
@idea
Tres logaritmos de bases distintas pero potencias de 2: **cambio de base** a base 2 y luego se saca factor común $\log_2 x$.
@trad
$\log_4 x = \dfrac{\log_2 x}{\log_2 4} = \dfrac{1}{2}\log_2 x$ y $\log_{16}x = \dfrac{1}{4}\log_2 x$.

$$\log_2 x\left(1 + \frac{1}{2} + \frac{1}{4}\right) = 7 \Rightarrow \frac{7}{4}\log_2 x = 7 \Rightarrow \log_2 x = 4$$

Entonces $x = 2^4 = 16$.

**Respuesta: 16 (A).**
@fast
Prueba con la alternativa más natural, $x = 16 = 2^4$: $\log_2 16 = 4$, $\log_4 16 = 2$, $\log_{16}16 = 1$. Suman 7. Cumple.
