@leccion rm-planteo
titulo: Planteo de ecuaciones
resumen: Aprenderás a traducir un enunciado a ecuaciones y a resolver los problemas típicos (reparto, monedas, patas y cabezas) con métodos rápidos. Es el modelo de Razonamiento Matemático que más se repite en la UNCP.
prerrequisitos: nv-ecuaciones, nv-fracciones

@examen
En casi todos los exámenes de la UNCP hay una o dos preguntas de planteo. Se repiten estos modelos:

- **Una incógnita en una frase larga:** «un número aumentado en 6 iguala a…», «el peso es su tercera parte más 4 kg».
- **Dinero entre dos o tres personas:** suma dada, relación entre lo que tienen y una transferencia para igualarse.
- **Billetes o entradas de dos precios:** total de piezas y total de dinero; piden cuántas hay de una clase.
- **«Si doy… me sobra; si doy… me falta»:** reparto de lapiceros, caramelos o dinero.
- **Precios alternativos:** «por S/ 200 dan 6 más», que se resuelve con dos ecuaciones.

La clave es **no resolver con la cabeza**: define la incógnita, traduce frase por frase y recién ahí opera.

@teoria Del lenguaje común al lenguaje algebraico
Plantear es traducir. Lee la frase por partes y reemplaza cada palabra clave por su símbolo.

| Frase | Ecuación |
|---|---|
| El doble de un número | $2x$ |
| La tercera parte de $x$ | $\dfrac{x}{3}$ |
| $x$ excede en 5 a $y$ | $x - y = 5$, es decir $x = y + 5$ |
| $x$ es 5 más que $y$ | $x = y + 5$ |
| $x$ es tanto como $y$ | $x = y$ |
| $x$ es el doble de $y$ | $x = 2y$ |
| $x$ es 3 veces más que $y$ | $x = y + 3y = 4y$ |
| $x$ es a $y$ como 2 es a 3 | $\dfrac{x}{y} = \dfrac{2}{3}$, es decir $x = 2k,\ y = 3k$ |
| La suma de dos números es 40 | $x + y = 40$ |
| $x$ disminuido en 7 | $x - 7$ |
| 7 menos que $x$ | $x - 7$ |
| $x$ disminuido en su cuarta parte | $x - \dfrac{x}{4}$ |

> **Ejemplo:** «Un número aumentado en su mitad es 36» se escribe $x + \dfrac{x}{2} = 36$. Entonces $\dfrac{3x}{2} = 36$ y $x = 24$.

> **Ojo:** «$x$ es 3 veces más que $y$» es ambiguo en la vida diaria, pero el examen lo usa como $x = y + 3y$. En cambio «$x$ es 3 veces $y$» es $x = 3y$. Lee cuál de las dos dice el texto.

@teoria Pasos para resolver un problema
1. **Lee** todo el enunciado y subraya qué te piden.
2. **Define** la incógnita: «sea $x$ = lo que me piden» (casi siempre lo mejor es elegir como $x$ lo más pequeño o lo que menos veces se repite).
3. **Traduce** cada frase a una ecuación o a una expresión.
4. **Resuelve** la ecuación.
5. **Responde** lo que se pide (no siempre es $x$) y **comprueba** en el enunciado.

> **Ejemplo:** «El peso de Rosa es igual a su tercera parte más 4 kg. ¿Cuánto pesa?». Sea $x$ el peso: $x = \dfrac{x}{3} + 4$. Multiplica por 3: $3x = x + 12$, luego $2x = 12$ y $x = 6$ kg. Comprobación: $\dfrac{6}{3} + 4 = 6$. ✓.

@teoria Dos incógnitas: suma y diferencia
Muchos problemas dan **la suma** $S$ y **la diferencia** $D$ de dos cantidades:

$$x + y = S \qquad x - y = D \quad\Longrightarrow\quad x = \frac{S + D}{2},\qquad y = \frac{S - D}{2}$$

El mayor es la semisuma más la semidiferencia; el menor, la semisuma menos la semidiferencia.

> **Ejemplo:** dos hermanos tienen en total S/ 90 y uno tiene S/ 14 más que el otro. El mayor tiene $\dfrac{90 + 14}{2} = 52$ y el menor $\dfrac{90 - 14}{2} = 38$.

Cuando dan una **razón** («están en relación de 2 a 3»), usa una constante: $x = 2k$, $y = 3k$.

> **Ejemplo:** S/ 80 entre dos personas en razón 3 a 5: $3k + 5k = 80$, $k = 10$; reciben S/ 30 y S/ 50.

@teoria Dinero que se transfiere para igualarse
Si $A$ le da $m$ soles a $B$ y quedan **iguales**, entonces antes $A$ tenía $2m$ más que $B$:

$$A - m = B + m \quad\Longrightarrow\quad A - B = 2m$$

Con la suma total y esa diferencia se resuelve con la tarjeta anterior.

> **Ejemplo:** Ana y Beto tienen S/ 100 en total. Si Ana le da S/ 10 a Beto, quedan iguales. La diferencia era $2(10) = 20$: Ana tenía $\dfrac{100 + 20}{2} = 60$ y Beto 40.

> **Truco:** en «quedan iguales» cada uno termina con la mitad del total. Aquí cada uno termina con 50; Ana bajó de 60 a 50 y Beto subió de 40 a 50.

@teoria «Si doy… me sobra; si doy… me falta»
Hay $N$ objetos y $x$ personas. Si repartes $a$ a cada una sobran $s$; si repartes $b$ a cada una (con $b > a$) faltan $f$:

$$N = a x + s \qquad N = b x - f \quad\Longrightarrow\quad x = \frac{s + f}{b - a}$$

Se igualan los dos valores de $N$. El numerador es el **total de la diferencia** entre sobrante y faltante; el denominador es lo que **aumenta** el reparto por persona.

Si en los dos repartos sobra (o en los dos falta), se **restan**: $x = \dfrac{|s_1 - s_2|}{|b - a|}$.

> **Ejemplo:** con 3 caramelos a cada niño sobran 4; con 5 a cada niño faltan 6. Hay $x = \dfrac{4 + 6}{5 - 3} = 5$ niños y $N = 3(5) + 4 = 19$ caramelos. Comprueba: $5(5) - 6 = 19$. ✓.

@teoria Monedas, billetes y patas y cabezas: falsa suposición
Cuando hay **dos clases** de objetos, de los que sabes el total de piezas y el total de valor (dinero, patas), **supones que todos son de una clase**. La diferencia con el total real se reparte por el cambio que produce cada pieza.

$$\text{cantidad de la otra clase} = \frac{\text{valor total} - (\text{total de piezas}) \times (\text{valor de la clase supuesta})}{\text{diferencia de valores}}$$

> **Ejemplo (patas y cabezas):** en un corral hay 20 cabezas y 56 patas entre gallinas (2 patas) y cuyes (4 patas). Supón que todos son gallinas: $20 \times 2 = 40$ patas. Sobran $56 - 40 = 16$ patas. Cada cuy cambia 2 patas por 4, aporta 2 patas más: hay $\dfrac{16}{2} = 8$ cuyes y $12$ gallinas.

> **Ejemplo (billetes):** 15 billetes de S/ 10 y S/ 20 suman S/ 220. Si todos fueran de 10, serían S/ 150; faltan 70. Cada billete de 20 aporta 10 más: $\dfrac{70}{10} = 7$ billetes de S/ 20.

> **Recuerda:** si supones lo **mayor** y el total real es menor, cada cambio *resta*: el método funciona igual, pero con signo cambiado.

@teoria Métodos rápidos: rombo y cangrejo
**Método del rombo.** Es la falsa suposición en forma de esquema. Escribe en el rombo: arriba el mayor valor unitario $V_M$, abajo el menor $V_m$, a la izquierda el total de piezas $n$ y a la derecha el valor total $T$.

$$\text{cantidad de la clase menor} = \frac{V_M \cdot n - T}{V_M - V_m} \qquad \text{cantidad de la clase mayor} = \frac{T - V_m \cdot n}{V_M - V_m}$$

> **Ejemplo:** 30 cabezas, 84 patas: gallinas (2) y conejos (4). Conejos $= \dfrac{84 - 2(30)}{4 - 2} = 12$; gallinas $= \dfrac{4(30) - 84}{4 - 2} = 18$.

**Método del cangrejo (o de las operaciones inversas).** Se usa cuando el enunciado dice «pensé un número, lo multipliqué, le sumé… y obtuve…». Parte del resultado y **retrocede** con la operación contraria, en orden inverso: $+\leftrightarrow-$, $\times\leftrightarrow\div$.

> **Ejemplo:** «Pensé un número, lo dupliqué, le resté 4 y obtuve 18». Retrocede: $18 + 4 = 22$ y $22 \div 2 = 11$. El número es 11.

@formulas
- Suma y diferencia: $x = \dfrac{S + D}{2}$, $\; y = \dfrac{S - D}{2}$.
- «Quedan iguales» tras dar $m$: $A - B = 2m$.
- Sobra y falta: $x = \dfrac{s + f}{b - a}$ (si uno sobra y otro falta); $x = \dfrac{|s_1 - s_2|}{|b - a|}$ (si ambos sobran o ambos faltan).
- Rombo: clase menor $= \dfrac{V_M n - T}{V_M - V_m}$; clase mayor $= \dfrac{T - V_m n}{V_M - V_m}$.
- Razón $a : b$ $\Rightarrow$ $a k$ y $b k$.
- «Excede en», «es más que»: se **resta** el menor al mayor y se iguala al exceso.

@errores
- Escribir «$x$ excede en 5 a $y$» como $y = x + 5$ (se invierte el exceso).
- Plantear «el doble de $x$ aumentado en 3» como $2(x + 3)$ en lugar de $2x + 3$.
- Responder el valor de $x$ cuando el problema pide otra cosa (el total, el menor, el dinero de otro).
- En sobra y falta, **restar** $s - f$ en vez de sumarlos cuando uno sobra y el otro falta.
- En el rombo, dividir entre el total de piezas en vez de entre la diferencia de valores.
- Aplicar el cangrejo sin invertir también el **orden** de las operaciones.

@ejemplo Frases y una incógnita
@q
Si a un número se le suma su cuarta parte, se obtiene 45. ¿Cuál es ese número?
@idea
Se aplica **Del lenguaje común al lenguaje algebraico**: «se le suma su cuarta parte» se traduce como $x + \dfrac{x}{4}$. Hay una sola incógnita y una sola igualdad.
@trad
Sea $x$ el número. La frase dice:

$$x + \frac{x}{4} = 45$$

Multiplica todo por 4: $4x + x = 180$, es decir $5x = 180$.

Entonces $x = 36$. Comprueba: $36 + 9 = 45$. ✓.

**Respuesta: 36.**
@fast
$x + \dfrac{x}{4}$ equivale a $\dfrac{5}{4}$ del número. Entonces el número es $45 \times \dfrac{4}{5} = 36$. Cuando a $x$ le sumas o restas una fracción de sí mismo, trabaja con la fracción resultante.

@ejemplo Sobra y falta
@q
Una profesora de Huancayo reparte cuadernos entre sus alumnos. Si da 4 a cada uno, le sobran 9; si da 6 a cada uno, le faltan 11. ¿Cuántos cuadernos tiene?
@idea
Se aplica la tarjeta **«Si doy… me sobra; si doy… me falta»**. El delator es la pareja de frases «sobran» y «faltan» con dos repartos distintos. Hay que hallar primero el número de alumnos.
@trad
Sea $x$ el número de alumnos. El total de cuadernos se escribe de dos formas:

$$4x + 9 = 6x - 11$$

Pasa los términos: $9 + 11 = 6x - 4x$, entonces $20 = 2x$ y $x = 10$ alumnos.

Cuadernos: $4(10) + 9 = 49$. Comprueba con el otro reparto: $6(10) - 11 = 49$. ✓.

**Respuesta: 49 cuadernos.**
@fast
Alumnos $= \dfrac{\text{sobra} + \text{falta}}{\text{diferencia de reparto}} = \dfrac{9 + 11}{6 - 4} = 10$. Luego cuadernos $= 4(10) + 9 = 49$. No hace falta ni escribir la ecuación.

@ejemplo Patas y cabezas con el rombo
@q
En un criadero de Concepción hay gallinas y cuyes: 45 cabezas y 140 patas en total. ¿Cuántos cuyes hay?
@idea
Se aplica **Monedas, billetes y patas y cabezas**. Hay dos clases (gallinas con 2 patas, cuyes con 4), se conoce el total de cabezas y el total de patas. Es el caso típico de falsa suposición.
@trad
Supón que los 45 animales son gallinas: tendrían $45 \times 2 = 90$ patas.

Pero hay 140 patas: sobran $140 - 90 = 50$ patas.

Cada cuy en lugar de una gallina agrega $4 - 2 = 2$ patas. Entonces el número de cuyes es:

$$\frac{50}{2} = 25$$

Comprueba: 20 gallinas $\times 2 = 40$ y 25 cuyes $\times 4 = 100$; total 140 patas. ✓.

**Respuesta: 25 cuyes.**
@fast
Rombo con $V_M = 4$, $V_m = 2$, $n = 45$, $T = 140$. Cuyes (clase mayor) $= \dfrac{T - V_m n}{V_M - V_m} = \dfrac{140 - 90}{2} = 25$. Para descartar alternativas: las patas son pares y el total de patas es mayor que el doble de cabezas, así que hay más de 0 cuyes y menos de 45.

@ejercicio
id: rm-planteo-e01
nivel: 1
diag: si
@q
Un número excede en 12 a otro y la suma de ambos es 50. ¿Cuál es el número mayor?
@opts
A) 19
B) 25
C) 31
D) 38
E) 62
@ans C
@idea
Se aplica **Dos incógnitas: suma y diferencia**. «Excede en 12» da la diferencia y «la suma es 50» da la suma.
@pista
Mayor $=\dfrac{\text{suma} + \text{diferencia}}{2}$.
@trad
Sean $x$ el mayor e $y$ el menor: $x + y = 50$ y $x - y = 12$.

Suma las dos ecuaciones: $2x = 62$, luego $x = 31$. El menor es $50 - 31 = 19$.

**Respuesta: 31 (C).** El 19 es el menor; 38 resulta de restar $50 - 12$.
@fast
Mayor $= \dfrac{50 + 12}{2} = 31$.

@ejercicio
id: rm-planteo-e02
nivel: 1
@q
En una granja de Jauja hay pavos y cabras: 38 cabezas y 110 patas en total. ¿Cuántas cabras hay?
@opts
A) 17
B) 21
C) 19
D) 34
E) 16
@ans A
@idea
Dos clases de animales (2 y 4 patas), total de cabezas y total de patas: **falsa suposición** (tarjeta de monedas, billetes y patas y cabezas).
@trad
Supón que los 38 animales son pavos: $38 \times 2 = 76$ patas.

Sobran $110 - 76 = 34$ patas. Cada cabra aporta $4 - 2 = 2$ patas más que un pavo.

Cabras: $\dfrac{34}{2} = 17$. Pavos: $38 - 17 = 21$.

Comprueba: $21(2) + 17(4) = 42 + 68 = 110$. ✓.

**Respuesta: 17 (A).** El 21 es el número de pavos y el 34 son las patas «sobrantes».
@fast
Rombo: cabras $= \dfrac{110 - 2(38)}{4 - 2} = \dfrac{34}{2} = 17$.

@ejercicio
id: rm-planteo-e03
nivel: 2
@q
Una profesora reparte lapiceros entre sus alumnos. Si da 4 a cada uno le sobran 8, y si da 6 a cada uno le faltan 12. ¿Cuántos lapiceros tiene?
@opts
A) 32
B) 40
C) 52
D) 60
E) 48
@ans E
@idea
Aparecen «sobran» y «faltan» con dos repartos: tarjeta **«Si doy… me sobra; si doy… me falta»**. Primero se halla el número de alumnos y luego los lapiceros.
@trad
Sea $x$ el número de alumnos. El total de lapiceros es el mismo en ambos repartos:

$$4x + 8 = 6x - 12 \quad\Rightarrow\quad 20 = 2x \quad\Rightarrow\quad x = 10$$

Lapiceros: $4(10) + 8 = 48$. Comprueba: $6(10) - 12 = 48$. ✓.

**Respuesta: 48 (E).** Quien olvida sumar el sobrante obtiene 40; quien resta en vez de sumar obtiene 32.
@fast
Alumnos $= \dfrac{8 + 12}{6 - 4} = 10$ y lapiceros $= 4(10) + 8 = 48$.

@ejercicio
id: rm-planteo-e04
nivel: 2
diag: si
@q
Ana y Beto tienen juntos S/ 170. Si Ana le da S/ 20 a Beto, ambos quedan con la misma cantidad. ¿Cuántos soles tenía Ana?
@opts
A) 65
B) 85
C) 95
D) 105
E) 125
@ans D
@idea
«Le da… y quedan iguales» es la tarjeta **Dinero que se transfiere para igualarse**: antes la diferencia era el doble de lo transferido.
@pista
Si quedan iguales, ¿cuánto tiene cada uno al final?
@trad
Al final cada uno tiene la mitad del total: $\dfrac{170}{2} = 85$.

Ana dio S/ 20, luego antes tenía $85 + 20 = 105$. Beto tenía $85 - 20 = 65$.

Comprueba: $105 + 65 = 170$ y $105 - 20 = 85 = 65 + 20$. ✓.

**Respuesta: 105 (D).** El 85 es lo que queda a cada uno y el 65 es lo que tenía Beto.
@fast
Diferencia $= 2(20) = 40$. Ana $= \dfrac{170 + 40}{2} = 105$.

@ejercicio
id: rm-planteo-e05
nivel: 2
@q
Una cajera de un banco de Huancayo tiene 36 billetes entre los de S/ 10 y los de S/ 50, que suman S/ 920. ¿Cuántos billetes de S/ 10 tiene?
@opts
A) 14
B) 22
C) 18
D) 26
E) 20
@ans B
@idea
Dos clases de billetes con total de piezas y total de dinero: tarjeta **Monedas, billetes y patas y cabezas** (rombo).
@trad
Supón que los 36 billetes son de S/ 10: serían S/ 360. Faltan $920 - 360 = 560$ soles.

Cada billete de S/ 50 que reemplaza a uno de 10 aporta S/ 40 más. Billetes de 50: $\dfrac{560}{40} = 14$.

Billetes de S/ 10: $36 - 14 = 22$. Comprueba: $22(10) + 14(50) = 220 + 700 = 920$. ✓.

**Respuesta: 22 (B).** El 14 son los de S/ 50, otra respuesta posible si se lee mal la pregunta.
@fast
Rombo para la clase menor: $\dfrac{V_M n - T}{V_M - V_m} = \dfrac{50(36) - 920}{40} = \dfrac{880}{40} = 22$.

@ejercicio
id: rm-planteo-e06
nivel: 2
@q
Dos amigos tienen juntos S/ 80. La mitad de lo que tiene Luis es igual a la tercera parte de lo que tiene Rosa. ¿Cuántos soles tiene Rosa?
@opts
A) 32
B) 40
C) 48
D) 50
E) 60
@ans C
@idea
La frase «la mitad de… es igual a la tercera parte de…» es una igualdad que fija una **razón**: se usa una constante $k$ (tarjeta de suma y diferencia, caso razón).
@trad
Sean $L$ y $R$ lo que tienen. La condición es $\dfrac{L}{2} = \dfrac{R}{3} = k$, de donde $L = 2k$ y $R = 3k$.

La suma es 80: $2k + 3k = 80$, así $k = 16$.

Rosa tiene $3(16) = 48$ y Luis $2(16) = 32$. Comprueba: $\dfrac{32}{2} = 16 = \dfrac{48}{3}$. ✓.

**Respuesta: 48 (C).** El 32 es lo de Luis.
@fast
Quien tiene la **mitad** igual a la **tercera parte** tiene más: Rosa. La razón $L:R$ es $2:3$ (se invierten los denominadores). Rosa $= \dfrac{3}{5}(80) = 48$.

@ejercicio
id: rm-planteo-e07
nivel: 3
@q
A un obrero de una cantera de Junín le pagan S/ 60 por cada día que trabaja y le descuentan S/ 25 por cada día que falta. Después de 30 días recibió S/ 950. ¿Cuántos días faltó?
@opts
A) 8
B) 10
C) 12
D) 15
E) 20
@ans B
@idea
Hay dos clases de días (trabajado y faltado) con un total de 30 días: es **falsa suposición**, pero la clase «faltado» *resta* S/ 25 en lugar de sumar.
@trad
Supón que trabajó los 30 días: recibiría $30 \times 60 = 1\,800$.

Recibió 950; la diferencia es $1\,800 - 950 = 850$.

Cada día que faltó cambia $+60$ por $-25$: la diferencia es $60 + 25 = 85$ soles.

Días que faltó: $\dfrac{850}{85} = 10$. Entonces trabajó 20 días.

Comprueba: $20(60) - 10(25) = 1\,200 - 250 = 950$. ✓.

**Respuesta: 10 (B).** El 20 es el número de días que trabajó.
@fast
Rombo: $\dfrac{V_M n - T}{V_M - V_m}$ con $V_M = 60$ y $V_m = -25$: $\dfrac{60(30) - 950}{60 - (-25)} = \dfrac{850}{85} = 10$.

@ejercicio
id: rm-planteo-e08
nivel: 3
@q
Un grupo de amigos alquila un bus para ir de Huancayo a Tarma. Si cada uno aporta S/ 18, faltan S/ 30; si cada uno aporta S/ 22, sobran S/ 14. ¿Cuánto cuesta el alquiler?
@opts
A) 228
B) 198
C) 214
D) 242
E) 258
@ans A
@idea
Es **sobra y falta** pero con dinero: «faltan» y «sobran» con dos aportes distintos. Se halla el número de amigos y luego el costo, que es lo que se pide.
@pista
El costo es el mismo en los dos casos.
@trad
Sea $x$ el número de amigos y $C$ el costo:

$$C = 18x + 30 \qquad C = 22x - 14$$

Igualando: $18x + 30 = 22x - 14$, entonces $44 = 4x$ y $x = 11$ amigos.

Costo: $18(11) + 30 = 228$. Comprueba: $22(11) - 14 = 228$. ✓.

**Respuesta: 228 (A).** El 198 es $18 \times 11$ y el 242 es $22 \times 11$: olvidan el faltante o el sobrante.
@fast
Amigos $= \dfrac{30 + 14}{22 - 18} = 11$. Costo $= 18(11) + 30 = 228$.
