import { ArrowBack, Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Fade,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

import { AuthLogo } from "@/components/Auth/AuthLogo";

export const ResetPasswordPage = () => {
  const [, setLocation] = useLocation();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [validatingToken, setValidatingToken] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");

  // Validar el token cuando se carga la página
  useEffect(() => {
    const validateToken = async () => {
      if (!token) {
        setLocation("/auth");
        return;
      }

      try {
        const response = await fetch("/api/email/validate-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        if (response.ok) {
          setTokenValid(true);
        } else {
          setLocation("/auth");
        }
      } catch (err) {
        setLocation("/auth");
      } finally {
        setValidatingToken(false);
      }
    };

    validateToken();
  }, [token, setLocation]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/email/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });

      if (response.ok) {
        setMessage("Contraseña cambiada exitosamente. Redirigiendo...");
        setTimeout(() => setLocation("/auth"), 2000);
      } else {
        const errorData = await response.text();
        if (response.status === 400) {
          setError("Token inválido o expirado");
        } else if (response.status === 404) {
          setError("Usuario no encontrado");
        } else {
          setError(errorData || "Error al cambiar la contraseña");
        }
      }
    } catch (err) {
      setError("Error de conexión. Intenta más tarde.");
    } finally {
      setLoading(false);
    }
  };

  // Mostrar spinner mientras valida el token o redirigir si es inválido
  if (validatingToken || !tokenValid) {
    return (
      <Box
        className="forgot-password-page"
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
          padding: "2rem",
        }}
      >
        <CircularProgress sx={{ color: "var(--color-light)" }} size={60} />
      </Box>
    );
  }

  // Resto del componente (formulario) - solo se muestra si el token es válido
  return (
    <Box
      className="forgot-password-page"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
        padding: "2rem",
      }}
    >
      <Fade in timeout={400}>
        <Box sx={{ maxWidth: "400px", width: "100%" }}>
          <Card
            elevation={8}
            sx={{
              borderRadius: "16px",
              animation: "subtleFadeIn 0.3s ease-out",
              background: "var(--color-light)",
            }}
          >
            <CardContent sx={{ padding: "2rem" }}>
              <Typography
                variant="h5"
                component="h1"
                gutterBottom
                sx={{
                  color: "var(--color-primary)",
                  fontWeight: 600,
                  textAlign: "center",
                  mb: 3,
                }}
              >
                Restablecer Contraseña
              </Typography>

              {error && (
                <Fade in>
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                </Fade>
              )}

              {message && (
                <Fade in>
                  <Alert severity="success" sx={{ mb: 2 }}>
                    {message}
                  </Alert>
                </Fade>
              )}

              <form onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  type={showPassword ? "text" : "password"}
                  label="Nueva Contraseña"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  disabled={loading}
                  required
                  margin="normal"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: "var(--color-accent)" }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" disabled={loading}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  type={showConfirmPassword ? "text" : "password"}
                  label="Confirmar Contraseña"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={loading}
                  required
                  margin="normal"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: "var(--color-accent)" }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          edge="end"
                          disabled={loading}
                        >
                          {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 3 }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={loading}
                  sx={{
                    background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                    color: "var(--color-light)",
                    padding: "12px",
                    fontSize: "1rem",
                    fontWeight: 600,
                    textTransform: "none",
                    borderRadius: "8px",
                    mb: 2,
                    "&:hover": {
                      background: "linear-gradient(135deg, var(--color-secondary) 0%, var(--color-primary) 100%)",
                    },
                    "&:disabled": {
                      background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                      opacity: 0.8,
                    },
                  }}
                >
                  {loading ? (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CircularProgress size={20} sx={{ color: "var(--color-light)" }} />
                      <span style={{ color: "var(--color-light)" }}>Cambiando...</span>
                    </Box>
                  ) : (
                    "Cambiar Contraseña"
                  )}
                </Button>

                <Button
                  fullWidth
                  startIcon={<ArrowBack />}
                  onClick={() => setLocation("/auth")}
                  disabled={loading}
                  sx={{
                    color: "var(--color-accent)",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "rgba(93, 60, 108, 0.08)",
                    },
                  }}
                >
                  Volver al inicio de sesión
                </Button>
              </form>
            </CardContent>
          </Card>

          <AuthLogo isVisible={true} />
        </Box>
      </Fade>
    </Box>
  );
};
