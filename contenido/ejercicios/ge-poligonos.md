@ejercicio
id: ge-poligonos-r01
tema: ge-poligonos
nivel: 3
@q
ABCDE es un pentágono regular y sus diagonales $\overline{AC}$ y $\overline{BD}$ se cortan en P. ¿Cuánto mide el ángulo $x = \angle APB$?

@fig {"t":"geo","pts":{"A":[-4.76,1.55],"B":[-2.94,-4.05],"C":[2.94,-4.05],"D":[4.76,1.55],"E":[0,5],"P":[0,-1.91]},"seg":[["A","B"],["B","C"],["C","D"],["D","E"],["E","A"],["A","C","dash"],["B","D","dash"]],"ang":[{"v":"P","a":"A","b":"B","t":"x"}],"dots":["P"],"w":320}
@opts
A) 36°
B) 54°
C) 72°
D) 90°
E) 108°
@ans C
@idea
Tarjeta «Polígono regular: ángulos central, interior y exterior»: en el pentágono regular cada ángulo interior mide $\dfrac{180(5-2)}{5} = 108^\circ$. Los triángulos ABC y BCD son isósceles con ese ángulo en el vértice, lo que fija los ángulos en A y en B.
@pista
Halla $\angle BAC$ en el triángulo isósceles ABC y $\angle ABD$ en el triángulo isósceles BCD.
@trad
Cada ángulo interior vale $108^\circ$. En el triángulo isósceles ABC ($BA = BC$), $\angle BAC = \dfrac{180^\circ - 108^\circ}{2} = 36^\circ$.

En el triángulo isósceles BCD ($CB = CD$), $\angle CBD = 36^\circ$; luego $\angle ABD = 108^\circ - 36^\circ = 72^\circ$.

En el triángulo ABP: $x = 180^\circ - 36^\circ - 72^\circ = 72^\circ$.

**Respuesta: 72° (C).**
@fast
Cada lado del pentágono regular subtiende un arco de $72^\circ$ en la circunferencia circunscrita. El ángulo interior entre dos cuerdas mide la semisuma de los arcos que abarca él y su opuesto por el vértice: $x = \dfrac{72^\circ + 72^\circ}{2} = 72^\circ$. **Respuesta: 72° (C).**

@ejercicio
id: ge-poligonos-r02
tema: ge-poligonos
nivel: 5
@q
En el trapecio isósceles ABCD de bases $BC = 6$ y $AD = 14$, las diagonales son perpendiculares. ¿Cuánto mide la diagonal $\overline{AC}$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,10],"C":[10,10],"D":[14,0],"O":[7,7]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"ang":[{"v":"O","a":"D","b":"C","right":true}],"len":[["B","C","6"],["A","D","14"]],"tick":[["A","B",1],["C","D",1]],"dots":["O"],"w":360}
@opts
A) 10
B) $10\sqrt{2}$
C) $12\sqrt{2}$
D) 14
E) 20
@ans B
@idea
Tarjeta «Trapecio y base media»: la base media mide $\dfrac{BC + AD}{2}$. En un trapecio isósceles de diagonales perpendiculares, la altura es igual a la base media. Lo delata el par «isósceles + diagonales perpendiculares».
@pista
Las diagonales forman un triángulo rectángulo isósceles con cada base; la altura se obtiene sumando dos alturas.
@trad
Sea O la intersección de las diagonales. Por ser el trapecio isósceles, $OB = OC$ y $OA = OD$, y como $\angle BOC = 90^\circ$ el triángulo BOC es rectángulo isósceles con hipotenusa 6: su altura desde O vale $\dfrac{6}{2} = 3$.

De igual modo, la altura del triángulo AOD desde O vale $\dfrac{14}{2} = 7$.

La altura del trapecio es $h = 3 + 7 = 10$, que coincide con la base media $\dfrac{6 + 14}{2}$.

Por ser el trapecio isósceles, el pie de la altura trazada desde C está a $\dfrac{14 + 6}{2} = 10$ de A. Entonces $AC = \sqrt{10^2 + 10^2} = 10\sqrt{2}$.

**Respuesta: $10\sqrt{2}$ (B).**
@fast
Con diagonales perpendiculares, $h = \dfrac{B + b}{2} = 10$, y la diagonal forma $45^\circ$ con las bases, de modo que $AC = h\sqrt{2} = 10\sqrt{2}$. Comprobación con coordenadas: A(0; 0), C(10; 10) y D(14; 0), B(4; 10); $\overrightarrow{AC}\cdot\overrightarrow{BD} = 10\cdot 10 + 10\cdot(-10) = 0$. **Respuesta: $10\sqrt{2}$ (B).**

@ejercicio
id: ge-poligonos-r03
tema: ge-poligonos
nivel: 6
@q
En el paralelogramo ABCD se tiene $AB = 6$ y $AD = 10$. La bisectriz del ángulo A corta a $\overline{BC}$ en E y la bisectriz del ángulo D corta a $\overline{BC}$ en F. ¿Cuánto mide $\overline{EF}$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[3,5.2],"C":[13,5.2],"D":[10,0],"E":[9,5.2],"F":[7,5.2]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","E","dash"],["D","F","dash"]],"len":[["A","B","6"],["A","D","10"]],"tick":[["A","B",1],["C","D",1]],"dots":["E","F"],"w":380}
@opts
A) 6
B) 4
C) 3
D) 2
E) 1
@ans D
@idea
Tarjeta «Paralelogramo, rectángulo, rombo y cuadrado»: en un paralelogramo $BC \parallel AD$, de modo que la bisectriz de A forma con $\overline{BC}$ ángulos alternos iguales y el triángulo ABE resulta isósceles ($BE = AB$). Lo mismo vale en D ($CF = CD$). Los datos $AB$ y $AD$ bastan.
@pista
Demuestra que $BE = AB$ y que $CF = CD$, y luego compara $BE + CF$ con $BC$.
@trad
$\angle BEA = \angle EAD$ (alternos entre paralelas) y $\angle EAD = \angle BAE$ (bisectriz). Entonces el triángulo ABE es isósceles: $BE = AB = 6$.

Del mismo modo $\angle CFD = \angle FDA = \angle CDF$, así que $CF = CD = 6$.

Como $BC = AD = 10$ y $BE + CF = 12 > 10$, los puntos se superponen: $E$ y $F$ están a $6$ de B y de C respectivamente, y $BE + CF = BC + EF$.

$EF = 6 + 6 - 10 = 2$.

**Respuesta: 2 (D).**
@fast
$BE = AB = 6$ y $CF = CD = 6$. Si fuera $BE + CF < BC$ se restaría de $BC$; aquí se pasan, y la superposición es $6 + 6 - 10 = 2$. Con coordenadas ($A$ en el origen, $\angle A = 60^\circ$): $E(9; 3\sqrt{3})$ y $F(7; 3\sqrt{3})$, así que $EF = 2$. **Respuesta: 2 (D).**

@ejercicio
id: ge-poligonos-r04
tema: ge-poligonos
nivel: 6
@q
En un polígono regular de vértices consecutivos A, B, C, D, … se prolongan los lados $\overline{AB}$ y $\overline{DC}$ hasta cortarse en P, fuera del polígono, y se mide $\angle BPC = 140^\circ$. ¿Cuántas diagonales tiene el polígono?

@fig {"t":"geo","pts":{"A":[0,6],"B":[-2.05,5.64],"C":[-3.86,4.6],"D":[-5.2,3],"_v4":[-5.91,1.04],"_v5":[-5.91,-1.04],"_v6":[-5.2,-3],"_v7":[-3.86,-4.6],"_v8":[-2.05,-5.64],"_v9":[0,-6],"_v10":[2.05,-5.64],"_v11":[3.86,-4.6],"_v12":[5.2,-3],"_v13":[5.91,-1.04],"_v14":[5.91,1.04],"_v15":[5.2,3],"_v16":[3.86,4.6],"_v17":[2.05,5.64],"P":[-3.15,5.45]},"seg":[["A","B"],["B","C"],["C","D"],["D","_v4"],["_v4","_v5"],["_v5","_v6"],["_v6","_v7"],["_v7","_v8"],["_v8","_v9"],["_v9","_v10"],["_v10","_v11"],["_v11","_v12"],["_v12","_v13"],["_v13","_v14"],["_v14","_v15"],["_v15","_v16"],["_v16","_v17"],["_v17","A"],["B","P","dash"],["C","P","dash"]],"ang":[{"v":"P","a":"C","b":"B","t":"140°"}],"dots":["P"],"w":360}
@opts
A) 104
B) 119
C) 135
D) 152
E) 170
@ans C
@idea
Tarjeta «Polígono regular: ángulos central, interior y exterior»: al prolongar $\overline{AB}$ y $\overline{DC}$, los ángulos $\angle PBC$ y $\angle PCB$ son ángulos exteriores del polígono, iguales a $\dfrac{360^\circ}{n}$. Después se usa la tarjeta «Número de diagonales»: $\dfrac{n(n-3)}{2}$.
@pista
En el triángulo BPC los dos ángulos de la base son exteriores del polígono. Halla $n$.
@trad
El ángulo exterior del polígono regular es $e = \dfrac{360^\circ}{n}$. Los ángulos $\angle PBC$ y $\angle PCB$ valen $e$ cada uno (son suplementos de los interiores).

En el triángulo BPC: $140^\circ + 2e = 180^\circ$, luego $e = 20^\circ$ y $n = \dfrac{360}{20} = 18$.

Diagonales: $\dfrac{n(n-3)}{2} = \dfrac{18 \cdot 15}{2} = 135$.

**Respuesta: 135 (C).**
@fast
$180 - 140 = 40 = 2e$, así $e = 20^\circ$ y $n = 18$. Comprobación del interior: $180^\circ - 20^\circ = 160^\circ = \dfrac{180(18-2)}{18}$. Diagonales: $\dfrac{18 \cdot 15}{2} = 135$. **Respuesta: 135 (C).**
