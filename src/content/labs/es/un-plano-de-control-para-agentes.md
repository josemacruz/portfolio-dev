---
number: 3
title: "Un plano de control para agentes"
summary: "Identidad, permisos, aprobaciones y estados inciertos: cómo dejar que varios agentes operen software."
date: 2026-12-23
tags: ["Agentes", "Opositandos"]
---

Decirle a un agente «no toques producción» es una petición, no un límite. Si va a actualizar dependencias o preparar una versión, el límite tiene que estar fuera del modelo. Estoy construyendo para Opositandos una herramienta interna con esa idea: los agentes proponen y un servicio intermedio decide.

<div class="map"><div><b>Agentes</b><span>Coordinación</span><span>Repositorios</span><span>Base de datos</span><span>Despliegue</span><span>Pruebas</span></div><div><b>Plano de control</b><span>Identidad</span><span>Política</span><span>Aprobaciones</span><span>Reservas</span><span>Auditoría</span></div><div><b>Adaptadores</b><span>Código</span><span>Imágenes</span><span>Migraciones</span><span>Contenedores</span></div></div>

## Permisos por operación

Cada agente tiene identidad propia y firma sus peticiones. El servicio cruza quién pide, qué operación, sobre qué servicio y en qué entorno. El agente que revisa la base de datos no puede desplegar, y el que coordina no hereda los permisos de los demás.

Las credenciales de la infraestructura viven en el plano de control. Un agente nunca las recibe, así que tampoco puede filtrarlas ni usarlas por otro camino.

## Se aprueba un contenido, no una intención

Aprobar «despliega la nueva versión» deja demasiado abierto. Cada plan se resume en un hash y la aprobación queda ligada a él, con caducidad. Si cambia un commit, una imagen o un paso, el hash es otro y la aprobación ya no sirve.

Quien aprueba es una identidad distinta de quien pide. Ningún agente puede aprobar.

## El estado que casi nadie modela

Entre «ha ido bien» y «ha fallado» hay un tercero: **no se sabe**. La conexión se corta después de enviar la orden y antes de recibir la respuesta. Reintentar a ciegas puede ejecutar dos veces algo que ya ocurrió.

```text
pendiente → en curso → hecho
                     → fallido
                     → desconocido → reconciliar → hecho | fallido
```

Cada petición lleva una clave de idempotencia. Si el resultado es desconocido, la operación conserva su reserva y bloquea las que chocan con ella hasta que se comprueba qué pasó en realidad.

## En qué punto está

Hoy funciona con simulaciones y pilotos aislados, y rechaza cualquier operación real. El orden es deliberado: primero leer, después simular con fallos provocados, luego ejecutar en entornos desechables. Producción va al final.

Parte de lo aprendido está en abierto en [Devin Flow](https://github.com/josemacruz/devin-flow), una app para dirigir equipos de agentes con aprobación por fase.

## Compromisos

- Es mucha maquinaria. Solo compensa para operaciones que se repiten y que hacen daño si salen mal.
- Pedir demasiadas aprobaciones acaba en aprobar sin leer. Hay que reservarlas para lo que cambia algo.
- El aislamiento lógico no basta: si los agentes comparten la misma cuenta del sistema, una identidad puede suplantar a otra. La separación tiene que llegar hasta el sistema operativo.
