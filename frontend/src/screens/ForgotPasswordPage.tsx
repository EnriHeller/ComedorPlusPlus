import { ArrowBack, Email } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Fade,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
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

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isSmallHeight = useMediaQuery("(max-height: 600px)");
  const isVerySmallHeight = useMediaQuery("(max-height: 500px)");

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
        const serverMessage = await response.text();
        setMessage(serverMessage);
        setIsSuccess(true);
      } else {
        // Error del servidor
        if (response.status === 502) {
          setMessage("El servidor no está disponible en este momento. Intenta más tarde.");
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
        minHeight: isSmallHeight ? "100vh" : "100vh",
        height: isSmallHeight ? "auto" : "auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: isSmallHeight ? "flex-start" : "center",
        background: "var(--gradient-primary)",
        padding: isVerySmallHeight ? 1 : isSmallHeight ? 1.5 : 2,
        paddingTop: isSmallHeight ? (isVerySmallHeight ? 1 : 2) : 2,
        paddingBottom: isSmallHeight ? 2 : 0,
        overflowY: isSmallHeight ? "visible" : "hidden",
      }}
    >
      <Card
        elevation={12}
        sx={{
          width: "100%",
          maxWidth: isMobile ? "100%" : 400,
          borderRadius: 3,
          background: "var(--color-light)",
          boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.3)",
          marginBottom: isSmallHeight ? 2 : 3,
        }}
      >
        <CardContent
          sx={{
            p: isVerySmallHeight ? 2 : isSmallHeight ? 2.5 : 4,
            pb: isVerySmallHeight ? 5 : isSmallHeight ? 6 : 4,
            display: isSmallHeight ? "flex" : "block",
            flexDirection: isSmallHeight ? "column" : "unset",
            justifyContent: isSmallHeight ? "center" : "unset",
            minHeight: isSmallHeight ? (isVerySmallHeight ? "25vh" : "30vh") : "auto",
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            sx={{
              mb: isVerySmallHeight ? 1 : isSmallHeight ? 1.5 : 2,
              textAlign: "center",
              color: "var(--color-primary)",
              fontWeight: 700,
              fontSize: isVerySmallHeight ? "1.5rem" : isSmallHeight ? "1.75rem" : "2rem",
            }}
          >
            Recuperar contraseña
          </Typography>

          <Typography
            variant="body2"
            sx={{
              mb: isVerySmallHeight ? 1.5 : isSmallHeight ? 2 : 3,
              textAlign: "center",
              color: "var(--color-neutral)",
              fontSize: isVerySmallHeight ? "0.75rem" : isSmallHeight ? "0.8rem" : "0.875rem",
              lineHeight: 1.4,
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
                mb: isVerySmallHeight ? 1.5 : isSmallHeight ? 2 : 3,
                "& .MuiOutlinedInput-root": {
                  "&.Mui-focused fieldset": {
                    borderColor: "var(--color-primary)",
                  },
                  fontSize: isVerySmallHeight ? "0.9rem" : isSmallHeight ? "0.95rem" : "1rem",
                },
                "& .MuiInputLabel-root": {
                  fontSize: isVerySmallHeight ? "0.9rem" : isSmallHeight ? "0.95rem" : "1rem",
                  "&.Mui-focused": {
                    color: "var(--color-primary)",
                  },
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
                mb: isVerySmallHeight ? 1.5 : isSmallHeight ? 2 : 2,
                py: isVerySmallHeight ? 1 : isSmallHeight ? 1.25 : 1.5,
                background: "var(--gradient-primary)",
                color: "var(--color-light)",
                fontSize: isVerySmallHeight ? "0.85rem" : isSmallHeight ? "0.9rem" : "0.95rem",
                minHeight: isVerySmallHeight ? 40 : isSmallHeight ? 44 : 48,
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
                fontSize: isVerySmallHeight ? "0.8rem" : isSmallHeight ? "0.85rem" : "0.9rem",
                minHeight: isVerySmallHeight ? 36 : isSmallHeight ? 40 : 44,
                mb: isVerySmallHeight ? 2 : isSmallHeight ? 2 : 2,
                "&:hover": {
                  color: "var(--color-light)",
                  backgroundColor: "transparent",
                },
              }}
            >
              Volver al inicio de sesión
            </Button>
          </Box>

        </CardContent>
      </Card>

      {message && (
        <Fade in>
          <Alert
            severity={isSuccess ? "success" : "error"}
            sx={{
              mt: isVerySmallHeight ? 0 : isSmallHeight ? 0 : 1,
              mb: isVerySmallHeight ? 0 : isSmallHeight ? 0 : 0.5,
              fontSize: isVerySmallHeight ? "0.8rem" : isSmallHeight ? "0.85rem" : "0.9rem",
              padding: isVerySmallHeight ? "4px 8px" : isSmallHeight ? "4px 8px" : "14px 18px",
              maxWidth: isMobile ? "100%" : 400,
              width: isSmallHeight ? "auto" : "100%",
              textAlign: "center",
            }}
          >
            {message}
          </Alert>
        </Fade>
      )}

      <Fade in timeout={400}>
        <Box
          sx={{
            mt: isVerySmallHeight ? 0 : isSmallHeight ? 0 : 0.5,
            textAlign: "center",
            display: isVerySmallHeight ? "none" : "block",
            transform: "scale(0.7)",
          }}
        >
          <AuthLogo isVisible={true} />
        </Box>
      </Fade>
    </Box>
  );
}
