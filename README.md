# Express TS Starter

Template base para desarrollar APIs REST utilizando **Node.js, TypeScript y Express 5**.

## Tecnologías

- **Node.js** – Runtime de JavaScript.
- **TypeScript** – Tipado estático.
- **Express 5** – Framework para aplicaciones web y APIs.
- **tsx** – Ejecución de TypeScript durante el desarrollo.

## Requisitos

- Node.js
- npm

## Instalación

Clonar el repositorio:

```bash
git clone <repository-url>
```

Ingresar al directorio:

```bash
cd express-ts-starter
```

Instalar dependencias:

```bash
npm install
```

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor en modo desarrollo con reinicio automático. |
| `npm run check` | Comprueba errores de TypeScript sin generar archivos. |
| `npm run build` | Compila TypeScript a JavaScript. |
| `npm start` | Ejecuta la aplicación compilada. |

## Estructura del proyecto

```text
express-ts-starter/
│
├── src/
│   ├── config/
│   │
│   ├── modules/
│   │
│   ├── middlewares/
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
│
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

### Organización

- `config/`: configuraciones generales de la aplicación.
- `modules/`: funcionalidades organizadas por módulos.
- `middlewares/`: middlewares de Express.
- `routes/`: registro y agrupación de rutas.
- `shared/errors/`: clases y utilidades para manejo de errores.
- `shared/utils/`: funciones auxiliares reutilizables.
- `types/`: tipos e interfaces compartidos.
- `tests/`: pruebas unitarias y de integración.
- `app.ts`: configuración de Express y registro de middlewares y rutas.
- `server.ts`: inicialización del servidor HTTP.

## Desarrollo

Iniciar el servidor:

```bash
npm run dev
```

Por defecto, el servidor utiliza el puerto `3000`. Se puede modificar mediante la variable de entorno `PORT`.

## API

### Health / Inicio

**GET /**

Respuesta:

```json
{
  "message": "Express TS Starter API"
}
```

## Producción

Compilar el proyecto:

```bash
npm run build
```

Iniciar la aplicación:

```bash
npm start
```

La compilación genera los archivos JavaScript dentro de `dist/`.

## Licencia

MIT