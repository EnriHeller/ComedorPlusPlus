import { ColumnDef } from "@tanstack/react-table";
import {Stack} from "@mui/material";
import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import {useEffect, useState} from "react";
import {CreateProductModal} from "@/components/ProductModal/CreateProductModal.tsx";
import {productsService} from "@/services/ProductService.ts";
import {useAccessTokenGetter} from "@/services/TokenContext.tsx";
import {ActionsCell} from "@/components/ActionsCell.tsx";
import {Product} from "@/utils/interfaces/components/productCard.ts";

export const ProductsPage = () => {
    const [data, setData] = useState<any>([]);
    const [selectedProduct, setSelectedProduct] = useState<Product>();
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

    const handleDelete = async () => {
        if (!selectedProduct?.id) return;

        try {
            const token = await getToken();
            await productsService.deleteProduct(token, selectedProduct.id);
        } catch (_e) {
            //
        }
    };

    const columns: ColumnDef<any>[] = [
        { accessorKey: "name", header: "Nombre" },
        { accessorKey: "price", header: "Precio" },
        { accessorKey: "stock", header: "Stock" },
        {
            accessorKey: "actions",
            header: "Acciones",
            cell: ({ row }) =>
                <ActionsCell
                    row={row}
                    handleDelete={handleDelete}
                    setSelectedProduct={setSelectedProduct}
                    setOpenModal={setOpenModal}
                />,
        },
    ];

    const [openModal, setOpenModal] = useState<boolean>(false);
    const  { Modals } = ModalConfigs()

    return (
        <Stack flexDirection="row" height="100%">
            <Modals />
            <AsideBar />
            <GestorModule data={data} columns={columns} name={'productos'} setOpenModal={setOpenModal}/>
            <CreateProductModal
                open={openModal}
                setOpenModal={setOpenModal}
                id={selectedProduct?.id || undefined}
            />
        </Stack>
    );
};