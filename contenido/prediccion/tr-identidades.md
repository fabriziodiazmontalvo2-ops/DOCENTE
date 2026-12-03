@ejercicio
id: tr-identidades-p01
tema: tr-identidades
nivel: 4
pred: 2027-I
@q
En El Tambo se construirá un reservorio de agua de forma cilíndrica. Su radio y su altura, en metros, son

$$r = 2\left(\operatorname{sen}^6 18^\circ + \cos^6 18^\circ + 3\operatorname{sen}^2 18^\circ\cos^2 18^\circ\right),\qquad h = 3\left(\sec^4 40^\circ - \tan^4 40^\circ - 2\tan^2 40^\circ\right)$$

¿Cuál es el volumen del reservorio?
@opts
A) $6\pi$ m³
B) $12\pi$ m³
C) $18\pi$ m³
D) $8\pi$ m³
E) $24\pi$ m³
@ans B
@idea
Los ángulos $18^\circ$ y $40^\circ$ no son notables: es una señal de que las expresiones se **simplifican con identidades** hasta dar números. Se usan $\operatorname{sen}^6x + \cos^6x = 1 - 3\operatorname{sen}^2x\cos^2x$ y $\sec^2x - \tan^2x = 1$ (con diferencia de cuadrados). El volumen del cilindro es $V = \pi r^2 h$.
@pista
$\sec^4x - \tan^4x = (\sec^2x - \tan^2x)(\sec^2x + \tan^2x)$.
@trad
**Radio.** Con $s = \operatorname{sen}^2 18^\circ$ y $c = \cos^2 18^\circ$ ($s + c = 1$):

$$s^3 + c^3 = (s + c)^3 - 3sc(s + c) = 1 - 3sc$$

Entonces $\operatorname{sen}^6 18^\circ + \cos^6 18^\circ + 3\operatorname{sen}^2 18^\circ\cos^2 18^\circ = 1 - 3sc + 3sc = 1$ y $r = 2$.

**Altura.** Por diferencia de cuadrados y $\sec^2x - \tan^2x = 1$:

$$\sec^4 40^\circ - \tan^4 40^\circ = (\sec^2 40^\circ - \tan^2 40^\circ)(\sec^2 40^\circ + \tan^2 40^\circ) = \sec^2 40^\circ + \tan^2 40^\circ = 1 + 2\tan^2 40^\circ$$

Luego $\sec^4 40^\circ - \tan^4 40^\circ - 2\tan^2 40^\circ = 1$ y $h = 3$.

**Volumen:**

$$V = \pi r^2 h = \pi\cdot 2^2\cdot 3 = 12\pi$$

**Respuesta: $12\pi$ m³ (B).**
@fast
Las dos expresiones son identidades: valen lo mismo para cualquier ángulo. Evalúa en $0^\circ$: $r = 2(0 + 1 + 0) = 2$ y $h = 3(1 - 0 - 0) = 3$. Volumen: $\pi\cdot 4\cdot 3 = 12\pi$ m³.

@ejercicio
id: tr-identidades-p02
tema: tr-identidades
nivel: 5
pred: 2027-I
@q
Si $\theta$ es un ángulo del segundo cuadrante tal que $\csc\theta + \cot\theta = \dfrac13$, calcula $E = \sec\theta + \tan\theta$.
@opts
A) 2
B) $-\dfrac12$
C) 3
D) $\dfrac12$
E) −2
@ans E
@idea
La suma $\csc\theta + \cot\theta$ tiene «pareja»: por la identidad $\csc^2\theta - \cot^2\theta = 1$, su producto con $\csc\theta - \cot\theta$ es $1$. Así se obtienen $\csc\theta$ y $\cot\theta$ por separado sin resolver ecuaciones de segundo grado.
@pista
$(\csc\theta + \cot\theta)(\csc\theta - \cot\theta) = 1$. ¿Cuánto vale $\csc\theta - \cot\theta$?
@trad
Por la identidad pitagórica, $(\csc\theta + \cot\theta)(\csc\theta - \cot\theta) = \csc^2\theta - \cot^2\theta = 1$. Como la suma es $\dfrac13$:

$$\csc\theta - \cot\theta = 3$$

Suma y resta las dos igualdades:

$$2\csc\theta = \frac13 + 3 = \frac{10}{3} \;\Rightarrow\; \csc\theta = \frac53,\qquad 2\cot\theta = \frac13 - 3 \;\Rightarrow\; \cot\theta = -\frac43$$

Los signos coinciden con el segundo cuadrante ($\csc\theta > 0$, $\cot\theta < 0$). Entonces $\operatorname{sen}\theta = \dfrac35$ y $\cos\theta = \cot\theta\cdot\operatorname{sen}\theta = -\dfrac45$.

$$E = \sec\theta + \tan\theta = -\frac54 + \left(-\frac34\right) = -2$$

**Respuesta: −2 (E).**
@fast
$\csc\theta + \cot\theta = \dfrac{1 + \cos\theta}{\operatorname{sen}\theta} = \cot\dfrac{\theta}{2} = \dfrac13$, así que $\tan\dfrac{\theta}{2} = 3$. Con $t = 3$: $\operatorname{sen}\theta = \dfrac{2t}{1 + t^2} = \dfrac35$ y $\cos\theta = \dfrac{1 - t^2}{1 + t^2} = -\dfrac45$. Entonces $E = \dfrac{1 + \operatorname{sen}\theta}{\cos\theta} = \dfrac{8/5}{-4/5} = -2$.
