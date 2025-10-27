import { Stack } from "@mui/material";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import DashboardModule from "@/components/DashboardModule/DashboardModule.tsx";

export const Dashboard = () => {
  return (
    <Stack flexDirection={"row"} margin={0} height={"100%"}>
      <ResponsiveAside />
      <DashboardModule />
    </Stack>
  );
};
