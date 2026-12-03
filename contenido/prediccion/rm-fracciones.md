@ejercicio
id: rm-fracciones-p01
tema: rm-fracciones
nivel: 3
pred: 2027-I
@q
El tanque de agua de un colegio de El Tambo está lleno hasta los $\dfrac{5}{6}$ de su capacidad. Durante la mañana se consumen los $\dfrac{2}{5}$ de su contenido y luego se agregan 60 litros, con lo que el nivel queda en los $\dfrac{2}{3}$ de su capacidad. ¿Cuántos litros faltan ahora para llenar el tanque?
@opts
A) 180
B) 60
C) 240
D) 360
E) 120
@ans E
@idea
Es un problema de **fracción de fracción** en un tanque: «los $\frac25$ de su contenido» se calcula sobre lo que hay (no sobre la capacidad). Se toma la capacidad como $C$, se sigue cada cambio y se iguala con el nivel final.
@pista
Si se consumen los $\dfrac25$ del contenido, queda $\dfrac35$ de lo que había, es decir, $\dfrac35\cdot\dfrac56\,C$.
@trad
Sea $C$ la capacidad del tanque. Al inicio contiene $\dfrac56C$.

Se consumen los $\dfrac25$ del contenido, así que queda $\dfrac35$ de él:

$$\frac35\cdot\frac56\,C=\frac12\,C$$

Se agregan 60 litros y el nivel llega a $\dfrac23C$:

$$\frac12C+60=\frac23C\;\Rightarrow\;60=\frac16C\;\Rightarrow\;C=360\ \text{L}$$

Ahora el tanque tiene $\dfrac23\cdot360=240$ litros, así que faltan $360-240=120$ litros.

Comprobación: $\frac56\cdot360=300$; se consumen $\frac25\cdot300=120$ y quedan $180$; con 60 más hay $240=\frac23\cdot360$.

Las trampas: 360 es la capacidad y 240 lo que hay ahora; 180 es lo que quedó tras el consumo; 60 sale si se toma que **quedan** los $\frac25$ del contenido (y no que se consumen).

**Respuesta: 120 litros (E).**
@fast
Del contenido inicial queda $\frac35\cdot\frac56=\frac12$ de la capacidad. Los 60 litros llevan el nivel de $\frac12$ a $\frac23$, o sea son $\frac16$ de la capacidad: $C=360$. Lo que falta es $\frac13$ de 360, es decir, 120 litros.

@ejercicio
id: rm-fracciones-p02
tema: rm-fracciones
nivel: 4
pred: 2027-I
@q
Un bidón contiene aceite hasta los $\dfrac{3}{4}$ de su capacidad. Primero se extrae tanto como $\dfrac{1}{5}$ de lo que no se extrae; luego, de lo que queda, se extrae tanto como $\dfrac{1}{2}$ de lo que no se extrae, y en el bidón quedan 20 litros de aceite. Determina el valor de verdad de las siguientes proposiciones:

I. La capacidad del bidón es de 48 litros.

II. En la primera extracción se sacaron 6 litros.

III. En total se extrajo la mitad del aceite que había al inicio.
@opts
A) VVV
B) VVF
C) VFF
D) FVF
E) FFV
@ans B
@idea
«Se extrae tanto como $\frac15$ de lo que no se extrae» compara lo que sale con lo que **queda**: si queda $5$ partes, sale $1$ parte, y lo extraído es $\frac16$ del contenido. Con esa lectura se encadenan las dos extracciones.
@pista
Si lo que se extrae es la mitad de lo que no se extrae, ¿qué fracción del contenido sale y qué fracción queda?
@trad
Sea $x$ el aceite inicial.

**Primera extracción.** Lo extraído es $\frac15$ de lo que queda: extrae 1 parte y quedan 5 partes. Sale $\dfrac{x}{6}$ y quedan $\dfrac{5x}{6}$.

**Segunda extracción.** Lo extraído es $\frac12$ de lo que queda: sale 1 parte y quedan 2. Sale $\dfrac13$ de $\dfrac{5x}{6}$ y quedan $\dfrac23\cdot\dfrac{5x}{6}=\dfrac{5x}{9}$.

Quedan 20 litros:

$$\frac{5x}{9}=20\;\Rightarrow\;x=36\ \text{L}$$

Ahora se revisa cada proposición:

- **I.** Los 36 litros son los $\frac34$ de la capacidad: $C=36\cdot\frac43=48$ L. **Verdadera.**
- **II.** Primera extracción: $\frac{36}{6}=6$ L (y quedan 30 L; en efecto, $6=\frac15\cdot30$). **Verdadera.**
- **III.** Segunda extracción: $\frac{30}{3}=10$ L (quedan 20 L y $10=\frac12\cdot20$). En total se extrajo $6+10=16$ L, que no es la mitad de 36 (sería 18). **Falsa.**

**Respuesta: VVF (B).**
@fast
Cada extracción deja una fracción fija: $\frac56$ y luego $\frac23$. Entonces $\frac56\cdot\frac23\,x=\frac59\,x=20$ da $x=36$. Capacidad $36\div\frac34=48$; primera salida $6$; total extraído $36-20=16\ne18$.

@ejercicio
id: rm-fracciones-p03
tema: rm-fracciones
nivel: 4
pred: 2027-I
@q
Un reservorio de riego del valle del Mantaro se llena con el caño A en 6 horas y con el caño B en 9 horas, mientras que el desagüe C lo vacía en 4 horas. Estando vacío el reservorio, se abre el caño A; 2 horas después se abre el caño B, y 1 hora después de abrir B se abre también el desagüe C. ¿Cuántas horas después de haber abierto el caño A se llena el reservorio?
@opts
A) 14
B) 20
C) 23
D) 17
E) 26
@ans D
@idea
Es un problema de **caños y desagües**: cada llave aporta por hora una fracción del reservorio (los caños suman y el desagüe resta). Se acumula lo llenado en cada etapa y en la última se divide lo que falta entre la rapidez neta.
@pista
Por hora: A llena $\frac16$, B llena $\frac19$ y C vacía $\frac14$. ¿Cuánto se llenó en las 3 primeras horas?
@trad
Fracción del reservorio por hora: A: $+\dfrac16$; B: $+\dfrac19$; C: $-\dfrac14$.

**Primeras 2 horas (solo A):** $2\cdot\dfrac16=\dfrac13$.

**Hora siguiente (A y B):** $\dfrac16+\dfrac19=\dfrac{5}{18}$.

Después de 3 horas hay $\dfrac13+\dfrac{5}{18}=\dfrac{11}{18}$; faltan $\dfrac{7}{18}$.

**Etapa final (A, B y C abiertos):**

$$\frac16+\frac19-\frac14=\frac{6+4-9}{36}=\frac{1}{36}\ \text{por hora}$$

Tiempo para llenar lo que falta:

$$\frac{7}{18}\div\frac{1}{36}=\frac{7}{18}\cdot36=14\ \text{h}$$

Desde que se abrió A: $2+1+14=17$ horas.

Las trampas: 14 h es el tiempo contado desde que se abre C; 26 h sale si se olvida la hora en que trabajan A y B juntos; 23 h (y 20 h desde C) sale si en esa hora se cuenta solo el caño B.

**Respuesta: 17 horas (D).**
@fast
En 3 horas: $\frac26+\frac{5}{18}=\frac{22}{36}$. Con todo abierto, el nivel sube $\frac{1}{36}$ por hora y faltan $\frac{14}{36}$: 14 horas más. Total: $3+14=17$ h.

@ejercicio
id: rm-fracciones-p04
tema: rm-fracciones
nivel: 4
pred: 2027-I
@q
Rosa y Elena pintan un aula en 6 horas; Elena y Fiorela, en 8 horas; y Rosa y Fiorela, en 12 horas. Las tres empiezan a pintar juntas, pero después de 2 horas Rosa se retira. ¿Cuántas horas más necesitan Elena y Fiorela para terminar de pintar el aula?
@opts
A) 5
B) 2
C) $3\tfrac{1}{3}$
D) $5\tfrac{1}{3}$
E) 30
@ans A
@idea
Es un problema de **trabajo conjunto por parejas**: al sumar lo que hace cada pareja en una hora, cada persona aparece **dos veces**; por eso la suma se divide entre 2 para obtener lo que hacen las tres juntas.
@pista
Suma $\frac16+\frac18+\frac1{12}$. Eso equivale a lo que harían en una hora «dos Rosas, dos Elenas y dos Fiorelas».
@trad
Sean $r$, $e$ y $f$ las partes del aula que pinta cada una en una hora:

$$r+e=\frac16,\qquad e+f=\frac18,\qquad r+f=\frac1{12}$$

Sumando las tres igualdades:

$$2(r+e+f)=\frac{4+3+2}{24}=\frac{9}{24}\;\Rightarrow\;r+e+f=\frac{9}{48}=\frac{3}{16}$$

En 2 horas, las tres pintan $2\cdot\dfrac{3}{16}=\dfrac38$ del aula. Falta $\dfrac58$.

Elena y Fiorela juntas pintan $\dfrac18$ por hora:

$$\frac58\div\frac18=5\ \text{horas}$$

Las trampas: $5\tfrac13$ h es lo que tardarían las tres juntas en todo el trabajo y $3\tfrac13$ h es ese tiempo menos 2; 2 h sale si no se divide entre 2 la suma de las parejas; 30 h sale si se usa el rendimiento de Fiorela sola ($\frac{1}{48}$ por hora).

**Respuesta: 5 horas (A).**
@fast
Juntas: $\dfrac12\left(\dfrac16+\dfrac18+\dfrac1{12}\right)=\dfrac{3}{16}$ por hora. En 2 horas hacen $\dfrac38$; quedan $\dfrac58$ para una pareja que hace $\dfrac18$ por hora: $5$ horas.

@ejercicio
id: rm-fracciones-p05
tema: rm-fracciones
nivel: 4
pred: 2027-I
@q
La ganancia diaria de una juguería del mercado Modelo de Huancayo es igual al número de jugos que vende por la ganancia que obtiene en cada jugo. Si el número de jugos vendidos aumenta en $\dfrac{2}{3}$ y la ganancia por jugo disminuye en $\dfrac{3}{8}$, ¿en qué fracción varía la ganancia diaria?
@opts
A) Aumenta en $\dfrac{25}{24}$
B) Aumenta en $\dfrac{7}{24}$
C) Aumenta en $\dfrac{1}{24}$
D) Disminuye en $\dfrac{1}{24}$
E) Aumenta en $\dfrac{1}{4}$
@ans C
@idea
«Aumenta en $\frac23$» significa que el nuevo valor es $\left(1+\frac23\right)=\frac53$ del anterior, y «disminuye en $\frac38$» que es $\left(1-\frac38\right)=\frac58$ del anterior. Como la ganancia es un **producto**, los factores se multiplican; los cambios no se suman.
@pista
Nuevo número de jugos: $\frac53n$. Nueva ganancia por jugo: $\frac58g$.
@trad
Sea $n$ el número de jugos y $g$ la ganancia por jugo; la ganancia diaria es $G=n\,g$.

Valores nuevos:

$$n'=n\left(1+\frac23\right)=\frac53\,n\qquad g'=g\left(1-\frac38\right)=\frac58\,g$$

Nueva ganancia diaria:

$$G'=n'g'=\frac53\cdot\frac58\,ng=\frac{25}{24}\,G$$

La ganancia pasa de $G$ a $\frac{25}{24}G$: **aumenta** en $\frac{25}{24}G-G=\frac{1}{24}G$.

Las trampas: $\frac{25}{24}$ es el factor (lo que pasa a ser la ganancia), no el aumento; $\frac{7}{24}$ sale de restar los cambios ($\frac23-\frac38$); $\frac14$ sale de multiplicar los cambios ($\frac23\cdot\frac38$).

**Respuesta: aumenta en $\dfrac{1}{24}$ (C).**
@fast
Multiplica los factores y resta 1: $\dfrac53\cdot\dfrac58-1=\dfrac{25}{24}-1=\dfrac{1}{24}$. Como sale positivo, es un aumento.

@ejercicio
id: rm-fracciones-p06
tema: rm-fracciones
nivel: 5
pred: 2027-I
@q
Un tanque contiene agua tanto como los $\dfrac{3}{5}$ de lo que no contiene. Se agrega tanto como $\dfrac{1}{3}$ de lo que falta para llenarlo; luego se extrae tanto como los $\dfrac{3}{4}$ de lo que no se extrae y, finalmente, se agregan 40 litros, con lo cual el tanque queda lleno hasta la mitad. ¿Cuántos litros de agua contenía inicialmente el tanque?
@opts
A) 60
B) 80
C) 150
D) 240
E) 90
@ans E
@idea
Se reparte el tanque en partes: «contiene $\frac35$ de lo que no contiene» quiere decir que el agua y el espacio vacío están en la razón $3:5$. «Se extrae tanto como $\frac34$ de lo que no se extrae» quiere decir que lo que sale y lo que queda están en la razón $3:4$. Con partes enteras se sigue cada paso sin ecuaciones complicadas.
@pista
Toma el agua inicial como $9k$ y el espacio vacío como $15k$ (razón $3:5$), así la capacidad es $24k$ y todas las cuentas salen enteras.
@trad
Agua inicial: $9k$. Espacio vacío: $15k$ (porque $9k=\frac35\cdot15k$). Capacidad: $24k$.

**Se agrega** $\frac13$ de lo que falta: $\frac13\cdot15k=5k$. Ahora hay $9k+5k=14k$.

**Se extrae** tanto como $\frac34$ de lo que no se extrae: de cada $3+4=7$ partes salen 3 y quedan 4. Sale $\frac37\cdot14k=6k$ y quedan $8k$ (en efecto, $6k=\frac34\cdot8k$).

**Se agregan 40 litros** y el tanque queda a la mitad, $12k$:

$$8k+40=12k\;\Rightarrow\;k=10$$

Agua inicial: $9k=90$ litros (la capacidad es 240 L).

Comprobación: 90 L; se agregan 50 L (un tercio de 150) y hay 140 L; se extraen 60 L ($60=\frac34\cdot80$) y quedan 80 L; con 40 L más hay 120 L, la mitad de 240.

Las trampas: 240 es la capacidad; 150 es lo que **no** contenía; 80 y 60 son lo que quedó y lo que se extrajo en la tercera operación.

**Respuesta: 90 litros (E).**
@fast
Con capacidad $24k$: $9k\to14k\to8k$. Los 40 litros completan desde $8k$ hasta la mitad, $12k$: $4k=40$, $k=10$. Inicial: $9k=90$ L.
