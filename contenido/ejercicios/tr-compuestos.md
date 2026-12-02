@ejercicio
id: tr-compuestos-r01
tema: tr-compuestos
nivel: 3
@q
Si $x$ es un ángulo agudo con $\operatorname{sen}x = \dfrac{3}{5}$, calcula $\tan(x + 45^\circ)$.
@opts
A) $\dfrac{1}{7}$
B) $7$
C) $\dfrac{7}{4}$
D) $\dfrac{4}{7}$
E) $\dfrac{25}{7}$
@ans B
@idea
Tarjeta «Suma y diferencia de ángulos»: $\tan(a + b) = \dfrac{\tan a + \tan b}{1 - \tan a\tan b}$. El dato da $\operatorname{sen}x$, pero la fórmula pide $\tan x$; se completa el triángulo $3$-$4$-$5$. Como $\tan 45^\circ = 1$, la fórmula se simplifica.
@pista
Con $\operatorname{sen}x = \dfrac35$ el triángulo es $3$-$4$-$5$, luego $\tan x = \dfrac{3}{4}$.
@trad
$\tan x = \dfrac{3}{4}$. Entonces
$$\tan(x + 45^\circ) = \dfrac{\tan x + 1}{1 - \tan x} = \dfrac{\frac{3}{4} + 1}{1 - \frac{3}{4}} = \dfrac{7/4}{1/4} = 7$$

**Respuesta: $7$ (B).**
@fast
$\tan(x + 45^\circ) = \dfrac{\cos x + \operatorname{sen}x}{\cos x - \operatorname{sen}x} = \dfrac{4 + 3}{4 - 3} = 7$. **Respuesta: $7$ (B).**

@ejercicio
id: tr-compuestos-r02
tema: tr-compuestos
nivel: 5
@q
Calcula
$$E = \tan 20^\circ + \tan 40^\circ + \sqrt{3}\,\tan 20^\circ\tan 40^\circ$$
@opts
A) $1$
B) $\dfrac{\sqrt{3}}{3}$
C) $3$
D) $\sqrt{3}$
E) $2\sqrt{3}$
@ans D
@idea
Tarjeta «Suma y diferencia de ángulos»: en $\tan(a + b) = \dfrac{\tan a + \tan b}{1 - \tan a\tan b}$ los ángulos suman $20^\circ + 40^\circ = 60^\circ$, cuya tangente es $\sqrt{3}$. Lo delata que aparecen $\tan 20^\circ + \tan 40^\circ$ y el producto $\tan 20^\circ\tan 40^\circ$ juntos.
@pista
Escribe $\tan 60^\circ = \tan(20^\circ + 40^\circ)$ y despeja la suma de tangentes.
@trad
$\sqrt{3} = \tan 60^\circ = \dfrac{\tan 20^\circ + \tan 40^\circ}{1 - \tan 20^\circ\tan 40^\circ}$.

Multiplica en aspa: $\sqrt{3}\,(1 - \tan 20^\circ\tan 40^\circ) = \tan 20^\circ + \tan 40^\circ$, es decir

$$\tan 20^\circ + \tan 40^\circ + \sqrt{3}\,\tan 20^\circ\tan 40^\circ = \sqrt{3}$$

**Respuesta: $\sqrt{3}$ (D).**
@fast
Comprobación numérica: $\tan 20^\circ \approx 0{,}364$ y $\tan 40^\circ \approx 0{,}839$; $0{,}364 + 0{,}839 + 1{,}732\cdot 0{,}3054 \approx 1{,}732$. **Respuesta: $\sqrt{3}$ (D).**

@ejercicio
id: tr-compuestos-r03
tema: tr-compuestos
nivel: 6
@q
En un triángulo $ABC$ se cumple $\tan A = 2$ y $\tan B = 3$. Si $AB = 10$, calcula $BC$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[6,12]},"seg":[["A","B"],["B","C"],["C","A"]],"len":[["A","B","10"]],"w":280}
@opts
A) $4\sqrt{10}$
B) $8\sqrt{5}$
C) $6\sqrt{10}$
D) $10\sqrt{2}$
E) $12$
@ans A
@idea
Tarjeta «Suma y diferencia de ángulos»: en un triángulo $C = 180^\circ - (A + B)$, de modo que $\tan C = -\tan(A + B)$. Con $\tan A$ y $\tan B$ se obtiene el tercer ángulo sin conocerlos; después se usan las razones para hallar el lado.
@pista
Calcula $\tan(A + B)$ y recuerda que $A + B$ y $C$ son suplementarios.
@trad
$\tan(A + B) = \dfrac{2 + 3}{1 - 2\cdot 3} = \dfrac{5}{-5} = -1$, así que $\tan C = -\tan(A + B) = 1$ y $C = 45^\circ$.

Para hallar $BC$ traza la altura $CH$ sobre $AB$, con $AH = x$ y $HB = 10 - x$. Como $\tan A = 2$ y $\tan B = 3$: $CH = 2x = 3(10 - x)$, de donde $5x = 30$, $x = 6$ y $CH = 12$.

Entonces $HB = 4$ y $BC = \sqrt{12^2 + 4^2} = \sqrt{160} = 4\sqrt{10}$.

Comprobación con senos: $\operatorname{sen}A = \dfrac{2}{\sqrt{5}}$ y $\operatorname{sen}C = \dfrac{\sqrt2}{2}$, luego $BC = \dfrac{10\operatorname{sen}A}{\operatorname{sen}C} = \dfrac{10\cdot 2/\sqrt5}{\sqrt2/2} = 4\sqrt{10}$.

**Respuesta: $4\sqrt{10}$ (A).**
@fast
$\tan A = 2$ y $\tan B = 3$ dan $C = 45^\circ$ (porque $\tan(A + B) = -1$). Con la altura: $2x = 3(10 - x)$, $x = 6$, altura $12$, $HB = 4$ y $BC = \sqrt{144 + 16} = 4\sqrt{10}$. **Respuesta: $4\sqrt{10}$ (A).**

@ejercicio
id: tr-compuestos-r04
tema: tr-compuestos
nivel: 6
@q
Calcula
$$E = \cos\frac{\pi}{7}\cdot\cos\frac{2\pi}{7}\cdot\cos\frac{4\pi}{7}$$
@opts
A) $\dfrac{1}{8}$
B) $-\dfrac{1}{16}$
C) $\dfrac{1}{4}$
D) $-\dfrac{1}{4}$
E) $-\dfrac{1}{8}$
@ans E
@idea
Tarjeta «Ángulo doble»: $\operatorname{sen}2\alpha = 2\operatorname{sen}\alpha\cos\alpha$. Los ángulos $\alpha, 2\alpha, 4\alpha$ van duplicándose, así que al multiplicar por $\operatorname{sen}\alpha$ la fórmula se aplica tres veces seguidas («telescopio»). Con $\alpha = \dfrac{\pi}{7}$ el último seno es $\operatorname{sen}\dfrac{8\pi}{7}$.
@pista
Multiplica y divide $E$ por $8\operatorname{sen}\dfrac{\pi}{7}$.
@trad
Sea $\alpha = \dfrac{\pi}{7}$. Entonces
$$8\operatorname{sen}\alpha\cdot E = 8\operatorname{sen}\alpha\cos\alpha\cos2\alpha\cos4\alpha = 4\operatorname{sen}2\alpha\cos2\alpha\cos4\alpha = 2\operatorname{sen}4\alpha\cos4\alpha = \operatorname{sen}8\alpha$$

Con $8\alpha = \dfrac{8\pi}{7} = \pi + \dfrac{\pi}{7}$ se tiene $\operatorname{sen}8\alpha = -\operatorname{sen}\dfrac{\pi}{7} = -\operatorname{sen}\alpha$ (tercer cuadrante).

Luego $8\operatorname{sen}\alpha\cdot E = -\operatorname{sen}\alpha$ y $E = -\dfrac{1}{8}$.

**Respuesta: $-\dfrac{1}{8}$ (E).**
@fast
Producto de cosenos con ángulos duplicados: $E = \dfrac{\operatorname{sen}(2^3\alpha)}{2^3\operatorname{sen}\alpha}$. Como $8\alpha = \pi + \alpha$, el seno cambia de signo: $E = -\dfrac{1}{8}$. Señal de control: $\cos\dfrac{4\pi}{7} < 0$ (segundo cuadrante) y los otros dos son positivos, así que $E$ debe ser negativo; eso descarta A y C. **Respuesta: $-\dfrac{1}{8}$ (E).**
