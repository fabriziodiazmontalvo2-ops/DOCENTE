@ejercicio
id: tr-agudos-r01
tema: tr-agudos
nivel: 3
@q
Una escalera de $15$ m está apoyada en una pared vertical y forma $53^\circ$ con el suelo. Luego se la inclina hasta que forma $37^\circ$ con el suelo, sin que su extremo inferior deje de estar en el piso ni su extremo superior de tocar la pared. ¿Cuántos metros se alejó el pie de la escalera de la pared?

@fig {"t":"geo","pts":{"O":[0,0],"P":[0,12],"Q":[0,9],"B":[9,0],"C":[12,0]},"seg":[["O","P"],["O","C"],["P","B"],["Q","C","dash"]],"ang":[{"v":"B","a":"P","b":"O","t":"53°"},{"v":"C","a":"Q","b":"O","t":"37°"}],"len":[["P","B","15"]],"w":300}
@opts
A) $2$ m
B) $4$ m
C) $5$ m
D) $3$ m
E) $6$ m
@ans D
@idea
Tarjeta «Triángulos rectángulos notables»: con $53^\circ$ y $37^\circ$ el triángulo es el $3$-$4$-$5$ (hipotenusa $15 = 5\cdot 3$). La distancia de la base a la pared es el cateto adyacente al ángulo con el suelo, que se calcula con $\cos$ en cada posición.
@pista
En cada posición la escalera es la hipotenusa $15$; el pie queda a $15\cos\alpha$ de la pared.
@trad
Con $53^\circ$: el pie está a $15\cos 53^\circ = 15\cdot\dfrac{3}{5} = 9$ m de la pared.

Con $37^\circ$: el pie está a $15\cos 37^\circ = 15\cdot\dfrac{4}{5} = 12$ m de la pared.

Se alejó $12 - 9 = 3$ m.

**Respuesta: $3$ m (D).**
@fast
Triángulo $3$-$4$-$5$ con factor $3$: catetos $9$ y $12$. El pie pasa de $9$ m a $12$ m: $3$ m. **Respuesta: $3$ m (D).**

@ejercicio
id: tr-agudos-r02
tema: tr-agudos
nivel: 5
@q
Dos edificios están en un terreno plano. El edificio $A$ mide $12$ m. Desde el pie de $A$ se ve la azotea del edificio $B$ con un ángulo de elevación de $53^\circ$ y, desde la azotea de $A$, la azotea de $B$ con un ángulo de elevación de $45^\circ$. ¿Qué altura tiene el edificio $B$?

@fig {"t":"geo","pts":{"A":[0,0],"C":[0,12],"B":[36,0],"T":[36,48],"_H":[36,12]},"seg":[["A","C"],["A","B"],["B","T"],["A","T","dash"],["C","T","dash"],["C","_H","dash"]],"ang":[{"v":"A","a":"B","b":"T","t":"53°"},{"v":"C","a":"_H","b":"T","t":"45°"}],"w":300}
@opts
A) $36$ m
B) $60$ m
C) $48$ m
D) $24$ m
E) $40$ m
@ans C
@idea
Tarjeta «Ángulos verticales: elevación y depresión»: la misma distancia horizontal $d$ entre los edificios aparece en dos triángulos rectángulos. Con $53^\circ$ el cateto vertical es $\dfrac{4}{3}d$ y con $45^\circ$ (desde $C$) es $d$, medido desde una altura $12$ m más arriba.
@pista
Si $H$ es la altura de $B$ y $d$ la distancia entre edificios: $H = d\tan 53^\circ$ y $H - 12 = d\tan 45^\circ$.
@trad
Sea $d$ la distancia entre los edificios y $H$ la altura de $B$.

Desde el pie de $A$: $H = d\tan 53^\circ = \dfrac{4}{3}d$.

Desde la azotea de $A$ el desnivel es $H - 12$ y $\tan 45^\circ = 1$, luego $H - 12 = d$.

Restando: $\dfrac{4}{3}d - d = 12 \Rightarrow \dfrac{d}{3} = 12 \Rightarrow d = 36$ m.

Entonces $H = d + 12 = 48$ m.

**Respuesta: $48$ m (C).**
@fast
Con $45^\circ$ la altura sobre $A$ es igual a $d$; con $53^\circ$ la altura total es $\dfrac{4}{3}d$. La diferencia entre ambas es la altura de $A$: $\dfrac{d}{3} = 12$, $d = 36$ y $H = 48$ m. **Respuesta: $48$ m (C).**

@ejercicio
id: tr-agudos-r03
tema: tr-agudos
nivel: 6
@q
En el triángulo $ABC$, recto en $B$, se inscribe el cuadrado $BDEF$ de lado $12$, con $D$ en $\overline{AB}$, $F$ en $\overline{BC}$ y $E$ en $\overline{AC}$. Si $\tan A = \dfrac{3}{4}$, calcula $AC$.

@fig {"t":"geo","pts":{"B":[0,0],"A":[0,28],"C":[21,0],"D":[0,12],"E":[12,12],"F":[12,0]},"seg":[["A","B"],["B","C"],["C","A"],["D","E"],["E","F"]],"fill":[["B","D","E","F"]],"len":[["B","D","12"]],"w":280}
@opts
A) $30$
B) $35$
C) $40$
D) $28$
E) $37$
@ans B
@idea
Tarjeta «Resolución de triángulos rectángulos»: el cuadrado deja dos triángulos rectángulos menores, $ADE$ y $EFC$, cuyos catetos de $12$ se relacionan con los otros catetos mediante $\tan A$ y $\tan C = \cot A$. Hay que reconocer que $DE \parallel BC$ y $EF \parallel AB$.
@pista
En $\triangle ADE$: $\tan A = \dfrac{DE}{AD}$. En $\triangle EFC$: $\tan C = \dfrac{EF}{FC}$ y $\tan C = \dfrac{1}{\tan A}$.
@trad
En $\triangle ADE$ (recto en $D$): $\tan A = \dfrac{DE}{AD} \Rightarrow \dfrac{3}{4} = \dfrac{12}{AD} \Rightarrow AD = 16$. Luego $AB = AD + DB = 16 + 12 = 28$.

Como $A + C = 90^\circ$, $\tan C = \dfrac{4}{3}$. En $\triangle EFC$ (recto en $F$): $\tan C = \dfrac{EF}{FC} \Rightarrow \dfrac{4}{3} = \dfrac{12}{FC} \Rightarrow FC = 9$. Luego $BC = 12 + 9 = 21$.

$AC = \sqrt{28^2 + 21^2} = \sqrt{784 + 441} = \sqrt{1225} = 35$.

**Respuesta: $35$ (B).**
@fast
$\tan A = \dfrac{3}{4}$ indica el triángulo $3$-$4$-$5$: $AB = 4k$, $BC = 3k$, $AC = 5k$. El cuadrado de lado $s$ en la esquina recta cumple $s = \dfrac{AB\cdot BC}{AB + BC} = \dfrac{12k^2}{7k} = \dfrac{12k}{7}$. Con $s = 12$, $k = 7$ y $AC = 5\cdot 7 = 35$. **Respuesta: $35$ (B).**

@ejercicio
id: tr-agudos-r04
tema: tr-agudos
nivel: 6
@q
Calcula
$$E = \frac{\operatorname{sen}1^\circ + \operatorname{sen}2^\circ + \cdots + \operatorname{sen}89^\circ}{\cos 1^\circ + \cos 2^\circ + \cdots + \cos 89^\circ} + \tan 1^\circ\cdot\tan 2^\circ\cdots\tan 89^\circ + \left(\operatorname{sen}^2 1^\circ + \operatorname{sen}^2 2^\circ + \cdots + \operatorname{sen}^2 89^\circ\right)$$
@opts
A) $44{,}5$
B) $45{,}5$
C) $47$
D) $90$
E) $46{,}5$
@ans E
@idea
Tarjeta «Razones recíprocas y de ángulos complementarios»: $\operatorname{sen}\alpha = \cos(90^\circ - \alpha)$ y $\tan\alpha\cdot\tan(90^\circ - \alpha) = 1$. Los ángulos $1^\circ, \dots, 89^\circ$ se emparejan $k^\circ$ con $(90 - k)^\circ$, y solo el $45^\circ$ queda solo.
@pista
Escribe el denominador al revés: $\cos 89^\circ + \cos 88^\circ + \cdots + \cos 1^\circ$, y compara término a término con el numerador.
@trad
**Primer sumando.** $\cos k^\circ = \operatorname{sen}(90 - k)^\circ$, así que el denominador tiene los mismos sumandos que el numerador, en otro orden: el cociente vale $1$.

**Segundo sumando.** Los factores se emparejan: $\tan k^\circ\cdot\tan(90 - k)^\circ = 1$ (44 parejas) y queda $\tan 45^\circ = 1$. El producto vale $1$.

**Tercer sumando.** $\operatorname{sen}^2 k^\circ + \operatorname{sen}^2(90 - k)^\circ = \operatorname{sen}^2k^\circ + \cos^2k^\circ = 1$. Hay $44$ parejas y queda $\operatorname{sen}^2 45^\circ = \dfrac{1}{2}$: la suma es $44{,}5$.

$E = 1 + 1 + 44{,}5 = 46{,}5$.

**Respuesta: $46{,}5$ (E).**
@fast
Cada bloque se resuelve por complementarios: cociente $= 1$, producto $= 1$, suma de cuadrados $= 44 + \dfrac{1}{2}$. Total $1 + 1 + 44{,}5 = 46{,}5$. Error común: contar $45$ parejas ($89$ términos no se agrupan en pares exactos; el $45^\circ$ sobra). **Respuesta: $46{,}5$ (E).**
