import { Box, Button, Stack, Typography } from "@mui/material";
import { useLocation } from "wouter";

import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { SnackbarShortProps } from "@/utils/interfaces/components/components";

interface EmptyCartProps {
  snackBarProps: SnackbarShortProps;
  closeSnackbar: () => void;
}

export const EmptyCart = ({ snackBarProps, closeSnackbar }: EmptyCartProps) => {
  const [, setPath] = useLocation();

  return (
    <Stack
      sx={{
        width: "100%",
        height: "100%",
        overflowY: "auto",
        padding: { xs: 2, sm: 3 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CustomSnackbar
        description={snackBarProps.description}
        horizontal="center"
        message={snackBarProps.message}
        open={snackBarProps.open}
        type={snackBarProps.type}
        vertical="top"
        onClose={closeSnackbar}
      />

      <Box sx={{ maxWidth: "600px", width: "100%" }}>
        <Box
          sx={{
            textAlign: "center",
            padding: { xs: 3, sm: 4 },
            backgroundColor: "#f9fafb",
            borderRadius: "16px",
            border: "1px solid #e5e7eb",
          }}
        >
          <Typography variant="h5" fontWeight={600} mb={2}>
            Tu carrito está vacío
          </Typography>
          <Typography color="text.secondary" mb={3}>
            Agrega productos para realizar un pedido
          </Typography>
          <Button
            variant="contained"
            onClick={() => setPath("/menu")}
            sx={{
              background: "var(--gradient-primary)",
              borderRadius: "25px",
              padding: "12px 32px",
              fontFamily: "var(--font-family)",
            }}
          >
            Ver Menú
          </Button>
        </Box>
      </Box>
    </Stack>
  );
};
