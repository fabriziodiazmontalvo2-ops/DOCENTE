@ejercicio
id: ge-segmentos-angulos-p01
tema: ge-segmentos-angulos
nivel: 4
pred: 2027-I
@q
En la figura, $L_1 \parallel L_2$ y $\overline{AP} \perp \overline{PQ}$. Calcula el valor de $x$.

@fig {"t":"geo","pts":{"A":[0,7.692],"P":[2.571,4.628],"Q":[-0.187,2.314],"B":[2.571,0],"_a1":[-2.5,7.692],"_a2":[6.5,7.692],"_b1":[-2.5,0],"_b2":[6.5,0]},"seg":[["_a1","_a2"],["_b1","_b2"],["A","P"],["P","Q"],["Q","B"]],"ang":[{"v":"A","a":"P","b":"_a2","t":"2x + 10°"},{"v":"P","a":"A","b":"Q","right":true},{"v":"Q","a":"B","b":"P","t":"4x"},{"v":"B","a":"Q","b":"_b1","t":"2x"}],"txt":[{"at":[6.9,7.692],"t":"L₁"},{"at":[6.9,0],"t":"L₂"}],"w":320}
@opts
A) 15°
B) 18°
C) 25°
D) 20°
E) 30°
@ans D
@idea
Es una **línea quebrada entre dos paralelas**: los ángulos se trasladan con paralelas auxiliares (ángulos alternos internos), o directamente con la **propiedad del serrucho**: la suma de los ángulos que abren hacia un lado es igual a la suma de los que abren hacia el otro. El dato $\overline{AP} \perp \overline{PQ}$ fija el ángulo en $P$ en $90^\circ$.
@pista
Traza por $P$ y por $Q$ rectas paralelas a $L_1$ y reparte los ángulos de esos vértices.
@trad
Por $P$ traza una recta paralela a $L_1$. El ángulo recto en $P$ queda partido en dos. La parte de arriba es alterna interna con el ángulo de $A$, así que mide $2x + 10^\circ$; la parte de abajo mide lo que falta para $90^\circ$:

$$90^\circ - (2x + 10^\circ) = 80^\circ - 2x$$

Por $Q$ traza otra paralela. La parte de arriba del ángulo en $Q$ es alterna interna con la parte de abajo del ángulo en $P$: mide $80^\circ - 2x$. La parte de abajo es alterna interna con el ángulo de $B$: mide $2x$.

El ángulo en $Q$ es la suma de sus dos partes:

$$4x = (80^\circ - 2x) + 2x = 80^\circ \;\Rightarrow\; x = 20^\circ$$

Comprueba: los ángulos son $50^\circ$ en $A$, $90^\circ$ en $P$, $80^\circ$ en $Q$ y $40^\circ$ en $B$, y se cumple $50^\circ + 80^\circ = 90^\circ + 40^\circ$.

**Respuesta: 20° (D).**
@fast
Serrucho: los ángulos que abren hacia la derecha ($A$ y $Q$) suman lo mismo que los que abren hacia la izquierda ($P$ y $B$).

$$(2x + 10^\circ) + 4x = 90^\circ + 2x \;\Rightarrow\; 4x = 80^\circ \;\Rightarrow\; x = 20^\circ$$

@ejercicio
id: ge-segmentos-angulos-p02
tema: ge-segmentos-angulos
nivel: 5
pred: 2027-I
@q
Los ángulos consecutivos AOB, BOC y COD miden $2\theta$, $3\theta$ y $4\theta - 20^\circ$, respectivamente. $\overrightarrow{OM}$ es bisectriz del ángulo AOB y $\overrightarrow{ON}$ es bisectriz del ángulo COD. Si el ángulo BOD es agudo y $\theta$ toma su mayor valor entero (en grados), calcula $x = m\angle MON$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[5,0],"M":[4.83,1.294],"B":[4.33,2.5],"C":[1.294,4.83],"N":[-0.436,4.981],"D":[-2.113,4.532]},"seg":[["O","A","arrow"],["O","M","arrow"],["O","B","arrow"],["O","C","arrow"],["O","N","arrow"],["O","D","arrow"]],"ang":[{"v":"O","a":"A","b":"M","t":"θ","r":70},{"v":"O","a":"M","b":"B","t":"θ","r":70},{"v":"O","a":"B","b":"C","t":"3θ","r":44},{"v":"O","a":"C","b":"N","t":"β","r":70},{"v":"O","a":"N","b":"D","t":"β","r":70},{"v":"O","a":"M","b":"N","t":"x","r":26}],"w":340}
@opts
A) 86°
B) 80°
C) 74°
D) 100°
E) 122°
@ans B
@idea
Las **bisectrices** parten cada ángulo en dos mitades iguales, así que $x$ se escribe en función de $\theta$. La palabra «agudo» es una **desigualdad** ($m\angle BOD < 90^\circ$) que acota a $\theta$; con el mayor entero permitido se obtiene $x$.
@pista
Escribe $m\angle BOD$ en función de $\theta$ y exige que sea menor que $90^\circ$.
@trad
Las mitades de los ángulos bisecados son:

$$m\angle MOB = \frac{2\theta}{2} = \theta, \qquad m\angle CON = \frac{4\theta - 20^\circ}{2} = 2\theta - 10^\circ$$

El ángulo $x$ va de $\overrightarrow{OM}$ a $\overrightarrow{ON}$:

$$x = m\angle MOB + m\angle BOC + m\angle CON = \theta + 3\theta + (2\theta - 10^\circ) = 6\theta - 10^\circ$$

Condiciones sobre $\theta$. El ángulo COD debe existir: $4\theta - 20^\circ > 0$, o sea $\theta > 5^\circ$. El ángulo BOD es agudo:

$$3\theta + (4\theta - 20^\circ) < 90^\circ \;\Rightarrow\; 7\theta < 110^\circ \;\Rightarrow\; \theta < 15{,}7^\circ$$

El mayor valor entero es $\theta = 15^\circ$. Comprueba: $m\angle BOD = 45^\circ + 40^\circ = 85^\circ$, que es agudo.

Entonces:

$$x = 6(15^\circ) - 10^\circ = 80^\circ$$

**Respuesta: 80° (B).**

@ejercicio
id: ge-segmentos-angulos-p03
tema: ge-segmentos-angulos
nivel: 3
pred: 2027-I
@q
En la figura, los puntos A, O y E están alineados, $\overline{OB} \perp \overline{OD}$ y $\overrightarrow{OC}$ es bisectriz del ángulo BOD. Calcula $m\angle AOC$.

@fig {"t":"geo","pts":{"A":[-5,0],"O":[0,0],"E":[5,0],"B":[-3.346,3.716],"C":[0.262,4.993],"D":[3.716,3.346]},"seg":[["A","E"],["O","B"],["O","C"],["O","D"]],"ang":[{"v":"O","a":"B","b":"A","t":"2x"},{"v":"O","a":"E","b":"D","t":"3x − 30°"},{"v":"O","a":"D","b":"B","right":true}],"dots":["O"],"w":320}
@opts
A) 87°
B) 48°
C) 24°
D) 96°
E) 93°
@ans E
@idea
Como A, O y E están alineados, los ángulos de vértice $O$ sobre la recta forman un **ángulo llano** y suman $180^\circ$. La perpendicularidad aporta un ángulo de $90^\circ$ y la **bisectriz** lo parte en dos de $45^\circ$.
@pista
Primero halla $x$ con la suma $2x + 90^\circ + (3x - 30^\circ) = 180^\circ$.
@trad
Los ángulos AOB, BOD y DOE completan el ángulo llano AOE:

$$2x + 90^\circ + (3x - 30^\circ) = 180^\circ \;\Rightarrow\; 5x = 120^\circ \;\Rightarrow\; x = 24^\circ$$

Entonces $m\angle AOB = 2(24^\circ) = 48^\circ$.

$\overrightarrow{OC}$ biseca al ángulo recto BOD: $m\angle BOC = 45^\circ$.

$$m\angle AOC = m\angle AOB + m\angle BOC = 48^\circ + 45^\circ = 93^\circ$$

**Respuesta: 93° (E).**

@ejercicio
id: ge-segmentos-angulos-p04
tema: ge-segmentos-angulos
nivel: 4
pred: 2027-I
@q
En la figura, $L_1 \parallel L_2$. Calcula $x + y$.

@fig {"t":"geo","pts":{"A":[0,9.182],"P":[0.889,6.739],"Q":[-2.551,4.33],"R":[1.259,2.13],"B":[-0.232,0],"_a1":[-4.5,9.182],"_a2":[4.5,9.182],"_b1":[-4.5,0],"_b2":[4.5,0]},"seg":[["_a1","_a2"],["_b1","_b2"],["A","P"],["P","Q"],["Q","R"],["R","B"]],"ang":[{"v":"A","a":"P","b":"_a2","t":"x"},{"v":"P","a":"A","b":"Q","t":"105°"},{"v":"Q","a":"R","b":"P","t":"65°"},{"v":"R","a":"Q","b":"B","t":"85°"},{"v":"B","a":"_b2","b":"R","t":"y"}],"txt":[{"at":[4.9,9.182],"t":"L₁"},{"at":[4.9,0],"t":"L₂"}],"w":300}
@opts
A) 115°
B) 105°
C) 125°
D) 145°
E) 85°
@ans C
@idea
Otra **línea quebrada entre paralelas**, ahora con tres vértices intermedios. No se pueden hallar $x$ ni $y$ por separado, pero su suma sí: con paralelas auxiliares por P, Q y R (ángulos alternos internos) o con la **propiedad del serrucho**.
@pista
Clasifica los ángulos según hacia dónde abren: $x$, el de $65^\circ$ e $y$ abren hacia la derecha; los de $105^\circ$ y $85^\circ$, hacia la izquierda.
@trad
Por $P$ traza una paralela a $L_1$. La parte de arriba del ángulo de $105^\circ$ es alterna interna con $x$; la de abajo mide $105^\circ - x$.

Por $Q$ traza otra paralela. La parte de arriba del ángulo de $65^\circ$ es alterna interna con la parte de abajo del ángulo en $P$, mide $105^\circ - x$; la de abajo mide

$$65^\circ - (105^\circ - x) = x - 40^\circ$$

Por $R$ traza otra paralela. La parte de arriba del ángulo de $85^\circ$ es alterna interna con la de abajo en $Q$, mide $x - 40^\circ$; la de abajo mide

$$85^\circ - (x - 40^\circ) = 125^\circ - x$$

Esa última parte es alterna interna con el ángulo $y$ (en $L_2$): $y = 125^\circ - x$. Por lo tanto $x + y = 125^\circ$.

**Respuesta: 125° (C).**
@fast
Serrucho: los ángulos que abren hacia la izquierda suman lo mismo que los que abren hacia la derecha.

$$105^\circ + 85^\circ = x + 65^\circ + y \;\Rightarrow\; x + y = 125^\circ$$
