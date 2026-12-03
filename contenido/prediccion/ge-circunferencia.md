@ejercicio
id: ge-circunferencia-p01
tema: ge-circunferencia
nivel: 4
pred: 2027-I
@q
En la figura, $\overline{AC}$ es diámetro de la semicircunferencia y la recta CD es tangente a ella en C. El segmento $\overline{AD}$ corta a la semicircunferencia en B, y E es el punto medio de $\overline{AD}$. Si AE = 5 y BE = 1, calcula AC.

@fig {"t":"geo","pts":{"A":[0,0],"C":[6.325,0],"D":[6.325,7.746],"B":[2.53,3.098],"E":[3.162,3.873],"_O":[3.162,0]},"seg":[["A","C"],["A","D"],["C","D"]],"arc":[{"c":"_O","r":3.162,"a0":0,"a1":180}],"ang":[{"v":"C","a":"D","b":"A","right":true}],"tick":[["A","E",1],["E","D",1]],"len":[["E","D","5"],["B","E","1"]],"w":300}
@opts
A) 5
B) $2\sqrt{10}$
C) $2\sqrt{6}$
D) $2\sqrt{15}$
E) $\sqrt{10}$
@ans B
@idea
Hay dos ángulos rectos escondidos: $\angle ABC = 90^\circ$ (ángulo inscrito que abarca un diámetro) y $\angle ACD = 90^\circ$ (la tangente es perpendicular al diámetro en el punto de tangencia). Así, $\overline{CB}$ es la **altura relativa a la hipotenusa** del triángulo rectángulo ACD y vale la relación métrica $AC^2 = AB \cdot AD$.
@pista
Une B con C. ¿Cuánto mide el ángulo ABC? Luego mira el triángulo ACD.
@trad
Como E es punto medio: $AD = 2 \cdot AE = 10$. Además B está entre A y E: $AB = AE - BE = 5 - 1 = 4$.

$m\angle ABC = 90^\circ$ porque abarca el diámetro $\overline{AC}$; entonces $\overline{CB} \perp \overline{AD}$. También $m\angle ACD = 90^\circ$, porque la tangente en C es perpendicular al diámetro.

En el triángulo rectángulo ACD (recto en C), $\overline{CB}$ es la altura relativa a la hipotenusa. Cada cateto al cuadrado es igual a su proyección por la hipotenusa:

$$AC^2 = AB \cdot AD = 4 \cdot 10 = 40 \;\Rightarrow\; AC = 2\sqrt{10}$$

**Respuesta: $2\sqrt{10}$ (B).**

@ejercicio
id: ge-circunferencia-p02
tema: ge-circunferencia
nivel: 4
pred: 2027-I
@q
En la circunferencia de la figura, C es el punto medio del arco BD. Las cuerdas $\overline{AC}$ y $\overline{BD}$ se cortan en E. Si BC = 6 y CE = 4, calcula AE.

@fig {"t":"geo","pts":{"A":[-3.923,3.1],"B":[-4.8,-1.4],"C":[0,-5],"D":[4.8,-1.4],"E":[-1.744,-1.4],"_O":[0,0]},"circ":[{"c":"_O","r":5}],"seg":[["A","C"],["B","D"],["B","C"],["C","D"]],"tick":[["B","C",1],["C","D",1]],"len":[["B","C","6"],["C","E","4"]],"w":280}
@opts
A) 9
B) 4
C) 4,5
D) 5
E) 6
@ans D
@idea
Arcos iguales determinan **ángulos inscritos iguales**: $\angle CBD$ abarca el arco CD y $\angle CAB$ abarca el arco BC, que miden lo mismo. Con el ángulo C común, los triángulos CBE y CAB son **semejantes**.
@pista
Compara $m\angle CBD$ y $m\angle CAB$. ¿Qué arcos abarcan?
@trad
C es punto medio del arco BD, así que $\overset{\frown}{BC} = \overset{\frown}{CD}$. Por ángulos inscritos:

$$m\angle CBE = \frac{\overset{\frown}{CD}}{2} = \frac{\overset{\frown}{BC}}{2} = m\angle CAB$$

Los triángulos CBE y CAB tienen el ángulo C común y $\angle CBE \cong \angle CAB$: son semejantes (AA). Entonces

$$\frac{CB}{CA} = \frac{CE}{CB} \;\Rightarrow\; CB^2 = CE \cdot CA \;\Rightarrow\; 36 = 4 \cdot CA \;\Rightarrow\; CA = 9$$

Por lo tanto $AE = CA - CE = 9 - 4 = 5$.

**Respuesta: 5 (D).**

@ejercicio
id: ge-circunferencia-p03
tema: ge-circunferencia
nivel: 5
pred: 2027-I
@q
En la figura, $\overline{AB}$ es diámetro de la semicircunferencia de centro O. La circunferencia menor es tangente a $\overline{AB}$ en Q y es tangente interiormente a la semicircunferencia en T. Si AQ = 12 y QB = 4, calcula la distancia de T a $\overline{AB}$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[16,0],"O":[8,0],"Q":[12,0],"T":[14.4,4.8],"_H":[14.4,0],"_P":[12,3]},"seg":[["A","B"],["T","_H","dash"]],"arc":[{"c":"O","r":8,"a0":0,"a1":180}],"circ":[{"c":"_P","r":3}],"ang":[{"v":"_H","a":"B","b":"T","right":true}],"len":[["A","Q","12"],["Q","B","4"]],"dots":["T","Q","O"],"w":340}
@opts
A) 4,8
B) 6
C) 3
D) 5
E) 4
@ans A
@idea
En dos circunferencias **tangentes interiores**, los centros y el punto de tangencia están alineados y la distancia entre centros es $R - r$. Con el radio $\overline{PQ} \perp \overline{AB}$ se forma un triángulo rectángulo OQP que da $r$; luego la altura de T sale por **semejanza** (Thales) a lo largo del rayo OT.
@pista
Si P es el centro de la circunferencia menor, entonces O, P y T están alineados y $OP = R - r$. Aplica Pitágoras en el triángulo OQP.
@trad
$AB = 16$, así que $R = 8$ y $OQ = AQ - AO = 12 - 8 = 4$.

Sea P el centro de la circunferencia menor y $r$ su radio: $\overline{PQ} \perp \overline{AB}$ con $PQ = r$. Por la tangencia interior, O, P y T están alineados y $OP = 8 - r$.

Pitágoras en el triángulo OQP:

$$(8 - r)^2 = 4^2 + r^2 \;\Rightarrow\; 64 - 16r = 16 \;\Rightarrow\; r = 3, \qquad OP = 5$$

Sea H el pie de la perpendicular trazada desde T a $\overline{AB}$. Como $\overline{PQ} \parallel \overline{TH}$, los triángulos OQP y OHT son semejantes, con $OT = R = 8$:

$$\frac{TH}{PQ} = \frac{OT}{OP} \;\Rightarrow\; TH = \frac{3 \cdot 8}{5} = 4{,}8$$

**Respuesta: 4,8 (A).**
@fast
De $(R - r)^2 = OQ^2 + r^2$ sale $r = \dfrac{R^2 - OQ^2}{2R} = \dfrac{AQ \cdot QB}{AB} = \dfrac{12 \cdot 4}{16} = 3$. Luego $TH = \dfrac{r \cdot R}{R - r} = \dfrac{3 \cdot 8}{5} = 4{,}8$.

@ejercicio
id: ge-circunferencia-p04
tema: ge-circunferencia
nivel: 3
pred: 2027-I
@q
En un parque de Huancayo hay un jardín con forma de triángulo rectángulo: sus catetos miden $(x + 3)$ m y $3x$ m, y su hipotenusa, $(3x + 2)$ m. Dentro del jardín se construye una pileta circular de 3 m de radio, tangente a los tres lados. Calcula el perímetro del jardín.

@fig {"t":"geo","pts":{"A":[0,8],"B":[0,0],"C":[15,0],"_I":[3,3],"_M":[3,0]},"seg":[["A","B"],["B","C"],["C","A"],["_I","_M"]],"circ":[{"c":"_I","r":3}],"ang":[{"v":"B","a":"C","b":"A","right":true}],"len":[["B","A","x + 3"],["C","B","3x"],["A","C","3x + 2"],["_I","_M","3"]],"dots":["_I"],"w":340}
@opts
A) 36 m
B) 48 m
C) 30 m
D) 56 m
E) 40 m
@ans E
@idea
La pileta es la **circunferencia inscrita** en el triángulo rectángulo. El **teorema de Poncelet** dice que la suma de los catetos es igual a la hipotenusa más el doble del inradio: $a + b = c + 2r$.
@pista
Plantea Poncelet con $r = 3$ y despeja $x$.
@trad
Teorema de Poncelet:

$$(x + 3) + 3x = (3x + 2) + 2(3) \;\Rightarrow\; 4x + 3 = 3x + 8 \;\Rightarrow\; x = 5$$

Los lados miden 8 m, 15 m y 17 m (en efecto, $8^2 + 15^2 = 289 = 17^2$).

Perímetro: $8 + 15 + 17 = 40$ m.

**Respuesta: 40 m (E).**

@ejercicio
id: ge-circunferencia-p05
tema: ge-circunferencia
nivel: 4
pred: 2027-I
@q
ABCD es un cuadrado y la semicircunferencia, interior al cuadrado, tiene diámetro $\overline{AB}$. La recta trazada desde C es tangente a la semicircunferencia en T y corta a $\overline{AD}$ en E. Calcula $x$.

@fig {"t":"geo","pts":{"_M":[2,0],"A":[0,0],"B":[4,0],"C":[4,4],"D":[0,4],"E":[0,1],"T":[0.8,1.6]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["C","E"]],"arc":[{"c":"_M","r":2,"a0":0,"a1":180}],"ang":[{"v":"E","a":"C","b":"D","t":"x","r":26}],"dots":["T"],"labpos":{"T":"SE"},"w":280}
@opts
A) 37°
B) 45°
C) 53°
D) 60°
E) 30°
@ans C
@idea
Los lados $\overline{AD}$ y $\overline{BC}$ son perpendiculares al diámetro en sus extremos, así que son **tangentes** a la semicircunferencia en A y en B. Las **tangentes trazadas desde un punto exterior son iguales**: $CT = CB$ y $ET = EA$. Con Pitágoras en el triángulo EDC aparece un triángulo notable.
@pista
Toma el lado del cuadrado igual a $4a$ y llama $m = EA$. Expresa CE y ED en función de $a$ y $m$.
@trad
Sea $4a$ el lado del cuadrado y $EA = m$. Como $\overline{AD}$ y $\overline{BC}$ son tangentes en A y en B:

$$CT = CB = 4a, \qquad ET = EA = m$$

Entonces $CE = CT + TE = 4a + m$ y $ED = 4a - m$.

Pitágoras en el triángulo EDC, recto en D:

$$(4a + m)^2 = (4a)^2 + (4a - m)^2 \;\Rightarrow\; 16am = 16a^2 \;\Rightarrow\; m = a$$

Así $ED = 3a$, $DC = 4a$ y $CE = 5a$: es el triángulo notable de $37^\circ$ y $53^\circ$. El ángulo en E se opone al cateto mayor $DC = 4a$, luego $x = 53^\circ$.

**Respuesta: 53° (C).**

@ejercicio
id: ge-circunferencia-p06
tema: ge-circunferencia
nivel: 4
pred: 2027-I
@q
En el triángulo acutángulo ABC, $\overline{AE}$ y $\overline{CF}$ son alturas. Si $m\angle BAC = 68^\circ$ y $m\angle ABC = 60^\circ$, calcula $x$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[2.952,7.306],"C":[8.66,0],"E":[5.378,4.202],"F":[1.215,3.008]},"seg":[["A","B"],["B","C"],["C","A"],["A","E"],["C","F"],["E","F"]],"ang":[{"v":"A","a":"C","b":"B","t":"68°"},{"v":"B","a":"A","b":"C","t":"60°"},{"v":"E","a":"C","b":"A","right":true},{"v":"F","a":"A","b":"C","right":true},{"v":"F","a":"C","b":"E","t":"x"}],"w":320}
@opts
A) 30°
B) 38°
C) 52°
D) 22°
E) 44°
@ans B
@idea
Desde F y desde E el lado $\overline{AC}$ se ve bajo $90^\circ$, así que A, F, E y C están en la circunferencia de diámetro $\overline{AC}$ (**cuadrilátero inscriptible**). En ella, los **ángulos inscritos que abarcan el mismo arco son iguales**.
@pista
¿Cuánto miden $\angle AFC$ y $\angle AEC$? ¿Qué arco abarca el ángulo $x$?
@trad
En el triángulo ABC: $m\angle ACB = 180^\circ - 68^\circ - 60^\circ = 52^\circ$.

Como $m\angle AFC = m\angle AEC = 90^\circ$, el cuadrilátero AFEC es inscriptible (circunferencia de diámetro $\overline{AC}$).

En esa circunferencia, $\angle EFC$ y $\angle EAC$ abarcan el mismo arco EC: $x = m\angle EAC$.

En el triángulo rectángulo AEC: $m\angle EAC = 90^\circ - 52^\circ = 38^\circ$.

**Respuesta: 38° (B).**
