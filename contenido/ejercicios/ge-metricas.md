@ejercicio
id: ge-metricas-r01
tema: ge-metricas
nivel: 3
@q
En el triángulo ABC, recto en B, la altura $\overline{BH}$ mide 12 y el cateto $\overline{BC}$ mide 20. ¿Cuánto mide la hipotenusa $\overline{AC}$?

@fig {"t":"geo","pts":{"A":[0,15],"B":[0,0],"C":[20,0],"H":[7.2,9.6]},"seg":[["A","B"],["B","C"],["C","A"],["B","H","dash"]],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"H","a":"A","b":"B","right":true}],"len":[["B","H","12"],["B","C","20"]],"w":340}
@opts
A) 15
B) 16
C) 20
D) 24
E) 25
@ans E
@idea
Tarjeta «Relaciones métricas en el triángulo rectángulo»: $BH^2 = AH \cdot HC$ y $BC^2 = HC \cdot AC$. Con la altura y un cateto se halla primero la proyección $HC$ (por Pitágoras en el triángulo BHC) y luego la hipotenusa.
@pista
En el triángulo BHC, recto en H, halla $HC$ y aplica $BC^2 = HC \cdot AC$.
@trad
En el triángulo BHC (recto en H): $HC = \sqrt{20^2 - 12^2} = \sqrt{256} = 16$.

Relación del cateto: $BC^2 = HC \cdot AC$, es decir $400 = 16 \cdot AC$, de donde $AC = 25$.

**Respuesta: 25 (E).**
@fast
Terna $3\text{-}4\text{-}5$ por 4: el triángulo BHC es $12\text{-}16\text{-}20$. Luego $AC = \dfrac{BC^2}{HC} = \dfrac{400}{16} = 25$. Comprobación: $AH = \dfrac{BH^2}{HC} = \dfrac{144}{16} = 9$ y $9 + 16 = 25$. **Respuesta: 25 (E).**

@ejercicio
id: ge-metricas-r02
tema: ge-metricas
nivel: 5
@q
En el triángulo ABC se tiene $AB = 11$, $AC = 13$ y $BC = 16$. Si M es el punto medio de $\overline{BC}$ y G es el baricentro del triángulo, ¿cuánto mide $\overline{AG}$?

@fig {"t":"geo","pts":{"A":[6.5,8.87],"B":[0,0],"C":[16,0],"M":[8,0],"G":[7.5,2.96]},"seg":[["A","B"],["B","C"],["C","A"],["A","M","dash"]],"tick":[["B","M",1],["M","C",1]],"len":[["A","B","11"],["A","C","13"],["B","C","16"]],"dots":["M","G"],"w":380}
@opts
A) 3
B) 4,5
C) 6
D) 7,5
E) 9
@ans C
@idea
Tarjeta «Teorema de la mediana y de Herón»: $AB^2 + AC^2 = 2\,AM^2 + \dfrac{BC^2}{2}$, que da la mediana $\overline{AM}$ sin necesidad de coordenadas. Después, por la tarjeta «Puntos notables» de triángulos, el baricentro divide a la mediana en razón $2 : 1$.
@pista
Calcula primero $AM$ y recuerda que $AG$ es los dos tercios de la mediana.
@trad
Teorema de la mediana: $11^2 + 13^2 = 2\,AM^2 + \dfrac{16^2}{2}$, es decir $121 + 169 = 2\,AM^2 + 128$.

$2\,AM^2 = 162$, luego $AM^2 = 81$ y $AM = 9$.

El baricentro está a los dos tercios de la mediana desde el vértice: $AG = \dfrac{2}{3}\cdot 9 = 6$.

**Respuesta: 6 (C).**
@fast
$AM^2 = \dfrac{AB^2 + AC^2}{2} - \dfrac{BC^2}{4} = \dfrac{290}{2} - 64 = 81$. Comprobación con coordenadas: $B(0; 0)$, $C(16; 0)$, $A(6{,}5; \sqrt{78{,}75})$, $M(8; 0)$ y $AM^2 = 1{,}5^2 + 78{,}75 = 81$. $AG = \dfrac{2}{3}\cdot 9 = 6$. **Respuesta: 6 (C).**

@ejercicio
id: ge-metricas-r03
tema: ge-metricas
nivel: 6
@q
En el triángulo ABC, recto en B, se tiene $AB = 20$ y $BC = 15$. Sea $\overline{BH}$ la altura relativa a la hipotenusa. La circunferencia de diámetro $\overline{BH}$ corta a $\overline{AB}$ en P (distinto de B). ¿Cuánto mide $\overline{AP}$?

@fig {"t":"geo","pts":{"A":[0,20],"B":[0,0],"C":[15,0],"H":[9.6,7.2],"O":[4.8,3.6],"P":[0,7.2],"Q":[9.6,0]},"seg":[["A","B"],["B","C"],["C","A"],["B","H","dash"],["P","Q","dash"]],"circ":[{"c":"O","r":6}],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"H","a":"A","b":"B","right":true}],"len":[["A","B","20"],["B","C","15"]],"dots":["O","P","Q"],"w":360}
@opts
A) 7,2
B) 12,8
C) 14,4
D) 15
E) 16
@ans B
@idea
Dos tarjetas: «Relaciones métricas en el triángulo rectángulo» (para $AC$, $BH$ y $AH$) y «Teoremas de las cuerdas, secantes y tangentes». Como $\overline{AH}$ es perpendicular al diámetro $\overline{BH}$ en su extremo H, es **tangente** a la circunferencia, y $\overline{AB}$ es una secante que la corta en P y B: $AH^2 = AP \cdot AB$.
@pista
Demuestra que $\overline{AH}$ es tangente a la circunferencia de diámetro BH y usa «tangente al cuadrado igual a secante por su parte externa».
@trad
$AC = \sqrt{20^2 + 15^2} = 25$. Cateto: $AB^2 = AH \cdot AC$, o sea $400 = 25\,AH$ y $AH = 16$.

Como $\overline{BH}$ es diámetro y $\overline{AC} \perp \overline{BH}$ en H, la recta $AC$ es tangente a la circunferencia en H. La secante desde A pasa por P y B (P entre A y B):

$$AH^2 = AP \cdot AB \;\Rightarrow\; 16^2 = AP \cdot 20 \;\Rightarrow\; AP = 12{,}8.$$

**Respuesta: 12,8 (B).**
@fast
Con coordenadas: $B(0; 0)$, $A(0; 20)$, $C(15; 0)$, $H(9{,}6; 7{,}2)$; la circunferencia de diámetro BH tiene centro $(4{,}8; 3{,}6)$ y radio $6$, y corta al eje $Y$ en $P(0; 7{,}2)$, de modo que $BP = 7{,}2$ y $AP = 20 - 7{,}2 = 12{,}8$. (La alternativa 7,2 es $BP$.) **Respuesta: 12,8 (B).**

@ejercicio
id: ge-metricas-r04
tema: ge-metricas
nivel: 6
@q
P es un punto interior del rectángulo ABCD, con $PA = 3$, $PB = 4$ y $PC = 5$. ¿Cuánto mide $\overline{PD}$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,6.87],"D":[0,6.87],"P":[1.13,2.78]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["P","A","dash"],["P","B","dash"],["P","C","dash"],["P","D","dash"]],"len":[["P","A","3"],["P","B","4"],["P","C","5"]],"dots":["P"],"w":300}
@opts
A) 2
B) 3
C) 4
D) $3\sqrt{2}$
E) 5
@ans D
@idea
Tarjeta «Teorema de Pitágoras y ternas»: desde P se bajan perpendiculares a los lados del rectángulo; cada segmento $PA$, $PB$, $PC$, $PD$ es hipotenusa de un triángulo rectángulo cuyos catetos son esas distancias. Lo delata que aparecen cuatro distancias a los vértices de un rectángulo.
@pista
Llama $p$, $q$, $u$, $v$ a las distancias de P a los cuatro lados y escribe $PA^2$, $PB^2$, $PC^2$ y $PD^2$ con Pitágoras.
@trad
Sean $p$ y $q$ las distancias de P a los lados $\overline{AD}$ y $\overline{BC}$ (horizontales), y $u$ y $v$ las distancias de P a $\overline{AB}$ y $\overline{CD}$ (verticales). Por Pitágoras:

$PA^2 = p^2 + u^2$, $PB^2 = q^2 + u^2$, $PC^2 = q^2 + v^2$, $PD^2 = p^2 + v^2$.

Sumando por pares: $PA^2 + PC^2 = p^2 + q^2 + u^2 + v^2 = PB^2 + PD^2$.

Entonces $9 + 25 = 16 + PD^2$, luego $PD^2 = 18$ y $PD = 3\sqrt{2}$.

**Respuesta: $3\sqrt{2}$ (D).**
@fast
En todo rectángulo y para cualquier punto P: $PA^2 + PC^2 = PB^2 + PD^2$ (vértices opuestos). Así $PD^2 = 9 + 25 - 16 = 18$. Comprobación numérica: con $AB = 4$, $P(1{,}125; 2{,}781)$ y $D(0; 6{,}872)$ se obtiene $PD = \sqrt{1{,}125^2 + 4{,}091^2} \approx 4{,}243 = 3\sqrt{2}$. **Respuesta: $3\sqrt{2}$ (D).**
