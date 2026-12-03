@ejercicio
id: ar-regla-tres-p01
tema: ar-regla-tres
nivel: 3
pred: 2027-I
@q
Doce artesanas de Hualhuas tejen 18 chompas en 10 días. ¿Cuántas artesanas de doble eficiencia se necesitarán para tejer 24 chompas de un modelo de doble dificultad en solo 5 días?
@opts
A) 16
B) 64
C) 8
D) 24
E) 32
@ans E
@idea
Es una **regla de tres compuesta**. Las artesanas necesarias son *directamente* proporcionales a la obra (chompas) y a la dificultad, e *inversamente* proporcionales a la eficiencia y a los días. Por eso es constante:

$$\frac{\text{artesanas}\times\text{eficiencia}\times\text{días}}{\text{chompas}\times\text{dificultad}}$$
@pista
Toma eficiencia 1 y dificultad 1 en la primera situación; en la segunda, eficiencia 2 y dificultad 2.
@trad
Ordena los datos:

| | Artesanas | Eficiencia | Días | Chompas | Dificultad |
|---|---|---|---|---|---|
| Antes | 12 | 1 | 10 | 18 | 1 |
| Ahora | $x$ | 2 | 5 | 24 | 2 |

Iguala la constante en las dos filas:

$$\frac{12\cdot 1\cdot 10}{18\cdot 1}=\frac{x\cdot 2\cdot 5}{24\cdot 2}\;\Rightarrow\;\frac{120}{18}=\frac{10x}{48}$$

Despeja: $10x=\dfrac{120\cdot 48}{18}=320$, así que $x=32$.

**Respuesta: 32 (E).**
@fast
Por factores, preguntando si cada cambio pide más o menos artesanas: más chompas ($\times\tfrac{24}{18}$), doble dificultad ($\times 2$), menos días ($\times\tfrac{10}{5}$) y doble eficiencia ($\times\tfrac12$):

$$12\cdot\frac{4}{3}\cdot 2\cdot 2\cdot\frac12=32$$

Si olvidas la dificultad sale 16; si olvidas la eficiencia, 64; si tratas los días como directos, 8.

@ejercicio
id: ar-regla-tres-p02
tema: ar-regla-tres
nivel: 4
pred: 2027-I
@q
Con «$x$» máquinas se puede afirmar un tramo de carretera en 24 días, y con «$x + 6$» máquinas se afirma un tramo igual, pero de doble dificultad, en 32 días. ¿En cuántos días afirmarán «$x + 4$» máquinas un tramo igual cuya dificultad es 50 % mayor que la del primero?
@opts
A) 18
B) 36
C) 27
D) 24
E) 30
@ans C
@idea
**Regla de tres compuesta** con máquinas, días y dificultad: el cociente $\dfrac{\text{máquinas}\times\text{días}}{\text{dificultad}}$ es constante. Con las dos primeras situaciones hallas $x$; luego aplicas la constante a la tercera. Una dificultad 50 % mayor significa dificultad $1{,}5$ si la primera es 1.
@pista
Primero: $\dfrac{x\cdot 24}{1}=\dfrac{(x+6)\cdot 32}{2}$.
@trad
Toma la dificultad del primer tramo como 1; la del segundo es 2 y la del tercero, $1{,}5$.

| Máquinas | Días | Dificultad |
|---|---|---|
| $x$ | 24 | 1 |
| $x+6$ | 32 | 2 |
| $x+4$ | $t$ | $1{,}5$ |

Con las dos primeras filas:

$$\frac{x\cdot 24}{1}=\frac{(x+6)\cdot 32}{2}\;\Rightarrow\;24x=16x+96\;\Rightarrow\;x=12$$

La constante vale $12\cdot 24=288$. En la tercera fila hay $x+4=16$ máquinas:

$$\frac{16\cdot t}{1{,}5}=288\;\Rightarrow\;16t=432\;\Rightarrow\;t=27$$

**Respuesta: 27 días (C).**
@fast
Con $x=12$, las 16 máquinas harían el primer tramo en $\dfrac{288}{16}=18$ días; como el nuevo es 50 % más difícil, tardan $18\cdot 1{,}5=27$ días. (18 es la trampa de olvidar la dificultad.)

@ejercicio
id: ar-regla-tres-p03
tema: ar-regla-tres
nivel: 4
pred: 2027-I
@q
Una municipalidad del valle del Mantaro contrató a 18 obreros para construir un parque en 36 días, trabajando 8 h/d. Al término de 9 días se retiraron 6 obreros, y los que quedaron trabajaron 16 días más a razón de 6 h/d. ¿Qué fracción de la obra falta terminar?
@opts
A) $\dfrac{17}{36}$
B) $\dfrac{19}{36}$
C) $\dfrac{5}{12}$
D) $\dfrac{23}{36}$
E) $\dfrac{13}{36}$
@ans B
@idea
Mide la obra en **obrero-horas**: (obreros) $\times$ (días) $\times$ (horas por día). La obra completa equivale a lo que harían los 18 obreros en 36 días a 8 h/d; cada etapa aporta su propio producto, y lo que falta es el total menos lo hecho.
@pista
Total: $18\cdot 36\cdot 8$. Etapa 1: 18 obreros, 9 días, 8 h/d. Etapa 2: 12 obreros, 16 días, 6 h/d.
@trad
Obra total:

$$T=18\cdot 36\cdot 8=5\,184 \text{ obrero-horas}$$

Etapa 1 (18 obreros, 9 días, 8 h/d): $18\cdot 9\cdot 8=1\,296$.

Etapa 2 (se retiran 6 y quedan 12 obreros, 16 días, 6 h/d): $12\cdot 16\cdot 6=1\,152$.

Lo hecho: $1\,296+1\,152=2\,448$. Lo que falta: $5\,184-2\,448=2\,736$.

$$\frac{2\,736}{5\,184}=\frac{19}{36}$$

**Respuesta: $\dfrac{19}{36}$ (B).**
@fast
Etapa 1: el equipo completo trabajó 9 de los 36 días con la jornada prevista, o sea $\dfrac{9}{36}$. Etapa 2: $\dfrac{12}{18}\cdot\dfrac{16}{36}\cdot\dfrac{6}{8}=\dfrac{2}{9}=\dfrac{8}{36}$. Se hizo $\dfrac{17}{36}$ (la trampa A) y falta $\dfrac{19}{36}$.

@ejercicio
id: ar-regla-tres-p04
tema: ar-regla-tres
nivel: 4
pred: 2027-I
@q
Dos varones y tres mujeres cosechan la papa de una chacra de Concepción en 15 días. Lo que un varón cosecha en 4 horas, una mujer lo cosecha en 5 horas. ¿En cuántos días cinco varones y dos mujeres cosecharán una chacra de doble extensión que la anterior?
@opts
A) 20
B) 23
C) 30
D) 10
E) 25
@ans A
@idea
Para el mismo trabajo, el **rendimiento** y el **tiempo** son inversamente proporcionales: si el varón tarda 4 h donde la mujer tarda 5 h, sus rendimientos están en la razón $5:4$. Con esos rendimientos, la obra se mide como (rendimiento total por día) $\times$ (días).
@pista
Rendimiento de un varón: 5; de una mujer: 4. ¿Cuánto rinde por día cada grupo?
@trad
Asigna rendimientos: varón $=5$ y mujer $=4$ (el que tarda menos rinde más).

Primer grupo: $2(5)+3(4)=22$ unidades por día. Su chacra equivale a $22\cdot 15=330$ unidades.

La nueva chacra es el doble: $2\cdot 330=660$ unidades.

Segundo grupo: $5(5)+2(4)=33$ unidades por día.

$$t=\frac{660}{33}=20 \text{ días}$$

**Respuesta: 20 días (A).**
@fast
$$t=15\cdot 2\cdot\frac{2(5)+3(4)}{5(5)+2(4)}=30\cdot\frac{22}{33}=20$$

Si tomas la razón al revés (varón 4, mujer 5) obtienes la trampa 23.

@ejercicio
id: ar-regla-tres-p05
tema: ar-regla-tres
nivel: 5
pred: 2027-I
@q
Una cuadrilla de 30 obreros se comprometió a construir un canal de riego en el valle del Mantaro en 45 días, trabajando 8 h/d. Al cabo de 15 días solo había hecho los $\dfrac{2}{9}$ de la obra. Para cumplir el plazo, desde ese momento todos trabajarán 10 h/d y se contratarán aprendices, cada uno de los cuales rinde el 80 % de lo que rinde un obrero de la cuadrilla. ¿Cuántos aprendices se deben contratar?
@opts
A) 12
B) 42
C) 18
D) 15
E) 45
@ans D
@idea
Con lo ya avanzado calculas la **obra total en obrero-horas**: si $30\cdot 15\cdot 8$ obrero-horas hicieron $\dfrac29$, la obra completa vale $\dfrac92$ de eso. Lo que falta se cubre con los 30 obreros en la nueva jornada y, el resto, con aprendices que valen $0{,}8$ de obrero cada uno.
@pista
Quedan $45-15=30$ días a 10 h/d. ¿Cuántas obrero-horas faltan y cuántas ponen los 30 obreros?
@trad
Lo hecho: $30\cdot 15\cdot 8=3\,600$ obrero-horas, que son $\dfrac29$ de la obra. Obra total:

$$3\,600\cdot\frac92=16\,200 \text{ obrero-horas}$$

Falta: $16\,200-3\,600=12\,600$ obrero-horas.

En los 30 días que quedan, a 10 h/d, los 30 obreros aportan $30\cdot 30\cdot 10=9\,000$. Quedan sin cubrir $12\,600-9\,000=3\,600$.

Cada aprendiz aporta $0{,}8\cdot 30\cdot 10=240$ obrero-horas, entonces:

$$\text{aprendices}=\frac{3\,600}{240}=15$$

**Respuesta: 15 (D).**
@fast
Si los refuerzos fueran obreros normales: $\dfrac{12\,600}{30\cdot 10}=42$ obreros en total, es decir, 12 más. Como cada aprendiz rinde $\dfrac45$ de obrero, se necesitan $12\cdot\dfrac54=15$. (42 y 12 son las trampas de no restar a la cuadrilla o de olvidar el 80 %.)
