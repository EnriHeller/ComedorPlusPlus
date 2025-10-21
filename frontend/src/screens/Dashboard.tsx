import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";
import DashboardModule from "@/components/DashboardModule/DashboardModule.tsx";

export const Dashboard = () => {
    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <AsideBar />
            <DashboardModule />
        </Stack>
    );
};
