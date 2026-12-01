@leccion rm-edades
titulo: Problemas sobre edades
resumen: Aprenderás a ordenar los datos de edades en un cuadro de tiempos (pasado, presente, futuro) y a usar la diferencia constante para resolver incluso los enunciados más enredados.
prerrequisitos: nv-ecuaciones, rm-planteo

@examen
En la UNCP salen una o dos preguntas de edades por examen. Los modelos que más se repiten son:

- **Un solo sujeto:** «dentro de 5 años mi edad será el triple de la que tenía hace 7 años».
- **Dos o tres personas con razones y sumas:** «las edades de padre, madre e hija suman 60 y están en razón…», «hace diez años…».
- **Cruce de tiempos:** «tengo el doble de la edad que tú tenías cuando yo tenía…». Es el que más asusta, pero se resuelve con un cuadro.
- **Año de nacimiento:** «en 2023 la suma de edades era…; ¿en qué año nació el hijo?».

El éxito está en **ordenar**: nunca resuelvas edades «de cabeza». Dibuja el cuadro y llénalo.

@teoria Las tres reglas de oro
1. **Todos envejecen igual.** Cada año, las edades de todas las personas aumentan en 1. En $n$ años, cada persona suma $n$.
2. **La diferencia de edades es constante.** Si hoy tu hermano tiene 5 años más que tú, hace 10 años o dentro de 10 años también tendrá 5 años más.
3. **La suma de edades crece con el número de personas.** En $n$ años, la suma de las edades de $k$ personas aumenta $k\cdot n$.

> **Ejemplo:** Ana tiene 20 años y su madre 46. La diferencia es $46-20=26$ y seguirá siendo 26. Dentro de 5 años serán 25 y 51; la suma pasa de $66$ a $76$, que son $2\times 5=10$ más.

Palabras clave del tiempo:

| Frase | Se escribe |
|---|---|
| «Tengo» o «tiene» | $x$ (presente) |
| «Hace $n$ años» | $x-n$ (pasado) |
| «Dentro de $n$ años» | $x+n$ (futuro) |
| «Tenía» | pasado (hace algún tiempo) |
| «Tendré» | futuro |

> **Ojo:** «hace 5 años» se resta a la edad **actual**: $x-5$. No se suma.

@teoria Un solo sujeto
Sea $x$ la edad actual. Traduce el pasado como $x-n$ y el futuro como $x+n$ y plantea una ecuación.

> **Ejemplo:** «Dentro de 6 años, Rosa tendrá el doble de la edad que tenía hace 5 años». Hoy: $x$. Dentro de 6: $x+6$. Hace 5: $x-5$.
>
> $$x+6=2(x-5)\ \Rightarrow\ x+6=2x-10\ \Rightarrow\ x=16$$
>
> Comprueba: dentro de 6 años tendrá 22 y hace 5 años tenía 11; $22=2(11)$. ✓.

@teoria Varios sujetos: el cuadro de tiempos
Con dos o más personas, arma un cuadro con **filas = personas** y **columnas = tiempos**. Pon en cada celda la edad de esa persona en ese tiempo.

| | Pasado | Presente | Futuro |
|---|---|---|---|
| Padre | $P-n$ | $P$ | $P+m$ |
| Hijo | $H-n$ | $H$ | $H+m$ |

Reglas para llenarlo:

- En cada **fila** (una persona), de una columna a otra se suma o resta el mismo número de años que pasó entre ambos tiempos.
- En cada **columna** (un tiempo), la diferencia entre las filas es siempre la misma (diferencia constante).

> **Ejemplo:** el padre tiene 40 años y el hijo 12. Dentro de 8 años: padre 48, hijo 20, diferencia $28$ siempre. Hace 6 años: padre 34, hijo 6, diferencia $28$.

Cuando te dan **la suma** de edades en otro tiempo, recuerda que cambia en $k\cdot n$ ($k$ personas, $n$ años).

> **Ejemplo:** hoy el padre y el hijo suman 60. Hace 6 años sumaban $60-2(6)=48$. Si entonces el padre tenía 7 veces la edad del hijo, la suma de 8 partes es 48: el hijo tenía 6 y el padre 42. Hoy tienen 12 y 48.

@teoria Cruce de tiempos y suma en aspa
Frases como «tengo el doble de la edad que tú tenías cuando yo tenía la que tú tienes» tienen dos tiempos y dos personas. Se resuelve con un cuadro $2\times 2$ (pasado y presente) y la **suma en aspa**.

Si el cuadro es

| | Pasado | Presente |
|---|---|---|
| Yo | $a$ | $b$ |
| Tú | $c$ | $d$ |

como la diferencia entre ambos es constante ($a-c=b-d$), se cumple la **suma en aspa**:

$$a+d=b+c$$

La suma de una diagonal es igual a la suma de la otra. Sirve para hallar una celda que falta.

> **Ejemplo:** si el cuadro tiene $a=15$, $b=20$ y $d=8$, entonces $c=a+d-b=15+8-20=3$. Comprueba: $15-3=12=20-8$. ✓.

Receta para el cruce de tiempos:

1. Llama $x$ a tu edad y $y$ a la mía en el presente.
2. Lee «cuando yo tenía la edad que tú tienes»: **mi edad en el pasado** es $y$. Tu edad en ese pasado la hallas con la aspa.
3. Plantea la condición del enunciado con las edades del cuadro.

@teoria Año de nacimiento
Si una persona nació en el año $N$, en el año $A$ tiene:

$$\text{edad}=A-N\qquad\text{y}\qquad N=A-\text{edad}$$

Esto es válido si ya cumplió años en $A$. El examen normalmente avisa «ya cumplió años» o usa «en 2023 tuvo… años» sin ambigüedad.

> **Ejemplo:** en 2025 Luis tiene 17 años. Nació en $2025-17=2008$. Dentro de 10 años, en 2035, tendrá 27.

**Problemas con las cifras del año.** Cuando dicen «la edad es igual a la suma de las cifras del año de nacimiento», escribe el año como $\overline{19ab}=1900+10a+b$ y plantea la ecuación.

> **Ejemplo:** en 2025 la edad de alguien es igual a la suma de las cifras de su año de nacimiento (siglo XX). Con $N=\overline{19ab}$: $2025-(1900+10a+b)=1+9+a+b$, es decir $115=11a+2b$. Solo $a=9$ da $b$ entero: $b=8$. Nació en 1998 y tiene 27 años ($1+9+9+8=27$). ✓.

@formulas
- Diferencia de edades: constante en el tiempo.
- Hace $n$ años: $x-n$. Dentro de $n$ años: $x+n$.
- La suma de edades de $k$ personas cambia en $k\cdot n$ en $n$ años.
- Suma en aspa: con el cuadro $\begin{array}{|c|c|}\hline a&b\\\hline c&d\\\hline\end{array}$, $\;a+d=b+c$.
- Año de nacimiento: $N=A-\text{edad}$.
- Razón $a:b$ $\Rightarrow$ edades $ak$ y $bk$.

@errores
- Sumar en vez de restar con «hace…» (o al revés con «dentro de…»).
- Olvidar que la suma de edades de dos personas cambia en $2n$, no en $n$.
- Suponer que la razón entre edades se mantiene en el tiempo: solo la **diferencia** es constante.
- En el cruce de tiempos, mezclar el pasado de una persona con el presente de la otra: llena el cuadro por columnas de tiempo.
- No comprobar al final: una edad negativa o absurda delata un error de planteo.

@ejemplo Un solo sujeto
@q
Dentro de 8 años la edad de Marco será el triple de la que tenía hace 4 años. ¿Qué edad tiene Marco?
@idea
Se aplica **Un solo sujeto**: una sola persona y dos tiempos (futuro y pasado), así que basta una ecuación con $x$ = edad actual.
@trad
Sea $x$ la edad actual. Dentro de 8 años: $x+8$. Hace 4 años: $x-4$.

$$x+8=3(x-4)\ \Rightarrow\ x+8=3x-12\ \Rightarrow\ 20=2x\ \Rightarrow\ x=10$$

Comprueba: dentro de 8 años tendrá 18 y hace 4 años tenía 6; $18=3(6)$. ✓.

**Respuesta: 10 años.**
@fast
Entre «hace 4 años» y «dentro de 8 años» pasan $4+8=12$ años. La edad pasó de $a$ a $3a$, es decir ganó $2a$: $2a=12$, $a=6$. Hace 4 años tenía 6, hoy tiene $6+4=10$.

@ejemplo Cuadro con la suma de edades
@q
Hace 6 años, la edad de un padre era 7 veces la de su hijo. Si hoy la suma de sus edades es 60 años, ¿qué edad tiene el padre?
@idea
Se aplica **Varios sujetos: el cuadro de tiempos**. Con la suma de hoy puedes hallar la suma en el pasado ($k=2$ personas, 6 años).
@trad
Hace 6 años cada uno tenía 6 años menos, así que la suma era $60-2(6)=48$.

En ese tiempo el padre tenía 7 veces la del hijo: la suma son $7k+k=8k=48$, entonces $k=6$. Hijo $=6$ y padre $=42$.

| | Pasado (hace 6) | Presente |
|---|---|---|
| Padre | 42 | 48 |
| Hijo | 6 | 12 |

Hoy el padre tiene $42+6=48$ años y el hijo 12. Comprueba: $48+12=60$. ✓.

**Respuesta: 48 años.**
@fast
Suma en el pasado $=60-12=48=8$ partes. Una parte (el hijo) vale 6 y el padre $7\times 6=42$ hace 6 años. Hoy: $42+6=48$.

@ejemplo Cruce de tiempos
@q
Yo tengo el doble de la edad que tú tenías cuando yo tenía la edad que tú tienes. Si nuestras edades suman 63 años, ¿cuántos años tengo?
@idea
Se aplica **Cruce de tiempos y suma en aspa**: hay dos personas y un tiempo pasado («cuando yo tenía…»). Se arma el cuadro de pasado y presente.
@trad
Sean $x$ mi edad y $y$ la tuya hoy. En el pasado yo tenía la edad que tú tienes, es decir $y$. Tu edad en el pasado es $c$.

| | Pasado | Presente |
|---|---|---|
| Yo | $y$ | $x$ |
| Tú | $c$ | $y$ |

Suma en aspa: $y+y=x+c$, entonces $c=2y-x$.

La condición dice que hoy tengo el doble de lo que tú tenías: $x=2c=2(2y-x)$, entonces $3x=4y$, es decir $x=4k$ y $y=3k$.

Suman 63: $7k=63$, $k=9$. Entonces $x=36$ y $y=27$.

Comprueba: hace 9 años yo tenía 27 (tu edad actual) y tú 18; hoy tengo $36=2(18)$. ✓.

**Respuesta: 36 años.**
@fast
Después de la aspa, la relación $\dfrac{\text{yo}}{\text{tú}}=\dfrac{4}{3}$ sale rápido. Con la suma 63: yo $=\dfrac{4}{7}(63)=36$. Descarte: «tengo el doble de lo que tenías» obliga a que yo sea mayor que tú, y las alternativas menores que $\dfrac{63}{2}=31{,}5$ quedan fuera.

@ejercicio
id: rm-edades-e01
nivel: 1
diag: si
@q
La suma de las edades de Ana y de su madre es 54 años, y la madre le lleva 30 años a Ana. ¿Cuántos años tiene Ana?
@opts
A) 12
B) 24
C) 42
D) 16
E) 30
@ans A
@idea
Es **suma y diferencia**: la suma de las edades es 54 y la diferencia 30. La menor edad es la semisuma menos la semidiferencia.
@trad
$$\text{Ana}=\dfrac{54-30}{2}=12$$

La madre tiene $12+30=42$. Comprueba: $12+42=54$. ✓.

**Respuesta: 12 (A).** El 42 es la edad de la madre.
@fast
Quita la diferencia al total: $54-30=24$ es el doble de la edad de Ana; Ana tiene 12.

@ejercicio
id: rm-edades-e02
nivel: 1
@q
Hace 5 años Luis tenía 18 años. ¿Cuántos años tendrá dentro de 7 años?
@opts
A) 25
B) 28
C) 30
D) 35
E) 23
@ans C
@idea
Tarjeta **Las tres reglas de oro**: «hace» resta y «dentro de» suma, siempre sobre la edad actual.
@trad
Hace 5 años tenía 18, luego hoy tiene $18+5=23$.

Dentro de 7 años tendrá $23+7=30$.

**Respuesta: 30 (C).** El 23 es la edad actual y el 25 resulta de sumar solo 7 a 18.
@fast
Del pasado al futuro pasan $5+7=12$ años: $18+12=30$.

@ejercicio
id: rm-edades-e03
nivel: 2
@q
Dentro de 8 años, la edad de Marco será el triple de la que tenía hace 4 años. ¿Qué edad tiene Marco actualmente?
@opts
A) 8
B) 10
C) 12
D) 14
E) 16
@ans B
@idea
Tarjeta **Un solo sujeto**: se llama $x$ a la edad actual y se escribe el futuro $x+8$ y el pasado $x-4$.
@pista
Triple de la edad de hace 4 años: $3(x-4)$.
@trad
$$x+8=3(x-4)\ \Rightarrow\ x+8=3x-12\ \Rightarrow\ x=10$$

Comprueba: dentro de 8 años tendrá 18; hace 4 años tenía 6; $18=3(6)$. ✓.

**Respuesta: 10 (B).**
@fast
Del pasado al futuro pasan 12 años y la edad se triplica, ganando el doble de la edad pasada: $2a=12$, $a=6$. Hoy $6+4=10$.

@ejercicio
id: rm-edades-e04
nivel: 2
diag: si
@q
Hace 6 años, la edad de un padre era 7 veces la de su hijo. Si hoy la suma de las edades de ambos es 60 años, ¿cuántos años tiene el hijo?
@opts
A) 6
B) 14
C) 18
D) 12
E) 48
@ans D
@idea
Tarjeta **Varios sujetos: el cuadro de tiempos**. Con la suma de hoy se halla la suma en el pasado, que baja $2\times 6=12$.
@pista
La suma de las dos edades hace 6 años era $60-12$.
@trad
Suma hace 6 años: $60-2(6)=48$.

Entonces $7k+k=48$, así $k=6$: el hijo tenía 6 y el padre 42.

Hoy el hijo tiene $6+6=12$ años y el padre 48. Comprueba: $12+48=60$. ✓.

**Respuesta: 12 (D).** El 6 es la edad del hijo hace 6 años y el 48 es la edad del padre hoy.
@fast
$\dfrac{60-12}{8}=6$ es la edad del hijo en el pasado; hoy tiene $6+6=12$.

@ejercicio
id: rm-edades-e05
nivel: 2
@q
Carla tiene 24 años y su tío Raúl tiene 36. ¿Dentro de cuántos años la edad de Carla será los $\dfrac{3}{4}$ de la edad de Raúl?
@opts
A) 6
B) 8
C) 10
D) 15
E) 12
@ans E
@idea
Aunque hay razón entre edades, solo la **diferencia constante** (12 años) se mantiene. Se plantea la razón en el futuro con la diferencia fija.
@trad
Dentro de $x$ años: Carla $24+x$ y Raúl $36+x$. La condición es:

$$\dfrac{24+x}{36+x}=\dfrac{3}{4}\ \Rightarrow\ 96+4x=108+3x\ \Rightarrow\ x=12$$

Comprueba: Carla tendrá 36 y Raúl 48, y $\dfrac{36}{48}=\dfrac{3}{4}$. ✓.

**Respuesta: 12 años (E).**
@fast
La diferencia es $36-24=12$ y es constante. Si la razón es $3:4$, la diferencia es 1 parte: $1k=12$, entonces Carla tendrá $3k=36$ y ya tiene 24: faltan $36-24=12$ años.

@ejercicio
id: rm-edades-e06
nivel: 2
@q
En 2025 la edad de una madre es el triple de la de su hijo, y dentro de 5 años las edades de ambos sumarán 66 años. ¿En qué año nació el hijo? (Ambos ya cumplieron años en 2025.)
@opts
A) 1983
B) 2011
C) 2009
D) 2012
E) 2013
@ans B
@idea
Primero tarjeta **Varios sujetos**: suma de edades en el futuro y razón 3 a 1. Luego **Año de nacimiento**: $N=A-\text{edad}$.
@trad
Hoy la suma de las edades es $66-2(5)=56$.

Madre $=3H$ e hijo $=H$: $4H=56$, así $H=14$ y la madre tiene 42.

El hijo nació en $2025-14=2011$.

Comprueba: en 2030 tendrán 47 y 19, y suman 66. ✓.

**Respuesta: 2011 (B).** El 1983 es el año de nacimiento de la madre ($2025-42$).
@fast
Suma hoy $=66-10=56$, que son 4 partes: el hijo tiene $\dfrac{56}{4}=14$ y nació en $2025-14=2011$.

@ejercicio
id: rm-edades-e07
nivel: 3
@q
Yo tengo el doble de la edad que tú tenías cuando yo tenía la edad que tú tienes. Si la suma de nuestras edades es 63 años, ¿cuántos años tengo?
@opts
A) 27
B) 28
C) 36
D) 32
E) 42
@ans C
@idea
**Cruce de tiempos**: el delator es «cuando yo tenía la edad que tú tienes». Se arma el cuadro de pasado y presente y se usa la suma en aspa.
@pista
En el pasado yo tenía lo que tú tienes hoy.
@trad
Sean $x$ mi edad hoy y $y$ la tuya.

| | Pasado | Presente |
|---|---|---|
| Yo | $y$ | $x$ |
| Tú | $2y-x$ | $y$ |

(La celda de abajo a la izquierda sale de la aspa: $y+y=x+c$.)

La condición «tengo el doble de lo que tú tenías» es $x=2(2y-x)$, es decir $3x=4y$. Entonces $x=4k$, $y=3k$ y $7k=63$, $k=9$.

Yo tengo $4(9)=36$ y tú $27$.

**Respuesta: 36 (C).** El 27 es tu edad.
@fast
Yo : tú $=4:3$ después de aplicar la aspa. Mi edad es $\dfrac{4}{7}(63)=36$. Los 36 y 27 comprueban: hace 9 años yo tenía 27 y tú 18; $36=2(18)$.

@ejercicio
id: rm-edades-e08
nivel: 3
@q
En 2025, la edad de Pedro es igual a la suma de las cifras de su año de nacimiento. Si Pedro nació en el siglo XX, ¿cuántos años tiene?
@opts
A) 27
B) 24
C) 25
D) 26
E) 28
@ans A
@idea
Tarjeta **Año de nacimiento** con cifras: el año es $\overline{19ab}$ y la edad es $2025-\overline{19ab}$, que se iguala a $1+9+a+b$.
@pista
Escribe $\overline{19ab}=1900+10a+b$.
@trad
$$2025-(1900+10a+b)=1+9+a+b\ \Rightarrow\ 125-10a-b=10+a+b\ \Rightarrow\ 115=11a+2b$$

Prueba $a$ (cifra): con $a=9$, $11(9)=99$ y $2b=16$, entonces $b=8$. Con $a=8$ resulta $2b=27$ (no entero); con $a=7$, $2b=38$ (no es cifra).

Año $=1998$. Edad $=2025-1998=27$, y $1+9+9+8=27$. ✓.

**Respuesta: 27 (A).**
@fast
Como $a\le 9$ y $2b\le 18$, el lado $11a+2b$ no puede bajar de 115 con $a<9$: $11\cdot 8+18=106<115$. Así $a=9$ y $2b=16$. Año 1998, edad 27.
