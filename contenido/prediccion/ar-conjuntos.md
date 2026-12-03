@ejercicio
id: ar-conjuntos-p01
tema: ar-conjuntos
nivel: 4
pred: 2027-I
@q
En una encuesta a 160 turistas que visitaron Huancayo se les preguntó si probaron pachamanca, papa a la huancaína o trucha. Se obtuvo que 86 probaron pachamanca, 72 probaron papa a la huancaína y 55 probaron trucha; además, 95 probaron solo uno de esos platos y 14 probaron los tres. ¿Cuántos turistas no probaron ninguno de los tres platos?
@opts
A) 6
B) 27
C) 13
D) 19
E) 9
@ans C
@idea
Son **tres conjuntos** y los datos hablan de «solo uno» y «los tres». La clave es que la suma $n(P)+n(H)+n(T)$ cuenta **una vez** a quien probó un solo plato, **dos veces** a quien probó exactamente dos y **tres veces** a quien probó los tres. Así se obtiene «exactamente dos» y, con el total, los que no probaron ninguno.
@pista
Llama $x$ a los que probaron exactamente dos platos. ¿Cuántas veces aparece cada turista en la suma $86+72+55$?
@trad
Separa a los turistas que probaron algo en tres grupos: los de un solo plato (95), los de exactamente dos ($x$) y los de los tres (14). En el diagrama, $a$, $b$ y $c$ son las regiones de «solo un plato» y $m$, $n$, $k$ las de «exactamente dos»:

@fig {"t":"venn","sets":["P","H","T"],"vals":{"P":"a","H":"b","T":"c","PH":"m","PT":"n","HT":"k","PHT":"14","out":"?"},"shade":["out"],"U":"U"}

Al sumar los tres cardinales, cada región se cuenta tantas veces como platos probó esa persona:

$$n(P)+n(H)+n(T) = (\text{solo uno}) + 2(\text{exactamente dos}) + 3(\text{los tres})$$

Reemplaza: $86+72+55 = 95 + 2x + 3(14)$, es decir $213 = 137 + 2x$, de donde $2x = 76$ y $x = 38$.

Los que probaron al menos un plato son $95 + 38 + 14 = 147$.

Los que no probaron ninguno: $160 - 147 = 13$.

**Respuesta: 13 (C).**
@fast
Exactamente dos: $x = \dfrac{213 - 95 - 3 \cdot 14}{2} = \dfrac{76}{2} = 38$.

Ninguno: $160 - (95 + 38 + 14) = 13$.

@ejercicio
id: ar-conjuntos-p02
tema: ar-conjuntos
nivel: 4
pred: 2027-I
@q
A una charla de orientación vocacional de la UNCP asistieron 160 estudiantes; cada uno tiene 16, 17 o 18 años. Se sabe que:

- 22 varones tienen 16 años.
- 40 varones no tienen 17 años.
- 46 varones no tienen 18 años.
- En total, 60 estudiantes tienen 17 años.

Si hay tantas mujeres de 16 años como de 18 años, ¿cuántas mujeres tienen 16 años?
@opts
A) 30
B) 36
C) 48
D) 24
E) 18
@ans A
@idea
Es un **cuadro de doble entrada** (diagrama de Carroll): sexo × edad. Los datos «varones que **no** tienen tal edad» se leen como la suma de las otras dos edades. Con los varones completos y el total de 17 años se cierra la columna de las mujeres.
@pista
«40 varones no tienen 17 años» quiere decir que los varones de 16 y de 18 años suman 40.
@trad
Varones que no tienen 17 años (tienen 16 o 18): $22 + V_{18} = 40$, luego $V_{18} = 18$.

Varones que no tienen 18 años (tienen 16 o 17): $22 + V_{17} = 46$, luego $V_{17} = 24$.

Total de varones: $22 + 24 + 18 = 64$. Total de mujeres: $160 - 64 = 96$.

Mujeres de 17 años: $60 - 24 = 36$. Arma el cuadro con $x$ mujeres de 16 años y $x$ de 18 años:

| Edad | Varones | Mujeres |
|---|---|---|
| 16 años | 22 | $x$ |
| 17 años | 24 | 36 |
| 18 años | 18 | $x$ |
| Total | 64 | 96 |

Columna de las mujeres: $x + 36 + x = 96$, así que $2x = 60$ y $x = 30$.

**Respuesta: 30 mujeres (A).**
@fast
Varones: $V_{18} = 40 - 22 = 18$ y $V_{17} = 46 - 22 = 24$; en total 64, y las mujeres son 96. Quita las 36 mujeres de 17 años ($60 - 24$): quedan 60, que se reparten en partes iguales. Mujeres de 16 años: 30.

@ejercicio
id: ar-conjuntos-p03
tema: ar-conjuntos
nivel: 4
pred: 2027-I
@q
De un grupo de 1 200 postulantes a la UNCP se sabe que:

- 180 son de Huancayo, pero no estudian en una academia.
- 300 estudian en una academia y son de Huancayo, pero no postulan a Ingeniería.
- 260 no estudian en una academia ni son de Huancayo.
- 120 estudian en una academia y postulan a Ingeniería, pero no son de Huancayo.
- 90 estudian en una academia, son de Huancayo y postulan a Ingeniería.

¿Cuántos postulantes estudian en una academia, pero no postulan a Ingeniería?
@opts
A) 250
B) 440
C) 670
D) 760
E) 550
@ans E
@idea
Son **tres conjuntos** (academia $A$, Huancayo $H$, Ingeniería $I$) y cada dato describe una región del diagrama. Los datos que no mencionan Ingeniería abarcan a los que postulan y a los que no. Las regiones dadas, junto con la que falta, cubren a todo el grupo sin repetir a nadie; lo que se pide es la suma de **dos** regiones.
@pista
Primero halla los que estudian en una academia, no son de Huancayo y no postulan a Ingeniería: es la única región que falta.
@trad
Ordena las regiones según las tres condiciones:

| Región | Postulantes |
|---|---|
| $H$, no $A$ (postulen o no a Ingeniería) | 180 |
| ni $A$ ni $H$ (postulen o no a Ingeniería) | 260 |
| $A$, $H$, no $I$ | 300 |
| $A$, $I$, no $H$ | 120 |
| $A$, $H$, $I$ | 90 |
| $A$, no $H$, no $I$ | $x$ |

Las dos primeras filas son todos los que no estudian en academia; las otras cuatro, todos los que sí. Juntas forman el grupo completo:

$$180 + 260 + 300 + 120 + 90 + x = 1\,200 \;\Rightarrow\; 950 + x = 1\,200 \;\Rightarrow\; x = 250$$

Los que estudian en academia pero no postulan a Ingeniería están en dos regiones: «$A$, $H$, no $I$» y «$A$, no $H$, no $I$»:

$$300 + 250 = 550$$

**Respuesta: 550 (E).**
@fast
La región que falta es $1\,200 - (180+260+300+120+90) = 250$. «Academia sin Ingeniería» es esa región más los 300 de Huancayo que no postulan a Ingeniería: $250 + 300 = 550$.

@ejercicio
id: ar-conjuntos-p04
tema: ar-conjuntos
nivel: 4
pred: 2027-I
@q
El número de subconjuntos propios de $B$ excede en 112 al número de subconjuntos propios de $A$, y $A$ tiene 3 elementos menos que $B$. Si $A$ y $B$ tienen 2 elementos comunes, ¿cuántos subconjuntos tiene $A \,\Delta\, B$?
@opts
A) 512
B) 128
C) 127
D) 64
E) 256
@ans B
@idea
Un conjunto de $n$ elementos tiene $2^n$ subconjuntos y $2^n - 1$ **subconjuntos propios**. La diferencia de subconjuntos propios se convierte en una ecuación exponencial; luego, la **diferencia simétrica** tiene $n(A) + n(B) - 2\,n(A \cap B)$ elementos.
@pista
Si $n(A) = x$, entonces $n(B) = x + 3$. Al restar los subconjuntos propios, los «$-1$» se cancelan.
@trad
Sea $n(A) = x$; entonces $n(B) = x + 3$. Plantea la condición:

$$(2^{x+3} - 1) - (2^x - 1) = 112 \;\Rightarrow\; 2^x \cdot 2^3 - 2^x = 112 \;\Rightarrow\; 7 \cdot 2^x = 112$$

Luego $2^x = 16$, es decir $x = 4$. Así, $n(A) = 4$ y $n(B) = 7$.

La diferencia simétrica son los elementos que están en uno solo de los dos conjuntos:

$$n(A \,\Delta\, B) = n(A) + n(B) - 2\,n(A \cap B) = 4 + 7 - 2(2) = 7$$

Número de subconjuntos de $A \,\Delta\, B$: $2^7 = 128$.

**Respuesta: 128 (B).**
@fast
$7 \cdot 2^x = 112 \Rightarrow 2^x = 16$: $A$ tiene 4 elementos y $B$ tiene 7. Quitando los 2 comunes, quedan $2$ solo en $A$ y $5$ solo en $B$: $A \,\Delta\, B$ tiene 7 elementos y $2^7 = 128$ subconjuntos.

@ejercicio
id: ar-conjuntos-p05
tema: ar-conjuntos
nivel: 3
pred: 2027-I
@q
Determina el valor de verdad de las siguientes proposiciones:

I. Si $A \subset B$, entonces $A - B = \varnothing$.

II. Para todo par de conjuntos, $(A \cup B)^C = A^C \cup B^C$.

III. Si $A = \{2;\ \{2\};\ \varnothing;\ 2\}$, entonces $n[P(A)] = 16$.

IV. Si $A \cup B = A \cap B$, entonces $A \,\Delta\, B = \varnothing$.
@opts
A) VVFV
B) VFVV
C) FFFV
D) VFFV
E) VFFF
@ans D
@idea
Se revisa cada proposición con la **definición** de cada operación y las **leyes de De Morgan**. En III hay que contar bien los elementos: un elemento repetido se cuenta una sola vez, y $\{2\}$ y $\varnothing$ son elementos distintos de $2$.
@pista
En II recuerda De Morgan: el complemento de una unión cambia la unión por intersección.
@trad
I. Si $A \subset B$, todo elemento de $A$ está en $B$, así que no hay elementos de $A$ fuera de $B$: $A - B = \varnothing$. **Verdadera.**

II. Por De Morgan, $(A \cup B)^C = A^C \cap B^C$, no $A^C \cup B^C$. Contraejemplo: $U = \{1;2\}$, $A = \{1\}$, $B = \{2\}$; entonces $(A \cup B)^C = \varnothing$, pero $A^C \cup B^C = \{2\} \cup \{1\} = U$. **Falsa.**

III. Los elementos distintos de $A$ son $2$, $\{2\}$ y $\varnothing$ (el $2$ repetido cuenta una vez). Entonces $n(A) = 3$ y $n[P(A)] = 2^3 = 8 \ne 16$. **Falsa.**

IV. Como $A \cap B \subset A \subset A \cup B$ y los extremos son iguales, se tiene $A = A \cup B = A \cap B$, y lo mismo para $B$: $A = B$. Entonces $A \,\Delta\, B = (A - B) \cup (B - A) = \varnothing$. **Verdadera.**

**Respuesta: VFFV (D).**
@fast
I y IV son propiedades directas ($A \subset B$ deja vacío a $A - B$; unión igual a intersección obliga a $A = B$): V y V. Eso deja solo A, B y D. II es De Morgan mal escrito (F), lo que descarta A y B. Queda D.

@ejercicio
id: ar-conjuntos-p06
tema: ar-conjuntos
nivel: 5
pred: 2027-I
@q
En un club deportivo de Huancayo, 108 socios practican fútbol, 105 practican vóley, 107 practican básquet y 15 practican los tres deportes. Además, de los que practican fútbol, 60 practican vóley o básquet; de los que practican vóley, 70 practican fútbol o básquet, y de los que practican básquet, 65 practican fútbol o vóley. ¿Cuántos socios, como mínimo, tiene el club?
@opts
A) 215
B) 200
C) 230
D) 170
E) 290
@ans A
@idea
Es un problema de **tres conjuntos con diagrama de Venn**. «De los que practican fútbol, 60 practican vóley o básquet» es la parte de $F$ que **no** es «solo fútbol»; restando del total de $F$ se obtiene «solo fútbol». La frase «como mínimo» indica que los que no practican ningún deporte pueden ser cero.
@pista
Llama $x$, $y$, $z$ a los que practican exactamente dos deportes. ¿Cuánto vale $x + y + 15$ en el fútbol?
@trad
Sean $x$ (fútbol y vóley), $y$ (fútbol y básquet) y $z$ (vóley y básquet) los que practican exactamente esos dos deportes. Los «de los que» dan:

$$x + y + 15 = 60, \qquad x + z + 15 = 70, \qquad y + z + 15 = 65$$

Suma las tres igualdades: $2(x+y+z) + 45 = 195$, así que $x + y + z = 75$.

Los que practican un solo deporte se obtienen restando del total de cada deporte la parte que practica otro: solo fútbol $108 - 60 = 48$; solo vóley $105 - 70 = 35$; solo básquet $107 - 65 = 42$.

@fig {"t":"venn","sets":["F","V","B"],"vals":{"F":"48","V":"35","B":"42","FV":"x","FB":"y","VB":"z","FVB":"15","out":"0"},"shade":["FVB"],"U":"U"}

Para el mínimo, nadie queda fuera de los tres conjuntos. El total es la suma de todas las regiones:

$$48 + 35 + 42 + 75 + 15 = 215$$

**Respuesta: 215 (A).**
@fast
Usa la fórmula de la unión: la suma $108 + 105 + 107 = 320$ cuenta dos veces a los de exactamente dos deportes y tres veces a los de los tres. Con $x + y + z = \dfrac{(60-15)+(70-15)+(65-15)}{2} = 75$:

$$n(F \cup V \cup B) = 320 - 75 - 2(15) = 215$$
