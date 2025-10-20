import { ColumnDef } from "@tanstack/react-table";
import {Stack} from "@mui/material";
import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import {useEffect, useState} from "react";
import {CreateProductModal} from "@/components/ProductModal/CreateProductModal.tsx";
import {productsService} from "@/services/ProductService.ts";
import {useAccessTokenGetter} from "@/services/TokenContext.tsx";

export const ProductsPage = () => {
    const [data, setData] = useState<any>([]);
    const getToken = useAccessTokenGetter();

    const fetchData = async () => {
        try {
            const token = await getToken();
            const response = await productsService.getProducts(token);
            setData(response);

        } catch (error) {
            //
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const columns: ColumnDef<any>[] = [
        { accessorKey: "name", header: "Nombre" },
        { accessorKey: "price", header: "Precio" },
        { accessorKey: "stock", header: "Stock" },
        { accessorKey: "actions", header: "Acciones"},
    ];

    const [openModal, setOpenModal] = useState<boolean>(false);
    const  { Modals } = ModalConfigs()

    return (
        <Stack flexDirection="row" height="100%">
            <Modals />
            <AsideBar />
            <GestorModule data={data} columns={columns} name={'productos'} setOpenModal={setOpenModal}/>
            <CreateProductModal open={openModal} setOpenModal={setOpenModal} />
        </Stack>
    );
};