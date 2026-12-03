@ejercicio
id: ar-mezcla-p01
tema: ar-mezcla
nivel: 3
pred: 2027-I
@q
Un laboratorio de Huancayo tiene un bidón lleno de alcohol de 90° y un segundo bidón, también lleno, cuya capacidad es los $\dfrac23$ de la del primero, con alcohol de 60°. Ambos se vacían en un tanque que ya contenía agua en una cantidad igual a la mitad de la capacidad del primer bidón. ¿Cuántos grados tiene la mezcla final?
@opts
A) 78°
B) 75°
C) 65°
D) 50°
E) 60°
@ans E
@idea
El **grado medio** de una mezcla alcohólica es el promedio de los grados **ponderado por los volúmenes**. El agua cuenta como alcohol de 0°: no aporta alcohol, pero sí volumen.
@pista
Si el primer bidón tiene $6K$ litros, ¿cuánto tiene el segundo y cuánta agua hay?
@trad
Elige la capacidad del primer bidón como $6K$ (múltiplo de 3 y de 2). Entonces el segundo tiene $\dfrac23\cdot 6K=4K$ y el agua es $\dfrac12\cdot 6K=3K$.

| Líquido | Volumen | Grado |
|---|---|---|
| Alcohol 1 | $6K$ | 90° |
| Alcohol 2 | $4K$ | 60° |
| Agua | $3K$ | 0° |

Promedio ponderado (volumen total $13K$):

$$G_m=\frac{6K\cdot 90+4K\cdot 60+3K\cdot 0}{6K+4K+3K}=\frac{540+240}{13}=\frac{780}{13}=60$$

**Respuesta: 60° (E).**
@fast
Con $K=1$: alcohol puro $= 6(0{,}9)+4(0{,}6)=7{,}8$ L en $13$ L de mezcla, y $\dfrac{7{,}8}{13}=0{,}6$, o sea 60°. (Sin el agua saldría 78°; el promedio simple de 90° y 60° da la trampa 75°.)

@ejercicio
id: ar-mezcla-p02
tema: ar-mezcla
nivel: 4
pred: 2027-I
@q
Una cooperativa cafetalera de Chanchamayo desea obtener 500 kg de café de S/ 38 el kilogramo mezclando cafés de S/ 35, S/ 54 y S/ 30 el kilogramo. Si del café de S/ 30 se emplea solo la cuarta parte de lo que se emplea del café de S/ 35, ¿cuántos kilogramos de café de S/ 54 se deben usar?
@opts
A) 80
B) 100
C) 120
D) 320
E) 150
@ans B
@idea
Es una **mezcla de tres ingredientes** con precio medio conocido: el costo total de la mezcla (500 kg a S/ 38) es la suma de los costos de cada clase. La condición «la cuarta parte» permite expresar dos cantidades con una sola variable.
@pista
Llama $4k$ a los kilos de S/ 35; entonces los de S/ 30 son $k$. Los de S/ 54 son lo que falta para 500 kg.
@trad
Sean $4k$ kg del café de S/ 35, $k$ kg del de S/ 30 y $b$ kg del de S/ 54.

Peso total: $4k+k+b=500\;\Rightarrow\;b=500-5k$.

Costo total: $38\cdot 500=19\,000$ soles, así que

$$35(4k)+30k+54b=19\,000\;\Rightarrow\;170k+54(500-5k)=19\,000$$

$$170k+27\,000-270k=19\,000\;\Rightarrow\;100k=8\,000\;\Rightarrow\;k=80$$

Entonces $b=500-5(80)=100$. (Se usan 320 kg de S/ 35 y 80 kg de S/ 30.)

**Respuesta: 100 kg (B).**
@fast
Compara con el precio medio S/ 38: cada kilo de S/ 35 «ahorra» 3, cada kilo de S/ 30 «ahorra» 8 y cada kilo de S/ 54 «excede» 16. Lo ahorrado iguala lo excedido:

$$3(4k)+8k=16b\;\Rightarrow\;b=\frac{5k}{4}$$

Con $4k+k+\dfrac{5k}{4}=500$ sale $k=80$ y $b=100$.

@ejercicio
id: ar-mezcla-p03
tema: ar-mezcla
nivel: 4
pred: 2027-I
@q
Dos depósitos contienen alcohol de 40° y de 80°, y sus grifos vierten a razón de 6 L/min y 10 L/min, respectivamente. Se abren ambos grifos a la vez sobre un tanque vacío para preparar 480 L de alcohol de 70°, y cada grifo se cierra cuando ya vertió lo que le corresponde. ¿Qué grado tenía la mezcla del tanque en el instante en que se cerró el primero de los grifos?
@opts
A) 65°
B) 70°
C) 60°
D) 55°
E) 75°
@ans A
@idea
Primero se halla con el **aspa** (o el promedio ponderado) cuántos litros aporta cada alcohol; con los caudales salen los **tiempos** de cada grifo. Mientras los dos grifos están abiertos, los volúmenes vertidos están en la razón de los caudales, $6:10$, y esa razón fija el grado del tanque en ese momento.
@pista
Para 70°: el alcohol de 40° está 30° por debajo y el de 80°, 10° por encima. ¿En qué razón deben estar los volúmenes?
@trad
Aspa con 40°, 80° y la mezcla de 70°: los volúmenes de 40° y de 80° están en la razón $(80-70):(70-40)=10:30=1:3$.

Volumen de 40°: $\dfrac14\cdot 480=120$ L. Volumen de 80°: $360$ L.

Tiempos: grifo de 40°, $\dfrac{120}{6}=20$ min; grifo de 80°, $\dfrac{360}{10}=36$ min. El primero en cerrarse es el de 40°, a los 20 minutos.

En ese instante hay $6\cdot 20=120$ L de 40° y $10\cdot 20=200$ L de 80°:

$$G=\frac{120\cdot 40+200\cdot 80}{120+200}=\frac{4\,800+16\,000}{320}=\frac{20\,800}{320}=65$$

**Respuesta: 65° (A).**
@fast
Mientras ambos grifos están abiertos, el tanque recibe 6 L de 40° por cada 10 L de 80°, siempre en esa proporción:

$$G=\frac{6\cdot 40+10\cdot 80}{16}=\frac{1\,040}{16}=65$$

Basta comprobar que el de 40° es el que se cierra primero (20 min contra 36 min). El grado 70° solo se alcanza al final, cuando el grifo de 80° termina.

@ejercicio
id: ar-mezcla-p04
tema: ar-mezcla
nivel: 4
pred: 2027-I
@q
Un depósito contiene 200 L de alcohol de 90°. Se extrae la cuarta parte de su contenido y se reemplaza con agua; luego se extrae la quinta parte de la mezcla resultante y se reemplaza con alcohol puro. ¿Cuál es el grado de la mezcla final?
@opts
A) 67,5°
B) 72°
C) 54°
D) 74°
E) 76°
@ans D
@idea
Al **extraer** una fracción de una mezcla homogénea, se va esa misma fracción del alcohol. Al **reemplazar**, el volumen vuelve a ser 200 L: con agua el alcohol no cambia; con alcohol puro, se suman los litros añadidos.
@pista
Sigue los litros de alcohol puro: empieza con $0{,}9\cdot 200=180$ L.
@trad
Alcohol puro inicial: $0{,}9\cdot 200=180$ L.

Primera operación: se extrae $\dfrac14$, queda $\dfrac34$ del alcohol: $\dfrac34\cdot 180=135$ L. Se completa con agua hasta 200 L (ahora es de 67,5°).

Segunda operación: se extrae $\dfrac15$ de la mezcla (40 L), queda $\dfrac45$ del alcohol: $\dfrac45\cdot 135=108$ L. Se completa con 40 L de alcohol puro:

$$108+40=148 \text{ L de alcohol en 200 L}$$

Grado final: $\dfrac{148}{200}\cdot 100=74$.

**Respuesta: 74° (D).**
@fast
Trabaja con grados: $90\cdot\dfrac34=67{,}5$; luego $67{,}5\cdot\dfrac45+100\cdot\dfrac15=54+20=74$. (Si reemplazas con agua las dos veces sale 54°; si el segundo reemplazo fuera con alcohol de 90°, 72°.)

@ejercicio
id: ar-mezcla-p05
tema: ar-mezcla
nivel: 4
pred: 2027-I
@q
Un joyero de Huancayo tiene una sortija que contiene «$x$» gramos de oro puro y 6 gramos de cobre, con una ley de 0,625. Si funde la sortija con 24 gramos de oro de 20 kilates, ¿de cuántos kilates será la nueva aleación? (Considera que no hay pérdidas.)
@opts
A) 17,5
B) 20
C) 18
D) 16
E) 19
@ans C
@idea
La **ley** es la fracción de metal fino: $\text{ley}=\dfrac{\text{oro puro}}{\text{peso total}}$, y en **kilates** se expresa sobre 24 ($\text{kilates}=24\cdot\text{ley}$). Al fundir se suman los pesos de oro puro y los pesos totales.
@pista
De $\dfrac{x}{x+6}=0{,}625$ despeja $x$. ¿Cuánto oro puro hay en 24 g de oro de 20 kilates?
@trad
Oro de la sortija:

$$\frac{x}{x+6}=0{,}625=\frac58\;\Rightarrow\;8x=5x+30\;\Rightarrow\;x=10$$

La sortija pesa 16 g y tiene 10 g de oro puro.

Oro de 20 kilates: $\dfrac{20}{24}\cdot 24=20$ g de oro puro en 24 g.

Aleación: oro puro $10+20=30$ g; peso total $16+24=40$ g.

$$\text{kilates}=24\cdot\frac{30}{40}=18$$

**Respuesta: 18 kilates (C).**
@fast
La sortija es de $24\cdot 0{,}625=15$ kilates y pesa 16 g. Promedio ponderado por pesos:

$$\frac{16\cdot 15+24\cdot 20}{16+24}=\frac{240+480}{40}=18$$

(El promedio simple de 15 y 20 da la trampa 17,5.)

@ejercicio
id: ar-mezcla-p06
tema: ar-mezcla
nivel: 5
pred: 2027-I
@q
Un orfebre de San Jerónimo de Tunán tiene un lingote de plata. Si al lingote se le agregan 30 g de plata pura, su ley aumenta en 0,020; pero si, en lugar de ello, se le agregan 30 g de cobre, su ley disminuye en 0,030. ¿Cuáles son la ley y el peso del lingote, respectivamente?
@opts
A) 0,620 y 600 g
B) 0,570 y 600 g
C) 0,600 y 600 g
D) 0,650 y 540 g
E) 0,600 y 570 g
@ans E
@idea
Con peso $W$ y plata pura $P$, la ley es $L=\dfrac{P}{W}$. Agregar 30 g de plata o 30 g de cobre deja el **mismo peso total** $W+30$; las dos nuevas leyes solo difieren en esos 30 g de plata. Restarlas da $W$ de inmediato.
@pista
$\dfrac{P+30}{W+30}=L+0{,}020$ y $\dfrac{P}{W+30}=L-0{,}030$. Resta las dos ecuaciones.
@trad
Sea $W$ el peso del lingote, $P$ su plata pura y $L=\dfrac{P}{W}$ su ley.

Con 30 g de plata: $\dfrac{P+30}{W+30}=L+0{,}020$.

Con 30 g de cobre: $\dfrac{P}{W+30}=L-0{,}030$.

Resta la segunda de la primera:

$$\frac{30}{W+30}=0{,}050\;\Rightarrow\;W+30=600\;\Rightarrow\;W=570 \text{ g}$$

Reemplaza $P=570L$ en la segunda ecuación:

$$\frac{570L}{600}=L-0{,}030\;\Rightarrow\;0{,}95L=L-0{,}03\;\Rightarrow\;0{,}05L=0{,}03\;\Rightarrow\;L=0{,}600$$

Comprueba: $P=342$ g; $\dfrac{372}{600}=0{,}620$ y $\dfrac{342}{600}=0{,}570$.

**Respuesta: 0,600 y 570 g (E).**
@fast
Las dos leyes nuevas se separan en $0{,}020+0{,}030=0{,}050$ y esa diferencia la producen 30 g de plata en un peso de $W+30$: $W+30=\dfrac{30}{0{,}05}=600$, o sea $W=570$. La única alternativa con 570 g y ley entre 0,570 y 0,620 es E. (Las leyes 0,620 y 0,570 con 600 g son las de los lingotes ya modificados.)
