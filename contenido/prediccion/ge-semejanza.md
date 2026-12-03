@ejercicio
id: ge-semejanza-p01
tema: ge-semejanza
nivel: 4
pred: 2027-I
@q
En el triángulo ABC, recto en A, AB = 6 y BC = 10. La bisectriz interior y la bisectriz exterior trazadas desde B cortan a la recta AC en D y en E, respectivamente. Calcula DE.

@fig {"t":"geo","pts":{"A":[0,0],"B":[0,6],"C":[8,0],"D":[3,0],"E":[-12,0],"_F":[-3.6,8.7]},"seg":[["E","C"],["A","B"],["B","C"],["B","D"],["B","E"],["B","_F"]],"ang":[{"v":"A","a":"C","b":"B","right":true},{"v":"B","a":"A","b":"D","t":"θ","r":46},{"v":"B","a":"D","b":"C","t":"θ","r":46},{"v":"B","a":"_F","b":"E","t":"α","r":24},{"v":"B","a":"E","b":"A","t":"α","r":24}],"len":[["B","C","10"]],"txt":[{"at":[-0.6,2.6],"t":"6"}],"w":480}
@opts
A) 12
B) 18
C) 16
D) 10
E) 15
@ans E
@idea
**Teorema de la bisectriz interior:** D divide a $\overline{AC}$ en la razón de los lados adyacentes, $\dfrac{AD}{DC} = \dfrac{AB}{BC}$. **Teorema de la bisectriz exterior:** E divide externamente a $\overline{AC}$ en la misma razón, $\dfrac{EA}{EC} = \dfrac{AB}{BC}$; E cae del lado del lado menor (aquí, más allá de A).
@pista
Halla primero AC con Pitágoras. Luego calcula AD con la bisectriz interior y EA con la bisectriz exterior.
@trad
Pitágoras: $AC = \sqrt{10^2 - 6^2} = 8$.

Bisectriz interior: $\dfrac{AD}{DC} = \dfrac{6}{10} = \dfrac{3}{5}$. Con $AD = 3k$, $DC = 5k$ y $8k = 8$: $AD = 3$.

Bisectriz exterior (E en la prolongación de $\overline{CA}$, pues $AB < BC$):

$$\frac{EA}{EC} = \frac{3}{5} \;\Rightarrow\; \frac{EA}{EA + 8} = \frac{3}{5} \;\Rightarrow\; 5\,EA = 3\,EA + 24 \;\Rightarrow\; EA = 12$$

Entonces $DE = EA + AD = 12 + 3 = 15$.

**Respuesta: 15 (E).**
@fast
Las bisectrices interior y exterior de un mismo ángulo son perpendiculares: $m\angle DBE = 90^\circ$. En el triángulo rectángulo DBE, $\overline{BA}$ es la altura relativa a la hipotenusa: $BA^2 = AD \cdot AE \Rightarrow 36 = 3 \cdot AE \Rightarrow AE = 12$, y $DE = 15$.

@ejercicio
id: ge-semejanza-p02
tema: ge-semejanza
nivel: 3
pred: 2027-I
@q
En el triángulo ABC, el punto D está en $\overline{AC}$ y cumple $m\angle ABD = m\angle ACB$. Si AB = 8 y AD = 4, calcula DC.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6.875,4.091],"C":[16,0],"D":[4,0]},"seg":[["A","B"],["B","C"],["C","A"],["B","D"]],"ang":[{"v":"B","a":"A","b":"D","t":"θ"},{"v":"C","a":"B","b":"A","t":"θ"}],"len":[["A","B","8"],["A","D","4"]],"w":400}
@opts
A) 16
B) 12
C) 8
D) 6
E) 14
@ans B
@idea
Los triángulos ABD y ACB comparten el ángulo A y tienen otro ángulo igual ($\theta$): son **semejantes** (criterio AA). De la proporción sale la relación $AB^2 = AD \cdot AC$.
@pista
Escribe la semejanza con los vértices en orden: A con A, B con C y D con B.
@trad
Los triángulos ABD y ACB tienen el ángulo A común y $m\angle ABD = m\angle ACB = \theta$, así que son semejantes (AA), con la correspondencia $A \leftrightarrow A$, $B \leftrightarrow C$, $D \leftrightarrow B$.

$$\frac{AB}{AC} = \frac{AD}{AB} \;\Rightarrow\; AB^2 = AD \cdot AC \;\Rightarrow\; 64 = 4 \cdot AC \;\Rightarrow\; AC = 16$$

Por lo tanto $DC = AC - AD = 16 - 4 = 12$.

**Respuesta: 12 (B).**

@ejercicio
id: ge-semejanza-p03
tema: ge-semejanza
nivel: 4
pred: 2027-I
@q
En el triángulo ABC, $\overline{BP}$ es bisectriz interior (P en $\overline{AC}$). Sobre $\overline{BP}$ se ubica el punto Q de modo que QC = PC. Si AB = 12, BC = 8 y BQ = 6, calcula PQ.

@fig {"t":"geo","pts":{"A":[0,0],"B":[9.012,7.923],"C":[7.906,0],"P":[4.743,0],"Q":[6.166,2.641]},"seg":[["A","B"],["B","C"],["C","A"],["B","P"],["Q","C"]],"ang":[{"v":"B","a":"A","b":"P","t":"θ"},{"v":"B","a":"P","b":"C","t":"θ"}],"tick":[["P","C",1],["Q","C",1]],"len":[["A","B","12"],["B","C","8"],["B","Q","6"]],"w":340}
@opts
A) 9
B) 2
C) 3
D) 4,5
E) 4
@ans C
@idea
El triángulo QCP es **isósceles**, así que $\angle CQP \cong \angle CPQ$ y también son iguales sus suplementos $\angle BQC$ y $\angle BPA$. Junto con la bisectriz, los triángulos ABP y CBQ resultan **semejantes**.
@pista
Si $m\angle CQP = m\angle CPQ = \beta$, ¿cuánto miden $\angle BQC$ y $\angle BPA$?
@trad
Como $QC = PC$, el triángulo QCP es isósceles: $m\angle CQP = m\angle CPQ = \beta$.

Q está entre B y P, y P está entre A y C; entonces

$$m\angle BQC = 180^\circ - \beta = m\angle BPA$$

Además $m\angle ABP = m\angle CBQ = \theta$. Los triángulos ABP y CBQ son semejantes (AA), con $A \leftrightarrow C$, $B \leftrightarrow B$, $P \leftrightarrow Q$:

$$\frac{AB}{CB} = \frac{BP}{BQ} \;\Rightarrow\; \frac{12}{8} = \frac{BP}{6} \;\Rightarrow\; BP = 9$$

Luego $PQ = BP - BQ = 9 - 6 = 3$.

**Respuesta: 3 (C).**

@ejercicio
id: ge-semejanza-p04
tema: ge-semejanza
nivel: 5
pred: 2027-I
@q
En el triángulo ABC, $m\angle BAC = 2\,m\angle ABC$. Si AC = 4 y AB = 5, calcula BC.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[0.5,3.969]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"2θ"},{"v":"B","a":"C","b":"A","t":"θ"}],"len":[["A","B","5"],["A","C","4"]],"w":260}
@opts
A) 6
B) $\sqrt{41}$
C) $3\sqrt{5}$
D) $2\sqrt{10}$
E) 7
@ans A
@idea
Con un ángulo doble del otro, se traza la **bisectriz del ángulo doble**: cada mitad mide $\theta$, igual que el ángulo B. Aparece un triángulo **semejante** al original (comparten el ángulo C) y se combina con el **teorema de la bisectriz interior**.
@pista
Traza la bisectriz $\overline{AD}$ (D en $\overline{BC}$) y compara los triángulos CAD y CBA.
@trad
Sea $m\angle ABC = \theta$, así que $m\angle BAC = 2\theta$. Traza la bisectriz $\overline{AD}$ con D en $\overline{BC}$: $m\angle DAC = \theta$.

Los triángulos CAD y CBA comparten el ángulo C y $m\angle CAD = m\angle CBA = \theta$: son semejantes (AA). Entonces

$$\frac{CA}{CB} = \frac{CD}{CA} \;\Rightarrow\; CA^2 = CD \cdot CB$$

Teorema de la bisectriz en el triángulo ABC: $\dfrac{BD}{DC} = \dfrac{AB}{AC} = \dfrac{5}{4}$, así que $DC = \dfrac{4}{9}\,BC$.

Reemplazando:

$$16 = \frac{4}{9}\,BC^2 \;\Rightarrow\; BC^2 = 36 \;\Rightarrow\; BC = 6$$

**Respuesta: 6 (A).**
@fast
Propiedad: si $m\angle A = 2\,m\angle B$, entonces $a^2 = b(b + c)$, con $a = BC$, $b = CA$, $c = AB$. Aquí $BC^2 = 4(4 + 5) = 36$, de donde $BC = 6$.
