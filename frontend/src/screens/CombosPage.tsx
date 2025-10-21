import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import {useEffect, useState} from "react";
import {Product} from "@/utils/interfaces/components/productCard.ts";
import {ProductsResponse} from "@/utils/interfaces/services.ts";
import {useAccessTokenGetter, useHandleResponse} from "@/services/TokenContext.tsx";
import {ColumnDef} from "@tanstack/react-table";
import {ActionsCell} from "@/components/ActionsCell.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import {combosService} from "@/services/CombosService.ts";
import {CreateProductModal} from "@/components/ProductModal/CreateProductModal.tsx";

export const CombosPage = () => {
    const [selectedCombo, setSelectedCombo] = useState<Product>();
    const [data, setData] = useState<ProductsResponse[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();
    const [openModal, setOpenModal] = useState<boolean>(false);
    const { Modals } = ModalConfigs();

    const fetchData = async () => {
        try {
            const token = await getToken();
            const response = await combosService.getCombos(token);

            const combos = await handleResponse(response, (json) => json as ProductsResponse[]);
            setData(combos);
        } catch (err) {
            //
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async () => {
        if (!selectedCombo?.id) return;

        try {
            const token = await getToken();
            await combosService.deleteCombo(token, selectedCombo.id);
        } catch (_e) {
            //
        }
    };

    const columns: ColumnDef<any>[] = [
        { accessorKey: "name", header: "Nombre" },
        { accessorKey: "price", header: "Precio" },
        { accessorKey: "stock", header: "Stock" },
        { accessorKey: "description", header: "Descripción" },
        {
            accessorKey: "actions",
            header: "Acciones",
            cell: ({ row }) => (
                <ActionsCell
                    row={row}
                    handleDelete={handleDelete}
                    setSelectedProduct={setSelectedCombo}
                    setOpenModal={setOpenModal}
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
            <Modals />
            <AsideBar />
            <GestorModule data={data} columns={columns} name='combos' setOpenModal={setOpenModal}/>
            <CreateProductModal open={openModal} setOpenModal={setOpenModal} type={"combo"} id={selectedCombo?.id || undefined}/>
        </Stack>
    );
};
