import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import MenuModule from "@/components/MenuModule/MenuModule.tsx";
import {Stack} from "@mui/material";

export const MainScreen = () => {
  return (
      <Stack
        flexDirection={'row'}
        margin={0}
        height={"100%"}
      >
          <AsideBar />
          <MenuModule />
      </Stack>
  );
};
