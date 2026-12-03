@ejercicio
id: ar-porcentajes-p01
tema: ar-porcentajes
nivel: 3
pred: 2027-I
@q
En la feria dominical de Huancayo, un comerciante vendió una casaca en S/ 228 y ganó el 14 % de lo que le costó. ¿En cuánto debió fijar el precio de lista de la casaca para que, aun haciendo un descuento del 20 % sobre ese precio, ganara el 28 % del costo?
@opts
A) S/ 256
B) S/ 296
C) S/ 320
D) S/ 307,20
E) S/ 364,80
@ans C
@idea
En las **aplicaciones comerciales** cada porcentaje tiene su base: la ganancia se calcula sobre el **costo** y el descuento, sobre el **precio de lista**. Ganar el 14 % es vender al 114 % del costo; descontar el 20 % es cobrar el 80 % del precio de lista.
@pista
Primero halla el costo con $114\%$ del costo $=228$.
@trad
Halla el costo $C$: vender en S/ 228 ganando 14 % significa

$$1{,}14\,C=228\;\Rightarrow\;C=200$$

Para ganar el 28 % del costo, el precio de venta debe ser

$$1{,}28\cdot 200=256$$

Ese precio de venta es lo que queda del precio de lista $L$ tras el descuento del 20 %:

$$0{,}80\,L=256\;\Rightarrow\;L=\frac{256}{0{,}8}=320$$

**Respuesta: S/ 320 (C).**
@fast
$$L=\frac{228}{1{,}14}\cdot\frac{1{,}28}{0{,}80}=200\cdot 1{,}6=320$$

Ojo: subir 20 % al precio de venta ($256\cdot 1{,}2=307{,}20$) no compensa un descuento del 20 %, porque las bases son distintas.

@ejercicio
id: ar-porcentajes-p02
tema: ar-porcentajes
nivel: 4
pred: 2027-I
@q
Si el $\overline{ab}\,\%$ del $\overline{ba}\,\%$ de 5 000 es 504, con $a > b$, indica el valor de verdad de las siguientes proposiciones:

I. $a + b = 6$

II. $\overline{ba}$ es 75 % menor que $\overline{ab}$.

III. Tomar el $\overline{ab}\,\%$ del $\overline{ba}\,\%$ de cualquier cantidad equivale a tomar su 10,08 %.
@opts
A) VVV
B) VFV
C) FFV
D) VFF
E) FVV
@ans B
@idea
Un **porcentaje de porcentaje** se resuelve multiplicando las fracciones: el $p\,\%$ del $q\,\%$ de $N$ es $\dfrac{p}{100}\cdot\dfrac{q}{100}\cdot N$. Además, «$x$ es 75 % más que $y$» **no** equivale a «$y$ es 75 % menos que $x$», porque cambia la base.
@pista
Plantea $\dfrac{\overline{ab}}{100}\cdot\dfrac{\overline{ba}}{100}\cdot 5\,000=504$ y busca dos números de dos cifras, uno el revés del otro, cuyo producto sea el que resulta.
@trad
Plantea la condición:

$$\frac{\overline{ab}}{100}\cdot\frac{\overline{ba}}{100}\cdot 5\,000=504\;\Rightarrow\;\overline{ab}\cdot\overline{ba}=\frac{504\cdot 10\,000}{5\,000}=1\,008$$

Descompón: $1\,008=2^4\cdot 3^2\cdot 7=24\cdot 42$, y 24 y 42 tienen las cifras invertidas. Como $a > b$: $\overline{ab}=42$ y $\overline{ba}=24$, o sea $a=4$ y $b=2$.

I. $a+b=4+2=6$. **Verdadera.**

II. Que 24 fuera 75 % menor que 42 significaría $24=0{,}25\cdot 42=10{,}5$, lo cual es falso. (Lo cierto es que 42 es 75 % **mayor** que 24, pues $1{,}75\cdot 24=42$; con base 42, 24 es solo $\approx 42{,}9\,\%$ menor.) **Falsa.**

III. El $42\,\%$ del $24\,\%$ de $N$ es $0{,}42\cdot 0{,}24\,N=0{,}1008\,N$, es decir, el $10{,}08\,\%$ de $N$, para cualquier $N$. **Verdadera.**

**Respuesta: VFV (B).**
@fast
De $504=\tfrac{\overline{ab}\cdot\overline{ba}}{10\,000}\cdot 5\,000$ sale $\overline{ab}\cdot\overline{ba}=1\,008=42\cdot 24$. I es V; III es V porque $0{,}42\cdot 0{,}24=0{,}1008$; II es la trampa: el 75 % se mide sobre 24, no sobre 42. Queda VFV.
