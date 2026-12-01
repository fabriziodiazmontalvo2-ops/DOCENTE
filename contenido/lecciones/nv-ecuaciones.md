@leccion nv-ecuaciones
titulo: Despejar y resolver ecuaciones simples
resumen: Aprenderás a encontrar el valor de la incógnita con la transposición de términos, a resolver ecuaciones con paréntesis y fracciones, a despejar fórmulas y a traducir un enunciado a una ecuación. Es el puente entre la aritmética y el Álgebra.
prerrequisitos: nv-enteros, nv-fracciones

@examen
Las ecuaciones de primer grado aparecen en Álgebra y están escondidas en casi todo problema de Razonamiento Matemático. Los modelos más frecuentes son:

- **Ecuación directa** con la incógnita en ambos lados, con paréntesis o con fracciones.
- **Problema verbal** (edades, dinero, números consecutivos) que se resuelve **traduciendo a una ecuación**.
- **Despeje de una letra en una fórmula** (área, velocidad, interés).
- **Verificar**: reemplazar el valor en la ecuación para saber cuál alternativa la cumple.

Las alternativas trampa son los resultados de **no cambiar el signo al transponer** y de **no repartir el signo menos** en un paréntesis.

@teoria La ecuación y la incógnita
Una **ecuación** es una igualdad que contiene una letra, la **incógnita**, cuyo valor hay que encontrar. **Resolver** la ecuación es hallar el valor de la incógnita que hace verdadera la igualdad.

$$x + 7 = 12 \qquad\Longrightarrow\qquad x = 5$$

Se **verifica** reemplazando: $5 + 7 = 12$. Es verdad, así que $x = 5$ es la solución.

Piensa en la ecuación como una **balanza** en equilibrio: lo que haces de un lado, lo haces del otro, para que se mantenga equilibrada.

> **Ejemplo:** en $x - 4 = 10$, sumo 4 a los dos lados: $x - 4 + 4 = 10 + 4$, y queda $x = 14$.

@teoria Transposición de términos
La **transposición** es la forma rápida de aplicar la balanza: un término que pasa al otro lado de la igualdad **cambia de operación**.

| Está así | Pasa así |
|---|---|
| sumando $(+a)$ | restando $(-a)$ |
| restando $(-a)$ | sumando $(+a)$ |
| multiplicando $(\cdot\, a)$ | dividiendo $(\div a)$ |
| dividiendo $(\div a)$ | multiplicando $(\cdot\, a)$ |

Pasos para $ax + b = c$: primero pasas el término suelto $b$, luego divides entre el coeficiente $a$.

> **Ejemplo:** $3x - 7 = 20$. El $-7$ pasa sumando: $3x = 20 + 7 = 27$. El 3 pasa dividiendo: $x = \dfrac{27}{3} = 9$.

Cuando la incógnita está en ambos lados, **junta las $x$ a un lado y los números al otro**.

> **Ejemplo:** $5x + 4 = 2x + 19$. Pasa $2x$ restando y $4$ restando: $5x - 2x = 19 - 4$, es decir $3x = 15$, y $x = 5$.

@teoria Ecuaciones con paréntesis
Antes de transponer hay que **eliminar los paréntesis** repartiendo lo que está afuera a cada término de adentro (propiedad distributiva).

$$a(b + c) = ab + ac \qquad\qquad -(b - c) = -b + c$$

> **Ejemplo:** $2(x - 3) = 14$. Reparte: $2x - 6 = 14$. Pasa el $-6$ sumando: $2x = 20$, y $x = 10$.

> **Ojo:** si delante del paréntesis hay un signo menos, **todos** los signos de adentro cambian. $5 - (x - 2) = 5 - x + 2$.

> **Ejemplo:** $3(2x - 1) = 4(x + 3) - 5$. Reparte: $6x - 3 = 4x + 12 - 5 = 4x + 7$. Entonces $6x - 4x = 7 + 3$, $2x = 10$, $x = 5$.

@teoria Ecuaciones con fracciones
Para quitar los denominadores, multiplica **todos** los términos de la ecuación por el **MCM** de los denominadores. Así queda una ecuación sin fracciones.

> **Ejemplo:** $\dfrac{x}{3} + \dfrac{x}{4} = 14$. El MCM de 3 y 4 es 12. Multiplicas todo por 12: $4x + 3x = 168$. Entonces $7x = 168$ y $x = 24$.

Si la fracción tiene varios términos arriba, el numerador actúa como si tuviera paréntesis.

> **Ejemplo:** $\dfrac{2x + 1}{3} = 5$. Multiplica por 3: $2x + 1 = 15$. Entonces $2x = 14$ y $x = 7$.

> **Ojo:** al multiplicar por el MCM, **no olvides multiplicar también el término sin fracción** (el número solo o el lado derecho).

@teoria Despeje de fórmulas
Despejar es dejar una letra sola, tratando a las demás como si fueran números. Se aplican los mismos pasos de transposición.

> **Ejemplo:** en $A = \dfrac{b \cdot h}{2}$ (área de un triángulo), despejamos $h$. El 2 pasa multiplicando: $2A = b \cdot h$. La $b$ pasa dividiendo: $h = \dfrac{2A}{b}$.

> **Ejemplo:** en $v = \dfrac{d}{t}$ despejamos $d$: $d = v \cdot t$. Y para despejar $t$: $v \cdot t = d$, así que $t = \dfrac{d}{v}$.

> **Truco:** para despejar, **deshaz las operaciones en orden inverso** al que se aplicaron a la letra.

@teoria Del lenguaje verbal al algebraico
Traducir bien es la mitad del problema. Estas frases se repiten en el examen:

| Se dice | Se escribe |
|---|---|
| un número | $x$ |
| el doble de un número | $2x$ |
| el triple de un número | $3x$ |
| un número aumentado en 5 | $x + 5$ |
| un número disminuido en 5 | $x - 5$ |
| la mitad de un número | $\dfrac{x}{2}$ |
| 5 menos que un número | $x - 5$ |
| tres números consecutivos | $x,\ x+1,\ x+2$ |
| $A$ tiene 4 años más que $B$ | $A = B + 4$ |
| «es», «resulta», «da», «tiene» | $=$ |

> **Ejemplo:** «el triple de un número, aumentado en 5, es 29» se escribe $3x + 5 = 29$. Entonces $3x = 24$ y $x = 8$.

> **Ojo:** «5 menos que $x$» es $x - 5$, no $5 - x$. El orden se invierte.

@formulas
- Transposición: lo que suma pasa restando, lo que multiplica pasa dividiendo (y al revés).
- $a(b + c) = ab + ac$ $\quad$ y $\quad -(b - c) = -b + c$.
- Con fracciones: multiplicar **todos** los términos por el MCM.
- Despejar: deshacer las operaciones en orden inverso.
- Verificación: reemplazar el valor hallado en la ecuación original.
- Consecutivos: $x,\ x+1,\ x+2$. El doble: $2x$. La mitad: $\dfrac{x}{2}$.

@errores
- Pasar un término al otro lado **sin cambiarle el signo**.
- No repartir el signo menos de un paréntesis: $-(x - 2) = -x - 2$ es falso (lo correcto es $-x + 2$).
- Multiplicar por el MCM solo a las fracciones y olvidar los demás términos.
- Traducir «5 menos que $x$» como $5 - x$.
- Dar el valor de la incógnita sin verificar, y responder otra cosa (por ejemplo la edad del hijo cuando piden la del padre).

@ejemplo Ecuación con la incógnita en ambos lados
@q
Resuelve: $4x - 9 = 2x + 11$.
@idea
Se aplica **Transposición de términos**: la incógnita está en los dos lados, así que se juntan las $x$ a un lado y los números al otro.
@trad
Pasa $2x$ restando al lado izquierdo y $-9$ sumando al lado derecho:

$$4x - 2x = 11 + 9 \qquad\Rightarrow\qquad 2x = 20$$

El 2 pasa dividiendo: $x = 10$.

Verifica: $4(10) - 9 = 31$ y $2(10) + 11 = 31$. Coinciden.

**Respuesta: $x = 10$.**

@ejemplo Ecuación con fracciones
@q
Resuelve: $\dfrac{x}{3} + \dfrac{x}{4} = 14$.
@idea
Se aplica **Ecuaciones con fracciones**. Hay denominadores distintos, así que se multiplica todo por su MCM para eliminarlos.
@trad
El MCM de 3 y 4 es 12. Multiplica cada término por 12:

$$12 \cdot \frac{x}{3} + 12 \cdot \frac{x}{4} = 12 \cdot 14 \qquad\Rightarrow\qquad 4x + 3x = 168$$

Entonces $7x = 168$ y $x = 24$.

Verifica: $\dfrac{24}{3} + \dfrac{24}{4} = 8 + 6 = 14$.

**Respuesta: $x = 24$.**

@ejemplo Problema verbal con consecutivos
@q
Tres números consecutivos suman 48. ¿Cuál es el mayor de ellos?
@idea
Se aplica **Del lenguaje verbal al algebraico**. La palabra clave es «consecutivos»: se representan como $x$, $x+1$ y $x+2$, y «suman 48» se traduce a una ecuación.
@trad
Sean los números $x$, $x + 1$ y $x + 2$. Su suma es 48:

$$x + (x + 1) + (x + 2) = 48 \qquad\Rightarrow\qquad 3x + 3 = 48$$

Entonces $3x = 45$ y $x = 15$. Los números son 15, 16 y 17.

Piden el mayor: 17. Verifica: $15 + 16 + 17 = 48$.

**Respuesta: 17.**
@fast
El número del centro es el promedio: $48 \div 3 = 16$. Los consecutivos son 15, 16 y 17, y el mayor es 17.

@ejercicio
id: nv-ecuaciones-e01
nivel: 1
@q
Resuelve: $3x - 7 = 20$.
@opts
A) $\dfrac{13}{3}$
B) $9$
C) $7$
D) $27$
E) $-9$
@ans B
@idea
Transposición de términos: primero se pasa el término suelto y después se divide entre el coeficiente de $x$.
@trad
Pasa el $-7$ sumando: $3x = 20 + 7 = 27$.

Pasa el 3 dividiendo: $x = \dfrac{27}{3} = 9$.

Verifica: $3(9) - 7 = 20$.

**Respuesta: 9 (B).** La alternativa A resulta de restar 7 en vez de sumarlo; D, de olvidar dividir entre 3.

@ejercicio
id: nv-ecuaciones-e02
nivel: 1
diag: si
@q
Resuelve: $5x + 4 = 2x + 19$.
@opts
A) $\dfrac{23}{7}$
B) $-5$
C) $\dfrac{15}{7}$
D) $5$
E) $8$
@ans D
@idea
Transposición con incógnita en ambos lados: las $x$ se juntan en un lado y los números en el otro.
@trad
Pasa $2x$ restando y $4$ restando: $5x - 2x = 19 - 4$.

$3x = 15$, entonces $x = 5$.

Verifica: $5(5) + 4 = 29$ y $2(5) + 19 = 29$.

**Respuesta: 5 (D).**

@ejercicio
id: nv-ecuaciones-e03
nivel: 1
@q
El triple de un número, aumentado en 5, es igual a 29. ¿Cuál es el número?
@opts
A) $8$
B) $\dfrac{34}{3}$
C) $11$
D) $6$
E) $24$
@ans A
@idea
Traducción verbal: «triple» es $3x$, «aumentado en 5» es $+ 5$ y «es igual a» es el signo $=$.
@trad
Ecuación: $3x + 5 = 29$.

Pasa el 5 restando: $3x = 24$.

Divide entre 3: $x = 8$.

**Respuesta: 8 (A).** La alternativa B resulta de sumar el 5 en lugar de restarlo.

@ejercicio
id: nv-ecuaciones-e04
nivel: 1
@q
Resuelve: $2(x - 3) = 14$.
@opts
A) $17$
B) $8{,}5$
C) $10$
D) $7$
E) $11$
@ans C
@idea
Ecuación con paréntesis: se reparte el 2 a cada término de adentro (o se divide primero entre 2).
@trad
Reparte: $2x - 6 = 14$.

Pasa el $-6$ sumando: $2x = 20$. Entonces $x = 10$.

Verifica: $2(10 - 3) = 2 \cdot 7 = 14$.

**Respuesta: 10 (C).** La alternativa B resulta de repartir el 2 solo al $x$ ($2x - 3 = 14$).
@fast
Divide primero entre 2: $x - 3 = 7$. Entonces $x = 10$.

@ejercicio
id: nv-ecuaciones-e05
nivel: 1
@q
La fórmula del área de un triángulo es $A = \dfrac{b \cdot h}{2}$. ¿Cuál es la expresión correcta para la base $b$?
@opts
A) $b = \dfrac{A}{2h}$
B) $b = 2Ah$
C) $b = \dfrac{Ah}{2}$
D) $b = \dfrac{2h}{A}$
E) $b = \dfrac{2A}{h}$
@ans E
@idea
Despeje de fórmulas: se deshacen las operaciones aplicadas a $b$. Primero el $\div 2$ (pasa multiplicando) y luego el $\cdot\, h$ (pasa dividiendo).
@trad
El 2 que divide pasa multiplicando: $2A = b \cdot h$.

La $h$ que multiplica pasa dividiendo: $b = \dfrac{2A}{h}$.

Comprueba con números: si $b = 6$ y $h = 4$, entonces $A = 12$. Y $\dfrac{2 \cdot 12}{4} = 6$.

**Respuesta: $b = \dfrac{2A}{h}$ (E).**

@ejercicio
id: nv-ecuaciones-e06
nivel: 2
@q
Resuelve: $\dfrac{x + 1}{2} - \dfrac{x - 1}{3} = 2$.
@opts
A) $11$
B) $5$
C) $13$
D) $1$
E) $7$
@ans E
@idea
Ecuación con fracciones cuyos numeradores tienen dos términos. Se multiplica todo por el MCM (6) y se reparte con cuidado el signo menos.
@trad
Multiplica cada término por 6:

$$3(x + 1) - 2(x - 1) = 12$$

Reparte (el signo menos cambia los dos términos del segundo paréntesis): $3x + 3 - 2x + 2 = 12$.

Reduce: $x + 5 = 12$, entonces $x = 7$.

Verifica: $\dfrac{8}{2} - \dfrac{6}{3} = 4 - 2 = 2$.

**Respuesta: 7 (E).** La alternativa A resulta de escribir $-2x - 2$, es decir, de no cambiar el signo del $-1$.

@ejercicio
id: nv-ecuaciones-e07
nivel: 2
diag: si
@q
Resuelve: $3(2x - 1) = 4(x + 3) - 5$.
@opts
A) $5$
B) $4$
C) $10$
D) $\dfrac{9}{2}$
E) $-5$
@ans A
@idea
Ecuación con paréntesis en ambos lados: se reparte, se reduce y se pasan las $x$ a un solo lado.
@trad
Reparte: $6x - 3 = 4x + 12 - 5$. El lado derecho queda $4x + 7$.

Pasa $4x$ restando y $-3$ sumando: $6x - 4x = 7 + 3$.

$2x = 10$, entonces $x = 5$.

Verifica: $3(9) = 27$ y $4(8) - 5 = 27$.

**Respuesta: 5 (A).** Quien suma el 5 en lugar de restarlo ($4x + 17$) llega a $x = 10$ (C).

@ejercicio
id: nv-ecuaciones-e08
nivel: 2
@q
Don Mario, de Huancayo, tiene el triple de la edad de su hijo. Dentro de 10 años, tendrá el doble de la edad que tenga su hijo en ese momento. ¿Cuál es la edad actual de don Mario?
@opts
A) $10$
B) $40$
C) $45$
D) $30$
E) $36$
@ans D
@idea
Problema de edades: se traduce a una ecuación con la edad del hijo como incógnita. Cuidado: la pregunta es por la edad del **padre**.
@trad
Sea $x$ la edad actual del hijo. La del padre es $3x$.

Dentro de 10 años: el hijo tendrá $x + 10$ y el padre $3x + 10$. El padre tendrá el doble:

$$3x + 10 = 2(x + 10)$$

Reparte: $3x + 10 = 2x + 20$. Entonces $x = 10$.

El hijo tiene 10 y don Mario tiene $3 \cdot 10 = 30$ años.

Verifica: dentro de 10 años, 40 y 20; y $40 = 2 \cdot 20$.

**Respuesta: 30 años (D).** La alternativa A es la edad del hijo, y B es la edad del padre dentro de 10 años.
