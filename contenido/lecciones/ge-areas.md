@leccion ge-areas
titulo: Áreas de regiones planas
resumen: Aprenderás las fórmulas de área de triángulos, cuadriláteros y círculos, la relación entre áreas y cómo calcular regiones sombreadas por suma y resta. Casi cada examen de la UNCP trae una pregunta de áreas.
prerrequisitos: ge-triangulos, nv-proporcion

@examen
En la UNCP las áreas aparecen todos los años, casi siempre con un contexto de terrenos, lotes o pisos. Los modelos más frecuentes son:

- **Área de un terreno** con forma de triángulo, rombo, trapecio o paralelogramo, y a veces el **costo** (área por precio del metro cuadrado).
- **Región sombreada** en un cuadrado, un cuadrante o varias circunferencias: se resuelve **restando** áreas o **sumando** partes.
- **Razón de áreas** en un triángulo con una paralela, una mediana o un baricentro (datos como «S₁ y S₂»).
- **Área en términos de $x$ e $y$**: te dan lados algebraicos y piden la expresión del área.

Primero **identifica la figura**, después elige la fórmula. Si la región es rara, divídela en figuras conocidas.

@teoria Área del triángulo
El área mide cuánta superficie cubre la figura. Se expresa en unidades cuadradas ($\text{m}^2$, $\text{cm}^2$).

**Base por altura.** La altura es perpendicular a la base:

$$S = \frac{b \cdot h}{2}$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[3,5],"H":[3,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","H","dash"]],"ang":[{"v":"H","a":"B","b":"C","right":true}],"len":[["A","B","b"],["C","H","h"]],"fill":[["A","B","C"]],"txt":[{"at":[4,-1.3],"t":"S = b·h / 2"}],"w":300}

> **Ejemplo:** base 8 m y altura 5 m: $S = \dfrac{8 \cdot 5}{2} = 20\ \text{m}^2$.

**Triángulo equilátero** de lado $L$: la altura mide $\dfrac{L\sqrt{3}}{2}$ y el área es

$$S = \frac{L^2\sqrt{3}}{4}$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[6,0],"C":[3,5.196152422706632],"H":[3,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","H","dash"]],"ang":[{"v":"H","a":"B","b":"C","right":true}],"len":[["A","B","L"],["C","H","L√3/2"]],"fill":[["A","B","C"]],"tick":[["A","B",1],["B","C",1],["C","A",1]],"txt":[{"at":[3,-1.3],"t":"S = L²√3 / 4"}],"w":260}

> **Ejemplo:** $L = 6$: $S = \dfrac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{m}^2$.

**Con dos lados y el ángulo que forman.** Es la fórmula del seno (se usa mucho con $30^\circ$, $45^\circ$, $60^\circ$ y $150^\circ$):

$$S = \frac{a \cdot b \cdot \sin \theta}{2}$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[6.93,4]},"seg":[["A","B"],["B","C"],["C","A"]],"ang":[{"v":"A","a":"B","b":"C","t":"θ"}],"len":[["A","B","a"],["C","A","b"]],"fill":[["A","B","C"]],"txt":[{"at":[5,-1.3],"t":"S = (a·b·sen θ) / 2"}],"w":320}

> **Ejemplo:** lados 8 y 10 con un ángulo de $30^\circ$ entre ellos: $S = \dfrac{8 \cdot 10 \cdot \frac{1}{2}}{2} = 20$.

**Fórmula de Herón.** Si conoces los tres lados, con el semiperímetro $p = \dfrac{a+b+c}{2}$:

$$S = \sqrt{p(p-a)(p-b)(p-c)}$$

@fig {"t":"geo","pts":{"A":[0,0],"B":[7,0],"C":[2.71,4.2]},"seg":[["A","B"],["B","C"],["C","A"]],"len":[["A","B","7"],["B","C","6"],["C","A","5"]],"fill":[["A","B","C"]],"txt":[{"at":[3.5,-1.3],"t":"p = 9;  S = √(9·2·3·4) = 6√6"}],"w":320}

> **Ejemplo:** lados 5, 6 y 7: $p = 9$ y $S = \sqrt{9 \cdot 4 \cdot 3 \cdot 2} = \sqrt{216} = 6\sqrt{6}$.

> **Recuerda:** en un triángulo rectángulo los catetos son base y altura: $S = \dfrac{\text{cateto}_1 \cdot \text{cateto}_2}{2}$.

@teoria Área de los cuadriláteros
Todas salen de «base por altura», ajustando según la figura.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,4],"D":[0,4]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"ang":[{"v":"A","a":"B","b":"D","right":true}],"len":[["A","B","b"],["B","C","h"]],"fill":[["A","B","C","D"]],"txt":[{"at":[4,-1.3],"t":"S = b·h"}],"w":280}

**Rectángulo:** $S = b \cdot h$. El **cuadrado** de lado $L$ es el caso $S = L^2$ (con diagonal $d$ también $S = \dfrac{d^2}{2}$).

> **Ejemplo:** un lote de 12 m por 7 m tiene $12 \cdot 7 = 84\ \text{m}^2$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[11,4],"D":[3,4],"H":[3,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["D","H","dash"]],"ang":[{"v":"H","a":"B","b":"D","right":true}],"len":[["A","B","b"],["D","H","h"]],"fill":[["A","B","C","D"]],"txt":[{"at":[5.5,-1.3],"t":"S = b·h"}],"w":300}

**Paralelogramo:** $S = b \cdot h$, donde $h$ es la **altura** (perpendicular a la base), no el lado inclinado.

> **Ejemplo:** base 9 m y altura 4 m: $S = 36\ \text{m}^2$.

@fig {"t":"geo","pts":{"A":[-4,0],"B":[0,-3],"C":[4,0],"D":[0,3],"O":[0,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"ang":[{"v":"O","a":"C","b":"D","right":true}],"len":[["A","C","D"],["B","D","d"]],"fill":[["A","B","C","D"]],"txt":[{"at":[0,-4.3],"t":"S = D·d / 2"}],"w":280}

**Rombo:** las diagonales son perpendiculares y se cortan en su punto medio.

$$S = \frac{D \cdot d}{2}$$

> **Ejemplo:** diagonales 6 y 8: $S = 24$. Su lado mide $\sqrt{3^2 + 4^2} = 5$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[8,4],"D":[2,4],"H":[2,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["D","H","dash"]],"ang":[{"v":"H","a":"B","b":"D","right":true}],"len":[["A","B","B"],["D","C","b"],["D","H","h"]],"fill":[["A","B","C","D"]],"txt":[{"at":[5,-1.3],"t":"S = (B + b)·h / 2"}],"w":300}

**Trapecio:** $S = \dfrac{(B + b)\cdot h}{2}$, con las bases paralelas $B$ y $b$.

> **Ejemplo:** bases 10 y 6, altura 4: $S = \dfrac{16 \cdot 4}{2} = 32$.

> **Ojo:** en el rombo y el cuadrado se pueden usar las diagonales; en el paralelogramo la diagonal **no** sirve para el área.

@teoria Círculo, sector, corona y segmento
Para un círculo de radio $r$:

$$S = \pi r^2 \qquad\qquad L = 2\pi r$$

@fig {"t":"geo","pts":{"O":[0,0],"A":[3,0]},"seg":[["O","A"]],"circ":[{"c":"O","r":3,"fill":true}],"len":[["O","A","r"]],"dots":["O"],"txt":[{"at":[0,-4.2],"t":"S = πr²    L = 2πr"}],"w":240}

> **Ejemplo:** $r = 5$: $S = 25\pi$ y $L = 10\pi$.

**Sector circular** de ángulo central $\theta$ (en grados): es la parte $\dfrac{\theta}{360^\circ}$ del círculo.

$$S_{\text{sector}} = \pi r^2\cdot\frac{\theta}{360^\circ} \qquad\qquad L_{\text{arco}} = 2\pi r\cdot\frac{\theta}{360^\circ}$$

@fig {"t":"geo","pts":{"_q0":[4,0],"_q1":[3.98,0.35],"_q2":[3.94,0.69],"_q3":[3.86,1.04],"_q4":[3.76,1.37],"_q5":[3.63,1.69],"_q6":[3.46,2],"_q7":[3.28,2.29],"_q8":[3.06,2.57],"_q9":[2.83,2.83],"_q10":[2.57,3.06],"_q11":[2.29,3.28],"_q12":[2,3.46],"_q13":[1.69,3.63],"_q14":[1.37,3.76],"O":[0,0],"A":[4,0],"B":[1.37,3.76]},"seg":[["O","A"],["O","B"]],"arc":[{"c":"O","r":4,"a0":0,"a1":70}],"fill":[["O","_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12","_q13","_q14"]],"ang":[{"v":"O","a":"A","b":"B","t":"θ"}],"len":[["O","A","r"]],"txt":[{"at":[2,-1.3],"t":"S = πr²·θ/360°   L = 2πr·θ/360°"}],"w":300}

> **Ejemplo:** $r = 6$ y $\theta = 60^\circ$: $S = 36\pi \cdot \dfrac{1}{6} = 6\pi$ y el arco mide $12\pi\cdot\dfrac{1}{6} = 2\pi$.

**Corona circular:** región entre dos circunferencias concéntricas de radios $R$ y $r$.

$$S = \pi (R^2 - r^2)$$

@fig {"t":"geo","pts":{"_q0":[5,0],"_q1":[4.94,0.78],"_q2":[4.76,1.55],"_q3":[4.46,2.27],"_q4":[4.05,2.94],"_q5":[3.54,3.54],"_q6":[2.94,4.05],"_q7":[2.27,4.46],"_q8":[1.55,4.76],"_q9":[0.78,4.94],"_q10":[0,5],"_q11":[-0.78,4.94],"_q12":[-1.55,4.76],"_q13":[-2.27,4.46],"_q14":[-2.94,4.05],"_q15":[-3.54,3.54],"_q16":[-4.05,2.94],"_q17":[-4.46,2.27],"_q18":[-4.76,1.55],"_q19":[-4.94,0.78],"_q20":[-5,0],"_q21":[-4.94,-0.78],"_q22":[-4.76,-1.55],"_q23":[-4.46,-2.27],"_q24":[-4.05,-2.94],"_q25":[-3.54,-3.54],"_q26":[-2.94,-4.05],"_q27":[-2.27,-4.46],"_q28":[-1.55,-4.76],"_q29":[-0.78,-4.94],"_q30":[0,-5],"_q31":[0.78,-4.94],"_q32":[1.55,-4.76],"_q33":[2.27,-4.46],"_q34":[2.94,-4.05],"_q35":[3.54,-3.54],"_q36":[4.05,-2.94],"_q37":[4.46,-2.27],"_q38":[4.76,-1.55],"_q39":[4.94,-0.78],"_q40":[5,0],"_q41":[3,0],"_q42":[2.93,-0.62],"_q43":[2.74,-1.22],"_q44":[2.43,-1.76],"_q45":[2.01,-2.23],"_q46":[1.5,-2.6],"_q47":[0.93,-2.85],"_q48":[0.31,-2.98],"_q49":[-0.31,-2.98],"_q50":[-0.93,-2.85],"_q51":[-1.5,-2.6],"_q52":[-2.01,-2.23],"_q53":[-2.43,-1.76],"_q54":[-2.74,-1.22],"_q55":[-2.93,-0.62],"_q56":[-3,0],"_q57":[-2.93,0.62],"_q58":[-2.74,1.22],"_q59":[-2.43,1.76],"_q60":[-2.01,2.23],"_q61":[-1.5,2.6],"_q62":[-0.93,2.85],"_q63":[-0.31,2.98],"_q64":[0.31,2.98],"_q65":[0.93,2.85],"_q66":[1.5,2.6],"_q67":[2.01,2.23],"_q68":[2.43,1.76],"_q69":[2.74,1.22],"_q70":[2.93,0.62],"_q71":[3,0],"O":[0,0],"A":[5,0],"B":[3,0]},"seg":[["O","A"]],"circ":[{"c":"O","r":5},{"c":"O","r":3}],"fill":[["_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12","_q13","_q14","_q15","_q16","_q17","_q18","_q19","_q20","_q21","_q22","_q23","_q24","_q25","_q26","_q27","_q28","_q29","_q30","_q31","_q32","_q33","_q34","_q35","_q36","_q37","_q38","_q39","_q40","_q41","_q42","_q43","_q44","_q45","_q46","_q47","_q48","_q49","_q50","_q51","_q52","_q53","_q54","_q55","_q56","_q57","_q58","_q59","_q60","_q61","_q62","_q63","_q64","_q65","_q66","_q67","_q68","_q69","_q70","_q71"]],"len":[],"dots":["O"],"txt":[{"at":[0,-6.4],"t":"S = π(R² − r²)"},{"at":[3.8,0.5],"t":"r"},{"at":[1.5,-0.6],"t":"R"}],"w":280}

> **Ejemplo:** $R = 5$ y $r = 3$: $S = \pi(25 - 9) = 16\pi$.

**Segmento circular:** región entre una cuerda y su arco. Se calcula como **sector menos triángulo**.

@fig {"t":"geo","pts":{"_q0":[4.24,4.24],"_q1":[3.9,4.56],"_q2":[3.53,4.85],"_q3":[3.13,5.12],"_q4":[2.72,5.35],"_q5":[2.3,5.54],"_q6":[1.85,5.71],"_q7":[1.4,5.83],"_q8":[0.94,5.93],"_q9":[0.47,5.98],"_q10":[0,6],"_q11":[-0.47,5.98],"_q12":[-0.94,5.93],"_q13":[-1.4,5.83],"_q14":[-1.85,5.71],"_q15":[-2.3,5.54],"_q16":[-2.72,5.35],"_q17":[-3.13,5.12],"_q18":[-3.53,4.85],"_q19":[-3.9,4.56],"_q20":[-4.24,4.24],"O":[0,0],"A":[4.24,4.24],"B":[-4.24,4.24]},"seg":[["O","A"],["O","B"],["A","B"]],"arc":[{"c":"O","r":6,"a0":45,"a1":135}],"fill":[["_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12","_q13","_q14","_q15","_q16","_q17","_q18","_q19","_q20"]],"ang":[{"v":"O","a":"A","b":"B","t":"90°"}],"len":[["O","A","6"]],"txt":[{"at":[0,-1],"t":"Segmento = sector − triángulo"}],"w":300}

> **Ejemplo:** $r = 6$ y $\theta = 90^\circ$: sector $= 9\pi$, triángulo $= \dfrac{6 \cdot 6}{2} = 18$. El segmento mide $9\pi - 18$.

> **Truco:** en un cuadrante (cuarto de círculo) de radio $r$, el triángulo rectángulo es de área $\dfrac{r^2}{2}$ y el segmento es $\dfrac{\pi r^2}{4} - \dfrac{r^2}{2}$.

@teoria Relación entre áreas
Muchos problemas no piden el valor sino **cómo se reparte** el área. Estas cuatro ideas resuelven casi todos:

**1. Misma altura.** Si dos triángulos tienen la **misma altura** (vértice común y bases sobre una misma recta), sus áreas son proporcionales a sus bases.

@fig {"t":"geo","pts":{"A":[2,5],"B":[0,0],"D":[3,0],"C":[8,0]},"seg":[["B","C"],["A","B"],["A","C"],["A","D","dash"]],"len":[["B","D","3"],["D","C","5"]],"fill":[["A","B","D"]],"txt":[{"at":[4,-1.3],"t":"S₁ : S₂ = BD : DC = 3 : 5"}],"w":320}

> **Ejemplo:** si $BD = 3$ y $DC = 5$, el triángulo ABC se reparte en áreas $3k$ y $5k$. Si el área total es 160, los triángulos miden 60 y 100.

**2. Mediana.** Una mediana divide al triángulo en **dos triángulos de igual área**.

@fig {"t":"geo","pts":{"A":[2,5],"B":[0,0],"M":[4,0],"C":[8,0]},"seg":[["B","C"],["A","B"],["A","C"],["A","M","dash"]],"tick":[["B","M",1],["M","C",1]],"fill":[["A","B","M"]],"txt":[{"at":[4,-1.3],"t":"la mediana AM divide al área en dos partes iguales"}],"w":320}

**3. Baricentro.** Las tres medianas dividen al triángulo en **6 triángulos de igual área**.

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[2.5,5.5],"G":[3.5,1.83],"_m1":[4,0],"_m2":[5.25,2.75],"_m3":[1.25,2.75]},"seg":[["A","B"],["B","C"],["C","A"],["C","_m1"],["A","_m2"],["B","_m3"]],"dots":["G"],"txt":[{"at":[4,-1.3],"t":"las 6 regiones tienen igual área"}],"w":300}

> **Ejemplo:** si el triángulo mide 90, cada región pequeña mide 15. El triángulo BGC (dos regiones) mide 30, o sea $\dfrac{1}{3}$ del total.

**4. Semejanza.** Una paralela a un lado forma un triángulo pequeño **semejante** al grande. Si la razón de sus lados es $k$, la razón de sus áreas es $k^2$.

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[4,8],"D":[2,4],"E":[7,4]},"seg":[["A","B"],["B","C"],["C","A"],["D","E","accent"]],"fill":[["D","E","C"]],"txt":[{"at":[5,-1.3],"t":"razón k = 1/2  ⇒  áreas 1 : 4"}],"w":300}

$$\frac{S_{\text{pequeño}}}{S_{\text{grande}}} = k^2$$

> **Ejemplo:** si los lados del triángulo pequeño son la mitad de los del grande ($k = \tfrac{1}{2}$), su área es $\tfrac{1}{4}$ del total y el trapecio restante es $\tfrac{3}{4}$.

@teoria Regiones sombreadas
Una región sombreada casi siempre se obtiene **sumando** o **restando** figuras conocidas:

1. Identifica las figuras simples que forman o rodean a la región (cuadrados, triángulos, sectores).
2. Escribe: $\text{área sombreada} = \text{área total} - \text{áreas que no están sombreadas}$ (o la suma de las partes sombreadas).
3. Si hay **simetría**, calcula una parte y multiplica.
4. Si hay partes iguales que se pueden mover para formar una figura conocida, **reacomódalas**.

@fig {"t":"geo","pts":{"A":[0,0],"B":[10,0],"C":[10,10],"D":[0,10],"O":[5,5],"_k0":[0,0],"_k1":[10,0],"_k2":[10,10],"_k3":[0,10],"_q0":[5,0],"_q1":[4.35,0.04],"_q2":[3.71,0.17],"_q3":[3.09,0.38],"_q4":[2.5,0.67],"_q5":[1.96,1.03],"_q6":[1.46,1.46],"_q7":[1.03,1.96],"_q8":[0.67,2.5],"_q9":[0.38,3.09],"_q10":[0.17,3.71],"_q11":[0.04,4.35],"_q12":[0,5],"_q13":[5,0],"_q14":[5.65,0.04],"_q15":[6.29,0.17],"_q16":[6.91,0.38],"_q17":[7.5,0.67],"_q18":[8.04,1.03],"_q19":[8.54,1.46],"_q20":[8.97,1.96],"_q21":[9.33,2.5],"_q22":[9.62,3.09],"_q23":[9.83,3.71],"_q24":[9.96,4.35],"_q25":[10,5],"_q26":[5,10],"_q27":[5.65,9.96],"_q28":[6.29,9.83],"_q29":[6.91,9.62],"_q30":[7.5,9.33],"_q31":[8.04,8.97],"_q32":[8.54,8.54],"_q33":[8.97,8.04],"_q34":[9.33,7.5],"_q35":[9.62,6.91],"_q36":[9.83,6.29],"_q37":[9.96,5.65],"_q38":[10,5],"_q39":[5,10],"_q40":[4.35,9.96],"_q41":[3.71,9.83],"_q42":[3.09,9.62],"_q43":[2.5,9.33],"_q44":[1.96,8.97],"_q45":[1.46,8.54],"_q46":[1.03,8.04],"_q47":[0.67,7.5],"_q48":[0.38,6.91],"_q49":[0.17,6.29],"_q50":[0.04,5.65],"_q51":[0,5]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"circ":[{"c":"O","r":5}],"shade":[["_k0","_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12"],["_k1","_q13","_q14","_q15","_q16","_q17","_q18","_q19","_q20","_q21","_q22","_q23","_q24","_q25"],["_k2","_q26","_q27","_q28","_q29","_q30","_q31","_q32","_q33","_q34","_q35","_q36","_q37","_q38"],["_k3","_q39","_q40","_q41","_q42","_q43","_q44","_q45","_q46","_q47","_q48","_q49","_q50","_q51"]],"len":[["A","B","10 m"]],"w":300,"cap":"Región sombreada = cuadrado − círculo"}

> **Ejemplo:** en un cuadrado de 10 m con una circunferencia inscrita (radio 5), la región sombreada de las cuatro esquinas es $100 - 25\pi$. Con $\pi \approx 3{,}14$ da $\approx 21{,}5\ \text{m}^2$.

> **Truco:** cuatro cuartos de círculo del mismo radio forman **un círculo completo**; dos semicírculos también. Úsalo para no calcular cada parte.

> **Ojo:** deja la respuesta en términos de $\pi$ si las alternativas lo hacen. No reemplaces $\pi$ por 3,14 a menos que lo pidan.

@formulas
- Triángulo: $S = \dfrac{b h}{2}$; equilátero $\dfrac{L^2\sqrt{3}}{4}$; $S = \dfrac{a b \sin\theta}{2}$; Herón $\sqrt{p(p-a)(p-b)(p-c)}$.
- Rectángulo $b h$; cuadrado $L^2$; paralelogramo $b h$; rombo $\dfrac{D d}{2}$; trapecio $\dfrac{(B+b)h}{2}$.
- Círculo $\pi r^2$; longitud $2\pi r$; sector $\pi r^2 \dfrac{\theta}{360^\circ}$; corona $\pi(R^2 - r^2)$.
- Segmento circular = sector − triángulo.
- Misma altura: áreas $\propto$ bases. Mediana: dos mitades. Baricentro: 6 partes iguales.
- Semejanza: razón de lados $k$ $\Rightarrow$ razón de áreas $k^2$.

@errores
- Usar el **lado inclinado** como altura en el paralelogramo o el trapecio.
- Olvidar dividir entre 2 en el triángulo, el rombo y el trapecio.
- Confundir radio con diámetro en $\pi r^2$ (si te dan el diámetro $d$, $r = \dfrac{d}{2}$).
- Elevar al cuadrado la razón de lados **una sola vez**: la razón de áreas es $k^2$, no $k$.
- Restar mal en la corona: es $\pi(R^2 - r^2)$, **no** $\pi(R - r)^2$.
- Calcular el área de un segmento circular como un sector, sin restar el triángulo.
- Mezclar unidades (m con cm) antes de multiplicar.

@ejemplo Área de un triángulo con Herón
@q
Un terreno triangular de Huancayo tiene lados de 13 m, 14 m y 15 m. Halla su área y la altura relativa al lado de 14 m.

@fig {"t":"geo","pts":{"B":[0,0],"C":[14,0],"A":[5,12],"H":[5,0]},"seg":[["B","C"],["C","A"],["A","B"],["A","H","dash"]],"ang":[{"v":"H","a":"C","b":"A","right":true}],"len":[["A","B","13"],["B","C","14"],["C","A","15"],["A","H","h"]],"fill":[["A","B","C"]],"w":340}
@idea
Se conocen los tres lados y no hay ángulo recto: se aplica la tarjeta **Área del triángulo** con la fórmula de Herón. Después, la altura sale de igualar con $\dfrac{b\,h}{2}$.
@trad
Semiperímetro: $p = \dfrac{13 + 14 + 15}{2} = 21$.

$$S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$$

Con base 14: $\dfrac{14\,h}{2} = 84$, entonces $7h = 84$ y $h = 12$.

**Respuesta: área $84\ \text{m}^2$ y altura 12 m.**
@fast
Los lados 13, 14 y 15 son muy conocidos: la altura sobre el lado 14 es 12, y parte la base en 5 y 9 (triángulos $5\text{-}12\text{-}13$ y $9\text{-}12\text{-}15$). Área $= \dfrac{14 \cdot 12}{2} = 84$ sin usar Herón.

@ejemplo Área de un paralelogramo con un ángulo
@q
Un lote tiene forma de paralelogramo con lados de 12 m y 10 m que forman un ángulo de $30^\circ$. ¿Cuál es su área?

@fig {"t":"geo","pts":{"A":[0,0],"B":[12,0],"D":[8.66,5],"C":[20.66,5],"H":[8.66,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["D","H","dash"]],"ang":[{"v":"A","a":"B","b":"D","t":"30°"},{"v":"H","a":"B","b":"D","right":true}],"len":[["A","B","12"],["A","D","10"],["D","H","h"]],"fill":[["A","B","C","D"]],"w":340}
@idea
Es un paralelogramo y no te dan la altura: hay que **construirla** con un triángulo notable (tarjeta **Área de los cuadriláteros** y tarjeta de triángulos notables).
@trad
Traza la altura DH desde D a la base AB. En el triángulo AHD, rectángulo en H con $\angle A = 30^\circ$, la hipotenusa $AD = 10$.

En el $30^\circ$-$60^\circ$ el cateto opuesto a $30^\circ$ es la mitad de la hipotenusa: $h = 5$.

$$S = b \cdot h = 12 \cdot 5 = 60$$

**Respuesta: $60\ \text{m}^2$.**
@fast
Fórmula del seno para un paralelogramo: $S = a\,b\,\sin\theta = 12 \cdot 10 \cdot \dfrac{1}{2} = 60$ (es el doble de la del triángulo).

@ejemplo Sector circular: área y arco
@q
Una porción de pastel con forma de sector circular tiene radio de 10 cm y ángulo central de $72^\circ$. Halla su área y la longitud de su borde curvo (el arco).

@fig {"t":"geo","pts":{"_q0":[10,0],"_q1":[9.98,0.63],"_q2":[9.92,1.25],"_q3":[9.82,1.87],"_q4":[9.69,2.49],"_q5":[9.51,3.09],"_q6":[9.3,3.68],"_q7":[9.05,4.26],"_q8":[8.76,4.82],"_q9":[8.44,5.36],"_q10":[8.09,5.88],"_q11":[7.71,6.37],"_q12":[7.29,6.85],"_q13":[6.85,7.29],"_q14":[6.37,7.71],"_q15":[5.88,8.09],"_q16":[5.36,8.44],"_q17":[4.82,8.76],"_q18":[4.26,9.05],"_q19":[3.68,9.3],"_q20":[3.09,9.51],"O":[0,0],"A":[10,0],"B":[3.0901699437494745,9.510565162951535]},"seg":[["O","A"],["O","B"]],"arc":[{"c":"O","r":10,"a0":0,"a1":72}],"fill":[["O","_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12","_q13","_q14","_q15","_q16","_q17","_q18","_q19","_q20"]],"ang":[{"v":"O","a":"A","b":"B","t":"72°"}],"len":[["O","A","10 cm"]],"w":300}
@idea
Se aplica la tarjeta **Círculo, sector, corona y segmento**. El ángulo central dice qué fracción del círculo es: $\dfrac{72}{360}$.
@trad
La fracción del círculo es $\dfrac{72^\circ}{360^\circ} = \dfrac{1}{5}$.

Área: $\dfrac{1}{5}\,\pi\,(10)^2 = 20\pi\ \text{cm}^2$.

Arco: $\dfrac{1}{5}\,(2\pi \cdot 10) = 4\pi$ cm.

**Respuesta: área $20\pi\ \text{cm}^2$ y arco $4\pi$ cm.**
@fast
$72^\circ$ es $\dfrac{1}{5}$ de vuelta (porque $5 \times 72 = 360$). Basta dividir entre 5 el círculo completo ($100\pi$) y la circunferencia ($20\pi$).

@ejercicio
id: ge-areas-e01
nivel: 1
diag: si
@q
Un terreno de Chilca tiene forma de trapecio isósceles con bases de 14 m y 8 m, y 6 m de altura. ¿Cuál es su área?

@fig {"t":"geo","pts":{"A":[0,0],"B":[14,0],"C":[11,6],"D":[3,6],"H":[3,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["D","H","dash"]],"ang":[{"v":"H","a":"B","b":"D","right":true}],"len":[["A","B","14 m"],["D","C","8 m"],["D","H","6 m"]],"fill":[["A","B","C","D"]],"w":340}
@opts
A) 132 m²
B) 84 m²
C) 66 m²
D) 48 m²
E) 72 m²
@ans C
@idea
Es un trapecio con bases y altura dadas: se usa $S = \dfrac{(B + b)\,h}{2}$ de la tarjeta **Área de los cuadriláteros**.
@trad
$$S = \frac{(14 + 8)\cdot 6}{2} = \frac{22 \cdot 6}{2} = 66$$

**Respuesta: 66 m² (C).** Las trampas: 132 es $22 \cdot 6$ (sin dividir entre 2) y 84 es $14 \cdot 6$ (solo la base mayor).
@fast
Base media del trapecio: $\dfrac{14 + 8}{2} = 11$. Área $= 11 \cdot 6 = 66$.

@ejercicio
id: ge-areas-e02
nivel: 1
@q
Una plaza de Concepción tiene forma de rombo, con diagonales de 30 m y 16 m. Se va a enlosar a S/ 40 el metro cuadrado. ¿Cuánto costará enlosarla toda?

@fig {"t":"geo","pts":{"A":[-15,0],"B":[0,-8],"C":[15,0],"D":[0,8],"O":[0,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","dash"],["B","D","dash"]],"ang":[{"v":"O","a":"C","b":"D","right":true}],"len":[["A","C","30 m"],["B","D","16 m"]],"fill":[["A","B","C","D"]],"w":340}
@opts
A) S/ 4 800
B) S/ 9 600
C) S/ 19 200
D) S/ 2 720
E) S/ 6 800
@ans B
@idea
En un rombo el área se calcula con las diagonales, $S = \dfrac{D\,d}{2}$. Luego se multiplica por el precio del metro cuadrado.
@trad
$$S = \frac{30 \cdot 16}{2} = 240\ \text{m}^2$$

Costo: $240 \cdot 40 = 9\,600$ soles.

**Respuesta: S/ 9 600 (B).** Si no divides entre 2 sale S/ 19 200; S/ 2 720 es el perímetro ($4 \cdot 17 = 68$ m) por 40.
@fast
Para el área puedes usar $15 \cdot 16 = 240$ (media diagonal por la otra diagonal). Luego $240 \cdot 40 = 24 \cdot 400 = 9\,600$.

@ejercicio
id: ge-areas-e03
nivel: 2
diag: si
@q
Una plaza cuadrada de 8 m de lado tiene un jardín en forma de cuarto de círculo de radio 4 m en cada una de sus cuatro esquinas. ¿Cuál es el área de la parte sombreada, la que queda fuera de los jardines?

@fig {"t":"geo","pts":{"A":[0,0],"B":[8,0],"C":[8,8],"D":[0,8],"_q0":[4,0],"_q1":[3.97,0.52],"_q2":[3.86,1.04],"_q3":[3.7,1.53],"_q4":[3.46,2],"_q5":[3.17,2.44],"_q6":[2.83,2.83],"_q7":[2.44,3.17],"_q8":[2,3.46],"_q9":[1.53,3.7],"_q10":[1.04,3.86],"_q11":[0.52,3.97],"_q12":[0,4],"_q13":[0,4],"_q14":[0.52,4.03],"_q15":[1.04,4.14],"_q16":[1.53,4.3],"_q17":[2,4.54],"_q18":[2.44,4.83],"_q19":[2.83,5.17],"_q20":[3.17,5.56],"_q21":[3.46,6],"_q22":[3.7,6.47],"_q23":[3.86,6.96],"_q24":[3.97,7.48],"_q25":[4,8],"_q26":[4,8],"_q27":[4.03,7.48],"_q28":[4.14,6.96],"_q29":[4.3,6.47],"_q30":[4.54,6],"_q31":[4.83,5.56],"_q32":[5.17,5.17],"_q33":[5.56,4.83],"_q34":[6,4.54],"_q35":[6.47,4.3],"_q36":[6.96,4.14],"_q37":[7.48,4.03],"_q38":[8,4],"_q39":[8,4],"_q40":[7.48,3.97],"_q41":[6.96,3.86],"_q42":[6.47,3.7],"_q43":[6,3.46],"_q44":[5.56,3.17],"_q45":[5.17,2.83],"_q46":[4.83,2.44],"_q47":[4.54,2],"_q48":[4.3,1.53],"_q49":[4.14,1.04],"_q50":[4.03,0.52],"_q51":[4,0]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"arc":[{"c":"A","r":4,"a0":0,"a1":90},{"c":"D","r":4,"a0":270,"a1":360},{"c":"C","r":4,"a0":180,"a1":270},{"c":"B","r":4,"a0":90,"a1":180}],"shade":[["_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12","_q13","_q14","_q15","_q16","_q17","_q18","_q19","_q20","_q21","_q22","_q23","_q24","_q25","_q26","_q27","_q28","_q29","_q30","_q31","_q32","_q33","_q34","_q35","_q36","_q37","_q38","_q39","_q40","_q41","_q42","_q43","_q44","_q45","_q46","_q47","_q48","_q49","_q50","_q51"]],"len":[["A","B","8 m"]],"w":300}
@opts
A) $64 - 16\pi$
B) $64 - 8\pi$
C) $64 - 4\pi$
D) $64 - 32\pi$
E) $16\pi$
@ans A
@idea
Es una región sombreada: **área total menos áreas no sombreadas**. Los cuatro cuartos de círculo iguales juntan un círculo completo (tarjeta **Regiones sombreadas**).
@trad
Área del cuadrado: $8^2 = 64$.

Los cuatro cuartos de círculo de radio 4 forman un círculo completo: $\pi \cdot 4^2 = 16\pi$.

$$S_{\text{sombreada}} = 64 - 16\pi$$

**Respuesta: $64 - 16\pi$ (A).** La alternativa $64 - 4\pi$ es el área de **un solo** cuarto de círculo restada ($\dfrac{16\pi}{4} = 4\pi$).
@fast
$4 \times \dfrac{1}{4}$ de círculo $=$ 1 círculo. No hace falta calcular cada esquina.

@ejercicio
id: ge-areas-e04
nivel: 2
@q
En un parque circular de Huancayo, dos circunferencias concéntricas forman una pista de adoquines (la región entre ambas). Una cuerda de 24 m de la circunferencia mayor es tangente a la menor. ¿Cuál es el área de la pista?

@fig {"t":"geo","pts":{"O":[0,0],"A":[-12,5],"B":[12,5],"M":[0,5],"_q0":[13,0],"_q1":[12.93,1.36],"_q2":[12.72,2.7],"_q3":[12.36,4.02],"_q4":[11.88,5.29],"_q5":[11.26,6.5],"_q6":[10.52,7.64],"_q7":[9.66,8.7],"_q8":[8.7,9.66],"_q9":[7.64,10.52],"_q10":[6.5,11.26],"_q11":[5.29,11.88],"_q12":[4.02,12.36],"_q13":[2.7,12.72],"_q14":[1.36,12.93],"_q15":[0,13],"_q16":[-1.36,12.93],"_q17":[-2.7,12.72],"_q18":[-4.02,12.36],"_q19":[-5.29,11.88],"_q20":[-6.5,11.26],"_q21":[-7.64,10.52],"_q22":[-8.7,9.66],"_q23":[-9.66,8.7],"_q24":[-10.52,7.64],"_q25":[-11.26,6.5],"_q26":[-11.88,5.29],"_q27":[-12.36,4.02],"_q28":[-12.72,2.7],"_q29":[-12.93,1.36],"_q30":[-13,0],"_q31":[-12.93,-1.36],"_q32":[-12.72,-2.7],"_q33":[-12.36,-4.02],"_q34":[-11.88,-5.29],"_q35":[-11.26,-6.5],"_q36":[-10.52,-7.64],"_q37":[-9.66,-8.7],"_q38":[-8.7,-9.66],"_q39":[-7.64,-10.52],"_q40":[-6.5,-11.26],"_q41":[-5.29,-11.88],"_q42":[-4.02,-12.36],"_q43":[-2.7,-12.72],"_q44":[-1.36,-12.93],"_q45":[0,-13],"_q46":[1.36,-12.93],"_q47":[2.7,-12.72],"_q48":[4.02,-12.36],"_q49":[5.29,-11.88],"_q50":[6.5,-11.26],"_q51":[7.64,-10.52],"_q52":[8.7,-9.66],"_q53":[9.66,-8.7],"_q54":[10.52,-7.64],"_q55":[11.26,-6.5],"_q56":[11.88,-5.29],"_q57":[12.36,-4.02],"_q58":[12.72,-2.7],"_q59":[12.93,-1.36],"_q60":[13,0],"_q61":[5,0],"_q62":[4.94,-0.78],"_q63":[4.76,-1.55],"_q64":[4.46,-2.27],"_q65":[4.05,-2.94],"_q66":[3.54,-3.54],"_q67":[2.94,-4.05],"_q68":[2.27,-4.46],"_q69":[1.55,-4.76],"_q70":[0.78,-4.94],"_q71":[0,-5],"_q72":[-0.78,-4.94],"_q73":[-1.55,-4.76],"_q74":[-2.27,-4.46],"_q75":[-2.94,-4.05],"_q76":[-3.54,-3.54],"_q77":[-4.05,-2.94],"_q78":[-4.46,-2.27],"_q79":[-4.76,-1.55],"_q80":[-4.94,-0.78],"_q81":[-5,0],"_q82":[-4.94,0.78],"_q83":[-4.76,1.55],"_q84":[-4.46,2.27],"_q85":[-4.05,2.94],"_q86":[-3.54,3.54],"_q87":[-2.94,4.05],"_q88":[-2.27,4.46],"_q89":[-1.55,4.76],"_q90":[-0.78,4.94],"_q91":[0,5],"_q92":[0.78,4.94],"_q93":[1.55,4.76],"_q94":[2.27,4.46],"_q95":[2.94,4.05],"_q96":[3.54,3.54],"_q97":[4.05,2.94],"_q98":[4.46,2.27],"_q99":[4.76,1.55],"_q100":[4.94,0.78],"_q101":[5,0]},"seg":[["A","B"]],"circ":[{"c":"O","r":13},{"c":"O","r":5}],"ang":[{"v":"M","a":"B","b":"O","right":true}],"len":[["A","B","24 m"]],"dots":["O","M"],"w":320,"shade":[["_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12","_q13","_q14","_q15","_q16","_q17","_q18","_q19","_q20","_q21","_q22","_q23","_q24","_q25","_q26","_q27","_q28","_q29","_q30","_q31","_q32","_q33","_q34","_q35","_q36","_q37","_q38","_q39","_q40","_q41","_q42","_q43","_q44","_q45","_q46","_q47","_q48","_q49","_q50","_q51","_q52","_q53","_q54","_q55","_q56","_q57","_q58","_q59","_q60","_q61","_q62","_q63","_q64","_q65","_q66","_q67","_q68","_q69","_q70","_q71","_q72","_q73","_q74","_q75","_q76","_q77","_q78","_q79","_q80","_q81","_q82","_q83","_q84","_q85","_q86","_q87","_q88","_q89","_q90","_q91","_q92","_q93","_q94","_q95","_q96","_q97","_q98","_q99","_q100","_q101"]]}
@opts
A) $169\pi\ \text{m}^2$
B) $25\pi\ \text{m}^2$
C) $288\pi\ \text{m}^2$
D) $144\pi\ \text{m}^2$
E) $72\pi\ \text{m}^2$
@ans D
@idea
La pista es una **corona circular**, $S = \pi(R^2 - r^2)$. La cuerda tangente a la circunferencia menor es el dato que reemplaza a los radios: su mitad, $r$ y $R$ forman un triángulo rectángulo.
@trad
Sea M el punto de tangencia: $OM = r$ y $OM \perp AB$, así que M es el punto medio de la cuerda: $AM = 12$.

En el triángulo rectángulo OMA: $R^2 = r^2 + 12^2$, entonces $R^2 - r^2 = 144$.

$$S = \pi(R^2 - r^2) = 144\pi$$

**Respuesta: $144\pi\ \text{m}^2$ (D).** Las trampas: $169\pi$ es solo el círculo mayor, $25\pi$ el menor y $288\pi$ sale de duplicar.
@fast
En una corona con cuerda tangente $c$, el área es siempre $\pi\left(\dfrac{c}{2}\right)^2 = \pi \cdot 12^2 = 144\pi$, **sin conocer los radios** (con $R = 13$ y $r = 5$ también sale $144\pi$).

@ejercicio
id: ge-areas-e05
nivel: 2
@q
El terreno triangular ABC tiene un área de 120 m². G es el baricentro, y M y N son los puntos medios de BC y AC. ¿Cuál es el área del cuadrilátero sombreado GMCN?

@fig {"t":"geo","pts":{"A":[3,9],"B":[0,0],"C":[12,0],"M":[6,0],"N":[7.5,4.5],"G":[5,3]},"seg":[["A","B"],["B","C"],["C","A"],["A","M","dash"],["B","N","dash"]],"shade":[["G","M","C","N"]],"dots":["G"],"w":320}
@opts
A) 20 m²
B) 24 m²
C) 30 m²
D) 60 m²
E) 40 m²
@ans E
@idea
G es el **baricentro** y las medianas AM y BN dividen al triángulo en **6 regiones de igual área** (tarjeta **Relación entre áreas**).
@trad
Cada región pequeña mide $\dfrac{120}{6} = 20\ \text{m}^2$.

El cuadrilátero GMCN está formado por 2 de esas regiones (GMC y GCN): $2 \cdot 20 = 40$.

**Respuesta: 40 m² (E).** La alternativa 20 es una sola región y 60 es la mitad del triángulo.
@fast
Las dos medianas que se cruzan en G dejan un cuadrilátero que siempre es $\dfrac{1}{3}$ del total: $\dfrac{120}{3} = 40$.

@ejercicio
id: ge-areas-e06
nivel: 2
@q
En el terreno triangular ABC, de 150 m² de área, se traza DE paralela a AC, con D en AB y E en BC, de modo que $\dfrac{BD}{DA} = \dfrac{2}{3}$. Halla el área del trapecio ADEC (sombreado).

@fig {"t":"geo","pts":{"A":[0,0],"C":[12,0],"B":[5,9],"D":[3,5.4],"E":[7.8,5.4]},"seg":[["A","B"],["B","C"],["C","A"],["D","E"]],"shade":[["A","D","E","C"]],"tick":[],"w":320}
@opts
A) 24 m²
B) 126 m²
C) 90 m²
D) 60 m²
E) 96 m²
@ans B
@idea
La paralela DE forma el triángulo BDE **semejante** a ABC. La razón de lados da la razón de áreas, $k^2$ (tarjeta **Relación entre áreas**, punto 4).
@trad
$BD : DA = 2 : 3$, entonces $BD : BA = 2 : 5$ y la razón de semejanza es $k = \dfrac{2}{5}$.

Área del triángulo pequeño: $150 \cdot \left(\dfrac{2}{5}\right)^2 = 150 \cdot \dfrac{4}{25} = 24$.

Trapecio: $150 - 24 = 126$.

**Respuesta: 126 m² (B).** El valor 24 es el triángulo BDE (no el trapecio) y 90 sale de usar $k$ sin elevar al cuadrado ($150 \cdot \tfrac{3}{5}$).
@fast
Las áreas están en razón $4 : 25$. El triángulo pequeño tiene 4 partes y el trapecio $25 - 4 = 21$. Cada parte vale $\dfrac{150}{25} = 6$, y el trapecio $21 \cdot 6 = 126$.

@ejercicio
id: ge-areas-e07
nivel: 3
@q
Una ventana tiene forma de segmento circular: la región comprendida entre una cuerda y su arco. El radio del arco es de 12 dm y la cuerda subtiende un ángulo central de $60^\circ$. ¿Cuál es el área del vidrio?

@fig {"t":"geo","pts":{"_q0":[6,10.39],"_q1":[5.45,10.69],"_q2":[4.88,10.96],"_q3":[4.3,11.2],"_q4":[3.71,11.41],"_q5":[3.11,11.59],"_q6":[2.49,11.74],"_q7":[1.88,11.85],"_q8":[1.25,11.93],"_q9":[0.63,11.98],"_q10":[0,12],"_q11":[-0.63,11.98],"_q12":[-1.25,11.93],"_q13":[-1.88,11.85],"_q14":[-2.49,11.74],"_q15":[-3.11,11.59],"_q16":[-3.71,11.41],"_q17":[-4.3,11.2],"_q18":[-4.88,10.96],"_q19":[-5.45,10.69],"_q20":[-6,10.39],"O":[0,0],"A":[6,10.39],"B":[-6,10.39]},"seg":[["O","A"],["O","B"],["A","B"]],"arc":[{"c":"O","r":12,"a0":60,"a1":120}],"shade":[["_q0","_q1","_q2","_q3","_q4","_q5","_q6","_q7","_q8","_q9","_q10","_q11","_q12","_q13","_q14","_q15","_q16","_q17","_q18","_q19","_q20"]],"ang":[{"v":"O","a":"A","b":"B","t":"60°"}],"len":[["O","A","12 m"]],"w":300}
@opts
A) $24\pi - 18\sqrt{3}$
B) $12\pi - 36\sqrt{3}$
C) $24\pi - 36\sqrt{3}$
D) $144\pi - 36\sqrt{3}$
E) $24\pi - 72\sqrt{3}$
@ans C
@idea
Es un **segmento circular**: sector menos triángulo. Con $\theta = 60^\circ$ y radios iguales, el triángulo OAB es **equilátero** (tarjeta **Círculo, sector, corona y segmento**).
@trad
Sector: $\pi \cdot 12^2 \cdot \dfrac{60}{360} = \dfrac{144\pi}{6} = 24\pi$.

Triángulo OAB: tiene dos lados de 12 y ángulo de $60^\circ$ entre ellos, por tanto es equilátero de lado 12:

$$S_\triangle = \frac{12^2\sqrt{3}}{4} = 36\sqrt{3}$$

Segmento: $24\pi - 36\sqrt{3}$ dm² $\approx 13{,}0$ dm².

**Respuesta: $24\pi - 36\sqrt{3}$ (C).** La alternativa con $18\sqrt{3}$ usa la mitad del triángulo y la de $144\pi$ olvida el factor $\dfrac{1}{6}$.
@fast
Con $\theta = 60^\circ$ el sector es $\dfrac{1}{6}$ del círculo y el triángulo es equilátero. Descarta: el resultado debe ser positivo, $24\pi \approx 75{,}4$ y $36\sqrt{3} \approx 62{,}4$ (la opción de $72\sqrt{3} \approx 124{,}7$ daría negativo).

@ejercicio
id: ge-areas-e08
nivel: 3
@q
Un terreno rectangular ABCD de Jauja mide 18 m de largo (AB) y 12 m de ancho (BC). M es el punto medio de BC, y el segmento AM corta a la diagonal BD en P. ¿Cuál es el área del triángulo ABP (sombreado)?

@fig {"t":"geo","pts":{"A":[0,0],"B":[18,0],"C":[18,12],"D":[0,12],"M":[18,6],"P":[12,4]},"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","M"],["B","D"]],"shade":[["A","B","P"]],"len":[["A","B","18"],["B","C","12"]],"dots":["P"],"w":340}
@opts
A) 27 m²
B) 54 m²
C) 48 m²
D) 36 m²
E) 72 m²
@ans D
@idea
Se combinan dos tarjetas: **semejanza** (BM es paralela a AD, los triángulos PBM y PDA son semejantes) y **misma altura** para repartir el área del triángulo ABD.
@trad
Como $BM \parallel AD$, los triángulos PBM y PDA son semejantes con razón $\dfrac{BM}{DA} = \dfrac{6}{12} = \dfrac{1}{2}$. Entonces $BP : PD = 1 : 2$, es decir $BP = \dfrac{1}{3}BD$.

El triángulo ABD es la mitad del rectángulo: $\dfrac{18 \cdot 12}{2} = 108\ \text{m}^2$.

Los triángulos ABP y ABD comparten el vértice A y tienen bases BP y BD sobre la misma recta, así que tienen la misma altura:

$$S_{ABP} = \frac{1}{3} \cdot 108 = 36$$

**Respuesta: 36 m² (D).** La alternativa 72 es $\dfrac{2}{3}$ de 108 (se confunde BP con PD).
@fast
Con coordenadas, A = (0; 0): P = (12; 4). Entonces el triángulo ABP tiene base $AB = 18$ y altura 4: $\dfrac{18 \cdot 4}{2} = 36$.
