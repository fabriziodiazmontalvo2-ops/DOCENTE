@ejercicio
id: ar-logica-r01
tema: ar-logica
nivel: 3
@q
Si la proposición $(p \wedge \sim q) \to (r \vee s)$ es falsa, indica el valor de verdad de:

I. $p \to q$

II. $\sim q \wedge \sim s$

III. $(r \leftrightarrow s) \to q$
@opts
A) VVF
B) FVF
C) VFV
D) FFV
E) VVV
@ans B
@idea
Se aplica **Tablas de verdad**: una condicional solo es falsa cuando el antecedente es verdadero y el consecuente es falso. El dato «es falsa» fuerza los valores de $p$, $q$, $r$ y $s$.
@pista
Una condicional falsa tiene un único caso posible: $V \to F$.
@trad
$(p \wedge \sim q) \to (r \vee s)$ es falsa solo si $p \wedge \sim q$ es verdadera y $r \vee s$ es falsa.

Entonces $p = V$, $q = F$ (para que $\sim q$ sea $V$), $r = F$ y $s = F$.

I. $p \to q = V \to F = F$.

II. $\sim q \wedge \sim s = V \wedge V = V$.

III. $r \leftrightarrow s = F \leftrightarrow F = V$; luego $V \to q = V \to F = F$.

**Respuesta: FVF (B).**
@fast
Una condicional falsa fija todo: $p=V$, $q=F$, $r=s=F$. Con esos valores, I es una condicional $V\to F$ (falsa), II es $V \wedge V$ y III termina en $V \to F$ (falsa).

@ejercicio
id: ar-logica-r02
tema: ar-logica
nivel: 5
@q
¿Cuántos valores verdaderos tiene la matriz principal del esquema $(p \vee q) \wedge (p \to r) \wedge (q \to s)$ en su tabla de verdad completa (4 variables, 16 filas)?
@opts
A) 4
B) 5
C) 6
D) 7
E) 8
@ans B
@idea
Se aplica **Tablas de verdad**, pero sin llenar las 16 filas: se cuentan los casos que hacen verdaderas a la vez las tres partes de la conjunción. El dato delator es el «$\wedge$» de tres condicionales.
@pista
Separa por casos según los valores de $p$ y $q$.
@trad
Para que la conjunción sea verdadera deben cumplirse las tres partes.

Si $p = V$ y $q = V$: $p \to r$ exige $r = V$ y $q \to s$ exige $s = V$. Hay 1 fila.

Si $p = V$ y $q = F$: $r = V$ y $s$ es libre ($q \to s$ siempre es $V$). Hay 2 filas.

Si $p = F$ y $q = V$: $s = V$ y $r$ es libre. Hay 2 filas.

Si $p = F$ y $q = F$: $p \vee q$ es falsa. Hay 0 filas.

Total: $1 + 2 + 2 = 5$.

**Respuesta: 5 (B).**
@fast
Cuenta por «libres»: cada $V$ en $p$ o $q$ obliga a una variable ($r$ o $s$) y deja libre a la otra cuando la primera no se activa. Casos: $(V,V)\to 1$, $(V,F)\to 2$, $(F,V)\to 2$, $(F,F)\to 0$. Suma 5.

@ejercicio
id: ar-logica-r03
tema: ar-logica
nivel: 6
@q
Se define $p \veebar q$ como $\sim(p \leftrightarrow q)$ (verdadera cuando $p$ y $q$ tienen valores distintos). ¿Cuántas filas verdaderas tiene la matriz del esquema $[(p \veebar q) \veebar r] \wedge (p \vee s)$ en su tabla de 16 filas?
@opts
A) 4
B) 5
C) 6
D) 8
E) 10
@ans C
@idea
Se combinan **Tablas de verdad** y **Leyes lógicas y equivalencias**: encadenar $\veebar$ (disyunción exclusiva) da verdadero cuando hay una cantidad **impar** de verdaderos. Luego se impone $p \vee s$.
@pista
$(p \veebar q) \veebar r$ es verdadero cuando entre $p$, $q$, $r$ hay 1 o 3 valores verdaderos.
@trad
Las ternas $(p,q,r)$ con cantidad impar de verdaderos son: $VFF$, $FVF$, $FFV$ y $VVV$.

Ahora se exige $p \vee s$ para cada una (y $s$ puede ser $V$ o $F$):

- $VFF$: $p = V$, entonces $p \vee s$ siempre es verdadera: 2 filas (valores de $s$).
- $VVV$: igual, 2 filas.
- $FVF$: $p = F$, necesita $s = V$: 1 fila.
- $FFV$: necesita $s = V$: 1 fila.

Total: $2 + 2 + 1 + 1 = 6$.

**Respuesta: 6 (C).**
@fast
La paridad reparte las 8 filas de $(p,q,r)$ en 4 «buenas». De ellas, las 2 con $p=V$ aceptan cualquier $s$ (2 cada una) y las 2 con $p=F$ aceptan solo $s=V$ (1 cada una): $4+2=6$.

@ejercicio
id: ar-logica-r04
tema: ar-logica
nivel: 6
@q
Tres amigos de Huancayo dicen: Ana: «Beto miente». Beto: «Carla miente». Carla: «Ana y Beto mienten». Cada uno dice la verdad o miente. ¿Quién o quiénes dicen la verdad?
@opts
A) Ana y Beto
B) Solo Ana
C) Solo Carla
D) Solo Beto
E) Ninguno
@ans D
@idea
Se aplica **Proposición y conectivos** y **Tablas de verdad**: lo que dice cada persona es una proposición que es verdadera si y solo si esa persona dice la verdad. Se traduce a $a \leftrightarrow \sim b$, $b \leftrightarrow \sim c$, $c \leftrightarrow (\sim a \wedge \sim b)$.
@pista
Si Ana dice la verdad, ¿qué sería Beto? Sigue la cadena.
@trad
Sea $a$, $b$, $c$: «Ana, Beto, Carla dicen la verdad». Se cumple $a \leftrightarrow \sim b$, $b \leftrightarrow \sim c$ y $c \leftrightarrow (\sim a \wedge \sim b)$.

De las dos primeras, $b = \sim a$ y $c = \sim b = a$.

Entonces $\sim a \wedge \sim b = \sim a \wedge a$, que siempre es falsa. Por la tercera, $c = F$.

Como $c = a$, también $a = F$, y $b = \sim a = V$.

Comprobación: Ana miente (Beto no miente, pero ella dice que sí miente: falso ✓). Beto dice la verdad (Carla miente ✓). Carla miente (no es cierto que ambos mientan ✓).

**Respuesta: solo Beto (D).**
@fast
Prueba un caso: si Carla dijera la verdad, Ana y Beto mentirían; pero entonces la frase de Beto («Carla miente») sería falsa y Carla diría la verdad (consistente), mientras que la de Ana («Beto miente») sería verdadera, contradiciendo que Ana miente. Falla. Si Carla miente, Ana o Beto dice la verdad, y como Ana y Beto se contradicen, exactamente uno la dice; Ana verdadera obligaría a Beto mentiroso y entonces Carla diría verdad. Solo funciona Beto.
