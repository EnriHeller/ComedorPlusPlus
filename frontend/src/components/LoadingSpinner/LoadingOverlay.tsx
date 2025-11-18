import { Backdrop, CircularProgress, Typography, Stack } from "@mui/material";
import { FC } from "react";

interface LoadingOverlayProps {
  open: boolean;
  message?: string;
}

const LoadingOverlay: FC<LoadingOverlayProps> = ({ open, message = "Procesando pago..." }) => {
  return (
    <Backdrop
      sx={{
        color: "#fff",
        zIndex: 9999,
        backdropFilter: "blur(4px)",
        backgroundColor: "rgba(0,0,0,0.45)",
        transition: "all 0.3s ease",
      }}
      open={open}
    >
      <Stack alignItems="center" spacing={3}>
        <CircularProgress
          size={70}
          thickness={4}
          sx={{
            color: "var(--color-primary)",
            animationDuration: "800ms",
          }}
        />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            letterSpacing: "0.5px",
            textShadow: "0 2px 8px rgba(0,0,0,0.6)",
            fontFamily: "var(--font-family)",
            color: "#fff",
            textAlign: "center",
          }}
        >
          {message}
        </Typography>
      </Stack>
    </Backdrop>
  );
};

export default LoadingOverlay;
