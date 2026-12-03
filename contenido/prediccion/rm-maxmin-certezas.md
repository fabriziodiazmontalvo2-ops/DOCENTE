@ejercicio
id: rm-maxmin-certezas-p01
tema: rm-maxmin-certezas
nivel: 3
pred: 2027-I
@q
Un vendedor de la feria dominical de Huancayo tiene en una bolsa 9 caramelos de fresa, 6 de limón, 4 de piña y 11 de menta, todos con la misma envoltura. ¿Cuántos caramelos debe extraer al azar, como mínimo, para tener la certeza de haber obtenido caramelos de tres sabores diferentes?
@opts
A) 3
B) 21
C) 20
D) 27
E) 12
@ans B
@idea
Es un problema de **certeza**: hay que ponerse en el **peor caso**, es decir, suponer que la suerte retrasa todo lo posible la aparición del tercer sabor. Eso pasa si salen primero todos los caramelos de los **dos sabores más numerosos**.
@pista
¿Cuáles son los dos sabores con más caramelos? ¿Cuántos caramelos puedes sacar sin tener todavía tres sabores?
@trad
Ordena los sabores de más a menos caramelos: menta 11, fresa 9, limón 6 y piña 4.

**Peor caso.** Mientras solo salgan dos sabores, aún no tienes tres. Lo más que puedes sacar con dos sabores es la suma de los dos más numerosos:

$$11+9=20\ \text{caramelos (todos de menta y de fresa)}$$

El siguiente caramelo ya no puede ser de menta ni de fresa (se acabaron): será de limón o de piña, el tercer sabor.

$$20+1=21$$

Comprobación: con 20 extracciones **no** hay certeza, porque pueden salir los 11 de menta y los 9 de fresa.

Las trampas: 3 es el caso de buena suerte, no la certeza; 20 olvida el caramelo que asegura el tercer sabor; 27 ($11+9+6+1$) asegura los **cuatro** sabores; 12 ($11+1$) asegura solo **dos** sabores.

**Respuesta: 21 (B).**
@fast
Certeza de $k$ sabores distintos: suma de los $k-1$ sabores más numerosos, más 1. Aquí $11+9+1=21$.

@ejercicio
id: rm-maxmin-certezas-p02
tema: rm-maxmin-certezas
nivel: 4
pred: 2027-I
@q
Si $x>0$, determina el máximo valor de la expresión

$$M=\frac{3x}{x^2-2x+16}$$
@opts
A) $\dfrac{3}{10}$
B) $\dfrac{3}{8}$
C) $\dfrac{3}{4}$
D) $\dfrac{3}{2}$
E) $\dfrac{1}{2}$
@ans E
@idea
Una fracción con numerador positivo es **máxima cuando su denominador es mínimo**. Al dividir todo entre $x$ aparece la suma $x+\dfrac{16}{x}$, cuyo mínimo para $x>0$ da la propiedad $x+\dfrac{k}{x}\ge2\sqrt{k}$ (media aritmética mayor o igual que la geométrica).
@pista
Divide el numerador y el denominador entre $x$ (se puede porque $x>0$).
@trad
Divide el numerador y el denominador entre $x$:

$$M=\frac{3}{x-2+\dfrac{16}{x}}$$

$M$ es máxima cuando el denominador es mínimo. Para $x>0$:

$$x+\frac{16}{x}\ge2\sqrt{x\cdot\frac{16}{x}}=2\cdot4=8$$

con igualdad cuando $x=\dfrac{16}{x}$, es decir, $x=4$. El menor denominador es $8-2=6$:

$$M_{\max}=\frac{3}{6}=\frac12$$

Comprobación directa con $x=4$: $\dfrac{12}{16-8+16}=\dfrac{12}{24}=\dfrac12$. Y con valores vecinos, $x=2$ y $x=8$, sale $\dfrac{6}{16}=\dfrac{24}{64}=\dfrac38$, que es menor.

Las trampas: $\frac38$ olvida el $-2$ del denominador; $\frac3{10}$ lo suma en vez de restarlo; $\frac32$ usa $x+\frac{16}{x}\ge\sqrt{16}=4$, sin el factor 2; $\frac34$ evalúa en $x=4$ pero deja solo el $x^2$ en el denominador.

**Respuesta: $\dfrac12$ (E).**
@fast
Si $M=k$, la ecuación $kx^2-(2k+3)x+16k=0$ debe tener solución real: $(2k+3)^2\ge64k^2\Rightarrow2k+3\ge8k\Rightarrow k\le\frac12$.

@ejercicio
id: rm-maxmin-certezas-p03
tema: rm-maxmin-certezas
nivel: 4
pred: 2027-I
@q
Si $a>0$, halla el mínimo valor de

$$E=\frac{(a+1)^2+(a+7)^2}{2a}$$
@opts
A) 18
B) 13
C) 10
D) 36
E) 8
@ans A
@idea
Se desarrollan los cuadrados y se **separa la fracción** en términos sueltos. Aparece $a+\dfrac{25}{a}$, y para $a>0$ su mínimo sale de la propiedad $a+\dfrac{k}{a}\ge2\sqrt k$, que se alcanza cuando $a=\sqrt k$.
@pista
Desarrolla: $(a+1)^2+(a+7)^2=2a^2+16a+50$. Ahora divide cada término entre $2a$.
@trad
Desarrolla el numerador:

$$(a+1)^2+(a+7)^2=a^2+2a+1+a^2+14a+49=2a^2+16a+50$$

Divide cada término entre $2a$:

$$E=a+8+\frac{25}{a}$$

Para $a>0$:

$$a+\frac{25}{a}\ge2\sqrt{25}=10$$

con igualdad cuando $a=\dfrac{25}{a}$, es decir, $a=5$. Entonces

$$E_{\min}=10+8=18$$

Comprobación con $a=5$: $\dfrac{6^2+12^2}{10}=\dfrac{36+144}{10}=18$. Con $a=4$ sale $\dfrac{25+121}{8}=18{,}25$ y con $a=6$, $\dfrac{49+169}{12}\approx18{,}17$, ambos mayores.

Las trampas: 13 usa $a+\frac{25}{a}\ge5$ (sin el factor 2); 10 olvida el 8; 36 olvida el 2 del denominador; 8 toma solo el término constante, como si $a+\frac{25}{a}$ pudiera valer 0.

**Respuesta: 18 (A).**
@fast
$E=a+8+\dfrac{25}{a}$. El mínimo de $a+\dfrac{k}{a}$ es $2\sqrt k$: $E_{\min}=8+2\cdot5=18$.

@ejercicio
id: rm-maxmin-certezas-p04
tema: rm-maxmin-certezas
nivel: 4
pred: 2027-I
@q
Un herrero de El Tambo debe armar 5 paneles iguales para una reja. Cada panel, como el de la figura, lleva 2 barras horizontales de 3 m y 3 barras verticales de 2 m.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"_c":[3,2],"_d":[0,2],"_m1":[1.5,0],"_m2":[1.5,2]},"seg":[["_a","_b","bold"],["_d","_c","bold"],["_a","_d","bold"],["_m1","_m2","bold"],["_b","_c","bold"]],"len":[["_a","_b","3 m"],["_b","_c","2 m"]],"w":200,"cap":"Un panel"}

Todas las barras se obtienen cortando varillas de fierro de 12 m, y cada corte se hace sobre una sola varilla. ¿Cuál es el menor número de cortes que debe hacer?
@opts
A) 25
B) 19
C) 21
D) 20
E) 24
@ans D
@idea
Cada corte aumenta en 1 el número de trozos: una varilla que se divide en $k$ trozos sin sobrante necesita $k-1$ cortes. Para cortar lo menos posible hay que **aprovechar cada varilla completa**, sin retazos, combinando barras de 3 m y de 2 m si hace falta.
@pista
¿Cuántos metros de fierro lleva un panel? Compáralo con el largo de una varilla.
@trad
**Barras necesarias.** Cada panel lleva $2+3=5$ barras; los 5 paneles, $5\cdot5=25$ barras: 10 de 3 m y 15 de 2 m.

**Metros de fierro.** Un panel usa $2\cdot3+3\cdot2=12$ m, justo una varilla. Los 5 paneles usan 60 m, es decir, 5 varillas como mínimo.

**Cortes.** De cada varilla se sacan las 5 barras de un panel (dos de 3 m y tres de 2 m) sin que sobre nada: son 5 trozos, con $5-1=4$ cortes.

$$5\cdot4=20\ \text{cortes}$$

**¿Se puede menos?** Con $v$ varillas y sin retazos, los cortes son $25-v$; como el fierro alcanza para exactamente 5 varillas, lo mejor es $25-5=20$. Usar una sexta varilla deja retazos, y cada retazo cuesta un corte más, así que no se mejora.

Las trampas: 25 cuenta un corte por barra; 21 planifica por separado las barras de 3 m (3 varillas, $3+3+2$ cortes) y las de 2 m (3 varillas, $5+5+3$ cortes); 19 hace $25-6$, como si con 6 varillas no hubiera retazos; 24 hace $25-1$, como si todo saliera de una sola varilla de 60 m.

**Respuesta: 20 (D).**
@fast
Un panel $=12$ m $=$ una varilla $=$ 5 barras con 4 cortes. Cinco paneles: $5\cdot4=20$ cortes.

@ejercicio
id: rm-maxmin-certezas-p05
tema: rm-maxmin-certezas
nivel: 5
pred: 2027-I
@q
Una caja contiene 12 fichas: 2 rojas, 3 blancas, 3 azules y 4 verdes. Si se extraen 6 fichas al azar, ¿cuáles de las siguientes afirmaciones son siempre verdaderas?

I. Al menos tres fichas tienen el mismo color.

II. Al menos una ficha es azul o verde.

III. Hay fichas de por lo menos dos colores.
@opts
A) Solo III
B) I y II
C) II y III
D) Solo II
E) I y III
@ans C
@idea
«Siempre verdadera» es una **certeza**: debe cumplirse en **todas** las extracciones posibles. Para descartar una afirmación basta un **contraejemplo** (una extracción de 6 fichas en la que falle); para aceptarla hay que mostrar que el peor caso tampoco la contradice.
@pista
Para II, cuenta cuántas fichas no son ni azules ni verdes. Para I, intenta repartir las 6 fichas sin que ningún color se repita tres veces.
@trad
**I. Al menos tres fichas del mismo color.** Busca un contraejemplo: 2 rojas, 2 blancas y 2 azules suman 6 fichas y ningún color aparece tres veces. No es segura. **Falsa.**

**II. Al menos una ficha es azul o verde.** Las fichas que no son azules ni verdes son las rojas y las blancas: $2+3=5$. Como se extraen 6, aun en el peor caso (las 5 rojas y blancas) la sexta ficha es azul o verde. **Verdadera.**

**III. Fichas de por lo menos dos colores.** El color con más fichas es el verde, con 4. Como $4<6$, es imposible que las 6 fichas sean de un solo color. **Verdadera.**

Son siempre verdaderas II y III.

Las trampas: I se acepta si se aplica mal el principio del casillero (con 4 colores y 6 fichas solo se asegura que **dos** compartan color, no tres); II se descarta si solo se mira que puede no salir ninguna verde.

**Respuesta: II y III (C).**
@fast
I: contraejemplo 2-2-2 (F). II: rojas + blancas $=5<6$ (V). III: el color más numeroso tiene $4<6$ (V).
