---
number: 6
title: "Colas que sobreviven a los fallos"
summary: "Registro durable, reconciliación, bloqueos con caducidad e idempotencia en el trabajo en segundo plano."
date: 2026-12-23
tags: ["Backend", "Opositandos"]
---

Enviar un correo, procesar una grabación o reaccionar a un pago no debería ocurrir dentro de una petición HTTP. Sacarlo a una cola es fácil. Lo interesante es qué pasa cuando la cola, el proveedor o el propio proceso se caen a mitad.

<ol class="flow"><li>Petición</li><li>Registro en PostgreSQL</li><li>Cola en Redis</li><li>Worker</li><li>Proveedor externo</li></ol>

## La base de datos es la verdad; la cola, un acelerador

Antes de encolar, el trabajo se guarda en PostgreSQL como pendiente. Si Redis no responde, la petición termina bien y el registro queda esperando. Un reconciliador periódico busca los pendientes que llevan demasiado tiempo parados y los vuelve a encolar.

```ts
const job = await repository.create({ ...email, status: 'PENDING' });
try {
  await queue.add('send', { id: job.id }, { jobId: job.id, attempts: 3 });
} catch (error) {
  await repository.recordError(job.id, error); // sigue pendiente
}
```

El identificador del trabajo es el del registro. Si el reconciliador intenta encolar algo que sigue en la cola, no se duplica.

## Tareas programadas con varias réplicas

Con dos copias del backend, cada tarea programada se ejecutaría dos veces. Un bloqueo en Redis lo evita, con tres detalles que importan:

- **Caduca.** Si el proceso muere, el bloqueo no se queda para siempre.
- **Se renueva** mientras la tarea sigue viva, para que no caduque a mitad.
- **Lleva un token.** Solo puede soltarlo quien lo cogió.

Si Redis no está disponible, la tarea se ejecuta sin bloqueo. Es una decisión consciente: prefiero arriesgarme a repetirla a que no ocurra, y por eso las tareas tienen que tolerar la repetición.

## Los webhooks llegan más de una vez

El proveedor de pagos reintenta sus avisos, así que el mismo evento puede llegar dos veces. Cada evento reclama su identificador en una tabla con clave única antes de procesarse:

1. Si la inserción funciona, se procesa.
2. Si choca con la clave, ya se hizo y se responde que todo va bien.
3. Si el proceso falla, se libera la reclamación para que el siguiente reintento pueda entrar.

La base de datos resuelve la carrera, sin bloqueos en memoria.

## Un binario, varios papeles

El mismo código puede arrancar como API, como worker, como planificador o como todo a la vez. Empezar con un solo proceso simplifica la operación; separar los papeles más adelante es cambiar una variable, no reescribir.

## Compromisos

- Hay una ventana entre enviar un correo y anotarlo como enviado. La entrega es «al menos una vez», no «exactamente una».
- Un proceso que muere sin avisar puede dejar un webhook reclamado y sin terminar. Hay que vigilarlo, o dar caducidad a la reclamación.
- La reconciliación añade consultas periódicas. Es un coste fijo pequeño a cambio de no perder trabajo en silencio.
