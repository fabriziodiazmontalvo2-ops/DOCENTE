@ejercicio
id: rm-operadores-p01
tema: rm-operadores
nivel: 3
pred: 2027-I
@q
En cada fila, el número entre paréntesis se obtiene a partir de los números de los extremos con la misma regla. Halla $n$.

$$5\ (19)\ 3\qquad 6\ (28)\ 4\qquad 3\ (5)\ 2\qquad 7\ (n)\ 9$$
@opts
A) 37
B) 45
C) 31
D) 29
E) 40
@ans C
@idea
Se aplica **Analogías numéricas**: se busca una operación entre los extremos que reproduzca el número central en **todas** las filas completas. Como los centrales son algo menores que el cuadrado del primer número, se prueba con $a^2$ menos algo que dependa del segundo.
@pista
Compara 19 con $5^2=25$ y 28 con $6^2=36$. ¿Qué le restas en cada caso?
@trad
Primera fila: $5^2=25$ y $25-19=6=2\cdot 3$. Segunda fila: $6^2=36$ y $36-28=8=2\cdot 4$.

La regla es: (primero)$^2-2\cdot$(segundo). Se comprueba en la tercera fila: $3^2-2\cdot 2=9-4=5$. Cumple.

Cuarta fila: $n=7^2-2\cdot 9=49-18=31$.

La trampa: 40 sale con $a^2-b$, que funciona solo si no se comprueba en las otras filas ($25-3=22\ne 19$).

**Respuesta: 31 (C).**

@ejercicio
id: rm-operadores-p02
tema: rm-operadores
nivel: 4
pred: 2027-I
@q
Se define

$$\boxed{x+2}=x^2-x$$

Si $\boxed{2n-5}=110$ y $n$ es un entero positivo, calcula $\boxed{n}$.
@opts
A) 30
B) 56
C) 72
D) 110
E) 42
@ans E
@idea
Se aplica **Operadores con regla sobre una expresión**: lo que está dentro del recuadro no es $x$, sino $x+2$. Hay que pasar del contenido del recuadro a $x$ (restar 2) antes de aplicar la regla, o reescribir la regla para cualquier contenido.
@pista
Si dentro del recuadro está $t$, entonces $x=t-2$. Escribe $\boxed{t}$ en función de $t$.
@trad
Si el contenido es $t=x+2$, entonces $x=t-2$ y

$$\boxed{t}=(t-2)^2-(t-2)=(t-2)(t-3)$$

Con $t=2n-5$: $(2n-7)(2n-8)=110\Rightarrow (2n-7)(n-4)=55\Rightarrow 2n^2-15n+28=55$.

$$2n^2-15n-27=0\;\Rightarrow\;(2n+3)(n-9)=0$$

Como $n$ es entero positivo, $n=9$.

Entonces $\boxed{9}=(9-2)(9-3)=7\cdot 6=42$.

Comprobación por la regla original: $x^2-x=110\Rightarrow x=11$ (o $x=-10$). Con $x=11$, el contenido es $11+2=13=2n-5$, o sea $n=9$; con $x=-10$ saldría $n=-\tfrac32$, que se descarta. Y $\boxed{9}$ corresponde a $x=7$: $49-7=42$.

Las trampas: 72 aplica la regla directamente a 9 ($81-9$) sin restar 2; 110 es el dato.

**Respuesta: 42 (E).**

@ejercicio
id: rm-operadores-p03
tema: rm-operadores
nivel: 4
pred: 2027-I
@q
Se define

$$a^2\,\#\,\sqrt[3]{b}=\frac{2a+b}{b-a},\qquad a>0,\ b\ne a$$

Halla $x$ en:

$$\left(16\,\#\,2+21\right)\#\,\sqrt[3]{x}=4$$
@opts
A) 10
B) 1 000
C) 20
D) 5
E) 8
@ans A
@idea
Se aplica **Operadores con potencias y raíces**: para usar la regla, cada número debe escribirse con la forma de la definición, el de la izquierda como $a^2$ y el de la derecha como $\sqrt[3]{b}$. Así se leen $a$ y $b$, y se opera de adentro hacia afuera.
@pista
$16=4^2$ y $2=\sqrt[3]{8}$. ¿Qué valen $a$ y $b$ en $16\,\#\,2$?
@trad
**Paréntesis.** $16\,\#\,2$: como $16=4^2$ y $2=\sqrt[3]{8}$, se tiene $a=4$ y $b=8$:

$$16\,\#\,2=\frac{2(4)+8}{8-4}=\frac{16}{4}=4$$

Entonces $16\,\#\,2+21=4+21=25$.

**Ecuación.** $25=5^2$, así que $a=5$; y en $\sqrt[3]{x}$ el valor de $b$ es el propio $x$:

$$\frac{2(5)+x}{x-5}=4\;\Rightarrow\;10+x=4x-20\;\Rightarrow\;x=10$$

Comprobación: $\dfrac{10+10}{10-5}=\dfrac{20}{5}=4$.

Las trampas: 1 000 toma $\sqrt[3]{x}=10$ (confunde $b$ con la raíz); 8 es el $b$ del primer paso.

**Respuesta: 10 (A).**

@ejercicio
id: rm-operadores-p04
tema: rm-operadores
nivel: 4
pred: 2027-I
@q
Se define

$$\nabla x=\frac{x^3-8}{x^2+2x+4}$$

Si $\nabla\Big(\nabla\big(\nabla(3n-1)\big)\Big)=23$, calcula $\nabla\left(n^2+2\right)$.
@opts
A) 98
B) 10
C) 102
D) 100
E) 104
@ans D
@idea
Se aplica **Operadores que se simplifican**: antes de aplicar varias veces el operador, conviene simplificar su regla. La diferencia de cubos $x^3-8=(x-2)(x^2+2x+4)$ deja $\nabla x=x-2$.
@pista
Factoriza $x^3-8$. ¿Se puede anular alguna vez $x^2+2x+4$?
@trad
Diferencia de cubos: $x^3-8=(x-2)(x^2+2x+4)$. Además $x^2+2x+4=(x+1)^2+3>0$ para todo $x$, así que nunca es cero y se puede simplificar:

$$\nabla x=x-2$$

Cada aplicación resta 2. Aplicado tres veces: $\nabla\Big(\nabla\big(\nabla(3n-1)\big)\Big)=3n-1-6=3n-7$.

$$3n-7=23\;\Rightarrow\;n=10$$

Entonces $\nabla(n^2+2)=\nabla(102)=102-2=100$.

Comprobación sin simplificar: $\nabla(29)=\dfrac{29^3-8}{29^2+58+4}=\dfrac{24\,381}{903}=27$, $\nabla(27)=25$ y $\nabla(25)=23$, con $3n-1=29$.

Las trampas: 102 es $n^2+2$ sin aplicar el operador; 10 es el valor de $n$.

**Respuesta: 100 (D).**
@fast
$\nabla x=x-2$: aplicar el operador tres veces resta 6. $3n-1-6=23\Rightarrow n=10$ y $\nabla(n^2+2)=n^2=100$.

@ejercicio
id: rm-operadores-p05
tema: rm-operadores
nivel: 4
pred: 2027-I
@q
En el conjunto de los números reales se define la operación

$$a*b=a+b+4$$

Si $a^{-1}$ denota el elemento inverso de $a$ respecto de $*$, halla $x$ en:

$$\left(x*3^{-1}\right)^{-1}*\,2=5^{-1}$$
@opts
A) 10
B) −18
C) 18
D) 14
E) 22
@ans C
@idea
Se aplica **Elemento neutro e inverso**: el neutro $e$ cumple $a*e=a$ y el inverso cumple $a*a^{-1}=e$. Con la regla del inverso se reemplaza cada $(\ )^{-1}$ y la ecuación queda lineal.
@pista
Halla primero $e$ con $a*e=a$, y luego una fórmula para $a^{-1}$ con $a*a^{-1}=e$.
@trad
**Neutro.** $a*e=a\Rightarrow a+e+4=a\Rightarrow e=-4$.

**Inverso.** $a*a^{-1}=e\Rightarrow a+a^{-1}+4=-4\Rightarrow a^{-1}=-8-a$. Así, $3^{-1}=-11$ y $5^{-1}=-13$.

**Ecuación, de adentro hacia afuera.**

$x*3^{-1}=x+(-11)+4=x-7$.

$(x-7)^{-1}=-8-(x-7)=-1-x$.

$(-1-x)*2=-1-x+2+4=5-x$.

Igualando: $5-x=-13\Rightarrow x=18$.

Comprobación: $18*(-11)=11$; $11^{-1}=-19$; $(-19)*2=-13=5^{-1}$.

Las trampas: 10 sale si se toma $a^{-1}=-a$ (el inverso de la suma común), ignorando que el neutro de esta operación es $-4$; $-18$ es un error de signo al despejar $5-x=-13$.

**Respuesta: 18 (C).**

@ejercicio
id: rm-operadores-p06
tema: rm-operadores
nivel: 5
pred: 2027-I
@q
Se define

$$\langle x\rangle=\frac{x^4+4}{x^2+2x+2}$$

Calcula $S=\langle 1\rangle+\langle 2\rangle+\langle 3\rangle+\cdots+\langle 10\rangle$.
@opts
A) 275
B) 295
C) 315
D) 385
E) 515
@ans B
@idea
Se combinan **operadores que se simplifican** y **sumatorias**: el numerador $x^4+4$ se factoriza completando cuadrados (identidad de Sophie Germain), $x^4+4=(x^2+2)^2-(2x)^2$, y uno de sus factores es justo el denominador.
@pista
Escribe $x^4+4=(x^2+2)^2-4x^2$ y factoriza como diferencia de cuadrados.
@trad
Factorización: $x^4+4=x^4+4x^2+4-4x^2=(x^2+2)^2-(2x)^2=(x^2+2x+2)(x^2-2x+2)$.

Como $x^2+2x+2=(x+1)^2+1>0$, se simplifica:

$$\langle x\rangle=x^2-2x+2$$

Comprobación: $\langle 1\rangle=\dfrac{5}{5}=1$, $\langle 2\rangle=\dfrac{20}{10}=2$ y $\langle 3\rangle=\dfrac{85}{17}=5$, igual que $x^2-2x+2$.

Suma de 10 términos:

$$S=\sum_{x=1}^{10}x^2-2\sum_{x=1}^{10}x+2\cdot 10=385-110+20=295$$

Las trampas: 275 olvida sumar $2\cdot 10$; 385 es solo $\sum x^2$; 515 usa por error $x^2+2x+2$.

**Respuesta: 295 (B).**
@fast
$\langle x\rangle=x^2-2x+2=(x-1)^2+1$. Para $x=1,\dots,10$: $(0^2+1^2+\dots+9^2)+10=285+10=295$.
