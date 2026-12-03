@ejercicio
id: ge-poligonos-p01
tema: ge-poligonos
nivel: 4
pred: 2027-I
@q
Sobre el lado $\overline{BC}$ del cuadrado ABCD, de centro O, se construye exteriormente el triángulo BEC, recto en E. Si BE = 6 y EC = 8, calcula EO.

@fig {"t":"geo","pts":{"A":[0,0],"B":[0,10],"C":[10,10],"D":[10,0],"E":[3.6,14.8],"O":[5,5]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["B","E"],["E","C"],["E","O","dash"]],"ang":[{"v":"E","a":"C","b":"B","right":true}],"len":[["B","E","6"],["E","C","8"]],"dots":["O"],"w":300}
@opts
A) 7
B) $5\sqrt{2}$
C) $7\sqrt{2}$
D) 14
E) $6\sqrt{2}$
@ans C
@idea
Desde E y desde el centro O se ve el lado $\overline{BC}$ bajo $90^\circ$ ($\angle BEC = 90^\circ$ por dato y $\angle BOC = 90^\circ$ porque las diagonales del cuadrado son perpendiculares). Entonces **B, E, C y O están en una misma circunferencia** (cuadrilátero inscriptible) y se puede usar el **teorema de Ptolomeo**.
@pista
Halla el lado del cuadrado con el triángulo BEC y luego $OB = OC$, que son medias diagonales.
@trad
En el triángulo rectángulo BEC: $BC = \sqrt{6^2 + 8^2} = 10$. El cuadrado tiene lado 10 y diagonal $10\sqrt{2}$, así que $OB = OC = 5\sqrt{2}$.

Las diagonales del cuadrado son perpendiculares: $m\angle BOC = 90^\circ = m\angle BEC$. Como E y O están a lados opuestos de $\overline{BC}$, el cuadrilátero BECO es inscriptible (circunferencia de diámetro $\overline{BC}$).

Teorema de Ptolomeo en BECO (sus diagonales son $\overline{EO}$ y $\overline{BC}$):

$$EO \cdot BC = BE \cdot OC + EC \cdot OB$$

$$EO \cdot 10 = 6 \cdot 5\sqrt{2} + 8 \cdot 5\sqrt{2} = 70\sqrt{2} \;\Rightarrow\; EO = 7\sqrt{2}$$

**Respuesta: $7\sqrt{2}$ (C).**
@fast
En el cuadrilátero inscrito, $m\angle BEO = m\angle BCO = 45^\circ$: $\overline{EO}$ es bisectriz del ángulo recto E. Las proyecciones de O sobre las rectas EB y EC forman con E un cuadrado de lado $\dfrac{EB + EC}{2} = 7$, cuya diagonal es $EO = 7\sqrt{2}$.

@ejercicio
id: ge-poligonos-p02
tema: ge-poligonos
nivel: 4
pred: 2027-I
@q
En el trapecio rectángulo ABCD, recto en A y en B, las bases miden BC = 4 y AD = 14. Si la diagonal $\overline{AC}$ forma con la base $\overline{AD}$ un ángulo que es el doble del ángulo ADC, calcula el área del trapecio.

@fig {"t":"geo","pts":{"A":[0,0],"B":[0,4.472],"C":[4,4.472],"D":[14,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C"]],"ang":[{"v":"A","a":"D","b":"C","t":"2θ"},{"v":"D","a":"C","b":"A","t":"θ"},{"v":"A","a":"D","b":"B","right":true},{"v":"B","a":"C","b":"A","right":true}],"len":[["B","C","4"],["A","D","14"]],"w":380}
@opts
A) 54
B) $9\sqrt{5}$
C) 36
D) $36\sqrt{5}$
E) $18\sqrt{5}$
@ans E
@idea
Falta la altura del trapecio, y para hallarla primero se calcula la diagonal AC. Con un ángulo $2\theta$ frente a otro $\theta$ se construye un **triángulo isósceles** que «parta» el ángulo doble, usando que el **ángulo exterior** de un triángulo es la suma de los dos interiores no adyacentes.
@pista
Traza la altura $\overline{CH}$. ¿Cuánto mide AH? Ubica E en $\overline{AD}$ con $HE = AH$ y calcula primero AC.
@trad
Traza $\overline{CH} \perp \overline{AD}$. ABCH es un rectángulo, así que $AH = BC = 4$ y $HD = 14 - 4 = 10$.

Ubica E en $\overline{HD}$ con $HE = AH = 4$. Como $\overline{CH}$ es mediatriz de $\overline{AE}$, se tiene $CE = CA$ y $m\angle CEA = m\angle CAE = 2\theta$. Además $ED = 14 - 8 = 6$.

En el triángulo CED, $\angle CEA$ es ángulo exterior:

$$2\theta = m\angle ECD + \theta \;\Rightarrow\; m\angle ECD = \theta = m\angle EDC$$

El triángulo CED es isósceles: $EC = ED = 6$. Por lo tanto $AC = CE = 6$.

Altura del trapecio, con Pitágoras en el triángulo ABC: $AB = \sqrt{AC^2 - BC^2} = \sqrt{36 - 16} = 2\sqrt{5}$.

$$\text{Área} = \frac{BC + AD}{2} \cdot AB = \frac{4 + 14}{2} \cdot 2\sqrt{5} = 18\sqrt{5}$$

**Respuesta: $18\sqrt{5}$ (E).**
@fast
Con $h = CH$: $\tan\theta = \dfrac{h}{10}$ y $\tan 2\theta = \dfrac{h}{4}$. Usa $\tan 2\theta = \dfrac{2\tan\theta}{1 - \tan^2\theta}$:

$$\frac{h/5}{1 - h^2/100} = \frac{h}{4} \;\Rightarrow\; \frac{4}{5} = 1 - \frac{h^2}{100} \;\Rightarrow\; h^2 = 20$$

Así $h = 2\sqrt{5}$ y el área es $\dfrac{4 + 14}{2} \cdot 2\sqrt{5} = 18\sqrt{5}$.

@ejercicio
id: ge-poligonos-p03
tema: ge-poligonos
nivel: 3
pred: 2027-I
@q
En un polígono regular, cada ángulo interior excede en $108^\circ$ a cada ángulo exterior. ¿Cuántas diagonales tiene el polígono?
@opts
A) 35
B) 20
C) 44
D) 27
E) 54
@ans A
@idea
En un polígono regular, el ángulo interior $i$ y el exterior $e$ son **suplementarios** ($i + e = 180^\circ$) y el exterior vale $e = \dfrac{360^\circ}{n}$. Con la diferencia dada se obtiene $e$, luego $n$ y el número de diagonales $\dfrac{n(n-3)}{2}$.
@pista
Plantea el sistema $i - e = 108^\circ$ e $i + e = 180^\circ$.
@trad
Sumando y restando las ecuaciones $i - e = 108^\circ$ e $i + e = 180^\circ$:

$$2e = 72^\circ \;\Rightarrow\; e = 36^\circ, \qquad i = 144^\circ$$

Número de lados:

$$n = \frac{360^\circ}{36^\circ} = 10$$

Número de diagonales del decágono:

$$D = \frac{n(n-3)}{2} = \frac{10 \cdot 7}{2} = 35$$

**Respuesta: 35 (A).**

@ejercicio
id: ge-poligonos-p04
tema: ge-poligonos
nivel: 5
pred: 2027-I
@q
ABCDE es un pentágono regular y ABF es un triángulo equilátero interior al pentágono. Calcula $x$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[5.236,3.804],"D":[2,6.155],"E":[-1.236,3.804],"F":[2,3.464]},"seg":[["A","B"],["B","C"],["C","D"],["D","E"],["E","A"],["A","F"],["B","F"],["F","C"],["F","D"]],"ang":[{"v":"F","a":"C","b":"D","t":"x"}],"tick":[["A","B",1],["B","F",1],["F","A",1]],"w":300}
@opts
A) 78°
B) 72°
C) 90°
D) 84°
E) 66°
@ans D
@idea
Cada ángulo interior del pentágono regular mide $108^\circ$. Como $BF = BA = BC$, el triángulo FBC es **isósceles**. Además F equidista de A y B, así que está en el **eje de simetría** del pentágono que pasa por D, y ese eje biseca el ángulo D.
@pista
¿Cuánto mide $m\angle FBC$? Recuerda que $BF = AB = BC$.
@trad
Ángulo interior del pentágono regular:

$$\frac{180^\circ(5 - 2)}{5} = 108^\circ$$

En B: $m\angle FBC = 108^\circ - 60^\circ = 48^\circ$. Como $BF = BA = BC$, el triángulo FBC es isósceles:

$$m\angle BCF = m\angle BFC = \frac{180^\circ - 48^\circ}{2} = 66^\circ$$

En C: $m\angle FCD = 108^\circ - 66^\circ = 42^\circ$.

F equidista de A y de B, así que está en la mediatriz de $\overline{AB}$, que es el eje de simetría del pentágono que pasa por D. Ese eje biseca el ángulo CDE: $m\angle FDC = 54^\circ$.

En el triángulo FCD:

$$x = 180^\circ - 42^\circ - 54^\circ = 84^\circ$$

**Respuesta: 84° (D).**
