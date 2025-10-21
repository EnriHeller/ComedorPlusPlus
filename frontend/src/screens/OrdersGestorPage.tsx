import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { useState } from "react";

export const OrdersGestorPage = () => {
    const [_openModal, setOpenModal] = useState<boolean>(false);
    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <AsideBar />
            <GestorModule data={[]} columns={[]} name='pedidos' setOpenModal={setOpenModal}/>
        </Stack>
    );
};
