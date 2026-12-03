@ejercicio
id: f1-mru-r01
tema: f1-mru
nivel: 3
@q
Un tren de 200 m de longitud viaja con rapidez constante de 72 km/h y debe pasar por un puente de 400 m de largo. ¿Cuánto tiempo emplea en cruzar el puente completamente?
@opts
A) 10 s
B) 20 s
C) 8,3 s
D) 30 s
E) 40 s
@ans D
@idea
Tarjeta «Movimiento rectilíneo uniforme (MRU)»: rapidez constante, así que $d = vt$. La clave está en «completamente»: el tren no es un punto, y la distancia que avanza no es solo el largo del puente.
@pista
Sigue un solo punto del tren, por ejemplo la locomotora. ¿Cuánto avanza desde que entra al puente hasta que sale el último vagón?
@trad
Esquema: a la izquierda, la locomotora entra al puente; a la derecha, el último vagón acaba de salir.

@fig {"t":"geo","pts":{"_t1":[-0.5,0],"_p1":[4,0],"_p2":[12,0],"_t2":[16.5,0],"_i1":[0,0.15],"_i2":[4,0.15],"_i3":[4,1],"_i4":[0,1],"_f1":[12,0.15],"_f2":[16,0.15],"_f3":[16,1],"_f4":[12,1],"_m1":[4,1.6],"_m2":[16,1.6],"_d1":[4,-0.7],"_d2":[12,-0.7],"_k1":[4,-0.45],"_k2":[4,-0.95],"_k3":[12,-0.45],"_k4":[12,-0.95]},"seg":[["_t1","_p1"],["_p1","_p2","bold"],["_p2","_t2"],["_m1","_m2","arrow"],["_d1","_d2"],["_k1","_k2"],["_k3","_k4"]],"fill":[["_i1","_i2","_i3","_i4"],["_f1","_f2","_f3","_f4"]],"len":[["_d1","_d2","puente: 400 m"]],"txt":[{"at":[2,0.58],"t":"200 m"},{"at":[14,0.58],"t":"200 m"},{"at":[10,2.1],"t":"la locomotora avanza 600 m"}],"w":340}

Distancia que avanza la locomotora: el puente más el largo del tren, $d = 400 + 200 = 600$ m.

Rapidez en m/s: $v = 72 \cdot \dfrac{5}{18} = 20$ m/s.

MRU:

$$t = \frac{d}{v} = \frac{600\ \text{m}}{20\ \text{m/s}} = 30\ \text{s}$$

**Respuesta: 30 s (D).** La B toma solo el puente ($400 \div 20$); la A es el tiempo en que el tren está **todo** sobre el puente ($(400 - 200) \div 20$); la C sale de dividir 600 entre 72 sin convertir.

@ejercicio
id: f1-mru-r02
tema: f1-mru
nivel: 5
@q
La gráfica muestra la posición de dos móviles $A$ y $B$ que se desplazan sobre el eje $x$ con MRU. ¿En qué instante están separados 30 m **por segunda vez**?

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[11.2,0],"_x2":[0,7],"_a20":[10,6],"_b0":[0,6],"_b20":[10,2],"_pa":[5,3],"_pb":[5,4],"_q5":[5,0],"_g3":[0,3],"_g4":[0,4]},"seg":[["_o","_t2","arrow"],["_o","_x2","arrow"],["_o","_a20","bold"],["_b0","_b20","accent"],["_pb","_q5","dash"],["_pa","_g3","dash"],["_pb","_g4","dash"]],"dots":["_b0","_pa","_pb"],"txt":[{"at":[11.5,-0.45],"t":"t (s)"},{"at":[1,7.1],"t":"x (m)"},{"at":[5,-0.45],"t":"10"},{"at":[-0.5,3],"t":"30"},{"at":[-0.5,4],"t":"40"},{"at":[-0.5,6],"t":"60"},{"at":[10.35,6.25],"t":"A"},{"at":[10.35,1.75],"t":"B"}],"w":280}
@opts
A) 6 s
B) 12 s
C) 30 s
D) 10 s
E) 18 s
@ans E
@idea
Tarjetas «Gráfica x–t en el MRU» y «Tiempo de encuentro y tiempo de alcance»: de cada recta sale una ecuación $x = x_0 + vt$. «Por segunda vez» avisa que la separación de 30 m ocurre dos veces: una antes del encuentro y otra después, cuando ya se cruzaron.
@pista
Arma las dos ecuaciones de posición. Están separados 30 m cuando $|x_A - x_B| = 30$, y eso tiene dos soluciones.
@trad
Esquema: lee dos puntos de cada recta. $A$: $(0;\ 0)$ y $(10;\ 30)$. $\ B$: $(0;\ 60)$ y $(10;\ 40)$.

Velocidades (pendientes): $v_A = \dfrac{30 - 0}{10} = 3$ m/s y $v_B = \dfrac{40 - 60}{10} = -2$ m/s. Van uno hacia el otro.

Ecuaciones de posición: $x_A = 3t$ y $x_B = 60 - 2t$.

Antes del encuentro $B$ está más adelante y la separación es $x_B - x_A = 60 - 5t$. Después del encuentro $A$ ya pasó a $B$ y la separación es $x_A - x_B = 5t - 60$.

Primera vez: $60 - 5t = 30 \Rightarrow t = 6$ s. $\ $ Segunda vez: $5t - 60 = 30 \Rightarrow 5t = 90 \Rightarrow t = 18$ s.

Comprueba: en $t = 18$ s, $x_A = 54$ m y $x_B = 24$ m; están a $54 - 24 = 30$ m ✓.

**Respuesta: 18 s (E).** La A es la primera vez, la B es el encuentro ($60 \div 5 = 12$ s), la C sale de restar las rapideces y la D, de confundir «$A$ está en $x = 30$ m» con «están separados 30 m».
@fast
Se acercan a $3 + 2 = 5$ m/s. Para estar a 30 m por segunda vez tienen que «gastar» los 60 m que los separan y luego abrir otros 30 m: $90$ m en total. $\ t = \dfrac{90}{5} = 18$ s.

@ejercicio
id: f1-mru-r03
tema: f1-mru
nivel: 6
@q
Dos autos $A$ y $B$ parten juntos del mismo punto en $t = 0$ y se mueven en la misma dirección. La gráfica muestra cómo cambian sus velocidades. ¿En qué instante $B$ alcanza a $A$, y cuál es la mayor distancia que los separa antes del alcance?

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[9,0],"_v2":[0,9],"_a0":[0,5],"_a8":[8,5],"_b8":[8,8],"_c":[5,5],"_c0":[5,0]},"seg":[["_o","_t2","arrow"],["_o","_v2","arrow"],["_a0","_a8","bold"],["_o","_b8","accent"],["_c","_c0","dash"]],"dots":["_c"],"txt":[{"at":[9.3,-0.45],"t":"t (s)"},{"at":[1.2,9.15],"t":"v (m/s)"},{"at":[-0.55,5],"t":"10"},{"at":[5,-0.45],"t":"5"},{"at":[8.4,5.35],"t":"A"},{"at":[8.4,8.3],"t":"B"}],"w":260}
@opts
A) 5 s y 25 m
B) 10 s y 50 m
C) 10 s y 25 m
D) 5 s y 50 m
E) 10 s y 100 m
@ans C
@idea
Combina dos ideas. Tarjeta «Gráfica v–t: pendiente y área»: la pendiente da la aceleración de $B$ y el área es el desplazamiento. Tarjeta «Tiempo de encuentro y tiempo de alcance»: el alcance ocurre cuando los desplazamientos son iguales. Las rectas se cruzan cuando las **velocidades** son iguales, que no es lo mismo.
@pista
¿Qué pasa con la distancia entre los autos mientras $A$ es más rápido? ¿Y cuando $B$ lo supera en rapidez?
@trad
Esquema: $A$ va con MRU a 10 m/s. $B$ parte del reposo y llega a 10 m/s en 5 s, así que su aceleración es $a_B = \dfrac{10 - 0}{5} = 2$ m/s².

Alcance: como parten juntos, $B$ alcanza a $A$ cuando sus desplazamientos son iguales.

$$10\,t = \frac{1}{2}(2)\,t^{2} \quad\Rightarrow\quad t^{2} = 10\,t \quad\Rightarrow\quad t = 10\ \text{s}$$

Mayor separación: mientras $A$ es más rápido, la distancia entre ellos crece; cuando $B$ se vuelve más rápido, empieza a acortarla. Así que la separación es máxima cuando las velocidades son iguales: en $t = 5$ s, donde se cruzan las rectas.

En $t = 5$ s: $x_A = 10(5) = 50$ m y $x_B = \tfrac{1}{2}(2)(5^{2}) = 25$ m. Separación: $50 - 25 = 25$ m. Es el área del triángulo que queda entre las dos rectas, $\tfrac{1}{2}(5)(10) = 25$ m.

**Respuesta: 10 s y 25 m (C).** La A y la D toman el cruce de las rectas como alcance; la B toma como separación lo que avanzó $A$ en 5 s; en la E, 100 m es lo que recorrió cada auto hasta el alcance, no su separación.
@fast
Las áreas son iguales cuando el triángulo de $B$ «alcanza» al rectángulo de $A$. De 0 a 5 s, $A$ saca una ventaja igual al triángulo entre las rectas, $\tfrac{1}{2}(5)(10) = 25$ m: esa es la mayor separación. Por simetría, de 5 a 10 s $B$ recupera un triángulo igual. El alcance es en $t = 10$ s.

@ejercicio
id: f1-mru-r04
tema: f1-mru
nivel: 6
@q
Un bote, cuya rapidez respecto del agua es 5 m/s, parte del punto $A$ de la orilla de un río de 120 m de ancho cuyas aguas corren a 3 m/s. El botero quiere llegar al punto $B$, ubicado exactamente frente a $A$. ¿Cuánto tiempo tarda en cruzar?

@fig {"t":"geo","pts":{"_s1":[0,0],"_s2":[12,0],"_n1":[12,6],"_n2":[0,6],"_A":[6,0],"_B":[6,6],"_c1":[1.2,3],"_c2":[3.8,3],"_w1":[10.5,0],"_w2":[10.5,6]},"seg":[["_s1","_s2","ground"],["_n1","_n2","ground"],["_A","_B","dash"],["_c1","_c2","force"],["_w1","_w2","arrow"],["_w2","_w1","arrow"]],"dots":["_A","_B"],"len":[["_w1","_w2","120 m"]],"txt":[{"at":[6.45,0.45],"t":"A"},{"at":[6.45,5.55],"t":"B"},{"at":[2.5,3.6],"t":"corriente: 3 m/s"}],"w":320}
@opts
A) 24 s
B) 30 s
C) 40 s
D) 15 s
E) 60 s
@ans B
@idea
Une el tema con **Vectores**: la velocidad del bote respecto de la orilla es la suma de su velocidad respecto del agua y la velocidad de la corriente (tarjeta «Método del polígono»). Para llegar justo al frente esa suma debe ser perpendicular a la orilla. Luego el cruce es un MRU (tarjeta «Movimiento rectilíneo uniforme (MRU)»).
@pista
Si el bote apunta directo hacia $B$, la corriente lo arrastra río abajo. Tiene que apuntar un poco río arriba. Dibuja el triángulo de velocidades.
@trad
Esquema de velocidades: el bote apunta río arriba con 5 m/s; la corriente suma 3 m/s río abajo; la resultante apunta de $A$ hacia $B$.

@fig {"t":"geo","pts":{"_A":[0,0],"_V":[-3,4],"_R":[0,4]},"seg":[["_A","_V","force"],["_V","_R","force"],["_A","_R","arrow"]],"ang":[{"v":"_A","a":"_R","b":"_V","t":"37°"},{"v":"_R","a":"_A","b":"_V","right":true}],"txt":[{"at":[-2.5,1.9],"t":"5 m/s (bote)"},{"at":[-1.5,4.55],"t":"3 m/s (río)"},{"at":[0.45,2],"t":"v"}],"w":220}

Ley (suma de vectores): $\vec{v} = \vec{v}_{\text{bote}} + \vec{v}_{\text{río}}$. El triángulo es rectángulo, con hipotenusa 5 m/s y un cateto de 3 m/s.

$$v = \sqrt{5^{2} - 3^{2}} = \sqrt{16} = 4\ \text{m/s}$$

Es el triángulo 3-4-5: el bote apunta $37^\circ$ río arriba respecto de la recta $AB$.

MRU de $A$ a $B$:

$$t = \frac{d}{v} = \frac{120\ \text{m}}{4\ \text{m/s}} = 30\ \text{s}$$

**Respuesta: 30 s (B).** La A supone que el bote cruza a 5 m/s (así llegaría río abajo, no a $B$); la C divide entre la rapidez de la corriente; la D suma $5 + 3$ y la E resta $5 - 3$.
@fast
Triángulo 3-4-5: si el bote (hipotenusa) va a 5 m/s y la corriente (cateto) a 3 m/s, el avance hacia $B$ es de 4 m/s. $\ 120 \div 4 = 30$ s.
