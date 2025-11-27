import { Alert, Button, Divider, Paper, Stack, Typography } from "@mui/material";

import type { CartRes } from "@/utils/interfaces/services/cart";

interface OrderSummaryProps {
  cart: CartRes | undefined;
  loading: boolean;
  onSubmit: () => void;
}

export const OrderSummary = ({ cart, loading, onSubmit }: OrderSummaryProps) => {
  const items = cart?.products.concat(cart?.combos) || [];

  return (
    <Stack
      sx={{
        width: { xs: "100%", md: "400px" },
        position: { xs: "relative", md: "sticky" },
        top: { md: 20 },
        height: "fit-content",
      }}
    >
      <Paper elevation={0} sx={{ padding: { xs: 2, sm: 3 }, borderRadius: "16px", border: "1px solid #e5e7eb" }}>
        <Typography variant="h6" fontWeight={600} mb={2}>
          Resumen del Pedido
        </Typography>

        <Stack spacing={2} mb={2}>
          {items?.map((item) => (
            <Stack
              key={item.id}
              direction="row"
              justifyContent="space-between"
              sx={{
                padding: "12px",
                borderRadius: "12px",
                background: "#f9fafb",
              }}
            >
              <Stack>
                <Typography fontWeight={500} fontSize="0.95rem">
                  {item.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.quantity} x ${item.price.toFixed(2)}
                </Typography>
              </Stack>
              <Typography fontWeight={600}>${(item.price * item.quantity).toFixed(2)}</Typography>
            </Stack>
          ))}
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography color="text.secondary">Subtotal</Typography>
            <Typography fontWeight={500}>${cart?.totalPrice?.toFixed(2)}</Typography>
          </Stack>

          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="h6" fontWeight={700}>
              Total
            </Typography>
            <Typography variant="h6" fontWeight={700} color="var(--color-primary)">
              ${cart?.totalPrice?.toFixed(2)}
            </Typography>
          </Stack>
        </Stack>

        <Button
          variant="contained"
          fullWidth
          onClick={onSubmit}
          disabled={loading}
          sx={{
            mt: 3,
            background: "var(--gradient-primary)",
            py: 1.5,
            borderRadius: "25px",
            fontFamily: "var(--font-family)",
            fontSize: "1rem",
            fontWeight: 600,
            boxShadow: "0 1px 15px rgba(36, 16, 35, 0.3)",
            ":hover": {
              transform: "translateY(-2px)",
            },
            transition: "all 0.3s ease",
          }}
        >
          {loading ? "Procesando..." : "Confirmar Pedido"}
        </Button>

        <Alert severity="info" sx={{ mt: 2, borderRadius: "12px" }}>
          <Typography variant="body2">Tiempo estimado de entrega: 10-15 minutos</Typography>
        </Alert>
      </Paper>
    </Stack>
  );
};
