import { ArrowBack, Email } from "@mui/icons-material";
import { Alert, Box, Button, Card, CardContent, CircularProgress, Fade, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useLocation } from "wouter";

import { AuthLogo } from "@/components/Auth/AuthLogo";
import { passwordsService } from "@/services/PasswordService";
import "@/styles/AuthPage.css";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setMessage("Por favor, ingresa tu correo.");
      setIsSuccess(false);
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await passwordsService.forgotPassword(email);

      if (response.ok) {
        // Respuesta exitosa
        setMessage("Se ha enviado un enlace de recuperación a tu correo electrónico.");
        setIsSuccess(true);
      } else {
        // Error del servidor
        if (response.status === 502) {
          setMessage("El servidor no está disponible en este momento. Intenta más tarde.");
        } else if (response.status === 404) {
          setMessage("No se encontró una cuenta con ese correo electrónico.");
        } else {
          setMessage("Ocurrió un error al procesar tu solicitud. Intenta nuevamente.");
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
          maxWidth: 400,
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
            Recuperar contraseña
          </Typography>

          <Typography
            variant="body2"
            sx={{
              mb: 3,
              textAlign: "center",
              color: "var(--color-neutral)",
            }}
          >
            Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              type="email"
              label="Correo electrónico"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              InputProps={{
                startAdornment: <Email sx={{ mr: 1, color: "var(--color-accent)" }} />,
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
              startIcon={loading ? <CircularProgress size={20} sx={{ color: "var(--color-light)" }} /> : <Email />}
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
              {loading ? "Enviando..." : "Enviar enlace"}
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
