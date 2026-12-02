@ejercicio
id: es-estadistica-r01
tema: es-estadistica
nivel: 3
@q
La tabla muestra las edades de un grupo de personas, con algunos datos borrados. ($f_i$: frecuencia absoluta, $F_i$: frecuencia absoluta acumulada, $h_i$: frecuencia relativa.)

| Edad | $f_i$ | $F_i$ | $h_i$ |
|---|---|---|---|
| $[20;\ 30\rangle$ | 5 | | |
| $[30;\ 40\rangle$ | | 18 | |
| $[40;\ 50\rangle$ | | | 0,30 |
| $[50;\ 60\rangle$ | 11 | | 0,22 |
| $[60;\ 70]$ | | | |

¿Cuántas personas tienen $40$ años o más?
@opts
A) $17$
B) $35$
C) $32$
D) $37$
E) $30$
@ans C
@idea
Tarjeta «La tabla de frecuencias»: $h_i = \dfrac{f_i}{n}$ y $F_i$ es la suma de las $f_i$ hasta esa fila. El par $f_4 = 11$ y $h_4 = 0{,}22$ delata el total $n$; con $n$ se recuperan todas las frecuencias que faltan.
@pista
Primero halla $n$ con la fila $[50;\ 60\rangle$.
@trad
Fila $[50;\ 60\rangle$: $h_4 = \dfrac{f_4}{n} \Rightarrow 0{,}22 = \dfrac{11}{n} \Rightarrow n = 50$.

$f_3 = 0{,}30\cdot 50 = 15$.

$f_5 = n - (f_1 + f_2 + f_3 + f_4)$, y $f_2 = F_2 - f_1 = 18 - 5 = 13$. Entonces $f_5 = 50 - (5 + 13 + 15 + 11) = 6$.

Con $40$ años o más: $f_3 + f_4 + f_5 = 15 + 11 + 6 = 32$.

**Respuesta: $32$ (C).**
@fast
Con $n = 50$, las personas menores de $40$ son $F_2 = 18$; las de $40$ o más son $50 - 18 = 32$. **Respuesta: $32$ (C).**

@ejercicio
id: es-estadistica-r02
tema: es-estadistica
nivel: 5
@q
La ojiva muestra la frecuencia relativa acumulada $H_i\,(\%)$ de las edades de los trabajadores de una empresa; el eje horizontal marca los límites de las clases $[10;\ 20\rangle$, $[20;\ 30\rangle$, $\dots$, $[50;\ 60]$.

@fig {"t":"line","xs":["10","20","30","40","50","60"],"ys":[0,10,20,60,90,100],"ylabel":"Hi (%) - edades en años"}

Calcula la suma de la mediana y del tercer cuartil de las edades.
@opts
A) $75$
B) $76{,}25$
C) $80$
D) $85$
E) $82{,}5$
@ans E
@idea
Tarjeta «Mediana y moda con intervalos»: la mediana es el valor con $H = 50\,\%$ y el tercer cuartil el valor con $H = 75\,\%$. En la ojiva se ubica la clase donde se alcanza ese porcentaje y se interpola linealmente dentro de ella, como en $L_i + A\cdot\dfrac{\text{falta}}{f_i}$.
@pista
La mediana está en $[30;\ 40\rangle$ (donde $H$ pasa de $20$ a $60$); el tercer cuartil, en $[40;\ 50\rangle$ (de $60$ a $90$).
@trad
**Mediana** ($50\,\%$), clase $[30;\ 40\rangle$ con $H$ de $20\,\%$ a $60\,\%$: 
$$Me = 30 + 10\cdot\dfrac{50 - 20}{60 - 20} = 30 + 7{,}5 = 37{,}5$$

**Tercer cuartil** ($75\,\%$), clase $[40;\ 50\rangle$ con $H$ de $60\,\%$ a $90\,\%$:
$$Q_3 = 40 + 10\cdot\dfrac{75 - 60}{90 - 60} = 40 + 5 = 45$$

Suma: $37{,}5 + 45 = 82{,}5$.

Los otros valores salen de errores típicos: $76{,}25$ es $Q_1 + Q_3$ ($31{,}25 + 45$).

**Respuesta: $82{,}5$ (E).**
@fast
Interpola en la ojiva (segmentos rectos): de $(30;\ 20)$ a $(40;\ 60)$ cada $4\,\%$ avanza $1$ año, así que $50\,\%$ queda a $7{,}5$ años de $30$. De $(40;\ 60)$ a $(50;\ 90)$ cada $3\,\%$ avanza $1$ año y $75\,\%$ queda a $5$ años de $40$. Suma $37{,}5 + 45 = 82{,}5$. **Respuesta: $82{,}5$ (E).**

@ejercicio
id: es-estadistica-r03
tema: es-estadistica
nivel: 6
@q
En el gráfico circular se muestra el medio de transporte que prefieren los alumnos de una academia: $A$ ocupa un sector de $90^\circ$, $B$ representa el $15\,\%$ y los sectores de $C$ y $D$ miden $2x$ y $x$, respectivamente. Si hay $100$ alumnos más que prefieren $C$ que $B$, ¿cuántos alumnos prefieren $D$?

@fig {"t":"geo","pts":{"O":[0,0],"_P0":[1,0],"_P1":[0,1],"_P2":[-0.809,0.588],"_P3":[0.309,-0.951]},"seg":[["O","_P0"],["O","_P1"],["O","_P2"],["O","_P3"]],"circ":[{"c":"O","r":1}],"ang":[{"v":"O","a":"_P0","b":"_P1","t":"90°"},{"v":"O","a":"_P1","b":"_P2","t":"15 %"},{"v":"O","a":"_P2","b":"_P3","t":"2x"},{"v":"O","a":"_P3","b":"_P0","t":"x"}],"txt":[{"at":[0.62,0.62],"t":"A"},{"at":[-0.36,0.78],"t":"B"},{"at":[-0.72,-0.5],"t":"C"},{"at":[0.62,-0.62],"t":"D"}],"w":300}
@opts
A) $60$
B) $100$
C) $120$
D) $80$
E) $160$
@ans D
@idea
Tarjeta «Gráficos: barras, líneas y circular»: la vuelta completa mide $360^\circ$ y equivale al $100\,\%$; cada sector es proporcional a su cantidad ($1\,\% \leftrightarrow 3{,}6^\circ$). Aquí hay que convertir $15\,\%$ en grados, hallar $x$ con la suma de ángulos y luego usar la diferencia de alumnos para obtener el total.
@pista
$15\,\%$ de $360^\circ$ son $54^\circ$. Luego $90 + 54 + 2x + x = 360$.
@trad
$B$: $15\,\%$ de $360^\circ = 54^\circ$.

Suma de ángulos: $90^\circ + 54^\circ + 2x + x = 360^\circ \Rightarrow 3x = 216^\circ \Rightarrow x = 72^\circ$.

Por tanto $C = 144^\circ$ ($40\,\%$) y $D = 72^\circ$ ($20\,\%$).

La diferencia $C - B = 40\,\% - 15\,\% = 25\,\%$ del total son $100$ alumnos, así que el total es $400$.

Prefieren $D$: $20\,\%$ de $400 = 80$ alumnos.

**Respuesta: $80$ (D).**
@fast
En porcentajes: $A = 25\,\%$, $B = 15\,\%$ y $C + D = 60\,\%$ con $C = 2D$, luego $D = 20\,\%$ y $C = 40\,\%$. La diferencia $C - B = 25\,\%$ vale $100$, así que cada $1\,\%$ son $4$ alumnos y $D = 20\cdot 4 = 80$. **Respuesta: $80$ (D).**

@ejercicio
id: es-estadistica-r04
tema: es-estadistica
nivel: 6
@q
El gráfico muestra las ventas mensuales (en miles de soles) de una tienda durante el primer semestre.

@fig {"t":"bar","cats":["Ene","Feb","Mar","Abr","May","Jun"],"vals":[40,50,45,60,54,70],"ylabel":"Ventas (miles de S/)"}

Indica el valor de verdad de las proposiciones:

I. La mediana de las ventas mensuales es $52$ mil soles.

II. El mayor aumento porcentual entre dos meses consecutivos ocurrió de mayo a junio.

III. Las ventas del segundo trimestre (abril a junio) superan a las del primer trimestre en más de $35\,\%$.
@opts
A) VVV
B) VFV
C) FFV
D) VVF
E) FVF
@ans B
@idea
Tarjetas «Media, mediana y moda» y «Gráficos: barras, líneas y circular»: cada proposición se verifica con los valores leídos del gráfico. En II, **aumento porcentual** es $\dfrac{\text{variación}}{\text{valor anterior}}$, que no coincide con el mayor aumento absoluto; en III se compara con el trimestre inicial.
@pista
Lee los valores: $40, 50, 45, 60, 54, 70$. Ordénalos para la mediana y calcula cada aumento dividido entre el mes anterior.
@trad
**I.** Ordenados: $40, 45, 50, 54, 60, 70$. Con $6$ datos la mediana es el promedio de los centrales: $\dfrac{50 + 54}{2} = 52$. **Verdadera.**

**II.** Aumentos porcentuales: Ene a Feb $\dfrac{10}{40} = 25\,\%$; Mar a Abr $\dfrac{15}{45} = 33{,}3\,\%$; May a Jun $\dfrac{16}{54} = 29{,}6\,\%$. El mayor es de marzo a abril (aunque de mayo a junio el aumento absoluto, $16$, sea el mayor). **Falsa.**

**III.** Primer trimestre: $40 + 50 + 45 = 135$. Segundo: $60 + 54 + 70 = 184$. Aumento: $\dfrac{184 - 135}{135} = \dfrac{49}{135} \approx 36{,}3\,\% > 35\,\%$. **Verdadera.**

Se tiene V, F, V.

**Respuesta: VFV (B).**
@fast
II es la trampa: $16$ mil es el mayor aumento en soles, pero sobre una base de $54$; en cambio $15$ sobre $45$ rinde más. En III basta ver que $35\,\%$ de $135$ es $47{,}25$ y el aumento real es $49$. **Respuesta: VFV (B).**
