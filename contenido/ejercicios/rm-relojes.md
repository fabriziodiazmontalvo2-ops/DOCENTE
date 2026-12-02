@ejercicio
id: rm-relojes-r01
tema: rm-relojes
nivel: 3
@q
Observa el reloj. ¿Qué ángulo forman las manecillas a las 10:24?

@fig {"t":"clock","h":10,"m":24}
@opts
A) 156°
B) 174°
C) 132°
D) 168°
E) 180°
@ans D
@idea
Se aplica **Ángulo entre las manecillas**: $\theta = \left|30h - \dfrac{11m}{2}\right|$. Las 10:24 dan $h = 10$ y $m = 24$; hay que recordar que el horario no está en el 10, sino que ya avanzó 12°, y por eso se usa la fórmula y no solo la vista.
@pista
Calcula $30h$ y $\dfrac{11m}{2}$ por separado.
@trad
$30h = 30\cdot 10 = 300$ y $\dfrac{11m}{2} = \dfrac{11\cdot 24}{2} = 132$.

$\theta = |300 - 132| = 168^\circ$, que es menor que $180^\circ$ y se queda así.

Comprobación directa: el horario está en $300 + 0{,}5\cdot 24 = 312^\circ$ y el minutero en $6\cdot 24 = 144^\circ$ (medidos desde las 12); la diferencia es $312 - 144 = 168^\circ$.

**Respuesta: 168° (D).**
@fast
El minutero (24 min) está a $144^\circ$ de las 12. El horario, en el 10 más 24 minutos, está a $300 + 12 = 312^\circ$. La diferencia es $168^\circ$.

@ejercicio
id: rm-relojes-r02
tema: rm-relojes
nivel: 5
@q
Rosa sale de su casa a las 4 h 10 min y llega a su destino antes de las 5 h, cuando las manecillas del reloj forman el mismo ángulo que cuando salió. ¿Cuánto duró el viaje?
@opts
A) $22\dfrac{7}{11}$ min
B) $24\dfrac{2}{11}$ min
C) $23\dfrac{7}{11}$ min
D) 25 min
E) $23\dfrac{1}{11}$ min
@ans C
@idea
Se aplica **Ángulo entre las manecillas**: el ángulo a las 4:10 es $\left|30\cdot 4 - \frac{11\cdot 10}{2}\right| = 65^\circ$. Se busca el otro instante, antes de las 5, en que $\left|120 - \frac{11m}{2}\right| = 65^\circ$ otra vez; el dato «mismo ángulo» obliga a plantear las dos posiciones del minutero respecto del horario.
@pista
Entre las 4:10 y las 4:xx el minutero alcanza al horario y luego se aleja hasta quedar de nuevo a $65^\circ$ del otro lado.
@trad
A las 4:10: $\theta = |120 - 55| = 65^\circ$ (el horario va por delante del minutero).

En un instante posterior $m$ (antes de las 5) el minutero ya pasó al horario, así que $\dfrac{11m}{2} - 120 = 65$, entonces $11m = 370$ y $m = \dfrac{370}{11} = 33\dfrac{7}{11}$ min.

La duración del viaje es $33\dfrac{7}{11} - 10 = 23\dfrac{7}{11}$ min.

Comprobación: el minutero gana $5{,}5^\circ$ por minuto. Para quedar a $65^\circ$ por delante, debe recorrer $65 + 65 = 130^\circ$ respecto del horario: $\dfrac{130}{5{,}5} = \dfrac{260}{11} = 23\dfrac{7}{11}$ min.

**Respuesta: $23\dfrac{7}{11}$ min (C).**
@fast
El minutero gana $5{,}5^\circ$ por minuto al horario. Pasa de estar $65^\circ$ detrás a estar $65^\circ$ delante: en total gana $2\cdot 65 = 130^\circ$, es decir, $\dfrac{130}{5{,}5} = 23\dfrac{7}{11}$ min.

@ejercicio
id: rm-relojes-r03
tema: rm-relojes
nivel: 6
@q
Un reloj se atrasa 4 minutos cada hora. Se puso en hora exacta a las 6:00 a. m. y ahora marca la 1:56 p. m. ¿Qué ángulo forman las manecillas de un reloj que marca la hora real exacta?
@opts
A) 105°
B) 90°
C) 120°
D) 75°
E) 135°
@ans A
@idea
Se combinan **Adelantos y atrasos** y **Ángulo entre las manecillas**: primero se halla la hora real a partir de lo que marcó el reloj averiado (en cada hora real solo marca 56 minutos), y luego se calcula el ángulo con $\theta = \left|30h - \frac{11m}{2}\right|$.
@pista
En 60 minutos reales, el reloj averiado solo avanza 56 minutos.
@trad
El reloj marca 1:56 p. m. y partió de las 6:00 a. m.: de 6:00 a. m. a 1:56 p. m. hay $7\text{ h }56\text{ min} = 476$ minutos marcados.

Por cada 60 minutos reales marca 56 minutos. Los minutos reales $R$ cumplen la proporción:

$$\frac{R}{60} = \frac{476}{56} \;\Rightarrow\; R = 60\cdot 8{,}5 = 510 \text{ min} = 8\text{ h } 30\text{ min}.$$

La hora real es $6{:}00 + 8\text{ h }30\text{ min} = 2{:}30$ p. m.

A las 2:30: $\theta = \left|30\cdot 2 - \dfrac{11\cdot 30}{2}\right| = |60 - 165| = 105^\circ$.

**Respuesta: 105° (A).**
@fast
$476 \div 56 = 8{,}5$ «horas»: así pasaron 8,5 horas reales, es decir, son las 2:30 p. m. Con el horario en $75^\circ$ y el minutero en $180^\circ$, la diferencia es $105^\circ$.

@ejercicio
id: rm-relojes-r04
tema: rm-relojes
nivel: 6
@q
Dentro de 40 minutos, el tiempo que faltará para terminar el día será el triple del tiempo que había transcurrido hace 40 minutos. ¿Qué ángulo forman en este momento las manecillas de un reloj normal?
@opts
A) 60°
B) 70°
C) 80°
D) 65°
E) 75°
@ans B
@idea
Se combinan **Tiempo transcurrido y por transcurrir** y **Ángulo entre las manecillas**: se toma el día completo como 1 440 minutos, se plantea la relación entre «lo que faltará» y «lo que había transcurrido» en minutos y con la hora encontrada se aplica la fórmula del ángulo.
@pista
Llama $M$ a los minutos transcurridos del día. Hace 40 minutos habían transcurrido $M - 40$.
@trad
Sea $M$ el número de minutos transcurridos del día (de 0:00 hasta ahora).

Hace 40 min habían transcurrido $M - 40$. Dentro de 40 min faltarán $1\,440 - (M + 40)$.

$$1\,440 - M - 40 = 3(M - 40) \;\Rightarrow\; 1\,400 - M = 3M - 120 \;\Rightarrow\; 4M = 1\,520 \;\Rightarrow\; M = 380.$$

$380$ min $= 6$ h $20$ min: son las 6:20 a. m.

Ángulo: $\theta = \left|30\cdot 6 - \dfrac{11\cdot 20}{2}\right| = |180 - 110| = 70^\circ$.

Comprobación: dentro de 40 min serán las 7:00, faltan 17 h $= 1\,020$ min; hace 40 min eran las 5:40, y habían transcurrido $340$ min; $3\cdot 340 = 1\,020$.

**Respuesta: 70° (B).**
@fast
Las dos marcas, 40 min después y 40 min antes, están separadas 80 min. Entre «lo transcurrido hace 40 min» ($x$) y «lo que faltará dentro de 40 min» ($3x$) hay $4x = 1\,440 - 80 = 1\,360$, de donde $x = 340$ min (5:40). Ahora son 40 min después: 6:20, con ángulo $70^\circ$.
