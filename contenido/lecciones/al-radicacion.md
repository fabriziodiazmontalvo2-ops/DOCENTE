@leccion al-radicacion
titulo: Fracciones algebraicas, radicación y racionalización
resumen: Aprenderás a simplificar y operar fracciones algebraicas, a descomponerlas en fracciones parciales, a extraer la raíz cuadrada de un polinomio, a transformar radicales dobles en simples y a racionalizar denominadores.
prerrequisitos: al-factorizacion, al-exponentes

@examen
Este bloque de Álgebra del temario oficial de la UNCP se reconoce por estos modelos:

- **Simplificar o reducir** una fracción o una suma de fracciones: la clave es **factorizar** todo antes de operar.
- **Fracciones parciales:** «descompón $\dfrac{3x+5}{(x+1)(x+2)}$ en $\dfrac{A}{x+1} + \dfrac{B}{x+2}$ y halla $A$ y $B$».
- **Polinomio cuadrado perfecto:** «si $x^4 + 4x^3 + 10x^2 + ax + b$ tiene raíz cuadrada exacta, halla $a$ y $b$».
- **Radicales dobles:** «halla $\sqrt{11 + 6\sqrt{2}}$», casi siempre con un resultado de la forma $\sqrt{a} \pm \sqrt{b}$.
- **Racionalizar:** pasar la raíz del denominador al numerador; con sumas de raíces, con raíces cúbicas, o en sumas que se **telescopan**.

Cuando la pregunta mezcla fracciones con raíces, primero se racionaliza y después se opera.

@teoria Simplificación de fracciones algebraicas
Una **fracción algebraica** es una división de polinomios, $\dfrac{P(x)}{Q(x)}$, con $Q(x) \ne 0$. Se simplifica igual que una fracción numérica: se **factoriza** numerador y denominador y se **cancelan factores iguales** (nunca sumandos).

> **Ejemplo:** $\dfrac{x^2 - 9}{x^2 + x - 6} = \dfrac{(x-3)(x+3)}{(x+3)(x-2)} = \dfrac{x-3}{x-2}$ (se canceló el factor $x+3$).

Factorizaciones que más aparecen: diferencia de cuadrados $a^2 - b^2 = (a-b)(a+b)$, trinomio por aspa simple y suma o diferencia de cubos $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$.

> **Ojo:** $\dfrac{x^2 + 3}{x^2 + 5}$ **no** se simplifica: los $x^2$ son sumandos, no factores. Solo cancelas lo que **multiplica** a todo.

@teoria Operaciones con fracciones algebraicas
- **Producto:** numerador por numerador y denominador por denominador; se factoriza y se simplifica antes.
- **División:** se multiplica por la fracción invertida.
- **Suma y resta:** se factorizan los denominadores y se busca el **MCM**; cada fracción se amplifica hasta tener ese denominador común.

$$\frac{a}{b} \pm \frac{c}{d} = \frac{a \cdot (\text{MCM} \div b) \pm c \cdot (\text{MCM} \div d)}{\text{MCM}}$$

> **Ejemplo:** $\dfrac{1}{x-1} - \dfrac{1}{x+1}$. El MCM es $(x-1)(x+1) = x^2 - 1$. Entonces $\dfrac{(x+1) - (x-1)}{x^2 - 1} = \dfrac{2}{x^2 - 1}$.

> **Truco:** para comprobar una simplificación, reemplaza $x$ por un valor sencillo (2, 3…) en la fracción original y en tu resultado: deben dar el mismo número.

@teoria Fracciones parciales
Es el proceso **inverso** de sumar: una fracción con denominador factorizado se escribe como suma de fracciones más simples.

Para factores lineales distintos:

$$\frac{N(x)}{(x-a)(x-b)} = \frac{A}{x-a} + \frac{B}{x-b}$$

Se calculan $A$ y $B$ con el **método de los ceros**: para hallar $A$, tapas el factor $(x-a)$ y evalúas lo que queda en $x = a$.

> **Ejemplo:** $\dfrac{3x+5}{(x+1)(x+2)} = \dfrac{A}{x+1} + \dfrac{B}{x+2}$.
> $A$: en $x = -1$, $\dfrac{3(-1)+5}{(-1)+2} = \dfrac{2}{1} = 2$.
> $B$: en $x = -2$, $\dfrac{3(-2)+5}{(-2)+1} = \dfrac{-1}{-1} = 1$.
> Comprobación: $2(x+2) + 1(x+1) = 3x + 5$. Correcto.

Si un factor se repite, aparece una fracción por cada potencia: $\dfrac{N(x)}{(x-a)^2(x-b)} = \dfrac{A}{x-a} + \dfrac{B}{(x-a)^2} + \dfrac{C}{x-b}$.

> **Recuerda:** el numerador debe tener grado menor que el denominador. Si no, primero se divide.

@teoria Raíz cuadrada de un polinomio
Un polinomio es **cuadrado perfecto** si es el cuadrado de otro polinomio. La raíz se extrae con un procedimiento parecido al de los números:

1. Ordena el polinomio en forma decreciente.
2. La raíz del primer término es el primer término de la raíz; réstale su cuadrado al polinomio.
3. Duplica la raíz hallada y divide el primer término del resto entre el primer término de ese doble. El cociente es el siguiente término de la raíz.
4. Multiplica (doble de la raíz + nuevo término) por el nuevo término, resta, y repite.

> **Ejemplo:** $\sqrt{x^4 + 4x^3 + 10x^2 + 12x + 9}$.
> Raíz de $x^4$: $x^2$. Resto: $4x^3 + 10x^2 + 12x + 9$.
> Doble de $x^2$ es $2x^2$; $\dfrac{4x^3}{2x^2} = 2x$. Se resta $(2x^2 + 2x)\cdot 2x = 4x^3 + 4x^2$. Resto: $6x^2 + 12x + 9$.
> Doble de $(x^2 + 2x)$ es $2x^2 + 4x$; $\dfrac{6x^2}{2x^2} = 3$. Se resta $(2x^2 + 4x + 3)\cdot 3 = 6x^2 + 12x + 9$. Resto: $0$.
> Raíz: $x^2 + 2x + 3$.

**Atajo:** si sabes que es cuadrado perfecto, escribe la raíz con coeficientes por hallar y compara.
$(x^2 + px + q)^2 = x^4 + 2p\,x^3 + (p^2 + 2q)x^2 + 2pq\,x + q^2$.

> **Ejemplo:** para que $x^4 + 4x^3 + 10x^2 + ax + b$ sea cuadrado perfecto: $2p = 4$ da $p = 2$; $p^2 + 2q = 10$ da $q = 3$; entonces $a = 2pq = 12$ y $b = q^2 = 9$.

@teoria Radicales dobles
Un **radical doble** es una raíz que contiene otra raíz: $\sqrt{A \pm \sqrt{B}}$. Se transforma en **radicales simples** con la fórmula

$$\sqrt{A \pm \sqrt{B}} = \sqrt{\frac{A + C}{2}} \pm \sqrt{\frac{A - C}{2}} \qquad\text{con } C = \sqrt{A^2 - B}$$

Solo conviene si $A^2 - B$ es **cuadrado perfecto** (así $C$ es entero).

> **Ejemplo:** $\sqrt{5 + 2\sqrt{6}}$. Se escribe $2\sqrt{6} = \sqrt{24}$, así $A = 5$, $B = 24$ y $C = \sqrt{25 - 24} = 1$. Entonces $\sqrt{\dfrac{5+1}{2}} + \sqrt{\dfrac{5-1}{2}} = \sqrt{3} + \sqrt{2}$.

**Regla práctica** (sin fórmula): busca dos números $x$ e $y$ con $x + y = A$ y $x \cdot y = \dfrac{B}{4}$ cuando escribes el radical como $A \pm 2\sqrt{xy}$. Entonces $\sqrt{A \pm 2\sqrt{xy}} = \sqrt{x} \pm \sqrt{y}$ (con $x > y$ si el signo es menos).

> **Ejemplo:** $\sqrt{7 - 4\sqrt{3}}$: escribe $4\sqrt{3} = 2\sqrt{12}$. Busca $x + y = 7$ y $xy = 12$: son 4 y 3. Resultado: $\sqrt{4} - \sqrt{3} = 2 - \sqrt{3}$.

> **Ojo:** con el signo menos, la raíz mayor va primero para que el resultado sea positivo. $\sqrt{3 - 2\sqrt{2}} = \sqrt{2} - 1$ y no $1 - \sqrt{2}$.

@teoria Racionalización: monomios y binomios con raíces cuadradas
**Racionalizar** es eliminar las raíces del denominador sin cambiar el valor de la fracción: multiplicas arriba y abajo por un **factor racionalizante**.

| Denominador | Factor racionalizante | Resultado |
|---|---|---|
| $\sqrt{a}$ | $\sqrt{a}$ | $\dfrac{k\sqrt{a}}{a}$ |
| $\sqrt[n]{a^m}$ (con $m < n$) | $\sqrt[n]{a^{\,n-m}}$ | el radicando pasa a ser $a^n$ |
| $\sqrt{a} + \sqrt{b}$ | la **conjugada** $\sqrt{a} - \sqrt{b}$ | denominador $a - b$ |
| $\sqrt{a} - \sqrt{b}$ | la conjugada $\sqrt{a} + \sqrt{b}$ | denominador $a - b$ |

La conjugada funciona por la diferencia de cuadrados: $(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b$.

> **Ejemplo (monomio):** $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$. Con raíz cúbica: $\dfrac{6}{\sqrt[3]{4}}$; como $\sqrt[3]{4} = \sqrt[3]{2^2}$, se multiplica por $\sqrt[3]{2}$: $\dfrac{6\sqrt[3]{2}}{\sqrt[3]{8}} = \dfrac{6\sqrt[3]{2}}{2} = 3\sqrt[3]{2}$.

> **Ejemplo (binomio):** $\dfrac{12}{\sqrt{5} - \sqrt{2}} = \dfrac{12(\sqrt{5} + \sqrt{2})}{5 - 2} = 4(\sqrt{5} + \sqrt{2})$.

> **Ojo:** la conjugada de $\sqrt{a} + \sqrt{b}$ cambia **solo el signo central**. Si el denominador es $3 + \sqrt{2}$, la conjugada es $3 - \sqrt{2}$, y el denominador queda $9 - 2 = 7$.

@teoria Racionalización con raíces cúbicas y suma telescópica
Para $\sqrt[3]{a} \pm \sqrt[3]{b}$ la conjugada no sirve; se usa la identidad de **suma o diferencia de cubos**: $x^3 \pm y^3 = (x \pm y)(x^2 \mp xy + y^2)$ con $x = \sqrt[3]{a}$ e $y = \sqrt[3]{b}$.

| Denominador | Factor racionalizante | Denominador final |
|---|---|---|
| $\sqrt[3]{a} + \sqrt[3]{b}$ | $\sqrt[3]{a^2} - \sqrt[3]{ab} + \sqrt[3]{b^2}$ | $a + b$ |
| $\sqrt[3]{a} - \sqrt[3]{b}$ | $\sqrt[3]{a^2} + \sqrt[3]{ab} + \sqrt[3]{b^2}$ | $a - b$ |

> **Ejemplo:** $\dfrac{5}{\sqrt[3]{3} + \sqrt[3]{2}} = \dfrac{5\left(\sqrt[3]{9} - \sqrt[3]{6} + \sqrt[3]{4}\right)}{3 + 2} = \sqrt[3]{9} - \sqrt[3]{6} + \sqrt[3]{4}$.

**Suma telescópica.** Racionalizar una suma de fracciones con raíces consecutivas hace que los términos se cancelen:

$$\frac{1}{\sqrt{k} + \sqrt{k+1}} = \frac{\sqrt{k+1} - \sqrt{k}}{(k+1) - k} = \sqrt{k+1} - \sqrt{k}$$

> **Ejemplo:** $\dfrac{1}{1 + \sqrt{2}} + \dfrac{1}{\sqrt{2} + \sqrt{3}} + \dfrac{1}{\sqrt{3} + 2} = (\sqrt{2} - 1) + (\sqrt{3} - \sqrt{2}) + (2 - \sqrt{3}) = 2 - 1 = 1$.

@formulas
- Factorización útil: $a^2 - b^2 = (a-b)(a+b)$; $\; a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$.
- Suma de fracciones: se usa el MCM de los denominadores **factorizados**.
- Fracciones parciales: $\dfrac{N}{(x-a)(x-b)} = \dfrac{A}{x-a} + \dfrac{B}{x-b}$; $\; A = \dfrac{N(a)}{a-b}$.
- Cuadrado perfecto: $(x^2 + px + q)^2 = x^4 + 2p\,x^3 + (p^2 + 2q)x^2 + 2pq\,x + q^2$.
- Radical doble: $\sqrt{A \pm \sqrt{B}} = \sqrt{\dfrac{A + C}{2}} \pm \sqrt{\dfrac{A - C}{2}}$, $\; C = \sqrt{A^2 - B}$.
- Forma rápida: $\sqrt{(x + y) \pm 2\sqrt{xy}} = \sqrt{x} \pm \sqrt{y}$.
- Conjugada: $(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b$.
- Cúbicas: $(\sqrt[3]{a} \pm \sqrt[3]{b})(\sqrt[3]{a^2} \mp \sqrt[3]{ab} + \sqrt[3]{b^2}) = a \pm b$.

@errores
- Cancelar sumandos en vez de factores: $\dfrac{x + 3}{x + 5} \ne \dfrac{3}{5}$.
- Restar fracciones sin **cambiar el signo de todo el numerador** de la segunda: $\dfrac{a}{m} - \dfrac{b - c}{m} = \dfrac{a - b + c}{m}$.
- Usar la fórmula de radicales dobles sin escribir primero $2\sqrt{xy}$ como $\sqrt{4xy}$ al calcular $B$.
- Dar la raíz de un radical doble con el signo cambiado (resultado negativo): la raíz cuadrada siempre es positiva.
- Racionalizar $\sqrt[3]{a} + \sqrt[3]{b}$ con la conjugada de cuadrados: no elimina las raíces.
- Al racionalizar, multiplicar solo el denominador y olvidar el numerador.
- Olvidar que las fracciones parciales de un factor repetido necesitan **una fracción por cada potencia**.

@ejemplo De la teoría al ejercicio: restar fracciones
@q
Reduce la expresión $\dfrac{1}{x-2} - \dfrac{4}{x^2-4}$.
@idea
Se aplica la tarjeta **Operaciones con fracciones algebraicas**. El denominador $x^2 - 4$ se factoriza como diferencia de cuadrados y contiene al otro denominador: el MCM es $x^2 - 4$.
@trad
Factoriza: $x^2 - 4 = (x-2)(x+2)$. El MCM es $(x-2)(x+2)$.

Amplifica la primera fracción: $\dfrac{1}{x-2} = \dfrac{x+2}{(x-2)(x+2)}$.

$$\frac{(x+2) - 4}{(x-2)(x+2)} = \frac{x - 2}{(x-2)(x+2)} = \frac{1}{x+2}$$

**Respuesta: $\dfrac{1}{x+2}$.**
@fast
Reemplaza $x = 3$: $\dfrac{1}{1} - \dfrac{4}{5} = \dfrac{1}{5}$. Entre las alternativas, solo $\dfrac{1}{x+2}$ da $\dfrac{1}{5}$ en $x = 3$.

@ejemplo De la teoría al ejercicio: un radical doble
@q
Halla el valor de $\sqrt{14 - 6\sqrt{5}}$.
@idea
Es un radical doble: tarjeta **Radicales dobles**. El detalle clave es que el signo es menos y que $\sqrt{5}$ está multiplicada por 6: se mete el 6 dentro de la raíz.
@trad
Escribe $6\sqrt{5} = \sqrt{36 \cdot 5} = \sqrt{180}$. Entonces $A = 14$, $B = 180$.

$$C = \sqrt{14^2 - 180} = \sqrt{196 - 180} = \sqrt{16} = 4$$

$$\sqrt{14 - 6\sqrt{5}} = \sqrt{\frac{14 + 4}{2}} - \sqrt{\frac{14 - 4}{2}} = \sqrt{9} - \sqrt{5} = 3 - \sqrt{5}$$

Comprobación: $(3 - \sqrt{5})^2 = 9 + 5 - 6\sqrt{5} = 14 - 6\sqrt{5}$.

**Respuesta: $3 - \sqrt{5}$.**
@fast
Como $6\sqrt{5} = 2 \cdot 3\sqrt{5} = 2\sqrt{45}$, el radical es $\sqrt{14 - 2\sqrt{45}}$. Busca dos números con suma 14 y producto 45: son 9 y 5. Entonces $\sqrt{9} - \sqrt{5} = 3 - \sqrt{5}$.

@ejemplo De la teoría al ejercicio: raíces cúbicas en el denominador
@q
Racionaliza $\dfrac{8}{\sqrt[3]{9} - 1}$.
@idea
Denominador con una raíz cúbica menos un número: tarjeta **Racionalización con raíces cúbicas y suma telescópica**. Aquí $\sqrt[3]{a} = \sqrt[3]{9}$ y $\sqrt[3]{b} = 1$, es decir $a = 9$, $b = 1$.
@trad
El factor racionalizante de $\sqrt[3]{a} - \sqrt[3]{b}$ es $\sqrt[3]{a^2} + \sqrt[3]{ab} + \sqrt[3]{b^2} = \sqrt[3]{81} + \sqrt[3]{9} + 1$.

El denominador se convierte en $a - b = 9 - 1 = 8$.

$$\frac{8\left(\sqrt[3]{81} + \sqrt[3]{9} + 1\right)}{8} = \sqrt[3]{81} + \sqrt[3]{9} + 1 = 3\sqrt[3]{3} + \sqrt[3]{9} + 1$$

**Respuesta: $3\sqrt[3]{3} + \sqrt[3]{9} + 1$** (porque $\sqrt[3]{81} = \sqrt[3]{27 \cdot 3} = 3\sqrt[3]{3}$).
@fast
El numerador es 8 y la diferencia $a - b$ también es 8: se cancelan y queda solo el factor racionalizante. En general, cuando el numerador coincide con $a \pm b$, el resultado es directamente el factor.

@ejercicio
id: al-radicacion-e01
nivel: 1
diag: si
@q
Simplifica la fracción $\dfrac{x^2 - 4}{x^2 + x - 6}$.
@opts
A) $\dfrac{x-2}{x+3}$
B) $\dfrac{x+2}{x+3}$
C) $\dfrac{x+2}{x-3}$
D) $\dfrac{2}{3}$
E) $\dfrac{x-4}{x-6}$
@ans B
@idea
Tarjeta **Simplificación de fracciones algebraicas**: se factoriza todo y se cancelan factores. El numerador es diferencia de cuadrados y el denominador se factoriza por aspa simple.
@pista
Busca dos números que sumen 1 y multipliquen $-6$.
@trad
Numerador: $x^2 - 4 = (x-2)(x+2)$.

Denominador: $x^2 + x - 6 = (x+3)(x-2)$.

$$\frac{(x-2)(x+2)}{(x+3)(x-2)} = \frac{x+2}{x+3}$$

**Respuesta: $\dfrac{x+2}{x+3}$ (B).** Las alternativas D y E cancelan sumandos, que es un error.
@fast
Reemplaza $x = 3$: $\dfrac{9-4}{9+3-6} = \dfrac{5}{6}$. Solo la alternativa B da $\dfrac{5}{6}$ en $x = 3$.

@ejercicio
id: al-radicacion-e02
nivel: 1
@q
Racionaliza el denominador de $\dfrac{14}{3 + \sqrt{2}}$.
@opts
A) $6 + 2\sqrt{2}$
B) $42 - 14\sqrt{2}$
C) $3 - \sqrt{2}$
D) $6 - 2\sqrt{2}$
E) $6 - \sqrt{2}$
@ans D
@idea
Tarjeta **Racionalización: monomios y binomios con raíces cuadradas**. El denominador es un binomio: se multiplica arriba y abajo por su conjugada $3 - \sqrt{2}$.
@trad
$$\frac{14}{3 + \sqrt{2}} \cdot \frac{3 - \sqrt{2}}{3 - \sqrt{2}} = \frac{14(3 - \sqrt{2})}{9 - 2} = \frac{14(3 - \sqrt{2})}{7} = 2(3 - \sqrt{2}) = 6 - 2\sqrt{2}$$

**Respuesta: $6 - 2\sqrt{2}$ (D).** La alternativa B olvida dividir entre 7.
@fast
El denominador final es $9 - 2 = 7$, que divide a 14. Queda $2(3 - \sqrt{2})$. Compruebo con decimales: $\dfrac{14}{4{,}414} \approx 3{,}17$ y $6 - 2{,}83 = 3{,}17$.

@ejercicio
id: al-radicacion-e03
nivel: 2
diag: si
@q
Halla el valor de $\sqrt{11 + 6\sqrt{2}}$.
@opts
A) $\sqrt{11} + \sqrt{6}$
B) $2 + 3\sqrt{2}$
C) $3 + \sqrt{2}$
D) $3 - \sqrt{2}$
E) $5 + \sqrt{6}$
@ans C
@idea
Tarjeta **Radicales dobles**. Se mete el 6 dentro de la raíz: $6\sqrt{2} = \sqrt{72}$, así que $A = 11$ y $B = 72$.
@pista
Calcula $C = \sqrt{A^2 - B}$ y comprueba que sea entero.
@trad
$C = \sqrt{11^2 - 72} = \sqrt{121 - 72} = \sqrt{49} = 7$.

$$\sqrt{11 + 6\sqrt{2}} = \sqrt{\frac{11 + 7}{2}} + \sqrt{\frac{11 - 7}{2}} = \sqrt{9} + \sqrt{2} = 3 + \sqrt{2}$$

**Respuesta: $3 + \sqrt{2}$ (C).**
@fast
Eleva al cuadrado las alternativas con el signo correcto: $(3 + \sqrt{2})^2 = 9 + 2 + 6\sqrt{2} = 11 + 6\sqrt{2}$. Coincide. La D tiene el signo contrario.

@ejercicio
id: al-radicacion-e04
nivel: 2
@q
Reduce la expresión $\dfrac{1}{x-1} + \dfrac{1}{x+1} + \dfrac{2}{x^2-1}$.
@opts
A) $\dfrac{2}{x-1}$
B) $\dfrac{4}{x^2-1}$
C) $\dfrac{2}{x+1}$
D) $\dfrac{1}{x-1}$
E) $\dfrac{2x}{x^2-1}$
@ans A
@idea
Tarjeta **Operaciones con fracciones algebraicas**: el MCM es $x^2 - 1 = (x-1)(x+1)$. Se amplifican las dos primeras fracciones y se simplifica al final.
@trad
MCM: $(x-1)(x+1)$.

$$\frac{(x+1) + (x-1) + 2}{(x-1)(x+1)} = \frac{2x + 2}{(x-1)(x+1)} = \frac{2(x+1)}{(x-1)(x+1)} = \frac{2}{x-1}$$

**Respuesta: $\dfrac{2}{x-1}$ (A).**
@fast
Reemplaza $x = 3$: $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{2}{8} = 1$. Solo $\dfrac{2}{x-1}$ da $\dfrac{2}{2} = 1$ (las demás dan $\dfrac{1}{2}$ o $\dfrac{3}{4}$).

@ejercicio
id: al-radicacion-e05
nivel: 2
@q
Si $\dfrac{5x + 1}{(x-1)(x+2)} = \dfrac{A}{x-1} + \dfrac{B}{x+2}$, calcula el producto $A \cdot B$.
@opts
A) 5
B) 1
C) $-1$
D) 2
E) 6
@ans E
@idea
Tarjeta **Fracciones parciales**: método de los ceros. $A$ se halla tapando $(x-1)$ y evaluando en $x = 1$; $B$, tapando $(x+2)$ y evaluando en $x = -2$.
@trad
$A$: en $x = 1$, $\dfrac{5(1)+1}{1+2} = \dfrac{6}{3} = 2$.

$B$: en $x = -2$, $\dfrac{5(-2)+1}{-2-1} = \dfrac{-9}{-3} = 3$.

Comprobación: $2(x+2) + 3(x-1) = 5x + 1$. Correcto.

$A \cdot B = 2 \cdot 3 = 6$.

**Respuesta: 6 (E).** La suma $A + B = 5$ coincide con el coeficiente de $x$; no confundir con el producto.
@fast
Con la igualdad $A(x+2) + B(x-1) = 5x + 1$: en $x = 1$ queda $3A = 6$ y en $x = -2$ queda $-3B = -9$. No hace falta expandir.

@ejercicio
id: al-radicacion-e06
nivel: 2
@q
Si el polinomio $x^4 + 6x^3 + 13x^2 + ax + b$ es un cuadrado perfecto, halla $a + b$.
@opts
A) 12
B) 16
C) 4
D) 20
E) 8
@ans B
@idea
Tarjeta **Raíz cuadrada de un polinomio**, con el atajo de comparar coeficientes: la raíz es de la forma $x^2 + px + q$ y su cuadrado se iguala al polinomio.
@trad
$(x^2 + px + q)^2 = x^4 + 2p\,x^3 + (p^2 + 2q)x^2 + 2pq\,x + q^2$.

Coeficiente de $x^3$: $2p = 6$, entonces $p = 3$.

Coeficiente de $x^2$: $p^2 + 2q = 13 \Rightarrow 9 + 2q = 13 \Rightarrow q = 2$.

Entonces $a = 2pq = 12$ y $b = q^2 = 4$.

$$a + b = 12 + 4 = 16$$

**Respuesta: 16 (B).** El 12 es solo $a$ y el 4 solo $b$.
@fast
Raíz: $x^2 + 3x + q$. Para que el término de $x^2$ salga 13, $9 + 2q = 13$ y $q = 2$. Término de $x$: $2 \cdot 3 \cdot 2 = 12$. Término independiente: $2^2 = 4$.

@ejercicio
id: al-radicacion-e07
nivel: 3
@q
Efectúa $\dfrac{8}{\sqrt[3]{5} + \sqrt[3]{3}} + \dfrac{2}{\sqrt[3]{5} - \sqrt[3]{3}}$.
@opts
A) $\sqrt[3]{25} + \sqrt[3]{9}$
B) $2\sqrt[3]{25} + 2\sqrt[3]{15}$
C) $2\left(\sqrt[3]{25} + \sqrt[3]{9}\right)$
D) $2\sqrt[3]{34}$
E) $\sqrt[3]{25} - \sqrt[3]{9} + 2\sqrt[3]{15}$
@ans C
@idea
Tarjeta **Racionalización con raíces cúbicas y suma telescópica**: la primera fracción lleva suma de cubos con $a = 5$, $b = 3$ (denominador final $a + b = 8$) y la segunda lleva diferencia (denominador final $a - b = 2$). Los números del numerador, 8 y 2, ya coinciden con ellos.
@pista
Ambos numeradores se cancelan con el denominador final: queda solo el factor racionalizante.
@trad
Primera fracción: $\dfrac{8\left(\sqrt[3]{25} - \sqrt[3]{15} + \sqrt[3]{9}\right)}{5 + 3} = \sqrt[3]{25} - \sqrt[3]{15} + \sqrt[3]{9}$.

Segunda fracción: $\dfrac{2\left(\sqrt[3]{25} + \sqrt[3]{15} + \sqrt[3]{9}\right)}{5 - 3} = \sqrt[3]{25} + \sqrt[3]{15} + \sqrt[3]{9}$.

Suma: los términos con $\sqrt[3]{15}$ se cancelan:

$$2\sqrt[3]{25} + 2\sqrt[3]{9}$$

**Respuesta: $2\left(\sqrt[3]{25} + \sqrt[3]{9}\right)$ (C).**
@fast
Valor numérico: $\sqrt[3]{5} \approx 1{,}71$ y $\sqrt[3]{3} \approx 1{,}442$. Primer sumando $\dfrac{8}{3{,}152} \approx 2{,}538$; segundo $\dfrac{2}{0{,}268} \approx 7{,}47$; suma $\approx 10{,}01$. La alternativa C da $2(2{,}924 + 2{,}080) = 10{,}01$.

@ejercicio
id: al-radicacion-e08
nivel: 3
@q
Calcula $\sqrt{9 + 4\sqrt{5}} + \sqrt{9 - 4\sqrt{5}}$.
@opts
A) $4\sqrt{5}$
B) $\sqrt{5}$
C) 4
D) $2\sqrt{5}$
E) 6
@ans D
@idea
Tarjeta **Radicales dobles**, aplicada dos veces. Con $A = 9$ y $B = 80$ el valor $C = \sqrt{81 - 80} = 1$ es entero; ambos radicales se transforman en radicales simples y el signo final es el que importa.
@pista
Cuando el signo es menos, la raíz mayor va primero para que el resultado salga positivo.
@trad
$C = \sqrt{9^2 - 80} = 1$.

$\sqrt{9 + 4\sqrt{5}} = \sqrt{\dfrac{9+1}{2}} + \sqrt{\dfrac{9-1}{2}} = \sqrt{5} + 2$.

$\sqrt{9 - 4\sqrt{5}} = \sqrt{5} - 2$ (positivo, porque $\sqrt{5} \approx 2{,}24 > 2$).

Suma: $(\sqrt{5} + 2) + (\sqrt{5} - 2) = 2\sqrt{5}$.

**Respuesta: $2\sqrt{5}$ (D).** El 4 resulta de escribir $2 - \sqrt{5}$ (negativo) en la segunda raíz.
@fast
Llama $S$ a la suma y elévala al cuadrado: $S^2 = (9 + 4\sqrt{5}) + (9 - 4\sqrt{5}) + 2\sqrt{81 - 80} = 18 + 2 = 20$. Como $S > 0$, $S = \sqrt{20} = 2\sqrt{5}$. No hace falta transformar ningún radical.
