import { Box, Stack } from "@mui/material";
import { useEffect, useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { ordersService } from "@/services/OrderService";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext";
import { getOrdersColumns } from "@/utils/columns/ordersGestorColumns.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useUserRole } from "@/utils/helpers/getRole.ts";
import { handleDeleteWithSnackbar } from "@/utils/helpers/handlers.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { OrdersResponse } from "@/utils/interfaces/services";

export const OrdersGestorPage = () => {
  const [data, setData] = useState<OrdersResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const roleKey = useUserRole();
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    await fetchDataWithSnackbar<OrdersResponse>(
      getToken,
      handleResponse,
      (token) => ordersService.getOrders(token),
      setData,
      showSnackbar,
      "No se pudieron obtener los pedidos",
    );
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const token = await getToken();

      let response;
      switch (status) {
        case "PROCESSING":
          response = await ordersService.payOrder(token, id);
          break;
        case "READY":
          response = await ordersService.markReady(token, id);
          break;
        case "COMPLETED":
          response = await ordersService.completeOrder(token, id);
          break;
        case "CANCELED":
          response = await ordersService.cancelOrder(token, id);
          break;
        default:
          showSnackbar("Estado inválido", "error");
          return;
      }

      const updated = await handleResponse(response, (json) => json as OrdersResponse);

      setData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: updated.status } : item)),
      );
    } catch (err) {
      showSnackbar(
        "No se pudo cambiar el estado del pedido",
        "error",
        "Por favor, verifique los datos e intente nuevamente.",
      );
    }
  };


  const handleDelete = (orderId: number) =>
    handleDeleteWithSnackbar(
      getToken,
      (token, id) => ordersService.deleteOrder(token, String(id)),
      orderId,
      fetchOrders,
      showSnackbar,
      "No se pudo eliminar el pedido",
    );

  const columns = getOrdersColumns(handleStatusChange, handleDelete, getToken, handleResponse);

  return (
    <Stack flexDirection={{ xs: "column", sm: "row" }} height="100%" width="100%">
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
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.ORDERS_GESTOR}>
        <Box
          sx={{
            flex: 1,
            width: "100%",
            overflow: "auto",
            minWidth: 0,
          }}
        >
          <GestorModule data={data} columns={columns} name="pedidos" loading={loading} />
        </Box>
      </ProtectedRoute>
    </Stack>
  );
};
