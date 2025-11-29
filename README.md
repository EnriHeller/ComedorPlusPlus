# Sistema de Gestión de Comedor Universitario

Sistema integral para la gestión de un comedor universitario que permite la administración de productos, ingredientes, combos, pedidos y usuarios con diferentes roles. Desarrollado como trabajo práctico de Ingeniería de Software I.

## Integrantes - Grupo 01

- 111147 [@AlaniFranco](https://gitlab.com/AlaniFranco)
- 110701 [@LukaGriso04](https://gitlab.com/LukaGriso04)
- 111204 [@cfigueroac](https://gitlab.com/cfigueroac)
- 110862 [@lgebruers](https://gitlab.com/lgebruers)
- 111605 [@EnriHeller](https://gitlab.com/EnriHeller)
- 111067 [@tyreller](https://gitlab.com/tyreller)

## Índice

- [Características del Sistema](#características-del-sistema)
- [Objetivos y Alcance](#objetivos-y-alcance)
- [Arquitectura](#arquitectura)
- [Diseño del Sistema](#diseño-del-sistema)
- [Principios de Diseño](#principios-de-diseño)
- [Atributos de Calidad](#atributos-de-calidad)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación y Ejecución](#instalación-y-ejecución)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Oportunidades de Mejora](#oportunidades-de-mejora)

## Características del Sistema

### Funcionalidades Principales

#### Gestión de Productos e Ingredientes

- **CRUD completo** de productos, ingredientes, combos y promociones
- **Composición de productos**: Cada producto elaborado está compuesto por ingredientes con cantidades específicas. Por otro lado, se tienen productos listos que no requieren ingredientes.
- **Sistema de tags**: Clasificación y filtrado por categorías (vegetariano, vegano, sin gluten, etc.)
- **Gestión de stock**: Control de cantidades disponibles de ingredientes

#### Sistema de Pedidos

- **Carrito de compras** con soporte para productos individuales y combos
- **Múltiples métodos de pago**: Efectivo, tarjeta y billetera virtual (patrón Strategy). Tarjeta y billetera virtual mockeados.
- **Estados de pedido**: Seguimiento del ciclo de vida mediante patrón State (pendiente, en preparación, listo, completado, cancelado)
- **Historial de pedidos**: Cada usuario puede visualizar su historial de pedidos y tanto el Administrador como el Chef pueden visualizar todos los pedidos.

#### Gestión de Usuarios

- **Autenticación JWT** con refresh tokens y manejo automático de expiración
- **Verificación de email**: Sistema de tokens de verificación con expiración temporal
- **Roles diferenciados**: Cliente, Chef, Administrador
- **Recuperación de contraseña** vía email con tokens de reseteo
- **Registro y login**: Validaciones tanto desde el frontend como desde el backend (edad, email válido, etc.)

#### Promociones y Combos

- **Combos personalizables**: Permite la agrupación de productos y establecer un precio específico para el combo
- **Sistema de promociones**: Descuentos por porcentaje, Promos de MxN e Items de regalo
- **Vigencia temporal**: Control de fechas y horarios de vigencia

## Objetivos y Alcance

### Objetivos del Proyecto

1. **Optimizar la gestión operativa** del comedor universitario mediante la automatización de procesos
2. **Mejorar la experiencia del usuario** con una interfaz intuitiva y responsive
3. **Facilitar el control administrativo** mediante dashboards y reportes
4. **Garantizar la escalabilidad** del sistema para soportar crecimiento futuro
5. **Aplicar principios SOLID** y patrones de diseño

### Alcance Funcional

#### Módulo de Clientes

- Navegación del catálogo de productos
- Gestión del carrito de compras
- Realización y seguimiento de pedidos
- Consulta de historial de compras

#### Módulo de Chefs

- Gestión de pedidos (cambio de estados)
- Consulta de inventario

#### Módulo de Administración

- Gestión completa del catálogo (productos, ingredientes, combos)
- Administración de usuarios y roles
- Configuración de promociones
- Gestión de métodos de pago

## Arquitectura

### Arquitectura General del Sistema

El sistema sigue una **arquitectura de tres capas (3-tier)** con separación clara de responsabilidades:

![Arquitectura General del Sistema](docs/diagrama1.jpg)

#### Explicación de las Capas Arquitectónicas

El diagrama muestra una arquitectura de tres capas con separación clara de responsabilidades. A continuación, se explica cada capa y sus componentes principales, incluyendo el propósito de cada uno y ejemplos concretos del proyecto.

##### Frontend (React + TypeScript + Material-UI)

Esta capa maneja la presentación y la interacción del usuario, ejecutándose en el navegador del cliente.

- **Presentación**: Renderiza la interfaz de usuario y gestiona la experiencia visual. Incluye componentes UI, estilos y navegación. Ejemplo: Componentes en `frontend/src/components/` como `AuthToggleSection.tsx` renderizan formularios usando Material-UI.
- **Lógica de UI**: Maneja eventos del usuario (clics, formularios) y actualiza la interfaz. Ejemplo: En `AuthPage.tsx`, `handleSignup` valida formularios y llama a mutaciones de React Query.
- **Gestión de estado del cliente**: Mantiene datos temporales del usuario sin persistencia en servidor. Ejemplo: `TokenContext.tsx` usa Context API para gestionar tokens JWT tras login.

##### Backend (Spring Boot + Java 21)

Esta capa procesa las solicitudes del frontend, ejecuta la lógica de negocio y coordina el acceso a datos. Está dividida en subcapas para mayor modularidad.

###### Capa de Controladores (REST API)

- **Endpoints RESTful**: Definen rutas HTTP que exponen la funcionalidad. Ejemplo: `UserRestController.java` define `POST /users` para registro.
- **Validación de entrada**: Verifica datos del request. Ejemplo: Anotaciones `@Valid` en `UserCreateDTO.java` para validar emails.
- **Autenticación/Autorización**: Verifica identidad y permisos. Ejemplo: Spring Security filtra requests con JWT para acceso a `/admin/users`.

###### Capa de Servicios (Lógica de Negocio)

- **Reglas de negocio**: Implementa lógica específica del dominio. Ejemplo: `UserService.java` valida "email único" al registrar usuarios.
- **Coordinación de operaciones**: Orquesta llamadas entre servicios. Ejemplo: `OrderService.java` coordina creación de pedidos llamando a `CartService.java` y estrategias de pago.
- **Transformación de DTOs**: Convierte entre entidades y objetos de transferencia. Ejemplo: `UserService.java` mapea `User` a `UserDTO.java`, excluyendo passwords.

###### Capa de Persistencia (Repositorios)

- **Acceso a datos (Spring Data JPA)**: Ejecuta consultas CRUD. Ejemplo: `UserRepository.java` proporciona métodos como `findByEmail()`.
- **Mapeo objeto-relacional**: Traduce objetos Java a tablas de BD. Ejemplo: `User.java` usa anotaciones JPA como `@Entity` para mapear relaciones.

##### Base de Datos (PostgreSQL en producción / H2 en desarrollo)

Esta capa persiste datos de forma duradera y asegura integridad.

- **Persistencia de datos**: Almacena entidades del dominio. Ejemplo: Tabla `users` en PostgreSQL almacena datos de `User.java`.
- **Integridad referencial**: Mantiene consistencia mediante claves foráneas. Ejemplo: Foreign key en `orders` referencia `users.id`.

Esta arquitectura promueve mantenibilidad, escalabilidad y testabilidad al separar responsabilidades claramente entre capas.

### Arquitectura del Frontend

Arquitectura basada en **componentes React** con gestión de estado mediante:

- **React Query (TanStack Query)**: Estado del servidor y caché
- **Context API**: Estado global de autenticación
- **Hooks personalizados**: Encapsulación de lógica reutilizable

```
src/
├── components/      # Componentes reutilizables
├── screens/         # Páginas/vistas principales
├── services/        # Comunicación con API
├── context/         # Estado global
├── models/          # Tipos y modelos TypeScript
└── utils/           # Utilidades y helpers
```

### Arquitectura del Backend

Sigue el patrón **MVC (Model-View-Controller)** con Spring Boot:

```
ar.uba.fi.ingsoft1.product_example/
├── config/          # Configuraciones (Security, OpenAPI)
├── <entidad>/       # Módulos por dominio
│   ├── <Entidad>.java           # Modelo JPA
│   ├── <Entidad>Repository.java # Acceso a datos
│   ├── <Entidad>Service.java    # Lógica de negocio
│   ├── <Entidad>RestController.java # API REST
│   └── dto/         # Data Transfer Objects
└── common/          # Componentes compartidos
```

### Decisiones Arquitectónicas Clave

#### 1. Separación Frontend-Backend

- **Ventaja**: Desarrollo independiente, escalabilidad horizontal. Ya incluido en el template otorgado por la catedra
- **Tecnología**: API RESTful con JSON como formato de intercambio

#### 2. Autenticación Stateless

- **Patrón**: JWT (JSON Web Tokens) con refresh tokens
- **Ventaja**: Escalabilidad sin sesiones del lado del servidor

#### 3. Contenerización con Docker

- **Componentes**: Frontend, Backend, Base de datos, Ingress (Nginx)
- **Ventaja**: Despliegue consistente, aislamiento de dependencias

#### 4. API First

- **Documentación**: OpenAPI/Swagger generada automáticamente
- **Ventaja**: Contrato claro entre frontend y backend

## Diseño del Sistema

### Modelo de Dominio

El sistema modela las siguientes entidades principales:

```
User (Usuario)
  └── hasMany → Order (Pedido)
                  ├── hasMany → OrderProduct (Producto en pedido)
                  │             └── belongsTo → Product
                  └── hasMany → OrderCombo (Combo en pedido)
                                └── belongsTo → Combo

Product (Producto)
  ├── hasMany → ProductIngredient (Ingrediente del producto)
  │             └── belongsTo → Ingredient
  ├── hasMany → ComboProduct (Producto en combo)
  └── hasMany → Tag (Etiquetas)

Combo (Combo)
  └── hasMany → ComboProduct
                └── belongsTo → Product

Promotion (Promoción)
  └── belongsTo → Product/Combo
```

### Patrones de Diseño Implementados

#### Strategy Pattern — Métodos de Pago

Permite seleccionar el algoritmo de procesamiento de pago en tiempo de ejecución. Implementado para soportar efectivo, tarjeta y billetera virtual como estrategias intercambiables.

```java
public interface PaymentStrategy {
    void processPayment(Order order);
}

@Component("cashPaymentStrategy")
public class CashPaymentStrategy implements PaymentStrategy { ... }

@Component("cardPaymentStrategy")
public class CardPaymentStrategy implements PaymentStrategy { ... }

@Component("walletPaymentStrategy")
public class WalletPaymentStrategy implements PaymentStrategy { ... }
```

**Beneficios**:

- Permite añadir nuevos métodos de pago sin modificar la lógica de orden
- Cada estrategia puede probarse y desplegarse independientemente

#### State Pattern — Estados de Pedido

Gestiona el ciclo de vida de un pedido mediante objetos de estado que encapsulan las transiciones válidas.

```java
public interface OrderState {
    void toProcessing(Order order);
    void toReady(Order order);
    void toCompleted(Order order);
    void cancel(Order order);
    OrderStatus getStatus();
}

@Entity
public class Order {
    @Transient
    private OrderState state;

    public void pay() { this.state.toProcessing(this); }
    public void cancel() { this.state.cancel(this); }
    public void markReady() { this.state.toReady(this); }
    public void markComplete() { this.state.toCompleted(this); }
}
```

**Beneficios**:

- Encapsula las reglas de transición en clases específicas de estado
- Previene transiciones inválidas y facilita extensión de nuevos estados
- Código más claro y mantenible frente a condicionales distribuidos

**Flujo de Estados**:

```
PENDING → PROCESSING → READY → COMPLETED
   ↓
CANCELED (desde cualquier estado excepto COMPLETED)
```

### Diseño de la API REST

La API sigue los principios **RESTful**:

| Recurso          | GET            | POST         | PUT        | DELETE   |
| ---------------- | -------------- | ------------ | ---------- | -------- |
| `/products`      | Listar todos   | Crear nuevo  | -          | -        |
| `/products/{id}` | Obtener uno    | -            | Actualizar | Eliminar |
| `/orders`        | Listar propios | Crear pedido | -          | -        |
| `/users`         | Listar (admin) | Registrar    | -          | -        |

**Códigos de Estado HTTP**:

- `200 OK`: Operación exitosa
- `201 Created`: Recurso creado
- `400 Bad Request`: Datos inválidos
- `401 Unauthorized`: Sin autenticación
- `403 Forbidden`: Sin permisos
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error del servidor

## Principios de Diseño

### SOLID

#### 1. **S - Single Responsibility Principle**

Cada clase tiene una única responsabilidad:

- `ProductService`: Solo lógica de negocio de productos
- `ProductRepository`: Solo acceso a datos de productos
- `ProductRestController`: Solo manejo de requests HTTP

#### 2. **O - Open/Closed Principle**

El sistema está abierto a extensión pero cerrado a modificación:

- Nuevos métodos de pago se agregan implementando `PaymentStrategy`
- Nuevas validaciones se agregan sin modificar clases existentes

#### 3. **L - Liskov Substitution Principle**

Las implementaciones pueden sustituir a sus interfaces:

- Cualquier `PaymentStrategy` puede usarse donde se espere una estrategia de pago

#### 4. **I - Interface Segregation Principle**

Interfaces específicas en lugar de una general:

- Repositorios con métodos específicos por entidad
- DTOs de creación separados de DTOs de actualización

#### 5. **D - Dependency Inversion Principle**

Dependencia de abstracciones, no de implementaciones:

- Servicios dependen de interfaces de repositorios
- Inyección de dependencias con Spring

### DRY (Don't Repeat Yourself)

- Componentes React reutilizables (`CustomTextField`, `DataTable`, etc.)
- Servicios base para comunicación HTTP
- DTOs compartidos entre operaciones similares

### KISS (Keep It Simple, Stupid)

- Estructura de carpetas clara y predecible
- Naming conventions descriptivo
- Flujos de datos unidireccionales

### Separation of Concerns

- Frontend: Presentación y experiencia de usuario
- Backend: Lógica de negocio y validaciones
- Base de datos: Persistencia e integridad

## Atributos de Calidad

### 1. **Mantenibilidad**

- **Estructura modular**: Código organizado por dominios
- **Documentación**: Swagger/OpenAPI, README detallados
- **Convenciones de código**: ESLint, Prettier, formatter.xml
- **Tests unitarios e integración**: Cobertura de casos críticos

### 2. **Escalabilidad**

- **Arquitectura stateless**: Sin dependencia de sesiones en memoria
- **Caché con React Query**: Reducción de llamadas al servidor
- **Paginación**: Listados grandes se cargan bajo demanda
- **Base de datos relacional**: PostgreSQL optimizado para concurrencia

### 3. **Seguridad**

- **Autenticación JWT**: Tokens firmados y con expiración
- **Autorización basada en roles**: Control de acceso por endpoint
- **Validación de entrada**: Bean Validation en backend, Zod en frontend
- **CORS configurado**: Solo orígenes permitidos
- **Contraseñas hasheadas**: BCrypt para almacenamiento seguro
- **SQL Injection prevention**: JPA con prepared statements

### 4. **Usabilidad**

- **Diseño responsive**: Material-UI con breakpoints
- **Feedback inmediato**: Snackbars para operaciones exitosas/fallidas
- **Navegación intuitiva**: Breadcrumbs y menú lateral

### 5. **Testabilidad**

- **Tests unitarios**: Vitest (frontend), JUnit 5 (backend)
- **Tests de integración**: Spring Boot Test con H2
- **Mocks**: Testing Library, Mockito
- **Cobertura de código**: Jacoco (backend)

### 6. **Portabilidad**

- **Contenerización Docker**: Despliegue consistente en cualquier plataforma
- **Variables de entorno**: Configuración sin recompilar
- **Base de datos intercambiable**: H2 para dev, PostgreSQL para prod

### 7. **Performance**

- **Bundle optimization**: Vite con code splitting
- **Lazy loading**: Carga de rutas bajo demanda
- **Indexes en BD**: Consultas optimizadas
- **DTOs ligeros**: Solo datos necesarios en API

## Estructura del Proyecto

### Subproyectos

#### [Backend](./backend/README.md)

Proyecto Java/Spring Boot que implementa la lógica de dominio y expone una API RESTful.

**Tecnologías**:

- Spring Boot 3.4.3
- Java 21
- Spring Data JPA (Hibernate)
- Spring Security + JWT
- PostgreSQL / H2
- Maven

#### [Frontend](./frontend/README.md)

Proyecto TypeScript/React que proporciona la interfaz de usuario.

**Tecnologías**:

- React 19
- TypeScript 5.9
- Vite 7.1
- Material-UI 7.3
- TanStack Query
- Wouter (routing)

#### [Ingress](./ingress/README.md)

Contenedor Nginx que actúa como reverse proxy y punto de entrada único.

**Función**: Redirige peticiones HTTP a los contenedores correspondientes según la ruta:

- `/api/*` → Backend
- `/*` → Frontend

## Instalación y Ejecución

### Requisitos Previos

- **Docker** y **Docker Compose** instalados ([Guía de instalación](https://docs.docker.com/get-docker/))
- **Git** para clonar el repositorio

### Ejecución con Docker (Recomendado)

1. **Clonar el repositorio**

   ```bash
   git clone <url-del-repositorio>
   cd sistema-comedor-grupo-01
   ```

2. **Configurar variables de entorno**
   Revisar y ajustar las variables en el archivo `.env` según el entorno.

3. **Iniciar el sistema completo**

   ```bash
   docker compose up --build --remove-orphans
   ```

4. **Acceder a la aplicación**
   - Frontend: http://localhost:20100
   - Backend API: http://localhost:20100/api
   - Swagger UI: http://localhost:20100/api/swagger-ui/index.html

### Ejecución en Desarrollo

#### Backend

```bash
cd backend
mvn package -DskipTests
java -jar target/product-template-0.0.1-SNAPSHOT.jar
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

Consultar los README específicos de cada subproyecto para más detalles.

## Tecnologías Utilizadas

### Backend

- **Spring Boot**: Framework principal
- **Spring Security**: Autenticación y autorización
- **Spring Data JPA**: Persistencia y ORM
- **JWT (jjwt)**: Manejo de tokens
- **Lombok**: Reducción de boilerplate
- **Validation API**: Validación de datos
- **PostgreSQL**: Base de datos en producción
- **H2**: Base de datos en memoria para testing
- **Springdoc OpenAPI**: Documentación automática
- **JUnit 5 + Mockito**: Testing

### Frontend

- **React 19**: Framework de UI
- **TypeScript**: Tipado estático
- **Vite**: Build tool y dev server
- **Material-UI (MUI)**: Biblioteca de componentes
- **TanStack Query**: Gestión de estado del servidor
- **TanStack Form**: Manejo de formularios
- **Wouter**: Routing SPA
- **Zod**: Validación de esquemas
- **jwt-decode**: Decodificación de tokens
- **Vitest + Testing Library**: Testing

### DevOps

- **Docker**: Contenerización
- **Docker Compose**: Orquestación de contenedores
- **Nginx**: Reverse proxy
- **Git**: Control de versiones
- **GitHub Actions**: CI/CD (pipeline configurado)

## Documentación Adicional

- [Documentación del Frontend](./frontend/README.md)
- [Documentación del Backend](./backend/README.md)
- [Arquitectura del Frontend](./docs/frontend-architecture.md)
- [Cambios Realizados](./apunte/cambios.md)

## Oportunidades de Mejora

### Patrones de Diseño Aplicables

#### Composite Pattern

Permitiría estructuras de menú recursivas (combos dentro de combos), facilitando cálculos de precio y promociones en múltiples niveles.

#### Factory Method Pattern

Centralizar la creación de DTOs en factories especializadas reduciría duplicación en servicios y facilitaría diferentes contextos de transformación (admin vs cliente).

#### Visitor Pattern

Separaría operaciones de validación, cálculo de precios y exportación de las entidades, permitiendo agregar nuevas funcionalidades sin modificar el modelo de dominio.

#### Observer Pattern

Notificaciones automáticas de cambios de estado de pedidos vía email, websockets o logs, desacoplando la lógica de notificaciones del dominio.

#### Builder Pattern

Construcción fluida de queries complejas y requests HTTP, mejorando legibilidad y validación de parámetros.

### Mejoras de Modularización

- **Servicios especializados**: Separar `OrderService` en `OrderStateManager`, `OrderPricingService` y `OrderCoordinator` para mayor cohesión
- **Hooks composables**: Abstraer lógica de fetching en hooks genéricos reutilizables en el frontend
- **Organización de promociones**: Dividir paquete de promociones en submódulos (strategies, validators, calculators)

## Contexto Académico

Este proyecto fue desarrollado como trabajo práctico para la materia **Ingeniería de Software I** de la Facultad de Ingeniería de la Universidad de Buenos Aires (FIUBA).

### Objetivos de Aprendizaje Alcanzados

- Aplicación de principios SOLID en código real
- Implementación de patrones de diseño reconocidos
- Desarrollo de API RESTful siguiendo estándares
- Arquitectura de software escalable y mantenible
- Trabajo con tecnologías modernas de la industria
- Uso de contenedores para despliegue
- Testing unitario e integración

---

**Desarrollado por**: Grupo 01  
**Materia**: Ingeniería de Software I (75.08)  
**Institución**: FIUBA - Universidad de Buenos Aires
