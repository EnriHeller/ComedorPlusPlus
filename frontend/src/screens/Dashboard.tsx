import { Stack } from "@mui/material";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import DashboardModule from "@/components/DashboardModule/DashboardModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { useUserRole } from "@/utils/helpers/getRole.ts";

export const Dashboard = () => {
  const roleKey = useUserRole();

  return (
    <Stack flexDirection={"row"} margin={0} height={"100%"}>
      <ResponsiveAside />
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.DASHBOARD}>
        <DashboardModule />
      </ProtectedRoute>
    </Stack>
  );
};
