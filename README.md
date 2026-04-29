# CY Backend Template

Template backend construido con NestJS siguiendo Arquitectura Hexagonal, CQRS y FDD. Diseñado como punto de partida escalable para construir APIs RESTful con MongoDB.

---

## Stack Tecnológico

| Categoría          | Tecnología                        |
|--------------------|-----------------------------------|
| Runtime            | Node.js 22+                       |
| Framework          | NestJS 11                         |
| Lenguaje           | TypeScript 5                      |
| Base de datos      | MongoDB (Mongoose ODM)            |
| Patrón             | CQRS + Mediator (@nestjs/cqrs)    |
| Documentación      | Swagger / OpenAPI 3.0             |
| Contenedorización  | Docker (multi-stage build)        |

---

## Estructura del Proyecto

```
src/
├── api/
│   ├── controllers/
│   ├── filters/
│   └── swagger/
├── application/
│   └── features/
│       └── users/
│           ├── create-user/
│           ├── delete-user/
│           ├── get-user/
│           ├── get-users/
│           └── update-user/
├── core/
│   ├── entities/
│   ├── exceptions/
│   ├── repositories/
│   └── shared/
│       ├── dtos/
│       ├── messages/
│       └── utils/
├── infrastructure/
│   └── persistence/
│       └── mongo/
│           ├── mappers/
│           ├── repositories/
│           └── schemas/
├── app.module.ts
└── main.ts
```

> **Convención:** La capa `application/features/` sigue Feature-Driven Development (FDD). Cada feature encapsula su command/query, handler y DTOs. Las capas `api`, `core` e `infrastructure` son globales.

---

## Prerequisitos

- Node.js >= 22
- npm >= 10
- MongoDB (local o remoto)
- Docker (opcional)

---

## Instalación y Ejecución

### 1. Clonar e instalar

```bash
git clone <url-del-repositorio>
cd cy-backend-template
npm install
```

### 2. Variables de entorno

```bash
cp .env.example .env
```

| Variable    | Descripción                  | Valor por defecto                                  |
|-------------|------------------------------|----------------------------------------------------|
| `MONGO_URI` | URI de conexión a MongoDB    | `mongodb://localhost:27017/cy-backend-template`    |
| `PORT`      | Puerto de la aplicación      | `3000`                                             |

### 3. Ejecutar

```bash
# Desarrollo
npm run start:dev

# Producción
npm run build && npm run start:prod
```

---

## Documentación API

Swagger UI disponible en:

```
http://localhost:3000/api/docs
```

## Docker

```bash
# Construir imagen
docker build -t cy-backend-template .

# Ejecutar contenedor
docker run -p 3000:3000 \
  -e MONGO_URI=mongodb://host.docker.internal:27017/cy-backend-template \
  cy-backend-template
```

> El Dockerfile usa **multi-stage build**: la imagen final solo contiene las dependencias de producción y el código compilado.

---

## Decisiones de Arquitectura

| Decisión | Descripción |
|----------|-------------|
| **Arquitectura Hexagonal** | Separación estricta entre capas. El core no depende de infraestructura ni del framework. |
| **CQRS** | Comandos y Queries con handlers dedicados. Cada operación es una feature aislada. |
| **Repositorio Genérico** | `BaseMongoRepository` provee CRUD + paginación. Nuevas entidades solo extienden la base. |
| **Excepciones Genéricas** | `DomainException` como base con subclases (`NotFoundException`, `ConflictException`, `BadRequestException`). No se crea una por entidad. |
| **Filtro Global** | `DomainExceptionFilter` captura cualquier `DomainException` y responde con el `statusCode` correspondiente. Sin `try/catch` en handlers. |
| **DTOs de Respuesta** | `ResultDto`, `ResultDataDto<T>` y `PaginatedResultDto<T>` garantizan un contrato de respuesta uniforme. |
| **Zero Hardcode** | Todos los mensajes están centralizados en `core/shared/messages/`. |

---