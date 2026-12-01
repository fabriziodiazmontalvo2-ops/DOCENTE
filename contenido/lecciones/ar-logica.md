@leccion ar-logica
titulo: Lógica proposicional
resumen: Aprenderás a reconocer proposiciones, usar los conectivos con sus tablas de verdad y simplificar esquemas con las leyes lógicas. Es un tema fijo en la parte de razonamiento de la UNCP.
prerrequisitos: nv-enteros

@examen
La lógica aparece casi siempre como una o dos preguntas. Los modelos que se repiten son:

- **Valor de verdad con datos dados.** «Si $(p \wedge \sim q) \to r$ es falsa, halla el valor de verdad de otras proposiciones». Se resuelve empezando por el conectivo **principal**.
- **Simplificar un esquema molecular** con leyes de De Morgan, condicional y absorción. La respuesta suele ser una proposición muy corta como $p$, $q$ o $p \wedge q$.
- **Circuitos lógicos** que se reducen a una proposición equivalente.
- **Traducir un enunciado** («es condición necesaria y suficiente…») a una función lógica.
- **Cuantificadores:** negar «todos» o «algunos», o decidir si una proposición con $\forall$ o $\exists$ es verdadera.

@teoria Proposición y conectivos
Una **proposición** es un enunciado que puede decirse que es **verdadero (V) o falso (F)**, pero no ambas cosas a la vez. Se nombran con letras: $p$, $q$, $r$.

| Enunciado | ¿Proposición? |
|---|---|
| $7 + 5 = 13$ | Sí (es falsa) |
| Junín es un departamento del Perú | Sí (es verdadera) |
| $x + 2 = 5$ | No (depende de $x$) |
| ¿Qué hora es? | No (pregunta) |
| ¡Viva Huancayo! | No (exclamación) |

Los **conectivos** unen proposiciones simples y forman proposiciones **compuestas**:

| Conectivo | Símbolo | Se lee | Ejemplo |
|---|---|---|---|
| Negación | $\sim p$ | no $p$ | no llueve |
| Conjunción | $p \wedge q$ | $p$ y $q$ | estudio y trabajo |
| Disyunción | $p \vee q$ | $p$ o $q$ | estudio o trabajo |
| Condicional | $p \to q$ | si $p$, entonces $q$ | si estudio, apruebo |
| Bicondicional | $p \leftrightarrow q$ | $p$ si y solo si $q$ | apruebo si y solo si estudio |

> **Ejemplo:** «Hoy es lunes y llueve» es $p \wedge q$. «Si es lunes, voy a la academia» es $p \to q$.

@teoria Tablas de verdad
Para saber cuándo es verdadera una proposición compuesta se usa su tabla:

| $p$ | $q$ | $\sim p$ | $p \wedge q$ | $p \vee q$ | $p \to q$ | $p \leftrightarrow q$ |
|---|---|---|---|---|---|---|
| V | V | F | V | V | V | V |
| V | F | F | F | V | F | F |
| F | V | V | F | V | V | F |
| F | F | V | F | F | V | V |

Cómo recordarlas en una línea:

- $p \wedge q$ es V **solo** si ambas son V.
- $p \vee q$ es F **solo** si ambas son F.
- $p \to q$ es F **solo** cuando $p$ es V y $q$ es F («promesa rota»).
- $p \leftrightarrow q$ es V cuando ambas tienen el **mismo** valor.

> **Ejemplo:** con $p$ = V, $q$ = F: $p \to q$ es F; $\sim q \wedge p$ es V; $p \leftrightarrow q$ es F.

Si hay $n$ proposiciones simples, la tabla completa tiene $2^n$ filas.

> **Truco:** cuando te dan un dato, el conectivo más fácil de «deshacer» es el **condicional falso**: obliga a $p$ = V y $q$ = F. La conjunción verdadera obliga a que ambas sean V. La disyunción falsa obliga a que ambas sean F.

@teoria Tautología, contradicción y contingencia
Según la columna final de la tabla, una proposición compuesta es:

- **Tautología:** todos los valores son V. Ejemplo: $p \vee \sim p$.
- **Contradicción:** todos los valores son F. Ejemplo: $p \wedge \sim p$.
- **Contingencia:** hay V y hay F.

> **Ejemplo:** $p \to (p \vee q)$ es tautología. Si $p$ es F, el condicional es V; si $p$ es V, $p \vee q$ es V y el condicional es V.

Dos proposiciones son **equivalentes** ($\equiv$) si tienen la misma columna final. Son la clave para simplificar.

@teoria Leyes lógicas y equivalencias
Estas leyes se usan para simplificar sin hacer tablas:

| Ley | Forma |
|---|---|
| De Morgan | $\sim(p \wedge q) \equiv \sim p \vee \sim q$ y $\sim(p \vee q) \equiv \sim p \wedge \sim q$ |
| Doble negación | $\sim(\sim p) \equiv p$ |
| Condicional | $p \to q \equiv \sim p \vee q$ |
| Negación del condicional | $\sim(p \to q) \equiv p \wedge \sim q$ |
| Bicondicional | $p \leftrightarrow q \equiv (p \to q) \wedge (q \to p)$ |
| Contrapositiva | $p \to q \equiv \sim q \to \sim p$ |
| Absorción | $p \wedge (p \vee q) \equiv p$ y $p \vee (p \wedge q) \equiv p$ |
| Distributiva | $p \wedge (q \vee r) \equiv (p \wedge q) \vee (p \wedge r)$ |
| Identidad | $p \wedge V \equiv p$, $\ p \vee F \equiv p$, $\ p \wedge F \equiv F$, $\ p \vee V \equiv V$ |
| Complemento | $p \wedge \sim p \equiv F$, $\ p \vee \sim p \equiv V$ |

> **Ejemplo:** $\sim(p \to q) \vee q \equiv (p \wedge \sim q) \vee q \equiv (p \vee q) \wedge (\sim q \vee q) \equiv p \vee q$.

@teoria Cómo simplificar un esquema
Receta de cuatro pasos, siempre en este orden:

1. **Elimina** $\to$ y $\leftrightarrow$ con la ley del condicional.
2. **Baja las negaciones** con De Morgan hasta que afecten solo a letras.
3. **Factoriza o distribuye** para formar $p \vee \sim p$ o $p \wedge \sim p$.
4. **Cierra** con identidad, complemento o absorción.

> **Ejemplo:** simplifica $(p \wedge q) \vee (p \wedge \sim q)$. Saca $p$ como factor común: $p \wedge (q \vee \sim q)$. Como $q \vee \sim q \equiv V$, queda $p \wedge V \equiv p$.

> **Ojo:** en un circuito, dos interruptores en **serie** son $\wedge$ y dos en **paralelo** son $\vee$. Se traduce a fórmula y se simplifica igual.

@teoria Cuantificadores
Un **cuantificador** indica sobre cuántos elementos habla una afirmación.

- **Universal** $\forall x$: «para todo $x$».
- **Existencial** $\exists x$: «existe al menos un $x$».

La negación **cambia el cuantificador y niega el predicado**:

$$\sim(\forall x:\ p(x)) \equiv \exists x:\ \sim p(x) \qquad\qquad \sim(\exists x:\ p(x)) \equiv \forall x:\ \sim p(x)$$

> **Ejemplo:** la negación de «todos los postulantes de Junín aprobaron» es «**algún** postulante de Junín **no** aprobó». No es «ningún postulante aprobó».

Para decidir si una proposición cuantificada es verdadera:
- $\forall$ es V solo si se cumple para **todos**; basta **un contraejemplo** para que sea F.
- $\exists$ es V si encuentras **un** ejemplo.

> **Ejemplo:** $\forall x \in \mathbb{Z}:\ x^2 > x$ es F, porque con $x = 0$ resulta $0 > 0$, que es falso.

@formulas
- $p \to q \equiv \sim p \vee q \equiv \sim q \to \sim p$.
- $\sim(p \to q) \equiv p \wedge \sim q$.
- De Morgan: $\sim(p \wedge q) \equiv \sim p \vee \sim q$; $\sim(p \vee q) \equiv \sim p \wedge \sim q$.
- $p \leftrightarrow q \equiv (p \to q) \wedge (q \to p)$.
- Absorción: $p \wedge (p \vee q) \equiv p$; $p \vee (p \wedge q) \equiv p$.
- $p \wedge \sim p \equiv F$; $p \vee \sim p \equiv V$.
- $\sim(\forall x: p) \equiv \exists x: \sim p$; $\ \sim(\exists x: p) \equiv \forall x: \sim p$.

@errores
- Creer que «si $p$, entonces $q$» es falsa cuando $p$ es F. Es **verdadera**: solo falla con $p$ = V y $q$ = F.
- Negar un condicional como $\sim p \to \sim q$ (eso es otra proposición). Lo correcto es $p \wedge \sim q$.
- Olvidar que De Morgan **cambia** $\wedge$ por $\vee$ al distribuir la negación.
- Negar «todos» con «ninguno». La negación de «todos» es «algunos no».
- Confundir $p \leftrightarrow q$ con $p \wedge q$: el bicondicional también es V cuando ambas son F.

@ejemplo De la teoría al ejercicio: hallar valores con un dato
@q
Si la proposición $(p \wedge \sim q) \to (r \vee s)$ es falsa, halla el valor de verdad de $p,\ q,\ r,\ s$ en ese orden.
@idea
El conectivo principal es el condicional. Tarjeta **Tablas de verdad**: un condicional es falso **solo** si el antecedente es V y el consecuente es F.
@trad
Antecedente verdadero: $p \wedge \sim q = V$. Una conjunción es V solo si ambas lo son: $p = V$ y $\sim q = V$, es decir $q = F$.

Consecuente falso: $r \vee s = F$. Una disyunción es F solo si ambas lo son: $r = F$ y $s = F$.

**Respuesta: $p$ = V, $q$ = F, $r$ = F, $s$ = F (VFFF).**
@fast
«Condicional falso» se reescribe en el acto como: antecedente V, consecuente F. Después se «abre» cada parte: la $\wedge$ verdadera da todo V, la $\vee$ falsa da todo F. No hace falta tabla.

@ejemplo De la teoría al ejercicio: simplificar con leyes
@q
Simplifica $\sim(p \to q) \vee (p \wedge q)$.
@idea
Aparece la negación de un condicional: tarjeta **Leyes lógicas y equivalencias**, y luego la receta de **Cómo simplificar un esquema**.
@trad
Niega el condicional: $\sim(p \to q) \equiv p \wedge \sim q$.

Queda $(p \wedge \sim q) \vee (p \wedge q)$. Saca $p$ como factor común: $p \wedge (\sim q \vee q)$.

Como $\sim q \vee q \equiv V$, resulta $p \wedge V \equiv p$.

**Respuesta: $p$.**
@fast
Mira la forma final: dos conjunciones con la misma $p$ y un $q$ que aparece afirmado y negado. Siempre se cae el $q$ y queda $p$. Puedes comprobarlo con $p = F$: ambos lados son F.

@ejemplo De la teoría al ejercicio: negar con cuantificadores
@q
¿Cuál es la negación de «Todos los estudiantes de la academia resolvieron el problema»?
@idea
La palabra «todos» indica un cuantificador universal: tarjeta **Cuantificadores**. Su negación cambia a «existe» y niega el predicado.
@trad
$\forall$ estudiante: resolvió. Negación: $\exists$ estudiante que **no** resolvió.

En palabras: «Algún estudiante de la academia no resolvió el problema».

**Respuesta: «Algún estudiante no resolvió el problema».** No es «ningún estudiante resolvió»: basta uno que no lo haya resuelto.
@fast
«Todos» se vuelve «algunos» y el verbo se niega: todos hicieron $\to$ algunos **no** hicieron.

@ejercicio
id: ar-logica-e01
nivel: 1
diag: si
@q
¿Cuántos de los siguientes enunciados son proposiciones?

I. $7 + 5 = 13$.

II. ¡Viva Huancayo!

III. $x + 2 = 5$.

IV. Junín es un departamento del Perú.

V. ¿Qué hora es?
@opts
A) 1
B) 2
C) 3
D) 4
E) 5
@ans B
@idea
Tarjeta **Proposición y conectivos**: una proposición se puede calificar como verdadera o falsa sin dudar. Las exclamaciones, preguntas y ecuaciones con incógnita no lo son.
@trad
I. Es proposición (falsa: $7 + 5 = 12$).

II. Exclamación: no es proposición.

III. Depende del valor de $x$: no es proposición.

IV. Es proposición (verdadera).

V. Pregunta: no es proposición.

Hay 2 proposiciones: I y IV.

**Respuesta: 2 (B).**

@ejercicio
id: ar-logica-e02
nivel: 1
@q
Si $p$ es verdadera, $q$ es falsa y $r$ es falsa, ¿cuál de las siguientes proposiciones es verdadera?
@opts
A) $p \wedge q$
B) $p \to q$
C) $r \to p$
D) $\sim p \vee r$
E) $q \leftrightarrow p$
@ans C
@idea
Se reemplazan los valores y se usan las tablas de la tarjeta **Tablas de verdad**.
@trad
A) V $\wedge$ F = F.

B) V $\to$ F = F (promesa rota).

C) F $\to$ V = V. Un condicional con antecedente falso es verdadero.

D) $\sim p$ = F; F $\vee$ F = F.

E) F $\leftrightarrow$ V = F (valores distintos).

**Respuesta: $r \to p$ (C).**

@ejercicio
id: ar-logica-e03
nivel: 2
diag: si
@q
La proposición $[(p \to q) \wedge p] \to q$ es:
@opts
A) una contradicción
B) una contingencia
C) equivalente a $p$
D) equivalente a $\sim q$
E) una tautología
@ans E
@idea
Para clasificar se mira la columna final de la tabla (tarjeta **Tautología, contradicción y contingencia**). También sirve comprobar si puede fallar: un condicional solo falla con antecedente V y consecuente F.
@pista
¿Puede ser verdadero el antecedente y falso $q$ a la vez?
@trad
El condicional principal solo es falso si $(p \to q) \wedge p$ es V y $q$ es F.

Si $q$ es F y $p$ es V, entonces $p \to q$ es F, y el antecedente sería F. Contradice lo supuesto.

Por tanto el condicional **nunca** es falso: es una tautología.

Comprobación con tabla: VV: $[V \wedge V] \to V = V$; VF: $[F \wedge V] \to F = V$; FV: $[V \wedge F] \to V = V$; FF: $[V \wedge F] \to F = V$. Todas V.

**Respuesta: una tautología (E).** Es la ley llamada *modus ponens*.

@ejercicio
id: ar-logica-e04
nivel: 2
@q
Simplifica el esquema $\sim(\sim p \vee q) \vee (p \wedge q)$.
@opts
A) $q$
B) $p \wedge q$
C) $\sim p$
D) $p \vee q$
E) $p$
@ans E
@idea
Hay una negación sobre una disyunción: se usa De Morgan (tarjeta **Leyes lógicas y equivalencias**). Después se factoriza como indica **Cómo simplificar un esquema**.
@trad
De Morgan: $\sim(\sim p \vee q) \equiv \sim(\sim p) \wedge \sim q \equiv p \wedge \sim q$.

El esquema queda $(p \wedge \sim q) \vee (p \wedge q)$. Factor común $p$: $p \wedge (\sim q \vee q)$.

$\sim q \vee q \equiv V$, entonces $p \wedge V \equiv p$.

**Respuesta: $p$ (E).**
@fast
Comprueba con valores. Si $p$ = F: $\sim p$ = V, así que $\sim p \vee q$ = V y su negación F; además $p \wedge q$ = F; total F. Si $p$ = V y $q$ = V: F $\vee$ V = V. Si $p$ = V y $q$ = F: $\sim p \vee q$ = F, su negación V; total V. En los tres casos coincide con $p$.

@ejercicio
id: ar-logica-e05
nivel: 2
@q
¿Cuál es la negación de la proposición «Si estudio en Huancayo, entonces postulo a la UNCP»?
@opts
A) Si no estudio en Huancayo, entonces no postulo a la UNCP.
B) Estudio en Huancayo y no postulo a la UNCP.
C) No estudio en Huancayo o no postulo a la UNCP.
D) No estudio en Huancayo y postulo a la UNCP.
E) Si postulo a la UNCP, entonces estudio en Huancayo.
@ans B
@idea
Se niega un condicional: $\sim(p \to q) \equiv p \wedge \sim q$ (tarjeta **Leyes lógicas y equivalencias**).
@trad
Sea $p$: «estudio en Huancayo» y $q$: «postulo a la UNCP». El enunciado es $p \to q$.

$\sim(p \to q) \equiv p \wedge \sim q$: «estudio en Huancayo y **no** postulo a la UNCP».

Las demás fallan: A es la inversa, C es $\sim p \vee \sim q$, D es $\sim p \wedge q$ y E es la recíproca; ninguna equivale a la negación.

**Respuesta: B.**
@fast
La negación de «si… entonces…» es siempre «… **y no** …»: se mantiene la primera parte y se niega la segunda.

@ejercicio
id: ar-logica-e06
nivel: 2
@q
Indica el valor de verdad de las proposiciones (en $\mathbb{R}$, $\mathbb{N}$ y $\mathbb{Z}$ según corresponda):

I. $\forall x \in \mathbb{R}:\ x^2 \ge 0$.

II. $\exists x \in \mathbb{N}:\ x + 3 = 2$.

III. $\forall x \in \mathbb{Z}:\ x^2 > x$.
@opts
A) VVV
B) VFV
C) FFV
D) FVF
E) VFF
@ans E
@idea
Tarjeta **Cuantificadores**: «para todo» se refuta con **un contraejemplo**; «existe» se confirma con **un ejemplo**.
@trad
I. Todo real elevado al cuadrado es mayor o igual que 0. **Verdadera.**

II. $x + 3 = 2$ da $x = -1$, que no es natural. No existe tal $x$ en $\mathbb{N}$. **Falsa.**

III. Con $x = 0$: $0 > 0$ es falso. Un contraejemplo basta. **Falsa.**

**Respuesta: VFF (E).**

@ejercicio
id: ar-logica-e07
nivel: 3
@q
Se sabe que $(p \wedge q) \to r$ es falsa y que $(s \vee \sim q)$ es falsa. ¿Cuántas de las siguientes proposiciones son verdaderas?

I. $p \wedge q$

II. $r \to p$

III. $s \leftrightarrow r$

IV. $\sim q \vee s$
@opts
A) 0
B) 1
C) 2
D) 3
E) 4
@ans D
@idea
Se parte de los dos datos: un condicional falso y una disyunción falsa dan valores fijos a todas las letras (tarjeta **Tablas de verdad**).
@trad
$s \vee \sim q$ es F: ambas son F, entonces $s = F$ y $\sim q = F$, es decir $q = V$.

$(p \wedge q) \to r$ es F: $p \wedge q = V$ y $r = F$. Como $q = V$, también $p = V$.

Valores: $p = V$, $q = V$, $r = F$, $s = F$.

I. V $\wedge$ V = V. **Verdadera.**

II. F $\to$ V = V. **Verdadera.**

III. F $\leftrightarrow$ F = V. **Verdadera.**

IV. $\sim q$ = F; F $\vee$ F = F. **Falsa.**

Son verdaderas 3.

**Respuesta: 3 (D).**

@ejercicio
id: ar-logica-e08
nivel: 3
@q
Simplifica el esquema $(\sim p \to q) \wedge (p \to q) \wedge (q \to p)$.
@opts
A) $p \vee q$
B) $q$
C) $p \leftrightarrow q$
D) $p$
E) $p \wedge q$
@ans E
@idea
Hay tres condicionales: se eliminan con $p \to q \equiv \sim p \vee q$ (tarjeta **Leyes lógicas y equivalencias**) y luego se agrupan.
@trad
$\sim p \to q \equiv p \vee q$. $\ p \to q \equiv \sim p \vee q$. $\ q \to p \equiv \sim q \vee p$.

Agrupa las dos primeras: $(p \vee q) \wedge (\sim p \vee q) \equiv (p \wedge \sim p) \vee q \equiv F \vee q \equiv q$.

Queda $q \wedge (\sim q \vee p) \equiv (q \wedge \sim q) \vee (q \wedge p) \equiv F \vee (p \wedge q) \equiv p \wedge q$.

**Respuesta: $p \wedge q$ (E).** El bicondicional $p \leftrightarrow q$ es una trampa: también es V cuando ambas son F, y aquí no lo es.
@fast
Busca cuándo el esquema es V. El primer factor exige $p \vee q$. $\ p \to q$ y $q \to p$ juntos significan $p \leftrightarrow q$ (iguales). Si son iguales y al menos una es V, ambas son V. Entonces solo es V con $p = q = V$: es $p \wedge q$.
