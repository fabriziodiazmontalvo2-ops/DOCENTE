@ejercicio
id: rm-induccion-p01
tema: rm-induccion
nivel: 3
pred: 2027-I
@q
Halla la suma de las cifras del resultado de

$$E=(\underbrace{99\ldots 995}_{20\ \text{cifras}})^2$$
@opts
A) 171
B) 180
C) 178
D) 187
E) 169
@ans C
@idea
Se aplica **Razonamiento inductivo**: se calculan los casos pequeños (2, 3 y 4 cifras), se descubre cómo crece la suma de cifras y se generaliza a 20 cifras.
@pista
Calcula $95^2$, $995^2$ y $9\,995^2$ y suma las cifras de cada resultado.
@trad
Casos pequeños:

| Número | Cuadrado | Suma de cifras |
|---|---|---|
| $95$ (2 cifras) | $9\,025$ | $16$ |
| $995$ (3 cifras) | $990\,025$ | $25$ |
| $9\,995$ (4 cifras) | $99\,900\,025$ | $34$ |

Con $n$ cifras, el cuadrado empieza con $n-1$ nueves, sigue con $n-1$ ceros y termina en 25. La suma de cifras es $9(n-1)+2+5=9(n-1)+7$, que aumenta de 9 en 9.

Para $n=20$: $9\cdot 19+7=171+7=178$.

Comprobación algebraica: $(10^{20}-5)^2=10^{40}-10^{21}+25$, que es diecinueve nueves, diecinueve ceros y 25: $19\cdot 9+2+5=178$.

Las trampas: 171 olvida las cifras 2 y 5 del final; 187 usa 20 nueves en lugar de 19.

**Respuesta: 178 (C).**
@fast
Suma de cifras $=9(n-1)+7$, con $n$ el número de cifras: $9\cdot 19+7=178$.

@ejercicio
id: rm-induccion-p02
tema: rm-induccion
nivel: 4
pred: 2027-I
@q
Se sabe que

$$\overline{abc}\times a=3\,744;\qquad \overline{abc}\times b=1\,248;\qquad \overline{abc}\times c=2\,496$$

Calcula la suma de las cifras del resultado de $\overline{abc}\times\overline{cba}$.
@opts
A) 36
B) 18
C) 24
D) 30
E) 27
@ans E
@idea
Se aplica **Criptoaritmética con productos parciales**: al multiplicar por $\overline{cba}=100c+10b+a$, el resultado se arma con los productos por cada cifra, desplazados según su orden. No hace falta hallar $\overline{abc}$, aunque también puede hallarse.
@pista
Escribe $\overline{cba}=100c+10b+a$ y distribuye: aparecen justo los tres productos dados.
@trad
**Con productos parciales.**

$$\overline{abc}\times\overline{cba}=100\,(\overline{abc}\times c)+10\,(\overline{abc}\times b)+\overline{abc}\times a$$

$$=100(2\,496)+10(1\,248)+3\,744=249\,600+12\,480+3\,744=265\,824$$

**Comprobación hallando el número.** Los productos están en la razón $3\,744:1\,248:2\,496=3:1:2$, así que $a=3b$ y $c=2b$. Con $b=1$ sería $312\times 1=312\ne 1\,248$; con $b=2$: $\overline{abc}=624$ y $624\times 2=1\,248$. Cumple ($b=3$ daría $a=9$, $c=6$ y $936\times 3\ne 1\,248$). Entonces $624\times 426=265\,824$.

Suma de cifras: $2+6+5+8+2+4=27$.

Las trampas: 36 es la suma de cifras de $624^2$; 18 sale de multiplicar por $246$ o por $642$ en lugar de $426$.

**Respuesta: 27 (E).**
@fast
$100\cdot 2\,496+10\cdot 1\,248+3\,744=265\,824$ y sus cifras suman 27.

@ejercicio
id: rm-induccion-p03
tema: rm-induccion
nivel: 4
pred: 2027-I
@q
Halla $\overline{abcd}+\overline{mnpq}+\overline{xyzw}$, si:

$$\overline{ab}+\overline{mn}+\overline{xy}=80$$

$$\overline{ad}+\overline{mq}+\overline{xw}=75$$

$$\overline{cb}+\overline{pn}+\overline{zy}=120$$
@opts
A) 8 115
B) 8 195
C) 8 075
D) 8 120
E) 7 995
@ans A
@idea
Se aplica **Criptoaritmética por columnas**: en una suma de números del mismo tamaño solo importan las sumas de cada columna (millares, centenas, decenas y unidades). Cada dato es una combinación de esas sumas, y la suma pedida se arma combinando los datos, sin hallar las cifras.
@pista
Llama $A=a+m+x$, $B=b+n+y$, $C=c+p+z$ y $D=d+q+w$. Escribe cada dato y la suma pedida con esas letras.
@trad
Con $A=a+m+x$ (millares), $B=b+n+y$ (centenas), $C=c+p+z$ (decenas) y $D=d+q+w$ (unidades):

- Primer dato: $10A+B=80$.
- Segundo dato: $10A+D=75$.
- Tercer dato: $10C+B=120$.

La suma pedida es $T=1000A+100B+10C+D=100(10A+B)+(10C+D)$.

Falta $10C+D$, que sale de combinar los datos: $(10C+B)+(10A+D)-(10A+B)=10C+D$, es decir, $120+75-80=115$.

$T=100\cdot 80+115=8\,115$.

Comprobación con números concretos: $2\,735+1\,468+3\,912=8\,115$, y ahí $27+14+39=80$, $25+18+32=75$ y $37+64+19=120$.

Las trampas: 8 195 suma $8\,000+75+120$ sin restar el 80; 8 075 y 8 120 usan solo uno de los dos últimos datos.

**Respuesta: 8 115 (A).**
@fast
$T=100\cdot 80+(120+75-80)=99\cdot 80+75+120=8\,115$.

@ejercicio
id: rm-induccion-p04
tema: rm-induccion
nivel: 5
pred: 2027-I
@q
En los casilleros blancos de la tabla se colocan los dígitos 1; 1; 2; 2; 3; 3; 4; 4, uno en cada casillero, de modo que entre los dos 1 haya exactamente un casillero, entre los dos 2 haya exactamente dos casilleros, entre los dos 3 haya tres casilleros y entre los dos 4 haya cuatro casilleros. El casillero sombreado (el quinto) no lleva dígito, pero sí se cuenta como casillero.

@fig {"t":"geo","pts":{"_b0":[0,0],"_t0":[0,1],"_b1":[1,0],"_t1":[1,1],"_b2":[2,0],"_t2":[2,1],"_b3":[3,0],"_t3":[3,1],"_b4":[4,0],"_t4":[4,1],"_b5":[5,0],"_t5":[5,1],"_b6":[6,0],"_t6":[6,1],"_b7":[7,0],"_t7":[7,1],"_b8":[8,0],"_t8":[8,1],"_b9":[9,0],"_t9":[9,1]},"seg":[["_b0","_t0"],["_b1","_t1"],["_b2","_t2"],["_b3","_t3"],["_b4","_t4"],["_b5","_t5"],["_b6","_t6"],["_b7","_t7"],["_b8","_t8"],["_b9","_t9"],["_b0","_b9"],["_t0","_t9"]],"shade":[["_b4","_b5","_t5","_t4"]],"txt":[{"at":[0.5,-0.45],"t":"1"},{"at":[1.5,-0.45],"t":"2"},{"at":[2.5,-0.45],"t":"3"},{"at":[3.5,-0.45],"t":"4"},{"at":[4.5,-0.45],"t":"5"},{"at":[5.5,-0.45],"t":"6"},{"at":[6.5,-0.45],"t":"7"},{"at":[7.5,-0.45],"t":"8"},{"at":[8.5,-0.45],"t":"9"}],"w":320}

¿Cuánto suman los dígitos de los dos casilleros vecinos al sombreado?
@opts
A) 3
B) 5
C) 6
D) 7
E) 4
@ans B
@idea
Se aplica **Razonamiento deductivo con casos**: se ubica primero el dígito más restrictivo (el 4, que ocupa dos casilleros separados por cuatro), se analizan sus pocas posiciones posibles y se descarta cada caso en que los demás pares ya no caben. La simetría de la tabla reduce los casos a la mitad.
@pista
Los dos 4 ocupan casilleros $i$ e $i+5$. ¿Qué parejas son posibles sin usar el casillero 5? Al reflejar la tabla, una solución se convierte en otra.
@trad
Numera los casilleros del 1 al 9 (el 5 es el sombreado). Un par de dígitos $k$ ocupa los casilleros $i$ e $i+k+1$.

**Los 4** van en $(1;6)$, $(2;7)$, $(3;8)$ o $(4;9)$. Al reflejar la tabla (el casillero $j$ pasa al $10-j$), $(1;6)$ se convierte en $(4;9)$ y $(2;7)$ en $(3;8)$. Basta estudiar $(1;6)$ y $(2;7)$; las otras dos dan las soluciones reflejadas.

**Caso 4 en (1; 6).** Libres: 2, 3, 4, 7, 8, 9. Los 3 necesitan $(i;\,i+4)$: solo $(3;7)$ o $(4;8)$. Con $(3;7)$ quedan 2, 4, 8, 9 y no hay dos casilleros libres separados por dos para los 2. Con $(4;8)$ quedan 2, 3, 7, 9 y tampoco. Se descarta.

**Caso 4 en (2; 7).** Libres: 1, 3, 4, 6, 8, 9. Los 3 solo caben en $(4;8)$. Quedan 1, 3, 6, 9: los 2 van en $(3;6)$ o en $(6;9)$. Con $(3;6)$ quedan 1 y 9, que no están separados por un casillero. Con $(6;9)$ quedan 1 y 3: ahí van los 1.

Solución: $1\ 4\ 1\ 3\ \blacksquare\ 2\ 4\ 3\ 2$, y su reflejo: $2\ 3\ 4\ 2\ \blacksquare\ 3\ 1\ 4\ 1$.

En ambas, los vecinos del sombreado (casilleros 4 y 6) son un 3 y un 2: suman $3+2=5$.

La trampa: 3 es la suma del primer y del último casillero ($1+2$), que también es igual en las dos soluciones, pero no es lo que se pregunta.

**Respuesta: 5 (B).**
