import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack, Typography} from "@mui/material";

export const PromotionsPage = () => {
    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <AsideBar />
            <Typography> Gestionar promociones </Typography>
        </Stack>
    );
};
