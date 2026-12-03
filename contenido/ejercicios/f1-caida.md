@ejercicio
id: f1-caida-r01
tema: f1-caida
nivel: 3
@q
Un objeto en caída libre pasa por un punto $A$ con una rapidez de 10 m/s y, más abajo, por un punto $B$ con 30 m/s. ¿Qué distancia hay entre $A$ y $B$, y cuánto tarda el objeto en ir de $A$ a $B$?
@opts
A) 45 m y 3 s
B) 50 m y 2 s
C) 40 m y 2 s
D) 80 m y 2 s
E) 40 m y 4 s
@ans C
@idea
Tarjeta «La caída libre es un MRUV vertical»: en el tramo $AB$ el objeto baja (signo $+$), con $v_0 = 10$ m/s en $A$ y $v_f = 30$ m/s en $B$. El dato clave es que en $A$ **no** parte del reposo.
@pista
Toma $A$ como punto de partida. Para la distancia usa la fórmula que no tiene tiempo.
@trad
Esquema: tramo $AB$ de bajada; $v_0 = 10$ m/s en $A$, $v_f = 30$ m/s en $B$, $g = 10$ m/s²; acelera (signo $+$).

Distancia, con la fórmula sin tiempo, $v_f^{2} = v_0^{2} + 2g\,h$:

$$30^{2} = 10^{2} + 2(10)h \;\Rightarrow\; 800 = 20h \;\Rightarrow\; h = 40\ \text{m}$$

Tiempo: $v_f = v_0 + g\,t \Rightarrow 30 = 10 + 10t \Rightarrow t = 2$ s.

**Respuesta: 40 m y 2 s (C).** La A supone que parte del reposo en $A$; la B suma los cuadrados en vez de restarlos; la D olvida el 2 de $2gh$; la E divide $10 + 30$ entre $g$.
@fast
La rapidez sube 20 m/s, a 10 m/s por segundo: $t = 2$ s. La rapidez media del tramo es $\dfrac{10 + 30}{2} = 20$ m/s, así que $h = 20(2) = 40$ m.

@ejercicio
id: f1-caida-r02
tema: f1-caida
nivel: 5
@q
Un globo aerostático sube verticalmente con rapidez constante de 10 m/s. Cuando se encuentra a 75 m del suelo, desde el globo se suelta un saco de arena. ¿Cuánto tiempo tarda el saco en llegar al suelo?

@fig {"t":"geo","pts":{"_s1":[-2.6,0],"_s2":[3.2,0],"_g":[0,8.8],"_c1":[-0.35,7.5],"_c2":[0.35,7.5],"_c3":[0.35,7.95],"_c4":[-0.35,7.95],"_q1":[-0.62,8.15],"_q2":[0.62,8.15],"_v0":[1.4,7.4],"_v1":[1.4,9],"_r0":[-1.6,0],"_r1":[-1.6,7.5],"_k0a":[-1.8,0],"_k0b":[-1.4,0],"_k1a":[-1.8,7.5],"_k1b":[-1.4,7.5]},"circ":[{"c":"_g","r":0.9,"fill":true}],"fill":[["_c1","_c2","_c3","_c4"]],"seg":[["_s1","_s2","ground"],["_c1","_c2"],["_c2","_c3"],["_c3","_c4"],["_c4","_c1"],["_c4","_q1"],["_c3","_q2"],["_v0","_v1","force"],["_r0","_r1"],["_k0a","_k0b"],["_k1a","_k1b"],["_c1","_k1b","dash"]],"len":[["_r0","_r1","75 m"]],"txt":[{"at":[2.3,8.2],"t":"10 m/s"}],"w":240}
@opts
A) 5 s
B) 3 s
C) $\sqrt{15}$ s
D) 7,5 s
E) 4 s
@ans A
@idea
Tarjeta «Ecuación vectorial: lanzamientos desde una altura». La trampa está en «se suelta desde el globo»: justo al soltarlo, el saco se mueve con el globo, así que **parte hacia arriba con 10 m/s**, no desde el reposo.
@pista
Justo al soltarlo, ¿qué velocidad tiene el saco? Es la misma que la del globo.
@trad
Esquema: positivo hacia arriba. El saco parte a 75 m del suelo con $v_0 = +10$ m/s (la velocidad del globo) y termina en el suelo: $\Delta y = -75$ m.

Ecuación vectorial:

$$-75 = 10t - 5t^{2} \;\Rightarrow\; t^{2} - 2t - 15 = 0 \;\Rightarrow\; (t - 5)(t + 3) = 0$$

Se descarta $t = -3$: el saco tarda $t = 5$ s.

**Respuesta: 5 s (A).** La C supone que el saco parte del reposo ($75 = 5t^{2}$); la B toma los 10 m/s hacia abajo; la E es solo la caída desde el punto más alto, sin el segundo de subida; la D supone que el saco baja con 10 m/s constantes.
@fast
El saco sube 1 s más, hasta detenerse, y gana $5(1^{2}) = 5$ m: queda a 80 m del suelo. Desde allí cae desde el reposo: $80 = 5t^{2} \Rightarrow t = 4$ s. Total: $1 + 4 = 5$ s.

@ejercicio
id: f1-caida-r03
tema: f1-caida
nivel: 6
@q
Desde un mismo punto del suelo se lanzan verticalmente hacia arriba dos esferas, ambas con 40 m/s; la segunda se lanza 2 s después que la primera. ¿A qué altura del suelo se cruzan?
@opts
A) 80 m
B) 60 m
C) 30 m
D) 75 m
E) 5 m
@ans D
@idea
Combina dos tarjetas. «Encuentro de dos cuerpos en la misma vertical»: como **no salen al mismo tiempo**, no vale el atajo $t_e = \frac{H}{v_0}$ y hay que escribir la posición de cada una con su propio tiempo. «Simetría del movimiento vertical»: se cruzan a la misma altura, una bajando y otra subiendo.
@pista
Si la primera lleva $t$ segundos en el aire, la segunda lleva $t - 2$. Iguala sus alturas.
@trad
Esquema: gráfica altura–tiempo de las dos esferas. Cada una es una parábola; la segunda es la primera corrida 2 s a la derecha.

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[10.8,0],"_h2":[0,9],"_c":[5,7.5],"_c0":[5,0],"_c1":[0,7.5]},"seg":[["_o","_t2","arrow"],["_o","_h2","arrow"],["_c","_c0","dash"],["_c","_c1","dash"]],"fn":[{"f":"4*x-0.5*x*x","dom":[0,8]},{"f":"4*(x-2)-0.5*(x-2)*(x-2)","dom":[2,10],"dash":true}],"dots":["_c"],"txt":[{"at":[11.1,-0.45],"t":"t (s)"},{"at":[0.9,9.1],"t":"h (m)"},{"at":[2,-0.45],"t":"2"},{"at":[5,-0.45],"t":"5"},{"at":[-0.5,7.5],"t":"75"}],"w":300,"cap":"Línea continua: 1.ª esfera; punteada: 2.ª esfera, lanzada 2 s después"}

Posiciones, con $t$ medido desde el primer lanzamiento ($t \geq 2$ s para la segunda):

$$y_1 = 40t - 5t^{2} \qquad\qquad y_2 = 40(t - 2) - 5(t - 2)^{2}$$

Igualdad de alturas:

$$40t - 5t^{2} = 40t - 80 - 5t^{2} + 20t - 20$$

$$0 = 20t - 100 \;\Rightarrow\; t = 5\ \text{s}$$

Altura: $y_1 = 40(5) - 5(5^{2}) = 200 - 125 = 75$ m. Comprueba con la segunda, que lleva 3 s: $40(3) - 5(3^{2}) = 75$ m ✓.

**Respuesta: 75 m (D).** La A supone que se cruzan en la cima; la B es la altura de la primera cuando se lanza la segunda; la C sale de olvidar el $\tfrac{1}{2}$ en las dos ecuaciones; la E es lo que la primera bajó desde su cima, no la altura.
@fast
Las cimas ocurren en $t = 4$ s (primera) y $t = 6$ s (segunda). Por simetría se cruzan justo a la mitad, en $t = 5$ s: 1 s después de la cima de una y 1 s antes de la cima de la otra. Altura: $H_{\max} - 5(1^{2}) = 80 - 5 = 75$ m.

@ejercicio
id: f1-caida-r04
tema: f1-caida
nivel: 6
@q
Desde la azotea de un edificio se lanza una piedra verticalmente hacia arriba. La gráfica v–t describe su movimiento desde el lanzamiento hasta que llega al piso, en $t = 6$ s (positivo hacia arriba). ¿Cuál es la altura del edificio?

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[7.2,0],"_v1":[0,-4.6],"_v2":[0,2.9],"_q0":[0,2],"_q6":[6,-4],"_f6":[6,0],"_g":[0,-4]},"seg":[["_o","_t2","arrow"],["_v1","_v2","arrow"],["_q0","_q6","bold"],["_q6","_f6","dash"],["_q6","_g","dash"]],"dots":["_q0","_q6"],"txt":[{"at":[7.5,0.35],"t":"t (s)"},{"at":[1.1,3],"t":"v (m/s)"},{"at":[-0.5,2],"t":"20"},{"at":[-0.65,-4],"t":"−40"},{"at":[6,0.4],"t":"6"}],"w":250}
@opts
A) 100 m
B) 80 m
C) 20 m
D) 120 m
E) 60 m
@ans E
@idea
Une este tema con **MRU y MRUV**: en la tarjeta «Gráfica v–t: pendiente y área», el área con signo es el desplazamiento. Con la tarjeta «Ecuación vectorial: lanzamientos desde una altura», ese desplazamiento sale negativo porque la piedra termina debajo de la azotea.
@pista
Halla el instante en que la velocidad se hace cero. Las áreas sobre el eje del tiempo suman y las de abajo restan.
@trad
Esquema: positivo hacia arriba. La recta va de $+20$ m/s a $-40$ m/s en 6 s; su pendiente es $\dfrac{-40 - 20}{6} = -10$ m/s², que es $-g$: es una caída libre.

La velocidad se anula cuando $0 = 20 - 10t$, o sea en $t = 2$ s: ahí la piedra está en su punto más alto.

Áreas: de 0 a 2 s, triángulo sobre el eje, $\tfrac{1}{2}(2)(20) = 20$ m (sube). De 2 a 6 s, triángulo bajo el eje, $\tfrac{1}{2}(4)(40) = 80$ m (baja).

Desplazamiento: $\Delta y = 20 - 80 = -60$ m. La piedra terminó 60 m debajo de la azotea: esa es la altura del edificio.

**Respuesta: 60 m (E).** La A suma las áreas sin signo (es la distancia recorrida); la B es la altura máxima sobre el piso; la C es lo que la piedra sube sobre la azotea; la D multiplica 20 m/s por 6 s.
@fast
Con la velocidad media del MRUV: $\Delta y = \left(\dfrac{v_0 + v_f}{2}\right)t = \left(\dfrac{20 + (-40)}{2}\right)(6) = -60$ m. El edificio mide 60 m.
