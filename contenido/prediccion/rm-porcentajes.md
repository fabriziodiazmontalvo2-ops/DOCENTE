@ejercicio
id: rm-porcentajes-p01
tema: rm-porcentajes
nivel: 3
pred: 2027-I
@q
En una tienda de Huancayo, una casaca tiene dos descuentos sucesivos del 20 % y del 25 %. Además, sobre el precio rebajado se cobra un recargo del 10 % por pagar con tarjeta. ¿A qué descuento único equivale todo el proceso?
@opts
A) 45 %
B) 40 %
C) 34 %
D) 35 %
E) 30 %
@ans C
@idea
Los cambios porcentuales **sucesivos** no se suman: se multiplican sus factores. Un descuento del $a\%$ es el factor $\left(1-\frac{a}{100}\right)$ y un recargo del $b\%$ es $\left(1+\frac{b}{100}\right)$. El descuento único es lo que le falta al producto para llegar a 1.
@pista
Factores: $0{,}80$ (descuento de 20 %), $0{,}75$ (descuento de 25 %) y $1{,}10$ (recargo de 10 %).
@trad
Supón que la casaca cuesta $100$ (el truco de suponer 100).

Primer descuento, 20 %: queda $100\cdot0{,}80=80$.

Segundo descuento, 25 % sobre 80: queda $80\cdot0{,}75=60$.

Recargo de 10 % sobre 60: se paga $60\cdot1{,}10=66$.

Se paga 66 de cada 100: el descuento único es $100-66=34$, es decir, $34\,\%$.

Las trampas: 45 % suma los descuentos; 35 % suma y resta los porcentajes ($20+25-10$); 40 % es el descuento único sin el recargo; 30 % resta el recargo al 40 % en lugar de aplicarlo sobre el precio rebajado.

**Respuesta: 34 % (C).**
@fast
Producto de factores: $0{,}8\cdot0{,}75\cdot1{,}1=0{,}66$. Descuento único: $1-0{,}66=0{,}34=34\,\%$.

@ejercicio
id: rm-porcentajes-p02
tema: rm-porcentajes
nivel: 4
pred: 2027-I
@q
El radio de la base de un tanque cilíndrico aumenta en 20 % y su altura disminuye en 30 %. ¿En qué tanto por ciento varía su volumen?
@opts
A) Disminuye en 10 %
B) Disminuye en 16 %
C) Aumenta en 14 %
D) Disminuye en 0,8 %
E) Aumenta en 0,8 %
@ans E
@idea
Es una **variación porcentual de una fórmula**: el volumen del cilindro es $V=\pi r^2h$. Cada magnitud se reemplaza por su factor de cambio; el radio está **al cuadrado**, así que su factor también se eleva al cuadrado.
@pista
Factor del radio: $1{,}2$; del radio al cuadrado: $1{,}2^2=1{,}44$. Factor de la altura: $0{,}7$.
@trad
Volumen inicial: $V=\pi r^2h$.

El radio pasa a $1{,}2r$ y la altura a $0{,}7h$:

$$V'=\pi(1{,}2r)^2(0{,}7h)=1{,}44\cdot0{,}7\cdot\pi r^2h=1{,}008\,V$$

El volumen pasa de $100\,\%$ a $100{,}8\,\%$: **aumenta en $0{,}8\,\%$**.

Comprobación con números: con $r=10$ y $h=10$, $V=1000\pi$; con $r=12$ y $h=7$, $V'=144\cdot7\,\pi=1008\pi$.

Las trampas: «disminuye 10 %» resta los porcentajes; «disminuye 16 %» olvida elevar al cuadrado el factor del radio ($1{,}2\cdot0{,}7=0{,}84$); «aumenta 14 %» resta $44-30$ sin multiplicar; «disminuye 0,8 %» cambia el sentido.

**Respuesta: aumenta en 0,8 % (E).**
@fast
$1{,}2^2\cdot0{,}7=1{,}44\cdot0{,}7=1{,}008$. Como el factor es mayor que 1, el volumen aumenta en $0{,}8\,\%$.

@ejercicio
id: rm-porcentajes-p03
tema: rm-porcentajes
nivel: 4
pred: 2027-I
@q
El 25 % menos de A es igual al 20 % más de B. ¿En qué tanto por ciento A excede a B?
@opts
A) 60 %
B) 37,5 %
C) 45 %
D) 5 %
E) 160 %
@ans A
@idea
«El 25 % menos de A» es el $75\,\%$ de A y «el 20 % más de B» es el $120\,\%$ de B. Igualando se obtiene la **razón** entre A y B. «A excede a B en $x\,\%$» compara la diferencia con **B**, que es la base de la comparación.
@pista
$75\,\%\,A=120\,\%\,B$. Simplifica la razón $\dfrac{A}{B}$.
@trad
Traduce los porcentajes:

$$75\,\%\,A=120\,\%\,B\;\Rightarrow\;\frac{A}{B}=\frac{120}{75}=\frac85$$

Escribe $A=8k$ y $B=5k$. El exceso de A sobre B es $8k-5k=3k$.

¿Qué tanto por ciento de B es ese exceso?

$$\frac{3k}{5k}\cdot100\,\%=60\,\%$$

Comprobación: con $B=100$, $A=160$; el 25 % menos de 160 es 120 y el 20 % más de 100 también es 120.

Las trampas: 37,5 % compara el exceso con A ($\frac{3}{8}$) y no con B; 160 % es lo que A representa de B; 45 % suma los porcentajes y 5 % los resta.

**Respuesta: 60 % (A).**
@fast
Supón $B=100$: el 20 % más es 120, que debe ser el 75 % de A, así que $A=120\div0{,}75=160$. A excede a B en $60$ sobre $100$: $60\,\%$.

@ejercicio
id: rm-porcentajes-p04
tema: rm-porcentajes
nivel: 4
pred: 2027-I
@q
Un comerciante de Chupaca vendió una motocicleta en S/ 4 800 ganando el 20 % del precio de costo. ¿En cuánto debió venderla para ganar el 20 % del precio de venta?
@opts
A) S/ 4 800
B) S/ 5 760
C) S/ 4 960
D) S/ 5 000
E) S/ 4 608
@ans D
@idea
En compra y venta, $P_V=P_C+G$. Lo decisivo es **sobre qué se calcula la ganancia**: «el 20 % del costo» da $P_V=120\,\%\,P_C$, mientras que «el 20 % del precio de venta» da $P_C=80\,\%\,P_V$. El mismo 20 % no produce el mismo precio.
@pista
Primero halla el costo con la venta real: $1{,}2\,P_C=4\,800$.
@trad
**Costo.** Ganó el 20 % del costo:

$$P_V=P_C+0{,}20\,P_C=1{,}20\,P_C=4\,800\;\Rightarrow\;P_C=4\,000$$

**Nuevo precio de venta.** Ahora la ganancia debe ser el 20 % del precio de venta:

$$P_V=P_C+0{,}20\,P_V\;\Rightarrow\;0{,}80\,P_V=4\,000\;\Rightarrow\;P_V=5\,000$$

Comprobación: vende en S/ 5 000 con costo S/ 4 000; gana S/ 1 000, que es el 20 % de 5 000.

Las trampas: S/ 4 800 supone que «20 % del costo» y «20 % de la venta» dan lo mismo; S/ 5 760 aplica el 20 % a la venta anterior; S/ 4 960 suma al costo el 20 % de 4 800; S/ 4 608 toma el costo como el 80 % de 4 800 y le suma su 20 %.

**Respuesta: S/ 5 000 (D).**
@fast
Costo: $4\,800\div1{,}2=4\,000$. Si la ganancia es el 20 % de la venta, el costo es el 80 % de la venta: $4\,000\div0{,}8=5\,000$.

@ejercicio
id: rm-porcentajes-p05
tema: rm-porcentajes
nivel: 5
pred: 2027-I
@q
Si P es el 25 % de la suma de Q y R, y además Q es el 50 % de la suma de P y R, determina el valor de verdad de las siguientes proposiciones:

I. Q excede a P en 40 %.

II. R es el 140 % de Q.

III. P representa el 20 % de $P+Q+R$.
@opts
A) VVV
B) FVV
C) FFV
D) VFV
E) FVF
@ans B
@idea
Se pasan los porcentajes a fracciones ($25\,\%=\frac14$, $50\,\%=\frac12$) y se resuelve el sistema para escribir P, Q y R con una sola variable. Con la razón $P:Q:R$ cada proposición se comprueba con una división; hay que cuidar **la base** de cada porcentaje.
@pista
De las condiciones: $4P=Q+R$ y $2Q=P+R$. Resta las dos igualdades para eliminar R.
@trad
Plantea las condiciones:

$$P=\frac14(Q+R)\;\Rightarrow\;4P=Q+R\qquad Q=\frac12(P+R)\;\Rightarrow\;2Q=P+R$$

Restando la segunda de la primera: $4P-2Q=Q-P\Rightarrow5P=3Q$. Entonces $P=3k$ y $Q=5k$.

De $4P=Q+R$: $R=12k-5k=7k$. (Comprobación: $2Q=10k=3k+7k$.)

Así, $P:Q:R=3:5:7$ y $P+Q+R=15k$.

- **I.** Q excede a P en $5k-3k=2k$, que es el $\frac{2k}{3k}=66{,}\overline{6}\,\%$ de P, no el 40 %. (El 40 % es lo que P es **menor** que Q: $\frac{2k}{5k}$.) **Falsa.**
- **II.** $\dfrac{R}{Q}=\dfrac{7k}{5k}=1{,}4=140\,\%$. **Verdadera.**
- **III.** $\dfrac{P}{P+Q+R}=\dfrac{3k}{15k}=\dfrac15=20\,\%$. **Verdadera.**

**Respuesta: FVV (B).**
@fast
Supón $P=3$, $Q=5$, $R=7$ y verifica: $\frac14(5+7)=3$ y $\frac12(3+7)=5$. I: $\frac{5-3}{3}\ne40\,\%$ (F). II: $\frac75=140\,\%$ (V). III: $\frac{3}{15}=20\,\%$ (V).
