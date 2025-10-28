import { Box, Typography } from "@mui/material";
import { useEffect, useState, useMemo } from "react";

const AUTO_INTERVAL = 4000;

interface PromotionsData {
    imageUrl: string;
    description: string;
    title: string;
}

interface PromoCarouselProps {
    promotions: PromotionsData[];
}

const PromoCarousel: React.FC<PromoCarouselProps> = ({ promotions }) => {
    const [_index, setIndex] = useState(0);

    const slides = useMemo(() => {
        // mock
        const fallback = [
            {
                imageUrl: "https://picsum.photos/seed/promo1/1200/500",
                title: "2x1 en hamburguesas 🍔",
                description: "Solo por tiempo limitado. Pedí dos, pagá una.",
            },
            {
                imageUrl: "https://picsum.photos/seed/promo2/1200/500",
                title: "Descuento del 20% 🌟",
                description: "En todos los combos familiares este fin de semana.",
            },
            {
                imageUrl: "https://picsum.photos/seed/promo3/1200/500",
                title: "Nuevo menú vegano 🌱",
                description: "Probá nuestras opciones saludables y deliciosas.",
            },
        ];
        return promotions.length > 0 ? promotions : fallback;
    }, [promotions]);

    useEffect(() => {
        if (slides.length === 0) return;
        const interval = setInterval(
            () => setIndex((prev) => (prev + 1) % slides.length),
            AUTO_INTERVAL
        );
        return () => clearInterval(interval);
    }, [slides.length]);

    if (slides.length === 0) return null;

    return (
        <Box
            sx={{
                width: "100%",
                height: { xs: "10rem", sm: "14rem", md: "16rem", lg: "18rem" },
                position: "relative",
                overflow: "hidden",
                borderRadius: "1rem",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
        >
            {slides.map((slide, i) => (
                <Box
                    key={i}
                    sx={{
                        width: "100%",
                        height: "100%",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingLeft: { xs: "1rem", sm: "2rem" },
                        borderRadius: "1rem",
                        background: "var(--color-cream)",
                        opacity: i === _index ? 1 : 0,
                        transition: "opacity 0.8s ease-in-out",
                    }}
                >
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                            {slide.title}
                        </Typography>
                        <Typography variant="body1" sx={{ maxWidth: "80%", opacity: 0.9 }}>
                            {slide.description}
                        </Typography>
                    </Box>

                    {/* Imagen */}
                    {slide.imageUrl && (
                        <Box
                            component="img"
                            src={slide.imageUrl}
                            alt={slide.title}
                            sx={{
                                maxHeight: "100%",
                                objectFit: "contain",
                                borderRadius: "0.5rem",
                                alignSelf: "center",
                            }}
                        />
                    )}
                </Box>
            ))}
        </Box>
    );
};

export default PromoCarousel;
