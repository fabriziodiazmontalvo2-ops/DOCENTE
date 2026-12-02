@ejercicio
id: ge-triangulos-r01
tema: ge-triangulos
nivel: 3
@q
En el triángulo ABC, recto en B, la mediana $\overline{BM}$ (M en $\overline{AC}$) contiene al baricentro G del triángulo. Si $BG = 8$ y $AB = 12$, ¿cuánto mide $\overline{BC}$?

@fig {"t":"geo","pts":{"B":[0,0],"A":[0,12],"C":[20.78,0],"M":[10.39,6],"G":[6.93,4]},"seg":[["A","B"],["B","C"],["C","A"],["B","M","dash"]],"ang":[{"v":"B","a":"C","b":"A","right":true}],"len":[["A","B","12"],["B","G","8"]],"dots":["M","G"],"w":340}
@opts
A) 12
B) $12\sqrt{2}$
C) 18
D) $12\sqrt{3}$
E) 24
@ans D
@idea
Dos tarjetas: «Puntos notables» (el baricentro divide a la mediana en razón $2:1$, así que $BG = \dfrac{2}{3}BM$) y «Congruencia, base media y mediana a la hipotenusa» ($BM = \dfrac{AC}{2}$ por ser BM mediana de la hipotenusa). Lo delata el triángulo recto en B con la mediana trazada desde B.
@pista
Obtén BM a partir de BG y luego AC a partir de BM.
@trad
G es baricentro: $BG = \dfrac{2}{3}BM$, luego $BM = 12$.

En un triángulo rectángulo, la mediana a la hipotenusa mide la mitad de ella: $AC = 2 \cdot BM = 24$.

Pitágoras en el triángulo ABC: $BC^2 = 24^2 - 12^2 = 576 - 144 = 432$, de donde $BC = 12\sqrt{3}$.

**Respuesta: $12\sqrt{3}$ (D).**
@fast
Como $AB = 12$ y $AC = 24$, el cateto es la mitad de la hipotenusa: triángulo notable de $30^\circ$ y $60^\circ$ con lados $k$, $k\sqrt{3}$, $2k$ y $k = 12$. El otro cateto es $12\sqrt{3}$. **Respuesta: $12\sqrt{3}$ (D).**

@ejercicio
id: ge-triangulos-r02
tema: ge-triangulos
nivel: 5
@q
En el triángulo ABC se trazan las bisectrices interiores de B y C, que se cortan en I, y las bisectrices exteriores de B y C, que se cortan en E. Sean $\varphi = \angle BIC$ y $\theta = \angle BEC$. Si $\theta = \dfrac{2}{3}\varphi$, ¿cuánto mide el ángulo A?

@fig {"t":"geo","pts":{"A":[5.88,12.05],"B":[0,0],"C":[8,0],"I":[4.59,2.87],"E":[3.41,-5.47],"_b":[-0.88,-1.8],"_c":[8.35,-1.97]},"seg":[["A","B"],["B","C"],["C","A"],["B","I","dash"],["C","I","dash"],["B","_b","dash"],["C","_c","dash"],["B","E","dash"],["C","E","dash"]],"ang":[{"v":"I","a":"B","b":"C","t":"φ"},{"v":"E","a":"C","b":"B","t":"θ"}],"dots":["I","E"],"w":340,"cap":"I: bisectrices interiores · E: bisectrices exteriores"}
@opts
A) 30°
B) 36°
C) 40°
D) 45°
E) 54°
@ans B
@idea
Tarjeta «Puntos notables», parte «Ángulos entre líneas notables»: entre dos bisectrices interiores, $\angle BIC = 90^\circ + \dfrac{A}{2}$; entre dos bisectrices exteriores, $\angle BEC = 90^\circ - \dfrac{A}{2}$. El dato delator es que ambos ángulos dependen solo de A.
@pista
Escribe $\varphi$ y $\theta$ en función de A y reemplaza en $\theta = \dfrac{2}{3}\varphi$.
@trad
$\varphi = 90^\circ + \dfrac{A}{2}$ y $\theta = 90^\circ - \dfrac{A}{2}$.

La condición $\theta = \dfrac{2}{3}\varphi$ da $3\left(90 - \dfrac{A}{2}\right) = 2\left(90 + \dfrac{A}{2}\right)$, es decir $270 - \dfrac{3A}{2} = 180 + A$.

Así $90 = \dfrac{5A}{2}$ y $A = 36^\circ$.

**Respuesta: 36° (B).**
@fast
Los dos ángulos suman $\varphi + \theta = 180^\circ$. Con razón $3:2$: $\varphi = 108^\circ$ y $\theta = 72^\circ$. Como $\varphi = 90^\circ + \dfrac{A}{2}$, se tiene $\dfrac{A}{2} = 18^\circ$ y $A = 36^\circ$. **Respuesta: 36° (B).**

@ejercicio
id: ge-triangulos-r03
tema: ge-triangulos
nivel: 6
@q
En el triángulo acutángulo ABC, las alturas $\overline{BH}$ y $\overline{CF}$ (H en $\overline{AC}$, F en $\overline{AB}$) y el punto medio M de $\overline{BC}$ cumplen $BC = 20$ y $FH = 10\sqrt{2}$. ¿Cuánto mide el ángulo $A$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[25.63,0],"C":[18.79,18.79],"F":[18.79,0],"H":[12.82,12.82],"M":[22.21,9.4]},"seg":[["A","B"],["B","C"],["C","A"],["B","H","dash"],["C","F","dash"],["F","H","accent"],["M","F","dash"],["M","H","dash"]],"ang":[{"v":"F","a":"C","b":"A","right":true},{"v":"H","a":"A","b":"B","right":true}],"len":[["B","C","20"],["F","H","10√2"]],"dots":["M"],"w":360}
@opts
A) 30°
B) 40°
C) 45°
D) 50°
E) 60°
@ans C
@idea
Tarjeta «Congruencia, base media y mediana a la hipotenusa»: BH y CF son alturas, así que los triángulos BFC y BHC son rectos (en F y en H) con la misma hipotenusa $\overline{BC}$. Por eso $MF = MH = \dfrac{BC}{2}$. Con eso, el triángulo MFH queda determinado y se usa Pitágoras (tarjeta «Triángulos notables y teorema de Pitágoras»).
@pista
Calcula $MF$ y $MH$ y comprueba qué clase de triángulo es MFH.
@trad
En el triángulo rectángulo BFC, la mediana MF mide $\dfrac{BC}{2} = 10$. Igual, en BHC: $MH = 10$.

En el triángulo MFH: $MF^2 + MH^2 = 100 + 100 = 200 = (10\sqrt{2})^2 = FH^2$. Por tanto $\angle FMH = 90^\circ$.

Sean $B$ y $C$ los ángulos del triángulo. Como $MB = MF$, $\angle BMF = 180^\circ - 2B$; análogamente $\angle CMH = 180^\circ - 2C$. Entonces

$$\angle FMH = 180^\circ - (180^\circ - 2B) - (180^\circ - 2C) = 2(B + C) - 180^\circ = 180^\circ - 2A.$$

De $180^\circ - 2A = 90^\circ$ resulta $A = 45^\circ$.

**Respuesta: 45° (C).**
@fast
Los triángulos AFH y ACB son semejantes con razón $\cos A$, así que $FH = BC\cos A$. Entonces $\cos A = \dfrac{10\sqrt{2}}{20} = \dfrac{\sqrt{2}}{2}$ y $A = 45^\circ$. **Respuesta: 45° (C).**

@ejercicio
id: ge-triangulos-r04
tema: ge-triangulos
nivel: 6
@q
Dos lados de un triángulo miden 4 cm y 6 cm. El tercer lado mide $x$ cm, con $x$ entero. ¿Cuál es la suma de todos los valores de $x$ para los cuales el triángulo existe y es obtusángulo?

@opts
A) 16
B) 18
C) 20
D) 21
E) 24
@ans E
@idea
Tarjetas «Desigualdad triangular y lados opuestos» (el triángulo existe si $|6 - 4| < x < 6 + 4$) y «Clasificación y suma de ángulos» junto con Pitágoras (un triángulo es obtusángulo si el cuadrado del lado mayor supera la suma de los cuadrados de los otros dos). Hay que separar dos casos según cuál sea el lado mayor.
@pista
Existencia: $2 < x < 10$. Analiza por separado «x es el mayor lado» y «6 es el mayor lado».
@trad
Existencia: $6 - 4 < x < 6 + 4$, o sea $x \in \{3, 4, 5, 6, 7, 8, 9\}$.

Caso 1, $x$ es el lado mayor ($x \ge 6$): obtusángulo si $x^2 > 4^2 + 6^2 = 52$, es decir $x \ge 8$. Valen $x = 8$ y $x = 9$.

Caso 2, 6 es el lado mayor ($x \le 6$): obtusángulo si $36 > 16 + x^2$, es decir $x^2 < 20$, $x \le 4$. Con la existencia, $x = 3$ y $x = 4$.

Suma: $3 + 4 + 8 + 9 = 24$.

**Respuesta: 24 (E).** Las alternativas 21 y 20 salen de omitir $x = 3$ o $x = 4$.
@fast
Los límites críticos son $x^2 = 20$ y $x^2 = 52$: el triángulo es obtuso solo si $x < \sqrt{20} \approx 4{,}5$ o $x > \sqrt{52} \approx 7{,}2$. Con $2 < x < 10$ quedan $3, 4, 8, 9$ y la suma es 24. **Respuesta: 24 (E).**
