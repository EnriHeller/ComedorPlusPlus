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
import {EditProductModal} from "@/components/ProductModal/EditProductModal.tsx";
import {shortName} from "@/utils/helpers/shortName.ts";
import {AddProductComboModal} from "@/components/ProductModal/AddProductComboModal.tsx";

export const CombosPage = () => {
    const [selectedCombo, setSelectedCombo] = useState<Product>();
    const [data, setData] = useState<ProductsResponse[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();
    const [openCModal, setOpenCModal] = useState<boolean>(false);
    const [openEModal, setOpenEModal] = useState<boolean>(false);
    const [openAModal, setOpenAModal] = useState<boolean>(false);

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
        {
            accessorKey: "name",
            header: "Nombre",
            cell: ({ row }) => (
                <>{shortName(row.original.name, 11)}</>
            ),
        },
        { accessorKey: "price", header: "Precio" },
        { accessorKey: "description", header: "Descripción" },
        {
            accessorKey: "actions",
            header: "Acciones",
            cell: ({ row }) => (
                <ActionsCell
                    row={row}
                    handleDelete={handleDelete}
                    setSelectedProduct={setSelectedCombo}
                    setOpenEModal={setOpenEModal}
                    openEModal={openEModal}
                    setOpenAModal={setOpenAModal}
                    openAModal={openAModal}
                    aggProducts={true}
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
            <GestorModule data={data} columns={columns} name='combos' setOpenCreateModal={setOpenCModal} openCreateModal={openCModal}/>
            <CreateProductModal open={openCModal} setOpenModal={setOpenCModal} type={"combo"} onSuccess={fetchData} />
            <EditProductModal
                id={selectedCombo?.id}
                open={openEModal}
                setOpenModal={setOpenEModal}
                type={"combo"}
                onSuccess={fetchData}
            />
            <AddProductComboModal open={openAModal} setOpenModal={setOpenAModal} type={"combo"} id={selectedCombo?.id}/>
        </Stack>
    );
};
