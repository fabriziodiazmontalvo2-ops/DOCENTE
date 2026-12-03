@ejercicio
id: tr-ecuaciones-p01
tema: tr-ecuaciones
nivel: 5
pred: 2027-I
@q
Determina el rango de la función

$$F(x) = 4\operatorname{sen}^2x + 9\csc^2x$$
@opts
A) $[12;\ +\infty\rangle$
B) $[13;\ +\infty\rangle$
C) $[4;\ +\infty\rangle$
D) $[9;\ +\infty\rangle$
E) $[6;\ +\infty\rangle$
@ans B
@idea
Con $t = \operatorname{sen}^2x$ la función es $4t + \dfrac{9}{t}$, pero $t$ **no** toma cualquier valor positivo: $0 < t \le 1$. La desigualdad de las medias daría $12$, que se alcanzaría en $t = \dfrac32$, imposible. Hay que mirar cómo varía la función en $\langle 0;\ 1]$.
@pista
¿Para qué valor de $t$ se cumple $4t = \dfrac{9}{t}$? ¿Está ese valor dentro de $\langle 0;\ 1]$?
@trad
Sea $t = \operatorname{sen}^2x$. Como $\csc x$ debe existir, $\operatorname{sen}x \ne 0$, así que $0 < t \le 1$, y

$$F = 4t + \frac{9}{t}$$

La desigualdad de las medias da $4t + \dfrac9t \ge 2\sqrt{36} = 12$, con igualdad solo si $4t = \dfrac9t$, o sea $t = \dfrac32$. Ese valor **no** está en $\langle 0;\ 1]$: el mínimo no es 12.

Para $0 < t_1 < t_2 \le 1$: $F(t_1) - F(t_2) = (t_2 - t_1)\left(\dfrac{9}{t_1t_2} - 4\right) > 0$, porque $t_1t_2 < 1$. La función **decrece** en todo el intervalo.

El menor valor está en $t = 1$ (cuando $\operatorname{sen}^2x = 1$): $F = 4 + 9 = 13$. Cuando $t$ se acerca a $0$, $\dfrac9t$ crece sin límite.

**Respuesta: $[13;\ +\infty\rangle$ (B).**
@fast
Separa: $4\operatorname{sen}^2x + 9\csc^2x = \left(4\operatorname{sen}^2x + 4\csc^2x\right) + 5\csc^2x \ge 4\cdot 2 + 5\cdot 1 = 13$. Las dos cotas se alcanzan a la vez cuando $\operatorname{sen}^2x = 1$, así que el mínimo es 13.

@ejercicio
id: tr-ecuaciones-p02
tema: tr-ecuaciones
nivel: 4
pred: 2027-I
@q
Determina la suma de las soluciones, en el intervalo $[0;\ 2\pi\rangle$, de la ecuación

$$\frac{1 + \cos 2x}{\operatorname{sen}2x} = 2\cos x$$
@opts
A) $3\pi$
B) $\dfrac{3\pi}{2}$
C) $2\pi$
D) $\pi$
E) $\dfrac{5\pi}{6}$
@ans D
@idea
Con las identidades del **ángulo doble** ($1 + \cos 2x = 2\cos^2x$ y $\operatorname{sen}2x = 2\operatorname{sen}x\cos x$) el primer miembro se simplifica a $\cot x$. Pero antes hay que anotar las **restricciones**: el denominador $\operatorname{sen}2x$ no puede ser cero.
@pista
$\operatorname{sen}2x = 0$ en $x = 0$, $\dfrac{\pi}{2}$, $\pi$ y $\dfrac{3\pi}{2}$: esos valores no pueden ser soluciones.
@trad
Restricción: $\operatorname{sen}2x \ne 0$, es decir, $x \ne 0,\ \dfrac{\pi}{2},\ \pi,\ \dfrac{3\pi}{2}$. En particular, $\operatorname{sen}x \ne 0$ y $\cos x \ne 0$.

Simplifica con el ángulo doble:

$$\frac{2\cos^2x}{2\operatorname{sen}x\cos x} = \frac{\cos x}{\operatorname{sen}x}$$

La ecuación queda $\dfrac{\cos x}{\operatorname{sen}x} = 2\cos x$, o sea $\cos x\,(1 - 2\operatorname{sen}x) = 0$.

$\cos x = 0$ daría $\dfrac{\pi}{2}$ y $\dfrac{3\pi}{2}$, que están excluidos. Queda $\operatorname{sen}x = \dfrac12$: $x = \dfrac{\pi}{6}$ o $x = \dfrac{5\pi}{6}$.

$$\frac{\pi}{6} + \frac{5\pi}{6} = \pi$$

**Respuesta: $\pi$ (D).**

@ejercicio
id: tr-ecuaciones-p03
tema: tr-ecuaciones
nivel: 4
pred: 2027-I
@q
Un dron que fumiga cultivos en el valle del Mantaro inicia su descenso para aterrizar. Su altura, en metros, $t$ segundos después de iniciado el descenso es

$$h(t) = 6 - \frac{18}{\pi}\arccos\left(1 - \frac{t}{600}\right)$$

¿Cuánto tiempo tarda en llegar al suelo?
@opts
A) 15 min
B) 10 min
C) 3 min
D) 1 min 20 s
E) 5 min
@ans E
@idea
Llega al suelo cuando la **altura es cero**: $h(t) = 0$. Se despeja la función trigonométrica inversa, se reconoce el ángulo notable y se aplica coseno a ambos lados. Al final se pasa de segundos a minutos.
@pista
$h(t) = 0 \Rightarrow \arccos\left(1 - \dfrac{t}{600}\right) = \dfrac{6\pi}{18} = \dfrac{\pi}{3}$.
@trad
Iguala la altura a cero:

$$6 - \frac{18}{\pi}\arccos\left(1 - \frac{t}{600}\right) = 0 \;\Rightarrow\; \arccos\left(1 - \frac{t}{600}\right) = \frac{6\pi}{18} = \frac{\pi}{3}$$

Aplica coseno ($\dfrac{\pi}{3}$ está en el rango $[0;\ \pi]$ del arcocoseno):

$$1 - \frac{t}{600} = \cos\frac{\pi}{3} = \frac12 \;\Rightarrow\; \frac{t}{600} = \frac12 \;\Rightarrow\; t = 300\text{ s}$$

$300$ s son $5$ minutos. (Al inicio, $h(0) = 6 - \frac{18}{\pi}\arccos 1 = 6$ m, y la altura baja con el tiempo.)

**Respuesta: 5 min (E).**

@ejercicio
id: tr-ecuaciones-p04
tema: tr-ecuaciones
nivel: 4
pred: 2027-I
@q
Calcula la suma de las soluciones de la ecuación

$$\sqrt3\operatorname{sen}2x - \cos 2x = 1$$

en el intervalo $\langle 0^\circ;\ 180^\circ\rangle$.
@opts
A) $120^\circ$
B) $90^\circ$
C) $60^\circ$
D) $150^\circ$
E) $180^\circ$
@ans A
@idea
La forma $a\operatorname{sen}u + b\cos u$ se reduce a un solo seno con el **ángulo auxiliar**: como $\sqrt{(\sqrt3)^2 + 1^2} = 2$, al dividir entre 2 aparecen $\cos 30^\circ = \dfrac{\sqrt3}{2}$ y $\operatorname{sen}30^\circ = \dfrac12$.
@pista
$\dfrac{\sqrt3}{2}\operatorname{sen}2x - \dfrac12\cos 2x = \operatorname{sen}(2x - 30^\circ)$.
@trad
Divide entre 2:

$$\frac{\sqrt3}{2}\operatorname{sen}2x - \frac12\cos 2x = \frac12 \;\Rightarrow\; \operatorname{sen}2x\cos 30^\circ - \cos 2x\operatorname{sen}30^\circ = \frac12 \;\Rightarrow\; \operatorname{sen}(2x - 30^\circ) = \frac12$$

Si $0^\circ < x < 180^\circ$, entonces $-30^\circ < 2x - 30^\circ < 330^\circ$. En ese intervalo, el seno vale $\dfrac12$ en $30^\circ$ y en $150^\circ$:

$$2x - 30^\circ = 30^\circ \Rightarrow x = 30^\circ,\qquad 2x - 30^\circ = 150^\circ \Rightarrow x = 90^\circ$$

Comprobación: $x = 30^\circ$ da $\sqrt3\cdot\frac{\sqrt3}{2} - \frac12 = 1$, y $x = 90^\circ$ da $0 - (-1) = 1$.

$$30^\circ + 90^\circ = 120^\circ$$

**Respuesta: $120^\circ$ (A).**
@fast
Con $u = 2x - 30^\circ$ y $\operatorname{sen}u = \dfrac12$, las dos soluciones son suplementarias: $u_1 + u_2 = 180^\circ$. Entonces $2(x_1 + x_2) - 60^\circ = 180^\circ$ y $x_1 + x_2 = 120^\circ$.

@ejercicio
id: tr-ecuaciones-p05
tema: tr-ecuaciones
nivel: 3
pred: 2027-I
@q
En el gráfico se muestran las funciones $f(x) = 2\operatorname{arcsen}x$ y $g(x) = \arccos x$, con $-1 \le x \le 1$. Determina la ordenada del punto P donde se cortan.

@fig {"t":"geo","pts":{"P":[0.5,1.047]},"fn":[{"f":"2*asin(x)","dom":[-1,1]},{"f":"acos(x)","dom":[-1,1],"dash":true}],"axes":{"x":[-1.2,1.2],"y":[-3.3,3.3],"step":1},"dots":["P"],"txt":[{"at":[1.15,2.9],"t":"f"},{"at":[-1.15,2.9],"t":"g"}],"w":240}
@opts
A) $\dfrac12$
B) $\dfrac{\pi}{6}$
C) $\dfrac{\pi}{3}$
D) $\dfrac{\pi}{4}$
E) $\dfrac{2\pi}{3}$
@ans C
@idea
En el punto de corte las dos funciones dan el **mismo valor**: $2\operatorname{arcsen}x = \arccos x$. La propiedad $\operatorname{arcsen}x + \arccos x = \dfrac{\pi}{2}$ convierte esa igualdad en una ecuación de primer grado.
@pista
Llama $\theta = \operatorname{arcsen}x$. Entonces $\arccos x = \dfrac{\pi}{2} - \theta$.
@trad
Sea $\theta = \operatorname{arcsen}x$, con $-\dfrac{\pi}{2} \le \theta \le \dfrac{\pi}{2}$. Por la propiedad de las inversas, $\arccos x = \dfrac{\pi}{2} - \theta$.

En el punto de corte:

$$2\theta = \frac{\pi}{2} - \theta \;\Rightarrow\; 3\theta = \frac{\pi}{2} \;\Rightarrow\; \theta = \frac{\pi}{6}$$

Entonces $x = \operatorname{sen}\dfrac{\pi}{6} = \dfrac12$, y la ordenada es $f\left(\dfrac12\right) = 2\cdot\dfrac{\pi}{6} = \dfrac{\pi}{3}$. Comprobación: $g\left(\dfrac12\right) = \arccos\dfrac12 = \dfrac{\pi}{3}$.

**Respuesta: $\dfrac{\pi}{3}$ (C).**
@fast
Si $y$ es la ordenada de P, entonces $\operatorname{arcsen}x = \dfrac{y}{2}$ y $\arccos x = y$. Como suman $\dfrac{\pi}{2}$: $\dfrac{y}{2} + y = \dfrac{\pi}{2}$, de donde $y = \dfrac{\pi}{3}$.
