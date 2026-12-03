@ejercicio
id: rm-sucesiones-p01
tema: rm-sucesiones
nivel: 3
pred: 2027-I
@q
Halla $m+n$ en la sucesión:

$$-7;\ -5;\ 1;\ 11;\ 25;\ m;\ n$$
@opts
A) 108
B) 100
C) 104
D) 96
E) 118
@ans A
@idea
Se aplica **Sucesiones de segundo orden**: las diferencias entre términos consecutivos no son constantes, pero sus diferencias sí. Se completa la fila de diferencias y se reconstruyen los términos que faltan.
@pista
Calcula las diferencias: $+2,\ +6,\ +10,\ +14$. ¿Cómo crecen?
@trad
Diferencias sucesivas y segundas diferencias:

@fig {"t":"seq","items":["−7","−5","1","11","25","m","n"],"ops":[["+2","+6","+10","+14","+18","+22"],["+4","+4","+4","+4","+4"]]}

Las diferencias aumentan de 4 en 4: después de $+14$ vienen $+18$ y $+22$.

$m=25+18=43$ y $n=43+22=65$.

Comprobación con el término general: $t_k=2k^2-4k-5$ da $t_1=-7$, $t_2=-5$, $t_3=1$, $t_4=11$, $t_5=25$, $t_6=72-24-5=43$ y $t_7=98-28-5=65$.

$m+n=43+65=108$.

Las trampas: 100 sale si las diferencias se continúan de 2 en 2 ($+16$, $+18$); 104, si se repite $+18$ para hallar $n$.

**Respuesta: 108 (A).**
@fast
Con segundas diferencias constantes ($+4$), las siguientes diferencias son $18$ y $22$: $m=43$ y $n=m+22$. Entonces $m+n=2\cdot 43+22=108$.

@ejercicio
id: rm-sucesiones-p02
tema: rm-sucesiones
nivel: 4
pred: 2027-I
@q
Los tres primeros términos de una sucesión geométrica creciente son

$$(x-3);\quad (x+1);\quad (5x-7)$$

¿Qué lugar ocupa en la sucesión el término 1 458?
@opts
A) 6
B) 7
C) 8
D) 9
E) 5
@ans B
@idea
Se aplica **Sucesión geométrica**: en tres términos consecutivos $a;\ b;\ c$ se cumple $b^2=a\cdot c$ (el término central es media geométrica de los extremos). Con eso se halla $x$, luego la razón y el lugar pedido con $t_n=t_1\cdot r^{\,n-1}$.
@pista
Plantea $(x+1)^2=(x-3)(5x-7)$ y descarta la raíz que no da una sucesión creciente.
@trad
Por ser geométrica: $(x+1)^2=(x-3)(5x-7)$.

$$x^2+2x+1=5x^2-22x+21\;\Rightarrow\;4x^2-24x+20=0\;\Rightarrow\;x^2-6x+5=0$$

$(x-1)(x-5)=0$, así que $x=1$ o $x=5$.

Con $x=1$ los términos son $-2;\ 2;\ -2$ (razón $-1$): la sucesión no es creciente, se descarta. Con $x=5$ los términos son $2;\ 6;\ 18$, de razón $r=3$.

Término general: $t_n=2\cdot 3^{\,n-1}$. Igualando: $2\cdot 3^{\,n-1}=1\,458\Rightarrow 3^{\,n-1}=729=3^6\Rightarrow n=7$.

Comprobación: $2;\ 6;\ 18;\ 54;\ 162;\ 486;\ 1\,458$: es el séptimo término.

La trampa: 6 sale si se iguala el exponente $n-1$ a la respuesta sin sumar 1.

**Respuesta: 7 (B).**

@ejercicio
id: rm-sucesiones-p03
tema: rm-sucesiones
nivel: 4
pred: 2027-I
@q
¿Qué término continúa en la sucesión?

$$2;\ 10;\ 82;\ 730;\ 6\,562;\ \dots$$
@opts
A) 59 049
B) 52 488
C) 59 058
D) 53 218
E) 59 050
@ans E
@idea
Se aplica **Sucesiones con regla multiplicativa**: cuando los términos crecen muy rápido, se compara cada término con el anterior multiplicado por un número fijo, o se buscan potencias cercanas ($9,\ 81,\ 729,\ 6\,561$).
@pista
Compara cada término con una potencia de 9: $10=9+1$, $82=81+1$…
@trad
**Primera forma (regla entre términos).** Cada término es 9 veces el anterior menos 8: $9\cdot 2-8=10$, $9\cdot 10-8=82$, $9\cdot 82-8=730$, $9\cdot 730-8=6\,562$. El siguiente es $9\cdot 6\,562-8=59\,058-8=59\,050$.

**Segunda forma (término general).** $2=9^0+1$, $10=9^1+1$, $82=9^2+1$, $730=9^3+1$, $6\,562=9^4+1$. Luego $t_6=9^5+1=59\,049+1=59\,050$.

Las dos formas coinciden. También se ve en las diferencias: $8,\ 72,\ 648,\ 5\,832$ se multiplican por 9, así que la siguiente es $52\,488$ y $6\,562+52\,488=59\,050$.

Las trampas: 59 049 olvida el $+1$; 59 058 olvida restar 8; 52 488 es la siguiente diferencia, no el término.

**Respuesta: 59 050 (E).**
@fast
Términos $=9^{\,n-1}+1$: el sexto es $9^5+1=59\,050$.

@ejercicio
id: rm-sucesiones-p04
tema: rm-sucesiones
nivel: 4
pred: 2027-I
@q
Dada la sucesión

$$7;\ 13;\ 19;\ 25;\ \dots$$

indica el valor de verdad de las siguientes proposiciones:

I. El término de lugar $(n-1)$ es $6n-5$.

II. La sucesión tiene 149 términos de tres cifras.

III. La diferencia entre el mayor y el menor de sus términos de tres cifras es 894.
@opts
A) VVV
B) FFV
C) VFV
D) VFF
E) FVV
@ans C
@idea
Se aplica **Progresión aritmética**: con primer término 7 y razón 6, el término general es $t_n=6n+1$. Para contar los términos de tres cifras se resuelve $100\le t_n\le 999$ con $n$ entero.
@pista
Halla $t_n$, luego reemplaza $n$ por $n-1$. Para la II, ¿entre qué valores enteros está $n$ si $100\le 6n+1\le 999$?
@trad
Razón $r=6$ y $t_1=7$: $t_n=7+6(n-1)=6n+1$.

I. $t_{n-1}=6(n-1)+1=6n-5$. **Verdadera**.

II. $100\le 6n+1\le 999\Rightarrow 99\le 6n\le 998\Rightarrow 16{,}5\le n\le 166{,}3$. Los valores enteros van de $n=17$ a $n=166$: son $166-17+1=150$ términos, no 149. **Falsa**.

III. El menor término de tres cifras es $t_{17}=103$ y el mayor es $t_{166}=997$. Su diferencia es $997-103=894$. **Verdadera**.

Comprobación de III: $894=6\cdot 149$, es decir, del término 17 al 166 hay 149 saltos de 6 (y 150 términos).

**Respuesta: VFV (C).**
@fast
Los términos de tres cifras van de 103 a 997: diferencia $894=6\cdot 149$, o sea 149 saltos y **150** términos. Eso decide II (F) y III (V) a la vez; I es reemplazo directo en $6n+1$.

@ejercicio
id: rm-sucesiones-p05
tema: rm-sucesiones
nivel: 4
pred: 2027-I
@q
Con palitos de fósforo iguales se forman las siguientes figuras:

@fig {"t":"geo","pts":{"_t1_0_0":[0,0],"_t1_0_1":[1,0],"_t1_1_0":[0.5,0.866],"_t2_0_0":[1.9,0],"_t2_0_1":[2.9,0],"_t2_0_2":[3.9,0],"_t2_1_0":[2.4,0.866],"_t2_1_1":[3.4,0.866],"_t2_2_0":[2.9,1.732],"_t3_0_0":[4.8,0],"_t3_0_1":[5.8,0],"_t3_0_2":[6.8,0],"_t3_0_3":[7.8,0],"_t3_1_0":[5.3,0.866],"_t3_1_1":[6.3,0.866],"_t3_1_2":[7.3,0.866],"_t3_2_0":[5.8,1.732],"_t3_2_1":[6.8,1.732],"_t3_3_0":[6.3,2.598]},"seg":[["_t1_0_0","_t1_0_1"],["_t1_0_0","_t1_1_0"],["_t1_0_1","_t1_1_0"],["_t2_0_0","_t2_0_1"],["_t2_0_0","_t2_1_0"],["_t2_0_1","_t2_1_0"],["_t2_0_1","_t2_0_2"],["_t2_0_1","_t2_1_1"],["_t2_0_2","_t2_1_1"],["_t2_1_0","_t2_1_1"],["_t2_1_0","_t2_2_0"],["_t2_1_1","_t2_2_0"],["_t3_0_0","_t3_0_1"],["_t3_0_0","_t3_1_0"],["_t3_0_1","_t3_1_0"],["_t3_0_1","_t3_0_2"],["_t3_0_1","_t3_1_1"],["_t3_0_2","_t3_1_1"],["_t3_0_2","_t3_0_3"],["_t3_0_2","_t3_1_2"],["_t3_0_3","_t3_1_2"],["_t3_1_0","_t3_1_1"],["_t3_1_0","_t3_2_0"],["_t3_1_1","_t3_2_0"],["_t3_1_1","_t3_1_2"],["_t3_1_1","_t3_2_1"],["_t3_1_2","_t3_2_1"],["_t3_2_0","_t3_2_1"],["_t3_2_0","_t3_3_0"],["_t3_2_1","_t3_3_0"]],"txt":[{"at":[0.5,-0.45],"t":"Fig. 1"},{"at":[2.9,-0.45],"t":"Fig. 2"},{"at":[6.3,-0.45],"t":"Fig. 3"}],"w":340}

Cada palito es un lado de un triangulito. ¿Cuántos palitos se necesitan para formar la figura 20?
@opts
A) 570
B) 600
C) 660
D) 630
E) 693
@ans D
@idea
Se aplica **Sucesiones gráficas**: se cuentan los palitos de las primeras figuras (3, 9, 18, …) y se busca la ley. La clave visual es que cada palito pertenece a un solo triangulito con la punta hacia arriba.
@pista
Cuenta los triangulitos con la punta hacia arriba en cada figura: 1, 3, 6, … ¿Cuántos palitos aporta cada uno?
@trad
Conteo directo: figura 1, 3 palitos; figura 2, 9 palitos; figura 3, 18 palitos. Las diferencias son $+6$ y $+9$, y la siguiente sería $+12$ (la figura 4 tiene 30): crece como un número triangular por 3.

Explicación: en la figura $n$ hay $1+2+\dots+n=\dfrac{n(n+1)}{2}$ triangulitos con la punta hacia arriba, y cada palito es lado de **exactamente uno** de ellos (los triangulitos con la punta hacia abajo se forman con palitos ya contados). Entonces:

$$P(n)=3\cdot\frac{n(n+1)}{2}$$

Comprobación: $P(1)=3$, $P(2)=9$, $P(3)=18$.

Figura 20: $P(20)=3\cdot\dfrac{20\cdot 21}{2}=3\cdot 210=630$.

Las trampas: 570 es $P(19)$ y 693 es $P(21)$; 600 sale de $3\cdot\dfrac{20\cdot 20}{2}$, si se usa $n^2$ en lugar de $n(n+1)$.

**Respuesta: 630 (D).**
@fast
Triangulitos hacia arriba en la figura 20: $\dfrac{20\cdot 21}{2}=210$. Cada uno aporta 3 palitos propios: $3\cdot 210=630$.

@ejercicio
id: rm-sucesiones-p06
tema: rm-sucesiones
nivel: 5
pred: 2027-I
@q
En la siguiente secuencia, cada triángulo sombreado de una figura se divide uniendo los puntos medios de sus lados, y el triángulo central que se forma queda en blanco:

@fig {"t":"geo","pts":{"_f1a":[0,0],"_f1b":[2.4,0],"_f1c":[1.2,2.078],"_q0":[0,0],"_q1":[2.4,0],"_q2":[1.2,2.078],"_f2a":[3,0],"_f2b":[5.4,0],"_f2c":[4.2,2.078],"_q3":[3,0],"_q4":[4.2,0],"_q5":[3.6,1.039],"_q6":[4.2,0],"_q7":[5.4,0],"_q8":[4.8,1.039],"_q9":[3.6,1.039],"_q10":[4.8,1.039],"_q11":[4.2,2.078],"_f3a":[6,0],"_f3b":[8.4,0],"_f3c":[7.2,2.078],"_q12":[6,0],"_q13":[6.6,0],"_q14":[6.3,0.52],"_q15":[6.6,0],"_q16":[7.2,0],"_q17":[6.9,0.52],"_q18":[6.3,0.52],"_q19":[6.9,0.52],"_q20":[6.6,1.039],"_q21":[7.2,0],"_q22":[7.8,0],"_q23":[7.5,0.52],"_q24":[7.8,0],"_q25":[8.4,0],"_q26":[8.1,0.52],"_q27":[7.5,0.52],"_q28":[8.1,0.52],"_q29":[7.8,1.039],"_q30":[6.6,1.039],"_q31":[7.2,1.039],"_q32":[6.9,1.559],"_q33":[7.2,1.039],"_q34":[7.8,1.039],"_q35":[7.5,1.559],"_q36":[6.9,1.559],"_q37":[7.5,1.559],"_q38":[7.2,2.078]},"shade":[["_q0","_q1","_q2"],["_q3","_q4","_q5"],["_q6","_q7","_q8"],["_q9","_q10","_q11"],["_q12","_q13","_q14"],["_q15","_q16","_q17"],["_q18","_q19","_q20"],["_q21","_q22","_q23"],["_q24","_q25","_q26"],["_q27","_q28","_q29"],["_q30","_q31","_q32"],["_q33","_q34","_q35"],["_q36","_q37","_q38"]],"seg":[["_f1a","_f1b"],["_f1b","_f1c"],["_f1c","_f1a"],["_f2a","_f2b"],["_f2b","_f2c"],["_f2c","_f2a"],["_f3a","_f3b"],["_f3b","_f3c"],["_f3c","_f3a"]],"txt":[{"at":[1.2,-0.4],"t":"Fig. 1"},{"at":[4.2,-0.4],"t":"Fig. 2"},{"at":[7.2,-0.4],"t":"Fig. 3"}],"w":340}

Así, la figura 2 tiene 1 triángulo blanco y la figura 3 tiene 4 triángulos blancos (uno grande y tres medianos). ¿Cuántos triángulos blancos habrá en la figura 7?
@opts
A) 121
B) 243
C) 365
D) 729
E) 364
@ans E
@idea
Se aplica **Sucesiones gráficas con crecimiento geométrico**: los triángulos sombreados se triplican en cada paso, y cada triángulo sombreado que se divide produce exactamente un triángulo blanco nuevo. Los blancos se acumulan como una suma de potencias de 3.
@pista
Cuenta los sombreados: 1, 3, 9, … Al pasar a la figura siguiente, ¿cuántos blancos nuevos aparecen?
@trad
Los triángulos sombreados de la figura $n$ son $S_n=3^{\,n-1}$: 1, 3, 9, 27, …

Al pasar de la figura $n-1$ a la figura $n$, cada uno de los $S_{n-1}$ triángulos sombreados se divide y deja **un** triángulo blanco nuevo. Por eso $B_n=B_{n-1}+3^{\,n-2}$, con $B_1=0$.

| Figura | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Sombreados | 1 | 3 | 9 | 27 | 81 | 243 | 729 |
| Blancos | 0 | 1 | 4 | 13 | 40 | 121 | 364 |

Con fórmula: $B_7=1+3+9+27+81+243=\dfrac{3^6-1}{3-1}=\dfrac{729-1}{2}=364$.

Las trampas: 121 son los blancos de la figura 6; 243 y 729 son los sombreados de las figuras 6 y 7.

**Respuesta: 364 (E).**
@fast
Blancos de la figura $n$: $B_n=\dfrac{3^{\,n-1}-1}{2}$ (comprueba: $B_3=\dfrac{9-1}{2}=4$). Para $n=7$: $\dfrac{729-1}{2}=364$.
