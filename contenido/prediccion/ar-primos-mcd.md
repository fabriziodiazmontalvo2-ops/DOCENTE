@ejercicio
id: ar-primos-mcd-p01
tema: ar-primos-mcd
nivel: 4
pred: 2027-I
@q
Del terminal terrestre de Huancayo salen buses a Lima cada 20 minutos, a Huancavelica cada 45 minutos y a Satipo cada 1 hora con 12 minutos. Si a las 5:30 a. m. salieron juntos los tres buses, ¿a qué hora volverán a salir juntos por segunda vez, sin contar la salida de las 5:30 a. m.?
@opts
A) 11:30 a. m.
B) 2:30 p. m.
C) 5:30 p. m.
D) 11:30 p. m.
E) 8:30 p. m.
@ans C
@idea
Los tres buses vuelven a coincidir cada vez que pasa un tiempo que es **múltiplo común** de 20, 45 y 72 minutos; la primera coincidencia ocurre al cumplirse el **MCM**. La «segunda vez» ocurre al pasar el doble del MCM.
@pista
Pasa 1 h 12 min a minutos y descompón 20, 45 y 72 en factores primos.
@trad
Expresa los tiempos en minutos: 20, 45 y $60 + 12 = 72$.

Descompón: $20 = 2^2 \cdot 5$, $45 = 3^2 \cdot 5$ y $72 = 2^3 \cdot 3^2$.

El MCM toma cada primo con su mayor exponente:

$$\text{MCM} = 2^3 \cdot 3^2 \cdot 5 = 360 \text{ min} = 6 \text{ h}$$

Los buses salen juntos cada 6 horas: la primera vez a las $5{:}30 + 6 = 11{:}30$ a. m. y la segunda vez a las $11{:}30 + 6 = 17{:}30$, es decir, a las 5:30 p. m.

**Respuesta: 5:30 p. m. (C).**
@fast
$\text{MCM}(20, 45, 72) = 360$ min $= 6$ h. Segunda coincidencia: $5{:}30$ a. m. $+ 12$ h $= 5{:}30$ p. m.

@ejercicio
id: ar-primos-mcd-p02
tema: ar-primos-mcd
nivel: 5
pred: 2027-I
@q
Sean $A = 12 \times 18^{n}$ y $B = 12^{n} \times 18$, con $n$ entero positivo. Si el MCD de $A$ y $B$ tiene 64 divisores, ¿cuántos divisores tiene el MCM de $A$ y $B$?
@opts
A) 121
B) 196
C) 169
D) 64
E) 144
@ans E
@idea
Se escriben $A$ y $B$ en su **descomposición canónica**. El **MCD** toma cada primo con su **menor** exponente y el **MCM** con su **mayor** exponente. La cantidad de divisores de $2^\alpha \cdot 3^\beta$ es $(\alpha + 1)(\beta + 1)$.
@pista
$12 = 2^2 \cdot 3$ y $18 = 2 \cdot 3^2$. Escribe $A$ y $B$ como $2^{\ldots} \cdot 3^{\ldots}$ y compara exponentes.
@trad
Descompón: $12 = 2^2 \cdot 3$ y $18 = 2 \cdot 3^2$. Entonces:

$$A = 2^2 \cdot 3 \cdot 2^{n} \cdot 3^{2n} = 2^{n+2} \cdot 3^{2n+1}$$

$$B = 2^{2n} \cdot 3^{n} \cdot 2 \cdot 3^2 = 2^{2n+1} \cdot 3^{n+2}$$

Para $n \ge 1$ se cumple $n + 2 \le 2n + 1$. El MCD toma los menores exponentes: $\text{MCD} = 2^{n+2} \cdot 3^{n+2}$.

Su cantidad de divisores es $(n + 3)(n + 3) = (n+3)^2 = 64$, así que $n + 3 = 8$ y $n = 5$.

El MCM toma los mayores exponentes: $\text{MCM} = 2^{2n+1} \cdot 3^{2n+1} = 2^{11} \cdot 3^{11}$.

Cantidad de divisores del MCM: $(11 + 1)(11 + 1) = 144$.

**Respuesta: 144 (E).**
@fast
El MCD es $6^{n+2}$ y el MCM es $6^{2n+1}$. Divisores del MCD: $(n+3)^2 = 64 \Rightarrow n = 5$. Divisores del MCM: $(2n + 2)^2 = 12^2 = 144$. (Ojo: si cuentas los divisores de $6^{n+2}$ como $(n+2)^2$, sale $n = 6$ y la alternativa trampa 196.)
