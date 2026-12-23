---
number: 5
title: "Vídeo privado sin que pase por la API"
summary: "Cómo llega una clase grabada al alumno: colas, ffmpeg, almacén de objetos y URL firmadas."
date: 2026-12-23
tags: ["Infraestructura", "Opositandos"]
---

Una clase grabada puede durar horas. Si cada reproducción atravesara el backend, unos pocos alumnos ocuparían la red y las conexiones que necesita todo lo demás. La regla de diseño es sencilla: la API decide quién puede ver algo, pero nunca transporta los bytes.

## Preparar la grabación

<ol class="flow"><li>Aviso de grabación lista</li><li>Cola</li><li>Descarga</li><li>ffmpeg</li><li>Almacén de objetos</li><li>Disponible</li></ol>

El aviso solo encola el trabajo y responde. El worker hace el resto, y cada parte de la clase guarda su propio estado. Si falla la tercera de cuatro, el reintento salta las que ya están listas.

El primer paso con ffmpeg no recodifica: copia las pistas y reorganiza el archivo para que se pueda empezar a ver sin descargarlo entero. Tarda poco y apenas usa CPU. Si el resultado es sospechosamente pequeño o ffmpeg se queda colgado, se sube el original. **Optimizar nunca puede dejar a nadie sin clase.**

La versión ligera para conexiones lentas sí exige recodificar. Va en otra cola, de una en una y con los hilos limitados, para que no compita con la API ni retrase las grabaciones nuevas.

## Entregarla

<ol class="flow"><li>El alumno pide la clase</li><li>La API comprueba el acceso</li><li>URL firmada y temporal</li><li>La red de distribución valida</li><li>Vídeo</li></ol>

La URL lleva una firma ligada a un archivo concreto y a un instante. En el diseño, el borde de la red comprueba la firma antes de mirar la caché, por dos razones:

- Un enlace caducado o modificado no obtiene nada, aunque el vídeo ya esté en caché.
- La firma queda fuera de la clave de caché, de modo que todos los alumnos comparten la misma copia.

## Subir también va directo

Los archivos grandes siguen el camino inverso: la API emite un permiso temporal de subida, el navegador envía el archivo al almacén y después confirma. El servidor mantiene un límite pequeño para el cuerpo de sus peticiones, y las subidas que nadie termina se limpian aparte.

## Compromisos

- Quien tenga una URL válida puede usarla hasta que caduque. La firma limita el tiempo y el archivo; no es una protección anticopia.
- Reemplazar un archivo obliga a pensar en la caché. Es más seguro publicar con un nombre nuevo que confiar en purgarla.
- Dos calidades fijas son más simples que un streaming adaptativo, pero el cambio de calidad no es automático.
