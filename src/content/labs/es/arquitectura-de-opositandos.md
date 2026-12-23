---
number: 8
title: "Opositandos por dentro: la arquitectura"
summary: "Un monolito modular, varios clientes y el dominio separado de todo lo demás."
date: 2026-12-23
tags: ["Arquitectura", "Opositandos"]
---

Opositandos es una plataforma de preparación de oposiciones con campus web, app móvil, panel de gestión, pagos, clases en directo e IA. Este es el mapa general y el porqué de sus piezas principales.

<div class="map"><div><b>Clientes</b><span>Campus · Next.js</span><span>App · React Native</span><span>Gestión · Next.js</span><span>Web pública · Next.js</span></div><div><b>API</b><span>NestJS sobre Fastify</span></div><div><b>Trabajo diferido</b><span>Colas</span><span>Planificador</span><span>Radar · Python</span></div><div><b>Datos</b><span>PostgreSQL</span><span>Redis</span><span>Almacén de objetos</span></div><div><b>Servicios</b><span>Identidad</span><span>Pagos</span><span>Correo y push</span><span>Modelos de IA</span></div></div>

## Un monolito modular, no microservicios

El backend es una sola aplicación con fronteras internas claras. Los módulos se reparten en tres niveles, y las dependencias van en una dirección:

- **Dominios:** exámenes, clases, temario, supuestos prácticos, estadísticas.
- **Núcleo:** lo que cruza todos los dominios, como permisos, suscripciones, cuotas y notificaciones.
- **Infraestructura:** base de datos, pagos, almacenamiento, correo.

Para un equipo pequeño, los microservicios cambian llamadas a función por fallos de red, contratos versionados y trazas distribuidas. Aquí una compra, sus permisos y su aviso comparten proceso y base de datos. Si algún dominio necesita vivir aparte, la frontera ya está dibujada.

La excepción es el radar de convocatorias, un servicio propio en Python. Tiene otro ritmo, otras dependencias y otra forma de fallar: si se cae, el campus sigue funcionando con los últimos datos.

## El mismo patrón en la web y en el móvil

Los dos clientes siguen una arquitectura de puertos y adaptadores:

```text
ui  →  casos de uso  →  puertos  ←  adaptadores (API)
              ↓
           dominio
```

El dominio no conoce React, ni el navegador, ni el proveedor de identidad. Los adaptadores traducen las respuestas de la API a modelos propios, así que un cambio de contrato se absorbe en un mapeador y no en veinte pantallas.

## Permisos en capas

Que un usuario pueda hacer algo depende de varias preguntas distintas, y cada una tiene su sitio:

1. **Identidad:** quién es. Se comprueba en toda la API por defecto; lo público se marca de forma explícita.
2. **Rol:** qué puede administrar.
3. **Producto contratado:** qué funciones incluye.
4. **Cuota:** cuánto puede usar en este periodo.

Si un producto no tiene funciones configuradas, la respuesta es no. Prefiero un error de configuración visible a un acceso regalado en silencio.

## Compromisos

- Todo el backend se despliega junto, así que un cambio pequeño publica la aplicación completa.
- Los mapeadores y los puertos añaden código. Compensa cuando hay dos clientes y un contrato que evoluciona.
- La web y la app comparten el patrón, pero no el paquete: hay reglas escritas dos veces. Es la primera deuda que atacaría.
