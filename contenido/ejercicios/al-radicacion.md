@ejercicio
id: al-radicacion-r01
tema: al-radicacion
nivel: 3
@q
Simplifica
$$\frac{x^2 - 5x + 6}{x^2 - x - 6} \cdot \frac{x^2 + x - 2}{x^2 - 4x + 3}$$
@opts
A) 1
B) $\dfrac{x-3}{x-2}$
C) $\dfrac{x-2}{x-3}$
D) $\dfrac{x+2}{x+3}$
E) $\dfrac{x-1}{x-3}$
@ans C
@idea
Tarjeta «Simplificación de fracciones algebraicas» y «Operaciones con fracciones algebraicas» (producto): se factorizan los cuatro polinomios por aspa simple antes de multiplicar y se cancelan los factores repetidos.
@pista
Cada trinomio se factoriza buscando dos números con la suma y el producto adecuados.
@trad
$x^2 - 5x + 6 = (x-2)(x-3)$; $\; x^2 - x - 6 = (x-3)(x+2)$; $\; x^2 + x - 2 = (x+2)(x-1)$; $\; x^2 - 4x + 3 = (x-1)(x-3)$.

$$\frac{(x-2)(x-3)}{(x-3)(x+2)} \cdot \frac{(x+2)(x-1)}{(x-1)(x-3)}$$

Se cancelan $(x-3)$ del primer numerador con el del primer denominador, $(x+2)$ y $(x-1)$ entre las dos fracciones. Queda $\dfrac{x-2}{x-3}$.

**Respuesta: $\dfrac{x-2}{x-3}$ (C).**
@fast
Reemplaza $x = 7$: $\dfrac{49 - 35 + 6}{49 - 7 - 6} \cdot \dfrac{49 + 7 - 2}{49 - 28 + 3} = \dfrac{20}{36} \cdot \dfrac{54}{24} = \dfrac{5}{4}$. Solo $\dfrac{x-2}{x-3} = \dfrac{5}{4}$ da ese valor (las demás dan $\dfrac{4}{5}$, $\dfrac{9}{10}$, 1 o $\dfrac{3}{2}$).

@ejercicio
id: al-radicacion-r02
tema: al-radicacion
nivel: 5
@q
Si
$$\frac{4x^2 - 3x - 4}{x(x-1)(x+2)} = \frac{A}{x} + \frac{B}{x-1} + \frac{C}{x+2}$$
calcula $A \cdot B \cdot C$.
@opts
A) $-6$
B) 4
C) 6
D) 14
E) $-4$
@ans A
@idea
Tarjeta «Fracciones parciales»: tres factores lineales distintos. El método de los ceros da cada constante tapando un factor y evaluando el resto en la raíz de ese factor.
@pista
$A$ se halla evaluando en $x = 0$; $B$ en $x = 1$; $C$ en $x = -2$.
@trad
Sea $N(x) = 4x^2 - 3x - 4$.

$A$: tapa $x$ y evalúa en $x = 0$: $\dfrac{N(0)}{(0-1)(0+2)} = \dfrac{-4}{-2} = 2$.

$B$: tapa $(x-1)$ y evalúa en $x = 1$: $\dfrac{N(1)}{1 \cdot (1+2)} = \dfrac{4 - 3 - 4}{3} = -1$.

$C$: tapa $(x+2)$ y evalúa en $x = -2$: $\dfrac{N(-2)}{(-2)(-2-1)} = \dfrac{16 + 6 - 4}{6} = 3$.

Comprobación: $A + B + C = 4$, que es el coeficiente de $x^2$ del numerador. Correcto.

$A \cdot B \cdot C = 2 \cdot (-1) \cdot 3 = -6$.

**Respuesta: $-6$ (A).** El 4 es $A + B + C$ y el 14 es $A^2 + B^2 + C^2$.
@fast
Los tres valores salen con tres evaluaciones sin expandir nada. Verificación rápida: en $x = 2$ la fracción original vale $\dfrac{16 - 6 - 4}{2 \cdot 1 \cdot 4} = \dfrac{3}{4}$ y las parciales dan $\dfrac{2}{2} - \dfrac{1}{1} + \dfrac{3}{4} = \dfrac{3}{4}$.

@ejercicio
id: al-radicacion-r03
tema: al-radicacion
nivel: 6
@q
Sea
$$E = \frac{\sqrt{7 + 4\sqrt{3}} - \sqrt{7 - 4\sqrt{3}}}{\sqrt{7 + 4\sqrt{3}} + \sqrt{7 - 4\sqrt{3}}}$$
Halla $E^2$.
@opts
A) $\dfrac{\sqrt{3}}{2}$
B) $\dfrac{3}{2}$
C) $\dfrac{1}{4}$
D) 3
E) $\dfrac{3}{4}$
@ans E
@idea
Tarjeta «Radicales dobles» (cada raíz doble se vuelve $a \pm \sqrt{b}$) y luego operaciones con fracciones: el numerador y el denominador se reducen a números sencillos. Cuidado: se pide $E^2$, no $E$.
@pista
Escribe $4\sqrt{3} = 2\sqrt{12}$ y busca dos números con suma 7 y producto 12.
@trad
$\sqrt{7 + 4\sqrt{3}} = \sqrt{7 + 2\sqrt{12}} = \sqrt{4} + \sqrt{3} = 2 + \sqrt{3}$.

$\sqrt{7 - 4\sqrt{3}} = 2 - \sqrt{3}$ (positivo, porque $2 > \sqrt{3}$).

Numerador: $(2 + \sqrt{3}) - (2 - \sqrt{3}) = 2\sqrt{3}$.

Denominador: $(2 + \sqrt{3}) + (2 - \sqrt{3}) = 4$.

$E = \dfrac{2\sqrt{3}}{4} = \dfrac{\sqrt{3}}{2}$, así que $E^2 = \dfrac{3}{4}$.

**Respuesta: $\dfrac{3}{4}$ (E).** La alternativa A es $E$, no $E^2$.
@fast
Sean $p$ y $q$ las dos raíces. Entonces $p^2 + q^2 = 14$ y $pq = \sqrt{49 - 48} = 1$. Por tanto $(p+q)^2 = 14 + 2 = 16$ y $(p-q)^2 = 14 - 2 = 12$. $E^2 = \dfrac{(p-q)^2}{(p+q)^2} = \dfrac{12}{16} = \dfrac{3}{4}$. No hace falta transformar los radicales.

@ejercicio
id: al-radicacion-r04
tema: al-radicacion
nivel: 6
@q
Calcula
$$S = \frac{1}{\sqrt{1} + \sqrt{3}} + \frac{1}{\sqrt{3} + \sqrt{5}} + \frac{1}{\sqrt{5} + \sqrt{7}} + \dots + \frac{1}{\sqrt{97} + \sqrt{99}}$$
@opts
A) $3\sqrt{11} - 1$
B) $\dfrac{3\sqrt{11} - 1}{2}$
C) 9
D) $\dfrac{3\sqrt{11} + 1}{2}$
E) $\dfrac{3\sqrt{11}}{2}$
@ans B
@idea
Tarjeta «Racionalización con raíces cúbicas y suma telescópica». Cada término se racionaliza con la conjugada; como las raíces avanzan de 2 en 2, la diferencia de cuadrados da 2 (no 1) y los términos intermedios se cancelan.
@pista
Racionaliza el término general $\dfrac{1}{\sqrt{k} + \sqrt{k+2}}$.
@trad
$$\frac{1}{\sqrt{k} + \sqrt{k+2}} = \frac{\sqrt{k+2} - \sqrt{k}}{(k+2) - k} = \frac{\sqrt{k+2} - \sqrt{k}}{2}$$

La suma queda:

$$S = \frac{1}{2}\left[(\sqrt{3} - \sqrt{1}) + (\sqrt{5} - \sqrt{3}) + (\sqrt{7} - \sqrt{5}) + \dots + (\sqrt{99} - \sqrt{97})\right]$$

Todo se cancela salvo el último y el primero: $S = \dfrac{\sqrt{99} - 1}{2}$. Como $\sqrt{99} = 3\sqrt{11}$:

$$S = \frac{3\sqrt{11} - 1}{2}$$

**Respuesta: $\dfrac{3\sqrt{11} - 1}{2}$ (B).** La A olvida dividir entre 2 (la diferencia de cuadrados es 2) y la C resulta de aplicar el caso de términos consecutivos.
@fast
Valor numérico: $\sqrt{99} \approx 9{,}95$. Con denominador $k + 2 - k = 2$ cada término es la mitad de la diferencia, así que $S \approx \dfrac{9{,}95 - 1}{2} = 4{,}47$. Solo la alternativa B da 4,47.
