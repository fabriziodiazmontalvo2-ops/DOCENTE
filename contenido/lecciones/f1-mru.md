@leccion f1-mru
titulo: MRU y MRUV
resumen: Aprenderás a resolver movimientos con velocidad constante y con aceleración constante, a calcular tiempos de encuentro y de alcance y a leer las gráficas x–t, v–t y a–t, que la UNCP pregunta casi en cada examen.
prerrequisitos: nv-ecuaciones, f1-vectores

@examen
En los últimos exámenes la UNCP pregunta cinemática casi siempre **con una gráfica**. Los modelos que se repiten:

- **Gráfica x–t de un MRU:** hallar la velocidad (la pendiente), la posición en un instante (Primera Selección 2026) o la ecuación de posición $x = x_0 + vt$.
- **Encuentro de dos móviles**, con datos o leyendo dos rectas en una gráfica x–t (UNCP 2024-I): el punto donde se cruzan es el encuentro, y el tiempo puede salir en fracción.
- **Móviles que salen del mismo punto en direcciones perpendiculares** (UNCP 2026-II): la separación crece según Pitágoras.
- **MRUV con fórmulas:** arranque desde el reposo, frenado, distancia recorrida en un segundo determinado.
- **Gráfica v–t:** el área bajo la recta es el desplazamiento y la pendiente es la aceleración. En la gráfica a–t, el área es el cambio de velocidad.
- **Proposiciones V o F sobre una gráfica** x–t o v–t (Primera Selección 2022, UNCP 2022-II): sentido del movimiento, desplazamiento, rapidez media, instante en que el móvil invierte su sentido.
- **Tablas de distancia y tiempo** de un móvil con velocidad constante (proporcionalidad directa).

Lo primero siempre: decide si la velocidad es **constante** (MRU) o **cambia de manera uniforme** (MRUV), y pasa todo a m, s y m/s.

@teoria Posición, desplazamiento y distancia recorrida
Para describir un movimiento en línea recta se usa un eje $x$ con un **origen** $O$. La **posición** $x$ dice dónde está el móvil: positiva a la derecha de $O$ y negativa a la izquierda.

- **Desplazamiento:** el cambio de posición, $\Delta x = x_f - x_i$. Es vectorial: su signo dice hacia dónde quedó el móvil.
- **Distancia recorrida** $d$: la longitud de todo el camino. Siempre es positiva y nunca es menor que $|\Delta x|$.
- **Velocidad media:** $v_m = \dfrac{\Delta x}{\Delta t}$. **Rapidez media:** $\dfrac{d}{\Delta t}$.

@fig {"t":"geo","pts":{"_e1":[-0.8,0],"_e2":[12,0],"_p0":[0,0],"_p2":[2,0],"_p6":[6,0],"_p10":[10,0],"_i1":[2,0.8],"_i2":[10,0.8],"_v1":[10,1.5],"_v2":[6,1.5],"_d1":[2,-1.2],"_d2":[6,-1.2]},"seg":[["_e1","_e2","arrow"],["_i1","_i2","arrow"],["_v1","_v2","arrow"],["_d1","_d2","force","Δx"]],"dots":["_p0","_p2","_p6","_p10"],"txt":[{"at":[0,-0.5],"t":"0"},{"at":[2,-0.5],"t":"2"},{"at":[6,-0.5],"t":"6"},{"at":[10,-0.5],"t":"10"},{"at":[12.2,-0.5],"t":"x (m)"},{"at":[4,1.2],"t":"ida: 8 m"},{"at":[8,1.95],"t":"vuelta: 4 m"}],"w":340}

> **Ejemplo:** un perro parte de $x = 2$ m, corre hasta $x = 10$ m y regresa hasta $x = 6$ m, todo en 4 s. Desplazamiento: $\Delta x = 6 - 2 = 4$ m. Distancia: $8 + 4 = 12$ m. Velocidad media: $\dfrac{4}{4} = 1$ m/s. Rapidez media: $\dfrac{12}{4} = 3$ m/s.

> **Ojo:** desplazamiento y distancia solo coinciden si el móvil va en línea recta **sin regresar**.

@teoria Movimiento rectilíneo uniforme (MRU)
En el MRU la trayectoria es recta y la **velocidad es constante**: el móvil recorre distancias iguales en tiempos iguales.

@fig {"t":"geo","pts":{"_r1":[-0.5,0],"_r2":[11,0],"_p0":[0,0],"_p1":[3,0],"_p2":[6,0],"_p3":[9,0],"_a0":[0,0.5],"_b0":[1.6,0.5],"_a1":[3,0.5],"_b1":[4.6,0.5],"_a2":[6,0.5],"_b2":[7.6,0.5],"_a3":[9,0.5],"_b3":[10.6,0.5]},"seg":[["_r1","_r2","ground"],["_a0","_b0","force"],["_a1","_b1","force"],["_a2","_b2","force"],["_a3","_b3","force"]],"dots":["_p0","_p1","_p2","_p3"],"txt":[{"at":[0,1.15],"t":"0 s"},{"at":[3,1.15],"t":"1 s"},{"at":[6,1.15],"t":"2 s"},{"at":[9,1.15],"t":"3 s"},{"at":[1.5,-0.75],"t":"20 m"},{"at":[4.5,-0.75],"t":"20 m"},{"at":[7.5,-0.75],"t":"20 m"}],"w":340,"cap":"MRU con v = 20 m/s: 20 m cada segundo, la flecha de la velocidad no cambia"}

$$d = v\,t \qquad\qquad x = x_0 + v\,t$$

En la segunda fórmula, $v$ lleva signo: positivo si avanza hacia $+x$ y negativo si va hacia $-x$.

> **Ejemplo:** un mototaxi va a $54$ km/h, o sea $54 \cdot \frac{5}{18} = 15$ m/s. En 20 s recorre $d = 15 \cdot 20 = 300$ m.

> **Recuerda:** en el MRU la distancia es **directamente proporcional** al tiempo. En una tabla de valores, el cociente $\dfrac{d}{t}$ es siempre el mismo número: la rapidez.

> **Ojo:** antes de reemplazar, pon todo en las mismas unidades: m, s y m/s (o km, h y km/h).

@teoria Tiempo de encuentro y tiempo de alcance
Dos móviles con MRU, separados una distancia $d$, parten **al mismo tiempo**:

@fig {"t":"geo","pts":{"_r1":[-0.5,0],"_r2":[12.5,0],"_a1":[0,0],"_a2":[1.6,0],"_a3":[1.6,0.9],"_a4":[0,0.9],"_b1":[10.4,0],"_b2":[12,0],"_b3":[12,0.9],"_b4":[10.4,0.9],"_va1":[0.8,1.5],"_va2":[3.2,1.5],"_vb1":[11.2,1.5],"_vb2":[8.8,1.5],"_d1":[0.8,-0.9],"_d2":[11.2,-0.9],"_k1":[0.8,-0.6],"_k2":[0.8,-1.2],"_k3":[11.2,-0.6],"_k4":[11.2,-1.2]},"seg":[["_r1","_r2","ground"],["_va1","_va2","force"],["_vb1","_vb2","force"],["_d1","_d2"],["_k1","_k2"],["_k3","_k4"]],"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"len":[["_d1","_d2","d"]],"txt":[{"at":[0.8,0.45],"t":"A"},{"at":[11.2,0.45],"t":"B"},{"at":[2,2.05],"t":"vA"},{"at":[10,2.05],"t":"vB"}],"w":340}

- **Se acercan** (van uno hacia el otro): las rapideces se **suman**, $\ t_e = \dfrac{d}{v_A + v_B}$.
- **Uno persigue al otro** (mismo sentido, el de atrás más rápido): las rapideces se **restan**, $\ t_{al} = \dfrac{d}{v_A - v_B}$.

> **Ejemplo:** dos ciclistas separados 600 m van al encuentro con 8 m/s y 7 m/s: $t_e = \dfrac{600}{8 + 7} = 40$ s. Si el de 8 m/s persiguiera al de 7 m/s: $t_{al} = \dfrac{600}{8 - 7} = 600$ s.

> **Truco:** piensa en cuánto **se acorta la separación** cada segundo: $v_A + v_B$ si se acercan, $v_A - v_B$ si uno persigue al otro. Con la misma idea calculas cuánto se separan si se alejan.

**Direcciones perpendiculares:** si parten del mismo punto, uno hacia el norte y otro hacia el este, sus recorridos $v_At$ y $v_Bt$ son los catetos de un triángulo rectángulo. La separación es la hipotenusa: $\ d = t\sqrt{v_A^{2} + v_B^{2}}$.

> **Ejemplo:** desde un cruce salen dos ciclistas, uno al norte con 5 m/s y otro al este con 12 m/s. Cada segundo se separan $\sqrt{5^{2} + 12^{2}} = 13$ m, así que estarán a 390 m después de $\dfrac{390}{13} = 30$ s.

@teoria Gráfica x–t en el MRU
En el MRU la gráfica posición–tiempo es una **recta**:

- El punto de corte con el eje vertical es la posición inicial $x_0$.
- La **pendiente** es la velocidad: $v = \dfrac{\Delta x}{\Delta t}$. Recta que sube: va hacia $+x$; recta que baja: va hacia $-x$; recta horizontal: está en reposo.
- Si dos rectas se **cruzan**, los móviles están en el mismo lugar al mismo tiempo: es el **encuentro**.

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[7,0],"_x1":[0,-2.6],"_x2":[0,6.8],"_a0":[0,-2],"_a6":[6,4],"_b0":[0,6],"_b6":[6,0],"_e":[4,2],"_e1":[4,0],"_e2":[0,2]},"seg":[["_o","_t2","arrow"],["_x1","_x2","arrow"],["_a0","_a6","bold"],["_b0","_b6","accent"],["_e","_e1","dash"],["_e","_e2","dash"]],"dots":["_e","_a0","_b0"],"txt":[{"at":[7.3,-0.45],"t":"t (s)"},{"at":[1,6.9],"t":"x (m)"},{"at":[-0.6,-2],"t":"−10"},{"at":[-0.5,2],"t":"10"},{"at":[-0.5,6],"t":"30"},{"at":[4,-0.45],"t":"4"},{"at":[6.35,4.3],"t":"A"},{"at":[6.35,0.45],"t":"B"},{"at":[5.4,2.5],"t":"encuentro"}],"w":280}

> **Ejemplo:** en la gráfica, $A$ pasa de $x = -10$ m a $x = 10$ m en 4 s: $v_A = \dfrac{10 - (-10)}{4} = 5$ m/s, y su ecuación es $x_A = -10 + 5t$. $B$ pasa de 30 m a 10 m en 4 s: $v_B = \dfrac{10 - 30}{4} = -5$ m/s (va hacia la izquierda). Se encuentran en $t = 4$ s, en $x = 10$ m.

> **Ojo:** la pendiente se calcula con los **valores** de los ejes ($\Delta x$ entre $\Delta t$), no contando cuadraditos ni midiendo el ángulo con transportador.

@teoria Movimiento rectilíneo uniformemente variado (MRUV)
En el MRUV la trayectoria es recta y la **aceleración es constante**: la velocidad cambia lo mismo cada segundo, $a = \dfrac{\Delta v}{\Delta t}$. Si $a = 2$ m/s², la rapidez sube 2 m/s cada segundo.

@fig {"t":"geo","pts":{"_r1":[-0.5,0],"_r2":[12.8,0],"_p0":[0,0],"_p1":[1,0],"_p4":[4,0],"_p9":[9,0],"_a1":[1,0.55],"_b1":[2,0.55],"_a4":[4,0.55],"_b4":[6,0.55],"_a9":[9,0.55],"_b9":[12,0.55]},"seg":[["_r1","_r2","ground"],["_a1","_b1","force"],["_a4","_b4","force"],["_a9","_b9","force"]],"dots":["_p0","_p1","_p4","_p9"],"txt":[{"at":[0,1.15],"t":"0 s"},{"at":[1.5,1.15],"t":"1 s"},{"at":[5,1.15],"t":"2 s"},{"at":[10.5,1.15],"t":"3 s"},{"at":[0.5,-0.75],"t":"1 m"},{"at":[2.5,-0.75],"t":"3 m"},{"at":[6.5,-0.75],"t":"5 m"}],"w":340,"cap":"Desde el reposo con a = 2 m/s²: v = 2, 4 y 6 m/s; en cada segundo recorre 1, 3 y 5 m"}

Fórmulas (signo $+$ si **acelera**, signo $-$ si **desacelera** o frena):

$$v_f = v_0 \pm a\,t \qquad d = v_0\,t \pm \frac{1}{2}a\,t^{2} \qquad v_f^{2} = v_0^{2} \pm 2a\,d \qquad d = \left(\frac{v_0 + v_f}{2}\right)t$$

Para elegir, mira qué magnitud **no** aparece en el problema (ni como dato ni como pregunta):

| No aparece | Usa |
|---|---|
| la distancia $d$ | $v_f = v_0 \pm a\,t$ |
| la velocidad final $v_f$ | $d = v_0\,t \pm \tfrac{1}{2}a\,t^{2}$ |
| el tiempo $t$ | $v_f^{2} = v_0^{2} \pm 2a\,d$ |
| la aceleración $a$ | $d = \left(\tfrac{v_0 + v_f}{2}\right)t$ |

> **Ejemplo:** un auto parte del reposo con $a = 3$ m/s². A los 4 s: $v_f = 0 + 3(4) = 12$ m/s y $d = \tfrac{1}{2}(3)(4^{2}) = 24$ m.

**Distancia en el $n$-ésimo segundo** (solo durante ese segundo): $\ d_n = v_0 \pm \tfrac{1}{2}a\,(2n - 1)$.

> **Ejemplo:** con $v_0 = 4$ m/s y $a = 2$ m/s², en el 3.er segundo recorre $d_3 = 4 + \tfrac{1}{2}(2)(5) = 9$ m.

> **Ojo:** «parte del reposo» significa $v_0 = 0$; «se detiene» significa $v_f = 0$.

@teoria Gráfica v–t: pendiente y área
En la gráfica velocidad–tiempo:

- La **pendiente** es la aceleración: $a = \dfrac{\Delta v}{\Delta t}$. Recta horizontal: MRU ($a = 0$); recta inclinada: MRUV.
- El **área** entre la gráfica y el eje del tiempo es el **desplazamiento**. Área sobre el eje: positiva; área bajo el eje: negativa (el móvil regresa).
- La **distancia recorrida** es la suma de las áreas sin signo.

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[11.2,0],"_v2":[0,7.3],"_q1":[4,6],"_q2":[8,6],"_q3":[10,0],"_f4":[4,0],"_f8":[8,0],"_y6":[0,6]},"seg":[["_o","_t2","arrow"],["_o","_v2","arrow"],["_o","_q1","bold"],["_q1","_q2","bold"],["_q2","_q3","bold"],["_q1","_f4","dash"],["_q2","_f8","dash"],["_y6","_q1","dash"]],"shade":[["_o","_q1","_q2","_q3"]],"txt":[{"at":[11.5,-0.5],"t":"t (s)"},{"at":[1.3,7.4],"t":"v (m/s)"},{"at":[-0.6,6],"t":"12"},{"at":[4,-0.5],"t":"4"},{"at":[8,-0.5],"t":"8"},{"at":[10,-0.5],"t":"10"},{"at":[6,2.6],"t":"área = 84 m"}],"w":300}

> **Ejemplo:** en la gráfica, el área es $\tfrac{1}{2}(4)(12) + (4)(12) + \tfrac{1}{2}(2)(12) = 24 + 48 + 12 = 84$ m. La aceleración en el primer tramo es $\dfrac{12}{4} = 3$ m/s² y en el último, $\dfrac{0 - 12}{2} = -6$ m/s² (frena).

> **Truco:** el área de un trapecio es «promedio de las bases por la altura». Un tramo de MRUV de $v_0$ a $v_f$ en un tiempo $t$ tiene área $\left(\frac{v_0 + v_f}{2}\right)t$: es la cuarta fórmula del MRUV.

@teoria Gráficas x–t y a–t en el MRUV
**Gráfica x–t en el MRUV:** es una **parábola**. Se abre hacia arriba si $a > 0$ y hacia abajo si $a < 0$. La pendiente de la recta tangente en un punto es la velocidad en ese instante; en el vértice la velocidad es cero (ahí el móvil da la vuelta).

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[4.8,0],"_x2":[0,4.7],"_c1":[1,0],"_c2":[3.5,2.5],"_m":[2,1],"_m1":[2,0],"_m2":[0,1],"_n":[4,4],"_n1":[4,0],"_n2":[0,4]},"seg":[["_o","_t2","arrow"],["_o","_x2","arrow"],["_c1","_c2","dash"],["_m","_m1","dash"],["_m","_m2","dash"],["_n","_n1","dash"],["_n","_n2","dash"]],"fn":[{"f":"x*x/4","dom":[0,4.2]}],"dots":["_m"],"txt":[{"at":[5.1,-0.35],"t":"t (s)"},{"at":[0.75,4.8],"t":"x (m)"},{"at":[2,-0.35],"t":"2"},{"at":[4,-0.35],"t":"4"},{"at":[-0.35,1],"t":"4"},{"at":[-0.45,4],"t":"16"}],"w":220,"cap":"x = t², parte del reposo con a = 2 m/s². La recta punteada es tangente en t = 2 s: su pendiente, 4 m/s, es la velocidad en ese instante"}

**Gráfica a–t:** en el MRUV es una recta horizontal. El **área** bajo ella es el **cambio de velocidad**: $\Delta v = a\,t$.

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[6.6,0],"_a2":[0,3.2],"_r1":[0,2],"_r2":[5,2],"_r3":[5,0]},"seg":[["_o","_t2","arrow"],["_o","_a2","arrow"],["_r1","_r2","bold"],["_r2","_r3","dash"]],"shade":[["_o","_r1","_r2","_r3"]],"txt":[{"at":[6.9,-0.35],"t":"t (s)"},{"at":[1.25,3.35],"t":"a (m/s²)"},{"at":[-0.35,2],"t":"2"},{"at":[5,-0.35],"t":"5"},{"at":[2.5,1],"t":"Δv = 10 m/s"}],"w":250}

> **Ejemplo:** si un móvil va a 4 m/s y acelera con 2 m/s² durante 5 s, el área de la gráfica a–t es $2 \cdot 5 = 10$ m/s, así que termina con $4 + 10 = 14$ m/s.

Resumen de las tres gráficas:

| Gráfica | La pendiente es | El área es |
|---|---|---|
| x–t | la velocidad | (no se usa) |
| v–t | la aceleración | el desplazamiento |
| a–t | (no se usa) | el cambio de velocidad |

@formulas
- Desplazamiento $\Delta x = x_f - x_i$; $\ v_m = \dfrac{\Delta x}{\Delta t}$; rapidez media $= \dfrac{d}{t}$
- MRU: $d = vt$, $\ x = x_0 + vt$
- Encuentro: $t_e = \dfrac{d}{v_A + v_B}$; $\ $ alcance: $t_{al} = \dfrac{d}{v_A - v_B}$
- Perpendiculares desde el mismo punto: separación $d = t\sqrt{v_A^{2} + v_B^{2}}$
- MRUV: $v_f = v_0 \pm at$, $\ d = v_0t \pm \tfrac{1}{2}at^{2}$, $\ v_f^{2} = v_0^{2} \pm 2ad$, $\ d = \left(\tfrac{v_0 + v_f}{2}\right)t$
- $n$-ésimo segundo: $d_n = v_0 \pm \tfrac{1}{2}a(2n - 1)$; $\ $ desde el reposo recorre 1, 3, 5, 7… veces $\tfrac{a}{2}$ en cada segundo
- x–t: pendiente $= v$; $\ $ v–t: pendiente $= a$, área $=$ desplazamiento; $\ $ a–t: área $= \Delta v$
- km/h a m/s: $\times\tfrac{5}{18}$ $\quad$ (36 km/h = 10 m/s, 72 km/h = 20 m/s, 108 km/h = 30 m/s)

@errores
- Mezclar unidades: km/h con segundos o metros con minutos.
- Olvidar el $\tfrac{1}{2}$ en $d = v_0t + \tfrac{1}{2}at^{2}$.
- Usar el signo $+$ cuando el móvil **frena** (debe ser $-$).
- Sumar rapideces en un problema de alcance (se restan) o restarlas en uno de encuentro (se suman).
- En la gráfica x–t, olvidar la posición inicial $x_0$ al escribir $x = x_0 + vt$.
- En la gráfica v–t, confundir el punto donde **se cruzan dos rectas** (igual velocidad) con el encuentro (igual posición).
- Sumar como positiva el área bajo el eje cuando piden **desplazamiento**, o restarla cuando piden **distancia**.

@ejemplo De la teoría al ejercicio: encuentro en una gráfica x–t
@q
La gráfica muestra la posición de dos móviles $A$ y $B$ que se mueven sobre el eje $x$ con MRU. Determina el instante y la posición del encuentro.

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[13,0],"_x1":[0,-4.6],"_x2":[0,9],"_a0":[0,-4],"_a12":[12,5.6],"_b0":[0,8],"_b12":[12,3.2],"_a5":[5,0],"_b5":[5,6],"_g6":[0,6]},"seg":[["_o","_t2","arrow"],["_x1","_x2","arrow"],["_a0","_a12","bold"],["_b0","_b12","accent"],["_b5","_g6","dash"],["_b5","_a5","dash"]],"dots":["_a0","_b0","_a5","_b5"],"txt":[{"at":[13.3,-0.55],"t":"t (s)"},{"at":[1.1,9.2],"t":"x (m)"},{"at":[-0.75,-4],"t":"−20"},{"at":[-0.65,6],"t":"30"},{"at":[-0.65,8],"t":"40"},{"at":[5.4,-0.55],"t":"5"},{"at":[12.4,5.9],"t":"A"},{"at":[12.4,2.8],"t":"B"}],"w":320}
@idea
Dos rectas en una **gráfica x–t**: cada una da la ecuación $x = x_0 + vt$ de un móvil (tarjeta **Gráfica x–t en el MRU**). El encuentro es el punto donde las posiciones son iguales.
@trad
Esquema: lee en la gráfica dos puntos de cada recta. $A$: $(0;\ -20)$ y $(5;\ 0)$. $\ B$: $(0;\ 40)$ y $(5;\ 30)$.

Velocidades (pendientes): $v_A = \dfrac{0 - (-20)}{5} = 4$ m/s y $v_B = \dfrac{30 - 40}{5} = -2$ m/s.

Ecuaciones de posición: $x_A = -20 + 4t$ y $x_B = 40 - 2t$.

Encuentro, $x_A = x_B$:

$$-20 + 4t = 40 - 2t \quad\Rightarrow\quad 6t = 60 \quad\Rightarrow\quad t = 10\ \text{s}$$

Posición: $x = -20 + 4(10) = 20$ m. Comprueba con $B$: $40 - 2(10) = 20$ m ✓.

**Respuesta: se encuentran en $t = 10$ s, en $x = 20$ m.**
@fast
En $t = 0$ están separados $40 - (-20) = 60$ m y van uno hacia el otro con 4 m/s y 2 m/s: la separación se acorta 6 m cada segundo. $t_e = \dfrac{60}{6} = 10$ s.

@ejemplo De la teoría al ejercicio: MRUV sin el dato del tiempo
@q
Un auto que va por la carretera Central a 36 km/h acelera uniformemente y, luego de recorrer 75 m, su rapidez es 72 km/h. Halla su aceleración y el tiempo que empleó.
@idea
La rapidez cambia de manera uniforme: es **MRUV**. Para la aceleración, el dato que **no** aparece es el tiempo, así que se usa $v_f^{2} = v_0^{2} + 2ad$ (tarjeta **Movimiento rectilíneo uniformemente variado**).
@trad
Esquema: $v_0 = 36$ km/h $= 10$ m/s, $\ v_f = 72$ km/h $= 20$ m/s, $\ d = 75$ m; acelera (signo $+$).

Aceleración, con la fórmula sin tiempo, $v_f^{2} = v_0^{2} + 2ad$:

$$20^{2} = 10^{2} + 2a(75) \quad\Rightarrow\quad 300 = 150a \quad\Rightarrow\quad a = 2\ \text{m/s}^{2}$$

Tiempo: $v_f = v_0 + at \Rightarrow 20 = 10 + 2t \Rightarrow t = 5$ s.

**Respuesta: $a = 2$ m/s² y $t = 5$ s.**
@fast
Para el tiempo no necesitas la aceleración: con la rapidez media, $d = \left(\dfrac{v_0 + v_f}{2}\right)t \Rightarrow 75 = 15\,t \Rightarrow t = 5$ s. Luego $a = \dfrac{20 - 10}{5} = 2$ m/s².

@ejemplo De la teoría al ejercicio: desplazamiento y distancia en una gráfica v–t
@q
La gráfica v–t corresponde a un móvil que se mueve sobre el eje $x$. Determina su desplazamiento y la distancia que recorre entre $t = 0$ y $t = 6$ s.

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[7.3,0],"_v1":[0,-2.7],"_v2":[0,5],"_q0":[0,4],"_q4":[4,0],"_q6":[6,-2],"_f6":[6,0],"_g":[0,-2]},"seg":[["_o","_t2","arrow"],["_v1","_v2","arrow"],["_q0","_q6","bold"],["_q6","_f6","dash"],["_q6","_g","dash"]],"shade":[["_o","_q0","_q4"],["_q4","_q6","_f6"]],"txt":[{"at":[7.6,-0.4],"t":"t (s)"},{"at":[1.25,5.1],"t":"v (m/s)"},{"at":[-0.45,4],"t":"8"},{"at":[-0.6,-2],"t":"−4"},{"at":[6,0.45],"t":"6"}],"w":250}
@idea
Gráfica **v–t** que cruza el eje: el área sobre el eje es positiva y la de abajo es negativa (tarjeta **Gráfica v–t: pendiente y área**). Desplazamiento: áreas con signo. Distancia: áreas sin signo.
@trad
Esquema: la recta va de 8 m/s a $-4$ m/s en 6 s. Su pendiente es $a = \dfrac{-4 - 8}{6} = -2$ m/s².

Instante en que la velocidad se hace cero: $0 = 8 - 2t \Rightarrow t = 4$ s. Ahí el móvil se detiene y da la vuelta.

Áreas: de 0 a 4 s, triángulo sobre el eje, $\tfrac{1}{2}(4)(8) = 16$ m. De 4 a 6 s, triángulo bajo el eje, $\tfrac{1}{2}(2)(4) = 4$ m (negativo).

Desplazamiento: $16 - 4 = 12$ m. Distancia: $16 + 4 = 20$ m.

**Respuesta: desplazamiento 12 m (hacia $+x$) y distancia recorrida 20 m.**
@fast
Para el desplazamiento usa la velocidad media del MRUV: $\Delta x = \left(\dfrac{v_0 + v_f}{2}\right)t = \left(\dfrac{8 + (-4)}{2}\right)(6) = 12$ m. Para la distancia sí necesitas partir el área donde la recta corta al eje.

@ejercicio
id: f1-mru-e01
nivel: 1
diag: si
@q
Un ciclista recorre 1,2 km en 4 min con movimiento rectilíneo uniforme. ¿Cuál es su rapidez?
@opts
A) 0,3 m/s
B) 5 m/s
C) 300 m/s
D) 18 m/s
E) 50 m/s
@ans B
@idea
Velocidad constante: **MRU**, con $d = vt$. La trampa está en las unidades: km y min se pasan a m y s.
@pista
1,2 km son 1200 m y 4 min son 240 s.
@trad
Esquema: $d = 1{,}2$ km $= 1200$ m; $\ t = 4$ min $= 240$ s.

Fórmula del MRU: $v = \dfrac{d}{t}$.

$$v = \frac{1200\ \text{m}}{240\ \text{s}} = 5\ \text{m/s}$$

**Respuesta: 5 m/s (B).** La A sale de dividir 1,2 entre 4 sin convertir; la C, de dividir 1200 entre 4; la D es la rapidez en km/h.
@fast
$1{,}2$ km en 4 min es $0{,}3$ km por minuto, o sea 300 m en 60 s: 5 m/s.

@ejercicio
id: f1-mru-e02
nivel: 1
@q
Un auto parte del reposo y acelera de manera uniforme a razón de 2 m/s². ¿Qué distancia recorre en los primeros 5 s?
@opts
A) 50 m
B) 10 m
C) 20 m
D) 25 m
E) 100 m
@ans D
@idea
Aceleración constante: **MRUV**. «Parte del reposo» da $v_0 = 0$; piden distancia con tiempo y aceleración, así que se usa $d = v_0t + \tfrac{1}{2}at^{2}$.
@pista
No olvides el $\tfrac{1}{2}$.
@trad
Esquema: $v_0 = 0$, $\ a = 2$ m/s², $\ t = 5$ s; acelera (signo $+$).

$$d = v_0t + \frac{1}{2}at^{2} = 0 + \frac{1}{2}(2\ \text{m/s}^{2})(5\ \text{s})^{2} = 25\ \text{m}$$

**Respuesta: 25 m (D).** La A sale de olvidar el $\tfrac{1}{2}$ y la B es la velocidad final (10 m/s), no la distancia.
@fast
Desde el reposo, en cada segundo recorre 1, 3, 5, 7, 9 veces $\tfrac{a}{2} = 1$ m. En 5 s: $1 + 3 + 5 + 7 + 9 = 25$ m.

@ejercicio
id: f1-mru-e03
nivel: 2
diag: si
@q
Dos ciclistas parten al mismo tiempo de dos pueblos del valle del Mantaro separados 3,6 km, uno al encuentro del otro, con rapideces constantes de 5 m/s y 4 m/s. ¿Después de cuánto tiempo se encuentran?
@opts
A) 400 s
B) 3600 s
C) 720 s
D) 900 s
E) 40 s
@ans A
@idea
«Uno al encuentro del otro» con velocidades constantes: tarjeta **Tiempo de encuentro y tiempo de alcance**. Las rapideces se **suman**.
@pista
¿Cuántos metros se acorta la separación en cada segundo?
@trad
Esquema: $d = 3{,}6$ km $= 3600$ m; $\ v_A = 5$ m/s y $v_B = 4$ m/s, en sentidos opuestos (se acercan).

$$t_e = \frac{d}{v_A + v_B} = \frac{3600\ \text{m}}{(5 + 4)\ \text{m/s}} = 400\ \text{s}$$

**Respuesta: 400 s (A).** La B sale de restar las rapideces (eso sería un alcance) y la C y la D, de usar la rapidez de un solo ciclista.
@fast
La separación se acorta $5 + 4 = 9$ m cada segundo: $3600 \div 9 = 400$ s, unos 6 min 40 s.

@ejercicio
id: f1-mru-e04
nivel: 2
@q
La gráfica x–t corresponde a un móvil con MRU. ¿En qué instante el móvil pasa por la posición $x = 30$ m?

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[7.2,0],"_x1":[0,-2.6],"_x2":[0,4.9],"_l0":[0,-2],"_l6":[6,4],"_p":[4,2],"_pt":[4,0],"_px":[0,2]},"seg":[["_o","_t2","arrow"],["_x1","_x2","arrow"],["_l0","_l6","bold"],["_p","_pt","dash"],["_p","_px","dash"]],"dots":["_l0","_p"],"txt":[{"at":[7.5,-0.45],"t":"t (s)"},{"at":[1.05,5],"t":"x (m)"},{"at":[-0.6,-2],"t":"−10"},{"at":[-0.5,2],"t":"10"},{"at":[4,-0.45],"t":"4"}],"w":250}
@opts
A) 6 s
B) 10 s
C) 8 s
D) 4 s
E) 12 s
@ans C
@idea
Recta en una **gráfica x–t**: la pendiente es la velocidad y el corte con el eje vertical es $x_0$ (tarjeta **Gráfica x–t en el MRU**). Con eso se arma $x = x_0 + vt$.
@pista
Lee dos puntos de la recta: $(0;\ -10)$ y $(4;\ 10)$.
@trad
Esquema: la recta pasa por $(0;\ -10)$ y $(4;\ 10)$.

Velocidad (pendiente): $v = \dfrac{10 - (-10)}{4 - 0} = \dfrac{20}{4} = 5$ m/s.

Ecuación de posición: $x = -10 + 5t$.

Para $x = 30$ m: $30 = -10 + 5t \Rightarrow 5t = 40 \Rightarrow t = 8$ s.

**Respuesta: 8 s (C).** La A sale de olvidar la posición inicial ($30 \div 5 = 6$).
@fast
Cada 4 s avanza 20 m. De $x = 10$ m (en $t = 4$ s) a $x = 30$ m faltan otros 20 m, o sea otros 4 s: $t = 8$ s.

@ejercicio
id: f1-mru-e05
nivel: 2
@q
Un auto que viaja a 72 km/h frena con desaceleración constante y se detiene después de recorrer 40 m. ¿Cuál es el módulo de su desaceleración?
@opts
A) 10 m/s²
B) 2,5 m/s²
C) 64,8 m/s²
D) 0,5 m/s²
E) 5 m/s²
@ans E
@idea
Frena hasta detenerse: **MRUV** con $v_f = 0$. No hay dato de tiempo ni lo piden, así que se usa $v_f^{2} = v_0^{2} - 2ad$.
@pista
72 km/h son 20 m/s. ¿Qué fórmula del MRUV no tiene el tiempo?
@trad
Esquema: $v_0 = 72$ km/h $= 20$ m/s, $\ v_f = 0$, $\ d = 40$ m; frena (signo $-$).

Fórmula sin tiempo, $v_f^{2} = v_0^{2} - 2ad$:

$$0 = 20^{2} - 2a(40) \quad\Rightarrow\quad 80a = 400 \quad\Rightarrow\quad a = 5\ \text{m/s}^{2}$$

**Respuesta: 5 m/s² (E).** La A sale de olvidar el 2 de la fórmula, la C de no convertir 72 km/h y la D de dividir la rapidez entre la distancia.
@fast
Con la rapidez media: frena de 20 a 0, así que su rapidez media es 10 m/s y tarda $\dfrac{40}{10} = 4$ s. Luego $a = \dfrac{20}{4} = 5$ m/s².

@ejercicio
id: f1-mru-e06
nivel: 2
@q
La gráfica v–t muestra el movimiento de un auto que se desplaza en línea recta. Indica la verdad (V) o falsedad (F) de las proposiciones:

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[11.3,0],"_v2":[0,9.3],"_q0":[0,2],"_q6":[6,8],"_q10":[10,8],"_f6":[6,0],"_f10":[10,0],"_g8":[0,8]},"seg":[["_o","_t2","arrow"],["_o","_v2","arrow"],["_q0","_q6","bold"],["_q6","_q10","bold"],["_q6","_f6","dash"],["_q10","_f10","dash"],["_q6","_g8","dash"]],"shade":[["_o","_q0","_q6","_q10","_f10"]],"txt":[{"at":[11.6,-0.5],"t":"t (s)"},{"at":[1.3,9.4],"t":"v (m/s)"},{"at":[-0.5,2],"t":"4"},{"at":[-0.6,8],"t":"16"},{"at":[6,-0.5],"t":"6"},{"at":[10,-0.5],"t":"10"}],"w":260}

I. Entre $t = 0$ y $t = 6$ s, su aceleración es 2 m/s².

II. Entre $t = 6$ s y $t = 10$ s, el auto está en reposo.

III. En los 10 s recorre 124 m.
@opts
A) VVV
B) FFV
C) VFV
D) VFF
E) FVF
@ans C
@idea
Proposiciones sobre una **gráfica v–t**: la pendiente es la aceleración y el área es el desplazamiento (tarjeta **Gráfica v–t: pendiente y área**). La trampa está en la II: un tramo **horizontal** en la v–t es un MRU, no reposo.
@pista
En una gráfica v–t, ¿qué significa un tramo horizontal a la altura de 16 m/s? Para la III, parte el área en un trapecio y un rectángulo.
@trad
Esquema: de 0 a 6 s la velocidad sube de 4 a 16 m/s (MRUV); de 6 a 10 s se mantiene en 16 m/s (MRU).

I. Pendiente del primer tramo: $a = \dfrac{16 - 4}{6 - 0} = \dfrac{12}{6} = 2$ m/s². **Verdadera.**

II. Entre 6 y 10 s la velocidad vale 16 m/s, no cero: el auto avanza con MRU. Estaría en reposo si la gráfica fuera por el eje del tiempo. **Falsa.**

III. Área: trapecio de 0 a 6 s, $\left(\dfrac{4 + 16}{2}\right)(6) = 60$ m, más rectángulo de 6 a 10 s, $16 \cdot 4 = 64$ m. Total: $60 + 64 = 124$ m. **Verdadera.**

**Respuesta: VFV (C).** La A confunde un tramo horizontal de la v–t con reposo; la D sale de calcular mal el área, por ejemplo tomando el primer tramo como triángulo (112 m); la B falla la pendiente (por ejemplo, $16 \div 6$).
@fast
Para la III: el rectángulo completo de $16 \times 10 = 160$ menos el triángulo vacío de arriba a la izquierda, $\tfrac{1}{2}(6)(12) = 36$, da $160 - 36 = 124$ m.

@ejercicio
id: f1-mru-e07
nivel: 3
@q
Un móvil con MRUV recorre 9 m durante el tercer segundo de su movimiento y 13 m durante el quinto segundo. ¿Cuál es su rapidez inicial?
@opts
A) 2 m/s
B) 4 m/s
C) 5 m/s
D) 3 m/s
E) 6 m/s
@ans B
@idea
«Durante el tercer segundo» es la **distancia en el $n$-ésimo segundo** del MRUV: $d_n = v_0 + \tfrac{1}{2}a(2n - 1)$. Dos datos dan dos ecuaciones.
@pista
Escribe $d_3$ y $d_5$ con la fórmula y réstalas: desaparece $v_0$.
@trad
Esquema: el móvil acelera (cada segundo recorre más); incógnitas $v_0$ y $a$.

Tercer segundo: $d_3 = v_0 + \tfrac{1}{2}a(5) = 9$. Quinto segundo: $d_5 = v_0 + \tfrac{1}{2}a(9) = 13$.

Resta las ecuaciones: $\tfrac{1}{2}a(9 - 5) = 13 - 9 \Rightarrow 2a = 4 \Rightarrow a = 2$ m/s².

Reemplaza en la primera: $v_0 + \tfrac{1}{2}(2)(5) = 9 \Rightarrow v_0 = 4$ m/s.

**Respuesta: 4 m/s (B).** La A es la aceleración, no la rapidez inicial.
@fast
En el MRUV, lo que se recorre en segundos consecutivos aumenta $a$ cada segundo. Del 3.er al 5.° segundo hay dos saltos: $13 - 9 = 2a$, así que $a = 2$. El 3.er segundo es el intervalo de 2 s a 3 s, cuyo punto medio es $t = 2{,}5$ s; allí la velocidad es $\dfrac{9\ \text{m}}{1\ \text{s}} = 9$ m/s, luego $v_0 = 9 - 2(2{,}5) = 4$ m/s.

@ejercicio
id: f1-mru-e08
nivel: 3
@q
Un móvil que se mueve en línea recta tiene una rapidez de 2 m/s en $t = 0$, y su aceleración cambia según la gráfica a–t. ¿Cuál es su rapidez en $t = 8$ s?

@fig {"t":"geo","pts":{"_o":[0,0],"_t2":[9.2,0],"_a1":[0,-2.8],"_a2":[0,4.2],"_r1":[0,3],"_r2":[4,3],"_r3":[4,0],"_s1":[4,-2],"_s2":[8,-2],"_s3":[8,0],"_g":[0,-2]},"seg":[["_o","_t2","arrow"],["_a1","_a2","arrow"],["_r1","_r2","bold"],["_r2","_r3","dash"],["_s1","_s2","bold"],["_s2","_s3","dash"],["_s1","_g","dash"]],"shade":[["_o","_r1","_r2","_r3"],["_r3","_s1","_s2","_s3"]],"txt":[{"at":[9.5,-0.4],"t":"t (s)"},{"at":[1.45,4.3],"t":"a (m/s²)"},{"at":[-0.4,3],"t":"3"},{"at":[-0.55,-2],"t":"−2"},{"at":[4.35,0.4],"t":"4"},{"at":[8,0.4],"t":"8"}],"w":260}
@opts
A) 22 m/s
B) 14 m/s
C) 4 m/s
D) 6 m/s
E) 10 m/s
@ans D
@idea
Gráfica **a–t**: su área es el **cambio de velocidad** (tarjeta **Gráficas x–t y a–t en el MRUV**). El área bajo el eje es negativa: ahí el móvil frena.
@pista
Calcula el área de cada rectángulo con su signo y súmala a la rapidez inicial.
@trad
Esquema: de 0 a 4 s acelera con $+3$ m/s²; de 4 a 8 s frena con $-2$ m/s². Parte con $v_0 = 2$ m/s.

Primer rectángulo: $\Delta v_1 = (3)(4) = +12$ m/s. A los 4 s: $v = 2 + 12 = 14$ m/s.

Segundo rectángulo: $\Delta v_2 = (-2)(4) = -8$ m/s. A los 8 s: $v = 14 - 8 = 6$ m/s.

**Respuesta: 6 m/s (D).** La A sale de sumar las áreas sin signo; la C, de olvidar la rapidez inicial; la B es la rapidez a los 4 s.
@fast
Área neta: $12 - 8 = 4$ m/s. Rapidez final: $2 + 4 = 6$ m/s.
