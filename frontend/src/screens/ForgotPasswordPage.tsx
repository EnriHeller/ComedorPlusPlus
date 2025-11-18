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

  const isSmallWidth = useMediaQuery("(max-width: 550px)");
  const isSmallHeight = useMediaQuery("(max-height: 600px)");
  const isVerySmallHeight = useMediaQuery("(max-height: 500px)");
  const isMediumHeight = useMediaQuery("(max-height: 750px)");

  // Responsive style helpers
  const getResponsiveValue = (values: { [key: string]: any }) => {
    if (isVerySmallHeight) return values.verySmall;
    if (isSmallHeight) return values.small;
    return values.default;
  };

  const getPadding = () => {
    if (isSmallWidth) return 0.5;
    return getResponsiveValue({ verySmall: 1, small: 1.5, default: 2 });
  };

  const getPaddingTop = () => {
    if (isSmallWidth) return 1;
    return getResponsiveValue({ verySmall: 1, small: 2, default: 2 });
  };

  const getPaddingBottom = () => {
    if (isSmallWidth) return 1;
    return getResponsiveValue({ verySmall: 0, small: 2, default: 0 });
  };

  const getCardContentPadding = () => {
    if (isSmallWidth) return 1.5;
    return getResponsiveValue({ verySmall: 2, small: 2, default: 4 });
  };

  const getCardContentPaddingBottom = () => {
    if (isSmallWidth) return 4;
    return getResponsiveValue({ verySmall: 5, small: 6, default: 4 });
  };

  const getTypographyMarginBottom = (isTitle = false) => {
    if (isTitle) {
      return getResponsiveValue({ verySmall: 1, small: 1.5, default: 2 });
    }
    return getResponsiveValue({ verySmall: 1.5, small: 2, default: 3 });
  };

  const getFontSize = (type: "title" | "body" | "button" | "alert") => {
    const sizes = {
      title: { verySmall: "1.5rem", small: "1.75rem", default: "2rem" },
      body: { verySmall: "0.75rem", small: "0.8rem", default: "0.875rem" },
      button: { verySmall: "0.85rem", small: "0.9rem", default: "0.95rem" },
      alert: { verySmall: "0.8rem", small: "0.85rem", default: "0.9rem" },
    };
    return getResponsiveValue(sizes[type]);
  };

  const getSpacing = (type: "margin" | "padding") => {
    const spacings = {
      margin: { verySmall: 1.5, small: 2, default: 3 },
      padding: { verySmall: 1, small: 1.25, default: 1.5 },
    };
    return getResponsiveValue(spacings[type]);
  };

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
        const serverMessage = await response.text();
        setMessage(serverMessage);
        setIsSuccess(true);
      } else {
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
        minHeight: "100vh",
        height: isSmallHeight ? "auto" : "auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: isMediumHeight ? "space-evenly" : "center",
        background: "var(--gradient-primary)",
        padding: getPadding(),
        paddingTop: getPaddingTop(),
        paddingBottom: getPaddingBottom(),
        position: "relative",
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
          marginBottom: 0,
        }}
      >
        <CardContent
          sx={{
            p: getCardContentPadding(),
            pb: getCardContentPaddingBottom(),
            display: isSmallHeight ? "flex" : "block",
            flexDirection: isSmallHeight ? "column" : "unset",
            justifyContent: isSmallHeight ? "flex-start" : "unset",
            alignItems: isSmallHeight ? "center" : "unset",
            minHeight: isSmallHeight ? (isVerySmallHeight ? "20vh" : "25vh") : "auto",
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            sx={{
              mb: getTypographyMarginBottom(true),
              textAlign: "center",
              color: "var(--color-primary)",
              fontWeight: 700,
              fontSize: getFontSize("title"),
            }}
          >
            Recuperar contraseña
          </Typography>

          <Typography
            variant="body2"
            sx={{
              mb: getTypographyMarginBottom(),
              textAlign: "center",
              color: "var(--color-neutral)",
              fontSize: getFontSize("body"),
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
                mb: getSpacing("margin"),
                "& .MuiOutlinedInput-root": {
                  "&.Mui-focused fieldset": {
                    borderColor: "var(--color-primary)",
                  },
                  fontSize: getFontSize("body"),
                },
                "& .MuiInputLabel-root": {
                  fontSize: getFontSize("body"),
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
                mb: getSpacing("margin"),
                py: getSpacing("padding"),
                background: "var(--gradient-primary)",
                color: "var(--color-light)",
                fontSize: getFontSize("button"),
                minHeight: getResponsiveValue({ verySmall: 40, small: 44, default: 48 }),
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
                fontSize: getFontSize("body"),
                minHeight: getResponsiveValue({ verySmall: 36, small: 40, default: 44 }),
                mb: getSpacing("margin"),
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
          <Box
            sx={{
              position: "absolute",
              top: "60%",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 20,
              width: "auto",
              maxWidth: 400,
            }}
          >
            <Alert
              severity={isSuccess ? "success" : "error"}
              sx={{
                fontSize: getFontSize("alert"),
                padding: isVerySmallHeight ? "4px 8px" : isSmallHeight ? "4px 8px" : "14px 18px",
                width: "auto",
                textAlign: "center",
              }}
            >
              {message}
            </Alert>
          </Box>
        </Fade>
      )}

      <Fade in timeout={400}>
        <Box
          sx={{
            mt: getResponsiveValue({ verySmall: 0, small: 0, default: 0.5 }),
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
