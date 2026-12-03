@ejercicio
id: f2-ondas-r01
tema: f2-ondas
nivel: 3
@q
Un tubo de $25\ \text{cm}$ de longitud está cerrado en un extremo y abierto en el otro. Si el sonido viaja a $340\ \text{m/s}$, ¿cuáles son las dos frecuencias más bajas con las que resuena el tubo?
@opts
A) $340\ \text{Hz}$ y $680\ \text{Hz}$
B) $340\ \text{Hz}$ y $1020\ \text{Hz}$
C) $680\ \text{Hz}$ y $1360\ \text{Hz}$
D) $1360\ \text{Hz}$ y $4080\ \text{Hz}$
E) $680\ \text{Hz}$ y $2040\ \text{Hz}$
@ans B
@idea
Tarjeta «El sonido: eco y tubos sonoros». El dato que decide todo es que el tubo está **cerrado en un extremo**: en el modo fundamental mide $\frac{\lambda}{4}$ y solo existen los armónicos impares.
@pista
En un tubo cerrado, después del fundamental no viene el doble de la frecuencia, sino el triple.
@trad
**Esquema.** En el extremo cerrado hay un nodo y en el abierto, un vientre. En el modo fundamental el tubo mide un cuarto de longitud de onda.

**Ley.** $f_n = \dfrac{n\,v}{4L}$, con $n = 1, 3, 5, \ldots$

**Reemplazo.**

$$f_1 = \frac{340\ \text{m/s}}{4(0{,}25\ \text{m})} = 340\ \text{Hz} \qquad\qquad f_3 = 3f_1 = 1020\ \text{Hz}$$

**Respuesta: $340\ \text{Hz}$ y $1020\ \text{Hz}$ (B).** La A incluye un armónico par, que no existe en un tubo cerrado; la C es la de un tubo abierto; la E usa la fórmula del tubo abierto con armónicos impares, y la D toma el tubo como una longitud de onda completa.
@fast
$4L = 1\ \text{m}$, así que $f_1 = 340\ \text{Hz}$, y en un tubo cerrado los siguientes son $3f_1$, $5f_1$… Solo la B tiene $f_1$ y $3f_1$.

@ejercicio
id: f2-ondas-r02
tema: f2-ondas
nivel: 5
@q
En el experimento de la figura, un vibrador de frecuencia fija mueve un extremo de una cuerda que pasa por una polea y sostiene un bloque. Con un bloque de $9\ \text{kg}$, entre el vibrador y la polea se forman $2$ husos. Sin cambiar la frecuencia, ¿qué masa debe tener el bloque para que se formen $3$ husos?

@fig {"t":"geo","pts":{"_t1":[-1.2,-0.7],"_t2":[5.8,-0.7],"_v1":[-0.8,-0.7],"_v2":[0,-0.7],"_v3":[0,0.3],"_v4":[-0.8,0.3],"_s0":[0,0],"_s1":[6,0],"_p":[6,-0.35],"_h1":[6.35,-0.35],"_h2":[6.35,-1.8],"_b1":[5.95,-2.6],"_b2":[6.75,-2.6],"_b3":[6.75,-1.8],"_b4":[5.95,-1.8]},"seg":[["_t1","_t2","ground"],["_s0","_s1","dash"],["_h1","_h2"],["_t2","_p"],["_v1","_v2"],["_v2","_v3"],["_v3","_v4"],["_v4","_v1"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"]],"fn":[{"f":"0.4*sin(PI*x/3)","dom":[0,6]},{"f":"-0.4*sin(PI*x/3)","dom":[0,6]}],"circ":[{"c":"_p","r":0.35}],"fill":[["_v1","_v2","_v3","_v4"],["_b1","_b2","_b3","_b4"]],"txt":[{"at":[-0.4,0.65],"t":"vibrador"},{"at":[7.35,-2.2],"t":"9 kg"}],"w":320}
@opts
A) $6\ \text{kg}$
B) $13{,}5\ \text{kg}$
C) $20{,}25\ \text{kg}$
D) $3\ \text{kg}$
E) $4\ \text{kg}$
@ans E
@idea
Combina las tarjetas «Ondas estacionarias en una cuerda» ($f_n = \frac{nv}{2L}$) y «Rapidez de una onda en una cuerda» ($v = \sqrt{T/\mu}$). Lo delata que la frecuencia, la longitud y la cuerda no cambian: solo cambia la tensión, que es el peso del bloque.
@pista
Si la frecuencia y la longitud no cambian, $n\,v$ debe mantenerse constante. Para tener más husos, ¿la onda debe ir más rápido o más lento?
@trad
**Esquema.** La tensión de la cuerda es el peso del bloque: $T = Mg$. Se mantienen $f$, $L$ y $\mu$.

**Ley.** $f = \dfrac{n}{2L}\sqrt{\dfrac{T}{\mu}}$. Como $f$, $L$ y $\mu$ son fijos, $n\sqrt{T}$ es constante, es decir, $n_1^2\,T_1 = n_2^2\,T_2$.

**Reemplazo.**

$$2^2\,(9\ \text{kg})\,g = 3^2\,M\,g \quad\Longrightarrow\quad M = \frac{4(9\ \text{kg})}{9} = 4\ \text{kg}$$

**Respuesta: $4\ \text{kg}$ (E).** La A olvida que $v$ va con la raíz de la tensión, la B y la C suponen que más husos necesitan más tensión.
@fast
Más husos son ondas más cortas, y con la misma frecuencia eso significa ondas más lentas: la cuerda debe estar **menos** tensa (descarta B y C). Pasar de 2 a 3 husos exige $v \times \frac{2}{3}$, es decir, $T \times \frac{4}{9}$: $9 \cdot \frac{4}{9} = 4\ \text{kg}$.

@ejercicio
id: f2-ondas-r03
tema: f2-ondas
nivel: 6
@q
Un auto se acerca a una pared vertical con una rapidez de $20\ \text{m/s}$ mientras toca su bocina, de $400\ \text{Hz}$. ¿Qué frecuencia tiene el eco que escucha el conductor? (Rapidez del sonido: $340\ \text{m/s}$.)
@opts
A) $425\ \text{Hz}$
B) $400\ \text{Hz}$
C) $450\ \text{Hz}$
D) $355{,}6\ \text{Hz}$
E) $506{,}7\ \text{Hz}$
@ans C
@idea
Combina dos ideas de la tarjeta «Efecto Doppler» con el eco de la tarjeta «El sonido: eco y tubos sonoros». El sonido sufre dos cambios: primero llega a la pared desde una fuente que se acerca; luego la pared lo refleja hacia un observador (el conductor) que se acerca.
@pista
Trata a la pared como un observador quieto y luego como una fuente quieta que emite la frecuencia que recibió.
@trad
**Esquema.** Paso 1: fuente (auto) que se acerca a $20\ \text{m/s}$ y observador quieto (pared). Paso 2: fuente quieta (pared, que reemite lo que recibe) y observador (conductor) que se acerca a $20\ \text{m/s}$.

**Paso 1.** La fuente se acerca: signo menos en el denominador.

$$f_p = 400\cdot\frac{340}{340 - 20} = 400\cdot\frac{340}{320} = 425\ \text{Hz}$$

**Paso 2.** El observador se acerca: signo más en el numerador.

$$f_{\text{eco}} = 425\cdot\frac{340 + 20}{340} = 425\cdot\frac{360}{340} = 450\ \text{Hz}$$

**Respuesta: $450\ \text{Hz}$ (C).** La A se queda en el primer paso, la B usa el signo de alejamiento en el segundo paso, la D usa los signos de alejamiento en los dos pasos y la E pone $40\ \text{m/s}$ en la fórmula.
@fast
Juntando los dos pasos, el $340$ se simplifica: $f_{\text{eco}} = f\,\dfrac{v + u}{v - u} = 400\cdot\dfrac{360}{320} = 450\ \text{Hz}$. Como el auto se acerca, el eco tiene que salir mayor que $425\ \text{Hz}$: solo la C y la E cumplen, y la E dobla la rapidez.

@ejercicio
id: f2-ondas-r04
tema: f2-ondas
nivel: 6
@q
Dentro de un ascensor, una cuerda horizontal está atada a una pared de la cabina, pasa por una polea y sostiene un bloque, como muestra la figura. Con el ascensor en reposo, la cuerda vibra en su modo fundamental con $50\ \text{Hz}$. ¿Cuál es la frecuencia fundamental cuando el ascensor sube con una aceleración de $4{,}4\ \text{m/s}^2$? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_c1":[0,0],"_c2":[8,0],"_c3":[8,5],"_c4":[0,5],"_a":[0,3.5],"_q":[6.5,3.5],"_p":[6.5,3.1],"_k":[8,4.2],"_h1":[6.9,3.1],"_h2":[6.9,1.6],"_b1":[6.5,0.8],"_b2":[7.3,0.8],"_b3":[7.3,1.6],"_b4":[6.5,1.6],"_f1":[8.8,1.5],"_f2":[8.8,3.5]},"seg":[["_c1","_c2","bold"],["_c2","_c3","bold"],["_c3","_c4","bold"],["_c4","_c1","bold"],["_a","_q"],["_p","_k"],["_h1","_h2"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"],["_f1","_f2","force"]],"fn":[{"f":"3.5+0.3*sin(PI*x/6.5)","dom":[0,6.5],"dash":true},{"f":"3.5-0.3*sin(PI*x/6.5)","dom":[0,6.5],"dash":true}],"circ":[{"c":"_p","r":0.4}],"fill":[["_b1","_b2","_b3","_b4"]],"txt":[{"at":[9.2,2.5],"t":"a"},{"at":[3.2,4.2],"t":"cuerda"},{"at":[6.9,1.2],"t":"m"}],"w":300}
@opts
A) $72\ \text{Hz}$
B) $50\ \text{Hz}$
C) $37{,}4\ \text{Hz}$
D) $60\ \text{Hz}$
E) $41{,}7\ \text{Hz}$
@ans D
@idea
Combina la tarjeta «Rapidez de una onda en una cuerda» con la tarjeta «Ascensores y aceleración horizontal» de la lección de dinámica. La aceleración del ascensor cambia la tensión que hace el bloque, y la frecuencia fundamental $f_1 = \dfrac{v}{2L}$ es proporcional a $\sqrt{T}$.
@pista
Haz el DCL del bloque cuando el ascensor acelera hacia arriba: ¿la tensión es mayor o menor que su peso?
@trad
**DCL del bloque.** Tensión $T$ hacia arriba y peso $mg$ hacia abajo; el bloque acelera hacia arriba con el ascensor.

**Segunda ley.** $T - mg = ma$, así que $T = m(g + a) = m(10 + 4{,}4) = 14{,}4\,m$. En reposo era $T_0 = 10\,m$.

**Frecuencia.** $L$ y $\mu$ no cambian, y $f_1 = \dfrac{1}{2L}\sqrt{\dfrac{T}{\mu}}$, así que

$$\frac{f}{f_0} = \sqrt{\frac{T}{T_0}} = \sqrt{\frac{14{,}4}{10}} = \sqrt{1{,}44} = 1{,}2 \quad\Longrightarrow\quad f = 1{,}2(50\ \text{Hz}) = 60\ \text{Hz}$$

**Respuesta: $60\ \text{Hz}$ (D).** La A olvida la raíz, la B ignora la aceleración, la C usa $g - a$ y la E divide entre $1{,}2$ en vez de multiplicar.
@fast
El ascensor que sube acelerando funciona como una «gravedad efectiva» $g + a = 14{,}4\ \text{m/s}^2$. La tensión crece en la razón $1{,}44$ y la frecuencia en $\sqrt{1{,}44} = 1{,}2$: $50 \cdot 1{,}2 = 60\ \text{Hz}$.
