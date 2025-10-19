import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";

export const Dashboard = () => {
    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <AsideBar />
        </Stack>
    );
};
