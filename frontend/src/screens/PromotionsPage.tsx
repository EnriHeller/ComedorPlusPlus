import { Box, Stack } from "@mui/material";
import { useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { getUserRole } from "@/utils/helpers/getRole.ts";

export const PromotionsPage = () => {
  const [_openModal, setOpenModal] = useState<boolean>(false);
  const roleKey = getUserRole();

  return (
    <Stack flexDirection={{ xs: "column", sm: "row" }} height="100%" width="100%">
      <ResponsiveAside />
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.SALES_GESTOR}>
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
      </ProtectedRoute>
    </Stack>
  );
};
