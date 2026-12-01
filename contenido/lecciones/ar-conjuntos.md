@leccion ar-conjuntos
titulo: Teoría de conjuntos
resumen: Aprenderás a describir conjuntos, contar sus elementos y subconjuntos y resolver problemas con diagramas de Venn y de Carroll. Son preguntas casi seguras de Aritmética en la UNCP.
prerrequisitos: nv-enteros

@examen
La UNCP trae conjuntos en casi todos los exámenes. Los modelos que más se repiten son:

- **Conjunto potencia y cardinales.** Te dan datos como «$P(A)$ tiene 96 elementos más que $P(B)$» y debes hallar $n(A)$. Se usa $n[P(A)] = 2^{n(A)}$.
- **Región sombreada.** Un diagrama de Venn con una zona pintada: debes decir qué operación la representa.
- **Problemas de encuesta.** Alumnos que aprobaron uno, dos o tres cursos, con porcentajes o cantidades. Se resuelven con Venn o con un cuadro de Carroll.
- **Máximos y mínimos.** «De los que aprobaron A, tantos aprobaron B o C… ¿cuántos hay como mínimo que aprobaron los tres?». Aquí se usa la intersección mínima.

Si ves la palabra ==como mínimo== o ==como máximo==, no hay un diagrama fijo: hay que pensar en el peor caso.

@teoria Determinación, pertenencia e inclusión
Un **conjunto** es una colección bien definida de objetos, llamados **elementos**. Se nombra con mayúscula y se escribe entre llaves.

- **Por extensión:** se listan los elementos. $A = \{2;\ 4;\ 6;\ 8\}$.
- **Por comprensión:** se da la regla. $A = \{x \in \mathbb{N} \mid x \text{ es par},\ 2 \le x \le 8\}$.

La **pertenencia** relaciona un elemento con un conjunto: $4 \in A$ (4 pertenece a $A$) y $5 \notin A$.

La **inclusión** relaciona dos conjuntos: $B \subset A$ (B es subconjunto de A) si **todo** elemento de $B$ está en $A$.

> **Ejemplo:** con $A = \{2;\ 4;\ 6;\ 8\}$ se cumple $\{2;\ 6\} \subset A$, pero $2 \subset A$ es incorrecto: el 2 es un elemento, no un conjunto. Lo correcto es $2 \in A$.

> **Ojo:** $\in$ une **elemento con conjunto**; $\subset$ une **conjunto con conjunto**. El conjunto vacío $\varnothing$ es subconjunto de todo conjunto.

@teoria Cardinal y conjunto potencia
El **cardinal** $n(A)$ es la cantidad de elementos distintos de $A$.

> **Ejemplo:** $A = \{3;\ 3;\ 5;\ 7\}$ tiene $n(A) = 3$, porque el 3 repetido se cuenta una sola vez.

Para contar enteros entre dos extremos: si $A = \{x \in \mathbb{Z} \mid -2 < x \le 3\}$, los elementos son $-1;\ 0;\ 1;\ 2;\ 3$, así que $n(A) = 5$.

El **conjunto potencia** $P(A)$ es el conjunto de **todos** los subconjuntos de $A$. Si $n(A) = n$:

| Qué cuentas | Fórmula |
|---|---|
| Subconjuntos de $A$ = $n[P(A)]$ | $2^n$ |
| Subconjuntos propios (todos menos $A$ mismo) | $2^n - 1$ |
| Subconjuntos no vacíos | $2^n - 1$ |
| Subconjuntos de $k$ elementos | $\binom{n}{k}$ |

> **Ejemplo:** $A = \{a;\ b;\ c\}$ tiene $2^3 = 8$ subconjuntos: $\varnothing$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a;b\}$, $\{a;c\}$, $\{b;c\}$ y $A$. Sus subconjuntos propios son $2^3 - 1 = 7$.

> **Truco:** cada elemento nuevo **duplica** la cantidad de subconjuntos.

@teoria Operaciones entre conjuntos
Con $A = \{1;2;3;4\}$ y $B = \{3;4;5;6\}$, dentro de un universo $U = \{1;2;3;4;5;6;7\}$:

| Operación | Símbolo | Qué contiene | Resultado |
|---|---|---|---|
| Unión | $A \cup B$ | elementos de $A$ **o** de $B$ | $\{1;2;3;4;5;6\}$ |
| Intersección | $A \cap B$ | elementos de $A$ **y** de $B$ | $\{3;4\}$ |
| Diferencia | $A - B$ | están en $A$ y **no** en $B$ | $\{1;2\}$ |
| Complemento | $A'$ | están en $U$ y no en $A$ | $\{5;6;7\}$ |
| Diferencia simétrica | $A \,\Delta\, B$ | están en uno solo de los dos | $\{1;2;5;6\}$ |

La diferencia simétrica es $A \,\Delta\, B = (A - B) \cup (B - A) = (A \cup B) - (A \cap B)$.

Para contar elementos con dos conjuntos:

$$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$

> **Ejemplo:** $n(A \cup B) = 4 + 4 - 2 = 6$. Se resta la intersección porque se contó dos veces.

@teoria Diagramas de Venn con dos conjuntos
En un Venn, cada región es un grupo distinto de personas. Con dos conjuntos hay cuatro regiones: solo $A$, solo $B$, ambos y ninguno.

@fig {"t":"venn","sets":["A","B"],"vals":{"A":"a","B":"b","AB":"x","out":"n"},"U":"U"}

Regla de oro: **empieza siempre por la intersección** y de ahí hacia afuera, restando.

> **Ejemplo:** de 50 personas, 30 leen *El Comercio*, 25 leen *Correo* y 10 leen ambos. Solo *El Comercio*: $30 - 10 = 20$. Solo *Correo*: $25 - 10 = 15$. Leen alguno: $20 + 10 + 15 = 45$. No leen ninguno: $50 - 45 = 5$.

@teoria Diagramas de Venn con tres conjuntos
Con tres conjuntos hay ocho regiones. La del centro es la triple intersección; se llena primero.

@fig {"t":"venn","sets":["A","B","C"],"vals":{"A":"a","B":"b","C":"c","AB":"x","AC":"y","BC":"z","ABC":"t","out":"n"},"U":"U"}

Orden de trabajo:

1. Anota la zona triple $t = n(A \cap B \cap C)$.
2. Cada intersección doble **sin** la triple = (intersección doble) $- t$.
3. Cada «solo uno» = (total del conjunto) $-$ (las zonas dobles y la triple que lo tocan).
4. «Ninguno» = total $-$ la suma de las siete regiones.

Fórmula directa para la unión:

$$n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A\cap B) - n(A\cap C) - n(B\cap C) + n(A\cap B\cap C)$$

> **Ejemplo:** con $n(A) = 20$, $n(B) = 18$, $n(C) = 15$, intersecciones dobles 8, 6 y 5 y triple 3: $n(A \cup B \cup C) = 20 + 18 + 15 - 8 - 6 - 5 + 3 = 37$.

@teoria Diagrama de Carroll
Cuando cada persona se clasifica con **dos características** que se excluyen (varón o mujer; aprobó o desaprobó), se usa una tabla de doble entrada: el diagrama de Carroll.

| | Aprobó | Desaprobó | Total |
|---|---|---|---|
| Varones | 18 | 12 | 30 |
| Mujeres | 25 | 5 | 30 |
| Total | 43 | 17 | 60 |

Se llena con una regla: cada **fila** y cada **columna** suman su total.

> **Ejemplo:** si sabes que hay 60 alumnos, 30 son mujeres y 43 aprobaron, y que 18 varones aprobaron, entonces los varones son 30; los que desaprobaron son $60 - 43 = 17$; los varones que desaprobaron son $30 - 18 = 12$.

> **Recuerda:** Venn sirve para características que se **cruzan** (puedes tener ambas); Carroll, para clasificar a cada persona en **una casilla** de dos criterios.

@teoria Máximos y mínimos con intersecciones
Si te piden «como mínimo» cuántos cumplen **todas** las condiciones, piensa en los que **no** las cumplen: cada uno puede «quitar» a lo sumo a una persona del grupo ideal.

Para dos conjuntos dentro de un total $T$:

$$n(A \cap B)_{\text{mín}} = n(A) + n(B) - T \qquad n(A \cap B)_{\text{máx}} = \text{el menor de } n(A) \text{ y } n(B)$$

Para tres conjuntos en un total $T$, el mínimo de la triple intersección es la suma de los tres menos $2T$ (si resulta negativo, es 0):

$$n(A \cap B \cap C)_{\text{mín}} = n(A) + n(B) + n(C) - 2T$$

> **Ejemplo:** de 60 alumnos, 50 aprobaron Aritmética y 45 Álgebra. Como mínimo aprobaron los dos: $50 + 45 - 60 = 35$. Como máximo: 45.

> **Truco:** modelo UNCP. «De los que aprobaron A, tantos aprobaron B y tantos C». El grupo $A$ pasa a ser tu nuevo total $T$. Aplica la fórmula dentro de $A$.

@formulas
- $n[P(A)] = 2^{n(A)}$; subconjuntos propios: $2^n - 1$.
- $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.
- $n(A \cup B \cup C) = \sum n(\cdot) - \sum n(\cap \text{ doble}) + n(\cap \text{ triple})$.
- $A - B = A \cap B'$; $\quad A \,\Delta\, B = (A \cup B) - (A \cap B)$.
- De Morgan: $(A \cup B)' = A' \cap B'$; $\quad (A \cap B)' = A' \cup B'$.
- Mínimo de $A \cap B$ en un total $T$: $n(A) + n(B) - T$.
- Mínimo de la triple: $n(A) + n(B) + n(C) - 2T$ (si sale negativo, 0).

@errores
- Escribir $2 \subset A$ en lugar de $2 \in A$ (confundir elemento con conjunto).
- Contar dos veces los elementos repetidos al hallar el cardinal.
- Olvidar que $\varnothing$ cuenta como un subconjunto: $A$ tiene $2^n$ subconjuntos, no $2^n - 1$.
- Poner en el Venn el total de un conjunto en su zona «solo», sin restar las intersecciones.
- Olvidar el grupo «ninguno», que va **fuera** de los círculos.
- Confundir «exactamente uno» con «al menos uno».

@ejemplo De la teoría al ejercicio: encuesta con tres cursos
@q
En un grupo de 80 estudiantes, 40 llevan Matemática, 35 llevan Física y 30 llevan Química. Además, 15 llevan Matemática y Física, 12 llevan Matemática y Química, 10 llevan Física y Química y 6 llevan los tres cursos. ¿Cuántos no llevan ninguno de los tres?
@idea
Se aplica **Diagramas de Venn con tres conjuntos**. Los datos de «los que llevan dos cursos» incluyen a los que llevan tres, por eso se empieza por la zona triple y se resta hacia afuera.
@trad
Coloca la zona triple: 6.

Solo dos cursos: $M \cap F$ sin Q: $15 - 6 = 9$; $M \cap Q$ sin F: $12 - 6 = 6$; $F \cap Q$ sin M: $10 - 6 = 4$.

Solo un curso: solo M $= 40 - 9 - 6 - 6 = 19$; solo F $= 35 - 9 - 4 - 6 = 16$; solo Q $= 30 - 6 - 4 - 6 = 14$.

@fig {"t":"venn","sets":["M","F","Q"],"vals":{"M":"19","F":"16","Q":"14","MF":"9","MQ":"6","FQ":"4","MFQ":"6","out":"6"},"U":"80"}

Suma de las siete regiones: $19 + 16 + 14 + 9 + 6 + 4 + 6 = 74$. Los que no llevan ninguno: $80 - 74 = 6$.

**Respuesta: 6 estudiantes.**
@fast
Usa la fórmula de la unión: $n(M \cup F \cup Q) = 40 + 35 + 30 - 15 - 12 - 10 + 6 = 74$. Ninguno: $80 - 74 = 6$. No hace falta dibujar.

@ejemplo De la teoría al ejercicio: conjunto potencia
@q
El conjunto $A$ tiene 3 elementos más que el conjunto $B$, y el conjunto potencia de $A$ tiene 224 elementos más que el de $B$. ¿Cuántos elementos tiene $A$?
@idea
Aparece «conjunto potencia» y una diferencia de cantidades de subconjuntos: tarjeta **Cardinal y conjunto potencia**. Se usa $n[P(X)] = 2^{n(X)}$.
@trad
Sea $n(B) = m$. Entonces $n(A) = m + 3$.

Los subconjuntos de $A$ son $2^{m+3} = 8 \cdot 2^m$, y los de $B$ son $2^m$.

$$8 \cdot 2^m - 2^m = 224 \;\Rightarrow\; 7 \cdot 2^m = 224 \;\Rightarrow\; 2^m = 32 \;\Rightarrow\; m = 5$$

Entonces $n(A) = 5 + 3 = 8$.

**Respuesta: $A$ tiene 8 elementos.**
@fast
Si $A$ tiene 3 elementos más, $P(A)$ es 8 veces $P(B)$. La diferencia es 7 veces $P(B)$: $224 \div 7 = 32 = 2^5$. Así $n(B) = 5$ y $n(A) = 8$.

@ejemplo De la teoría al ejercicio: «como mínimo» en un subgrupo
@q
En una academia, 70 postulantes rindieron un simulacro y 50 aprobaron Aritmética. De los que aprobaron Aritmética, 35 aprobaron Álgebra y 30 aprobaron Geometría. ¿Cuántos postulantes, como mínimo, aprobaron los tres cursos?
@idea
La frase «como mínimo» y «de los que aprobaron Aritmética» delatan la tarjeta **Máximos y mínimos con intersecciones**. El grupo de 50 es tu nuevo universo: solo importa lo que pasa dentro de él.
@trad
Dentro de los 50 que aprobaron Aritmética, 35 aprobaron Álgebra y 30 Geometría.

Los que **no** aprobaron Álgebra son $50 - 35 = 15$. Los que **no** aprobaron Geometría son $50 - 30 = 20$.

En el peor caso estos dos grupos no se solapan: $15 + 20 = 35$ personas quedan fuera de «Álgebra y Geometría». Entonces, como mínimo: $50 - 35 = 15$.

**Respuesta: 15 postulantes.** El total de 70 no se usa.
@fast
Dentro del grupo $T = 50$: $35 + 30 - 50 = 15$. Es la fórmula del mínimo de la intersección de dos conjuntos.

@ejercicio
id: ar-conjuntos-e01
nivel: 1
diag: si
@q
Sea $A = \{x \in \mathbb{Z} \mid -2 < x \le 3\}$. ¿Cuántos subconjuntos propios tiene $A$?
@opts
A) 32
B) 31
C) 30
D) 25
E) 10
@ans B
@idea
Primero se halla el cardinal por comprensión y luego se aplica la tarjeta **Cardinal y conjunto potencia**: los subconjuntos propios son $2^n - 1$.
@pista
Escribe $A$ por extensión. El $-2$ no está incluido, pero el $3$ sí.
@trad
Por extensión: $A = \{-1;\ 0;\ 1;\ 2;\ 3\}$, así que $n(A) = 5$.

Subconjuntos: $2^5 = 32$. Los **propios** excluyen al propio $A$: $32 - 1 = 31$.

**Respuesta: 31 (B).** La alternativa 32 es la trampa: cuenta también a $A$.

@ejercicio
id: ar-conjuntos-e02
nivel: 1
@q
De 40 alumnos de una academia de Huancayo, 25 llevan Aritmética, 18 llevan Álgebra y 5 no llevan ninguno de los dos cursos. ¿Cuántos llevan ambos cursos?

@fig {"t":"venn","sets":["Aritm.","Álgebra"],"vals":{"A":"25 − x","B":"18 − x","AB":"x","out":"5"},"U":"40"}
@opts
A) 5
B) 8
C) 10
D) 12
E) 13
@ans B
@idea
Dos conjuntos y un grupo «ninguno»: tarjeta **Diagramas de Venn con dos conjuntos**. Los que llevan algún curso son el total menos los que no llevan ninguno.
@trad
Llevan al menos un curso: $40 - 5 = 35$.

En el Venn, la unión vale $(25 - x) + x + (18 - x) = 43 - x$.

$$43 - x = 35 \;\Rightarrow\; x = 8$$

**Respuesta: 8 (B).**
@fast
Suma los dos cursos y compara con los que llevan alguno: $25 + 18 = 43$ y $40 - 5 = 35$. El exceso, $43 - 35 = 8$, son los que se contaron dos veces.

@ejercicio
id: ar-conjuntos-e03
nivel: 2
diag: si
@q
El conjunto $A$ tiene 2 elementos más que el conjunto $B$, y el conjunto potencia de $A$ tiene 96 elementos más que el conjunto potencia de $B$. ¿Cuántos elementos tiene $A$?
@opts
A) 5
B) 6
C) 7
D) 8
E) 9
@ans C
@idea
La cantidad de subconjuntos es $2^n$. Al tener $A$ dos elementos más que $B$, $P(A)$ tiene 4 veces los elementos de $P(B)$.
@trad
Sea $n(B) = m$ y $n(A) = m + 2$.

$$2^{m+2} - 2^m = 96 \;\Rightarrow\; 4 \cdot 2^m - 2^m = 96 \;\Rightarrow\; 3 \cdot 2^m = 96 \;\Rightarrow\; 2^m = 32$$

Entonces $m = 5$ y $n(A) = 5 + 2 = 7$.

**Respuesta: 7 (C).** La alternativa 5 es $n(B)$.
@fast
La diferencia $96$ es $3$ veces $n[P(B)]$. Por tanto $n[P(B)] = 32 = 2^5$, $n(B) = 5$ y $n(A) = 7$.

@ejercicio
id: ar-conjuntos-e04
nivel: 2
@q
Sean $A = \{1;2;3;4;5;6\}$, $B = \{4;5;6;7;8\}$ y $C = \{2;4;8;9\}$. Halla el cardinal de $(A \,\Delta\, B) \cup C$.
@opts
A) 5
B) 6
C) 8
D) 7
E) 9
@ans D
@idea
Se aplican las definiciones de la tarjeta **Operaciones entre conjuntos**: primero la diferencia simétrica (los elementos que están en uno solo de los dos) y luego la unión con $C$.
@trad
$A - B = \{1;2;3\}$ y $B - A = \{7;8\}$.

$A \,\Delta\, B = \{1;2;3;7;8\}$.

Unimos con $C = \{2;4;8;9\}$: $(A \,\Delta\, B) \cup C = \{1;2;3;4;7;8;9\}$.

Tiene 7 elementos.

**Respuesta: 7 (D).** Si en lugar de $\Delta$ se usara la unión, saldría 9.
@fast
Cuenta sin repetir: de $\{1;2;3;7;8\}$ hay 5; de $C$ solo aportan el 4 y el 9 (el 2 y el 8 ya estaban). Total $5 + 2 = 7$.

@ejercicio
id: ar-conjuntos-e05
nivel: 2
@q
En un colegio de Junín se encuestó a 80 estudiantes: 40 llevan Matemática, 35 llevan Física y 30 llevan Química; 15 llevan Matemática y Física, 12 llevan Matemática y Química, 10 llevan Física y Química, y 6 llevan los tres cursos. ¿Cuántos llevan exactamente un curso?
@opts
A) 74
B) 38
C) 55
D) 49
E) 43
@ans D
@idea
«Exactamente uno» es la suma de las tres regiones «solo»: tarjeta **Diagramas de Venn con tres conjuntos**. Las intersecciones dobles incluyen a la triple y hay que restarla.
@trad
Solo Matemática: $40 - (15 - 6) - (12 - 6) - 6 = 40 - 9 - 6 - 6 = 19$.

Solo Física: $35 - (15 - 6) - (10 - 6) - 6 = 35 - 9 - 4 - 6 = 16$.

Solo Química: $30 - (12 - 6) - (10 - 6) - 6 = 30 - 6 - 4 - 6 = 14$.

Total de «exactamente uno»: $19 + 16 + 14 = 49$.

**Respuesta: 49 (D).** El 74 es la cantidad que lleva **al menos** un curso.
@fast
Suma de los totales: $40 + 35 + 30 = 105$. Esa suma cuenta 1 vez a los de «solo uno», 2 veces a los de dos cursos y 3 veces a los de tres. Dos cursos exactos: $9 + 6 + 4 = 19$; tres cursos: 6. Entonces solo uno $= 105 - 2(19) - 3(6) = 105 - 38 - 18 = 49$.

@ejercicio
id: ar-conjuntos-e06
nivel: 2
@q
En un grupo de 70 postulantes, 50 aprobaron Aritmética. De los que aprobaron Aritmética, 35 aprobaron Álgebra y 30 aprobaron Geometría. ¿Cuántos postulantes aprobaron los tres cursos como mínimo?
@opts
A) 10
B) 12
C) 15
D) 20
E) 30
@ans C
@idea
Modelo UNCP «de los que aprobaron A…»: el grupo de 50 es el nuevo total. Tarjeta **Máximos y mínimos con intersecciones**: mínimo de la intersección $= n(B) + n(C) - T$.
@trad
Dentro del grupo de 50: no aprobaron Álgebra $50 - 35 = 15$; no aprobaron Geometría $50 - 30 = 20$.

En el peor caso son personas distintas: $15 + 20 = 35$ personas quedan fuera de alguno de los dos cursos.

Los que aprobaron ambos (y también Aritmética): $50 - 35 = 15$.

**Respuesta: 15 (C).**
@fast
$35 + 30 - 50 = 15$. Las alternativas 20 y 30 son el «máximo posible» de la intersección y no el mínimo.

@ejercicio
id: ar-conjuntos-e07
nivel: 3
@q
En una academia de Huancayo hay 60 alumnos. De ellos, 50 aprobaron Aritmética, 45 aprobaron Álgebra y 40 aprobaron Geometría. ¿Cuántos alumnos, como mínimo, aprobaron los tres cursos?
@opts
A) 5
B) 10
C) 20
D) 25
E) 15
@ans E
@idea
Con tres conjuntos y la palabra «como mínimo» se usa $n(A) + n(B) + n(C) - 2T$ (tarjeta **Máximos y mínimos con intersecciones**), que es lo mismo que contar el máximo de desaprobados.
@trad
Desaprobaron Aritmética: $60 - 50 = 10$. Álgebra: $60 - 45 = 15$. Geometría: $60 - 40 = 20$.

En el peor caso, ningún alumno desaprobó dos cursos a la vez, así que el máximo de alumnos que desaprobaron algún curso es $10 + 15 + 20 = 45$.

Aprobaron los tres como mínimo: $60 - 45 = 15$.

**Respuesta: 15 (E).**
@fast
Fórmula directa: $50 + 45 + 40 - 2(60) = 135 - 120 = 15$.

@ejercicio
id: ar-conjuntos-e08
nivel: 3
@q
En una encuesta a 90 postulantes de la UNCP, 40 son mujeres. De todos los encuestados, 55 postulan a una carrera de Ingeniería. Además, 20 de los varones no postulan a Ingeniería. ¿Cuántas mujeres postulan a Ingeniería?
@opts
A) 15
B) 20
C) 30
D) 35
E) 25
@ans E
@idea
Cada persona se clasifica por dos criterios (sexo y carrera): se usa el **diagrama de Carroll**, donde filas y columnas suman sus totales.
@trad
Varones: $90 - 40 = 50$.

Varones que postulan a Ingeniería: $50 - 20 = 30$.

Total que postula a Ingeniería: 55. Entonces mujeres en Ingeniería: $55 - 30 = 25$.

| | Ingeniería | Otra carrera | Total |
|---|---|---|---|
| Varones | 30 | 20 | 50 |
| Mujeres | 25 | 15 | 40 |
| Total | 55 | 35 | 90 |

**Respuesta: 25 (E).** Comprobación: $25 + 15 = 40$ mujeres. La alternativa 15 son las mujeres que **no** postulan a Ingeniería.
