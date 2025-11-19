import RefreshIcon from "@mui/icons-material/Refresh";
import { Box, Button, Card, CardContent, Stack, Typography } from "@mui/material";

import { OrderItemsButton } from "@/components/OrderItemsButton";
import { OrdersResponse } from "@/utils/interfaces/services";

interface ReadyOrdersListProps {
  orders: OrdersResponse[];
  loading: boolean;
  onRefresh: () => void;
  getToken: () => Promise<string>;
  handleResponse: (response: Response, parser: (json: any) => any) => Promise<any>;
}

export const ReadyOrdersList = ({ orders, loading, onRefresh, getToken, handleResponse }: ReadyOrdersListProps) => {
  return (
    <Box sx={{ mb: 5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Pedidos listos para retirar
        </Typography>

        <Button variant="contained" startIcon={<RefreshIcon />} onClick={onRefresh} sx={{ borderRadius: "10px" }}>
          Actualizar
        </Button>
      </Stack>

      {!loading && orders.length === 0 && (
        <Typography variant="h6" color="text.secondary" textAlign="center" mt={5} mb={5}>
          No hay pedidos listos actualmente.
        </Typography>
      )}

      <Stack spacing={2}>
        {!loading &&
          orders.map((o) => (
            <Card
              key={o.id}
              sx={{
                borderRadius: "14px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                padding: "0.5rem",
                transition: "transform 0.15s ease",
                "&:hover": { transform: "scale(1.01)" },
              }}
            >
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      Pedido #{o.id}
                    </Typography>

                    <Typography variant="subtitle1" color="text.secondary">
                      {o.name}
                    </Typography>

                    <Typography variant="body1" mt={1}>
                      Importe: <strong>${o.price}</strong>
                    </Typography>
                  </Box>

                  <OrderItemsButton orderId={o.id} getToken={getToken} handleResponse={handleResponse} />
                </Stack>
              </CardContent>
            </Card>
          ))}
      </Stack>
    </Box>
  );
};
