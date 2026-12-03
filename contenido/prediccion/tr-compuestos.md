@ejercicio
id: tr-compuestos-p01
tema: tr-compuestos
nivel: 4
pred: 2027-I
@q
Si $\alpha$ y $\beta$ son ángulos agudos tales que $\cos 3\alpha + \cos 4\beta = -2$, calcula

$$E = \operatorname{sen}(\alpha + \beta)\cdot\operatorname{sen}(\alpha - \beta)$$
@opts
A) $\dfrac12$
B) $\dfrac{\sqrt3}{4}$
C) $\dfrac34$
D) $\dfrac14$
E) $\dfrac18$
@ans D
@idea
El coseno nunca baja de $-1$; si dos cosenos suman $-2$, **cada uno vale** $-1$. Eso fija los ángulos. Luego conviene la identidad $\operatorname{sen}(\alpha + \beta)\operatorname{sen}(\alpha - \beta) = \operatorname{sen}^2\alpha - \operatorname{sen}^2\beta$.
@pista
$\cos 3\alpha = -1$ con $0^\circ < 3\alpha < 270^\circ$. ¿Cuánto vale $3\alpha$?
@trad
Como $-1 \le \cos 3\alpha \le 1$ y $-1 \le \cos 4\beta \le 1$, la suma es $-2$ solo si $\cos 3\alpha = -1$ y $\cos 4\beta = -1$.

$\alpha$ es agudo, así que $0^\circ < 3\alpha < 270^\circ$ y $3\alpha = 180^\circ$: $\alpha = 60^\circ$. También $0^\circ < 4\beta < 360^\circ$ y $4\beta = 180^\circ$: $\beta = 45^\circ$.

Desarrolla el producto con las fórmulas del seno de la suma y de la diferencia:

$$E = (\operatorname{sen}\alpha\cos\beta)^2 - (\cos\alpha\operatorname{sen}\beta)^2 = \operatorname{sen}^2\alpha\,(1 - \operatorname{sen}^2\beta) - (1 - \operatorname{sen}^2\alpha)\operatorname{sen}^2\beta = \operatorname{sen}^2\alpha - \operatorname{sen}^2\beta$$

$$E = \left(\frac{\sqrt3}{2}\right)^2 - \left(\frac{\sqrt2}{2}\right)^2 = \frac34 - \frac24 = \frac14$$

**Respuesta: $\dfrac14$ (D).**
@fast
Con $\alpha = 60^\circ$ y $\beta = 45^\circ$: $E = \operatorname{sen}105^\circ\operatorname{sen}15^\circ = \cos15^\circ\operatorname{sen}15^\circ = \dfrac12\operatorname{sen}30^\circ = \dfrac14$.

@ejercicio
id: tr-compuestos-p02
tema: tr-compuestos
nivel: 4
pred: 2027-I
@q
Si $0 < x < \dfrac{\pi}{4}$ y $25\cos 2x = 7$, calcula

$$F = \tan\left(\frac{\pi}{4} + x\right) + \tan\left(\frac{\pi}{4} - x\right)$$
@opts
A) $\dfrac{50}{7}$
B) $7$
C) $\dfrac{48}{7}$
D) $\dfrac{25}{7}$
E) $\dfrac{25}{12}$
@ans A
@idea
Con el **ángulo doble** se obtiene $\tan x$ a partir de $\cos 2x$, y luego se aplican la tangente de la suma y de la diferencia con $\tan\dfrac{\pi}{4} = 1$.
@pista
$\cos 2x = \dfrac{1 - \tan^2x}{1 + \tan^2x}$.
@trad
De $\cos 2x = \dfrac{7}{25}$ y $\cos 2x = \dfrac{1 - t^2}{1 + t^2}$ con $t = \tan x$:

$$25 - 25t^2 = 7 + 7t^2 \;\Rightarrow\; 32t^2 = 18 \;\Rightarrow\; t^2 = \frac{9}{16}$$

Como $0 < x < \dfrac{\pi}{4}$, $0 < \tan x < 1$: $\tan x = \dfrac34$.

$$\tan\left(\frac{\pi}{4} + x\right) = \frac{1 + \frac34}{1 - \frac34} = 7,\qquad \tan\left(\frac{\pi}{4} - x\right) = \frac{1 - \frac34}{1 + \frac34} = \frac17$$

$$F = 7 + \frac17 = \frac{50}{7}$$

**Respuesta: $\dfrac{50}{7}$ (A).**
@fast
Suma las tangentes: $\tan A + \tan B = \dfrac{\operatorname{sen}(A + B)}{\cos A\cos B}$. Con $A + B = \dfrac{\pi}{2}$ y $\cos A\cos B = \dfrac12\left(\cos\dfrac{\pi}{2} + \cos 2x\right) = \dfrac{\cos 2x}{2}$:

$$F = \frac{2}{\cos 2x} = \frac{2}{7/25} = \frac{50}{7}$$

@ejercicio
id: tr-compuestos-p03
tema: tr-compuestos
nivel: 3
pred: 2027-I
@q
Si

$$\frac{\operatorname{sen}5x + \operatorname{sen}3x}{\cos 5x + \cos 3x} = 2$$

calcula $\cos 8x$.
@opts
A) $\dfrac35$
B) $\dfrac45$
C) $-\dfrac45$
D) $4$
E) $-\dfrac35$
@ans E
@idea
Suma de senos entre suma de cosenos de los mismos ángulos: se **transforma a producto** y queda la tangente de la semisuma. Luego $\cos 8x$ es el coseno del doble de $4x$, que se expresa con $\tan 4x$.
@pista
$\operatorname{sen}A + \operatorname{sen}B = 2\operatorname{sen}\dfrac{A + B}{2}\cos\dfrac{A - B}{2}$ y $\cos A + \cos B = 2\cos\dfrac{A + B}{2}\cos\dfrac{A - B}{2}$.
@trad
Transforma a producto (semisuma $4x$, semidiferencia $x$):

$$\frac{2\operatorname{sen}4x\cos x}{2\cos 4x\cos x} = \tan 4x = 2$$

Coseno del ángulo doble en función de la tangente:

$$\cos 8x = \frac{1 - \tan^2 4x}{1 + \tan^2 4x} = \frac{1 - 4}{1 + 4} = -\frac35$$

**Respuesta: $-\dfrac35$ (E).**
@fast
$\tan 4x = 2$: dibuja un triángulo rectángulo de catetos $1$ y $2$, hipotenusa $\sqrt5$. Así $\cos 4x = \dfrac{1}{\sqrt5}$ (salvo el signo, que no influye) y $\cos 8x = 2\cos^2 4x - 1 = \dfrac25 - 1 = -\dfrac35$.

@ejercicio
id: tr-compuestos-p04
tema: tr-compuestos
nivel: 4
pred: 2027-I
@q
En el rectángulo ABCD de la figura, E es un punto de $\overline{AD}$. Calcula $\tan x$.

@fig {"t":"geo","pts":{"A":[0,0],"D":[8,0],"C":[8,4],"B":[0,4],"E":[2,0]},"seg":[["A","D"],["D","C"],["C","B"],["B","A"],["E","B"],["E","C"]],"ang":[{"v":"E","a":"C","b":"B","t":"x"}],"len":[["A","E","2"],["E","D","6"],["A","B","4"]],"w":320}
@opts
A) $\dfrac83$
B) $-8$
C) $8$
D) $6$
E) $\dfrac18$
@ans C
@idea
En E, sobre el lado AD, los ángulos $\angle AEB$, $x$ y $\angle DEC$ forman un **ángulo llano**. Los dos de los extremos están en triángulos rectángulos con catetos conocidos, y $\tan x = -\tan(\alpha + \beta)$.
@pista
Llama $\alpha = \angle AEB$ y $\beta = \angle DEC$. Calcula sus tangentes y usa $x = 180^\circ - (\alpha + \beta)$.
@trad
En el triángulo rectángulo BAE: $\tan\alpha = \dfrac{AB}{AE} = \dfrac42 = 2$.

En el triángulo rectángulo CDE ($CD = AB = 4$): $\tan\beta = \dfrac{CD}{ED} = \dfrac46 = \dfrac23$.

Como $\alpha + x + \beta = 180^\circ$:

$$\tan x = -\tan(\alpha + \beta) = -\frac{2 + \frac23}{1 - 2\cdot\frac23} = -\frac{\frac83}{-\frac13} = 8$$

El resultado es positivo, como debe ser: $x$ es agudo porque $\alpha + \beta > 90^\circ$.

**Respuesta: 8 (C).**
@fast
Si $\alpha + x + \beta = 180^\circ$, entonces $\tan\alpha + \tan x + \tan\beta = \tan\alpha\tan x\tan\beta$:

$$2 + t + \frac23 = \frac43t \;\Rightarrow\; \frac83 = \frac{t}{3} \;\Rightarrow\; t = 8$$

@ejercicio
id: tr-compuestos-p05
tema: tr-compuestos
nivel: 5
pred: 2027-I
@q
Calcula el valor de

$$E = \frac{\operatorname{sen}10^\circ + \operatorname{sen}50^\circ + \operatorname{sen}70^\circ}{4\cos 20^\circ\operatorname{sen}10^\circ\operatorname{sen}50^\circ\operatorname{sen}70^\circ}$$
@opts
A) 2
B) 4
C) 1
D) 8
E) $\dfrac12$
@ans B
@idea
El numerador es una **suma de senos**: se agrupa $10^\circ$ con $50^\circ$ porque su semisuma es $30^\circ$, notable. El denominador es un **producto de senos**: se transforma a suma (producto a suma) dos veces hasta que aparezca un ángulo notable.
@pista
$\operatorname{sen}10^\circ + \operatorname{sen}50^\circ = 2\operatorname{sen}30^\circ\cos20^\circ$ y $\operatorname{sen}70^\circ = \cos 20^\circ$.
@trad
**Numerador.** Suma a producto con semisuma $30^\circ$ y semidiferencia $20^\circ$:

$$\operatorname{sen}10^\circ + \operatorname{sen}50^\circ = 2\operatorname{sen}30^\circ\cos 20^\circ = \cos 20^\circ$$

Como $\operatorname{sen}70^\circ = \cos 20^\circ$, el numerador vale $2\cos 20^\circ$.

**Producto de senos.** Con $2\operatorname{sen}A\operatorname{sen}B = \cos(A - B) - \cos(A + B)$:

$$\operatorname{sen}50^\circ\operatorname{sen}70^\circ = \frac12\left(\cos 20^\circ - \cos 120^\circ\right) = \frac12\cos 20^\circ + \frac14$$

Multiplica por $\operatorname{sen}10^\circ$ y usa $2\operatorname{sen}A\cos B = \operatorname{sen}(A + B) + \operatorname{sen}(A - B)$:

$$\operatorname{sen}10^\circ\operatorname{sen}50^\circ\operatorname{sen}70^\circ = \frac14\left(\operatorname{sen}30^\circ - \operatorname{sen}10^\circ\right) + \frac14\operatorname{sen}10^\circ = \frac14\cdot\frac12 = \frac18$$

**Denominador:** $4\cos 20^\circ\cdot\dfrac18 = \dfrac{\cos 20^\circ}{2}$.

$$E = \frac{2\cos 20^\circ}{\frac12\cos 20^\circ} = 4$$

**Respuesta: 4 (B).**
@fast
Usa la identidad del ángulo triple $\operatorname{sen}x\operatorname{sen}(60^\circ - x)\operatorname{sen}(60^\circ + x) = \dfrac14\operatorname{sen}3x$ con $x = 10^\circ$: el producto de senos vale $\dfrac14\operatorname{sen}30^\circ = \dfrac18$. Con el numerador $2\cos 20^\circ$: $E = \dfrac{2\cos 20^\circ}{4\cos 20^\circ/8} = 4$.
