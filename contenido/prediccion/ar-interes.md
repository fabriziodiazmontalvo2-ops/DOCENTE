@ejercicio
id: ar-interes-p01
tema: ar-interes
nivel: 4
pred: 2027-I
@q
Un comerciante de Huancayo tiene dos letras de S/ 18 000 cada una, que vencen el mismo día. Descuenta una hoy y la otra 20 días después, ambas a la misma tasa de descuento comercial. Si la diferencia entre los valores actuales que recibió es S/ 240, ¿cuál es la tasa anual de descuento?
@opts
A) 18 %
B) 36 %
C) 24 %
D) 30 %
E) 12 %
@ans C
@idea
En el **descuento comercial**, $D=\dfrac{V_n\cdot r\cdot t}{36\,000}$ ($r$ en % anual, $t$ en días, año comercial de 360 días) y el valor actual es $V_a=V_n-D$. Si las dos letras tienen el mismo valor nominal y el mismo vencimiento, la diferencia de sus valores actuales es el descuento correspondiente a los **días de diferencia**.
@pista
La letra descontada 20 días después tiene 20 días menos por delante. ¿Cuánto se descuenta en esos 20 días?
@trad
Si hoy faltan $T$ días para el vencimiento, la primera letra se descuenta por $T$ días y la segunda por $T-20$ días:

$$V_{a_1}=18\,000-\frac{18\,000\cdot r\cdot T}{36\,000}\qquad V_{a_2}=18\,000-\frac{18\,000\cdot r\,(T-20)}{36\,000}$$

Al restar, los términos con $T$ se cancelan:

$$V_{a_2}-V_{a_1}=\frac{18\,000\cdot r\cdot 20}{36\,000}=10r$$

Como la diferencia es S/ 240: $10r=240\;\Rightarrow\;r=24$.

**Respuesta: 24 % (C).**
@fast
La diferencia es el descuento de 20 días: $18\,000\cdot\dfrac{r}{100}\cdot\dfrac{20}{360}=240$, o sea $10r=240$ y $r=24\,\%$ anual (equivale a 2 % mensual).

@ejercicio
id: ar-interes-p02
tema: ar-interes
nivel: 3
pred: 2027-I
@q
Una comerciante de Huancayo prestó cierto capital al 1,5 % mensual de interés simple y, al cabo de 1 año y 8 meses, recibió en total S/ 5 200. ¿Cuál fue el capital prestado?
@opts
A) S/ 4 000
B) S/ 3 640
C) S/ 4 160
D) S/ 3 900
E) S/ 4 400
@ans A
@idea
«Recibió en total» indica el **monto**: $M=C+I$, con $I=C\cdot r\cdot t$ en interés simple. La tasa y el tiempo deben estar en la **misma unidad**: aquí conviene trabajar en meses.
@pista
1 año y 8 meses son 20 meses. ¿Qué porcentaje del capital es el interés de 20 meses al 1,5 % mensual?
@trad
Tiempo: 1 año y 8 meses $=12+8=20$ meses.

Interés: $I=C\cdot\dfrac{1{,}5}{100}\cdot 20=0{,}30\,C$, es decir, el 30 % del capital.

Monto: $M=C+0{,}30\,C=1{,}30\,C=5\,200$.

$$C=\frac{5\,200}{1{,}3}=4\,000$$

**Respuesta: S/ 4 000 (A).**
@fast
El monto es el 130 % del capital: $5\,200\div 1{,}3=4\,000$. Ojo: restar el 30 % del monto ($5\,200\cdot 0{,}7=3\,640$) es la trampa B, porque el 30 % se calcula sobre el capital.

@ejercicio
id: ar-interes-p03
tema: ar-interes
nivel: 4
pred: 2027-I
@q
Los $\dfrac25$ de un capital se imponen al 2 % trimestral, la tercera parte del resto al 1,5 % mensual y lo que queda al 10 % semestral, todo a interés simple, y así se obtiene una renta anual de S/ 7 400. ¿Cuál es el capital?
@opts
A) S/ 40 000
B) S/ 45 000
C) S/ 60 000
D) S/ 55 000
E) S/ 50 000
@ans E
@idea
Es **interés simple en tres partes**: la renta anual es la suma de los intereses de un año de cada parte. Antes de sumar, cada tasa se lleva a **tasa anual**, y cada parte se expresa como fracción del capital $C$.
@pista
Tasas anuales: $2\%\cdot 4$, $1{,}5\%\cdot 12$ y $10\%\cdot 2$. El resto es $\dfrac35 C$; su tercera parte es $\dfrac15 C$.
@trad
Partes del capital $C$:

- Primera: $\dfrac25 C$ al 2 % trimestral $=8\,\%$ anual.
- Resto: $\dfrac35 C$; su tercera parte, $\dfrac15 C$, al 1,5 % mensual $=18\,\%$ anual.
- Lo que queda: $\dfrac35 C-\dfrac15 C=\dfrac25 C$, al 10 % semestral $=20\,\%$ anual.

Renta anual:

$$\frac25 C\cdot 0{,}08+\frac15 C\cdot 0{,}18+\frac25 C\cdot 0{,}20=(0{,}032+0{,}036+0{,}080)\,C=0{,}148\,C$$

$$0{,}148\,C=7\,400\;\Rightarrow\;C=\frac{7\,400}{0{,}148}=50\,000$$

**Respuesta: S/ 50 000 (E).**
@fast
Renta $=C\left(\tfrac25\cdot 8+\tfrac15\cdot 18+\tfrac25\cdot 20\right)\%=C\cdot 14{,}8\,\%$. Prueba con E: $50\,000\cdot 0{,}148=7\,400$.

@ejercicio
id: ar-interes-p04
tema: ar-interes
nivel: 4
pred: 2027-I
@q
Un capital de $\overline{ab00}$ soles se impone durante $a$ años al $b\,\%$ anual de interés simple y se convierte en S/ 7 280. Halla $a + b$.
@opts
A) 9
B) 11
C) 10
D) 12
E) 13
@ans B
@idea
Con $C=\overline{ab00}=100\cdot\overline{ab}$, el interés es $I=\dfrac{100\cdot\overline{ab}\cdot b\cdot a}{100}=\overline{ab}\cdot a\cdot b$, y el **monto** queda factorizado: $M=\overline{ab}\,(100+a\cdot b)$. Como $a\cdot b\le 81$, el segundo factor está entre 101 y 181, y eso deja muy pocos candidatos para $\overline{ab}$.
@pista
$\overline{ab}\,(100+ab)=7\,280$, donde $ab$ es el producto de las cifras. ¿Entre qué valores debe estar $\overline{ab}$?
@trad
Monto $=$ capital $+$ interés:

$$100\cdot\overline{ab}+\overline{ab}\cdot a\cdot b=\overline{ab}\,(100+a\cdot b)=7\,280$$

Como $1\le a\cdot b\le 81$, se cumple $101\le 100+a\cdot b\le 181$; entonces $\dfrac{7\,280}{181}\le\overline{ab}\le\dfrac{7\,280}{101}$, o sea $41\le\overline{ab}\le 72$.

Como $7\,280=2^4\cdot 5\cdot 7\cdot 13$, sus divisores en ese rango son 52, 56, 65 y 70. Prueba cada uno:

- $\overline{ab}=52$: $7\,280\div 52=140$, pide $a\cdot b=40$, pero $5\cdot 2=10$. No.
- $\overline{ab}=56$: $7\,280\div 56=130$, pide $a\cdot b=30$, y $5\cdot 6=30$. Sí.
- $\overline{ab}=65$: $7\,280\div 65=112$, pide 12, pero $6\cdot 5=30$. No.
- $\overline{ab}=70$: $7\,280\div 70=104$, pide 4, pero $7\cdot 0=0$. No.

Entonces $a=5$, $b=6$: el capital es S/ 5 600, a 5 años al 6 % produce $5\,600\cdot 0{,}06\cdot 5=1\,680$ y el monto es $7\,280$. Luego $a+b=11$.

**Respuesta: 11 (B).**
@fast
$7\,280=56\cdot 130$ y $130=100+5\cdot 6$: el capital es 5 600 con $a=5$ y $b=6$. Comprueba: $5\,600\cdot 1{,}30=7\,280$. Entonces $a+b=11$.

@ejercicio
id: ar-interes-p05
tema: ar-interes
nivel: 4
pred: 2027-I
@q
Una cooperativa de ahorro de Huancayo paga una tasa de 12,5 % trimestral, con capitalización semestral. Si un socio deposita S/ 25 600 durante 1 año y medio, ¿cuánto gana de intereses?
@opts
A) S/ 19 200
B) S/ 24 400
C) S/ 50 000
D) S/ 10 850
E) S/ 36 900
@ans B
@idea
Es **interés compuesto**. La tasa está dada por trimestre, pero los intereses se suman al capital **cada semestre**: lleva la tasa a la unidad de capitalización (un semestre tiene 2 trimestres) y cuenta los periodos. El interés es monto menos capital.
@pista
Tasa semestral: $2\cdot 12{,}5\,\%=25\,\%$. En 1 año y medio hay 3 semestres.
@trad
Tasa por semestre: $2\cdot 12{,}5\,\%=25\,\%$.

Número de capitalizaciones: 1 año y medio $=3$ semestres.

Monto:

$$M=25\,600\left(1+\frac{25}{100}\right)^3=25\,600\left(\frac54\right)^3=25\,600\cdot\frac{125}{64}=50\,000$$

Interés: $I=50\,000-25\,600=24\,400$.

**Respuesta: S/ 24 400 (B).**
@fast
$25\,600\div 64=400$ y $400\cdot 125=50\,000$; el interés es $50\,000-25\,600=24\,400$. (Con interés simple saldría $25\,600\cdot 0{,}125\cdot 6=19\,200$; 50 000 es el monto, no el interés.)

@ejercicio
id: ar-interes-p06
tema: ar-interes
nivel: 5
pred: 2027-I
@q
Doña Rosa destinó el 25 % de su herencia a comprar un terreno en Huancayo. El resto lo dividió en dos partes: una la depositó al 2 % trimestral y la otra al 1 % mensual, ambas a interés simple. Si las dos partes producen la misma renta anual y la renta total es de S/ 7 200, ¿a cuánto ascendía la herencia?
@opts
A) S/ 96 000
B) S/ 75 000
C) S/ 93 750
D) S/ 100 000
E) S/ 120 000
@ans D
@idea
Pasa las tasas a **anuales** (2 % trimestral $=8\,\%$ anual; 1 % mensual $=12\,\%$ anual). Si las rentas son iguales, cada una es la mitad de S/ 7 200, y cada capital sale de dividir su renta entre su tasa. La suma de los dos capitales es el **75 %** de la herencia.
@pista
Cada parte produce S/ 3 600 al año. ¿Qué capital produce S/ 3 600 al 8 % anual? ¿Y al 12 % anual?
@trad
Tasas anuales: $2\,\%\cdot 4=8\,\%$ y $1\,\%\cdot 12=12\,\%$.

Rentas iguales: cada parte produce $\dfrac{7\,200}{2}=3\,600$ soles al año.

Primera parte: $0{,}08\,P_1=3\,600\;\Rightarrow\;P_1=45\,000$.

Segunda parte: $0{,}12\,P_2=3\,600\;\Rightarrow\;P_2=30\,000$.

Resto de la herencia: $45\,000+30\,000=75\,000$, que es el 75 % de la herencia $H$:

$$0{,}75\,H=75\,000\;\Rightarrow\;H=100\,000$$

**Respuesta: S/ 100 000 (D).**
@fast
Rentas iguales obligan a capitales inversos a las tasas: $P_1:P_2=12:8=3:2$. Con $0{,}08\,P_1=3\,600$, $P_1=45\,000$ y $P_2=30\,000$; la herencia es $75\,000\div 0{,}75=100\,000$. (Si supones partes iguales obtienes la trampa 96 000; si le sumas el 25 % al resto, 93 750.)
