@ejercicio
id: es-probabilidad-r01
tema: es-probabilidad
nivel: 3
@q
La tabla muestra los resultados de un examen en un grupo de estudiantes, con algunos datos borrados.

| | Aprobó | Desaprobó | Total |
|---|---|---|---|
| Varones | 66 | | 90 |
| Mujeres | | 36 | |
| Total | 120 | | 180 |

Si se elige al azar a un estudiante que desaprobó, ¿cuál es la probabilidad de que sea mujer?
@opts
A) $\dfrac{2}{5}$
B) $\dfrac{3}{10}$
C) $\dfrac{1}{2}$
D) $\dfrac{3}{5}$
E) $\dfrac{1}{5}$
@ans D
@idea
Tarjeta «Probabilidad condicional y tablas de doble entrada»: la frase «se elige a uno **que desaprobó**» reduce el espacio muestral a la columna de los desaprobados, y se calcula $P(M \mid D) = \dfrac{n(M \cap D)}{n(D)}$. Primero se completa la tabla con los totales.
@pista
Completa la tabla restando: el total de desaprobados es $180 - 120$.
@trad
Total de desaprobados: $180 - 120 = 60$. Varones que desaprobaron: $90 - 66 = 24$, y las mujeres que desaprobaron son $36$ (comprobación: $24 + 36 = 60$).

El espacio muestral son los $60$ desaprobados; de ellos, $36$ son mujeres:

$$P(M \mid D) = \dfrac{36}{60} = \dfrac{3}{5}$$

El distractor E es $\dfrac{36}{180}$, que olvida que el dato condiciona.

**Respuesta: $\dfrac{3}{5}$ (D).**
@fast
Solo importa la columna «Desaprobó»: $60$ personas en total, $36$ mujeres. $\dfrac{36}{60} = \dfrac{3}{5}$. **Respuesta: $\dfrac{3}{5}$ (D).**

@ejercicio
id: es-probabilidad-r02
tema: es-probabilidad
nivel: 5
@q
En una fábrica, las máquinas $A$, $B$ y $C$ producen el $50\,\%$, el $30\,\%$ y el $20\,\%$ de las piezas, respectivamente. De las piezas de $A$ son defectuosas el $2\,\%$, de las de $B$ el $3\,\%$ y de las de $C$ el $5\,\%$. Se elige una pieza al azar y resulta defectuosa. ¿Cuál es la probabilidad de que provenga de la máquina $C$?
@opts
A) $\dfrac{10}{29}$
B) $\dfrac{1}{5}$
C) $\dfrac{1}{3}$
D) $\dfrac{9}{29}$
E) $\dfrac{5}{29}$
@ans A
@idea
Tarjeta «Probabilidad condicional y tablas de doble entrada»: los porcentajes se vuelven números concretos suponiendo un total (por ejemplo $1\,000$ piezas) y se arma la tabla máquina $\times$ defectuosa. «Resulta defectuosa» fija la columna de defectuosas como espacio muestral.
@pista
Supón $1\,000$ piezas y calcula cuántas defectuosas aporta cada máquina.
@trad
Con $1\,000$ piezas:

| | $A$ | $B$ | $C$ | Total |
|---|---|---|---|---|
| Piezas | 500 | 300 | 200 | 1 000 |
| Defectuosas | $2\,\%\cdot 500 = 10$ | $3\,\%\cdot 300 = 9$ | $5\,\%\cdot 200 = 10$ | 29 |

Entre las $29$ defectuosas, $10$ vienen de $C$:

$$P(C \mid \text{defectuosa}) = \dfrac{10}{29}$$

El distractor B ($\dfrac15$) es la proporción general de piezas de $C$, sin usar el dato de que la pieza es defectuosa.

**Respuesta: $\dfrac{10}{29}$ (A).**
@fast
Defectuosas por máquina (en milésimos): $0{,}5\cdot 0{,}02 = 0{,}010$; $0{,}3\cdot 0{,}03 = 0{,}009$; $0{,}2\cdot 0{,}05 = 0{,}010$. Total $0{,}029$ y la parte de $C$ es $\dfrac{0{,}010}{0{,}029} = \dfrac{10}{29}$. **Respuesta: $\dfrac{10}{29}$ (A).**

@ejercicio
id: es-probabilidad-r03
tema: es-probabilidad
nivel: 6
@q
Se lanzan tres dados comunes. Si se sabe que en ninguno de ellos salió $6$, ¿cuál es la probabilidad de que la suma de los tres puntajes sea $10$?
@opts
A) $\dfrac{1}{8}$
B) $\dfrac{27}{125}$
C) $\dfrac{18}{125}$
D) $\dfrac{1}{12}$
E) $\dfrac{9}{125}$
@ans C
@idea
Tarjetas «Probabilidad condicional y tablas de doble entrada» y «Dos dados, monedas y urnas»: el dato «en ninguno salió $6$» reduce el espacio muestral a los resultados con caras de $1$ a $5$ ($5^3 = 125$ casos). Dentro de ese espacio se cuentan las ternas de suma $10$, teniendo en cuenta el orden.
@pista
Lista las ternas de suma $10$ con números de $1$ a $5$ y cuenta cuántas ordenaciones tiene cada una.
@trad
Espacio muestral reducido: $5\cdot 5\cdot 5 = 125$ resultados.

Ternas (sin orden) de suma $10$ con valores de $1$ a $5$:

- $\{1, 4, 5\}$: $3! = 6$ ordenaciones.
- $\{2, 3, 5\}$: $6$ ordenaciones.
- $\{2, 4, 4\}$: $\dfrac{3!}{2!} = 3$ ordenaciones.
- $\{3, 3, 4\}$: $3$ ordenaciones.

Casos favorables: $6 + 6 + 3 + 3 = 18$.

$$P = \dfrac{18}{125}$$

El distractor A ($\dfrac{27}{216} = \dfrac18$) es la probabilidad de suma $10$ sin el dato; las ternas $\{1, 3, 6\}$ y $\{2, 2, 6\}$ que contienen $6$ ($9$ casos) deben quitarse.

**Respuesta: $\dfrac{18}{125}$ (C).**
@fast
Sin condición, la suma $10$ ocurre en $27$ de $216$ casos. Los que contienen un $6$ son $\{1, 3, 6\}$ ($6$ casos) y $\{2, 2, 6\}$ ($3$ casos): $9$. Quedan $27 - 9 = 18$ de $5^3 = 125$. **Respuesta: $\dfrac{18}{125}$ (C).**

@ejercicio
id: es-probabilidad-r04
tema: es-probabilidad
nivel: 6
@q
De un grupo de $5$ mujeres y $6$ varones, entre ellos Ana y Beto, se elige al azar un comité de $4$ personas. Si se sabe que el comité tiene exactamente $2$ mujeres, ¿cuál es la probabilidad de que Ana y Beto estén ambos en el comité?
@opts
A) $\dfrac{1}{15}$
B) $\dfrac{2}{15}$
C) $\dfrac{4}{33}$
D) $\dfrac{2}{11}$
E) $\dfrac{1}{6}$
@ans B
@idea
Tarjeta «Probabilidad condicional y tablas de doble entrada» (con combinaciones como en «Variaciones y combinaciones»): «exactamente $2$ mujeres» fija el espacio muestral (comités de $2$ mujeres y $2$ varones), y en él se cuentan con combinaciones los comités que contienen a Ana y Beto. Como todos los comités son igualmente probables, la probabilidad es un cociente de conteos.
@pista
Cuenta comités de $2$ mujeres y $2$ varones; luego los que ya incluyen a Ana (mujer) y a Beto (varón).
@trad
Espacio muestral (exactamente $2$ mujeres y $2$ varones): $\binom{5}{2}\cdot\binom{6}{2} = 10\cdot 15 = 150$ comités.

Casos favorables: Ana ya está, falta otra mujer entre las $4$ restantes: $4$ formas; Beto ya está, falta otro varón entre los $5$ restantes: $5$ formas. Total $4\cdot 5 = 20$.

$$P = \dfrac{20}{150} = \dfrac{2}{15}$$

**Respuesta: $\dfrac{2}{15}$ (B).**
@fast
Por separado: la probabilidad de que Ana esté entre las $2$ mujeres es $\dfrac{2}{5}$ y la de que Beto esté entre los $2$ varones es $\dfrac{2}{6} = \dfrac{1}{3}$; como las dos elecciones son independientes dentro del comité, $\dfrac{2}{5}\cdot\dfrac{1}{3} = \dfrac{2}{15}$. **Respuesta: $\dfrac{2}{15}$ (B).**
