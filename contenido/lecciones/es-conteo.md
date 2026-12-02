@leccion es-conteo
titulo: Técnicas de conteo: permutaciones y combinaciones
resumen: Aprenderás a contar sin listar: principios de adición y multiplicación, factorial, permutaciones (lineales, circulares y con repetición), variaciones y combinaciones, y sobre todo a decidir si el orden importa.
prerrequisitos: nv-enteros, ar-conjuntos

@examen
En la UNCP hay una o dos preguntas de conteo en casi todos los exámenes. Se repiten:

- **Combinaciones.** «Formar un equipo de tres jugadores entre ocho» o «combinaciones de seis elementos tomados de tres en tres» (2022-I, 2019-I).
- **Equipos con condiciones.** Equipos de 6 con docentes y estudiantes, con «al menos 3 estudiantes».
- **Ordenar con grupos juntos.** Libros de dos materias que deben quedar juntos por especialidad (2018-II).
- **Ubicar personas** en computadoras, asientos o filas: se cuenta el orden (2018-I).

La primera decisión siempre es la misma: **¿el orden importa o no?** De ahí sale la fórmula.

@teoria Principios de adición y de multiplicación
**Multiplicación.** Si una tarea se hace en pasos **seguidos** (uno **y** luego otro), y el primer paso tiene $a$ formas y el segundo $b$ formas, la tarea completa tiene $a \cdot b$ formas.

> **Ejemplo:** 3 camisas y 4 pantalones dan $3 \cdot 4 = 12$ conjuntos distintos.

**Adición.** Si una tarea se hace de una forma **o** de otra, **sin que ambas ocurran a la vez**, se **suman** las formas: $a + b$.

> **Ejemplo:** para ir de Huancayo a Lima hay 3 rutas de bus o 2 de tren: $3 + 2 = 5$ formas de viajar.

> **Truco:** «**y**» se multiplica, «**o**» se suma.

Los dos se combinan: si de Lima a Trujillo hay 4 opciones, de Huancayo a Trujillo pasando por Lima hay $(3 + 2)\cdot 4 = 20$ formas.

@teoria Factorial
El **factorial** de un número natural $n$ es el producto de todos los naturales desde 1 hasta $n$:

$$n! = n(n - 1)(n - 2)\cdots 3 \cdot 2 \cdot 1 \qquad 0! = 1$$

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $n!$ | 1 | 1 | 2 | 6 | 24 | 120 | 720 | 5 040 |

> **Ejemplo:** $\dfrac{7!}{5!} = \dfrac{7 \cdot 6 \cdot 5!}{5!} = 42$.

> **Truco:** al simplificar, desarrolla el factorial mayor **solo hasta** el factorial menor y cancela.

El factorial cuenta de cuántas formas se ordenan $n$ objetos distintos en fila: hay $n$ formas de elegir el primero, $n - 1$ el segundo, etc.

@teoria Permutaciones: lineales, circulares y con repetición
Una **permutación** es una forma de **ordenar** objetos. Importa el orden.

| Tipo | Fórmula | Cuándo |
|---|---|---|
| Lineal de $n$ objetos | $n!$ | todos distintos, en fila |
| De $n$ tomados de $r$ en $r$ | $P(n, r) = \dfrac{n!}{(n - r)!}$ | se eligen $r$ y se ordenan |
| Circular | $(n - 1)!$ | en mesa redonda (solo cuenta la posición **relativa**) |
| Con repetición | $\dfrac{n!}{a!\,b!\,c!\cdots}$ | hay objetos iguales: $a$ de una clase, $b$ de otra... |

> **Ejemplo (lineal):** 4 personas en una fila: $4! = 24$ formas.

> **Ejemplo (de $n$ en $r$):** presidente y secretario entre 6 candidatos: $P(6, 2) = 6 \cdot 5 = 30$.

> **Ejemplo (circular):** 5 personas en una mesa redonda: $(5-1)! = 24$ formas.

> **Ejemplo (con repetición):** las letras de «JUNIN» ($N$ se repite 2 veces): $\dfrac{5!}{2!} = 60$ ordenaciones distintas.

**Objetos que deben ir juntos:** se tratan como **un solo bloque**; después se multiplica por las formas de ordenar **dentro** del bloque.

> **Ejemplo:** 5 personas en fila con dos de ellas siempre juntas: bloque + 3 personas = 4 elementos: $4!$; dentro del bloque, $2!$. Total $4! \cdot 2! = 48$.

@teoria Variaciones y combinaciones
Las **variaciones** de $n$ elementos tomados de $r$ en $r$ son las ordenaciones de $r$ elementos elegidos entre $n$: son iguales a $P(n, r)$.

Una **combinación** es una forma de **elegir** $r$ elementos de $n$ **sin importar el orden**:

$$C(n, r) = \binom{n}{r} = \frac{n!}{r!\,(n - r)!}$$

> **Ejemplo:** elegir 2 delegados entre 6 candidatos: $C(6, 2) = \dfrac{6 \cdot 5}{2} = 15$. (Si hubiera presidente y secretario, serían 30.)

Propiedades:

- $C(n, 0) = C(n, n) = 1$ y $C(n, 1) = n$.
- $C(n, r) = C(n, n - r)$ (elegir los que entran es lo mismo que elegir los que quedan fuera).
- $P(n, r) = C(n, r)\cdot r!$

> **Truco:** $C(n, r)$ se calcula como una fracción con $r$ factores abajo y los $r$ primeros factores de $n!$ arriba: $C(8, 3) = \dfrac{8\cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = 56$.

@teoria ¿Importa el orden? Cómo decidir
Pregúntate: **si cambio el orden de los elegidos, ¿obtengo algo distinto?**

| Si el resultado… | Es… | Se usa |
|---|---|---|
| cambia con el orden (cargos, podio, números, claves, filas) | ordenación | $P(n, r)$ o $n!$ |
| no cambia con el orden (equipo, comité, grupo, mano de cartas) | elección | $C(n, r)$ |

> **Ejemplo:** premiar a 1.º, 2.º y 3.º lugar entre 8 atletas: importa el orden, $P(8, 3) = 336$. Elegir 3 atletas para un equipo: no importa, $C(8, 3) = 56$.

**Condiciones del tipo «al menos»:** se separa por casos y se **suman**, en cada caso se **multiplican** las elecciones de cada grupo.

> **Ejemplo:** de 4 docentes y 5 estudiantes se forma un comité de 4 con **al menos 3 estudiantes**. Caso 3 estudiantes y 1 docente: $C(5, 3)\cdot C(4, 1) = 10 \cdot 4 = 40$. Caso 4 estudiantes: $C(5, 4) = 5$. Total $40 + 5 = 45$.

> **Ojo:** «al menos 3» incluye 3 **o más**; no olvides el caso de más.

@formulas
- Multiplicación: pasos seguidos $a \cdot b$. Adición: alternativas excluyentes $a + b$.
- $n! = n(n-1)\cdots 1$; $0! = 1$.
- Permutación lineal $n!$; de $n$ en $r$: $\dfrac{n!}{(n - r)!}$; circular $(n - 1)!$; con repetición $\dfrac{n!}{a!\,b!\cdots}$.
- Combinación: $C(n, r) = \dfrac{n!}{r!(n - r)!}$; $C(n, r) = C(n, n - r)$.
- $P(n, r) = C(n, r)\cdot r!$.
- Elementos juntos: bloque, y se multiplica por las ordenaciones internas.

@errores
- Usar combinaciones cuando el orden importa (o al revés).
- En la mesa circular, usar $n!$ en vez de $(n-1)!$.
- Olvidar las ordenaciones internas de un bloque de elementos juntos.
- Con letras repetidas, no dividir entre el factorial de las repeticiones.
- En «al menos», contar solo el caso mínimo.
- Sumar en vez de multiplicar (o al revés): «y» multiplica y «o» suma.
- Calcular $n!$ completo cuando bastaba simplificar.

@ejemplo De la teoría al ejercicio: orden o no orden
@q
Un club de Huancayo tiene 6 socios candidatos. ¿De cuántas formas se puede elegir un presidente y un secretario? ¿Y de cuántas formas se puede elegir una comisión de 2 delegados?
@idea
Se aplica la tarjeta **¿Importa el orden? Cómo decidir**. Presidente y secretario son cargos distintos (el orden importa); los delegados son iguales entre sí (no importa).
@trad
**Presidente y secretario.** Primero 6 opciones para presidente y luego 5 para secretario: $6 \cdot 5 = 30$.

**Dos delegados.** Cada pareja se contó dos veces en el caso anterior (A–B y B–A son la misma comisión): $\dfrac{30}{2} = 15$, que es $C(6, 2)$.

**Respuesta: 30 formas y 15 formas.**
@fast
Cargos distintos: $P(6, 2) = 30$. Grupo sin orden: $C(6, 2) = \dfrac{6 \cdot 5}{2} = 15$.

@ejemplo De la teoría al ejercicio: letras repetidas
@q
¿Cuántas palabras distintas (con o sin sentido) se pueden formar reordenando todas las letras de MATEMATICA?
@idea
Se ordenan todas las letras, algunas repetidas: es **permutación con repetición** (tarjeta **Permutaciones**).
@trad
MATEMATICA tiene 10 letras: M aparece 2 veces, A 3 veces, T 2 veces; E, I y C una vez.

$$\frac{10!}{2!\cdot 3!\cdot 2!} = \frac{3\,628\,800}{2 \cdot 6 \cdot 2} = \frac{3\,628\,800}{24} = 151\,200$$

**Respuesta: 151 200 palabras.**
@fast
Cancela: $\dfrac{10!}{2!\,3!\,2!}$: $10! = 3\,628\,800$ y $2!\cdot 3!\cdot 2! = 24$, entonces $3\,628\,800 \div 24 = 151\,200$.

@ejemplo De la teoría al ejercicio: elementos juntos
@q
En un estante de la biblioteca de la UNCP se colocan 3 libros de Álgebra y 4 de Geometría, todos distintos. ¿De cuántas formas se pueden ordenar si los libros de cada materia deben quedar juntos?
@idea
Cada materia forma un **bloque**: se ordenan los bloques y luego los libros dentro de cada bloque (tarjeta **Permutaciones**).
@trad
Hay 2 bloques: se ordenan de $2! = 2$ formas.

Dentro del bloque de Álgebra: $3! = 6$. Dentro del de Geometría: $4! = 24$.

$$2 \cdot 6 \cdot 24 = 288$$

**Respuesta: 288 formas.**
@fast
Cuenta «bloques $\times$ internas»: $2!\cdot 3!\cdot 4! = 288$.

@ejercicio
id: es-conteo-e01
nivel: 1
diag: si
@q
Una tienda de Huancayo vende 3 modelos de camisa, 4 de pantalón y 2 de zapatos. ¿Cuántos conjuntos distintos (camisa, pantalón y zapatos) se pueden armar?
@opts
A) 9
B) 12
C) 24
D) 18
E) 32
@ans C
@idea
Se eligen tres prendas **una tras otra**: se usa el principio de multiplicación (tarjeta **Principios de adición y de multiplicación**).
@trad
$3 \cdot 4 \cdot 2 = 24$.

**Respuesta: 24 (C).** La alternativa 9 es $3 + 4 + 2$, que sumaría como si fueran alternativas excluyentes.

@ejercicio
id: es-conteo-e02
nivel: 1
@q
En un equipo de fútbol de 8 jugadores se debe elegir una comisión de 3 para hablar con el árbitro. ¿Cuántas comisiones distintas se pueden formar?
@opts
A) 24
B) 56
C) 336
D) 28
E) 112
@ans B
@idea
Una comisión es un grupo sin orden: se usa $C(n, r)$ (tarjeta **Variaciones y combinaciones**).
@trad
$$C(8, 3) = \frac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = \frac{336}{6} = 56$$

**Respuesta: 56 (B).** La alternativa 336 es $P(8, 3)$, que cuenta el orden.

@ejercicio
id: es-conteo-e03
nivel: 2
diag: si
@q
Cinco amigos se sientan en una fila de cinco asientos. Si dos de ellos, Ana y Beto, siempre deben estar juntos, ¿de cuántas formas se pueden sentar?
@opts
A) 48
B) 120
C) 24
D) 96
E) 60
@ans A
@idea
Dos personas que van juntas se tratan como un **bloque**; luego se multiplica por las formas internas del bloque (tarjeta **Permutaciones**).
@trad
Bloque (Ana y Beto) más 3 amigos: 4 elementos, que se ordenan de $4! = 24$ formas.

Dentro del bloque: Ana–Beto o Beto–Ana, $2! = 2$ formas.

$24 \cdot 2 = 48$.

**Respuesta: 48 (A).** La alternativa 120 es $5!$ sin la restricción y 24 olvida el orden dentro del bloque.

@ejercicio
id: es-conteo-e04
nivel: 2
@q
¿Cuántas ordenaciones distintas se pueden formar con todas las letras de la palabra CHILCA?
@opts
A) 720
B) 180
C) 120
D) 360
E) 240
@ans D
@idea
Hay una letra repetida (C aparece 2 veces): permutación con repetición, $\dfrac{n!}{a!}$ (tarjeta **Permutaciones**).
@trad
CHILCA tiene 6 letras y la C se repite 2 veces.

$$\frac{6!}{2!} = \frac{720}{2} = 360$$

**Respuesta: 360 (D).** La alternativa 720 olvida dividir entre $2!$.

@ejercicio
id: es-conteo-e05
nivel: 2
@q
Seis amigos se sientan alrededor de una mesa redonda. ¿De cuántas maneras distintas pueden ubicarse, si solo importa quién queda al lado de quién?
@opts
A) 720
B) 24
C) 120
D) 60
E) 360
@ans C
@idea
Alrededor de una mesa redonda solo cuenta la posición relativa: permutación circular $(n - 1)!$ (tarjeta **Permutaciones**).
@trad
$(6 - 1)! = 5! = 120$.

**Respuesta: 120 (C).** La alternativa 720 es $6!$, que contaría como distintas las rotaciones de una misma disposición.

@ejercicio
id: es-conteo-e06
nivel: 2
@q
De un grupo de 4 docentes y 5 estudiantes se forma un comité de 4 personas. ¿Cuántos comités se pueden formar si debe haber al menos 3 estudiantes?
@opts
A) 40
B) 50
C) 126
D) 60
E) 45
@ans E
@idea
La frase «al menos 3 estudiantes» se resuelve por casos que se **suman** (tarjeta **¿Importa el orden? Cómo decidir**). En cada caso se multiplican las elecciones de cada grupo.
@trad
Caso 3 estudiantes y 1 docente: $C(5, 3)\cdot C(4, 1) = 10 \cdot 4 = 40$.

Caso 4 estudiantes y 0 docentes: $C(5, 4) \cdot C(4, 0) = 5 \cdot 1 = 5$.

Total: $40 + 5 = 45$.

**Respuesta: 45 (E).** La alternativa 40 olvida el caso de 4 estudiantes y 126 es $C(9, 4)$, sin condición.

@ejercicio
id: es-conteo-e07
nivel: 3
@q
Con las cifras 1, 2, 3, 4, 5 y 6, sin repetir ninguna, ¿cuántos números pares de tres cifras se pueden formar?
@opts
A) 120
B) 60
C) 90
D) 72
E) 40
@ans B
@idea
El orden importa y hay una condición sobre la **última cifra** (par). Se llena primero la posición con la restricción y luego las demás (principio de multiplicación y $P(n, r)$).
@trad
Última cifra: debe ser par, hay 3 opciones (2, 4 o 6).

Las dos primeras cifras se eligen entre las 5 restantes y se ordenan: $5 \cdot 4 = 20$.

$3 \cdot 20 = 60$.

**Respuesta: 60 (B).** La alternativa 120 es $P(6, 3)$, todos los números de tres cifras, pares o impares.
@fast
Empieza por lo más restringido (la última cifra): $3 \cdot 5 \cdot 4 = 60$.

@ejercicio
id: es-conteo-e08
nivel: 3
@q
En un estante se colocan 2 libros de Álgebra, 3 de Geometría y 4 de Trigonometría, todos distintos. ¿De cuántas formas se pueden ordenar si los de cada materia deben estar juntos?
@opts
A) 362 880
B) 288
C) 1 728
D) 144
E) 864
@ans C
@idea
Cada materia forma un bloque: se ordenan los 3 bloques y luego los libros dentro de cada uno (tarjeta **Permutaciones**).
@trad
Ordenar los 3 bloques: $3! = 6$.

Dentro de cada bloque: $2! = 2$ (Álgebra), $3! = 6$ (Geometría) y $4! = 24$ (Trigonometría).

$6 \cdot 2 \cdot 6 \cdot 24 = 1\,728$.

**Respuesta: 1 728 (C).** La alternativa 362 880 es $9!$, sin restricción.
