@ejercicio
id: ge-espacio-r01
tema: ge-espacio
nivel: 3
@q
El triángulo $ABC$ es equilátero, de lado 6 cm, y está en un plano $\alpha$. Desde $A$ se levanta la perpendicular $PA$ al plano, con $PA = 3$ cm. ¿Cuál es la distancia de $P$ al lado $BC$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[3.5,2.2],"H":[4.75,1.1],"P":[0,4]},"seg":[["A","B"],["B","C"],["C","A"],["P","A"],["A","H"],["P","H","accent"]],"fill":[["A","B","C"]],"dots":["H"],"len":[["P","A","3"]],"w":300}
@opts
A) $3\sqrt{2}$
B) $3\sqrt{5}$
C) 6
D) $3\sqrt{3}$
E) 9
@ans C
@idea
Tarjeta «Recta perpendicular a un plano y teorema de las tres perpendiculares»: $PA \perp \alpha$ y $AH \perp BC$ (con $H$ el punto medio de $BC$) implican $PH \perp BC$. La distancia pedida es $PH$, y $AH$ es la altura del triángulo equilátero.
@pista
Halla primero la altura $AH$ del triángulo equilátero.
@trad
Altura del triángulo equilátero de lado 6: $AH = \dfrac{6\sqrt{3}}{2} = 3\sqrt{3}$.

Como $AH \perp BC$ y $PA \perp \alpha$, por el teorema de las tres perpendiculares $PH \perp BC$.

En el triángulo $PAH$, recto en $A$:

$$PH = \sqrt{PA^2 + AH^2} = \sqrt{9 + 27} = \sqrt{36} = 6$$

**Respuesta: 6 cm (C).** El $3\sqrt{5}$ sale de usar $AB = 6$ en lugar de la altura, y el $3\sqrt{3}$ es solo $AH$.
@fast
Con $PA = 3$ y $AH = 3\sqrt{3}$, el triángulo $PAH$ tiene catetos $3$ y $3\sqrt{3}$: es un triángulo $30^\circ$-$60^\circ$-$90^\circ$ de lados $3$, $3\sqrt{3}$ y $6$. La hipotenusa es el doble del cateto menor: $2 \cdot 3 = 6$.

@ejercicio
id: ge-espacio-r02
tema: ge-espacio
nivel: 5
@q
Un balón de fútbol tradicional está formado por 12 pentágonos y 20 hexágonos regulares que se unen en un poliedro convexo. ¿Cuántos vértices tiene?
@opts
A) 60
B) 90
C) 62
D) 72
E) 56
@ans A
@idea
Tarjeta «Poliedros convexos y teorema de Euler»: cada arista pertenece a dos caras, así que $A = \dfrac{\text{suma de lados de las caras}}{2}$. Con $A$ y $C$ conocidos, $C + V = A + 2$ da los vértices.
@pista
Cuenta primero los lados totales: $12 \cdot 5 + 20 \cdot 6$.
@trad
Caras: $C = 12 + 20 = 32$.

Suma de lados de todas las caras: $12 \cdot 5 + 20 \cdot 6 = 60 + 120 = 180$. Cada arista se cuenta dos veces:

$$A = \frac{180}{2} = 90$$

Euler: $C + V = A + 2 \Rightarrow 32 + V = 92 \Rightarrow V = 60$.

**Respuesta: 60 (A).** El 90 es el número de aristas.
@fast
Comprobación: en cada vértice concurren 3 caras (un pentágono y dos hexágonos), luego 3 aristas, y la suma de grados de los vértices es $3V = 2A$. Con $A = 90$: $V = 60$. Ambos caminos coinciden.

@ejercicio
id: ge-espacio-r03
tema: ge-espacio
nivel: 6
@q
Un triángulo rectángulo de catetos 6 cm y 8 cm gira alrededor de su hipotenusa. ¿Cuál es el volumen del sólido generado?
@opts
A) $96\pi$
B) $128\pi$
C) $48\pi$
D) $76{,}8\pi$
E) $38{,}4\pi$
@ans D
@idea
Tarjeta «Teorema de Pappus-Guldin»: $V = 2\pi d \cdot S$. El eje es la hipotenusa, así que $d$ es la distancia del centroide del triángulo a ese lado: un tercio de la altura relativa a la hipotenusa.
@pista
La altura relativa a la hipotenusa es $\dfrac{6 \cdot 8}{10}$.
@trad
Hipotenusa: $\sqrt{36 + 64} = 10$. Área: $S = \dfrac{6 \cdot 8}{2} = 24$.

Altura sobre la hipotenusa: $h = \dfrac{2S}{10} = \dfrac{48}{10} = 4{,}8$.

El centroide está a un tercio de la altura, medido desde el lado: $d = \dfrac{4{,}8}{3} = 1{,}6$.

$$V = 2\pi \cdot 1{,}6 \cdot 24 = 76{,}8\pi$$

**Respuesta: $76{,}8\pi$ cm³ (D).** Las alternativas $96\pi$ y $128\pi$ son los volúmenes de girar alrededor de un cateto (conos de radio 8 y de radio 6).
@fast
Comprobación sin Pappus: el sólido son dos conos unidos por la base, de radio $4{,}8$ y alturas que suman 10. $V = \dfrac{1}{3}\pi (4{,}8)^2 \cdot 10 = \dfrac{1}{3}\pi \cdot 230{,}4 = 76{,}8\pi$. Los dos caminos coinciden.

@ejercicio
id: ge-espacio-r04
tema: ge-espacio
nivel: 6
@q
Un tronco de cono circular recto está circunscrito a una esfera: la esfera toca a las dos bases y a la superficie lateral. Si los radios de las bases miden 9 cm y 4 cm, calcula el volumen del tronco.

@fig {"t":"geo","pts":{"A":[-9,0],"B":[9,0],"C":[4,12],"D":[-4,12],"O":[0,6]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"circ":[{"c":"O","r":6}],"len":[["A","B","18"],["D","C","8"]],"cap":"Sección por el eje: un trapecio isósceles con una circunferencia inscrita (las medidas son los diámetros 2R y 2r).","w":300}
@opts
A) $468\pi$
B) $532\pi$
C) $1\,596\pi$
D) $399\pi$
E) $\dfrac{1\,729\pi}{3}$
@ans B
@idea
Dos ideas de la lección y de Circunferencia: la sección por el eje es un trapecio isósceles circunscrito a un círculo, así que por el teorema de Pitot las bases suman lo mismo que los lados no paralelos: $2R + 2r = 2g$, o sea $g = R + r$. Luego, en la tarjeta «Troncos de pirámide, de prisma y de cono», $g^2 = h^2 + (R - r)^2$ da la altura.
@pista
Halla la generatriz con la propiedad del cuadrilátero circunscrito y después la altura con Pitágoras.
@trad
Pitot en el trapecio axial: $AB + CD = AD + BC$, es decir $2(9) + 2(4) = 2g$. Entonces $g = 13$.

Altura: $h = \sqrt{g^2 - (R - r)^2} = \sqrt{169 - 25} = \sqrt{144} = 12$.

$$V = \frac{\pi h}{3}\left(R^2 + Rr + r^2\right) = \frac{\pi \cdot 12}{3}\left(81 + 36 + 16\right) = 4\pi \cdot 133 = 532\pi$$

**Respuesta: $532\pi$ cm³ (B).** El $1\,596\pi$ olvida el factor $\dfrac{1}{3}$; el $\dfrac{1\,729\pi}{3}$ usa $h = g = 13$.
@fast
Para un tronco circunscrito a una esfera, $g = R + r = 13$ y el radio de la esfera es $\sqrt{Rr} = 6$, así que $h = 2\sqrt{Rr} = 12$ (el diámetro de la esfera). Luego $\dfrac{12}{3} = 4$ y $81 + 36 + 16 = 133$: $4 \cdot 133 = 532$.
