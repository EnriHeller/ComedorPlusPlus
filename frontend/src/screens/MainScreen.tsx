import { Stack } from "@mui/material";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import MenuModule from "@/components/MenuModule/MenuModule.tsx";

export const MainScreen = () => {
  return (
    <Stack flexDirection={"row"} margin={0} height={"100%"}>
      <ResponsiveAside />
      <MenuModule />
    </Stack>
  );
};
