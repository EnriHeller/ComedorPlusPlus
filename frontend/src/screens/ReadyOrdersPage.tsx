import RefreshIcon from "@mui/icons-material/Refresh";
import { Box, Button, Card, CardContent, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside";
import LoadingOverlay from "@/components/LoadingSpinner/LoadingOverlay";
import { MyOrdersList } from "@/components/MyOrdersList";
import { OrderItemsButton } from "@/components/OrderItemsButton";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs";
import { ordersService } from "@/services/OrderService";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext";
import { PAGE_ROLES } from "@/utils/constants/UserRoles";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData";
import { useUserId, useUserRole } from "@/utils/helpers/getRole";
import { useSnackbar } from "@/utils/helpers/snackbarHelper";
import { OrdersResponse } from "@/utils/interfaces/services";

export const ReadyOrdersPage = () => {
  const [readyOrders, setReadyOrders] = useState<OrdersResponse[]>([]);
  const [myOrders, setMyOrders] = useState<OrdersResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const roleKey = useUserRole();
  const userId = useUserId();

  const fetchReadyOrders = async () => {
    await fetchDataWithSnackbar(
      getToken,
      handleResponse,
      (token) => ordersService.getReadyOrders(token),
      setReadyOrders,
      showSnackbar,
      "No se pudieron obtener los pedidos listos.",
    );
  };

  const fetchMyOrders = async () => {
    if (!userId) return;
    try {
      const token = await getToken();
      const res = await ordersService.getMyOrders(token, String(userId));
      const data = await handleResponse(res, (json) => json as OrdersResponse[]);
      setMyOrders(data);
    } catch (error) {
      showSnackbar("No se pudieron cargar tus pedidos", "error", "Por favor, intente nuevamente más tarde.");
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    try {
      const token = await getToken();
      const res = await ordersService.cancelOrder(token, orderId);
      await handleResponse(res, (json) => json);
      showSnackbar("Pedido cancelado correctamente", "success");
      await fetchMyOrders(); // Actualizar la lista
    } catch (error) {
      showSnackbar("No se pudo cancelar el pedido", "error", "Por favor, intente nuevamente más tarde.");
    }
  };

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([fetchReadyOrders(), fetchMyOrders()]);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Stack flexDirection={{ xs: "column", sm: "row" }} height="100%" width="100%">
      <LoadingOverlay open={loading} message="Cargando pedidos..." />

      <CustomSnackbar
        description={snackBarProps.description}
        horizontal="center"
        message={snackBarProps.message}
        open={snackBarProps.open}
        type={snackBarProps.type}
        vertical="top"
        onClose={closeSnackbar}
      />

      <ResponsiveAside />

      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.ROOT}>
        <Box sx={{ flex: 1, width: "100%", padding: "2rem", overflow: "auto" }}>
          {/* Sección de Pedidos Listos */}
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h4" fontWeight="bold">
              Pedidos listos para retirar
            </Typography>

            <Button variant="contained" startIcon={<RefreshIcon />} onClick={fetchData} sx={{ borderRadius: "10px" }}>
              Actualizar
            </Button>
          </Stack>

          {!loading && readyOrders.length === 0 && (
            <Typography variant="h6" color="text.secondary" textAlign="center" mt={5} mb={5}>
              No hay pedidos listos actualmente.
            </Typography>
          )}

          <Stack spacing={2} mb={5}>
            {!loading &&
              readyOrders.map((o) => (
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

          {/* Sección de Mis Pedidos (no listos) */}
          {!loading && (
            <MyOrdersList
              orders={myOrders}
              onCancelOrder={handleCancelOrder}
              getToken={getToken}
              handleResponse={handleResponse}
            />
          )}
        </Box>
      </ProtectedRoute>
    </Stack>
  );
};
