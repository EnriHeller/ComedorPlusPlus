import { Email, ArrowBack } from "@mui/icons-material";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Fade,
    Typography,
    useMediaQuery,
} from "@mui/material";
import { useLocation } from "wouter";

import { AuthLogo } from "@/components/Auth/AuthLogo";
import "@/styles/AuthPage.css";

export const RegistrationSuccessPage = () => {
    const [, setLocation] = useLocation();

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

    return (
        <Box
            className="auth-main registration-success-page"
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
                    maxWidth: 450,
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
                    {/* Icono de Email */}
                    <Box
                        sx={{
                            mb: getTypographyMarginBottom(true),
                            display: "flex",
                            justifyContent: "center",
                        }}
                    >
                        <Email
                            sx={{
                                fontSize: getResponsiveValue({ verySmall: "3.5rem", small: "4rem", default: "5rem" }),
                                color: "var(--color-primary)",
                            }}
                        />
                    </Box>

                    {/* Título */}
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
                        ¡Gracias por registrarte en Comedor++!
                    </Typography>

                    {/* Mensaje principal */}
                    <Fade in timeout={300}>
                        <Alert
                            severity="info"
                            icon={false}
                            sx={{
                                mb: getSpacing("margin"),
                                fontSize: getFontSize("alert"),
                                padding: isVerySmallHeight ? "8px 12px" : isSmallHeight ? "10px 14px" : "16px 20px",
                                maxWidth: isSmallWidth ? "100%" : 450,
                                width: "100%",
                                textAlign: "center",
                                backgroundColor: "rgba(36, 16, 35, 0.05)",
                                border: "1px solid var(--color-primary)",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: getFontSize("body"),
                                    color: "var(--color-dark)",
                                    mb: 1,
                                }}
                            >
                                <strong>Revisá tu casilla de correo</strong> para confirmar tu cuenta.
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: getFontSize("body"),
                                    color: "var(--color-dark)",
                                }}
                            >
                                Te enviamos un email con un enlace de verificación que expira en <strong>24 horas</strong>.
                            </Typography>
                        </Alert>
                    </Fade>

                    {/* Información adicional */}
                    <Typography
                        sx={{
                            mb: getSpacing("margin"),
                            textAlign: "center",
                            color: "var(--color-accent)",
                            fontSize: getFontSize("body"),
                            fontStyle: "italic",
                        }}
                    >
                        No podrás iniciar sesión hasta que verifiques tu email.
                    </Typography>

                    {/* Botón para volver */}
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
