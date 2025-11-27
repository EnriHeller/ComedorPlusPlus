import CancelIcon from "@mui/icons-material/Cancel";
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { useState } from "react";

import { CancelOrderModal } from "@/components/MyOrdersList/CancelOrderModal";
import { OrderItemsButton } from "@/components/OrderItemsButton";
import { getStatusStyles } from "@/styles/styles";
import { ORDER_STATUS } from "@/utils/constants/mappings";
import type { OrdersResponse } from "@/utils/interfaces/services/order";

interface MyOrdersListProps {
  orders: OrdersResponse[];
  onCancelOrder: (orderId: string) => Promise<void>;
  getToken: () => Promise<string>;
  handleResponse: (response: Response, parser: (json: any) => any) => Promise<any>;
}

export const MyOrdersList = ({ orders, onCancelOrder, getToken, handleResponse }: MyOrdersListProps) => {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [openCancelModal, setOpenCancelModal] = useState(false);

  const handleCancelClick = (orderId: string) => {
    setSelectedOrderId(orderId);
    setOpenCancelModal(true);
  };

  const handleConfirmCancel = async () => {
    if (selectedOrderId) {
      await onCancelOrder(selectedOrderId);
      setOpenCancelModal(false);
      setSelectedOrderId(null);
    }
  };

  const getStatusLabel = (statusKey: string) => {
    return Object.values(ORDER_STATUS).find((s) => s.key === statusKey)?.label ?? statusKey;
  };

  // Filtro pedidos que no estén en estado READY
  const filteredOrders = orders.filter((order) => order.status !== "READY");

  // Invierto el orden para que el último pedido aparezca primero
  const reversedOrders = [...filteredOrders].reverse();

  if (filteredOrders.length === 0) {
    return null;
  }

  return (
    <>
      <Box sx={{ width: "100%", mb: 4 }}>
        <Typography variant="h5" fontWeight={600} mb={2}>
          Mis Pedidos
        </Typography>

        <Stack spacing={2}>
          {reversedOrders.map((order) => {
            const statusStyles = getStatusStyles(order.status);

            return (
              <Card
                key={order.id}
                sx={{
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                }}
              >
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box flex={1}>
                      <Typography variant="subtitle1" fontWeight={600}>
                        Pedido #{order.id}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" mt={0.5}>
                        Importe: ${order.price}
                      </Typography>
                    </Box>

                    <Stack direction="row" spacing={2} alignItems="center">
                      <Chip
                        label={getStatusLabel(order.status)}
                        sx={{
                          backgroundColor: statusStyles.bg,
                          color: statusStyles.border,
                          fontWeight: 600,
                          fontSize: "0.875rem",
                          border: `1px solid ${statusStyles.border}`,
                        }}
                      />

                      <OrderItemsButton orderId={order.id} getToken={getToken} handleResponse={handleResponse} />

                      {order.status === "PENDING" && (
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          startIcon={<CancelIcon />}
                          onClick={() => handleCancelClick(order.id)}
                          sx={{
                            borderRadius: "8px",
                            textTransform: "none",
                            fontWeight: 600,
                          }}
                        >
                          Cancelar
                        </Button>
                      )}
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>

      <CancelOrderModal
        open={openCancelModal}
        onClose={() => setOpenCancelModal(false)}
        onConfirm={handleConfirmCancel}
      />
    </>
  );
};
