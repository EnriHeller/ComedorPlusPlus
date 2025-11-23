import { CheckCircle, Error, ArrowBack } from "@mui/icons-material";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Fade,
    Typography,
    useMediaQuery,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

import { AuthLogo } from "@/components/Auth/AuthLogo";
import "@/styles/AuthPage.css";

export const VerifyEmailPage = () => {
    const [, setLocation] = useLocation();
    const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
    const [message, setMessage] = useState("");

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

    // Verificar el email cuando se carga la página
    useEffect(() => {
        const verifyEmail = async () => {
            if (!token) {
                setStatus("error");
                setMessage("Token no encontrado en la URL");
                return;
            }

            try {
                const response = await fetch(`/api/email/verify?token=${token}`, {
                    method: "GET",
                });

                const data = await response.text();

                if (response.ok) {
                    setStatus("success");
                    setMessage(data || "Email verificado correctamente. ¡Ahora podés iniciar sesión!");
                    // Redirigir al login después de 3 segundos
                    setTimeout(() => setLocation("/auth"), 3000);
                } else {
                    setStatus("error");
                    if (response.status === 400) {
                        setMessage("El token es inválido o ha expirado");
                    } else if (response.status === 404) {
                        setMessage("Usuario no encontrado");
                    } else {
                        setMessage(data || "Error al verificar el email");
                    }
                }
            } catch (err) {
                setStatus("error");
                setMessage("Error de conexión. Intenta más tarde.");
            }
        };

        verifyEmail();
    }, [token, setLocation]);

    // Mostrar spinner mientras verifica
    if (status === "loading") {
        return (
            <Box
                className="auth-main verify-email-page"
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
                <Typography
                    sx={{
                        mt: 3,
                        color: "var(--color-light)",
                        fontSize: getFontSize("body"),
                        fontWeight: 500,
                    }}
                >
                    Verificando tu email...
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            className="auth-main verify-email-page"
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
                    {/* Icono */}
                    <Box
                        sx={{
                            mb: getTypographyMarginBottom(true),
                            display: "flex",
                            justifyContent: "center",
                        }}
                    >
                        {status === "success" ? (
                            <CheckCircle
                                sx={{
                                    fontSize: getResponsiveValue({ verySmall: "3rem", small: "3.5rem", default: "4rem" }),
                                    color: "var(--color-success)",
                                }}
                            />
                        ) : (
                            <Error
                                sx={{
                                    fontSize: getResponsiveValue({ verySmall: "3rem", small: "3.5rem", default: "4rem" }),
                                    color: "var(--color-error)",
                                }}
                            />
                        )}
                    </Box>

                    {/* Título */}
                    <Typography
                        variant="h4"
                        component="h1"
                        sx={{
                            mb: getTypographyMarginBottom(),
                            textAlign: "center",
                            color: status === "success" ? "var(--color-success)" : "var(--color-error)",
                            fontWeight: 700,
                            fontSize: getFontSize("title"),
                        }}
                    >
                        {status === "success" ? "¡Email verificado!" : "Verificación fallida"}
                    </Typography>

                    {/* Mensaje */}
                    <Fade in>
                        <Alert
                            severity={status === "success" ? "success" : "error"}
                            sx={{
                                mb: getSpacing("margin"),
                                fontSize: getFontSize("alert"),
                                padding: isVerySmallHeight ? "4px 8px" : isSmallHeight ? "4px 8px" : "14px 18px",
                                maxWidth: isSmallWidth ? "100%" : 400,
                                width: "100%",
                                textAlign: "center",
                            }}
                        >
                            {message}
                        </Alert>
                    </Fade>

                    {/* Botón */}
                    {status === "success" ? (
                        <Typography
                            sx={{
                                textAlign: "center",
                                color: "var(--color-accent)",
                                fontSize: getFontSize("body"),
                                fontStyle: "italic",
                            }}
                        >
                            Redirigiendo al inicio de sesión...
                        </Typography>
                    ) : (
                        <Button
                            fullWidth
                            variant="contained"
                            startIcon={<ArrowBack />}
                            onClick={() => setLocation("/auth")}
                            sx={{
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
                                transition: "all 0.3s ease",
                            }}
                        >
                            Volver al inicio de sesión
                        </Button>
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