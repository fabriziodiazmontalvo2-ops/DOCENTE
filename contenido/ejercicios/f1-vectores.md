@ejercicio
id: f1-vectores-r01
tema: f1-vectores
nivel: 3
@q
Dos vectores $\vec{A}$ y $\vec{B}$, de módulos 8 y 5, salen del mismo punto y forman un ángulo de $60^\circ$. Halla el módulo de su diferencia, $|\vec{A} - \vec{B}|$.
@opts
A) $\sqrt{129}$
B) 7
C) 13
D) 3
E) $\sqrt{89}$
@ans B
@idea
Tarjeta «Resultante máxima, mínima y diferencia de vectores»: la diferencia es la **otra diagonal** del paralelogramo. Su fórmula es la del paralelogramo con el signo del coseno cambiado.
@pista
$|\vec{A} - \vec{B}|^{2} = A^{2} + B^{2} - 2AB\cos\theta$.
@trad
Esquema: $\vec{A}$ y $\vec{B}$ salen del mismo origen con $60^\circ$ entre ellos; la diferencia va de la punta de $\vec{B}$ a la punta de $\vec{A}$.

Fórmula de la diferencia:

$$D = \sqrt{A^{2} + B^{2} - 2AB\cos\theta} = \sqrt{64 + 25 - 2(8)(5)\left(\tfrac{1}{2}\right)}$$

$$D = \sqrt{89 - 40} = \sqrt{49} = 7$$

**Respuesta: 7 (B).** La A es la resultante $|\vec{A} + \vec{B}|$ (signo $+$), la E corresponde a vectores perpendiculares y la C y la D son la máxima y la mínima.
@fast
Restar $\vec{B}$ es sumar $-\vec{B}$, que forma con $\vec{A}$ el ángulo suplementario, $120^\circ$. Con 8 y 5 a $120^\circ$: $64 + 25 - 40 = 49$, así que $D = 7$. **Respuesta: (B).**

@ejercicio
id: f1-vectores-r02
tema: f1-vectores
nivel: 5
@q
Dos vectores de igual módulo salen del mismo punto. El módulo de su resultante es el doble del módulo de su diferencia. ¿Qué ángulo forman los vectores?
@opts
A) $53^\circ$
B) $37^\circ$
C) $60^\circ$
D) $74^\circ$
E) $30^\circ$
@ans A
@idea
Tarjetas «Método del paralelogramo» y «Resultante máxima, mínima y diferencia de vectores»: con módulos iguales, la resultante y la diferencia dependen solo del ángulo. La condición «el doble» da una ecuación para $\cos\theta$.
@pista
Escribe $R^{2}$ y $D^{2}$ con $A = B$ y usa $R^{2} = 4D^{2}$.
@trad
Esquema: los dos vectores miden $A$ y forman el ángulo $\theta$; el paralelogramo es un rombo.

Con $A = B$:

$$R^{2} = 2A^{2} + 2A^{2}\cos\theta = 2A^{2}(1 + \cos\theta) \qquad D^{2} = 2A^{2}(1 - \cos\theta)$$

Condición $R = 2D$, o sea $R^{2} = 4D^{2}$:

$$2A^{2}(1 + \cos\theta) = 8A^{2}(1 - \cos\theta) \quad\Rightarrow\quad 1 + \cos\theta = 4 - 4\cos\theta \quad\Rightarrow\quad \cos\theta = \frac{3}{5}$$

Con $\cos\theta = 0{,}6$, el ángulo es $\theta = 53^\circ$.

**Respuesta: $53^\circ$ (A).** La B sale de confundir $\cos\theta = 0{,}6$ con $\operatorname{sen}\theta = 0{,}6$.
@fast
En un rombo las diagonales son perpendiculares y se cortan en su punto medio, y la diagonal mayor $R$ parte el ángulo $\theta$ en dos. En el triángulo rectángulo que queda: $\tan\dfrac{\theta}{2} = \dfrac{D/2}{R/2} = \dfrac{1}{2}$, y ese es el notable $\dfrac{53^\circ}{2}$. Entonces $\theta = 53^\circ$. **Respuesta: (A).**

@ejercicio
id: f1-vectores-r03
tema: f1-vectores
nivel: 6
@q
Se sabe que $|\vec{A}| = 3$, $|\vec{B}| = 5$ y $|\vec{A} - \vec{B}| = 7$. Calcula $|2\vec{A} + \vec{B}|$.
@opts
A) $\sqrt{19}$
B) 11
C) $\sqrt{91}$
D) 7
E) $\sqrt{31}$
@ans E
@idea
Combina dos ideas: con la fórmula de la diferencia (tarjeta «Resultante máxima, mínima y diferencia de vectores») se halla el ángulo entre $\vec{A}$ y $\vec{B}$; luego, con el «Método del paralelogramo», se suma $2\vec{A}$ (mismo ángulo, módulo doble) con $\vec{B}$.
@pista
Primero halla $\cos\theta$ con el dato de la diferencia. ¿Cambia el ángulo si duplicas $\vec{A}$?
@trad
Esquema: $\vec{A}$ y $\vec{B}$ desde el mismo origen, con ángulo $\theta$ desconocido.

Ángulo, con la diferencia:

$$49 = 9 + 25 - 2(3)(5)\cos\theta \quad\Rightarrow\quad 30\cos\theta = -15 \quad\Rightarrow\quad \cos\theta = -\frac{1}{2},\ \ \theta = 120^\circ$$

$2\vec{A}$ tiene módulo 6 y la misma dirección que $\vec{A}$, así que forma $120^\circ$ con $\vec{B}$.

Paralelogramo con 6 y 5:

$$|2\vec{A} + \vec{B}| = \sqrt{36 + 25 + 2(6)(5)\left(-\tfrac{1}{2}\right)} = \sqrt{61 - 30} = \sqrt{31}$$

**Respuesta: $\sqrt{31}$ (E).** La A es $|\vec{A} + \vec{B}|$, la C sale de perder el signo del coseno y la B suma los módulos.
@fast
La terna 3, 5, 7 delata el ángulo sin cuentas: con $60^\circ$ la **suma** de 3 y 5 mide 7, así que si la **diferencia** mide 7 el ángulo es el suplemento, $120^\circ$. Luego $6^{2} + 5^{2} - 6 \cdot 5 = 31$. **Respuesta: $\sqrt{31}$ (E).**

@ejercicio
id: f1-vectores-r04
tema: f1-vectores
nivel: 6
@q
Un vector $\vec{A}$ de módulo 10 está fijo. Otro vector $\vec{B}$, de módulo 6, sale del mismo origen y puede girar libremente. ¿Cuál es el **mayor** ángulo que puede formar la resultante $\vec{A} + \vec{B}$ con el vector $\vec{A}$?
@opts
A) $30^\circ$
B) $45^\circ$
C) $53^\circ$
D) $37^\circ$
E) $60^\circ$
@ans D
@idea
Tarjeta «Método del polígono» unida a la geometría de la circunferencia: si colocas $\vec{B}$ en la punta de $\vec{A}$, al girar su punta recorre una circunferencia de radio 6. El ángulo es máximo cuando la resultante es **tangente** a esa circunferencia, y la tangente es perpendicular al radio.
@pista
Dibuja $\vec{A}$ y, en su punta, todas las posiciones posibles de $\vec{B}$. ¿Qué curva describe la punta de la resultante?
@trad
Esquema: $\vec{A}$ va de $O$ a $P$ (10 unidades). Por el método del polígono, $\vec{B}$ sale de $P$; como gira, su punta $T$ recorre la circunferencia de centro $P$ y radio 6. La resultante es $\overrightarrow{OT}$.

@fig {"t":"geo","pts":{"O":[0,0],"P":[10,0],"T":[6.4,4.8]},"circ":[{"c":"P","r":6,"dash":true}],"seg":[["O","P","force"],["P","T","force"],["O","T","arrow"]],"ang":[{"v":"O","a":"P","b":"T","t":"φ"},{"v":"T","a":"O","b":"P","right":true}],"txt":[{"at":[2.6,-0.8],"t":"A = 10"},{"at":[9.3,3],"t":"B = 6"},{"at":[2.5,3.1],"t":"R"}],"w":300}

El ángulo $\varphi$ entre $\overrightarrow{OT}$ y $\vec{A}$ crece mientras la recta $OT$ se acerca a tocar la circunferencia. Es máximo cuando $OT$ es **tangente**: ahí el radio $PT$ es perpendicular a $OT$, es decir, $\vec{B} \perp \vec{R}$.

En el triángulo rectángulo $OTP$ (recto en $T$), la hipotenusa es $OP = 10$ y el cateto opuesto a $\varphi$ es $PT = 6$:

$$\operatorname{sen}\varphi = \frac{6}{10} = 0{,}6 \quad\Rightarrow\quad \varphi = 37^\circ$$

**Respuesta: $37^\circ$ (D).** Ojo: si pones $\vec{B}$ perpendicular a $\vec{A}$ te sale $\tan\varphi = 0{,}6$, unos $31^\circ$, que **no** es el máximo. La C sale de usar el coseno en vez del seno.
@fast
En el punto de tangencia el triángulo es rectángulo con hipotenusa 10 y cateto 6: es el 6-8-10, o sea el 3-4-5 por 2. El ángulo opuesto al cateto menor es $37^\circ$, y la resultante mide 8. **Respuesta: $37^\circ$ (D).**
