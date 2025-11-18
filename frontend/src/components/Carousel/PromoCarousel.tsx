import { Box, Typography } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import {PromotionRes} from "@/utils/interfaces/services.ts";
import defaultImage from '@/media/pictures/carrousel/defaultOffer.jpg';

interface CarrouselType {
    imageUrl: string,
    title: string,
    description: string,
}

interface PromoCarouselProps {
    promos: PromotionRes[];
}

const AUTO_INTERVAL = 4000;

const PromoCarousel = ( {promos} :PromoCarouselProps) => {
  const [_index, setIndex] = useState(0);
  const filtered: CarrouselType[] = promos.map((promo) => ({
            imageUrl: promo.photo,
            title: promo.name,
            description: promo.description,
        }))
        .slice(0, 5);


  const slides = useMemo(() => filtered, [filtered]);

  useEffect(() => {
    if (slides?.length === 0 || !slides) return;
    const interval = setInterval(() => setIndex((prev) => (prev + 1) % slides?.length), AUTO_INTERVAL);
    return () => clearInterval(interval);
  }, [slides?.length]);

  if (slides?.length === 0) return (<></>);

  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: "16rem", sm: "18rem", md: "20rem", lg: "22rem" },
        position: "relative",
        overflow: "hidden",
        borderRadius: { xs: "0.75rem", md: "1rem" },
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      }}
    >
      {slides?.map((slide, i) => (
        <Box
          key={i}
          sx={{
            width: "100%",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: { xs: "flex-start", md: "space-between" },
            paddingLeft: { xs: "0rem", md: "2rem" },
            paddingRight: { xs: "1rem" },
            paddingTop: { xs: "1rem", sm: "1rem", md: "0rem" },
            borderRadius: { xs: "0.75rem", md: "1rem" },
            background: "var(--color-cream)",
            opacity: i === _index ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
          }}
        >
          <Box
            sx={{
              flex: { xs: "0 0 auto", md: 1 },
              width: { xs: "100%", md: "auto" },
              mb: { xs: 2, md: 0 },
              pr: { md: 2 },
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: { xs: 0.5, sm: 1 },
                fontSize: { xs: "1.25rem", sm: "1.75rem", md: "2rem" },
                paddingLeft: { xs: "1rem", sm: "0rem" },
              }}
            >
              {slide.title}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                maxWidth: { xs: "100%", md: "90%" },
                opacity: 0.9,
                fontSize: { xs: "0.875rem", sm: "1rem" },
                paddingLeft: { xs: "1rem", sm: "0rem" },
              }}
            >
              {slide.description}
            </Typography>
          </Box>

            <Box
              component="img"
              src={slide.imageUrl || defaultImage}
              alt={slide.title}
              sx={{
                maxHeight: { xs: "50%", md: "100%" },
                maxWidth: { xs: "100%", md: "100%" },
                objectFit: "contain",
                borderRadius: "0.5rem",
                alignSelf: "center",
                justifyContent: "center",
              }}
            />

        </Box>
      ))}
    </Box>
  );
};

export default PromoCarousel;