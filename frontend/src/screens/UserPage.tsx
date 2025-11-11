import { Stack } from "@mui/material";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import { UserProfile } from "@/components/UserProfile/UserProfile.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { getUserRole } from "@/utils/helpers/getRole.ts";

export const UserPage = () => {
  const roleKey = getUserRole();
  return (
    <Stack flexDirection={"row"} margin={0} height={"100%"}>
      <ResponsiveAside />
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.MY_USER}>
        <UserProfile />
      </ProtectedRoute>
    </Stack>
  );
};
