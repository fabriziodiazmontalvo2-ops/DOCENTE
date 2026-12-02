@ejercicio
id: rm-psicotecnico-r01
tema: rm-psicotecnico
nivel: 3
@q
Un cubo de madera formado por $6\times 6\times 6$ cubitos iguales se pinta de azul por todas sus caras exteriores y luego se separa en cubitos. ¿Cuántos cubitos tienen **exactamente una** cara pintada?
@opts
A) 64
B) 72
C) 96
D) 144
E) 24
@ans C
@idea
Es la tarjeta **Vistas de sólidos y cubitos**, parte «cubo grande pintado». Los cubitos con una sola cara pintada están en el **interior de cada cara**, sin tocar las aristas.
@pista
Quita de cada cara el borde: ¿qué cuadrícula queda?
@trad
Cada cara del cubo es una cuadrícula de $6\times 6$. Los cubitos del borde de esa cara están en aristas o esquinas y tienen 2 o 3 caras pintadas. Con una sola cara pintada quedan los del interior: una cuadrícula de $(6-2)\times(6-2) = 4\times 4 = 16$ cubitos por cara.

Hay 6 caras:

$$6\cdot 16 = 96$$

Comprobación con los demás: 8 de 3 caras, $12\cdot 4 = 48$ de 2 caras, 64 de 0 caras: $8 + 48 + 96 + 64 = 216 = 6^3$.

**Respuesta: 96 (C).**
@fast
$6(n-2)^2 = 6\cdot 4^2 = 96$. El error típico es responder $(n-2)^3 = 64$, que son los cubitos del interior sin ninguna cara pintada.

@ejercicio
id: rm-psicotecnico-r02
tema: rm-psicotecnico
nivel: 5
@q
¿Cuántos de los cinco desarrollos de la figura se pueden doblar para formar un cubo?

@fig {"t":"geo","pts":{"_p0":[0,-1],"_p1":[1,-1],"_p2":[1,0],"_p3":[0,0],"_p4":[1,-1],"_p5":[2,-1],"_p6":[2,0],"_p7":[1,0],"_p8":[2,-1],"_p9":[3,-1],"_p10":[3,0],"_p11":[2,0],"_p12":[3,-1],"_p13":[4,-1],"_p14":[4,0],"_p15":[3,0],"_p16":[0,-2],"_p17":[1,-2],"_p18":[1,-1],"_p19":[0,-1],"_p20":[3,0],"_p21":[4,0],"_p22":[4,1],"_p23":[3,1],"_p24":[5.4,-1],"_p25":[6.4,-1],"_p26":[6.4,0],"_p27":[5.4,0],"_p28":[6.4,-1],"_p29":[7.4,-1],"_p30":[7.4,0],"_p31":[6.4,0],"_p32":[7.4,-1],"_p33":[8.4,-1],"_p34":[8.4,0],"_p35":[7.4,0],"_p36":[8.4,-1],"_p37":[9.4,-1],"_p38":[9.4,0],"_p39":[8.4,0],"_p40":[5.4,-2],"_p41":[6.4,-2],"_p42":[6.4,-1],"_p43":[5.4,-1],"_p44":[8.4,-2],"_p45":[9.4,-2],"_p46":[9.4,-1],"_p47":[8.4,-1],"_p48":[10.8,-1],"_p49":[11.8,-1],"_p50":[11.8,0],"_p51":[10.8,0],"_p52":[10.8,-2],"_p53":[11.8,-2],"_p54":[11.8,-1],"_p55":[10.8,-1],"_p56":[11.8,-2],"_p57":[12.8,-2],"_p58":[12.8,-1],"_p59":[11.8,-1],"_p60":[11.8,-3],"_p61":[12.8,-3],"_p62":[12.8,-2],"_p63":[11.8,-2],"_p64":[12.8,-3],"_p65":[13.8,-3],"_p66":[13.8,-2],"_p67":[12.8,-2],"_p68":[12.8,-4],"_p69":[13.8,-4],"_p70":[13.8,-3],"_p71":[12.8,-3],"_p72":[0,-7.5],"_p73":[1,-7.5],"_p74":[1,-6.5],"_p75":[0,-6.5],"_p76":[1,-7.5],"_p77":[2,-7.5],"_p78":[2,-6.5],"_p79":[1,-6.5],"_p80":[2,-7.5],"_p81":[3,-7.5],"_p82":[3,-6.5],"_p83":[2,-6.5],"_p84":[1,-8.5],"_p85":[2,-8.5],"_p86":[2,-7.5],"_p87":[1,-7.5],"_p88":[1,-9.5],"_p89":[2,-9.5],"_p90":[2,-8.5],"_p91":[1,-8.5],"_p92":[1,-10.5],"_p93":[2,-10.5],"_p94":[2,-9.5],"_p95":[1,-9.5],"_p96":[5.4,-7.5],"_p97":[6.4,-7.5],"_p98":[6.4,-6.5],"_p99":[5.4,-6.5],"_p100":[6.4,-7.5],"_p101":[7.4,-7.5],"_p102":[7.4,-6.5],"_p103":[6.4,-6.5],"_p104":[7.4,-7.5],"_p105":[8.4,-7.5],"_p106":[8.4,-6.5],"_p107":[7.4,-6.5],"_p108":[8.4,-7.5],"_p109":[9.4,-7.5],"_p110":[9.4,-6.5],"_p111":[8.4,-6.5],"_p112":[5.4,-8.5],"_p113":[6.4,-8.5],"_p114":[6.4,-7.5],"_p115":[5.4,-7.5],"_p116":[6.4,-6.5],"_p117":[7.4,-6.5],"_p118":[7.4,-5.5],"_p119":[6.4,-5.5]},"seg":[["_p0","_p1","bold"],["_p1","_p2","bold"],["_p2","_p3","bold"],["_p3","_p0","bold"],["_p4","_p5","bold"],["_p5","_p6","bold"],["_p6","_p7","bold"],["_p7","_p4","bold"],["_p8","_p9","bold"],["_p9","_p10","bold"],["_p10","_p11","bold"],["_p11","_p8","bold"],["_p12","_p13","bold"],["_p13","_p14","bold"],["_p14","_p15","bold"],["_p15","_p12","bold"],["_p16","_p17","bold"],["_p17","_p18","bold"],["_p18","_p19","bold"],["_p19","_p16","bold"],["_p20","_p21","bold"],["_p21","_p22","bold"],["_p22","_p23","bold"],["_p23","_p20","bold"],["_p24","_p25","bold"],["_p25","_p26","bold"],["_p26","_p27","bold"],["_p27","_p24","bold"],["_p28","_p29","bold"],["_p29","_p30","bold"],["_p30","_p31","bold"],["_p31","_p28","bold"],["_p32","_p33","bold"],["_p33","_p34","bold"],["_p34","_p35","bold"],["_p35","_p32","bold"],["_p36","_p37","bold"],["_p37","_p38","bold"],["_p38","_p39","bold"],["_p39","_p36","bold"],["_p40","_p41","bold"],["_p41","_p42","bold"],["_p42","_p43","bold"],["_p43","_p40","bold"],["_p44","_p45","bold"],["_p45","_p46","bold"],["_p46","_p47","bold"],["_p47","_p44","bold"],["_p48","_p49","bold"],["_p49","_p50","bold"],["_p50","_p51","bold"],["_p51","_p48","bold"],["_p52","_p53","bold"],["_p53","_p54","bold"],["_p54","_p55","bold"],["_p55","_p52","bold"],["_p56","_p57","bold"],["_p57","_p58","bold"],["_p58","_p59","bold"],["_p59","_p56","bold"],["_p60","_p61","bold"],["_p61","_p62","bold"],["_p62","_p63","bold"],["_p63","_p60","bold"],["_p64","_p65","bold"],["_p65","_p66","bold"],["_p66","_p67","bold"],["_p67","_p64","bold"],["_p68","_p69","bold"],["_p69","_p70","bold"],["_p70","_p71","bold"],["_p71","_p68","bold"],["_p72","_p73","bold"],["_p73","_p74","bold"],["_p74","_p75","bold"],["_p75","_p72","bold"],["_p76","_p77","bold"],["_p77","_p78","bold"],["_p78","_p79","bold"],["_p79","_p76","bold"],["_p80","_p81","bold"],["_p81","_p82","bold"],["_p82","_p83","bold"],["_p83","_p80","bold"],["_p84","_p85","bold"],["_p85","_p86","bold"],["_p86","_p87","bold"],["_p87","_p84","bold"],["_p88","_p89","bold"],["_p89","_p90","bold"],["_p90","_p91","bold"],["_p91","_p88","bold"],["_p92","_p93","bold"],["_p93","_p94","bold"],["_p94","_p95","bold"],["_p95","_p92","bold"],["_p96","_p97","bold"],["_p97","_p98","bold"],["_p98","_p99","bold"],["_p99","_p96","bold"],["_p100","_p101","bold"],["_p101","_p102","bold"],["_p102","_p103","bold"],["_p103","_p100","bold"],["_p104","_p105","bold"],["_p105","_p106","bold"],["_p106","_p107","bold"],["_p107","_p104","bold"],["_p108","_p109","bold"],["_p109","_p110","bold"],["_p110","_p111","bold"],["_p111","_p108","bold"],["_p112","_p113","bold"],["_p113","_p114","bold"],["_p114","_p115","bold"],["_p115","_p112","bold"],["_p116","_p117","bold"],["_p117","_p118","bold"],["_p118","_p119","bold"],["_p119","_p116","bold"]],"txt":[{"at":[1.5,-4.8],"t":"I"},{"at":[6.9,-4.8],"t":"II"},{"at":[12.3,-4.8],"t":"III"},{"at":[1.5,-11.3],"t":"IV"},{"at":[6.9,-11.3],"t":"V"}],"w":480}
@opts
A) 1
B) 2
C) 3
D) 4
E) 5
@ans D
@idea
Es la tarjeta **Envolvimientos: desarrollo del cubo**. Un desarrollo sirve solo si al doblarlo **ninguna cara se repite**. En una fila de 4 cuadrados, las dos caras que faltan (tapa y fondo) deben estar **una a cada lado** de la fila.
@pista
En los desarrollos con una fila de 4, mira de qué lado está cada cuadrado suelto.
@trad
**I.** Fila de 4 con un cuadrado suelto abajo (a la izquierda) y otro arriba (a la derecha): uno a cada lado de la fila. Forman la tapa y el fondo. **Sirve.**

**II.** Fila de 4 con **los dos** cuadrados sueltos abajo. Al doblar, ambos caen sobre la misma cara (el fondo) y falta la tapa. **No sirve.**

**III.** Escalera de 2-2-2. Cada tramo se dobla sobre el anterior y las 6 caras son distintas. **Sirve.**

**IV.** Columna de 4 cuadrados con un cuadrado a cada lado del primero (forma de cruz). Los dos sueltos son tapa y fondo. **Sirve.**

**V.** Fila de 4 con un cuadrado abajo en un extremo y otro arriba en el segundo cuadrado: uno a cada lado. **Sirve.**

Se comprobó cada desarrollo doblándolo paso a paso: sirven I, III, IV y V.

**Respuesta: 4 (D).**
@fast
Regla de las filas de 4: los dos cuadrados sueltos deben estar a **lados contrarios** de la fila. Solo II falla. Los otros tres tipos (cruz, escalera y 1-4-1 con lados contrarios) son desarrollos válidos.

@ejercicio
id: rm-psicotecnico-r03
tema: rm-psicotecnico
nivel: 6
@q
En un sistema hay cuatro ejes con las piezas siguientes:

| Eje | Piezas en ese eje | Medidas | Conexión con el eje siguiente |
|---|---|---|---|
| 1 | Polea A | radio 10 cm | faja **cruzada** con la polea B |
| 2 | Polea B y engranaje C | B: radio 25 cm; C: 24 dientes | C engrana con el engranaje D |
| 3 | Engranaje D y polea E | D: 16 dientes; E: radio 6 cm | faja **abierta** con la polea F |
| 4 | Polea F | radio 15 cm | |

Si la polea A da 500 vueltas en sentido horario, ¿cuántas vueltas da la polea F y en qué sentido?
@opts
A) 750 vueltas, horario
B) 120 vueltas, antihorario
C) 300 vueltas, horario
D) 120 vueltas, horario
E) 200 vueltas, antihorario
@ans D
@idea
Es la tarjeta **Engranajes y poleas**, con los cuatro tipos de unión: faja cruzada (invierte el sentido), mismo eje (conserva sentido y vueltas), engranajes en contacto (invierte) y faja abierta (conserva). Las vueltas se multiplican por la razón de cada unión.
@pista
Avanza eje por eje: A → B, C (mismo eje que B) → D, E (mismo eje que D) → F.
@trad
**A y B** (faja cruzada): $r_A\, n_A = r_B\, n_B$, entonces $10\cdot 500 = 25\cdot n_B$ y $n_B = 200$ vueltas. Sentido contrario: antihorario.

**C** está en el mismo eje que B: 200 vueltas, antihorario.

**C y D** (contacto): $24\cdot 200 = 16\cdot n_D$, entonces $n_D = 300$ vueltas. Sentido contrario al de C: horario.

**E** está en el mismo eje que D: 300 vueltas, horario.

**E y F** (faja abierta): $6\cdot 300 = 15\cdot n_F$, entonces $n_F = 120$ vueltas. Mismo sentido que E: horario.

**Respuesta: 120 vueltas, horario (D).**
@fast
Vueltas: $500\cdot\dfrac{10}{25}\cdot\dfrac{24}{16}\cdot\dfrac{6}{15} = 500\cdot 0{,}4\cdot 1{,}5\cdot 0{,}4 = 120$.

Sentido: la faja cruzada invierte, el contacto invierte y la faja abierta conserva. Dos inversiones: F gira como A, en sentido horario.

@ejercicio
id: rm-psicotecnico-r04
tema: rm-psicotecnico
nivel: 6
@q
Del juego de dominó doble seis (28 fichas) se retiran las fichas 0-1, 2-3 y 4-5. Con las 25 fichas que quedan se arman cadenas, de modo que en cada una los números que se tocan sean iguales. ¿Cuál es el menor número de cadenas con las que se pueden colocar **todas** las fichas restantes?
@opts
A) 6
B) 4
C) 1
D) 2
E) 3
@ans E
@idea
Es la tarjeta **Test de dominó**, parte de cadenas, unida a la de **Trazo sin levantar el lápiz** (Conteo de figuras): cada número es un punto, cada ficha una línea, y una cadena es un trazo. Con $2k$ números impares hacen falta $k$ trazos.
@pista
Cuenta cuántas veces aparece cada número en las 25 fichas, sin olvidar que las dobles muestran el número dos veces.
@trad
En las 28 fichas, cada número aparece 8 veces (par).

Al retirar 0-1, 2-3 y 4-5, cada uno de los números 0, 1, 2, 3, 4 y 5 pierde **una** aparición: queda 7 veces (impar). El 6 sigue apareciendo 8 veces (par).

Hay 6 números impares. Cada cadena tiene dos extremos y solo en los extremos puede quedar un número impar, así que cada cadena «resuelve» como máximo 2 números impares:

$$\frac{6}{2} = 3$$

Además, 3 cadenas bastan, porque las fichas restantes están todas conectadas.

**Respuesta: 3 (E).**
@fast
Números impares: $6$. Cadenas mínimas $= \dfrac{6}{2} = 3$.
