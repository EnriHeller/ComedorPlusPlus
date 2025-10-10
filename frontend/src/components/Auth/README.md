# Auth Components

Esta carpeta contiene los componentes de autenticación refactorizados.

## Estructura

- `AuthLogo.tsx` - Componente reutilizable para mostrar el logo
- `AuthToggleSection.tsx` - Sección de toggle con logo y botón
- `AuthForm.tsx` - Formulario genérico para login/signup
- `ErrorMessage.tsx` - Componente para mostrar mensajes de error
- `index.ts` - Exportaciones centralizadas

## Uso

```tsx
import { AuthToggleSection, AuthForm, ErrorMessage } from '@/components/Auth';
```

## Beneficios de la refactorización

1. **Reutilización**: Componentes modulares y reutilizables
2. **Mantenibilidad**: Código más limpio y fácil de mantener
3. **Legibilidad**: Lógica separada por responsabilidades
4. **Testabilidad**: Componentes individuales más fáciles de testear
