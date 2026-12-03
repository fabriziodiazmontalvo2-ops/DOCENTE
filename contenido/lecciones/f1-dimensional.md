@leccion f1-dimensional
titulo: Magnitudes físicas y análisis dimensional
resumen: Aprenderás a reconocer las magnitudes del Sistema Internacional, a usar prefijos y notación científica y a hallar ecuaciones dimensionales con el principio de homogeneidad, la base de toda la Física del examen.
prerrequisitos: nv-potencias, al-exponentes

@examen
Es el primer tema de Física y la UNCP lo pregunta de forma corta: sale en un minuto si tienes la tabla de dimensiones en la cabeza. Los modelos que se repiten son:

- **De la ecuación dimensional a la unidad o a la magnitud.** Te dan algo como $LMT^{-2}$ o $ML^{2}T^{-2}$ y preguntan qué unidad del SI le corresponde (newton, joule, watt, pascal…) o de qué magnitud se trata. Así salió en la UNCP 2019-I.
- **Principio de homogeneidad.** Una fórmula con constantes desconocidas, como $x = At + Bt^{2}$, y piden la dimensión de una constante o de un cociente entre ellas.
- **Hallar exponentes.** Una magnitud depende de otras (el periodo de un péndulo, la velocidad de una onda) y piden la fórmula o la suma de los exponentes.
- **Proposiciones V/F** sobre magnitudes fundamentales y derivadas, escalares y vectoriales, unidades y prefijos.

La técnica que gana puntos: escribir la dimensión de cada término y **comparar los exponentes de M, L y T** como si fueran ecuaciones.

@teoria Magnitudes físicas y el Sistema Internacional
Una **magnitud física** es todo lo que se puede medir y expresar con un número y una unidad: el largo de tu carpeta (1,2 m), la masa de un saco de papas (50 kg), la duración de una clase (45 min).

Por su **origen** se clasifican en:

- **Fundamentales:** las siete que el Sistema Internacional (SI) toma como base. Cada una tiene un símbolo de dimensión.
- **Derivadas:** se forman combinando las fundamentales: área (m²), velocidad (m/s), fuerza (N).

| Magnitud fundamental | Unidad | Símbolo | Dimensión |
|---|---|---|---|
| Longitud | metro | m | $L$ |
| Masa | kilogramo | kg | $M$ |
| Tiempo | segundo | s | $T$ |
| Temperatura termodinámica | kelvin | K | $\theta$ |
| Intensidad de corriente eléctrica | ampere | A | $I$ |
| Intensidad luminosa | candela | cd | $J$ |
| Cantidad de sustancia | mol | mol | $N$ |

Por su **naturaleza** se clasifican en:

- **Escalares:** basta un número y su unidad: masa, tiempo, temperatura, volumen, densidad, presión, trabajo, energía, potencia.
- **Vectoriales:** además necesitan dirección y sentido: desplazamiento, velocidad, aceleración, fuerza, peso, impulso, cantidad de movimiento.

@fig {"t":"mapa","root":"Magnitudes físicas","kids":[{"t":"Por su origen","kids":["Fundamentales: L, M, T, θ, I, J, N","Derivadas: velocidad, fuerza, energía…"]},{"t":"Por su naturaleza","kids":["Escalares: masa, tiempo, energía…","Vectoriales: velocidad, fuerza, peso…"]}]}

> **Ejemplo:** la fuerza es **derivada** (se arma con masa, longitud y tiempo) y **vectorial** (hay que decir hacia dónde empujas). El tiempo es **fundamental** y **escalar**.

> **Ojo:** el peso es una fuerza: es vectorial y se mide en newtons. La masa es escalar y se mide en kilogramos. «Peso 60 kg» es lenguaje de la calle, no de la Física.

@teoria Prefijos y notación científica
**Notación científica:** el número se escribe como $a \times 10^{n}$, con $1 \le a < 10$ y $n$ entero. Sirve para los números muy grandes o muy pequeños.

> **Ejemplo:** la rapidez de la luz, $300\,000\,000$ m/s, es $3 \times 10^{8}$ m/s. El grosor de un cabello, $0{,}000\,08$ m, es $8 \times 10^{-5}$ m.

**Prefijos del SI:** una letra delante de la unidad que la multiplica por una potencia de 10.

| Prefijo | Símbolo | Factor |
|---|---|---|
| tera | T | $10^{12}$ |
| giga | G | $10^{9}$ |
| mega | M | $10^{6}$ |
| kilo | k | $10^{3}$ |
| centi | c | $10^{-2}$ |
| mili | m | $10^{-3}$ |
| micro | μ | $10^{-6}$ |
| nano | n | $10^{-9}$ |
| pico | p | $10^{-12}$ |

@fig {"t":"numline","min":-12,"max":12,"step":3,"marks":[{"x":-12,"lab":"p"},{"x":-9,"lab":"n"},{"x":-6,"lab":"μ"},{"x":-3,"lab":"m"},{"x":3,"lab":"k"},{"x":6,"lab":"M"},{"x":9,"lab":"G"},{"x":12,"lab":"T"}],"cap":"Exponente de 10 de cada prefijo: van de 3 en 3"}

Para **convertir**, reemplaza el prefijo por su potencia de 10:

$$250\ \text{mA} = 250 \times 10^{-3}\ \text{A} = 0{,}25\ \text{A} \qquad\qquad 3\ \mu\text{s} = 3 \times 10^{-6}\ \text{s}$$

Una conversión que usarás en todo el curso, de km/h a m/s:

$$1\ \frac{\text{km}}{\text{h}} = \frac{1000\ \text{m}}{3600\ \text{s}} = \frac{5}{18}\ \frac{\text{m}}{\text{s}}$$

> **Ejemplo:** $72\ \text{km/h} = 72 \cdot \dfrac{5}{18} = 20\ \text{m/s}$. Al revés, de m/s a km/h se multiplica por $\dfrac{18}{5} = 3{,}6$.

> **Ojo:** el prefijo también se eleva. $1\ \text{cm}^{2} = (10^{-2}\ \text{m})^{2} = 10^{-4}\ \text{m}^{2}$ y $1\ \text{cm}^{3} = 10^{-6}\ \text{m}^{3}$. Por eso $2\ \text{g/cm}^{3} = \dfrac{2 \times 10^{-3}\ \text{kg}}{10^{-6}\ \text{m}^{3}} = 2000\ \text{kg/m}^{3}$.

> **Truco:** «m» minúscula es mili ($10^{-3}$) y «M» mayúscula es mega ($10^{6}$). Confundirlas cambia el resultado en un factor de mil millones.

@teoria Ecuación dimensional de las magnitudes derivadas
La **ecuación dimensional** de una magnitud $A$ se escribe $[A]$ y dice cómo se forma a partir de las fundamentales. Se obtiene de su **fórmula de definición**, reemplazando cada factor por su dimensión.

> **Ejemplo:** la velocidad es distancia entre tiempo: $[v] = \dfrac{L}{T} = LT^{-1}$. La aceleración es velocidad entre tiempo: $[a] = \dfrac{LT^{-1}}{T} = LT^{-2}$.

El **trabajo** es fuerza por distancia. Si empujas un bloque con una fuerza $F$ y lo trasladas una distancia $d$:

@fig {"t":"geo","pts":{"_p1":[-0.3,0],"_p2":[9.6,0],"_a1":[0.5,0],"_a2":[2.3,0],"_a3":[2.3,1.4],"_a4":[0.5,1.4],"_b1":[5.5,0],"_b2":[7.3,0],"_b3":[7.3,1.4],"_b4":[5.5,1.4],"_f1":[7.3,0.7],"_f2":[9.1,0.7],"_d1":[0.5,-0.9],"_d2":[5.5,-0.9]},"seg":[["_p1","_p2","ground"],["_a1","_a2","dash"],["_a2","_a3","dash"],["_a3","_a4","dash"],["_a4","_a1","dash"],["_b1","_b2"],["_b2","_b3"],["_b3","_b4"],["_b4","_b1"],["_f1","_f2","force","F"],["_d1","_d2","arrow"]],"fill":[["_b1","_b2","_b3","_b4"]],"txt":[{"at":[3,-1.45],"t":"d"}],"w":320,"cap":"W = F · d"}

$$[W] = [F]\,[d] = MLT^{-2} \cdot L = ML^{2}T^{-2}$$

Tabla que debes saber de memoria:

| Magnitud | Se define como | Ecuación dimensional | Unidad SI |
|---|---|---|---|
| Área | longitud² | $L^{2}$ | m² |
| Volumen | longitud³ | $L^{3}$ | m³ |
| Velocidad | distancia ÷ tiempo | $LT^{-1}$ | m/s |
| Aceleración | velocidad ÷ tiempo | $LT^{-2}$ | m/s² |
| Fuerza, peso | masa × aceleración | $MLT^{-2}$ | N (newton) |
| Trabajo, energía, calor | fuerza × distancia | $ML^{2}T^{-2}$ | J (joule) |
| Potencia | trabajo ÷ tiempo | $ML^{2}T^{-3}$ | W (watt) |
| Presión | fuerza ÷ área | $ML^{-1}T^{-2}$ | Pa (pascal) |
| Densidad | masa ÷ volumen | $ML^{-3}$ | kg/m³ |
| Frecuencia | 1 ÷ periodo | $T^{-1}$ | Hz (hertz) |
| Cantidad de movimiento, impulso | masa × velocidad | $MLT^{-1}$ | kg·m/s |
| Carga eléctrica | corriente × tiempo | $IT$ | C (coulomb) |

> **Truco:** memoriza solo la fuerza, $MLT^{-2}$. Energía = fuerza × $L$; potencia = energía ÷ $T$; presión = fuerza ÷ $L^{2}$.

> **Recuerda:** la unidad sale de la ecuación dimensional. $ML^{2}T^{-2}$ es kg·m²/s², y esa combinación se llama joule.

@teoria Reglas para operar con dimensiones
Las ecuaciones dimensionales se operan con las leyes de exponentes, más cuatro reglas propias:

1. **Los números son adimensionales**, y también los ángulos, las funciones trigonométricas, los logaritmos y los exponentes: su dimensión es 1. Así, $[2\pi] = 1$, $[\operatorname{sen} 37^\circ] = 1$, $[\log 5] = 1$.
2. **Producto y cociente:** $[AB] = [A]\,[B]$ y $\left[\dfrac{A}{B}\right] = \dfrac{[A]}{[B]}$.
3. **Potencias y raíces:** $[A^{n}] = [A]^{n}$ y $[\sqrt{A}\,] = [A]^{1/2}$.
4. **Suma y resta:** solo se suman magnitudes de la misma clase y el resultado conserva esa clase: $L + L = L$ y $L - L = L$.

> **Ejemplo:** $3\ \text{m} + 5\ \text{m} = 8\ \text{m}$ sigue siendo una longitud: $[A + B] = L$. Y en la energía cinética, $\left[\tfrac{1}{2}mv^{2}\right] = 1 \cdot M\,(LT^{-1})^{2} = ML^{2}T^{-2}$, porque $\left[\tfrac{1}{2}\right] = 1$.

Con estas reglas compruebas cualquier fórmula. El periodo de un péndulo de longitud $\ell$ es $T_p = 2\pi\sqrt{\ell / g}$:

$$[T_p] = [2\pi]\left(\frac{L}{LT^{-2}}\right)^{1/2} = 1 \cdot \left(T^{2}\right)^{1/2} = T$$

Sale un tiempo, como debe ser.

> **Ojo:** «$2L$» no existe en análisis dimensional. En $[A + A] = [2A] = L$, el 2 es un número y su dimensión es 1.

@teoria Principio de homogeneidad
En toda fórmula física correcta, **todos los términos que se suman o se restan tienen la misma dimensión**, y esa es también la dimensión de cada miembro:

$$A + B = C - D \qquad\Longrightarrow\qquad [A] = [B] = [C] = [D]$$

Míralo en la posición de un auto que acelera, $x = x_0 + v_0 t + \tfrac{1}{2}at^{2}$. Cada sumando es un tramo de la pista, es decir, una longitud:

@fig {"t":"geo","pts":{"O":[0,0],"_r1":[-0.4,0],"_r2":[10.4,0],"_p1":[3,0],"_p2":[6.5,0],"_p3":[9.5,0],"_o1":[0,0.9],"_q1":[3,0.9],"_q2":[6.5,0.9],"_q3":[9.5,0.9],"_o2":[0,-1],"_q4":[9.5,-1]},"seg":[["_r1","_r2","arrow"],["O","_o1","dash"],["_p1","_q1","dash"],["_p2","_q2","dash"],["_p3","_q3","dash"],["_o1","_q1"],["_q1","_q2"],["_q2","_q3"],["O","_o2","dash"],["_p3","_q4","dash"],["_o2","_q4","arrow"]],"len":[["_o1","_q1","x₀"],["_q1","_q2","v₀t"],["_q2","_q3","½at²"],["_o2","_q4","x"]],"dots":["O","_p1","_p2","_p3"],"w":340,"cap":"Los tres tramos se suman porque los tres son longitudes"}

$$[x_0] = L \qquad [v_0 t] = LT^{-1} \cdot T = L \qquad [a t^{2}] = LT^{-2} \cdot T^{2} = L$$

**Para hallar una constante desconocida**, iguala su término con otro cuya dimensión conozcas.

> **Ejemplo:** en $x = At + Bt^{2}$ ($x$ en metros, $t$ en segundos): $[At] = L \Rightarrow [A] = LT^{-1}$, y $[Bt^{2}] = L \Rightarrow [B] = LT^{-2}$.

**Los exponentes y los argumentos** de seno, coseno, logaritmo o $e^{(\ )}$ deben ser adimensionales.

> **Ejemplo:** en $y = A\operatorname{sen}(\omega t)$, el producto $\omega t$ es un ángulo: $[\omega t] = 1 \Rightarrow [\omega] = T^{-1}$. En $N = N_0\,e^{-kt}$, $[kt] = 1 \Rightarrow [k] = T^{-1}$.

> **Truco:** si un término aparece sumado a un número, como en $(1 + kx)$, ese término es adimensional: $[kx] = 1$.

@teoria Fórmulas físicas por análisis dimensional
Cuando una magnitud $Q$ depende solo de otras $A$, $B$ y $C$, se escribe

$$Q = k\,A^{x}\,B^{y}\,C^{z}$$

donde $k$ es un número (adimensional). Se reemplaza cada letra por su dimensión y se **igualan los exponentes** de $M$, $L$ y $T$ a ambos lados: queda un sistema de ecuaciones.

**Ejemplo: el péndulo simple.** Su periodo $T_p$ podría depender de la longitud $\ell$ del hilo, de la gravedad $g$ y de la masa $m$:

@fig {"t":"geo","pts":{"_t1":[2,0],"_t2":[-2,0],"_p":[0,0],"_m":[1.5,-2.598],"_v":[0,-3],"_g1":[3,-0.9],"_g2":[3,-2.3]},"seg":[["_t1","_t2","ground"],["_p","_m"],["_p","_v","dash"],["_g1","_g2","force","g"]],"circ":[{"c":"_m","r":0.28,"fill":true}],"txt":[{"at":[1.15,-1.05],"t":"ℓ"},{"at":[2.1,-2.85],"t":"m"}],"w":200,"cap":"Péndulo: hilo de longitud ℓ y masa m"}

$$T_p = k\,\ell^{x}\,g^{y}\,m^{z} \quad\Rightarrow\quad T = L^{x}\,(LT^{-2})^{y}\,M^{z} = M^{z}\,L^{x+y}\,T^{-2y}$$

Iguala los exponentes de cada letra: $M$: $z = 0$; $\ T$: $-2y = 1$, de donde $y = -\tfrac{1}{2}$; $\ L$: $x + y = 0$, de donde $x = \tfrac{1}{2}$.

$$T_p = k\,\ell^{1/2}\,g^{-1/2} = k\sqrt{\frac{\ell}{g}}$$

> **Recuerda:** el análisis dimensional da los exponentes, pero **no** el número $k$. En el péndulo, $k = 2\pi$ sale de otra teoría.

> **Truco:** empieza por la dimensión que aparece en un solo factor. Aquí $M$ solo está en la masa: su exponente sale directo, $z = 0$. El periodo del péndulo **no depende de la masa**.

@formulas
- Fundamentales del SI: $L$ (m), $M$ (kg), $T$ (s), $\theta$ (K), $I$ (A), $J$ (cd), $N$ (mol)
- $[v] = LT^{-1}$, $\ [a] = LT^{-2}$, $\ [F] = MLT^{-2}$, $\ [W] = [E] = ML^{2}T^{-2}$, $\ [\text{Pot}] = ML^{2}T^{-3}$
- $[\text{presión}] = ML^{-1}T^{-2}$, $\ [\rho] = ML^{-3}$, $\ [f] = T^{-1}$, $\ [mv] = MLT^{-1}$, $\ [q] = IT$
- $[\text{número}] = [\text{ángulo}] = [\operatorname{sen}\theta] = [\log x] = [\text{exponente}] = 1$
- Homogeneidad: $A + B = C \Rightarrow [A] = [B] = [C]$; $\ L + L = L$
- Fórmula empírica: $Q = k\,A^{x}B^{y}C^{z}$ e igualar exponentes de $M$, $L$, $T$
- Prefijos: G $10^{9}$, M $10^{6}$, k $10^{3}$, c $10^{-2}$, m $10^{-3}$, μ $10^{-6}$, n $10^{-9}$, p $10^{-12}$
- km/h a m/s: $\times \dfrac{5}{18}$; $\ $ m/s a km/h: $\times 3{,}6$

@errores
- Escribir $L + L = 2L$. La suma de dos longitudes es otra longitud: su dimensión es $L$.
- Dar dimensión a los números ($2\pi$, $\tfrac{1}{2}$) o a los ángulos y funciones trigonométricas.
- Creer que la fuerza o la velocidad son fundamentales: son derivadas ($MLT^{-2}$ y $LT^{-1}$).
- Confundir masa (kg, escalar) con peso (N, vectorial).
- Confundir m (mili, $10^{-3}$) con M (mega, $10^{6}$), u olvidar elevar el prefijo: $1\ \text{cm}^{2} = 10^{-4}\ \text{m}^{2}$, no $10^{-2}\ \text{m}^{2}$.
- Dejar dimensión dentro de un exponente o de un seno: en $e^{kt}$ y en $\operatorname{sen}(\omega t)$ el argumento es adimensional.
- Al igualar exponentes, perder el signo de $T$: en la aceleración es $T^{-2}$, no $T^{2}$.

@ejemplo De la teoría al ejercicio: de la dimensión a la unidad
@q
¿A qué magnitud física y a qué unidad del SI corresponde la ecuación dimensional $ML^{-1}T^{-2}$?
@idea
Se aplica la tarjeta **Ecuación dimensional de las magnitudes derivadas**. Te dan la dimensión y piden la magnitud: hay que «armarla» a partir de la fuerza, $MLT^{-2}$, que es la que se reconoce primero.
@trad
Esquema: separa la parte que corresponde a la fuerza.

$$ML^{-1}T^{-2} = MLT^{-2} \cdot L^{-2}$$

$MLT^{-2}$ es una fuerza y $L^{-2}$ significa «dividido entre un área». Fuerza entre área es la **presión**: $p = \dfrac{F}{A}$.

Su unidad: $\dfrac{\text{N}}{\text{m}^{2}} = \dfrac{\text{kg} \cdot \text{m/s}^{2}}{\text{m}^{2}} = \text{kg} \cdot \text{m}^{-1} \cdot \text{s}^{-2}$, que se llama **pascal** (Pa).

**Respuesta: presión; su unidad es el pascal (Pa).**
@fast
Compara con la energía, $ML^{2}T^{-2}$: a la dimensión pedida le falta $L^{3}$, o sea, es energía entre volumen (J/m³). Y J/m³ = N·m/m³ = N/m² = Pa. Dos caminos, la misma presión.

@ejemplo De la teoría al ejercicio: principio de homogeneidad
@q
La posición de un móvil es $x = A + Bt + Ct^{2}$, donde $x$ está en metros y $t$ en segundos. Si la ecuación es dimensionalmente correcta, halla $\left[\dfrac{AC}{B^{2}}\right]$.
@idea
Aparece una **suma de términos** igualada a una longitud: es el **Principio de homogeneidad**. Cada sumando tiene la dimensión de $x$, y de ahí sale cada constante.
@trad
Esquema: cada término es una longitud, $[A] = [Bt] = [Ct^{2}] = [x] = L$.

Despeja cada constante: $[A] = L$; $\ [B]\,T = L \Rightarrow [B] = LT^{-1}$; $\ [C]\,T^{2} = L \Rightarrow [C] = LT^{-2}$.

Reemplaza en lo pedido:

$$\left[\frac{AC}{B^{2}}\right] = \frac{L \cdot LT^{-2}}{(LT^{-1})^{2}} = \frac{L^{2}T^{-2}}{L^{2}T^{-2}} = 1$$

**Respuesta: es adimensional, $\left[\dfrac{AC}{B^{2}}\right] = 1$.**
@fast
Reconoce la física: $A$ es una posición, $B$ una velocidad y $C$ la mitad de una aceleración. Por la fórmula $v^{2} = 2ad$ (la verás en MRUV), el cociente $\dfrac{a\,d}{v^{2}}$ es un número. Entonces $\dfrac{AC}{B^{2}}$ también lo es: dimensión 1.

@ejemplo De la teoría al ejercicio: hallar una fórmula con exponentes
@q
La rapidez $v$ con que sale el agua por un pequeño orificio de un tanque depende solo de la aceleración de la gravedad $g$ y de la altura $h$ del agua sobre el orificio. Halla la fórmula de $v$ ($k$ es una constante numérica).

@fig {"t":"geo","pts":{"_w1":[0,5],"_w2":[0,0],"_w3":[4,0],"_w4":[4,5],"_s1":[0,4],"_s2":[4,4],"_h1":[4,0.8],"_h2":[5.8,0.8],"_m1":[-1,4],"_m2":[-1,0.8],"_k1":[-1.2,4],"_k2":[-1.2,0.8],"_l1":[0,0.8]},"seg":[["_w1","_w2","bold"],["_w2","_w3","bold"],["_w3","_w4","bold"],["_s1","_k1","dash"],["_l1","_k2","dash"],["_h1","_h2","force","v"],["_m1","_m2"]],"fill":[["_w2","_w3","_s2","_s1"]],"len":[["_m1","_m2","h"]],"txt":[{"at":[2,2.4],"t":"agua"}],"w":220}
@idea
Se aplica **Fórmulas físicas por análisis dimensional**: la frase «depende solo de $g$ y de $h$» delata la forma $v = k\,g^{x}h^{y}$. Se igualan los exponentes de $L$ y de $T$.
@trad
Esquema: escribe la fórmula con exponentes desconocidos, $v = k\,g^{x}\,h^{y}$, con $[k] = 1$.

Reemplaza las dimensiones: $[v] = LT^{-1}$, $\ [g] = LT^{-2}$, $\ [h] = L$.

$$LT^{-1} = (LT^{-2})^{x}\,L^{y} = L^{x+y}\,T^{-2x}$$

Iguala exponentes. De $T$: $-2x = -1 \Rightarrow x = \tfrac{1}{2}$. De $L$: $x + y = 1 \Rightarrow y = \tfrac{1}{2}$.

$$v = k\,g^{1/2}\,h^{1/2} = k\sqrt{gh}$$

**Respuesta: $v = k\sqrt{gh}$.** (La teoría de fluidos da $k = \sqrt{2}$: es la ley de Torricelli.)
@fast
Empieza por $T$, que solo aparece en $g$: para tener $T^{-1}$ necesitas $g^{1/2}$. Entonces $g^{1/2}$ aporta $L^{1/2}$ y falta otro $L^{1/2}$, que da $h^{1/2}$.

@ejercicio
id: f1-dimensional-e01
nivel: 1
diag: si
@q
¿Cuántas de las siguientes magnitudes son **fundamentales** en el Sistema Internacional?

masa, fuerza, temperatura, velocidad, intensidad de corriente eléctrica, energía, tiempo
@opts
A) 3
B) 5
C) 4
D) 2
E) 6
@ans C
@idea
Tarjeta **Magnitudes físicas y el Sistema Internacional**: las fundamentales son solo siete ($L$, $M$, $T$, $\theta$, $I$, $J$, $N$). Todo lo que se arma con ellas es derivado.
@pista
Pregúntate de cada una: ¿se define a partir de otras? Si sí, es derivada.
@trad
Recuerda las siete fundamentales: longitud, masa, tiempo, temperatura, intensidad de corriente, intensidad luminosa y cantidad de sustancia.

Revisa la lista: masa (fundamental), fuerza (derivada, $MLT^{-2}$), temperatura (fundamental), velocidad (derivada, $LT^{-1}$), intensidad de corriente (fundamental), energía (derivada, $ML^{2}T^{-2}$), tiempo (fundamental).

Son fundamentales: masa, temperatura, intensidad de corriente y tiempo.

**Respuesta: 4 (C).** La alternativa B sale de contar la fuerza como fundamental, error muy común.
@fast
Descarta lo que tenga fórmula: fuerza ($ma$), velocidad ($d/t$) y energía ($Fd$). Quedan $7 - 3 = 4$.

@ejercicio
id: f1-dimensional-e02
nivel: 1
@q
Un bus interprovincial viaja de Huancayo a Lima con una rapidez constante de $90\ \text{km/h}$. ¿Cuál es su rapidez en m/s?
@opts
A) $324\ \text{m/s}$
B) $25\ \text{m/s}$
C) $9\ \text{m/s}$
D) $250\ \text{m/s}$
E) $1{,}5\ \text{m/s}$
@ans B
@idea
Tarjeta **Prefijos y notación científica**: el prefijo «k» vale $10^{3}$ y una hora tiene 3600 s. El factor de km/h a m/s es $\dfrac{5}{18}$.
@pista
Escribe 1 km como 1000 m y 1 h como 3600 s.
@trad
Esquema: cambia cada unidad por su equivalente en el SI: $1\ \text{km} = 1000\ \text{m}$ y $1\ \text{h} = 3600\ \text{s}$.

$$90\ \frac{\text{km}}{\text{h}} = 90 \cdot \frac{1000\ \text{m}}{3600\ \text{s}} = \frac{90\,000}{3600}\ \frac{\text{m}}{\text{s}} = 25\ \frac{\text{m}}{\text{s}}$$

**Respuesta: $25\ \text{m/s}$ (B).** La alternativa A sale de multiplicar por 3,6 en vez de dividir.
@fast
Multiplica por $\dfrac{5}{18}$: $90 \cdot \dfrac{5}{18} = 5 \cdot 5 = 25$. Control rápido: en m/s el número **siempre** sale menor que en km/h.

@ejercicio
id: f1-dimensional-e03
nivel: 2
diag: si
@q
La energía almacenada en un resorte estirado es $E = \dfrac{1}{2}k x^{2}$, donde $x$ es la deformación (una longitud). Si la ecuación es dimensionalmente correcta, halla la ecuación dimensional de la constante $k$.
@opts
A) $MLT^{-2}$
B) $ML^{2}T^{-2}$
C) $ML^{-1}T^{-2}$
D) $ML^{4}T^{-2}$
E) $MT^{-2}$
@ans E
@idea
Tarjetas **Reglas para operar con dimensiones** y **Ecuación dimensional de las magnitudes derivadas**: el $\tfrac{1}{2}$ es adimensional y la energía es $ML^{2}T^{-2}$. Se despeja $[k]$.
@pista
¿Cuánto vale $\left[\tfrac{1}{2}\right]$? Luego despeja $[k]$ como en una ecuación.
@trad
Esquema: $[E] = ML^{2}T^{-2}$, $\ \left[\tfrac{1}{2}\right] = 1$, $\ [x] = L$.

Plantea la ecuación dimensional:

$$ML^{2}T^{-2} = 1 \cdot [k] \cdot L^{2}$$

Despeja: $[k] = \dfrac{ML^{2}T^{-2}}{L^{2}} = MT^{-2}$.

**Respuesta: $MT^{-2}$ (E).** La alternativa B es la energía (olvidaste dividir) y la D sale de multiplicar por $L^{2}$ en vez de dividir.
@fast
$k$ se mide en N/m: fuerza entre longitud. $\dfrac{MLT^{-2}}{L} = MT^{-2}$.

@ejercicio
id: f1-dimensional-e04
nivel: 2
@q
La fuerza de resistencia del aire sobre un ciclista se modela con $F = A\,v + B\,v^{2}$, donde $F$ es fuerza y $v$ velocidad. Si la ecuación es homogénea, determina $\left[\dfrac{B}{A}\right]$.
@opts
A) $L^{-1}T$
B) $LT^{-1}$
C) $MT^{-1}$
D) $ML^{-1}$
E) $1$
@ans A
@idea
Es una **suma de términos** igualada a una fuerza: **Principio de homogeneidad**. Cada sumando tiene la dimensión de la fuerza.
@pista
Halla $[A]$ con $[Av] = [F]$ y $[B]$ con $[Bv^{2}] = [F]$.
@trad
Esquema: $[F] = MLT^{-2}$ y $[v] = LT^{-1}$.

Primer término: $[A]\,LT^{-1} = MLT^{-2} \Rightarrow [A] = MT^{-1}$.

Segundo término: $[B]\,L^{2}T^{-2} = MLT^{-2} \Rightarrow [B] = ML^{-1}$.

Divide:

$$\left[\frac{B}{A}\right] = \frac{ML^{-1}}{MT^{-1}} = L^{-1}T$$

**Respuesta: $L^{-1}T$ (A).** La alternativa B es el cociente al revés, $A/B$.
@fast
Como $Av$ y $Bv^{2}$ tienen la misma dimensión, $[A] = [B]\,[v]$. Entonces $\left[\dfrac{B}{A}\right] = \dfrac{1}{[v]} = \dfrac{1}{LT^{-1}} = L^{-1}T$. Sin tocar la fuerza.

@ejercicio
id: f1-dimensional-e05
nivel: 2
@q
La rapidez $v$ de una onda en una cuerda tensa depende solo de la tensión $F$ (una fuerza) y de la densidad lineal $\mu$ de la cuerda (masa por unidad de longitud, en kg/m). Si $k$ es una constante numérica, ¿cuál es la fórmula de $v$?
@opts
A) $v = k\sqrt{F\mu}$
B) $v = k\,\dfrac{F}{\mu}$
C) $v = k\sqrt{\dfrac{\mu}{F}}$
D) $v = k\sqrt{\dfrac{F}{\mu}}$
E) $v = kF\mu^{2}$
@ans D
@idea
«Depende solo de $F$ y de $\mu$» delata una **fórmula empírica**: se escribe $v = k\,F^{x}\mu^{y}$ y se igualan exponentes (tarjeta **Fórmulas físicas por análisis dimensional**).
@pista
$[\mu] = ML^{-1}$. Iguala primero los exponentes de $M$ y de $T$.
@trad
Esquema: $v = k\,F^{x}\,\mu^{y}$, con $[v] = LT^{-1}$, $\ [F] = MLT^{-2}$, $\ [\mu] = ML^{-1}$.

$$LT^{-1} = (MLT^{-2})^{x}\,(ML^{-1})^{y} = M^{x+y}\,L^{x-y}\,T^{-2x}$$

Iguala exponentes. $T$: $-2x = -1 \Rightarrow x = \tfrac{1}{2}$. $\ M$: $x + y = 0 \Rightarrow y = -\tfrac{1}{2}$. $\ L$: $x - y = \tfrac{1}{2} + \tfrac{1}{2} = 1$ ✓.

$$v = k\,F^{1/2}\,\mu^{-1/2} = k\sqrt{\frac{F}{\mu}}$$

**Respuesta: $v = k\sqrt{\dfrac{F}{\mu}}$ (D).**
@fast
Descarta por la masa: $v$ no tiene $M$, así que $F$ y $\mu$ deben ir con exponentes opuestos (uno arriba y otro abajo). Quedan B, C y D. Prueba D: $\dfrac{F}{\mu} = \dfrac{MLT^{-2}}{ML^{-1}} = L^{2}T^{-2}$, y su raíz es $LT^{-1}$ ✓.

@ejercicio
id: f1-dimensional-e06
nivel: 2
@q
Indica el valor de verdad (V) o falsedad (F) de las proposiciones:

I. $[\operatorname{sen} 37^\circ] = 1$.

II. Si $A$ y $B$ son longitudes, entonces $[A + B] = 2L$.

III. El joule por metro cúbico (J/m³) es una unidad de presión.
@opts
A) VVV
B) VFV
C) FFV
D) VFF
E) FVV
@ans B
@idea
Se usan las **Reglas para operar con dimensiones** (I y II) y la tabla de **Ecuación dimensional de las magnitudes derivadas** (III).
@trad
I. El seno de un ángulo es un número (aquí 0,6): su dimensión es 1. **Verdadera.**

II. Dos longitudes sumadas dan otra longitud: $[A + B] = L$. «$2L$» no existe en análisis dimensional. **Falsa.**

III. $\left[\dfrac{\text{J}}{\text{m}^{3}}\right] = \dfrac{ML^{2}T^{-2}}{L^{3}} = ML^{-1}T^{-2}$, que es la dimensión de la presión. **Verdadera.**

**Respuesta: VFV (B).**
@fast
II es falsa sin pensar mucho (no existe $2L$): descarta A y E. I es verdadera: descarta C. Entre B y D decide III con unidades: $\dfrac{\text{J}}{\text{m}^{3}} = \dfrac{\text{N} \cdot \text{m}}{\text{m}^{3}} = \dfrac{\text{N}}{\text{m}^{2}} = \text{Pa}$. Es B.

@ejercicio
id: f1-dimensional-e07
nivel: 3
@q
La siguiente ecuación, que relaciona la presión $P$ y la densidad $\rho$ de un fluido con su velocidad $v$ y la aceleración de la gravedad $g$, es dimensionalmente correcta:

$$\frac{P}{\rho} + \frac{v^{2}}{x} + g\,y = C$$

Halla $[x\,y]$.
@opts
A) $L$
B) $L^{2}$
C) $1$
D) $LT^{-1}$
E) $L^{-1}$
@ans A
@idea
Tres sumandos y una constante: **Principio de homogeneidad**. El término que se puede calcular completo, $\dfrac{P}{\rho}$, da la dimensión de todos los demás.
@pista
Calcula primero $\left[\dfrac{P}{\rho}\right]$ con la tabla de dimensiones.
@trad
Esquema: $[P] = ML^{-1}T^{-2}$, $\ [\rho] = ML^{-3}$, $\ [v] = LT^{-1}$, $\ [g] = LT^{-2}$.

Término conocido:

$$\left[\frac{P}{\rho}\right] = \frac{ML^{-1}T^{-2}}{ML^{-3}} = L^{2}T^{-2}$$

Segundo término: $\dfrac{L^{2}T^{-2}}{[x]} = L^{2}T^{-2} \Rightarrow [x] = 1$ ($x$ es un número).

Tercer término: $LT^{-2}\,[y] = L^{2}T^{-2} \Rightarrow [y] = L$ ($y$ es una altura).

Multiplica: $[x\,y] = 1 \cdot L = L$.

**Respuesta: $L$ (A).** La alternativa C es solo $[x]$, y la B sale de creer que $x$ también es una longitud.
@fast
Reconoce la ecuación de Bernoulli: $\dfrac{P}{\rho} + \dfrac{v^{2}}{2} + gh = \text{cte}$. Entonces $x = 2$ (un número) e $y = h$ (una altura): $[xy] = L$.

@ejercicio
id: f1-dimensional-e08
nivel: 3
@q
La potencia $P$ que necesita el motor de una hélice depende solo de la densidad del aire $\rho$, del radio $r$ de la hélice y de su velocidad angular $\omega$ (en rad/s). Si $k$ es una constante numérica, ¿cuál es la fórmula de $P$?
@opts
A) $P = k\rho\,r^{3}\omega^{5}$
B) $P = k\rho^{2}r^{5}\omega^{3}$
C) $P = k\rho\,r^{5}\omega^{3}$
D) $P = k\rho\,r^{2}\omega^{3}$
E) $P = k\rho\,r^{5}\omega^{2}$
@ans C
@idea
«Depende solo de…» indica una **fórmula empírica** $P = k\,\rho^{x}r^{y}\omega^{z}$ (tarjeta **Fórmulas físicas por análisis dimensional**). Recuerda que el radián es adimensional: $[\omega] = T^{-1}$.
@pista
$[P] = ML^{2}T^{-3}$. ¿Qué factor es el único que tiene $M$? ¿Y el único que tiene $T$?
@trad
Esquema: $P = k\,\rho^{x}\,r^{y}\,\omega^{z}$, con $[P] = ML^{2}T^{-3}$, $\ [\rho] = ML^{-3}$, $\ [r] = L$, $\ [\omega] = T^{-1}$.

$$ML^{2}T^{-3} = (ML^{-3})^{x}\,L^{y}\,(T^{-1})^{z} = M^{x}\,L^{-3x+y}\,T^{-z}$$

Iguala exponentes. $M$: $x = 1$. $\ T$: $-z = -3 \Rightarrow z = 3$. $\ L$: $-3(1) + y = 2 \Rightarrow y = 5$.

$$P = k\,\rho\,r^{5}\,\omega^{3}$$

**Respuesta: $P = k\rho\,r^{5}\omega^{3}$ (C).** La alternativa D sale de olvidar el $L^{-3}$ de la densidad al igualar los exponentes de $L$.
@fast
Solo $\rho$ tiene $M$ (exponente 1) y solo $\omega$ tiene $T$ (exponente 3): descarta B y E. Para $L$: necesitas $L^{2}$ y la densidad aporta $L^{-3}$, así que $r$ debe aportar $L^{5}$. Es C.
