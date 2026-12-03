@ejercicio
id: f1-circular-r01
tema: f1-circular
nivel: 3
@q
En un reloj de agujas, el minutero mide $6\ \text{cm}$ y el horario, $4\ \text{cm}$. ¿Cuántas veces mayor es la rapidez del extremo del minutero que la rapidez del extremo del horario?

@fig {"t":"geo","pts":{"O":[0,0],"_m":[0,6],"_h":[4,0],"_k0":[7,0],"_k1":[6.062,3.5],"_k2":[3.5,6.062],"_k3":[0,7],"_k4":[-3.5,6.062],"_k5":[-6.062,3.5],"_k6":[-7,0],"_k7":[-6.062,-3.5],"_k8":[-3.5,-6.062],"_k9":[0,-7],"_k10":[3.5,-6.062],"_k11":[6.062,-3.5]},"circ":[{"c":"O","r":7.6}],"seg":[["O","_m","bold"],["O","_h","bold"]],"len":[["O","_m","6 cm"],["O","_h","4 cm"]],"dots":["_k0","_k1","_k2","_k3","_k4","_k5","_k6","_k7","_k8","_k9","_k10","_k11"],"nolab":true,"w":200}
@opts
A) $12$
B) $1{,}5$
C) $18$
D) $8$
E) $36$
@ans C
@idea
Tarjetas «Periodo, frecuencia y velocidad angular» y «Velocidad tangencial». El minutero da una vuelta en $1$ hora y el horario en $12$ horas: sus velocidades angulares están en razón $12$. Luego $v = \omega R$ agrega la razón de las longitudes.
@pista
Compara primero los periodos: $T_{\text{min}} = 1\ \text{h}$ y $T_{\text{hor}} = 12\ \text{h}$. ¿Qué relación hay entre sus $\omega$?
@trad
Esquema: dos MCU con el mismo centro; el extremo de cada aguja recorre una circunferencia de radio igual a su longitud.

Periodos: $T_m = 1\ \text{h}$ y $T_h = 12\ \text{h}$. Como $\omega = \dfrac{2\pi}{T}$: $\dfrac{\omega_m}{\omega_h} = \dfrac{T_h}{T_m} = 12$.

Rapideces: $v = \omega R \Rightarrow \dfrac{v_m}{v_h} = \dfrac{\omega_m}{\omega_h} \cdot \dfrac{R_m}{R_h} = 12 \cdot \dfrac{6\ \text{cm}}{4\ \text{cm}} = 18$.

**Respuesta: $18$ (C).**
@fast
$12$ veces por el giro y $1{,}5$ veces por la longitud: $12 \times 1{,}5 = 18$. **Respuesta: $18$ (C).**

@ejercicio
id: f1-circular-r02
tema: f1-circular
nivel: 5
@q
Una partícula parte del reposo desde el punto $A$ de una circunferencia de $2\ \text{m}$ de radio y la recorre con aceleración angular constante de $\dfrac{\pi}{12}\ \text{rad/s}^2$. ¿Cuál es el módulo de su desplazamiento a los $4\ \text{s}$ de iniciado el movimiento?
@opts
A) $\dfrac{4\pi}{3}\ \text{m}$
B) $2\ \text{m}$
C) $2\sqrt{2}\ \text{m}$
D) $4\ \text{m}$
E) $2\sqrt{3}\ \text{m}$
@ans E
@idea
Tarjetas «MCUV: aceleración angular y aceleración total» y «Ángulo barrido, arco y cuerda». «Parte del reposo» con «aceleración angular constante» da el ángulo con $\theta = \dfrac{\alpha t^2}{2}$; «módulo de su desplazamiento» pide la **cuerda**, no el arco.
@pista
Halla el ángulo barrido en $4\ \text{s}$ y pásalo a grados. ¿Qué triángulo forman los dos radios y la cuerda?
@trad
Esquema: la partícula sale de $A$ y a los $4\ \text{s}$ está en $B$; el desplazamiento es la cuerda $\overline{AB}$.

Ángulo barrido (MCUV desde el reposo): $\theta = \dfrac{\alpha t^2}{2} = \dfrac{1}{2} \cdot \dfrac{\pi}{12} \cdot 4^2 = \dfrac{2\pi}{3}\ \text{rad} = 120^\circ$.

@fig {"t":"geo","pts":{"O":[0,0],"A":[2,0],"B":[-1,1.732]},"circ":[{"c":"O","r":2,"dash":true}],"seg":[["O","A"],["O","B"],["A","B","force"]],"ang":[{"v":"O","a":"A","b":"B","t":"120°","r":10}],"w":220}

El triángulo $AOB$ es isósceles ($OA = OB = 2\ \text{m}$). Su altura desde $O$ parte en dos la cuerda y el ángulo: cada mitad de la cuerda mide $2\operatorname{sen}60^\circ = 2 \cdot \dfrac{\sqrt{3}}{2} = \sqrt{3}\ \text{m}$.

Desplazamiento: $AB = 2\sqrt{3}\ \text{m} \approx 3{,}46\ \text{m}$. El recorrido sería el arco: $\theta R = \dfrac{4\pi}{3}\ \text{m}$.

**Respuesta: $2\sqrt{3}\ \text{m}$ (E).**
@fast
$\theta = \dfrac{\pi}{24} \cdot 16 = \dfrac{2\pi}{3}$, o sea $120^\circ$, y la cuerda de $120^\circ$ mide $R\sqrt{3} = 2\sqrt{3}\ \text{m}$. **Respuesta: $2\sqrt{3}\ \text{m}$ (E).**

@ejercicio
id: f1-circular-r03
tema: f1-circular
nivel: 6
@q
La polea $A$, de $10\ \text{cm}$ de radio, parte del reposo con aceleración angular constante de $6\ \text{rad/s}^2$ y mueve, mediante una faja que no resbala, a la polea $B$, de $45\ \text{cm}$ de radio. ¿Cuál es el módulo de la aceleración de un punto del borde de $B$ un segundo después del arranque?

@fig {"t":"geo","pts":{"_ca":[0,0],"_cb":[7,0],"_u1":[-0.5,0.866],"_u2":[4.75,3.897],"_l1":[-0.5,-0.866],"_l2":[4.75,-3.897]},"circ":[{"c":"_ca","r":1},{"c":"_cb","r":4.5}],"seg":[["_u1","_u2"],["_l1","_l2"]],"dots":["_ca","_cb"],"txt":[{"at":[0,-2.7],"t":"A · 10 cm"},{"at":[7,-5.2],"t":"B · 45 cm"}],"w":300}
@opts
A) $0{,}6\ \text{m/s}^2$
B) $1\ \text{m/s}^2$
C) $1{,}4\ \text{m/s}^2$
D) $3{,}6\ \text{m/s}^2$
E) $0{,}8\ \text{m/s}^2$
@ans B
@idea
Tarjetas «Transmisión de movimiento: fajas, engranajes y ejes» y «MCUV: aceleración angular y aceleración total». La faja iguala en cada instante la rapidez de los bordes; por eso los bordes de $A$ y $B$ también tienen la misma aceleración **tangencial**. La aceleración **centrípeta**, en cambio, depende del radio de cada polea.
@pista
Con la polea $A$ halla la aceleración tangencial del borde y su rapidez al cabo de $1\ \text{s}$; luego calcula la aceleración centrípeta con el radio de $B$.
@trad
Esquema: $A$ —faja— $B$. Los bordes de las dos poleas se mueven igual que la faja: misma rapidez y misma aceleración tangencial en cada instante.

Aceleración tangencial del borde (igual en $A$ y en $B$): $a_t = \alpha_A R_A = 6 \cdot 0{,}10 = 0{,}6\ \text{m/s}^2$.

Rapidez del borde a los $1\ \text{s}$ (parte del reposo): $v = a_t\, t = 0{,}6 \cdot 1 = 0{,}6\ \text{m/s}$.

Aceleración centrípeta del borde de $B$: $a_c = \dfrac{v^2}{R_B} = \dfrac{0{,}36}{0{,}45} = 0{,}8\ \text{m/s}^2$.

Aceleración total (componentes perpendiculares): $a = \sqrt{a_t^2 + a_c^2} = \sqrt{0{,}36 + 0{,}64} = 1\ \text{m/s}^2$.

**Respuesta: $1\ \text{m/s}^2$ (B).**
@fast
$a_t = 0{,}6$ y $a_c = 0{,}8$ son el triángulo 3-4-5 multiplicado por $0{,}2$: $a = 5 \cdot 0{,}2 = 1\ \text{m/s}^2$. **Respuesta: $1\ \text{m/s}^2$ (B).**

@ejercicio
id: f1-circular-r04
tema: f1-circular
nivel: 6
@q
Un disco horizontal gira con velocidad angular constante alrededor de un eje vertical que pasa por su centro. Desde un orificio del disco se lanza verticalmente hacia arriba una pequeña esfera con $4\ \text{m/s}$. ¿Cuál es la menor velocidad angular del disco, en RPM, para que la esfera, al bajar, pase de nuevo por el mismo orificio? (Desprecia el aire; $g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_d1":[-6,-0.3],"_d2":[2.6,-0.3],"_d3":[2.6,0.3],"_d4":[-6,0.3],"_e1":[3.4,-0.3],"_e2":[6,-0.3],"_e3":[6,0.3],"_e4":[3.4,0.3],"_x0":[0,-0.3],"_x1":[0,-3.2],"_b":[3,1],"_v":[3,3.6],"_o1":[0,0.3],"_o2":[0,1.4]},"fill":[["_d1","_d2","_d3","_d4"],["_e1","_e2","_e3","_e4"]],"seg":[["_d1","_d2"],["_d2","_d3"],["_d3","_d4"],["_d4","_d1"],["_e1","_e2"],["_e2","_e3"],["_e3","_e4"],["_e4","_e1"],["_x0","_x1","bold"],["_b","_v","force","4 m/s"],["_o1","_o2","dash"]],"circ":[{"c":"_b","r":0.35,"fill":true}],"txt":[{"at":[3,-1],"t":"orificio"},{"at":[-0.8,-2.2],"t":"eje"}],"w":280}
@opts
A) $75$ RPM
B) $150$ RPM
C) $37{,}5$ RPM
D) $48$ RPM
E) $1{,}25$ RPM
@ans A
@idea
Tarjeta «Periodo, frecuencia y velocidad angular», junto con el lanzamiento vertical del tema anterior. La esfera sube y baja por la misma vertical mientras el orificio gira con el disco: para reencontrarse, el disco debe completar un número **entero** de vueltas durante el vuelo. La menor velocidad angular corresponde a **una sola vuelta**.
@pista
¿Cuánto dura el vuelo de la esfera hasta volver al nivel del disco? Ese tiempo debe ser el periodo del disco.
@trad
Esquema: la esfera hace un lanzamiento vertical; el orificio describe un MCU. Se reencuentran si, al volver la esfera, el orificio está en el mismo lugar: el disco dio $1$, $2$, $3$, … vueltas.

Tiempo de vuelo (sube y baja al mismo nivel): $t_v = \dfrac{2v_0}{g} = \dfrac{2 \cdot 4}{10} = 0{,}8\ \text{s}$.

Menor velocidad angular: una vuelta en ese tiempo, $T = 0{,}8\ \text{s}$, así que $\omega = \dfrac{2\pi}{0{,}8} = 2{,}5\pi\ \text{rad/s}$.

En RPM: $f = \dfrac{1}{0{,}8} = 1{,}25$ vueltas/s $= 1{,}25 \cdot 60 = 75$ RPM.

**Respuesta: $75$ RPM (A).**
@fast
Sube $0{,}4\ \text{s}$ y baja $0{,}4\ \text{s}$: el disco debe dar una vuelta cada $0{,}8\ \text{s}$, es decir, $\dfrac{60}{0{,}8} = 75$ vueltas por minuto. **Respuesta: $75$ RPM (A).**
