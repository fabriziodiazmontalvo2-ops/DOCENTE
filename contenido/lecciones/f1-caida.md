@leccion f1-caida
titulo: Caída libre y movimiento vertical
resumen: Aprenderás a resolver cualquier movimiento vertical con las fórmulas del MRUV y g = 10 m/s²: soltar un cuerpo, lanzarlo hacia arriba o hacia abajo, desde el piso o desde lo alto de un edificio, y el encuentro de dos cuerpos en la misma vertical.
prerrequisitos: f1-mru, al-ecuaciones

@examen
En los exámenes de la UNCP que revisamos, la caída libre casi no aparece sola: aparece **dentro** del movimiento parabólico (la parte vertical de un proyectil es una caída libre) y en problemas de energía. Por eso conviene dominarla. Los modelos típicos de admisión son:

- **Soltar un cuerpo** («se suelta», «se deja caer»): tiempo de caída, altura o rapidez al llegar al piso; distancia recorrida en un segundo determinado (números de Galileo).
- **Lanzamiento hacia arriba:** altura máxima, tiempo de subida y tiempo de vuelo; velocidad en un instante dado (¿todavía sube o ya baja?).
- **Lanzamiento desde lo alto de un edificio**, hacia arriba o hacia abajo: se resuelve con la ecuación vectorial, que da una ecuación cuadrática.
- **Encuentro de dos cuerpos** que se mueven en la misma vertical.
- **Proposiciones V o F** sobre la aceleración en la altura máxima, la masa y la simetría.

Lo primero siempre: usa $g = 10$ m/s², decide si el cuerpo sube o baja y fija qué sentido es positivo.

@teoria La caída libre es un MRUV vertical
Si un cuerpo se suelta o se lanza verticalmente y despreciamos la resistencia del aire, la única fuerza que actúa sobre él es su peso. Entonces se mueve con **aceleración constante**, la de la gravedad: $g = 10$ m/s², siempre **hacia abajo**, tanto si sube como si baja.

- La aceleración **no depende de la masa**: sin aire, una piedra y una pluma caen juntas.
- **Al subir**, la velocidad y $g$ tienen sentidos opuestos: la rapidez **disminuye** 10 m/s cada segundo.
- **Al bajar**, tienen el mismo sentido: la rapidez **aumenta** 10 m/s cada segundo.

@fig {"t":"geo","pts":{"_b1":[0,2],"_v1a":[0,2.45],"_v1b":[0,4.1],"_g1a":[1,2.75],"_g1b":[1,1.25],"_b2":[4.5,2.6],"_v2a":[4.5,2.15],"_v2b":[4.5,0.5],"_g2a":[5.5,3.35],"_g2b":[5.5,1.85]},"circ":[{"c":"_b1","r":0.3,"fill":true},{"c":"_b2","r":0.3,"fill":true}],"seg":[["_v1a","_v1b","force"],["_g1a","_g1b","arrow"],["_v2a","_v2b","force"],["_g2a","_g2b","arrow"]],"txt":[{"at":[-0.45,3.3],"t":"v"},{"at":[1.4,2],"t":"g"},{"at":[4.05,1.3],"t":"v"},{"at":[5.9,2.6],"t":"g"},{"at":[0.5,-0.3],"t":"sube: frena"},{"at":[5,-0.3],"t":"baja: acelera"}],"w":260}

Son las fórmulas del MRUV con $a = g$ y la altura $h$ en lugar de la distancia (signo $+$ si **baja**, signo $-$ si **sube**):

$$v_f = v_0 \pm g\,t \qquad h = v_0\,t \pm \frac{1}{2}g\,t^{2} \qquad v_f^{2} = v_0^{2} \pm 2g\,h \qquad h = \left(\frac{v_0 + v_f}{2}\right)t$$

> **Ejemplo:** una piedra se lanza hacia abajo con 5 m/s. A los 2 s: $v_f = 5 + 10(2) = 25$ m/s y $h = 5(2) + \tfrac{1}{2}(10)(2^{2}) = 30$ m.

> **Ojo:** «caída libre» no significa solo «caer». Un cuerpo que **sube** sin otra fuerza que su peso también está en caída libre.

@teoria Soltar un cuerpo: caída desde el reposo
Si el cuerpo **se suelta** o **se deja caer**, parte con $v_0 = 0$ y las fórmulas se simplifican (con $g = 10$ m/s²):

$$v = 10\,t \qquad h = 5\,t^{2} \qquad v^{2} = 20\,h$$

@fig {"t":"geo","pts":{"_s1":[-1.6,0],"_s2":[4.2,0],"_p0":[0,8],"_p1":[0,7.5],"_p2":[0,6],"_p3":[0,3.5],"_p4":[0,0],"_q0":[2.6,8],"_q4":[2.6,0],"_k0a":[2.45,8],"_k0b":[2.75,8],"_k1a":[2.45,7.5],"_k1b":[2.75,7.5],"_k2a":[2.45,6],"_k2b":[2.75,6],"_k3a":[2.45,3.5],"_k3b":[2.75,3.5],"_k4a":[2.45,0],"_k4b":[2.75,0]},"seg":[["_s1","_s2","ground"],["_p0","_p4","dash"],["_q0","_q4"],["_k0a","_k0b"],["_k1a","_k1b"],["_k2a","_k2b"],["_k3a","_k3b"],["_k4a","_k4b"]],"dots":["_p0","_p1","_p2","_p3","_p4"],"txt":[{"at":[-0.85,8.15],"t":"0 s"},{"at":[-0.85,7.4],"t":"1 s"},{"at":[-0.85,6],"t":"2 s"},{"at":[-0.85,3.5],"t":"3 s"},{"at":[-0.85,0.4],"t":"4 s"},{"at":[1.3,8.15],"t":"0 m/s"},{"at":[1.3,7.4],"t":"10 m/s"},{"at":[1.3,6],"t":"20 m/s"},{"at":[1.3,3.5],"t":"30 m/s"},{"at":[1.3,0.4],"t":"40 m/s"},{"at":[3.45,7.75],"t":"5 m"},{"at":[3.45,6.75],"t":"15 m"},{"at":[3.45,4.75],"t":"25 m"},{"at":[3.45,1.75],"t":"35 m"}],"w":260,"cap":"Se suelta desde 80 m: cada segundo gana 10 m/s y recorre 5, 15, 25 y 35 m"}

> **Ejemplo:** una maceta cae desde una azotea de 80 m. Tiempo: $80 = 5t^{2} \Rightarrow t^{2} = 16 \Rightarrow t = 4$ s. Rapidez al llegar: $v = 10(4) = 40$ m/s.

**Números de Galileo:** desde el reposo, en cada segundo recorre 5, 15, 25, 35… metros (los impares por 5). En el $n$-ésimo segundo recorre $h_n = 5(2n - 1)$.

> **Ejemplo:** en el 4.° segundo recorre $5(2 \cdot 4 - 1) = 35$ m, y en los 4 primeros segundos, $5 + 15 + 25 + 35 = 80$ m, que es $5(4^{2})$.

> **Truco:** memoriza las alturas acumuladas $5t^{2}$: 5, 20, 45, 80 y 125 m para 1, 2, 3, 4 y 5 s.

@teoria Lanzamiento vertical hacia arriba: altura máxima y tiempo de vuelo
Si se lanza hacia arriba con rapidez $v_0$, el cuerpo sube frenando hasta detenerse un instante en la **altura máxima** ($v = 0$) y luego baja.

@fig {"t":"geo","pts":{"_s1":[-2.4,0],"_s2":[3.4,0],"_u0":[0,0.25],"_u1":[0,8.75],"_top":[0,9],"_f0":[0.55,0.25],"_f1":[0.55,3.2],"_d0":[-1,0],"_d1":[-1,9],"_t0a":[-1.2,0],"_t0b":[-0.8,0],"_t1a":[-1.2,9],"_t1b":[-0.8,9]},"seg":[["_s1","_s2","ground"],["_u0","_u1","arrow"],["_f0","_f1","force"],["_d0","_d1"],["_t0a","_t0b"],["_t1a","_t1b"]],"dots":["_top"],"len":[["_d0","_d1","H = 45 m"]],"txt":[{"at":[0.85,9.15],"t":"v = 0"},{"at":[2.1,1.9],"t":"v₀ = 30 m/s"}],"w":240,"cap":"Con v₀ = 30 m/s sube 3 s hasta 45 m y regresa al punto de partida a los 6 s"}

$$t_s = \frac{v_0}{g} \qquad\qquad H_{\max} = \frac{v_0^{2}}{2g} \qquad\qquad t_{\text{vuelo}} = \frac{2v_0}{g}$$

El tiempo de vuelo es el que tarda en **volver al nivel de lanzamiento**: subida más bajada.

> **Ejemplo:** con $v_0 = 30$ m/s: $t_s = \dfrac{30}{10} = 3$ s, $\ H_{\max} = \dfrac{30^{2}}{2(10)} = 45$ m, y vuelve al punto de lanzamiento a los $\dfrac{2(30)}{10} = 6$ s.

> **Ojo:** en la altura máxima la **velocidad** es cero, pero la **aceleración** sigue siendo $g = 10$ m/s² hacia abajo. Si fuera cero, el cuerpo se quedaría flotando.

> **Truco:** la subida es una caída «al revés»: $H_{\max} = 5\,t_s^{2}$. Con $t_s = 3$ s: $H_{\max} = 5(9) = 45$ m.

@teoria Simetría del movimiento vertical
Cuando un cuerpo sube y vuelve a bajar por la misma vertical:

- **Misma altura, misma rapidez:** al pasar por un mismo nivel, de subida y de bajada, tiene la misma rapidez (con sentidos opuestos). En particular, vuelve al punto de lanzamiento con la rapidez $v_0$.
- **Tiempos iguales:** tarda lo mismo en subir de un nivel a otro que en bajar entre esos mismos niveles.
- Si pasa por una misma altura en los instantes $t_1$ y $t_2$, el tiempo de subida es su promedio: $t_s = \dfrac{t_1 + t_2}{2}$.

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[9,0],"_h2":[0,9],"_a1":[1,3.5],"_a0":[1,0],"_b1":[7,3.5],"_b0":[7,0],"_h35":[0,3.5],"_m":[4,8],"_m0":[4,0],"_h80":[0,8]},"seg":[["_o","_t2","arrow"],["_o","_h2","arrow"],["_a1","_a0","dash"],["_b1","_b0","dash"],["_a1","_h35","dash"],["_a1","_b1","dash"],["_m","_m0","dash"],["_m","_h80","dash"]],"fn":[{"f":"4*x-0.5*x*x","dom":[0,8]}],"dots":["_a1","_b1","_m"],"txt":[{"at":[9.3,-0.45],"t":"t (s)"},{"at":[0.9,9.1],"t":"h (m)"},{"at":[1,-0.45],"t":"1"},{"at":[4,-0.45],"t":"4"},{"at":[7,-0.45],"t":"7"},{"at":[8,-0.45],"t":"8"},{"at":[-0.5,3.5],"t":"35"},{"at":[-0.5,8],"t":"80"},{"at":[2.3,2.7],"t":"↑ 30 m/s"},{"at":[5.7,2.7],"t":"↓ 30 m/s"}],"w":280,"cap":"Altura–tiempo de un lanzamiento con 40 m/s: la parábola es simétrica respecto de t = 4 s"}

> **Ejemplo:** una piedra se lanza hacia arriba con 40 m/s. Pasa por la altura de 35 m en $t = 1$ s, subiendo con 30 m/s, y en $t = 7$ s, bajando con 30 m/s. Su tiempo de subida es $\dfrac{1 + 7}{2} = 4$ s.

> **Truco:** la gráfica altura–tiempo es una parábola simétrica respecto del instante de la altura máxima: lo que pasa $k$ segundos antes de la cima se repite $k$ segundos después.

@teoria Ecuación vectorial: lanzamientos desde una altura
Si el cuerpo se lanza desde lo alto de un edificio y termina **más abajo** del punto de partida, conviene usar una sola ecuación con signos. Toma **positivo hacia arriba**: la aceleración es $-10$ m/s², la velocidad de subida es positiva y la de bajada negativa, y el desplazamiento $\Delta y$ es negativo si el cuerpo termina debajo del punto de lanzamiento.

$$\Delta y = v_0\,t - \frac{1}{2}g\,t^{2} = v_0\,t - 5\,t^{2} \qquad\qquad v_f = v_0 - 10\,t$$

@fig {"t":"geo","pts":{"_s1":[-3.2,0],"_s2":[2.4,0],"_w1":[-2.2,0],"_w2":[-0.3,0],"_w3":[-0.3,5],"_w4":[-2.2,5],"_f0":[0.3,5.15],"_f1":[0.3,7],"_u1":[0.3,9],"_u2":[0.9,9],"_d1":[0.9,0.12],"_r0":[-2.8,0],"_r1":[-2.8,5],"_k0a":[-3,0],"_k0b":[-2.6,0],"_k1a":[-3,5],"_k1b":[-2.6,5]},"fill":[["_w1","_w2","_w3","_w4"]],"seg":[["_s1","_s2","ground"],["_w2","_w3"],["_w3","_w4"],["_w4","_w1"],["_f0","_f1","force"],["_f1","_u1","dash"],["_u1","_u2","dash"],["_u2","_d1","arrow"],["_r0","_r1"],["_k0a","_k0b"],["_k1a","_k1b"]],"len":[["_r0","_r1","25 m"]],"txt":[{"at":[-0.55,6.3],"t":"20 m/s"}],"w":240,"cap":"Con + hacia arriba, al llegar al piso el desplazamiento es Δy = −25 m"}

> **Ejemplo:** desde una torre de 25 m se lanza una piedra hacia arriba con 20 m/s. Al llegar al piso, $\Delta y = -25$ m:
>
> $$-25 = 20t - 5t^{2} \;\Rightarrow\; t^{2} - 4t - 5 = 0 \;\Rightarrow\; (t - 5)(t + 1) = 0 \;\Rightarrow\; t = 5\ \text{s}$$
>
> Su velocidad al llegar es $v_f = 20 - 10(5) = -30$ m/s, o sea 30 m/s hacia abajo.

> **Ojo:** la raíz negativa ($t = -1$ s) se descarta: el tiempo no es negativo. Y si el lanzamiento es **hacia abajo**, $v_0$ lleva signo negativo.

@teoria Encuentro de dos cuerpos en la misma vertical
Si dos cuerpos están en el aire **al mismo tiempo** y en la misma vertical, la gravedad cambia la velocidad de los dos por igual. Por eso, vistos uno desde el otro, se acercan como si no hubiera gravedad: con **velocidad constante**, como en el MRU.

- Uno se suelta desde la altura $H$ y el otro se lanza hacia arriba desde el piso con $v_0$, en el mismo instante: $\ t_e = \dfrac{H}{v_0}$.
- Si los dos se lanzan uno hacia el otro con $v_A$ y $v_B$: $\ t_e = \dfrac{H}{v_A + v_B}$.

@fig {"t":"geo","pts":{"_s1":[-3,0],"_s2":[3.8,0],"_w1":[-2.4,0],"_w2":[-0.6,0],"_w3":[-0.6,8],"_w4":[-2.4,8],"_A":[0,8],"_B":[0,0.25],"_p1":[0,7.7],"_p2":[0,0.55],"_f0":[0.55,0.3],"_f1":[0.55,3.4],"_E":[0,6],"_E2":[2.6,6],"_r0":[2.6,0],"_r1":[2.6,8],"_k0a":[2.4,0],"_k0b":[2.8,0],"_k1a":[2.4,8],"_k1b":[2.8,8],"_k2a":[2.4,6],"_k2b":[2.8,6]},"fill":[["_w1","_w2","_w3","_w4"]],"circ":[{"c":"_A","r":0.25,"fill":true},{"c":"_B","r":0.25,"fill":true}],"seg":[["_s1","_s2","ground"],["_w2","_w3"],["_w3","_w4"],["_w4","_w1"],["_p1","_p2","dash"],["_f0","_f1","force"],["_E","_E2","dash"],["_r0","_r1"],["_k0a","_k0b"],["_k1a","_k1b"],["_k2a","_k2b"]],"dots":["_E"],"len":[["_r1","_E2","20 m"],["_E2","_r0","60 m"]],"txt":[{"at":[1.3,8.2],"t":"se suelta"},{"at":[1.4,1.9],"t":"40 m/s"}],"w":250,"cap":"Torre de 80 m: se cruzan a los 2 s, a 60 m del piso"}

> **Ejemplo:** desde lo alto de una torre de 80 m se suelta una piedra y, en el mismo instante, desde el pie se lanza otra hacia arriba con 40 m/s. $\ t_e = \dfrac{80}{40} = 2$ s. La de arriba cae $5(2^{2}) = 20$ m, así que se cruzan a $80 - 20 = 60$ m del piso.

> **Ojo:** el atajo solo vale si los dos están en el aire **desde el mismo instante**. Si uno sale después, escribe la posición de cada uno con su propio tiempo e iguálalas.

@formulas
- MRUV vertical ($+$ si baja, $-$ si sube): $v_f = v_0 \pm gt$, $\ h = v_0t \pm \tfrac{1}{2}gt^{2}$, $\ v_f^{2} = v_0^{2} \pm 2gh$, $\ h = \left(\tfrac{v_0 + v_f}{2}\right)t$
- Desde el reposo: $v = 10t$, $\ h = 5t^{2}$, $\ v^{2} = 20h$; $\ $ Galileo: 5, 15, 25, 35… m, $\ h_n = 5(2n - 1)$
- Hacia arriba: $t_s = \dfrac{v_0}{g}$, $\ H_{\max} = \dfrac{v_0^{2}}{2g}$, $\ t_{\text{vuelo}} = \dfrac{2v_0}{g}$
- Simetría: misma altura, misma rapidez; $\ t_s = \dfrac{t_1 + t_2}{2}$
- Ecuación vectorial (positivo hacia arriba): $\Delta y = v_0t - 5t^{2}$, $\ v_f = v_0 - 10t$
- Encuentro en la misma vertical, saliendo a la vez: $t_e = \dfrac{H}{v_A + v_B}$ $\ $ (si uno se suelta: $t_e = \dfrac{H}{v_0}$)

@errores
- Decir que en la altura máxima la aceleración es cero: lo que se anula es la velocidad.
- Creer que el cuerpo más pesado cae más rápido.
- Usar el signo $+$ cuando el cuerpo sube.
- Olvidar el $\tfrac{1}{2}$: escribir $h = 10t^{2}$ en lugar de $5t^{2}$.
- Confundir el tiempo de subida con el tiempo de vuelo.
- En lanzamientos desde un edificio, escribir $\Delta y = +25$ en lugar de $-25$ m, o quedarse con la raíz negativa.
- Usar $t_e = \dfrac{H}{v_0}$ cuando los cuerpos no salen al mismo tiempo.

@ejemplo De la teoría al ejercicio: el tiempo de ida y vuelta
@q
Se lanza una piedra verticalmente hacia arriba y regresa a la mano del lanzador 8 s después. ¿Con qué rapidez fue lanzada y qué altura máxima alcanzó?
@idea
«Regresa a la mano» significa que vuelve al nivel de lanzamiento: por la **simetría** (tarjeta **Simetría del movimiento vertical**) sube la mitad del tiempo. Después se usan las fórmulas de la tarjeta **Lanzamiento vertical hacia arriba**.
@trad
Esquema: la piedra sube, se detiene en la altura máxima y baja al mismo punto. Tiempo de vuelo: 8 s, así que sube 4 s y baja 4 s.

Rapidez de lanzamiento: $t_s = \dfrac{v_0}{g} \Rightarrow 4 = \dfrac{v_0}{10} \Rightarrow v_0 = 40$ m/s.

Altura máxima:

$$H_{\max} = \frac{v_0^{2}}{2g} = \frac{(40\ \text{m/s})^{2}}{2(10\ \text{m/s}^{2})} = 80\ \text{m}$$

**Respuesta: fue lanzada con 40 m/s y subió 80 m.**
@fast
La bajada es una caída desde el reposo durante 4 s: $H = 5(4^{2}) = 80$ m, y llega con $10(4) = 40$ m/s, que por simetría es la rapidez de lanzamiento.

@ejemplo De la teoría al ejercicio: lanzamiento desde una azotea
@q
Desde la azotea de un edificio de 40 m de altura se lanza una pelota verticalmente hacia arriba con 10 m/s. ¿Cuánto tarda en llegar al piso y con qué rapidez llega?

@fig {"t":"geo","pts":{"_s1":[-3.2,0],"_s2":[2.4,0],"_w1":[-2.2,0],"_w2":[-0.3,0],"_w3":[-0.3,8],"_w4":[-2.2,8],"_b":[0.3,8.25],"_f0":[0.3,8.55],"_f1":[0.3,10.2],"_r0":[-2.8,0],"_r1":[-2.8,8],"_k0a":[-3,0],"_k0b":[-2.6,0],"_k1a":[-3,8],"_k1b":[-2.6,8]},"fill":[["_w1","_w2","_w3","_w4"]],"circ":[{"c":"_b","r":0.22,"fill":true}],"seg":[["_s1","_s2","ground"],["_w2","_w3"],["_w3","_w4"],["_w4","_w1"],["_f0","_f1","force"],["_r0","_r1"],["_k0a","_k0b"],["_k1a","_k1b"]],"len":[["_r0","_r1","40 m"]],"txt":[{"at":[1.25,9.5],"t":"10 m/s"}],"w":220}
@idea
Sale de lo alto y termina **más abajo** del punto de lanzamiento: se usa la **ecuación vectorial** con positivo hacia arriba (tarjeta **Ecuación vectorial: lanzamientos desde una altura**). El desplazamiento hasta el piso es $-40$ m.
@trad
Esquema: positivo hacia arriba; $v_0 = +10$ m/s; al llegar al piso, $\Delta y = -40$ m.

Ecuación vectorial:

$$-40 = 10t - 5t^{2} \;\Rightarrow\; 5t^{2} - 10t - 40 = 0 \;\Rightarrow\; t^{2} - 2t - 8 = 0 \;\Rightarrow\; (t - 4)(t + 2) = 0$$

Se descarta $t = -2$: el tiempo es $t = 4$ s.

Velocidad al llegar: $v_f = 10 - 10(4) = -30$ m/s, o sea 30 m/s hacia abajo. Comprueba: $v_f^{2} = 10^{2} + 2(10)(40) = 900$ ✓.

**Respuesta: tarda 4 s y llega con 30 m/s.**
@fast
Primero la rapidez, que no necesita el tiempo: $v_f^{2} = v_0^{2} + 2gh = 100 + 800 = 900$, así que $v_f = 30$ m/s. La velocidad pasa de $+10$ a $-30$ m/s: cambia 40 m/s a razón de 10 m/s cada segundo, así que $t = 4$ s.

@ejemplo De la teoría al ejercicio: encuentro en la misma vertical
@q
Desde lo alto de una torre de 100 m se lanza una piedra verticalmente hacia abajo con 10 m/s y, en el mismo instante, desde el pie de la torre se lanza otra verticalmente hacia arriba con 40 m/s. ¿A qué altura del piso se cruzan?

@fig {"t":"geo","pts":{"_s1":[-3.6,0],"_s2":[2.6,0],"_w1":[-2.4,0],"_w2":[-0.6,0],"_w3":[-0.6,10],"_w4":[-2.4,10],"_A":[0.3,10],"_B":[0.3,0.25],"_p1":[0.3,9.7],"_p2":[0.3,0.55],"_fa0":[0.85,9.8],"_fa1":[0.85,8.9],"_fb0":[0.85,0.3],"_fb1":[0.85,3.9],"_r0":[-3,0],"_r1":[-3,10],"_k0a":[-3.2,0],"_k0b":[-2.8,0],"_k1a":[-3.2,10],"_k1b":[-2.8,10]},"fill":[["_w1","_w2","_w3","_w4"]],"circ":[{"c":"_A","r":0.25,"fill":true},{"c":"_B","r":0.25,"fill":true}],"seg":[["_s1","_s2","ground"],["_w2","_w3"],["_w3","_w4"],["_w4","_w1"],["_p1","_p2","dash"],["_fa0","_fa1","force"],["_fb0","_fb1","force"],["_r0","_r1"],["_k0a","_k0b"],["_k1a","_k1b"]],"len":[["_r0","_r1","100 m"]],"txt":[{"at":[1.75,9.35],"t":"10 m/s"},{"at":[1.75,2.1],"t":"40 m/s"}],"w":230}
@idea
Dos cuerpos en la **misma vertical** y en el aire **desde el mismo instante**: tarjeta **Encuentro de dos cuerpos en la misma vertical**. Uno respecto del otro se acercan con velocidad constante.
@trad
Esquema: origen en el piso y positivo hacia arriba. La piedra de arriba parte de 100 m con $-10$ m/s; la de abajo parte de 0 con $+40$ m/s.

Posiciones:

$$y_{\text{arriba}} = 100 - 10t - 5t^{2} \qquad\qquad y_{\text{abajo}} = 40t - 5t^{2}$$

Se cruzan cuando las posiciones son iguales: $100 - 10t - 5t^{2} = 40t - 5t^{2} \Rightarrow 100 = 50t \Rightarrow t = 2$ s.

Altura: $y = 40(2) - 5(2^{2}) = 80 - 20 = 60$ m. Comprueba con la de arriba: $100 - 20 - 20 = 60$ m ✓.

**Respuesta: se cruzan a 60 m del piso, 2 s después del lanzamiento.**
@fast
El término $-5t^{2}$ está en las dos ecuaciones y se cancela: se acercan como en un MRU, a $10 + 40 = 50$ m/s. $\ t_e = \dfrac{100}{50} = 2$ s, y la de abajo sube $40(2) - 5(2^{2}) = 60$ m.

@ejercicio
id: f1-caida-e01
nivel: 1
diag: si
@q
Desde un puente se suelta una piedra, que llega al agua 3 s después. ¿Desde qué altura sobre el agua se soltó la piedra?
@opts
A) 90 m
B) 30 m
C) 45 m
D) 15 m
E) 20 m
@ans C
@idea
«Se suelta» significa que parte del reposo: tarjeta **Soltar un cuerpo: caída desde el reposo**, con $h = 5t^{2}$.
@pista
Con $v_0 = 0$ y $g = 10$ m/s², la altura es $h = \tfrac{1}{2}(10)t^{2}$.
@trad
Esquema: la piedra cae desde el reposo, $v_0 = 0$, durante $t = 3$ s.

$$h = \frac{1}{2}g\,t^{2} = \frac{1}{2}(10\ \text{m/s}^{2})(3\ \text{s})^{2} = 45\ \text{m}$$

**Respuesta: 45 m (C).** La A sale de olvidar el $\tfrac{1}{2}$, la B es la rapidez al llegar (30 m/s) y la D, de no elevar el tiempo al cuadrado.
@fast
Galileo: en los 3 segundos recorre $5 + 15 + 25 = 45$ m.

@ejercicio
id: f1-caida-e02
nivel: 1
@q
Una pelota se lanza verticalmente hacia arriba con una rapidez de 25 m/s. ¿Qué altura máxima alcanza?
@opts
A) 31,25 m
B) 62,5 m
C) 2,5 m
D) 12,5 m
E) 125 m
@ans A
@idea
Lanzamiento hacia arriba y piden la altura máxima: tarjeta **Lanzamiento vertical hacia arriba: altura máxima y tiempo de vuelo**, con $H_{\max} = \dfrac{v_0^{2}}{2g}$.
@pista
En la altura máxima la velocidad es cero. ¿Qué fórmula no usa el tiempo?
@trad
Esquema: sube con $v_0 = 25$ m/s hasta $v_f = 0$; frena (signo $-$).

$$v_f^{2} = v_0^{2} - 2gH \;\Rightarrow\; 0 = 25^{2} - 2(10)H \;\Rightarrow\; H = \frac{625}{20} = 31{,}25\ \text{m}$$

**Respuesta: 31,25 m (A).** La B sale de olvidar el 2 del denominador, la C es el tiempo de subida (2,5 s) y la D es la rapidez media de la subida.
@fast
Sube durante $t_s = 2{,}5$ s, y la subida es una caída al revés: $H = 5(2{,}5)^{2} = 31{,}25$ m.

@ejercicio
id: f1-caida-e03
nivel: 2
diag: si
@q
Se lanza una piedra verticalmente hacia arriba con 40 m/s. ¿Cuál es su velocidad 6 s después del lanzamiento?
@opts
A) 20 m/s hacia arriba
B) 100 m/s hacia abajo
C) cero
D) 20 m/s hacia abajo
E) 60 m/s hacia abajo
@ans D
@idea
Hay que decidir si la piedra **todavía sube o ya baja** a los 6 s: tarjeta **Ecuación vectorial: lanzamientos desde una altura**, con $v_f = v_0 - 10t$ y positivo hacia arriba. El signo del resultado dice el sentido.
@pista
¿Cuánto tiempo sube la piedra? Compáralo con 6 s.
@trad
Esquema: positivo hacia arriba; $v_0 = +40$ m/s; aceleración $-10$ m/s².

$$v_f = v_0 - g\,t = 40 - 10(6) = -20\ \text{m/s}$$

El signo negativo indica que ya está bajando.

**Respuesta: 20 m/s hacia abajo (D).** La A tiene el módulo correcto pero el sentido equivocado; la B sale de sumar $40 + 60$, como si acelerara hacia abajo desde el inicio; la E es solo $g\,t$, sin la velocidad inicial.
@fast
Sube durante $\dfrac{40}{10} = 4$ s. A los 6 s ya lleva 2 s bajando desde el reposo: $v = 10(2) = 20$ m/s hacia abajo.

@ejercicio
id: f1-caida-e04
nivel: 2
@q
Respecto de una piedra lanzada verticalmente hacia arriba, sin resistencia del aire, indica si cada proposición es verdadera (V) o falsa (F):

I. Mientras sube, su aceleración apunta hacia arriba.

II. En la altura máxima su velocidad es cero, pero su aceleración no.

III. Cuando regresa al punto de lanzamiento, su rapidez es igual a la rapidez con que fue lanzada.
@opts
A) VVV
B) FVV
C) FFV
D) VFV
E) FVF
@ans B
@idea
Tarjetas **La caída libre es un MRUV vertical** (la aceleración es $g$, siempre hacia abajo) y **Simetría del movimiento vertical** (misma altura, misma rapidez).
@pista
¿Cambia la aceleración de la gravedad según el cuerpo suba o baje?
@trad
Esquema: durante todo el vuelo la única fuerza es el peso, así que la aceleración es $g = 10$ m/s² hacia abajo.

I. Falsa: mientras sube, la velocidad apunta hacia arriba, pero la aceleración apunta hacia abajo; por eso frena.

II. Verdadera: en la cima la velocidad se anula un instante, pero la aceleración sigue siendo $g$.

III. Verdadera: por simetría, al pasar por el mismo nivel tiene la misma rapidez, ahora hacia abajo.

**Respuesta: FVV (B).**

@ejercicio
id: f1-caida-e05
nivel: 2
@q
Un cuerpo se suelta desde lo alto de un edificio y, en el último segundo de su caída, recorre 35 m. ¿Cuál es la altura del edificio?
@opts
A) 45 m
B) 61,25 m
C) 125 m
D) 70 m
E) 80 m
@ans E
@idea
Distancia recorrida **en un segundo determinado** de una caída desde el reposo: números de Galileo (tarjeta **Soltar un cuerpo: caída desde el reposo**), $h_n = 5(2n - 1)$.
@pista
¿En qué segundo de la caída recorre 35 m? Ese es el último.
@trad
Esquema: cae desde el reposo; el último segundo es el $n$-ésimo, y en él recorre 35 m.

Segundo en que recorre 35 m: $5(2n - 1) = 35 \Rightarrow 2n - 1 = 7 \Rightarrow n = 4$. Cae durante 4 s.

Altura del edificio:

$$H = \frac{1}{2}g\,t^{2} = 5(4^{2}) = 80\ \text{m}$$

**Respuesta: 80 m (E).** La A es lo que recorre en los 3 primeros segundos, la B sale de tomar 35 m/s como rapidez final ($35^{2} \div 20$) y la C corresponde a 5 s de caída.
@fast
Galileo: 5, 15, 25, 35. El 35 es el cuarto número, así que cae 4 s: $H = 5 + 15 + 25 + 35 = 80$ m.

@ejercicio
id: f1-caida-e06
nivel: 2
@q
Desde la azotea de un edificio se lanza una piedra verticalmente hacia arriba con 15 m/s, y la piedra llega al piso 5 s después del lanzamiento. ¿Cuál es la altura $h$ del edificio?

@fig {"t":"geo","pts":{"_s1":[-3.4,0],"_s2":[2.4,0],"_w1":[-2.2,0],"_w2":[-0.3,0],"_w3":[-0.3,5],"_w4":[-2.2,5],"_b":[0.3,5.22],"_f0":[0.3,5.5],"_f1":[0.3,6.9],"_r0":[-2.8,0],"_r1":[-2.8,5],"_k0a":[-3,0],"_k0b":[-2.6,0],"_k1a":[-3,5],"_k1b":[-2.6,5]},"fill":[["_w1","_w2","_w3","_w4"]],"circ":[{"c":"_b","r":0.22,"fill":true}],"seg":[["_s1","_s2","ground"],["_w2","_w3"],["_w3","_w4"],["_w4","_w1"],["_f0","_f1","force"],["_r0","_r1"],["_k0a","_k0b"],["_k1a","_k1b"]],"len":[["_r0","_r1","h"]],"txt":[{"at":[1.25,6.3],"t":"15 m/s"}],"w":220}
@opts
A) 125 m
B) 50 m
C) 200 m
D) 75 m
E) 175 m
@ans B
@idea
Lanzada desde lo alto y termina **debajo** del punto de lanzamiento: tarjeta **Ecuación vectorial: lanzamientos desde una altura**. El desplazamiento sale negativo y su valor absoluto es la altura del edificio.
@pista
Con positivo hacia arriba, calcula $\Delta y = v_0t - 5t^{2}$ para $t = 5$ s.
@trad
Esquema: positivo hacia arriba; $v_0 = +15$ m/s; $t = 5$ s; la piedra termina $h$ metros debajo de la azotea, o sea $\Delta y = -h$.

Ecuación vectorial:

$$\Delta y = v_0\,t - 5\,t^{2} = 15(5) - 5(5^{2}) = 75 - 125 = -50\ \text{m}$$

El signo negativo dice que terminó 50 m debajo del punto de lanzamiento: $h = 50$ m.

**Respuesta: 50 m (B).** La A ignora la velocidad inicial; la C suma $75 + 125$ (signo cambiado); la D es solo $v_0t$; la E sale de olvidar el $\tfrac{1}{2}$.

@ejercicio
id: f1-caida-e07
nivel: 3
@q
Desde el pie de una torre se lanza una piedra verticalmente hacia arriba con 30 m/s y, en el mismo instante, desde lo alto de la torre se suelta otra piedra. Si las piedras se cruzan justo cuando la primera alcanza su altura máxima, ¿cuál es la altura $H$ de la torre?

@fig {"t":"geo","pts":{"_s1":[-3.6,0],"_s2":[2.8,0],"_w1":[-2.4,0],"_w2":[-0.6,0],"_w3":[-0.6,9],"_w4":[-2.4,9],"_A":[0.3,9],"_B":[0.3,0.25],"_p1":[0.3,8.7],"_p2":[0.3,0.55],"_f0":[0.85,0.3],"_f1":[0.85,3.1],"_r0":[-3,0],"_r1":[-3,9],"_k0a":[-3.2,0],"_k0b":[-2.8,0],"_k1a":[-3.2,9],"_k1b":[-2.8,9]},"fill":[["_w1","_w2","_w3","_w4"]],"circ":[{"c":"_A","r":0.25,"fill":true},{"c":"_B","r":0.25,"fill":true}],"seg":[["_s1","_s2","ground"],["_w2","_w3"],["_w3","_w4"],["_w4","_w1"],["_p1","_p2","dash"],["_f0","_f1","force"],["_r0","_r1"],["_k0a","_k0b"],["_k1a","_k1b"]],"len":[["_r0","_r1","H"]],"txt":[{"at":[1.6,9.2],"t":"se suelta"},{"at":[1.8,1.7],"t":"30 m/s"}],"w":230}
@opts
A) 45 m
B) 135 m
C) 90 m
D) 60 m
E) 180 m
@ans C
@idea
Combina dos tarjetas: **Lanzamiento vertical hacia arriba: altura máxima y tiempo de vuelo** (el dato «justo cuando alcanza su altura máxima» da el instante y la altura del cruce) y **Encuentro de dos cuerpos en la misma vertical** (salen en el mismo instante).
@pista
¿En qué instante y a qué altura llega la primera piedra a su altura máxima? ¿Cuánto ha caído la otra en ese tiempo?
@trad
Esquema: la piedra de abajo sube y la de arriba cae desde el reposo; se cruzan cuando la de abajo está en su cima.

Tiempo de subida y altura máxima de la piedra de abajo:

$$t_s = \frac{30}{10} = 3\ \text{s} \qquad\qquad H_{\max} = \frac{30^{2}}{2(10)} = 45\ \text{m}$$

En esos 3 s, la piedra de arriba cae $\tfrac{1}{2}(10)(3^{2}) = 45$ m.

La torre mide lo que subió una más lo que bajó la otra: $H = 45 + 45 = 90$ m.

**Respuesta: 90 m (C).** La A toma solo la altura máxima; la B sale de olvidar el $\tfrac{1}{2}$ en la caída de la segunda piedra ($45 + 90$).
@fast
Como salen a la vez y en la misma vertical, $t_e = \dfrac{H}{v_0}$. Aquí $t_e = t_s = 3$ s, así que $H = 30(3) = 90$ m.

@ejercicio
id: f1-caida-e08
nivel: 3
@q
Una pelota lanzada verticalmente hacia arriba pasa por cierto punto $P$ al 1 s y a los 5 s de haber sido lanzada. ¿Qué altura máxima alcanza, medida desde el punto de lanzamiento?
@opts
A) 45 m
B) 80 m
C) 25 m
D) 20 m
E) 125 m
@ans A
@idea
Pasa **dos veces** por el mismo punto: tarjeta **Simetría del movimiento vertical**. El tiempo de subida es el promedio de los dos instantes.
@pista
La cima está justo a la mitad entre el primer y el segundo paso por $P$.
@trad
Esquema: la pelota pasa por $P$ subiendo ($t = 1$ s) y bajando ($t = 5$ s); la cima está en el instante intermedio.

Tiempo de subida: $t_s = \dfrac{t_1 + t_2}{2} = \dfrac{1 + 5}{2} = 3$ s.

Rapidez de lanzamiento: $v_0 = g\,t_s = 10(3) = 30$ m/s.

Altura máxima:

$$H_{\max} = \frac{v_0^{2}}{2g} = \frac{30^{2}}{2(10)} = 45\ \text{m}$$

Comprueba: $P$ está a $30(1) - 5(1^{2}) = 25$ m y también a $30(5) - 5(5^{2}) = 25$ m ✓.

**Respuesta: 45 m (A).** La B sale de tomar $t_s = 5 - 1 = 4$ s; la C es la altura de $P$; la D es la distancia de $P$ a la cima; la E es $5(5^{2})$.
@fast
La cima está en $t = 3$ s, y la subida es una caída al revés: $H_{\max} = 5(3^{2}) = 45$ m.
