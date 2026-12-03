@ejercicio
id: f1-dimensional-r01
tema: f1-dimensional
nivel: 3
@q
Según la ley de gravitación universal, dos masas $m_1$ y $m_2$ separadas una distancia $d$ se atraen con una fuerza

$$F = G\,\frac{m_1\,m_2}{d^{2}}$$

Determina la ecuación dimensional de la constante $G$.
@opts
A) $L^{3}T^{-2}$
B) $M^{-1}LT^{-2}$
C) $M^{-1}L^{2}T^{-2}$
D) $M^{-1}L^{3}T^{-2}$
E) $M^{-1}L^{3}T^{2}$
@ans D
@idea
Tarjeta «Ecuación dimensional de las magnitudes derivadas», con las «Reglas para operar con dimensiones»: piden la dimensión de una constante dentro de una fórmula conocida. Se despeja la constante y se reemplaza cada magnitud por su dimensión.
@pista
Despeja $G$ antes de reemplazar: $G = \dfrac{F\,d^{2}}{m_1\,m_2}$.
@trad
Esquema de datos: $[F] = MLT^{-2}$, $\ [d] = L$, $\ [m_1] = [m_2] = M$.

Despeja la constante:

$$G = \frac{F\,d^{2}}{m_1\,m_2}$$

Reemplaza las dimensiones:

$$[G] = \frac{MLT^{-2} \cdot L^{2}}{M \cdot M} = \frac{ML^{3}T^{-2}}{M^{2}} = M^{-1}L^{3}T^{-2}$$

**Respuesta: $M^{-1}L^{3}T^{-2}$ (D).** La alternativa C sale de usar $d$ en vez de $d^{2}$, y la A de dividir una sola vez entre $M$.
@fast
Usa la unidad de $G$, que es N·m²/kg²: $\dfrac{(MLT^{-2})(L^{2})}{M^{2}} = M^{-1}L^{3}T^{-2}$. Control: el exponente de $T$ debe ser negativo, como en la fuerza; eso descarta E. **Respuesta: (D).**

@ejercicio
id: f1-dimensional-r02
tema: f1-dimensional
nivel: 5
@q
La siguiente ecuación es dimensionalmente correcta:

$$A = B\,C\cos\left(\frac{2\pi D}{C}\right)$$

Si $A$ es un trabajo y $D$ es una longitud, ¿qué magnitud física representa $B$?
@opts
A) Fuerza
B) Trabajo
C) Presión
D) Potencia
E) Cantidad de movimiento
@ans A
@idea
Tarjeta «Principio de homogeneidad»: el argumento del coseno debe ser adimensional. Ese dato, que parece decorativo, es el que da la dimensión de $C$; después se despeja $B$.
@pista
¿Qué dimensión debe tener $\dfrac{2\pi D}{C}$ para poder estar dentro de un coseno?
@trad
Esquema: $[A] = ML^{2}T^{-2}$ (trabajo), $\ [D] = L$, $\ [2\pi] = 1$, $\ [\cos(\ )] = 1$.

El argumento del coseno es adimensional:

$$\left[\frac{2\pi D}{C}\right] = 1 \quad\Rightarrow\quad \frac{L}{[C]} = 1 \quad\Rightarrow\quad [C] = L$$

Plantea la ecuación dimensional de toda la fórmula:

$$[A] = [B]\,[C] \cdot 1 \quad\Rightarrow\quad ML^{2}T^{-2} = [B]\,L$$

Despeja: $[B] = MLT^{-2}$, que es la dimensión de una **fuerza**.

**Respuesta: Fuerza (A).** Si crees que $C$ es adimensional por estar dentro del coseno, obtienes «trabajo» (B), la trampa.
@fast
El coseno es un número, así que la fórmula dice «trabajo = $B$ × longitud». Como trabajo = fuerza × distancia, $B$ es una fuerza. **Respuesta: (A).**

@ejercicio
id: f1-dimensional-r03
tema: f1-dimensional
nivel: 6
@q
La siguiente ecuación es dimensionalmente correcta:

$$W = \frac{F\,d\cos\theta}{1 + k\,e^{-\alpha t}} + \frac{m\,v^{x}}{2}$$

donde $W$ es trabajo, $F$ fuerza, $d$ distancia, $m$ masa, $v$ velocidad y $t$ tiempo. Determina $\left[\dfrac{k\,x}{\alpha}\right]$.
@opts
A) $T^{-1}$
B) $1$
C) $LT^{-1}$
D) $L^{2}T^{-1}$
E) $T$
@ans E
@idea
Combina dos ideas de las tarjetas «Principio de homogeneidad» y «Reglas para operar con dimensiones»: lo que se suma a un número es adimensional ($k\,e^{-\alpha t}$), los exponentes son adimensionales ($\alpha t$ y $x$), y la homogeneidad del segundo término da el **valor** de $x$.
@pista
En $1 + k\,e^{-\alpha t}$, ¿qué dimensión debe tener $k\,e^{-\alpha t}$? ¿Y el exponente $-\alpha t$?
@trad
Esquema: $[W] = [F\,d] = ML^{2}T^{-2}$, $\ [\cos\theta] = 1$, $\ [m] = M$, $\ [v] = LT^{-1}$, $\ [t] = T$.

Denominador: como $k\,e^{-\alpha t}$ se suma con el número 1, es adimensional. Y $e^{-\alpha t}$ también lo es (es un número elevado a un exponente). Entonces $[k] = 1$.

Exponente de $e$: $[\alpha t] = 1 \Rightarrow [\alpha]\,T = 1 \Rightarrow [\alpha] = T^{-1}$.

Segundo término: $\left[\dfrac{m\,v^{x}}{2}\right] = M\,(LT^{-1})^{x} = ML^{2}T^{-2}$, de donde $x = 2$. Su dimensión es la de un número: $[x] = 1$.

Reemplaza:

$$\left[\frac{k\,x}{\alpha}\right] = \frac{1 \cdot 1}{T^{-1}} = T$$

**Respuesta: $T$ (E).** La alternativa A es el cociente al revés, y la D sale de darle a $x$ la dimensión de $v^{2}$.
@fast
En la respuesta solo «pesa» $\alpha$: $k$ y $x$ son números (uno se suma con 1 y el otro es un exponente). Como $\alpha t$ es adimensional, $\dfrac{1}{\alpha}$ tiene dimensión de tiempo. **Respuesta: $T$ (E).**

@ejercicio
id: f1-dimensional-r04
tema: f1-dimensional
nivel: 6
@q
Imagina un sistema de unidades cuyas magnitudes fundamentales fueran la fuerza ($F$), la velocidad ($V$) y el tiempo ($T$). En ese sistema, ¿cuál sería la ecuación dimensional de la **densidad**?
@opts
A) $FV^{-4}T^{-4}$
B) $FV^{-4}T^{-2}$
C) $FV^{-4}T^{4}$
D) $FV^{-2}$
E) $FV^{-3}T^{-2}$
@ans B
@idea
Razonamiento poco habitual con la tarjeta «Ecuación dimensional de las magnitudes derivadas»: las fórmulas de definición siguen valiendo, solo cambia la base. Hay que escribir la masa y la longitud en función de $F$, $V$ y $T$, y luego armar la densidad.
@pista
De $F = ma$ con $a = \dfrac{V}{T}$ despeja la masa. De $v = \dfrac{d}{t}$ despeja la longitud.
@trad
Esquema: la densidad es $\rho = \dfrac{m}{\text{volumen}} = \dfrac{m}{\ell^{3}}$. Necesitas $m$ y $\ell$ en la base nueva.

Longitud: de $v = \dfrac{\ell}{t}$ se tiene $\ell = v\,t$, así que $[\ell] = VT$.

Masa: de $F = m\,a$ con $a = \dfrac{v}{t}$, se tiene $m = \dfrac{F\,t}{v}$, así que $[m] = FV^{-1}T$.

Densidad:

$$[\rho] = \frac{FV^{-1}T}{(VT)^{3}} = \frac{FV^{-1}T}{V^{3}T^{3}} = FV^{-4}T^{-2}$$

**Respuesta: $FV^{-4}T^{-2}$ (B).** La C sale de tomar $\ell = V/T$, la A de despejar mal la masa ($m = F/(VT)$) y la D de olvidar el cubo del volumen.
@fast
Escribe la densidad en la base usual y cambia cada letra: $ML^{-3}$ con $M \to FV^{-1}T$ y $L \to VT$. Exponentes de $V$: $-1 - 3 = -4$; de $T$: $1 - 3 = -2$. **Respuesta: $FV^{-4}T^{-2}$ (B).**
