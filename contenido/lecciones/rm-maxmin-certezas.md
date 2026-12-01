@leccion rm-maxmin-certezas
titulo: Máximos, mínimos y certezas
resumen: Aprenderás a hallar el mayor o menor valor de una expresión (completando cuadrados y con suma o producto fijos) y a calcular cuántos elementos extraer para tener la certeza de obtener lo pedido, pensando siempre en el peor de los casos.
prerrequisitos: al-productos, al-ecuaciones

@examen
En la UNCP este tema aparece como dos modelos distintos:

- **Máximos y mínimos.** «Halla el máximo valor de $M$», «¿cuántos metros de cerca para área máxima?», «el alambre se divide en dos partes para formar dos cuadrados de área total mínima» (2023-I). Se resuelven con **cuadrados perfectos** o con la regla de la **suma fija**.
- **Certezas.** «¿Cuántas esferas hay que extraer, como mínimo, para estar seguro de tener tres de cada color?» (2021-I). La clave es la frase **«estar seguro»**: se supone que la suerte es mala.

Son temas cortos, de pocos pasos, que dan puntos si se reconoce el método.

@teoria Máximo y mínimo de una expresión cuadrática
Un cuadrado nunca es negativo: $(x - h)^2 \ge 0$, y vale $0$ cuando $x = h$. Esa idea resuelve casi todo.

Para $M = ax^2 + bx + c$ se **completa el cuadrado**:

- Si $a > 0$ la gráfica abre hacia arriba y hay un **mínimo**.
- Si $a < 0$ abre hacia abajo y hay un **máximo**.
- El valor extremo ocurre en $x = -\dfrac{b}{2a}$.

> **Ejemplo:** $M = x^2 - 6x + 14$. Completa: $M = (x - 3)^2 + 5$. Como $(x - 3)^2 \ge 0$, el menor valor es $5$, cuando $x = 3$.

> **Ejemplo:** $M = -x^2 + 4x + 1$. Completa: $M = -(x - 2)^2 + 5$. Como $-(x-2)^2 \le 0$, el mayor valor es $5$, cuando $x = 2$.

> **Truco:** con dos variables se completa un cuadrado para cada una: $x^2 + y^2 - 2x + 4y + 9 = (x - 1)^2 + (y + 2)^2 + 4$, mínimo $4$.

@teoria Suma fija y producto fijo
Cuando dos números positivos están ligados por una suma o un producto, se usan estas dos reglas:

- **Suma fija $\Rightarrow$ producto máximo:** si $x + y = S$, el producto $xy$ es máximo cuando $x = y = \dfrac{S}{2}$, y vale $\left(\dfrac{S}{2}\right)^2$.
- **Producto fijo $\Rightarrow$ suma mínima:** si $xy = P$, la suma $x + y$ es mínima cuando $x = y = \sqrt{P}$, y vale $2\sqrt{P}$.

> **Ejemplo:** dos números suman 20. Los productos posibles son $9 \cdot 11 = 99$, $8 \cdot 12 = 96$, $10 \cdot 10 = 100$. El máximo es $100 = 10^2$.

> **Ejemplo:** dos números tienen producto 36. Las sumas posibles son $4 + 9 = 13$, $3 + 12 = 15$ y $6 + 6 = 12$. El mínimo es $12 = 2\sqrt{36}$.

Si la suma es fija, la suma de **cuadrados** $x^2 + y^2$ es **mínima** cuando $x = y$.

> **Ejemplo:** $x + y = 12$. La suma de cuadrados mínima es $6^2 + 6^2 = 72$. Con $x = 4$ e $y = 8$ sería $16 + 64 = 80$, mayor.

@teoria Aplicaciones: cercos, ingresos y alambres
Muchos problemas se plantean como una cuadrática y se resuelven con la tarjeta anterior.

- **Cerco:** perímetro fijo $\Rightarrow$ área máxima con el cuadrado. Con un muro, el lado paralelo al muro mide el doble.
- **Ingreso:** si el precio baja cuando se vende más, el ingreso $I = (\text{cantidad})(\text{precio})$ es una cuadrática con $a < 0$. Su máximo está en el vértice.
- **Un alambre dividido en dos partes** que forman dos cuadrados: el área total es mínima cuando las dos partes son iguales.

> **Ejemplo:** un alambre de 40 cm se divide en dos pedazos de $x$ y $40 - x$ y con cada uno se forma un cuadrado. Lados $\dfrac{x}{4}$ y $\dfrac{40-x}{4}$. Área total $=\dfrac{x^2 + (40 - x)^2}{16}$. Mínima cuando $x = 20$: $\dfrac{400 + 400}{16} = 50$ cm².

@teoria Certezas: el peor de los casos
En un problema de certeza no preguntan qué pasaría con suerte, sino **cuántos elementos hay que sacar para estar seguro**. Se piensa como si la suerte fuera siempre mala:

1. Imagina el **peor caso**: sacas todo lo que **no** te sirve y todo lo que casi te sirve.
2. A esa cantidad le **sumas 1** (o lo que falte para cumplir lo pedido).

$$\text{Certeza} = (\text{lo máximo que puedes sacar sin cumplir lo pedido}) + 1$$

> **Ejemplo:** una caja tiene 10 bolas rojas, 7 azules y 4 verdes. ¿Cuántas hay que sacar para tener la seguridad de obtener **una azul**? En el peor caso salen primero todas las no azules: $10 + 4 = 14$. La siguiente ya es azul: $14 + 1 = 15$.

Casos típicos:

| Pedido | Peor caso | Respuesta |
|---|---|---|
| Al menos 1 de un color pedido | Salen todas las de los otros colores | Los otros $+\ 1$ |
| Al menos $k$ de un mismo color (cualquiera) | $k - 1$ de cada color | $c(k-1) + 1$, con $c$ colores |
| Un par de guantes | Una mano de cada color | Los de la «mano elegida» $+\ 1$ |
| Una pareja de medias | Una de cada color | $c + 1$ |

> **Ojo:** si un color tiene **menos** de $k - 1$ elementos, solo puedes sacar los que hay: no cuentes de más.

@formulas
- $M = a(x - h)^2 + k$: mínimo $k$ si $a > 0$, máximo $k$ si $a < 0$, en $x = h = -\dfrac{b}{2a}$.
- $x + y = S \Rightarrow (xy)_{\text{máx}} = \left(\dfrac{S}{2}\right)^2$; $\quad xy = P \Rightarrow (x + y)_{\text{mín}} = 2\sqrt{P}$.
- $x + y = S \Rightarrow (x^2 + y^2)_{\text{mín}} = \dfrac{S^2}{2}$.
- Cerco de perímetro $P$: $A_{\text{máx}} = \left(\dfrac{P}{4}\right)^2$.
- Certeza $=$ (peor caso sin cumplir) $+\ 1$.
- Al menos $k$ de un color, con $c$ colores: $c(k-1) + 1$ (si ningún color tiene menos de $k-1$).

@errores
- Hallar el valor de $x$ y no el valor máximo o mínimo de la expresión (la pregunta suele ser por $M$).
- Equivocarse en el signo al completar cuadrados: $x^2 + 6x = (x + 3)^2 - 9$.
- Aplicar «suma fija, producto máximo» cuando la suma no es constante.
- En certezas, resolver con suerte: dar la cantidad mínima posible en lugar de la **segura**.
- Olvidar el $+1$ final.
- Sacar de más: contar $k - 1$ de un color que tiene menos de $k - 1$ elementos.

@ejemplo De la teoría al ejercicio: máximo de una cuadrática
@q
Halla el máximo valor de $M = -2x^2 + 12x - 5$.
@idea
El coeficiente de $x^2$ es negativo: hay un máximo y se calcula con la tarjeta **Máximo y mínimo de una expresión cuadrática**. Pista del enunciado: «máximo valor de $M$».
@trad
Saca factor común $-2$ en los dos primeros términos: $M = -2(x^2 - 6x) - 5$.

Completa el cuadrado: $x^2 - 6x = (x - 3)^2 - 9$.

$$M = -2\left[(x - 3)^2 - 9\right] - 5 = -2(x - 3)^2 + 18 - 5 = -2(x - 3)^2 + 13$$

Como $-2(x - 3)^2 \le 0$, el mayor valor es 13, cuando $x = 3$.

**Respuesta: 13.**
@fast
El máximo ocurre en $x = -\dfrac{b}{2a} = -\dfrac{12}{-4} = 3$. Reemplaza: $M = -2(9) + 12(3) - 5 = -18 + 36 - 5 = 13$.

@ejemplo De la teoría al ejercicio: suma fija
@q
Dos números reales positivos suman 40. ¿Cuál es el máximo valor de su producto y cuál es el mínimo valor de la suma de sus cuadrados?
@idea
La suma es fija: se aplica la tarjeta **Suma fija y producto fijo**. Ambos extremos ocurren cuando los dos números son iguales.
@trad
Si $x + y = 40$, el producto máximo se da con $x = y = 20$:

$$x y = 20 \cdot 20 = 400$$

La suma de cuadrados mínima también ocurre con $x = y = 20$:

$$x^2 + y^2 = 400 + 400 = 800$$

**Respuesta: producto máximo 400; suma de cuadrados mínima 800.**
@fast
Producto máximo $=\left(\dfrac{S}{2}\right)^2 = 20^2 = 400$ y suma de cuadrados mínima $=\dfrac{S^2}{2} = \dfrac{1\,600}{2} = 800$.

@ejemplo De la teoría al ejercicio: certeza con un color pedido
@q
Una urna contiene 10 bolas rojas, 7 azules y 4 verdes, todas iguales al tacto. ¿Cuántas bolas hay que extraer, sin mirar, como mínimo para tener la seguridad de obtener **dos bolas azules**?
@idea
La frase «tener la seguridad» indica un problema de certeza: se aplica la tarjeta **Certezas: el peor de los casos** para un color pedido.
@trad
El peor caso es que primero salgan todas las bolas que **no** son azules: $10 + 4 = 14$.

Hasta aquí no hay ninguna azul. Para tener dos azules, faltan 2 extracciones más.

$$14 + 2 = 16$$

**Respuesta: 16 bolas.**
@fast
Certeza de $k$ del color pedido $=$ (todas las demás) $+\ k$. Aquí: $14 + 2 = 16$.

@ejercicio
id: rm-maxmin-certezas-e01
nivel: 1
diag: si
@q
Halla el máximo valor de $M = -x^2 + 8x - 7$.
@opts
A) 7
B) 9
C) 16
D) 4
E) 8
@ans B
@idea
El coeficiente de $x^2$ es $-1$ (negativo): la expresión tiene un máximo. Se completa el cuadrado (tarjeta **Máximo y mínimo de una expresión cuadrática**).
@trad
Saca el signo: $M = -(x^2 - 8x) - 7$.

Completa: $x^2 - 8x = (x - 4)^2 - 16$.

$$M = -\left[(x - 4)^2 - 16\right] - 7 = -(x - 4)^2 + 16 - 7 = -(x - 4)^2 + 9$$

El mayor valor es 9, cuando $x = 4$.

**Respuesta: 9 (B).** La alternativa 4 es el valor de $x$, no el de $M$.
@fast
El máximo está en $x = -\dfrac{b}{2a} = -\dfrac{8}{-2} = 4$. Reemplaza: $M = -16 + 32 - 7 = 9$.

@ejercicio
id: rm-maxmin-certezas-e02
nivel: 1
@q
Dos números reales positivos suman 20. ¿Cuál es el máximo valor que puede tener su producto?
@opts
A) 96
B) 99
C) 80
D) 100
E) 400
@ans D
@idea
La suma es fija: el producto es máximo cuando los dos números son **iguales** (tarjeta **Suma fija y producto fijo**).
@trad
Los números iguales son $10$ y $10$.

$$10 \cdot 10 = 100$$

Prueba con otros: $9 \cdot 11 = 99$, $8 \cdot 12 = 96$, $5 \cdot 15 = 75$. Todos son menores.

**Respuesta: 100 (D).** La alternativa 400 es $20^2$, el cuadrado de la suma.
@fast
$\left(\dfrac{S}{2}\right)^2 = 10^2 = 100$.

@ejercicio
id: rm-maxmin-certezas-e03
nivel: 2
diag: si
@q
Una caja tiene 9 esferas rojas, 7 azules, 5 verdes y 3 blancas. ¿Cuántas esferas hay que extraer al azar, como mínimo, para tener la seguridad de que 4 de ellas son del mismo color?
@opts
A) 12
B) 16
C) 10
D) 4
E) 13
@ans E
@idea
Certeza de «$k$ de un mismo color» (cualquiera): peor caso con $k - 1 = 3$ de cada color. Pero el color blanco solo tiene 3: ahí no se puede pasar de 3 (tarjeta **Certezas: el peor de los casos**).
@trad
En el peor caso se sacan 3 rojas, 3 azules, 3 verdes y 3 blancas (las 3 que hay): $3 + 3 + 3 + 3 = 12$ esferas, sin que haya 4 de ningún color.

La esfera número 13 será roja, azul o verde y completará 4 del mismo color.

$$12 + 1 = 13$$

**Respuesta: 13 (E).** La alternativa 12 olvida el $+1$ y 16 sale de suponer 4 colores con 4 esferas, cuando los blancos son solo 3.
@fast
Cuenta cuántas puedes sacar «sin llegar a 4» de cada color: $\min(3, \text{cantidad})$. Eso da $3 + 3 + 3 + 3 = 12$. Respuesta: $12 + 1$.

@ejercicio
id: rm-maxmin-certezas-e04
nivel: 2
@q
En un cajón hay 8 guantes negros de la mano izquierda, 8 negros de la derecha, 6 rojos de la izquierda y 6 rojos de la derecha, todos mezclados. ¿Cuántos guantes hay que sacar, como mínimo, sin mirar, para estar seguro de tener un par útil (del mismo color, uno de cada mano)?
@opts
A) 15
B) 14
C) 9
D) 17
E) 7
@ans A
@idea
Certeza con pares: en el peor caso se sacan guantes de **una sola mano** por cada color, sin formar par (tarjeta **Certezas: el peor de los casos**).
@trad
Para los guantes negros, el peor caso es sacar los 8 de una misma mano. Para los rojos, los 6 de una misma mano.

En total: $8 + 6 = 14$ guantes sin ningún par útil.

El siguiente guante, de cualquier tipo, forma par con alguno ya sacado: $14 + 1 = 15$.

**Respuesta: 15 (A).** La alternativa 14 es el peor caso sin el $+1$ final.
@fast
Elige la mano más numerosa de cada color: $8 + 6 = 14$. Súmale 1.

@ejercicio
id: rm-maxmin-certezas-e05
nivel: 2
@q
Halla el mínimo valor de $M = x^2 + y^2 - 4x + 6y + 20$, donde $x$ e $y$ son números reales.
@opts
A) 20
B) 3
C) 7
D) 13
E) 0
@ans C
@idea
Con dos variables se completa un cuadrado para $x$ y otro para $y$ (tarjeta **Máximo y mínimo de una expresión cuadrática**). Ambos coeficientes de $x^2$ y $y^2$ son positivos: hay un mínimo.
@trad
Agrupa: $M = (x^2 - 4x) + (y^2 + 6y) + 20$.

Completa: $x^2 - 4x = (x - 2)^2 - 4$ y $y^2 + 6y = (y + 3)^2 - 9$.

$$M = (x - 2)^2 + (y + 3)^2 - 4 - 9 + 20 = (x - 2)^2 + (y + 3)^2 + 7$$

Los dos cuadrados valen al menos 0, entonces el mínimo es $7$, con $x = 2$ e $y = -3$.

**Respuesta: 7 (C).** La alternativa 13 es $4 + 9$, los términos que se restan.
@fast
El mínimo se da en $x = 2$ e $y = -3$ (el signo contrario al del término lineal dividido entre 2). Reemplaza: $4 + 9 - 8 - 18 + 20 = 7$.

@ejercicio
id: rm-maxmin-certezas-e06
nivel: 3
@q
Un vendedor de pollo a la brasa de Huancayo vende $x$ pollos al día. El precio de cada pollo es $S/\ (60 - 0{,}5x)$: cuantos más vende, más barato lo ofrece. ¿Cuál es el máximo ingreso diario, en soles?
@opts
A) 1 500
B) 1 800
C) 1 200
D) 3 600
E) 900
@ans B
@idea
El ingreso es cantidad por precio: $I = x(60 - 0{,}5x)$, una cuadrática con coeficiente negativo. Se usa la tarjeta **Aplicaciones: cercos, ingresos y alambres**.
@trad
$$I = 60x - 0{,}5x^2 = -0{,}5(x^2 - 120x)$$

Completa el cuadrado: $x^2 - 120x = (x - 60)^2 - 3\,600$.

$$I = -0{,}5(x - 60)^2 + 1\,800$$

El máximo es $1\,800$ soles, con $x = 60$ pollos. (El precio con $x = 60$ es $60 - 30 = 30$ soles: es positivo, tiene sentido.)

**Respuesta: S/ 1 800 (B).** La alternativa 3 600 es $60^2$, la que sale al olvidar que el precio también baja.
@fast
El vértice está en $x = -\dfrac{b}{2a} = -\dfrac{60}{2(-0{,}5)} = 60$. Ingreso: $60 \cdot 30 = 1\,800$.
