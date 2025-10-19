import { Box } from "@mui/material";
import { useEffect, useState } from "react";

const images = [
    "https://images.unsplash.com/photo-1658431618511-adeba775bd66?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1388",
    "https://plus.unsplash.com/premium_photo-1670601440146-3b33dfcd7e17?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=938",
    "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"

];

const AUTO_INTERVAL = 3000; // 3 segundos

const PromoCarousel = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(
            () => setIndex((prev) => (prev + 1) % images.length),
            AUTO_INTERVAL
        );
        return () => clearInterval(interval);
    }, []);

    return (
        <Box
            sx={{
                width: "100%",
                height: "14rem",
                position: "relative",
                overflow: "hidden",
                borderRadius: "1rem",
            }}
        >
            {images.map((img, i) => (
                <Box
                    key={i}
                    component="img"
                    src={img}
                    alt={`promo-${i}`}
                    sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        opacity: index === i ? 1 : 0,
                        transition: "opacity 0.8s ease-in-out",
                    }}
                />
            ))}
        </Box>
    );
};

export default PromoCarousel;