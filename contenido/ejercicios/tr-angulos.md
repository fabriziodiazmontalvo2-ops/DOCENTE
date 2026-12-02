@ejercicio
id: tr-angulos-r01
tema: tr-angulos
nivel: 3
@q
Un ángulo mide $(3x + 6)^\circ$ y, expresado en grados centesimales, mide $(4x)^g$. ¿Cuánto mide el ángulo en radianes?
@opts
A) $\dfrac{\pi}{6}$
B) $\dfrac{\pi}{4}$
C) $\dfrac{\pi}{5}$
D) $\dfrac{\pi}{10}$
E) $\dfrac{2\pi}{5}$
@ans C
@idea
Tarjeta «Conversión entre sistemas»: un mismo ángulo cumple $\dfrac{S}{9} = \dfrac{C}{10} = \dfrac{R}{\pi/20}$. El enunciado da el mismo ángulo en grados y en centesimales, así que se igualan $\dfrac{S}{9}$ y $\dfrac{C}{10}$ para hallar $x$.
@pista
Aquí $S = 3x + 6$ y $C = 4x$. Plantea $\dfrac{S}{9} = \dfrac{C}{10}$.
@trad
Como es el mismo ángulo: $\dfrac{3x + 6}{9} = \dfrac{4x}{10}$.

Multiplica en aspa: $10(3x + 6) = 9\cdot 4x$, es decir $30x + 60 = 36x$, de donde $x = 10$.

Entonces $S = 3(10) + 6 = 36$ y $C = 40$; el ángulo mide $36^\circ$.

En radianes: $36\cdot\dfrac{\pi}{180} = \dfrac{\pi}{5}$.

**Respuesta: $\dfrac{\pi}{5}$ (C).**
@fast
Con $S = 9k$ y $C = 10k$: $10k = 4x$ y $9k = 3x + 6$. Eliminando $k$ sale $x = 10$, luego $C = 40 \Rightarrow k = 4$ y $R = \dfrac{\pi k}{20} = \dfrac{4\pi}{20} = \dfrac{\pi}{5}$. **Respuesta: $\dfrac{\pi}{5}$ (C).**

@ejercicio
id: tr-angulos-r02
tema: tr-angulos
nivel: 5
@q
Un sector circular tiene un área de $24\ \text{cm}^2$ y un perímetro de $20$ cm. Si su ángulo central mide menos de $2$ radianes, ¿cuánto mide ese ángulo en radianes?
@opts
A) $3$
B) $\dfrac{4}{3}$
C) $\dfrac{3}{2}$
D) $\dfrac{2}{3}$
E) $\dfrac{6}{5}$
@ans B
@idea
Tarjetas «Longitud de arco» y «Área del sector circular»: $L = \theta r$ y $A = \dfrac{L\,r}{2}$. El perímetro del sector es $2r + L$; con área y perímetro se arma un sistema en $r$ y $L$, que da dos soluciones y el dato «menor que 2 rad» elige una.
@pista
De $A = \dfrac{Lr}{2}$ sale $Lr = 48$; de $2r + L = 20$ sale $L = 20 - 2r$.
@trad
Área: $\dfrac{L\,r}{2} = 24 \Rightarrow L\,r = 48$. Perímetro: $2r + L = 20 \Rightarrow L = 20 - 2r$.

Reemplaza: $r(20 - 2r) = 48 \Rightarrow r^2 - 10r + 24 = 0 \Rightarrow (r - 4)(r - 6) = 0$.

- Si $r = 4$: $L = 12$ y $\theta = \dfrac{L}{r} = 3$ rad (no cumple $\theta < 2$).
- Si $r = 6$: $L = 8$ y $\theta = \dfrac{8}{6} = \dfrac{4}{3}$ rad (cumple).

**Respuesta: $\dfrac{4}{3}$ (B).**
@fast
Busca dos números $r$ y $L$ con $rL = 48$ y $2r + L = 20$: prueba $r = 6, L = 8$ ($48$ y $12 + 8 = 20$) y $r = 4, L = 12$ ($48$ y $8 + 12 = 20$). Los dos sirven, y $\theta = L/r$ da $\dfrac{4}{3}$ y $3$; solo $\dfrac{4}{3}$ es menor que $2$. **Respuesta: $\dfrac{4}{3}$ (B).**

@ejercicio
id: tr-angulos-r03
tema: tr-angulos
nivel: 6
@q
Una moneda de $2$ cm de radio rueda sin resbalar por el borde **exterior** de un arco circular fijo de $6$ cm de radio y $120^\circ$ de ángulo central, desde la posición en que su centro es $P$ hasta la posición en que su centro es $Q$ (la moneda siempre toca al arco). ¿Cuántas vueltas da la moneda sobre sí misma?

@fig {"t":"geo","pts":{"O":[0,0],"P":[8,0],"Q":[-4,6.928],"_A":[6,0],"_B":[-3,5.196]},"seg":[["O","P","dash"],["O","Q","dash"]],"circ":[{"c":"O","r":6},{"c":"P","r":2},{"c":"Q","r":2}],"ang":[{"v":"O","a":"P","b":"Q","t":"120°"}],"len":[["O","_A","6"],["_A","P","2"]],"w":300}
@opts
A) $1$
B) $\dfrac{2}{3}$
C) $2$
D) $\dfrac{5}{3}$
E) $\dfrac{4}{3}$
@ans E
@idea
Tarjetas «Longitud de arco» y «Ruedas: número de vueltas»: el número de vueltas es $\dfrac{\text{camino recorrido}}{2\pi r}$, pero el camino que se debe medir es el de **su centro**, no el del punto de contacto. Al rodar por fuera del arco, el centro de la moneda describe un arco de radio $6 + 2 = 8$.
@pista
El centro de la moneda va de $P$ a $Q$ sobre un arco de radio $8$ y ángulo $120^\circ$.
@trad
El centro recorre un arco de radio $R + r = 6 + 2 = 8$ cm y ángulo $120^\circ = \dfrac{2\pi}{3}$ rad:

$$L = 8\cdot\dfrac{2\pi}{3} = \dfrac{16\pi}{3}\ \text{cm}$$

Cada vuelta de la moneda avanza su centro $2\pi r = 2\pi(2) = 4\pi$ cm, luego

$$\text{vueltas} = \dfrac{16\pi/3}{4\pi} = \dfrac{4}{3}$$

El error típico es medir solo el arco fijo: $6\cdot\dfrac{2\pi}{3} = 4\pi$ y dar $1$ vuelta (A); eso olvida que la moneda también gira por el contorno.

**Respuesta: $\dfrac{4}{3}$ (E).**
@fast
Por fuera: vueltas $= \dfrac{R + r}{r}\cdot\dfrac{\theta}{2\pi} = \dfrac{8}{2}\cdot\dfrac{1}{3} = \dfrac{4}{3}$, porque $120^\circ$ es un tercio de vuelta. **Respuesta: $\dfrac{4}{3}$ (E).**

@ejercicio
id: tr-angulos-r04
tema: tr-angulos
nivel: 6
@q
El radio de un sector circular aumenta en $25\,\%$ y, al mismo tiempo, su ángulo central disminuye en $20\,\%$. ¿Cómo varía el área del sector?
@opts
A) Aumenta $25\,\%$
B) Aumenta $56{,}25\,\%$
C) Disminuye $5\,\%$
D) Aumenta $5\,\%$
E) No varía
@ans A
@idea
Tarjeta «Área del sector circular»: $A = \dfrac{1}{2}\theta r^2$. El área es proporcional a $\theta$ y al **cuadrado** de $r$; los porcentajes del enunciado se convierten en factores multiplicativos ($1{,}25$ y $0{,}8$), no se suman.
@pista
Radio nuevo $= 1{,}25\,r$; ángulo nuevo $= 0{,}8\,\theta$. El radio entra al cuadrado.
@trad
Área inicial: $A = \dfrac{1}{2}\theta r^2$.

Área final: $A' = \dfrac{1}{2}(0{,}8\,\theta)(1{,}25\,r)^2 = \dfrac{1}{2}\theta r^2\cdot 0{,}8\cdot 1{,}5625 = 1{,}25\,A$.

El área queda multiplicada por $1{,}25$: aumenta $25\,\%$.

Los distractores: $56{,}25\,\%$ olvida el cambio del ángulo; $5\,\%$ sale de sumar $+25 - 20$.

**Respuesta: aumenta $25\,\%$ (A).**
@fast
Factor $= 0{,}8\cdot(1{,}25)^2 = \dfrac{4}{5}\cdot\dfrac{25}{16} = \dfrac{5}{4}$. (La longitud de arco $\theta r$ quedaría $0{,}8\cdot 1{,}25 = 1$: no varía; por eso el área, que es $\dfrac{L\,r}{2}$, solo cambia por el radio: $+25\,\%$.) **Respuesta: aumenta $25\,\%$ (A).**
