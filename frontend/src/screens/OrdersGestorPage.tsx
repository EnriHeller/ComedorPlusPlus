import { ColumnDef } from "@tanstack/react-table";
import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { useEffect, useState } from "react";
import { ordersService } from "@/services/OrderService";
import { OrdersResponse } from "@/utils/interfaces/services";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext";
import { OptionsCell } from "@/components/OptionsCell/OptionsCell";
import { CreateOrderModal } from "@/components/OrderModal/CreateOrderModal";
import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import {EditOrderModal} from "@/components/OrderModal/EditOrderModal.tsx";
import {shortName} from "@/utils/helpers/shortName.ts";
import {useSnackbar} from "@/utils/helpers/snackbarHelper.ts";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";

export const OrdersGestorPage = () => {
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [data, setData] = useState<OrdersResponse[]>([]);
    const [selectedOrder, setSelectedOrder] = useState<any>();
    const [openCModal, setOpenCModal] = useState<boolean>(false);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();
    const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();

    const fetchOrders = async () => {
        try {
            const token = await getToken();
            const response = await ordersService.getOrders(token);
            const orders = await handleResponse(response, (json) => json as OrdersResponse[]);
            setData(orders);
        } catch (err: any) {
            showSnackbar(
                "No se pudieron obtener los pedidos",
                "error",
                "Por favor, verifique los datos e intente nuevamente más tarde."
            );
        }
    };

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

            setData((prev) =>
                prev.map((item) => (item.id === id ? { ...item, status: status } : item))
            );
        } catch (err) {
            showSnackbar(
                "No se pudo cambiar el estado del pedido",
                "error",
                "Por favor, verifique los datos e intente nuevamente más tarde."
            );
        }
    };

    const handleDelete = async () => {
        if (!selectedOrder?.id) return;


        try {
            const token = await getToken();
            await ordersService.deleteOrder(token, selectedOrder.id);
            await fetchOrders();
        } catch (_e) {
            showSnackbar(
                "No se pudo eliminar el pedido",
                "error",
                "Por favor, verifique los datos e intente nuevamente más tarde."
            );
        }
    };

    const columns: ColumnDef<OrdersResponse>[] = [
        {   accessorKey: "name",
            header: "Nombre",
            cell: ({ row }) => (
                <>{shortName(row.original.name, 11)}</>
            ),
        },
        { accessorKey: "price", header: "Precio" },
        {   
            accessorKey: "status",
            header: "Estado",
            cell: ({ row }) => (
            <OptionsCell
                row={row}
                onChangeStatus={handleStatusChange}
            />
            ),
        },
        {
          accessorKey: "actions",
          header: "Acciones",
          cell: ({ row }) => (
            <ActionsCell
              row={row}
              handleDelete={handleDelete}
              setSelectedProduct={setSelectedOrder}
              setOpenEModal={setOpenModal}
              openEModal={openModal}
            />
          ),
        },
    ];

    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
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
            <AsideBar />
            <GestorModule data={data} columns={columns} name='pedidos' setOpenCreateModal={setOpenCModal} openCreateModal={openCModal}/>
            <CreateOrderModal
                open={openCModal}
                setOpenModal={setOpenCModal}
                type={"order"}
                onSuccess={fetchOrders}
                showSnackbar={showSnackbar}
            />
            <EditOrderModal
                id={selectedOrder?.id}
                open={openModal}
                setOpenModal={setOpenModal}
                type={"order"}
                onSuccess={fetchOrders}
                showSnackbar={showSnackbar}
            />
        </Stack>
    );
};
