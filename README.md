# Express TS Starter

Template inicial para desarrollar APIs REST utilizando **Node.js, TypeScript y Express 5**, con una arquitectura modular preparada para crecer.

## Tecnologías

- Node.js
- TypeScript
- Express 5
- tsx

## Requisitos

- Node.js
- npm

## Instalación

```bash
git clone https://github.com/Freaklipe/express-ts-starter.git
cd express-ts-starter
npm install
```

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor en desarrollo con recarga automática. |
| `npm run check` | Comprueba los tipos de TypeScript sin generar archivos. |
| `npm run build` | Compila TypeScript en el directorio `dist`. |
| `npm start` | Ejecuta la aplicación compilada. |

## Estructura del proyecto

```text
express-ts-starter/
│
├── src/
│   ├── config/
│   │
│   ├── modules/
│   │   └── health/
│   │       ├── health.routes.ts
│   │       ├── health.controller.ts
│   │       └── health.service.ts
│   │
│   ├── middlewares/
│   │   └── not-found.middleware.ts
│   │
│   ├── routes/
│   │   └── index.ts
│   │
│   ├── shared/
│   │   ├── errors/
│   │   └── utils/
│   │
│   ├── types/
│   │
│   ├── app.ts
│   └── server.ts
│
├── tests/
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

### Organización de carpetas

- **config/**: configuración general de la aplicación y variables de entorno.
- **modules/**: funcionalidades organizadas por módulos. Cada módulo puede contener sus propias rutas, controladores y servicios.
- **middlewares/**: middlewares globales de Express.
- **routes/**: punto centralizado para registrar las rutas de los diferentes módulos.
- **shared/errors/**: manejo de errores y utilidades relacionadas.
- **shared/utils/**: funciones auxiliares reutilizables.
- **types/**: tipos e interfaces compartidos.
- **tests/**: pruebas del proyecto.

### Arquitectura modular

Cada módulo administra su propia funcionalidad y separa las responsabilidades:

- **Routes:** define los endpoints y conecta las rutas con sus controladores.
- **Controller:** gestiona las solicitudes HTTP y construye las respuestas.
- **Service:** contiene la lógica de negocio.

Las capas adicionales, como repositories, schemas o models, se incorporarán cuando sean necesarias.

### Registro de rutas

El archivo `src/routes/index.ts` centraliza el registro de las rutas de los módulos.

`src/app.ts` monta el router principal bajo el prefijo `/api`.

Esto permite mantener las rutas organizadas por funcionalidad sin perder un punto central de configuración.

### Manejo de rutas inexistentes

El middleware `not-found.middleware.ts` captura las solicitudes que no coinciden con ninguna ruta registrada.

Devuelve una respuesta JSON con código HTTP `404 Not Found`.

Ejemplo:

```json
{
  "status": "error",
  "message": "Route GET /api/unknown not found"
}
```

Este middleware debe registrarse después de las rutas en `app.ts`.

## Desarrollo

Para iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

## Compilación y producción

Comprobar los tipos:

```bash
npm run check
```

Compilar el proyecto:

```bash
npm run build
```

Ejecutar la aplicación compilada:

```bash
npm start
```

## Endpoints disponibles

### Health Check

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/health` | Comprueba que la aplicación está respondiendo. |

Respuesta:

```json
{
  "status": "ok",
  "timestamp": "2026-12-18T12:00:00.000Z"
}
```

El timestamp corresponde a la fecha y hora de la solicitud en formato ISO 8601.

---

**Express TS Starter** — Base reutilizable para construir APIs con Node.js, TypeScript y Express.

## Licencia

MIT