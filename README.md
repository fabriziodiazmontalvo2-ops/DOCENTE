# Docente UNCP

Programa de estudio de **Matemática y Comunicación** para el examen de admisión de la Universidad
Nacional del Centro del Perú (UNCP). Hace un diagnóstico, arma una ruta de estudio que se recalcula con
cada respuesta y enseña cada tema desde la base: teoría, ejemplos resueltos con método tradicional y
método rápido, práctica con el botón **Resolver** (el foquito) y preguntas reales de exámenes pasados.

## Cómo está organizado

| Carpeta | Contenido |
|---|---|
| `contenido/lecciones/` | Una lección por tema (`.md` con directivas `@`). |
| `contenido/banco/` | Preguntas reales de exámenes UNCP con su solución paso a paso. |
| `contenido/temario.json` | Cursos y temas. |
| `contenido/FORMATO.md` | Formato de lecciones, ejercicios y figuras. |
| `contenido/GUIA_LECCIONES.md`, `GUIA_BANCO.md` | Cómo escribir una lección o pasar un examen al banco. |
| `analisis/` | Clasificación por tema de cada pregunta de los exámenes analizados (de ahí sale la frecuencia). |
| `app/` | La aplicación (HTML, CSS y JavaScript sin dependencias, salvo KaTeX para las fórmulas). |
| `herramientas/` | Compilador y validador del contenido y constructor del sitio. |
| `sitio/` | El sitio ya construido. `index.html` se puede abrir en cualquier navegador. |

## Actualizar el programa

```bash
cd herramientas && npm install
```

```bash
node herramientas/compilar.mjs --validar contenido/lecciones/ar-conjuntos.md
```

```bash
node herramientas/construir.mjs
```

El primer comando instala KaTeX. El segundo valida un archivo de contenido (fórmulas, figuras, cinco
alternativas, respuesta). El tercero compila todo y deja el sitio en `sitio/`.

Para sumar un examen nuevo: extrae el texto del PDF, sigue `contenido/GUIA_BANCO.md` y vuelve a construir.
Las frecuencias de cada tema y el orden de la ruta de estudio se actualizan solos.

## Progreso del alumno

Se guarda en el navegador. Cuando el programa se abre como Artifact dentro de Claude con la sesión
iniciada, también se guarda en la cuenta, de modo que el avance continúa en otro dispositivo.
