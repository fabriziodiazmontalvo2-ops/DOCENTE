@ejercicio
id: f2-temperatura-r01
tema: f2-temperatura
nivel: 3
@q
Un aceite tiene una densidad de $0{,}936\ \text{g/cm}^3$ cuando la temperatura es $50\ {}^\circ\text{F}$. ¿Cuál será su densidad a $140\ {}^\circ\text{F}$? (Coeficiente de dilatación volumétrica del aceite: $\gamma = 8 \times 10^{-4}\ {}^\circ\text{C}^{-1}$)
@opts
A) $0{,}973\ \text{g/cm}^3$
B) $0{,}873\ \text{g/cm}^3$
C) $0{,}9\ \text{g/cm}^3$
D) $0{,}936\ \text{g/cm}^3$
E) $0{,}836\ \text{g/cm}^3$
@ans C
@idea
Dos tarjetas: **Variaciones de temperatura**, porque el cambio está en °F y $\gamma$ está en ${}^\circ\text{C}^{-1}$ ($\Delta C = \Delta F / 1{,}8$, sin restar 32); y **Dilatación superficial y volumétrica**, porque piden la densidad a otra temperatura: la masa no cambia pero el volumen crece, así que $\rho_f = \dfrac{\rho_0}{1 + \gamma\,\Delta T}$.
@pista
Primero pasa la **variación** de $90\ {}^\circ\text{F}$ a grados Celsius. Luego piensa: si el volumen crece en un factor $1 + \gamma\,\Delta T$, ¿qué le pasa a la densidad?
@trad
Esquema: una masa fija de aceite se calienta; su volumen crece y su densidad baja. La variación es $\Delta F = 140 - 50 = 90\ {}^\circ\text{F}$.

Pasa la variación a Celsius: $\Delta C = \dfrac{\Delta F}{1{,}8} = \dfrac{90}{1{,}8} = 50\ {}^\circ\text{C}$. Es una variación: no se resta 32.

Ley: la masa se conserva, $\rho_0 V_0 = \rho_f V_f$, y $V_f = V_0(1 + \gamma\,\Delta T)$. Entonces $\rho_f = \dfrac{\rho_0}{1 + \gamma\,\Delta T}$.

Reemplaza: $1 + \gamma\,\Delta T = 1 + 8 \times 10^{-4}\ {}^\circ\text{C}^{-1} \times 50\ {}^\circ\text{C} = 1{,}04$, así que $\rho_f = \dfrac{0{,}936\ \text{g/cm}^3}{1{,}04} = 0{,}9\ \text{g/cm}^3$.

**Respuesta: $0{,}9\ \text{g/cm}^3$ (C).** La A multiplica por $1{,}04$ en vez de dividir (la densidad no sube al calentar); la B usa $\Delta T = 90$ sin convertir; la D supone que la densidad no cambia; la E usa $3\gamma$, como si $\gamma$ fuera un coeficiente lineal.
@fast
$\gamma\,\Delta T = 8 \times 10^{-4} \times 50 = 0{,}04$: el volumen crece $4\,\%$, así que la densidad se divide entre $1{,}04$. Como $0{,}936 = 0{,}9 \times 1{,}04$, sale $0{,}9$ exacto.

@ejercicio
id: f2-temperatura-r02
tema: f2-temperatura
nivel: 5
@q
Entre dos paredes fijas se colocan, una a continuación de la otra, una varilla de aluminio de $1\ \text{m}$ y una de acero de $2\ \text{m}$. A $15\ {}^\circ\text{C}$ queda una holgura de $2{,}4\ \text{mm}$ entre la varilla de acero y la pared. ¿A qué temperatura se cierra la holgura? ($\alpha_{\text{Al}} = 2{,}4 \times 10^{-5}\ {}^\circ\text{C}^{-1}$; $\alpha_{\text{acero}} = 1{,}2 \times 10^{-5}\ {}^\circ\text{C}^{-1}$)

@fig {"t":"geo","pts":{"_w1":[0,1.3],"_w2":[0,-0.5],"_w3":[3.6,-0.5],"_w4":[3.6,1.3],"_a1":[0,0.2],"_a2":[1,0.2],"_a3":[1,0.6],"_a4":[0,0.6],"_b1":[1,0.2],"_b2":[3,0.2],"_b3":[3,0.6],"_b4":[1,0.6],"_g1":[3,0.4],"_g2":[3.6,0.4]},"fill":[["_a1","_a2","_a3","_a4"],["_b1","_b2","_b3","_b4"]],"seg":[["_w1","_w2","ground"],["_w3","_w4","ground"],["_a1","_a2"],["_a2","_a3"],["_a3","_a4"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_g1","_g2","dash"]],"len":[["_a4","_a3","1 m"],["_b4","_b3","2 m"]],"txt":[{"at":[0.5,0.4],"t":"Al"},{"at":[2,0.4],"t":"acero"},{"at":[3.3,-0.05],"t":"2,4 mm"}],"w":320,"cap":"La holgura está exagerada para que se vea"}
@opts
A) $50\ {}^\circ\text{C}$
B) $115\ {}^\circ\text{C}$
C) $37{,}2\ {}^\circ\text{C}$
D) $65\ {}^\circ\text{C}$
E) $59{,}4\ {}^\circ\text{C}$
@ans D
@idea
Tarjeta **Dilatación lineal** aplicada a dos varillas en fila (la idea de las juntas de **Aplicaciones: juntas, anillos, derrames y láminas bimetálicas**). El dato «paredes fijas» y «holgura» dice que la holgura se cierra cuando la **suma** de los dos alargamientos iguala $2{,}4\ \text{mm}$; cada varilla se dilata con su propio $\alpha$ y su propio largo.
@pista
Escribe $\Delta L_{\text{Al}} + \Delta L_{\text{acero}} = 2{,}4 \times 10^{-3}\ \text{m}$; las dos tienen el mismo $\Delta T$.
@trad
Esquema: aluminio $L_1 = 1\ \text{m}$, $\alpha_1 = 2{,}4 \times 10^{-5}\ {}^\circ\text{C}^{-1}$; acero $L_2 = 2\ \text{m}$, $\alpha_2 = 1{,}2 \times 10^{-5}\ {}^\circ\text{C}^{-1}$; holgura $2{,}4\ \text{mm} = 2{,}4 \times 10^{-3}\ \text{m}$. Las dos varillas se calientan lo mismo, $\Delta T$.

Ley: $L_1\,\alpha_1\,\Delta T + L_2\,\alpha_2\,\Delta T = 2{,}4 \times 10^{-3}\ \text{m}$.

Reemplaza: $(1 \times 2{,}4 \times 10^{-5} + 2 \times 1{,}2 \times 10^{-5})\,\Delta T = 4{,}8 \times 10^{-5}\,\Delta T = 2{,}4 \times 10^{-3}$, de donde $\Delta T = 50\ {}^\circ\text{C}$.

Temperatura final: $T = 15 + 50 = 65\ {}^\circ\text{C}$.

**Respuesta: $65\ {}^\circ\text{C}$ (D).** La A es solo $\Delta T$; la B cuenta una sola varilla ($\Delta T = 100$); la C multiplica la suma de los $\alpha$ por el largo total ($3{,}6 \times 10^{-5} \times 3$); la E usa el promedio de los $\alpha$ con el largo total.
@fast
Por cada grado, el metro de aluminio crece $0{,}024\ \text{mm}$ y los dos metros de acero $2 \times 0{,}012 = 0{,}024\ \text{mm}$: en total $0{,}048\ \text{mm}$ por grado. Para cerrar $2{,}4\ \text{mm}$ hacen falta $\dfrac{2{,}4}{0{,}048} = 50$ grados: $15 + 50 = 65\ {}^\circ\text{C}$.

@ejercicio
id: f2-temperatura-r03
tema: f2-temperatura
nivel: 6
@q
Un anillo de aluminio tiene un agujero de $5{,}006\ \text{cm}$ de diámetro y debe montarse sobre un eje de acero de $5{,}012\ \text{cm}$ de diámetro. Ambos están a $20\ {}^\circ\text{C}$ y se calientan **juntos** en el mismo horno. ¿A qué temperatura el anillo entra justo en el eje? ($\alpha_{\text{Al}} = 2{,}4 \times 10^{-5}\ {}^\circ\text{C}^{-1}$; $\alpha_{\text{acero}} = 1{,}2 \times 10^{-5}\ {}^\circ\text{C}^{-1}$)

@fig {"t":"geo","pts":{"_o1":[0,0],"_o2":[4.2,0],"_h1":[-1,0],"_h2":[1,0],"_s1":[3.1,0],"_s2":[5.3,0]},"circ":[{"c":"_o1","r":1.6},{"c":"_o1","r":1},{"c":"_o2","r":1.1,"fill":true}],"seg":[["_h1","_h2","dash"],["_s1","_s2","dash"]],"txt":[{"at":[0,0.35],"t":"5,006 cm"},{"at":[4.2,0.35],"t":"5,012 cm"},{"at":[0,-2.05],"t":"anillo de aluminio"},{"at":[4.2,-2.05],"t":"eje de acero"}],"w":300,"cap":"A 20 °C el agujero es un poco más chico que el eje (diferencia exagerada)"}
@opts
A) $70\ {}^\circ\text{C}$
B) $100\ {}^\circ\text{C}$
C) $53{,}3\ {}^\circ\text{C}$
D) $-80\ {}^\circ\text{C}$
E) $120\ {}^\circ\text{C}$
@ans E
@idea
Se juntan dos ideas: el agujero se dilata como si estuviera lleno de aluminio (**Dilatación superficial y volumétrica**: el agujero se agranda) y, como el eje **también** se calienta, se comparan dos dilataciones con distinto $\alpha$ (**Aplicaciones: juntas, anillos, derrames y láminas bimetálicas**). El dato «se calientan juntos» es el que obliga a dilatar los dos diámetros.
@pista
Iguala el diámetro final del agujero, $5{,}006(1 + \alpha_{\text{Al}}\,\Delta T)$, con el diámetro final del eje, $5{,}012(1 + \alpha_{\text{acero}}\,\Delta T)$.
@trad
Esquema: agujero $d_0 = 5{,}006\ \text{cm}$ con $\alpha_{\text{Al}}$; eje $D_0 = 5{,}012\ \text{cm}$ con $\alpha_{\text{acero}}$; los dos suben el mismo $\Delta T$. El agujero crece más rápido porque el aluminio tiene el doble de $\alpha$, y así alcanza al eje.

Ley (dilatación lineal de cada diámetro): $d_0(1 + \alpha_{\text{Al}}\,\Delta T) = D_0(1 + \alpha_{\text{acero}}\,\Delta T)$.

Reemplaza: $5{,}006 + 5{,}006 \times 2{,}4 \times 10^{-5}\,\Delta T = 5{,}012 + 5{,}012 \times 1{,}2 \times 10^{-5}\,\Delta T$, es decir, $5{,}006 + 12{,}0144 \times 10^{-5}\,\Delta T = 5{,}012 + 6{,}0144 \times 10^{-5}\,\Delta T$.

Despeja: $6 \times 10^{-5}\,\Delta T = 0{,}006$, así que $\Delta T = 100\ {}^\circ\text{C}$ y $T = 20 + 100 = 120\ {}^\circ\text{C}$. Comprueba: $5{,}006 \times 1{,}0024 = 5{,}0180144$ y $5{,}012 \times 1{,}0012 = 5{,}0180144$.

**Respuesta: $120\ {}^\circ\text{C}$ (E).** La A calienta solo el anillo; la B es $\Delta T$; la C suma los coeficientes en vez de restarlos; la D intercambia los $\alpha$ y da una temperatura absurda bajo cero.
@fast
Por cada grado, el agujero «gana» al eje unos $5 \times (2{,}4 - 1{,}2) \times 10^{-5} = 6 \times 10^{-5}\ \text{cm}$. Para cerrar la diferencia de $0{,}006\ \text{cm}$ hacen falta $\dfrac{0{,}006}{6 \times 10^{-5}} = 100$ grados: $20 + 100 = 120\ {}^\circ\text{C}$.

@ejercicio
id: f2-temperatura-r04
tema: f2-temperatura
nivel: 6
@q
Un reloj de péndulo con varilla de bronce ($\alpha = 2 \times 10^{-5}\ {}^\circ\text{C}^{-1}$) marca la hora exacta a $15\ {}^\circ\text{C}$. Se lleva el reloj a una sala que se mantiene a $25\ {}^\circ\text{C}$. ¿Qué le pasa al reloj al cabo de un día? (Trata el péndulo como un péndulo simple y usa $\sqrt{1 + x} \approx 1 + \dfrac{x}{2}$ para $x$ pequeño.)
@opts
A) Se atrasa $8{,}64\ \text{s}$
B) Se adelanta $8{,}64\ \text{s}$
C) Se atrasa $17{,}28\ \text{s}$
D) Se atrasa $4{,}32\ \text{s}$
E) No cambia: el periodo no depende de la temperatura
@ans A
@idea
Se combina **Dilatación lineal** (la varilla se alarga: $L = L_0(1 + \alpha\,\Delta T)$) con el periodo del péndulo simple, $T = 2\pi\sqrt{L/g}$, del tema de movimiento armónico simple. El dato «marca la hora exacta a $15\ {}^\circ\text{C}$» dice que a $25\ {}^\circ\text{C}$ el periodo ya no es el correcto.
@pista
Si $L$ crece en un factor $1 + \alpha\,\Delta T$, el periodo crece en un factor $\sqrt{1 + \alpha\,\Delta T}$. Un péndulo más lento, ¿adelanta o atrasa?
@trad
Esquema: péndulo de largo $L_0$ a $15\ {}^\circ\text{C}$; a $25\ {}^\circ\text{C}$, $\Delta T = 10\ {}^\circ\text{C}$ y el largo pasa a $L = L_0(1 + 2 \times 10^{-5} \times 10) = L_0(1 + 2 \times 10^{-4})$.

Ley: $T = 2\pi\sqrt{\dfrac{L}{g}}$, así que $\dfrac{T}{T_0} = \sqrt{\dfrac{L}{L_0}} = \sqrt{1 + 2 \times 10^{-4}} \approx 1 + 1 \times 10^{-4}$.

Cada oscilación dura una diezmilésima más de lo debido: el reloj cuenta menos oscilaciones de las que debería y **se atrasa** una diezmilésima del tiempo transcurrido.

En un día: $86\,400\ \text{s} \times 1 \times 10^{-4} = 8{,}64\ \text{s}$.

**Respuesta: se atrasa $8{,}64\ \text{s}$ (A).** La B acierta el número pero no el sentido: un periodo más largo es un reloj más lento. La C olvida la raíz cuadrada ($86\,400 \times 2 \times 10^{-4}$). La E confunde: el periodo no depende de la masa, pero sí del largo.
@fast
Periodo $\propto \sqrt{L}$: si $L$ crece $\alpha\,\Delta T = 0{,}02\,\%$, el periodo crece la mitad, $0{,}01\,\%$. Un día tiene $86\,400\ \text{s}$, y el $0{,}01\,\%$ de eso es $8{,}64\ \text{s}$ de atraso.
