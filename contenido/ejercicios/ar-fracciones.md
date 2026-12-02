@ejercicio
id: ar-fracciones-r01
tema: ar-fracciones
nivel: 3
@q
Un tanque de agua en Huancayo está lleno hasta los $\dfrac{3}{5}$ de su capacidad. Al agregarle 48 litros queda lleno hasta los $\dfrac{7}{10}$. ¿Cuál es la capacidad del tanque?
@opts
A) 240 L
B) 480 L
C) 500 L
D) 600 L
E) 720 L
@ans B
@idea
Se aplica **Operaciones con fracciones**: los 48 litros agregados corresponden a la **diferencia** de las dos fracciones de la capacidad.
@pista
Resta $\dfrac{7}{10} - \dfrac{3}{5}$ con denominador común.
@trad
Fracción agregada: $\dfrac{7}{10} - \dfrac{3}{5} = \dfrac{7}{10} - \dfrac{6}{10} = \dfrac{1}{10}$.

Entonces $\dfrac{1}{10}$ de la capacidad son 48 L, y la capacidad es $48 \cdot 10 = 480$ L.

Comprobación: $\dfrac{3}{5}\cdot 480 = 288$; $288 + 48 = 336 = \dfrac{7}{10} \cdot 480$ ✓.

**Respuesta: 480 L (B).**
@fast
Pasa todo a décimos: $\dfrac{6}{10} \to \dfrac{7}{10}$ es un salto de 1 décimo $= 48$ L. El total son 10 décimos: 480 L.

@ejercicio
id: ar-fracciones-r02
tema: ar-fracciones
nivel: 5
@q
¿Qué cifra ocupa el lugar 2 026 en la parte decimal de $\dfrac{3}{7}$?
@opts
A) 1
B) 2
C) 3
D) 4
E) 5
@ans E
@idea
Se aplica **Decimales periódicos puros**: $\dfrac{3}{7}$ es un decimal periódico puro, así que sus cifras se repiten en bloques; el lugar buscado se ubica con el residuo de dividir entre la longitud del período.
@pista
Divide $3$ entre $7$ hasta que se repitan las cifras.
@trad
$\dfrac{3}{7} = 0{,}\overline{428571}$. El período tiene 6 cifras: 4, 2, 8, 5, 7, 1.

Divide el lugar entre 6: $2\,026 = 6 \cdot 337 + 4$. El residuo 4 indica que es la 4.ª cifra del período.

La 4.ª cifra de $428571$ es 5.

**Respuesta: 5 (E).**
@fast
Basta el residuo de $2\,026 \div 6$, que es 4 (porque $2\,022$ es múltiplo de 6). La cifra del lugar 4 del período es 5. Si el residuo hubiera sido 0, sería la última cifra del período.

@ejercicio
id: ar-fracciones-r03
tema: ar-fracciones
nivel: 6
@q
Al sumar 3 a ambos términos de una fracción irreductible $\dfrac{a}{b}$ se obtiene $\dfrac{2}{3}$, y al restar 2 a ambos términos se obtiene $\dfrac{1}{2}$. ¿Cuál es la suma de las 50 primeras cifras decimales de la fracción $\dfrac{a}{b}$?
@opts
A) 150
B) 153
C) 157
D) 160
E) 163
@ans C
@idea
Se combinan **Fracciones equivalentes con condición** y **Decimales periódicos mixtos**. Primero se halla $\dfrac{a}{b}$ con las dos condiciones y después se escribe su desarrollo decimal, que es periódico mixto.
@pista
Escribe $a + 3 = 2k$, $b + 3 = 3k$ y $a - 2 = m$, $b - 2 = 2m$.
@trad
De la primera condición: $a = 2k - 3$ y $b = 3k - 3$.

De la segunda: $b - 2 = 2(a - 2)$, es decir $3k - 5 = 2(2k - 5) = 4k - 10$, de donde $k = 5$.

Entonces $a = 7$, $b = 12$. Comprobación: $\dfrac{10}{15} = \dfrac{2}{3}$ ✓ y $\dfrac{5}{10} = \dfrac{1}{2}$ ✓; además $\dfrac{7}{12}$ es irreductible.

Desarrollo: $\dfrac{7}{12} = 0{,}58\overline{3}$. Las dos primeras cifras son 5 y 8, y desde la tercera todas son 3.

Suma de 50 cifras: $5 + 8 + 48 \cdot 3 = 13 + 144 = 157$.

**Respuesta: 157 (C).**
@fast
Resuelve con tanteo guiado: la fracción es $\dfrac{7}{12}$ porque $\dfrac{10}{15}$ y $\dfrac{5}{10}$ cuadran. Como $12 = 2^2 \cdot 3$, hay 2 cifras no periódicas y el período es 3: $0{,}58\overline{3}$. Suma $= 13 + 48 \cdot 3 = 157$.

@ejercicio
id: ar-fracciones-r04
tema: ar-fracciones
nivel: 6
@q
¿Cuántas fracciones irreductibles de denominador 60 hay estrictamente entre $\dfrac{1}{4}$ y $\dfrac{5}{6}$?
@opts
A) 7
B) 8
C) 9
D) 10
E) 12
@ans D
@idea
Se aplica **Clases de fracciones** (irreductible) junto con **Fracciones equivalentes con condición**: se escriben los extremos con denominador 60 y se cuentan los numeradores que no comparten factores con 60.
@pista
$60 = 2^2 \cdot 3 \cdot 5$: el numerador no puede ser múltiplo de 2, 3 ni 5.
@trad
$\dfrac{1}{4} = \dfrac{15}{60}$ y $\dfrac{5}{6} = \dfrac{50}{60}$. Los numeradores $a$ cumplen $15 < a < 50$.

Debe cumplirse $\text{MCD}(a, 60) = 1$: $a$ no es múltiplo de 2, de 3 ni de 5.

Entre 16 y 49 los números sin esos factores son: $17, 19, 23, 29, 31, 37, 41, 43, 47, 49$.

Son 10 fracciones.

**Respuesta: 10 (D).** La trampa 12 sale de contar también los extremos o los múltiplos que no son coprimos.
@fast
En cada bloque de 30 números hay $\varphi(30) = 8$ coprimos con 60 (los que terminan en 1, 7, 11, 13, 17, 19, 23, 29 módulo 30). Entre 16 y 49 se cuentan directamente: del 16 al 30 hay 4 (17, 19, 23, 29) y del 31 al 49 hay 6 (31, 37, 41, 43, 47, 49): total 10.
