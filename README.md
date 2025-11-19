# Sistema de Gestión de Comedor Universitario

Sistema integral para la gestión de un comedor universitario que permite la administración de productos, ingredientes, combos, pedidos y usuarios con diferentes roles. Desarrollado como trabajo práctico de Ingeniería de Software I.

## 📋 Índice

- [Características del Sistema](#-características-del-sistema)
- [Objetivos y Alcance](#-objetivos-y-alcance)
- [Arquitectura](#-arquitectura)
- [Diseño del Sistema](#-diseño-del-sistema)
- [Principios de Diseño](#-principios-de-diseño)
- [Atributos de Calidad](#-atributos-de-calidad)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación y Ejecución](#-instalación-y-ejecución)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)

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
- **Estados de pedido**: Seguimiento del ciclo de vida (pendiente, en preparación, listo, entregado)
- **Historial de pedidos**: Cada usuario es capas de visualizar su historial de pedidos y tanto el Administrador como el Chef es capas de visualizar todos los pedidos.

#### Gestión de Usuarios

- **Autenticación JWT** con refresh tokens
- **Roles diferenciados**: Cliente, Chef, Administrador
- **Recuperación de contraseña** vía email
- **Registro y login**: Se aplicaron validaciones tanto desde el front como desde el back (edad, email valido, etc.).

#### Promociones y Combos

- **Combos personalizables**: Permite la agrupación de productos y establecer un precio para el combo en concreto.
- **Sistema de promociones**: Descuentos por porcentaje, Promos de MxN e Items de regalo.
- **Vigencia temporal**: Control de fechas y horarios de vigencia.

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

## 🏗️ Arquitectura

### Arquitectura General del Sistema

El sistema sigue una **arquitectura de tres capas (3-tier)** con separación clara de responsabilidades:

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│  (React + TypeScript + Material-UI)                         │
│  - Presentación                                              │
│  - Lógica de UI                                              │
│  - Gestión de estado del cliente                            │
└─────────────────┬───────────────────────────────────────────┘
                  │ HTTP/REST + JWT
                  │
┌─────────────────▼───────────────────────────────────────────┐
│                         BACKEND                              │
│  (Spring Boot + Java 21)                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Capa de Controladores (REST API)                     │  │
│  │ - Endpoints RESTful                                  │  │
│  │ - Validación de entrada                              │  │
│  │ - Autenticación/Autorización                         │  │
│  └─────────────────┬────────────────────────────────────┘  │
│                    │                                         │
│  ┌─────────────────▼────────────────────────────────────┐  │
│  │ Capa de Servicios (Lógica de Negocio)               │  │
│  │ - Reglas de negocio                                  │  │
│  │ - Coordinación de operaciones                        │  │
│  │ - Transformación de DTOs                             │  │
│  └─────────────────┬────────────────────────────────────┘  │
│                    │                                         │
│  ┌─────────────────▼────────────────────────────────────┐  │
│  │ Capa de Persistencia (Repositorios)                  │  │
│  │ - Acceso a datos (Spring Data JPA)                   │  │
│  │ - Mapeo objeto-relacional                            │  │
│  └─────────────────┬────────────────────────────────────┘  │
└────────────────────┼────────────────────────────────────────┘
                     │ JDBC
┌────────────────────▼────────────────────────────────────────┐
│                    BASE DE DATOS                             │
│  (PostgreSQL en producción / H2 en desarrollo)              │
│  - Persistencia de datos                                    │
│  - Integridad referencial                                   │
└─────────────────────────────────────────────────────────────┘
```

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

## 🎨 Diseño del Sistema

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

#### 1. **Strategy Pattern** - Métodos de Pago

Permite seleccionar el algoritmo de procesamiento de pago en tiempo de ejecución.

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

- Extensible: Agregar nuevos métodos de pago sin modificar código existente
- Testeable: Cada estrategia se prueba independientemente

#### 2. **Repository Pattern** - Acceso a Datos

Abstrae la lógica de acceso a datos mediante interfaces.

```java
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByNameContainingIgnoreCase(String name);
    List<Product> findByTagsName(String tagName);
}
```

**Beneficios**:

- Desacoplamiento de la lógica de negocio y persistencia
- Facilita testing con mocks

#### 3. **DTO Pattern** - Transferencia de Datos

Separa el modelo de dominio de la representación en la API.

```java
public record ProductDTO(Long id, String name, Double price, ...) { }

public record ProductCreateDTO(String name, Double price, ...) {
    public Product toEntity() { ... }
}
```

**Beneficios**:

- Evita exponer detalles internos del modelo
- Valida datos de entrada independientemente

#### 4. **Service Layer Pattern** - Lógica de Negocio

Centraliza la lógica de negocio en servicios dedicados.

```java
@Service
public class OrderService {
    public OrderDTO createOrder(OrderCreateDTO dto) {
        // Validaciones
        // Cálculos de precio
        // Coordinación con otros servicios
    }
}
```

#### 5. **Factory Pattern** - Creación de Entidades

Encapsula la lógica de construcción de objetos complejos.

```java
public record ProductCreateDTO(...) {
    public Product toEntity() {
        return Product.builder()
            .name(this.name)
            .price(this.price)
            .build();
    }
}
```

#### 6. **Builder Pattern** (Lombok)

Facilita la construcción de objetos con múltiples atributos.

```java
@Builder
public class Product {
    private Long id;
    private String name;
    private Double price;
    ...
}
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

## ✨ Principios de Diseño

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

## 🛡️ Atributos de Calidad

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
- **Carga progresiva**: Skeletons durante fetching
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

## 🛠️ Tecnologías Utilizadas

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

## 📚 Documentación Adicional

- [Documentación del Frontend](./frontend/README.md)
- [Documentación del Backend](./backend/README.md)
- [Arquitectura del Frontend](./docs/frontend-architecture.md)
- [Cambios Realizados](./apunte/cambios.md)

## 🎓 Contexto Académico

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
