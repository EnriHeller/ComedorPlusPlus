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

export const OrdersGestorPage = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [data, setData] = useState<OrdersResponse[]>([]);
    const [selectedOrder, setSelectedOrder] = useState<any>();
    const [openCModal, setOpenCModal] = useState<boolean>(false);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();

    const fetchOrders = async () => {
        try {
            const token = await getToken();
            const response = await ordersService.getOrders(token);
            const orders = await handleResponse(response, (json) => json as OrdersResponse[]);
            setData(orders);
        } catch (err) {
        }
    };

    useEffect(() => {
        fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
            console.error("Error al actualizar estado:", err);
        }
    };

    const handleDelete = async () => {
        if (!selectedOrder?.id) return;


        try {
            const token = await getToken();
            await ordersService.deleteOrder(token, selectedOrder.id);
        } catch (_e) {
        //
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
            <AsideBar />
            <GestorModule data={data} columns={columns} name='pedidos' setOpenCreateModal={setOpenCModal} openCreateModal={openCModal}/>
            <CreateOrderModal open={openCModal} setOpenModal={setOpenCModal} type={"order"} onSuccess={fetchOrders} />
            <EditOrderModal
                id={selectedOrder?.id}
                open={openModal}
                setOpenModal={setOpenModal}
                type={"order"}
                onSuccess={fetchOrders}
            />b
        </Stack>
    );
};
