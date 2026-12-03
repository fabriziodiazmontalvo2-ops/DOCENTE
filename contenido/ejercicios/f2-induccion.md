@ejercicio
id: f2-induccion-r01
tema: f2-induccion
nivel: 3
@q
Una espira de $0{,}2\ \text{m}^2$ de área está en un campo magnético uniforme de $0{,}6\ \text{T}$, perpendicular a su plano. En $0{,}04\ \text{s}$ se le da media vuelta, es decir, gira $180^\circ$ alrededor de uno de sus diámetros. Determina la fem media inducida en la espira.
@opts
A) $0$
B) $3\ \text{V}$
C) $6\ \text{V}$
D) $3\pi\ \text{V}$
E) $0{,}24\ \text{V}$
@ans C
@idea
Tarjeta «Ley de Faraday», con el flujo de la tarjeta «Flujo magnético». La clave es «media vuelta»: al girar $180^\circ$ la normal se invierte, el flujo pasa de $+BA$ a $-BA$ y la variación es $2BA$, no cero.
@pista
Calcula $\Phi = BA\cos\theta$ con $\theta = 0^\circ$ al inicio y con $\theta = 180^\circ$ al final.
@trad
**Esquema.** Al inicio la normal de la espira apunta como $\vec{B}$ ($\theta = 0^\circ$); después de media vuelta apunta al revés ($\theta = 180^\circ$).

**Flujos.** $\Phi_i = BA\cos 0^\circ = (0{,}6\ \text{T})(0{,}2\ \text{m}^2) = 0{,}12\ \text{Wb}$ y $\Phi_f = BA\cos 180^\circ = -0{,}12\ \text{Wb}$.

**Variación.** $|\Delta\Phi| = |-0{,}12 - 0{,}12| = 0{,}24\ \text{Wb}$.

**Ley de Faraday.** $\varepsilon = \dfrac{|\Delta\Phi|}{\Delta t} = \dfrac{0{,}24\ \text{Wb}}{0{,}04\ \text{s}} = 6\ \text{V}$.

**Respuesta: $6\ \text{V}$ (C).** La A cree que el flujo no cambió porque su valor absoluto es el mismo, la B toma $|\Delta\Phi| = BA$, la D calcula la fem máxima de un generador en lugar de la media y la E olvida dividir entre el tiempo.
@fast
En media vuelta, $|\Delta\Phi| = 2BA = 2(0{,}6)(0{,}2) = 0{,}24\ \text{Wb}$; entre $0{,}04\ \text{s}$ da $6\ \text{V}$. **Respuesta: (C).**

@ejercicio
id: f2-induccion-r02
tema: f2-induccion
nivel: 5
@q
La cuña de la figura tiene una cara vertical de $30\ \text{cm} \times 50\ \text{cm}$, una base horizontal de $40\ \text{cm} \times 50\ \text{cm}$ y una cara inclinada de $50\ \text{cm} \times 50\ \text{cm}$. Está dentro de un campo magnético uniforme y horizontal de $0{,}2\ \text{T}$, perpendicular a la cara vertical. Determina el módulo del flujo magnético a través de la cara inclinada y el flujo neto a través de toda la superficie cerrada de la cuña.

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[0,3],"_b1":[-2.6,0.5],"_b2":[-0.25,0.5],"_b3":[-2.6,1.5],"_b4":[-0.25,1.5],"_b5":[-2.6,2.5],"_b6":[-0.25,2.5]},"shade":[["A","B","C"]],"seg":[["A","B"],["B","C"],["C","A"],["_b1","_b2","arrow"],["_b3","_b4","arrow"],["_b5","_b6","arrow"]],"len":[["A","B","40 cm"],["B","C","50 cm"]],"txt":[{"at":[-2.9,2.5],"t":"B"},{"at":[0.75,1.2],"t":"30 cm"}],"nolab":true,"w":300,"cap":"Vista lateral de la cuña; su ancho, perpendicular al papel, es 50 cm"}
@opts
A) $0{,}03\ \text{Wb}$ y $0$
B) $0{,}05\ \text{Wb}$ y $0$
C) $0{,}04\ \text{Wb}$ y $0$
D) $0{,}03\ \text{Wb}$ y $0{,}06\ \text{Wb}$
E) $0$ y $0$
@ans A
@idea
Tarjeta «Flujo magnético»: $\Phi = BA\cos\theta$ con el ángulo entre $\vec{B}$ y la **normal** de cada cara. El triángulo $30$-$40$-$50$ dice que la cara inclinada forma $37^\circ$ con la horizontal, así que su normal forma $53^\circ$ con el campo. Para el flujo neto, recuerda que las líneas de campo magnético son cerradas: toda línea que entra a una superficie cerrada también sale.
@pista
¿Qué ángulo forma la normal de la cara inclinada con el campo horizontal? Para el flujo neto: ¿cuántas líneas entran a la cuña y cuántas salen?
@trad
**Esquema.** En la vista lateral, la cuña es un triángulo rectángulo de catetos $30\ \text{cm}$ (vertical) y $40\ \text{cm}$ (base) e hipotenusa $50\ \text{cm}$. La cara inclinada forma $37^\circ$ con la horizontal, así que su normal forma $53^\circ$ con $\vec{B}$.

**Cara inclinada.** $A = (0{,}5\ \text{m})(0{,}5\ \text{m}) = 0{,}25\ \text{m}^2$ y $\Phi = BA\cos 53^\circ = (0{,}2\ \text{T})(0{,}25\ \text{m}^2)(0{,}6) = 0{,}03\ \text{Wb}$.

**Comprobación.** Por la cara vertical entra $\Phi = (0{,}2)(0{,}3 \cdot 0{,}5) = 0{,}03\ \text{Wb}$: el mismo valor, porque todas las líneas que entran por la cara vertical salen por la inclinada.

**Flujo neto.** La base y las dos caras triangulares son paralelas a $\vec{B}$ (flujo cero). El flujo que entra ($-0{,}03\ \text{Wb}$) y el que sale ($+0{,}03\ \text{Wb}$) se cancelan: $\Phi_{\text{neto}} = 0$.

**Respuesta: $0{,}03\ \text{Wb}$ y $0$ (A).** La B no toma en cuenta el ángulo, la C usa el ángulo con la superficie ($\cos 37^\circ$) y la D suma los flujos de entrada y de salida sin signo.
@fast
El flujo por la cara inclinada es $B$ por su «sombra» vista desde el campo, que es justo la cara vertical: $\Phi = (0{,}2)(0{,}3)(0{,}5) = 0{,}03\ \text{Wb}$. Y el flujo magnético neto por una superficie cerrada siempre es cero, porque las líneas de $\vec{B}$ son cerradas. **Respuesta: (A).**

@ejercicio
id: f2-induccion-r03
tema: f2-induccion
nivel: 6
@q
Un generador tiene una bobina de $200$ espiras de $0{,}05\ \text{m}^2$ que gira a $1\,800\ \text{rpm}$ en un campo magnético uniforme de $0{,}2\ \text{T}$. Su fem alimenta el primario de un transformador ideal de $600$ espiras, cuyo secundario tiene $50$ espiras. ¿Qué marca un voltímetro conectado al secundario? (El voltímetro mide el valor eficaz.)
@opts
A) $10\pi\ \text{V}$
B) $1\,440\pi\ \text{V}$
C) $10\sqrt{2}\,\pi\ \text{V}$
D) $5\pi\ \text{V}$
E) $5\sqrt{2}\,\pi\ \text{V}$
@ans E
@idea
Se combinan las tarjetas «Generador de corriente alterna» ($\varepsilon_{\text{máx}} = NBA\omega$, con las rpm pasadas a rad/s) y «Transformador» ($\dfrac{V_1}{V_2} = \dfrac{N_1}{N_2}$). La frase «el voltímetro mide el valor eficaz» obliga a dividir el valor máximo entre $\sqrt{2}$.
@pista
Halla la fem máxima del generador, redúcela con la razón de espiras y, al final, pásala a valor eficaz.
@trad
**Esquema.** Generador → primario ($600$ espiras) → secundario ($50$ espiras) → voltímetro. El transformador reduce el voltaje en la razón $\dfrac{50}{600} = \dfrac{1}{12}$.

**Velocidad angular.** $\omega = \dfrac{1\,800 \cdot 2\pi}{60} = 60\pi\ \text{rad/s}$.

**Fem máxima del generador.** $\varepsilon_{\text{máx}} = NBA\omega = (200)(0{,}2\ \text{T})(0{,}05\ \text{m}^2)(60\pi\ \text{rad/s}) = 120\pi\ \text{V}$.

**Secundario (valor máximo).** $V_{2,\text{máx}} = 120\pi \cdot \dfrac{50}{600} = 10\pi\ \text{V}$.

**Valor eficaz.** $V_{2,\text{ef}} = \dfrac{10\pi}{\sqrt{2}} = 5\sqrt{2}\,\pi\ \text{V} \approx 22{,}2\ \text{V}$.

**Respuesta: $5\sqrt{2}\,\pi\ \text{V}$ (E).** La A se queda en el valor máximo, la B invierte la razón del transformador, la C multiplica por $\sqrt{2}$ en lugar de dividir y la D divide entre $2$.
@fast
Es una cadena de factores: $NBA = (200)(0{,}2)(0{,}05) = 2\ \text{Wb}$, $\omega = 60\pi\ \text{rad/s}$, el transformador divide entre $12$ y el valor eficaz divide entre $\sqrt{2}$: $\dfrac{2 \cdot 60\pi}{12\sqrt{2}} = \dfrac{10\pi}{\sqrt{2}} = 5\sqrt{2}\,\pi\ \text{V}$. **Respuesta: (E).**

@ejercicio
id: f2-induccion-r04
tema: f2-induccion
nivel: 6
@q
Dos rieles conductores verticales, separados $20\ \text{cm}$, están unidos en la parte superior por una resistencia de $0{,}5\ \Omega$. Una barra conductora horizontal de $20\ \text{g}$ cae deslizándose sin fricción y sin perder contacto con los rieles, dentro de un campo magnético uniforme y horizontal de $0{,}5\ \text{T}$, perpendicular al plano de los rieles. Determina la rapidez máxima (rapidez límite) que alcanza la barra. ($g = 10\ \text{m/s}^2$; desprecia la resistencia de la barra y de los rieles.)

@fig {"t":"geo","pts":{"_a1":[0,0],"_a2":[0,4.4],"_b1":[2,0],"_b2":[2,4.4],"_c1":[-0.3,2],"_c2":[2.3,2],"_g1":[1,2],"_g2":[1,0.9],"_f2":[1,3.1],"_d0":[1,-0.4],"_d1":[0,-0.4],"_d2":[2,-0.4]},"el":[["_a2","_b2","R","0,5 Ω"]],"seg":[["_a1","_a2"],["_b1","_b2"],["_c1","_c2","bold"],["_g1","_g2","force","mg"],["_g1","_f2","force","F"],["_d0","_d1","arrow"],["_d0","_d2","arrow"]],"txt":[{"at":[-0.7,0.5],"t":"×"},{"at":[-0.7,1.25],"t":"×"},{"at":[-0.7,2.75],"t":"×"},{"at":[-0.7,3.5],"t":"×"},{"at":[0.4,1.25],"t":"×"},{"at":[0.4,2.75],"t":"×"},{"at":[0.4,3.5],"t":"×"},{"at":[1.6,0.5],"t":"×"},{"at":[1.6,1.25],"t":"×"},{"at":[1.6,2.75],"t":"×"},{"at":[2.7,0.5],"t":"×"},{"at":[2.7,1.25],"t":"×"},{"at":[2.7,2.75],"t":"×"},{"at":[2.7,3.5],"t":"×"},{"at":[1,-0.85],"t":"20 cm"},{"at":[3.2,4.6],"t":"B (entra)"}],"w":220}
@opts
A) $5\ \text{m/s}$
B) $10\ \text{m/s}$
C) $2\ \text{m/s}$
D) $40\ \text{m/s}$
E) $1\ \text{m/s}$
@ans B
@idea
Tarjeta «Fem inducida en una barra que se desliza» combinada con la segunda ley de Newton de Física I: mientras la barra cae, la fuerza magnética $BIL$ crece con la rapidez y la frena (Lenz). La frase «rapidez máxima (límite)» señala el instante en que esa fuerza iguala al peso y la aceleración se anula.
@pista
Escribe la fuerza magnética en función de $v$: $F = BIL$ con $I = \dfrac{BLv}{R}$. ¿Cuándo deja de acelerar la barra?
@trad
**DCL de la barra.** Peso $mg$ hacia abajo y fuerza magnética $F$ hacia arriba (se opone a la caída). Al principio $F = 0$ y la barra acelera; a medida que $v$ crece, $F$ también crece.

**Fuerza magnética.** $\varepsilon = BLv$, $I = \dfrac{BLv}{R}$ y $F = BIL = \dfrac{B^2L^2v}{R}$.

**Rapidez límite.** Cuando $F = mg$, la aceleración es cero: $\dfrac{B^2L^2v}{R} = mg \Rightarrow v = \dfrac{mgR}{B^2L^2}$.

**Reemplazo.** $v = \dfrac{(0{,}02\ \text{kg})(10\ \text{m/s}^2)(0{,}5\ \Omega)}{(0{,}5\ \text{T})^2(0{,}2\ \text{m})^2} = \dfrac{0{,}1}{0{,}01} = 10\ \text{m/s}$.

**Respuesta: $10\ \text{m/s}$ (B).** La A no eleva $B$ al cuadrado, la C no eleva $L$ al cuadrado, la D pone $R$ en el denominador y la E olvida los dos cuadrados.
@fast
Por energía: a rapidez constante, la potencia del peso, $mgv$, se disipa entera en la resistencia, $\dfrac{(BLv)^2}{R}$. Igualando, $v = \dfrac{mgR}{(BL)^2} = \dfrac{0{,}1}{(0{,}1)^2} = 10\ \text{m/s}$. **Respuesta: (B).**
