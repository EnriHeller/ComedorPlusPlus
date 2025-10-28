import { Box, Button, Typography } from "@mui/material";
import React from "react";
import Icon from "@/components/Icon/Icon.tsx";
import {USER_ROLES} from "@/utils/constants/UserRoles.ts";

interface ProtectedRouteProps {
  children: React.ReactNode;
  userRole: string;
  allowedRoles: string[];
  fallback?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, userRole, allowedRoles }) => {
  const isAuthorized = allowedRoles.includes(userRole);

  if (!isAuthorized) {
    return  <UnauthorizedPage userRole={userRole} />;
  }

  return <>{children}</>;
};

const UnauthorizedPage: React.FC<{ userRole: string }> = ({ userRole }) => {
  const roleLabel = Object.values(USER_ROLES).find((r) => r.key === userRole)?.label ?? "Sin Rol";

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: 4,
        width: "100%"
      }}
    >
      <Box
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderRadius: "16px",
          padding: 6,
          maxWidth: "500px",
          textAlign: "center",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
        }}
      >
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            backgroundColor: "rgba(239, 68, 68, 0.1)",
            marginBottom: 3,
          }}
        >
            <Icon name='Lock' customColor="#ef4444" size={40}></Icon>
        </Box>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#1f2937",
            marginBottom: 2,
            fontFamily: 'var(--fontFamily)',
          }}
        >
          Acceso Denegado
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#6b7280",
            marginBottom: 1,
            fontSize: "1.1rem",
            fontFamily: 'var(--fontFamily)',

          }}
        >
          No tienes permisos para acceder a esta página.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#9ca3af",
            marginBottom: 4,
            fontFamily: 'var(--fontFamily)',
          }}
        >
          Tu rol actual: <strong>{roleLabel}</strong>
        </Typography>

        <Button
          variant="contained"
          sx={{
            background: "var(--gradient-primary)",
            color: "white",
            padding: "12px 32px",
            borderRadius: "8px",
            textTransform: "none",
            fontFamily: 'var(--fontFamily)',
            fontWeight: 600,
            fontSize: "1rem",
            boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
            "&:hover": {
              background: "var(--gradient-accent)",
              boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
            },
          }}
          onClick={() => window.history.back()}
        >
          Volver Atrás
        </Button>
      </Box>
    </Box>
  );
};
