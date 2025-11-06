import { Box, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import { EditOrderModal } from "@/components/OrderModal/EditOrderModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { ordersService } from "@/services/OrderService";
import { useAccessTokenGetter, useHandleResponse, useToken } from "@/services/TokenContext";
import { PAGE_ROLES, USER_ROLES } from "@/utils/constants/UserRoles.ts";
import { ComponentType } from "@/utils/constants/mappings.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { OrdersResponse } from "@/utils/interfaces/services";
import {getOrdersColumns} from "@/utils/columns/ordersGestorColumns.tsx";
import {handleDeleteWithSnackbar} from "@/utils/helpers/handlers.ts";

export const OrdersGestorPage = () => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [data, setData] = useState<OrdersResponse[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any>();
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const [tokenState] = useToken();
  const roleKey = tokenState.state === "LOGGED_IN" ? tokenState.tokens.role : USER_ROLES.NONE.key;
  const fetchOrders = async () =>
    fetchDataWithSnackbar<OrdersResponse>(
      getToken,
      handleResponse,
      (token) => ordersService.getOrders(token),
      setData,
      showSnackbar,
      "No se pudieron obtener los pedidos",
    );

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const body: any = {};

      if (status) body.status = status;
      const token = await getToken();
      const response = await ordersService.editOrder(token, Number(id), body);
      await handleResponse(response, (json) => json);

      setData((prev) => prev.map((item) => (item.id === id ? { ...item, status: status } : item)));
    } catch (err) {
      showSnackbar(
        "No se pudo cambiar el estado del pedido",
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
    }
  };

    const handleDelete = () =>
        handleDeleteWithSnackbar(
            getToken,
            (token, id) => ordersService.deleteOrder(token, String(id)),
            selectedOrder?.id,
            fetchOrders,
            showSnackbar,
            "No se pudo eliminar el pedido"
        );

    const columns = getOrdersColumns(
        handleStatusChange,
        handleDelete,
        setSelectedOrder,
        setOpenModal,
        openModal
    );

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
          <GestorModule data={data} columns={columns} name="pedidos" />
        </Box>
        <EditOrderModal
          id={selectedOrder?.id}
          open={openModal}
          setOpenModal={setOpenModal}
          type={ComponentType.ORDER}
          onSuccess={fetchOrders}
          showSnackbar={showSnackbar}
        />
      </ProtectedRoute>
    </Stack>
  );
};
