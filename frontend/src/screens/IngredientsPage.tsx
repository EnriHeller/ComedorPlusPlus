import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack, Typography} from "@mui/material";
import EmptyList from "@/components/EmptyList/EmptyList.tsx";

export const IngredientsPage = () => {
    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <AsideBar />
            <Typography> Gestionar ingredientes </Typography>
            <EmptyList iconName="X" title="Aún no hay ingredientes" />
        </Stack>
    );
};
