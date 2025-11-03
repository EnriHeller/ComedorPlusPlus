# Documentación Frontend - Sistema Comedor

## Índice
1. [Descripción General](#descripción-general)
2. [Tecnologías y Dependencias](#tecnologías-y-dependencias)
3. [Estructura del Proyecto](#estructura-del-proyecto)
4. [Componentes](#componentes)
5. [Configuración y Despliegue](#configuración-y-despliegue)

## Descripción General
El frontend del Sistema Comedor es una aplicación web moderna desarrollada con React y TypeScript. Proporciona una interfaz de usuario intuitiva para la gestión de pedidos, productos, ingredientes y usuarios en un sistema de comedor.

## Tecnologías y Dependencias

### Principales
- **React** - Framework principal de UI
- **TypeScript** - Superset de JavaScript para tipado estático
- **Vite** - Build tool y dev server
- **Material-UI** - Biblioteca de componentes UI
- **React Query** - Gestión de estado y caché de datos
- **Wouter** - Navegación SPA ligera
- **ESLint** - Linting de código
- **Vitest** - Testing framework

### Herramientas de Desarrollo
- **Prettier** - Formateo de código
- **Docker** - Containerización
- **Nginx** - Servidor web para producción

## Estructura del Proyecto

```
frontend/
├── public/                  # Archivos estáticos públicos
│   └── env-config.js       # Configuración de entorno para el cliente
├── src/
│   ├── components/         # Componentes reutilizables
│   ├── config/            # Configuraciones de la aplicación
│   ├── context/           # Contextos de React
│   ├── media/            # Recursos multimedia
│   ├── models/           # Interfaces y tipos
│   ├── screens/          # Páginas principales
│   ├── services/         # Servicios de API
│   ├── styles/           # Estilos CSS
│   └── utils/            # Utilidades y helpers
└── [archivos de configuración]
```

### Descripción de Directorios Principales

#### `/src/components`
Contiene todos los componentes reutilizables organizados por funcionalidad:

Ejemplos:

- **Auth/** - Componentes de autenticación
  - `AuthForm.tsx` - Formulario de login/registro
  - `AuthLogo.tsx` - Logo personalizado
  - `AuthToggleSection.tsx` - Selector de modo auth
  - `ErrorMessage.tsx` - Manejo de errores

- **AsideBar/** - Navegación lateral
  - `AsideBar.tsx` - Barra lateral principal
  - `MobileAside.tsx` - Versión móvil
  - `ResponsiveAside.tsx` - Adaptación responsive

- **Custom Components/**
  - `CustomModal` - Ventanas modales
  - `CustomTextField` - Inputs personalizados
  - `DataTable` - Tabla de datos reutilizable
  - `EmptyList` - Estado vacío para listas

#### `/src/screens`
Páginas principales de la aplicación:
- `AuthPage.tsx` - Login y registro
- `Dashboard.tsx` - Panel de control
- `OrderPage.tsx` - Gestión de pedidos
- `ProductsPage.tsx` - Gestión de productos
- `EmployeesPage.tsx` - Gestión de empleados
- `CombosPage.tsx` - Gestión de combos
- `PromotionsPage.tsx` - Gestión de promociones

#### `/src/services`
Servicios para comunicación con el backend:
- `baseService.ts` - Configuración base de axios
- `UserServices.ts` - Auth y gestión de usuarios
- `OrderService.ts` - Gestión de pedidos
- `ProductService.ts` - CRUD de productos
- `IngredientService.ts` - Gestión de ingredientes
- `CombosService.ts` - Gestión de combos

#### `/src/context`
- `cartContext.tsx` - Estado global del carrito
- `TokenContext.tsx` - Gestión de tokens de auth

## Componentes Destacados

### Sistema de Autenticación
- Manejo de tokens JWT
- Persistencia de sesión
- Roles y permisos
- Recuperación de contraseña

### Gestión de Pedidos
- Carrito de compras
- Estado de pedidos en tiempo real
- Historial de pedidos
- Notificaciones

### Panel de Administración
- Dashboard con métricas
- Gestión de productos e ingredientes
- Control de empleados
- Reportes y estadísticas

## Configuración y Despliegue

### Requisitos Previos
- Node.js 16 o superior
- npm o yarn
- Docker (opcional)

### Configuración del Entorno de Desarrollo

1. **Instalación de dependencias**
```bash
npm install
```

2. **Variables de Entorno**
Copiar `.env.example` a `.env` y configurar:
```env
VITE_API_URL=http://localhost:8080
VITE_ENV=development
```

3. **Iniciar Servidor de Desarrollo**
```bash
npm run dev
```

### Scripts Disponibles
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run test` - Ejecutar tests
- `npm run lint` - Verificar código
- `npm run format` - Formatear código

### Despliegue con Docker

1. **Construir la imagen**
```bash
docker build -t sistema-comedor-frontend .
```

2. **Ejecutar el contenedor**
```bash
docker run -p 80:80 sistema-comedor-frontend
```

## Convenciones y Buenas Prácticas

### Nomenclatura
- Componentes: PascalCase (ej: `ProductCard.tsx`)
- Utilidades: camelCase (ej: `formatDate.ts`)
- Constantes: UPPER_SNAKE_CASE

### Estructura de Componentes
- Un componente por archivo
- Styles junto al componente
- Props tipadas con interfaces
- Documentación con JSDoc

### Control de Calidad
- ESLint para consistencia de código
- Prettier para formato
- TypeScript en modo estricto