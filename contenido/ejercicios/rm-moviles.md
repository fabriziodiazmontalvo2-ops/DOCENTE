@ejercicio
id: rm-moviles-r01
tema: rm-moviles
nivel: 3
@q
Un tren que va con rapidez constante demora 15 s en pasar frente a un poste y 40 s en cruzar completamente un túnel. Si el tren mide 180 m, ¿cuántos metros mide el túnel?
@opts
A) 120
B) 480
C) 300
D) 180
E) 600
@ans C
@idea
Se aplica **Trenes y túneles**: frente a un poste el tren recorre solo su propio largo, y al cruzar un túnel recorre largo del tren más largo del túnel ($L + T$). El primer dato permite hallar la velocidad.
@pista
Con el dato del poste halla la velocidad del tren en m/s.
@trad
Frente al poste el tren recorre su largo: 180 m en 15 s, entonces $v = \dfrac{180}{15} = 12$ m/s.

Al cruzar el túnel recorre, en 40 s, $12 \cdot 40 = 480$ m. Esa distancia es el largo del tren más el del túnel: $180 + T = 480$.

Entonces $T = 480 - 180 = 300$ m.

**Respuesta: 300 (C).**
@fast
Las 25 s extra (40 s menos 15 s) son el tiempo que tarda en recorrer el túnel: $25 \cdot 12 = 300$ m. Cuidado: 480 m es el recorrido total y no el largo del túnel.

@ejercicio
id: rm-moviles-r02
tema: rm-moviles
nivel: 5
@q
Una lancha recorre 60 km río arriba en 5 horas y el mismo trayecto río abajo en 3 horas. ¿Cuántas horas tardaría una balsa sin motor, arrastrada solo por la corriente, en recorrer 60 km?
@opts
A) 15
B) 8
C) 12
D) 16
E) 20
@ans A
@idea
Se aplica **Corrientes de río**: la balsa va exactamente a la velocidad de la corriente $c$, que se obtiene como $c = \dfrac{v_{\text{a favor}} - v_{\text{en contra}}}{2}$. Lo delata «sin motor, arrastrada solo por la corriente».
@pista
Calcula las velocidades de la lancha río arriba y río abajo.
@trad
Río abajo (a favor): $v + c = \dfrac{60}{3} = 20$ km/h.

Río arriba (en contra): $v - c = \dfrac{60}{5} = 12$ km/h.

Restando, $2c = 20 - 12 = 8$ y $c = 4$ km/h. (La lancha en agua quieta va a $v = 16$ km/h.)

La balsa avanza a la velocidad de la corriente: $t = \dfrac{60}{4} = 15$ horas.

**Respuesta: 15 (A).**
@fast
$c = \dfrac{20 - 12}{2} = 4$ km/h y el tiempo es $60 \div 4 = 15$ h. Cuidado: 8 h es la mitad de la suma de los tiempos y no tiene significado.

@ejercicio
id: rm-moviles-r03
tema: rm-moviles
nivel: 6
@q
Los pueblos A y B están separados 102 km. Un ciclista sale de A hacia B a 12 km/h. Dos horas después sale de B, hacia A, otro ciclista a 18 km/h. Junto con el primer ciclista sale de A un halcón que vuela a 50 km/h; va y viene entre uno y otro ciclista (mientras el segundo no ha partido, el halcón va y viene entre el primer ciclista y el pueblo B) sin detenerse hasta que los ciclistas se cruzan. ¿Cuántos kilómetros recorrió el halcón?
@opts
A) 184
B) 230
C) 250
D) 200
E) 276
@ans B
@idea
Se combinan **Encuentro y alcance** (con salida desfasada, la «ventaja») y **Distancia, velocidad y tiempo**: no hace falta seguir los viajes del halcón, solo el tiempo total que vuela, que es el tiempo que tardan los ciclistas en encontrarse.
@pista
Halla primero cuánto ha avanzado el primer ciclista en las 2 horas de ventaja y cuánta distancia queda entre ambos.
@trad
En las 2 primeras horas el ciclista A avanza $12 \cdot 2 = 24$ km. Entonces, cuando sale B, los ciclistas están separados $102 - 24 = 78$ km.

Desde ese momento van uno hacia el otro, con velocidades que se suman: $12 + 18 = 30$ km/h. Tardan $\dfrac{78}{30} = 2{,}6$ h en cruzarse.

El halcón voló desde que salió A: $2 + 2{,}6 = 4{,}6$ h.

Distancia del halcón: $50 \cdot 4{,}6 = 230$ km.

Comprobación del encuentro: A recorrió $12\cdot 4{,}6 = 55{,}2$ km y B recorrió $18\cdot 2{,}6 = 46{,}8$ km; juntos $55{,}2 + 46{,}8 = 102$ km.

**Respuesta: 230 (B).**
@fast
Tiempo total $= 2 + \dfrac{102 - 24}{12 + 18} = 4{,}6$ h; el halcón vuela todo ese tiempo a 50 km/h: $230$ km. Si olvidas las 2 horas de ventaja (usando $102/30 = 3{,}4$ h) llegas a 170, que no es alternativa; si tomas solo 2,6 h, a 130.

@ejercicio
id: rm-moviles-r04
tema: rm-moviles
nivel: 6
@q
Dos caminos rectos se cortan formando un ángulo recto en el cruce O. Un auto A está a 15 km del cruce y se acerca a él con rapidez de 6 km/h. En ese mismo instante, un auto B parte de O por el otro camino, alejándose a 8 km/h. ¿Cuál es la mínima distancia, en km, que habrá entre los dos autos?

@fig {"t":"geo","pts":{"A":[0,15],"O":[0,0],"_R":[9,0]},"seg":[["A","O","arrow"],["O","_R","arrow"]],"len":[["A","O","15 km"]],"txt":[{"at":[2.2,8],"t":"A: 6 km/h"},{"at":[5,1],"t":"B: 8 km/h"}],"ang":[{"v":"O","a":"_R","b":"A","right":true}],"w":220}
@opts
A) 9
B) 10
C) 15
D) 12
E) 7,2
@ans D
@idea
Se aplica **Trayectorias perpendiculares y mínima distancia**: la distancia entre los autos es la hipotenusa $D = \sqrt{(15 - 6t)^2 + (8t)^2}$, y es mínima cuando $t = \dfrac{a\,v_A}{v_A^2 + v_B^2}$.
@pista
Como $6^2 + 8^2 = 10^2$, las cuentas salen exactas.
@trad
Después de $t$ horas, A está a $15 - 6t$ km del cruce y B a $8t$ km del cruce, por caminos perpendiculares. Por Pitágoras:

$$D^2 = (15 - 6t)^2 + (8t)^2.$$

El mínimo ocurre en $t = \dfrac{a\,v_A}{v_A^2 + v_B^2} = \dfrac{15\cdot 6}{36 + 64} = \dfrac{90}{100} = 0{,}9$ h.

En ese instante A está a $15 - 5{,}4 = 9{,}6$ km del cruce y B a $7{,}2$ km: $D^2 = 9{,}6^2 + 7{,}2^2 = 92{,}16 + 51{,}84 = 144$, y $D = 12$ km.

Segundo camino: visto desde B, el auto A se mueve en línea recta con velocidad relativa $\sqrt{6^2 + 8^2} = 10$ km/h. La mínima distancia es la distancia del punto de partida a esa recta: $D_{\min} = \dfrac{15 \cdot 8}{10} = 12$ km.

**Respuesta: 12 (D).**
@fast
$D_{\min} = \dfrac{a\, v_B}{\sqrt{v_A^2 + v_B^2}} = \dfrac{15\cdot 8}{10} = 12$ km. Cuidado con 9 km, que sale al intercambiar las velocidades.
