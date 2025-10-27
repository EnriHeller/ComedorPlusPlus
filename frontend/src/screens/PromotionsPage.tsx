import { Box, Stack } from "@mui/material";
import { useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";

export const PromotionsPage = () => {
  const [_openModal, setOpenModal] = useState<boolean>(false);
  return (
    <Stack flexDirection={{ xs: "column", sm: "row" }} height="100%" width="100%">
      <ResponsiveAside />
      <Box
        sx={{
          flex: 1,
          width: "100%",
          overflow: "auto",
          minWidth: 0,
        }}
      >
        <GestorModule
          data={[]}
          columns={[]}
          name="promociones"
          setOpenCreateModal={setOpenModal}
          openCreateModal={_openModal}
        />
      </Box>
    </Stack>
  );
};
