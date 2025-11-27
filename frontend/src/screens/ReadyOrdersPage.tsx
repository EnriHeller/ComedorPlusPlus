import { Box, Stack } from "@mui/material";
import { useEffect, useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside";
import LoadingOverlay from "@/components/LoadingSpinner/LoadingOverlay";
import { MyOrdersSection } from "@/components/MyOrdersSection";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack";
import { ReadyOrdersList } from "@/components/ReadyOrdersList";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs";
import { ordersService } from "@/services/OrderService";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext";
import { PAGE_ROLES } from "@/utils/constants/UserRoles";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData";
import { useUserId, useUserRole } from "@/utils/helpers/getRole";
import { useSnackbar } from "@/utils/helpers/snackbarHelper";
import type { OrdersResponse } from "@/utils/interfaces/services/order";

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
    if (!userId) return;
    await fetchDataWithSnackbar(
      getToken,
      handleResponse,
      (token) => ordersService.getMyReadyOrders(token, String(userId)),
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
          <ReadyOrdersList
            orders={readyOrders}
            loading={loading}
            onRefresh={fetchData}
            getToken={getToken}
            handleResponse={handleResponse}
          />

          {/* Sección de Mis Pedidos (no listos) */}
          <MyOrdersSection
            orders={myOrders}
            loading={loading}
            onCancelOrder={handleCancelOrder}
            getToken={getToken}
            handleResponse={handleResponse}
          />
        </Box>
      </ProtectedRoute>
    </Stack>
  );
};
