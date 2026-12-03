# Guía de Física (Física I y Física II)

La UNCP pregunta Física en las Áreas I y II: unas 5 o 6 preguntas por examen, dentro del bloque de
ciencias (mezcladas con Química y Biología). El programa las enseña en dos cursos: **Física I**
(mecánica) y **Física II** (ondas, fluidos, calor, electricidad, magnetismo, óptica y física moderna).
Lee también `contenido/FORMATO.md` (formato y figuras de física) y la guía que corresponda a tu tarea.

## Qué entra en cada tema (para clasificar sin dudar)

| id | Contenido |
|---|---|
| `f1-dimensional` | Magnitudes fundamentales y derivadas del SI, prefijos, notación científica, ecuaciones dimensionales, principio de homogeneidad. |
| `f1-vectores` | Suma de vectores (paralelogramo, polígono), descomposición rectangular, vectores unitarios, resultante máxima y mínima. |
| `f1-mru` | MRU, MRUV, tiempo de encuentro y de alcance, gráficas x–t, v–t y a–t (áreas y pendientes). |
| `f1-caida` | Caída libre y lanzamiento vertical (subida, bajada, altura máxima, tiempo de vuelo). |
| `f1-parabolico` | Movimiento parabólico y lanzamiento horizontal (alcance, altura máxima, velocidad en un punto). |
| `f1-circular` | MCU y MCUV: velocidad angular, periodo, frecuencia, aceleración centrípeta, transmisión por fajas y engranajes. |
| `f1-estatica` | Fuerzas (peso, normal, tensión, fuerza elástica), DCL, primera condición de equilibrio, teorema de Lami, poleas. |
| `f1-momento` | Momento (torque) de una fuerza, segunda condición de equilibrio, palancas, barras, centro de gravedad. |
| `f1-dinamica` | Segunda ley de Newton, rozamiento estático y cinético, bloques unidos, plano inclinado, ascensores. |
| `f1-din-circular` | Fuerza centrípeta, curvas, péndulo cónico, ley de gravitación universal, gravedad en otros planetas, satélites, leyes de Kepler. |
| `f1-trabajo` | Trabajo de una fuerza constante y en gráficas F–x, trabajo neto, potencia, eficiencia de motores. |
| `f1-energia` | Energía cinética, potencial gravitatoria y elástica, teorema trabajo-energía, conservación, rozamiento. |
| `f1-impulso` | Impulso, cantidad de movimiento, conservación, choques (coeficiente de restitución), fuerza media. |
| `f1-mas` | MAS (ecuación de posición, velocidad y aceleración máximas, energía), sistema masa-resorte, péndulo simple. |
| `f2-ondas` | Ondas mecánicas: v = λf, ondas en cuerdas, ondas estacionarias y armónicos, sonido, intensidad y decibeles, efecto Doppler. |
| `f2-hidrostatica` | Densidad, presión, presión hidrostática y atmosférica, vasos comunicantes, Pascal (prensa), Arquímedes (empuje); caudal, continuidad y Bernoulli. |
| `f2-temperatura` | Escalas termométricas, dilatación lineal, superficial y volumétrica. |
| `f2-calor` | Calor específico, capacidad calorífica, equilibrio térmico, cambios de fase y calor latente. |
| `f2-termodinamica` | Gas ideal, procesos (isobárico, isocórico, isotérmico, adiabático), trabajo en gráficas P–V, primera ley, máquinas térmicas, Carnot. |
| `f2-electrostatica` | Carga, conservación y cuantización, ley de Coulomb, campo eléctrico de cargas puntuales, fuerza sobre una carga en un campo. |
| `f2-potencial` | Potencial y diferencia de potencial, energía potencial eléctrica, trabajo eléctrico, condensadores (capacidad, asociación, energía). |
| `f2-corriente` | Intensidad de corriente, ley de Ohm, ley de Pouillet (resistividad), resistencias en serie y paralelo, resistencia equivalente. |
| `f2-circuitos` | Circuitos con fuentes, leyes de Kirchhoff, amperímetros y voltímetros, potencia y energía eléctrica, efecto Joule, consumo en kWh. |
| `f2-magnetismo` | Imanes, campo magnético de corrientes (conductor recto, espira, solenoide), fuerza magnética sobre cargas y conductores. |
| `f2-induccion` | Flujo magnético, ley de Faraday y de Lenz, fem inducida en barras y espiras, transformadores, generadores. |
| `f2-optica` | Reflexión, espejos planos y esféricos, refracción (índice, Snell, ángulo límite), lentes, naturaleza de la luz. |
| `f2-moderna` | Ondas electromagnéticas (espectro, c = λf, intensidad), energía del fotón, efecto fotoeléctrico, rayos X, nociones de relatividad y física nuclear. |

Si una pregunta de ciencias es en realidad de Química (estructura atómica, radiactividad tratada como
química, estequiometría) o de Biología, **no es de Física**: no la clasifiques. Una pregunta que combina
dos temas va al tema de la idea principal (la que decide cómo se resuelve).

## Convenciones

- Unidades del SI dentro de la matemática con `\text{}`: `$v = 20\ \text{m/s}$`, `$F = 50\ \text{N}$`.
  Coma decimal (`$9{,}8$`), notación científica con `\times`. Vectores con `\vec{F}` o en negrita.
- Usa $g = 10\ \text{m/s}^2$ salvo que el enunciado diga otra cosa; dilo en el enunciado.
- Valores notables que la UNCP usa: triángulos de 37° y 53° (3-4-5), 30° y 60°, 45°;
  $\sin 37° = 0{,}6$, $\cos 37° = 0{,}8$.
- Figuras con `@fig geo` y sus extras de física (`force`, `spring`, `ground`, `el` para circuitos), a escala
  con los datos. Si una figura no se puede reproducir así, usa `@svg` (último recurso).
- En `@trad` escribe siempre el DCL o el esquema antes de las ecuaciones, la fórmula general, el
  reemplazo con unidades y el resultado. En `@fast`, el atajo de academia (relaciones notables,
  proporciones, conservación en vez de cinemática, descarte por unidades).
- El estilo UNCP: «Determina…», «Calcula…», a veces proposiciones V/F sobre conceptos o «Correlaciona…».
  Muchas preguntas traen figura (circuitos, planos inclinados, rayos de luz, gráficas).
