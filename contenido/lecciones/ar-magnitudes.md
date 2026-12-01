@leccion ar-magnitudes
titulo: Magnitudes proporcionales, repartos y regla de tres
resumen: Aprenderás a reconocer magnitudes directa e inversamente proporcionales, a resolver reglas de tres simples y compuestas y a repartir cantidades. Es de lo que más cae en Aritmética en la UNCP.
prerrequisitos: ar-razones

@examen
En la UNCP este tema aparece casi en todos los exámenes (14 preguntas en 12 de 27 exámenes revisados). Los modelos son:

- **Regla de tres simple o compuesta**: obreros, días, horas diarias, obra o dificultad.
- **Reparto proporcional** de una ganancia entre socios, según lo aportado y el tiempo (regla de compañía).
- **Reparto inverso**: «proporcional inverso a las edades, a las faltas, a las tardanzas».
- **Magnitudes con varias relaciones**: «A es DP a $B^2$ e IP a $C$»; se da un caso y se pide otro.
- **Lectura de tabla o gráfica** para decidir si dos magnitudes son DP, IP o ninguna.

Todo se resuelve con una **constante** (cociente o producto) y con ordenar bien los datos.

@teoria Magnitudes directa e inversamente proporcionales
Una **magnitud** es algo que se puede medir y cambia (tiempo, obreros, dinero, velocidad).

- **Directamente proporcionales (DP):** si una se duplica, la otra también. El **cociente** es constante:

$$A \text{ DP } B \iff \frac{A}{B} = k$$

- **Inversamente proporcionales (IP):** si una se duplica, la otra se reduce a la mitad. El **producto** es constante:

$$A \text{ IP } B \iff A \cdot B = k$$

> **Ejemplo:** el costo de las naranjas es DP al peso: si 3 kg cuestan S/ 12, $\dfrac{12}{3} = 4$ es la constante (S/ 4 el kilo). El tiempo de un viaje es IP a la velocidad: $60 \cdot 4 = 240$ es la distancia, constante.

Las gráficas se distinguen a simple vista: la DP es una **recta que pasa por el origen**; la IP es una **hipérbola** (curva que baja).

@fig {"t":"geo","pts":{"O":[0,0]},"axes":{"x":[0,6],"y":[0,8],"grid":true,"step":1},"fn":[{"f":"2*x","dom":[0,4]}],"txt":[{"at":[4.6,7.4],"t":"A = 2B (DP)"}],"w":300,"cap":"Directa: A/B = 2 constante"}

@fig {"t":"geo","pts":{"O":[0,0]},"axes":{"x":[0,7],"y":[0,8],"grid":true,"step":1},"fn":[{"f":"12/x","dom":[1.5,7]}],"txt":[{"at":[5,7.2],"t":"A·B = 12 (IP)"}],"w":300,"cap":"Inversa: A·B = 12 constante"}

@teoria Proporcionalidad compuesta
Cuando una magnitud depende de varias, se combinan las relaciones. Se pone arriba lo que es DP y abajo lo que es IP, y todo el cociente es constante.

> **Ejemplo:** «$A$ es DP a $B$ y IP a $C$» se escribe $\dfrac{A \cdot C}{B} = k$.

Con potencias, se eleva a la potencia: «$A$ DP a $B^2$ e IP a $\sqrt{C}$» es $\dfrac{A\sqrt{C}}{B^2} = k$.

Para pasar de un caso al otro, se iguala la constante:

$$\frac{A_1 \cdot C_1}{B_1} = \frac{A_2 \cdot C_2}{B_2}$$

> **Ejemplo:** si $A$ es DP a $B$ e IP a $C$ y $A = 6$ cuando $B = 4$ y $C = 3$, entonces $k = \dfrac{6 \cdot 3}{4} = 4{,}5$. Si $B = 8$ y $C = 9$: $A = \dfrac{4{,}5 \cdot 8}{9} = 4$.

> **Truco:** para cambios porcentuales, usa números: «DP» se multiplica por la fracción que sube; «IP» se multiplica por la fracción inversa.

@teoria Regla de tres simple
Es una proporción con **tres datos conocidos y uno por hallar**. Primero decide si es directa o inversa.

- **Directa:** más $\to$ más. Se multiplica en cruz: $\dfrac{a}{b} = \dfrac{c}{x}$.
- **Inversa:** más $\to$ menos. Se multiplican en línea (el producto no cambia): $a \cdot b = c \cdot x$.

> **Ejemplo (directa):** 8 cuadernos cuestan S/ 36. Para 14 cuadernos: $x = \dfrac{36 \cdot 14}{8} = 63$.

> **Ejemplo (inversa):** 6 obreros terminan una obra en 10 días. Con 15 obreros: $6 \cdot 10 = 15 \cdot x \Rightarrow x = 4$ días.

> **Ojo:** antes de operar, pregúntate: «si aumenta uno, ¿el otro aumenta (directa) o disminuye (inversa)?». Obreros y días son inversas; obreros y obra son directas.

@teoria Regla de tres compuesta
Se usa cuando intervienen **más de dos magnitudes** (obreros, días, horas diarias, cantidad de obra y dificultad). La idea es: lo que **trabaja** (obreros·días·horas·eficiencia) es DP a **lo que se hace** (obra·dificultad).

$$\frac{\text{obreros} \cdot \text{días} \cdot \text{h/d}}{\text{obra} \cdot \text{dificultad}} = \text{constante}$$

Se escribe el caso 1 y el caso 2, y se igualan:

$$\frac{O_1 \cdot D_1 \cdot H_1}{\text{obra}_1 \cdot \text{dif}_1} = \frac{O_2 \cdot D_2 \cdot H_2}{\text{obra}_2 \cdot \text{dif}_2}$$

> **Ejemplo:** 10 obreros trabajando 8 h diarias hacen 100 m de zanja en 12 días. ¿Cuántos días necesitan 15 obreros de 6 h diarias para 150 m? Ordena:
> $$\frac{10 \cdot 12 \cdot 8}{100} = \frac{15 \cdot x \cdot 6}{150} \Rightarrow 9{,}6 = 0{,}6x \Rightarrow x = 16$$

@teoria Reparto proporcional
Repartir $S$ en partes **proporcionales** a unos números $a, b, c$ es dar a cada uno $a \cdot k$, $b \cdot k$, $c \cdot k$ con $k = \dfrac{S}{a + b + c}$.

- **Reparto directo:** proporcional a $a, b, c$.
- **Reparto inverso:** proporcional a los **inversos** $\dfrac{1}{a}, \dfrac{1}{b}, \dfrac{1}{c}$. Se multiplican por el MCM de $a, b, c$ para quitar las fracciones.
- **Reparto compuesto:** DP a unos números e IP a otros. Se multiplican los números DP por los inversos de los IP.

> **Ejemplo (directo):** repartir S/ 600 en partes DP a 2, 3 y 5: $k = \dfrac{600}{10} = 60$. Reciben S/ 120, S/ 180 y S/ 300.

> **Ejemplo (inverso):** repartir S/ 540 IP a 2, 3 y 6. Los inversos $\dfrac{1}{2}, \dfrac{1}{3}, \dfrac{1}{6}$ por 6 dan $3, 2, 1$ (suma 6). Cada parte vale $\dfrac{540}{6} = 90$ y reciben S/ 270, S/ 180 y S/ 90.

@teoria Regla de compañía
Es un reparto de **ganancias o pérdidas** entre socios. Cada socio recibe en proporción a lo que **aportó** y al **tiempo** que lo tuvo trabajando:

$$\text{ganancia de cada socio} \ \text{DP a} \ \text{capital} \times \text{tiempo}$$

> **Ejemplo:** A pone S/ 2 000 por 6 meses y B pone S/ 3 000 por 4 meses. Los productos son $2\,000 \cdot 6 = 12\,000$ y $3\,000 \cdot 4 = 12\,000$: reciben **partes iguales**.

> **Ojo:** si todos los socios estuvieron el mismo tiempo, el reparto es solo según el capital. Si aportaron lo mismo, solo según el tiempo.

@formulas
- DP: $\dfrac{A}{B} = k$. IP: $A \cdot B = k$
- Compuesta: $\dfrac{A \cdot C}{B} = k$ si $A$ es DP a $B$ e IP a $C$
- Regla de tres simple directa: $x = \dfrac{b \cdot c}{a}$; inversa: $x = \dfrac{a \cdot b}{c}$
- Compuesta: $\dfrac{\text{obreros} \cdot \text{días} \cdot \text{h/d}}{\text{obra} \cdot \text{dificultad}}$ constante
- Reparto de $S$ proporcional a $a, b, c$: $k = \dfrac{S}{a + b + c}$; inverso: usar $\dfrac{1}{a}, \dfrac{1}{b}, \dfrac{1}{c}$
- Regla de compañía: ganancia DP a (capital $\times$ tiempo)

@errores
- Tratar como directa una relación inversa (obreros y días) o al revés.
- En el reparto inverso, repartir proporcional a los números en lugar de a sus inversos.
- En la regla de compañía, olvidar el tiempo y repartir solo por el capital.
- En la regla de tres compuesta, poner las horas diarias del lado equivocado de la igualdad.
- Dividir el total entre el número de socios en lugar de entre la suma de partes.
- Olvidar que «A DP a $B^2$» pide elevar $B$ al cuadrado en el cociente.

@ejemplo De la teoría al ejercicio: regla de tres simple
@q
Una cuadrilla de 8 obreros construye un muro en 15 días. ¿Cuántos días tardarían 12 obreros iguales en construir el mismo muro?
@idea
Tarjeta **Regla de tres simple**. Más obreros, menos días (se reparte el mismo trabajo): magnitudes **inversamente proporcionales**, así que el producto obreros por días no cambia.
@trad
El trabajo total es el mismo, así que $8 \cdot 15 = 12 \cdot x$.

$x = \dfrac{8 \cdot 15}{12} = \dfrac{120}{12} = 10$.

**Respuesta: 10 días.**
@fast
Piensa en «obreros-día»: la obra necesita $8 \cdot 15 = 120$ obreros-día. Con 12 obreros: $120 \div 12 = 10$ días.

@ejemplo Reparto compuesto
@q
Se reparten S/ 2 340 entre tres hermanos en partes DP a 3, 4 y 6 e IP a 2, 3 y 4, respectivamente. ¿Cuánto recibe el segundo?
@idea
Tarjeta **Reparto proporcional**, caso compuesto. Se multiplica cada número DP por el inverso de su número IP: $\dfrac{3}{2}, \dfrac{4}{3}, \dfrac{6}{4}$.
@trad
Escribe los factores: $\dfrac{3}{2},\ \dfrac{4}{3},\ \dfrac{6}{4} = \dfrac{3}{2}$.

Multiplica por el MCM de los denominadores (6): $9,\ 8,\ 9$. Suma: $9 + 8 + 9 = 26$.

Valor de cada parte: $\dfrac{2\,340}{26} = 90$.

El segundo recibe $8 \cdot 90 = 720$.

**Respuesta: S/ 720.**
@fast
Con las partes $9 : 8 : 9$ (total 26), el segundo tiene $\dfrac{8}{26} = \dfrac{4}{13}$ del total. Como $2\,340 \div 13 = 180$, recibe $4 \cdot 180 = 720$.

@ejemplo Regla de compañía
@q
Tres socios forman un negocio en Huancayo: A aporta S/ 3 000 durante 12 meses, B aporta S/ 4 000 durante 6 meses y C aporta S/ 2 000 durante 9 meses. Si la utilidad es S/ 5 200, ¿cuánto le corresponde a C?
@idea
Tarjeta **Regla de compañía**: la utilidad se reparte proporcional a **capital por tiempo**, porque cada socio aportó distinto monto y distinto tiempo.
@trad
Calcula capital por tiempo: A $= 3\,000 \cdot 12 = 36\,000$; B $= 4\,000 \cdot 6 = 24\,000$; C $= 2\,000 \cdot 9 = 18\,000$.

Simplifica dividiendo entre 6 000: $6 : 4 : 3$. La suma es 13 partes.

Cada parte: $\dfrac{5\,200}{13} = 400$.

C recibe $3 \cdot 400 = 1\,200$.

**Respuesta: S/ 1 200.**
@fast
Capitales en miles y tiempos en meses: $3 \cdot 12 = 36$, $4 \cdot 6 = 24$, $2 \cdot 9 = 18$. Divide entre 6: $6, 4, 3$. C tiene $\dfrac{3}{13}$ de la utilidad y $5\,200 \div 13 = 400$ por parte.

@ejercicio
id: ar-magnitudes-e01
nivel: 1
diag: si
@q
Si 8 cuadernos cuestan S/ 36, ¿cuánto costarán 14 cuadernos iguales?
@opts
A) S/ 56
B) S/ 72
C) S/ 54
D) S/ 63
E) S/ 49
@ans D
@idea
Más cuadernos, más dinero: magnitudes **directamente proporcionales**. El cociente costo entre cantidad es constante (precio de un cuaderno).
@pista
Halla primero cuánto cuesta un cuaderno.
@trad
Precio de un cuaderno: $\dfrac{36}{8} = 4{,}5$.

Para 14 cuadernos: $14 \cdot 4{,}5 = 63$.

**Respuesta: S/ 63 (D).**

@ejercicio
id: ar-magnitudes-e02
nivel: 1
@q
Doce obreros terminan una obra en 15 días. ¿En cuántos días la terminarían 20 obreros de la misma capacidad?
@opts
A) 9
B) 25
C) 12
D) 10
E) 8
@ans A
@idea
Obreros y días son **inversamente proporcionales** (más obreros, menos días): el producto es constante.
@trad
$12 \cdot 15 = 20 \cdot x$, entonces $x = \dfrac{180}{20} = 9$.

**Respuesta: 9 días (A).** El 25 sale si la tratas como directa ($\dfrac{15 \cdot 20}{12}$).
@fast
La obra equivale a $12 \cdot 15 = 180$ obreros-día. Con 20 obreros: $180 \div 20 = 9$.

@ejercicio
id: ar-magnitudes-e03
nivel: 2
diag: si
@q
Ocho obreros, trabajando 6 horas diarias durante 12 días, abren 240 m de zanja. ¿Cuántos metros abrirán 10 obreros trabajando 8 horas diarias durante 9 días en las mismas condiciones?
@opts
A) 225
B) 300
C) 320
D) 360
E) 280
@ans B
@idea
Regla de tres compuesta. Obreros, horas diarias y días son **directamente proporcionales** a la obra (más de cada uno, más metros). Se multiplica el dato inicial por tres fracciones.
@trad
Plantea $\dfrac{8 \cdot 12 \cdot 6}{240} = \dfrac{10 \cdot 9 \cdot 8}{x}$.

Calcula: $\dfrac{576}{240} = \dfrac{720}{x}$, entonces $x = \dfrac{720 \cdot 240}{576} = 300$.

**Respuesta: 300 m (B).** Si olvidas las horas obtienes 225 (A).
@fast
Multiplica 240 por las razones que **aumentan** la obra: $240 \cdot \dfrac{10}{8} \cdot \dfrac{8}{6} \cdot \dfrac{9}{12}$. Simplifica: $\dfrac{10}{8} \cdot \dfrac{8}{6} = \dfrac{10}{6}$, y $240 \cdot \dfrac{10}{6} = 400$; luego $400 \cdot \dfrac{9}{12} = 300$.

@ejercicio
id: ar-magnitudes-e04
nivel: 2
@q
Tres socios aportan S/ 3 000, S/ 5 000 y S/ 7 000 durante el mismo tiempo. Si la ganancia total es S/ 12 000, ¿cuánto recibe el que menos aportó?
@opts
A) S/ 3 000
B) S/ 4 000
C) S/ 2 400
D) S/ 3 600
E) S/ 5 600
@ans C
@idea
Mismo tiempo: la ganancia es **proporcional solo al capital** (reparto directo). Los aportes $3 : 5 : 7$ son las partes.
@trad
Simplifica los aportes dividiendo entre 1 000: $3 : 5 : 7$. Suma de partes: 15.

Valor de cada parte: $\dfrac{12\,000}{15} = 800$.

El menor aporte recibe $3 \cdot 800 = 2\,400$.

**Respuesta: S/ 2 400 (C).** Repartir en partes iguales daría S/ 4 000 (B): es el error típico.
@fast
El menor tiene $\dfrac{3}{15} = \dfrac{1}{5}$ del total: $\dfrac{12\,000}{5} = 2\,400$.

@ejercicio
id: ar-magnitudes-e05
nivel: 2
@q
Se reparten S/ 780 entre tres trabajadores en forma inversamente proporcional a sus tardanzas, que fueron 2, 3 y 4 respectivamente. ¿Cuánto recibe el más puntual?
@opts
A) S/ 390
B) S/ 360
C) S/ 240
D) S/ 180
E) S/ 300
@ans B
@idea
Reparto **inverso**: se reparte proporcional a $\dfrac{1}{2}, \dfrac{1}{3}, \dfrac{1}{4}$. Quien llegó menos tarde (2 tardanzas) recibe más.
@trad
Multiplica los inversos por el MCM de 2, 3 y 4, que es 12: $\dfrac{12}{2} = 6$, $\dfrac{12}{3} = 4$, $\dfrac{12}{4} = 3$. Las partes son $6 : 4 : 3$ y suman 13.

Cada parte: $\dfrac{780}{13} = 60$.

El más puntual (2 tardanzas) recibe $6 \cdot 60 = 360$.

**Respuesta: S/ 360 (B).** Los otros reciben 240 y 180.
@fast
Parte del más puntual $= \dfrac{6}{13}$ del total. $780 \div 13 = 60$ y $60 \cdot 6 = 360$.

@ejercicio
id: ar-magnitudes-e06
nivel: 2
@q
En un negocio, el socio A aportó S/ 2 500 durante 6 meses y el socio B aportó S/ 3 000 durante 8 meses. Si la ganancia fue S/ 7 800, ¿cuánto le toca a B?
@opts
A) S/ 3 000
B) S/ 3 900
C) S/ 4 200
D) S/ 5 200
E) S/ 4 800
@ans E
@idea
Regla de compañía: ganancia proporcional a **capital por tiempo**, porque los socios aportaron distinto monto y por distinto tiempo.
@trad
Calcula capital por tiempo: A $= 2\,500 \cdot 6 = 15\,000$; B $= 3\,000 \cdot 8 = 24\,000$.

Simplifica dividiendo entre 3 000: $5 : 8$, suma 13.

Cada parte: $\dfrac{7\,800}{13} = 600$.

B recibe $8 \cdot 600 = 4\,800$.

**Respuesta: S/ 4 800 (E).** Repartir en partes iguales da 3 900 (B).
@fast
B tiene $\dfrac{8}{13}$ de la ganancia: $7\,800 \div 13 = 600$ y $600 \cdot 8 = 4\,800$.

@ejercicio
id: ar-magnitudes-e07
nivel: 3
@q
La magnitud $A$ es directamente proporcional a $B^2$ e inversamente proporcional a $C$. Cuando $B = 2$ y $C = 3$, se tiene $A = 12$. Halla $A$ cuando $B = 6$ y $C = 9$.
@opts
A) 12
B) 24
C) 108
D) 36
E) 54
@ans D
@idea
Proporcionalidad compuesta: «DP a $B^2$ e IP a $C$» significa que $\dfrac{A \cdot C}{B^2}$ es constante. Se halla con el primer caso y se aplica al segundo.
@trad
Constante: $k = \dfrac{A \cdot C}{B^2} = \dfrac{12 \cdot 3}{2^2} = \dfrac{36}{4} = 9$.

Segundo caso: $\dfrac{A \cdot 9}{6^2} = 9$, entonces $A \cdot 9 = 9 \cdot 36$ y $A = 36$.

**Respuesta: 36 (D).** Si olvidas dividir entre $C$, sale 108 (C).
@fast
Compara los cambios: $B$ se multiplica por 3, así que $B^2$ se multiplica por 9 y $A$ por 9. $C$ se multiplica por 3, así que $A$ se divide entre 3. Resultado: $12 \cdot 9 \div 3 = 36$.

@ejercicio
id: ar-magnitudes-e08
nivel: 3
@q
Veinte obreros, trabajando 8 horas diarias, terminan en 18 días una obra de 150 m y dificultad 2. ¿En cuántos días terminarán 30 obreros, trabajando 6 horas diarias, una obra de 300 m y dificultad 3?
@opts
A) 48
B) 40
C) 36
D) 54
E) 32
@ans A
@idea
Regla de tres compuesta con **dificultad**: lo que trabaja (obreros·días·horas) es DP a la obra por su dificultad. El número de días se despeja de la igualdad.
@trad
Plantea $\dfrac{20 \cdot 18 \cdot 8}{150 \cdot 2} = \dfrac{30 \cdot x \cdot 6}{300 \cdot 3}$.

Calcula cada lado: $\dfrac{2\,880}{300} = 9{,}6$ y $\dfrac{180x}{900} = 0{,}2x$.

Entonces $0{,}2x = 9{,}6$ y $x = 48$.

**Respuesta: 48 días (A).**
@fast
Parte de los 18 días y corrige con cada razón. Obreros $20 \to 30$ (más obreros, menos días): $\dfrac{20}{30}$. Horas $8 \to 6$ (menos horas, más días): $\dfrac{8}{6}$. Obra $150 \to 300$: $\dfrac{300}{150}$. Dificultad $2 \to 3$: $\dfrac{3}{2}$.

$$18 \cdot \dfrac{2}{3} \cdot \dfrac{4}{3} \cdot 2 \cdot \dfrac{3}{2} = 12 \cdot \dfrac{4}{3} \cdot 3 = 48$$
