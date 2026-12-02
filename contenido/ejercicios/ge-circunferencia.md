@ejercicio
id: ge-circunferencia-r01
tema: ge-circunferencia
nivel: 3
@q
El triángulo ABC tiene lados $AB = 14$, $BC = 15$ y $CA = 13$, y una circunferencia inscrita que toca a los lados en P (sobre $\overline{AB}$), Q (sobre $\overline{BC}$) y T (sobre $\overline{CA}$). ¿Cuánto mide $\overline{AT}$?

@fig {"t":"geo","pts":{"A":[8.4,11.2],"B":[0,0],"C":[15,0],"I":[8,4],"P":[4.8,6.4],"Q":[8,0],"T":[11.45,6.03]},"seg":[["A","B"],["B","C"],["C","A"],["I","P","dash"],["I","Q","dash"],["I","T","dash"]],"circ":[{"c":"I","r":4}],"len":[["A","B","14"],["B","C","15"],["C","A","13"]],"dots":["P","Q","T"],"w":360}
@opts
A) 5
B) 6
C) 7
D) 8
E) 9
@ans B
@idea
Tarjeta «Tangente y radio: las dos tangentes»: las dos tangentes trazadas desde un mismo punto exterior miden igual, así $AP = AT$, $BP = BQ$ y $CQ = CT$. Lo delata la circunferencia inscrita que toca a los tres lados.
@pista
Llama $x = AT$, $y = BQ$, $z = CQ$ y escribe cada lado como suma de dos de ellos.
@trad
Sean $AT = AP = x$, $BP = BQ = y$ y $CQ = CT = z$. Entonces $x + y = 14$, $y + z = 15$ y $x + z = 13$.

Sumando: $2(x + y + z) = 42$, luego $x + y + z = 21$.

$x = 21 - (y + z) = 21 - 15 = 6$.

**Respuesta: 6 (B).**
@fast
La tangente desde un vértice es el semiperímetro menos el lado opuesto: $s = \dfrac{14 + 15 + 13}{2} = 21$ y $AT = 21 - 15 = 6$. Comprobación: $BQ = 21 - 13 = 8$, $CT = 21 - 14 = 7$ y $6 + 8 = 14$. **Respuesta: 6 (B).**

@ejercicio
id: ge-circunferencia-r02
tema: ge-circunferencia
nivel: 5
@q
Un terreno tiene forma de trapecio rectángulo ABCD, con $\overline{AB}$ perpendicular a las bases $\overline{BC} = 4$ m y $\overline{AD} = 12$ m. Una pileta circular es tangente a los cuatro lados. ¿Cuál es su radio?

@fig {"t":"geo","pts":{"A":[0,0],"B":[0,6],"C":[4,6],"D":[12,0],"O":[3,3]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"circ":[{"c":"O","r":3}],"ang":[{"v":"A","a":"D","b":"B","right":true},{"v":"B","a":"A","b":"C","right":true}],"len":[["B","C","4"],["A","D","12"]],"dots":["O"],"w":380}
@opts
A) 1,5 m
B) 2 m
C) 2,4 m
D) 3 m
E) 4 m
@ans D
@idea
Tarjeta «Cuadrilátero circunscrito: Pitot y Poncelet»: en un cuadrilátero con circunferencia inscrita, $AB + CD = BC + AD$. Además, el lado $\overline{AB}$, perpendicular a las bases, es la altura y mide el diámetro, $2r$. Lo delata el «tangente a los cuatro lados».
@pista
Escribe $CD$ con Pitot en función de la altura $h = 2r$ y aplica Pitágoras con el desnivel $12 - 4 = 8$.
@trad
Sea $h = AB = 2r$ (distancia entre las bases paralelas, igual al diámetro). Por Pitot: $AB + CD = BC + AD$, es decir $h + CD = 16$ y $CD = 16 - h$.

El desnivel horizontal entre C y D es $12 - 4 = 8$; por Pitágoras $CD^2 = h^2 + 8^2$:

$$(16 - h)^2 = h^2 + 64 \;\Rightarrow\; 256 - 32h = 64 \;\Rightarrow\; h = 6.$$

Entonces $CD = 10$ (terna $6\text{-}8\text{-}10$) y $r = \dfrac{h}{2} = 3$ m.

**Respuesta: 3 m (D).**
@fast
En un trapecio rectángulo circunscrito, $r = \dfrac{BC \cdot AD}{BC + AD} = \dfrac{4 \cdot 12}{16} = 3$. Comprobación con coordenadas: centro $(3; 3)$ y la recta $CD$: $3x + 4y - 36 = 0$ está a $\dfrac{|9 + 12 - 36|}{5} = 3$ del centro. **Respuesta: 3 m (D).**

@ejercicio
id: ge-circunferencia-r03
tema: ge-circunferencia
nivel: 6
@q
Dos circunferencias de radios 4 y 9 son tangentes exteriormente y ambas son tangentes a una misma recta, en A y en B. Una tercera circunferencia, de radio $r$, está entre ellas y es tangente a la recta y a las dos circunferencias. ¿Cuánto mide $r$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"C":[4.8,0],"O1":[0,4],"O2":[12,9],"O3":[4.8,1.44],"_l":[-5,0],"_r":[18,0]},"seg":[["_l","_r"],["O1","A","dash"],["O2","B","dash"],["O3","C","dash"]],"circ":[{"c":"O1","r":4},{"c":"O2","r":9},{"c":"O3","r":1.44}],"len":[["O1","A","4"],["O2","B","9"],["O3","C","r"]],"dots":["A","B","C","O1","O2","O3"],"lab":{"O1":"O₁","O2":"O₂","O3":"O₃"},"w":380}
@opts
A) 1,2
B) 1,44
C) 1,8
D) 2
E) 2,25
@ans B
@idea
Tarjeta «Dos circunferencias: posiciones y tangente común»: si dos circunferencias de radios $R$ y $r$ son tangentes exteriores, la tangente común mide $2\sqrt{Rr}$. Se aplica tres veces (a cada par), porque las tres circunferencias se tocan de dos en dos y tocan a la misma recta.
@pista
Los tres puntos de tangencia con la recta están alineados: la distancia entre los extremos es la suma de las otras dos.
@trad
Las tangentes comunes sobre la recta valen: entre las de radios 4 y 9, $AB = 2\sqrt{4 \cdot 9} = 12$; entre 4 y $r$, $AC = 2\sqrt{4r} = 4\sqrt{r}$; entre $r$ y 9, $CB = 2\sqrt{9r} = 6\sqrt{r}$.

Como C está entre A y B: $AC + CB = AB$, luego $10\sqrt{r} = 12$ y $\sqrt{r} = 1{,}2$.

$r = 1{,}44$.

**Respuesta: 1,44 (B).**
@fast
Fórmula de las tres circunferencias sobre una recta: $\dfrac{1}{\sqrt{r}} = \dfrac{1}{\sqrt{4}} + \dfrac{1}{\sqrt{9}} = \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$, de modo que $\sqrt{r} = 1{,}2$. Comprobación: con centros $(0; 4)$, $(12; 9)$ y $(4{,}8; 1{,}44)$ las distancias son $13$, $5{,}44 = 4 + 1{,}44$ y $10{,}44 = 9 + 1{,}44$. **Respuesta: 1,44 (B).**

@ejercicio
id: ge-circunferencia-r04
tema: ge-circunferencia
nivel: 6
@q
El pentágono regular ABCDE está inscrito en una circunferencia y su lado mide $\sqrt{5} - 1$. ¿Cuánto mide la diagonal $\overline{AC}$?

@fig {"t":"geo","pts":{"A":[0,1.051],"B":[-1,0.325],"C":[-0.618,-0.851],"D":[0.618,-0.851],"E":[1,0.325],"_o":[0,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","E"],["E","A"],["A","C","dash"],["B","D","dash"]],"circ":[{"c":"_o","r":1.051}],"tick":[["A","B",1],["B","C",1],["C","D",1],["D","E",1],["E","A",1]],"len":[["A","B","√5 − 1"]],"w":340}
@opts
A) 1
B) $\sqrt{5}$
C) 2
D) $\sqrt{5} + 1$
E) 3
@ans C
@idea
Tarjeta «Cuadrilátero inscrito y teorema de Ptolomeo»: en el cuadrilátero inscrito ABCD, $AC \cdot BD = AB \cdot CD + BC \cdot AD$. Al ser un pentágono regular, los lados $AB = BC = CD = a$ son iguales y las dos diagonales $AC = BD = d$ también; el cuarto lado del cuadrilátero, $\overline{AD}$, es otra diagonal.
@pista
Aplica Ptolomeo al cuadrilátero ABCD y reconoce que $AD$ es también una diagonal.
@trad
En el cuadrilátero inscrito ABCD: $AB = BC = CD = a$ y $AC = BD = AD = d$ (las tres son diagonales del pentágono). Ptolomeo: $AC \cdot BD = AB \cdot CD + BC \cdot AD$, es decir

$$d^2 = a^2 + a\,d.$$

Con $a = \sqrt{5} - 1$: $d^2 - (\sqrt{5} - 1)d - (6 - 2\sqrt{5}) = 0$. Se comprueba que $d = 2$ la satisface: $4 - 2\sqrt{5} + 2 - 6 + 2\sqrt{5} = 0$. La otra raíz es negativa, luego $d = 2$.

**Respuesta: 2 (C).**
@fast
De $d^2 = a^2 + ad$ sale $d = a\cdot\dfrac{1 + \sqrt{5}}{2}$ (razón áurea). Entonces $d = (\sqrt{5} - 1)\cdot\dfrac{\sqrt{5} + 1}{2} = \dfrac{5 - 1}{2} = 2$. Comprobación con el radio: $R = \dfrac{a}{2\,\text{sen}\,36^\circ} \approx 1{,}0515$ y $AC = 2R\,\text{sen}\,72^\circ \approx 2{,}000$. **Respuesta: 2 (C).**
