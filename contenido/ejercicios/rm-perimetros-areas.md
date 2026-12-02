@ejercicio
id: rm-perimetros-areas-r01
tema: rm-perimetros-areas
nivel: 3
@q
Un terreno de Huancayo tiene la forma de la figura: un rectángulo de 14 m por 9 m al que se le quitó una muesca rectangular de 4 m de ancho y 5 m de profundidad en el lado superior. Todos los ángulos son rectos. ¿Cuál es el perímetro del terreno, en metros?

@fig {"t":"geo","pts":{"_a":[0,0],"_b":[14,0],"_c":[14,9],"_d":[9,9],"_e":[9,4],"_f":[5,4],"_g":[5,9],"_h":[0,9]},"seg":[["_a","_b"],["_b","_c"],["_c","_d"],["_d","_e"],["_e","_f"],["_f","_g"],["_g","_h"],["_h","_a"]],"fill":[["_a","_b","_c","_d","_e","_f","_g","_h"]],"len":[["_a","_b","14 m"],["_a","_h","9 m"],["_e","_f","4 m"],["_f","_g","5 m"]],"w":320}
@opts
A) 46
B) 51
C) 60
D) 56
E) 66
@ans D
@idea
Se aplica **Figuras escalonadas: el perímetro del rectángulo envolvente**, pero con un detalle: la muesca no es un escalón, así que el rectángulo envolvente (14 por 9) solo da el perímetro base y hay que añadir los dos lados verticales de la muesca, que «entran» y «salen» del contorno.
@pista
Si no hubiera muesca, el perímetro sería $2(14 + 9)$. La muesca cambia el contorno: quita un tramo de 4 m arriba y agrega tres lados.
@trad
Sin la muesca el perímetro sería $2(14 + 9) = 46$ m.

Al hacer la muesca se quita un tramo de 4 m del lado superior y se agregan sus tres lados nuevos: 5 m + 4 m + 5 m. El perímetro cambia en $5 + 4 + 5 - 4 = 10$ m, es decir, en dos veces la profundidad.

Perímetro: $46 + 10 = 56$ m.

Comprobación recorriendo el contorno: $14 + 9 + 5 + 5 + 4 + 5 + 5 + 9 = 56$. (El lado superior queda en dos tramos de 5 m cada uno.)

**Respuesta: 56 (D).**
@fast
Una muesca (o un hueco que sale del borde) añade a $2(14 + 9)$ dos veces su profundidad: $46 + 2\cdot 5 = 56$. El ancho de la muesca (4 m) no importa.

@ejercicio
id: rm-perimetros-areas-r02
tema: rm-perimetros-areas
nivel: 5
@q
Un agricultor dispone de 120 m de malla para cercar un terreno rectangular y dividirlo en tres corrales iguales con dos cercas interiores paralelas a un mismo lado, como muestra la figura. ¿Cuál es el área máxima, en m², que puede cercar?

@fig {"t":"geo","pts":{"A":[0,0],"B":[5,0],"C":[5,3.2],"D":[0,3.2],"E":[1.667,0],"F":[1.667,3.2],"G":[3.333,0],"H":[3.333,3.2]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["E","F"],["G","H"]],"len":[["A","B","L"],["B","C","a"]],"w":320}
@opts
A) 450
B) 480
C) 600
D) 900
E) 400
@ans A
@idea
Se aplica **Cercos y áreas máximas**: la malla cubre dos lados de longitud $L$ y cuatro tramos de longitud $a$ (los dos lados menores y las dos cercas interiores). Se escribe el gasto como suma de dos cantidades cuyo producto es el área; el producto es máximo cuando las dos partes son iguales.
@pista
Cuenta los tramos de malla: dos de largo $L$ y cuatro de ancho $a$.
@trad
La malla usada es $2L + 4a = 120$ (dos lados mayores y cuatro tramos de longitud $a$: los dos lados menores y las dos cercas).

El área es $A = L\cdot a$. Como $2L \cdot 4a = 8\,A$, el área es máxima cuando el producto $2L\cdot 4a$ es máximo, y con suma fija ($2L + 4a = 120$) el producto es máximo cuando $2L = 4a = 60$.

Entonces $L = 30$ m y $a = 15$ m, y $A = 30\cdot 15 = 450$ m².

Comprobación: con $a = 14$, $L = 32$ y $A = 448$; con $a = 16$, $L = 28$ y $A = 448$. Ambos menores que 450.

**Respuesta: 450 (A).**
@fast
Reparte la malla en dos mitades iguales: 60 m para los lados de longitud $L$ ($2L = 60$) y 60 m para los tramos de ancho ($4a = 60$). Entonces $L = 30$, $a = 15$ y el área es 450. (La alternativa D, 900, sería el área sin cercas interiores: $30^2$.)

@ejercicio
id: rm-perimetros-areas-r03
tema: rm-perimetros-areas
nivel: 6
@q
En la figura, AC = 8 cm y CB = 4 cm. Sobre los segmentos AB, AC y CB se han trazado tres semicircunferencias, y se sombrea la región que queda dentro de la semicircunferencia mayor y fuera de las otras dos. ¿Cuánto vale, en cm, la razón $\dfrac{\text{área sombreada}}{\text{perímetro de la región sombreada}}$?

@fig {"t":"geo","pts":{"A":[0,0],"C":[8,0],"B":[12,0],"_o0":[0.091,1.042],"_o1":[0.362,2.052],"_o2":[0.804,3],"_o3":[1.404,3.857],"_o4":[2.143,4.596],"_o5":[3,5.196],"_o6":[3.948,5.638],"_o7":[4.958,5.909],"_o8":[6,6],"_o9":[7.042,5.909],"_o10":[8.052,5.638],"_o11":[9,5.196],"_o12":[9.857,4.596],"_o13":[10.596,3.857],"_o14":[11.196,3],"_o15":[11.638,2.052],"_o16":[11.909,1.042],"_s17":[11.97,0.347],"_s18":[11.879,0.684],"_s19":[11.732,1],"_s20":[11.532,1.286],"_s21":[11.286,1.532],"_s22":[11,1.732],"_s23":[10.684,1.879],"_s24":[10.347,1.97],"_s25":[10,2],"_s26":[9.653,1.97],"_s27":[9.316,1.879],"_s28":[9,1.732],"_s29":[8.714,1.532],"_s30":[8.468,1.286],"_s31":[8.268,1],"_s32":[8.121,0.684],"_s33":[8.03,0.347],"_t34":[7.939,0.695],"_t35":[7.759,1.368],"_t36":[7.464,2],"_t37":[7.064,2.571],"_t38":[6.571,3.064],"_t39":[6,3.464],"_t40":[5.368,3.759],"_t41":[4.695,3.939],"_t42":[4,4],"_t43":[3.305,3.939],"_t44":[2.632,3.759],"_t45":[2,3.464],"_t46":[1.429,3.064],"_t47":[0.936,2.571],"_t48":[0.536,2],"_t49":[0.241,1.368],"_t50":[0.061,0.695],"_O":[6,0],"_P":[4,0],"_Q":[10,0]},"seg":[["A","B"]],"arc":[{"c":"_O","r":6,"a0":0,"a1":180},{"c":"_P","r":4,"a0":0,"a1":180},{"c":"_Q","r":2,"a0":0,"a1":180}],"shade":[["A","_o0","_o1","_o2","_o3","_o4","_o5","_o6","_o7","_o8","_o9","_o10","_o11","_o12","_o13","_o14","_o15","_o16","B","_s17","_s18","_s19","_s20","_s21","_s22","_s23","_s24","_s25","_s26","_s27","_s28","_s29","_s30","_s31","_s32","_s33","C","_t34","_t35","_t36","_t37","_t38","_t39","_t40","_t41","_t42","_t43","_t44","_t45","_t46","_t47","_t48","_t49","_t50"]],"len":[["A","C","8 cm"],["C","B","4 cm"]],"dots":["A","C","B"],"w":340}
@opts
A) $\dfrac12$
B) $\dfrac23$
C) $\dfrac34$
D) $\dfrac43$
E) $\dfrac13$
@ans B
@idea
Se aplica **Traslado de regiones, círculos y semicírculos**: las áreas y los perímetros de semicírculos son proporcionales a $r^2$ y a $r$, y $\pi$ se queda sin evaluar hasta simplificar. El área es «grande menos las dos pequeñas» y el perímetro es la suma de los tres arcos.
@pista
Los radios son 6, 4 y 2 cm (diámetros 12, 8 y 4 cm).
@trad
Radios: la mayor, $\dfrac{12}{2} = 6$; las menores, $\dfrac82 = 4$ y $\dfrac42 = 2$.

**Área sombreada** (semicírculo mayor menos los dos menores):

$$\frac{\pi 6^2}{2} - \frac{\pi 4^2}{2} - \frac{\pi 2^2}{2} = 18\pi - 8\pi - 2\pi = 8\pi.$$

**Perímetro de la región:** la región está limitada por los tres arcos (el diámetro AB no forma parte de su borde):

$$\pi\cdot 6 + \pi\cdot 4 + \pi\cdot 2 = 12\pi.$$

Razón: $\dfrac{8\pi}{12\pi} = \dfrac23$ cm.

**Respuesta: $\dfrac23$ (B).**
@fast
Con $r = 6,\ 4,\ 2$ se cumple $r_1 = r_2 + r_3$. El perímetro es $\pi(r_1 + r_2 + r_3) = 12\pi$ y el área es $\dfrac{\pi}{2}\left(36 - 16 - 4\right) = 8\pi$. El factor $\pi$ se cancela: $\dfrac{8}{12} = \dfrac23$.

@ejercicio
id: rm-perimetros-areas-r04
tema: rm-perimetros-areas
nivel: 6
@q
ABCD es un rectángulo de 12 cm por 6 cm. M es el punto medio de BC y N es un punto de CD tal que DN es la tercera parte de CD. ¿Qué fracción del área del rectángulo es el área del triángulo AMN?

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"C":[12,6],"D":[0,6],"M":[12,3],"N":[4,6]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","M"],["M","N"],["N","A"]],"fill":[["A","B","C","D"]],"shade":[["A","M","N"]],"len":[["A","B","12 cm"],["B","C","6 cm"]],"w":320}
@opts
A) $\dfrac13$
B) $\dfrac38$
C) $\dfrac{5}{12}$
D) $\dfrac{7}{18}$
E) $\dfrac12$
@ans C
@idea
Se combinan **Áreas por suma y por diferencia** y las fracciones de un total: el triángulo AMN no tiene base ni altura conocidas, pero el rectángulo menos los tres triángulos rectángulos que lo rodean (ABM, MCN y NDA) lo deja como resto. Cada triángulo se expresa como fracción del área total.
@pista
Los tres triángulos que rodean a AMN son rectángulos y sus catetos son lados del rectángulo o partes de ellos.
@trad
Área del rectángulo: $12\cdot 6 = 72$ cm².

- Triángulo ABM: catetos $AB = 12$ y $BM = 3$ (M es punto medio de BC): $\dfrac{12\cdot 3}{2} = 18$.
- Triángulo ADN: catetos $AD = 6$ y $DN = 4$ (la tercera parte de 12): $\dfrac{6\cdot 4}{2} = 12$.
- Triángulo MCN: catetos $MC = 3$ y $CN = 12 - 4 = 8$: $\dfrac{3\cdot 8}{2} = 12$.

Suma de los tres: $18 + 12 + 12 = 42$. Área de AMN: $72 - 42 = 30$ cm².

Fracción: $\dfrac{30}{72} = \dfrac{5}{12}$.

**Respuesta: $\dfrac{5}{12}$ (C).**
@fast
Sin medidas, con el rectángulo igual a 1: ABM es $\dfrac12\cdot\dfrac12 = \dfrac14$; ADN es $\dfrac12\cdot\dfrac13 = \dfrac16$; MCN es $\dfrac12\cdot\dfrac12\cdot\dfrac23 = \dfrac16$. Lo que sobra es $1 - \dfrac14 - \dfrac16 - \dfrac16 = \dfrac{5}{12}$.
