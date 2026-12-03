@ejercicio
id: rm-edades-p01
tema: rm-edades
nivel: 3
pred: 2027-I
@q
Hace 4 años, la suma de las edades de Elena y de su sobrino Marco era 50 años. Si Elena es 24 años mayor que Marco, ¿qué edad tendrá Marco dentro de 6 años?
@opts
A) 17
B) 19
C) 21
D) 25
E) 23
@ans E
@idea
Se aplica **Edades con suma y diferencia**: la diferencia de edades no cambia con el tiempo, pero la suma sí (cada año aumenta 2, uno por persona). Primero se lleva la suma al presente y luego se usa «suma y diferencia».
@pista
Si hace 4 años la suma era 50, ¿cuánto suman hoy?
@trad
Hace 4 años cada uno tenía 4 años menos, así que hoy la suma es $50+2\cdot 4=58$ años.

Con suma 58 y diferencia 24: Marco tiene $\dfrac{58-24}{2}=17$ años y Elena $\dfrac{58+24}{2}=41$ años.

Dentro de 6 años Marco tendrá $17+6=23$ años.

Comprobación: hace 4 años tenían $37$ y $13$, que suman 50, y la diferencia es 24.

Las trampas: 17 es la edad actual; 19 sale si se toma 50 como la suma de hoy ($13+6$).

**Respuesta: 23 (E).**

@ejercicio
id: rm-edades-p02
tema: rm-edades
nivel: 4
pred: 2027-I
@q
Raúl le dice a Pía: «Cuando yo tenía la edad que tú tienes, tú tenías la tercera parte de la edad que yo tengo; y cuando tú tengas la edad que yo tengo, la suma de nuestras edades será 77 años». ¿Cuántos años tiene Raúl?
@opts
A) 33
B) 22
C) 44
D) 30
E) 36
@ans A
@idea
Se aplica **Edades cruzadas con cuadro de tiempos**: «cuando yo tenía la edad que tú tienes» y «cuando tú tengas la edad que yo tengo» son tiempos separados del presente por la diferencia de edades $d$, que es constante.
@pista
Si Raúl tiene $x$ y Pía tiene $y$, el pasado mencionado fue hace $d=x-y$ años y el futuro será dentro de $d$ años.
@trad
Sean $x$ la edad de Raúl y $y$ la de Pía, con $d=x-y$.

| | Pasado (hace $d$ años) | Presente | Futuro (dentro de $d$ años) |
|---|---|---|---|
| Raúl | $y$ | $x$ | $2x-y$ |
| Pía | $2y-x$ | $y$ | $x$ |

Pasado: Pía tenía la tercera parte de la edad actual de Raúl: $2y-x=\dfrac{x}{3}\Rightarrow 6y=4x\Rightarrow y=\dfrac{2x}{3}$.

Futuro: $(2x-y)+x=77\Rightarrow 3x-y=77\Rightarrow 3x-\dfrac{2x}{3}=77\Rightarrow \dfrac{7x}{3}=77\Rightarrow x=33$.

Raúl tiene 33 años y Pía, 22.

Comprobación: hace 11 años Raúl tenía 22 (la edad de Pía) y Pía tenía 11, la tercera parte de 33. Dentro de 11 años Pía tendrá 33 y Raúl 44: suman 77.

Las trampas: 22 es la edad de Pía; 44 es la que tendrá Raúl.

**Respuesta: 33 (A).**
@fast
De la primera frase, las edades están en la razón $x:y=3:2$; escribe $x=3k$ y $y=2k$. En el futuro las edades serán $4k$ y $3k$: $7k=77\Rightarrow k=11$ y Raúl tiene $3k=33$.

@ejercicio
id: rm-edades-p03
tema: rm-edades
nivel: 4
pred: 2027-I
@q
Don Abelardo nació en el año $\overline{19ab}$ y en el año $\overline{19ba}$ cumplió $(a+b)$ años. ¿Cuántos años cumplirá en 2027?
@opts
A) 73
B) 81
C) 82
D) 91
E) 64
@ans C
@idea
Se aplica **Año de nacimiento y edad**: la edad cumplida en un año es (año) $-$ (año de nacimiento). Al descomponer $\overline{19ba}-\overline{19ab}$ en el sistema decimal, la ecuación queda con las cifras $a$ y $b$.
@pista
$\overline{19ba}-\overline{19ab}=(10b+a)-(10a+b)=9(b-a)$.
@trad
Edad cumplida en el año $\overline{19ba}$:

$$\overline{19ba}-\overline{19ab}=(1900+10b+a)-(1900+10a+b)=9(b-a)$$

Esa edad es $a+b$: $9b-9a=a+b\Rightarrow 8b=10a\Rightarrow 4b=5a$.

Como $a$ y $b$ son cifras, $a$ debe ser múltiplo de 4: $a=4$ da $b=5$; $a=8$ daría $b=10$, que no es cifra; y $a=b=0$ daría 0 años, lo que no tiene sentido. Luego nació en **1945** y en 1954 cumplió $9=4+5$ años.

En 2027 cumplirá $2027-1945=82$ años.

Las trampas: 73 toma 1954 como año de nacimiento (invierte $a$ y $b$); 81 es su edad en 2026.

**Respuesta: 82 (C).**

@ejercicio
id: rm-edades-p04
tema: rm-edades
nivel: 4
pred: 2027-I
@q
La suma de las edades actuales de dos hermanas es 34 años y la diferencia de los cuadrados de esas edades es 136. ¿Qué edad tendrá la mayor cuando sus edades estén en la razón de 6 a 5?
@opts
A) 19
B) 24
C) 20
D) 25
E) 30
@ans B
@idea
Se aplica **Edades con productos notables**: la diferencia de cuadrados se factoriza como (diferencia)·(suma). Con la suma dada se obtiene la diferencia de edades, y luego se plantea la razón futura sumando los mismos años a ambas.
@pista
$M^2-m^2=(M-m)(M+m)$ y ya conoces $M+m$.
@trad
Sean $M$ y $m$ las edades de la mayor y la menor: $M+m=34$ y $M^2-m^2=(M-m)(M+m)=136$.

Entonces $M-m=\dfrac{136}{34}=4$, y con la suma: $M=19$ y $m=15$.

Dentro de $t$ años las edades estarán en la razón $6:5$:

$$\frac{19+t}{15+t}=\frac{6}{5}\;\Rightarrow\;95+5t=90+6t\;\Rightarrow\;t=5$$

La mayor tendrá $19+5=24$ años (y la menor, 20).

Comprobación: $24:20=6:5$, y la diferencia sigue siendo 4.

Las trampas: 19 es la edad actual de la mayor; 20 es la que tendrá la menor.

**Respuesta: 24 (B).**
@fast
La diferencia es 4 y no cambia. En la razón $6:5$ las edades son $6k$ y $5k$, con $6k-5k=4$: $k=4$ y la mayor tendrá $6k=24$.

@ejercicio
id: rm-edades-p05
tema: rm-edades
nivel: 5
pred: 2027-I
@q
Rocío le dice a Hugo: «Tú tienes el doble de la edad que yo tenía cuando tú tenías la edad que yo tenía cuando tú naciste». Si actualmente sus edades suman 54 años, ¿qué edad tendrá Rocío cuando Hugo tenga la edad que ella tiene ahora?
@opts
A) 30
B) 24
C) 42
D) 36
E) 12
@ans D
@idea
Se aplica **Edades con tiempos anidados**: la frase se lee desde el final («cuando tú naciste») hacia el inicio. Todo se expresa con la diferencia de edades $d$, que es la edad que tenía Rocío cuando nació Hugo y no cambia con el tiempo.
@pista
Cuando Hugo nació, Rocío tenía $d$ años. ¿Cuántos tenía Rocío cuando Hugo cumplió $d$ años?
@trad
Sea $d$ la diferencia de edades (Rocío es mayor). Se reconstruye la frase desde el final:

- «Cuando tú naciste»: Hugo tenía 0 años y Rocío, $d$.
- «Cuando tú tenías la edad que yo tenía cuando naciste»: Hugo tenía $d$ años y Rocío, $2d$.
- «Tú tienes el doble de la edad que yo tenía» entonces: Hugo tiene $2\cdot 2d=4d$, y Rocío, $4d+d=5d$.

Suma actual: $4d+5d=9d=54\Rightarrow d=6$. Hugo tiene 24 años y Rocío 30.

Hugo tendrá la edad de Rocío (30) dentro de 6 años; entonces Rocío tendrá $30+6=36$ años.

Comprobación: cuando nació Hugo, Rocío tenía 6; cuando Hugo tuvo 6, Rocío tenía 12; hoy Hugo tiene $24=2\cdot 12$ y la suma es $24+30=54$.

Las trampas: 30 es la edad actual de Rocío; 12 es la edad que tenía cuando Hugo tuvo 6 años.

**Respuesta: 36 (D).**
@fast
Hugo $=4d$ y Rocío $=5d$, con $9d=54$: $d=6$. Cuando Hugo tenga $5d$, Rocío tendrá $6d=36$.

@ejercicio
id: rm-edades-p06
tema: rm-edades
nivel: 4
pred: 2027-I
@q
Liz comenta: «Cuando transcurran $(m+4n)$ años a partir de hoy, tendré el cuádruple de la edad que tenía hace $(2m-n)$ años; además, dentro de 10 años tendré el doble de la edad que tenía hace $m$ años». ¿Cuántos años tiene Liz?
@opts
A) 10
B) 20
C) 40
D) 25
E) 30
@ans E
@idea
Se aplica **Edades con un solo sujeto y tiempos literales**: se plantea cada frase con la edad actual $E$. En la primera ecuación la letra $n$ se cancela y queda $E$ en función de $m$; la segunda frase permite hallar $m$.
@pista
Plantea $E+m+4n=4\big(E-(2m-n)\big)$ y simplifica: ¿qué pasa con $n$?
@trad
Sea $E$ la edad actual de Liz.

Primera frase: $E+m+4n=4(E-2m+n)\Rightarrow E+m+4n=4E-8m+4n\Rightarrow 3E=9m\Rightarrow E=3m$. La letra $n$ desaparece.

Segunda frase: $E+10=2(E-m)$. Reemplazando $E=3m$: $3m+10=2(2m)=4m\Rightarrow m=10$.

Liz tiene $E=3\cdot 10=30$ años.

Comprobación: hace 10 años tenía 20 y dentro de 10 tendrá $40=2\cdot 20$. Además, para cualquier $n$: $30+10+4n=40+4n$ y $4(30-20+n)=40+4n$.

Las trampas: 10 es el valor de $m$; 20 y 40 son sus edades hace 10 años y dentro de 10 años.

**Respuesta: 30 (E).**
