@ejercicio
id: ge-areas-p01
tema: ge-areas
nivel: 4
pred: 2027-I
@q
ABCD es un cuadrado de lado 6 y la semicircunferencia, interior al cuadrado, tiene diámetro $\overline{AD}$. La diagonal $\overline{BD}$ corta a la semicircunferencia en P. Calcula el área de la región sombreada.

@fig {"t":"geo","pts":{"_O":[3,0],"A":[0,0],"B":[0,6],"C":[6,6],"D":[6,0],"P":[3,3],"_s0":[3,3],"_s1":[2.608,2.974],"_s2":[2.224,2.898],"_s3":[1.852,2.772],"_s4":[1.5,2.598],"_s5":[1.174,2.38],"_s6":[0.879,2.121],"_s7":[0.62,1.826],"_s8":[0.402,1.5],"_s9":[0.228,1.148],"_s10":[0.102,0.776],"_s11":[0.026,0.392],"_s12":[0,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["B","D"]],"arc":[{"c":"_O","r":3,"a0":0,"a1":180}],"shade":[["A","B","P","_s1","_s2","_s3","_s4","_s5","_s6","_s7","_s8","_s9","_s10","_s11"]],"len":[["A","D","6"]],"w":260}
@opts
A) $\dfrac{9}{4}(4 - \pi)$
B) $\dfrac{9}{4}(6 - \pi)$
C) $\dfrac{9}{4}(\pi - 2)$
D) $\dfrac{9}{4}(8 - \pi)$
E) $\dfrac{9}{2}(4 - \pi)$
@ans B
@idea
Ubica P: el ángulo APD está inscrito en la semicircunferencia ($90^\circ$) y $\angle ADB = 45^\circ$, así que P es el **punto medio del arco** AD. La región sombreada es el **triángulo ABP menos el segmento circular** comprendido entre la cuerda $\overline{AP}$ y el arco AP.
@pista
Si O es el centro de la semicircunferencia, ¿cuánto mide $\angle AOP$? El segmento circular es un cuarto de círculo menos el triángulo AOP.
@trad
$m\angle APD = 90^\circ$ (abarca el diámetro) y $m\angle ADP = 45^\circ$ (diagonal del cuadrado): el triángulo APD es rectángulo isósceles. Con O, punto medio de $\overline{AD}$, se tiene $\overline{OP} \perp \overline{AD}$ y $OP = 3$. Así, P está a 3 unidades de $\overline{AB}$.

Área del triángulo ABP (base $AB = 6$, altura 3):

$$\frac{6 \cdot 3}{2} = 9$$

Segmento circular AP: sector AOP de $90^\circ$ y radio 3, menos el triángulo AOP:

$$\frac{\pi \cdot 3^2}{4} - \frac{3 \cdot 3}{2} = \frac{9\pi}{4} - \frac{9}{2}$$

Región sombreada:

$$9 - \left(\frac{9\pi}{4} - \frac{9}{2}\right) = \frac{27}{2} - \frac{9\pi}{4} = \frac{9}{4}(6 - \pi)$$

**Respuesta: $\dfrac{9}{4}(6 - \pi)$ (B).**

@ejercicio
id: ge-areas-p02
tema: ge-areas
nivel: 4
pred: 2027-I
@q
Un terreno rectangular ABCD de 60 m por 40 m, ubicado en Chupaca, está valorizado en S/ 240 000. M es el punto medio de $\overline{BC}$ y N es el punto de $\overline{CD}$ tal que $CN = 2 \cdot ND$. Si el precio de cada parte es proporcional a su área, ¿cuánto vale la parte triangular AMN?

@fig {"t":"geo","pts":{"A":[0,0],"B":[60,0],"C":[60,40],"D":[0,40],"M":[60,20],"N":[20,40]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","M"],["M","N"],["N","A"]],"shade":[["A","M","N"]],"tick":[["B","M",1],["M","C",1]],"len":[["A","B","60 m"],["D","A","40 m"],["D","N","a"],["N","C","2a"]],"w":320}
@opts
A) S/ 60 000
B) S/ 80 000
C) S/ 120 000
D) S/ 90 000
E) S/ 100 000
@ans E
@idea
El área del triángulo AMN se obtiene **por diferencia**: al rectángulo se le restan los tres triángulos rectángulos que lo rodean (ABM, MCN y NDA). Como el precio es proporcional al área, el valor de AMN es la misma **fracción** del precio total.
@pista
Halla BM, MC, CN y ND; luego calcula las áreas de ABM, MCN y NDA (cada una es la mitad del producto de sus catetos).
@trad
Área del terreno: $60 \cdot 40 = 2400$ m². Como $CD = 60$ y $CN = 2 \cdot ND$: $ND = 20$ y $CN = 40$. Además $BM = MC = 20$.

$$[ABM] = \frac{60 \cdot 20}{2} = 600, \qquad [MCN] = \frac{20 \cdot 40}{2} = 400, \qquad [NDA] = \frac{20 \cdot 40}{2} = 400$$

$$[AMN] = 2400 - 600 - 400 - 400 = 1000 \text{ m}^2$$

Esa parte es $\dfrac{1000}{2400} = \dfrac{5}{12}$ del terreno. Su valor:

$$\frac{5}{12} \cdot 240\,000 = 100\,000$$

**Respuesta: S/ 100 000 (E).**
@fast
Si S es el área del rectángulo: $[ABM] = \dfrac{S}{4}$, $[MCN] = \dfrac{1}{2} \cdot \dfrac{BC}{2} \cdot \dfrac{2\,CD}{3} = \dfrac{S}{6}$ y $[NDA] = \dfrac{1}{2} \cdot \dfrac{CD}{3} \cdot BC = \dfrac{S}{6}$. Entonces $[AMN] = S - \dfrac{7S}{12} = \dfrac{5S}{12}$, y el valor es $\dfrac{5}{12}(240\,000) = 100\,000$ soles.
