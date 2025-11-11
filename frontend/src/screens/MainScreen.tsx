import { Stack } from "@mui/material";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import MenuModule from "@/components/MenuModule/MenuModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { getUserRole } from "@/utils/helpers/getRole.ts";

export const MainScreen = () => {
  const roleKey = getUserRole();
  return (
    <Stack flexDirection={"row"} margin={0} height={"100%"}>
      <ResponsiveAside />
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.ROOT}>
        <MenuModule />
      </ProtectedRoute>
    </Stack>
  );
};
