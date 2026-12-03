@ejercicio
id: rm-orden-p01
tema: rm-orden
nivel: 4
pred: 2027-I
@q
En una reunión de alcaldes provinciales de Junín, los representantes de Huancayo, Tarma, Jauja, Satipo, Concepción, Chupaca, Junín y Chanchamayo se sientan alrededor de una mesa circular con ocho asientos distribuidos simétricamente, todos mirando al centro. Se sabe que:

- El de Huancayo está frente al de Concepción y entre los de Tarma y Chanchamayo.
- El de Chupaca está inmediatamente a la derecha del de Concepción y frente al de Tarma.
- El de Satipo está frente al de Chanchamayo, y este último tiene a su siniestra al de Junín.

¿Quién está sentado entre los representantes de Jauja y Concepción?
@opts
A) El de Tarma
B) El de Chupaca
C) El de Satipo
D) El de Junín
E) El de Chanchamayo
@ans C
@idea
Se aplica **Ordenamiento circular: la mesa redonda**. Con 8 asientos simétricos, «frente a» es $\pm 4$, «inmediatamente a la derecha» es $+1$ y «a la siniestra» (a la izquierda) es $-1$. Conviene fijar a uno y encadenar primero los datos exactos («frente a», «inmediatamente a la derecha»).
@pista
Fija a Huancayo en el asiento 0: Concepción queda enfrente. El dato de Chupaca solo depende de Concepción, y a partir de Chupaca ubicas a Tarma.
@trad
Numera los asientos del 0 al 7 en sentido antihorario. Para quien mira al centro, el asiento de su derecha es el siguiente ($+1$) y el de su izquierda, el anterior ($-1$); el de enfrente está a 4 asientos.

Huancayo en el asiento 0, luego Concepción (enfrente) en el 4. Chupaca está inmediatamente a la derecha de Concepción: asiento $4+1=5$.

Tarma está frente a Chupaca: asiento $5+4=9\equiv 1$. Huancayo (0) está entre Tarma (1) y Chanchamayo, así que Chanchamayo ocupa el otro vecino de Huancayo: el asiento 7.

Satipo está frente a Chanchamayo: asiento $7-4=3$. Junín está a la siniestra (izquierda) de Chanchamayo: asiento $7-1=6$. El único asiento libre, el 2, es de Jauja.

| Asiento | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Provincia | Huancayo | Tarma | Jauja | Satipo | Concepción | Chupaca | Junín | Chanchamayo |

@fig {"t":"geo","pts":{"_o":[0,0],"_l":[-4.6,0],"_r":[4.6,0],"_u":[0,3.9],"_d":[0,-3.9],"P0":[0,-3],"P1":[2.12,-2.12],"P2":[3,0],"P3":[2.12,2.12],"P4":[0,3],"P5":[-2.12,2.12],"P6":[-3,0],"P7":[-2.12,-2.12]},"lab":{"P0":"Huancayo","P1":"Tarma","P2":"Jauja","P3":"Satipo","P4":"Concepción","P5":"Chupaca","P6":"Junín","P7":"Chanchamayo"},"dots":["P0","P1","P2","P3","P4","P5","P6","P7"],"circ":[{"c":"_o","r":3,"dash":true}],"w":300,"cap":"Vista desde arriba: cada uno mira al centro."}

Jauja (asiento 2) y Concepción (asiento 4) tienen entre ellos al asiento 3: Satipo. Si se tomara la convención contraria para la derecha, toda la mesa saldría reflejada, pero «entre» y «frente a» no cambian: la respuesta es la misma.

Las trampas: Tarma está entre Huancayo y Jauja; Chupaca es el otro vecino de Concepción, pero a su otro lado está Junín, no Jauja.

**Respuesta: El de Satipo (C).**
@fast
Quien está entre Jauja y Concepción es un vecino de Concepción: Chupaca (asiento 5) o el del asiento 3. Al otro lado de Chupaca está Junín (6), no Jauja; por eso es el del asiento 3, que está frente a Chanchamayo (7): Satipo.

@ejercicio
id: rm-orden-p02
tema: rm-orden
nivel: 3
pred: 2027-I
@q
En un edificio de siete pisos de El Tambo vive una persona en cada piso: Ruth, Saúl, Teresa, Óscar, Mirtha, Nelson y Lucio. Se sabe que:

- Ruth tiene que subir tres pisos para visitar a Saúl y bajar dos pisos para visitar a Nelson.
- Teresa vive en un piso más alto que el de Saúl.
- Óscar vive inmediatamente encima de Mirtha.

¿Quién vive en el quinto piso?
@opts
A) Óscar
B) Mirtha
C) Saúl
D) Lucio
E) Ruth
@ans A
@idea
Se aplica **Ordenamiento vertical**: «subir tres pisos» y «bajar dos pisos» son diferencias exactas de pisos ($+3$ y $-2$), y «más alto que» acota los pisos posibles. Se ubica primero al personaje que aparece en más datos (Ruth).
@pista
Si Ruth vive en el piso $r$, Saúl vive en el $r+3$ y Nelson en el $r-2$. ¿Qué valores de $r$ caben en un edificio de 7 pisos si además Teresa vive más arriba que Saúl?
@trad
Sea $r$ el piso de Ruth. Entonces Saúl vive en el piso $r+3$ y Nelson en el $r-2$. Para que existan esos pisos: $r-2\ge 1$ y $r+3\le 7$, o sea $3\le r\le 4$.

Teresa vive más arriba que Saúl, así que Saúl no puede estar en el piso 7: $r+3\le 6$, es decir, $r\le 3$. Luego $r=3$: Ruth en el 3.º, Saúl en el 6.º, Nelson en el 1.º y Teresa en el 7.º (el único piso más alto que el 6.º).

Quedan los pisos 2, 4 y 5 para Óscar, Mirtha y Lucio. Óscar vive inmediatamente encima de Mirtha: necesitan dos pisos consecutivos, y el único par libre es 4 y 5. Así, Mirtha vive en el 4.º, Óscar en el 5.º y Lucio en el 2.º.

| Piso | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Persona | Nelson | Lucio | Ruth | Mirtha | Óscar | Saúl | Teresa |

Comprobación: de Ruth (3.º) a Saúl (6.º) se suben 3 pisos y a Nelson (1.º) se bajan 2; Teresa (7.º) está más arriba que Saúl; Óscar (5.º) está justo encima de Mirtha (4.º).

La trampa: Mirtha vive en el cuarto piso, no en el quinto.

**Respuesta: Óscar (A).**
@fast
El dato de Teresa impide que Saúl esté en el 7.º; con $r\le 3$ y $r\ge 3$, Ruth está en el 3.º. Los pisos libres 2, 4 y 5 solo tienen un par consecutivo (4–5), y el de arriba es de Óscar.

@ejercicio
id: rm-orden-p03
tema: rm-orden
nivel: 5
pred: 2027-I
@q
En la feria dominical de Huancayo, cuatro vendedoras (Rosa, Sonia, Tula y Vania) venden cada una un producto distinto (papa, queso, trucha y flores), proceden de distritos distintos (Sapallanga, Pucará, Huayucachi y Viques) y tienen toldos de colores distintos (rojo, azul, verde y amarillo). Se sabe que:

- La que vende trucha es de Sapallanga.
- La del toldo rojo vende papa.
- La de Viques tiene el toldo amarillo.
- La de Pucará tiene el toldo verde.
- Rosa vende queso y Sonia es de Huayucachi.
- Vania no vende trucha y su toldo no es verde.

¿Quién vende trucha y de qué color es su toldo?
@opts
A) Vania – amarillo
B) Tula – verde
C) Rosa – verde
D) Sonia – rojo
E) Tula – azul
@ans E
@idea
Se aplica **Cuadro de decisiones**: cada vendedora tiene tres atributos (producto, distrito y toldo). Los datos «la que… es la de…» unen dos atributos de una misma persona; los datos directos (Rosa, Sonia) y las negaciones (Vania) permiten descartar casillas hasta que solo queda una posibilidad.
@pista
Empieza por la trucha: ¿quién puede venderla si Rosa vende queso, Vania no la vende y la vendedora de trucha es de Sapallanga?
@trad
**Trucha.** Rosa vende queso y Vania no vende trucha, así que la vende Sonia o Tula. Pero la de trucha es de Sapallanga y Sonia es de Huayucachi. Entonces **Tula vende trucha y es de Sapallanga**.

**Distritos.** Quedan Pucará y Viques para Rosa y Vania. La de Pucará tiene toldo verde y el toldo de Vania no es verde: Vania no es de Pucará. Luego Vania es de Viques (toldo amarillo) y Rosa es de Pucará (toldo verde).

**Toldos.** Quedan rojo y azul para Sonia y Tula. La del toldo rojo vende papa, y Tula vende trucha: Tula no tiene el rojo. Así, Tula tiene el toldo azul y Sonia el rojo, por lo que Sonia vende papa. A Vania le quedan las flores.

| Vendedora | Producto | Distrito | Toldo |
|---|---|---|---|
| Rosa | queso | Pucará | verde |
| Sonia | papa | Huayucachi | rojo |
| Tula | trucha | Sapallanga | azul |
| Vania | flores | Viques | amarillo |

Comprobación: se cumplen los ocho datos, y cada uno fue necesario para cerrar el cuadro.

Las trampas: «Tula – verde» toma el toldo de Pucará; «Vania – amarillo» olvida que Vania no vende trucha.

**Respuesta: Tula – azul (E).**
@fast
Trucha → Sapallanga: no es Sonia (Huayucachi), ni Rosa (queso), ni Vania; es Tula. Su toldo no es verde ni amarillo (son de Pucará y Viques, y ella es de Sapallanga), ni rojo (el rojo vende papa): es azul. No hace falta llenar todo el cuadro.

@ejercicio
id: rm-orden-p04
tema: rm-orden
nivel: 4
pred: 2027-I
@q
Seis amigas (Ana, Blanca, Celia, Dora, Eva y Fany) se sientan alrededor de una mesa circular con seis asientos distribuidos simétricamente, mirando al centro. Se sabe que:

- Ana está frente a Dora y tiene a Celia inmediatamente a su derecha.
- Eva está frente a la amiga que se sienta inmediatamente a la derecha de Celia.
- Blanca no se sienta junto a Celia.

Indica el valor de verdad de las siguientes proposiciones:

I. Fany está sentada entre Celia y Dora.

II. Blanca está inmediatamente a la derecha de Eva.

III. Frente a Celia se sienta Blanca.
@opts
A) VVV
B) VFV
C) FFV
D) VVF
E) FVF
@ans B
@idea
Se aplica **Ordenamiento circular: la mesa redonda** con 6 asientos: «frente a» es $\pm 3$, «inmediatamente a la derecha» es $+1$. El dato de Eva es un dato encadenado: primero se ubica a la amiga que está a la derecha de Celia y luego a quien está frente a ella.
@pista
Fija a Ana en el asiento 0. ¿Qué asiento ocupa la amiga que está a la derecha de Celia, y cuál está frente a ese?
@trad
Numera los asientos del 0 al 5 en sentido antihorario (para quien mira al centro, su derecha es $+1$). Ana en el 0 y Dora, enfrente, en el 3. Celia está inmediatamente a la derecha de Ana: asiento 1.

La amiga inmediatamente a la derecha de Celia ocupa el asiento 2, y frente a ella está el asiento $2+3=5$: ahí se sienta Eva.

Quedan los asientos 2 y 4 para Blanca y Fany. Blanca no está junto a Celia (asiento 1), así que no ocupa el 2: Blanca en el 4 y Fany en el 2.

| Asiento | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Amiga | Ana | Celia | Fany | Dora | Blanca | Eva |

@fig {"t":"geo","pts":{"_o":[0,0],"_l":[-4.2,0],"_r":[4.2,0],"_u":[0,3.9],"_d":[0,-3.9],"P0":[0,-3],"P1":[2.6,-1.5],"P2":[2.6,1.5],"P3":[0,3],"P4":[-2.6,1.5],"P5":[-2.6,-1.5]},"lab":{"P0":"Ana","P1":"Celia","P2":"Fany","P3":"Dora","P4":"Blanca","P5":"Eva"},"dots":["P0","P1","P2","P3","P4","P5"],"circ":[{"c":"_o","r":3,"dash":true}],"w":280,"cap":"Vista desde arriba: cada una mira al centro."}

I. Fany (2) tiene a sus lados a Celia (1) y a Dora (3): **verdadera**.

II. A la derecha de Eva (5) está el asiento $5+1=6\equiv 0$, que es de Ana; Blanca está a su izquierda: **falsa**.

III. Frente a Celia (1) está el asiento $1+3=4$: Blanca. **Verdadera**.

Con la convención contraria la mesa sale reflejada, pero también se reflejan los datos y la proposición II: los valores de verdad no cambian.

**Respuesta: VFV (B).**

@ejercicio
id: rm-orden-p05
tema: rm-orden
nivel: 4
pred: 2027-I
@q
En un barrio de Chilca, las calles forman cuadras cuadradas e iguales, y cada uno de cinco amigos vive en una esquina. La casa de Rosa está 2 cuadras al norte de la de Pedro; la de Iván, 3 cuadras al este de la de Pedro, y la de Luz, 2 cuadras al norte de la de Iván. Para ir de la casa de Luz a la de Mario se camina 1 cuadra hacia el sur y luego 2 cuadras hacia el oeste. ¿Cuáles de las siguientes proposiciones son verdaderas?

I. La casa de Mario está al noreste de la de Pedro.

II. La casa de Rosa está al noroeste de la de Mario.

III. La casa de Iván está al noroeste de la de Mario.
@opts
A) Solo I
B) Solo II
C) I y III
D) I y II
E) II y III
@ans D
@idea
Se aplica **Ordenamiento por puntos cardinales**: se ubica cada casa en una cuadrícula (este hacia la derecha, norte hacia arriba). «Noreste» exige avanzar lo mismo hacia el norte que hacia el este; «noroeste», lo mismo hacia el norte que hacia el oeste.
@pista
Pon a Pedro en el origen $(0;\,0)$, con cada cuadra como una unidad, y escribe las coordenadas de los demás.
@trad
Con Pedro en $(0;\,0)$, el este como eje $x$ y el norte como eje $y$ (1 cuadra = 1 unidad):

- Rosa: 2 al norte de Pedro, $(0;\,2)$.
- Iván: 3 al este de Pedro, $(3;\,0)$.
- Luz: 2 al norte de Iván, $(3;\,2)$.
- Mario: desde Luz, 1 al sur y 2 al oeste, $(3-2;\ 2-1)=(1;\,1)$.

@fig {"t":"geo","pts":{"P":[0,0],"R":[0,2],"I":[3,0],"L":[3,2],"M":[1,1],"_a":[3,1],"_n1":[4.3,0.4],"_n2":[4.3,1.6]},"lab":{"P":"Pedro","R":"Rosa","I":"Iván","L":"Luz","M":"Mario"},"labpos":{"P":"SO","R":"NO","I":"SE","L":"NE","M":"O"},"dots":["P","R","I","L","M"],"seg":[["P","R"],["P","I"],["I","L"],["L","_a","dash"],["_a","M","dash"],["_n1","_n2","arrow"]],"len":[["P","R","2"],["P","I","3"],["I","L","2"],["L","_a","1"],["_a","M","2"]],"txt":[{"at":[4.3,1.95],"t":"N"}],"w":300}

I. De Pedro a Mario: $(1;\,1)$, una cuadra al este y una al norte, en partes iguales: Mario está al noreste de Pedro. **Verdadera**.

II. De Mario a Rosa: $(0-1;\ 2-1)=(-1;\,1)$, una al oeste y una al norte: Rosa está al noroeste de Mario. **Verdadera**.

III. De Mario a Iván: $(3-1;\ 0-1)=(2;\,-1)$: Iván está hacia el este y hacia el **sur** de Mario, nunca al noroeste. **Falsa**.

**Respuesta: I y II (D).**

@ejercicio
id: rm-orden-p06
tema: rm-orden
nivel: 4
pred: 2027-I
@q
Cinco primos (Abel, Bruno, Ciro, Dante y Efraín) tienen 6, 12, 18, 24 y 30 años, no necesariamente en ese orden. Se sabe que:

- La edad de Ciro es igual a la suma de las edades de Abel y del menor de los primos.
- Bruno tiene el doble de la edad de Dante.
- Efraín es mayor que Ciro.

¿Cuántos años tiene Bruno?
@opts
A) 6
B) 18
C) 24
D) 12
E) 30
@ans D
@idea
Se aplica **Ordenamiento por comparación de edades** con datos numéricos: las edades posibles son conocidas, así que cada dato («el doble», «la suma», «mayor que») deja pocas parejas posibles. Conviene empezar por el dato con menos casos.
@pista
El menor tiene 6 años, así que Ciro tiene 6 años más que Abel. ¿Qué parejas (Dante, Bruno) cumplen «el doble»?
@trad
El menor de los primos tiene 6 años, así que el primer dato dice: Ciro $=$ Abel $+6$.

«Bruno tiene el doble que Dante» solo admite dos parejas entre 6, 12, 18, 24 y 30: (Dante, Bruno) $=(6;\,12)$ o $(12;\,24)$.

**Caso (12; 24).** Para Abel, Ciro y Efraín quedan 6, 18 y 30. Ciro $=$ Abel $+6$ pediría (6; 12) o (18; 24), pero 12 y 24 ya están tomados. No sirve.

**Caso (6; 12).** Quedan 18, 24 y 30 para Abel, Ciro y Efraín. Ciro $=$ Abel $+6$ da (18; 24) o (24; 30). Como Efraín es mayor que Ciro, Ciro no puede tener 30: Abel 18, Ciro 24 y Efraín 30.

| Primo | Abel | Bruno | Ciro | Dante | Efraín |
|---|---|---|---|---|---|
| Edad | 18 | 12 | 24 | 6 | 30 |

Comprobación: $18+6=24$ (Ciro), $12=2\cdot 6$ y $30>24$.

La trampa: 24 sale si no se descarta el caso (12; 24), que no deja edades para Abel y Ciro.

**Respuesta: 12 (D).**
