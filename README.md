# NestJS Template - Arquitectura Hexagonal + CQRS

Template backend profesional construido con **NestJS** siguiendo **Arquitectura Hexagonal (Ports & Adapters)**, **CQRS** y **Feature-Driven Development (FDD)**. Pensado como punto de partida para construir APIs RESTful escalables con MongoDB.

> Si estas aprendiendo NestJS, este repositorio te muestra como organizar un proyecto real con patrones de arquitectura limpia, separacion de responsabilidades y buenas practicas de la industria.

---

## Stack Tecnologico

| Categoria          | Tecnologia                        | Para que se usa                                      |
|--------------------|-----------------------------------|------------------------------------------------------|
| Runtime            | Node.js 22+                       | Motor de ejecucion JavaScript del lado del servidor  |
| Framework          | NestJS 11                         | Framework backend con inyeccion de dependencias      |
| Lenguaje           | TypeScript 5                      | Tipado estatico sobre JavaScript                     |
| Base de datos      | MongoDB + Mongoose 9              | Base de datos NoSQL con ODM para modelar documentos  |
| Patron CQRS        | @nestjs/cqrs                      | Separar operaciones de lectura y escritura           |
| Validacion         | class-validator + class-transformer | Validar y transformar DTOs automaticamente         |
| Documentacion      | Swagger / OpenAPI 3.0             | Documentacion interactiva de la API                  |
| Resiliencia        | Cockatiel                         | Circuit breaker, retry y timeout para servicios externos |
| Contenedorizacion  | Docker (multi-stage)              | Despliegue optimizado en contenedores                |
| Testing            | Jest 30 + Supertest               | Tests unitarios y e2e                                |
| Linting            | ESLint 9 + Prettier               | Calidad y formato del codigo                         |

---

## Arquitectura

Este template sigue **Arquitectura Hexagonal** (tambien llamada Ports & Adapters). La idea central es que el **negocio (core)** nunca depende del framework ni de la base de datos. Todo fluye a traves de interfaces (ports) e implementaciones (adapters).

```
┌──────────────────────────────────────────────────────────────────┐
│  API Layer (Controllers, Middlewares, Filters, Swagger)         │
├──────────────────────────────────────────────────────────────────┤
│  Application Layer (CQRS Handlers, DTOs, Validators)           │
├──────────────────────────────────────────────────────────────────┤
│  Core Layer (Entities, Exceptions, Repository Ports, Messages) │
├──────────────────────────────────────────────────────────────────┤
│  Infrastructure Layer (MongoDB Repos, Wrappers, Resilience)    │
└──────────────────────────────────────────────────────────────────┘
```

### Flujo de una peticion

```
HTTP Request
  → Controller (API)
    → CommandBus / QueryBus (Application)
      → Handler (Application)
        → Repository Port (Core - interfaz)
          → Repository Adapter (Infrastructure - implementacion MongoDB)
            → Response DTO → HTTP Response
```

---

## Estructura del Proyecto

```
src/
├── api/                              # Capa HTTP
│   ├── controllers/                  # Endpoints REST
│   │   └── user.controller.ts        # CRUD de usuarios
│   ├── filters/                      # Manejo global de excepciones
│   │   ├── domain-exception.filter.ts
│   │   └── handlers/                 # Un handler por tipo de excepcion
│   │       ├── not-found.handler.ts       # → 404
│   │       ├── bad-request.handler.ts     # → 400
│   │       ├── conflict.handler.ts        # → 409
│   │       ├── wrapper.handler.ts         # → errores de servicios externos
│   │       ├── circuit-breaker.handler.ts # → 503
│   │       └── unknown.handler.ts         # → 500 (fallback)
│   ├── middlewares/
│   │   ├── request-logger.middleware.ts   # Log de cada request con tiempo de respuesta
│   │   ├── header-validation.middleware.ts
│   │   └── validators/
│   └── swagger/                      # Configuracion de OpenAPI
│
├── application/                      # Capa de casos de uso (CQRS)
│   ├── features/                     # Organizado por feature (FDD)
│   │   ├── users/
│   │   │   ├── create-user/          # Cada feature tiene su carpeta
│   │   │   │   ├── commands/         # Command + Handler
│   │   │   │   ├── dtos/             # DTOs de entrada
│   │   │   │   └── validators/       # Validacion de negocio
│   │   │   ├── get-user/             # Query + Handler
│   │   │   ├── get-users/            # Query paginada
│   │   │   ├── get-user-by-email/    # Busqueda por email
│   │   │   ├── update-user/          # Actualizacion parcial
│   │   │   ├── delete-user/          # Eliminacion permanente
│   │   │   ├── deactivate-user/      # Soft delete
│   │   │   └── common/               # DTOs y mappers compartidos del feature
│   │   └── notifications/            # Feature de notificaciones externas
│   └── interfaces/                   # Contratos para servicios externos
│
├── core/                             # Capa de dominio (CERO dependencias externas)
│   ├── entities/                     # Modelos de dominio
│   │   └── user.entity.ts
│   ├── exceptions/                   # Excepciones de dominio
│   │   ├── domain.exception.ts       # Clase base
│   │   ├── not-found.exception.ts
│   │   ├── bad-request.exception.ts
│   │   ├── conflict.exception.ts
│   │   ├── wrapper.exception.ts
│   │   └── circuit-breaker.exception.ts
│   ├── repositories/                 # Ports (interfaces de repositorio)
│   │   ├── base.repository.port.ts   # Contrato generico CRUD + paginacion
│   │   └── user.repository.port.ts   # Contrato especifico de usuario
│   └── shared/
│       ├── dtos/                     # DTOs de respuesta estandarizados
│       │   ├── result.dto.ts         # ResultDto y ResultDataDto<T>
│       │   ├── paginated-result.dto.ts # PaginatedResultDto<T>
│       │   └── pagination-query.dto.ts
│       ├── messages/                 # Mensajes centralizados (zero hardcode)
│       │   └── message.ts
│       └── utils/
│
├── infrastructure/                   # Capa de implementaciones concretas
│   ├── persistence/
│   │   └── mongo/
│   │       ├── schemas/              # Schemas de Mongoose
│   │       ├── repositories/         # Adapters (implementaciones de los Ports)
│   │       │   ├── base.mongo.repository.ts  # CRUD + paginacion generico
│   │       │   └── user.mongo.repository.ts
│   │       └── mappers/              # Documento de Mongo → Entidad de dominio
│   ├── wrappers/                     # Clientes HTTP a servicios externos
│   │   ├── base.wrapper.ts           # Wrapper base con resiliencia
│   │   └── acme-notification.wrapper.ts
│   ├── resilience/                   # Pipeline de resiliencia (Cockatiel)
│   │   └── resilience-pipeline.ts
│   ├── services/                     # Servicios de infraestructura
│   └── interfaces/                   # Contratos internos de infraestructura
│
├── app.module.ts                     # Modulo raiz
└── main.ts                          # Bootstrap de la aplicacion
```

---

## Patrones y Conceptos Clave

### 1. CQRS (Command Query Responsibility Segregation)

Cada operacion esta separada en **Commands** (escritura) y **Queries** (lectura):

```typescript
// El controller no tiene logica, solo despacha
@Post()
async create(@Body() dto: CreateUserDto) {
  const user = await this.commandBus.execute(
    new CreateUserCommand(dto.name, dto.email),
  );
  return ResultDataDto.success(user);
}

// El handler contiene la logica de negocio
@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(command: CreateUserCommand) {
    CreateUserValidator.validate(command);
    const user = await this.userRepository.create({ ... });
    return UserResponseMapper.toDto(user);
  }
}
```

**Por que CQRS?** Permite escalar lecturas y escrituras de forma independiente, mantiene los handlers pequenos y enfocados, y facilita el testing.

### 2. Ports & Adapters (Inyeccion de dependencias con tokens)

El core define **interfaces** (ports) y la infraestructura las **implementa** (adapters):

```typescript
// Port (core) → define QUE se necesita
export interface UserRepositoryPort extends BaseRepositoryPort<UserEntity> {
  findByEmail(email: string): Promise<UserEntity | null>;
  deactivate(id: string): Promise<UserEntity | null>;
}
export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

// Adapter (infrastructure) → define COMO se hace
@Injectable()
export class UserMongoRepository extends BaseMongoRepository<...> implements UserRepositoryPort { ... }

// Se conectan via modulo de NestJS
{ provide: USER_REPOSITORY, useClass: UserMongoRepository }
```

**Por que?** Si mañana cambias MongoDB por PostgreSQL, solo creas un nuevo adapter. El core y la aplicacion no cambian.

### 3. Repositorio Generico

`BaseMongoRepository<T>` provee CRUD + paginacion con filtros regex, ordenamiento y calculo de paginas. Para agregar una nueva entidad, solo extiendes la base:

```typescript
export abstract class BaseMongoRepository<TDomain, TDocument>
  implements BaseRepositoryPort<TDomain> {
  
  async create(data: Partial<TDomain>): Promise<TDomain> { ... }
  async findById(id: string): Promise<TDomain | null> { ... }
  async findPaginated(options: FindPaginatedOptions): Promise<PaginatedResult<TDomain>> { ... }
  async update(id: string, data: Partial<TDomain>): Promise<TDomain | null> { ... }
  async delete(id: string): Promise<boolean> { ... }
}
```

### 4. Manejo Global de Excepciones (Strategy Pattern)

Un unico filtro captura todas las excepciones de dominio y las enruta al handler correcto usando el **patron Strategy**:

```typescript
// Jerarquia de excepciones
DomainException (base)
├── NotFoundException      → 404
├── BadRequestException    → 400
├── ConflictException      → 409
├── WrapperException       → error de servicio externo
└── CircuitBreakerException → 503
```

Todas las respuestas de error siguen un formato estandarizado:
```json
{
  "type": "NotFound",
  "title": "Resource not found",
  "detail": "User with id \"abc123\" not found"
}
```

**Por que?** No necesitas `try/catch` en ningun handler. Simplemente lanzas `throw new NotFoundException(...)` y el filtro se encarga del resto.

### 5. Resiliencia para Servicios Externos

Cada wrapper a servicios externos tiene un pipeline de resiliencia con 3 capas:

```
Circuit Breaker → Retry (exponential backoff) → Timeout
```

- **Timeout**: Corta llamadas que tardan demasiado
- **Retry**: Reintenta con backoff exponencial ante fallos transitorios
- **Circuit Breaker**: Si hay N fallos consecutivos, abre el circuito y deja de llamar al servicio por un tiempo

```typescript
// Configuracion via variables de entorno
CB_FAIL_COUNT=3      # Fallos consecutivos para abrir el circuito
CB_FAIL_TIME=30      # Segundos para intentar recuperar
CB_RETRY_COUNT=3     # Reintentos antes de fallar
CB_RETRY_TIME=2      # Delay inicial del retry (segundos)
CB_TIMEOUT=5000      # Timeout de la llamada (ms)
```

### 6. DTOs de Respuesta Estandarizados

Tres tipos de respuesta garantizan un contrato uniforme en toda la API:

```typescript
// Operacion simple (delete, deactivate)
ResultDto.success("User deleted successfully")
// → { "message": "User deleted successfully" }

// Operacion con datos (create, update, get by id)
ResultDataDto.success(userData)
// → { "results": { "id": "...", "name": "...", ... } }

// Listado paginado
PaginatedResultDto.success(total, page, pageSize, items)
// → { "results": [...], "total": 50, "page": 1, "page_size": 10, "has_next": true, "has_prev": false }
```

### 7. Zero Hardcode - Mensajes Centralizados

Todos los mensajes de la aplicacion estan en `core/shared/messages/message.ts`:

```typescript
Message.notFoundById('User', '123')     // "User with id "123" not found"
Message.alreadyExists('User', 'email')  // "User email already exists"
Message.deletedSuccessfully('User')     // "User deleted successfully"
```

---

## Prerequisitos

- **Node.js** >= 22
- **npm** >= 10
- **MongoDB** (local o remoto)
- **Docker** (opcional)

---

## Instalacion y Ejecucion

### 1. Clonar e instalar

```bash
git clone <url-del-repositorio>
cd NestJs_Template
npm install
```

### 2. Variables de entorno

Crea un archivo `.env` en la raiz del proyecto:

```bash
# Requeridas
MONGO_URI=mongodb://localhost:27017/nestjs-template
PORT=3000

# Resiliencia (opcionales, tienen valores por defecto)
CB_FAIL_COUNT=3
CB_FAIL_TIME=30
CB_RETRY_COUNT=3
CB_RETRY_TIME=2
CB_TIMEOUT=5000
ACME_NOTIFICATION_URL=https://api.example.com/notify
```

### 3. Ejecutar

```bash
# Desarrollo (hot reload)
npm run start:dev

# Produccion
npm run build && npm run start:prod

# Debug
npm run start:debug
```

### 4. Acceder a Swagger

Una vez corriendo, la documentacion interactiva esta en:

```
http://localhost:3000/api/docs
```

---

## Docker

El Dockerfile usa **multi-stage build** para generar una imagen minima de produccion:

```bash
# Construir imagen
docker build -t nestjs-template .

# Ejecutar
docker run -p 3000:3000 \
  -e MONGO_URI=mongodb://host.docker.internal:27017/nestjs-template \
  nestjs-template
```

La imagen final solo contiene las dependencias de produccion y el codigo compilado — sin TypeScript, sin devDependencies, sin codigo fuente.

---

## Testing

```bash
npm test                # Ejecutar todos los tests
npm run test:watch      # Watch mode
npm run test:cov        # Cobertura de codigo
npm run test:e2e        # Tests end-to-end
```

Los tests estan en la carpeta `test/` siguiendo la misma estructura que `src/`. Se usa **Jest** con mocks para las dependencias:

```typescript
describe('UserController', () => {
  let controller: UserController;
  let mockCommandBus: { execute: jest.Mock };
  let mockQueryBus: { execute: jest.Mock };

  beforeEach(() => {
    mockCommandBus = { execute: jest.fn() };
    mockQueryBus = { execute: jest.fn() };
    controller = new UserController(mockCommandBus, mockQueryBus);
  });

  it('should create a user', async () => {
    mockCommandBus.execute.mockResolvedValue(mockUser);
    const result = await controller.create(createUserDto);
    expect(result.results).toEqual(mockUser);
  });
});
```

---

## Scripts Disponibles

| Script               | Descripcion                              |
|----------------------|------------------------------------------|
| `npm run start:dev`  | Inicia en modo desarrollo con hot reload |
| `npm run start:debug`| Inicia con debugger de Node.js           |
| `npm run build`      | Compila TypeScript a JavaScript          |
| `npm run start:prod` | Ejecuta el build de produccion           |
| `npm test`           | Ejecuta los tests unitarios              |
| `npm run test:cov`   | Tests con reporte de cobertura           |
| `npm run test:e2e`   | Tests end-to-end                         |
| `npm run lint`       | Ejecuta ESLint con auto-fix              |
| `npm run format`     | Formatea el codigo con Prettier          |

---

## Como Agregar una Nueva Feature

1. **Crear la entidad** en `core/entities/`
2. **Definir el port** (interfaz del repositorio) en `core/repositories/`
3. **Crear el schema** de Mongoose en `infrastructure/persistence/mongo/schemas/`
4. **Implementar el adapter** (repositorio) en `infrastructure/persistence/mongo/repositories/`
5. **Crear los features** en `application/features/tu-feature/` siguiendo la estructura:
   ```
   tu-feature/
   ├── create-feature/
   │   ├── commands/        # Command + Handler
   │   ├── dtos/            # DTO de entrada
   │   └── validators/      # Validaciones de negocio
   ├── get-feature/
   │   └── queries/         # Query + Handler
   └── common/
       ├── dtos/            # DTO de respuesta
       └── mappers/         # Entity → ResponseDTO
   ```
6. **Crear el controller** en `api/controllers/`
7. **Registrar** el repositorio en `infrastructure.module.ts` y los handlers en `application.module.ts`

---

## Decisiones de Arquitectura

| Decision | Razon |
|----------|-------|
| **Hexagonal + CQRS** | Separacion estricta de capas. El dominio no depende de NestJS ni MongoDB. Permite cambiar la BD sin tocar la logica de negocio. |
| **Feature-Driven Development** | Cada caso de uso vive en su carpeta con todo lo necesario. Facilita encontrar codigo y trabajar en equipo sin conflictos. |
| **Repositorio Generico** | `BaseMongoRepository` resuelve CRUD + paginacion. Nuevas entidades solo extienden la base, eliminando codigo repetitivo. |
| **Excepciones de Dominio** | Una jerarquia de excepciones genericas (`NotFoundException`, `ConflictException`, etc.) en vez de una por entidad. Menos clases, misma claridad. |
| **Filtro Global con Strategy** | `DomainExceptionFilter` enruta cada excepcion a su handler correspondiente. Sin `try/catch` en ningun handler. |
| **Mensajes Centralizados** | Zero strings hardcodeados. Todos los mensajes en `core/shared/messages/` facilitan i18n y consistencia. |
| **Resiliencia con Cockatiel** | Circuit breaker + retry + timeout protegen la aplicacion de fallos en servicios externos. |
| **ValidationPipe Global** | `whitelist + forbidNonWhitelisted + transform` asegura que ningun campo inesperado llegue a los handlers. |
| **Multi-stage Docker** | Imagen final minima: solo dependencias de produccion y codigo compilado. |

---

## Endpoints de la API

| Metodo   | Ruta                      | Descripcion                |
|----------|---------------------------|----------------------------|
| `POST`   | `/api/users`              | Crear usuario              |
| `GET`    | `/api/users`              | Listar usuarios (paginado) |
| `GET`    | `/api/users/:id`          | Obtener usuario por ID     |
| `GET`    | `/api/users/by-email/:email` | Buscar usuario por email |
| `PATCH`  | `/api/users/:id`          | Actualizar usuario         |
| `PATCH`  | `/api/users/:id/deactivate` | Desactivar usuario (soft delete) |
| `DELETE` | `/api/users/:id`          | Eliminar usuario           |

### Paginacion

Los endpoints de listado soportan los siguientes query params:

| Param      | Tipo   | Default | Descripcion                          |
|------------|--------|---------|--------------------------------------|
| `page`     | number | 1       | Numero de pagina                     |
| `page_size`| number | 10      | Elementos por pagina                 |
| `sort`     | string | -       | Campo por el cual ordenar            |
| `order`    | string | asc     | Direccion del orden (`asc` o `desc`) |
| `name`     | string | -       | Filtro por nombre (regex)            |
| `email`    | string | -       | Filtro por email (regex)             |

---

## Licencia

Este proyecto esta disponible como template de aprendizaje. Usalo como base para tus proyectos.
