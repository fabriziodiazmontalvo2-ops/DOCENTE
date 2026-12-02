@ejercicio
id: tr-cualquier-r01
tema: tr-cualquier
nivel: 3
@q
Si $\operatorname{sen}\theta = -\dfrac{2}{3}$ y $\cos\theta > 0$, calcula $E = \sqrt{5}\,(\tan\theta + \sec\theta)$.
@opts
A) $1$
B) $-1$
C) $5$
D) $\sqrt{5}$
E) $\dfrac{1}{5}$
@ans A
@idea
Tarjeta «Signos de las razones por cuadrante»: $\operatorname{sen} < 0$ y $\cos > 0$ ubican a $\theta$ en el cuarto cuadrante, donde el cateto horizontal (el $\cos$) es positivo y el vertical negativo. Con eso se arma el triángulo de la tarjeta «Razones de un ángulo de cualquier magnitud».
@pista
Tomando $y = -2$ y $r = 3$, halla $x$ con $x^2 + y^2 = r^2$ y cuida su signo.
@trad
Del dato: $y = -2$, $r = 3$. Entonces $x^2 = 9 - 4 = 5$ y, como $\cos\theta > 0$ (IV cuadrante), $x = +\sqrt{5}$.

$\tan\theta = \dfrac{y}{x} = -\dfrac{2}{\sqrt{5}}$ y $\sec\theta = \dfrac{r}{x} = \dfrac{3}{\sqrt{5}}$.

$\tan\theta + \sec\theta = \dfrac{-2 + 3}{\sqrt{5}} = \dfrac{1}{\sqrt{5}}$, luego $E = \sqrt{5}\cdot\dfrac{1}{\sqrt{5}} = 1$.

**Respuesta: $1$ (A).**
@fast
Triángulo de lados $2, \sqrt5, 3$ en el IV cuadrante: $\tan + \sec = \dfrac{-2 + 3}{\sqrt{5}}$. Si te equivocas de cuadrante y usas $x = -\sqrt{5}$, sale $-1$ (B). **Respuesta: $1$ (A).**

@ejercicio
id: tr-cualquier-r02
tema: tr-cualquier
nivel: 5
@q
Calcula el valor de
$$E = \frac{2\cos 2\,220^\circ - 4\operatorname{sen}(-1\,950^\circ)}{\tan 2\,745^\circ - \sec 1\,140^\circ}$$
@opts
A) $3$
B) $-1$
C) $1$
D) $-3$
E) $0$
@ans D
@idea
Tarjeta «Ángulos coterminales y ángulos mayores de una vuelta»: se divide el ángulo entre $360^\circ$ y solo cuenta el residuo; el ángulo negativo se pasa a positivo con $\operatorname{sen}(-\alpha) = -\operatorname{sen}\alpha$. Luego se usa «Reducción al primer cuadrante» con los signos por cuadrante.
@pista
Divide cada ángulo entre $360^\circ$: $2\,220 = 6\cdot 360 + 60$; $1\,950 = 5\cdot 360 + 150$; $2\,745 = 7\cdot 360 + 225$; $1\,140 = 3\cdot 360 + 60$.
@trad
- $\cos 2\,220^\circ = \cos 60^\circ = \dfrac{1}{2}$.
- $\operatorname{sen}(-1\,950^\circ) = -\operatorname{sen}1\,950^\circ = -\operatorname{sen}150^\circ = -\dfrac{1}{2}$.
- $\tan 2\,745^\circ = \tan 225^\circ = \tan 45^\circ = 1$ (III cuadrante, la tangente es positiva).
- $\sec 1\,140^\circ = \sec 60^\circ = 2$.

Numerador: $2\cdot\dfrac{1}{2} - 4\left(-\dfrac{1}{2}\right) = 1 + 2 = 3$. Denominador: $1 - 2 = -1$.

$E = \dfrac{3}{-1} = -3$.

**Respuesta: $-3$ (D).**
@fast
Residuos mod $360^\circ$: $60^\circ, 150^\circ, 225^\circ, 60^\circ$. Valores: $\tfrac12$, $-\tfrac12$, $1$, $2$. Si olvidas el signo de $\operatorname{sen}(-\alpha)$, el numerador sale $1 - 2 = -1$ y $E = 1$ (C); si cambias el signo del $\tan 225^\circ$, sale otro valor. **Respuesta: $-3$ (D).**

@ejercicio
id: tr-cualquier-r03
tema: tr-cualquier
nivel: 6
@q
En la circunferencia trigonométrica, $P(\cos\theta;\ \operatorname{sen}\theta)$ está en el segundo cuadrante y $\tan\theta = -2\sqrt{2}$. Si $H$ es la proyección de $P$ sobre el eje $X$ y $A(1;\ 0)$, calcula el área del triángulo $PHA$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[1,0],"P":[-0.3333,0.9428],"H":[-0.3333,0]},"seg":[["O","P"],["P","H","dash"],["P","A"],["H","A","bold"]],"circ":[{"c":"O","r":1}],"axes":{"x":[-1.4,1.4],"y":[-1.3,1.3],"step":1},"ang":[{"v":"O","a":"A","b":"P","t":"θ"},{"v":"H","a":"A","b":"P","right":true}],"fill":[["P","H","A"]],"w":300}
@opts
A) $\dfrac{2\sqrt{2}}{9}$
B) $\dfrac{4\sqrt{2}}{9}$
C) $\dfrac{2\sqrt{2}}{3}$
D) $\dfrac{\sqrt{2}}{3}$
E) $\dfrac{8\sqrt{2}}{9}$
@ans B
@idea
Tarjetas «La circunferencia trigonométrica» y «Signos de las razones por cuadrante»: $P$ tiene coordenadas $(\cos\theta;\ \operatorname{sen}\theta)$ con $r = 1$. En el segundo cuadrante $\cos\theta < 0$, así que la base $HA$ mide $1 - \cos\theta = 1 + |\cos\theta|$, no $1 - |\cos\theta|$.
@pista
De $\tan\theta = -\dfrac{2\sqrt2}{1}$ saca un triángulo de catetos $2\sqrt{2}$ y $1$ e hipotenusa $3$; luego ubícalo en el II cuadrante.
@trad
Triángulo de referencia: catetos $2\sqrt{2}$ y $1$, hipotenusa $\sqrt{8 + 1} = 3$. En el II cuadrante: $\operatorname{sen}\theta = \dfrac{2\sqrt{2}}{3}$ y $\cos\theta = -\dfrac{1}{3}$.

Entonces $P = \left(-\dfrac{1}{3};\ \dfrac{2\sqrt{2}}{3}\right)$ y $H = \left(-\dfrac{1}{3};\ 0\right)$.

Base: $HA = 1 - \left(-\dfrac{1}{3}\right) = \dfrac{4}{3}$. Altura: $PH = \dfrac{2\sqrt{2}}{3}$.

$$\text{Área} = \dfrac{1}{2}\cdot\dfrac{4}{3}\cdot\dfrac{2\sqrt{2}}{3} = \dfrac{4\sqrt{2}}{9}$$

El distractor A sale de usar la base $\dfrac{2}{3}$ (tomar $\cos\theta = +\dfrac13$).

**Respuesta: $\dfrac{4\sqrt{2}}{9}$ (B).**
@fast
$\operatorname{sen}\theta = \dfrac{2\sqrt2}{3}$, $\cos\theta = -\dfrac13$ y el área es $\dfrac{1}{2}(1 - \cos\theta)\operatorname{sen}\theta = \dfrac{1}{2}\cdot\dfrac{4}{3}\cdot\dfrac{2\sqrt2}{3}$. **Respuesta: $\dfrac{4\sqrt{2}}{9}$ (B).**

@ejercicio
id: tr-cualquier-r04
tema: tr-cualquier
nivel: 6
@q
Calcula
$$E = \cos^2 10^\circ + \cos^2 20^\circ + \cos^2 30^\circ + \cdots + \cos^2 350^\circ$$
(son $35$ sumandos: los ángulos van de $10^\circ$ en $10^\circ$ hasta $350^\circ$).
@opts
A) $16$
B) $\dfrac{35}{2}$
C) $17$
D) $18$
E) $19$
@ans C
@idea
Tarjeta «Reducción al primer cuadrante»: $\cos^2(180^\circ \pm x) = \cos^2 x$ y $\cos(90^\circ - x) = \operatorname{sen} x$. Como $\cos^2$ no cambia de signo, los ángulos del III y IV cuadrante se reducen a los del I y II, y los pares complementarios suman $\operatorname{sen}^2 x + \cos^2 x = 1$.
@pista
Observa que $\cos^2(190^\circ) = \cos^2(10^\circ)$, $\cos^2(200^\circ) = \cos^2(20^\circ)$, etc.
@trad
Los ángulos de $190^\circ$ a $350^\circ$ valen lo mismo que los de $10^\circ$ a $170^\circ$, porque $\cos^2(180^\circ + x) = \cos^2 x$. Entonces
$$E = 2\,(\cos^2 10^\circ + \cdots + \cos^2 170^\circ) + \cos^2 180^\circ$$
y $\cos^2 180^\circ = 1$.

Dentro del paréntesis, $\cos^2(180^\circ - x) = \cos^2 x$ duplica los de $10^\circ$ a $80^\circ$ y $\cos^2 90^\circ = 0$:
$$\cos^2 10^\circ + \cdots + \cos^2 170^\circ = 2\,(\cos^2 10^\circ + \cdots + \cos^2 80^\circ)$$

Ahora los ángulos de $10^\circ$ a $80^\circ$ son complementarios en parejas ($10$ con $80$, $20$ con $70$, $30$ con $60$, $40$ con $50$): cada pareja suma $\cos^2 x + \operatorname{sen}^2 x = 1$, así que la suma vale $4$.

Entonces el paréntesis vale $2\cdot 4 = 8$ y $E = 2\cdot 8 + 1 = 17$.

**Respuesta: $17$ (C).**
@fast
Cada ángulo se repite dos veces salvo $90^\circ$, $180^\circ$ y $270^\circ$: $E = 4\cdot 4 + 1 = 17$ tras emparejar complementarios (cada pareja vale $1$, y $\cos^2 90^\circ = \cos^2 270^\circ = 0$, $\cos^2 180^\circ = 1$). El distractor $\dfrac{35}{2}$ sale de suponer que el promedio de $\cos^2$ es $\dfrac12$ sin corregir los extremos. **Respuesta: $17$ (C).**
