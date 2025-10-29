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
import { useState } from "react";
import { useLocation } from "wouter";

import { AuthLogo } from "@/components/Auth/AuthLogo";
import { passwordsService } from "@/services/PasswordService";
import "@/styles/AuthPage.css";

export function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [, setLocation] = useLocation();

  // Obtener token desde la URL
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      setMessage("Token no encontrado en la URL.");
      setIsSuccess(false);
      return;
    }

    if (!password || !confirm) {
      setMessage("Por favor, completa todos los campos.");
      setIsSuccess(false);
      return;
    }

    if (password !== confirm) {
      setMessage("Las contraseñas no coinciden.");
      setIsSuccess(false);
      return;
    }

    if (password.length < 6) {
      setMessage("La contraseña debe tener al menos 6 caracteres.");
      setIsSuccess(false);
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await passwordsService.resetPassword(token, password);

      if (response.ok) {
        setMessage("Tu contraseña ha sido cambiada exitosamente. Ahora puedes iniciar sesión.");
        setIsSuccess(true);
      } else {
        if (response.status === 400) {
          setMessage("El enlace ha expirado o no es válido. Solicita uno nuevo.");
        } else if (response.status === 502) {
          setMessage("El servidor no está disponible en este momento. Intenta más tarde.");
        } else {
          setMessage("Ocurrió un error al cambiar tu contraseña. Intenta nuevamente.");
        }
        setIsSuccess(false);
      }
    } catch (err) {
      setMessage("Error al conectar con el servidor. Verifica tu conexión a internet.");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    setLocation("/auth");
  };

  return (
    <Box
      className="auth-main forgot-password-page"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--gradient-primary)",
        padding: 2,
      }}
    >
      <Card
        elevation={12}
        sx={{
          width: "100%",
          maxWidth: 450,
          borderRadius: 3,
          background: "var(--color-light)",
          boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.3)",
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              mb: 2,
              textAlign: "center",
              color: "var(--color-primary)",
              fontWeight: 700,
              fontSize: "2rem",
            }}
          >
            Restablecer contraseña
          </Typography>

          <Typography
            variant="body2"
            sx={{
              mb: 3,
              textAlign: "center",
              color: "var(--color-neutral)",
            }}
          >
            Ingresa tu nueva contraseña para completar el restablecimiento
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              label="Nueva contraseña"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              InputProps={{
                startAdornment: <Lock sx={{ mr: 1, color: "var(--color-accent)" }} />,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" disabled={loading}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  "&.Mui-focused fieldset": {
                    borderColor: "var(--color-primary)",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "var(--color-primary)",
                },
              }}
            />

            <TextField
              fullWidth
              type={showConfirmPassword ? "text" : "password"}
              label="Confirmar contraseña"
              variant="outlined"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              disabled={loading}
              InputProps={{
                startAdornment: <Lock sx={{ mr: 1, color: "var(--color-accent)" }} />,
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
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  "&.Mui-focused fieldset": {
                    borderColor: "var(--color-primary)",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "var(--color-primary)",
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} sx={{ color: "var(--color-light)" }} /> : <Lock />}
              sx={{
                mb: 2,
                py: 1.5,
                background: "var(--gradient-primary)",
                color: "var(--color-light)",
                "&:hover": {
                  background: "var(--gradient-accent)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(36, 16, 35, 0.4)",
                },
                "&:disabled": {
                  background: "var(--gradient-primary)",
                  color: "var(--color-light)",
                  opacity: 0.8,
                },
                transition: "all 0.3s ease",
              }}
            >
              {loading ? "Cambiando..." : "Cambiar contraseña"}
            </Button>

            <Button
              fullWidth
              variant="text"
              startIcon={<ArrowBack />}
              onClick={handleBackToLogin}
              sx={{
                color: "var(--color-accent)",
                "&:hover": {
                  color: "var(--color-light)",
                  backgroundColor: "transparent",
                },
              }}
            >
              Volver al inicio de sesión
            </Button>
          </Box>

          {message && (
            <Fade in>
              <Alert severity={isSuccess ? "success" : "error"} sx={{ mt: 2 }}>
                {message}
              </Alert>
            </Fade>
          )}
        </CardContent>
      </Card>
      <Fade in timeout={400}>
        <Box sx={{ mt: 3, textAlign: "center" }}>
          <AuthLogo isVisible={true} />
        </Box>
      </Fade>
    </Box>
  );
}
