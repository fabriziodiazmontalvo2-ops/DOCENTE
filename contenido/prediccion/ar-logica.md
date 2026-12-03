@ejercicio
id: ar-logica-p01
tema: ar-logica
nivel: 4
pred: 2027-I
@q
Si la proposición compuesta

$$[(p \wedge q) \leftrightarrow \sim r] \to (r \vee s)$$

es falsa, determina los valores de verdad de $p$, $q$, $r$ y $s$, respectivamente.
@opts
A) VFFF
B) VVFF
C) VVFV
D) FFFF
E) VVVF
@ans B
@idea
Una **condicional falsa** tiene un único caso: antecedente verdadero y consecuente falso ($V \to F$). El consecuente es una disyunción, que solo es falsa si sus dos partes son falsas; con eso se conoce $r$ y el bicondicional del antecedente termina de fijar $p$ y $q$.
@pista
Empieza por el consecuente: ¿cuándo es falsa $r \vee s$?
@trad
La condicional es falsa, así que el antecedente es V y el consecuente es F:

$$\underbrace{[(p \wedge q) \leftrightarrow \sim r]}_{V} \to \underbrace{(r \vee s)}_{F}$$

Consecuente falso: una disyunción es F solo si ambas partes son F. Luego $r = F$ y $s = F$.

Como $r = F$, se tiene $\sim r = V$. El antecedente $(p \wedge q) \leftrightarrow V$ es verdadero, y un bicondicional es V cuando sus dos lados tienen el mismo valor: $p \wedge q = V$.

Una conjunción es V solo si ambas son V: $p = V$ y $q = V$.

Los valores son $p = V$, $q = V$, $r = F$, $s = F$.

**Respuesta: VVFF (B).**
@fast
$V \to F$: el consecuente $r \vee s$ falso da $r = s = F$. Entonces $\sim r = V$ y el bicondicional obliga a $p \wedge q = V$, es decir $p = q = V$. Busca la alternativa que termina en «FF» y empieza en «VV»: solo la B.

@ejercicio
id: ar-logica-p02
tema: ar-logica
nivel: 4
pred: 2027-I
@q
Se sabe que la proposición

$$\sim(p \vee \sim q) \wedge \sim(r \to s)$$

es verdadera. Halla el valor de verdad de los siguientes esquemas:

I. $(p \to s) \leftrightarrow q$

II. $(q \wedge t) \to (r \vee p)$

III. $(s \vee w) \wedge \sim q$
@opts
A) VFF
B) FVF
C) VVV
D) FFV
E) VVF
@ans E
@idea
Una **conjunción verdadera** exige que sus dos partes sean V, y cada parte es una negación: se pasa a una disyunción falsa y a una condicional falsa, que fijan $p$, $q$, $r$ y $s$. Las letras $t$ y $w$ no tienen valor conocido, pero no hacen falta: se usa el **elemento absorbente** de cada conectivo.
@pista
Si $\sim(r \to s)$ es V, ¿cómo es $r \to s$? En II y III mira primero la parte que sí conoces.
@trad
$\sim(p \vee \sim q) = V$, entonces $p \vee \sim q = F$: ambas partes son F, así que $p = F$ y $\sim q = F$, es decir $q = V$.

$\sim(r \to s) = V$, entonces $r \to s = F$: es el caso $V \to F$, así que $r = V$ y $s = F$.

I. $p \to s = F \to F = V$. Luego $V \leftrightarrow q = V \leftrightarrow V = V$. **Verdadera.**

II. El consecuente vale $r \vee p = V \vee F = V$. Una condicional con consecuente verdadero es V, sea cual sea el valor de $t$. **Verdadera.**

III. $\sim q = F$. Una conjunción con una parte falsa es F, sea cual sea el valor de $w$. **Falsa.**

**Respuesta: VVF (E).**
@fast
Valores: $p = F$, $q = V$, $r = V$, $s = F$. En II el consecuente $r \vee p$ ya es V (condicional V) y en III el factor $\sim q$ ya es F (conjunción F): no necesitas $t$ ni $w$. Solo falta I: $(F \to F) \leftrightarrow V = V$.

@ejercicio
id: ar-logica-p03
tema: ar-logica
nivel: 5
pred: 2027-I
@q
Simplifica el siguiente esquema molecular:

$$\sim\{[(p \to q) \to p] \to [q \to (p \wedge \sim q)]\}$$
@opts
A) $p \wedge \sim q$
B) $\sim p \vee \sim q$
C) $p$
D) $p \wedge q$
E) $q$
@ans D
@idea
Es un esquema con **condicionales anidados**: se reduce cada corchete por separado con la ley $a \to b \equiv \sim a \vee b$ y las leyes de **absorción**, y recién al final se aplica la negación exterior con **De Morgan**.
@pista
El primer corchete se reduce a una sola letra, y el segundo también.
@trad
Primer corchete. Elimina la condicional interior y luego la exterior:

$$(p \to q) \to p \equiv \sim(\sim p \vee q) \vee p \equiv (p \wedge \sim q) \vee p \equiv p$$

(el último paso es absorción: $p \vee (p \wedge \sim q) \equiv p$).

Segundo corchete:

$$q \to (p \wedge \sim q) \equiv \sim q \vee (p \wedge \sim q) \equiv \sim q$$

(otra vez absorción: $\sim q \vee (\sim q \wedge p) \equiv \sim q$).

El esquema queda $\sim(p \to \sim q)$. Elimina la condicional: $\sim(\sim p \vee \sim q)$.

Aplica De Morgan: $\sim(\sim p \vee \sim q) \equiv p \wedge q$.

**Respuesta: $p \wedge q$ (D).**
@fast
Comprueba con una fila: si $p = V$ y $q = V$, el primer corchete vale $(V \to V) \to V = V$ y el segundo $V \to (V \wedge F) = F$; el esquema es $\sim(V \to F) = V$. Esa fila descarta A, B (ambas dan F). Con $p = V$, $q = F$: primer corchete $V$, segundo $F \to \ldots = V$, esquema $\sim V = F$, lo que descarta C. Con $p = F$, $q = V$: primer corchete $(V) \to F = F$, esquema $\sim(F \to \ldots) = F$, lo que descarta E. Queda $p \wedge q$.

@ejercicio
id: ar-logica-p04
tema: ar-logica
nivel: 4
pred: 2027-I
@q
Halla el circuito equivalente más simple al siguiente circuito lógico:

@fig {"t":"geo","w":340,"pts":{"_i":[0,2],"_a":[1,2],"_a1":[1,4],"_a0":[1,0],"_m1":[4,4],"_m0":[4,0],"_b":[7,2],"_b1":[7,4],"_b0":[7,0],"_c":[8,2],"_c1":[8,3.2],"_c0":[8,0.8],"_d":[12,2],"_d1":[12,3.2],"_d0":[12,0.8],"_o":[13,2]},"seg":[["_i","_a"],["_a0","_a1"],["_b0","_b1"],["_b","_c"],["_c0","_c1"],["_d0","_d1"],["_d","_o"]],"el":[["_a1","_m1","S","p"],["_m1","_b1","S","~q"],["_a","_b","S","q"],["_a0","_m0","S","q"],["_m0","_b0","S","r"],["_c1","_d1","S","~p"],["_c0","_d0","S","q"]]}

Primer bloque: tres ramas en paralelo; la de arriba con $p$ y $\sim q$ en serie, la del medio con $q$ y la de abajo con $q$ y $r$ en serie. Segundo bloque, en serie con el primero: dos ramas en paralelo, una con $\sim p$ y otra con $q$.
@opts
A) Un solo interruptor $p$
B) Dos interruptores $p$ y $q$ en serie
C) Un solo interruptor $q$
D) Dos interruptores $q$ y $r$ en serie
E) Dos interruptores $p$ y $q$ en paralelo
@ans C
@idea
En un circuito lógico, los interruptores **en serie** se escriben con $\wedge$ y los que están **en paralelo** con $\vee$. Se escribe cada bloque, se reduce con **absorción** y **distributiva**, y los dos bloques se unen con $\wedge$ porque están en serie.
@pista
En el primer bloque, ¿qué le pasa a $q \vee (q \wedge r)$?
@trad
Escribe el primer bloque (tres ramas en paralelo):

$$(p \wedge \sim q) \vee q \vee (q \wedge r)$$

Por absorción, $q \vee (q \wedge r) \equiv q$: la rama de abajo sobra. Queda $(p \wedge \sim q) \vee q$.

Distribuye: $(p \wedge \sim q) \vee q \equiv (p \vee q) \wedge (\sim q \vee q) \equiv (p \vee q) \wedge V \equiv p \vee q$.

El segundo bloque es $\sim p \vee q$.

Los bloques están en serie:

$$(p \vee q) \wedge (\sim p \vee q) \equiv (p \wedge \sim p) \vee q \equiv F \vee q \equiv q$$

Todo el circuito equivale a un solo interruptor $q$.

**Respuesta: un solo interruptor $q$ (C).**
@fast
Si $q$ está cerrado, la rama del medio del primer bloque y la rama de abajo del segundo dejan pasar la corriente: el circuito funciona. Si $q$ está abierto, el primer bloque solo pasa por la rama de arriba (necesita $p$ cerrado) y el segundo solo por $\sim p$ (necesita $p$ abierto): imposible a la vez. El circuito funciona exactamente cuando $q$ está cerrado.

@ejercicio
id: ar-logica-p05
tema: ar-logica
nivel: 3
pred: 2027-I
@q
Sean las proposiciones:

$p$: Rosa viaja a Huancayo. $\quad q$: Rosa consigue pasajes. $\quad r$: Llueve.

Determina la simbolización correcta de la expresión: «Rosa viajará a Huancayo solo si consigue pasajes y no llueve».
@opts
A) $p \to (q \wedge \sim r)$
B) $(q \wedge \sim r) \to p$
C) $(p \to q) \wedge \sim r$
D) $p \leftrightarrow (q \wedge \sim r)$
E) $(\sim q \vee r) \to p$
@ans A
@idea
El conectivo «**solo si**» introduce la **condición necesaria**, que en una condicional va en el **consecuente**: «$A$ solo si $B$» se simboliza $A \to B$. Aquí la condición necesaria es una conjunción con una negación.
@pista
En «$A$ solo si $B$», ¿cuál de las dos proposiciones va después de la flecha?
@trad
Identifica las dos partes que une «solo si»: lo que está antes es «Rosa viajará a Huancayo» ($p$); lo que está después es «consigue pasajes y no llueve».

Simboliza la parte que va después: «consigue pasajes» es $q$, «no llueve» es $\sim r$ y la «y» es una conjunción: $q \wedge \sim r$.

«Solo si» indica condición necesaria: si Rosa viaja, es porque se cumplió esa condición. Por eso va en el consecuente: $p \to (q \wedge \sim r)$.

Las demás fallan: B invierte la condicional (sería «si consigue pasajes y no llueve, entonces viajará»); C saca $\sim r$ fuera de la condicional; D exige además la vuelta (sería «si y solo si»); E dice que si no consigue pasajes o llueve, entonces viaja.

**Respuesta: $p \to (q \wedge \sim r)$ (A).**
@fast
Regla de memoria: «**solo si** va **después** de la flecha». Lo que sigue a «solo si» ($q \wedge \sim r$) es el consecuente: $p \to (q \wedge \sim r)$.
