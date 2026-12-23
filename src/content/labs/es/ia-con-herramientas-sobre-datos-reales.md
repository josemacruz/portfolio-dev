---
number: 4
title: "IA con herramientas sobre datos reales"
summary: "La arquitectura de un generador de exámenes donde el modelo interpreta y la base de datos responde."
date: 2026-12-23
tags: ["IA", "Opositandos"]
---

El asistente de Opositandos convierte una frase, «20 preguntas del Código Penal, artículos 1 a 10, y algo del tema 44», en un examen. En una materia legal, una pregunta inventada es peor que ninguna. Toda la arquitectura sale de esa restricción: **el modelo no genera contenido, genera una consulta.**

<ol class="flow"><li>Frase del alumno</li><li>Modelo</li><li>Configuración tipada</li><li>Resolución semántica</li><li>Consulta</li><li>Confirmación</li><li>Examen</li></ol>

## Tres herramientas y un contrato

El modelo solo puede actuar a través de tres herramientas: configurar, validar y generar. Cada una define su entrada con un esquema:

```ts
const examConfig = z.object({
  totalQuestions: z.number(),
  searchGroups: z.array(z.object({
    lawType: z.string().optional(),
    article: z.array(z.string()).optional(),
    themeItemNumber: z.number().optional(),
    requestedQuestions: z.number().min(1).max(150).optional(),
  })),
});
```

El modelo no escribe SQL ni ve la base de datos. Lo peor que puede hacer es rellenar mal un formulario, y eso se detecta y se enseña al alumno antes de generar nada.

## Una capa determinista después del modelo

El lenguaje es ambiguo de formas muy repetidas: abreviaturas de leyes, números romanos, temas que se llaman igual que un bloque. Esos casos los resuelve código corriente contra el catálogo real.

La combinación de fuentes también tiene regla. «Sociología y Policía administrativa» suma las dos, porque es lo que casi siempre quiere un alumno. Solo se cruzan los filtros si lo pide de forma explícita.

Repartir así el trabajo tiene una ventaja práctica: esta capa se prueba con tests normales, rápidos y sin llamar a ningún modelo.

## Selección aleatoria con índice

`ORDER BY RANDOM()` obliga a leer y ordenar todas las candidatas. En su lugar, cada pregunta tiene un valor aleatorio persistido e indexado. Se elige un pivote y se avanza desde ahí; si se llega al final, se continúa por el principio:

```ts
const pivot = Math.random();
const head = await find({ ...where, randomOrder: { gte: pivot } }, limit);
const tail = head.length < limit
  ? await find({ ...where, randomOrder: { lt: pivot } }, limit - head.length)
  : [];
```

Cuando el alumno mezcla fuentes, la selección se equilibra entre ellas. Si no, el tema con más preguntas se comería el examen.

## Compromisos

- El asistente solo ofrece lo que existe en el catálogo. Si no hay preguntas, lo dice.
- El pivote no es azar perfecto: las preguntas vecinas tienden a salir juntas hasta que se renuevan los valores.
- Con filtros muy selectivos, el índice aleatorio ayuda menos y la base de datos puede acabar descartando muchas filas.
- La capa determinista hay que mantenerla cuando cambia el temario. Es el precio de que sea predecible.
