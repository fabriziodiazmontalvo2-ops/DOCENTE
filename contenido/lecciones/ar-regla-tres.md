@leccion ar-regla-tres
titulo: Regla de tres simple y compuesta
resumen: Aprenderás a decidir si una relación es directa o inversa, a resolver regla de tres simple y compuesta, y a manejar obras con cambio de personal y obreros de distinta eficiencia.
prerrequisitos: nv-proporcion, nv-fracciones

@examen
La UNCP casi siempre pregunta la regla de tres en forma de **obra**. Se repiten cuatro modelos:

- **Regla de tres compuesta** con obreros, días, horas diarias, obra y dificultad: se pide obreros, días u horas.
- **Dificultad o eficiencia distinta**: la segunda obra es «de doble dificultad» o los obreros son «de doble eficiencia».
- **Cambio de personal**: a mitad de la obra se retiran o se contratan obreros, o cambian las horas diarias. Se pide los días que faltan o la fracción que falta.
- **Regla de tres simple** (directa o inversa) como paso previo dentro de problemas más largos.

Lo que más puntos da: **ordenar los datos en una tabla** y usar siempre la misma constante $\dfrac{\text{obreros}\cdot\text{días}\cdot\text{horas}}{\text{obra}\cdot\text{dificultad}}$.

@teoria Magnitudes directa e inversamente proporcionales
Dos magnitudes son **directamente proporcionales (DP)** si al aumentar una, la otra aumenta en la misma proporción: su **cociente** es constante. Son **inversamente proporcionales (IP)** si al aumentar una, la otra disminuye en la misma proporción: su **producto** es constante.

| Relación | Ejemplo | Constante |
|---|---|---|
| DP | kilos de papa y precio | $\dfrac{\text{precio}}{\text{kilos}}$ |
| IP | obreros y días para la misma obra | $\text{obreros}\times\text{días}$ |
| IP | velocidad y tiempo para la misma distancia | $\text{velocidad}\times\text{tiempo}$ |

> **Ejemplo:** 3 kg de papa cuestan S/ 9 y 6 kg cuestan S/ 18: el cociente $\dfrac{9}{3} = \dfrac{18}{6} = 3$ no cambia (DP). Si 4 obreros tardan 12 días y 8 obreros tardan 6 días, el producto $4 \cdot 12 = 8 \cdot 6 = 48$ no cambia (IP).

> **Ojo:** pregúntate siempre: «si una aumenta, ¿la otra aumenta o disminuye?». No decidas por la palabra «más» sola.

@teoria Regla de tres simple directa
Hay tres datos y uno por hallar. Si las magnitudes son DP, se **multiplica en cruz**:

$$\begin{array}{ccc} a & \to & b \\ c & \to & x \end{array} \qquad x = \frac{b \cdot c}{a}$$

> **Ejemplo:** un auto recorre 156 km en 3 horas. En 5 horas (misma velocidad) recorre $x = \dfrac{156 \cdot 5}{3} = 260$ km.

> **Truco:** busca primero el **valor de la unidad**: 156 km en 3 h son 52 km por hora; en 5 h son $52 \cdot 5 = 260$ km.

@teoria Regla de tres simple inversa
Si las magnitudes son IP, el **producto** de cada caso es igual: se multiplica en línea.

$$a \cdot b = c \cdot x \qquad\Rightarrow\qquad x = \frac{a \cdot b}{c}$$

> **Ejemplo:** 8 obreros terminan una obra en 21 días. Con 12 obreros del mismo rendimiento: $8 \cdot 21 = 12 \cdot x \Rightarrow x = 14$ días.

> **Ojo:** el error típico es resolver en cruz una relación inversa. Con 12 obreros (más obreros) los días tienen que **bajar**; si tu resultado sube, te equivocaste de relación.

@teoria Regla de tres compuesta: método de las rayas
Aparece cuando hay **tres o más magnitudes**. Se ordena en una tabla: arriba el caso 1, abajo el caso 2 con la incógnita $x$. Para cada magnitud se compara **solo con la magnitud de $x$**: si es DP se pone el signo $-$ arriba... Para no confundirte, usa esta versión equivalente y segura:

- Las magnitudes **DP con $x$** pasan a la fracción **tal como están** (caso 2 arriba o abajo según el lado de $x$).
- Las **IP con $x$** se **invierten**.

El resultado se resume en la regla de las rayas: $x$ se calcula **multiplicando el dato de $x$ por las fracciones** que salen de cada magnitud (la IP se voltea).

> **Ejemplo:** 6 obreros hacen 40 m de zanja en 10 días. ¿Cuántos días necesitan 8 obreros para 80 m?
> Los **días** son IP con obreros (más obreros, menos días) y DP con la obra (más obra, más días):
> $$x = 10 \cdot \underbrace{\frac{6}{8}}_{\text{obreros (IP)}} \cdot \underbrace{\frac{80}{40}}_{\text{obra (DP)}} = 10 \cdot \frac{3}{4} \cdot 2 = 15 \text{ días}$$

@teoria Obras: la constante obreros·días·horas
Una forma más rápida es juntar todo en una sola igualdad. Lo que **trabaja** es proporcional a lo que **se hace**:

$$\frac{\text{obreros}\cdot\text{días}\cdot\text{horas diarias}}{\text{obra}\cdot\text{dificultad}} = \text{constante}$$

Se escribe el caso 1 igual al caso 2 y se despeja la incógnita. No hace falta decidir DP o IP uno por uno.

| Magnitud | Va arriba (lo que trabaja) | Va abajo (lo que se hace) |
|---|---|---|
| Obreros, máquinas | sí | |
| Días, horas diarias | sí | |
| Eficiencia o rendimiento | sí | |
| Obra (metros, m², carpetas) | | sí |
| Dificultad, «resistencia» del terreno | | sí |

> **Ejemplo:** 10 obreros, 8 h diarias, 12 días hacen 100 m. ¿Cuántos días necesitan 15 obreros, 6 h diarias, para 150 m?
> $$\frac{10 \cdot 12 \cdot 8}{100} = \frac{15 \cdot x \cdot 6}{150} \Rightarrow 9{,}6 = 0{,}6x \Rightarrow x = 16 \text{ días}$$

> **Recuerda:** «de doble dificultad» multiplica por 2 el denominador del caso correspondiente; «de doble eficiencia» multiplica por 2 el numerador del caso correspondiente.

@teoria Cambio de personal a mitad de obra
Cuando a mitad de la obra se retira o se contrata personal, la obra se parte en **dos tramos**. Trabaja con la **fracción de obra**:

1. Calcula qué fracción se hizo en el primer tramo: $\dfrac{\text{días trabajados}}{\text{días totales previstos}}$ (si el ritmo es el programado).
2. Lo que falta es $1 - \text{fracción hecha}$.
3. Aplica la constante al tramo que falta con el nuevo personal u horas.

> **Ejemplo:** 20 obreros harían una obra en 30 días. A los 10 días se retiran 5 obreros. Se hizo $\dfrac{10}{30} = \dfrac{1}{3}$ y falta $\dfrac{2}{3}$. Con 15 obreros: $\dfrac{20 \cdot 30}{1} = \dfrac{15 \cdot x}{2/3} \Rightarrow x = \dfrac{600 \cdot 2/3}{15} = 26{,}\overline{6}$ días más.

> **Truco:** piensa en **obrero·días** como una «bolsa» de trabajo. Una obra de 20 obreros por 30 días es una bolsa de 600 obrero·días; lo que ya se gastó se resta de la bolsa.

@teoria Eficiencias distintas
A veces los trabajadores no rinden igual. La solución es **convertir todo a una misma unidad de rendimiento**.

- «A es el triple de eficiente que B»: un A equivale a 3 B. Cuenta todos los obreros en «B equivalentes».
- «A hace la obra en 12 días y B en 20»: usa **rapidez**. A hace $\dfrac{1}{12}$ de la obra por día y B hace $\dfrac{1}{20}$. Si trabajan juntos, las rapideces **se suman**.

$$\text{rapidez} = \frac{1}{\text{días que tarda solo}} \qquad \text{juntos: } \frac{1}{t} = \frac{1}{t_A} + \frac{1}{t_B}$$

> **Ejemplo:** A hace una obra en 12 días y B en 24. Juntos hacen $\dfrac{1}{12} + \dfrac{1}{24} = \dfrac{3}{24} = \dfrac{1}{8}$ de la obra por día, y la terminan en 8 días.

@formulas
- DP: $\dfrac{a}{b}$ constante. IP: $a \cdot b$ constante.
- Regla de tres simple directa: $x = \dfrac{b\cdot c}{a}$. Inversa: $x = \dfrac{a\cdot b}{c}$.
- Obras: $\dfrac{O_1 D_1 H_1}{\text{obra}_1\ \text{dif}_1} = \dfrac{O_2 D_2 H_2}{\text{obra}_2\ \text{dif}_2}$ (la eficiencia va con los obreros).
- Cambio de personal: fracción hecha + fracción que falta $= 1$.
- Rapidez: $\dfrac{1}{t}$; juntos se suman. Un obrero de doble eficiencia cuenta como 2.

@errores
- Resolver en cruz una relación inversa (obreros y días) y obtener más días con más obreros.
- Olvidar la **dificultad** o la **eficiencia** y usar solo obreros, días y horas.
- Poner la dificultad arriba junto a los obreros. La dificultad va abajo con la obra.
- En el cambio de personal, aplicar la constante a toda la obra en vez de aplicarla a la **fracción que falta**.
- Sumar días en lugar de sumar rapideces cuando dos grupos trabajan juntos.

@ejemplo Regla de tres simple inversa
@q
Un tanque de agua en Huancayo se vacía con 4 bombas iguales en 18 horas. ¿En cuántas horas lo vaciarían 6 de esas bombas?
@idea
Se aplica **Regla de tres simple inversa**. Más bombas vacían el mismo tanque en menos tiempo: el producto bombas $\times$ horas no cambia.
@trad
Las bombas y las horas son IP. Iguala los productos:

$$4 \cdot 18 = 6 \cdot x \Rightarrow 72 = 6x \Rightarrow x = 12$$

**Respuesta: 12 horas.**
@fast
Si hay una vez y media más bombas ($6 = 1{,}5 \cdot 4$), el tiempo se divide entre 1,5: $18 \div 1{,}5 = 12$.

@ejemplo Regla de tres compuesta con constante
@q
Cinco máquinas embotelladoras, trabajando 6 horas diarias, llenan 1 200 botellas en un día. ¿Cuántas horas diarias necesitan 15 máquinas iguales para llenar 3 600 botellas en un día?
@idea
Se aplica **Obras: la constante obreros·días·horas**. Aquí no hay días (es el mismo día), así que la constante es máquinas $\cdot$ horas $/$ botellas. Las máquinas van arriba, las botellas abajo.
@trad
Iguala la constante de los dos casos:

$$\frac{5 \cdot 6}{1\,200} = \frac{15 \cdot x}{3\,600}$$

Calcula el lado izquierdo: $\dfrac{30}{1\,200} = \dfrac{1}{40}$. Entonces $\dfrac{15x}{3\,600} = \dfrac{1}{40}$ y $15x = 90$, de donde $x = 6$.

**Respuesta: 6 horas diarias.**
@fast
Las botellas se triplican ($3\,600 = 3 \cdot 1\,200$) y las máquinas también ($15 = 3 \cdot 5$). Lo que se triplica arriba y abajo se cancela: las horas no cambian, 6.

@ejemplo Cambio de personal a mitad de obra
@q
Dieciocho obreros pueden terminar una obra en 20 días. Después de 8 días de trabajo se contratan 6 obreros más del mismo rendimiento. ¿En cuántos días, contados desde el inicio, se termina la obra?
@idea
Se aplica **Cambio de personal a mitad de obra**. El dato que lo delata es «después de 8 días… se contratan». Se calcula la fracción hecha y luego la que falta con 24 obreros.
@trad
En 8 días, con el ritmo previsto, se hizo $\dfrac{8}{20} = \dfrac{2}{5}$ de la obra. Falta $\dfrac{3}{5}$.

Ahora hay $18 + 6 = 24$ obreros. Aplica la constante a la parte que falta (la obra completa equivale a $18 \cdot 20 = 360$ obrero·días):

$$24 \cdot x = 360 \cdot \frac{3}{5} = 216 \Rightarrow x = 9 \text{ días}$$

En total: $8 + 9 = 17$ días.

**Respuesta: 17 días.**
@fast
La obra es una bolsa de $18 \cdot 20 = 360$ obrero·días. Ya se gastaron $18 \cdot 8 = 144$ y quedan $216$. Con 24 obreros: $216 \div 24 = 9$ días. Total $8 + 9 = 17$.

@ejercicio
id: ar-regla-tres-e01
tema: ar-regla-tres
nivel: 1
diag: si
@q
Un comerciante de Huancayo compra 9 kg de queso por S/ 45. Si mantiene el mismo precio por kilo, ¿cuánto pagará por 14 kg?
@opts
A) S/ 63
B) S/ 65
C) S/ 70
D) S/ 72
E) S/ 81
@ans C
@idea
Se aplica **Regla de tres simple directa**. Más kilos cuestan más soles, y el precio por kilo es constante.
@pista
Halla primero cuánto cuesta 1 kg.
@trad
Las magnitudes son directamente proporcionales:

$$\frac{9}{45} = \frac{14}{x} \Rightarrow x = \frac{45 \cdot 14}{9} = 70$$

**Respuesta: S/ 70 (C).**
@fast
1 kg cuesta $45 \div 9 = 5$ soles. Entonces 14 kg cuestan $14 \cdot 5 = 70$ soles.

@ejercicio
id: ar-regla-tres-e02
tema: ar-regla-tres
nivel: 1
@q
Un bus de Huancayo a Lima, de 300 km, demora 5 horas a 60 km/h. Si el chofer aumenta su velocidad a 75 km/h, ¿cuántas horas demora el mismo recorrido?
@opts
A) 3 h
B) 4 h
C) 5 h
D) 6,25 h
E) 8 h
@ans B
@idea
Se aplica **Regla de tres simple inversa**. Con la misma distancia, a más velocidad hay menos tiempo: el producto velocidad $\times$ tiempo es constante.
@pista
Si la velocidad sube, el tiempo debe bajar.
@trad
Velocidad y tiempo son IP:

$$60 \cdot 5 = 75 \cdot x \Rightarrow x = \frac{300}{75} = 4$$

**Respuesta: 4 h (B).** La trampa 6,25 sale de resolver en cruz como si fueran directas.
@fast
La distancia es 300 km: tiempo $= \dfrac{300}{75} = 4$ h. No hace falta regla de tres.

@ejercicio
id: ar-regla-tres-e03
tema: ar-regla-tres
nivel: 2
diag: si
@q
Quince obreros, trabajando 8 horas diarias durante 12 días, construyen 360 m² de piso. ¿Cuántas horas diarias deben trabajar 9 obreros durante 20 días para construir 450 m² del mismo piso?
@opts
A) 6
B) 8
C) 9
D) 10
E) 12
@ans D
@idea
Se aplica **Obras: la constante obreros·días·horas**. Hay obreros, días, horas y obra: obreros, días y horas van arriba; los metros cuadrados van abajo.
@pista
Escribe $\dfrac{O \cdot D \cdot H}{\text{obra}}$ para cada caso e igualalos.
@trad
$$\frac{15 \cdot 12 \cdot 8}{360} = \frac{9 \cdot 20 \cdot x}{450}$$

El lado izquierdo vale $\dfrac{1\,440}{360} = 4$. Entonces $\dfrac{180x}{450} = 4$, así que $180x = 1\,800$ y $x = 10$.

**Respuesta: 10 horas (D).** Si se olvida el cambio de obra (450 en vez de 360) se obtiene 8, que es una alternativa trampa.
@fast
La constante es 4 horas-obrero-día por m². Para 450 m² se necesitan $450 \cdot 4 = 1\,800$ obrero·día·hora. Con $9 \cdot 20 = 180$ obrero·día: $1\,800 \div 180 = 10$ horas.

@ejercicio
id: ar-regla-tres-e04
tema: ar-regla-tres
nivel: 2
@q
Veinticuatro obreros terminan en 15 días, trabajando 6 horas diarias, una obra de dificultad 3. ¿En cuántos días terminarán 18 obreros, trabajando 8 horas diarias, otra obra de dificultad 4 y del mismo tamaño?
@opts
A) 20
B) 15
C) 18
D) 24
E) 30
@ans A
@idea
Se aplica **Obras: la constante obreros·días·horas**. La obra tiene el mismo tamaño, así que solo cambia la dificultad, que va abajo junto con la obra.
@pista
La obra es igual en los dos casos y se simplifica; queda la dificultad.
@trad
$$\frac{24 \cdot 15 \cdot 6}{3} = \frac{18 \cdot x \cdot 8}{4}$$

El lado izquierdo es $\dfrac{2\,160}{3} = 720$. El derecho es $\dfrac{144x}{4} = 36x$.

Entonces $36x = 720$ y $x = 20$.

**Respuesta: 20 días (A).** Si se olvida la dificultad se obtiene 15.
@fast
Cada obrero-día-hora vale lo mismo. La dificultad sube de 3 a 4, es decir $\dfrac{4}{3}$; los obreros bajan de 24 a 18 ($\dfrac{3}{4}$ de lo anterior) y las horas suben de 6 a 8 ($\dfrac{4}{3}$). Los días: $15 \cdot \dfrac{4}{3} \cdot \dfrac{4}{3} \cdot \dfrac{4}{3}\cdot\dfrac{3}{4}\cdot\dfrac{3}{4}\ldots$ es largo; mejor: $15 \cdot \dfrac{4}{3}\ (\text{dif}) \cdot \dfrac{24}{18}\ (\text{obreros}) \cdot \dfrac{6}{8}\ (\text{horas}) = 15 \cdot \dfrac{4}{3} \cdot \dfrac{4}{3} \cdot \dfrac{3}{4} = 20$.

@ejercicio
id: ar-regla-tres-e05
tema: ar-regla-tres
nivel: 2
@q
En una obra, un obrero experto rinde como 3 ayudantes. Cuatro expertos y 6 ayudantes terminan la obra en 10 días. ¿En cuántos días la terminarían 2 expertos y 9 ayudantes?
@opts
A) 8
B) 9
C) 10
D) 15
E) 12
@ans E
@idea
Se aplica **Eficiencias distintas**. Conviene contarlo todo en «ayudantes equivalentes»: cada experto vale 3 ayudantes, y luego se usa que obreros equivalentes $\times$ días es constante.
@pista
Convierte los expertos a ayudantes antes de comparar.
@trad
Primer grupo: $4 \cdot 3 + 6 = 18$ ayudantes equivalentes.

Segundo grupo: $2 \cdot 3 + 9 = 15$ ayudantes equivalentes.

Son IP con los días (misma obra): $18 \cdot 10 = 15 \cdot x \Rightarrow x = 12$.

**Respuesta: 12 días (E).**
@fast
Más personal equivalente, menos días. De 18 a 15 es $\dfrac{15}{18} = \dfrac{5}{6}$ del personal, así que los días son $\dfrac{6}{5}$ de 10: $10 \cdot \dfrac{6}{5} = 12$.

@ejercicio
id: ar-regla-tres-e06
tema: ar-regla-tres
nivel: 2
@q
Veinticuatro obreros pueden terminar una obra en 30 días. Después de 10 días se retiran 8 obreros. ¿En cuántos días, contados desde el inicio, se termina la obra?
@opts
A) 30
B) 36
C) 40
D) 45
E) 50
@ans C
@idea
Se aplica **Cambio de personal a mitad de obra**. El enunciado dice «después de 10 días se retiran»: la obra se parte en dos tramos y en el segundo trabajan menos obreros.
@pista
Halla qué fracción de la obra falta después de los 10 días.
@trad
En 10 días se hizo $\dfrac{10}{30} = \dfrac{1}{3}$ de la obra; falta $\dfrac{2}{3}$.

Quedan $24 - 8 = 16$ obreros. La obra completa son $24 \cdot 30 = 720$ obrero·días, y falta $720 \cdot \dfrac{2}{3} = 480$.

$$16 \cdot x = 480 \Rightarrow x = 30 \text{ días}$$

Total: $10 + 30 = 40$ días.

**Respuesta: 40 días (C).** La trampa 30 es solo la duración del segundo tramo.
@fast
Los obreros bajan a $\dfrac{16}{24} = \dfrac{2}{3}$, entonces el tiempo del trabajo que queda se multiplica por $\dfrac{3}{2}$. Lo que faltaba eran $20$ días de ritmo original y ahora son $20 \cdot \dfrac{3}{2} = 30$ días. Total $10 + 30 = 40$.

@ejercicio
id: ar-regla-tres-e07
tema: ar-regla-tres
nivel: 3
@q
Doce obreros, trabajando 8 horas diarias, pueden hacer una obra en 24 días. Después de 9 días de trabajo se decide terminar la obra 5 días antes de lo previsto. Para eso se contratan más obreros y se trabaja 6 horas diarias. ¿Cuántos obreros más se contrataron?
@opts
A) 9
B) 12
C) 15
D) 24
E) 36
@ans B
@idea
Se aplica **Cambio de personal a mitad de obra** junto con **Obras: la constante obreros·días·horas**. Cambian a la vez los obreros, las horas y el plazo; por eso se trabaja con la bolsa de obrero·hora·días.
@pista
El plazo total previsto era 24 días; el nuevo plazo es 19. ¿Cuántos días quedan después de los 9 trabajados?
@trad
Nuevo plazo total: $24 - 5 = 19$ días. Quedan $19 - 9 = 10$ días de trabajo.

La obra completa vale $12 \cdot 8 \cdot 24 = 2\,304$ obrero·hora·día. En 9 días se hizo $\dfrac{9}{24} = \dfrac{3}{8}$ y falta $\dfrac{5}{8}$:

$$2\,304 \cdot \frac{5}{8} = 1\,440$$

Con $n$ obreros, 6 horas y 10 días: $n \cdot 6 \cdot 10 = 1\,440 \Rightarrow n = 24$.

Había 12, así que se contratan $24 - 12 = 12$ obreros más.

**Respuesta: 12 (B).** La alternativa 24 es el total de obreros, no los que se contratan.
@fast
Lo que falta son $\dfrac{5}{8}$ de la obra: con el ritmo inicial serían $15$ días de 12 obreros y 8 horas. Ahora el plazo es 10 días (factor $\dfrac{15}{10} = 1{,}5$) y las horas bajan de 8 a 6 (factor $\dfrac{8}{6} = \dfrac{4}{3}$). Obreros: $12 \cdot 1{,}5 \cdot \dfrac{4}{3} = 24$. Se contratan 12.

@ejercicio
id: ar-regla-tres-e08
tema: ar-regla-tres
nivel: 3
@q
El obrero A haría solo una obra en 12 días y el obrero B la haría solo en 24 días. Trabajan juntos 4 días; entonces B se retira y entra el obrero C, que haría solo toda la obra en 8 días. ¿En cuántos días, contados desde el inicio, se termina la obra?
@opts
A) 4
B) 5
C) 6
D) 7
E) 8
@ans D
@idea
Se aplica **Eficiencias distintas**. Cada obrero se describe por su rapidez ($\dfrac{1}{\text{días}}$) y las rapideces de los que trabajan juntos se suman. Los datos «haría solo en…» delatan este método.
@pista
Halla qué fracción de la obra hacen A y B juntos en 4 días.
@trad
Rapideces: A hace $\dfrac{1}{12}$ por día, B hace $\dfrac{1}{24}$ y C hace $\dfrac{1}{8}$.

A y B juntos: $\dfrac{1}{12} + \dfrac{1}{24} = \dfrac{3}{24} = \dfrac{1}{8}$ por día. En 4 días hacen $\dfrac{4}{8} = \dfrac{1}{2}$.

Falta $\dfrac{1}{2}$. Entran A y C (B se retiró): $\dfrac{1}{12} + \dfrac{1}{8} = \dfrac{2 + 3}{24} = \dfrac{5}{24}$ por día.

Tiempo: $\dfrac{1/2}{5/24} = \dfrac{12}{5} = 2{,}4$ días.

Revisa: «se retira B y entra C» no retira a A. Pero verifica el enunciado: se retira B, así que continúan A y C.
