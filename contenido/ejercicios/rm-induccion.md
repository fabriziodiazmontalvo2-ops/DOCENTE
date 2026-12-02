@ejercicio
id: rm-induccion-r01
tema: rm-induccion
nivel: 3
@q
Calcula el valor de:
$$\frac{7\,777^2 - 2\,223^2}{5\,554}$$
@opts
A) 9 000
B) 8 000
C) 5 554
D) 10 000
E) 12 000
@ans D
@idea
Se aplica **Habilidad operativa**: el numerador es una diferencia de cuadrados, $a^2 - b^2 = (a-b)(a+b)$. Lo delata que se restan dos cuadrados y que el denominador, 5 554, es precisamente $7\,777 - 2\,223$.
@pista
Calcula $7\,777 - 2\,223$ y $7\,777 + 2\,223$.
@trad
$7\,777^2 - 2\,223^2 = (7\,777 - 2\,223)(7\,777 + 2\,223) = 5\,554 \cdot 10\,000$.

Entonces $\dfrac{5\,554\cdot 10\,000}{5\,554} = 10\,000$.

**Respuesta: 10 000 (D).**
@fast
La suma de las dos bases es $7\,777 + 2\,223 = 10\,000$ y su diferencia es justo el denominador: queda $10\,000$.

@ejercicio
id: rm-induccion-r02
tema: rm-induccion
nivel: 5
@q
Halla la última cifra de:
$$E = 3^{\,2^{100}} + 7^{\,13^{99}} + 2^{\,3^{40}}$$
@opts
A) 0
B) 2
C) 4
D) 6
E) 8
@ans A
@idea
Se aplica **Cifras terminales**: cada potencia tiene un ciclo de longitud 4 en su última cifra (bases 3, 7 y 2), pero aquí el exponente es otra potencia enorme. Solo importa el **residuo del exponente al dividirlo entre 4**.
@pista
Para $2^{100}$, $13^{99}$ y $3^{40}$ no necesitas calcularlos: halla su residuo módulo 4.
@trad
**Primer sumando, $3^{2^{100}}$.** El ciclo de 3 es $3,9,7,1$. El exponente $2^{100}$ es múltiplo de 4 (residuo 0), así que corresponde a la 4.ª cifra del ciclo: 1.

**Segundo sumando, $7^{13^{99}}$.** El ciclo de 7 es $7,9,3,1$. Como $13 = 4\cdot 3 + 1$, $13^{99}$ deja residuo $1^{99} = 1$ al dividir entre 4: 1.ª cifra del ciclo, 7.

**Tercer sumando, $2^{3^{40}}$.** El ciclo de 2 es $2,4,8,6$. Como $3 \equiv -1 \pmod 4$, $3^{40} \equiv (-1)^{40} = 1$: 1.ª cifra del ciclo, 2.

Última cifra de $E$: la de $1 + 7 + 2 = 10$, es decir, 0.

**Respuesta: 0 (A).**
@fast
Residuos del exponente módulo 4: $2^{100}\to 0$, $13^{99}\to 1$, $3^{40}\to 1$. Con residuo 0 se toma la última cifra del ciclo (3: 1) y con residuo 1 la primera (7: 7; 2: 2). $1 + 7 + 2 = 10$ termina en 0.

@ejercicio
id: rm-induccion-r03
tema: rm-induccion
nivel: 6
@q
Si $\overline{abcd}\times 4 = \overline{dcba}$, donde $a$, $b$, $c$ y $d$ son cifras y $a \ne 0$, calcula $\overline{abcd} + \overline{dcba}$.
@opts
A) 10 989
B) 10 880
C) 10 890
D) 11 000
E) 9 999
@ans C
@idea
Se aplica **Criptoaritmética: operaciones con letras**: se empieza por las cifras extremas (unidades y miles) y se usa que $\overline{abcd}\times 4$ tiene que seguir siendo de 4 cifras. Al final, las cifras del medio salen de una ecuación lineal.
@pista
Como $4\cdot\overline{abcd}$ tiene 4 cifras, $\overline{abcd} \le 2\,499$: ¿cuánto puede valer $a$?
@trad
$4\cdot\overline{abcd} < 10\,000$ obliga a $a \le 2$. La última cifra de $\overline{dcba}$ es $a$, y es la última cifra de $4\cdot d$, que siempre es par; luego $a = 2$ (porque $a\neq 0$).

Con $a = 2$, el producto $4\cdot\overline{abcd}$ está entre 8 000 y 9 999, así que $d \ge 8$. Además $4d$ debe terminar en 2: $d = 3$ u $8$. Entonces $d = 8$.

Ahora $4(2\,000 + 100b + 10c + 8) = 8\,000 + 100c + 10b + 2$.

Desarrollando: $8\,032 + 400b + 40c = 8\,002 + 100c + 10b$, es decir, $390b + 30 = 60c$, o sea $13b + 1 = 2c$.

Como $c \le 9$, $13b + 1 \le 18$ y $b \in \{0, 1\}$; con $b = 0$ saldría $2c = 1$ (imposible); con $b = 1$ sale $c = 7$.

El número es $2\,178$ y $2\,178\cdot 4 = 8\,712$. La suma pedida es $2\,178 + 8\,712 = 10\,890$.

**Respuesta: 10 890 (C).**
@fast
Es el famoso 2 178 (su inverso es su cuádruple). Reconocido el patrón, $2\,178 + 8\,712 = 10\,890$. Sin conocerlo: $a = 2$, $d = 8$ y probar $b = 1$ da $c = 7$.

@ejercicio
id: rm-induccion-r04
tema: rm-induccion
nivel: 6
@q
Se trazan $n$ circunferencias en un plano de modo que cada par se corte en exactamente dos puntos y nunca pasen tres por un mismo punto. En la secuencia se muestra el número máximo de regiones en que queda dividido el plano:

@fig {"t":"seq","items":["2","4","8","14","22"],"ops":[["+2","+4","+6","+8"],["+2","+2","+2"]],"cap":"Regiones con 1, 2, 3, 4 y 5 circunferencias"}

Si se obtienen 92 regiones, ¿cuántas circunferencias se trazaron?
@opts
A) 9
B) 11
C) 12
D) 46
E) 10
@ans E
@idea
Se aplica **Razonamiento inductivo: de casos pequeños a la fórmula**: con 1, 2, 3, 4 y 5 circunferencias hay 2, 4, 8, 14 y 22 regiones; las segundas diferencias son constantes, así que el número de regiones es una función cuadrática de $n$. Luego se resuelve la ecuación inversa.
@pista
Cada nueva circunferencia corta a las $n-1$ anteriores en $2(n-1)$ puntos y añade $2(n-1)$ regiones.
@trad
La diferencia entre un caso y el siguiente es $2, 4, 6, 8,\dots$: al pasar de $n-1$ a $n$ circunferencias se suman $2(n-1)$ regiones. Entonces

$$R(n) = 2 + 2(1 + 2 + \cdots + (n-1)) = 2 + n(n-1) = n^2 - n + 2.$$

Comprobación con el caso 5: $25 - 5 + 2 = 22$.

Para 92 regiones: $n^2 - n + 2 = 92$, entonces $n(n-1) = 90 = 10\cdot 9$, y $n = 10$.

**Respuesta: 10 (E).**
@fast
$R(n) = n(n-1) + 2$. Con $92$: $n(n-1) = 90$, dos números consecutivos de producto 90 son 9 y 10, y $n$ es el mayor: 10.
