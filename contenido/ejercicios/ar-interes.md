@ejercicio
id: ar-interes-r01
tema: ar-interes
nivel: 3
@q
Una comerciante de Huancayo presta S/ 6 000 al 18 % anual con interés simple durante 8 meses. ¿Qué monto recibe al final?
@opts
A) S/ 720
B) S/ 6 480
C) S/ 6 720
D) S/ 6 864
E) S/ 7 080
@ans C
@idea
Se aplica **Tasa y tiempo: usar la misma unidad**: la tasa es anual y el tiempo está en meses, así que 8 meses son $\dfrac{8}{12}$ de año. Luego monto $=$ capital $+$ interés (**Monto, capital y tiempo desconocidos**).
@pista
Convierte 8 meses a años antes de multiplicar.
@trad
Interés: $I = 6\,000 \cdot 0{,}18 \cdot \dfrac{8}{12} = 6\,000 \cdot 0{,}12 = 720$.

Monto: $6\,000 + 720 = 6\,720$.

**Respuesta: S/ 6 720 (C).** La trampa 720 es solo el interés, y 7 080 sale de usar un año completo ($6\,000 + 1\,080$).
@fast
18 % anual es 1,5 % mensual; en 8 meses es 12 %. El monto es $6\,000 \cdot 1{,}12 = 6\,720$.

@ejercicio
id: ar-interes-r02
tema: ar-interes
nivel: 5
@q
Un capital colocado a interés simple al 5 % trimestral se triplica después de cierto tiempo. ¿Cuántos años han transcurrido?
@opts
A) 8
B) 10
C) 12
D) 20
E) 40
@ans B
@idea
Se aplica **Monto, capital y tiempo desconocidos**: triplicarse significa que el interés es el doble del capital (200 %). Con interés simple, el porcentaje ganado crece de forma lineal con el tiempo, y hay que respetar la unidad de la tasa (trimestral).
@pista
Si el monto es el triple, el interés es el doble del capital.
@trad
Interés $= 2C$, es decir, $200\,\%$ del capital.

Cada trimestre se gana $5\,\%$, así que se necesitan $\dfrac{200}{5} = 40$ trimestres.

$40$ trimestres $= \dfrac{40}{4} = 10$ años.

**Respuesta: 10 años (B).** La trampa 40 es la cantidad de trimestres.
@fast
$5\,\%$ trimestral es $20\,\%$ anual. Para ganar $200\,\%$ hacen falta $\dfrac{200}{20} = 10$ años.

@ejercicio
id: ar-interes-r03
tema: ar-interes
nivel: 6
@q
Un capital colocado a interés compuesto con capitalización anual se duplica en 5 años. ¿En cuántos años se hará 8 veces el capital original?
@opts
A) 15
B) 20
C) 25
D) 30
E) 35
@ans A
@idea
Se aplica **Interés compuesto**: el monto es $C(1+r)^t$, así que cada vez que pasa el tiempo en que el capital se duplica, el monto se vuelve a multiplicar por el mismo factor. No hace falta conocer la tasa.
@pista
Escribe 8 como potencia de 2.
@trad
En 5 años el monto se multiplica por 2: $(1+r)^5 = 2$.

Para multiplicar por 8: $(1+r)^t = 8 = 2^3 = \left[(1+r)^5\right]^3 = (1+r)^{15}$.

Entonces $t = 15$ años.

**Respuesta: 15 años (A).** La trampa 35 sale de aplicar interés simple: duplicar en 5 años es ganar $20\,\%$ anual del capital, y ganar 700 % tomaría 35 años.
@fast
Duplica, vuelve a duplicar y duplica otra vez: $2 \to 4 \to 8$ son 3 duplicaciones de 5 años cada una, $3 \cdot 5 = 15$.

@ejercicio
id: ar-interes-r04
tema: ar-interes
nivel: 6
@q
Un capital de S/ 24 000 se divide en dos partes en la razón de 5 a 7. La menor se coloca al 2 % mensual durante 9 meses y la mayor al 12 % anual durante 1 año y 3 meses, ambas con interés simple. ¿Cuál es el interés total?
@opts
A) S/ 3 600
B) S/ 3 780
C) S/ 3 840
D) S/ 3 900
E) S/ 4 200
@ans D
@idea
Se combinan **Interés simple** y **Tasa y tiempo: usar la misma unidad** con el reparto en razón de la tarjeta de razones. Cada parte tiene su propia unidad de tasa y de tiempo: hay que igualarlas en cada caso.
@pista
Primero reparte el capital: $24\,000$ en $5 + 7$ partes.
@trad
Cada parte: $\dfrac{24\,000}{12} = 2\,000$. Las partes son $5 \cdot 2\,000 = 10\,000$ y $7 \cdot 2\,000 = 14\,000$.

Menor: $2\,\%$ mensual durante 9 meses: $I_1 = 10\,000 \cdot 0{,}02 \cdot 9 = 1\,800$.

Mayor: $12\,\%$ anual durante $1{,}25$ años (1 año y 3 meses): $I_2 = 14\,000 \cdot 0{,}12 \cdot 1{,}25 = 2\,100$.

Total: $1\,800 + 2\,100 = 3\,900$.

**Respuesta: S/ 3 900 (D).**
@fast
Pasa todo a porcentajes sobre su capital: la menor gana $2 \cdot 9 = 18\,\%$ y la mayor $12 \cdot 1{,}25 = 15\,\%$. Entonces $0{,}18 \cdot 10\,000 + 0{,}15 \cdot 14\,000 = 1\,800 + 2\,100 = 3\,900$.
