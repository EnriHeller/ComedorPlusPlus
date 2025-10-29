# Arquitectura del Frontend - Sistema Comedor

## Resumen Ejecutivo

El frontend del sistema es una aplicación React 18 con TypeScript, construida con Vite como bundler. Utiliza un patrón de arquitectura por capas con separación clara entre componentes de presentación, servicios, y lógica de negocio.

## Stack Tecnológico

### Dependencias Principales
- **React 19.0.0** - Framework principal de UI
- **TypeScript 5.9.2** - Tipado estático
- **Vite 7.1.7** - Build tool y dev server
- **Material-UI 7.3.4** - Sistema de componentes
- **Wouter 3.6.0** - Routing ligero para SPA
- **TanStack Query 5.69.0** - Estado del servidor y cache
- **TanStack Form 1.1.0** - Manejo de formularios
- **Zod 4.1.11** - Validación de esquemas
- **jwt-decode 4.0.0** - Decodificación de tokens JWT

### Herramientas de Desarrollo
- **ESLint 9.21.0** - Linting
- **Vitest 3.2.4** - Testing framework
- **Testing Library** - Utilidades de testing

## Estructura de Directorios

```
frontend/src/
├── App.tsx                    # Componente raíz
├── main.tsx                   # Entry point
├── Navigation.tsx             # Sistema de rutas principal
├── WindowEnv.ts              # Variables de entorno
├── components/               # Componentes reutilizables
│   ├── Auth/                # Autenticación
│   ├── BrandCreate/         # Creación de marcas
│   ├── BrandDetail/         # Detalle de marcas
│   ├── BrandList/           # Lista de marcas
│   ├── CommonLayout/        # Layout común
│   ├── ErrorBoundary/       # Manejo de errores
│   └── form-components/     # Componentes de formulario
├── config/                  # Configuración global
├── media/                   # Assets estáticos
├── models/                  # Tipos y modelos
├── screens/                 # Páginas/pantallas
├── services/                # Servicios y estado global
└── styles/                  # Estilos globales
```

## Arquitectura de Componentes

### 1. Componente Raíz (App.tsx)
```typescript
export function App() {
  return (
    <QueryClientProvider client={appQueryClient}>
      <TokenProvider>
        <Navigation />
      </TokenProvider>
    </QueryClientProvider>
  );
}
```
**Responsabilidades:**
- Configuración del QueryClient para manejo de estado del servidor
- Provisión del contexto de autenticación
- Inicialización del sistema de navegación

### 2. Sistema de Navegación (Navigation.tsx)
Utiliza **Wouter** para routing con protección de rutas basada en roles:

```typescript
const Navigation = () => {
  const [tokenState] = useToken();
  
  return (
    <Router>
      <Route path="/login" component={AuthPage} />
      <Route path="/signup" component={AuthPage} />
      
      {/* Rutas protegidas */}
      <ProtectedRoute path="/dashboard" component={MainScreen} />
      <ProtectedRoute path="/brands" component={BrandListScreen} />
      {/* ... más rutas */}
    </Router>
  );
};
```

**Características:**
- Rutas públicas: `/login`, `/signup`
- Rutas protegidas: requieren autenticación
- Redirección automática basada en estado de token

### 3. Gestión de Estado de Autenticación (TokenContext.tsx)
Implementa un patrón de Context + Reducer para el estado global de autenticación:

```typescript
type TokenState = 
  | { state: "LOGGED_OUT" }
  | { state: "LOGGED_IN"; tokens: AuthResponseWithRole }
  | { state: "REFRESHING"; tokenPromise: Promise<AuthResponseWithRole> };
```

**Funcionalidades:**
- Persistencia en localStorage
- Refresh automático de tokens
- Estado de carga durante refresh
- Decodificación de roles JWT

## Patrones de Diseño Implementados

### 1. Container/Presentational Pattern
- **Screens**: Componentes contenedor que manejan lógica
- **Components**: Componentes de presentación puros

### 2. Custom Hooks Pattern
```typescript
// services/UserServices.ts
export function useLogin() {
  const [, setToken] = useToken();
  return useMutation({
    mutationFn: async (req: LoginRequest) => {
      const tokens = await auth("POST", "/sessions", req);
      setToken({ state: "LOGGED_IN", tokens });
    },
  });
}
```

### 3. Provider Pattern
Para estado global y configuración de librerías externas.

## Gestión de Estado

### Estado del Servidor (TanStack Query)
- **Queries**: Para fetching de datos
- **Mutations**: Para operaciones de escritura
- **Cache**: Gestión automática de cache con invalidación

### Estado Local
- **React State**: Para estado de componentes
- **Context**: Para estado global (autenticación)

### Estado de Formularios
- **TanStack Form**: Para formularios complejos
- **React Hook Form implícito**: Para formularios simples

## Sistema de Tipos (TypeScript)

### Modelos de Datos
```typescript
// models/Login.ts
export interface LoginRequest {
  email: string;
  password: string;
}

// models/Brand.ts
export interface Brand {
  id: number;
  name: string;
  // ...
}
```

### Validación con Zod
```typescript
export const AuthResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});
```

## Configuración y Build

### Vite Configuration
- **Alias**: `@/` apunta a `src/`
- **TypeScript**: Configuración modular
- **Hot Reload**: Desarrollo optimizado

### Variables de Entorno
```typescript
// WindowEnv.ts
export const BASE_API_URL = window._env_.baseApiUrl || import.meta.env.VITE_BASE_API_URL;
```
Soporta configuración runtime y build-time.

## Problemas Arquitecturales Identificados

### 1. Falta de Consistencia en Patrones
- Algunos componentes usan diferentes patrones de state management
- Mezcla de estilos de componentes (funcional vs clase)

### 2. Estructura de Carpetas Confusa
- `screens/` y `components/` tienen solapamiento conceptual
- Falta de agrupación por features

### 3. Manejo de Errores Inconsistente
- Error boundaries parcialmente implementados
- Falta de estrategia global para manejo de errores

### 4. Testing Incompleto
- Pocos tests implementados
- Falta de coverage en componentes críticos

## Recomendaciones de Refactoring

### 1. Reorganizar por Features
```
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   ├── brands/
│   └── dashboard/
├── shared/
│   ├── components/
│   ├── hooks/
│   └── utils/
└── app/
    ├── providers/
    └── router/
```

### 2. Implementar Error Boundaries Globales
```typescript
<ErrorBoundary fallback={<ErrorPage />}>
  <Suspense fallback={<LoadingSpinner />}>
    <App />
  </Suspense>
</ErrorBoundary>
```

### 3. Estandarizar Manejo de Estado
- TanStack Query para estado del servidor
- Zustand o Context para estado global
- React State para estado local

### 4. Mejorar TypeScript Usage
- Tipos más estrictos para props
- Utility types para transformaciones
- Validación runtime con Zod

## Flujo de Autenticación

### 1. Login Flow
```
AuthPage → useLogin() → TokenContext → Navigation → Protected Route
```

### 2. Token Refresh
```
API Call → 401 → useRefresh() → Retry → Success/Logout
```

### 3. Role-based Access
```
JWT Decode → Role Extraction → Route Protection → Component Rendering
```

## Performance Considerations

### Optimizaciones Actuales
- React 19 con Concurrent Features
- Vite para build optimizado
- TanStack Query cache
- Lazy loading implícito con routing

### Mejoras Pendientes
- Code splitting por rutas
- Imagen optimization
- Bundle analysis
- Memory leak prevention

## Testing Strategy

### Configuración Actual
- Vitest para unit tests
- Testing Library para component tests
- Happy DOM como test environment

### Cobertura Recomendada
- Unit tests para hooks personalizados
- Integration tests para flujos de autenticación
- E2E tests para user journeys críticos

## Conclusión

La arquitectura actual es funcional pero necesita refactoring para mejorar mantenibilidad y escalabilidad. Las principales áreas de mejora son la organización por features, manejo consistente de errores, y ampliación de la suite de testing.

La base tecnológica es sólida con herramientas modernas y patrones bien establecidos, lo que facilita futuras mejoras incrementales.
