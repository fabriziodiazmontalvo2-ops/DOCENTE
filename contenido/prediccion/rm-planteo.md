@ejercicio
id: rm-planteo-p01
tema: rm-planteo
nivel: 3
pred: 2027-I
@q
Rosa tiene S/ 260 y Luis, S/ 120. Después de que cada uno gastó la misma cantidad de dinero, a Rosa le queda el triple de lo que le queda a Luis. ¿Cuánto dinero gastaron entre los dos?
@opts
A) S/ 50
B) S/ 100
C) S/ 280
D) S/ 140
E) S/ 70
@ans B
@idea
Se aplica **Planteo de ecuaciones**: «gastaron la misma cantidad» se representa con una sola incógnita para ambos, y «le queda el triple» se traduce en una igualdad entre lo que les queda.
@pista
Si cada uno gastó $g$ soles, a Rosa le quedan $260-g$ y a Luis, $120-g$.
@trad
Sea $g$ lo que gastó cada uno. Les quedan $260-g$ (Rosa) y $120-g$ (Luis):

$$260-g=3(120-g)\;\Rightarrow\;260-g=360-3g\;\Rightarrow\;2g=100\;\Rightarrow\;g=50$$

Cada uno gastó S/ 50, así que entre los dos gastaron S/ 100.

Comprobación: a Rosa le quedan S/ 210 y a Luis S/ 70, y $210=3\cdot 70$.

Las trampas: S/ 50 es lo que gastó cada uno; S/ 280 es lo que les queda juntos; S/ 70 es lo que le queda a Luis.

**Respuesta: S/ 100 (B).**
@fast
Si ambos gastan lo mismo, la diferencia $260-120=140$ no cambia. Si a Luis le queda $q$, a Rosa le queda $3q$: $3q-q=140\Rightarrow q=70$. Cada uno gastó $120-70=50$; los dos, S/ 100.

@ejercicio
id: rm-planteo-p02
tema: rm-planteo
nivel: 4
pred: 2027-I
@q
Doña Carmen compró en Huancayo un rollo de tela por S/ 360. Si cada metro hubiera costado S/ 3 menos, con el mismo dinero habría comprado 6 metros más. ¿Cuánto pagó por cada metro?
@opts
A) S/ 12
B) S/ 18
C) S/ 20
D) S/ 15
E) S/ 24
@ans D
@idea
Se aplica **Planteo con precio unitario**: el gasto total es (número de metros)·(precio por metro). El dinero no cambia, pero el precio y la cantidad sí; de las dos igualdades sale una ecuación cuadrática.
@pista
Si cada metro cuesta $p$ soles, se compran $\dfrac{360}{p}$ metros. Con el precio rebajado se comprarían $\dfrac{360}{p-3}$.
@trad
Sea $p$ el precio de un metro. Metros comprados: $\dfrac{360}{p}$; con la rebaja: $\dfrac{360}{p-3}$, que son 6 más:

$$\frac{360}{p-3}-\frac{360}{p}=6\;\Rightarrow\;\frac{360\cdot 3}{p(p-3)}=6\;\Rightarrow\;p(p-3)=180$$

$$p^2-3p-180=0\;\Rightarrow\;(p-15)(p+12)=0\;\Rightarrow\;p=15$$

(el valor $-12$ no es un precio).

Comprobación: a S/ 15 compró $360\div 15=24$ m; a S/ 12 habría comprado $360\div 12=30$ m, que son 6 más.

Las trampas: S/ 12 es el precio rebajado; S/ 24 es el número de metros.

**Respuesta: S/ 15 (D).**
@fast
Busca dos divisores de 360 que se diferencien en 3 y cuyos cocientes se diferencien en 6: $360\div 15=24$ y $360\div 12=30$. El precio es S/ 15.

@ejercicio
id: rm-planteo-p03
tema: rm-planteo
nivel: 4
pred: 2027-I
@q
Un padre de familia de Huancayo quiere premiar a sus hijos y piensa: «Si les doy S/ 35 a cada uno, me faltarían S/ 18; pero si les doy S/ 28 a cada uno, me sobrarían S/ 24». Si finalmente reparte todo su dinero en partes iguales entre sus hijos, ¿cuánto recibe cada uno?
@opts
A) S/ 32
B) S/ 28
C) S/ 192
D) S/ 35
E) S/ 42
@ans A
@idea
Se aplica **Planteo con faltas y sobras**: el dinero es el mismo en ambos repartos, así que se igualan las dos expresiones. La diferencia entre los repartos por persona cubre a la vez lo que falta y lo que sobra.
@pista
Con $n$ hijos, el dinero es $35n-18$ y también $28n+24$.
@trad
Sea $n$ el número de hijos. El dinero del padre se escribe de dos formas:

$$35n-18=28n+24\;\Rightarrow\;7n=42\;\Rightarrow\;n=6$$

Dinero: $35\cdot 6-18=192$ soles (o $28\cdot 6+24=192$).

Repartido en partes iguales: $192\div 6=32$ soles por hijo.

Comprobación: 32 está entre 28 (sobra) y 35 (falta), como debe ser.

Las trampas: S/ 192 es todo el dinero; S/ 28 y S/ 35 son los repartos que el padre descartó (con uno sobra y con el otro falta); S/ 42 es la suma de la falta y la sobra, no un reparto.

**Respuesta: S/ 32 (A).**
@fast
Hijos $=\dfrac{\text{falta}+\text{sobra}}{\text{diferencia por hijo}}=\dfrac{18+24}{35-28}=6$. A cada uno le toca $35-\dfrac{18}{6}=32$ soles.

@ejercicio
id: rm-planteo-p04
tema: rm-planteo
nivel: 4
pred: 2027-I
@q
En un puesto del mercado de La Merced, en Chanchamayo, hay tres cajas de naranjas y cada una lleva un cartel:

- Caja A: «Aquí hay 12 naranjas menos que el doble de las que hay en la caja B».
- Caja B: «Entre las tres cajas hay 248 naranjas».
- Caja C: «Aquí hay 28 naranjas menos que en la caja A».

Si todos los carteles dicen la verdad, ¿cuántas naranjas hay en la caja C?
@opts
A) 60
B) 108
C) 88
D) 72
E) 80
@ans E
@idea
Se aplica **Planteo de ecuaciones con una incógnita**: los carteles de A y C dependen de otra caja, así que todo se expresa en función de la caja B y el cartel de B da la ecuación.
@pista
Llama $x$ a las naranjas de la caja B. Escribe A en función de $x$ y luego C en función de A.
@trad
Sea $x$ el número de naranjas de la caja B.

Caja A: $2x-12$. Caja C: $(2x-12)-28=2x-40$.

Cartel de B: $x+(2x-12)+(2x-40)=248\Rightarrow 5x-52=248\Rightarrow x=60$.

Entonces A tiene $2\cdot 60-12=108$ y C tiene $108-28=80$.

Comprobación: $60+108+80=248$.

Las trampas: 60 es la caja B y 108 la caja A; 88 sale de sumar 28 a la caja B en lugar de restarlo a la caja A.

**Respuesta: 80 (E).**

@ejercicio
id: rm-planteo-p05
tema: rm-planteo
nivel: 4
pred: 2027-I
@q
En la feria dominical de Huancayo, Rosa gastó exactamente S/ 150 en 23 artículos: unos de S/ 2, otros de S/ 5 y otros de S/ 10 cada uno, y compró por lo menos un artículo de cada precio. ¿Cuántos artículos de S/ 5 compró?
@opts
A) 5
B) 10
C) 8
D) 16
E) 7
@ans C
@idea
Se aplica **Planteo con soluciones enteras**: hay dos ecuaciones (cantidad y dinero) y tres incógnitas, pero todas deben ser enteras y positivas. Se elimina una incógnita y se prueban los pocos valores que dejan las condiciones de divisibilidad.
@pista
Resta al dinero el doble de la cantidad de artículos para eliminar los de S/ 2.
@trad
Sean $x$, $y$, $z$ los artículos de S/ 2, S/ 5 y S/ 10:

$$x+y+z=23\qquad 2x+5y+10z=150$$

Restando el doble de la primera a la segunda: $3y+8z=104$, de donde $y=\dfrac{104-8z}{3}$.

Para que $y$ sea entero, $104-8z$ debe ser múltiplo de 3, lo que ocurre con $z=1,\ 4,\ 7,\ 10,\ 13$:

| $z$ | 1 | 4 | 7 | 10 | 13 |
|---|---|---|---|---|---|
| $y$ | 32 | 24 | 16 | 8 | 0 |
| $x=23-y-z$ | $-10$ | $-5$ | $0$ | $5$ | $10$ |

Con al menos un artículo de cada precio, solo sirve $x=5$, $y=8$, $z=10$.

Comprobación: $5+8+10=23$ artículos y $2(5)+5(8)+10(10)=10+40+100=150$ soles.

La trampa: 16 sale de la fila $z=7$, que no tiene artículos de S/ 2 (incumple «por lo menos uno de cada precio»).

**Respuesta: 8 (C).**

@ejercicio
id: rm-planteo-p06
tema: rm-planteo
nivel: 5
pred: 2027-I
@q
En un mercado de Huancayo, el costo de 3 kg de queso junto con 5 kg de papa nativa es menor que S/ 88, y el costo de 2 kg de queso excede al de 5 kg de papa nativa en más de S/ 14. Los precios por kilogramo de ambos productos son números enteros de soles. Si el precio del kilogramo de papa nativa es el máximo posible, ¿cuánto cuesta el kilogramo de queso?
@opts
A) S/ 18
B) S/ 19
C) S/ 21
D) S/ 20
E) S/ 22
@ans D
@idea
Se aplica **Planteo con inecuaciones**: los dos datos dan dos desigualdades estrictas. Despejando el precio del queso en ambas se obtiene un intervalo que depende del precio de la papa; ese intervalo debe contener algún entero.
@pista
Llama $q$ al precio del queso y $p$ al de la papa. De cada desigualdad despeja $q$: queda $q$ entre dos expresiones en $p$.
@trad
Sean $q$ y $p$ los precios (en soles) del kilogramo de queso y de papa nativa:

$$3q+5p<88\qquad\qquad 2q-5p>14$$

Despejando $q$: $\dfrac{14+5p}{2}<q<\dfrac{88-5p}{3}$.

Para que exista $q$, el lado izquierdo debe ser menor que el derecho: $3(14+5p)<2(88-5p)\Rightarrow 42+15p<176-10p\Rightarrow 25p<134\Rightarrow p<5{,}36$. Como $p$ es entero, su máximo posible es $p=5$.

Con $p=5$: $\dfrac{39}{2}<q<\dfrac{63}{3}$, es decir, $19{,}5<q<21$. El único entero es $q=20$.

Comprobación: $3(20)+5(5)=85<88$ y $2(20)-5(5)=15>14$. Con $p=6$ quedaría $22<q<19{,}3$, imposible.

Las trampas: S/ 21 sale si se usa «$\le$» en lugar de «$<$» ($3\cdot 21+25=88$ no es menor que 88); S/ 19 no cumple la segunda condición ($38-25=13$).

**Respuesta: S/ 20 (D).**
