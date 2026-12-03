@ejercicio
id: tr-triangulos-p01
tema: tr-triangulos
nivel: 4
pred: 2027-I
@q
Un terreno de Concepción tiene la forma del triángulo ABC de la figura, cuyo lado AC mide 21 m. ¿Cuál es el perímetro del terreno?

@fig {"t":"geo","pts":{"A":[0,0],"C":[21,0],"B":[9,12]},"seg":[["A","B"],["B","C"],["A","C"]],"ang":[{"v":"A","a":"C","b":"B","t":"53°"},{"v":"C","a":"B","b":"A","t":"45°"}],"len":[["A","C","21 m"]],"fill":[["A","C","B"]],"w":340}
@opts
A) 48 m
B) $(36 + 12\sqrt3)$ m
C) $(33 + 12\sqrt2)$ m
D) $(36 + 12\sqrt2)$ m
E) $(36 + 15\sqrt2)$ m
@ans D
@idea
Un triángulo oblicuángulo con dos ángulos **notables** se resuelve trazando la **altura** desde el tercer vértice: queda dividido en dos triángulos rectángulos notables ($37^\circ$-$53^\circ$ y $45^\circ$-$45^\circ$) que comparten esa altura.
@pista
Traza $\overline{BH} \perp \overline{AC}$ y llama $h = BH$. ¿Cuánto miden $AH$ y $HC$ en función de $h$?
@trad
Traza la altura $\overline{BH}$ y sea $BH = h$.

En el triángulo AHB ($53^\circ$ en A): $AH = h\cot 53^\circ = \dfrac{3h}{4}$ y $AB = \dfrac{5h}{4}$.

En el triángulo BHC ($45^\circ$ en C): $HC = h$ y $BC = h\sqrt2$.

Como $AH + HC = AC$:

$$\frac{3h}{4} + h = 21 \;\Rightarrow\; \frac{7h}{4} = 21 \;\Rightarrow\; h = 12$$

Entonces $AB = 15$ y $BC = 12\sqrt2$. El perímetro es

$$21 + 15 + 12\sqrt2 = (36 + 12\sqrt2)\text{ m}$$

**Respuesta: $(36 + 12\sqrt2)$ m (D).**
@fast
La altura parte a AC en la razón $\cot 53^\circ : \cot 45^\circ = 3 : 4$, es decir, en $9$ y $12$. Entonces $h = 12$, $AB = 15$ (triángulo $9$-$12$-$15$) y $BC = 12\sqrt2$: perímetro $36 + 12\sqrt2$.

@ejercicio
id: tr-triangulos-p02
tema: tr-triangulos
nivel: 3
pred: 2027-I
@q
Dos ciclistas parten al mismo tiempo desde la Plaza de la Constitución de Huancayo por dos avenidas rectas que forman un ángulo de $60^\circ$, con rapideces constantes de 16 km/h y 10 km/h. ¿Qué distancia los separa luego de 30 minutos?
@opts
A) 7 km
B) 14 km
C) $\sqrt{89}$ km
D) $\sqrt{129}$ km
E) 13 km
@ans A
@idea
Se conocen **dos lados y el ángulo comprendido** entre ellos (los recorridos y el ángulo entre las avenidas): el tercer lado sale con la **ley de cosenos**. Antes, los recorridos se calculan con $d = v\cdot t$ usando $t = 0{,}5$ h.
@pista
En media hora, el primero recorre 8 km y el segundo 5 km.
@trad
Recorridos en $t = 30$ min $= 0{,}5$ h: $16\cdot 0{,}5 = 8$ km y $10\cdot 0{,}5 = 5$ km.

@fig {"t":"geo","pts":{"O":[0,0],"P":[8,0],"Q":[2.5,4.33]},"seg":[["O","P"],["O","Q"],["P","Q","dash"]],"ang":[{"v":"O","a":"P","b":"Q","t":"60°"}],"len":[["O","P","8 km"],["O","Q","5 km"],["P","Q","d"]],"w":280}

Ley de cosenos en el triángulo OPQ, con el ángulo de $60^\circ$ entre los lados de 8 y 5:

$$d^2 = 8^2 + 5^2 - 2\cdot 8\cdot 5\cos 60^\circ = 64 + 25 - 40 = 49$$

$$d = 7\text{ km}$$

**Respuesta: 7 km (A).**
