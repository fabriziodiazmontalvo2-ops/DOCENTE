@ejercicio
id: f1-trabajo-r01
tema: f1-trabajo
nivel: 3
@q
Un bloque de $4\ \text{kg}$ parte del reposo sobre un piso horizontal liso, empujado por una fuerza horizontal constante de $20\ \text{N}$. ¿Cuál es la potencia media que desarrolla la fuerza durante los primeros $4\ \text{s}$?
@opts
A) $800\ \text{W}$
B) $400\ \text{W}$
C) $80\ \text{W}$
D) $200\ \text{W}$
E) $50\ \text{W}$
@ans D
@idea
Tarjeta «Potencia»: la potencia **media** es $P = W/t$, no $F$ por la rapidez final. El dato «parte del reposo» con fuerza constante indica MRUV: con la segunda ley y la cinemática se halla la distancia y, con ella, el trabajo.
@pista
Halla la aceleración, la distancia recorrida en $4\ \text{s}$ y el trabajo; recién entonces divide entre el tiempo.
@trad
DCL: en la horizontal solo actúa $F = 20\ \text{N}$ (piso liso). Segunda ley: $a = \dfrac{20}{4} = 5\ \text{m/s}^2$.

Distancia desde el reposo: $d = \dfrac{1}{2}at^2 = \dfrac{1}{2}(5)(4)^2 = 40\ \text{m}$.

Trabajo: $W = Fd = 20(40) = 800\ \text{J}$.

Potencia media: $P = \dfrac{W}{t} = \dfrac{800\ \text{J}}{4\ \text{s}} = 200\ \text{W}$.

**Respuesta: $200\ \text{W}$ (D).** $400\ \text{W}$ (B) es la potencia en el instante final, $F v_f = 20(20)$; $800$ (A) es el trabajo, sin dividir entre el tiempo; si olvidas el cuadrado en $\frac{1}{2}at^2$, llegas a $50\ \text{W}$ (E).
@fast
Con fuerza constante, la potencia media es $F$ por la rapidez media: $v_f = 5(4) = 20\ \text{m/s}$, $v_{\text{media}} = 10\ \text{m/s}$ y $P = 20(10) = 200\ \text{W}$.

@ejercicio
id: f1-trabajo-r02
tema: f1-trabajo
nivel: 5
@q
Un bloque de $5\ \text{kg}$ parte del reposo en $x = 0$ sobre un piso horizontal cuyo coeficiente de rozamiento cinético es $0{,}1$. Lo empuja una fuerza horizontal $F$ que varía con la posición según la gráfica. ¿Con qué rapidez pasa el bloque por $x = 10\ \text{m}$? ($g = 10\ \text{m/s}^2$)

@fig {"t":"geo","pts":{"_o":[0,0],"_x":[7,0],"_y0":[0,0],"_y":[0,3.9],"_a":[0,3],"_b":[2.4,3],"_c":[6,0],"_bx":[2.4,0]},"seg":[["_o","_x","arrow"],["_y0","_y","arrow"],["_a","_b","accent"],["_b","_c","accent"],["_b","_bx","dash"]],"txt":[{"at":[-0.3,-0.35],"t":"0"},{"at":[7.1,-0.42],"t":"x (m)"},{"at":[0.85,4.15],"t":"F (N)"},{"at":[-0.45,3],"t":"20"},{"at":[2.4,-0.42],"t":"4"},{"at":[6,-0.42],"t":"10"}],"w":280}
@opts
A) $6\ \text{m/s}$
B) $2\sqrt{14}\ \text{m/s}$
C) $4\sqrt{3}\ \text{m/s}$
D) $2\sqrt{15}\ \text{m/s}$
E) $3\sqrt{2}\ \text{m/s}$
@ans A
@idea
Tarjeta «Trabajo en la gráfica F–x» para el trabajo de $F$ (el área) y tarjeta «Trabajo neto» para sumarle el trabajo del rozamiento y pasar a la rapidez con $W_{\text{neto}} = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_0^2$. Lo delatan la gráfica y el «parte del reposo».
@pista
El rozamiento actúa durante los $10\ \text{m}$, no solo mientras $F$ es constante.
@trad
DCL: $F$ hacia adelante, rozamiento $f$ hacia atrás, peso y normal ($N = 50\ \text{N}$) que no trabajan. Rozamiento: $f = 0{,}1(50) = 5\ \text{N}$.

Trabajo de $F$ (área): rectángulo $4(20) = 80\ \text{J}$ más triángulo $\dfrac{1}{2}(6)(20) = 60\ \text{J}$, en total $140\ \text{J}$.

Trabajo del rozamiento en $10\ \text{m}$: $W_f = -5(10) = -50\ \text{J}$. Trabajo neto: $140 - 50 = 90\ \text{J}$.

Teorema del trabajo y la energía, desde el reposo: $90 = \dfrac{1}{2}(5)v^2$, así que $v^2 = 36\ \text{m}^2/\text{s}^2$ y $v = 6\ \text{m/s}$.

**Respuesta: $6\ \text{m/s}$ (A).** Sin rozamiento, $v^2 = 56$ y sale $2\sqrt{14}\ \text{m/s}$ (B); con rozamiento solo en los primeros $4\ \text{m}$, $4\sqrt{3}\ \text{m/s}$ (C); si olvidas el $\frac{1}{2}$ de la energía cinética, $3\sqrt{2}\ \text{m/s}$ (E).

@ejercicio
id: f1-trabajo-r03
tema: f1-trabajo
nivel: 6
@q
Un auto de $1000\ \text{kg}$ cuyo motor entrega una potencia útil máxima de $60\ \text{kW}$ alcanza una rapidez máxima de $30\ \text{m/s}$ en una pista horizontal. Si la fuerza de resistencia (aire y rozamiento) es la misma, ¿cuál es su rapidez máxima al subir una pendiente que se eleva $1\ \text{m}$ por cada $10\ \text{m}$ recorridos sobre ella? ($g = 10\ \text{m/s}^2$)
@opts
A) $30\ \text{m/s}$
B) $60\ \text{m/s}$
C) $5\ \text{m/s}$
D) $15\ \text{m/s}$
E) $20\ \text{m/s}$
@ans E
@idea
Tarjeta «Potencia»: a rapidez máxima el auto ya no acelera, así que la fuerza del motor equilibra a las fuerzas en contra y $P = Fv$. La pista horizontal sirve para hallar la resistencia; en la pendiente se suma la componente del peso, $mg\operatorname{sen}\theta$ con $\operatorname{sen}\theta = \frac{1}{10}$.
@pista
En la pista horizontal, $F_{\text{motor}} = R = \dfrac{P}{v_{\text{máx}}}$. En la subida, ¿qué otra fuerza se opone al movimiento?
@trad
Pista horizontal, DCL a rapidez máxima: fuerza del motor $F$ hacia adelante y resistencia $R$ hacia atrás; como no acelera, $F = R$. Con $P = Fv$: $R = \dfrac{60\,000\ \text{W}}{30\ \text{m/s}} = 2000\ \text{N}$.

Pendiente, DCL: fuerza del motor hacia adelante; resistencia $R$ y componente del peso $mg\operatorname{sen}\theta = 10\,000\left(\dfrac{1}{10}\right) = 1000\ \text{N}$ hacia atrás.

A rapidez máxima, equilibrio: $F' = 2000 + 1000 = 3000\ \text{N}$.

Potencia: $v' = \dfrac{P}{F'} = \dfrac{60\,000}{3000} = 20\ \text{m/s}$.

**Respuesta: $20\ \text{m/s}$ (E).** Si olvidas la resistencia en la subida sale $60\ \text{m/s}$ (B); si usas todo el peso en vez de su componente, $5\ \text{m/s}$ (C); $30\ \text{m/s}$ (A) ignora la pendiente.
@fast
Con la potencia fija, la rapidez máxima es inversamente proporcional a la fuerza que se debe vencer: esta pasa de $2000$ a $3000\ \text{N}$, así que $v = 30 \cdot \dfrac{2000}{3000} = 20\ \text{m/s}$.

@ejercicio
id: f1-trabajo-r04
tema: f1-trabajo
nivel: 6
@q
Una bomba de agua de eficiencia $75\,\%$ llena cada día un tanque elevado de $18\ \text{m}^3$, situado $20\ \text{m}$ por encima de la cisterna. Si el kilowatt-hora cuesta S/ 0,60, ¿cuánto se paga en un mes de $30$ días por la energía que consume la bomba? ($g = 10\ \text{m/s}^2$; $1\ \text{m}^3$ de agua tiene $1000\ \text{kg}$)
@opts
A) S/ 18,00
B) S/ 24,00
C) S/ 13,50
D) S/ 0,80
E) S/ 1440,00
@ans B
@idea
Tarjetas «Potencia» (el kilowatt-hora es energía: $1\ \text{kW}\cdot\text{h} = 3{,}6\times10^6\ \text{J}$) y «Eficiencia» (la energía consumida es la útil dividida entre $\eta$). Lo delatan el precio por kW·h y el porcentaje de eficiencia.
@pista
Calcula la energía útil de un día ($mgh$) y pásala a kW·h; después divide entre la eficiencia.
@trad
Esquema: cada día se suben $m = 18\,000\ \text{kg}$ de agua a $h = 20\ \text{m}$; la bomba consume más de lo que entrega ($\eta = 0{,}75$).

Energía útil por día: $W = mgh = 18\,000(10)(20) = 3{,}6\times10^6\ \text{J} = 1\ \text{kW}\cdot\text{h}$.

Energía consumida por día: $\dfrac{1}{0{,}75} = \dfrac{4}{3}\ \text{kW}\cdot\text{h}$. En $30$ días: $\dfrac{4}{3}(30) = 40\ \text{kW}\cdot\text{h}$.

Costo: $40(0{,}60) = 24$ soles.

**Respuesta: S/ 24,00 (B).** Sin la eficiencia pagarías S/ 18,00 (A); si multiplicas por $0{,}75$ en vez de dividir, S/ 13,50 (C); S/ 0,80 (D) es el costo de un solo día; si conviertes horas a minutos y no a segundos, S/ 1440,00 (E).
@fast
Truco de números: $mgh = 3{,}6\times10^6\ \text{J}$ es justo $1\ \text{kW}\cdot\text{h}$ al día. Al mes: $30 \div 0{,}75 = 40\ \text{kW}\cdot\text{h}$, que cuestan $40(0{,}60) = 24$ soles.
