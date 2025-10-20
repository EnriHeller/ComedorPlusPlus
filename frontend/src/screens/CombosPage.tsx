import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";

export const CombosPage = () => {
    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <AsideBar />
            <GestorModule data={[]} columns={[]} name='combos'/>

        </Stack>
    );
};
