import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack, Typography} from "@mui/material";
import EmptyList from "@/components/EmptyList/EmptyList.tsx";

export const EmployeesPage = () => {
    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <AsideBar />
            <Typography> Empleados </Typography>
            <EmptyList iconName="X" title="Aún no hay empleados" />
        </Stack>
    );
};
