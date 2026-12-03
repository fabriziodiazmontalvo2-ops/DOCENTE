@leccion f2-temperatura
titulo: Temperatura y dilatación térmica
resumen: Aprenderás a pasar una temperatura de una escala a otra (incluso a escalas inventadas) y a calcular cuánto se dilata una varilla, una placa o un líquido al calentarse; es la puerta de entrada a la calorimetría y a los gases.
prerrequisitos: nv-proporcion, nv-ecuaciones, nv-potencias

@examen
En los exámenes recientes de la UNCP las preguntas de calor se concentran en la calorimetría y en los gases, pero todas empiezan aquí: sin convertir bien las temperaturas no se resuelve ninguna. Cuando el tema se pregunta solo, los modelos son:

- **Conversión entre escalas.** Pasar de °C a °F o a K, o hallar la temperatura en que dos lecturas cumplen una condición: «son iguales», «una es el doble de la otra», «una excede a la otra en 40».
- **Escala inventada.** Un termómetro marca, por ejemplo, $-20$ en el hielo fundente y $180$ en el agua hirviendo, y piden a cuánto equivale una lectura. Se resuelve con proporciones (Thales).
- **Variación de temperatura.** «La temperatura subió $27\ {}^\circ\text{F}$; ¿cuántos kelvin subió?». Aquí ==no se suma 32 ni 273==.
- **Dilatación lineal.** Varillas, rieles, puentes y cables: $\Delta L = L_0\,\alpha\,\Delta T$. A veces con una gráfica del alargamiento contra la temperatura.
- **Dilatación superficial y volumétrica.** Placa con agujero, anillo que debe entrar en un eje, líquido que se derrama de su recipiente.

Antes de operar pregúntate: ¿me dan una **lectura** del termómetro o una **variación** $\Delta T$? Esa sola pregunta evita la mitad de los errores.

@teoria Temperatura y equilibrio térmico
La **temperatura** indica qué tan caliente o frío está un cuerpo. Por dentro, mide la ==agitación promedio de sus moléculas==: a mayor temperatura, las moléculas se mueven y vibran más rápido.

Si juntas dos cuerpos a distinta temperatura, el caliente se enfría y el frío se calienta hasta que los dos quedan a la **misma temperatura**. Ese estado final es el **equilibrio térmico**, y la energía que pasó del caliente al frío se llama **calor**.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[3,0],"_c":[3,2],"_d":[0,2],"_e":[6,0],"_f":[6,2],"_g":[1.4,0.55],"_h":[4.6,0.55]},"fill":[["_a","_b","_c","_d"],["_b","_e","_f","_c"]],"seg":[["_a","_e"],["_e","_f"],["_f","_d"],["_d","_a"],["_b","_c"],["_g","_h","force","calor"]],"txt":[{"at":[1.5,1.35],"t":"80 °C"},{"at":[4.5,1.35],"t":"20 °C"},{"at":[1.5,2.45],"t":"caliente"},{"at":[4.5,2.45],"t":"frío"}],"w":300,"cap":"El calor pasa del cuerpo caliente al frío hasta que sus temperaturas se igualan"}

**Ley cero de la termodinámica:** si $A$ está en equilibrio térmico con $B$, y $B$ con $C$, entonces $A$ y $C$ también lo están. Por eso funciona un termómetro: se pone en equilibrio con tu cuerpo y marca su temperatura.

> **Ejemplo:** metes una cuchara a $20\ {}^\circ\text{C}$ en un té a $80\ {}^\circ\text{C}$. Al rato ambos marcan, digamos, $76\ {}^\circ\text{C}$: llegaron al equilibrio. La temperatura final siempre queda **entre** las dos iniciales.

> **Ojo:** temperatura y calor no son lo mismo. La temperatura es un estado del cuerpo y se mide con el termómetro; el calor es energía en tránsito que pasa de un cuerpo a otro.

@teoria Escalas Celsius, Fahrenheit y Kelvin
Cada escala se arma con dos **puntos fijos** del agua a nivel del mar: el hielo que se funde y el agua que hierve.

@fig {"t":"geo","pts":{"_a1":[-0.18,-0.45],"_a2":[-0.18,4.6],"_a3":[0.18,-0.45],"_a4":[0.18,4.6],"_ab":[0,-0.75],"_ah":[0.18,1],"_ai":[-0.18,1],"_a5":[0.18,0],"_a6":[0.45,0],"_a7":[0.18,4],"_a8":[0.45,4],"_b1":[3.02,-0.45],"_b2":[3.02,4.6],"_b3":[3.38,-0.45],"_b4":[3.38,4.6],"_bb":[3.2,-0.75],"_bh":[3.38,1],"_bi":[3.02,1],"_b5":[3.38,0],"_b6":[3.65,0],"_b7":[3.38,4],"_b8":[3.65,4],"_c1":[6.22,-0.45],"_c2":[6.22,4.6],"_c3":[6.58,-0.45],"_c4":[6.58,4.6],"_cb":[6.4,-0.75],"_ch":[6.58,1],"_ci":[6.22,1],"_c5":[6.58,0],"_c6":[6.85,0],"_c7":[6.58,4],"_c8":[6.85,4],"_l1":[-0.6,1],"_l2":[7.0,1]},"shade":[["_a1","_a3","_ah","_ai"],["_b1","_b3","_bh","_bi"],["_c1","_c3","_ch","_ci"]],"seg":[["_a1","_a2"],["_a3","_a4"],["_a2","_a4"],["_a5","_a6"],["_a7","_a8"],["_b1","_b2"],["_b3","_b4"],["_b2","_b4"],["_b5","_b6"],["_b7","_b8"],["_c1","_c2"],["_c3","_c4"],["_c2","_c4"],["_c5","_c6"],["_c7","_c8"],["_l1","_l2","dash"]],"circ":[{"c":"_ab","r":0.38,"fill":true},{"c":"_bb","r":0.38,"fill":true},{"c":"_cb","r":0.38,"fill":true}],"txt":[{"at":[0,5.15],"t":"Celsius"},{"at":[3.2,5.15],"t":"Fahrenheit"},{"at":[6.4,5.15],"t":"Kelvin"},{"at":[1.15,4],"t":"100 °C"},{"at":[1.05,0],"t":"0 °C"},{"at":[1.1,1.3],"t":"25 °C"},{"at":[4.35,4],"t":"212 °F"},{"at":[4.25,0],"t":"32 °F"},{"at":[4.3,1.3],"t":"77 °F"},{"at":[7.55,4],"t":"373 K"},{"at":[7.55,0],"t":"273 K"},{"at":[7.55,1.3],"t":"298 K"}],"w":330,"cap":"Los mismos dos puntos fijos en las tres escalas; la línea punteada marca 25 °C"}

| | Celsius | Fahrenheit | Kelvin |
|---|---|---|---|
| Agua que hierve | $100\ {}^\circ\text{C}$ | $212\ {}^\circ\text{F}$ | $373\ \text{K}$ |
| Hielo que se funde | $0\ {}^\circ\text{C}$ | $32\ {}^\circ\text{F}$ | $273\ \text{K}$ |
| Cero absoluto | $-273\ {}^\circ\text{C}$ | $-460\ {}^\circ\text{F}$ (aprox.) | $0\ \text{K}$ |
| Divisiones entre los dos puntos fijos | 100 | 180 | 100 |

Como las tres escalas son lineales, un mismo estado ocupa la misma **fracción** del tramo entre los puntos fijos. Al simplificar $100$, $180$ y $100$ entre $20$ queda la fórmula de conversión:

$$\frac{C}{5} = \frac{F - 32}{9} = \frac{K - 273}{5}$$

> **Ejemplo:** para $25\ {}^\circ\text{C}$: $\dfrac{25}{5} = \dfrac{F - 32}{9} \Rightarrow F - 32 = 45 \Rightarrow F = 77\ {}^\circ\text{F}$, y $K = 25 + 273 = 298\ \text{K}$.

> **Recuerda:** el kelvin es la escala **absoluta**: no tiene valores negativos y se escribe sin el símbolo de grado ($300\ \text{K}$, no «300 °K»). En las fórmulas de gases y de máquinas térmicas la temperatura siempre va en kelvin.

@teoria Escalas inventadas: termómetros arbitrarios
Una escala inventada $X$ también es lineal. Si sabes qué marca en los dos puntos fijos, plantea la misma fracción en las dos escalas: es el teorema de Thales aplicado a dos termómetros puestos lado a lado.

$$\frac{X - X_{\text{hielo}}}{X_{\text{vapor}} - X_{\text{hielo}}} = \frac{C - 0}{100 - 0}$$

@fig {"t":"geo","pts":{"_a1":[-0.18,-0.45],"_a2":[-0.18,4.6],"_a3":[0.18,-0.45],"_a4":[0.18,4.6],"_ab":[0,-0.75],"_ah":[0.18,1.6],"_ai":[-0.18,1.6],"_t1":[-0.45,0],"_t2":[-0.45,1.6],"_t3":[-0.45,4],"_u1":[-0.18,0],"_u2":[-0.18,1.6],"_u3":[-0.18,4],"_b1":[3.32,-0.45],"_b2":[3.32,4.6],"_b3":[3.68,-0.45],"_b4":[3.68,4.6],"_bb":[3.5,-0.75],"_bh":[3.68,1.6],"_bi":[3.32,1.6],"_v1":[3.68,0],"_v2":[3.68,1.6],"_v3":[3.68,4],"_w1":[3.95,0],"_w2":[3.95,1.6],"_w3":[3.95,4],"_p1":[0.18,0],"_p2":[0.18,1.6],"_p3":[0.18,4],"_q1":[3.32,0],"_q2":[3.32,1.6],"_q3":[3.32,4]},"shade":[["_a1","_a3","_ah","_ai"],["_b1","_b3","_bh","_bi"]],"seg":[["_a1","_a2"],["_a3","_a4"],["_a2","_a4"],["_b1","_b2"],["_b3","_b4"],["_b2","_b4"],["_t1","_u1"],["_t2","_u2"],["_t3","_u3"],["_v1","_w1"],["_v2","_w2"],["_v3","_w3"],["_p1","_q1","dash"],["_p2","_q2","dash"],["_p3","_q3","dash"]],"circ":[{"c":"_ab","r":0.38,"fill":true},{"c":"_bb","r":0.38,"fill":true}],"txt":[{"at":[0,5.15],"t":"Celsius"},{"at":[3.5,5.15],"t":"escala X"},{"at":[-1.15,0],"t":"0 °C"},{"at":[-1.2,1.6],"t":"40 °C"},{"at":[-1.25,4],"t":"100 °C"},{"at":[4.75,0],"t":"−10 °X"},{"at":[4.65,1.6],"t":"50 °X"},{"at":[4.75,4],"t":"140 °X"}],"w":280,"cap":"Los tramos son proporcionales: 40 de 100 en Celsius, 60 de 150 en X"}

> **Ejemplo:** la escala $X$ marca $-10\ {}^\circ\text{X}$ en el hielo fundente y $140\ {}^\circ\text{X}$ en el agua hirviendo. Para $40\ {}^\circ\text{C}$: $\dfrac{X - (-10)}{140 - (-10)} = \dfrac{40}{100}$, es decir, $\dfrac{X + 10}{150} = 0{,}4$. Entonces $X + 10 = 60$ y $X = 50\ {}^\circ\text{X}$.

Si en lugar de los puntos fijos te dan dos pares de lecturas cualesquiera $(A_1;\ B_1)$ y $(A_2;\ B_2)$ de dos escalas $A$ y $B$, la proporción es la misma:

$$\frac{A - A_1}{A_2 - A_1} = \frac{B - B_1}{B_2 - B_1}$$

> **Truco:** despeja una sola vez la relación lineal y úsala para todo. En el ejemplo, cada $1\ {}^\circ\text{C}$ equivale a $\dfrac{150}{100} = 1{,}5\ {}^\circ\text{X}$ y el cero está corrido $-10$: $X = 1{,}5\,C - 10$. Para saber dónde **coinciden** las dos escalas, iguala $X = C$: $C = 1{,}5\,C - 10 \Rightarrow C = 20$. Celsius y Fahrenheit coinciden en $-40$.

@teoria Variaciones de temperatura
Cuando una temperatura **cambia**, compara cuántas divisiones avanzó en cada escala. Entre los puntos fijos hay 100 divisiones Celsius, 180 Fahrenheit y 100 kelvin, así que:

$$\frac{\Delta C}{5} = \frac{\Delta F}{9} = \frac{\Delta K}{5} \qquad\Longrightarrow\qquad \Delta K = \Delta C, \qquad \Delta F = 1{,}8\,\Delta C$$

@fig {"t":"geo","pts":{"_a1":[-0.18,-0.45],"_a2":[-0.18,4.6],"_a3":[0.18,-0.45],"_a4":[0.18,4.6],"_ab":[0,-0.75],"_ah":[0.18,2.8],"_ai":[-0.18,2.8],"_aj":[0.18,0.8],"_ak":[-0.18,0.8],"_t1":[-0.45,0.8],"_t2":[-0.45,2.8],"_b1":[3.32,-0.45],"_b2":[3.32,4.6],"_b3":[3.68,-0.45],"_b4":[3.68,4.6],"_bb":[3.5,-0.75],"_bh":[3.68,2.8],"_bi":[3.32,2.8],"_bj":[3.68,0.8],"_bk":[3.32,0.8],"_w1":[3.95,0.8],"_w2":[3.95,2.8]},"shade":[["_ak","_aj","_ah","_ai"],["_bk","_bj","_bh","_bi"]],"seg":[["_a1","_a2"],["_a3","_a4"],["_a2","_a4"],["_b1","_b2"],["_b3","_b4"],["_b2","_b4"],["_t1","_ak"],["_t2","_ai"],["_bj","_w1"],["_bh","_w2"],["_aj","_bk","dash"],["_ah","_bi","dash"]],"circ":[{"c":"_ab","r":0.38,"fill":true},{"c":"_bb","r":0.38,"fill":true}],"txt":[{"at":[0,5.15],"t":"Celsius"},{"at":[3.5,5.15],"t":"Fahrenheit"},{"at":[-1.2,0.8],"t":"20 °C"},{"at":[-1.2,2.8],"t":"70 °C"},{"at":[4.65,0.8],"t":"68 °F"},{"at":[4.75,2.8],"t":"158 °F"},{"at":[1.75,2.1],"t":"sube 50 °C"},{"at":[1.75,1.5],"t":"= 90 °F"}],"w":280,"cap":"La misma subida se lee 50 divisiones en Celsius y 90 en Fahrenheit"}

> **Ejemplo:** pasar de $20\ {}^\circ\text{C}$ a $70\ {}^\circ\text{C}$ es subir $\Delta C = 50\ {}^\circ\text{C}$, que equivale a $50\ \text{K}$ y a $1{,}8 \times 50 = 90\ {}^\circ\text{F}$. Compruébalo con lecturas: $20\ {}^\circ\text{C} = 68\ {}^\circ\text{F}$ y $70\ {}^\circ\text{C} = 158\ {}^\circ\text{F}$, y $158 - 68 = 90$.

> **Ojo:** en una variación **no** se suma $32$ ni $273$: esos números solo corren el cero de la escala y, al restar dos lecturas, se cancelan.

> **Recuerda:** por eso un coeficiente de dilatación vale lo mismo en ${}^\circ\text{C}^{-1}$ que en $\text{K}^{-1}$, pero no en ${}^\circ\text{F}^{-1}$.

@teoria Dilatación lineal
Al calentarse, las moléculas vibran más y se separan un poco: el cuerpo se **dilata**. En varillas, rieles y cables lo que importa es el **largo**:

$$\Delta L = L_0\,\alpha\,\Delta T \qquad\qquad L_f = L_0\,(1 + \alpha\,\Delta T)$$

$L_0$ es la longitud inicial, $\Delta T$ el cambio de temperatura y $\alpha$ el **coeficiente de dilatación lineal** del material, en ${}^\circ\text{C}^{-1}$. Si la temperatura baja, $\Delta T$ es negativo y el cuerpo se contrae.

@fig {"t":"geo","pts":{"_w1":[0,3.0],"_w2":[0,-0.3],"_r1":[0,1.8],"_r2":[6,1.8],"_r3":[6,2.4],"_r4":[0,2.4],"_s1":[0,0.4],"_s2":[6.9,0.4],"_s3":[6.9,1.0],"_s4":[0,1.0],"_d2":[6,0.05],"_d4":[6.9,0.05]},"fill":[["_r1","_r2","_r3","_r4"],["_s1","_s2","_s3","_s4"]],"seg":[["_w1","_w2","ground"],["_r1","_r2"],["_r2","_r3"],["_r3","_r4"],["_s1","_s2"],["_s2","_s3"],["_s3","_s4"],["_r2","_d2","dash"],["_s2","_d4","dash"]],"len":[["_r4","_r3","L₀"],["_d2","_d4","ΔL"]],"txt":[{"at":[3,2.1],"t":"a T₀"},{"at":[3,0.7],"t":"a T mayor"}],"w":300,"cap":"La varilla caliente es más larga en ΔL (alargamiento exagerado para que se vea)"}

| Material | $\alpha$ (en ${}^\circ\text{C}^{-1}$) |
|---|---|
| Vidrio común | $9 \times 10^{-6}$ |
| Acero | $1{,}2 \times 10^{-5}$ |
| Cobre | $1{,}7 \times 10^{-5}$ |
| Latón | $1{,}9 \times 10^{-5}$ |
| Aluminio | $2{,}4 \times 10^{-5}$ |

> **Ejemplo:** un riel de acero de $20\ \text{m}$ pasa de $10\ {}^\circ\text{C}$ a $40\ {}^\circ\text{C}$: $\Delta L = 20 \times 1{,}2 \times 10^{-5} \times 30 = 7{,}2 \times 10^{-3}\ \text{m} = 7{,}2\ \text{mm}$.

> **Truco:** $\Delta L$ sale en la misma unidad que $L_0$. Además, $\alpha = 1{,}2 \times 10^{-5}\ {}^\circ\text{C}^{-1}$ significa que el acero crece $0{,}012\ \text{mm}$ por cada metro y por cada grado: $20 \times 30 \times 0{,}012 = 7{,}2\ \text{mm}$.

> **Recuerda:** si grafican el alargamiento $\Delta L$ contra la temperatura, sale una recta de pendiente $L_0\,\alpha$. Para comparar materiales no basta comparar pendientes: hay que dividir entre $L_0$.

@teoria Dilatación superficial y volumétrica
En una placa crece el **área** y en un sólido o en un líquido crece el **volumen**:

$$\Delta A = A_0\,\beta\,\Delta T \quad (\beta = 2\alpha) \qquad\qquad \Delta V = V_0\,\gamma\,\Delta T \quad (\gamma = 3\alpha)$$

Un **agujero** se dilata como si estuviera lleno del mismo material: al calentar la placa, el agujero se **agranda**, nunca se achica.

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[4,0],"_c":[4,4],"_d":[0,4],"_e":[-0.3,-0.3],"_f":[4.3,-0.3],"_g":[4.3,4.3],"_h":[-0.3,4.3],"_o":[2,2]},"seg":[["_a","_b"],["_b","_c"],["_c","_d"],["_d","_a"],["_e","_f","dash"],["_f","_g","dash"],["_g","_h","dash"],["_h","_e","dash"]],"circ":[{"c":"_o","r":1},{"c":"_o","r":1.15,"dash":true}],"txt":[{"at":[2,2],"t":"agujero"}],"w":220,"cap":"Al calentar, la placa y su agujero crecen en la misma proporción (línea punteada)"}

> **Ejemplo:** una plancha de aluminio de $2\ \text{m}^2$ se calienta $50\ {}^\circ\text{C}$. Como $\beta = 2(2{,}4 \times 10^{-5}) = 4{,}8 \times 10^{-5}\ {}^\circ\text{C}^{-1}$: $\Delta A = 2 \times 4{,}8 \times 10^{-5} \times 50 = 4{,}8 \times 10^{-3}\ \text{m}^2 = 48\ \text{cm}^2$.

Los **líquidos** no tienen forma propia: solo se habla de su $\gamma$. Algunos valores en ${}^\circ\text{C}^{-1}$: mercurio $1{,}8 \times 10^{-4}$, glicerina $5 \times 10^{-4}$, alcohol $1{,}1 \times 10^{-3}$.

> **Recuerda:** al dilatarse, la masa no cambia pero el volumen crece, así que la densidad baja: $\rho_f = \dfrac{\rho_0}{1 + \gamma\,\Delta T}$.

> **Ojo:** el agua es la excepción: entre $0\ {}^\circ\text{C}$ y $4\ {}^\circ\text{C}$ se **contrae** al calentarse, y a $4\ {}^\circ\text{C}$ tiene su máxima densidad. Por eso las lagunas de la puna se congelan por arriba mientras abajo el agua sigue líquida.

@teoria Aplicaciones: juntas, anillos, derrames y láminas bimetálicas
- **Juntas de dilatación.** En rieles, puentes y veredas se deja un espacio igual al $\Delta L$ máximo que tendrá cada tramo.
- **Anillo que debe entrar en un eje.** Se calienta el anillo: su agujero crece como el material, $\Delta D = D_0\,\alpha\,\Delta T$, hasta igualar el diámetro del eje.
- **Líquido en un recipiente lleno.** Se dilatan los dos; lo que se derrama es la diferencia: $V_{\text{der}} = V_0\,(\gamma_{\text{líquido}} - \gamma_{\text{recipiente}})\,\Delta T$.
- **Dos varillas cuya diferencia de longitudes no cambia** con la temperatura: deben dilatarse lo mismo, $L_1\alpha_1 = L_2\alpha_2$. La más larga es la de menor $\alpha$.
- **Lámina bimetálica.** Dos tiras pegadas de metales con distinto $\alpha$. Al calentarse se curvan: la de mayor $\alpha$ queda por fuera, en el lado más largo de la curva. Así funcionan los termostatos de las planchas y de las termas.

@fig {"t":"geo","pts":{"_a1":[0,0],"_a2":[5,0],"_b1":[0,0.3],"_b2":[5,0.3],"_m1":[0,0.9],"_m2":[0,-0.5],"_n1":[7,0.9],"_n2":[7,-0.5]},"seg":[["_m1","_m2","ground"],["_n1","_n2","ground"],["_a1","_a2","bold"],["_b1","_b2","bold"]],"fn":[{"f":"-6+sqrt(36-pow(x-7,2))","dom":[7,11.44]},{"f":"-6+sqrt(39.69-pow(x-7,2))","dom":[7,11.66]}],"txt":[{"at":[2.5,0.75],"t":"latón (α mayor)"},{"at":[2.5,-0.4],"t":"acero (α menor)"},{"at":[2.5,1.4],"t":"fría"},{"at":[9.4,1.4],"t":"caliente"},{"at":[10.2,0.1],"t":"latón"},{"at":[8.6,-1.3],"t":"acero"}],"w":400,"cap":"Al calentarse, la lámina se curva hacia el metal que menos se dilata"}

> **Ejemplo:** un recipiente de vidrio ($\gamma = 3 \times 10^{-5}\ {}^\circ\text{C}^{-1}$) está lleno con $1\,000\ \text{cm}^3$ de glicerina ($\gamma = 5 \times 10^{-4}\ {}^\circ\text{C}^{-1}$) y se calienta $20\ {}^\circ\text{C}$. Se derraman $1\,000 \times (5 \times 10^{-4} - 3 \times 10^{-5}) \times 20 = 1\,000 \times 4{,}7 \times 10^{-4} \times 20 = 9{,}4\ \text{cm}^3$.

@formulas
- Conversión de lecturas: $\dfrac{C}{5} = \dfrac{F - 32}{9} = \dfrac{K - 273}{5}$
- Escala inventada: $\dfrac{X - X_{\text{hielo}}}{X_{\text{vapor}} - X_{\text{hielo}}} = \dfrac{C}{100}$; con dos pares de lecturas: $\dfrac{A - A_1}{A_2 - A_1} = \dfrac{B - B_1}{B_2 - B_1}$
- Variaciones: $\Delta K = \Delta C$, $\quad \Delta F = 1{,}8\,\Delta C$
- Lineal: $\Delta L = L_0\,\alpha\,\Delta T$, $\quad L_f = L_0(1 + \alpha\,\Delta T)$
- Superficial: $\Delta A = A_0\,\beta\,\Delta T$ con $\beta = 2\alpha$; $\quad$ volumétrica: $\Delta V = V_0\,\gamma\,\Delta T$ con $\gamma = 3\alpha$
- Derrame de un recipiente lleno: $V_{\text{der}} = V_0(\gamma_L - \gamma_R)\,\Delta T$
- Diferencia de longitudes constante: $L_1\alpha_1 = L_2\alpha_2$

@errores
- Sumar $32$ o $273$ al convertir una **variación** de temperatura.
- Invertir la fracción: escribir $F = \frac{5}{9}C + 32$ en lugar de $F = \frac{9}{5}C + 32$.
- Usar la temperatura final en vez de $\Delta T$ en $\Delta L = L_0\,\alpha\,\Delta T$.
- Usar $\alpha$ en una placa o en un volumen: van $2\alpha$ y $3\alpha$.
- Creer que el agujero de una placa se achica al calentarla.
- Olvidar que el recipiente también se dilata cuando un líquido se derrama.
- Mezclar unidades: $L_0$ en metros con $\Delta L$ en milímetros sin convertir.

@ejemplo De la teoría al ejercicio: dos lecturas relacionadas
@q
¿A qué temperatura la lectura de un termómetro Fahrenheit excede en $40$ a la lectura de un termómetro Celsius?
@idea
Se aplica **Escalas Celsius, Fahrenheit y Kelvin**. Las dos lecturas son del mismo cuerpo, así que cumplen la fórmula de conversión; el dato «excede en 40» da la segunda ecuación: $F = C + 40$.
@trad
Esquema: un mismo cuerpo y dos termómetros. Lecturas $C$ y $F$, con $F = C + 40$.

Ley: $\dfrac{C}{5} = \dfrac{F - 32}{9}$.

Reemplaza $F = C + 40$:

$$\frac{C}{5} = \frac{C + 40 - 32}{9} = \frac{C + 8}{9} \quad\Rightarrow\quad 9C = 5C + 40 \quad\Rightarrow\quad C = 10$$

Entonces $F = 10 + 40 = 50$. Comprueba: $1{,}8(10) + 32 = 50$.

**Respuesta: a $10\ {}^\circ\text{C}$, que equivalen a $50\ {}^\circ\text{F}$.**
@fast
Como $F = 1{,}8\,C + 32$, la diferencia entre las lecturas es $F - C = 0{,}8\,C + 32$. Iguala a $40$: $0{,}8\,C = 8$, así que $C = 10$. Con esta fórmula resuelves cualquier «excede en…» en una línea.

@ejemplo De la teoría al ejercicio: escala inventada
@q
Un termómetro con escala $X$ marca $-20\ {}^\circ\text{X}$ en el hielo fundente y $180\ {}^\circ\text{X}$ en el agua hirviendo, a nivel del mar. a) ¿Cuánto marca cuando la temperatura es $37\ {}^\circ\text{C}$? b) ¿A qué temperatura las escalas $X$ y Celsius marcan lo mismo?

@fig {"t":"geo","pts":{"_a1":[-0.18,-0.45],"_a2":[-0.18,4.6],"_a3":[0.18,-0.45],"_a4":[0.18,4.6],"_ab":[0,-0.75],"_ah":[0.18,1.48],"_ai":[-0.18,1.48],"_t1":[-0.45,0],"_t2":[-0.45,1.48],"_t3":[-0.45,4],"_u1":[-0.18,0],"_u2":[-0.18,1.48],"_u3":[-0.18,4],"_b1":[3.32,-0.45],"_b2":[3.32,4.6],"_b3":[3.68,-0.45],"_b4":[3.68,4.6],"_bb":[3.5,-0.75],"_bh":[3.68,1.48],"_bi":[3.32,1.48],"_v1":[3.68,0],"_v2":[3.68,1.48],"_v3":[3.68,4],"_w1":[3.95,0],"_w2":[3.95,1.48],"_w3":[3.95,4],"_p1":[0.18,0],"_p2":[0.18,1.48],"_p3":[0.18,4],"_q1":[3.32,0],"_q2":[3.32,1.48],"_q3":[3.32,4]},"shade":[["_a1","_a3","_ah","_ai"],["_b1","_b3","_bh","_bi"]],"seg":[["_a1","_a2"],["_a3","_a4"],["_a2","_a4"],["_b1","_b2"],["_b3","_b4"],["_b2","_b4"],["_t1","_u1"],["_t2","_u2"],["_t3","_u3"],["_v1","_w1"],["_v2","_w2"],["_v3","_w3"],["_p1","_q1","dash"],["_p2","_q2","dash"],["_p3","_q3","dash"]],"circ":[{"c":"_ab","r":0.38,"fill":true},{"c":"_bb","r":0.38,"fill":true}],"txt":[{"at":[0,5.15],"t":"Celsius"},{"at":[3.5,5.15],"t":"escala X"},{"at":[-1.15,0],"t":"0 °C"},{"at":[-1.2,1.48],"t":"37 °C"},{"at":[-1.25,4],"t":"100 °C"},{"at":[4.75,0],"t":"−20 °X"},{"at":[4.55,1.48],"t":"X = ?"},{"at":[4.75,4],"t":"180 °X"}],"w":280}
@idea
Es una **escala inventada**: se conocen los dos puntos fijos de $X$, así que se plantea la misma fracción en las dos escalas (tarjeta **Escalas inventadas: termómetros arbitrarios**). La pregunta b) pide igualar las lecturas.
@trad
Esquema: dos termómetros lado a lado. Hielo: $0\ {}^\circ\text{C} \leftrightarrow -20\ {}^\circ\text{X}$; vapor: $100\ {}^\circ\text{C} \leftrightarrow 180\ {}^\circ\text{X}$.

Ley (Thales): $\dfrac{X - (-20)}{180 - (-20)} = \dfrac{C - 0}{100 - 0}$, es decir, $\dfrac{X + 20}{200} = \dfrac{C}{100}$, de donde $X = 2C - 20$.

a) Con $C = 37$: $X = 2(37) - 20 = 54\ {}^\circ\text{X}$.

b) Iguala las lecturas, $X = C$: $C = 2C - 20 \Rightarrow C = 20$. A $20\ {}^\circ\text{C}$ el termómetro $X$ también marca $20$.

**Respuesta: a) $54\ {}^\circ\text{X}$; b) a $20\ {}^\circ\text{C}$.**
@fast
Entre los puntos fijos hay $200$ divisiones $X$ y $100$ Celsius: cada grado Celsius vale $2$ grados $X$, y el cero de $X$ está corrido $-20$. Así sale $X = 2C - 20$ sin plantear fracciones, y con esa recta respondes las dos preguntas.

@ejemplo De la teoría al ejercicio: rieles del tren
@q
Los rieles de acero del Ferrocarril Central, que une Lima con Huancayo, miden $12{,}5\ \text{m}$ y se instalan una madrugada a $5\ {}^\circ\text{C}$. Al mediodía, bajo el sol de la sierra, pueden llegar a $45\ {}^\circ\text{C}$. ¿Qué espacio mínimo debe dejarse entre riel y riel? ($\alpha_{\text{acero}} = 1{,}2 \times 10^{-5}\ {}^\circ\text{C}^{-1}$)

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[5,0],"_c":[5,0.5],"_d":[0,0.5],"_e":[5.5,0],"_f":[10.5,0],"_g":[10.5,0.5],"_h":[5.5,0.5],"_p":[-0.3,-0.25],"_q":[10.8,-0.25]},"fill":[["_a","_b","_c","_d"],["_e","_f","_g","_h"]],"seg":[["_a","_b"],["_b","_c"],["_c","_d"],["_d","_a"],["_e","_f"],["_f","_g"],["_g","_h"],["_h","_e"],["_p","_q","ground"]],"len":[["_d","_c","12,5 m"],["_c","_h","junta"]],"w":340,"cap":"Riel y junta de dilatación (la junta está exagerada)"}
@idea
Es **Dilatación lineal**: de un riel importa su largo. La junta debe medir lo que crece el riel con el mayor aumento de temperatura.
@trad
Esquema: riel de $L_0 = 12{,}5\ \text{m}$; la temperatura sube de $5\ {}^\circ\text{C}$ a $45\ {}^\circ\text{C}$, así que $\Delta T = 40\ {}^\circ\text{C}$.

Ley: $\Delta L = L_0\,\alpha\,\Delta T$.

Reemplaza: $\Delta L = 12{,}5\ \text{m} \times 1{,}2 \times 10^{-5}\ {}^\circ\text{C}^{-1} \times 40\ {}^\circ\text{C} = 6 \times 10^{-3}\ \text{m}$.

**Respuesta: la junta debe medir al menos $6\ \text{mm}$.**
@fast
El acero crece $0{,}012\ \text{mm}$ por metro y por grado. Entonces $\Delta L = 12{,}5 \times 40 \times 0{,}012 = 500 \times 0{,}012 = 6\ \text{mm}$.

@ejercicio
id: f2-temperatura-e01
nivel: 1
diag: si
@q
Durante una gripe, el termómetro de Rosa marca $39\ {}^\circ\text{C}$. ¿Qué temperatura marcaría un termómetro graduado en la escala Fahrenheit?
@opts
A) $70{,}2\ {}^\circ\text{F}$
B) $102{,}2\ {}^\circ\text{F}$
C) $53{,}7\ {}^\circ\text{F}$
D) $127{,}8\ {}^\circ\text{F}$
E) $312\ {}^\circ\text{F}$
@ans B
@idea
Se pasa una **lectura** de Celsius a Fahrenheit con la fórmula de **Escalas Celsius, Fahrenheit y Kelvin**. Como es una lectura (no una variación), sí se suma 32.
@pista
Usa $\dfrac{C}{5} = \dfrac{F - 32}{9}$ con $C = 39$.
@trad
Esquema: un mismo cuerpo, $C = 39$; buscas $F$.

Ley: $\dfrac{C}{5} = \dfrac{F - 32}{9}$.

Reemplaza: $\dfrac{39}{5} = \dfrac{F - 32}{9} \Rightarrow F - 32 = \dfrac{9 \times 39}{5} = 70{,}2 \Rightarrow F = 102{,}2$.

**Respuesta: $102{,}2\ {}^\circ\text{F}$ (B).** La A olvida sumar 32, la C usa la fracción al revés ($\frac{5}{9}$) y la E es la lectura en kelvin.
@fast
$F = 1{,}8\,C + 32$. Calcula $1{,}8 \times 39 = 1{,}8 \times 40 - 1{,}8 = 72 - 1{,}8 = 70{,}2$ y suma 32: $102{,}2$.

@ejercicio
id: f2-temperatura-e02
nivel: 1
@q
Una varilla de cobre mide $2\ \text{m}$ a $15\ {}^\circ\text{C}$. ¿Cuánto se alarga si se calienta hasta $65\ {}^\circ\text{C}$? ($\alpha_{\text{Cu}} = 1{,}7 \times 10^{-5}\ {}^\circ\text{C}^{-1}$)
@opts
A) $0{,}51\ \text{mm}$
B) $3{,}4\ \text{mm}$
C) $2{,}21\ \text{mm}$
D) $1{,}7\ \text{mm}$
E) $0{,}85\ \text{mm}$
@ans D
@idea
Se aplica **Dilatación lineal**, $\Delta L = L_0\,\alpha\,\Delta T$: es una varilla, así que importa su largo. El dato clave es el **cambio** de temperatura, no la temperatura final.
@trad
Esquema: $L_0 = 2\ \text{m}$; de $15\ {}^\circ\text{C}$ a $65\ {}^\circ\text{C}$, así que $\Delta T = 50\ {}^\circ\text{C}$.

Ley: $\Delta L = L_0\,\alpha\,\Delta T$.

Reemplaza: $\Delta L = 2\ \text{m} \times 1{,}7 \times 10^{-5}\ {}^\circ\text{C}^{-1} \times 50\ {}^\circ\text{C} = 1{,}7 \times 10^{-3}\ \text{m} = 1{,}7\ \text{mm}$.

**Respuesta: $1{,}7\ \text{mm}$ (D).** La C usa $65$ en vez de $\Delta T = 50$; la B usa $2\alpha$, como si fuera una placa.
@fast
Multiplica primero $L_0 \cdot \Delta T = 2 \times 50 = 100$; luego $100 \times 1{,}7 \times 10^{-5} = 1{,}7 \times 10^{-3}\ \text{m}$. Así la potencia de 10 queda limpia.

@ejercicio
id: f2-temperatura-e03
nivel: 2
diag: si
@q
En Huancayo, una mañana de invierno, la temperatura sube $27\ {}^\circ\text{F}$ entre las 6 a. m. y el mediodía. ¿Cuántos kelvin subió la temperatura?
@opts
A) $15\ \text{K}$
B) $48{,}6\ \text{K}$
C) $288\ \text{K}$
D) $27\ \text{K}$
E) $-2{,}8\ \text{K}$
@ans A
@idea
Es una **variación** de temperatura («sube 27 °F»): tarjeta **Variaciones de temperatura**. Se usa $\dfrac{\Delta F}{9} = \dfrac{\Delta K}{5}$, sin sumar 32 ni 273.
@trad
Esquema: variación $\Delta F = 27\ {}^\circ\text{F}$; buscas $\Delta K$.

Ley: $\dfrac{\Delta F}{9} = \dfrac{\Delta K}{5}$.

Reemplaza: $\dfrac{27}{9} = \dfrac{\Delta K}{5} \Rightarrow \Delta K = 3 \times 5 = 15\ \text{K}$.

**Respuesta: $15\ \text{K}$ (A).** La C suma 273 y la E resta 32 ($\frac{27 - 32}{1{,}8}$): las dos tratan la variación como si fuera una lectura. La B multiplica por 1,8 en vez de dividir.
@fast
Una variación de $1{,}8\ {}^\circ\text{F}$ es $1\ \text{K}$: $\Delta K = \dfrac{27}{1{,}8} = 15$. Es justo lo que pasa al subir de $5\ {}^\circ\text{C}$ ($41\ {}^\circ\text{F}$) a $20\ {}^\circ\text{C}$ ($68\ {}^\circ\text{F}$).

@ejercicio
id: f2-temperatura-e04
nivel: 2
@q
Dos termómetros de escalas $A$ y $B$ se colocan juntos. Cuando $A$ marca $10\ {}^\circ\text{A}$, $B$ marca $30\ {}^\circ\text{B}$; y cuando $A$ marca $60\ {}^\circ\text{A}$, $B$ marca $130\ {}^\circ\text{B}$. ¿Cuánto marca $B$ cuando $A$ marca $40\ {}^\circ\text{A}$?

@fig {"t":"geo","pts":{"_a1":[-0.18,-0.45],"_a2":[-0.18,4.6],"_a3":[0.18,-0.45],"_a4":[0.18,4.6],"_ab":[0,-0.75],"_ah":[0.18,2.4],"_ai":[-0.18,2.4],"_t1":[-0.45,0],"_t2":[-0.45,2.4],"_t3":[-0.45,4],"_u1":[-0.18,0],"_u2":[-0.18,2.4],"_u3":[-0.18,4],"_b1":[3.32,-0.45],"_b2":[3.32,4.6],"_b3":[3.68,-0.45],"_b4":[3.68,4.6],"_bb":[3.5,-0.75],"_bh":[3.68,2.4],"_bi":[3.32,2.4],"_v1":[3.68,0],"_v2":[3.68,2.4],"_v3":[3.68,4],"_w1":[3.95,0],"_w2":[3.95,2.4],"_w3":[3.95,4],"_p1":[0.18,0],"_p2":[0.18,2.4],"_p3":[0.18,4],"_q1":[3.32,0],"_q2":[3.32,2.4],"_q3":[3.32,4]},"shade":[["_a1","_a3","_ah","_ai"],["_b1","_b3","_bh","_bi"]],"seg":[["_a1","_a2"],["_a3","_a4"],["_a2","_a4"],["_b1","_b2"],["_b3","_b4"],["_b2","_b4"],["_t1","_u1"],["_t2","_u2"],["_t3","_u3"],["_v1","_w1"],["_v2","_w2"],["_v3","_w3"],["_p1","_q1","dash"],["_p2","_q2","dash"],["_p3","_q3","dash"]],"circ":[{"c":"_ab","r":0.38,"fill":true},{"c":"_bb","r":0.38,"fill":true}],"txt":[{"at":[0,5.15],"t":"escala A"},{"at":[3.5,5.15],"t":"escala B"},{"at":[-1.2,0],"t":"10 °A"},{"at":[-1.2,2.4],"t":"40 °A"},{"at":[-1.2,4],"t":"60 °A"},{"at":[4.7,0],"t":"30 °B"},{"at":[4.45,2.4],"t":"?"},{"at":[4.8,4],"t":"130 °B"}],"w":280}
@opts
A) $80\ {}^\circ\text{B}$
B) $86{,}7\ {}^\circ\text{B}$
C) $70\ {}^\circ\text{B}$
D) $100\ {}^\circ\text{B}$
E) $90\ {}^\circ\text{B}$
@ans E
@idea
Son dos **escalas inventadas** con dos pares de lecturas conocidas: se aplica la proporción de Thales de la tarjeta **Escalas inventadas: termómetros arbitrarios**.
@trad
Esquema: los dos termómetros lado a lado con tres niveles: $(10;\ 30)$, $(40;\ B)$ y $(60;\ 130)$.

Ley: $\dfrac{A - A_1}{A_2 - A_1} = \dfrac{B - B_1}{B_2 - B_1}$.

Reemplaza: $\dfrac{40 - 10}{60 - 10} = \dfrac{B - 30}{130 - 30} \Rightarrow \dfrac{30}{50} = \dfrac{B - 30}{100} \Rightarrow B - 30 = 60$.

**Respuesta: $B = 90\ {}^\circ\text{B}$ (E).** La B sale de una regla de tres directa ($\frac{40 \times 130}{60}$), que ignora que los ceros de las escalas están corridos.
@fast
De $10$ a $60\ {}^\circ\text{A}$ ($50$ divisiones) la escala $B$ avanza de $30$ a $130$ ($100$ divisiones): cada grado $A$ vale $2$ grados $B$. De $10$ a $40$ hay $30\ {}^\circ\text{A}$, o sea $60\ {}^\circ\text{B}$: $30 + 60 = 90$.

@ejercicio
id: f2-temperatura-e05
nivel: 2
@q
Una placa de aluminio tiene un agujero circular de $100\ \text{cm}^2$ de área a $20\ {}^\circ\text{C}$. Si la placa se calienta hasta $220\ {}^\circ\text{C}$, ¿cuál será el área del agujero? ($\alpha_{\text{Al}} = 2{,}4 \times 10^{-5}\ {}^\circ\text{C}^{-1}$)
@opts
A) $100{,}48\ \text{cm}^2$
B) $99{,}04\ \text{cm}^2$
C) $100{,}96\ \text{cm}^2$
D) $101{,}44\ \text{cm}^2$
E) $101{,}06\ \text{cm}^2$
@ans C
@idea
Se aplica **Dilatación superficial y volumétrica**: el agujero se dilata como si estuviera lleno de aluminio, con $\beta = 2\alpha$. El agujero **crece**.
@trad
Esquema: agujero de $A_0 = 100\ \text{cm}^2$; $\Delta T = 220 - 20 = 200\ {}^\circ\text{C}$; $\beta = 2\alpha = 4{,}8 \times 10^{-5}\ {}^\circ\text{C}^{-1}$.

Ley: $\Delta A = A_0\,\beta\,\Delta T$.

Reemplaza: $\Delta A = 100\ \text{cm}^2 \times 4{,}8 \times 10^{-5}\ {}^\circ\text{C}^{-1} \times 200\ {}^\circ\text{C} = 0{,}96\ \text{cm}^2$.

Área final: $100 + 0{,}96 = 100{,}96\ \text{cm}^2$.

**Respuesta: $100{,}96\ \text{cm}^2$ (C).** La B supone que el agujero se achica; la A usa $\alpha$ en vez de $2\alpha$; la D usa $3\alpha$; la E usa $\Delta T = 220$.
@fast
$\beta\,\Delta T = 4{,}8 \times 10^{-5} \times 200 = 0{,}0096$: el área crece $0{,}96\,\%$. De $100\ \text{cm}^2$ pasa a $100{,}96\ \text{cm}^2$.

@ejercicio
id: f2-temperatura-e06
nivel: 2
@q
Un frasco de vidrio está completamente lleno con $1\,000\ \text{cm}^3$ de mercurio a $10\ {}^\circ\text{C}$. Si el conjunto se calienta hasta $110\ {}^\circ\text{C}$, ¿cuánto mercurio se derrama? ($\gamma_{\text{Hg}} = 1{,}8 \times 10^{-4}\ {}^\circ\text{C}^{-1}$; $\gamma_{\text{vidrio}} = 2{,}7 \times 10^{-5}\ {}^\circ\text{C}^{-1}$)
@opts
A) $18\ \text{cm}^3$
B) $15{,}3\ \text{cm}^3$
C) $2{,}7\ \text{cm}^3$
D) $20{,}7\ \text{cm}^3$
E) $16{,}83\ \text{cm}^3$
@ans B
@idea
Es un derrame (tarjeta **Aplicaciones: juntas, anillos, derrames y láminas bimetálicas**): se dilatan el mercurio **y** el frasco, y se derrama la **diferencia**.
@trad
Esquema: frasco lleno; $V_0 = 1\,000\ \text{cm}^3$ para los dos; $\Delta T = 110 - 10 = 100\ {}^\circ\text{C}$.

Ley: $V_{\text{der}} = V_0(\gamma_{\text{Hg}} - \gamma_{\text{vidrio}})\,\Delta T$.

Reemplaza: $\gamma_{\text{Hg}} - \gamma_{\text{vidrio}} = 1{,}8 \times 10^{-4} - 0{,}27 \times 10^{-4} = 1{,}53 \times 10^{-4}\ {}^\circ\text{C}^{-1}$. Entonces $V_{\text{der}} = 1\,000\ \text{cm}^3 \times 1{,}53 \times 10^{-4}\ {}^\circ\text{C}^{-1} \times 100\ {}^\circ\text{C} = 15{,}3\ \text{cm}^3$.

**Respuesta: $15{,}3\ \text{cm}^3$ (B).** La A olvida que el frasco también crece: $18\ \text{cm}^3$ es solo lo que crece el mercurio. La E usa $110$ en vez de $\Delta T = 100$.
@fast
Calcula lo que crece cada uno: el mercurio $1\,000 \times 1{,}8 \times 10^{-4} \times 100 = 18\ \text{cm}^3$ y el frasco $1\,000 \times 2{,}7 \times 10^{-5} \times 100 = 2{,}7\ \text{cm}^3$. Se derrama $18 - 2{,}7 = 15{,}3\ \text{cm}^3$.

@ejercicio
id: f2-temperatura-e07
nivel: 3
@q
Se quiere armar una pieza con una varilla de acero y otra de latón cuya diferencia de longitudes sea siempre $21\ \text{cm}$, a cualquier temperatura. ¿Cuánto debe medir la varilla de acero? ($\alpha_{\text{acero}} = 1{,}2 \times 10^{-5}\ {}^\circ\text{C}^{-1}$; $\alpha_{\text{latón}} = 1{,}9 \times 10^{-5}\ {}^\circ\text{C}^{-1}$)
@opts
A) $36\ \text{cm}$
B) $42\ \text{cm}$
C) $63\ \text{cm}$
D) $57\ \text{cm}$
E) $93\ \text{cm}$
@ans D
@idea
Si la diferencia de longitudes no cambia, las dos varillas deben **crecer lo mismo**: $L_1\alpha_1 = L_2\alpha_2$ (tarjeta **Aplicaciones: juntas, anillos, derrames y láminas bimetálicas**, que sale de la **Dilatación lineal**).
@pista
Con el mismo $\Delta T$, iguala $\Delta L_{\text{acero}} = \Delta L_{\text{latón}}$. ¿Cuál debe ser más larga?
@trad
Esquema: acero de largo $L_a$ y latón de largo $L_l$; con el mismo $\Delta T$ los dos deben alargarse igual.

Ley: $L_a\,\alpha_a\,\Delta T = L_l\,\alpha_l\,\Delta T \Rightarrow L_a(1{,}2) = L_l(1{,}9)$, así que $\dfrac{L_a}{L_l} = \dfrac{19}{12}$. La más larga es la de acero, que tiene menor $\alpha$.

Toma $L_a = 19k$ y $L_l = 12k$. La diferencia es $7k = 21\ \text{cm}$, de donde $k = 3$.

$L_a = 19(3) = 57\ \text{cm}$ y $L_l = 12(3) = 36\ \text{cm}$. Comprueba: $57(1{,}2) = 68{,}4$ y $36(1{,}9) = 68{,}4$.

**Respuesta: $57\ \text{cm}$ (D).** La A es la varilla de latón: sale si inviertes la proporción.
@fast
Las longitudes son inversamente proporcionales a los $\alpha$: acero : latón $= 19 : 12$. La diferencia son $7$ partes $= 21\ \text{cm}$; una parte vale $3\ \text{cm}$ y el acero tiene $19$ partes: $57\ \text{cm}$.

@ejercicio
id: f2-temperatura-e08
nivel: 3
@q
La gráfica muestra cuánto se alargan dos varillas $A$ y $B$ al calentarlas desde $0\ {}^\circ\text{C}$. A $0\ {}^\circ\text{C}$ la varilla $A$ mide $2\ \text{m}$ y la $B$ mide $1\ \text{m}$. Halla la razón $\dfrac{\alpha_A}{\alpha_B}$ entre sus coeficientes de dilatación lineal.

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[6,0],"_y":[0,3.6],"_pa":[5,3],"_pb":[5,2.25],"_t":[5,0],"_ya":[0,3],"_yb":[0,2.25]},"seg":[["_o","_x","arrow"],["_o","_y","arrow"],["_o","_pa","bold"],["_o","_pb","bold"],["_t","_pa","dash"],["_ya","_pa","dash"],["_yb","_pb","dash"]],"txt":[{"at":[5,-0.35],"t":"100"},{"at":[-0.4,3],"t":"2,4"},{"at":[-0.4,2.25],"t":"1,8"},{"at":[-0.3,-0.3],"t":"0"},{"at":[5.9,-0.4],"t":"T (°C)"},{"at":[0.95,3.65],"t":"ΔL (mm)"},{"at":[3.7,2.55],"t":"A"},{"at":[4.1,1.5],"t":"B"}],"w":300}
@opts
A) $\dfrac{2}{3}$
B) $\dfrac{4}{3}$
C) $\dfrac{3}{2}$
D) $\dfrac{3}{4}$
E) $\dfrac{8}{3}$
@ans A
@idea
En **Dilatación lineal**, $\Delta L = L_0\,\alpha\,\Delta T$: la pendiente de la recta $\Delta L$–$T$ es $L_0\,\alpha$, no solo $\alpha$. Hay que dividir entre la longitud inicial de cada varilla.
@trad
Esquema: de la gráfica, a $100\ {}^\circ\text{C}$ se lee $\Delta L_A = 2{,}4\ \text{mm}$ y $\Delta L_B = 1{,}8\ \text{mm}$; en los dos casos $\Delta T = 100\ {}^\circ\text{C}$.

Ley: $\alpha = \dfrac{\Delta L}{L_0\,\Delta T}$.

Reemplaza: $\alpha_A = \dfrac{2{,}4 \times 10^{-3}\ \text{m}}{2\ \text{m} \times 100\ {}^\circ\text{C}} = 1{,}2 \times 10^{-5}\ {}^\circ\text{C}^{-1}$ y $\alpha_B = \dfrac{1{,}8 \times 10^{-3}\ \text{m}}{1\ \text{m} \times 100\ {}^\circ\text{C}} = 1{,}8 \times 10^{-5}\ {}^\circ\text{C}^{-1}$.

Razón: $\dfrac{\alpha_A}{\alpha_B} = \dfrac{1{,}2}{1{,}8} = \dfrac{2}{3}$.

**Respuesta: $\dfrac{2}{3}$ (A).** La B ($\frac{4}{3}$) compara solo las pendientes y olvida que $A$ es el doble de larga.
@fast
Con el mismo $\Delta T$: $\dfrac{\alpha_A}{\alpha_B} = \dfrac{\Delta L_A / L_A}{\Delta L_B / L_B} = \dfrac{2{,}4 / 2}{1{,}8 / 1} = \dfrac{1{,}2}{1{,}8} = \dfrac{2}{3}$. $A$ se estira más solo porque es más larga: su material se dilata menos.
