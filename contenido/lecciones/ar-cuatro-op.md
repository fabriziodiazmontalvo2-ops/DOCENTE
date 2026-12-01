@leccion ar-cuatro-op
titulo: Cuatro operaciones y métodos operativos
resumen: Repasarás suma y diferencia, complemento aritmético, el algoritmo de la división con sus residuos y los métodos operativos (cangrejo, rombo, falsa suposición), con una tarjeta de repaso de regla de tres. Son problemas cortos y muy frecuentes en el examen.
prerrequisitos: nv-enteros

@examen
Los problemas de cuatro operaciones son cortos y la UNCP los pone casi siempre. Los modelos son:

- **Suma y diferencia** de dos números, o sustracciones donde «el sustraendo es la quinta parte del minuendo».
- **Complemento aritmético** (CA) de un número, a veces con letras ($\overline{ab}$) o con capicúas.
- **Algoritmo de la división:** dividendo, divisor, cociente y residuo, con residuo máximo o mínimo; también residuo por defecto y por exceso, y la raíz cuadrada entera con residuo.
- **Métodos operativos:** cangrejo (operaciones al revés), rombo y falsa suposición (cabezas y patas, entradas de dos precios).

Cuando el enunciado dice «piensa un número, lo multiplico por…, le resto…» se trabaja **de atrás hacia adelante**. Cuando dice «hay tantas cabezas y tantas patas», se usa ==falsa suposición==.

@teoria Suma y diferencia
Si conoces la **suma** $S$ y la **diferencia** $D$ de dos números, los números se hallan en un paso:

$$\text{mayor} = \frac{S + D}{2} \qquad\qquad \text{menor} = \frac{S - D}{2}$$

> **Ejemplo:** dos números suman 85 y se diferencian en 17. El mayor es $\dfrac{85 + 17}{2} = 51$ y el menor es $\dfrac{85 - 17}{2} = 34$. Comprobación: $51 + 34 = 85$ y $51 - 34 = 17$.

En una **sustracción** $M - S = D$ (minuendo, sustraendo, diferencia) siempre se cumple $M = S + D$. Por eso la suma de los tres términos es $M + S + D = 2M$.

> **Ejemplo:** si $M + S + D = 360$, entonces $M = 180$.

@teoria Complemento aritmético
El **complemento aritmético** (CA) de un número es lo que le falta para llegar a la siguiente potencia de 10 (según su cantidad de cifras).

$$\text{CA}(N) = 10^k - N \qquad (k = \text{cantidad de cifras de } N)$$

> **Ejemplo:** $\text{CA}(76\,540) = 100\,000 - 76\,540 = 23\,460$.

**Regla práctica:** de izquierda a derecha, cada cifra se resta de 9, **excepto** la última cifra distinta de cero, que se resta de 10. Los ceros finales se quedan como ceros.

| Número | Cómo se hace | CA |
|---|---|---|
| 3 450 | $9-3,\ 9-4,\ 10-5,\ 0$ | 6 550 |
| 76 540 | $9-7,\ 9-6,\ 9-5,\ 10-4,\ 0$ | 23 460 |
| 802 | $9-8,\ 9-0,\ 10-2$ | 198 |

> **Ojo:** si el número tiene $k$ cifras, el CA se calcula con $10^k$. El CA de 99 es 1, no 901.

@teoria Algoritmo de la división
Al dividir $D$ entre $d$ se cumple

$$D = d \cdot q + r \qquad\qquad 0 \le r < d$$

donde $q$ es el cociente y $r$ el residuo. El residuo **siempre es menor** que el divisor.

| Caso | Valor del residuo |
|---|---|
| Residuo mínimo (si no es exacta) | $r = 1$ |
| Residuo máximo | $r = d - 1$ |
| División exacta | $r = 0$ |

> **Ejemplo:** al dividir $N$ entre 23 el cociente es 14 y el residuo es máximo. Residuo $= 23 - 1 = 22$ y $N = 23 \cdot 14 + 22 = 344$.

**Residuo por defecto y por exceso.** El residuo por defecto $r_d$ es el de la división normal. El residuo por exceso $r_e$ es lo que **falta** para el siguiente múltiplo del divisor. Ambos suman el divisor:

$$r_d + r_e = d$$

> **Ejemplo:** $207 \div 24$: cociente 8 y $r_d = 15$ ($24 \cdot 8 = 192$). Para llegar a $24 \cdot 9 = 216$ faltan $r_e = 9$, y $15 + 9 = 24$.

@teoria Raíz cuadrada entera con residuo
La **raíz cuadrada entera** de $N$ es el mayor entero $r$ tal que $r^2 \le N$. El residuo es $R = N - r^2$.

$$N = r^2 + R \qquad\qquad 0 \le R \le 2r$$

El residuo es máximo cuando $R = 2r$ (el número está justo antes de $(r+1)^2$).

> **Ejemplo:** $\sqrt{624}$: como $24^2 = 576$ y $25^2 = 625$, la raíz es 24 y el residuo es $624 - 576 = 48 = 2 \cdot 24$. Es máximo. Si $N = 625$ la raíz sube a 25 y el residuo es 0.

@teoria Método del cangrejo
Se usa cuando conoces el **resultado final** de una cadena de operaciones y piden el número inicial. Se recorre la cadena **de atrás hacia adelante**, haciendo la **operación inversa** en cada paso.

| Operación directa | Inversa |
|---|---|
| sumar | restar |
| multiplicar | dividir |
| elevar al cuadrado | raíz cuadrada |

> **Ejemplo:** pienso un número, lo multiplico por 3, le resto 12, divido entre 4 y sumo 5; obtengo 14. ¿Qué número pensé? Hacia atrás desde 14: $14 - 5 = 9$; $\ 9 \times 4 = 36$; $\ 36 + 12 = 48$; $\ 48 \div 3 = 16$.

> **Truco:** escribe los pasos en una línea y revierte uno por uno. Es el mismo método de los gastos sucesivos con fracciones.

@teoria Falsa suposición y rombo
Sirve cuando tienes **dos clases** de objetos, el total de unidades y un total «ponderado» (patas, soles, puntos).

1. **Supón** que **todos** son de la clase con menor valor.
2. Calcula el total que saldría con esa suposición.
3. La diferencia con el total real es el **error**.
4. Cada vez que cambias un objeto del menor al mayor, el total sube en **(valor mayor $-$ valor menor)**. Divide el error entre eso.

$$\text{cantidad del mayor} = \frac{\text{total real} - \text{total supuesto}}{\text{valor mayor} - \text{valor menor}}$$

> **Ejemplo:** en un corral hay gallinas (2 patas) y cuyes (4 patas): 30 cabezas y 84 patas. Si todos fueran gallinas habría $30 \cdot 2 = 60$ patas. Faltan $84 - 60 = 24$. Cada cuy en vez de gallina aporta 2 patas más: $\dfrac{24}{2} = 12$ cuyes y $30 - 12 = 18$ gallinas.

El **rombo** es el mismo cálculo en un esquema: el total de cabezas a la izquierda, el total de patas a la derecha, el valor menor abajo y el mayor arriba. Con él se halla la cantidad del valor menor o del mayor:

$$\text{cuyes} = \frac{84 - 2 \cdot 30}{4 - 2} = 12 \qquad\qquad \text{gallinas} = \frac{4 \cdot 30 - 84}{4 - 2} = 18$$

> **Ojo:** comprueba siempre sumando cabezas y patas: $12 + 18 = 30$ y $12 \cdot 4 + 18 \cdot 2 = 84$.

@teoria Tarjeta de repaso: regla de tres
La regla de tres compara magnitudes. Primero decide si son **directas** (si una sube, la otra sube) o **inversas** (si una sube, la otra baja).

- **Directa:** se multiplica en cruz. $\dfrac{a}{b} = \dfrac{c}{x} \Rightarrow x = \dfrac{b\,c}{a}$.
- **Inversa:** se multiplica en línea. $a \cdot b = c \cdot x \Rightarrow x = \dfrac{a\,b}{c}$.
- **Compuesta:** se compara la magnitud del dato con **cada** otra magnitud por separado (directa o inversa) y se multiplican los factores.

> **Ejemplo (directa):** 6 cuadernos cuestan S/ 27; 10 cuadernos cuestan $27 \cdot \dfrac{10}{6} = 45$.

> **Ejemplo (inversa):** 8 obreros hacen una obra en 15 días; 12 obreros la hacen en $15 \cdot \dfrac{8}{12} = 10$ días.

> **Ejemplo (compuesta):** 5 obreros en 8 días de 6 horas hacen 120 m. ¿Cuántos metros harán 10 obreros en 12 días de 5 horas? Más obreros, más metros (directa): $\times \dfrac{10}{5}$. Más días, más metros (directa): $\times \dfrac{12}{8}$. Menos horas, menos metros (directa): $\times \dfrac{5}{6}$. Resultado: $120 \cdot 2 \cdot \dfrac{3}{2} \cdot \dfrac{5}{6} = 300$ m.

@formulas
- Suma y diferencia: mayor $= \dfrac{S + D}{2}$, menor $= \dfrac{S - D}{2}$.
- Sustracción: $M = S + D$ y $M + S + D = 2M$.
- $\text{CA}(N) = 10^k - N$ ($k$ cifras de $N$).
- División: $D = d\,q + r$, $0 \le r < d$; residuo máximo $d - 1$; mínimo $1$.
- Residuo por defecto y exceso: $r_d + r_e = d$.
- Raíz entera: $N = r^2 + R$, $\ 0 \le R \le 2r$.
- Falsa suposición: cantidad del mayor $= \dfrac{\text{total real} - \text{total supuesto}}{\text{valor mayor} - \text{valor menor}}$.
- Regla de tres: directa en cruz, inversa en línea; compuesta: producto de factores.

@errores
- En la división, tomar un residuo mayor o igual que el divisor.
- En el CA, restar de 9 **todas** las cifras (incluida la última distinta de cero).
- Confundir el CA de un número con su **opuesto** o con $100 - N$ cuando el número no tiene 2 cifras.
- En el cangrejo, olvidar invertir también el **orden** de las operaciones.
- En falsa suposición, dividir entre el valor mayor en lugar de la **diferencia** de valores.
- Tratar una magnitud inversa como directa en la regla de tres.

@ejemplo De la teoría al ejercicio: división con residuo máximo
@q
Al dividir un número $N$ entre 36 se obtuvo cociente 12 y el residuo fue el máximo posible. Halla la suma de las cifras de $N$.
@idea
División con «residuo máximo»: tarjeta **Algoritmo de la división**. El residuo máximo es el divisor menos 1.
@trad
Divisor $= 36$, entonces el residuo máximo es $35$.

$$N = 36 \cdot 12 + 35 = 432 + 35 = 467$$

Suma de cifras: $4 + 6 + 7 = 17$.

**Respuesta: 17.**
@fast
Si el residuo fuera 36, la división sería exacta con cociente 13: $36 \cdot 13 = 468$. El residuo máximo es 1 menos: $468 - 1 = 467$. Entonces $4 + 6 + 7 = 17$.

@ejemplo De la teoría al ejercicio: cabezas y patas
@q
En una granja de Concepción hay gallinas y conejos: 40 cabezas y 110 patas. ¿Cuántos conejos hay?
@idea
Dos clases de animales, un total de unidades (cabezas) y un total ponderado (patas): tarjeta **Falsa suposición y rombo**. Gallina 2 patas, conejo 4.
@trad
Supón que todos son gallinas: $40 \cdot 2 = 80$ patas.

Faltan $110 - 80 = 30$ patas. Cada conejo en lugar de gallina agrega $4 - 2 = 2$ patas.

Conejos: $\dfrac{30}{2} = 15$. Gallinas: $40 - 15 = 25$.

Comprobación: $25 \cdot 2 + 15 \cdot 4 = 50 + 60 = 110$.

**Respuesta: 15 conejos.**
@fast
Rombo: $\dfrac{110 - 2 \cdot 40}{4 - 2} = \dfrac{30}{2} = 15$ conejos. Es la misma cuenta con un esquema.

@ejemplo De la teoría al ejercicio: cangrejo
@q
Pienso un número, lo duplico, le sumo 7, lo multiplico por 3 y obtengo 69. ¿Qué número pensé?
@idea
Resultado final conocido tras una cadena de operaciones: tarjeta **Método del cangrejo**. Se va hacia atrás con las operaciones inversas.
@trad
Desde 69, hacia atrás: $69 \div 3 = 23$; $\ 23 - 7 = 16$; $\ 16 \div 2 = 8$.

Comprobación: $8 \cdot 2 = 16$; $16 + 7 = 23$; $23 \cdot 3 = 69$.

**Respuesta: 8.**
@fast
Ordena la cadena en una línea: $\times 2 \to +7 \to \times 3 \to 69$. Invierte y lee de derecha a izquierda: $\div 3 \to -7 \to \div 2$.

@ejercicio
id: ar-cuatro-op-e01
nivel: 1
diag: si
@q
Dos números suman 85 y su diferencia es 17. ¿Cuál es el número mayor?
@opts
A) 68
B) 51
C) 34
D) 46
E) 56
@ans B
@idea
Suma y diferencia: tarjeta **Suma y diferencia**. El mayor es la semisuma de $S$ y $D$.
@trad
$$\text{mayor} = \frac{85 + 17}{2} = \frac{102}{2} = 51$$

Comprobación: el menor es $\dfrac{85 - 17}{2} = 34$ y $51 + 34 = 85$.

**Respuesta: 51 (B).** El 34 es el menor.

@ejercicio
id: ar-cuatro-op-e02
nivel: 1
@q
¿Cuál es el complemento aritmético de 76 540?
@opts
A) 23 459
B) 23 450
C) 23 460
D) 24 460
E) 23 560
@ans C
@idea
Tarjeta **Complemento aritmético**: $\text{CA}(N) = 10^k - N$ con $k = 5$ cifras.
@trad
$$100\,000 - 76\,540 = 23\,460$$

**Respuesta: 23 460 (C).** El 23 459 es la trampa de restar de 9 todas las cifras.
@fast
Regla práctica: $9-7=2$, $9-6=3$, $9-5=4$, $10-4=6$ y el cero final queda en cero: 23 460.

@ejercicio
id: ar-cuatro-op-e03
nivel: 2
diag: si
@q
Al dividir un número $N$ entre 23, el cociente es 14 y el residuo es máximo. Halla $N$.
@opts
A) 322
B) 345
C) 336
D) 344
E) 360
@ans D
@idea
Tarjeta **Algoritmo de la división**: el residuo máximo es el divisor menos uno y $N = d\,q + r$.
@trad
Residuo máximo: $23 - 1 = 22$.

$$N = 23 \cdot 14 + 22 = 322 + 22 = 344$$

**Respuesta: 344 (D).** Con residuo 23 la división sería exacta con cociente 15 ($345$).

@ejercicio
id: ar-cuatro-op-e04
nivel: 2
@q
En una sustracción, la suma del minuendo, el sustraendo y la diferencia es 360. Si el sustraendo es la quinta parte del minuendo, ¿cuál es la diferencia?
@opts
A) 36
B) 180
C) 216
D) 120
E) 144
@ans E
@idea
En toda sustracción $M = S + D$, por lo que $M + S + D = 2M$ (tarjeta **Suma y diferencia**).
@trad
$2M = 360$, entonces $M = 180$.

Sustraendo: $\dfrac{180}{5} = 36$.

Diferencia: $180 - 36 = 144$.

Comprobación: $180 + 36 + 144 = 360$.

**Respuesta: 144 (E).**
@fast
Si $S = \dfrac{M}{5}$, entonces $D = \dfrac{4M}{5}$. Con $M = 180$: $D = 4 \cdot 36 = 144$.

@ejercicio
id: ar-cuatro-op-e05
nivel: 2
@q
En una chacra de Chupaca hay gallinas y cuyes: 30 cabezas y 84 patas. ¿Cuántas gallinas hay?
@opts
A) 18
B) 12
C) 15
D) 20
E) 22
@ans A
@idea
Dos clases (2 y 4 patas), cabezas y patas totales: tarjeta **Falsa suposición y rombo**.
@trad
Supón que los 30 animales son gallinas: $30 \cdot 2 = 60$ patas.

Faltan $84 - 60 = 24$ patas. Cada cuy en lugar de gallina agrega 2 patas.

Cuyes: $\dfrac{24}{2} = 12$. Gallinas: $30 - 12 = 18$.

Comprobación: $18 \cdot 2 + 12 \cdot 4 = 36 + 48 = 84$.

**Respuesta: 18 gallinas (A).** El 12 son los cuyes.
@fast
Rombo para las gallinas: $\dfrac{4 \cdot 30 - 84}{4 - 2} = \dfrac{36}{2} = 18$.

@ejercicio
id: ar-cuatro-op-e06
nivel: 3
@q
Al dividir un número $N$ entre 24, el residuo por defecto excede en 6 al residuo por exceso. Si el cociente es 8, halla $N$.
@opts
A) 190
B) 207
C) 216
D) 231
E) 201
@ans B
@idea
Residuos por defecto y exceso: tarjeta **Algoritmo de la división**. Se cumple $r_d + r_e = d$ y luego $N = d\,q + r_d$.
@trad
Planteo: $r_d + r_e = 24$ y $r_d - r_e = 6$.

Suma y diferencia: $r_d = \dfrac{24 + 6}{2} = 15$ y $r_e = \dfrac{24 - 6}{2} = 9$.

$$N = 24 \cdot 8 + 15 = 192 + 15 = 207$$

Comprobación: $207 \div 24$ da cociente 8 y residuo 15; el siguiente múltiplo es $24 \cdot 9 = 216$ y $216 - 207 = 9$.

**Respuesta: 207 (B).** El 201 sale de usar el residuo por exceso con el cociente por defecto.
