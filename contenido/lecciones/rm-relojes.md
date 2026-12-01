@leccion rm-relojes
titulo: Cronometría: relojes y tiempo
resumen: Aprenderás a leer la hora en el reloj, a calcular el ángulo entre las manecillas y a resolver problemas de tiempo transcurrido, adelantos, atrasos, campanadas y calendarios.
prerrequisitos: nv-ecuaciones, rm-planteo

@examen
Casi todos los exámenes de la UNCP traen una o dos preguntas de relojes. Se repiten estos modelos:

- **Ángulo entre las manecillas** a una hora dada, o la hora exacta cuando dan el ángulo (suele haber una figura de reloj).
- **Tiempo transcurrido y por transcurrir del día:** «las horas transcurridas son el triple de las que faltan», «hace 20 minutos faltaba para las 17 h».
- **Adelantos y atrasos:** relojes que marcan una hora distinta de la real; piden la hora verdadera o cuánto duró un viaje.
- **Campanadas:** cuánto demora un reloj en dar cierto número de campanadas.
- **Calendarios:** en qué día de la semana cae una fecha.

Todo se reduce a una regla: **el minutero y el horario avanzan a velocidades fijas** (6° y 0,5° por minuto) y **lo que se pide es una diferencia**.

@teoria El reloj: grados y minutos
La circunferencia del reloj mide $360^\circ$ y tiene dos escalas:

- **12 horas:** entre una hora y la siguiente hay $\dfrac{360^\circ}{12}=30^\circ$.
- **60 minutos:** entre un minuto y el siguiente hay $\dfrac{360^\circ}{60}=6^\circ$. Entre una marca de hora y la siguiente hay 5 minutos, que equivalen a $30^\circ$.

El **minutero** da una vuelta completa en 60 minutos: avanza $6^\circ$ por minuto. El **horario** da una vuelta en 12 horas (720 minutos): avanza $30^\circ$ por hora, es decir $0{,}5^\circ$ por minuto.

$$\text{minutero: } 6^\circ/\text{min}\qquad \text{horario: } 0{,}5^\circ/\text{min}\qquad \text{el minutero es 12 veces más rápido}$$

@fig {"t":"clock","h":3,"m":40,"cap":"Son las 3:40. El minutero señala el 8 y el horario ya pasó el 3."}

> **Ejemplo:** en 10 minutos el minutero avanza $10\times 6^\circ = 60^\circ$ y el horario $10\times 0{,}5^\circ=5^\circ$. En 1 hora el minutero avanza $360^\circ$ y el horario $30^\circ$.

> **Ojo:** a las 3:40 el horario **no** está sobre el 3: avanzó $40\times 0{,}5^\circ=20^\circ$ desde el 3. Por eso está «entre el 3 y el 4».

@teoria Ángulo entre las manecillas
A las $h$ horas y $m$ minutos, medidos desde las 12:

- el horario está en $30h+0{,}5m$ grados,
- el minutero está en $6m$ grados.

El ángulo entre ellas es la diferencia, es decir:

$$\theta=\left|\ 30h-\dfrac{11m}{2}\ \right|$$

(porque $6m-0{,}5m=5{,}5m=\dfrac{11m}{2}$). Si el resultado pasa de $180^\circ$, el ángulo menor es $360^\circ-\theta$.

> **Ejemplo:** a las 4:20, $30(4)=120$ y $\dfrac{11\cdot 20}{2}=110$; $\theta=|120-110|=10^\circ$.

@fig {"t":"clock","h":4,"m":20,"cap":"A las 4:20 las manecillas forman 10°."}

> **Ejemplo:** a las 3:40, $30(3)=90$ y $\dfrac{11\cdot 40}{2}=220$; $\theta=|90-220|=130^\circ$ (menor que $180^\circ$, se queda así).

> **Truco:** a las **horas exactas** ($m=0$), $\theta=30h$. A las 5:00 forman $150^\circ$; a las 8:00 forman $240^\circ$, y el menor ángulo es $120^\circ$.

**Hora exacta dado el ángulo.** Se plantea $\dfrac{11m}{2}-30h=\pm\theta$ y se despeja $m$. Si dicen «el minutero ya pasó al horario» el signo es positivo; si no, negativo.

> **Ejemplo:** entre las 5 y las 6 el minutero ya pasó al horario y forman $70^\circ$: $\dfrac{11m}{2}-150=70$, así $11m=440$ y $m=40$. Son las 5:40.

@teoria Tiempo transcurrido y por transcurrir
Un día tiene 24 horas. Si $T$ es lo transcurrido y $F$ lo que falta:

$$T+F=24\ \text{h}$$

Plantea con constantes de proporcionalidad como en las fracciones.

> **Ejemplo:** «Las horas transcurridas del día son el triple de las que faltan». $T=3k$, $F=k$, $4k=24$, $k=6$ y $T=18$ h: son las 18:00 (6 p. m.).

Para frases del tipo «hace 20 minutos faltaba para las 5 p. m.», ubica todo en una **recta del tiempo** respecto al instante que se nombra y suma o resta minutos con cuidado:

| Frase | Significa |
|---|---|
| «Hace 20 min faltaban $t$ min para las 17 h» | ahora faltan $t-20$ min |
| «Dentro de 20 min faltarán $t$ min para las 17 h» | ahora faltan $t+20$ min |
| «Hace 20 min eran las 15:10» | ahora son las 15:30 |

> **Recuerda:** «hace» **retrocede** en el tiempo, «dentro de» **avanza**. Si hace 20 min faltaban 80 min, ahora faltan $80-20=60$ min.

@teoria Adelantos y atrasos
Un reloj **adelantado** marca más que la hora real; uno **atrasado** marca menos.

$$\text{hora real}=\text{hora marcada}-\text{adelanto}\qquad \text{hora real}=\text{hora marcada}+\text{atraso}$$

Si el reloj se adelanta $a$ minutos **cada hora**, en $n$ horas se adelanta $n\cdot a$ minutos. Igual para el atraso.

> **Ejemplo:** un reloj se adelanta 3 min cada hora. A las 6 h está en hora; a las 14 h (8 horas después) se habrá adelantado $8\times 3=24$ min y marcará 14:24.

Si dos relojes se desfasan en sentidos opuestos, **sus desfases se suman**: un reloj que adelanta 3 min/h y otro que atrasa 5 min/h se separan $3+5=8$ min cada hora.

> **Ejemplo:** en 4 horas se separan $4\times 8=32$ minutos.

@teoria Campanadas e intervalos
Cuando un reloj da $n$ campanadas, entre la primera y la última hay $n-1$ **intervalos** de tiempo iguales. El tiempo se mide **entre campanadas**, no por campanada.

$$\text{tiempo total}=(n-1)\times \text{tiempo entre dos campanadas}$$

> **Ejemplo:** un reloj da 6 campanadas en 10 s. Hay 5 intervalos de $\dfrac{10}{5}=2$ s. Para 12 campanadas: $11\times 2=22$ s.

> **Ojo:** el error típico es dividir entre $n$ en lugar de $n-1$ (la primera campanada no tiene espera antes). 6 campanadas en 10 s **no** es 10/6 s por campanada.

Lo mismo ocurre con postes en una calle: $n$ postes dejan $n-1$ espacios.

@teoria Calendarios
La semana tiene 7 días, así que los días de la semana se repiten **cada 7 días**. Para saber qué día cae, cuenta los días que pasan y quédate con el **residuo de dividir entre 7**.

| Residuo | Desplazamiento desde hoy |
|---|---|
| 0 | el mismo día |
| 1 | el día siguiente |
| 2 | dentro de dos días |
| … | … |
| 6 | el día anterior |

> **Ejemplo:** hoy es martes. Dentro de 100 días: $100=7(14)+2$, residuo 2; martes $+2$ = jueves.

Años: un año común tiene 365 días ($=52$ semanas $+1$ día) y uno **bisiesto** 366 días ($52$ semanas $+2$ días). Los años bisiestos son los múltiplos de 4 (2024, 2028…), salvo los de siglo que no son múltiplos de 400. Febrero tiene 28 días, y 29 en bisiesto.

> **Ejemplo:** si el 12 de junio de un año común es lunes, el 30 de julio está a $18+30=48$ días. $48=7(6)+6$, residuo 6: es el día anterior a lunes, **domingo**.

@formulas
- Minutero: $6^\circ/\text{min}$. Horario: $0{,}5^\circ/\text{min}$ ($30^\circ$ por hora).
- Ángulo entre manecillas: $\theta=\left|30h-\dfrac{11m}{2}\right|$ (si $\theta>180^\circ$, el menor es $360^\circ-\theta$).
- Horas exactas: $\theta=30h$.
- Transcurrido $+$ por transcurrir $=24$ h.
- Adelanto total $=$ (adelanto por hora) $\times$ (horas reales transcurridas).
- Campanadas: $\text{tiempo}=(n-1)\times\text{intervalo}$.
- Días de la semana: residuo de los días entre 7. Año común $\to$ $+1$ día; bisiesto $\to$ $+2$ días.

@errores
- Suponer que el horario está sobre la marca de la hora: a las 3:40 no está en el 3.
- Olvidar que el ángulo mayor que $180^\circ$ se reemplaza por $360^\circ-\theta$ (si piden el menor).
- Dividir entre $n$ y no entre $n-1$ en las campanadas.
- Sumar cuando se debe restar el adelanto para obtener la hora real (o al revés con el atraso).
- Interpretar «hace 20 minutos faltaba…» como que ahora faltan 20 minutos más, en vez de 20 minutos menos.
- No dividir entre 7 y contar los días de la semana uno por uno.

@ejemplo «Hace 20 minutos faltaba…»
@q
¿Qué hora es, si dentro de 20 minutos faltará para las 5 p. m. la mitad del tiempo que hace 20 minutos faltaba para esa hora?
@idea
Se aplica **Tiempo transcurrido y por transcurrir**: se llama $t$ al tiempo que falta **ahora** para las 17 h y se desplaza hacia atrás («hace») y hacia adelante («dentro de»).
@trad
Sea $t$ el número de minutos que faltan ahora para las 17 h.

Hace 20 min faltaban $t+20$ min; dentro de 20 min faltarán $t-20$ min. La condición es:

$$t-20=\dfrac{t+20}{2}\ \Rightarrow\ 2t-40=t+20\ \Rightarrow\ t=60$$

Ahora faltan 60 min para las 17 h, es decir son las 16:00.

Comprueba: hace 20 min faltaban 80 min; dentro de 20 min faltarán 40 min, la mitad de 80. ✓.

**Respuesta: las 4:00 p. m. (16 h).**
@fast
Dibuja una línea con tres puntos: hace 20 min, ahora, dentro de 20 min. Entre ellos hay 40 min. El tiempo que falta baja de $2x$ a $x$ (es la mitad) al recorrer esos 40 min, así que $x=40$ y $2x=80$. Ahora faltan $80-20=60$ min: son las 16:00.

@ejemplo Campanadas
@q
Un reloj da 6 campanadas en 15 segundos. ¿En cuántos segundos dará 10 campanadas?
@idea
Tarjeta **Campanadas e intervalos**: 6 campanadas dejan 5 intervalos; la clave es contar intervalos, no campanadas.
@trad
Con 6 campanadas hay $6-1=5$ intervalos que duran 15 s, así que cada intervalo dura $\dfrac{15}{5}=3$ s.

Con 10 campanadas hay $10-1=9$ intervalos: $9\times 3=27$ s.

**Respuesta: 27 segundos.**
@fast
Regla de tres entre intervalos: $\dfrac{15}{5}=\dfrac{x}{9}$, de donde $x=27$ s. Quien divide entre las campanadas obtiene $\dfrac{15}{6}\cdot 10=25$ s, una alternativa trampa.

@ejemplo Ángulo entre las manecillas
@q
¿Qué ángulo forman las manecillas de un reloj a las 7:20?
@idea
Se aplica **Ángulo entre las manecillas**: hora y minutos no exactos, así que se usa $\theta=\left|30h-\dfrac{11m}{2}\right|$ con $h=7$ y $m=20$.
@trad
$$\theta=\left|30(7)-\dfrac{11(20)}{2}\right|=|210-110|=100^\circ$$

Es menor que $180^\circ$, así que ese es el ángulo.

Comprueba con posiciones: horario en $210+0{,}5(20)=220^\circ$, minutero en $6(20)=120^\circ$; diferencia $100^\circ$. ✓.

**Respuesta: $100^\circ$.**
@fast
A las 7:00 la separación es $210^\circ$. Cada minuto la separación cambia $5{,}5^\circ$, así que en 20 min cambia $5{,}5\times 20=110^\circ$. Entonces $210-110=100^\circ$.

@ejercicio
id: rm-relojes-e01
nivel: 1
diag: si
@q
Un reloj de la Plaza Constitución de Huancayo da 4 campanadas en 6 segundos. ¿En cuántos segundos dará 9 campanadas?
@opts
A) 12
B) 13,5
C) 14
D) 16
E) 18
@ans D
@idea
Tarjeta **Campanadas e intervalos**: lo que dura es el tiempo *entre* campanadas, y $n$ campanadas dejan $n-1$ intervalos.
@pista
4 campanadas dejan 3 intervalos.
@trad
Con 4 campanadas hay 3 intervalos que suman 6 s, así que cada intervalo dura 2 s.

Con 9 campanadas hay 8 intervalos: $8\times 2=16$ s.

**Respuesta: 16 s (D).** El 13,5 sale de dividir entre el número de campanadas: $\dfrac{6}{4}\cdot 9$; el 18 se obtiene con $\dfrac{6}{3}\cdot 9$.
@fast
$\dfrac{6}{3}=\dfrac{x}{8}$ y $x=16$.

@ejercicio
id: rm-relojes-e02
nivel: 1
@q
Observa el reloj. ¿Qué ángulo forman las manecillas a las 7:00?

@fig {"t":"clock","h":7,"m":0}
@opts
A) 150°
B) 120°
C) 180°
D) 210°
E) 135°
@ans A
@idea
En una **hora exacta** el ángulo es $30h$. A las 7 es $210^\circ$, pero ese ángulo pasa de $180^\circ$: se pide el menor.
@trad
Con $m=0$: $\theta=30(7)=210^\circ$.

Como $210^\circ>180^\circ$, el ángulo entre las manecillas (el menor) es $360^\circ-210^\circ=150^\circ$.

Comprueba contando: de las 7 a las 12 hay 5 marcas, $5\times 30^\circ=150^\circ$. ✓.

**Respuesta: 150° (A).** El 210° es el ángulo mayor.
@fast
Cuenta las marcas por el lado más corto: del 7 al 12 hay 5 espacios de $30^\circ$: $150^\circ$.

@ejercicio
id: rm-relojes-e03
nivel: 2
@q
Las horas transcurridas de un día son los $\dfrac{2}{3}$ de las horas que faltan por transcurrir. ¿Qué hora es?
@opts
A) 9:00 a. m.
B) 10:00 a. m.
C) 9:36 a. m.
D) 2:24 p. m.
E) 8:24 a. m.
@ans C
@idea
Tarjeta **Tiempo transcurrido y por transcurrir**: $T+F=24$ h, con $T:F=2:3$. Hay que convertir los decimales a minutos.
@trad
Sea $T=2k$ y $F=3k$. Entonces $5k=24$ y $k=4{,}8$ h.

Transcurrido: $T=2(4{,}8)=9{,}6$ h $=9$ h $+\,0{,}6\times 60$ min $=9$ h 36 min.

Son las 9:36 a. m.

Comprueba: $F=14{,}4$ h y $\dfrac{9{,}6}{14{,}4}=\dfrac{2}{3}$. ✓.

**Respuesta: 9:36 a. m. (C).** La 2:24 p. m. resulta de invertir la razón (transcurrido = 14,4 h).
@fast
Transcurrido $=\dfrac{2}{5}$ de 24 h $=9{,}6$ h $=9$ h 36 min.

@ejercicio
id: rm-relojes-e04
nivel: 2
diag: si
@q
Observa el reloj. ¿Qué ángulo forman las manecillas a las 3:40?

@fig {"t":"clock","h":3,"m":40}
@opts
A) 110°
B) 130°
C) 120°
D) 140°
E) 150°
@ans B
@idea
Tarjeta **Ángulo entre las manecillas**, con minutos distintos de cero: $\theta=\left|30h-\dfrac{11m}{2}\right|$.
@pista
El horario no está sobre el 3: avanzó $0{,}5^\circ$ por cada minuto.
@trad
$$\theta=\left|30(3)-\dfrac{11(40)}{2}\right|=|90-220|=130^\circ$$

Como $130^\circ<180^\circ$, es el ángulo pedido.

Comprueba: minutero en $6(40)=240^\circ$; horario en $90+0{,}5(40)=110^\circ$; diferencia $130^\circ$. ✓.

**Respuesta: 130° (B).** El 150° resulta de ubicar el horario justo sobre el 3 ($240-90$), olvidando que ya avanzó $20^\circ$.
@fast
Minutero sobre el 8 y horario sobre el 3: hay 5 espacios $=150^\circ$ si el horario estuviera en el 3. Pero el horario ya avanzó $20^\circ$ hacia el minutero, así que el ángulo baja a $150-20=130^\circ$.

@ejercicio
id: rm-relojes-e05
nivel: 2
@q
Un reloj se adelanta 3 minutos cada hora. Se pone en hora exacta a las 8:00 a. m. ¿Qué hora marcará cuando sean realmente las 4:00 p. m. del mismo día?
@opts
A) 3:36 p. m.
B) 4:08 p. m.
C) 4:30 p. m.
D) 4:03 p. m.
E) 4:24 p. m.
@ans E
@idea
Tarjeta **Adelantos y atrasos**: el adelanto total es (minutos por hora) $\times$ (horas reales transcurridas), y se **suma** a la hora real para saber qué marca.
@trad
De 8:00 a. m. a 4:00 p. m. pasan 8 horas.

Adelanto total: $8\times 3=24$ min.

El reloj marca la hora real más el adelanto: $4{:}00+24\ \text{min}=4{:}24$ p. m.

**Respuesta: 4:24 p. m. (E).** La 3:36 p. m. resulta de restar el adelanto en vez de sumarlo, como si estuviera atrasado.
@fast
Cada 20 horas se adelanta 1 hora; aquí son 8 horas, o sea $\dfrac{8}{20}$ de hora $=24$ min. Marca 24 min más.

@ejercicio
id: rm-relojes-e06
nivel: 2
@q
En un año no bisiesto, el 12 de junio cae lunes. ¿Qué día de la semana cae el 30 de julio de ese mismo año?
@opts
A) viernes
B) sábado
C) domingo
D) lunes
E) jueves
@ans C
@idea
Tarjeta **Calendarios**: se cuentan los días que pasan y se toma el residuo de dividir entre 7.
@trad
Del 12 de junio al 30 de junio hay $30-12=18$ días. Del 30 de junio al 30 de julio hay 30 días (junio tiene 30 días).

Total: $18+30=48$ días.

$48=7(6)+6$: residuo 6. Seis días después de un lunes es domingo (lunes $\to$ martes $\to$ miércoles $\to$ jueves $\to$ viernes $\to$ sábado $\to$ domingo).

**Respuesta: domingo (C).**
@fast
Residuo 6 equivale a retroceder 1 día: lunes menos 1 es domingo. Por eso conviene quedarse con $-1$ en lugar de $+6$.

@ejercicio
id: rm-relojes-e07
nivel: 3
@q
Son más de las 5 pero aún no son las 6. El minutero ya pasó al horario y entre ambas manecillas hay $70^\circ$. ¿Qué hora es?
@opts
A) 5:36
B) 5:38
C) 5:42
D) 5:44
E) 5:40
@ans E
@idea
Tarjeta **Ángulo entre las manecillas**, caso hora desconocida: «el minutero ya pasó al horario» indica $\dfrac{11m}{2}-30h=+70$.
@pista
Entre las 5 y las 6, $h=5$ y $30h=150$.
@trad
Como el minutero ya pasó al horario:

$$\dfrac{11m}{2}-30(5)=70\ \Rightarrow\ \dfrac{11m}{2}=220\ \Rightarrow\ m=40$$

Son las 5:40.

Comprueba: minutero en $240^\circ$; horario en $150+20=170^\circ$; diferencia $70^\circ$. ✓.

**Respuesta: 5:40 (E).** La solución $m\approx 14{,}5$ (5:14) corresponde a que el minutero **aún no** pasó al horario, por eso el enunciado la descarta.
@fast
Reemplaza cada alternativa en $5{,}5m-150$ y busca 70: para $m=40$ da $220-150=70$. Para $m=36$ da 48; para $m=38$ da 59; para $m=42$ da 81; para $m=44$ da 92.

@ejercicio
id: rm-relojes-e08
nivel: 3
@q
Dos relojes se ponen en hora exacta a las 8:00 a. m. El reloj A se adelanta 3 minutos por hora y el reloj B se atrasa 5 minutos por hora. ¿A qué hora real marcarán por primera vez una diferencia de 2 horas entre ellos?
@opts
A) 8:00 p. m.
B) 9:00 p. m.
C) 10:00 p. m.
D) 11:00 p. m.
E) 1:00 a. m.
@ans D
@idea
Tarjeta **Adelantos y atrasos**: los relojes se desfasan en sentidos opuestos, así que **se suman** sus desfases por hora.
@trad
Cada hora real, A gana 3 min y B pierde 5 min: la diferencia entre ambos crece $3+5=8$ min por hora.

Dos horas son 120 min. Horas necesarias: $\dfrac{120}{8}=15$ h.

Quince horas después de las 8:00 a. m. son las 11:00 p. m.

Comprueba: A marca $15\times 3=45$ min más y B $15\times 5=75$ min menos; la diferencia es $45+75=120$ min. ✓.

**Respuesta: 11:00 p. m. (D).** Con solo el desfase de A serían $\dfrac{120}{3}=40$ h y con solo el de B, $\dfrac{120}{5}=24$ h: ambos errores.
@fast
Desfase relativo $=3+5=8$ min/h. $2\ \text{h}=120$ min; $120\div 8=15$ h. De 8:00 a. m. más 15 h es 11:00 p. m.
