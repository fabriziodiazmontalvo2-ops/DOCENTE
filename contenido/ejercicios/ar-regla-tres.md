@ejercicio
id: ar-regla-tres-r01
tema: ar-regla-tres
nivel: 3
@q
Seis costureras hacen 90 polos en 5 días, trabajando 8 horas diarias. ¿Cuántas costureras del mismo rendimiento se necesitan para hacer 162 polos en 6 días, trabajando 9 horas diarias?
@opts
A) 6
B) 8
C) 9
D) 10
E) 12
@ans B
@idea
Se aplica **Obras: la constante obreros·días·horas**: costureras, días y horas van arriba (lo que trabaja) y los polos abajo (lo que se hace).
@pista
Iguala $\dfrac{\text{costureras}\cdot\text{días}\cdot\text{horas}}{\text{polos}}$ en los dos casos.
@trad
$$\frac{6 \cdot 5 \cdot 8}{90} = \frac{x \cdot 6 \cdot 9}{162}$$

Lado izquierdo: $\dfrac{240}{90} = \dfrac{8}{3}$. Lado derecho: $\dfrac{54x}{162} = \dfrac{x}{3}$.

Entonces $\dfrac{x}{3} = \dfrac{8}{3}$ y $x = 8$.

**Respuesta: 8 (B).**
@fast
Compara cada magnitud con $x$ (método de las rayas): $x = 6 \cdot \dfrac{162}{90}\ (\text{polos, DP}) \cdot \dfrac{5}{6}\ (\text{días, IP}) \cdot \dfrac{8}{9}\ (\text{horas, IP}) = 6 \cdot 1{,}8 \cdot \dfrac{5}{6} \cdot \dfrac{8}{9} = 8$.

@ejercicio
id: ar-regla-tres-r02
tema: ar-regla-tres
nivel: 5
@q
En Lima, 18 obreros que trabajan 8 horas diarias hacen 480 m de zanja en 12 días. En Huancayo, por la altura, cada obrero rinde 25 % menos. ¿En cuántos días harán 600 m de zanja 24 obreros que trabajan 6 horas diarias?
@opts
A) 15
B) 16
C) 18
D) 20
E) 25
@ans D
@idea
Se aplica **Eficiencias distintas** dentro de **Obras: la constante obreros·días·horas**: la eficiencia va arriba junto con los obreros. Rendir 25 % menos es una eficiencia de $0{,}75$ respecto a Lima.
@pista
En Lima la eficiencia es 1; en Huancayo es $0{,}75$.
@trad
Caso Lima: $\dfrac{18 \cdot 12 \cdot 8 \cdot 1}{480} = \dfrac{1\,728}{480} = 3{,}6$.

Caso Huancayo: $\dfrac{24 \cdot x \cdot 6 \cdot 0{,}75}{600} = \dfrac{108x}{600}$.

$\dfrac{108x}{600} = 3{,}6 \Rightarrow 108x = 2\,160 \Rightarrow x = 20$.

**Respuesta: 20 días (D).** La trampa 15 sale de olvidar la eficiencia.
@fast
Con eficiencia 1 saldrían 15 días (cuenta en el lugar de $x$ sin el 0,75). Como cada obrero rinde $\dfrac{3}{4}$, el tiempo se multiplica por $\dfrac{4}{3}$: $15 \cdot \dfrac{4}{3} = 20$.

@ejercicio
id: ar-regla-tres-r03
tema: ar-regla-tres
nivel: 6
@q
Veinte obreros, trabajando 6 horas diarias, se comprometen a terminar una obra en 24 días. A los 4 días de trabajo, el cliente amplía la obra en $\dfrac{1}{4}$ de la obra original, sin cambiar el plazo ni las horas diarias. Para cumplir, se contratan obreros que rinden el doble que los iniciales. ¿Cuántos obreros nuevos se contratan?
@opts
A) 3
B) 4
C) 5
D) 6
E) 7
@ans A
@idea
Se combinan **Cambio de personal a mitad de obra** y **Eficiencias distintas**. Se mide todo en «obrero·hora·día» de un obrero inicial: la obra ampliada pide más trabajo y cada obrero nuevo cuenta como 2.
@pista
Calcula cuánto trabajo total hay ahora y cuánto ya se hizo en los 4 primeros días.
@trad
Obra original: $20 \cdot 6 \cdot 24 = 2\,880$ unidades. Obra ampliada: $2\,880 \cdot \dfrac{5}{4} = 3\,600$.

Ya hecho en 4 días: $20 \cdot 6 \cdot 4 = 480$. Falta: $3\,600 - 480 = 3\,120$.

Quedan $24 - 4 = 20$ días con 6 horas diarias: se necesita una «fuerza» de $\dfrac{3\,120}{6 \cdot 20} = 26$ obreros iniciales.

Los 20 iniciales aportan 20. Faltan 6, y cada nuevo cuenta como 2: $\dfrac{6}{2} = 3$ obreros.

Comprobación: $(20 + 2\cdot 3) \cdot 6 \cdot 20 = 26 \cdot 120 = 3\,120$ ✓.

**Respuesta: 3 (A).** La trampa 6 olvida que los nuevos rinden el doble.
@fast
Obrero·día·hora son ahora $\dfrac{5}{4}$ de lo previsto: la obra pedía $20$ obreros todo el plazo, pide $25$ en el plazo completo. Pero los 4 días ya trabajados fueron con 20, así que en los 20 días restantes hace falta: $25 \cdot 24 - 20 \cdot 4 = 520$ obrero·día, o $\dfrac{520}{20} = 26$ obreros iniciales. Faltan 6, que son 3 obreros dobles.

@ejercicio
id: ar-regla-tres-r04
tema: ar-regla-tres
nivel: 6
@q
Un obrero A haría solo una obra en 12 días y un obrero B la haría solo en 24 días. Trabajan por turnos: A trabaja 2 días seguidos, luego B trabaja 1 día, y así sucesivamente, empezando por A. ¿En cuántos días, contados desde el inicio, se termina la obra?
@opts
A) 12
B) 14
C) 15
D) 16
E) 18
@ans B
@idea
Se aplica **Eficiencias distintas** con rapideces ($\dfrac{1}{\text{días}}$). Como no trabajan juntos sino por turnos, se calcula la obra por ciclo de 3 días y se revisa con cuidado el último ciclo, que puede quedar incompleto.
@pista
Toma la obra como 24 unidades: A hace 2 por día y B hace 1 por día.
@trad
Con la obra de 24 unidades: A hace $2$ por día y B hace $1$ por día.

Un ciclo (2 días de A y 1 de B, 3 días) produce $2 + 2 + 1 = 5$ unidades.

Después de 4 ciclos (12 días) hay $4 \cdot 5 = 20$ unidades. Faltan 4.

Sigue A: el día 13 hace 2 (quedan 2) y el día 14 hace 2 (quedan 0). La obra termina al final del día 14, antes de que B vuelva a trabajar.

**Respuesta: 14 días (B).** La trampa 15 viene de promediar $24 \div 5 \cdot 3 = 14{,}4$ y redondear hacia arriba.
@fast
Ciclos completos: $24 \div 5 = 4$ ciclos (20 unidades en 12 días). Las 4 unidades que faltan las hace A en 2 días porque es su turno: $12 + 2 = 14$.
