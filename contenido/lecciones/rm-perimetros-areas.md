@leccion rm-perimetros-areas
titulo: Perímetros y áreas de figuras compuestas y regiones sombreadas
resumen: Aprenderás a hallar perímetros de figuras escalonadas, a cercar terrenos con área máxima y a calcular regiones sombreadas por suma, diferencia y traslado, con cuadrados, círculos y semicírculos.
prerrequisitos: nv-fracciones, nv-proporcion

@examen
Es uno de los temas de Razonamiento Matemático que más aparece en la UNCP: en casi todos los exámenes hay una pregunta de región sombreada o de cercos. Se repiten estos modelos:

- **Fracción o porcentaje sombreado.** Un cuadrado con puntos medios unidos y alguna región pintada; piden qué fracción es del total, o la razón entre lo sombreado y lo no sombreado (2022-II, 2023, 2019-I, 2018-II).
- **Cercar un jardín.** «Con 54 m de cerca, ¿cuál es el área máxima?» o «el alambre se divide en dos cuadrados» (2023-I).
- **Perímetro de una figura compuesta o escalonada.** Casi siempre se resuelve sin medir cada tramo.
- **Círculos y semicírculos.** Regiones con $\pi$ en la respuesta, donde hay que trasladar un trozo para formar una figura conocida.

La idea central es siempre la misma: **no calcules lo difícil; transforma la figura en otra más fácil.**

@teoria Perímetros y áreas básicos
El **perímetro** es la longitud del contorno; el **área** es la medida de la superficie. Estas son las fórmulas que debes tener a la mano:

| Figura | Perímetro | Área |
|---|---|---|
| Cuadrado de lado $a$ | $4a$ | $a^2$ |
| Rectángulo $a \times b$ | $2(a+b)$ | $ab$ |
| Triángulo (base $b$, altura $h$) | suma de lados | $\dfrac{bh}{2}$ |
| Trapecio (bases $B$, $b$; altura $h$) | suma de lados | $\dfrac{(B+b)h}{2}$ |
| Círculo de radio $r$ | $2\pi r$ | $\pi r^2$ |
| Semicírculo de radio $r$ | arco $\pi r$ (más el diámetro $2r$ si se pide el contorno completo) | $\dfrac{\pi r^2}{2}$ |

> **Ejemplo:** un círculo de radio 5 cm tiene perímetro $2\pi\cdot 5 = 10\pi$ cm y área $\pi\cdot 5^2 = 25\pi$ cm². Un semicírculo del mismo radio tiene arco $5\pi$ cm y área $12{,}5\pi$ cm².

> **Ojo:** el perímetro se mide en cm, m, ...; el área, en cm², m², ... Si cambian las unidades, el área cambia con el **cuadrado** del factor.

@teoria Figuras escalonadas: el perímetro del rectángulo envolvente
Una figura formada solo por ángulos rectos y escalones tiene el **mismo perímetro que el rectángulo que la encierra**. Los tramos horizontales de los escalones suman el ancho total y los verticales suman el alto total.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[6,1],"D":[4,1],"E":[4,3],"G":[2,3],"H":[2,4],"I":[0,4]},"seg":[["A","B"],["B","C"],["C","D"],["D","E"],["E","G"],["G","H"],["H","I"],["I","A"]],"fill":[["A","B","C","D","E","G","H","I"]],"len":[["A","B","6"],["A","I","4"]],"w":260}

> **Ejemplo:** la figura escalonada tiene 6 de ancho total y 4 de alto total. Su perímetro es $2(6 + 4) = 20$, aunque nadie te dé las medidas de cada escalón.

Esto vale cuando todos los escalones «bajan» en la misma dirección (la figura es monótona). Si hay un hueco o una entrada hacia adentro, sí cambia el perímetro.

> **Truco:** para figuras con **entrantes** (rectángulo al que se le quita una esquina cuadrada), el perímetro también es el del rectángulo completo; si el hueco está en el medio de un lado, súmale los dos lados del hueco que quedan hacia adentro.

@teoria Cercos y áreas máximas
Cuando se tiene una longitud fija de cerca y se quiere cercar el mayor terreno, el rectángulo de mayor área es el que **se parece más a un cuadrado**.

| Lados de un rectángulo con perímetro 54 m | Área |
|---|---|
| $10 \times 17$ | 170 |
| $12 \times 15$ | 180 |
| $13 \times 14$ | 182 |
| $13{,}5 \times 13{,}5$ | **182,25** |

Con perímetro $P$ el área máxima es $\left(\dfrac{P}{4}\right)^2$.

**Si uno de los lados es un muro** (no necesita cerca), la cerca cubre solo tres lados: dos de largo $x$ y uno de largo $L$, con $2x + L = P$. El área $xL$ es máxima cuando **el lado paralelo al muro mide el doble de cada lado perpendicular**: $L = 2x$.

> **Ejemplo:** con 40 m de malla y un muro: $2x + L = 40$ y $L = 2x$, entonces $4x = 40$, $x = 10$ y $L = 20$. Área máxima: $10 \cdot 20 = 200$ m².

> **Recuerda:** la regla «dos números con **suma fija** tienen **producto máximo** cuando son iguales» se explica en la lección de máximos y mínimos. Aquí la usas con el perímetro.

@teoria Áreas por suma y por diferencia
Para una región sombreada tienes dos caminos:

- **Por suma:** divide la región en partes conocidas y suma sus áreas.
- **Por diferencia:** calcula el área de la figura completa y resta lo que **no** está sombreado. Es el camino más rápido cuando lo que no se pinta es un círculo, un triángulo o un cuadrado.

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[10,8],"D":[0,8],"E":[2,2],"G":[8,2],"H":[8,6],"I":[2,6]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["E","G"],["G","H"],["H","I"],["I","E"]],"fill":[["A","B","C","D"]],"shade":[["E","G","H","I"]],"len":[["A","B","10 m"],["B","C","8 m"],["E","G","6 m"],["G","H","4 m"]],"w":300}

> **Ejemplo:** el rectángulo exterior mide $10 \times 8 = 80$ y el rectángulo interior sombreado mide $6 \times 4 = 24$. La franja clara que rodea al rectángulo sombreado tiene área $80 - 24 = 56$ m².

Cuando piden **fracción o porcentaje**, expresa todo como parte del área total.

- **Puntos medios.** Si unes los puntos medios de los cuatro lados de un cuadrado, el cuadrado que se forma tiene **la mitad** del área. Si repites el proceso, cada nuevo cuadrado tiene la mitad del anterior: $\dfrac12,\ \dfrac14,\ \dfrac18,\dots$
- **Mediana de un triángulo.** Divide el área en dos partes iguales.

> **Ejemplo:** en un cuadrado de 8 cm de lado (área 64), el cuadrado de puntos medios tiene 32 cm², y el siguiente 16 cm².

@teoria Traslado de regiones, círculos y semicírculos
**Traslado:** cuando una parte de la región sombreada «encaja» exactamente en un hueco de la figura, se **mueve mentalmente** esa parte y la región se convierte en un rectángulo o un cuadrado. Así no hace falta calcular áreas curvas.

> **Ejemplo:** un rectángulo de 8 m por 4 m al que se le quita un semicírculo de diámetro 4 m de un lado y se le añade otro igual en el lado opuesto tiene **la misma área** que el rectángulo: $8\cdot 4 = 32$ m². Lo que sale rellena exactamente lo que entra.

Con círculos y semicírculos:

- La suma de **dos semicírculos iguales** es un círculo completo.
- Si un círculo está inscrito en un cuadrado de lado $a$, su radio es $\dfrac{a}{2}$ y el área de las **cuatro esquinas** es $a^2 - \pi\left(\dfrac{a}{2}\right)^2$.
- **Lúnulas de Hipócrates:** en un triángulo rectángulo, si se dibujan semicírculos sobre los tres lados, las dos «lunas» que quedan fuera del semicírculo de la hipotenusa suman exactamente el **área del triángulo**. Es una consecuencia de $a^2 + b^2 = c^2$.

> **Ejemplo:** un cuadrado de lado 10 tiene el círculo inscrito de radio 5. Las cuatro esquinas suman $100 - 25\pi$.

> **Ojo:** al pasar de $r$ al área, $\pi$ **se queda sin multiplicar**. Si las alternativas traen $\pi$, no uses 3,14 hasta el final.

@formulas
- Cuadrado: $P = 4a$, $A = a^2$. Rectángulo: $P = 2(a+b)$, $A = ab$.
- Triángulo: $A = \dfrac{bh}{2}$. Trapecio: $A = \dfrac{(B+b)h}{2}$.
- Círculo: $P = 2\pi r$, $A = \pi r^2$. Semicírculo: arco $\pi r$, $A = \dfrac{\pi r^2}{2}$.
- Figura escalonada monótona: perímetro $= 2(\text{ancho total} + \text{alto total})$.
- Cerca de perímetro $P$ (4 lados): área máxima $\left(\dfrac{P}{4}\right)^2$. Con un muro: $L = 2x$, y $4x = P$.
- Cuadrado de puntos medios: área $=\dfrac12$ del anterior.
- Región sombreada $=$ total $-$ no sombreada.
- Lúnulas de Hipócrates: suma de las dos lunas $=$ área del triángulo rectángulo.

@errores
- Medir los escalones uno por uno cuando basta el rectángulo envolvente.
- Con 54 m de cerca, hallar $54 \div 4 = 13{,}5$ y dar **ese** número como área (es el lado).
- En el cerco con muro, usar el perímetro completo $2(x + L)$ en vez de $2x + L$.
- En el perímetro de un semicírculo, olvidar el diámetro (o añadirlo cuando el enunciado no lo pide).
- Confundir el perímetro de la figura con la suma de perímetros de sus partes: los lados compartidos **no** cuentan.
- Calcular fracciones sombreadas dividiendo entre el área de la parte equivocada: se divide entre el **total**, salvo que pidan la razón con lo no sombreado.
- Dar el resultado con $\pi \approx 3{,}14$ cuando las alternativas traen $\pi$ sin evaluar.

@ejemplo De la teoría al ejercicio: cerco con muro
@q
Un agricultor de Huancayo cuenta con 48 m de malla para cercar un corral rectangular que se apoya en un muro: el lado del muro no se cerca. ¿Qué dimensiones dan el área máxima y cuál es esa área?
@idea
La malla cubre tres lados, no cuatro: se aplica la tarjeta **Cercos y áreas máximas**, caso con muro. La frase «el lado del muro no se cerca» es la pista.
@trad
Sea $x$ el lado perpendicular al muro (dos lados) y $L$ el lado paralelo al muro. Con la malla: $2x + L = 48$, de donde $L = 48 - 2x$.

El área es $A = x(48 - 2x)$. Prueba valores: $x = 10 \Rightarrow 10\cdot 28 = 280$; $x = 12 \Rightarrow 12\cdot 24 = 288$; $x = 14 \Rightarrow 14\cdot 20 = 280$.

El máximo está en $x = 12$, con $L = 24$.

**Respuesta: 12 m por 24 m, con área máxima de 288 m².**
@fast
En el cerco con muro, el lado paralelo mide el doble: $L = 2x$. Entonces $2x + 2x = 48$, $x = 12$, $L = 24$ y $A = 12 \cdot 24 = 288$ m².

@ejemplo De la teoría al ejercicio: fracción sombreada por diferencia
@q
ABCD es un cuadrado de 12 cm de lado. M es el punto medio de BC y N es el punto medio de CD. ¿Qué fracción del cuadrado es el triángulo AMN sombreado?

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"C":[12,12],"D":[0,12],"M":[12,6],"N":[6,12]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","M"],["M","N"],["N","A"]],"shade":[["A","M","N"]],"len":[["A","B","12 cm"]],"w":280}
@idea
La región sombreada no es una figura «cómoda»: se usa la tarjeta **Áreas por suma y por diferencia**. Al cuadrado completo se le restan los tres triángulos rectángulos que quedan afuera.
@trad
Área del cuadrado: $12 \cdot 12 = 144$.

Triángulos que se restan (todos rectángulos):

- ABM: base 12, altura 6. Área $\dfrac{12\cdot 6}{2} = 36$.
- ADN: base 12, altura 6. Área $36$.
- MCN: catetos 6 y 6. Área $\dfrac{6\cdot 6}{2} = 18$.

Área sombreada: $144 - (36 + 36 + 18) = 54$.

Fracción: $\dfrac{54}{144} = \dfrac{3}{8}$.

**Respuesta: $\dfrac{3}{8}$ del cuadrado.**
@fast
Con lado 1: los dos triángulos grandes valen $\dfrac12 \cdot \dfrac12 = \dfrac14$ cada uno y el pequeño $\dfrac12\cdot\dfrac12\cdot\dfrac12 = \dfrac18$. Lo no sombreado es $\dfrac14 + \dfrac14 + \dfrac18 = \dfrac58$ y lo sombreado, $1 - \dfrac58 = \dfrac38$.

@ejemplo De la teoría al ejercicio: traslado de semicírculos
@q
La figura es un rectángulo de 8 m por 4 m. Del lado izquierdo se quita un semicírculo de diámetro 4 m (hacia adentro) y al lado derecho se le agrega otro semicírculo igual (hacia afuera). Halla el área y el perímetro de la figura.

@fig {"t":"geo","nolab":["E", "G"],"pts":{"A":[0,0],"B":[8,0],"C":[8,4],"D":[0,4],"E":[0,2],"G":[8,2],"_r0":[8,0],"_r1":[8.445,0.05],"_r2":[8.868,0.198],"_r3":[9.247,0.436],"_r4":[9.564,0.753],"_r5":[9.802,1.132],"_r6":[9.95,1.555],"_r7":[10,2],"_r8":[9.95,2.445],"_r9":[9.802,2.868],"_r10":[9.564,3.247],"_r11":[9.247,3.564],"_r12":[8.868,3.802],"_r13":[8.445,3.95],"_r14":[8,4],"_q0":[0,4],"_q1":[0.445,3.95],"_q2":[0.868,3.802],"_q3":[1.247,3.564],"_q4":[1.564,3.247],"_q5":[1.802,2.868],"_q6":[1.95,2.445],"_q7":[2,2],"_q8":[1.95,1.555],"_q9":[1.802,1.132],"_q10":[1.564,0.753],"_q11":[1.247,0.436],"_q12":[0.868,0.198],"_q13":[0.445,0.05],"_q14":[0,0]},"arc":[{"c":"G","r":2,"a0":-90,"a1":90},{"c":"E","r":2,"a0":-90,"a1":90}],"seg":[["A","B"],["C","D"],["A","D","dash"]],"fill":[["A","B","_r0","_r1","_r2","_r3","_r4","_r5","_r6","_r7","_r8","_r9","_r10","_r11","_r12","_r13","_r14","C","D","_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12","_q13","_q14"]],"len":[["A","B","8 m"],["B","C","4 m"]],"w":320,"cap":"Rectángulo con un semicírculo que sale y otro que entra"}
@idea
Es el caso de **traslado** de la tarjeta **Traslado de regiones, círculos y semicírculos**: lo que se agrega a la derecha es igual a lo que se quita a la izquierda. El perímetro, en cambio, sí cambia: hay que sumar los dos arcos.
@trad
**Área.** El semicírculo que sale es idéntico al que entra, así que el área es la del rectángulo: $8\cdot 4 = 32$ m².

**Perímetro.** Recorre el contorno: lado de arriba 8 m, lado de abajo 8 m, un arco de semicírculo a la derecha y otro a la izquierda.

Cada arco mide $\pi r = \pi \cdot 2 = 2\pi$ m. Los dos arcos suman $4\pi$ m.

$$P = 8 + 8 + 4\pi = 16 + 4\pi \text{ m}$$

**Respuesta: área 32 m²; perímetro $(16 + 4\pi)$ m.**
@fast
Los dos arcos juntos forman una circunferencia entera de radio 2: $2\pi \cdot 2 = 4\pi$. Los lados rectos que quedan son los dos de 8 m.

@ejercicio
id: rm-perimetros-areas-e01
nivel: 1
diag: si
@q
Un terreno escalonado de Chilca tiene la forma de la figura: 10 m de ancho total en la base y 6 m de alto total en el lado izquierdo. Todos los ángulos son rectos. ¿Cuántos metros de cerca se necesitan para rodearlo completamente?

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[10,2],"D":[7,2],"E":[7,4],"G":[4,4],"H":[4,6],"I":[0,6]},"seg":[["A","B"],["B","C"],["C","D"],["D","E"],["E","G"],["G","H"],["H","I"],["I","A"]],"fill":[["A","B","C","D","E","G","H","I"]],"len":[["A","B","10 m"],["A","I","6 m"]],"w":300}
@opts
A) 26
B) 32
C) 36
D) 40
E) 60
@ans B
@idea
Figura con escalones de ángulos rectos: se aplica la tarjeta **Figuras escalonadas**. El perímetro es el del rectángulo que la envuelve y no hace falta medir cada escalón.
@trad
Los tramos horizontales del contorno suman el ancho total: 10 m abajo y 10 m arriba (entre la parte alta y los escalones).

Los tramos verticales suman el alto total: 6 m a la izquierda y 6 m a la derecha (entre todos los escalones).

$$P = 2(10 + 6) = 32$$

**Respuesta: 32 m (B).** La alternativa 60 es el área del rectángulo envolvente, no el perímetro.
@fast
Reemplaza la figura por el rectángulo de 10 por 6 que la encierra: perímetro $= 2 \cdot 16 = 32$.

@ejercicio
id: rm-perimetros-areas-e02
nivel: 1
@q
Un parque tiene la forma de un rectángulo de 8 m por 4 m con un semicírculo sobre el lado de 4 m, como muestra la figura. ¿Cuál es el perímetro del parque?

@fig {"t":"geo","nolab":["O"],"pts":{"A":[0,0],"D":[0,4],"_s0":[8,0],"_s1":[8.39,0.038],"_s2":[8.765,0.152],"_s3":[9.111,0.337],"_s4":[9.414,0.586],"_s5":[9.663,0.889],"_s6":[9.848,1.235],"_s7":[9.962,1.61],"_s8":[10,2],"_s9":[9.962,2.39],"_s10":[9.848,2.765],"_s11":[9.663,3.111],"_s12":[9.414,3.414],"_s13":[9.111,3.663],"_s14":[8.765,3.848],"_s15":[8.39,3.962],"_s16":[8,4],"B":[8,0],"C":[8,4],"O":[8,2]},"seg":[["B","C","dash"],["A","B"],["C","D"],["D","A"]],"arc":[{"c":"O","r":2,"a0":-90,"a1":90}],"fill":[["A","_s0","_s1","_s2","_s3","_s4","_s5","_s6","_s7","_s8","_s9","_s10","_s11","_s12","_s13","_s14","_s15","_s16","D"]],"len":[["A","B","8 cm"],["B","C","4 cm"]],"w":320}
@opts
A) $24 + 2\pi$
B) $20 + 4\pi$
C) $20 + 2\pi$
D) $20 + \pi$
E) $24 + 4\pi$
@ans C
@idea
Perímetro de una figura compuesta: se recorre solo el **contorno exterior**. El lado de 4 m donde se apoya el semicírculo no forma parte del contorno; en su lugar va el arco (tarjeta **Perímetros y áreas básicos**).
@trad
Lados rectos del contorno: $8 + 8 + 4 = 20$ m (el otro lado de 4 m se reemplaza por el arco).

Arco del semicírculo: el diámetro es 4 m, entonces $r = 2$ y el arco mide $\pi r = 2\pi$ m.

$$P = 20 + 2\pi$$

**Respuesta: $20 + 2\pi$ m (C).** La alternativa $24 + 2\pi$ cuenta también el lado de 4 m que ya no está.

@ejercicio
id: rm-perimetros-areas-e03
nivel: 2
diag: si
@q
Un jardinero de Huancayo cuenta con 54 m de cerca para rodear un jardín rectangular. ¿Cuál es el área máxima, en m², que puede cercar?
@opts
A) 168
B) 180
C) 182
D) 182,25
E) 189
@ans D
@idea
Cerco con perímetro fijo de cuatro lados: el área máxima se logra con el cuadrado (tarjeta **Cercos y áreas máximas**). Dato clave: «área máxima».
@trad
El perímetro es 54 m, así que cada lado del cuadrado mide $\dfrac{54}{4} = 13{,}5$ m.

$$A = 13{,}5^2 = 182{,}25 \text{ m}^2$$

Para comprobar, un rectángulo cualquiera con el mismo perímetro, como $13 \times 14$, da $182$, que es menor.

**Respuesta: 182,25 (D).** La alternativa 182 sale de redondear los lados a números enteros.
@fast
Área máxima $= \left(\dfrac{P}{4}\right)^2 = \left(\dfrac{54}{4}\right)^2 = \dfrac{2\,916}{16} = 182{,}25$.

@ejercicio
id: rm-perimetros-areas-e04
nivel: 2
@q
En un cuadrado de 8 cm de lado se inscribe un círculo, como muestra la figura. ¿Cuál es el área de la región sombreada (las cuatro esquinas), en cm²?

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,8],"D":[0,8],"O":[4,4],"_c0_0":[0,4],"_c0_1":[0.049,3.374],"_c0_2":[0.196,2.764],"_c0_3":[0.436,2.184],"_c0_4":[0.764,1.649],"_c0_5":[1.172,1.172],"_c0_6":[1.649,0.764],"_c0_7":[2.184,0.436],"_c0_8":[2.764,0.196],"_c0_9":[3.374,0.049],"_c0_10":[4,0],"_c1_0":[4,0],"_c1_1":[4.626,0.049],"_c1_2":[5.236,0.196],"_c1_3":[5.816,0.436],"_c1_4":[6.351,0.764],"_c1_5":[6.828,1.172],"_c1_6":[7.236,1.649],"_c1_7":[7.564,2.184],"_c1_8":[7.804,2.764],"_c1_9":[7.951,3.374],"_c1_10":[8,4],"_c2_0":[8,4],"_c2_1":[7.951,4.626],"_c2_2":[7.804,5.236],"_c2_3":[7.564,5.816],"_c2_4":[7.236,6.351],"_c2_5":[6.828,6.828],"_c2_6":[6.351,7.236],"_c2_7":[5.816,7.564],"_c2_8":[5.236,7.804],"_c2_9":[4.626,7.951],"_c2_10":[4,8],"_c3_0":[4,8],"_c3_1":[3.374,7.951],"_c3_2":[2.764,7.804],"_c3_3":[2.184,7.564],"_c3_4":[1.649,7.236],"_c3_5":[1.172,6.828],"_c3_6":[0.764,6.351],"_c3_7":[0.436,5.816],"_c3_8":[0.196,5.236],"_c3_9":[0.049,4.626],"_c3_10":[0,4]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"circ":[{"c":"O","r":4}],"shade":[["A","_c0_0","_c0_1","_c0_2","_c0_3","_c0_4","_c0_5","_c0_6","_c0_7","_c0_8","_c0_9","_c0_10"],["B","_c1_0","_c1_1","_c1_2","_c1_3","_c1_4","_c1_5","_c1_6","_c1_7","_c1_8","_c1_9","_c1_10"],["C","_c2_0","_c2_1","_c2_2","_c2_3","_c2_4","_c2_5","_c2_6","_c2_7","_c2_8","_c2_9","_c2_10"],["D","_c3_0","_c3_1","_c3_2","_c3_3","_c3_4","_c3_5","_c3_6","_c3_7","_c3_8","_c3_9","_c3_10"]],"len":[["A","B","8 cm"]],"w":280}
@opts
A) $64 - 4\pi$
B) $32 - 8\pi$
C) $64 - 8\pi$
D) $16\pi$
E) $64 - 16\pi$
@ans E
@idea
La región sombreada es lo que sobra al quitar el círculo del cuadrado: se usa **área por diferencia** (tarjeta **Áreas por suma y por diferencia**). El círculo inscrito tiene como diámetro el lado del cuadrado.
@trad
Área del cuadrado: $8^2 = 64$.

El diámetro del círculo es 8, así que $r = 4$ y su área es $\pi \cdot 4^2 = 16\pi$.

$$\text{Sombreada} = 64 - 16\pi$$

**Respuesta: $64 - 16\pi$ cm² (E).** La alternativa $64 - 8\pi$ sale de usar $r = 4$ pero olvidar el cuadrado de $r$.
@fast
Con lado $a$: esquinas $= a^2 - \pi\left(\dfrac a2\right)^2 = a^2\left(1 - \dfrac{\pi}{4}\right)$. Con $a = 8$: $64 - 16\pi$.

@ejercicio
id: rm-perimetros-areas-e05
nivel: 2
@q
Con 60 m de malla se quiere cercar un campo rectangular junto a un muro de adobe, de modo que el lado del muro no lleva malla. ¿Cuál es el área máxima del campo, en m²?
@opts
A) 450
B) 400
C) 225
D) 900
E) 600
@ans A
@idea
La malla cubre tres lados: se usa el caso «con muro» de la tarjeta **Cercos y áreas máximas**, donde el lado paralelo al muro mide el doble de cada lado perpendicular.
@trad
Sean $x$ cada lado perpendicular al muro y $L$ el lado paralelo: $2x + L = 60$.

El área máxima se da cuando $L = 2x$. Entonces $4x = 60$, $x = 15$ y $L = 30$.

$$A = 15 \cdot 30 = 450 \text{ m}^2$$

Comprobación: con $x = 10$ y $L = 40$ el área es 400, y con $x = 20$ y $L = 20$ también es 400. Ambas son menores que 450.

**Respuesta: 450 m² (A).** La alternativa 225 sale de usar los 60 m con los cuatro lados: $15 \times 15$.
@fast
Suma fija en $2x + L = 60$, producto $xL$ máximo cuando los dos «sumandos» $2x$ y $L$ son iguales: ambos valen 30. Entonces $x = 15$, $L = 30$ y $A = 450$.

@ejercicio
id: rm-perimetros-areas-e06
nivel: 2
@q
ABCD es un cuadrado de 8 cm de lado. Se unen los puntos medios de sus lados y se forma un segundo cuadrado; luego se unen los puntos medios de este y se forma un tercer cuadrado, que es el sombreado. ¿Qué fracción es el área sombreada del área **no** sombreada?

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,8],"D":[0,8],"M":[4,0],"N":[8,4],"P":[4,8],"Q":[0,4],"R":[6,2],"S":[6,6],"T":[2,6],"U":[2,2]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["M","N"],["N","P"],["P","Q"],["Q","M"],["R","S"],["S","T"],["T","U"],["U","R"]],"shade":[["R","S","T","U"]],"w":280}
@opts
A) $\dfrac14$
B) $\dfrac13$
C) $\dfrac12$
D) $\dfrac18$
E) $\dfrac34$
@ans B
@idea
Cada vez que se unen los puntos medios de un cuadrado, el nuevo cuadrado tiene **la mitad** del área (tarjeta **Áreas por suma y por diferencia**). La pregunta compara con lo **no** sombreado, no con el total.
@trad
Área del cuadrado grande: $8^2 = 64$.

Segundo cuadrado: $\dfrac{64}{2} = 32$. Tercer cuadrado (sombreado): $\dfrac{32}{2} = 16$.

Área no sombreada: $64 - 16 = 48$.

$$\frac{\text{sombreada}}{\text{no sombreada}} = \frac{16}{48} = \frac13$$

**Respuesta: $\dfrac13$ (B).** La alternativa $\dfrac14$ compara con el total ($\dfrac{16}{64}$).
@fast
Con el área total igual a 1: sombreada $\dfrac14$, no sombreada $\dfrac34$. Razón: $\dfrac{1/4}{3/4} = \dfrac13$.

@ejercicio
id: rm-perimetros-areas-e07
nivel: 3
@q
En un cuadrado de 8 cm de lado se dibujan, hacia el interior, cuatro semicírculos cuyos diámetros son los lados del cuadrado. Se forman cuatro regiones en forma de pétalo, que son las sombreadas. ¿Cuál es el área total sombreada, en cm²?

@fig {"t":"geo","nolab":["E", "G", "H", "I"],"pts":{"A":[0,0],"B":[8,0],"C":[8,8],"D":[0,8],"E":[4,0],"G":[8,4],"H":[4,8],"I":[0,4],"_l0_0":[0,0],"_l0_1":[0.034,0.522],"_l0_2":[0.136,1.035],"_l0_3":[0.304,1.531],"_l0_4":[0.536,2],"_l0_5":[0.827,2.435],"_l0_6":[1.172,2.828],"_l0_7":[1.565,3.173],"_l0_8":[2,3.464],"_l0_9":[2.469,3.696],"_l0_10":[2.965,3.864],"_l0_11":[3.478,3.966],"_l0_12":[4,4],"_l0_13":[4,4],"_l0_14":[3.966,3.478],"_l0_15":[3.864,2.965],"_l0_16":[3.696,2.469],"_l0_17":[3.464,2],"_l0_18":[3.173,1.565],"_l0_19":[2.828,1.172],"_l0_20":[2.435,0.827],"_l0_21":[2,0.536],"_l0_22":[1.531,0.304],"_l0_23":[1.035,0.136],"_l0_24":[0.522,0.034],"_l0_25":[0,0],"_l1_0":[4,4],"_l1_1":[4.522,3.966],"_l1_2":[5.035,3.864],"_l1_3":[5.531,3.696],"_l1_4":[6,3.464],"_l1_5":[6.435,3.173],"_l1_6":[6.828,2.828],"_l1_7":[7.173,2.435],"_l1_8":[7.464,2],"_l1_9":[7.696,1.531],"_l1_10":[7.864,1.035],"_l1_11":[7.966,0.522],"_l1_12":[8,0],"_l1_13":[8,0],"_l1_14":[7.478,0.034],"_l1_15":[6.965,0.136],"_l1_16":[6.469,0.304],"_l1_17":[6,0.536],"_l1_18":[5.565,0.827],"_l1_19":[5.172,1.172],"_l1_20":[4.827,1.565],"_l1_21":[4.536,2],"_l1_22":[4.304,2.469],"_l1_23":[4.136,2.965],"_l1_24":[4.034,3.478],"_l1_25":[4,4],"_l2_0":[4,4],"_l2_1":[4.034,4.522],"_l2_2":[4.136,5.035],"_l2_3":[4.304,5.531],"_l2_4":[4.536,6],"_l2_5":[4.827,6.435],"_l2_6":[5.172,6.828],"_l2_7":[5.565,7.173],"_l2_8":[6,7.464],"_l2_9":[6.469,7.696],"_l2_10":[6.965,7.864],"_l2_11":[7.478,7.966],"_l2_12":[8,8],"_l2_13":[8,8],"_l2_14":[7.966,7.478],"_l2_15":[7.864,6.965],"_l2_16":[7.696,6.469],"_l2_17":[7.464,6],"_l2_18":[7.173,5.565],"_l2_19":[6.828,5.172],"_l2_20":[6.435,4.827],"_l2_21":[6,4.536],"_l2_22":[5.531,4.304],"_l2_23":[5.035,4.136],"_l2_24":[4.522,4.034],"_l2_25":[4,4],"_l3_0":[4,4],"_l3_1":[3.478,4.034],"_l3_2":[2.965,4.136],"_l3_3":[2.469,4.304],"_l3_4":[2,4.536],"_l3_5":[1.565,4.827],"_l3_6":[1.172,5.172],"_l3_7":[0.827,5.565],"_l3_8":[0.536,6],"_l3_9":[0.304,6.469],"_l3_10":[0.136,6.965],"_l3_11":[0.034,7.478],"_l3_12":[0,8],"_l3_13":[0,8],"_l3_14":[0.522,7.966],"_l3_15":[1.035,7.864],"_l3_16":[1.531,7.696],"_l3_17":[2,7.464],"_l3_18":[2.435,7.173],"_l3_19":[2.828,6.828],"_l3_20":[3.173,6.435],"_l3_21":[3.464,6],"_l3_22":[3.696,5.531],"_l3_23":[3.864,5.035],"_l3_24":[3.966,4.522],"_l3_25":[4,4]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"arc":[{"c":"E","r":4,"a0":0,"a1":180},{"c":"G","r":4,"a0":90,"a1":270},{"c":"H","r":4,"a0":180,"a1":360},{"c":"I","r":4,"a0":-90,"a1":90}],"shade":[["_l0_0","_l0_1","_l0_2","_l0_3","_l0_4","_l0_5","_l0_6","_l0_7","_l0_8","_l0_9","_l0_10","_l0_11","_l0_12","_l0_13","_l0_14","_l0_15","_l0_16","_l0_17","_l0_18","_l0_19","_l0_20","_l0_21","_l0_22","_l0_23","_l0_24","_l0_25"],["_l1_0","_l1_1","_l1_2","_l1_3","_l1_4","_l1_5","_l1_6","_l1_7","_l1_8","_l1_9","_l1_10","_l1_11","_l1_12","_l1_13","_l1_14","_l1_15","_l1_16","_l1_17","_l1_18","_l1_19","_l1_20","_l1_21","_l1_22","_l1_23","_l1_24","_l1_25"],["_l2_0","_l2_1","_l2_2","_l2_3","_l2_4","_l2_5","_l2_6","_l2_7","_l2_8","_l2_9","_l2_10","_l2_11","_l2_12","_l2_13","_l2_14","_l2_15","_l2_16","_l2_17","_l2_18","_l2_19","_l2_20","_l2_21","_l2_22","_l2_23","_l2_24","_l2_25"],["_l3_0","_l3_1","_l3_2","_l3_3","_l3_4","_l3_5","_l3_6","_l3_7","_l3_8","_l3_9","_l3_10","_l3_11","_l3_12","_l3_13","_l3_14","_l3_15","_l3_16","_l3_17","_l3_18","_l3_19","_l3_20","_l3_21","_l3_22","_l3_23","_l3_24","_l3_25"]],"len":[["A","B","8 cm"]],"w":300}
@opts
A) $16\pi - 32$
B) $8\pi - 16$
C) $32\pi - 64$
D) $32\pi - 32$
E) $32\pi$
@ans C
@idea
Los cuatro semicírculos cubren todo el cuadrado y los pétalos quedan **cubiertos dos veces**. Se usa el razonamiento de suma y diferencia de la tarjeta **Traslado de regiones, círculos y semicírculos**: suma de semicírculos $-$ cuadrado $=$ pétalos.
@trad
Cada semicírculo tiene diámetro 8, entonces $r = 4$ y su área es $\dfrac{\pi \cdot 4^2}{2} = 8\pi$.

Los cuatro semicírculos suman $4 \cdot 8\pi = 32\pi$.

Esa suma cubre el cuadrado una vez y los pétalos una vez más. Entonces

$$32\pi = 64 + \text{pétalos} \Rightarrow \text{pétalos} = 32\pi - 64$$

Con $\pi \approx 3{,}14$ es unos $36{,}5$ cm², menos que 64: tiene sentido, porque los pétalos son parte del cuadrado.

**Respuesta: $32\pi - 64$ cm² (C).** $32\pi - 32$ resulta de restar solo la mitad del cuadrado.
@fast
Un pétalo es la unión de dos «cuartos de círculo menos un triángulo»: $2\left(\pi \cdot 4^2/4 - \dfrac{4\cdot4}{2}\right) = 8\pi - 16$. Cuatro pétalos: $4(8\pi - 16) = 32\pi - 64$.

@ejercicio
id: rm-perimetros-areas-e08
nivel: 3
@q
En un triángulo rectángulo ABC, con ángulo recto en A, AB = 8 cm y AC = 6 cm. Sobre cada lado se dibuja un semicírculo, como muestra la figura. ¿Cuál es el área, en cm², de la región sombreada (las dos «lunas» que quedan fuera del semicírculo de la hipotenusa)?

@fig {"t":"geo","nolab":["P", "Q", "M"],"pts":{"A":[0,0],"B":[8,0],"C":[0,6],"M":[4,3],"P":[4,0],"Q":[0,3],"_n1_0":[0,0],"_n1_1":[0.034,-0.522],"_n1_2":[0.136,-1.035],"_n1_3":[0.304,-1.531],"_n1_4":[0.536,-2],"_n1_5":[0.827,-2.435],"_n1_6":[1.172,-2.828],"_n1_7":[1.565,-3.173],"_n1_8":[2,-3.464],"_n1_9":[2.469,-3.696],"_n1_10":[2.965,-3.864],"_n1_11":[3.478,-3.966],"_n1_12":[4,-4],"_n1_13":[4.522,-3.966],"_n1_14":[5.035,-3.864],"_n1_15":[5.531,-3.696],"_n1_16":[6,-3.464],"_n1_17":[6.435,-3.173],"_n1_18":[6.828,-2.828],"_n1_19":[7.173,-2.435],"_n1_20":[7.464,-2],"_n1_21":[7.696,-1.531],"_n1_22":[7.864,-1.035],"_n1_23":[7.966,-0.522],"_n1_24":[8,0],"_n1_25":[8,0],"_n1_26":[7.756,-0.3],"_n1_27":[7.491,-0.58],"_n1_28":[7.204,-0.839],"_n1_29":[6.898,-1.075],"_n1_30":[6.575,-1.286],"_n1_31":[6.236,-1.472],"_n1_32":[5.884,-1.631],"_n1_33":[5.521,-1.763],"_n1_34":[5.149,-1.866],"_n1_35":[4.77,-1.94],"_n1_36":[4.386,-1.985],"_n1_37":[4,-2],"_n1_38":[3.614,-1.985],"_n1_39":[3.23,-1.94],"_n1_40":[2.851,-1.866],"_n1_41":[2.479,-1.763],"_n1_42":[2.116,-1.631],"_n1_43":[1.764,-1.472],"_n1_44":[1.425,-1.286],"_n1_45":[1.102,-1.075],"_n1_46":[0.796,-0.839],"_n1_47":[0.509,-0.58],"_n1_48":[0.244,-0.3],"_n1_49":[0,0],"_n2_0":[0,0],"_n2_1":[-0.392,0.026],"_n2_2":[-0.776,0.102],"_n2_3":[-1.148,0.228],"_n2_4":[-1.5,0.402],"_n2_5":[-1.826,0.62],"_n2_6":[-2.121,0.879],"_n2_7":[-2.38,1.174],"_n2_8":[-2.598,1.5],"_n2_9":[-2.772,1.852],"_n2_10":[-2.898,2.224],"_n2_11":[-2.974,2.608],"_n2_12":[-3,3],"_n2_13":[-2.974,3.392],"_n2_14":[-2.898,3.776],"_n2_15":[-2.772,4.148],"_n2_16":[-2.598,4.5],"_n2_17":[-2.38,4.826],"_n2_18":[-2.121,5.121],"_n2_19":[-1.826,5.38],"_n2_20":[-1.5,5.598],"_n2_21":[-1.148,5.772],"_n2_22":[-0.776,5.898],"_n2_23":[-0.392,5.974],"_n2_24":[0,6],"_n2_25":[0,6],"_n2_26":[-0.155,5.781],"_n2_27":[-0.298,5.555],"_n2_28":[-0.429,5.321],"_n2_29":[-0.547,5.08],"_n2_30":[-0.652,4.833],"_n2_31":[-0.743,4.581],"_n2_32":[-0.821,4.325],"_n2_33":[-0.885,4.064],"_n2_34":[-0.935,3.801],"_n2_35":[-0.971,3.535],"_n2_36":[-0.993,3.268],"_n2_37":[-1,3],"_n2_38":[-0.993,2.732],"_n2_39":[-0.971,2.465],"_n2_40":[-0.935,2.199],"_n2_41":[-0.885,1.936],"_n2_42":[-0.821,1.675],"_n2_43":[-0.743,1.419],"_n2_44":[-0.652,1.167],"_n2_45":[-0.547,0.92],"_n2_46":[-0.429,0.679],"_n2_47":[-0.298,0.445],"_n2_48":[-0.155,0.219],"_n2_49":[0,0]},"seg":[["A","B"],["A","C"],["B","C"]],"arc":[{"c":"P","r":4,"a0":180,"a1":360},{"c":"Q","r":3,"a0":90,"a1":270},{"c":"M","r":5,"a0":143.13,"a1":323.13,"dash":true}],"shade":[["_n1_0","_n1_1","_n1_2","_n1_3","_n1_4","_n1_5","_n1_6","_n1_7","_n1_8","_n1_9","_n1_10","_n1_11","_n1_12","_n1_13","_n1_14","_n1_15","_n1_16","_n1_17","_n1_18","_n1_19","_n1_20","_n1_21","_n1_22","_n1_23","_n1_24","_n1_25","_n1_26","_n1_27","_n1_28","_n1_29","_n1_30","_n1_31","_n1_32","_n1_33","_n1_34","_n1_35","_n1_36","_n1_37","_n1_38","_n1_39","_n1_40","_n1_41","_n1_42","_n1_43","_n1_44","_n1_45","_n1_46","_n1_47","_n1_48","_n1_49"],["_n2_0","_n2_1","_n2_2","_n2_3","_n2_4","_n2_5","_n2_6","_n2_7","_n2_8","_n2_9","_n2_10","_n2_11","_n2_12","_n2_13","_n2_14","_n2_15","_n2_16","_n2_17","_n2_18","_n2_19","_n2_20","_n2_21","_n2_22","_n2_23","_n2_24","_n2_25","_n2_26","_n2_27","_n2_28","_n2_29","_n2_30","_n2_31","_n2_32","_n2_33","_n2_34","_n2_35","_n2_36","_n2_37","_n2_38","_n2_39","_n2_40","_n2_41","_n2_42","_n2_43","_n2_44","_n2_45","_n2_46","_n2_47","_n2_48","_n2_49"]],"len":[["A","B","8"],["A","C","6"]],"ang":[{"v":"A","a":"B","b":"C","right":true}],"w":340}
@opts
A) 24
B) $12\pi$
C) 48
D) $25\pi - 24$
E) $12{,}5\pi$
@ans A
@idea
Es el caso de las **lúnulas de Hipócrates** de la tarjeta **Traslado de regiones, círculos y semicírculos**. Las lunas suman el área del triángulo porque los semicírculos de los catetos igualan al de la hipotenusa por Pitágoras.
@trad
Hipotenusa: $BC = \sqrt{8^2 + 6^2} = 10$.

Semicírculos sobre los catetos: $\dfrac{\pi\cdot 4^2}{2} + \dfrac{\pi\cdot 3^2}{2} = 8\pi + 4{,}5\pi = 12{,}5\pi$.

Semicírculo sobre la hipotenusa: $\dfrac{\pi\cdot 5^2}{2} = 12{,}5\pi$.

El semicírculo grande contiene al triángulo y a dos segmentos circulares (los que quedan sobre los catetos, dentro del semicírculo grande). Los semicírculos de los catetos contienen esos mismos dos segmentos más las lunas. Entonces

lunas $=$ (semicírculos de los catetos) $+$ (triángulo) $-$ (semicírculo grande).

$$12{,}5\pi + 24 - 12{,}5\pi = 24$$

**Respuesta: 24 cm² (A).** Las alternativas con $\pi$ salen de olvidar que los términos con $\pi$ se cancelan.
@fast
Siempre que los semicírculos de los catetos y de la hipotenusa sumen igual (Pitágoras), las lunas valen **el área del triángulo**: $\dfrac{8\cdot 6}{2} = 24$.
