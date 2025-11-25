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
  useMediaQuery,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

import { AuthLogo } from "@/components/Auth/AuthLogo";
import "@/styles/AuthPage.css";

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

  const isSmallWidth = useMediaQuery("(max-width: 550px)");
  const isSmallHeight = useMediaQuery("(max-height: 600px)");
  const isVerySmallHeight = useMediaQuery("(max-height: 500px)");
  const isLargeWidth = useMediaQuery("(min-width: 950px)");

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
    return getResponsiveValue({ verySmall: 5, small: 4, default: 4 });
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

  // Mostrar spinner mientras valida el token
  if (validatingToken || !tokenValid) {
    return (
      <Box
        className="auth-main reset-password-page"
        sx={{
          minHeight: "100vh",
          height: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--gradient-primary)",
          padding: 2,
          overflowY: "visible",
        }}
      >
        <CircularProgress sx={{ color: "var(--color-light)" }} size={60} />
      </Box>
    );
  }

  return (
    <Box
      className="auth-main reset-password-page"
      sx={{
        minHeight: "100vh",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-evenly",
        background: "var(--gradient-primary)",
        padding: getPadding(),
        paddingTop: getPaddingTop(),
        paddingBottom: getPaddingBottom(),
        overflowY: "visible",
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
          marginBottom: getResponsiveValue({ verySmall: 1, small: 2, default: 4 }),
        }}
      >
        <CardContent
          sx={{
            p: getCardContentPadding(),
            pb: getCardContentPaddingBottom(),
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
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
            Restablecer contraseña
          </Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              label="Nueva contraseña"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              disabled={loading}
              InputProps={{
                startAdornment: <Lock sx={{ mr: 1, color: "var(--color-accent)" }} />,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" disabled={loading}>
                      {showPassword ? (
                        <VisibilityOff sx={{ color: "white" }} />
                      ) : (
                        <Visibility sx={{ color: "white" }} />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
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

            <TextField
              fullWidth
              type={showConfirmPassword ? "text" : "password"}
              label="Confirmar contraseña"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
                      {showConfirmPassword ? (
                        <VisibilityOff sx={{ color: "white" }} />
                      ) : (
                        <Visibility sx={{ color: "white" }} />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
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
              startIcon={loading ? <CircularProgress size={20} sx={{ color: "var(--color-light)" }} /> : <Lock />}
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
              {loading ? "Cambiando..." : "Cambiar contraseña"}
            </Button>

            <Button
              fullWidth
              variant="text"
              startIcon={<ArrowBack />}
              onClick={() => setLocation("/auth")}
              disabled={loading}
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

          {(message || error) && (
            <Fade in>
              <Alert
                severity={message ? "success" : "error"}
                sx={{
                  mt: getResponsiveValue({ verySmall: 1, small: 1, default: 2 }),
                  fontSize: getFontSize("alert"),
                  padding: isVerySmallHeight ? "4px 8px" : isSmallHeight ? "4px 8px" : "14px 18px",
                  maxWidth: isSmallWidth ? "100%" : 400,
                  width: "100%",
                  textAlign: "center",
                  alignSelf: "center",
                }}
              >
                {message || error}
              </Alert>
            </Fade>
          )}
        </CardContent>
      </Card>

      <Fade in timeout={400}>
        <Box
          sx={{
            mt: 0,
            textAlign: "center",
            display: isVerySmallHeight ? "none" : "block",
            transform: isLargeWidth ? "scale(1)" : "scale(0.7)",
          }}
        >
          <AuthLogo isVisible={true} />
        </Box>
      </Fade>
    </Box>
  );
};
