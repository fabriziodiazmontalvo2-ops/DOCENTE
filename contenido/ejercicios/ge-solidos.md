@ejercicio
id: ge-solidos-r01
tema: ge-solidos
nivel: 3
@q
Un prisma recto de base cuadrada tiene 4 cm de lado en la base y su diagonal mide 9 cm. ¿Cuál es su área total, en cm²?

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[5.2,0.8],"D":[1.2,0.8],"E":[0,7],"F":[4,7],"G":[5.2,7.8],"H":[1.2,7.8]},"seg":[["A","B"],["B","C"],["E","F"],["F","G"],["G","H"],["H","E"],["A","E"],["B","F"],["C","G"],["A","D","dash"],["D","C","dash"],["D","H","dash"],["A","G","accent"]],"k3":1,"len":[["A","B","4"],["A","G","9"]],"w":300}
@opts
A) 112
B) 128
C) 144
D) 152
E) 160
@ans C
@idea
Tarjeta «Prisma, paralelepípedo y cubo»: la diagonal de un paralelepípedo rectangular es $D = \sqrt{a^2 + b^2 + c^2}$ y el área total es $2(ab + ac + bc)$. El dato de la diagonal sirve para hallar la altura que falta.
@pista
Con $a = b = 4$ y $D = 9$, halla la altura $c$ antes de calcular el área.
@trad
$D^2 = a^2 + b^2 + c^2$: $81 = 16 + 16 + c^2$, luego $c^2 = 49$ y $c = 7$.

Área total: $2(ab + ac + bc) = 2(16 + 28 + 28) = 144\ \text{cm}^2$.

**Respuesta: 144 (C).**
@fast
Dos bases de $16$ cada una dan $32$; el área lateral es el perímetro de la base por la altura: $16 \cdot 7 = 112$. Total $32 + 112 = 144$. (La alternativa 112 es solo el área lateral.) **Respuesta: 144 (C).**

@ejercicio
id: ge-solidos-r02
tema: ge-solidos
nivel: 5
@q
Al desarrollar la superficie lateral de un cono recto se obtiene un sector circular de radio 10 cm y ángulo central $216^\circ$. ¿Cuál es el volumen del cono, en cm³?

@fig {"t":"geo","pts":{"O":[0,0],"P0":[10,0],"P1":[-8.09,-5.88]},"seg":[["O","P0"],["O","P1"]],"arc":[{"c":"O","r":10,"a0":0,"a1":216}],"ang":[{"v":"O","a":"P0","b":"P1","t":"216°"}],"len":[["O","P0","10"]],"dots":["O"],"w":300,"cap":"Desarrollo de la superficie lateral de un cono"}
@opts
A) $72\pi$
B) $96\pi$
C) $120\pi$
D) $144\pi$
E) $288\pi$
@ans B
@idea
Tarjeta «Cono»: al desarrollar la superficie lateral se obtiene un sector circular de radio $g$ (la generatriz) cuyo arco mide $2\pi r$. Con eso se halla el radio de la base, luego la altura por $g^2 = r^2 + h^2$, y por último el volumen $\dfrac{\pi r^2 h}{3}$.
@pista
El arco del sector es la circunferencia de la base: $\dfrac{216}{360}\cdot 2\pi\cdot 10 = 2\pi r$.
@trad
La generatriz es $g = 10$. El arco del sector mide $\dfrac{216}{360}\cdot 2\pi \cdot 10 = 12\pi$, y es la circunferencia de la base: $2\pi r = 12\pi$, de donde $r = 6$.

Altura: $h = \sqrt{10^2 - 6^2} = 8$ (terna $6\text{-}8\text{-}10$).

Volumen: $V = \dfrac{\pi \cdot 6^2 \cdot 8}{3} = 96\pi$.

**Respuesta: $96\pi$ (B).**
@fast
La razón $\dfrac{r}{g} = \dfrac{\text{ángulo}}{360^\circ} = \dfrac{216}{360} = \dfrac{3}{5}$. Entonces $r : h : g = 3 : 4 : 5$ y con $g = 10$ resulta $r = 6$ y $h = 8$; $V = \dfrac{\pi \cdot 36 \cdot 8}{3} = 96\pi$. **Respuesta: $96\pi$ (B).**

@ejercicio
id: ge-solidos-r03
tema: ge-solidos
nivel: 6
@q
Un cono equilátero (su generatriz es el doble del radio de la base) tiene un volumen de $72\pi\sqrt{3}$ cm³. Se inscribe en él una esfera, tangente a la base y a la superficie lateral. ¿Cuál es el volumen de la esfera, en cm³?

@fig {"t":"geo","pts":{"A":[-6,0],"B":[6,0],"V":[0,10.39],"O":[0,3.46],"M":[0,0]},"seg":[["A","B"],["A","V"],["B","V"],["V","M","dash"]],"circ":[{"c":"O","r":3.46}],"tick":[["A","V",1],["V","B",1],["A","B",1]],"len":[["A","B","2r"]],"dots":["O"],"lab":{"O":"O"},"w":320,"cap":"Corte por el eje: triángulo equilátero con la circunferencia inscrita"}
@opts
A) $18\pi\sqrt{3}$
B) $24\pi\sqrt{3}$
C) $32\pi\sqrt{3}$
D) $36\pi\sqrt{3}$
E) $108\pi\sqrt{3}$
@ans C
@idea
Dos tarjetas: «Cono» (en el cono equilátero, $g = 2r$ y $h = r\sqrt{3}$, y la sección por el eje es un triángulo equilátero) y «Esfera» ($V = \dfrac{4}{3}\pi R^3$). La esfera inscrita se ve en la sección como la circunferencia inscrita en ese triángulo equilátero, cuyo radio es $\dfrac{1}{3}$ de la altura.
@pista
Halla $r$ del cono con su volumen; luego el radio de la esfera es el inradio del triángulo equilátero de lado $2r$.
@trad
En el cono equilátero $h = \sqrt{(2r)^2 - r^2} = r\sqrt{3}$, así que $V = \dfrac{\pi r^2 \cdot r\sqrt{3}}{3} = \dfrac{\pi\sqrt{3}}{3}r^3 = 72\pi\sqrt{3}$. Entonces $r^3 = 216$ y $r = 6$, $h = 6\sqrt{3}$.

La sección por el eje es un triángulo equilátero de lado $12$ y altura $6\sqrt{3}$. La esfera inscrita corta a esa sección en la circunferencia inscrita, cuyo radio es un tercio de la altura: $R = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.

Volumen: $\dfrac{4}{3}\pi (2\sqrt{3})^3 = \dfrac{4}{3}\pi \cdot 24\sqrt{3} = 32\pi\sqrt{3}$.

**Respuesta: $32\pi\sqrt{3}$ (C).**
@fast
En un cono equilátero, $\dfrac{V_{\text{esfera inscrita}}}{V_{\text{cono}}} = \dfrac{4}{9}$ (lo mismo que la razón de las áreas totales). Entonces $\dfrac{4}{9}\cdot 72\pi\sqrt{3} = 32\pi\sqrt{3}$. Comprobación: con $r = 6$, $R = 2\sqrt{3}$ y el cono vale $72\pi\sqrt{3}$. **Respuesta: $32\pi\sqrt{3}$ (C).**

@ejercicio
id: ge-solidos-r04
tema: ge-solidos
nivel: 6
@q
Una esfera de radio 1 cm está inscrita en un tetraedro regular (es tangente a sus cuatro caras). ¿Cuál es el volumen del tetraedro, en cm³?

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[4,2],"V":[3.33,5.67],"_c":[3.33,1.92]},"seg":[["A","B"],["B","C"],["V","A"],["V","B"],["V","C"],["A","C","dash"]],"circ":[{"c":"_c","r":1.25,"dash":true}],"txt":[{"at":[3.33,-0.9],"t":"esfera inscrita: r = 1"}],"w":320}
@opts
A) $4\sqrt{3}$
B) $6\sqrt{3}$
C) $8\sqrt{2}$
D) $8\sqrt{3}$
E) $12\sqrt{3}$
@ans D
@idea
Tarjeta «Pirámide: altura, apotema y arista lateral» y «Problemas de llenado y de equivalencia»: el volumen de una pirámide es $\dfrac{1}{3}A_b\,h$, y el tetraedro se puede partir en cuatro pirámides con vértice en el centro de la esfera inscrita, cada una con altura igual al radio. Así aparece la relación entre el radio inscrito y la altura.
@pista
Compara $V = \dfrac{1}{3}\cdot(\text{base})\cdot h$ con la suma de las cuatro pirámides de altura $r = 1$.
@trad
Sea $B$ el área de cada cara (son iguales) y $h$ la altura del tetraedro. Su volumen es $\dfrac{1}{3}Bh$.

También es la suma de cuatro pirámides con vértice en el centro de la esfera, altura $r = 1$ y base una cara: $4\cdot\dfrac{1}{3}B\cdot 1$.

Igualando: $\dfrac{1}{3}Bh = \dfrac{4}{3}B$, luego $h = 4$.

Si $a$ es la arista, el pie de la altura es el centro de la cara, a $\dfrac{a\sqrt{3}}{3}$ de cada vértice, y $h^2 = a^2 - \dfrac{a^2}{3} = \dfrac{2a^2}{3}$. Entonces $16 = \dfrac{2a^2}{3}$, $a^2 = 24$ y $a = 2\sqrt{6}$.

Área de una cara: $\dfrac{a^2\sqrt{3}}{4} = 6\sqrt{3}$. Volumen: $\dfrac{1}{3}\cdot 6\sqrt{3}\cdot 4 = 8\sqrt{3}$.

**Respuesta: $8\sqrt{3}$ (D).**
@fast
En un tetraedro regular $r = \dfrac{h}{4}$, así $h = 4$. La arista sale de $h = a\sqrt{\dfrac{2}{3}}$: $a = 2\sqrt{6}$. $V = \dfrac{a^3\sqrt{2}}{12} = \dfrac{48\sqrt{6}\cdot\sqrt{2}}{12} = 4\sqrt{12} = 8\sqrt{3}$. Comprobación con coordenadas: $V = \dfrac{|\det|}{6} = 13{,}856 = 8\sqrt{3}$. **Respuesta: $8\sqrt{3}$ (D).**
