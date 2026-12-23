---
number: 7
title: "De un commit a producción: infraestructura y despliegue"
summary: "Imágenes inmutables, un entorno de pruebas que se enciende cuando hace falta y migraciones con orden."
date: 2026-12-23
tags: ["Infraestructura", "Opositandos"]
---

La infraestructura de Opositandos está pensada para que una persona pueda operarla. Eso obliga a elegir bien: pocas piezas, repetibles y fáciles de recuperar.

<ol class="flow"><li>Commit</li><li>Pruebas y análisis</li><li>Imagen por entorno</li><li>Registro</li><li>Entorno de pruebas</li><li>Aprobación</li><li>Producción</li></ol>

## Contenedores pequeños y aburridos

Cada servicio se empaqueta en una imagen construida por etapas: dependencias, compilación y ejecución. A la imagen final solo llega lo que se ejecuta.

- El proceso corre con un usuario sin privilegios.
- Un init mínimo reenvía las señales, para que un reinicio cierre conexiones en lugar de cortarlas.
- La memoria del proceso tiene un tope explícito, menor que el de la máquina.
- Los secretos de compilación se montan solo durante ese paso y no quedan en ninguna capa.

## Se despliega un artefacto, no una etiqueta

Una etiqueta como `latest` puede apuntar hoy a una imagen y mañana a otra. La referencia fiable es el digest, el hash del contenido:

```text
servicio:v1.4.0            → puede moverse
servicio@sha256:<digest>   → siempre la misma imagen
```

Con el digest, «¿qué está corriendo?» tiene una respuesta exacta, y volver atrás es apuntar al anterior. Un manifiesto por versión une commit, imagen y configuración.

## Un entorno de pruebas bajo demanda

El entorno de pruebas se enciende para validar una versión y se apaga después. Ahorra recursos, pero crea un matiz: apagado puede ser lo correcto o puede ser una avería. Por eso la herramienta de operaciones distingue entre parado como se esperaba, parado sin motivo, sano, con fallos y desconocido.

## La base de datos marca el orden

El código se puede revertir en segundos; una migración, no siempre. Por eso el plan de cada versión parte de cómo se relaciona con el esquema:

| Cambio | Orden |
| --- | --- |
| Sin cambios de esquema | Desplegar |
| Columna nueva que el código necesita | Migrar y desplegar |
| Columna que el código deja de usar | Desplegar y migrar después |

Un cambio destructivo se parte en dos versiones. Así, durante el despliegue, el código viejo y el nuevo pueden convivir con el mismo esquema.

## Qué está en uso y qué no

Las imágenes, el registro y los entornos separados son el día a día, y la publicación a producción la lanzo a mano. La herramienta que calcula el plan, fija los digests y ordena las migraciones trabaja todavía con simulaciones y pilotos aislados. Prefiero que se equivoque ahí primero.

## Compromisos

- Un servidor con contenedores no escala solo ni sobrevive a la caída de la máquina como lo haría un clúster. A cambio, lo entiendo entero y cuesta poco.
- Cada entorno tiene su propia imagen, porque el cliente web incrusta configuración pública al compilar. Lo que comparten las dos es el commit.
- Kubernetes resolvería problemas que hoy no tengo y añadiría otros que sí tendría.
