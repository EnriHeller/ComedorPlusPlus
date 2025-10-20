import { ColumnDef } from "@tanstack/react-table";
import {Stack} from "@mui/material";
import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import {useState} from "react";
import {CreateProductModal} from "@/components/ProductModal/CreateProductModal.tsx";

export const ProductsPage = () => {

    const data = [
        { id: 1, name: "Yerba Mate", price: 2500, stock: 40, actions: "..." },
        { id: 2, name: "Pan Casero", price: 1800, stock: 25, actions: "..." },
        { id: 3, name: "Jugo Natural", price: 1500, stock: 60, actions: "..." },
        { id: 1, name: "Yerba Mate", price: 2500, stock: 40, actions: "..." },
        { id: 2, name: "Pan Casero", price: 1800, stock: 25, actions: "..." },
        { id: 3, name: "Jugo Natural", price: 1500, stock: 60, actions: "..." },
        { id: 1, name: "Yerba Mate", price: 2500, stock: 40, actions: "..." },
        { id: 2, name: "Pan Casero", price: 1800, stock: 25, actions: "..." },
        { id: 3, name: "Jugo Natural", price: 1500, stock: 60, actions: "..." },
        { id: 1, name: "Yerba Mate", price: 2500, stock: 40, actions: "..." },
        { id: 2, name: "Pan Casero", price: 1800, stock: 25, actions: "..." },
        { id: 3, name: "Jugo Natural", price: 1500, stock: 60, actions: "..." },
        { id: 1, name: "Yerba Mate", price: 2500, stock: 40, actions: "..." },
        { id: 2, name: "Pan Casero", price: 1800, stock: 25, actions: "..." },
        { id: 3, name: "Jugo Natural", price: 1500, stock: 60, actions: "..." }
    ];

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