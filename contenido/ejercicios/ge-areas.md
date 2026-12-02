@ejercicio
id: ge-areas-r01
tema: ge-areas
nivel: 3
@q
Los puntos E, F, G y H son los puntos medios de los lados del cuadrado ABCD, de lado 8. En el cuadrado EFGH se inscribe un círculo. ¿Cuál es el área de la región comprendida entre el cuadrado EFGH y el círculo?

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,8],"D":[0,8],"E":[4,0],"F":[8,4],"G":[4,8],"H":[0,4],"O":[4,4]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["E","F"],["F","G"],["G","H"],["H","E"]],"circ":[{"c":"O","r":2.83}],"tick":[["A","E",1],["E","B",1],["B","F",2],["F","C",2],["C","G",3],["G","D",3],["D","H",4],["H","A",4]],"len":[["A","B","8"]],"dots":["O"],"w":320}
@opts
A) $8(4 - \pi)$
B) $16(4 - \pi)$
C) $8(\pi - 2)$
D) $32 - 4\pi$
E) $4(4 - \pi)$
@ans A
@idea
Tarjeta «Regiones sombreadas»: el área pedida es una resta, (área del cuadrado EFGH) − (área del círculo inscrito). Antes, con la tarjeta «Área de los cuadriláteros», hay que hallar el lado de EFGH: sus vértices son puntos medios, así que EFGH es un cuadrado de diagonal $8$.
@pista
El lado de EFGH es la hipotenusa de un triángulo rectángulo de catetos 4 y 4. El radio del círculo inscrito es la mitad de ese lado.
@trad
El lado de EFGH es $EF = \sqrt{4^2 + 4^2} = 4\sqrt{2}$, luego su área es $(4\sqrt{2})^2 = 32$. (También es la mitad del área de ABCD: $\dfrac{64}{2} = 32$.)

El círculo inscrito tiene radio $r = \dfrac{EF}{2} = 2\sqrt{2}$ y área $\pi r^2 = 8\pi$.

Región pedida: $32 - 8\pi = 8(4 - \pi)$.

**Respuesta: $8(4 - \pi)$ (A).**
@fast
El cuadrado de vértices en los puntos medios tiene la mitad del área: $\dfrac{64}{2} = 32$. Su círculo inscrito ocupa la fracción $\dfrac{\pi}{4}$ de él: $\dfrac{\pi}{4}\cdot 32 = 8\pi$. Resta: $32 - 8\pi = 8(4 - \pi)$. **Respuesta: $8(4 - \pi)$ (A).**

@ejercicio
id: ge-areas-r02
tema: ge-areas
nivel: 5
@q
ABCD es un paralelogramo de $120\ \text{m}^2$ de área. M es el punto medio de $\overline{BC}$ y N es el punto medio de $\overline{CD}$. ¿Cuál es el área, en m², del triángulo AMN?

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,6],"C":[24,6],"D":[20,0],"M":[14,6],"N":[22,3]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","M"],["M","N"],["N","A"]],"shade":[["A","M","N"]],"tick":[["B","M",1],["M","C",1],["C","N",2],["N","D",2]],"w":400}
@opts
A) 30
B) 40
C) 45
D) 48
E) 60
@ans C
@idea
Tarjeta «Relación entre áreas»: un triángulo y un paralelogramo con la misma base y altura tienen áreas en razón $1:2$, y un triángulo con la misma altura pero base mitad tiene la mitad del área. Lo delatan los puntos medios M y N: el triángulo AMN se obtiene **restando** al paralelogramo tres triángulos cuyas áreas son fracciones simples de $120$.
@pista
Resta del paralelogramo los triángulos ABM, ADN y MCN.
@trad
Sea $S = 120$.

Triángulo ABM: base $BM = \dfrac{BC}{2}$ y la altura es la del paralelogramo, así que su área es $\dfrac{1}{2}\cdot\dfrac{BC}{2}\cdot h = \dfrac{S}{4} = 30$.

Triángulo ADN: base $DN = \dfrac{CD}{2}$ y la altura sobre $\overline{CD}$ es la del paralelogramo, igual que antes: $\dfrac{S}{4} = 30$.

Triángulo MCN: tiene lados $CM = \dfrac{BC}{2}$ y $CN = \dfrac{CD}{2}$, o sea la cuarta parte del triángulo BCD en área: $\dfrac{1}{4}\cdot\dfrac{S}{2} = \dfrac{S}{8} = 15$.

Área de AMN $= 120 - 30 - 30 - 15 = 45$.

**Respuesta: 45 (C).**
@fast
El triángulo AMN ocupa siempre $\dfrac{3}{8}$ del paralelogramo cuando M y N son puntos medios: $\dfrac{3}{8}\cdot 120 = 45$. Comprobación con coordenadas: $A(0; 0)$, $M(14; 6)$, $N(22; 3)$ dan $\dfrac{|14\cdot 3 - 6\cdot 22|}{2} = 45$. **Respuesta: 45 (C).**

@ejercicio
id: ge-areas-r03
tema: ge-areas
nivel: 6
@q
Sobre los catetos de un triángulo rectángulo de catetos 6 m y 8 m se construyen, hacia afuera, dos semicírculos. La circunferencia circunscrita al triángulo deja fuera de ella dos regiones de los semicírculos (las «lúnulas» de la figura). ¿Cuál es la suma de las áreas de esas dos lúnulas, en m²?

@fig {"t":"geo","pts":{"C":[0,0],"A":[0,6],"B":[8,0],"O":[4,3],"_m1":[0,3],"_m2":[4,0]},"seg":[["A","B"],["A","C"],["C","B"]],"circ":[{"c":"O","r":5}],"arc":[{"c":"_m1","r":3,"a0":90,"a1":270},{"c":"_m2","r":4,"a0":180,"a1":360}],"ang":[{"v":"C","a":"B","b":"A","right":true}],"len":[["A","C","6"],["C","B","8"]],"dots":["O"],"w":380,"cap":"Semicírculos sobre los catetos y circunferencia circunscrita"}
@opts
A) 12
B) 24
C) $12\pi$
D) $12{,}5\pi - 24$
E) 48
@ans B
@idea
Tarjeta «Regiones sombreadas»: cuando una región se arma sumando y restando círculos y triángulos, conviene escribir cada área como combinación de áreas conocidas y ver qué se cancela. Además, por la tarjeta «Círculo, sector, corona y segmento», el semicírculo sobre la hipotenusa (diámetro del círculo circunscrito) cumple $\dfrac{\pi}{2}\left(\dfrac{c}{2}\right)^2 = \dfrac{\pi}{2}\left[\left(\dfrac{a}{2}\right)^2 + \left(\dfrac{b}{2}\right)^2\right]$ por Pitágoras.
@pista
Compara: (semicírculo en un cateto + semicírculo en el otro) frente a (semicírculo sobre la hipotenusa). El triángulo aparece al comparar.
@trad
Los catetos miden 6 y 8, la hipotenusa mide 10 y el círculo circunscrito tiene radio 5 (la hipotenusa es su diámetro). Los semicírculos sobre los catetos tienen radios 3 y 4, y por Pitágoras

$$\dfrac{\pi\cdot 3^2}{2} + \dfrac{\pi\cdot 4^2}{2} = \dfrac{25\pi}{2} = \dfrac{\pi\cdot 5^2}{2},$$

que es la mitad del círculo circunscrito.

La mitad del círculo circunscrito del lado del vértice recto se descompone en el triángulo y los dos segmentos circulares $S_1$ y $S_2$ que quedan sobre los catetos: $\dfrac{25\pi}{2} = 24 + S_1 + S_2$ (donde 24 es el área del triángulo, $\tfrac{6\cdot 8}{2}$).

Cada semicírculo sobre un cateto se descompone en su segmento y su lúnula: $\dfrac{25\pi}{2} = (S_1 + S_2) + (L_1 + L_2)$.

Igualando: $L_1 + L_2 = 24$.

**Respuesta: 24 (B).**
@fast
Lúnulas de Hipócrates: en un triángulo rectángulo, las dos lúnulas sobre los catetos suman exactamente el área del triángulo, sin $\pi$. Aquí $\dfrac{6 \cdot 8}{2} = 24$. Comprobación numérica (integrando el área fuera de la circunferencia de radio 5 dentro de los dos semicírculos): $24{,}00$. **Respuesta: 24 (B).**

@ejercicio
id: ge-areas-r04
tema: ge-areas
nivel: 6
@q
En un cuadrado ABCD de lado 12 se une cada vértice con los puntos medios de los dos lados opuestos (los que no pasan por ese vértice). Las ocho rectas trazadas encierran en el centro un octógono. ¿Cuál es el área del octógono?

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"C":[12,12],"D":[0,12],"E":[6,0],"F":[12,6],"G":[6,12],"H":[0,6]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","F","dash"],["A","G","dash"],["B","G","dash"],["B","H","dash"],["C","H","dash"],["C","E","dash"],["D","E","dash"],["D","F","dash"]],"dots":["E","F","G","H"],"len":[["A","B","12"]],"w":340,"cap":"Cada vértice se une con los puntos medios de los dos lados opuestos"}
@opts
A) 16
B) 18
C) 20
D) 24
E) 30
@ans D
@idea
Tarjeta «Relación entre áreas» (el octógono es la parte central que queda al restar regiones triangulares) y, de la geometría analítica, la tarjeta «Distancia de un punto a una recta y área de un polígono»: con A en el origen, las ocho rectas tienen ecuaciones sencillas y el área del octógono sale por coordenadas. Lo delata la figura con rectas concurrentes de a dos que no tiene lados paralelos a medir.
@pista
Halla los vértices cortando rectas vecinas, por ejemplo la de A a (12; 6) con la de B a (0; 6); por simetría hay solo dos clases de vértices.
@trad
Con A(0; 0), B(12; 0), C(12; 12), D(0; 12) y puntos medios (6; 0), (12; 6), (6; 12), (0; 6), las rectas son del tipo $y = \dfrac{x}{2}$, $y = 2x$, $y = \dfrac{12 - x}{2}$, $y = 12 - 2x$ y sus simétricas.

Vértices del octógono: la recta de A a (12; 6), $y = \dfrac{x}{2}$, corta a la de B a (0; 6), $y = \dfrac{12 - x}{2}$, en $(6; 3)$. Esta última corta a la de D a (6; 0), $y = 12 - 2x$, en $(4; 4)$. Por simetría (del cuadrado) los ocho vértices son, en orden: $(6; 3)$, $(8; 4)$, $(9; 6)$, $(8; 8)$, $(6; 9)$, $(4; 8)$, $(3; 6)$ y $(4; 4)$.

Área por coordenadas: los productos cruzados $x_i y_{i+1} - x_{i+1} y_i$ son $0, 12, 24, 24, 12, 0, -12, -12$, cuya suma es $48$. Área $= \dfrac{48}{2} = 24$.

**Respuesta: 24 (D).**
@fast
El octógono central de este trazado ocupa siempre $\dfrac{1}{6}$ del cuadrado: $\dfrac{144}{6} = 24$. Comprobación numérica con los ocho vértices hallados: área $= 24$ (también se obtiene recortando el cuadrado con las ocho rectas). **Respuesta: 24 (D).**
