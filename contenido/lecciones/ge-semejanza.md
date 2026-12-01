@leccion ge-semejanza
titulo: Semejanza y relaciones métricas
resumen: Aprenderás el teorema de Thales, el teorema de la bisectriz, los criterios de semejanza, la razón entre lados, perímetros y áreas, los problemas de sombras y las relaciones métricas del triángulo rectángulo. En la UNCP aparece cada año.
prerrequisitos: ge-triangulos, nv-proporcion

@examen
La semejanza está en todos los exámenes de la UNCP, con estos modelos:

- **Rectas paralelas cortadas por transversales** (calles, ventanas, rutas): se aplica Thales para hallar un segmento $x$.
- **Triángulo con una paralela a un lado**: hallar un lado, un perímetro o un área con el triángulo pequeño semejante al grande.
- **Trapecio con los lados prolongados**: los triángulos formados con la prolongación son semejantes.
- **Baricentro y paralelas** con razones $2 : 1$.
- **Sombras y alturas** (un poste, un árbol, un edificio).
- **Altura sobre la hipotenusa** y proyecciones de los catetos.

La pregunta clave es siempre: ¿qué dos triángulos son semejantes y cuáles son sus lados correspondientes?

@teoria Teorema de Thales
**Tres o más rectas paralelas** cortadas por dos transversales determinan **segmentos proporcionales**.

@fig {"t":"geo","pts":{"A":[0,6],"B":[4,2],"C":[6,0],"D":[5,6],"E":[9,2],"F":[11,0],"_a":[-1.5,6],"_b":[-1.5,2],"_c":[-1.5,0],"_d":[12.5,6],"_e":[12.5,2],"_f":[12.5,0]},"seg":[["_a","_d"],["_b","_e"],["_c","_f"],["A","C","bold"],["D","F","bold"]],"dots":["A","B","C","D","E","F"],"len":[["A","B","a"],["B","C","b"],["D","E","c"],["E","F","d"]],"txt":[{"at":[13.3,6],"t":"L₁"},{"at":[13.3,2],"t":"L₂"},{"at":[13.3,0],"t":"L₃"},{"at":[5.5,-1.3],"t":"a/b = c/d"}],"w":380}

$$\frac{a}{b} = \frac{c}{d} \qquad\Longleftrightarrow\qquad \frac{a}{c} = \frac{b}{d}$$

> **Ejemplo:** si $a = 4$, $b = 2$ y $c = 6$, entonces $\dfrac{4}{2} = \dfrac{6}{d}$ y $d = 3$.

**En un triángulo.** Una recta DE paralela al lado BC divide a los otros dos lados en segmentos proporcionales:

@fig {"t":"geo","pts":{"A":[3,6],"B":[0,0],"C":[10,0],"D":[1.8,3.6],"E":[5.8,3.6]},"seg":[["A","B"],["B","C"],["C","A"],["D","E","accent"]],"len":[["A","D","m"],["D","B","n"],["A","E","p"],["E","C","q"]],"txt":[{"at":[5,-1.3],"t":"m/n = p/q    m/(m+n) = DE/BC"}],"w":320}

$$\frac{AD}{DB} = \frac{AE}{EC} \qquad\qquad \frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}$$

> **Ejemplo:** con $AD = 2$, $DB = 3$ y $AE = 4$, resulta $EC = 6$. Además $\dfrac{AD}{AB} = \dfrac{2}{5}$, así que $DE = \dfrac{2}{5}BC$.

> **Ojo:** los segmentos se comparan **del mismo lado**: parte con parte ($AD/DB$) o parte con todo ($AD/AB$). No mezcles $AD/DB$ con $AE/AC$.

@teoria Teorema de la bisectriz
La bisectriz interior de un ángulo de un triángulo divide al lado opuesto en segmentos **proporcionales a los lados adyacentes**.

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"C":[9.17,17.78],"D":[3.67,7.11]},"seg":[["A","B"],["B","C"],["C","A"],["B","D","dash"]],"ang":[{"v":"B","a":"C","b":"D","t":"α"},{"v":"B","a":"D","b":"A","t":"α"}],"len":[["A","B","c"],["B","C","a"],["A","D","m"],["D","C","n"]],"txt":[{"at":[6,-2.3],"t":"m/n = c/a"}],"w":320}

$$\frac{m}{n} = \frac{c}{a}$$

> **Ejemplo:** en un triángulo con $AB = 6$ y $BC = 9$, la bisectriz de B divide a AC en partes que están en razón $6 : 9 = 2 : 3$. Si $AC = 10$, las partes miden 4 y 6.

> **Truco:** el segmento más corto queda junto al lado más corto. Reparte el lado opuesto en partes proporcionales a $c$ y $a$: partes de $2k$ y $3k$ que suman $10$.

@teoria Semejanza de triángulos
Dos triángulos son **semejantes** (∼) si tienen los **ángulos iguales** y los lados correspondientes **proporcionales**. Tienen la misma forma, pero distinto tamaño.

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[1.5,3],"D":[6,0],"E":[12,0],"F":[8.25,4.5]},"seg":[["A","B"],["B","C"],["C","A"],["D","E"],["E","F"],["F","D"]],"ang":[{"v":"A","a":"B","b":"C","t":"α"},{"v":"B","a":"C","b":"A","t":"β"},{"v":"D","a":"E","b":"F","t":"α"},{"v":"E","a":"F","b":"D","t":"β"}],"cap":"△ABC ∼ △DEF (AA)","w":400}

Criterios (basta uno):

- **AA:** dos ángulos iguales.
- **LAL:** dos lados proporcionales y el ángulo comprendido igual.
- **LLL:** los tres lados proporcionales.

Los lados **correspondientes** son los que se oponen a ángulos iguales.

> **Ejemplo:** los triángulos de la figura tienen $\alpha$ y $\beta$ en ambos, así que son semejantes por AA; el tercer ángulo también es igual.

**Casos que siempre generan semejanza:**

- Una **paralela a un lado** forma un triángulo pequeño semejante al grande.
- Los triángulos formados por **dos rectas que se cruzan entre paralelas** (el «reloj de arena» o «X») son semejantes.
- La **altura sobre la hipotenusa** divide al triángulo rectángulo en dos triángulos semejantes entre sí y al grande.

> **Recuerda:** al escribir la semejanza, ordena los vértices de forma que se correspondan: $\triangle ABC \sim \triangle DEF$ significa $A \leftrightarrow D$, $B \leftrightarrow E$, $C \leftrightarrow F$.

@teoria Razón de semejanza: lados, perímetros y áreas
Si la razón entre dos lados correspondientes es $k$:

| Magnitud | Razón |
|---|---|
| Lados, alturas, medianas, bisectrices, radios | $k$ |
| Perímetros | $k$ |
| Áreas | $k^2$ |
| Volúmenes (sólidos semejantes) | $k^3$ |

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,0],"C":[4,3],"D":[6,0],"E":[14,0],"F":[14,6]},"seg":[["A","B"],["B","C"],["C","A"],["D","E"],["E","F"],["F","D"]],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"E","a":"F","b":"D","right":true}],"len":[["A","B","4"],["B","C","3"],["C","A","5"],["D","E","8"],["E","F","6"],["F","D","10"]],"txt":[{"at":[7,-1.5],"t":"k = 2:  perímetros 12 y 24;  áreas 6 y 24"}],"w":420}

> **Ejemplo:** el triángulo de lados $6$, $8$, $10$ tiene $k = 2$ respecto del $3$, $4$, $5$: perímetro $24 = 2 \cdot 12$; área $24 = 4 \cdot 6$.

> **Truco:** si te dan la razón de áreas, saca raíz cuadrada para obtener $k$. Áreas $9 : 25$ implica $k = 3 : 5$.

> **Ojo:** la razón de áreas es $k^2$, no $k$. Un triángulo con lados el doble tiene área **cuatro** veces mayor.

@teoria Sombras y alturas
A la misma hora, los rayos del sol son **paralelos**. Un objeto y su sombra forman un triángulo rectángulo, y dos objetos con sombras distintas forman **triángulos semejantes**.

@fig {"t":"geo","pts":{"P0":[0,0],"P1":[0,3],"P2":[2,0],"T0":[4,0],"T1":[4,12],"T2":[12,0]},"seg":[["P0","P1","bold"],["P0","P2"],["P1","P2","dash"],["T0","T1","bold"],["T0","T2"],["T1","T2","dash"]],"ang":[{"v":"P0","a":"P2","b":"P1","right":true},{"v":"T0","a":"T2","b":"T1","right":true}],"len":[["P0","P1","3 m"],["P0","P2","2 m"],["T0","T2","8 m"],["T0","T1","h"]],"w":380,"cap":"los rayos del sol son paralelos"}

$$\frac{\text{altura}_1}{\text{sombra}_1} = \frac{\text{altura}_2}{\text{sombra}_2}$$

> **Ejemplo:** un poste de 3 m proyecta 2 m de sombra. A la misma hora, un árbol con 8 m de sombra mide $h = 3 \cdot \dfrac{8}{2} = 12$ m.

Este mismo método sirve para medir un pozo, el ancho de un río con estacas o la altura de un edificio con un espejo: siempre hay dos triángulos rectángulos semejantes.

@teoria Relaciones métricas en el triángulo rectángulo
En un triángulo rectángulo ABC (recto en B), la **altura** $h = BH$ sobre la hipotenusa divide a esta en dos **proyecciones**: $m = AH$ y $n = HC$. Con $b = m + n$ la hipotenusa, $c = AB$ y $a = BC$:

@fig {"t":"geo","pts":{"A":[0,0],"B":[1.8,2.4],"C":[5,0],"H":[1.8,0]},"seg":[["A","B"],["B","C"],["C","A"],["B","H","dash"]],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"H","a":"C","b":"B","right":true}],"len":[["A","B","c"],["B","C","a"],["A","H","m"],["H","C","n"],["B","H","h"]],"txt":[{"at":[2.5,-0.9],"t":"h² = m·n   c² = m·b   a² = n·b   (b = m + n)"}],"w":340}

$$h^2 = m \cdot n \qquad c^2 = m \cdot b \qquad a^2 = n \cdot b \qquad h \cdot b = a \cdot c$$

Cada fórmula sale de una semejanza: la altura forma dos triángulos semejantes al grande.

> **Ejemplo:** catetos $c = 3$ y $a = 4$ e hipotenusa $b = 5$: $h = \dfrac{3 \cdot 4}{5} = 2{,}4$; $m = \dfrac{3^2}{5} = 1{,}8$; $n = \dfrac{4^2}{5} = 3{,}2$. Se comprueba $h^2 = 5{,}76 = 1{,}8 \cdot 3{,}2$.

Otras relaciones útiles:

- $\dfrac{1}{h^2} = \dfrac{1}{a^2} + \dfrac{1}{c^2}$.
- $a^2 + c^2 = b^2$ (Pitágoras) se obtiene sumando $c^2 = m b$ y $a^2 = n b$.

> **Ojo:** cada cateto al cuadrado es igual a **su proyección por la hipotenusa**. La proyección del cateto $c$ es $m$, la del cateto $a$ es $n$.

@formulas
- Thales: $\dfrac{a}{b} = \dfrac{c}{d}$; con $DE \parallel BC$: $\dfrac{AD}{DB} = \dfrac{AE}{EC}$ y $\dfrac{AD}{AB} = \dfrac{AE}{AC} = \dfrac{DE}{BC}$.
- Bisectriz interior: $\dfrac{m}{n} = \dfrac{c}{a}$.
- Semejanza: AA, LAL, LLL. Razón de lados y perímetros $k$; áreas $k^2$; volúmenes $k^3$.
- Sombras: $\dfrac{h_1}{s_1} = \dfrac{h_2}{s_2}$.
- Triángulo rectángulo: $h^2 = m n$; $c^2 = m b$; $a^2 = n b$; $h b = a c$.

@errores
- Comparar segmentos que no se corresponden (por ejemplo, $AD/DB$ con $AE/AC$).
- Olvidar elevar $k$ al cuadrado para áreas.
- Usar la fórmula de la bisectriz con el lado opuesto en vez de los lados adyacentes.
- En las relaciones métricas, confundir la proyección de un cateto con la del otro.
- No ordenar los vértices al escribir la semejanza, y emparejar mal los lados.
- Suponer que dos triángulos son semejantes sin tener dos ángulos iguales.
- Tomar la sombra de un objeto a hora distinta de la del otro: los rayos deben ser paralelos.

@ejemplo Thales en un triángulo
@q
En el triángulo ABC se traza DE paralela a BC, con D en AB y E en AC. Se sabe que $AD = 6$, $DB = 4$, $AE = 9$ y $BC = 20$. Halla EC y DE.

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[-3.75,14.52],"D":[6,0],"E":[-2.25,8.71]},"seg":[["A","B"],["B","C"],["C","A"],["D","E","accent"]],"len":[["A","D","6"],["D","B","4"],["A","E","9"],["E","C","x"],["B","C","20"],["D","E","y"]],"w":360}
@idea
Es la tarjeta **Teorema de Thales** (en un triángulo): hay una paralela a un lado. Con ella se arman razones y también la semejanza $\triangle ADE \sim \triangle ABC$.
@trad
Segmentos proporcionales: $\dfrac{AD}{DB} = \dfrac{AE}{EC}$, entonces $\dfrac{6}{4} = \dfrac{9}{EC}$ y $EC = 6$.

Para DE: $AB = 6 + 4 = 10$ y

$$\frac{DE}{BC} = \frac{AD}{AB} = \frac{6}{10} \;\Rightarrow\; DE = \frac{6}{10} \cdot 20 = 12$$

**Respuesta: $EC = 6$ y $DE = 12$.**
@fast
$\dfrac{AD}{DB} = \dfrac{3}{2}$, así que cada parte vale $2$ y $3$ «unidades»: $AE = 9$ corresponde a 3 unidades, entonces $EC$ (2 unidades) es 6. El triángulo pequeño es $\dfrac{3}{5}$ del grande: $DE = \dfrac{3}{5} \cdot 20 = 12$.

@ejemplo Teorema de la bisectriz
@q
En un lote triangular ABC, $AB = 6$ m, $BC = 9$ m y $AC = 10$ m. La bisectriz del ángulo B corta a AC en D. Halla AD y DC.

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[4.58,8.89],"D":[1.83,3.56]},"seg":[["A","B"],["B","C"],["C","A"],["B","D","dash"]],"ang":[{"v":"B","a":"C","b":"D","t":"α"},{"v":"B","a":"D","b":"A","t":"α"}],"len":[["A","B","6"],["B","C","9"],["C","A","10"]],"w":340}
@idea
Es la tarjeta **Teorema de la bisectriz**: una bisectriz interior divide al lado opuesto en partes proporcionales a los lados adyacentes.
@trad
$$\frac{AD}{DC} = \frac{AB}{BC} = \frac{6}{9} = \frac{2}{3}$$

Sea $AD = 2k$ y $DC = 3k$. Como $AD + DC = 10$: $5k = 10$, $k = 2$.

**Respuesta: $AD = 4$ m y $DC = 6$ m.**
@fast
Reparte el lado de 10 en la razón $6 : 9 = 2 : 3$. Una parte vale $\dfrac{10}{5} = 2$, entonces $2 \cdot 2 = 4$ y $3 \cdot 2 = 6$.

@ejemplo Altura sobre la hipotenusa
@q
Un terreno triangular ABC es recto en B, con $AB = 9$ m, $BC = 12$ m y $AC = 15$ m. La altura BH cae sobre la hipotenusa. Halla BH, AH y HC.

@fig {"t":"geo","pts":{"A":[0,0],"B":[5.4,7.2],"C":[15,0],"H":[5.4,0]},"seg":[["A","B"],["B","C"],["C","A"],["B","H","dash"]],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"H","a":"C","b":"B","right":true}],"len":[["A","B","9"],["B","C","12"],["C","A","15"],["B","H","h"]],"w":360}
@idea
Es la tarjeta **Relaciones métricas en el triángulo rectángulo**. Los datos son los tres lados y la altura sobre la hipotenusa.
@trad
Altura: $h \cdot 15 = 9 \cdot 12$, entonces $h = \dfrac{108}{15} = 7{,}2$.

Proyecciones: $AB^2 = AH \cdot AC$ implica $81 = AH \cdot 15$, así que $AH = 5{,}4$. Y $BC^2 = HC \cdot AC$ implica $144 = HC \cdot 15$, de donde $HC = 9{,}6$.

Comprobación: $AH + HC = 5{,}4 + 9{,}6 = 15$ y $h^2 = 51{,}84 = 5{,}4 \cdot 9{,}6$.

**Respuesta: $BH = 7{,}2$ m, $AH = 5{,}4$ m y $HC = 9{,}6$ m.**
@fast
La terna es $3\text{-}4\text{-}5$ multiplicada por 3. Con $3\text{-}4\text{-}5$ la altura es $2{,}4$ y las proyecciones $1{,}8$ y $3{,}2$. Multiplica todo por 3: $7{,}2$; $5{,}4$; $9{,}6$.

@ejercicio
id: ge-semejanza-e01
nivel: 1
diag: si
@q
En el triángulo ABC, la recta DE es paralela a BC (D en AB y E en AC). Si $AD = 4$, $DB = 6$ y $AE = 6$, ¿cuánto mide EC?

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[9.64,11.49],"D":[4,0],"E":[3.86,4.6]},"seg":[["A","B"],["B","C"],["C","A"],["D","E","accent"]],"len":[["A","D","4"],["D","B","6"],["A","E","6"],["E","C","x"]],"w":340}
@opts
A) 4
B) 9
C) 10
D) 12
E) 8
@ans B
@idea
Hay una paralela a un lado del triángulo: se aplica el **teorema de Thales**, $\dfrac{AD}{DB} = \dfrac{AE}{EC}$.
@trad
$$\frac{4}{6} = \frac{6}{EC} \;\Rightarrow\; EC = \frac{6 \cdot 6}{4} = 9$$

**Respuesta: 9 (B).** La alternativa 4 sale de plantear mal la proporción ($\dfrac{AD}{DB} = \dfrac{EC}{AE}$).
@fast
Razón $\dfrac{AD}{DB} = \dfrac{2}{3}$. Como $AE = 6$ corresponde a 2 partes, cada parte vale 3 y $EC$ (3 partes) es 9.

@ejercicio
id: ge-semejanza-e02
nivel: 1
@q
Un poste de 1,6 m proyecta una sombra de 2 m. A la misma hora, la sombra de una torre de telefonía mide 30 m. ¿Cuál es la altura de la torre?

@fig {"t":"geo","pts":{"P0":[0,0],"P1":[0,1.6],"P2":[2,0],"T0":[10,0],"T1":[10,24],"T2":[40,0]},"seg":[["P0","P1","bold"],["P0","P2"],["P1","P2","dash"],["T0","T1","bold"],["T0","T2"],["T1","T2","dash"]],"ang":[{"v":"T0","a":"T2","b":"T1","right":true}],"len":[["P0","P2","2 m"],["T0","T2","30 m"],["T0","T1","h"]],"txt":[{"at":[-1.2,2.8],"t":"1,6 m"}],"w":400}
@opts
A) 12 m
B) 19,2 m
C) 20 m
D) 24 m
E) 30 m
@ans D
@idea
A la misma hora los rayos del sol son paralelos y se forman **triángulos rectángulos semejantes**: altura entre sombra es constante (tarjeta **Sombras y alturas**).
@trad
$$\frac{1{,}6}{2} = \frac{h}{30} \;\Rightarrow\; h = \frac{1{,}6 \cdot 30}{2} = 24\ \text{m}$$

**Respuesta: 24 m (D).** La alternativa 19,2 sale de multiplicar $1{,}6 \cdot 12$ (usar mal la razón).
@fast
La sombra es $\dfrac{30}{2} = 15$ veces la del poste, así que la torre es 15 veces más alta: $1{,}6 \cdot 15 = 24$.

@ejercicio
id: ge-semejanza-e03
nivel: 2
diag: si
@q
En el triángulo ABC se tiene $AB = 12$, $BC = 18$ y $AC = 20$. La bisectriz del ángulo B corta a AC en D. ¿Cuánto mide AD?

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"C":[9.17,17.78],"D":[3.67,7.11]},"seg":[["A","B"],["B","C"],["C","A"],["B","D","dash"]],"ang":[{"v":"B","a":"C","b":"D","t":"α"},{"v":"B","a":"D","b":"A","t":"α"}],"len":[["A","B","12"],["B","C","18"],["C","A","20"]],"w":340}
@opts
A) 8
B) 10
C) 12
D) 9
E) 6
@ans A
@idea
La bisectriz divide al lado opuesto en partes proporcionales a los lados adyacentes (tarjeta **Teorema de la bisectriz**): $\dfrac{AD}{DC} = \dfrac{AB}{BC}$.
@trad
$$\frac{AD}{DC} = \frac{12}{18} = \frac{2}{3}$$

Con $AD = 2k$ y $DC = 3k$: $5k = 20$, $k = 4$, entonces $AD = 8$.

**Respuesta: 8 (A).** La alternativa 12 es DC y 10 sería el punto medio (suponer que la bisectriz es mediana).
@fast
Reparte 20 en la razón $2 : 3$: $20 \cdot \dfrac{2}{5} = 8$ para el lado cercano a AB, que es el menor.

@ejercicio
id: ge-semejanza-e04
nivel: 2
@q
En el terreno triangular ABC se traza DE paralela a BC, con D en AB y E en AC, tal que $\dfrac{AD}{DB} = \dfrac{2}{3}$. Si el perímetro de ABC es 50 m, ¿cuál es el perímetro del triángulo ADE?

@fig {"t":"geo","pts":{"A":[3,6],"B":[0,0],"C":[10,0],"D":[1.8,3.6],"E":[5.8,3.6]},"seg":[["A","B"],["B","C"],["C","A"],["D","E","accent"]],"txt":[{"at":[5,-1.3],"t":"perímetro de ABC = 50 m"}],"w":340}
@opts
A) 30 m
B) 25 m
C) 20 m
D) 18 m
E) 12 m
@ans C
@idea
La paralela forma el triángulo ADE **semejante** a ABC. El perímetro se multiplica por la razón de semejanza $k = \dfrac{AD}{AB}$ (tarjeta **Razón de semejanza**).
@trad
$\dfrac{AD}{DB} = \dfrac{2}{3}$, entonces $\dfrac{AD}{AB} = \dfrac{2}{5}$ y $k = \dfrac{2}{5}$.

$$\text{Perímetro}_{ADE} = \dfrac{2}{5} \cdot 50 = 20\ \text{m}$$

**Respuesta: 20 m (C).** La alternativa 30 es $\dfrac{3}{5}$ de 50 (se usa $DB/AB$) y 12 sale de usar $\dfrac{AD}{DB}$ como razón de semejanza.
@fast
Los perímetros están en razón $2 : 5$. Con 50 m: $\dfrac{50}{5} = 10$ por parte, y $2 \cdot 10 = 20$.

@ejercicio
id: ge-semejanza-e05
nivel: 2
@q
En el triángulo ABC, recto en B, la altura BH divide a la hipotenusa AC en $AH = 4$ y $HC = 9$. ¿Cuál es el área del triángulo ABC?

@fig {"t":"geo","pts":{"A":[0,0],"B":[4,6],"C":[13,0],"H":[4,0]},"seg":[["A","B"],["B","C"],["C","A"],["B","H","dash"]],"ang":[{"v":"B","a":"C","b":"A","right":true},{"v":"H","a":"C","b":"B","right":true}],"len":[["A","H","4"],["H","C","9"],["B","H","h"]],"w":360}
@opts
A) 78
B) 39
C) 52
D) 26
E) 48
@ans B
@idea
Se aplica la relación métrica de la altura: $h^2 = AH \cdot HC$ (tarjeta **Relaciones métricas en el triángulo rectángulo**). La hipotenusa es $AH + HC$.
@trad
$$h^2 = 4 \cdot 9 = 36 \;\Rightarrow\; h = 6$$

La hipotenusa mide $AC = 4 + 9 = 13$. El área, con base AC y altura BH:

$$S = \frac{13 \cdot 6}{2} = 39$$

**Respuesta: 39 (B).** La alternativa 78 olvida dividir entre 2.
@fast
La altura es la media geométrica de las proyecciones: $\sqrt{4 \cdot 9} = 6$. Área $= \dfrac{13 \cdot 6}{2} = 39$.

@ejercicio
id: ge-semejanza-e06
nivel: 2
@q
Tres calles paralelas son cortadas por dos rutas rectas. En la primera ruta, los tramos entre calles miden 6 km y 9 km. En la segunda, el primer tramo mide 8 km y el segundo es $x$. ¿Cuál es la longitud total de la segunda ruta entre la primera y la tercera calle?

@fig {"t":"geo","pts":{"A":[0,15],"B":[0,9],"C":[0,0],"D":[6,15],"E":[11.29,9],"F":[19.23,0],"_a":[-2,15],"_b":[-2,9],"_c":[-2,0],"_d":[21.23,15],"_e":[21.23,9],"_f":[21.23,0]},"seg":[["_a","_d"],["_b","_e"],["_c","_f"],["A","C","bold"],["D","F","bold"]],"dots":["A","B","C","D","E","F"],"len":[["A","B","6"],["B","C","9"],["D","E","8"],["E","F","x"]],"w":380}
@opts
A) 12 km
B) 18 km
C) 20 km
D) 24 km
E) 16 km
@ans C
@idea
Tres paralelas cortadas por dos transversales: **teorema de Thales**, $\dfrac{6}{9} = \dfrac{8}{x}$. Piden la ruta **total**, no solo $x$.
@trad
$$\frac{6}{9} = \frac{8}{x} \;\Rightarrow\; x = \frac{9 \cdot 8}{6} = 12$$

Longitud total: $8 + 12 = 20$ km.

**Respuesta: 20 km (C).** La alternativa 12 es solo el segundo tramo.
@fast
La razón entre tramos es $6 : 9 = 2 : 3$ en las dos rutas. Si el primer tramo de la segunda ruta es 8 (2 partes de 4), el segundo es 3 partes: 12. Total: 5 partes $= 20$.

@ejercicio
id: ge-semejanza-e07
nivel: 3
@q
En el trapecio ABCD, las bases son $BC = 6$ y $AD = 10$, y los lados no paralelos miden $AB = 8$ y $CD = 10$. Al prolongar los lados AB y DC se cortan en P. ¿Cuánto vale $PB + PC$?

@fig {"t":"geo","pts":{"A":[0,0],"B":[-2.5,7.6],"C":[3.5,7.6],"D":[10,0],"P":[-6.25,19]},"seg":[["A","D"],["B","C"],["A","B"],["C","D"],["P","B","dash"],["P","C","dash"]],"len":[["A","B","8"],["B","C","6"],["A","D","10"],["C","D","10"]],"w":380}
@opts
A) 25
B) 24
C) 22,5
D) 30
E) 27
@ans E
@idea
Como $BC \parallel AD$, los triángulos PBC y PAD son **semejantes**. La razón entre las bases, $\dfrac{BC}{AD} = \dfrac{6}{10} = \dfrac{3}{5}$, es la razón de los demás lados (tarjeta **Semejanza de triángulos**).
@trad
$\triangle PBC \sim \triangle PAD$ con $k = \dfrac{3}{5}$. Entonces $\dfrac{PB}{PA} = \dfrac{3}{5}$ con $PA = PB + 8$:

$$5\,PB = 3(PB + 8) \;\Rightarrow\; 2\,PB = 24 \;\Rightarrow\; PB = 12$$

De la misma manera, $\dfrac{PC}{PD} = \dfrac{3}{5}$ con $PD = PC + 10$:

$$5\,PC = 3(PC + 10) \;\Rightarrow\; PC = 15$$

$$PB + PC = 12 + 15 = 27$$

**Respuesta: 27 (E).** La alternativa 22,5 sale de usar solo el lado AB en ambos cálculos.
@fast
Los lados AB y PB están en razón $\dfrac{PB}{AB} = \dfrac{3}{5-3} = \dfrac{3}{2}$ (la parte que se prolonga $PB$ es $\dfrac{k}{1-k}$ del lado). Entonces $PB = \dfrac{3}{2} \cdot 8 = 12$ y $PC = \dfrac{3}{2} \cdot 10 = 15$. Suma: $27$.

@ejercicio
id: ge-semejanza-e08
nivel: 3
@q
Un lote triangular ABC tiene su base AC de 30 m sobre una calle y una altura de 20 m. Se construye una casa cuadrada con un lado sobre AC y los dos vértices opuestos sobre los lados AB y BC. ¿Cuánto mide el lado de la casa?

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,20],"C":[30,0],"H":[10,0],"_p":[6,0],"_q":[18,0],"_r":[6,12],"_s":[18,12]},"seg":[["A","B"],["B","C"],["C","A"],["B","H","dash"],["_p","_r"],["_r","_s"],["_s","_q"]],"ang":[{"v":"H","a":"C","b":"B","right":true}],"len":[["A","C","30 m"],["B","H","20 m"],["_r","_s","x"]],"shade":[["_p","_q","_s","_r"]],"w":400}
@opts
A) 12 m
B) 15 m
C) 10 m
D) 18 m
E) 20 m
@ans A
@idea
El lado superior de la casa es **paralelo** a la base AC, así que forma un triángulo pequeño con vértice B **semejante** al grande. Las alturas están en la misma razón que las bases (tarjeta **Semejanza de triángulos**).
@trad
Sea $x$ el lado del cuadrado. El triángulo pequeño tiene base $x$ y altura $20 - x$. Por semejanza:

$$\frac{x}{30} = \frac{20 - x}{20} \;\Rightarrow\; 20x = 600 - 30x \;\Rightarrow\; 50x = 600 \;\Rightarrow\; x = 12$$

**Respuesta: 12 m (A).** La alternativa 15 sale de tomar la mitad de la base y 10 la mitad de la altura.
@fast
Fórmula del cuadrado inscrito con un lado en la base: $x = \dfrac{b\,h}{b + h} = \dfrac{30 \cdot 20}{50} = 12$.
